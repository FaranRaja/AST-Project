class ProfilePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.name = page.locator('#user-name');
    this.email = page.locator('#user-email');
    this.avatar = page.getByLabel('Profile picture');
    this.fileName = page.locator('#file-name');
    this.memberText = page.locator('#secret');
    this.details = page.locator('#details');
    this.orders = page.locator('ul#orders > li'); // CSS child selector
  }
  async goto() { await this.page.goto('/profile'); }
  async upload(file) { await this.avatar.setInputFiles(file); }
  async toggleDetails() {
    await this.memberText.hover();
    await this.memberText.dblclick();
  }
}
module.exports = { ProfilePage };
