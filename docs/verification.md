# Verification evidence

## Local execution · 29 November 2026

| Check | Result |
| --- | --- |
| TypeScript | Passed with `npm run check`. |
| Playwright | 8 passed, 5 API and 3 Chromium. Vikunja v2.8.0, Node 24, Chromium 158 via `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. The local environment blocked the Playwright browser download. |
| k6 | 20 measured reads, 40/40 assertions, zero measured request failures, and p95 12.52 ms on the recorded local run. All thresholds passed. |
| Exploratory | Two executed probes documented in [session notes](exploratory-testing.md), with one locally reproduced [defect](defects.md). |

The local k6 p95 is an observation for this one run. GitHub Actions publishes the Playwright HTML report and k6 JSON summary per execution. See [workflow runs](https://github.com/MFadelRep/QA-automation-showcase/actions/workflows/qa.yml).

## Manual case execution

29 November 2026 · Vikunja v2.8.0 · Linux x86-64 · Chromium 158 headless · SQLite. Cases were stepped through interactively with a browser and an HTTP client. The outcomes below were inspected separately from the Playwright regression run.

| Case | Result | Observed evidence |
| --- | --- | --- |
| MC-01 | Pass | A valid sign-in opened the private Release checklist project and its List view. |
| MC-02 | Pass | The sign-in form displayed “Wrong username or password.” and remained available. |
| MC-03 | Pass | The unauthenticated listing returned HTTP 401 with code 11 and no project data. |
| MC-04 | Pass | Check release notes was visible after reload with the action to mark it done. |
| MC-05 | Pass | Add was disabled with empty input. Pressing Enter left the project empty. |
| MC-06 | Pass | After completing the task and reloading, the action was Mark as undone. After reopening and reloading, it was Mark task done! |
| MC-07 | Pass | The authenticated list returned HTTP 200. The created tasks had IDs 1 and 2, both with `project_id: 2` and `done: false`. |

The [defect log](defects.md) remains open for concurrent registrations on SQLite.

## GitHub Actions

The [first published run](https://github.com/MFadelRep/QA-automation-showcase/actions/runs/46266345206) passed both jobs. The functional job completed TypeScript checking, the API and Chromium suite, and the report upload. The performance job passed its k6 thresholds and uploaded the summary. Both outputs are listed under **Artifacts**.
