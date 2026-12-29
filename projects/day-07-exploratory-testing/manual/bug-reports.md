# Bug Reports — Day 07 Exploratory Session

> The Internet is a practice site with intentional defects. These reports demonstrate professional bug-reporting format: clear title, environment, steps, expected vs. actual, severity and priority with reasoning.

---

## BUG-07-01 — Broken images with no alt text on Broken Images page

| Field | Value |
| --- | --- |
| Severity | Major |
| Priority | Medium |
| Type | Functional / Accessibility |
| Environment | Chrome (latest), https://the-internet.herokuapp.com/broken_images |
| Found in | Exploratory session, Day 07 charter |

**Steps to reproduce**
1. Open https://the-internet.herokuapp.com/broken_images
2. Observe the three images below the heading.

**Expected result**
All images load, or a meaningful alt text describes each image if it cannot load.

**Actual result**
Two of the three images fail to load and show broken-image icons. They have no useful alt text, so assistive technology cannot describe them.

**Impact**
Users see a visibly broken page; screen-reader users get no information about the missing content.

**Severity reasoning**
Major because core page content is missing, but priority is Medium because the page is informational and the rest of the site still works.

---

## BUG-07-02 — Paragraph text changes randomly between page loads (Typos page)

| Field | Value |
| --- | --- |
| Severity | Minor |
| Priority | Low |
| Type | Content / Consistency |
| Environment | Chrome (latest), https://the-internet.herokuapp.com/typos |
| Found in | Exploratory session, Day 07 charter |

**Steps to reproduce**
1. Open https://the-internet.herokuapp.com/typos and note the paragraph text.
2. Reload the page several times, comparing the text after each load.

**Expected result**
Static page content is identical on every load.

**Actual result**
The paragraph sometimes reads correctly and sometimes contains a typo (e.g. "won't" rendered incorrectly), with no user action causing the change.

**Impact**
Inconsistent content undermines trust and makes automated text assertions flaky.

**Severity reasoning**
Minor: cosmetic content issue with no functional impact. Low priority, but worth fixing for content quality and test stability.

---

## BUG-07-03 — Inconsistent initial checkbox states

| Field | Value |
| --- | --- |
| Severity | Trivial |
| Priority | Low |
| Type | Usability / Consistency |
| Environment | Chrome (latest), https://the-internet.herokuapp.com/checkboxes |
| Found in | Exploratory session, Day 07 charter |

**Steps to reproduce**
1. Open https://the-internet.herokuapp.com/checkboxes
2. Observe the initial state of both checkboxes.

**Expected result**
Checkboxes in the same group start in a consistent, explainable state (both unchecked, or a documented default).

**Actual result**
Checkbox 1 starts unchecked while checkbox 2 starts checked, with no label or explanation for the difference.

**Impact**
Users cannot tell whether the pre-checked box is intentional or a mistake, which can lead to wrong submissions in a real form.

**Severity reasoning**
Trivial on this practice page; in a real product, unexplained pre-selected options (especially consent-like ones) would raise severity.
