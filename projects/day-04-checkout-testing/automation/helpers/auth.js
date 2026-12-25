// SauceDemo is a public practice site; these demo credentials are
// published on its login page and are not real secrets.
const VALID_USER = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';

async function loginAsStandardUser(page) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(VALID_USER);
  await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL(/.*inventory\.html/);
}

module.exports = { loginAsStandardUser };
