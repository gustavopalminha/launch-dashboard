import { test, expect } from '@playwright/test';

test.describe('Pagination', () => {
  test('loads more launches', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const initialCards = await page.locator('[data-testid="launch-card"]').count();
    
    await page.getByTestId('load-more-button').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const updatedCards = await page.locator('[data-testid="launch-card"]').count();
    expect(updatedCards).toBeGreaterThan(initialCards);
  });

  test('shows loading state while loading more', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const loadMoreBtn = page.getByTestId('load-more-button');
    await loadMoreBtn.click();
    
    await expect(page.locator('text=/loading/i')).toBeVisible();
  });

  test('hides load more when no more pages', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const loadMoreBtn = page.getByTestId('load-more-button');
    
    while (await loadMoreBtn.isVisible()) {
      await loadMoreBtn.click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
    }
    
    await expect(loadMoreBtn).not.toBeVisible();
  });

  test('maintains loaded launches after load more', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const firstLaunchName = await page.locator('[data-testid="launch-card"]').first().textContent();
    
    await page.getByTestId('load-more-button').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await expect(page.locator('[data-testid="launch-card"]').first()).toContainText(firstLaunchName!);
  });

  test('resets pagination on filter change', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByTestId('load-more-button').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const cardsAfterLoadMore = await page.locator('[data-testid="launch-card"]').count();
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /success/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const cardsAfterFilter = await page.locator('[data-testid="launch-card"]').count();
    expect(cardsAfterFilter).toBeLessThanOrEqual(cardsAfterLoadMore);
  });
});
