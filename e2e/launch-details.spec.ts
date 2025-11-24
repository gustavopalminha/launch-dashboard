import { test, expect } from '@playwright/test';

test.describe('Launch Details Expansion', () => {
  test('expands details', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.grid');
    
    await page.getByRole('button', { name: /more details/i }).first().click();
    
    await expect(page.getByText(/flight number/i).first()).toBeVisible();
    await expect(page.getByText(/rocket name/i).first()).toBeVisible();
    await expect(page.getByText(/region/i).first()).toBeVisible();
  });

  test('collapses details', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.grid');
    
    await page.getByRole('button', { name: /more details/i }).first().click();
    await expect(page.getByText(/flight number/i).first()).toBeVisible();
    
    await page.getByRole('button', { name: /less details/i }).first().click();
    await expect(page.getByText(/flight number/i).first()).not.toBeVisible();
  });
});
