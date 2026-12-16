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
## Day 5 — December 15, 2026

### What I built
- Integrated Supabase for persistent workload storage.
- Configured Supabase anonymous authentication.
- Created the workloads database table with the required fields.
- Enabled Row Level Security (RLS) and configured policies for user-specific data access.
- Connected workload creation, editing, and deletion to Supabase.
- Implemented automatic loading and persistence of workload data.
- Configured environment variables for local development and Vercel deployment.

### Challenges
- Configured Supabase authentication and database permissions.
- Resolved environment variable issues during deployment.
- Fixed database integration and TypeScript errors.

### Next steps
- Verify production functionality.
- Complete responsive UI and error-handling checks.
- Perform final build and deployment verification.

## Day 6 — December 16, 2026

### What I built
- Completed production build verification using `npm run build`.
- Verified TypeScript compilation using `npx tsc --noEmit`.
- Tested the dashboard in a responsive mobile viewport.
- Tested AI-powered workload extraction and review before saving.
- Verified workload persistence after refreshing the application.
- Tested workload creation, editing, and deletion.
- Improved model recommendation eligibility for workloads marked "Good enough is fine".
- Verified monthly cost calculations and savings estimates.
- Updated the project documentation and pushed the latest changes to GitHub.
- Verified the latest production deployment on Vercel.

### Challenges
- Tested model recommendation filtering against workload quality requirements.
- Checked cost calculations and resolved duplicate workload entries.
- Verified production environment configuration.

### Current limitations
- Model recommendations are estimates and require workload-specific benchmarking before production use.
- Pricing may change and should be reverified against official provider documentation.
- Advanced features such as prompt caching, batch pricing, automatic model routing, and spending controls are not fully implemented.