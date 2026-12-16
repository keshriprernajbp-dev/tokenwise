# TokenWise — Model Tiers

## 1. Purpose

TokenWise groups language models into capability tiers to help users identify cost-saving opportunities while considering workload quality requirements.

The tiers are provisional engineering classifications, not universal rankings. Model suitability depends on the task, prompt, expected output quality, latency, and evaluation results.

## 2. Tier Definitions

### Frontier Tier

**Purpose:** Workloads requiring stronger reasoning, complex instructions, or high-quality outputs.

Typical workloads:
- Complex agentic workflows
- Advanced reasoning
- Difficult code generation
- Complex RAG and question answering

Optimization policy:
- Recommend models classified as Frontier.
- Do not automatically downgrade workloads marked "Must stay frontier".
- Evaluate alternatives against task-specific quality requirements.

### Mid-Tier

**Purpose:** General-purpose workloads where a balance between quality, speed, and cost is acceptable.

Typical workloads:
- General chat
- Customer support
- Standard summarization
- Routine code generation
- Standard RAG applications

Optimization policy:
- Consider Mid-Tier models for workloads marked "Good enough is fine".
- Require capability evidence before recommending a downgrade.

**Current implementation:** No model is currently assigned to this tier in the TokenWise pricing configuration.

### Budget Tier

**Purpose:** Simpler, repetitive, or high-volume tasks where cost efficiency is important.

Typical workloads:
- Classification
- Information extraction
- Simple summarization
- Structured data processing

Optimization policy:
- Consider Budget models for workloads marked "Cheapest that works".
- Validate output quality before using a cheaper model in production.

## 3. Current Model Classification

The following classifications reflect the current `src/app/lib/costEngine.ts` configuration.

| Provider | Model | Assigned tier | Status |
|---|---|---|---|
| OpenAI | GPT-4o | Frontier | Deprecated |
| Google | Gemini 2.5 Flash-Lite | Budget | Legacy model; availability requires verification |
| Anthropic | Claude Sonnet 4.6 | Frontier | Active |
| Anthropic | Claude Sonnet 5 | Frontier | Active |

No Mid-Tier model is currently configured.

These are application-level classifications, not claims that the models have identical performance across tasks.

## 4. Evidence and Classification Rationale

### OpenAI GPT-4o — Frontier

OpenAI describes GPT-4o as a high-intelligence, multimodal model with text and image input capabilities. Its historical system card documents evaluations across text, coding, vision, and other capabilities.

It is classified as Frontier in the current application because of its intended role as a higher-capability model. However, OpenAI now marks GPT-4o as deprecated, so it should not be treated as a new-model recommendation.

Sources:
- https://developers.openai.com/api/docs/models/gpt-4o
- https://cdn.openai.com/gpt-4o-system-card.pdf

### Google Gemini 2.5 Flash-Lite — Budget

This model is classified as Budget because it was designed as a cost-efficient Flash-Lite model.

Its lower pricing makes it a potential candidate for simpler and high-volume workloads. However, lower cost alone does not establish task suitability.

Google's current model documentation should be checked before relying on this legacy model for new workloads.

Sources:
- https://ai.google.dev/gemini-api/docs/models
- https://ai.google.dev/gemini-api/docs/deprecations

### Anthropic Claude Sonnet 4.6 — Frontier

Anthropic's published system card includes evaluations covering coding, reasoning, computer use, and other capabilities.

These evaluations provide evidence of its capabilities, but benchmark results should not be interpreted as guarantees for every application.

Sources:
- https://www.anthropic.com/news/claude-sonnet-4-6
- https://assets.claude.com/bbd8ef16d70b7a1665f14f306ee88b53f686aa75.pdf

### Anthropic Claude Sonnet 5 — Frontier

Anthropic's published system card reports evaluations across coding, reasoning, computer use, and knowledge-work tasks.

The model is classified as Frontier in the current application based on its intended role and published capability evaluations.

Sources:
- https://www.anthropic.com/news/claude-sonnet-5
- https://assets.claude.com/283ef97c476cf442c91d9a37d5b214242a55bb92.pdf

## 5. Quality Requirement Mapping

| User requirement | Recommendation policy |
|---|---|
| Must stay frontier | Only recommend active Frontier models |
| Good enough is fine | Consider suitable Mid-Tier and Frontier models |
| Cheapest that works | Consider all active tiers, subject to task suitability |

The current implementation excludes the same model and deprecated alternatives when generating new recommendations.

## 6. Recommendation Limitations

- Model tiers are provisional and maintained manually.
- Benchmark scores are not directly comparable when evaluation methods differ.
- A model performing well on coding benchmarks may not be the best choice for classification or customer support.
- The application does not currently run its own task-specific quality benchmarks.
- A lower token price does not guarantee lower total operating cost or equivalent output quality.
- Deprecated or unavailable models must not be recommended as new alternatives.

## 7. Future Improvements

- Add models from additional providers.
- Populate the Mid-Tier category with evaluated models.
- Add benchmark-based, task-specific quality comparisons.
- Introduce workload-specific quality testing.
- Review model availability and pricing regularly.
- Allow users to configure their own quality constraints.

## 8. Conclusion

TokenWise uses model tiers as a starting point for deterministic cost optimization. The classifications help narrow down potential alternatives, while actual workload requirements and quality validation remain essential before adopting a recommendation.