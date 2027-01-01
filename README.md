# QA Portfolio

Daily QA practice projects covering **manual testing**, **API testing**, and **test automation with JavaScript + Playwright**.

A new project is added every day. Each project includes test documentation, test cases, and — where applicable — automated tests that can be run locally.

## Projects

| Day | Project | Type | Highlights |
| --- | --- | --- | --- |
| 01 | [Login Testing](projects/day-01-login-testing/) | Manual + Automation | Test cases, bug report example, Playwright login tests |
| 02 | [API Testing — JSONPlaceholder](projects/day-02-api-testing-jsonplaceholder/) | API + Automation | Postman collection with assertions, API test cases, Playwright API tests |
| 03 | [Shopping Cart Testing](projects/day-03-shopping-cart-testing/) | Manual + Automation | 12 cart test cases, Playwright cart tests with data-test selectors |
| 04 | [Checkout Testing](projects/day-04-checkout-testing/) | Manual + Automation | 14 checkout test cases, form validation, totals with 8% tax, Playwright checkout tests |
| 05 | [Form Validation Testing](projects/day-05-form-validation-testing/) | Manual + Automation | 12 form validation test cases, negative testing, Playwright tests on The Internet |
| 06 | [API Negative Testing](projects/day-06-api-negative-testing/) | API + Automation | 14 negative API test cases, validation-gap findings, Postman collection, Playwright API tests |
| 07 | [Exploratory Testing](projects/day-07-exploratory-testing/) | Manual + Automation | Session charter, bug hunt notes, 3 bug reports, Playwright regression tests |
| 08 | [Product Sorting Testing](projects/day-08-product-sorting-testing/) | Manual + Automation | 12 sorting test cases, name/price order checks, Playwright sorting tests |
| 09 | [Accessibility Testing](projects/day-09-accessibility-testing/) | Manual + Automation | 12 accessibility test cases, WCAG findings, Playwright role-based checks |
| 10 | [File Upload & Download Testing](projects/day-10-file-upload-download-testing/) | Manual + Automation | 12 upload/download test cases, Playwright setInputFiles and download checks |

## Tech Stack

- Manual testing: test cases, bug reports, exploratory testing
- API testing: Postman
- Automation: JavaScript, Playwright
- Version control: Git & GitHub

## Repository Structure

```text
projects/
  day-01-login-testing/
    manual/       # test cases and bug reports
    automation/   # Playwright tests
  day-02-api-testing-jsonplaceholder/
    manual/       # API test cases
    postman/      # Postman collection and environment
    automation/   # Playwright API tests
  day-03-shopping-cart-testing/
    manual/       # cart test cases
    automation/   # Playwright cart tests
  day-04-checkout-testing/
    manual/       # checkout test cases
    automation/   # Playwright checkout tests
  day-05-form-validation-testing/
    manual/       # form validation test cases
    automation/   # Playwright form validation tests
  day-06-api-negative-testing/
    manual/       # negative API test cases and findings
    postman/      # Postman collection
    automation/   # Playwright API tests
  day-07-exploratory-testing/
    manual/       # exploratory charter, session notes, bug reports
    automation/   # Playwright regression tests
  day-08-product-sorting-testing/
    manual/       # sorting test cases
    automation/   # Playwright sorting tests
  day-09-accessibility-testing/
    manual/       # accessibility test cases and findings
    automation/   # Playwright accessibility checks
  day-10-file-upload-download-testing/
    manual/       # upload/download test cases
    automation/   # Playwright upload and download tests
```
