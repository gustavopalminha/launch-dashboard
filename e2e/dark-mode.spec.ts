import { test, expect } from '@playwright/test';

test.describe('Dark Mode', () => {
  test('toggles dark mode', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    const html = page.locator('html');
    await expect(html).not.toHaveClass(/dark/);
    
    const themeToggle = page.getByRole('button', { name: /toggle theme/i });
    await themeToggle.click();
    
    await expect(html).toHaveClass(/dark/);
    
    await themeToggle.click();
    await expect(html).not.toHaveClass(/dark/);
  });

  test('persists dark mode preference', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    const themeToggle = page.getByRole('button', { name: /toggle theme/i });
    await themeToggle.click();
    
    await page.reload();
    await page.waitForLoadState('networkidle');
    
    const html = page.locator('html');
    await expect(html).toHaveClass(/dark/);
  });
});
