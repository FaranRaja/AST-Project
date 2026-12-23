const { test, expect } = require('../../fixtures/test');
const users = require('../../data/users.json');

test.describe('Login (logged out)', { tag: '@regression' }, () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC01 valid login opens the products page', { tag: '@smoke' }, async ({ page, loginPage }) => {
    await loginPage.remember.check();
    const response = page.waitForResponse('**/api/login');
    await loginPage.login(users.valid.email, users.valid.password);
    expect((await response).status()).toBe(200);
    await page.waitForURL('**/products');
    await expect(page).toHaveTitle('ShopEase - Products');
  });

  // Data-driven testing
  for (const data of users.invalid) {
    test(`TC02 invalid login is rejected: ${data.case}`, async ({ page, loginPage }) => {
      await expect(loginPage.error).toBeHidden();
      await loginPage.login(data.email, data.password);
      await expect(loginPage.error).toHaveText('Invalid email or password');
      await expect(page).toHaveURL(/\/login$/);
    });
  }

  test('TC03 protected page redirects to login', async ({ page }) => {
    await page.goto('/profile');
    await expect(page).toHaveURL(/\/login$/);
  });
});

test.describe('Session management', { tag: '@regression' }, () => {
  test('TC04 saved session survives reload', async ({ page, productsPage, context }) => {
    await productsPage.goto();
    await page.reload();
    await expect(productsPage.heading).toBeVisible();
    const state = await context.storageState();
    expect(state.origins[0].localStorage.map((i) => i.name)).toContain('session');
  });

  test('TC05 logout ends the session', { tag: '@smoke' }, async ({ page, productsPage, navBar }) => {
    await productsPage.goto();
    await navBar.logout.click();
    await expect(page).toHaveURL(/\/login$/);
    await page.goto('/products');
    await expect(page).toHaveURL(/\/login$/);
  });
});
