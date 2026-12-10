import { test, expect } from '@playwright/test';

test.describe('Catalog screenshots', () => {
  test('desktop screenshot at 1440x900', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'screenshots/devstore-desktop-1440x900.png',
      fullPage: true,
    });
  });

  test('mobile screenshot at 393x851', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 851 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'screenshots/devstore-mobile-393x851.png',
      fullPage: true,
    });
  });
});
