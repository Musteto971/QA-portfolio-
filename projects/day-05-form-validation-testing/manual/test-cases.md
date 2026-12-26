# Form Validation — Manual Test Cases

**Application under test:** https://the-internet.herokuapp.com
**Forms:** `/login`, `/forgot_password`, `/inputs`
**Demo credentials (published on the login page):** `tomsmith` / `SuperSecretPassword!`

| ID | Title | Priority | Steps | Expected Result |
| --- | --- | --- | --- | --- |
| FV-01 | Valid login succeeds | High | 1. Open `/login`. 2. Enter `tomsmith` and `SuperSecretPassword!`. 3. Click **Login**. | Redirected to `/secure`; flash message "You logged into a secure area!" is shown. |
| FV-02 | Empty username and password | High | 1. Open `/login`. 2. Leave both fields empty. 3. Click **Login**. | Login is rejected; error flash "Your username is invalid!" is shown; user stays on `/login`. |
| FV-03 | Empty password only | High | 1. Enter `tomsmith`. 2. Leave password empty. 3. Click **Login**. | Login is rejected with "Your password is invalid!". |
| FV-04 | Empty username only | High | 1. Leave username empty. 2. Enter any password. 3. Click **Login**. | Login is rejected with "Your username is invalid!". |
| FV-05 | Wrong password for valid user | High | 1. Enter `tomsmith` and an incorrect password. 2. Click **Login**. | Login is rejected with "Your password is invalid!"; no access to `/secure`. |
| FV-06 | Unknown username | Medium | 1. Enter a non-existent username and any password. 2. Click **Login**. | Login is rejected with "Your username is invalid!". |
| FV-07 | Username is case-sensitive | Medium | 1. Enter `TOMSMITH` with the correct password. 2. Click **Login**. | Login is rejected with "Your username is invalid!" (document actual behaviour if it differs). |
| FV-08 | Leading/trailing whitespace in username | Medium | 1. Enter ` tomsmith ` with the correct password. 2. Click **Login**. | Whitespace is not silently accepted as the valid user; login is rejected or the input is trimmed consistently — record actual behaviour. |
| FV-09 | SQL-injection-style input | High | 1. Enter `' OR '1'='1` as username and password. 2. Click **Login**. | Login is rejected; no error page, no stack trace, no access to `/secure`. |
| FV-10 | Very long input (boundary) | Low | 1. Paste 500 characters into username and password. 2. Click **Login**. | Form handles the input without crashing; a normal validation error is shown. |
| FV-11 | Forgot password with valid email format | Medium | 1. Open `/forgot_password`. 2. Enter `user@example.com`. 3. Click **Retrieve password**. | Confirmation that the e-mail has been sent is shown. |
| FV-12 | Numeric input rejects letters | Medium | 1. Open `/inputs`. 2. Type `abc123` into the number field. | Only the numeric part can be entered; letters are not accepted as the field value. |

## Notes

- Error messages are asserted exactly, because vague or changed messages are a
  common regression in form validation.
- FV-07 and FV-08 are exploratory in nature: the point is to pin down and
  document the actual behaviour so future changes are noticed.
- No real credentials or personal data are used; all data is demo data from
  the practice site.
