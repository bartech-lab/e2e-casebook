import { expect, test } from '../fixtures.ts';
import { join } from '../common.ts';

test('a failed export can be retried as a new export', async ({ page, sandbox }) => {
  await sandbox.fault({ exports: { stepMs: 30, failAtStep: 3 } });
  await join(page, sandbox, 'alice', 'exports');
  await page.getByRole('button', { name: 'Export board as CSV', exact: true }).click();
  const first = page.getByRole('listitem', { name: 'Export #1', exact: true });
  await expect(first.getByText('Failed', { exact: true })).toBeVisible();
  await expect(first.getByRole('progressbar')).toHaveAttribute('value', '20');

  await first.getByRole('button', { name: 'Retry', exact: true }).click();
  const retry = page.getByRole('listitem', { name: 'Export #2', exact: true });
  await expect(retry).toContainText('retry of #1');
  await expect(retry.getByText('Done', { exact: true })).toBeVisible();
  await expect(first.getByText('Failed', { exact: true })).toBeVisible();
});

test('a cancelled export stops where it was', async ({ page, sandbox }) => {
  await sandbox.fault({ exports: { stepMs: 300 } });
  await join(page, sandbox, 'alice', 'exports');
  await page.getByRole('button', { name: 'Export board as CSV', exact: true }).click();
  const job = page.getByRole('listitem', { name: 'Export #1', exact: true });
  await expect(job.getByRole('progressbar')).not.toHaveAttribute('value', '0');
  await job.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(job.getByText('Cancelled', { exact: true })).toBeVisible();

  const atCancel = (await sandbox.exportJob(1)).progress;
  // A second export started now has the same step length: once it has moved, a cancelled one still at work would have too.
  await page.getByRole('button', { name: 'Export board as CSV', exact: true }).click();
  await expect(page.getByRole('listitem', { name: 'Export #2', exact: true })).toBeVisible();
  await expect.poll(async () => (await sandbox.exportJob(2)).progress).toBeGreaterThan(0);
  expect((await sandbox.exportJob(1)).progress, 'progress after cancel').toBe(atCancel);
  await expect(job.getByRole('link', { name: 'Download CSV', exact: true })).toHaveCount(0);
});
