const { test, expect } = require('../../fixtures/test');

// Fixed data so screenshots do not change between runs
const fixed = [
  { id: 1, name: 'Wireless Mouse', price: 1500, category: 'Electronics' },
  { id: 2, name: 'Notebook Pack', price: 450, category: 'Stationery' },
  { id: 3, name: 'Water Bottle', price: 900, category: 'Accessories' },
];

test.describe('Visual regression', { tag: '@visual' }, () => {
  test('TC21 login page matches baseline', async ({ browser }) => {
    const context = await browser.newContext({ baseURL: 'http://localhost:3000', storageState: { cookies: [], origins: [] } });
    const page = await context.newPage();
    await page.goto('/login');
    await expect(page).toHaveScreenshot('login.png', { fullPage: true });
    await context.close();
  });

  test('TC22 products page matches baseline', async ({ page, productsPage }) => {
    await page.route('**/api/products', (route) => route.fulfill({ json: fixed }));
    await productsPage.goto();
    await expect(productsPage.cards).toHaveCount(3);
    await expect(page).toHaveScreenshot('products.png', { fullPage: true });
  });
});

const viewports = [
  { device: 'mobile', width: 390, height: 844, columns: 1 },
  { device: 'tablet', width: 768, height: 1024, columns: 2 },
  { device: 'desktop', width: 1366, height: 768, columns: 3 },
];

for (const vp of viewports) {
  test.describe(`Responsive: ${vp.device}`, { tag: '@responsive' }, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test(`TC23 layout and menu on ${vp.device}`, async ({ page, productsPage, navBar }, testInfo) => {
      await productsPage.goto();
      await expect(productsPage.cards.first()).toBeVisible();
      const columns = await page.locator('#product-list').evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
      expect(columns).toBe(vp.columns);
      if (vp.device === 'mobile') {
        await expect(navBar.profile).toBeHidden();
        await navBar.menu.click();
      }
      await expect(navBar.profile).toBeVisible();
      await testInfo.attach(vp.device, { body: await page.screenshot(), contentType: 'image/png' });
    });
  });
}
