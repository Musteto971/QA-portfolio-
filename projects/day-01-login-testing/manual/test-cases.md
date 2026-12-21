# Manual Test Cases — Login

Application: https://www.saucedemo.com
Preconditions: Browser open on the login page, user is not logged in.

| ID | Title | Priority | Steps | Expected Result |
| --- | --- | --- | --- | --- |
| TC-001 | Successful login with valid credentials | High | 1. Enter username `standard_user` 2. Enter password `secret_sauce` 3. Click **Login** | User is redirected to the Products page (`/inventory.html`) |
| TC-002 | Login with wrong password | High | 1. Enter username `standard_user` 2. Enter password `wrong_password` 3. Click **Login** | Error message: "Username and password do not match any user in this service"; user stays on login page |
| TC-003 | Login with non-existing user | High | 1. Enter username `unknown_user` 2. Enter password `secret_sauce` 3. Click **Login** | Same generic error message as TC-002 (does not reveal which field is wrong) |
| TC-004 | Login with empty username | Medium | 1. Leave username empty 2. Enter password `secret_sauce` 3. Click **Login** | Error message: "Username is required" |
| TC-005 | Login with empty password | Medium | 1. Enter username `standard_user` 2. Leave password empty 3. Click **Login** | Error message: "Password is required" |
| TC-006 | Login with both fields empty | Medium | 1. Leave both fields empty 2. Click **Login** | Error message: "Username is required" |
| TC-007 | Locked-out user cannot log in | High | 1. Enter username `locked_out_user` 2. Enter password `secret_sauce` 3. Click **Login** | Error message: "Sorry, this user has been locked out." |
| TC-008 | Password field masks input | Medium | 1. Type in the password field | Characters are masked (shown as dots) |
| TC-009 | Error message can be dismissed | Low | 1. Trigger any login error 2. Click the **X** button on the error banner | Error banner disappears |
| TC-010 | Logout returns to login page | High | 1. Log in as `standard_user` 2. Open the burger menu 3. Click **Logout** | User is redirected to the login page |
| TC-011 | Direct access to Products page without login | High | 1. Log out 2. Open `/inventory.html` directly in the address bar | User is redirected to the login page with an error message |
| TC-012 | Login with leading/trailing spaces in username | Low | 1. Enter username ` standard_user ` (with spaces) 2. Enter password `secret_sauce` 3. Click **Login** | Login fails with the generic error message (spaces are not trimmed) — behaviour documented for the product owner to confirm |
