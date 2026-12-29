import { expect, test } from '../fixtures.ts';
import { join } from '../common.ts';

test('sign in through the login hook and a cookie, without mail', async ({ page, request, sandbox, baseURL }) => {
  const res = await request.post(`/__test__/s/${sandbox.id}/login`, { data: { email: 'bob@example.com' } });
  const { cookie } = (await res.json()) as { cookie: { name: string; value: string } };
  await page.context().addCookies([{ ...cookie, url: baseURL! }]);
  await join(page, sandbox, 'bob', 'account');
  await expect(page.getByText('Signed in as bob@example.com', { exact: true })).toBeVisible();
});
