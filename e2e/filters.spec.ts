import { test, expect } from '@playwright/test';

test.describe('Status Filter', () => {
  test('filters by success status', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /success/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    await expect(page.getByText('SUCCESSFUL').first()).toBeVisible();
  });

  test('filters by failure status', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /failure/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    await expect(page.getByText('FAILED').first()).toBeVisible();
  });

  test('filters by upcoming status', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /upcoming/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const hasUpcoming = await page.getByText('UPCOMING').first().isVisible().catch(() => false);
    const hasNoResults = await page.getByText(/lost in space/i).isVisible().catch(() => false);
    expect(hasUpcoming || hasNoResults).toBeTruthy();
  });

  test('resets to all status', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /success/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /^status$/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const cards = page.locator('[data-testid="launch-card"]');
    await expect(cards.first()).toBeVisible();
  });
});
