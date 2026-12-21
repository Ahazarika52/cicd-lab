import { test, expect } from '@playwright/test';
import { email, password } from './helpers/creds';

test.describe('login', () => {
  test('wrong password shows an error @smoke', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Email' }).fill(email);
    await page.getByRole('textbox', { name: 'Password' }).fill('wrong');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('status')).toHaveText('Wrong password');
  });

  test('login shows the cart count @regression', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Email' }).fill(email);
    await page.getByRole('textbox', { name: 'Password' }).fill(password());
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByText(`Signed in as ${email}`)).toBeVisible();
    await expect(page.getByRole('button', { name: /Cart \(\d+\)/ })).not.toHaveText('Cart (0)');
  });
});
//changes
