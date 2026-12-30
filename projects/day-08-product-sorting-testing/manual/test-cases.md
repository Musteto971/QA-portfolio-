# Manual Test Cases — Product Sorting (SauceDemo)

Preconditions for all cases unless stated otherwise: open
https://www.saucedemo.com, log in with the demo user published on the login
page (`standard_user`), and land on the inventory page showing 6 products.

| ID | Title | Priority |
| --- | --- | --- |
| SORT-001 | Default order is Name (A to Z) | High |
| SORT-002 | Sort by Name (Z to A) | High |
| SORT-003 | Sort by Price (low to high) | High |
| SORT-004 | Sort by Price (high to low) | High |
| SORT-005 | Cheapest product first in low-to-high order | Medium |
| SORT-006 | Most expensive product first in high-to-low order | Medium |
| SORT-007 | Switching back to A to Z restores the original order | Medium |
| SORT-008 | Sorting keeps all 6 products visible | Medium |
| SORT-009 | Sorting does not change any product price | Medium |
| SORT-010 | Sorting does not affect items already in the cart | High |
| SORT-011 | Selected sort option stays shown in the dropdown | Low |
| SORT-012 | Repeated switching gives a stable order every time | Low |

## SORT-001 — Default order is Name (A to Z)

- **Priority:** High
- **Steps:**
  1. Log in and open the inventory page.
  2. Read the product names top to bottom without touching the sort dropdown.
- **Expected result:** The dropdown shows "Name (A to Z)" and the names are
  in ascending alphabetical order (Sauce Labs Backpack first,
  Test.allTheThings() T-Shirt (Red) last).

## SORT-002 — Sort by Name (Z to A)

- **Priority:** High
- **Steps:**
  1. Select "Name (Z to A)" from the sort dropdown.
  2. Read the product names top to bottom.
- **Expected result:** Names are in descending alphabetical order — the exact
  reverse of SORT-001.

## SORT-003 — Sort by Price (low to high)

- **Priority:** High
- **Steps:**
  1. Select "Price (low to high)".
  2. Read the prices top to bottom.
- **Expected result:** Prices are non-decreasing:
  $7.99, $9.99, $15.99, $15.99, $29.99, $49.99. The two $15.99 products may
  appear in either relative order.

## SORT-004 — Sort by Price (high to low)

- **Priority:** High
- **Steps:**
  1. Select "Price (high to low)".
  2. Read the prices top to bottom.
- **Expected result:** Prices are non-increasing:
  $49.99, $29.99, $15.99, $15.99, $9.99, $7.99.

## SORT-005 — Cheapest product first in low-to-high order

- **Priority:** Medium
- **Steps:**
  1. Select "Price (low to high)".
  2. Check the first product card.
- **Expected result:** The first product is Sauce Labs Onesie at $7.99.

## SORT-006 — Most expensive product first in high-to-low order

- **Priority:** Medium
- **Steps:**
  1. Select "Price (high to low)".
  2. Check the first product card.
- **Expected result:** The first product is Sauce Labs Fleece Jacket at $49.99.

## SORT-007 — Switching back to A to Z restores the original order

- **Priority:** Medium
- **Steps:**
  1. Note the default order.
  2. Select "Price (high to low)", then select "Name (A to Z)" again.
- **Expected result:** The product order is identical to the default order
  from step 1.

## SORT-008 — Sorting keeps all 6 products visible

- **Priority:** Medium
- **Steps:**
  1. For each of the four sort options, select it and count the product cards.
- **Expected result:** Exactly 6 products are shown for every option; no
  product disappears or is duplicated.

## SORT-009 — Sorting does not change any product price

- **Priority:** Medium
- **Steps:**
  1. Note each product's price in the default order.
  2. Apply every sort option and re-check the price on each product card.
- **Expected result:** Every product keeps its original price in all orders.

## SORT-010 — Sorting does not affect items already in the cart

- **Priority:** High
- **Steps:**
  1. Add Sauce Labs Backpack to the cart; the cart badge shows 1.
  2. Apply each sort option in turn.
  3. Open the cart.
- **Expected result:** The badge stays at 1 after every sort, the Backpack
  card still shows "Remove", and the cart still contains only the Backpack.

## SORT-011 — Selected sort option stays shown in the dropdown

- **Priority:** Low
- **Steps:**
  1. Select each sort option in turn and read the dropdown value after each
     selection.
- **Expected result:** The dropdown always displays the option that was just
  selected.

## SORT-012 — Repeated switching gives a stable order every time

- **Priority:** Low
- **Steps:**
  1. Select "Price (low to high)" and note the order.
  2. Switch to "Name (Z to A)", then back to "Price (low to high)".
  3. Repeat steps 1–2 once more.
- **Expected result:** The low-to-high order is identical on every
  application — no randomness between identical sorts.
