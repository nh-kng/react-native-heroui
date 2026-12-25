import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.E2E_PORT ?? 4317);
const baseURL = `http://localhost:${port}`;
const isCI = !!process.env.CI;
const mobileSpecs = /mobile\.spec\.ts/;

export default defineConfig({
  testDir: './tests/e2e',
  tsconfig: './tests/e2e/tsconfig.json',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  globalTimeout: isCI ? 60 * 60 * 1000 : undefined,
  reporter: isCI
    ? [['github'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    // Without retries a trace would never be recorded locally, so keep it for failures there.
    trace: isCI ? 'on-first-retry' : 'retain-on-failure',
    screenshot: 'only-on-failure',
    contextOptions: { reducedMotion: 'reduce' },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, testIgnore: mobileSpecs },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, testIgnore: mobileSpecs },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, testIgnore: mobileSpecs },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] }, testMatch: mobileSpecs },
  ],
  webServer: {
    command: 'pnpm run e2e:build && pnpm run e2e:serve',
    url: baseURL,
    env: { E2E_PORT: String(port) },
    reuseExistingServer: !isCI,
    // Covers the package build and a cold Metro export, not just server startup.
    timeout: 10 * 60 * 1000,
    stdout: 'pipe',
  },
});
