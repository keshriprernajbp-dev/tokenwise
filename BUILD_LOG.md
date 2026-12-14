# Build Log — TokenWise

## Day 1 — December 11, 2026

### What I built
- Set up the project using Next.js, TypeScript, ESLint, and Tailwind CSS.
- Created the initial TokenWise dashboard interface.
- Added summary cards for current spend, optimized spend, and potential savings.
- Added a workload table and an initial workload input section.

### Deployment and version control
- Created a public GitHub repository.
- Committed the initial dashboard implementation.
- Connected the repository to Vercel.
- Successfully deployed the application to production.
- Verified that the deployed website loads correctly.

### Challenges
- Configured GitHub repository access in Vercel before importing the project.
- Completed the initial production deployment.

### Next steps
- Implement functional workload input and editing.
- Add workload persistence.
- Begin developing the deterministic LLM cost calculation engine.

### Current limitations
- Dashboard workload data and cost figures are placeholders.
- Workload actions and cost calculations are not functional yet.

## Day 2 — December 12, 2026

### What I built
- Implemented functional workload creation, editing, and deletion.
- Added workload fields for provider, model, requests, input tokens, and output tokens.
- Added task type and quality requirements.
- Implemented local storage persistence so workloads remain available after refreshing.
- Started the deterministic cost engine and documented model pricing.

### Challenges
- Fixed TypeScript errors and handled missing or invalid workload values.
- Organized the cost calculation logic into a separate module.

### Next steps
- Add AI-powered workload extraction.
- Validate extracted workload information before saving.

## Day 3 — December 13, 2026

### What I built
- Integrated Google's Gemini API for natural-language workload extraction.
- Added a backend API route for parsing workload descriptions.
- Implemented Zod schema validation for extracted data.
- Added a review interface so users can check and edit extracted information before saving.
- Added error handling and fallback behavior when AI parsing fails.

### Challenges
- Configured Gemini API access and handled API availability errors.
- Fixed schema validation and TypeScript issues.

### Next steps
- Complete model pricing calculations.
- Add model recommendations and cost comparison charts.

## Day 4 — December 14, 2026

### What I built
- Implemented deterministic LLM workload cost calculations using documented model pricing.
- Added model recommendations based on workload quality requirements.
- Displayed current and optimized monthly spending.
- Calculated potential monthly and annual savings.
- Added a monthly cost comparison chart.
- Updated the pricing and model tier documentation.

### Challenges
- Corrected model pricing information using official provider sources.
- Handled TypeScript nullability issues in cost calculations.
- Applied quality-based eligibility rules to model recommendations.

### Next steps
- Implement backend persistence and lead capture.
- Add shareable optimization results.
- Implement rate limiting and LLM spending controls.

### Current limitations
- Model recommendations are based on provisional model tiers and pricing, not verified workload-specific benchmark equivalence.
- Prompt caching, batch pricing, routing, and committed-capacity discounts are not fully implemented yet.