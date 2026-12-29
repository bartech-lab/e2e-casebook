import { expect, test, type Page } from '@playwright/test';

const join = async (page: Page) => {
  await page.getByLabel('Your name').fill('shell');
  await page.getByRole('button', { name: 'Join', exact: true }).click();
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();
};

test('the shell works when the browser blocks storage', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Access is denied for this document.', 'SecurityError');
      },
    });
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Switch to dark theme', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-ui', 'dark');
  const { id } = (await (await request.post('/api/sandboxes')).json()) as { id: string };
  await page.goto(`/s/${id}/notes`);
  await join(page);
  expect(errors).toEqual([]);
});

// getByLabel matches substrings, so a shell control labelled "Switch to dark theme" would also answer
// getByLabel('To') on a case page.
test('shell controls are not found by getByLabel', async ({ page, request }) => {
  await page.goto('/');
  // oxlint-disable-next-line playwright/no-raw-locators -- this header stands inside main, so it has no role to find it by
  await expect(page.locator('header').getByLabel(/./)).toHaveCount(0);
  const { id } = (await (await request.post('/api/sandboxes')).json()) as { id: string };
  await page.goto(`/s/${id}/notes`);
  await join(page);
  await expect(page.getByRole('navigation', { name: 'Sandbox', exact: true }).getByLabel(/./)).toHaveCount(0);
});

test('the first Tab reaches a skip link that leads past the navigation', async ({ page, request }) => {
  const { id } = (await (await request.post('/api/sandboxes')).json()) as { id: string };
  await page.goto(`/s/${id}/notes`);
  await join(page);
  await page.reload();
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toBeVisible();
  const skip = page.getByRole('link', { name: 'Skip to the page', exact: true });
  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport({ ratio: 1 });
  const url = page.url();
  await page.keyboard.press('Enter');
  await expect(main).toBeFocused();
  expect(page.url()).toBe(url);
  await page.keyboard.press('Tab');
  await expect(main.getByRole('button', { name: 'Star', exact: true })).toBeFocused();
  await main.getByRole('heading', { level: 1 }).click();
  await expect(main).not.toBeFocused();
});

test('the sandbox navigation is a landmark of its own, outside main', async ({ page, request }) => {
  const { id } = (await (await request.post('/api/sandboxes')).json()) as { id: string };
  await page.goto(`/s/${id}/notes`);
  await join(page);
  await expect(page.getByRole('navigation', { name: 'Sandbox', exact: true })).toBeVisible();
  await expect(page.getByRole('main').getByRole('navigation', { name: 'Sandbox', exact: true })).toHaveCount(0);
});

test('Jump to a case finds a case by number and topic, and goes there', async ({ page, request }) => {
  const { id } = (await (await request.post('/api/sandboxes')).json()) as { id: string };
  await page.goto(`/s/${id}/notes`);
  await join(page);
  const nav = page.getByRole('navigation', { name: 'Sandbox', exact: true });
  await page.getByRole('button', { name: 'Jump to a case', exact: true }).click();
  const finder = page.getByRole('dialog', { name: 'Jump to a case', exact: true });
  await expect(finder.getByLabel('Case, number or topic')).toBeFocused();
  await finder.getByLabel('Case, number or topic').fill('92');
  await expect(finder.getByRole('link')).toHaveCount(1);
  await finder.getByLabel('Case, number or topic').press('Enter');
  await expect(finder).toBeHidden();
  await expect(page).toHaveURL(new RegExp(`/s/${id}/product-tabs`));
  const linksBefore = await nav.getByRole('link').count();
  await page.getByRole('button', { name: 'Jump to a case', exact: true }).click();
  await finder.getByLabel('Case, number or topic').fill('board');
  await expect(finder.getByRole('link', { name: /Concurrent edit/ })).toBeVisible();
  await expect(finder.getByRole('link', { name: /Playlist/ })).toHaveCount(0);
  await finder.getByLabel('Case, number or topic').fill('offline');
  await expect(finder.getByRole('link').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(finder).toBeHidden();
  await expect(nav.getByRole('link')).toHaveCount(linksBefore);
});

test("a card's page marks Board as the current page and shows the board's cases", async ({ page, request }) => {
  const { id } = (await (await request.post('/api/sandboxes')).json()) as { id: string };
  const { cards } = (await (await request.get(`/api/s/${id}/cards`)).json()) as { cards: { id: number }[] };
  await page.goto(`/s/${id}/cards/${cards[0]!.id}`);
  await join(page);
  const nav = page.getByRole('navigation', { name: 'Sandbox', exact: true });
  await expect(nav.getByRole('link', { name: 'Board', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(nav.getByRole('link', { name: 'Requirements for case 2', exact: true })).toBeVisible();
});
