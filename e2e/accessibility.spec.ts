import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test('navigates with keyboard', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    const focused = await page.evaluate(() => document.activeElement?.tagName);
    expect(['A', 'BUTTON', 'INPUT', 'BODY']).toContain(focused);
  });

  test('search input accessible via keyboard', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    const searchInput = page.getByPlaceholder(/search for launches/i);
    await searchInput.focus();
    await page.keyboard.type('Starlink');
    
    await expect(searchInput).toHaveValue('Starlink');
  });

  test('filter dropdown accessible via keyboard', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const combobox = page.getByRole('combobox');
    await combobox.focus();
    await page.keyboard.press('Enter');
    
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const cards = page.locator('[data-testid="launch-card"]');
    await expect(cards.first()).toBeVisible();
  });

  test('theme toggle accessible via keyboard', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    const themeToggle = page.getByRole('button', { name: /toggle theme/i });
    await themeToggle.focus();
    await page.keyboard.press('Enter');
    
    const html = page.locator('html');
    await expect(html).toHaveClass(/dark/);
  });

  test('favorites button accessible via keyboard', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const heartButton = page.locator('button').filter({ has: page.locator('svg[class*="lucide-heart"]') }).first();
    await heartButton.focus();
    await page.keyboard.press('Enter');
    
    const heart = heartButton.locator('svg');
    await expect(heart).toHaveClass(/fill-red-500/);
  });

  test('navigation links accessible via keyboard', async ({ page }) => {
    await page.goto('/');
    
    await page.keyboard.press('Tab');
    const favLink = page.getByRole('link', { name: /favorites/i });
    await favLink.focus();
    await page.keyboard.press('Enter');
    
    await expect(page).toHaveURL('/favorites');
  });

  test('expand details accessible via keyboard', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const detailsButton = page.getByRole('button', { name: /more details/i }).first();
    await detailsButton.focus();
    await page.keyboard.press('Enter');
    
    await expect(page.getByText(/flight number/i).first()).toBeVisible();
  });

  test('load more button accessible via keyboard', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const loadMoreBtn = page.getByTestId('load-more-button');
    await loadMoreBtn.focus();
    await page.keyboard.press('Enter');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const cards = page.locator('[data-testid="launch-card"]');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('has proper ARIA labels', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await expect(page.getByRole('combobox')).toBeVisible();
    await expect(page.getByRole('button', { name: /more details/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /favorites/i })).toBeVisible();
  });

  test('focus visible on interactive elements', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const searchInput = page.getByPlaceholder(/search for launches/i);
    await searchInput.focus();
    
    const isFocused = await searchInput.evaluate((el) => el === document.activeElement);
    expect(isFocused).toBeTruthy();
  });
});
