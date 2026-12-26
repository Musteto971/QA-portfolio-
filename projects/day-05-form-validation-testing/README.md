# Day 05 — Form Validation Testing

Form validation testing of the public practice site
[The Internet](https://the-internet.herokuapp.com), covering the login form,
the forgot-password form, and the numeric input field.

## Goal

Verify that forms reject invalid input with clear feedback, accept valid
input, and do not leak which credential was wrong beyond the documented
messages. The focus is on validation rules rather than on a full user journey.

## Scope

- **Manual:** 12 test cases in [`manual/test-cases.md`](manual/test-cases.md)
  covering empty fields, wrong credentials, whitespace, case sensitivity,
  SQL-injection-style input, email format, and numeric-input boundaries.
- **Automation:** Playwright tests in
  [`automation/tests/form-validation.spec.js`](automation/tests/form-validation.spec.js)
  for the repeatable validation checks.

## Test Data

Only the demo credentials published by the practice site itself are used
(`tomsmith` / `SuperSecretPassword!`, shown on the login page).
No real passwords, tokens, or personal data are included.

## How to Run the Automated Tests

```bash
cd automation
npm install
npx playwright install chromium
npm test
```

Useful variants:

```bash
npm run test:headed   # watch the browser
npm run test:ui       # Playwright UI mode
npm run report        # open the HTML report
```

## Techniques Used

- Equivalence partitioning (valid / invalid username, password, email)
- Boundary value analysis (empty, single character, very long input)
- Negative testing (wrong credentials, injection-style strings)
- Error-message verification (exact text and visibility)
