import { test, expect } from '@playwright/test';

// Level 8: a deliberately flaky test. It fails about 40% of the time.
// Skipped by default (see grepInvert in playwright.config.ts). Run with RUN_FLAKY=1.
test('dashboard greets the user (deliberately flaky) @flaky', async ({ page }) => {
  await page.goto('/dashboard.html?user=arup@test.com');
  const lucky = Math.random() > 0.4;
  await expect(page.getByText(lucky ? 'Signed in as arup@test.com' : 'Signed in as somebody-else')).toBeVisible({ timeout: 2000 });
});
