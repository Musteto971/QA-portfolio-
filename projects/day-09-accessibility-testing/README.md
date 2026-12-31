# Day 09 — Accessibility Testing

## Goal

Check the SauceDemo login and inventory pages against basic web accessibility
expectations (WCAG 2.1 oriented): page structure, accessible names, image
alternative text, keyboard operation, and error identification. The aim is to
separate what already works for assistive technology from the gaps a QA
engineer should report.

## Scope

- Application under test: [SauceDemo](https://www.saucedemo.com) — a public
  practice site. The demo credentials used in the tests are published on its
  login page and are not real secrets.
- In scope: document language and title, form field identification, button
  and link names, product image `alt` text, keyboard-only login, viewport
  zoom settings, and how login errors are announced.
- Out of scope: a full WCAG audit, colour-contrast measurement with a
  dedicated tool, screen-reader testing with NVDA/JAWS/VoiceOver, and the
  cart/checkout flows (covered in earlier projects).

## Test approach

Automated checks verify the properties that can be asserted reliably in the
DOM (attributes, accessible names via Playwright role locators, focus order).
Issues that automation can only hint at — missing labels, heading structure,
error announcement — are documented as manual findings with severity and a
suggested fix, instead of being encoded as permanently failing tests.

## Contents

- `manual/test-cases.md` — 12 manual test cases (A11Y-001 … A11Y-012) with
  priority, steps and expected results.
- `manual/findings.md` — accessibility findings with WCAG reference,
  severity and recommendation.
- `automation/` — Playwright (JavaScript) tests for the automatable checks,
  using role-based locators wherever possible.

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
`playwright test --list` (12 tests). Run `npm test` to execute them against
the live SauceDemo site.
