const { test, expect } = require('@playwright/test');
const { loginAsStandardUser } = require('../helpers/auth');

// Product slugs used in SauceDemo's data-test attributes, e.g.
// data-test="add-to-cart-sauce-labs-backpack".
const BACKPACK = 'sauce-labs-backpack';
const BIKE_LIGHT = 'sauce-labs-bike-light';
const BOLT_TSHIRT = 'sauce-labs-bolt-t-shirt';

function addButton(page, slug) {
  return page.locator(`[data-test="add-to-cart-${slug}"]`);
}

function removeButton(page, slug) {
  return page.locator(`[data-test="remove-${slug}"]`);
}

function cartBadge(page) {
  return page.locator('[data-test="shopping-cart-badge"]');
}

async function openCart(page) {
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/.*cart\.html/);
}

test.beforeEach(async ({ page }) => {
  await loginAsStandardUser(page);
});

test.describe('Shopping cart', () => {
  test('CART-001: adding one product shows badge with count 1', async ({ page }) => {
    await addButton(page, BACKPACK).click();

    await expect(cartBadge(page)).toHaveText('1');
    await expect(removeButton(page, BACKPACK)).toBeVisible();
  });

  test('CART-002: adding three products shows badge with count 3', async ({ page }) => {
    await addButton(page, BACKPACK).click();
    await addButton(page, BIKE_LIGHT).click();
    await addButton(page, BOLT_TSHIRT).click();

    await expect(cartBadge(page)).toHaveText('3');
  });

  test('CART-003: cart page lists the added products', async ({ page }) => {
    await addButton(page, BACKPACK).click();
    await addButton(page, BIKE_LIGHT).click();
    await openCart(page);

    const items = page.locator('[data-test="inventory-item"]');
    await expect(items).toHaveCount(2);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);
  });

  test('CART-004: removing from the inventory page clears the badge', async ({ page }) => {
    await addButton(page, BACKPACK).click();
    await expect(cartBadge(page)).toHaveText('1');

    await removeButton(page, BACKPACK).click();

    await expect(cartBadge(page)).toHaveCount(0);
    await expect(addButton(page, BACKPACK)).toBeVisible();
  });

  test('CART-005: removing from the cart page updates list and badge', async ({ page }) => {
    await addButton(page, BACKPACK).click();
    await addButton(page, BIKE_LIGHT).click();
    await openCart(page);

    await removeButton(page, BACKPACK).click();

    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(
      'Sauce Labs Bike Light'
    );
    await expect(cartBadge(page)).toHaveText('1');
  });

  test('CART-006: removing the last item hides the badge', async ({ page }) => {
    await addButton(page, BACKPACK).click();
    await openCart(page);

    await removeButton(page, BACKPACK).click();

    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
    await expect(cartBadge(page)).toHaveCount(0);
  });

  test('CART-007: Continue Shopping returns to inventory and keeps the cart', async ({ page }) => {
    await addButton(page, BACKPACK).click();
    await openCart(page);

    await page.locator('[data-test="continue-shopping"]').click();

    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(cartBadge(page)).toHaveText('1');
    await expect(removeButton(page, BACKPACK)).toBeVisible();
  });

  test('CART-008: Checkout opens the checkout information page', async ({ page }) => {
    await addButton(page, BACKPACK).click();
    await openCart(page);

    await page.locator('[data-test="checkout"]').click();

    await expect(page).toHaveURL(/.*checkout-step-one\.html/);
    await expect(page.getByText('Checkout: Your Information')).toBeVisible();
    await expect(page.locator('[data-test="firstName"]')).toBeVisible();
    await expect(page.locator('[data-test="lastName"]')).toBeVisible();
    await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
  });

  test('CART-009: empty cart page shows no items', async ({ page }) => {
    await openCart(page);

    await expect(page.getByText('Your Cart')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
    await expect(cartBadge(page)).toHaveCount(0);
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
  });

  test('CART-012: cart price matches the inventory price', async ({ page }) => {
    const backpackCard = page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: 'Sauce Labs Backpack' });
    const inventoryPrice = await backpackCard
      .locator('[data-test="inventory-item-price"]')
      .textContent();

    await addButton(page, BACKPACK).click();
    await openCart(page);

    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText(
      inventoryPrice.trim()
    );
  });
});
