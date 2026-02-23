import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/AuraCart/);
});

test('hero section button is visible', async ({ page }) => {
  await page.goto('/');

  // Expects page to have a Shop Smarter with AI heading or similar visible text
  await expect(page.getByText('Shop Smarter with AI')).toBeVisible();
});
