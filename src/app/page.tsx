
const workloads = [
  {
    name: "Customer Support Chatbot",
    model: "GPT-4o",
    requests: "50,000",
    cost: "$420.00",
    type: "Chat",
  },
  {
    name: "Document Summarization",
    model: "GPT-4o",
    requests: "20,000",
    cost: "$180.00",
    type: "Summarization",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between border-b border-slate-800 px-8 py-5">
        <h1 className="text-2xl font-bold text-cyan-400">
          TokenWise
        </h1>
        <span className="text-sm text-slate-400">
          LLM Cost Optimizer
        </span>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-12">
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

        <div className="mb-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Current monthly spend</p>
            <h3 className="mt-2 text-3xl font-bold">$600.00</h3>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Potential monthly spend</p>
            <h3 className="mt-2 text-3xl font-bold text-cyan-400">$320.00</h3>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Potential monthly savings</p>
            <h3 className="mt-2 text-3xl font-bold text-green-400">$280.00</h3>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold">Your AI Workloads</h3>
              <p className="mt-1 text-sm text-slate-400">
                Example workloads — we'll make these editable next.
              </p>
            </div>

            <button className="rounded-lg bg-cyan-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-cyan-400">
              + Add Workload
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-700 text-slate-400">
                <tr>
                  <th className="px-3 py-3">Workload</th>
                  <th className="px-3 py-3">Model</th>
                  <th className="px-3 py-3">Requests/month</th>
                  <th className="px-3 py-3">Task</th>
                  <th className="px-3 py-3">Monthly cost</th>
                </tr>
              </thead>

              <tbody>
                {workloads.map((workload) => (
                  <tr
                    key={workload.name}
                    className="border-b border-slate-800"
                  >
                    <td className="px-3 py-4 font-medium">
                      {workload.name}
                    </td>
                    <td className="px-3 py-4 text-cyan-400">
                      {workload.model}
                    </td>
                    <td className="px-3 py-4">{workload.requests}</td>
                    <td className="px-3 py-4">{workload.type}</td>
                    <td className="px-3 py-4">{workload.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-3 text-xl font-semibold">
            Analyze your workloads
          </h3>

          <p className="mb-5 text-sm text-slate-400">
            Soon, you'll be able to describe your AI usage in
            plain English and let TokenWise analyze it.
          </p>

          <textarea
            placeholder="Example: We use GPT-4o for 50,000 customer support requests every month..."
            className="min-h-28 w-full rounded-lg border border-slate-700 bg-slate-950 p-4 text-white outline-none focus:border-cyan-400"
          />

          <button className="mt-4 rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400">
            Analyze Workloads
          </button>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        TokenWise © 2026 · Smarter AI Spending
      </footer>
    </main>
  );
}
