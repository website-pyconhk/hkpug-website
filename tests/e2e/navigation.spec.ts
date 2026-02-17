import { test, expect } from '@playwright/test';

test.describe('HKPUG Website', () => {
  test('root URL redirects to /en/', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/?$/);
  });

  test('English homepage loads correctly', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('h1')).toContainText('Hong Kong Python User Group');
    await expect(page.locator('nav')).toBeVisible();
  });

  test('Chinese homepage loads correctly', async ({ page }) => {
    await page.goto('/zh-hk/');
    await expect(page.locator('h1')).toContainText('香港 Python 用家群');
    await expect(page.locator('nav')).toBeVisible();
  });

  test('language switcher works', async ({ page }) => {
    await page.goto('/en/about');
    // Click language switcher to go to Chinese version
    await page.click('a[href*="/zh-hk/"]');
    await expect(page).toHaveURL(/\/zh-hk\/about/);
  });

  test('navigation links work in English', async ({ page }) => {
    await page.goto('/en/');

    // Test each nav link
    await page.click('a[href="/en/about"]');
    await expect(page).toHaveURL('/en/about');

    await page.click('a[href="/en/events"]');
    await expect(page).toHaveURL('/en/events');

    await page.click('a[href="/en/blog"]');
    await expect(page).toHaveURL('/en/blog');

    await page.click('a[href="/en/resources"]');
    await expect(page).toHaveURL('/en/resources');

    await page.click('a[href="/en/contact"]');
    await expect(page).toHaveURL('/en/contact');
  });

  test('404 page for invalid routes', async ({ page }) => {
    const response = await page.goto('/en/nonexistent-page');
    expect(response?.status()).toBe(404);
  });
});
