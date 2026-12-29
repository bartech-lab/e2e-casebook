import { expect, test, type Page, type Request } from '@playwright/test';
import type { Sandbox } from './fixtures.ts';

export const writesInFlight = new WeakMap<Page, Set<Request>>();

export const failsAsShipped = (reason: string) => test.fail(!(process.env.SCORE || process.env.RED), reason);

// A page that saves in the background shows the change before the server has it. Wait until every
// write the page sent has its response, before a reload (which cancels a write in flight) or before
// another page or device reads the saved state.
export async function waitForWrites(page: Page) {
  const writes = writesInFlight.get(page);
  if (!writes) throw new Error('waitForWrites needs the page fixture from cases/fixtures.ts');
  await expect.poll(() => writes.size, { message: 'writes still in flight' }).toBe(0);
}

export async function reloadAfterWrites(page: Page) {
  await waitForWrites(page);
  await page.reload();
}

export async function joinChat(page: Page, sandbox: Sandbox, name: string) {
  await page.goto(sandbox.url);
  await page.getByLabel('Your name').fill(name);
  await page.getByRole('button', { name: 'Join', exact: true }).click();
  await expect(page.getByTestId('connection')).toHaveAttribute('data-state', 'open');
}

export async function send(page: Page, text: string) {
  await page.getByLabel('Message', { exact: true }).fill(text);
  await page.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(page.getByLabel('Message', { exact: true })).toHaveValue('');
}

export async function pauseSoon(page: Page) {
  for (let margin = 100; ; margin *= 4) {
    try {
      await page.clock.pauseAt(await page.evaluate((ms) => Date.now() + ms, margin));
      return;
    } catch (error) {
      if (margin >= 6400 || !String(error).includes('fast-forward to the past')) throw error;
    }
  }
}

export const messages = (page: Page) => page.getByRole('list', { name: 'Messages', exact: true }).getByRole('listitem');

export async function join(page: Page, sandbox: Sandbox, name: string, path: string) {
  await page.goto(`${sandbox.base}/${path}`);
  await page.getByLabel('Your name').fill(name);
  await page.getByRole('button', { name: 'Join', exact: true }).click();
}

export const column = (page: Page, name: 'To do' | 'Doing' | 'Done') =>
  page.getByRole('region', { name }).getByRole('listitem');

export async function moveCard(page: Page, title: string, to: 'To do' | 'Doing' | 'Done') {
  await page.getByRole('button', { name: `Move “${title}” to ${to}`, exact: true }).click();
}

export function sharedSandbox(): Sandbox['id'] {
  const id = process.env.SHARED_SANDBOX;
  if (!id) throw new Error('SHARED_SANDBOX is not set; global-setup.ts creates it');
  return id;
}
