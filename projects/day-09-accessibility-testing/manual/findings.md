# Accessibility Findings — SauceDemo

Findings from the Day 09 checks. Severity: **Major** = blocks or seriously
hinders assistive-technology users, **Minor** = inconvenience or best-practice
gap. SauceDemo is a practice site, so these are reported as a QA exercise,
not sent to a product team.

## A11Y-F01 — Login fields rely on placeholders instead of labels

- **Severity:** Major
- **WCAG:** 1.3.1 Info and Relationships, 3.3.2 Labels or Instructions
- **Observed:** The username and password inputs are identified by
  placeholder text; there is no associated `<label>` element. The hint
  disappears as soon as the user starts typing.
- **Recommendation:** Add visible `<label for="...">` elements (or at minimum
  `aria-label`) and keep placeholders as examples only.

## A11Y-F02 — Login error is not in a live region

- **Severity:** Major
- **WCAG:** 4.1.3 Status Messages, 3.3.1 Error Identification
- **Observed:** After a failed login, the error text appears in the page, but
  the container has no `role="alert"` / `aria-live`, so a screen reader may
  not announce it. Focus also stays on the Login button.
- **Recommendation:** Wrap the error in `role="alert"` (or move focus to it)
  so it is announced immediately.

## A11Y-F03 — Icon-only buttons need accessible names

- **Severity:** Major
- **WCAG:** 4.1.2 Name, Role, Value
- **Observed:** Header controls such as the burger menu and the cart are
  icon-only. Any such button without text or `aria-label` is announced as
  plain "button". The automated suite checks every button's accessible name
  so regressions here are caught.
- **Recommendation:** Give icon-only buttons a concise `aria-label`
  (e.g. "Open menu", "Shopping cart").

## A11Y-F04 — Weak heading structure

- **Severity:** Minor
- **WCAG:** 1.3.1 Info and Relationships, 2.4.6 Headings and Labels
- **Observed:** Page titles and product names are styled text rather than a
  clear h1 → h2 outline, so heading navigation gives a poor page overview.
- **Recommendation:** Mark the page title as `<h1>` and product names as
  `<h2>` (inside their links).

## A11Y-F05 — Sort dropdown has no label

- **Severity:** Minor
- **WCAG:** 4.1.2 Name, Role, Value
- **Observed:** The sort `<select>` is announced mainly by its current value
  ("Name (A to Z)"); nothing says the control sorts the products.
- **Recommendation:** Add `<label for="...">Sort products</label>` or an
  equivalent `aria-label`.

## What already works

- The document declares `lang="en"` and both pages have a `<title>`.
- Product images carry `alt` text.
- Text buttons (Login, Add to cart / Remove) have clear accessible names.
- Login is fully keyboard-operable in a logical tab order.
- The viewport does not disable zoom.
