import { expect, test } from '../fixtures.ts';
import { column, join, moveCard } from '../common.ts';

test('a slow failure rolls back only its own card', async ({ page, sandbox }) => {
  await sandbox.fault({ http: [{ method: 'PATCH', path: 'cards/1', status: 500, delayMs: 800 }] });
  await join(page, sandbox, 'alice', 'board');
  await moveCard(page, 'Write the release notes', 'Doing');
  await moveCard(page, 'Fix the login redirect', 'Done');
  await expect(column(page, 'Done')).toContainText(['Fix the login redirect']);

  await expect(page.getByRole('alert')).toHaveText(/Could not move “Write the release notes”/);
  await expect(column(page, 'To do')).toContainText(['Write the release notes']);
  await expect(column(page, 'Done')).toContainText(['Fix the login redirect']);
  await expect(page.getByRole('alert')).toHaveCount(1);
  expect((await sandbox.card(2)).status).toBe('done');
});

test('when the first of two moves of one card fails last, the card keeps the second move', async ({
  page,
  sandbox,
}) => {
  await sandbox.fault({ http: [{ method: 'PATCH', path: 'cards/1', status: 500, delayMs: 800 }] });
  await join(page, sandbox, 'alice', 'board');
  await moveCard(page, 'Write the release notes', 'Doing');
  await moveCard(page, 'Write the release notes', 'Done');

  await expect(page.getByRole('alert')).toHaveText(/Could not move “Write the release notes” to Doing/);
  await expect(column(page, 'Done')).toContainText(['Write the release notes']);
  await expect(column(page, 'To do')).not.toContainText(['Write the release notes']);
  expect((await sandbox.card(1)).status).toBe('done');
});

test('a move rejected after you left the board still shows its error', async ({ page, sandbox }) => {
  await sandbox.fault({ http: [{ method: 'PATCH', path: 'cards/1', status: 500, delayMs: 800 }] });
  await join(page, sandbox, 'alice', 'board');
  const nav = page.getByRole('navigation', { name: 'Sandbox', exact: true });
  const rejected = page.waitForResponse((r) => r.request().method() === 'PATCH' && r.status() === 500);
  await moveCard(page, 'Write the release notes', 'Doing');
  await nav.getByRole('link', { name: 'Settings', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible();
  await rejected;
  await nav.getByRole('link', { name: 'Board', exact: true }).click();
  await expect(page.getByRole('alert')).toHaveText(/Could not move “Write the release notes” to Doing/);
  await expect(column(page, 'To do')).toContainText(['Write the release notes']);
});

test('a late answer about the first move does not undo the second', async ({ page, sandbox }) => {
  // The hook waits before the server reads the card, so its answers are never old. This holds a real one.
  let answered!: () => void;
  let release!: () => void;
  const firstAnswer = new Promise<void>((resolve) => (answered = resolve));
  const held = new Promise<void>((resolve) => (release = resolve));
  let first = true;
  await page.route(/\/cards\/1$/, async (route) => {
    if (route.request().method() !== 'GET' || !first) return route.continue();
    first = false;
    const response = await route.fetch();
    answered();
    await held;
    await route.fulfill({ response });
  });
  const cardRead = () => page.waitForResponse((r) => r.request().method() === 'GET' && r.url().endsWith('/cards/1'));
  await join(page, sandbox, 'alice', 'board');
  await moveCard(page, 'Write the release notes', 'Doing');
  await firstAnswer;
  await Promise.all([cardRead(), moveCard(page, 'Write the release notes', 'Done')]);
  const lateAnswer = cardRead();
  release();
  await lateAnswer;

  // One more move gives the page time to act on the late answer.
  await Promise.all([
    page.waitForResponse((r) => r.request().method() === 'PATCH' && r.url().endsWith('/cards/2')),
    moveCard(page, 'Fix the login redirect', 'Done'),
  ]);
  await expect(column(page, 'Done')).toContainText(['Write the release notes', 'Fix the login redirect']);
});
