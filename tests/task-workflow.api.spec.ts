import { expect, test, type Task } from './support/vikunja';

test('R-01 rejects a private project listing from a signed-out request', async ({ request }) => {
  const response = await request.get('/api/v2/projects');
  expect(response.status()).toBe(401);
});

test('R-01 accepts valid login and denies a wrong password', async ({ request, account }) => {
  const accepted = await request.get('/api/v2/projects', { headers: account.headers });
  expect(accepted.status()).toBe(200);
  expect(await accepted.json()).toMatchObject({ items: expect.any(Array) });

  const denied = await request.post('/api/v2/login', {
    data: { ...account.credentials, password: 'incorrect-test-password' },
  });
  expect(denied.status()).toBe(403);
  expect(await denied.json()).not.toHaveProperty('token');
});

test('R-02 creates a task in its selected project', async ({ request, account, project }) => {
  const data = { title: 'Check release notes' };
  const endpoint = `/api/v2/projects/${project.id}/tasks`;
  const created = await request.post(endpoint, { headers: account.headers, data });
  expect(created.status()).toBe(201);
  const task = await created.json() as Task;
  expect(task).toMatchObject({ id: expect.any(Number), project_id: project.id, ...data, done: false });

  const listed = await request.get(endpoint, { headers: account.headers });
  expect(listed.status()).toBe(200);
  expect(await listed.json()).toMatchObject({
    items: expect.arrayContaining([expect.objectContaining({ id: task.id, ...data })]),
  });
});

test('R-02 rejects a task without a title', async ({ request, account, project }) => {
  const endpoint = `/api/v2/projects/${project.id}/tasks`;
  const created = await request.post(endpoint, {
    headers: account.headers,
    data: { title: '' },
  });
  expect(created.status()).toBe(422);
  const listed = await request.get(endpoint, { headers: account.headers });
  expect(listed.status()).toBe(200);
  expect(await listed.json()).toMatchObject({ items: [], total: 0 });
});

test('R-03 persists completion and reopening', async ({ request, account, project }) => {
  const { headers } = account;
  const created = await request.post(`/api/v2/projects/${project.id}/tasks`, {
    headers,
    data: { title: 'Check deployment notes' },
  });
  expect(created.status()).toBe(201);
  const task = await created.json() as Task;
  const endpoint = `/api/v2/tasks/${task.id}`;

  for (const done of [true, false]) {
    await test.step(done ? 'Complete the task' : 'Reopen the task', async () => {
      const updated = await request.patch(endpoint, { headers, data: { done } });
      expect(updated.status()).toBe(200);
      const fetched = await request.get(endpoint, { headers });
      expect(fetched.status()).toBe(200);
      expect(await fetched.json()).toMatchObject({ id: task.id, title: task.title, done });
    });
  }
});
