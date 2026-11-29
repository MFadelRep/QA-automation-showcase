# Test strategy

**Application** · Vikunja v2.8.0, self-hosted with SQLite

**Scope** · A signed-in user's private project task workflow

| Risk | Impact | Coverage |
| --- | --- | --- |
| A valid user cannot access project work, or an unauthenticated request can reach the project listing | High | Wrong-password behavior in Chromium and the API. Valid login and signed-out listing checks in the API. |
| A task is lost after creation or lands in the wrong project | High | Create through the browser and reload. Independently create through API v2 and read the selected project's task list. |
| Completion or reopening disappears on refresh | High | Change status in browser and API. Reload or re-read after each change. |
| An unusable task gets into the list | Medium | Check empty title handling in the UI and API. Explore whitespace and international text separately. |
| Reading an existing task list regresses | Medium | k6 smoke with an authenticated project and a seeded open task. |

Use browser tests where an interaction or a visible outcome matters. Use API tests for the exact status, response fields, and persisted state. Put edge cases that depend on interaction, such as keyboard entry and input presentation, into manual and exploratory sessions. The [matrix](traceability.md) records the expected behavior and evidence for each requirement.

**In scope** · Desktop Chromium, local user login, one private project, task creation, title validation, completion and reopening, and a task-list performance smoke.

**Outside scope** · Browser compatibility, mobile, screen-reader acceptance, cross-user authorization, roles and sharing, production-scale performance, load on write endpoints, and production release approval. The signed-out test only establishes the behavior of the covered endpoint. Follow-up work should prioritize ownership boundaries and view consistency before increasing the breadth of the suite.
