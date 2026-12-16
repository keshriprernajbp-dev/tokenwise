# TokenWise — AI Prompts and Validation

## 1. Purpose

TokenWise uses Google's Gemini API only for natural-language workload extraction.

Users can describe their AI workloads in plain English. Gemini converts the description into structured JSON that the application validates before displaying it for user review.

Cost calculations and model recommendations are handled by deterministic application code, not by the AI model.

## 2. Model and Integration

- **Provider:** Google Gemini
- **Model:** `gemini-3.5-flash-lite`
- **SDK:** `@google/genai`
- **API route:** `src/app/api/parse-workload/route.ts`
- **Validation library:** Zod
- **Response format:** JSON

The Gemini API key is stored in the server-side environment variable `GEMINI_API_KEY`. The key is not included in client-side code.

## 3. Workload Extraction Prompt

The following is the prompt currently used in the application:

```text
Extract AI workload details from this description:

"{description}"

Return only valid JSON with a "workloads" array.
Each workload must have:
name, provider, model, requests, inputTokens, outputTokens,
type, quality, repeatedPrefix, canWait.

Allowed providers: OpenAI, Google, Anthropic.
Allowed types: Chat, Classification/Extraction, Summarization,
Code Generation, RAG/Q&A, Agentic/Multi-step.
Allowed quality values: Must stay frontier, Good enough is fine,
Cheapest that works.

Use null for unknown numeric values. Never invent missing values.
```

### Prompt design decisions

- Requests structured JSON instead of conversational text.
- Specifies the expected workload fields.
- Restricts provider, task type, and quality values.
- Instructs the model to use `null` for unknown numeric values.
- Explicitly tells the model not to invent missing values.

These instructions help make the output predictable, but they do not guarantee correctness. The application validates the response before accepting it.

## 4. Expected Output Structure

The expected response has this general structure:

```json
{
  "workloads": [
    {
      "name": "Email Assistant",
      "provider": "OpenAI",
      "model": "GPT-4o",
      "requests": 10000,
      "inputTokens": 800,
      "outputTokens": 300,
      "type": "Chat",
      "quality": "Good enough is fine",
      "repeatedPrefix": null,
      "canWait": null
    }
  ]
}
```

This is an illustrative example of the expected structure, not a guaranteed AI response.

## 5. Schema Validation

The application uses the Zod schema exported from:

`src/app/workloadSchema.ts`

The schema validates:

| Field | Validation |
|---|---|
| name | Non-empty string |
| provider | OpenAI, Google, or Anthropic |
| model | Non-empty string |
| requests | Non-negative integer or null |
| inputTokens | Non-negative integer or null |
| outputTokens | Non-negative integer or null |
| type | One of the six supported task types |
| quality | One of the three supported quality values or null |
| repeatedPrefix | Number from 0 to 100 or null |
| canWait | Number from 0 to 100 or null |

The top-level response must contain a `workloads` array with at least one valid workload.

The API uses `workloadsSchema.safeParse()` to validate the generated result. Invalid output is rejected with HTTP 422.

## 6. Retry and Error Handling

The API implements the following behavior:

1. Checks whether the Gemini API key is configured.
2. Rejects empty descriptions and descriptions longer than 2,000 characters.
3. Sends the description to Gemini.
4. Retries temporary HTTP 429 and 503 errors up to three attempts, with increasing delays.
5. Parses the model response as JSON.
6. Validates the parsed data against the Zod schema.
7. Returns validated workload data to the frontend.

If parsing or validation fails, the API returns an error message and the user can use manual workload entry instead.

## 7. User Review

AI-extracted data is not automatically treated as final.

The frontend displays the extracted workload for review. Users can check the fields and approve the workload before adding it to their dashboard.

This reduces the risk of accepting incorrect or incomplete AI-generated information.

## 8. AI Usage Boundaries

Gemini is used only for extracting structured workload information.

The following operations are deterministic:

- Monthly workload cost calculation.
- Model alternative selection.
- Monthly savings calculation.
- Annual savings calculation.
- Quality-tier filtering.

This separation makes cost estimates reproducible and easier to test.

## 9. Limitations and Future Improvements

- The prompt currently supports three providers: OpenAI, Google, and Anthropic.
- The prompt does not independently verify whether a model name or price is current.
- Unknown numeric values are represented as null and require appropriate handling by the application.
- The current implementation does not include persistent daily API spending limits or IP-based rate limiting.
- More detailed prompt evaluation and API-level response tests would improve reliability.