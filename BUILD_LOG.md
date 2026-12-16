# TokenWise — Build Log

## Day 1 — 2026-12-11

**Hours worked:** 4

**Shipped today:**
- Set up the project using Next.js, TypeScript, ESLint, and Tailwind CSS.
- Created the initial TokenWise dashboard with spending summary cards and a workload table.
- Created the GitHub repository and connected it to Vercel.
- Successfully deployed the initial application.

**Learned:**
- Next.js project structure, deployment workflow, and GitHub integration.

**Stuck on:**
- Configuring repository access and completing the initial production deployment.

**Tomorrow:**
- Implement functional workload management and persistent storage.

## Day 2 — 2026-12-12

**Hours worked:** 5

**Shipped today:**
- Implemented workload creation, editing, and deletion.
- Added provider, model, request volume, token usage, task type, and quality fields.
- Added local storage persistence.
- Started the deterministic cost engine and pricing documentation.

**Learned:**
- React state management, browser storage, and separating calculation logic from UI components.

**Stuck on:**
- Resolving TypeScript errors and handling invalid or missing workload values.

**Tomorrow:**
- Integrate AI-powered workload extraction and validation.

## Day 3 — 2026-12-13

**Hours worked:** 5

**Shipped today:**
- Integrated Google's Gemini API for natural-language workload extraction.
- Created a server-side parsing API route.
- Added Zod schema validation.
- Implemented a review and approval interface for extracted workloads.
- Added error handling and manual-entry fallback.

**Learned:**
- Server-side API integration, structured AI outputs, schema validation, and error handling.

**Stuck on:**
- Handling temporary API availability errors and ensuring extracted data matches the expected schema.

**Tomorrow:**
- Complete deterministic cost calculations and model recommendations.

## Day 4 — 2026-12-14

**Hours worked:** 5

**Shipped today:**
- Implemented deterministic monthly workload cost calculations.
- Added model recommendations based on quality requirements.
- Added monthly and annual savings calculations.
- Implemented a cost comparison chart.
- Updated pricing and model tier documentation.

**Learned:**
- Token-based pricing calculations, model comparison, and separating deterministic business logic from AI functionality.

**Stuck on:**
- Verifying pricing information and applying quality-based recommendation rules.

**Tomorrow:**
- Implement persistent backend storage and authentication.

## Day 5 — 2026-12-15

**Hours worked:** 6

**Shipped today:**
- Integrated Supabase for persistent workload storage.
- Configured anonymous authentication.
- Created the workloads database table.
- Enabled Row Level Security and configured user-specific policies.
- Connected workload creation, editing, and deletion to Supabase.
- Configured environment variables and production deployment settings.

**Learned:**
- Database integration, authentication, Row Level Security, and environment configuration.

**Stuck on:**
- Resolving database permissions and deployment environment variable issues.

**Tomorrow:**
- Complete testing, documentation, and production verification.

## Day 6 — 2026-12-16

**Hours worked:** 5

**Shipped today:**
- Verified production build and TypeScript compilation.
- Tested responsive dashboard behavior.
- Tested AI workload extraction and approval.
- Verified workload persistence after refreshing.
- Added 11 automated tests using Vitest.
- Added GitHub Actions CI for linting, type checking, and automated tests.
- Fixed the root layout TypeScript error detected by GitHub Actions.
- Updated architecture and build documentation.
- Verified the latest GitHub Actions run passed.

**Learned:**
- Automated testing, continuous integration, production verification, and documenting technical trade-offs.

**Stuck on:**
- Resolving a TypeScript error that appeared in the GitHub Actions environment despite local checks passing.
