
# Model Tiers

## Purpose

TokenWise groups language models into capability tiers to help users identify cost-saving opportunities without ignoring workload quality requirements.

These tiers are provisional decision categories, not universal rankings.

## 1. Frontier Tier

**Purpose:** Workloads requiring strong reasoning, complex instructions, or high-quality outputs.

Typical workloads:
- Complex agentic workflows
- Advanced reasoning
- Difficult code generation
- Complex RAG and question answering

Recommendation rule:
- Only recommend models documented as suitable for demanding workloads.
- Do not automatically downgrade workloads marked "Must stay frontier".

## 2. Mid-Tier

**Purpose:** General-purpose workloads where a balance between quality, speed, and cost is acceptable.

Typical workloads:
- Customer support
- General chat
- Summarization
- Standard code generation
- RAG applications

Recommendation rule:
- Consider mid-tier models for workloads marked "Good enough is fine".
- Require documented capability evidence before recommending a downgrade.

## 3. Budget Tier

**Purpose:** Simpler and repetitive tasks where low cost is important.

Typical workloads:
- Classification
- Information extraction
- Simple summarization
- Structured data processing

Recommendation rule:
- Consider budget models for workloads marked "Cheapest that works".
- Do not recommend a cheaper model without evidence that it can handle the task.

## Model Classification

Model classifications are provisional and should be reviewed against official documentation and published benchmarks.

| Provider | Model | Tier | Status |
|---|---|---|---|
| OpenAI | GPT-4o | Frontier | Deprecated |
| Google | Gemini 2.5 Flash-Lite | Budget | Available |
| Anthropic | Claude Sonnet 4.6 | Frontier | Active |
| Anthropic | Claude Sonnet 5 | Frontier | Active |

Deprecated or retired models must not be suggested as new alternatives. Existing workloads using them may still be included in cost estimates where pricing information is available.

Model classifications are initial assumptions, not proof of equivalent performance. Recommendations should be validated against the workload's actual requirements.

## Quality Requirements

| User requirement | Optimization policy |
|---|---|
| Must stay frontier | Keep recommendations within frontier tier |
| Good enough is fine | Consider mid-tier and frontier models |
| Cheapest that works | Consider all tiers, subject to task suitability |

## Evidence and Limitations

Model tiers must be supported by:
- Official model documentation
- Published provider benchmarks
- Relevant public evaluations
- Task-specific quality testing

A model's tier does not guarantee that it will perform equally well on every task.

All model prices must be verified against official provider pricing pages and documented in PRICING_SOURCES.md.

## Future Improvements

- Add benchmark-based model comparisons.
- Add task-specific quality evaluations.
- Update tiers when providers release new models.
- Allow users to define their own quality constraints.
