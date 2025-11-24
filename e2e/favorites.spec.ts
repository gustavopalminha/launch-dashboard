import { test, expect } from '@playwright/test';

test.describe('Favorites Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
  });

  test('adds launch to favorites', async ({ page }) => {
    const heartButton = page.locator('button').filter({ has: page.locator('svg[class*="lucide-heart"]') }).first();
    await heartButton.click();
    
    const heart = heartButton.locator('svg');
    await expect(heart).toHaveClass(/fill-red-500/);
  });

  test('removes launch from favorites', async ({ page }) => {
    const heartButton = page.locator('button').filter({ has: page.locator('svg[class*="lucide-heart"]') }).first();
    await heartButton.click();
    await heartButton.click();
    
    const heart = heartButton.locator('svg');
    await expect(heart).not.toHaveClass(/fill-red-500/);
  });

  test('favorites persist after reload', async ({ page }) => {
    const heartButton = page.locator('button').filter({ has: page.locator('svg[class*="lucide-heart"]') }).first();
    await heartButton.click();
    
    await page.reload();
    await page.waitForSelector('.grid');
    
    const heart = page.locator('button').filter({ has: page.locator('svg[class*="lucide-heart"]') }).first().locator('svg');
    await expect(heart).toHaveClass(/fill-red-500/);
  });

  test('favorites page shows favorited launches', async ({ page }) => {
    const heartButton = page.locator('button').filter({ has: page.locator('svg[class*="lucide-heart"]') }).first();
    await heartButton.click();
    
    await page.getByRole('link', { name: /favorites/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const cards = page.locator('[data-testid="launch-card"]');
    await expect(cards.first()).toBeVisible({ timeout: 10000 });
  });

  test('empty favorites shows empty state', async ({ page }) => {
    await page.goto('/favorites');
    await page.waitForTimeout(500);
    
    await expect(page.getByText(/this space looks empty/i)).toBeVisible();
  });
});
