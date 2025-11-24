import { test, expect } from '@playwright/test';

test.describe('Navigation & Routing', () => {
  test('navigates between pages', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/');
    
    await page.getByRole('link', { name: /favorites/i }).click();
    await expect(page).toHaveURL('/favorites');
    
    await page.getByRole('link', { name: /launches/i }).click();
    await expect(page).toHaveURL('/');
  });

  test('displays correct page titles', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText(/making life multiplanetary/i)).toBeVisible();
    
    await page.goto('/favorites');
    await expect(page.getByText(/favourites/i)).toBeVisible();
  });
});
