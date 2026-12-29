import { expect, test } from '../fixtures.ts';
import { join } from '../common.ts';

test('sign in through the test inbox page; the link works once', async ({ page, sandbox }) => {
  await join(page, sandbox, 'bob', 'account');
  await page.getByLabel('Email').fill('Bob@Example.com');
  await page.getByRole('button', { name: 'Email me a sign-in link', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Bob@Example.com');

  await page.getByRole('link', { name: 'Mail', exact: true }).click();
  await page.getByRole('button', { name: /Your sign-in link — to bob@example.com/ }).click();
  const link = page.getByRole('article', { name: 'Message', exact: true }).getByRole('link', { name: 'Sign in to e2e-casebook', exact: true });
  const href = await link.getAttribute('href');
  await link.click();
  await expect(page.getByText('Signed in as bob@example.com', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Sign out', exact: true }).click();
  await page.goto(href!);
  await expect(page.getByRole('alert')).toContainText('invalid or has expired');
});
