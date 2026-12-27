# Day 06 — API Negative Testing (JSONPlaceholder)

Negative and error-handling tests for a REST API: what happens when the
client sends invalid IDs, unknown routes, empty or malformed payloads,
wrong data types, and filters that match nothing.

The system under test is [JSONPlaceholder](https://jsonplaceholder.typicode.com),
a free fake REST API for testing and prototyping. Because it is a *fake*
API, some responses differ from what a production API should return — most
notably it performs almost no input validation. Those gaps are documented
as findings instead of being hidden: knowing the difference between
"expected in a real API" and "actual in the test double" is part of
negative testing.

## Scope

- Non-existent resources (`404` handling)
- Invalid identifiers (zero, negative, non-numeric, very large)
- Unknown routes
- Empty, incomplete, and wrongly typed request bodies
- Malformed JSON
- Query filters with no matches or invalid values
- Idempotency-style checks: deleting a non-existent resource

Out of scope: authentication/authorization (JSONPlaceholder has none),
rate limiting, and performance testing.

## Structure

```text
day-06-api-negative-testing/
  manual/
    api-test-cases.md      # negative test cases NEG-01 … NEG-14
    findings.md            # validation gaps vs. a production API
  postman/
    JSONPlaceholder-Negative-Tests.postman_collection.json
  automation/
    package.json
    playwright.config.js
    tests/
      negative.api.spec.js # Playwright API tests (no browser needed)
```

## How to run the automated tests

```bash
cd automation
npm install
npm test
```

The tests use Playwright's `request` fixture (`APIRequestContext`), so no
browser download is required. They call the live JSONPlaceholder API, so an
internet connection is needed.

## How to run the Postman collection

1. Open Postman and import
   `postman/JSONPlaceholder-Negative-Tests.postman_collection.json`.
2. Run the collection with the Collection Runner — every request has
   assertions in its Tests tab.

## Key ideas covered

- A `404` should come with a predictable, machine-readable body.
- Filters that match nothing return `200` with an empty array — that is
  not an error.
- A production API should reject empty/malformed payloads with `400`
  (and ideally field-level messages); JSONPlaceholder accepts them, which
  is recorded in `manual/findings.md`.
- Negative tests assert the *actual* contract of the system under test,
  while the test cases also record the *expected* production behaviour so
  the same suite can be reused against a real API.
