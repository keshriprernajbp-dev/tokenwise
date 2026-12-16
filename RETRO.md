# TokenWise — Engineering Retrospective

## 1. What was the hardest bug you encountered, and how did you debug it?

The most challenging part of building TokenWise was integrating Supabase authentication and persistent workload storage without breaking the existing dashboard functionality.

Initially, the application relied on browser local storage. Moving to Supabase required changes to how workloads were created, updated, deleted, and retrieved. I also had to understand anonymous authentication, database permissions, and Row Level Security policies.

One important challenge was ensuring that each user could access only their own workload records. I addressed this by enabling anonymous authentication, associating database records with authenticated user IDs, and configuring separate policies for reading, inserting, updating, and deleting records. I then tested workload operations and checked whether changes remained available after refreshing the application.

Another issue appeared during production deployment when the application failed because the Supabase URL environment variable was missing. Instead of changing application logic unnecessarily, I investigated the Vercel deployment logs, identified the missing configuration, added the required environment variables, and redeployed the application.

I also encountered a TypeScript issue in the root layout that was detected by GitHub Actions. I reviewed the error, corrected the component's children type using ReactNode, and pushed the fix. The next CI run passed.

These experiences taught me that debugging is not limited to reading application code. It also involves checking database configuration, environment variables, deployment logs, and automated test results. I learned to investigate errors systematically instead of making random changes.

## 2. What technical decision did you reverse, and what made you change your mind?

One important decision I reversed was using browser local storage as the primary persistence mechanism.

At the beginning, local storage was sufficient for demonstrating workload creation, editing, and deletion. It was straightforward to implement and allowed me to focus on the dashboard interface and cost calculation logic without introducing backend complexity immediately.

However, as I reviewed the assignment requirements and considered how an actual user would use TokenWise, I realized that local storage was not a suitable long-term solution. Data was tied to an individual browser, and the application lacked a proper backend foundation for user-specific workload records.

I therefore decided to integrate Supabase. This involved creating a workloads table, configuring anonymous authentication, enabling Row Level Security, and connecting the existing workload operations to the database. I also configured the necessary environment variables for the production deployment.

This decision required additional development and debugging because the frontend had to communicate with the database correctly. I had to ensure that adding, editing, and deleting workloads continued to work as expected after changing the persistence layer.

In retrospect, local storage was useful during the initial prototype stage, but it was not sufficient for the intended product direction. The change improved the application's data persistence and provided a better foundation for future functionality.

The experience taught me that technical decisions should be evaluated against the product's actual requirements. A solution that is convenient at the beginning may need to be replaced as the project becomes more complex.

## 3. How did your AI prompt evolve? Include an example of an input that could break it.

The first version of my AI integration focused on extracting workload information from plain-English descriptions. However, I realized that generating JSON alone was not enough. The application also needed predictable fields, valid values, and a reliable way to handle incomplete information.

I refined the prompt to specify the required fields, supported providers, task types, and quality requirements. I also instructed Gemini to return JSON and use null for unknown numeric values instead of inventing information.

For example, an input such as "We use GPT-4o for customer support" does not contain a request count or token usage. A weak prompt could cause the model to guess these missing values, producing misleading cost estimates. My revised prompt explicitly tells the model not to invent missing information.

I then added Zod schema validation to check whether the generated response contains the expected structure and allowed values. The API also validates the user's description length and handles temporary 429 and 503 errors through retry logic. If parsing or validation fails, the application provides a manual-entry fallback.

The extracted information is shown to the user for review before it is approved and added as a workload. This is important because schema validation checks the structure and allowed values, but it cannot guarantee that every extracted fact is correct.

One limitation is that the current schema supports only the providers and fields configured in the application. It does not automatically understand every possible provider or pricing structure.

This process taught me that reliable AI integration requires clear instructions, structured validation, error handling, and human review. The quality of an AI feature depends on the complete workflow, not only the prompt.

## 4. How did you use AI coding tools? What did you not trust, and what mistakes did you catch?

I used AI coding assistance throughout the development of TokenWise to understand unfamiliar concepts, troubleshoot errors, improve implementation, and organize project documentation.

It was particularly useful when working with Next.js, Supabase, Gemini integration, TypeScript, and automated testing. I used it to understand error messages, explore possible solutions, and break larger tasks into smaller implementation steps.

However, I did not treat generated code as automatically correct. I reviewed the suggested changes, checked whether they matched the existing project structure, and ran commands such as TypeScript checks, linting, tests, and production builds to verify the results.

One example was the root layout TypeScript issue discovered by GitHub Actions. The workflow reported an error involving the layout props type. I reviewed the error and corrected the component's children type using ReactNode. After pushing the fix, the subsequent GitHub Actions run passed.

I also learned not to trust AI-generated model recommendations or pricing information without checking the assumptions and source documentation. Incorrect pricing could produce misleading savings estimates and reduce confidence in the product.

For this reason, I kept cost calculations deterministic and used automated tests to verify important calculations. Gemini was restricted to workload extraction rather than making pricing or savings decisions.

I also used validation to reduce the risk of accepting incomplete or incorrectly structured AI responses.

My main learning was that AI tools can accelerate development, but the developer remains responsible for reviewing code, checking assumptions, running tests, and verifying the final application. Using AI effectively means treating it as an assistant rather than a replacement for engineering judgment.

## 5. How would you rate yourself across the following areas?

I evaluated my performance across five areas based on the work completed during the six-day assignment.

### Discipline — 8/10

I maintained progress throughout the assignment and divided development into daily stages. I created commits, pushed changes to GitHub, tested features, and maintained a build log. I also continued working through technical issues instead of leaving them unresolved. I could improve further by allocating more time for final requirement checks and documentation earlier in the project.

### Code Quality — 7/10

I used TypeScript, separated cost calculation logic into its own module, added Zod validation, and introduced automated tests using Vitest. I also configured GitHub Actions to run linting, type checking, and tests. However, the project still has limitations, including incomplete MVP features and areas requiring additional integration testing.

### Design — 7/10

I focused on making the dashboard understandable and practical. It includes spending summaries, workload management, model recommendations,