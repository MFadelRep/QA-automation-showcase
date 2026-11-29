# Test plan

## Environment and data

Run against the pinned Vikunja release with a fresh local SQLite database. On GitHub Actions use Ubuntu 24.04, Node 24 and the Chromium headless shell downloaded by Playwright. The Playwright fixtures create a unique account and a private project per test when needed. Use a dedicated throwaway account for manual testing and a fresh app for k6.

## Execution order

| Step | Work | Evidence |
| --- | --- | --- |
| Build | Pin the app build. Review the business requirements and update the traceability matrix as coverage changes. | Release checksum and reviewed matrix |
| Run | Check TypeScript, run Playwright on a clean instance, and run the k6 smoke in its own instance. Execute priority manual cases and a focused exploratory charter when behavior changes. | Playwright report, k6 summary, and separate manual session records |
| Verify | Review failures and determine whether the test, environment, or application caused them. Reproduce app defects with synthetic data and record actual behavior. | Run artifacts, observations, and defect notes |
| Explain | Summarize outcomes, gaps, and the effect of open issues on this workflow. | Verification notes |
| Next | Retest fixes on the same build or record the new build and rerun related coverage. | Updated evidence and defect status |

**Entry criteria** · App readiness reports v2.8.0. Dependencies are installed. Test ports are free. The manual account can access a clean project.

**Exit criteria for the scoped workflow** · Automated checks pass without retry, k6 meets every threshold, and the high-priority manual cases have recorded results for a release decision. Any defect affecting a high-priority behavior needs a fix or explicit acceptance. Coverage gaps remain visible in the matrix.

Record manual results with case ID, build, browser, date, status, and evidence link. Use *blocked* for a prerequisite failure and *not run* for work without execution evidence. Keep automated results separate from manual case execution. A passing automation run supports the scoped checks. Release decisions also depend on the manual results and open defects.
