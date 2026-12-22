import { expect, test } from '../fixtures.ts';
import { column, join, moveCard, reloadAfterWrites, waitForWrites } from '../common.ts';

test('a moved card stays in its new column after a reload', async ({ page, sandbox }) => {
  await join(page, sandbox, 'alice', 'board');
  await moveCard(page, 'Write the release notes', 'Doing');
  await expect(column(page, 'Doing')).toContainText(['Write the release notes']);
  await reloadAfterWrites(page);
  await expect(column(page, 'Doing')).toContainText(['Write the release notes']);
});

test('a card opened before the move shows the move when it is opened again', async ({ page, sandbox }) => {
  await join(page, sandbox, 'alice', 'board');
  const card = page.getByRole('link', { name: 'Write the release notes', exact: true });
  await card.click();
  await expect(page.getByRole('heading', { name: 'Edit card', exact: true })).toBeVisible();
  await page.getByRole('link', { name: '← Back to the board', exact: true }).click();
  await moveCard(page, 'Write the release notes', 'Doing');
  await waitForWrites(page);
  await card.click();
  await expect(page.getByText('Status: Doing · version 2 · last changed by alice', { exact: true })).toBeVisible();
});
