// Regression tests converted from the Day 07 exploratory session.
// Only deterministic behaviours are asserted exactly; intentionally
// non-deterministic pages (typos, notifications) are checked loosely.
const { test, expect } = require('@playwright/test');

test.describe('Checkboxes', () => {
  test('initial states match the exploratory finding (BUG-07-03)', async ({ page }) => {
    await page.goto('/checkboxes');
    const checkboxes = page.locator('#checkboxes input[type="checkbox"]');
    await expect(checkboxes).toHaveCount(2);
    await expect(checkboxes.nth(0)).not.toBeChecked();
    await expect(checkboxes.nth(1)).toBeChecked();
  });

  test('both checkboxes can be toggled', async ({ page }) => {
    await page.goto('/checkboxes');
    const checkboxes = page.locator('#checkboxes input[type="checkbox"]');
    await checkboxes.nth(0).check();
    await checkboxes.nth(1).uncheck();
    await expect(checkboxes.nth(0)).toBeChecked();
    await expect(checkboxes.nth(1)).not.toBeChecked();
  });
});

test.describe('Dropdown', () => {
  test('placeholder option is disabled', async ({ page }) => {
    await page.goto('/dropdown');
    const placeholder = page.locator('#dropdown option[value=""]');
    await expect(placeholder).toBeDisabled();
  });

  test('selecting an option updates the value', async ({ page }) => {
    await page.goto('/dropdown');
    const dropdown = page.locator('#dropdown');
    await dropdown.selectOption('1');
    await expect(dropdown).toHaveValue('1');
    await dropdown.selectOption('2');
    await expect(dropdown).toHaveValue('2');
  });
});

test.describe('Dynamic Loading', () => {
  test('example 1: hidden element becomes visible after loading', async ({ page }) => {
    await page.goto('/dynamic_loading/1');
    await page.getByRole('button', { name: 'Start' }).click();
    await expect(page.locator('#finish h4')).toHaveText('Hello World!');
  });

  test('example 2: element is rendered after loading', async ({ page }) => {
    await page.goto('/dynamic_loading/2');
    await page.getByRole('button', { name: 'Start' }).click();
    await expect(page.locator('#finish h4')).toHaveText('Hello World!');
  });
});

test.describe('Non-deterministic pages (loose assertions)', () => {
  test('typos page always renders a paragraph (BUG-07-02)', async ({ page }) => {
    await page.goto('/typos');
    // Exact text varies between loads, so assert structure, not wording.
    await expect(page.locator('.example p').first()).toContainText('This example demonstrates a typo');
  });

  test('notification message appears after clicking', async ({ page }) => {
    await page.goto('/notification_message_rendered');
    await page.getByRole('link', { name: 'Click here' }).click();
    // Outcome text varies; assert a notification is shown at all.
    await expect(page.locator('#flash')).toBeVisible();
    await expect(page.locator('#flash')).toContainText(/Action (un)?successful/);
  });
});
