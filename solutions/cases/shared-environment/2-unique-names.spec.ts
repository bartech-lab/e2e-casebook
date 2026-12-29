import { randomUUID } from 'node:crypto';
import { expect, test } from '../fixtures.ts';
import { column } from '../common.ts';
import { createCard, openBoard } from './helpers.ts';

test('create a uniquely named card in the shared sandbox and find only it', async ({ page, shared }, testInfo) => {
  const title = `Release checklist w${testInfo.workerIndex} ${randomUUID().slice(0, 8)}`;
  await openBoard(page, shared);
  await createCard(page, title);
  await page.getByLabel('Search cards').fill(title);
  await expect(page.getByText('1 card', { exact: true })).toBeVisible();
  await expect(column(page, 'To do')).toHaveText([new RegExp(title)]);
});
