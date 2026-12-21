import { defineConfig, devices } from '@playwright/test';

// GitHub Actions (and almost every CI system) sets CI=true automatically.
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,

  // Fail the build if someone leaves test.only in the code.
  forbidOnly: isCI,

  // Retry only in CI. A test that fails, then passes on retry, is reported as "flaky".
  retries: isCI ? 2 : 0,

  // CI runners have 2-4 cores. Fewer workers = more stable runs.
  workers: isCI ? 2 : undefined,

  // Tests tagged @flaky are skipped unless RUN_FLAKY=1 (used in Level 8).
  grepInvert: process.env.RUN_FLAKY ? undefined : /@flaky/,

  // 'github' adds failure annotations to the PR diff; 'html' is the report you upload as an artifact.
  reporter: isCI
    ? [['github'], ['list'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'on-failure' }]],

  use: {
    baseURL: 'http://localhost:8080',
    trace: 'on-first-retry',        // full trace (DOM, network, console) when a test is retried
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],

  // Playwright starts the demo site before the tests and stops it afterwards.
  webServer: {
    command: 'npx http-server site -p 8080 -s',
    url: 'http://localhost:8080',
    reuseExistingServer: !isCI,
    timeout: 60_000,
  },
});
