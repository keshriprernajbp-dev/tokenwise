
import { describe, it, expect } from "vitest";
import {
  calculateWorkloadCost,
  getOptimizedModels,
  calculateSavings,
} from "./costEngine";

const sampleWorkload = {
  name: "Email Assistant",
  provider: "OpenAI",
  model: "GPT-4o",
  requests: 10000,
  inputTokens: 800,
  outputTokens: 300,
  type: "Chat",
  quality: "Good enough is fine",
  repeatedPrefix: 0,
  canWait: 0,
};

describe("Cost Engine", () => {
  it("calculates monthly workload cost correctly", () => {
    const cost = calculateWorkloadCost(sampleWorkload);
    expect(cost).toBeCloseTo(85);
  });

  it("returns null for an unknown model", () => {
    const cost = calculateWorkloadCost({
      ...sampleWorkload,
      model: "Unknown Model",
    });

    expect(cost).toBeNull();
  });

  it("returns null for negative request values", () => {
    const cost = calculateWorkloadCost({
      ...sampleWorkload,
      requests: -100,
    });

    expect(cost).toBeNull();
  });

  it("returns cheaper model alternatives", () => {
    const alternatives = getOptimizedModels(sampleWorkload);

    expect(alternatives.length).toBeGreaterThan(0);
    expect(
      alternatives.every((model) => model.model !== "GPT-4o")
    ).toBe(true);
  });

  it("limits recommendations to three models", () => {
    const alternatives = getOptimizedModels(sampleWorkload);

    expect(alternatives.length).toBeLessThanOrEqual(3);
  });

  it("calculates monthly and annual savings", () => {
    const result = calculateSavings(100, 60);

    expect(result.monthlySavings).toBe(40);
    expect(result.annualSavings).toBe(480);
  });
});
