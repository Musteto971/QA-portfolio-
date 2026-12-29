# Exploratory Testing Charter — The Internet

## Charter
**Explore** the interactive controls and feedback pages of The Internet
**with** exploratory heuristics (vary inputs, repeat actions, interrupt flows, check boundaries)
**to discover** defects, inconsistencies, and usability problems that scripted test cases would miss.

## Session details
| Field | Value |
| --- | --- |
| Tester | Mustafa Mehmed |
| Timebox | 60 minutes |
| Environment | Chrome (latest), desktop viewport 1280×800 |
| Build | https://the-internet.herokuapp.com (public practice site) |
| Test data | None required; no accounts or personal data used |

## Areas to explore
1. **Checkboxes** (`/checkboxes`) — toggling, initial state, keyboard interaction.
2. **Dropdown** (`/dropdown`) — selection, placeholder option, re-selection.
3. **Dynamic Loading** (`/dynamic_loading`) — waiting states, hidden vs. rendered elements.
4. **Broken Images** (`/broken_images`) — missing resources, alt text, layout impact.
5. **Typos** (`/typos`) — content that changes between page loads.
6. **Notification Messages** (`/notification_message_rendered`) — feedback consistency.

## Heuristics to apply
- **Vary inputs:** empty, repeated, rapid, and out-of-order interactions.
- **Interrupt:** navigate away mid-action, reload during loading.
- **Repeat:** perform the same action several times and compare results.
- **Check the obvious:** labels, spelling, alignment, feedback after every action.
- **Follow the data:** if something changes, find out what drives the change.

## Risks & questions
- Do controls give clear feedback after every interaction?
- Does content stay consistent across reloads where it should?
- Are broken resources handled gracefully (alt text, no layout breakage)?
- Can every control be operated with the keyboard alone?

## Exit criteria
- All six areas visited at least once.
- Every finding recorded in `session-notes.md`.
- Serious or interesting findings raised as bug reports in `bug-reports.md`.
- Stable, valuable behaviours converted into Playwright regression tests.
