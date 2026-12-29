# Day 07 — Exploratory Testing: Charter & Bug Hunt

## Goal
Practise session-based exploratory testing: define a charter, explore a public practice site with heuristics instead of scripted steps, record observations, and turn the most interesting findings into clear bug reports. A small Playwright suite then locks in the stable behaviours discovered during the session as regression checks.

## Scope
- **System under test:** [The Internet](https://the-internet.herokuapp.com) — a public practice site built for QA training. Some pages contain intentional defects for practice; findings are labelled accordingly.
- **Areas explored:** checkboxes, dropdown, dynamic loading, broken images, typos, and notification messages.
- **Out of scope:** login and form validation (covered on Day 01 and Day 05), performance, and security testing.

## Contents
| Path | What it contains |
| --- | --- |
| `manual/exploratory-charter.md` | Session charter: mission, areas, heuristics, timebox, risks |
| `manual/session-notes.md` | Timestamped exploration notes and coverage summary |
| `manual/bug-reports.md` | Bug reports written from the session findings |
| `automation/` | Playwright regression tests for the stable behaviours found |

## How to run the automation
```bash
cd automation
npm install
npx playwright install chromium
npm test
```

## Skills demonstrated
- Session-based test management (charter, timebox, debrief)
- Exploratory heuristics (e.g. "interrupt", "repeat", "vary inputs", "check the obvious")
- Bug reporting: severity vs. priority, steps to reproduce, expected vs. actual
- Converting exploratory findings into automated regression tests (JavaScript + Playwright)
