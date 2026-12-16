
import { workloadsSchema } from "../../workloadSchema";
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateWithRetry(description: string) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `Extract AI workload details from this description:

"${description}"

Return only valid JSON with a "workloads" array.
Each workload must have:
name, provider, model, requests, inputTokens, outputTokens,
type, quality, repeatedPrefix, canWait.

Allowed providers: OpenAI, Google, Anthropic.
Allowed types: Chat, Classification/Extraction, Summarization,
Code Generation, RAG/Q&A, Agentic/Multi-step.
Allowed quality values: Must stay frontier, Good enough is fine,
Cheapest that works.

Use null for unknown numeric values. Never invent missing values.`,
        config: {
          responseMimeType: "application/json",
        },
      });

      return response;
    } catch (error) {
      const status = (error as { status?: number }).status;

      if ((status !== 503 && status !== 429) || attempt === 3) {
        throw error;
      }

      await new Promise((resolve) =>
        setTimeout(resolve, attempt * 2000)
      );
    }
  }

  throw new Error("Gemini did not return a response.");
}

export async function POST(request: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const description = body.description;

    if (
      typeof description !== "string" ||
      description.trim().length === 0 ||
      description.length > 2000
    ) {
      return NextResponse.json(
        { error: "Please enter a description under 2000 characters." },
        { status: 400 }
      );
    }

    const response = await generateWithRetry(description);
    const result = JSON.parse(response.text ?? "{}");

    const validation = workloadsSchema.safeParse(result);

    if (!validation.success) {
      console.error("AI response validation failed:", validation.error);

      return NextResponse.json(
        { error: "AI returned incomplete or invalid workload data. Please try manual entry." },
        { status: 422 }
      );
    }

    return NextResponse.json(validation.data);
  } catch (error) {
    console.error("Workload parsing failed:", error);

    return NextResponse.json(
      {
        error:
          "Unable to understand the description. Please try manual entry.",
      },
      { status: 500 }
    );
  }
}
