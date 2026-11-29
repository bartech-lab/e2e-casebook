import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000';
const exclude = (tags: (string | false)[]) => {
  const kept = tags.filter((t): t is string => !!t);
  return kept.length ? new RegExp(kept.join('|')) : undefined;
};

export default defineConfig({
  testDir: 'cases',
  globalSetup: './global-setup.ts',
  // @naive specs demonstrate an anti-pattern and fail by design; run them with NAIVE=1.
  grepInvert: exclude([!process.env.NAIVE && '@naive']),
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  // No workers setting: Playwright uses half the logical cores, so each machine gets its own count (2 on a 4-vCPU GitHub runner,
  // where more made tests slower; 8 on a 16-thread PC). Override with --workers=N.
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL, trace: 'retain-on-failure', actionTimeout: 10_000 },
  projects: (process.env.BROWSERS ?? 'chromium').split(',').map((name) => ({
    name,
    use: { ...devices[{ chromium: 'Desktop Chrome', firefox: 'Desktop Firefox', webkit: 'Desktop Safari' }[name]!] },
  })),
});
