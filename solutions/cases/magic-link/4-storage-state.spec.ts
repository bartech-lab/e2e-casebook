import type { BrowserContext } from '@playwright/test';
import { expect, test as base } from '../fixtures.ts';

type SignedIn = { sandboxId: string; storageState: Awaited<ReturnType<BrowserContext['storageState']>> };

const test = base.extend<object, { signedIn: SignedIn }>({
  signedIn: [
    async ({ browser, playwright }, use, workerInfo) => {
      const api = await playwright.request.newContext({ baseURL: workerInfo.project.use.baseURL });
      const sandboxId = ((await (await api.post('/api/sandboxes')).json()) as { id: string }).id;
      await api.post(`/api/s/${sandboxId}/auth/request`, { data: { email: 'bob@example.com' } });
      const [mail] = ((await (await api.get(`/api/s/${sandboxId}/mail`)).json()) as { messages: { link: string }[] }).messages;
      const context = await browser.newContext();
      const page = await context.newPage();
      await page.goto(mail!.link);
      const storageState = await context.storageState();
      await context.close();
      await api.dispose();
      await use({ sandboxId, storageState });
    },
    { scope: 'worker' },
  ],
});

// One worker runs all three, so they share one sign-in.
test.describe.configure({ mode: 'serial' });

for (const n of [1, 2, 3]) {
  test(`test ${n} reuses the saved sign-in`, async ({ newContext, signedIn }) => {
    const context = await newContext({ storageState: signedIn.storageState });
    const tab = await context.newPage();
    await tab.goto(`/s/${signedIn.sandboxId}/account`);
    // storageState keeps cookies and localStorage, not sessionStorage, so the name prompt returns.
    await tab.getByLabel('Your name').fill('bob');
    await tab.getByRole('button', { name: 'Join', exact: true }).click();
    await expect(tab.getByText('Signed in as bob@example.com', { exact: true })).toBeVisible();
    await context.close();
  });
}
