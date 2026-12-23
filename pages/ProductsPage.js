class ProductsPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Products' });
    this.search = page.getByPlaceholder('Search products');
    this.category = page.locator('select#category'); // CSS
    this.cards = page.locator('div.product-card'); // CSS class selector
    this.loading = page.locator('#loading');
    this.empty = page.getByText('No products found');
    this.loadError = page.getByRole('alert');
    this.toast = page.getByRole('status');
  }
  async goto() { await this.page.goto('/products'); }
  card(name) { return this.cards.filter({ hasText: name }); }
  async addToCart(name) {
    // XPath: find the card by its title, then its button
    await this.page.locator(`xpath=//h3[text()="${name}"]/parent::div/button`).click();
  }
  async searchFor(term) { await this.search.fill(term); }
  async filterBy(category) { await this.category.selectOption(category); }
}
module.exports = { ProductsPage };
