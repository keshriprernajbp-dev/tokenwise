
export type ModelTier = "Frontier" | "Mid-Tier" | "Budget";

export type ModelPricing = {
  provider: string;
  model: string;
  inputPrice: number;
  outputPrice: number;
  tier: ModelTier;
  status: "active" | "deprecated";
};

export const modelPricing: ModelPricing[] = [
  {
    provider: "OpenAI",
    model: "GPT-4o",
    inputPrice: 4.25,
    outputPrice: 17,
    tier: "Frontier",
    status: "deprecated",
  },
  {
    provider: "Google",
    model: "Gemini 2.5 Flash-Lite",
    inputPrice: 0.10,
    outputPrice: 0.40,
    tier: "Budget",
    status: "active",
  },
  {
    provider: "Anthropic",
    model: "Claude Sonnet 4.6",
    inputPrice: 3,
    outputPrice: 15,
    tier: "Frontier",
    status: "active",
  },
  {
    provider: "Anthropic",
    model: "Claude Sonnet 5",
    inputPrice: 2,
    outputPrice: 10,
    tier: "Frontier",
    status: "active",
  },
];

export type WorkloadCostInput = {
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
};

export function calculateWorkloadCost(
  workload: WorkloadCostInput
): number | null {
  const pricing = modelPricing.find(
    (item) =>
      item.provider === workload.provider &&
      item.model === workload.model
  );

  if (!pricing) {
    return null;
  }

  const values = [
    workload.requests,
    workload.inputTokens,
    workload.outputTokens,
  ];

  const hasInvalidValues = values.some(
    (value) => !Number.isFinite(value) || value < 0
  );

  if (hasInvalidValues) {
    return null;
  }

  const inputCost =
    workload.requests *
    workload.inputTokens *
    pricing.inputPrice;

  const outputCost =
    workload.requests *
    workload.outputTokens *
    pricing.outputPrice;

  return (inputCost + outputCost) / 1_000_000;
}


export function getOptimizedModels(
  workload: WorkloadCostInput & { quality: string }
) {
  const currentCost = calculateWorkloadCost(workload);

  if (currentCost === null) return [];

  const eligibleModels = modelPricing.filter((model) => {
    if (model.status !== "active") return false;

    if (
      workload.quality === "Must stay frontier" &&
      model.tier !== "Frontier"
    ) {
      return false;
    }

    if (
      workload.quality === "Good enough is fine" &&
      model.tier === "Budget"
    ) {
      return false;
    }

    return (
      model.provider !== workload.provider ||
      model.model !== workload.model
    );
  });

  return eligibleModels
    .map((model) => {
      const cost = calculateWorkloadCost({
        ...workload,
        provider: model.provider,
        model: model.model,
      });

      return { ...model, cost };
    })
    .filter(
      (model) =>
        model.cost !== null && model.cost < currentCost
    )
    .sort((a, b) => a.cost! - b.cost!)
    .slice(0, 3);
}


export function calculateSavings(
  currentCost: number,
  optimizedCost: number
) {
  const monthlySavings = Math.max(0, currentCost - optimizedCost);

  return {
    monthlySavings,
    annualSavings: monthlySavings * 12,
    savingsPercentage:
      currentCost > 0
        ? (monthlySavings / currentCost) * 100
        : 0,
  };
}