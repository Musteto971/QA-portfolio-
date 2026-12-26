// Small page-object style helpers for the forms under test.
// Demo credentials below are published on the practice site's login page.
const VALID_USERNAME = 'tomsmith';
const VALID_PASSWORD = 'SuperSecretPassword!';

async function login(page, username, password) {
  await page.goto('/login');
  if (username !== '') {
    await page.locator('#username').fill(username);
  }
  if (password !== '') {
    await page.locator('#password').fill(password);
  }
  await page.getByRole('button', { name: 'Login' }).click();
}

module.exports = { VALID_USERNAME, VALID_PASSWORD, login };
