const { expect } = require('@playwright/test');

// Fictional test data for the checkout form.
const CUSTOMER = { firstName: 'John', lastName: 'Doe', postalCode: '1000' };

// Adds the given product slugs to the cart and opens checkout step one.
// Assumes the user is already logged in and on the inventory page.
async function goToCheckoutForm(page, slugs) {
  for (const slug of slugs) {
    await page.locator(`[data-test="add-to-cart-${slug}"]`).click();
  }
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/.*cart\.html/);
  await page.locator('[data-test="checkout"]').click();
  await expect(page).toHaveURL(/.*checkout-step-one\.html/);
}

// Fills the checkout form. Pass an empty string to leave a field blank,
// e.g. fillCheckoutForm(page, { firstName: '' }) for validation tests.
async function fillCheckoutForm(page, overrides = {}) {
  const data = { ...CUSTOMER, ...overrides };
  await page.locator('[data-test="firstName"]').fill(data.firstName);
  await page.locator('[data-test="lastName"]').fill(data.lastName);
  await page.locator('[data-test="postalCode"]').fill(data.postalCode);
}

// Fills the form with valid data and continues to the overview page.
async function goToOverview(page) {
  await fillCheckoutForm(page);
  await page.locator('[data-test="continue"]').click();
  await expect(page).toHaveURL(/.*checkout-step-two\.html/);
}

module.exports = { CUSTOMER, goToCheckoutForm, fillCheckoutForm, goToOverview };
