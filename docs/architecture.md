# Architecture and interview notes

| Decision | Reason and trade-off |
| --- | --- |
| Run a pinned Vikunja binary against disposable SQLite | One real application provides UI and API coverage. Each run owns its data and works without shared demo accounts. SQLite is fast to provision and has limited write concurrency. |
| Keep one Playwright config with API and Chromium projects | Same runner, reports and fixtures. API checks need no browser. Separate test commands give faster feedback when debugging a single layer. |
| Use API fixtures to create test data | A test-scoped fixture gives each test its own account and, when requested, its own project. The browser tests still submit the real sign-in and UI actions under test. A fixture setup failure is reported at the setup step. |
| Use one worker and zero retries | Parallel account setup reproduced SQLite lock failures. One worker keeps this environment stable and zero retries expose failures on the first run. Parallel execution would need isolated databases per worker or a retest on a different database. |
| Increase the unauthenticated request budget only in the Playwright app | The app applies a shared limit of ten auth requests per minute per IP by default. Fixture traffic used it up before later tests ran. The local suite sets it to 100 and leaves the manual/performance defaults in place. Rate-limit behavior needs its own coverage. |
| Prefer role and label locators with auto-retrying assertions | Locators follow user-facing control names. Assertions wait for the expected DOM state after actions and reloads. Keep the shared sign-in function short. Add page objects when workflow reuse warrants them. |
| Assert status, selected fields and persisted state | Status gives the HTTP contract, selected fields check the business outcome, and a fresh read verifies persistence. Comparing full task payloads would bind tests to irrelevant details such as timestamps and metadata. |
| Separate k6 setup from measured reads | Account and task creation happen in setup. Thresholds filter on `phase:smoke`, so login and seeding do not skew p95. Two VUs and twenty reads make regressions obvious enough for smoke coverage, with little statistical confidence about production latency. |
| Publish evidence from both Actions jobs | HTML reports aid review and traces/screenshots are retained for failures. The k6 JSON summary gives metrics and gate results. The CI token is read-only and the jobs need no repository secrets. |

## Interview walkthrough

1. **Start with the risk.** “I wanted to know if a user can create a task and trust its status after a refresh. I tracked that from the requirement to the manual case and the automated evidence.”
2. **Open the fixture and a test.** Explain that a browser context isolates cookies and local storage. On the server, unique users and projects isolate database records. API setup saves browser steps and lets the check focus on the behavior under test.
3. **Show what makes each layer useful.** In UI, the visible task action changes after reload. In API, read the task after each PATCH. In k6, inspect the tagged p95 and check that the seeded task is found in every response.
4. **Describe an actual failure.** A multi-worker run hit SQLite writer contention during account creation. Server logs made that diagnosis possible. The suite uses one worker for SQLite. Point to the separate defect record and explain how to retest with another backend if needed.
5. **Open the run.** Show the job result, report, and an example test title with its requirement ID. Explain that a green run covers the scoped cases for that build, while exploratory notes and defect triage carry separate evidence.

`p95` is the latency at or below which about 95% of measured requests finished. A *check* records a per-response assertion. A *threshold* decides whether the k6 command exits successfully.
