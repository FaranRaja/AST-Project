const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { ProfilePage } = require('../pages/ProfilePage');
const { NavBar } = require('../pages/NavBar');

const test = base.test.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  profilePage: async ({ page }, use) => use(new ProfilePage(page)),
  navBar: async ({ page }, use) => use(new NavBar(page)),
  // Custom fixture: starts the test with one item already in the cart
  cartWithItem: async ({ productsPage, navBar }, use) => {
    await productsPage.goto();
    await productsPage.addToCart('Wireless Mouse');
    await base.expect(navBar.cartCount).toHaveText('1');
    await use({ name: 'Wireless Mouse', price: 1500 });
  },
});

module.exports = { test, expect: base.expect };
