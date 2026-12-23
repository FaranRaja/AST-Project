const { test: setup, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const users = require('../data/users.json');

// Logs in once and saves the session for all UI projects
setup('authenticate', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.valid.email, users.valid.password);
  await page.waitForURL('**/products');
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
