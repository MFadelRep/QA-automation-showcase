# QA Automation Showcase · Vikunja

[![QA checks](https://github.com/MFadelRep/QA-automation-showcase/actions/workflows/qa.yml/badge.svg)](https://github.com/MFadelRep/QA-automation-showcase/actions/workflows/qa.yml)

This portfolio covers one workflow in [Vikunja](https://github.com/go-vikunja/vikunja), an open-source task manager. A user signs in, adds a task to a project, completes it, and reopens it. The manual cases and automated checks share requirement IDs so each result can be traced back to the behavior it covers.

This portfolio was built with AI assistance. ChatGPT helped implement the framework, write the documentation, and run the verification checks.

| Where to look | What it shows |
| --- | --- |
| [Test strategy](docs/test-strategy.md) and [test plan](docs/test-plan.md) | Risk priorities, scope, test design, and release criteria |
| [Requirements traceability matrix](docs/traceability.md) and [manual cases](docs/manual-cases.md) | Expected behavior, coverage, and gaps |
| [Exploratory testing](docs/exploratory-testing.md) and [defect log](docs/defects.md) | Session notes, observations, and reproducible evidence |
| [Playwright tests](tests), [k6 script](performance/project-tasks.js), and [GitHub Actions](.github/workflows/qa.yml) | Working checks and reporting |
| [Architecture and interview notes](docs/architecture.md) | How the framework works and why it is built this way |

## Run it

The bundled setup targets Linux x86-64. Use Node.js 24, npm, Bash, curl, unzip, and sha256sum. The app installer fetches and verifies the Vikunja v2.8.0 release. You also need k6 v2.4.0 on your PATH for the performance run.

```bash
npm ci
npm run install:app
npx playwright install --with-deps --only-shell chromium
npm run check
npm test
npm run test:perf
```

Playwright starts a fresh local app on port 3456. k6 starts a separate instance on port 3457. Each instance uses a disposable SQLite database. Leave these ports free when running the suites. The API suite can run independently without a browser using `npm run test:api`.

Use `npm run report` to open the Playwright report. The k6 summary is written to `test-results/performance/k6-summary.json`. GitHub Actions publishes both reports as run artifacts. To run the UI suite headed, install full Chromium with `npx playwright install chromium`, then run `npm run test:ui -- --headed`.

For the manual cases, run `npm run app`, open `http://127.0.0.1:3456`, and create a throwaway account. Stop the server before running Playwright. See the [manual setup](docs/manual-cases.md) for test data and steps.

The performance run is a small response-time and correctness check for an authenticated task list. Its thresholds apply to this test environment and workload. See [verification evidence](docs/verification.md) for run results and scope.
