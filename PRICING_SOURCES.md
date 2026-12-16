# TokenWise — Pricing Sources

**Last verified:** December 16, 2026

All prices are in USD per 1 million tokens unless otherwise stated. Prices depend on provider, model, processing mode, and eligibility.

## 1. Base Model Pricing

| Provider | Model | Input price | Output price | Status |
|---|---|---:|---:|---|
| OpenAI | GPT-4o | $4.25 | $17.00 | Deprecated |
| Google | Gemini 2.5 Flash-Lite | $0.10 | $0.40 | Retired / Legacy |
| Google | Gemini 3.5 Flash-Lite | $0.30 | $2.50 | Proposed replacement; not implemented |
| Anthropic | Claude Sonnet 4.6 | $3.00 | $15.00 | Listed |
| Anthropic | Claude Sonnet 5 | $2.00 | $10.00 | Listed |

The current application configuration still contains Gemini 2.5 Flash-Lite. It should not be treated as a currently available model recommendation. Gemini 3.5 Flash-Lite is documented as a possible replacement but has not yet been added to the cost engine.

## 2. Official Pricing Sources

### OpenAI — GPT-4o

- Official pricing: https://developers.openai.com/api/docs/pricing
- Model documentation: https://developers.openai.com/api/docs/models/gpt-4o
- Standard input: $4.25 / million tokens
- Standard output: $17.00 / million tokens
- Cached input: $2.125 / million tokens
- Batch input: $1.25 / million tokens
- Batch output: $5.00 / million tokens
- Status: Deprecated

### Google — Gemini 2.5 Flash-Lite

- Official pricing: https://ai.google.dev/gemini-api/docs/pricing
- Model documentation: https://ai.google.dev/gemini-api/docs/models
- Historical standard input: $0.10 / million tokens
- Historical standard output: $0.40 / million tokens
- Listed cached input: $0.01 / million tokens
- Status: Retired / Legacy

These rates are retained for documenting the existing prototype configuration, not as a recommendation to deploy a new workload on this model.

### Google — Gemini 3.5 Flash-Lite

- Official pricing: https://cloud.google.com/model-garden/pricing
- Model documentation: https://docs.cloud.google.com/gemini/platform/models/guides/gemini-3-5-flash-lite
- Standard global input: $0.30 / million tokens
- Standard global output: $2.50 / million tokens
- Cached input: $0.03 / million tokens
- Batch/Flex input: $0.15 / million tokens
- Batch/Flex output: $1.25 / million tokens
- Status: Proposed replacement; not implemented

Google's pricing page distinguishes global and non-global processing rates. The figures above are the listed global rates. Confirm the applicable Google platform and region before using them in production calculations.

### Anthropic — Claude Sonnet 4.6

- Official pricing: https://platform.claude.com/docs/en/about-claude/pricing
- Standard input: $3.00 / million tokens
- Standard output: $15.00 / million tokens
- Five-minute cache write: $3.75 / million tokens
- One-hour cache write: $6.00 / million tokens
- Cache read: $0.30 / million tokens
- Status: Listed

### Anthropic — Claude Sonnet 5

- Official pricing: https://platform.claude.com/docs/en/about-claude/pricing
- Official announcement: https://www.anthropic.com/news/claude-sonnet-5
- Standard input: $2.00 / million tokens
- Standard output: $10.00 / million tokens
- Five-minute cache write: $2.50 / million tokens
- One-hour cache write: $4.00 / million tokens
- Cache read: $0.20 / million tokens
- Status: Listed

Anthropic model lifecycle information:

https://docs.anthropic.com/en/docs/about-claude/model-deprecations

## 3. Prompt Caching Pricing

Prompt caching can reduce repeated input processing costs when requests meet provider-specific caching requirements.

| Provider | Model | Cache write | Cache read |
|---|---|---:|---:|
| OpenAI | GPT-4o | No separate write rate listed | $2.125 / MTok |
| Google | Gemini 2.5 Flash-Lite | Historical rate not independently confirmed here | $0.01 / MTok |
| Google | Gemini 3.5 Flash-Lite | $0.03 / MTok listed | $0.03 / MTok |
| Anthropic | Claude Sonnet 4.6 | $3.75 (5 min), $6.00 (1 hour) | $0.30 / MTok |
| Anthropic | Claude Sonnet 5 | $2.50 (5 min), $4.00 (1 hour) | $0.20 / MTok |

Google also lists cache storage charges separately. For Gemini 3.5 Flash-Lite, the listed storage price is $1.00 per million tokens per hour.

Sources:
- https://developers.openai.com/api/docs/guides/prompt-caching
- https://ai.google.dev/gemini-api/docs/caching
- https://platform.claude.com/docs/en/build-with-claude/prompt-caching

## 4. Batch Processing Pricing

Batch processing supports eligible asynchronous requests at reduced prices.

| Provider | Model | Batch input | Batch output |
|---|---|---:|---:|
| OpenAI | GPT-4o | $1.25 | $5.00 |
| Google | Gemini 3.5 Flash-Lite | $0.15 | $1.25 |
| Anthropic | Claude Sonnet 4.6 | $1.50 | $7.50 |
| Anthropic | Claude Sonnet 5 | $1.00 | $5.00 |

Anthropic's batch figures represent a 50% discount on the listed standard token rates for eligible requests.

Sources:
- https://developers.openai.com/api/docs/guides/batch
- https://cloud.google.com/model-garden/pricing
- https://platform.claude.com/docs/en/build-with-claude/batch-processing

## 5. Committed Capacity Assumption

For the assignment's committed-capacity scenario, TokenWise uses a hypothetical flat 20% discount against eligible standard token costs.

This is an application-level modeling assumption, not a quoted or guaranteed discount from any provider.

Actual committed-use discounts depend on provider contracts, minimum commitments, eligibility, and usage terms.

## 6. Calculation Assumptions

- All displayed prices are in USD.
- Prices are per million tokens.
- Input and output tokens are billed separately.
- Monthly estimates use average input and output tokens per request.
- Standard paid API rates are used for the base cost calculation.
- Taxes, currency conversion, and additional tool charges are excluded.
- Caching and batch rates are documented separately from standard rates.
- Discounts must only be applied to eligible token usage.
- Provider pricing, model availability, and billing conditions can change.

## 7. Implementation Status

The current TokenWise cost engine implements standard input/output token pricing for four configured model entries.

The following pricing information is documented but is not currently implemented as active optimization calculations:

- Prompt-cache write and read pricing.
- Batch processing discounts.
- Routing-based cost reductions.
- Committed-capacity assumptions.

Gemini 2.5 Flash-Lite is retained in the existing configuration as a legacy entry and requires replacement before being treated as a current recommendation.

Gemini 3.5 Flash-Lite is documented as a proposed replacement, but its pricing has not yet been integrated into the application.

These features must not be presented as realized savings in the current application.

## 8. Cost Calculation Formula

For a workload with monthly requests and average input/output tokens:

```text
Monthly Input Cost =
(requests × input tokens × input price) / 1,000,000

Monthly Output Cost =
(requests × output tokens × output price) / 1,000,000

Total Monthly Cost =
Monthly Input Cost + Monthly Output Cost
```

The current cost engine uses this deterministic calculation to estimate workload costs.

## 9. Pricing Maintenance

Pricing should be checked against official provider documentation before each production release.

Changes to model availability, pricing, cache rates, and batch discounts should be reflected in both the pricing configuration and this document.