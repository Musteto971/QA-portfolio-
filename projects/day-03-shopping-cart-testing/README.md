# Day 03 — Shopping Cart Testing (Manual + Playwright)

Shopping cart testing of [SauceDemo](https://www.saucedemo.com), a public
practice e-commerce site built for QA training. The demo account used here
(`standard_user`) is published on the site's login page; no real credentials
or personal data are involved.

## Goal

Verify the core shopping cart behaviour end to end: adding products, the cart
badge counter, removing products from both the inventory and the cart page,
cart contents (name and price), and navigation between the inventory, cart,
and checkout pages.

## Scope

- Add a single product and multiple products to the cart
- Cart badge shows the correct item count and disappears when the cart is empty
- Remove a product from the inventory page and from the cart page
- Cart page lists the selected products with the correct names and prices
- "Continue Shopping" returns to the inventory with the cart preserved
- "Checkout" navigates to the checkout information page
- Cart state survives navigation between pages

Out of scope: completing an order (checkout form), product sorting, and login
(covered in [Day 01](../day-01-login-testing/)).

## Contents

- [`manual/test-cases.md`](manual/test-cases.md) — 12 manual test cases with
  IDs, priorities, steps, and expected results
- [`automation/`](automation/) — the same scenarios automated with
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
required. Each test logs in with a fresh browser context, so cart state never
leaks between tests.

## Test Design Notes

- **Stable selectors:** SauceDemo exposes `data-test` attributes
  (e.g. `add-to-cart-sauce-labs-backpack`, `shopping-cart-badge`), so the
  tests do not depend on CSS classes or page layout.
- **One behaviour per test:** every test checks a single cart rule, which
  makes failures easy to locate.
- **Data-driven prices:** the cart-content test reads the price shown on the
  inventory page and compares it with the price on the cart page, instead of
  hard-coding amounts that could change.
