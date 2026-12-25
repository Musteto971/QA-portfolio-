const { test, expect } = require('@playwright/test');
const { loginAsStandardUser } = require('../helpers/auth');
const {
  goToCheckoutForm,
  fillCheckoutForm,
  goToOverview,
} = require('../helpers/checkout');

// Product slugs used in SauceDemo's data-test attributes.
const BACKPACK = 'sauce-labs-backpack';
const BIKE_LIGHT = 'sauce-labs-bike-light';

function errorBanner(page) {
  return page.locator('[data-test="error"]');
}

function cartBadge(page) {
  return page.locator('[data-test="shopping-cart-badge"]');
}

// Extracts a dollar amount like 29.99 from a label such as
// "Item total: $29.99".
function parseAmount(label) {
  return Number(label.replace(/[^0-9.]/g, ''));
}

test.beforeEach(async ({ page }) => {
  await loginAsStandardUser(page);
});

test.describe('Checkout', () => {
  test('CHK-001: completing a valid checkout shows the thank-you page', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK]);
    await goToOverview(page);

    await page.locator('[data-test="finish"]').click();

    await expect(page).toHaveURL(/.*checkout-complete\.html/);
    await expect(page.locator('[data-test="complete-header"]')).toHaveText(
      'Thank you for your order!'
    );
    await expect(cartBadge(page)).toHaveCount(0);
  });

  test('CHK-003: empty First Name is rejected', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK]);
    await fillCheckoutForm(page, { firstName: '' });

    await page.locator('[data-test="continue"]').click();

    await expect(errorBanner(page)).toHaveText('Error: First Name is required');
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);
  });

  test('CHK-004: empty Last Name is rejected', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK]);
    await fillCheckoutForm(page, { lastName: '' });

    await page.locator('[data-test="continue"]').click();

    await expect(errorBanner(page)).toHaveText('Error: Last Name is required');
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);
  });

  test('CHK-005: empty Postal Code is rejected', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK]);
    await fillCheckoutForm(page, { postalCode: '' });

    await page.locator('[data-test="continue"]').click();

    await expect(errorBanner(page)).toHaveText('Error: Postal Code is required');
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);
  });

  test('CHK-006: all fields empty reports First Name first', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK]);

    await page.locator('[data-test="continue"]').click();

    await expect(errorBanner(page)).toHaveText('Error: First Name is required');
  });

  test('CHK-007: error can be dismissed and the form corrected', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK]);
    await fillCheckoutForm(page, { firstName: '' });
    await page.locator('[data-test="continue"]').click();
    await expect(errorBanner(page)).toBeVisible();

    await page.locator('[data-test="error-button"]').click();
    await expect(errorBanner(page)).toHaveCount(0);

    await fillCheckoutForm(page);
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/.*checkout-step-two\.html/);
  });

  test('CHK-008: overview lists exactly the cart products', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK, BIKE_LIGHT]);
    await goToOverview(page);

    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(2);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);
  });

  test('CHK-009: overview totals include 8% tax', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK, BIKE_LIGHT]);
    await goToOverview(page);

    const priceTexts = await page
      .locator('[data-test="inventory-item-price"]')
      .allTextContents();
    const itemTotal = priceTexts.reduce((sum, text) => sum + parseAmount(text), 0);
    const expectedTax = Math.round(itemTotal * 0.08 * 100) / 100;

    const subtotal = parseAmount(
      await page.locator('[data-test="subtotal-label"]').textContent()
    );
    const tax = parseAmount(
      await page.locator('[data-test="tax-label"]').textContent()
    );
    const total = parseAmount(
      await page.locator('[data-test="total-label"]').textContent()
    );

    expect(subtotal).toBeCloseTo(itemTotal, 2);
    expect(tax).toBeCloseTo(expectedTax, 2);
    expect(total).toBeCloseTo(itemTotal + expectedTax, 2);
  });

  test('CHK-010: overview shows payment and shipping information', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK]);
    await goToOverview(page);

    await expect(page.locator('[data-test="payment-info-label"]')).toBeVisible();
    await expect(page.locator('[data-test="payment-info-value"]')).not.toBeEmpty();
    await expect(page.locator('[data-test="shipping-info-label"]')).toBeVisible();
    await expect(page.locator('[data-test="shipping-info-value"]')).not.toBeEmpty();
  });

  test('CHK-011: Cancel on step one returns to the cart, cart preserved', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK]);

    await page.locator('[data-test="cancel"]').click();

    await expect(page).toHaveURL(/.*cart\.html/);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
    await expect(cartBadge(page)).toHaveText('1');
  });

  test('CHK-012: Cancel on step two returns to inventory, cart preserved', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK]);
    await goToOverview(page);

    await page.locator('[data-test="cancel"]').click();

    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(cartBadge(page)).toHaveText('1');
  });

  test('CHK-013: Back Home after completion shows inventory with empty cart', async ({ page }) => {
    await goToCheckoutForm(page, [BACKPACK]);
    await goToOverview(page);
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/.*checkout-complete\.html/);

    await page.locator('[data-test="back-to-products"]').click();

    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(cartBadge(page)).toHaveCount(0);
    await expect(
      page.locator(`[data-test="add-to-cart-${BACKPACK}"]`)
    ).toBeVisible();
  });
});
