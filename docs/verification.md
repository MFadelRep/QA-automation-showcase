# Verification evidence

## Local execution · 29 November 2026

| Check | Result |
| --- | --- |
| TypeScript | Passed with `npm run check`. |
| Playwright | 8 passed, 5 API and 3 Chromium. Vikunja v2.8.0, Node 24, Chromium 158 via `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. The local environment blocked the Playwright browser download. |
| k6 | 20 measured reads, 40/40 assertions, zero measured request failures, and p95 12.52 ms on the recorded local run. All thresholds passed. |
| Exploratory | Two executed probes documented in [session notes](exploratory-testing.md), with one locally reproduced [defect](defects.md). |
| Formal manual case suite | Planned. Individual browser and API probes carry separate results. |

The local k6 p95 is an observation for this one run. GitHub Actions publishes the Playwright HTML report and k6 JSON summary per execution. See [workflow runs](https://github.com/MFadelRep/QA-automation-showcase/actions/workflows/qa.yml).
