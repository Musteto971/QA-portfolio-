# Day 04 — Checkout Testing (Manual + Playwright)

Checkout testing of [SauceDemo](https://www.saucedemo.com), a public practice
e-commerce site built for QA training. The demo account used here
(`standard_user`) is published on the site's login page; no real credentials
or personal data are involved. The checkout form data used in the tests
(e.g. "John", "Doe", "1000") is fictional test data.

## Goal

Verify the complete checkout flow end to end: the customer information form
and its validation, the order overview (items, payment/shipping info, price
totals including tax), order completion, and the Cancel paths.

## Scope

- Valid checkout from cart to "Thank you for your order!"
- Required-field validation for First Name, Last Name, and Postal Code,
  including the order in which errors are reported
- Error message can be dismissed and the form corrected afterwards
- Overview lists exactly the products that were in the cart
- Item total, tax (8%), and grand total are calculated correctly
- Cancel on step one returns to the cart; Cancel on step two returns to the
  inventory, with the cart preserved in both cases
- Cart badge is cleared after a completed order
- "Back Home" returns to the inventory after completion

Out of scope: login (covered in [Day 01](../day-01-login-testing/)) and cart
management (covered in [Day 03](../day-03-shopping-cart-testing/)).

## Contents

- [`manual/test-cases.md`](manual/test-cases.md) — 14 manual test cases with
  IDs, priorities, steps, and expected results
- [`automation/`](automation/) — the core scenarios automated with
  JavaScript + Playwright, using `data-test` selectors

## Running the Automated Tests

```bash
cd automation
npm install
npx playwright install chromium
npm test
```

Useful variations:

```bash
npm run test:headed   # watch the browser while tests run
npm run test:ui       # Playwright UI mode
npm run report        # open the HTML report after a run
```

The tests run against the live SauceDemo site, so an internet connection is
required. Each test logs in with a fresh browser context and builds its own
cart, so state never leaks between tests.

## Test Design Notes

- **Stable selectors:** SauceDemo exposes `data-test` attributes
  (e.g. `firstName`, `continue`, `subtotal-label`, `finish`), so the tests
  do not depend on CSS classes or page layout.
- **Computed totals, not hard-coded:** the totals test reads the item prices
  from the overview, computes the expected 8% tax and grand total, and
  compares them with the displayed labels — it stays correct if prices
  change.
- **Negative tests first-class:** each required field has its own validation
  test, plus one test for the validation order when several fields are empty.
- **Shared setup helper:** `helpers/checkout.js` drives the cart → checkout
  steps so each test only contains the behaviour it verifies.
