# TokenWise — LLM Cost Optimizer

**AI Cost Intelligence | Stop overpaying for AI. Start optimizing.**

TokenWise is an AI cost optimization dashboard that helps developers and teams analyze their Large Language Model (LLM) workloads, compare alternative AI models, and estimate potential cost savings.

## Live Demo

- **Live Application:** https://tokenwise-kohl-xi.vercel.app/
- **GitHub Repository:** https://github.com/keshriprernajbp-dev/tokenwise

## Demo Video

Watch the [TokenWise project demo](https://youtu.be/Hxh3touW3k4).

## Features

### 1. Workload Management
- Add, edit, and delete AI workloads.
- Track AI provider, model, monthly requests, and token usage.
- Store workload data in Supabase.
- Persist data across page refreshes.

### 2. AI-Powered Workload Analysis
- Describe workloads using natural language.
- Extract workload details using Google's Gemini API.
- Review and edit extracted information before saving.
- Validate workload information before approval.

### 3. LLM Cost Calculation
- Calculate estimated monthly AI API costs.
- Compare current model costs with alternative models.
- Estimate monthly and annual savings.
- Use token-based pricing calculations.

### 4. Optimization Recommendations
- Discover potentially cheaper model alternatives.
- Compare estimated costs and savings.
- Consider workload quality requirements when evaluating alternatives.
- Support up to three alternatives per workload where available.

**Note:** Cost and savings figures are estimates based on configured pricing data and usage assumptions. Model suitability should be validated through workload-specific testing.

### 5. Database and Authentication
- Supabase PostgreSQL database integration.
- Anonymous authentication.
- User-specific workload ownership.
- Row Level Security (RLS).
- Database policies for SELECT, INSERT, UPDATE, and DELETE operations.

## Screenshots

### Dashboard
![TokenWise Dashboard](public/screenshots/dashboard.png)

### Optimization Recommendations
![Optimization Recommendations](public/screenshots/recommendations.png)

### Add Workload
![Add Workload Form](public/screenshots/add-workload.png)

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Supabase | Database and authentication |
| Google Gemini API | AI-powered workload parsing |
| Zod | Data validation |
| Vercel | Deployment |
| Git & GitHub | Version control |

## Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm
- Supabase account
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/keshriprernajbp-dev/tokenwise.git
cd tokenwise
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholders with your own credentials.

**Security:** Never commit `.env.local` or expose private API keys in client-side code. Keep Supabase secret keys server-side only.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for production

```bash
npm run build
```

## Database Setup

TokenWise uses Supabase PostgreSQL to store workload information.

The `workloads` table stores:

- Workload name
- AI provider and model
- Monthly request count
- Input and output tokens
- Task type and quality requirements
- User ownership
- Creation timestamp

Row Level Security ensures authenticated users can access only their own workload records.

## Example Cost Analysis

The following figures illustrate the sample workloads configured in the application.

| Metric | Estimated amount |
|---|---:|
| Current monthly spend | $977.50 |
| Potential monthly spend | $358.00 |
| Potential monthly savings | $619.50 |
| Potential annual savings | $7,434.00 |

Actual costs depend on usage, configured model pricing, and workload requirements.

## Project Objective

The goal of TokenWise is to make AI infrastructure spending more transparent by helping users understand their LLM usage, evaluate alternative models, and make informed cost optimization decisions.

## Lighthouse Performance Results

Lighthouse testing was performed on the deployed TokenWise application using PageSpeed Insights on December 16, 2026.

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 100 | 90 |
| Accessibility | 95 | 95 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

All required Lighthouse score targets were achieved.

### Lighthouse Screenshots

Mobile results:
- Performance: `public/screenshots/lighthouse-mobile-performance.png`
- Accessibility: `public/screenshots/lighthouse-mobile-accessibility.png`
- Best Practices: `public/screenshots/lighthouse-mobile-bestpractices.png`
- SEO: `public/screenshots/lighthouse-mobile-seo.png`

Desktop results:
- Performance: `public/screenshots/lighthouse-desktop-performance.png`
- Accessibility: `public/screenshots/lighthouse-desktop-accessibility.png`
- Best Practices: `public/screenshots/lighthouse-desktop-bestpractices.png`
- SEO: `public/screenshots/lighthouse-desktop-seo.png`

Note: Lighthouse scores are lab measurements and may vary between runs.

## Deployment

The application is deployed using Vercel and connected to the GitHub repository.

**Live URL:** https://tokenwise-kohl-xi.vercel.app/

---

**Built as part of the Credex Web Development Intern take-home assignment.**

*TokenWise © 2026 — Smarter AI Spending.*