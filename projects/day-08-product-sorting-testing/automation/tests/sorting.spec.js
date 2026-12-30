const { test, expect } = require('@playwright/test');
const { loginAsStandardUser } = require('../helpers/auth');

// SauceDemo sort dropdown values:
//   az   -> Name (A to Z)
//   za   -> Name (Z to A)
//   lohi -> Price (low to high)
//   hilo -> Price (high to low)
const SORT = {
  nameAsc: 'az',
  nameDesc: 'za',
  priceAsc: 'lohi',
  priceDesc: 'hilo',
};

function sortDropdown(page) {
  return page.locator('[data-test="product-sort-container"]');
}

async function sortBy(page, value) {
  await sortDropdown(page).selectOption(value);
  await expect(sortDropdown(page)).toHaveValue(value);
}

async function visibleNames(page) {
  return page.locator('[data-test="inventory-item-name"]').allTextContents();
}

async function visiblePrices(page) {
  const texts = await page
    .locator('[data-test="inventory-item-price"]')
    .allTextContents();
  return texts.map((text) => Number(text.replace('$', '')));
}

test.beforeEach(async ({ page }) => {
  await loginAsStandardUser(page);
});

test.describe('Product sorting', () => {
  test('SORT-001: default order is Name (A to Z)', async ({ page }) => {
    await expect(sortDropdown(page)).toHaveValue(SORT.nameAsc);

    const names = await visibleNames(page);
    expect(names).toHaveLength(6);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    expect(names[0]).toBe('Sauce Labs Backpack');
    expect(names[names.length - 1]).toBe('Test.allTheThings() T-Shirt (Red)');
  });

  test('SORT-002: Name (Z to A) reverses the alphabetical order', async ({ page }) => {
    const ascending = await visibleNames(page);

    await sortBy(page, SORT.nameDesc);

    const descending = await visibleNames(page);
    expect(descending).toEqual([...ascending].reverse());
  });

  test('SORT-003: Price (low to high) is non-decreasing', async ({ page }) => {
    await sortBy(page, SORT.priceAsc);

    const prices = await visiblePrices(page);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    expect(prices).toEqual([7.99, 9.99, 15.99, 15.99, 29.99, 49.99]);
  });

  test('SORT-004: Price (high to low) is non-increasing', async ({ page }) => {
    await sortBy(page, SORT.priceDesc);

    const prices = await visiblePrices(page);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
    expect(prices).toEqual([49.99, 29.99, 15.99, 15.99, 9.99, 7.99]);
  });

  test('SORT-005/006: cheapest and most expensive products come first', async ({ page }) => {
    await sortBy(page, SORT.priceAsc);
    await expect(
      page.locator('[data-test="inventory-item-name"]').first()
    ).toHaveText('Sauce Labs Onesie');

    await sortBy(page, SORT.priceDesc);
    await expect(
      page.locator('[data-test="inventory-item-name"]').first()
    ).toHaveText('Sauce Labs Fleece Jacket');
  });

  test('SORT-007: switching back to A to Z restores the original order', async ({ page }) => {
    const original = await visibleNames(page);

    await sortBy(page, SORT.priceDesc);
    await sortBy(page, SORT.nameAsc);

    expect(await visibleNames(page)).toEqual(original);
  });

  test('SORT-008/009: sorting keeps all products and their prices', async ({ page }) => {
    const priceByName = async () => {
      const names = await visibleNames(page);
      const prices = await visiblePrices(page);
      return Object.fromEntries(names.map((name, i) => [name, prices[i]]));
    };
    const original = await priceByName();
    expect(Object.keys(original)).toHaveLength(6);

    for (const value of Object.values(SORT)) {
      await sortBy(page, value);
      await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
      expect(await priceByName()).toEqual(original);
    }
  });

  test('SORT-010: sorting does not affect items in the cart', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    const badge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(badge).toHaveText('1');

    for (const value of Object.values(SORT)) {
      await sortBy(page, value);
      await expect(badge).toHaveText('1');
      await expect(
        page.locator('[data-test="remove-sauce-labs-backpack"]')
      ).toBeVisible();
    }

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/.*cart\.html/);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(
      'Sauce Labs Backpack'
    );
  });

  test('SORT-012: repeated switching gives a stable order', async ({ page }) => {
    await sortBy(page, SORT.priceAsc);
    const firstRun = await visibleNames(page);

    await sortBy(page, SORT.nameDesc);
    await sortBy(page, SORT.priceAsc);
    expect(await visibleNames(page)).toEqual(firstRun);

    await sortBy(page, SORT.nameAsc);
    await sortBy(page, SORT.priceAsc);
    expect(await visibleNames(page)).toEqual(firstRun);
  });
});
