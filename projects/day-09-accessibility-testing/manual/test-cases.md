# Manual Test Cases — Accessibility (SauceDemo)

Preconditions unless stated otherwise: open https://www.saucedemo.com in a
desktop browser. For inventory-page cases, log in with the demo user
published on the login page (`standard_user`).

| ID | Title | Priority |
| --- | --- | --- |
| A11Y-001 | Page declares its language | Medium |
| A11Y-002 | Page title describes the page | Medium |
| A11Y-003 | Username and password fields are identifiable | High |
| A11Y-004 | Login can be completed with the keyboard only | High |
| A11Y-005 | Focus is visible while tabbing | High |
| A11Y-006 | Every button has an accessible name | High |
| A11Y-007 | Every product image has alternative text | High |
| A11Y-008 | Product links describe their destination | Medium |
| A11Y-009 | Login error is announced to assistive technology | High |
| A11Y-010 | Page can be zoomed to 200% without loss of content | Medium |
| A11Y-011 | Heading structure reflects the page outline | Medium |
| A11Y-012 | Sort control has an accessible label | Medium |

## A11Y-001 — Page declares its language

- **Priority:** Medium
- **Steps:**
  1. Open the login page and inspect the `<html>` element (DevTools).
- **Expected result:** A valid `lang` attribute is present (e.g. `lang="en"`)
  so screen readers use the correct pronunciation (WCAG 3.1.1).

## A11Y-002 — Page title describes the page

- **Priority:** Medium
- **Steps:**
  1. Open the login page, then log in to the inventory page.
  2. Read the browser tab title on both pages.
- **Expected result:** Each page has a non-empty, descriptive `<title>`
  (WCAG 2.4.2).

## A11Y-003 — Username and password fields are identifiable

- **Priority:** High
- **Steps:**
  1. Inspect both login inputs for an associated `<label>`, `aria-label`,
     or `aria-labelledby`.
  2. Click the visible field text/placeholder and check focus behaviour.
- **Expected result:** Each field has a programmatic label, not only a
  placeholder, so its purpose survives typing and is announced correctly
  (WCAG 1.3.1, 3.3.2). A placeholder alone is recorded as a finding.

## A11Y-004 — Login can be completed with the keyboard only

- **Priority:** High
- **Steps:**
  1. Put the mouse aside. Tab to the username field and type the demo user.
  2. Tab to the password field and type the demo password.
  3. Tab to the Login button and press Enter.
- **Expected result:** Focus moves in a logical order (username → password →
  Login) and login succeeds without a mouse (WCAG 2.1.1).

## A11Y-005 — Focus is visible while tabbing

- **Priority:** High
- **Steps:**
  1. Tab through all interactive elements on the login and inventory pages.
- **Expected result:** The focused element always shows a clearly visible
  focus indicator (WCAG 2.4.7).

## A11Y-006 — Every button has an accessible name

- **Priority:** High
- **Steps:**
  1. On the inventory page, list all buttons (menu, cart, Add to cart,
     sort area) and read their accessible names in the Accessibility tree.
- **Expected result:** No button is announced as just "button"; each name
  describes its action (WCAG 4.1.2). Icon-only buttons need an `aria-label`.

## A11Y-007 — Every product image has alternative text

- **Priority:** High
- **Steps:**
  1. Inspect each product image on the inventory page.
- **Expected result:** Every informative image has non-empty `alt` text;
  purely decorative images use `alt=""` (WCAG 1.1.1).

## A11Y-008 — Product links describe their destination

- **Priority:** Medium
- **Steps:**
  1. Read the link text of each product name on the inventory page.
- **Expected result:** Link purpose is clear from its text alone, without
  relying on surrounding context (WCAG 2.4.4).

## A11Y-009 — Login error is announced to assistive technology

- **Priority:** High
- **Steps:**
  1. Submit the login form with wrong credentials.
  2. Check whether the error container uses `role="alert"` or an
     `aria-live` region, and whether focus moves to it.
- **Expected result:** The error is announced without the user hunting for
  it, and the message identifies the problem in text, not colour alone
  (WCAG 3.3.1, 4.1.3).

## A11Y-010 — Page can be zoomed to 200% without loss of content

- **Priority:** Medium
- **Steps:**
  1. Zoom the browser to 200% on the login and inventory pages.
  2. Check the viewport meta tag for `user-scalable=no` or
     `maximum-scale=1`.
- **Expected result:** All content and actions remain available, with no
     two-dimensional scrolling for reading (WCAG 1.4.4, 1.4.10).

## A11Y-011 — Heading structure reflects the page outline

- **Priority:** Medium
- **Steps:**
  1. List the headings (h1–h6) on the login and inventory pages.
- **Expected result:** Headings exist, start at h1, and describe the page
  sections in order; product names styled as text but not marked up as
  headings are recorded as a finding (WCAG 1.3.1, 2.4.6).

## A11Y-012 — Sort control has an accessible label

- **Priority:** Medium
- **Steps:**
  1. Inspect the sort dropdown on the inventory page for a `<label>` or
     `aria-label`.
- **Expected result:** The control is announced with a name such as
  "Sort products", not only by its current value (WCAG 4.1.2).
