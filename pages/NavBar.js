class NavBar {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.menu = page.getByRole('button', { name: 'Menu' });
    this.products = page.getByRole('link', { name: 'Products' });
    this.cart = page.getByRole('link', { name: /^Cart/ });
    this.profile = page.getByRole('link', { name: 'Profile' });
    this.cartCount = page.locator('#cart-count');
    this.logout = page.getByRole('button', { name: 'Logout' });
  }
}
module.exports = { NavBar };
