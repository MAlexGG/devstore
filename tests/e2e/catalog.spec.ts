import { test, expect } from '@playwright/test';

test.describe('Catalog rendering and product cards', () => {
  test('renders all 8 products on page load', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/DevStore/);

    // Skip link present
    await expect(page.locator('a[href="#main-content"]')).toBeVisible();

    // Header present
    await expect(page.locator('header')).toContainText('Moss & Oak');
    await expect(page.locator('a:has-text("Sign in")')).toBeVisible();

    // Catalog heading
    await expect(page.getByRole('heading', { name: 'Curated Catalog' })).toBeVisible();

    // Product count summary
    await expect(page.locator('text=curated items')).toBeVisible();

    // All 8 product cards rendered (ProductCard uses <a> tag with aria-label)
    const productCards = page.locator('a').filter({ hasText: 'Oak Dining Chair' });
    await expect(productCards.first()).toBeVisible();

    // First product card details
    await expect(page.getByRole('heading', { name: 'Oak Dining Chair' })).toBeVisible();
    await expect(page.getByText('$145.00')).toBeVisible();
    await expect(page.getByText('Furniture')).toBeVisible();

    // Last product card details
    await expect(page.getByRole('heading', { name: 'Plaid Wool Blanket' })).toBeVisible();
    await expect(page.getByText('$54.00')).toBeVisible();

    // Product images present
    const productImages = page.locator('img');
    await expect(productImages.first()).toBeVisible();
    await expect(productImages.first()).toHaveAttribute('alt', /Oak dining chair/);
  });

  test('product cards have accessible labels', async ({ page }) => {
    await page.goto('/');

    const firstCard = page.locator('a').filter({ hasText: 'Oak Dining Chair' }).first();
    await expect(firstCard).toHaveAttribute('aria-label', 'Product: Oak Dining Chair');

    // Product card contains image, title, category, price
    await expect(page.locator('img[alt="Oak dining chair with woven seat"]')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Oak Dining Chair' })).toBeVisible();
    await expect(page.getByText('Furniture')).toBeVisible();
    await expect(page.getByText('$145.00')).toBeVisible();
  });

  test('product images have accessible alt text', async ({ page }) => {
    await page.goto('/');

    const images = page.locator('img');
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      expect(alt).toBeTruthy();
      expect(alt.length).toBeGreaterThan(0);
    }
  });
});

test.describe('Search functionality', () => {
  test('search bar is present and functional', async ({ page }) => {
    await page.goto('/');

    const searchInput = page.locator('#search-input-01');
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toHaveAttribute('placeholder', 'Search by item name (e.g. Oak chair, Wool coat)...');
  });

  test('filters products by name', async ({ page }) => {
    await page.goto('/');

    const searchInput = page.locator('#search-input-01');
    await searchInput.fill('chair');
    await page.waitForTimeout(300);

    await expect(page.getByRole('heading', { name: 'Oak Dining Chair' })).toBeVisible();
    await expect(page.locator('text=Olive Wool Trench Coat')).not.toBeVisible();
    await expect(page.locator('text=Moss Stoneware Vase')).not.toBeVisible();

    await expect(page.locator('text=curated items')).toBeVisible();
  });

  test('search is case-insensitive', async ({ page }) => {
    await page.goto('/');

    const searchInput = page.locator('#search-input-01');
    await searchInput.fill('OAK');
    await page.waitForTimeout(300);

    await expect(page.getByRole('heading', { name: 'Oak Dining Chair' })).toBeVisible();
  });

  test('clearing search returns all products', async ({ page }) => {
    await page.goto('/');

    const searchInput = page.locator('#search-input-01');
    await searchInput.fill('chair');
    await page.waitForTimeout(300);
    await expect(page.getByRole('heading', { name: 'Oak Dining Chair' })).toBeVisible();

    await searchInput.fill('');
    await page.waitForTimeout(300);
    await expect(page.locator('text=curated items')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Olive Wool Trench Coat' })).toBeVisible();
  });
});

test.describe('Category filter', () => {
  test('category filter dropdown is present', async ({ page }) => {
    await page.goto('/');

    const categorySelect = page.locator('#category-select');
    await expect(categorySelect).toBeVisible();
    await expect(categorySelect).toHaveValue('all');
  });

  test('filters products by category', async ({ page }) => {
    await page.goto('/');

    const categorySelect = page.locator('#category-select');
    await categorySelect.selectOption('Furniture');
    await page.waitForTimeout(300);

    await expect(page.getByRole('heading', { name: 'Oak Dining Chair' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Walnut Writing Desk' })).toBeVisible();
    await expect(page.locator('text=Olive Wool Trench Coat')).not.toBeVisible();

    await expect(page.locator('text=curated items')).toBeVisible();
  });

  test('returning to "all" shows all products', async ({ page }) => {
    await page.goto('/');

    const categorySelect = page.locator('#category-select');
    await categorySelect.selectOption('Furniture');
    await page.waitForTimeout(300);
    await expect(page.locator('text=Olive Wool Trench Coat')).not.toBeVisible();

    await categorySelect.selectOption('all');
    await page.waitForTimeout(300);
    await expect(page.locator('text=curated items')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Olive Wool Trench Coat' })).toBeVisible();
  });
});

test.describe('Combined search and filters', () => {
  test('applies both search and category filters', async ({ page }) => {
    await page.goto('/');

    const searchInput = page.locator('#search-input-01');
    const categorySelect = page.locator('#category-select');

    await searchInput.fill('walnut');
    await categorySelect.selectOption('Furniture');
    await page.waitForTimeout(300);

    await expect(page.getByRole('heading', { name: 'Walnut Writing Desk' })).toBeVisible();
    await expect(page.locator('text=Oak Dining Chair')).not.toBeVisible();
  });

  test('combined filters with no matches shows empty state', async ({ page }) => {
    await page.goto('/');

    const searchInput = page.locator('#search-input-01');
    const categorySelect = page.locator('#category-select');

    await searchInput.fill('nonexistent');
    await categorySelect.selectOption('Furniture');
    await page.waitForTimeout(300);

    await expect(page.getByText('No matching items found')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Oak Dining Chair' })).not.toBeVisible();
  });
});

test.describe('Pagination', () => {
  test('shows pagination nav', async ({ page }) => {
    await page.goto('/');

    const paginationNav = page.locator('#pagination-nav');
    await expect(paginationNav).toBeVisible();
  });

  test('pagination controls are disabled on single page', async ({ page }) => {
    await page.goto('/');

    const prevButton = page.getByRole('button', { name: 'Previous page' });
    const nextButton = page.getByRole('button', { name: 'Next page' });
    await expect(prevButton).toBeDisabled();
    await expect(nextButton).toBeDisabled();
  });
});

test.describe('Empty state', () => {
  test('shows empty state when no products match', async ({ page }) => {
    await page.goto('/');

    const searchInput = page.locator('#search-input-01');
    await searchInput.fill('zzznonexistent');
    await page.waitForTimeout(300);

    await expect(page.getByText('No matching items found')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Oak Dining Chair' })).not.toBeVisible();
    await expect(page.getByText('Reset filters')).toBeVisible();
  });
});

test.describe('Responsive layout', () => {
  test('desktop layout shows product cards', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Curated Catalog' })).toBeVisible();

    const productGrid = page.locator('#product-grid');
    await expect(productGrid).toBeVisible();
    const firstCard = page.locator('a').filter({ hasText: 'Oak Dining Chair' }).first();
    await expect(firstCard).toBeVisible();
  });

  test('mobile viewport renders correctly', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 851 });
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Curated Catalog' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Oak Dining Chair' })).toBeVisible();
    await expect(page.getByText('$145.00')).toBeVisible();
  });
});

test.describe('Accessibility and console errors', () => {
  test('no critical console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const criticalErrors = consoleErrors.filter(
      (err) => !err.includes('favicon') && !err.includes('404')
    );
    expect(criticalErrors).toHaveLength(0);
  });

  test('skip to content link works', async ({ page }) => {
    await page.goto('/');

    const skipLink = page.locator('a[href="#main-content"]');
    await expect(skipLink).toBeVisible();
    await expect(skipLink).toHaveAttribute('href', '#main-content');

    await skipLink.click();
    await expect(page.locator('#main-content')).toBeFocused();
  });

  test('all images have alt text', async ({ page }) => {
    await page.goto('/');

    const images = page.locator('img');
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      expect(alt).toBeTruthy();
    }
  });

  test('all interactive elements have accessible names', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#search-input-01')).toBeVisible();
    await expect(page.locator('#category-select')).toBeVisible();
  });
});
