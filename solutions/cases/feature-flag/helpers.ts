import { expect, type Page } from '@playwright/test';
import { column } from '../common.ts';

export async function createCardInline(page: Page, title: string) {
  await page.getByLabel('New card title').fill(title);
  await page.getByRole('button', { name: 'Add card', exact: true }).click();
}

export async function createCardInDialog(page: Page, title: string) {
  await page.getByRole('button', { name: 'New card', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'New card', exact: true });
  await dialog.getByLabel('Title').fill(title);
  await dialog.getByRole('button', { name: 'Create', exact: true }).click();
  await expect(dialog).toBeHidden();
}

export async function expectCreated(page: Page, title: string) {
  await expect(column(page, 'To do')).toContainText([title]);
}
