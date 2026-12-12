export type ModelPricing = {
  provider: string;
  model: string;
  inputPrice: number;
  outputPrice: number;
};

export const modelPricing: ModelPricing[] = [
  {
    provider: "OpenAI",
    model: "GPT-4o",
    inputPrice: 4.25,
    outputPrice: 17,
  },
  {
    provider: "Google",
    model: "Gemini 2.5 Flash-Lite",
    inputPrice: 0.10,
    outputPrice: 0.40,
  },
  {
    provider: "Anthropic",
    model: "Claude Sonnet 4",
    inputPrice: 1.50,
    outputPrice: 7.50,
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

  // Return null if the model is not in our pricing database.
  if (!pricing) {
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
