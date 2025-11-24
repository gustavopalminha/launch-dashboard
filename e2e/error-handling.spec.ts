import { test, expect } from '@playwright/test';

test.describe('Error Handling', () => {
  test('handles API failure gracefully', async ({ page }) => {
    await page.route('**/api.spacexdata.com/**', (route) => {
      route.abort('failed');
    });
    
    await page.goto('/');
    await page.waitForTimeout(2000);
    
    await expect(page.getByText(/failed to load/i)).toBeVisible();
  });

  test('shows error state with message', async ({ page }) => {
    await page.route('**/api.spacexdata.com/**', (route) => {
      route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'Internal Server Error' }),
      });
    });
    
    await page.goto('/');
    await page.waitForTimeout(2000);
    
    await expect(page.getByText(/failed to load/i)).toBeVisible();
  });

  test('handles network timeout', async ({ page }) => {
    await page.route('**/api.spacexdata.com/**', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 5000));
      route.abort('timedout');
    });
    
    await page.goto('/');
    await page.waitForTimeout(6000);
    
    const hasError = await page.getByText(/failed to load/i).isVisible().catch(() => false);
    const hasLoading = await page.locator('text=/loading/i').isVisible().catch(() => false);
    expect(hasError || hasLoading).toBeTruthy();
  });

  test('recovers from error on retry', async ({ page }) => {
    let callCount = 0;
    
    await page.route('**/api.spacexdata.com/**', (route) => {
      callCount++;
      if (callCount === 1) {
        route.abort('failed');
      } else {
        route.continue();
      }
    });
    
    await page.goto('/');
    await page.waitForTimeout(3000);
    
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const cards = page.locator('[data-testid="launch-card"]');
    await expect(cards.first()).toBeVisible();
  });

  test('handles favorites API failure', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.grid');
    
    const heartButton = page.locator('button').filter({ has: page.locator('svg[class*="lucide-heart"]') }).first();
    await heartButton.click();
    
    await page.route('**/api.spacexdata.com/**', (route) => {
      route.abort('failed');
    });
    
    await page.goto('/favorites');
    await page.waitForTimeout(2000);
    
    await expect(page.getByText(/failed to load/i)).toBeVisible();
  });

  test('handles malformed API response', async ({ page }) => {
    await page.route('**/api.spacexdata.com/**', (route) => {
      route.fulfill({
        status: 200,
        body: 'invalid json',
      });
    });
    
    await page.goto('/');
    await page.waitForTimeout(2000);
    
    await expect(page.getByText(/failed to load/i)).toBeVisible();
  });

  test('handles empty API response', async ({ page }) => {
    await page.route('**/api.spacexdata.com/**', (route) => {
      route.fulfill({
        status: 200,
        body: JSON.stringify({ docs: [], totalDocs: 0, page: 1, totalPages: 0, hasNextPage: false }),
      });
    });
    
    await page.goto('/');
    await page.waitForTimeout(1000);
    
    await expect(page.getByText(/lost in space/i)).toBeVisible();
  });
});
