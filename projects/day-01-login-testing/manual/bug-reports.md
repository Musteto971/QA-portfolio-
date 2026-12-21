# Bug Reports — Login

## Bug Report Template

```text
Title:        [Area] Short, clear summary of the problem
Severity:     Critical / Major / Minor / Trivial
Priority:     High / Medium / Low
Environment:  Browser + version, OS, application URL
Preconditions: State required before reproducing

Steps to Reproduce:
1. ...
2. ...
3. ...

Expected Result:
What should happen.

Actual Result:
What actually happens.

Attachments: Screenshot / video / logs
```

## Example (filled)

**Title:** [Login] Error banner from a previous attempt stays visible while typing new credentials

**Severity:** Minor
**Priority:** Low
**Environment:** Chrome, Windows 11, https://www.saucedemo.com
**Preconditions:** User is on the login page, not logged in.

**Steps to Reproduce:**

1. Enter username `standard_user` and a wrong password.
2. Click **Login** — the error banner appears.
3. Start typing a different password.

**Expected Result:** The error banner disappears (or is clearly marked as belonging to the previous attempt) once the user starts correcting the input.

**Actual Result:** The error banner remains visible until the user clicks the **X** button or submits the form again, which can confuse users about whether the new input is also wrong.

**Attachments:** Screenshot of the login page with the error banner visible while editing the password field.
