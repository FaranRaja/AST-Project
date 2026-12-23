class CheckoutPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.fullName = page.getByLabel('Full name');
    this.address = page.locator('textarea#address');
    this.phone = page.locator('//input[@id="phone"]'); // XPath
    this.card = page.getByRole('radio', { name: 'Card' });
    this.terms = page.getByRole('checkbox', { name: 'I accept the terms' });
    this.placeOrder = page.getByRole('button', { name: 'Place order' });
    this.form = page.locator('#order-form');
    this.error = page.locator('#form-error');
    this.confirmation = page.locator('#confirmation');
  }
  async goto() { await this.page.goto('/checkout'); }
  async fillDetails({ fullName, address, phone, acceptTerms = true }) {
    await this.fullName.fill(fullName);
    await this.address.fill(address);
    await this.phone.fill(phone);
    if (acceptTerms) await this.terms.check();
  }
  async submit() { await this.placeOrder.click(); }
}
module.exports = { CheckoutPage };
