
import { z } from "zod";

const workloadSchema = z.object({
  name: z.string().min(1),
  provider: z.enum(["OpenAI", "Google", "Anthropic"]),
  model: z.string().min(1),

  requests: z.number().int().nonnegative().nullable(),
  inputTokens: z.number().int().nonnegative().nullable(),
  outputTokens: z.number().int().nonnegative().nullable(),

  type: z.enum([
    "Chat",
    "Classification/Extraction",
    "Summarization",
    "Code Generation",
    "RAG/Q&A",
    "Agentic/Multi-step",
  ]),

  quality: z.enum([
    "Must stay frontier",
    "Good enough is fine",
    "Cheapest that works",
  ]).nullable(),

  repeatedPrefix: z.number().min(0).max(100).nullable(),
  canWait: z.number().min(0).max(100).nullable(),
});

export const workloadsSchema = z.object({
  workloads: z.array(workloadSchema).min(1),
});
