# Checkout — Manual Test Cases

**Application:** SauceDemo (https://www.saucedemo.com) — public QA practice site
**Preconditions for all cases:** logged in as `standard_user` (demo account
published on the login page), with "Sauce Labs Backpack" in the cart and the
cart page open, unless stated otherwise. Form data such as "John / Doe /
1000" is fictional test data.

| ID | Title | Priority | Steps | Expected Result |
| --- | --- | --- | --- | --- |
| CHK-001 | Complete a valid checkout | High | 1. Click **Checkout**. 2. Enter First Name "John", Last Name "Doe", Postal Code "1000". 3. Click **Continue**. 4. Click **Finish**. | "Checkout: Complete!" page is shown with the message "Thank you for your order!"; cart badge is gone. |
| CHK-002 | Checkout form fields are shown | High | 1. Click **Checkout**. | "Checkout: Your Information" page shows First Name, Last Name, and Postal Code fields, plus **Cancel** and **Continue** buttons. |
| CHK-003 | Empty First Name is rejected | High | 1. Click **Checkout**. 2. Leave First Name empty, fill Last Name and Postal Code. 3. Click **Continue**. | Error "Error: First Name is required" is shown; the user stays on step one. |
| CHK-004 | Empty Last Name is rejected | High | 1. Click **Checkout**. 2. Fill First Name and Postal Code, leave Last Name empty. 3. Click **Continue**. | Error "Error: Last Name is required" is shown; the user stays on step one. |
| CHK-005 | Empty Postal Code is rejected | High | 1. Click **Checkout**. 2. Fill First Name and Last Name, leave Postal Code empty. 3. Click **Continue**. | Error "Error: Postal Code is required" is shown; the user stays on step one. |
| CHK-006 | All fields empty reports First Name first | Medium | 1. Click **Checkout**. 2. Leave all fields empty. 3. Click **Continue**. | Only the first error is reported: "Error: First Name is required". |
| CHK-007 | Error can be dismissed and form corrected | Medium | 1. Submit the form with First Name empty (error shown). 2. Click the **X** on the error banner. 3. Fill all fields correctly. 4. Click **Continue**. | Error banner disappears after step 2; after step 4 the overview page opens. |
| CHK-008 | Overview lists the cart products | High | 1. Add "Sauce Labs Backpack" and "Sauce Labs Bike Light". 2. Go through checkout with valid data to the overview. | "Checkout: Overview" lists exactly the two products with correct names, quantity 1, and correct prices. |
| CHK-009 | Overview totals include 8% tax | High | 1. Reach the overview with "Sauce Labs Backpack" ($29.99) only. 2. Read the price labels. | Item total $29.99; Tax $2.40 (8%, rounded); Total $32.39. |
| CHK-010 | Overview shows payment and shipping info | Medium | 1. Reach the overview with valid data. | Payment Information and Shipping Information sections are shown with non-empty values. |
| CHK-011 | Cancel on step one returns to the cart | Medium | 1. Click **Checkout**. 2. Click **Cancel**. | Cart page is shown; the product is still in the cart and the badge still shows 1. |
| CHK-012 | Cancel on step two returns to inventory | Medium | 1. Reach the overview with valid data. 2. Click **Cancel**. | Inventory page is shown; the cart badge still shows 1 (order not placed). |
| CHK-013 | Back Home after completion | Medium | 1. Complete an order (CHK-001). 2. Click **Back Home**. | Inventory page is shown with an empty cart (no badge); product buttons read **Add to cart**. |
| CHK-014 | Checkout with an empty cart | Low | 1. Empty the cart. 2. Open the cart. 3. Click **Checkout** and submit valid form data. | Document actual behaviour: SauceDemo allows proceeding to the overview with no items and $0.00 totals — in a real shop this should be blocked, so this is logged as a known practice-site limitation / potential defect. |

## Notes

- SauceDemo validates fields one at a time, in the order First Name →
  Last Name → Postal Code; CHK-006 pins down that order.
- Tax is 8% of the item total, rounded to two decimals (CHK-009).
- CHK-014 is an exploratory/negative case: the expected result describes
  what a production shop should do, while the note records what the
  practice site actually does.
