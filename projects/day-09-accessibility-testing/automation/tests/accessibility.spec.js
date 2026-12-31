// Accessibility checks for SauceDemo (public practice site).
// Role-based locators double as accessible-name assertions: if a control
// loses its accessible name, getByRole(..., { name }) stops matching.
const { test, expect } = require('@playwright/test');
const { loginAsStandardUser } = require('../helpers/auth');

test.describe('Login page accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('document declares a language', async ({ page }) => {
    const lang = await page.locator('html').getAttribute('lang');
    expect(lang, 'html element should declare lang').toBeTruthy();
  });

  test('page has a descriptive title', async ({ page }) => {
    await expect(page).toHaveTitle(/Swag Labs/);
  });

  test('viewport does not disable zoom', async ({ page }) => {
    const content = await page
      .locator('meta[name="viewport"]')
      .getAttribute('content');
    expect(content).toBeTruthy();
    expect(content).not.toContain('user-scalable=no');
    expect(content).not.toContain('maximum-scale=1');
  });

  test('login fields are identifiable and password is masked', async ({ page }) => {
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    const password = page.getByPlaceholder('Password');
    await expect(password).toBeVisible();
    await expect(password).toHaveAttribute('type', 'password');
  });

  test('login button has an accessible name', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });

  test('login can be completed with the keyboard only', async ({ page }) => {
    await page.getByPlaceholder('Username').focus();
    await page.keyboard.type('standard_user');
    await page.keyboard.press('Tab');
    await expect(page.getByPlaceholder('Password')).toBeFocused();
    // Demo password published on the SauceDemo login page.
    await page.keyboard.type('secret_sauce');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Login' })).toBeFocused();
    await page.keyboard.press('Enter');
    await page.waitForURL(/.*inventory\.html/);
  });

  test('failed login shows a text error message', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText(/do not match/i);
  });
});

test.describe('Inventory page accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('every product image has alternative text', async ({ page }) => {
    const images = page.locator('.inventory_item img');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      expect(alt, `product image ${i} should have alt text`).toBeTruthy();
    }
  });

  test('every button has a non-empty accessible name', async ({ page }) => {
    const buttons = page.getByRole('button');
    const count = await buttons.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const name = await buttons.nth(i).evaluate((el) =>
        (el.getAttribute('aria-label') || el.textContent || '').trim()
      );
      expect(name, `button ${i} should have an accessible name`).not.toBe('');
    }
  });

  test('add-to-cart buttons are reachable by role and name', async ({ page }) => {
    const addButtons = page.getByRole('button', { name: 'Add to cart' });
    await expect(addButtons).toHaveCount(6);
  });

  test('product links have descriptive text', async ({ page }) => {
    const links = page.locator('.inventory_item_name');
    const count = await links.count();
    expect(count).toBe(6);
    for (let i = 0; i < count; i++) {
      await expect(links.nth(i)).not.toHaveText('');
    }
  });

  test('sort control is a native select (keyboard operable)', async ({ page }) => {
    const sort = page.locator('[data-test="product-sort-container"]');
    await expect(sort).toBeVisible();
    const tag = await sort.evaluate((el) => el.tagName.toLowerCase());
    expect(tag).toBe('select');
    await sort.focus();
    await expect(sort).toBeFocused();
  });
});
