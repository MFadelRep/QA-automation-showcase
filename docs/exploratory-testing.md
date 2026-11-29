# Exploratory testing

## Session E-01 · Task input and keyboard submission

**Charter** · Explore what a user can submit from the project list when a title is visually blank, includes international characters, or has leading and trailing spaces.

**Session record** · 29 November 2026, Vikunja v2.8.0, Chromium 158 headless at 1280 × 720, disposable SQLite. An ad hoc browser probe exercised the real controls, and API v2 reads checked the stored titles. This session is separate from formal manual case execution.

| Probe | Observation |
| --- | --- |
| Start from an empty Inbox and enter three spaces | **Add** became enabled. After pressing Enter, the API still reported an empty list. |
| Enter `  Réviser le journal  ` and press Enter | The list displayed **Réviser le journal**. The API returned that title with the outer spaces removed and accents intact. |
| Enter `Review deploy` and press Enter | The second task appeared in the list, with both tasks open. |

The whitespace-only input produced a misleading enabled action. The session established that no task was saved. A follow-up should check for visible or announced feedback and compare Enter with clicking **Add** before triaging that observation.

## Session E-02 · Account setup reliability

**Charter** · Isolate concurrent account creation from the downstream task workflow after intermittent test setup failures.

**Session record** · 29 November 2026, Vikunja v2.8.0, disposable SQLite, API v2 on localhost. Four simultaneous registrations produced one success and three HTTP 500s. Retesting on a fresh instance produced the same distribution. Four sequential registrations on the retest instance all succeeded. See [DEF-01](defects.md#def-01--concurrent-registrations-can-return-http-500-with-sqlite).

## Proposed charter · View consistency after completion

Create one open task. Check it in List and Kanban. Complete it in the detail view, switch views, and reload each. Explore filter behavior for completed tasks. Reopen it and check that both views converge. Capture the view configuration and the task's actual persisted `done` value before classifying a discrepancy. Status is planned.
