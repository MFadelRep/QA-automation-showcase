# Manual test cases

Start the local app with `npm run app`. Open `http://127.0.0.1:3456`, select **Create account**, then sign in with a throwaway user. Use a distinct title for each case. Open the sidebar **Projects** page, select **New project**, and create **Release checklist**. Run MC-02 in a fresh browser context. Use a separate unauthenticated API client for MC-03. API cases can use the instance's `/api/v2/docs`, curl or Postman. The listing call is `GET /api/v2/projects`.

| Case | Maps to | Priority | Steps | Expected result |
| --- | --- | --- | --- | --- |
| MC-01 · Valid sign-in | R-01 | High | Open the sign-in page. Enter the account credentials, select **Login**, then open **Release checklist** from the sidebar. | The project opens and displays its task list. |
| MC-02 · Wrong password | R-01 | High | Enter the valid username and an incorrect password. Select **Login**. | An invalid-credentials message appears. The sign-in form stays visible. |
| MC-03 · Signed-out API request | R-01 | High | In a fresh API client context, send the project listing request with neither a bearer token nor a session cookie. | HTTP 401. Project data is absent. |
| MC-04 · Create and persist | R-02 | High | Open **Release checklist → List**. Enter **Check release notes**, select **Add**, then reload. | The task is visible in the selected project and remains open after reload. |
| MC-05 · Empty title | R-02 | Medium | In an empty project, leave **Add a task…** empty and observe **Add**. Press Enter in the field. | **Add** is disabled and the task list remains empty. |
| MC-06 · Complete then reopen | R-03 | High | Create an open task named **Check deployment notes** and open its details. Select **Mark task done!** and reload. Select **Mark as undone** and reload again. | The completed state survives the first reload. The open state survives the second. |
| MC-07 · Project list API | R-02, R-04 | Medium | Log in through `POST /api/v2/login` with username and password. Use the token as a bearer credential. Find **Release checklist** in the project list. With an open task in that project, send `GET /api/v2/projects/{id}/tasks` using the project ID. | HTTP 200. `items` contains the expected task ID/title with the correct `project_id` and `done: false`. |

Run MC-05 before creating tasks in the project, or use a separate empty project. See [verification](verification.md#manual-case-execution) for the recorded results.
