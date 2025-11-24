import { test, expect } from '@playwright/test';

test.describe('Launch List Display', () => {
  test('loads and displays launches', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const cards = page.locator('[data-testid="launch-card"]');
    await expect(cards.first()).toBeVisible();
  });

  test('displays launch information', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await expect(page.locator('text=/SUCCESSFUL|FAILED|UPCOMING/').first()).toBeVisible();
    await expect(page.getByText(/launch date/i).first()).toBeVisible();
  });

  test('shows total launches counter', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await expect(page.getByText(/total launches/i)).toBeVisible();
  });
});
