import { expect, test } from '../fixtures.ts';
import { join } from '../common.ts';
import { saveDisplayName, toast } from './helpers.ts';

test('no toast and no editing while the save is in flight, then the toast', async ({ page, sandbox }) => {
  await sandbox.fault({ http: [{ method: 'PUT', path: 'settings', delayMs: 1_000 }] });
  await join(page, sandbox, 'alice', 'settings');
  await saveDisplayName(page, 'Alice');
  await expect(page.getByRole('button', { name: 'Save settings', exact: true })).toBeDisabled();
  expect(await toast(page).count()).toBe(0);
  await expect(page.getByRole('textbox', { name: 'Display name', exact: true })).not.toBeEditable();
  await expect(page.getByRole('combobox', { name: 'Theme', exact: true })).toBeDisabled();
  await expect(page.getByRole('checkbox', { name: 'Email me a daily digest', exact: true })).toBeDisabled();
  await expect(toast(page)).toBeVisible();
});

test('no toast at the moment a failed save shows its error', async ({ page, sandbox }) => {
  await sandbox.fault({ http: [{ method: 'PUT', path: 'settings', status: 500 }] });
  await join(page, sandbox, 'alice', 'settings');
  await saveDisplayName(page, 'Alice');
  await expect(page.getByRole('alert')).toContainText('Could not save settings');
  expect(await toast(page).count()).toBe(0);
});

test('an earlier toast is gone at the moment a later save shows its error', async ({ page, sandbox }) => {
  await join(page, sandbox, 'alice', 'settings');
  await saveDisplayName(page, 'Alice');
  await expect(toast(page)).toBeVisible();
  await sandbox.fault({ http: [{ method: 'PUT', path: 'settings', status: 500 }] });
  await saveDisplayName(page, 'Bob');
  await expect(page.getByRole('alert')).toContainText('Could not save settings');
  expect(await toast(page).count()).toBe(0);
});
