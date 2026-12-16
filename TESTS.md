# TokenWise — Testing Documentation

## 1. Overview

TokenWise uses Vitest for automated unit testing.

The current test suite contains **11 automated tests** covering deterministic cost calculations, model recommendations, savings calculations, and workload schema validation.

## 2. Testing Framework

- **Framework:** Vitest 3
- **Language:** TypeScript
- **Validation library:** Zod
- **Test environment:** Node.js

## 3. Test Files

| Test file | Number of tests | Purpose |
|---|---:|---|
| `src/app/lib/costEngine.test.ts` | 6 | Cost calculations and recommendations |
| `src/app/workloadSchema.test.ts` | 5 | Workload data validation |
| **Total** | **11** | |

## 4. Cost Engine Tests

File: `src/app/lib/costEngine.test.ts`

The six tests verify:

1. **Monthly cost calculation:** Checks that 10,000 requests with 800 input tokens and 300 output tokens using the configured GPT-4o pricing produce a monthly cost of $85.
2. **Unknown model handling:** Verifies that an unsupported provider/model combination returns `null`.
3. **Negative input handling:** Checks that negative request counts are rejected.
4. **Cheaper alternatives:** Verifies that the recommendation function returns cheaper model alternatives.
5. **Recommendation limit:** Checks that no more than three alternatives are returned.
6. **Savings calculation:** Verifies that a reduction from $100 to $60 produces $40 monthly savings and $480 annual savings.

## 5. Workload Schema Tests

File: `src/app/workloadSchema.test.ts`

The five tests verify:

1. A valid workload is accepted.
2. An unsupported provider is rejected.
3. A negative request count is rejected.
4. A repeated-prefix percentage above 100 is rejected.
5. An empty workloads array is rejected.

These tests help ensure that invalid or incomplete workload data is not accepted by the application schema.

## 6. Running Tests

Run all automated tests:

```bash
npm test
```

Run the TypeScript check:

```bash
npm run typecheck
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## 7. Continuous Integration

GitHub Actions runs automated quality checks whenever changes are pushed to the `main` branch or a pull request targets `main`.

Workflow file:

`.github/workflows/ci.yml`

The workflow performs:

1. Dependency installation using `npm ci`.
2. ESLint checks.
3. TypeScript checks.
4. Automated Vitest tests.

The latest GitHub Actions run passed successfully.

Workflow: https://github.com/keshriprernajbp-dev/tokenwise/actions

## 8. Current Test Coverage and Limitations

The current tests cover core cost-engine calculations and Zod workload schema validation.

The suite does not yet include:
- API route integration tests with mocked Gemini responses.
- End-to-end browser tests.
- Supabase authentication and database integration tests.
- Tests for caching, batch pricing, routing, or committed capacity, as these features are not yet implemented.

These are areas for future testing as the application expands.