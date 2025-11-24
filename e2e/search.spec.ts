import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('searches launches by name', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const searchInput = page.getByPlaceholder(/search for launches/i);
    await searchInput.fill('Starlink');
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    const cards = page.locator('[data-testid="launch-card"]');
    await expect(cards.first()).toBeVisible({ timeout: 10000 });
  });

  test('clears search shows all launches', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const searchInput = page.getByPlaceholder(/search for launches/i);
    await searchInput.fill('test');
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    await searchInput.clear();
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    const cards = page.locator('[data-testid="launch-card"]');
    await expect(cards.first()).toBeVisible({ timeout: 10000 });
  });

  test('shows no results state', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const searchInput = page.getByPlaceholder(/search for launches/i);
    await searchInput.fill('xyznonexistent123');
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    await expect(page.getByText(/lost in space/i)).toBeVisible();
  });
});
