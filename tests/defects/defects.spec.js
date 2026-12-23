const { test, expect } = require('../../fixtures/test');
const checkout = require('../../data/checkout.json');

// These tests describe the CORRECT behaviour and FAIL because of known defects.
test.describe('Known defects', { tag: '@defect' }, () => {
  test('DEF-01 search should ignore letter case', async ({ productsPage }) => {
    await productsPage.goto();
    await expect(productsPage.loading).toBeHidden();
    await productsPage.searchFor('mouse');
    await expect(productsPage.card('Wireless Mouse')).toBeVisible();
  });

  test('DEF-02 negative quantity should not give a negative total', async ({ cartWithItem, cartPage }) => {
    await cartPage.goto();
    await cartPage.setQuantity(cartWithItem.name, -2);
    await expect(cartPage.total).not.toContainText('-');
  });

  test('DEF-03 letters should not be accepted as a phone number', async ({ cartWithItem, checkoutPage }) => {
    await checkoutPage.goto();
    await checkoutPage.fillDetails({ ...checkout.valid, phone: 'abcdef' });
    await checkoutPage.submit();
    await expect(checkoutPage.error).toBeVisible();
  });
});
