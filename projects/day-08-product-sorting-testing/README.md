# Day 08 — Product Sorting Testing

## Goal

Verify that the product sorting on the SauceDemo inventory page orders
products correctly by name and by price, and that sorting does not disturb
the rest of the page state (product count, prices, cart contents).

## Scope

- Application under test: [SauceDemo](https://www.saucedemo.com) — a public
  practice site. The demo credentials used in the tests are published on its
  login page and are not real secrets.
- In scope: the sort dropdown on the inventory page — Name (A to Z),
  Name (Z to A), Price (low to high), Price (high to low); default sort
  order; switching between options; interaction with the cart badge.
- Out of scope: login, cart and checkout flows (covered in earlier
  projects), visual/layout checks.

## Test approach

Sorting is verified by reading the **entire visible list** of product names
or prices after each sort and comparing it against an independently sorted
copy of the same values. This catches partial or unstable ordering that a
check of only the first item would miss. Equal prices (two products cost
$15.99) are handled by comparing the full price sequence, not product
positions.

## Contents

- `manual/test-cases.md` — 12 manual test cases (SORT-001 … SORT-012) with
  priority, steps and expected results.
- `automation/` — Playwright (JavaScript) tests automating the core sorting
  scenarios, using SauceDemo's `data-test` selectors.

## How to run the automated tests

```bash
cd automation
npm install
npx playwright install chromium   # first run only
npm test
```

Useful variants: `npm run test:headed` (visible browser),
`npm run test:ui` (Playwright UI mode), `npm run report` (HTML report).

## Results

The automated tests are validated with `node --check` and
`playwright test --list` (9 tests). Run `npm test` to execute them against
the live SauceDemo site.
