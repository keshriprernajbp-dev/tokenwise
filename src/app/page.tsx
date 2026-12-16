
"use client";

import { useEffect, useState } from "react";
import {
  calculateWorkloadCost,
  getOptimizedModels,
  calculateSavings,
} from "./lib/costEngine";
import { supabase } from "./lib/supabase";

type Workload = {
  id: string;
  name: string;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  type: string;
  quality: string;
  repeatedPrefix: number;
  canWait: number;
};

type ParsedWorkload = Omit<
  Workload,
  | "requests"
  | "inputTokens"
  | "outputTokens"
  | "quality"
  | "repeatedPrefix"
  | "canWait"
> & {
  requests: number | null;
  inputTokens: number | null;
  outputTokens: number | null;
  quality: string | null;
  repeatedPrefix: number | null;
  canWait: number | null;
};

const initialWorkloads: Workload[] = [
  {
    id: "1",
    name: "Customer Support Chatbot",
    provider: "OpenAI",
    model: "GPT-4o",
    requests: 50000,
    inputTokens: 1000,
    outputTokens: 500,
    type: "Chat",
    quality: "Must stay frontier",
    repeatedPrefix: 0,
    canWait: 0,
  },
  {
    id: "2",
    name: "Document Summarization",
    provider: "OpenAI",
    model: "GPT-4o",
    requests: 20000,
    inputTokens: 2000,
    outputTokens: 500,
    type: "Summarization",
    quality: "Good enough is fine",
    repeatedPrefix: 0,
    canWait: 0,
  },
];

const emptyForm = {
  name: "",
  provider: "OpenAI",
  model: "GPT-4o",
  requests: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  type: "Chat",
  quality: "Good enough is fine",
  repeatedPrefix: 0,
  canWait: 0,
};

export default function Home() {
  const [workloads, setWorkloads] =
    useState<Workload[]>([]);

  const [isLoaded, setIsLoaded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState(emptyForm);

  const [description, setDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiError, setAiError] = useState("");
  const [parsedWorkloads, setParsedWorkloads] =
    useState<ParsedWorkload[]>([]);

  // Authenticate and load workloads from Supabase
  useEffect(() => {
    let active = true;

    const loadWorkloads = async () => {
      try {
        const {
  data: { session: initialSession },
  error: sessionError,
} = await supabase.auth.getSession();

let session = initialSession;

        if (sessionError) throw sessionError;

        if (!session) {
          const { data, error } =
            await supabase.auth.signInAnonymously();

          if (error) throw error;
          session = data.session;
        }

        if (!session) {
          throw new Error("Authentication failed.");
        }

        const { data, error } = await supabase
          .from("workloads")
          .select("*")
          .order("created_at", { ascending: true });

        if (error) throw error;

        let rows = data ?? [];

        // Insert demo workloads for a new user
        if (rows.length === 0) {
          const demoRows = initialWorkloads.map(
  (workload) => ({
              name: workload.name,
              provider: workload.provider,
              model: workload.model,
              requests: workload.requests,
              input_tokens: workload.inputTokens,
              output_tokens: workload.outputTokens,
              type: workload.type,
              quality: workload.quality,
              repeated_prefix: workload.repeatedPrefix,
              can_wait: workload.canWait,
              user_id: session.user.id,
            })
          );

          const { data: inserted, error: insertError } =
            await supabase
              .from("workloads")
              .insert(demoRows)
              .select("*");

          if (insertError) throw insertError;
          rows = inserted ?? [];
        }

        if (!active) return;

        setWorkloads(
          rows.map((item) => ({
            id: item.id,
            name: item.name,
            provider: item.provider,
            model: item.model,
            requests: Number(item.requests),
            inputTokens: Number(item.input_tokens),
            outputTokens: Number(item.output_tokens),
            type: item.type ?? "",
            quality: item.quality ?? "",
            repeatedPrefix: Number(item.repeated_prefix ?? 0),
            canWait: Number(item.can_wait ?? 0),
          }))
        );
      } catch (error) {
        console.error(
          "Could not load workloads:",
          error instanceof Error ? error.message : error
        );
      } finally {
        if (active) setIsLoaded(true);
      }
    };

    loadWorkloads();

    return () => {
      active = false;
    };
  }, []);

  // Add or update a workload in Supabase
  async function saveWorkload() {
    if (
      !formData.name.trim() ||
      !formData.model.trim() ||
      formData.requests < 0 ||
      formData.inputTokens < 0 ||
      formData.outputTokens < 0 ||
      formData.repeatedPrefix < 0 ||
      formData.repeatedPrefix > 100 ||
      formData.canWait < 0 ||
      formData.canWait > 100
    ) {
      alert("Please enter valid workload details.");
      return;
    }

    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session) {
      alert("Please sign in before saving a workload.");
      return;
    }

    const databaseWorkload = {
      name: formData.name.trim(),
      provider: formData.provider,
      model: formData.model,
      requests: formData.requests,
      input_tokens: formData.inputTokens,
      output_tokens: formData.outputTokens,
      type: formData.type,
      quality: formData.quality,
      repeated_prefix: formData.repeatedPrefix,
      can_wait: formData.canWait,
      user_id: session.user.id,
    };

    if (editingId) {
      const { data, error } = await supabase
        .from("workloads")
        .update(databaseWorkload)
        .eq("id", editingId)
        .select("*")
        .single();

      if (error) {
        console.error("Update failed:", error.message);
        alert("Could not update workload.");
        return;
      }

      setWorkloads((previous) =>
        previous.map((workload) =>
          workload.id === editingId
            ? {
                ...workload,
                ...formData,
                id: data.id,
              }
            : workload
        )
      );
    } else {
      const { data, error } = await supabase
        .from("workloads")
        .insert(databaseWorkload)
        .select("*")
        .single();

      if (error) {
        console.error("Insert failed:", error.message);
        alert("Could not save workload.");
        return;
      }

      setWorkloads((previous) => [
        ...previous,
        {
          id: data.id,
          ...formData,
        },
      ]);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  // Edit a workload
  function editWorkload(workload: Workload) {
    setFormData({
      name: workload.name,
      provider: workload.provider,
      model: workload.model,
      requests: workload.requests,
      inputTokens: workload.inputTokens,
      outputTokens: workload.outputTokens,
      type: workload.type,
      quality: workload.quality,
      repeatedPrefix: workload.repeatedPrefix,
      canWait: workload.canWait,
    });

    setEditingId(workload.id);
    setShowForm(true);
  }

  // Delete a workload from Supabase
  async function deleteWorkload(id: string) {
    const { error } = await supabase
      .from("workloads")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Delete failed:", error.message);
      alert("Could not delete workload.");
      return;
    }

    setWorkloads((previous) =>
      previous.filter((workload) => workload.id !== id)
    );
  }

  // Analyze a plain-English workload description
  async function analyzeWorkloads() {
    setIsAnalyzing(true);
    setAiError("");
    setParsedWorkloads([]);

    try {
      const response = await fetch("/api/parse-workload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to analyze workloads."
        );
      }

      setParsedWorkloads(data.workloads);
    } catch (error) {
      setAiError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try manual entry."
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  // Update an extracted workload before approval
  function updateParsedWorkload(
    index: number,
    field: keyof ParsedWorkload,
    value: string | number | null
  ) {
    setParsedWorkloads((previous) =>
      previous.map((workload, i) =>
        i === index
          ? { ...workload, [field]: value }
          : workload
      )
    );
  }

  // Approve and save an AI-extracted workload
  async function approveParsedWorkload(
    workload: ParsedWorkload
  ) {
    if (
      !workload.name.trim() ||
      !workload.model.trim() ||
      workload.requests === null ||
      workload.inputTokens === null ||
      workload.outputTokens === null ||
      !Number.isFinite(workload.requests) ||
      !Number.isFinite(workload.inputTokens) ||
      !Number.isFinite(workload.outputTokens) ||
      workload.requests < 0 ||
      workload.inputTokens < 0 ||
      workload.outputTokens < 0
    ) {
      alert("Please complete all required fields with valid values.");
      return;
    }

    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session) {
      alert("Please sign in before adding a workload.");
      return;
    }

    const databaseWorkload = {
      name: workload.name.trim(),
      provider: workload.provider,
      model: workload.model,
      requests: workload.requests,
      input_tokens: workload.inputTokens,
      output_tokens: workload.outputTokens,
      type: workload.type,
      quality: workload.quality ?? "Good enough is fine",
      repeated_prefix: workload.repeatedPrefix ?? 0,
      can_wait: workload.canWait ?? 0,
      user_id: session.user.id,
    };

    const { data, error } = await supabase
      .from("workloads")
      .insert(databaseWorkload)
      .select("*")
      .single();

    if (error) {
      console.error("AI workload save failed:", error.message);
      alert("Could not save the AI workload.");
      return;
    }

    setWorkloads((previous) => [
      ...previous,
      {
        id: data.id,
        name: data.name,
        provider: data.provider,
        model: data.model,
        requests: Number(data.requests),
        inputTokens: Number(data.input_tokens),
        outputTokens: Number(data.output_tokens),
        type: data.type ?? "",
        quality: data.quality ?? "",
        repeatedPrefix: Number(data.repeated_prefix ?? 0),
        canWait: Number(data.can_wait ?? 0),
      },
    ]);

    setParsedWorkloads((previous) =>
      previous.filter((item) => item !== workload)
    );
  }

  // Calculate current workload costs
  const workloadCosts = workloads.map((workload) =>
    calculateWorkloadCost(workload)
  );

  // Calculate cheaper alternatives
  const optimizationResults = workloads.map((workload) => {
    const currentCost = calculateWorkloadCost(workload);

    const options =
      currentCost === null
        ? []
        : getOptimizedModels(workload).flatMap((model) => {
            if (model.cost === null) return [];

            return [
              {
                ...model,
                cost: model.cost,
                ...calculateSavings(currentCost, model.cost),
              },
            ];
          });

    return {
      workloadId: workload.id,
      currentCost,
      options,
    };
  });

  const hasUnknownPricing = workloadCosts.some(
    (cost) => cost === null
  );

  const currentMonthlySpend = workloadCosts.reduce<number>(
    (total, cost) => total + (cost ?? 0),
    0
  );

  const potentialMonthlySpend = optimizationResults.reduce(
    (total, result, index) => {
      const cheapestOption = result.options[0];

      return (
        total +
        (cheapestOption?.cost ?? workloadCosts[index] ?? 0)
      );
    },
    0
  );

  const potentialMonthlySavings =
    currentMonthlySpend - potentialMonthlySpend;

  const formatCurrency = (amount: number) =>
    amount.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-slate-800 px-8 py-5">
        <h1 className="text-2xl font-bold text-cyan-400">
          TokenWise
        </h1>

        <span className="text-sm text-slate-400">
          LLM Cost Optimizer
        </span>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-12">
        {/* Hero */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            AI Cost Intelligence
          </p>

          <h2 className="mb-4 text-4xl font-bold sm:text-5xl">
            Stop overpaying for AI.
            <br />
            <span className="text-cyan-400">
              Start optimizing.
            </span>
          </h2>

          <p className="max-w-2xl text-slate-400">
            Analyze your LLM workloads, discover cheaper model
            alternatives, and understand how much your AI
            infrastructure could save.
          </p>
        </div>

        {/* Summary cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Current monthly spend
            </p>
            <h3 className="mt-2 text-3xl font-bold">
              {hasUnknownPricing
                ? "Incomplete pricing"
                : formatCurrency(currentMonthlySpend)}
            </h3>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Potential monthly spend
            </p>
            <h3 className="mt-2 text-3xl font-bold text-cyan-400">
              {hasUnknownPricing
                ? "Incomplete pricing"
                : formatCurrency(potentialMonthlySpend)}
            </h3>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Potential monthly savings
            </p>
            <h3 className="mt-2 text-3xl font-bold text-green-400">
              {hasUnknownPricing
                ? "Incomplete pricing"
                : formatCurrency(potentialMonthlySavings)}
            </h3>
          </div>
        </div>

        {/* Workloads section */}
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold">
                Your AI Workloads
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Manage your AI workloads, update usage details,
                or remove workloads.
              </p>
            </div>

            <button
              onClick={() => {
                setFormData(emptyForm);
                setEditingId(null);
                setShowForm(!showForm);
              }}
              className="rounded-lg bg-cyan-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-cyan-400"
            >
              + Add Workload
            </button>
          </div>

          {/* Add and edit form */}
          {showForm && (
            <div className="mb-6 rounded-xl border border-slate-700 bg-slate-950 p-5">
              <h4 className="mb-4 text-lg font-semibold">
                {editingId ? "Edit Workload" : "Add a New Workload"}
              </h4>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="Workload name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                />

                <select
                  value={formData.provider}
                  onChange={(e) =>
                    setFormData({ ...formData, provider: e.target.value })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                >
                  <option>OpenAI</option>
                  <option>Anthropic</option>
                  <option>Google</option>
                </select>

                <input
                  placeholder="Model name"
                  value={formData.model}
                  onChange={(e) =>
                    setFormData({ ...formData, model: e.target.value })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                />

                <input
                  type="number"
                  min="0"
                  placeholder="Requests per month"
                  value={formData.requests}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      requests: Number(e.target.value),
                    })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                />

                <input
                  type="number"
                  min="0"
                  placeholder="Average input tokens"
                  value={formData.inputTokens}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      inputTokens: Number(e.target.value),
                    })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                />

                <input
                  type="number"
                  min="0"
                  placeholder="Average output tokens"
                  value={formData.outputTokens}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      outputTokens: Number(e.target.value),
                    })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                />

                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                >
                  <option>Chat</option>
                  <option>Classification/Extraction</option>
                  <option>Summarization</option>
                  <option>Code Generation</option>
                  <option>RAG/Q&amp;A</option>
                  <option>Agentic/Multi-step</option>
                </select>

                <select
                  value={formData.quality}
                  onChange={(e) =>
                    setFormData({ ...formData, quality: e.target.value })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                >
                  <option>Must stay frontier</option>
                  <option>Good enough is fine</option>
                  <option>Cheapest that works</option>
                </select>

                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="Repeated prefix share (%)"
                  value={formData.repeatedPrefix}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      repeatedPrefix: Number(e.target.value),
                    })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                />

                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="Requests that can wait (%)"
                  value={formData.canWait}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      canWait: Number(e.target.value),
                    })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                />
              </div>

              <button
                onClick={saveWorkload}
                disabled={!formData.name.trim() || !isLoaded}
                className="mt-5 rounded-lg bg-cyan-500 px-5 py-2.5 font-semibold text-slate-950 disabled:opacity-50"
              >
                Save Workload
              </button>

              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData(emptyForm);
                }}
                className="ml-3 rounded-lg border border-slate-700 px-5 py-2.5"
              >
                Cancel
              </button>
            </div>
          )}

          {/* Workloads table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-700 text-slate-400">
                <tr>
                  <th className="px-3 py-3">Workload</th>
                  <th className="px-3 py-3">Model</th>
                  <th className="px-3 py-3">Provider</th>
                  <th className="px-3 py-3">Requests/month</th>
                  <th className="px-3 py-3">Task</th>
                  <th className="px-3 py-3">Monthly cost</th>
                  <th className="px-3 py-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {workloads.map((workload) => {
                  const cost = calculateWorkloadCost(workload);

                  return (
                    <tr
                      key={workload.id}
                      className="border-b border-slate-800"
                    >
                      <td className="px-3 py-4 font-medium">
                        {workload.name}
                      </td>
                      <td className="px-3 py-4 text-cyan-400">
                        {workload.model}
                      </td>
                      <td className="px-3 py-4">
                        {workload.provider}
                      </td>
                      <td className="px-3 py-4">
                        {workload.requests.toLocaleString("en-US")}
                      </td>
                      <td className="px-3 py-4">
                        {workload.type}
                      </td>
                      <td className="px-3 py-4 text-green-400">
                        {cost === null
                          ? "Pricing unavailable"
                          : formatCurrency(cost)}
                      </td>
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => editWorkload(workload)}
                            className="rounded-lg border border-cyan-500/30 px-3 py-1 text-cyan-400 hover:bg-cyan-500/10"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteWorkload(workload.id)}
                            className="rounded-lg border border-red-500/30 px-3 py-1 text-red-400 hover:bg-red-500/10"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Optimization recommendations */}
        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-2 text-xl font-semibold">
            Optimization Recommendations
          </h3>

          <p className="mb-5 text-sm text-slate-400">
            Compare up to three cheaper alternatives for each workload.
            Model quality must be validated with workload-specific testing.
          </p>

          {optimizationResults.length === 0 ? (
            <p className="text-sm text-slate-400">
              Add a workload to see optimization recommendations.
            </p>
          ) : (
            <div className="space-y-5">
              {optimizationResults.map((result, index) => (
                <div
                  key={result.workloadId}
                  className="rounded-lg border border-slate-700 bg-slate-950 p-4"
                >
                  <h4 className="font-semibold">
                    {workloads[index].name}
                  </h4>

                  <p className="mt-2 text-sm text-slate-400">
                    Current model:{" "}
                    <span className="text-white">
                      {workloads[index].model}
                    </span>
                  </p>

                  {result.options.length === 0 ? (
                    <p className="mt-3 text-sm text-slate-400">
                      No cheaper eligible alternatives found for this workload.
                    </p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {result.options.map((option, optionIndex) => (
                        <div
                          key={`${option.provider}-${option.model}`}
                          className="rounded-lg border border-slate-800 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="text-xs text-slate-400">
                                Option {optionIndex + 1}
                              </p>
                              <p className="mt-1 font-semibold text-cyan-400">
                                {option.model}
                              </p>
                              <p className="text-xs text-slate-400">
                                {option.provider} · {option.tier}
                              </p>
                            </div>

                            <p className="font-semibold text-green-400">
                              Save {formatCurrency(option.monthlySavings)}/month
                            </p>
                          </div>

                          <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                            <div>
                              <p className="text-slate-400">
                                Estimated monthly cost
                              </p>
                              <p className="mt-1">
                                {formatCurrency(option.cost)}
                              </p>
                            </div>
                            <div>
                              <p className="text-slate-400">
                                Estimated monthly savings
                              </p>
                              <p className="mt-1 text-green-400">
                                {formatCurrency(option.monthlySavings)}
                              </p>
                            </div>
                            <div>
                              <p className="text-slate-400">
                                Estimated annual savings
                              </p>
                              <p className="mt-1 text-green-400">
                                {formatCurrency(option.annualSavings)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cost comparison chart */}
        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-2 text-xl font-semibold">
            Monthly Cost Comparison
          </h3>

          <p className="mb-6 text-sm text-slate-400">
            Compare your current model cost with the cheapest eligible alternative.
          </p>

          <div className="mb-5 flex flex-wrap gap-5 text-sm">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-cyan-400" />
              Current cost
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-green-400" />
              Optimized cost
            </span>
          </div>

          {workloads.length === 0 ? (
            <p className="text-sm text-slate-400">
              Add workloads to see the cost comparison.
            </p>
          ) : (
            <div className="space-y-6">
              {workloads.map((workload, index) => {
                const currentCost = workloadCosts[index] ?? 0;
                const optimizedCost =
                  optimizationResults[index].options[0]?.cost ??
                  currentCost;
                const maxCost = Math.max(currentCost, 1);

                return (
                  <div key={workload.id}>
                    <p className="mb-3 font-medium">
                      {workload.name}
                    </p>

                    <div className="mb-2">
                      <div className="mb-1 flex justify-between text-xs text-slate-400">
                        <span>Current</span>
                        <span>{formatCurrency(currentCost)}</span>
                      </div>
                      <div className="h-4 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-cyan-400"
                          style={{
                            width: `${(currentCost / maxCost) * 100}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 flex justify-between text-xs text-slate-400">
                        <span>Optimized</span>
                        <span>{formatCurrency(optimizedCost)}</span>
                      </div>
                      <div className="h-4 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-green-400"
                          style={{
                            width: `${(optimizedCost / maxCost) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* AI workload parser */}
        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-3 text-xl font-semibold">
            Analyze your workloads
          </h3>

          <p className="mb-5 text-sm text-slate-400">
            Describe your AI workloads in plain English.
            TokenWise will extract usage details for you to
            review before adding them to your dashboard.
          </p>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={2000}
            placeholder="Example: We use GPT-4o for 50,000 customer support requests every month..."
            className="min-h-28 w-full rounded-lg border border-slate-700 bg-slate-950 p-4 text-white outline-none focus:border-cyan-400"
          />

          <button
            onClick={analyzeWorkloads}
            disabled={!description.trim() || isAnalyzing}
            className="mt-4 rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
          >
            {isAnalyzing ? "Analyzing..." : "Analyze Workloads"}
          </button>

          {aiError && (
            <p className="mt-4 text-sm text-red-400">
              {aiError}
            </p>
          )}

          {/* Review AI-extracted workloads */}
          {parsedWorkloads.length > 0 && (
            <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-5">
              <h4 className="mb-4 text-lg font-semibold text-cyan-400">
                Review AI-extracted workloads
              </h4>

              {parsedWorkloads.map((workload, index) => (
                <div
                  key={index}
                  className="mb-4 rounded-lg border border-slate-800 p-4"
                >
                  <input
                    value={workload.name}
                    onChange={(e) =>
                      updateParsedWorkload(index, "name", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 p-2 font-semibold text-white"
                    placeholder="Workload name"
                  />

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <select
                      value={workload.provider}
                      onChange={(e) =>
                        updateParsedWorkload(index, "provider", e.target.value)
                      }
                      className="rounded-lg border border-slate-700 bg-slate-900 p-2"
                    >
                      <option>OpenAI</option>
                      <option>Google</option>
                      <option>Anthropic</option>
                    </select>

                    <input
                      value={workload.model}
                      onChange={(e) =>
                        updateParsedWorkload(index, "model", e.target.value)
                      }
                      className="rounded-lg border border-slate-700 bg-slate-900 p-2"
                      placeholder="Model name"
                    />
                  </div>

                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <label className="text-sm text-slate-400">
                      Requests/month
                      <input
                        type="number"
                        min="0"
                        value={workload.requests ?? ""}
                        onChange={(e) =>
                          updateParsedWorkload(
                            index,
                            "requests",
                            e.target.value === "" ? null : Number(e.target.value)
                          )
                        }
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 p-2 text-white"
                      />
                    </label>

                    <label className="text-sm text-slate-400">
                      Input tokens
                      <input
                        type="number"
                        min="0"
                        value={workload.inputTokens ?? ""}
                        onChange={(e) =>
                          updateParsedWorkload(
                            index,
                            "inputTokens",
                            e.target.value === "" ? null : Number(e.target.value)
                          )
                        }
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 p-2 text-white"
                      />
                    </label>

                    <label className="text-sm text-slate-400">
                      Output tokens
                      <input
                        type="number"
                        min="0"
                        value={workload.outputTokens ?? ""}
                        onChange={(e) =>
                          updateParsedWorkload(
                            index,
                            "outputTokens",
                            e.target.value === "" ? null : Number(e.target.value)
                          )
                        }
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 p-2 text-white"
                      />
                    </label>
                  </div>

                  <button
                    onClick={() => approveParsedWorkload(workload)}
                    className="mt-4 rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-400"
                  >
                    Approve and Add Workload
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        TokenWise © 2026 · Smarter AI Spending
      </footer>
    </main>
  );
}

