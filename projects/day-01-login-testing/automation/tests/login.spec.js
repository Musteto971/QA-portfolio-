const { test, expect } = require('@playwright/test');

// SauceDemo is a public practice site; these demo credentials are
// published on its login page and are not real secrets.
const VALID_USER = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';

async function login(page, username, password) {
  await page.goto('/');
  if (username !== '') {
    await page.getByPlaceholder('Username').fill(username);
  }
  if (password !== '') {
    await page.getByPlaceholder('Password').fill(password);
  }
  await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('Login', () => {
  test('TC-001: successful login with valid credentials', async ({ page }) => {
    await login(page, VALID_USER, VALID_PASSWORD);

    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('TC-002: login with wrong password shows error', async ({ page }) => {
    await login(page, VALID_USER, 'wrong_password');

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText(
      'Username and password do not match any user in this service'
    );
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC-004: login with empty username shows validation error', async ({ page }) => {
    await login(page, '', VALID_PASSWORD);

    await expect(page.locator('[data-test="error"]')).toContainText(
      'Username is required'
    );
  });

  test('TC-005: login with empty password shows validation error', async ({ page }) => {
    await login(page, VALID_USER, '');

    await expect(page.locator('[data-test="error"]')).toContainText(
      'Password is required'
    );
  });

  test('TC-007: locked-out user cannot log in', async ({ page }) => {
    await login(page, 'locked_out_user', VALID_PASSWORD);

    await expect(page.locator('[data-test="error"]')).toContainText(
      'Sorry, this user has been locked out.'
    );
  });

  test('TC-010: logout returns to the login page', async ({ page }) => {
    await login(page, VALID_USER, VALID_PASSWORD);
    await expect(page).toHaveURL(/.*inventory\.html/);

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('link', { name: 'Logout' }).click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});
