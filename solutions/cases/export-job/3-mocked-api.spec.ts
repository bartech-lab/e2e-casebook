import { expect, test } from '../fixtures.ts';
import { join, pauseSoon } from '../common.ts';

const job = (status: string, progress: number) => ({ id: 1, status, progress, error: status === 'failed' ? 'boom' : null, retryOf: null });

test('the page keeps polling while running and offers only the actions that fit', async ({ page, sandbox }) => {
  const script = [job('running', 30), job('running', 60), job('failed', 60)];
  let gets = 0;
  await page.route(/\/api\/s\/[a-z0-9]+\/exports$/, (route) => {
    if (route.request().method() === 'POST') return route.fulfill({ status: 201, json: job('running', 0) });
    const current = script[Math.min(gets, script.length - 1)]!;
    gets += 1;
    return route.fulfill({ json: { exports: [current] } });
  });

  await page.clock.install();
  await join(page, sandbox, 'alice', 'exports');
  const item = page.getByRole('listitem', { name: 'Export #1', exact: true });
  await expect(item.getByRole('progressbar')).toHaveAttribute('value', '30');
  await expect(item.getByRole('button', { name: 'Cancel', exact: true })).toBeVisible();
  await expect(item.getByRole('link', { name: 'Download CSV', exact: true })).toHaveCount(0);

  await expect(item.getByTestId('export-status')).toHaveText('Failed', { timeout: 5_000 });
  await expect(item.getByRole('button', { name: 'Retry', exact: true })).toBeVisible();
  await expect(item.getByRole('button', { name: 'Cancel', exact: true })).toHaveCount(0);
  const settled = gets;
  await pauseSoon(page);
  await page.clock.runFor(10_000);
  await page.evaluate((url) => fetch(url), `/api/s/${sandbox.id}/exports`);
  expect(gets, 'polling must stop once nothing is running: the only request after that is the one of this test').toBe(settled + 1);
});
