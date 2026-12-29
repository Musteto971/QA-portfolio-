# Session Notes — Exploratory Bug Hunt

Timebox: 60 minutes. Notes are recorded in the order areas were explored.
Findings marked **BUG** were raised in `bug-reports.md`; **NOTE** items are observations.

## 00:00–10:00 — Checkboxes (`/checkboxes`)
- Page loads with checkbox 1 unchecked and checkbox 2 checked — inconsistent initial state worth questioning (**NOTE**, see BUG-07-03).
- Both checkboxes toggle on click and via keyboard (Tab + Space).
- State is lost on reload (expected for a stateless practice page).

## 10:00–20:00 — Dropdown (`/dropdown`)
- "Please select an option" placeholder is disabled, so it cannot be re-selected after choosing a value (**NOTE** — good practice).
- Selecting Option 1 / Option 2 updates the displayed value immediately; no submit needed.
- Keyboard: arrow keys change the selection once the control has focus.

## 20:00–35:00 — Dynamic Loading (`/dynamic_loading`)
- Example 1 (element hidden, then shown) and Example 2 (element rendered after load) both show a loading indicator, then "Hello World!".
- Reloading mid-load restarts cleanly; no duplicate content appears.
- The Start button disappears during loading, preventing double submission (**NOTE** — good practice).

## 35:00–45:00 — Broken Images (`/broken_images`)
- Two of the three images fail to load; the browser shows broken-image icons (**BUG-07-01**).
- Broken images have no meaningful alt text, so screen-reader users get no description (**BUG-07-01**).
- Layout does not collapse; the rest of the page stays readable.

## 45:00–55:00 — Typos (`/typos`)
- The paragraph text changes between reloads: sometimes "sometimes you'll see a typo, other times you won't" is spelled correctly, sometimes it contains a typo (**BUG-07-02**).
- Non-deterministic content makes automated assertions flaky if written naively (**NOTE**).

## 55:00–60:00 — Notification Messages (`/notification_message_rendered`)
- Each click shows a notification such as "Action successful" or "Action unsuccessful, please try again".
- The outcome varies between clicks with no user input difference (**NOTE** — by design on this practice page; in a real product this would need a clear cause).

## Coverage summary
| Area | Visited | Findings |
| --- | --- | --- |
| Checkboxes | Yes | 1 note |
| Dropdown | Yes | 2 notes |
| Dynamic Loading | Yes | 2 notes |
| Broken Images | Yes | 1 bug |
| Typos | Yes | 1 bug, 1 note |
| Notification Messages | Yes | 1 note |

## Debrief
- The session found 2 defects worth reporting and 1 questionable default state.
- Note: The Internet intentionally contains defects for QA practice, so these findings demonstrate bug-reporting technique rather than surprises in production code.
- Regression value: checkboxes, dropdown, and dynamic loading behave deterministically and were converted into Playwright tests. Typos and notification messages are intentionally non-deterministic, so they are asserted loosely (structure, not exact text) or left to manual testing.
