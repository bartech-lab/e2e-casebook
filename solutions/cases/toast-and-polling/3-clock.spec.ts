import { expect, test } from '../fixtures.ts';
import { join } from '../common.ts';
import { saveDisplayName, toast } from './helpers.ts';

test('the toast stays for 2 seconds of page time, then goes', async ({ page, sandbox }) => {
  await page.clock.install();
  await join(page, sandbox, 'alice', 'settings');
  await expect(page.getByLabel('Display name')).toBeVisible();
  await page.clock.pauseAt(new Date(Date.now() + 60_000));
  await saveDisplayName(page, 'Alice');
  await expect(toast(page)).toBeVisible();
  await page.clock.runFor(1_900);
  await expect(toast(page)).toBeVisible();
  await page.clock.runFor(200);
  await expect(toast(page)).toHaveCount(0);
});
