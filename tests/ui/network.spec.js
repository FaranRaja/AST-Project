const { test, expect } = require('../../fixtures/test');

test.describe('Network interception and API mocking', { tag: ['@regression', '@mock'] }, () => {
  test('TC17 mocked product list is displayed', async ({ page, productsPage }) => {
    await page.route('**/api/products', (route) =>
      route.fulfill({ json: [{ id: 99, name: 'Mocked Item', price: 1, category: 'Electronics' }] }));
    await productsPage.goto();
    await expect(productsPage.cards).toHaveCount(1);
    await expect(productsPage.card('Mocked Item')).toBeVisible();
  });

  test('TC18 server error shows a message', async ({ page, productsPage }) => {
    await page.route('**/api/products', (route) => route.fulfill({ status: 500, json: {} }));
    await productsPage.goto();
    await expect(productsPage.loadError).toHaveText('Could not load products');
  });

  test('TC19 real response is modified on the way', async ({ page, productsPage }) => {
    await page.route('**/api/products', async (route) => {
      const response = await route.fetch();
      const list = await response.json();
      list[0].price = 1;
      await route.fulfill({ response, json: list });
    });
    await productsPage.goto();
    await expect(productsPage.card('Wireless Mouse')).toContainText('Rs. 1');
  });

  test('TC20 failed order request is handled', async ({ page, cartWithItem, checkoutPage }) => {
    await page.route('**/api/orders', (route) => route.fulfill({ status: 503, json: {} }));
    await checkoutPage.goto();
    await checkoutPage.fillDetails({ fullName: 'Ali', address: 'Street 2', phone: '03001234567' });
    await checkoutPage.submit();
    await expect(checkoutPage.error).toHaveText('Order failed, please try again');
  });
});
