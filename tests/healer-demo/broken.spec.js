const { test, expect } = require('../../fixtures/test');

// Deliberately outdated locator: the Healer agent should repair this test.
test('HEAL01 add product to cart', { tag: '@healer' }, async ({ page }) => {
  await page.goto('/products');
  await page.locator('.product-card').filter({ hasText: 'Gel Pen Set' })
    .getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('#cart-count')).toHaveText('1');
});
