const { test, expect } = require('@playwright/test');
const { VALID_USERNAME, VALID_PASSWORD, login } = require('../helpers/forms');

test.describe('Login form validation', () => {
  test('FV-01: valid credentials log in to the secure area', async ({ page }) => {
    await login(page, VALID_USERNAME, VALID_PASSWORD);

    await expect(page).toHaveURL(/\/secure$/);
    await expect(page.locator('#flash')).toContainText(
      'You logged into a secure area!',
    );
  });

  test('FV-02: empty username and password are rejected', async ({ page }) => {
    await login(page, '', '');

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toContainText(
      'Your username is invalid!',
    );
  });

  test('FV-03: empty password is rejected', async ({ page }) => {
    await login(page, VALID_USERNAME, '');

    await expect(page.locator('#flash')).toContainText(
      'Your password is invalid!',
    );
  });

  test('FV-05: wrong password for a valid user is rejected', async ({ page }) => {
    await login(page, VALID_USERNAME, 'WrongPassword!');

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toContainText(
      'Your password is invalid!',
    );
  });

  test('FV-06: unknown username is rejected', async ({ page }) => {
    await login(page, 'no-such-user', VALID_PASSWORD);

    await expect(page.locator('#flash')).toContainText(
      'Your username is invalid!',
    );
  });

  test('FV-09: SQL-injection-style input does not log in', async ({ page }) => {
    await login(page, "' OR '1'='1", "' OR '1'='1");

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toContainText('is invalid!');
  });
});

test.describe('Other form validation', () => {
  test('FV-11: forgot password accepts a valid email format', async ({ page }) => {
    await page.goto('/forgot_password');
    await page.locator('#email').fill('user@example.com');
    await page.getByRole('button', { name: 'Retrieve password' }).click();

    await expect(page.locator('#content')).toContainText(
      "Your e-mail's been sent!",
    );
  });

  test('FV-12: numeric input does not keep letters as its value', async ({ page }) => {
    await page.goto('/inputs');
    const input = page.locator('input[type="number"]');
    await input.click();
    await input.pressSequentially('abc123');

    await expect(input).toHaveValue('123');
  });
});
