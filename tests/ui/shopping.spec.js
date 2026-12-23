const { test, expect } = require('../../fixtures/test');
const checkout = require('../../data/checkout.json');

test.describe('Products', { tag: '@regression' }, () => {
  test.beforeAll(async () => {
    console.log('Starting product tests');
  });
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.goto();
    await expect(productsPage.loading).toBeHidden();
  });
  test.afterEach(async ({}, testInfo) => {
    console.log(`${testInfo.title}: ${testInfo.status}`);
  });
  test.afterAll(async () => {
    console.log('Finished product tests');
  });

  test('TC06 search finds a product', { tag: '@smoke' }, async ({ productsPage }) => {
    await productsPage.searchFor('Mouse');
    await expect(productsPage.cards).toHaveCount(1);
    await expect(productsPage.card('Wireless Mouse')).toBeVisible();
  });

  test('TC07 unknown search shows empty message', async ({ productsPage }) => {
    await productsPage.searchFor('zzzz');
    await expect(productsPage.empty).toBeVisible();
    await expect(productsPage.cards).toHaveCount(0);
  });

  test('TC08 category filter', async ({ productsPage }) => {
    await productsPage.filterBy('Stationery');
    await expect(productsPage.category).toHaveValue('Stationery');
    await expect(productsPage.cards).toHaveCount(2);
  });

  test('TC09 add to cart updates the badge', { tag: '@smoke' }, async ({ productsPage, navBar }) => {
    await productsPage.addToCart('Water Bottle');
    await expect(productsPage.toast).toBeVisible();
    await expect(navBar.cartCount).toHaveText('1');
    await expect(productsPage.toast).toBeHidden();
  });
});

test.describe('Cart', { tag: '@regression' }, () => {
  test('TC10 changing quantity updates total', async ({ cartWithItem, cartPage }) => {
    await cartPage.goto();
    await cartPage.setQuantity(cartWithItem.name, 3);
    await expect(cartPage.total).toHaveText(`Rs. ${cartWithItem.price * 3}`);
  });

  test('TC11 remove item empties the cart', async ({ cartWithItem, cartPage }) => {
    await cartPage.goto();
    await cartPage.remove(cartWithItem.name);
    await expect(cartPage.emptyMessage).toBeVisible();
  });

  test('TC12 clear cart with confirm dialog', async ({ cartWithItem, cartPage }) => {
    await cartPage.goto();
    await expect(cartPage.row(cartWithItem.name)).toBeVisible();
    await cartPage.clearAndConfirm();
    await expect(cartPage.emptyMessage).toBeVisible();
  });
});

test.describe('Checkout', { tag: '@regression' }, () => {
  test('TC13 complete purchase end to end', { tag: '@smoke' }, async ({ page, cartWithItem, navBar, cartPage, checkoutPage }) => {
    await navBar.cart.click();
    await expect(cartPage.row(cartWithItem.name)).toBeVisible();
    await cartPage.proceed();
    await page.waitForURL('**/checkout');
    await checkoutPage.fillDetails(checkout.valid);
    await checkoutPage.card.check();
    const response = page.waitForResponse((r) => r.url().includes('/api/orders') && r.request().method() === 'POST');
    await checkoutPage.submit();
    expect((await response).status()).toBe(201);
    await expect(checkoutPage.confirmation).toContainText('placed successfully');
    await expect(checkoutPage.form).toBeHidden();
    await expect(navBar.cartCount).toHaveText('0');
  });

  for (const data of checkout.invalid) {
    test(`TC14 checkout validation: ${data.case}`, async ({ cartWithItem, checkoutPage }) => {
      await checkoutPage.goto();
      await checkoutPage.fillDetails(data);
      await checkoutPage.submit();
      await expect(checkoutPage.error).toHaveText(data.error);
    });
  }
});

test.describe('Profile and navigation', { tag: '@regression' }, () => {
  test('TC15 profile details, upload, hover and double click', async ({ profilePage }) => {
    await profilePage.goto();
    await expect(profilePage.name).toHaveText('Test Student');
    await expect(profilePage.email).toHaveText('student@shopease.test');
    await profilePage.upload({ name: 'photo.png', mimeType: 'image/png', buffer: Buffer.from('demo') });
    await expect(profilePage.fileName).toHaveText('Selected: photo.png');
    await expect(profilePage.details).toBeHidden();
    await profilePage.toggleDetails();
    await expect(profilePage.details).toBeVisible();
  });

  test('TC16 back, forward and reload navigation', async ({ page, productsPage, navBar }) => {
    await productsPage.goto();
    await navBar.profile.click();
    await expect(page).toHaveURL(/\/profile$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/products$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/profile$/);
    await page.reload();
    await expect(page.getByRole('heading', { name: 'My Profile' })).toBeVisible();
  });
});
