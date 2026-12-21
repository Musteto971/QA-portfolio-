# Day 01 — Login Testing

Testing the login functionality of [SauceDemo](https://www.saucedemo.com), a demo e-commerce application commonly used for QA practice.

## Scope

- Successful login with valid credentials
- Login with invalid credentials
- Locked-out user handling
- Empty-field validation
- Error message behaviour
- Logout flow

## Contents

- [`manual/test-cases.md`](manual/test-cases.md) — manual test cases with steps and expected results
- [`manual/bug-reports.md`](manual/bug-reports.md) — bug report template with a filled example
- [`automation/`](automation/) — Playwright automated tests (JavaScript)

## Running the Automated Tests

```bash
cd automation
npm install
npx playwright install chromium
npm test
```

> Note: SauceDemo is a public practice site. The demo credentials used in the tests (`standard_user` / `secret_sauce`) are published on its login page and are not real secrets.
