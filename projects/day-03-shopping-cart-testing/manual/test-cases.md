# Shopping Cart — Manual Test Cases

**Application:** SauceDemo (https://www.saucedemo.com) — public QA practice site
**Preconditions for all cases:** logged in as `standard_user` (demo account
published on the login page), starting from the Products (inventory) page
with an empty cart, unless stated otherwise.

| ID | Title | Priority | Steps | Expected Result |
| --- | --- | --- | --- | --- |
| CART-001 | Add a single product to the cart | High | 1. Click **Add to cart** for "Sauce Labs Backpack". | Button changes to **Remove**; cart badge appears with count **1**. |
| CART-002 | Add multiple products to the cart | High | 1. Add "Sauce Labs Backpack". 2. Add "Sauce Labs Bike Light". 3. Add "Sauce Labs Bolt T-Shirt". | Cart badge shows **3**; all three buttons read **Remove**. |
| CART-003 | Cart page lists added products | High | 1. Add two products. 2. Click the cart icon. | Cart page ("Your Cart") lists exactly the two added products with correct names and prices; quantity is 1 for each. |
| CART-004 | Remove product from the inventory page | High | 1. Add "Sauce Labs Backpack". 2. Click **Remove** on the inventory page. | Button changes back to **Add to cart**; cart badge disappears. |
| CART-005 | Remove product from the cart page | High | 1. Add two products. 2. Open the cart. 3. Click **Remove** for one product. | Product disappears from the cart list; badge count decreases from 2 to 1; the other product remains. |
| CART-006 | Badge disappears when the last item is removed | Medium | 1. Add one product. 2. Open the cart. 3. Remove the product. | Cart list is empty; no badge is shown on the cart icon. |
| CART-007 | Continue Shopping preserves the cart | Medium | 1. Add one product. 2. Open the cart. 3. Click **Continue Shopping**. | Inventory page is shown; badge still shows 1; the product button still reads **Remove**. |
| CART-008 | Checkout button opens checkout information | High | 1. Add one product. 2. Open the cart. 3. Click **Checkout**. | "Checkout: Your Information" page opens with First Name, Last Name, and Postal Code fields. |
| CART-009 | Empty cart page state | Medium | 1. With an empty cart, click the cart icon. | "Your Cart" page opens with no items listed; **Continue Shopping** and **Checkout** buttons are visible. |
| CART-010 | Cart survives navigation to a product page | Medium | 1. Add "Sauce Labs Backpack". 2. Open its product details page. 3. Go back to the inventory. | Badge still shows 1; product button still reads **Remove**. |
| CART-011 | Add the same product only once | Medium | 1. Add "Sauce Labs Backpack". 2. Observe the product card. | No second **Add to cart** action is available for the same product (button reads **Remove**), so quantity cannot exceed 1 from the inventory page. |
| CART-012 | Prices on the cart page match the inventory | High | 1. Note the price of a product on the inventory page. 2. Add it and open the cart. | The price shown in the cart equals the price shown on the inventory page. |

## Notes

- SauceDemo does not support choosing a quantity greater than 1 per product,
  so quantity editing is out of scope.
- Checkout form validation is planned as a separate project; CART-008 only
  verifies navigation to the checkout page.
