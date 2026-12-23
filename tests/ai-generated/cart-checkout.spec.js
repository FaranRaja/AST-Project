const { test, expect } = require('../../fixtures/test');

test.describe('Cart scenarios', { tag: '@regression' }, () => {
  test('CC-01: empty cart state', async ({ page, cartPage }) => {
    await page.goto('/products');
    await page.evaluate(() => localStorage.setItem('cart', '[]'));
    await cartPage.goto();

    await expect(cartPage.emptyMessage).toBeVisible();
    await expect(page.locator('#cart-content')).toBeHidden();
  });

  test('CC-02: add a product and update the cart badge', { tag: '@smoke' }, async ({
    productsPage,
    navBar,
  }) => {
    await productsPage.goto();
    await expect(productsPage.loading).toBeHidden();
    await productsPage.addToCart('Water Bottle');

    await expect(productsPage.toast).toBeVisible();
    await expect(navBar.cartCount).toHaveText('1');
    await expect(productsPage.toast).toBeHidden();
  });

  test('CC-03: adding the same product twice increments quantity', { tag: '@smoke' }, async ({
    productsPage,
    cartPage,
    navBar,
  }) => {
    await productsPage.goto();
    await expect(productsPage.loading).toBeHidden();
    await productsPage.addToCart('Wireless Mouse');
    await productsPage.addToCart('Wireless Mouse');
    await expect(navBar.cartCount).toHaveText('2');

    await cartPage.goto();

    await expect(cartPage.rows).toHaveCount(1);
    await expect(cartPage.row('Wireless Mouse').getByLabel('Quantity')).toHaveValue('2');
    await expect(cartPage.total).toHaveText('Rs. 3000');
  });
});
