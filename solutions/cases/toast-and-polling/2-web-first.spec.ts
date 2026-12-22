import { expect, test } from '../fixtures.ts';
import { join } from '../common.ts';
import { saveDisplayName, savedDisplayName, toast } from './helpers.ts';

test('the toast appears after a save, and the value is stored', async ({ page, request, sandbox }) => {
  await join(page, sandbox, 'alice', 'settings');
  await saveDisplayName(page, 'Alice');
  await expect(toast(page)).toBeVisible();
  expect(await savedDisplayName(request, sandbox.id)).toBe('Alice');
});

test('a failed save shows an error and no toast', async ({ page, sandbox }) => {
  await sandbox.fault({ http: [{ method: 'PUT', path: 'settings', status: 500 }] });
  await join(page, sandbox, 'alice', 'settings');
  await saveDisplayName(page, 'Alice');
  await expect(page.getByRole('alert')).toContainText('Could not save settings');
  await expect(toast(page)).toHaveCount(0);
});

test('the saved name is still there after leaving Settings and coming back', async ({ page, sandbox }) => {
  await join(page, sandbox, 'alice', 'settings');
  await saveDisplayName(page, 'Alice');
  await expect(toast(page)).toBeVisible();
  const nav = page.getByRole('navigation', { name: 'Sandbox', exact: true });
  await nav.getByRole('link', { name: 'Board', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Board', exact: true })).toBeVisible();
  await nav.getByRole('link', { name: 'Settings', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Display name', exact: true })).toHaveValue('Alice');
});
