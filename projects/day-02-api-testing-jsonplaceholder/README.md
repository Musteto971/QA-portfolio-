# Day 02 — API Testing with Postman & Playwright

API testing of [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free fake REST API commonly used for QA practice. No authentication is required and no real data is involved — write operations are simulated by the service and are not persisted.

## Goal

Verify the behaviour of a REST API at the HTTP level: status codes, response structure and data types, query-parameter filtering, CRUD operations, and negative cases.

## Scope

- `GET` collection and single-resource endpoints (`/posts`, `/posts/{id}`, `/users`, `/comments`)
- Filtering with query parameters (`/posts?userId=1`, `/comments?postId=1`)
- `POST`, `PUT`, `PATCH` and `DELETE` operations on `/posts`
- Negative testing: non-existent resource (`404`), invalid routes
- Response time and `Content-Type` checks

## Contents

- [`manual/api-test-cases.md`](manual/api-test-cases.md) — API test cases with IDs, priorities, requests and expected results
- [`postman/JSONPlaceholder-API-Tests.postman_collection.json`](postman/JSONPlaceholder-API-Tests.postman_collection.json) — Postman collection with test scripts (assertions) on every request
- [`postman/JSONPlaceholder.postman_environment.json`](postman/JSONPlaceholder.postman_environment.json) — Postman environment with the `baseUrl` variable
- [`automation/`](automation/) — the same checks automated with JavaScript + Playwright (`APIRequestContext`, no browser needed)

## Running the Postman Collection

1. Open Postman and import both files from the `postman/` folder.
2. Select the **JSONPlaceholder** environment (sets `baseUrl` to `https://jsonplaceholder.typicode.com`).
3. Run the collection with the Collection Runner — every request includes `pm.test` assertions for status code, response shape and data.

Alternatively, run it from the command line with [Newman](https://www.npmjs.com/package/newman):

```bash
npx newman run postman/JSONPlaceholder-API-Tests.postman_collection.json \
  -e postman/JSONPlaceholder.postman_environment.json
```

## Running the Automated Tests

```bash
cd automation
npm install
npm test
```

The Playwright API tests call the live JSONPlaceholder API, so an internet connection is required. No browser download is needed because the tests use Playwright's `request` fixture instead of a page.

## Notes

- JSONPlaceholder fakes write operations: `POST /posts` returns `201` with `id: 101`, but nothing is actually stored, so a follow-up `GET /posts/101` returns `404`. The tests assert the documented behaviour, not persistence.
- Test data (titles, bodies, user IDs) is invented for practice and contains no personal information.
