class CartPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.rows = page.locator('#rows tr'); // CSS descendant selector
    this.total = page.locator('#total');
    this.emptyMessage = page.getByText('Your cart is empty');
    this.clearButton = page.getByRole('button', { name: 'Clear cart' });
    this.checkoutButton = page.locator('//button[text()="Proceed to checkout"]'); // XPath
  }
  async goto() { await this.page.goto('/cart'); }
  row(name) { return this.rows.filter({ hasText: name }); }
  async setQuantity(name, qty) {
    const input = this.row(name).getByLabel('Quantity');
    await input.fill(String(qty));
    await input.press('Tab');
  }
  async remove(name) { await this.row(name).getByRole('button', { name: 'Remove' }).click(); }
  async clearAndConfirm() {
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.clearButton.click();
  }
  async proceed() { await this.checkoutButton.click(); }
}
module.exports = { CartPage };
