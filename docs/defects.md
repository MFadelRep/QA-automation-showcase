# Defect log

## DEF-01 · Concurrent registrations can return HTTP 500 with SQLite

| Field | Detail |
| --- | --- |
| Status | Reproduced locally on 29 November 2026 |
| Proposed severity | Medium. Concurrent users can fail to create valid accounts and receive a generic server error. |
| Environment | Vikunja v2.8.0, Linux x86-64, fresh local SQLite database, registration enabled, no external traffic |
| Related coverage | R-01 setup dependency, exploratory session E-02 |

**Steps**

1. Start a fresh local instance using `npm run app`.
2. Prepare four valid registration payloads with distinct synthetic usernames and email addresses. Use a password that meets the app's requirements.
3. Submit all four `POST /api/v2/register` requests concurrently. Record the status of each and capture the server log.
4. Repeat with four new payloads sent sequentially as a control.

**Expected** · Each distinct valid registration succeeds with HTTP 201.

**Actual** · Two independent parallel probes each returned one HTTP 201 and three HTTP 500s. In the second probe the statuses were `[500, 201, 500, 500]`. The sequential control returned `[201, 201, 201, 201]`. The server logged the following for each concurrent failure.

```text
level=ERROR msg="v2: internal server error: database is locked"
```

**Scope and triage** · This finding applies to the tested SQLite setup. The instance metadata reports `concurrent_writes: false`. Behavior on other databases is unverified. A single Playwright worker avoids concurrent fixture writes. Retest with fresh unique accounts after any fix or database change, using the same parallel and sequential probes.

## Reporting fields for future defects

Record a short title, build, environment, preconditions, repeatable steps, expected and actual results, evidence, user impact, severity, requirement or case ID, and retest status. Remove secrets and customer data from attachments.
