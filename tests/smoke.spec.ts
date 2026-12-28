import { test, expect } from '@playwright/test';

test('login page loads @smoke', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Demo Shop - Login');
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
});

test('orders API returns a count @smoke @api', async ({ request }) => {
  const res = await request.get('/api/orders');
  expect(res.ok()).toBeTruthy();
  const body = JSON.parse(await res.text());
  expect(body.count).toBeGreaterThan(0);
});
