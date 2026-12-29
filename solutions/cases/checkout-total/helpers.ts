import { expect, type Sandbox } from '../fixtures.ts';
import { join } from '../common.ts';
import type { Page } from '@playwright/test';

export async function openShop(page: Page, sandbox: Sandbox) {
  await join(page, sandbox, 'alice', 'shop');
  await expect(page.getByRole('heading', { name: 'Shop', exact: true })).toBeVisible();
}

export async function add(page: Page, product: 'Notebook' | 'Pen' | 'Backpack') {
  await page.getByRole('button', { name: `Add ${product}`, exact: true }).click();
  await expect(page.getByRole('table', { name: 'Cart', exact: true }).getByRole('row').filter({ hasText: product })).toBeVisible();
}

export async function applyCode(page: Page, code: string) {
  await page.getByLabel('Discount code').fill(code);
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  await expect(page.getByText('Code SAVE10 applied.')).toBeVisible();
}

// No role or label ties an amount to its term, so only CSS can say "the amount after this term".
export const summary = (page: Page, term: string) =>
  page.getByLabel('Summary', { exact: true }).locator(`dt:text-is("${term}") + dd`);

export async function placeOrder(page: Page) {
  await page.getByRole('button', { name: 'Place order', exact: true }).click();
  return page.getByRole('status').filter({ hasText: /^Order #\d+ placed/ });
}
