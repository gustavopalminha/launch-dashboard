import { test, expect } from '@playwright/test';

test.describe('SpaceX Launch Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
  });

  test('displays launch list', async ({ page }) => {
    await expect(page.getByText(/making life multiplanetary/i)).toBeVisible();
    await expect(page.locator('[data-testid="launch-card"]').first()).toBeVisible();
  });

  test('filters launches by status', async ({ page }) => {
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /success/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    await expect(page.getByText('SUCCESSFUL').first()).toBeVisible();
  });

  test('searches for launches', async ({ page }) => {
    const searchInput = page.getByPlaceholder(/search for launches/i);
    await searchInput.fill('Starlink');
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    const launchCards = page.locator('[data-testid="launch-card"]');
    await expect(launchCards.first()).toBeVisible({ timeout: 10000 });
  });

  test('expands and collapses launch details', async ({ page }) => {
    const moreDetailsButton = page.getByRole('button', { name: /more details/i }).first();
    await moreDetailsButton.click();
    
    await expect(page.getByText(/flight number/i).first()).toBeVisible();
    
    const lessDetailsButton = page.getByRole('button', { name: /less details/i }).first();
    await lessDetailsButton.click();
    
    await expect(page.getByText(/flight number/i).first()).not.toBeVisible();
  });

  test('adds and removes favorites', async ({ page }) => {
    const favoriteButton = page.locator('button').filter({ has: page.locator('svg[class*="lucide-heart"]') }).first();
    await favoriteButton.click();
    
    await page.goto('/favorites');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const favoriteCards = page.locator('[data-testid="launch-card"]');
    await expect(favoriteCards.first()).toBeVisible({ timeout: 10000 });
    
    const removeFavoriteButton = page.locator('button').filter({ has: page.locator('svg[class*="lucide-heart"]') }).first();
    await removeFavoriteButton.click();
  });

  test('loads more launches', async ({ page }) => {
    const loadMoreButton = page.getByTestId('load-more-button');
    
    if (await loadMoreButton.isVisible()) {
      await loadMoreButton.click();
      await expect(page.getByText(/loading/i)).toBeVisible();
      await page.waitForLoadState('networkidle');
    }
  });

  test('navigates to favorites page', async ({ page }) => {
    await page.getByRole('link', { name: /favorites/i }).click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL('/favorites');
    await expect(page.getByRole('heading', { name: /favourites/i })).toBeVisible();
  });
});
