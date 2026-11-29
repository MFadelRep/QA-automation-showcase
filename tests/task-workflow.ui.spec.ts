import type { Page } from '@playwright/test';
import { expect, test } from './support/vikunja';

async function signIn(page: Page, username: string, password: string) {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Username Or Email Address' }).fill(username);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Login', exact: true }).click();
}

test('R-01 rejects a wrong password on the sign-in screen', async ({ page, account }) => {
  await signIn(page, account.credentials.username, 'incorrect-test-password');
  await expect(page.getByText(/wrong username or password/i)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
});

test('R-02 adds a task to the selected project and shows it after reload', async ({ page, account, project }) => {
  const { username, password } = account.credentials;
  await signIn(page, username, password);
  await page.getByRole('navigation', { name: 'Projects', exact: true })
    .getByRole('link', { name: project.title, exact: true }).click();

  const main = page.getByRole('main');
  const add = main.getByRole('button', { name: 'Add', exact: true });
  await expect(add).toBeDisabled();
  await main.getByRole('textbox', { name: 'Add a task…' }).fill('Check release notes');
  await add.click();
  const task = main.getByRole('link', { name: 'Check release notes', exact: true });
  await expect(task).toBeVisible();
  await page.reload();
  await expect(task).toBeVisible();
});

test('R-03 completes and reopens a task across reloads', async ({ page, request, account, project }) => {
  const title = 'Check deployment notes';
  const seeded = await request.post(`/api/v2/projects/${project.id}/tasks`, {
    headers: account.headers,
    data: { title },
  });
  expect(seeded.status(), 'seed an open task').toBe(201);

  const { username, password } = account.credentials;
  await signIn(page, username, password);
  await page.getByRole('navigation', { name: 'Projects', exact: true })
    .getByRole('link', { name: project.title, exact: true }).click();
  await page.getByRole('link', { name: title, exact: true }).click();

  const complete = page.getByRole('button', { name: 'Mark task done!' });
  const reopen = page.getByRole('button', { name: /undone|reopen/i });
  await complete.click();
  await expect(reopen).toBeVisible();
  await page.reload();
  await expect(reopen).toBeVisible();
  await reopen.click();
  await expect(complete).toBeVisible();
  await page.reload();
  await expect(complete).toBeVisible();
});
