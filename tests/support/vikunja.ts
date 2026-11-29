import { randomUUID } from 'node:crypto';
import { expect, test as base, type APIRequestContext } from '@playwright/test';

type Credentials = { username: string; password: string };
export type Project = { id: number; title: string };
export type Task = { id: number; project_id: number; title: string; done: boolean };
type Session = {
  credentials: Credentials;
  headers: { Authorization: string };
};

async function register(request: APIRequestContext): Promise<Session> {
  const credentials = { username: `qa-${randomUUID()}`, password: randomUUID() };
  const registration = await request.post('/api/v2/register', {
    data: { ...credentials, email: `${credentials.username}@example.test` },
  });
  await expect(registration, 'register isolated test account').toBeOK();

  const login = await request.post('/api/v2/login', { data: credentials });
  expect(login.status(), 'authenticate isolated test account').toBe(200);
  const { token } = await login.json() as { token: string };
  expect(token).toEqual(expect.any(String));

  return { credentials, headers: { Authorization: `Bearer ${token}` } };
}

export const test = base.extend<{
  account: Session;
  project: Project;
}>({
  account: async ({ request }, use) => {
    await use(await register(request));
  },
  project: async ({ request, account }, use) => {
    const response = await request.post('/api/v2/projects', {
      headers: account.headers,
      data: { title: 'Release checklist' },
    });
    expect(response.status(), 'seed a private project').toBe(201);
    const project = await response.json() as Project;
    await use(project);
  },
});

export { expect };
