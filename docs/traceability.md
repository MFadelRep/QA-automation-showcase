# Requirements traceability matrix

These are the portfolio acceptance criteria for the scoped Vikunja workflow. API details come from the pinned app's [API v2 specification](https://vikunja.io/docs/api-v2/) and local runtime. The task-list latency target is a portfolio test threshold.

| ID | Requirement | Risk | Manual | Automated evidence |
| --- | --- | --- | --- | --- |
| R-01 | A valid user can sign in and access the project workflow. A wrong password is rejected. A request without credentials cannot list projects. | High | MC-01, MC-02, MC-03 | [API](../tests/task-workflow.api.spec.ts) checks unauthenticated listing `401`, valid login and authorized listing, and wrong-password `403`. [UI](../tests/task-workflow.ui.spec.ts) covers wrong-password feedback and valid sign-in in the task journeys. |
| R-02 | A valid task is created in the selected project as open and remains visible after reload. Empty titles are rejected. | High | MC-04, MC-05, MC-07 | [API](../tests/task-workflow.api.spec.ts) checks create `201`, project ID, list membership, blank-title `422`, and unchanged empty list. [UI](../tests/task-workflow.ui.spec.ts) checks the disabled empty input action, creation, and persistence after reload. |
| R-03 | A task can be completed and reopened. Each state persists on a fresh read. | High | MC-06 | [API](../tests/task-workflow.api.spec.ts) changes the status and verifies it by GET. [UI](../tests/task-workflow.ui.spec.ts) checks the task details after reload in both states. |
| R-04 | The authenticated task list returns the seeded open task in the selected project. On the local smoke profile, all 20 reads succeed and p95 is below 500 ms. | Medium | MC-07 covers content | [k6](../performance/project-tasks.js) exercises two VUs, ten reads each, and gates response status, content, count, failure rate, and tagged p95. |

Exploration extends R-02 into keyboard submission and visually blank titles. See the [session notes](exploratory-testing.md). Cross-user access control, mobile layouts, and concurrent task writes have no coverage in this matrix.
