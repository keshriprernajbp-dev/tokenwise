# TokenWise — Architecture

## 1. System Overview

TokenWise is a web application designed to help teams estimate monthly Large Language Model (LLM) API spending and identify potentially cheaper model alternatives.

The application combines a Next.js frontend, Supabase persistence, a deterministic TypeScript cost engine, and Google Gemini for natural-language workload extraction.

AI is restricted to workload extraction. Pricing calculations, model recommendations, and savings estimates are handled by deterministic application logic.

## 2. Architecture Diagram

```mermaid
flowchart TD
    A[User / Browser] --> B[Next.js Dashboard]
    B --> C[Manual Workload Entry]
    B --> D[AI Workload Intake]
    D --> E[Next.js API Route]
    E --> F[Google Gemini API]
    F --> E
    E --> G[Zod Validation]
    G --> B
    B --> H[Supabase Authentication]
    B --> I[Supabase Workloads Database]
    B --> J[Deterministic Cost Engine]
    J --> K[Model Recommendation Engine]
    K --> L[Savings Calculation]
    L --> B
```

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack React framework and API routes |
| React | Interactive dashboard |
| TypeScript | Static type checking |
| Tailwind CSS | Responsive user interface |
| Supabase | PostgreSQL database and anonymous authentication |
| Google Gemini | Natural-language workload extraction |
| Zod | AI response validation |
| Vitest | Automated unit and schema tests |
| GitHub Actions | Continuous integration |
| Vercel | Production deployment |

### Stack justification

Next.js provides frontend and server-side API functionality in one application. TypeScript improves maintainability and helps identify errors during development.

Supabase provides managed PostgreSQL storage and authentication. Gemini handles natural-language extraction, while deterministic TypeScript functions handle financial calculations.

Vitest provides automated testing, and GitHub Actions executes quality checks when changes are pushed to the repository.

## 4. Application Structure

The main application files are organized as follows:

```text
tokenwise/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   └── app/
│       ├── api/
│       │   └── parse-workload/
│       │       └── route.ts
│       ├── lib/
│       │   ├── costEngine.ts
│       │   ├── costEngine.test.ts
│       │   ├── supabase.ts
│       │   └── supabaseAdmin.ts
│       ├── page.tsx
│       ├── workloadSchema.ts
│       └── workloadSchema.test.ts
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── TESTS.md
├── README.md
├── vitest.config.ts
└── package.json
```

## 5. Data Flow

### Workload entry

1. A user enters workload information manually or describes it in plain English.
2. The frontend sends natural-language descriptions to the server-side parsing API.
3. Gemini extracts structured workload information.
4. The API parses the JSON response and validates it using Zod.
5. Invalid responses are rejected.
6. The user reviews and approves extracted information.
7. Approved workloads are saved to Supabase.
8. The dashboard retrieves and displays the user's saved workloads.

### Cost calculation

1. The cost engine reads the selected provider and model.
2. It retrieves the corresponding pricing configuration.
3. Monthly input and output token usage is calculated.
4. Current workload cost is calculated deterministically.
5. Eligible cheaper alternatives are identified.
6. Potential monthly and annual savings are calculated.
7. The dashboard displays the results.

The cost engine does not use an LLM to determine prices or calculate savings.

## 6. Cost Engine Design

The cost engine is implemented in:

`src/app/lib/costEngine.ts`

For each workload, monthly input and output costs are calculated separately using the configured price per million tokens.

The basic calculation is:

```text
Input Cost =
(requests × input tokens × input price) / 1,000,000

Output Cost =
(requests × output tokens × output price) / 1,000,000

Monthly Cost = Input Cost + Output Cost
```

The recommendation engine:
- Checks configured model availability and pricing status.
- Excludes the current model from alternative recommendations.
- Filters alternatives based on the workload's quality requirement.
- Sorts eligible alternatives by estimated cost.
- Returns up to three alternatives.

Savings are calculated by comparing the current workload cost against the selected optimized cost.

## 7. Authentication and Database Design

Supabase is used for persistent workload storage.

The `workloads` table contains:
- Workload ID
- User ID
- Workload name
- Provider and model
- Monthly request volume
- Average input and output tokens
- Task type
- Quality requirement
- Repeated prefix percentage
- Percentage of requests that can wait

Anonymous authentication provides a user session without requiring a traditional account registration flow.

Row Level Security (RLS) policies restrict database operations to records associated with the authenticated user's ID.

## 8. LLM Cost and Latency Controls

- Natural-language input is limited to 2,000 characters.
- Gemini calls are made through a server-side API route.
- The API retries selected temporary 429 and 503 failures up to three attempts.
- Increasing delays are applied between retry attempts.
- AI responses are validated with Zod.
- Invalid responses are rejected.
- Manual workload entry remains available when AI parsing fails.
- API credentials are stored in environment variables and are not included in client-side code.

**Current limitation:** Persistent daily spending caps and IP-based rate limiting have not yet been implemented. Gemini usage and latency therefore depend on provider quotas and response times. These controls remain production requirements.

## 9. Security and Data Protection

- Supabase anonymous authentication provides user sessions.
- Row Level Security restricts workload access to authenticated users' own records.
- Database operations use the Supabase client.
- The Supabase secret key is not used in browser code.
- Credentials are stored in environment variables.
- `.env.local` is excluded from Git.
- Public sharing of workload reports is not currently implemented.

## 10. Scaling to 10,000 Reports per Day

The current application is a prototype and has not been load-tested at this scale.

A production version could scale through:

1. Vercel deployment for application requests.
2. Supabase connection management and database indexing.
3. Pagination for large workload collections.
4. Request rate limiting and abuse protection.
5. Background jobs for expensive report generation.
6. Caching for frequently accessed pricing data.
7. Monitoring API latency, errors, and provider usage.
8. Daily usage limits and spending alerts for AI requests.

At 10,000 reports per day, the system would require load testing, database capacity planning, and monitoring before production-scale claims could be made.

## 11. Current Limitations and Future Improvements

The current implementation has the following limitations:

- The pricing catalogue contains a limited set of models.
- Only OpenAI, Google, and Anthropic are supported.
- Prompt caching and batch pricing are documented but not implemented in the calculation engine.
- Routing and committed-capacity savings are not implemented.
- Public shareable reports and lead capture are not implemented.
- Persistent AI spending caps and IP-based rate limiting are not implemented.
- Performance at 10,000 reports per day has not been tested.

Future development can address these gaps by expanding provider support, implementing additional pricing levers, adding lead capture and report sharing, and introducing stronger abuse protection.

These limitations distinguish implemented functionality from proposed improvements.