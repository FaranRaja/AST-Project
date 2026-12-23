const { test, expect } = require('../fixtures/test');

// Starting point used by the Playwright AI agents
test('seed', async ({ page }) => {
  await page.goto('/products');
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
});
