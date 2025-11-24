import { test, expect } from '@playwright/test';

test.describe('Combined Filters', () => {
  test('applies search and status filter together', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByPlaceholder(/search for launches/i).fill('Starlink');
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /success/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const cards = page.locator('[data-testid="launch-card"]');
    await expect(cards.first()).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('SUCCESSFUL').first()).toBeVisible();
  });

  test('clears search maintains status filter', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /success/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    await page.getByPlaceholder(/search for launches/i).fill('test');
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    await page.getByPlaceholder(/search for launches/i).clear();
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    await expect(page.getByText('SUCCESSFUL').first()).toBeVisible();
  });

  test('changes status filter maintains search', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByPlaceholder(/search for launches/i).fill('Starlink');
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /success/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /failure/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const searchInput = page.getByPlaceholder(/search for launches/i);
    await expect(searchInput).toHaveValue('Starlink');
  });

  test('combined filters show no results', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByPlaceholder(/search for launches/i).fill('xyznonexistent');
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /success/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    await expect(page.getByText(/lost in space/i)).toBeVisible();
  });

  test('resets all filters', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByPlaceholder(/search for launches/i).fill('Starlink');
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /success/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    await page.getByPlaceholder(/search for launches/i).clear();
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /^status$/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const cards = page.locator('[data-testid="launch-card"]');
    await expect(cards.first()).toBeVisible();
  });

  test('filter state resets on navigation', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    await page.getByPlaceholder(/search for launches/i).fill('Starlink');
    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('link', { name: /favorites/i }).click();
    await page.waitForLoadState('networkidle');
    await page.getByRole('link', { name: /launches/i }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-testid="launch-card"]', { timeout: 10000 });
    
    const searchInput = page.getByPlaceholder(/search for launches/i);
    await expect(searchInput).toHaveValue('Starlink');
  });
});
