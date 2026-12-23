class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.email = page.locator('#email'); // CSS id selector
    this.password = page.locator('input[type="password"]'); // CSS attribute selector
    this.remember = page.getByLabel('Remember me');
    this.signIn = page.locator('//button[@type="submit"]'); // XPath
    this.error = page.getByRole('alert');
  }
  async goto() { await this.page.goto('/login'); }
  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.signIn.click();
  }
}
module.exports = { LoginPage };
