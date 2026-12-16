
import { describe, it, expect } from "vitest";
import { workloadsSchema } from "./workloadSchema";

const validWorkload = {
  name: "Email Assistant",
  provider: "OpenAI",
  model: "GPT-4o",
  requests: 10000,
  inputTokens: 800,
  outputTokens: 300,
  type: "Chat",
  quality: "Good enough is fine",
  repeatedPrefix: 20,
  canWait: 10,
};

describe("Workload Schema Validation", () => {
  it("accepts a valid workload", () => {
    const result = workloadsSchema.safeParse({
      workloads: [validWorkload],
    });

    expect(result.success).toBe(true);
  });

  it("rejects an unsupported provider", () => {
    const result = workloadsSchema.safeParse({
      workloads: [
        { ...validWorkload, provider: "Unsupported" },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects negative request counts", () => {
    const result = workloadsSchema.safeParse({
      workloads: [
        { ...validWorkload, requests: -100 },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects percentages above 100", () => {
    const result = workloadsSchema.safeParse({
      workloads: [
        { ...validWorkload, repeatedPrefix: 150 },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects an empty workloads array", () => {
    const result = workloadsSchema.safeParse({
      workloads: [],
    });

    expect(result.success).toBe(false);
  });
});
