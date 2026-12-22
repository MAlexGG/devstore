import { test, expect } from '@playwright/test';

test.describe('Login page', () => {
  test('renders login form on desktop', async ({ page }) => {
    await page.goto('/login');

    await expect(page.locator('#signin-email')).toBeVisible();
    await expect(page.locator('#signin-password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to catalog' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Create an account' })).toBeVisible();
  });

  test('renders login form on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 851 });
    await page.goto('/login');

    await expect(page.locator('#signin-email')).toBeVisible();
    await expect(page.locator('#signin-password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
  });

  test('shows validation errors on invalid submit', async ({ page }) => {
    await page.goto('/login');

    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByText(/correo electrónico es obligatorio/)).toBeVisible();
    await expect(page.getByText(/contraseña es obligatoria/)).toBeVisible();
  });

  test('shows invalid email error', async ({ page }) => {
    await page.goto('/login');

    await page.locator('#signin-email').fill('not-an-email');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByText(/correo electrónico válido/)).toBeVisible();
  });

  test('shows password too short error', async ({ page }) => {
    await page.goto('/login');

    await page.locator('#signin-password').fill('short');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByText(/al menos 8 caracteres/)).toBeVisible();
  });

  test('toggles password visibility', async ({ page }) => {
    await page.goto('/login');

    const password = page.locator('#signin-password');
    await expect(password).toHaveAttribute('type', 'password');

    await page.getByRole('button', { name: 'Show password' }).click();
    await expect(password).toHaveAttribute('type', 'text');
    await expect(page.getByRole('button', { name: 'Hide password' })).toBeVisible();

    await page.getByRole('button', { name: 'Hide password' }).click();
    await expect(password).toHaveAttribute('type', 'password');
    await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();
  });

  test('shows feedback after valid submit (simulated auth)', async ({ page }) => {
    await page.goto('/login');

    await page.locator('#signin-email').fill('clara@example.org');
    await page.locator('#signin-password').fill('password123');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByRole('status')).toHaveText(/Welcome back/);
  });

  test('back to catalog navigates to home', async ({ page }) => {
    await page.goto('/login');

    await page.getByRole('link', { name: 'Back to catalog' }).click();
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { name: 'Curated Catalog' })).toBeVisible();
  });

  test('no critical console errors on login page', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/login');
    await page.waitForLoadState('networkidle');

    const criticalErrors = consoleErrors.filter(
      (err) => !err.includes('favicon') && !err.includes('404')
    );
    expect(criticalErrors).toHaveLength(0);
  });
});

test.describe('Login screenshots', () => {
  test('desktop screenshot at 1440x900', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/login');
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'screenshots/login-desktop-1440x900.png',
      fullPage: true,
    });
  });

  test('mobile screenshot at 393x851', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 851 });
    await page.goto('/login');
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'screenshots/login-mobile-393x851.png',
      fullPage: true,
    });
  });
});
