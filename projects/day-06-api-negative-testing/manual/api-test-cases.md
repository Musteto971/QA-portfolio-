# API Negative Test Cases — JSONPlaceholder

Base URL: `https://jsonplaceholder.typicode.com`

"Expected (production)" is what a real API should do. "Actual
(JSONPlaceholder)" is the observed behaviour of the fake API; automated
tests assert the actual behaviour so the suite stays green, and every
difference is logged in `findings.md`.

| ID | Priority | Title |
| --- | --- | --- |
| NEG-01 | High | GET a non-existent post returns 404 |
| NEG-02 | High | GET post with id 0 returns 404 |
| NEG-03 | Medium | GET post with a negative id returns 404 |
| NEG-04 | High | GET post with a non-numeric id returns 404 |
| NEG-05 | Medium | GET post with a very large id returns 404 |
| NEG-06 | High | GET an unknown route returns 404 |
| NEG-07 | High | GET a non-existent user returns 404 |
| NEG-08 | Medium | Filter with a non-existent userId returns 200 and an empty array |
| NEG-09 | Medium | Filter with a non-numeric userId returns 200 and an empty array |
| NEG-10 | High | POST with an empty body |
| NEG-11 | High | POST with missing required fields |
| NEG-12 | High | POST with wrong data types |
| NEG-13 | High | POST with malformed JSON |
| NEG-14 | Medium | DELETE a non-existent post |

---

### NEG-01 — GET a non-existent post returns 404

- **Steps:** Send `GET /posts/9999`.
- **Expected (production):** `404 Not Found`, JSON error body.
- **Actual (JSONPlaceholder):** `404`, body `{}`.

### NEG-02 — GET post with id 0 returns 404

- **Steps:** Send `GET /posts/0`.
- **Expected (production):** `404` (or `400` if ids must be positive).
- **Actual (JSONPlaceholder):** `404`, body `{}`.

### NEG-03 — GET post with a negative id returns 404

- **Steps:** Send `GET /posts/-1`.
- **Expected (production):** `404` or `400`.
- **Actual (JSONPlaceholder):** `404`, body `{}`.

### NEG-04 — GET post with a non-numeric id returns 404

- **Steps:** Send `GET /posts/abc`.
- **Expected (production):** `404` or `400`; never `500`.
- **Actual (JSONPlaceholder):** `404`, body `{}`.

### NEG-05 — GET post with a very large id returns 404

- **Steps:** Send `GET /posts/999999999999`.
- **Expected (production):** `404`; no overflow error (`500`).
- **Actual (JSONPlaceholder):** `404`, body `{}`.

### NEG-06 — GET an unknown route returns 404

- **Steps:** Send `GET /this-route-does-not-exist`.
- **Expected (production):** `404`, JSON error body, no stack trace.
- **Actual (JSONPlaceholder):** `404`, body `{}`.

### NEG-07 — GET a non-existent user returns 404

- **Steps:** Send `GET /users/9999`.
- **Expected (production):** `404`, JSON error body.
- **Actual (JSONPlaceholder):** `404`, body `{}`.

### NEG-08 — Filter with a non-existent userId returns an empty array

- **Steps:** Send `GET /posts?userId=9999`.
- **Expected (production):** `200` with `[]` — an empty result set is not
  an error.
- **Actual (JSONPlaceholder):** `200` with `[]`.

### NEG-09 — Filter with a non-numeric userId returns an empty array

- **Steps:** Send `GET /posts?userId=abc`.
- **Expected (production):** `200` with `[]`, or `400` with a clear
  validation message; never `500`.
- **Actual (JSONPlaceholder):** `200` with `[]`.

### NEG-10 — POST with an empty body

- **Steps:** Send `POST /posts` with body `{}` and
  `Content-Type: application/json`.
- **Expected (production):** `400 Bad Request` listing the missing
  required fields (`title`, `body`, `userId`).
- **Actual (JSONPlaceholder):** `201 Created`, body `{ "id": 101 }` — no
  validation. See finding F-01.

### NEG-11 — POST with missing required fields

- **Steps:** Send `POST /posts` with body `{ "title": "Only a title" }`.
- **Expected (production):** `400` naming the missing `body` and `userId`.
- **Actual (JSONPlaceholder):** `201`, echoes the title and adds `id: 101`.
  See finding F-01.

### NEG-12 — POST with wrong data types

- **Steps:** Send `POST /posts` with body
  `{ "title": 123, "body": true, "userId": "one" }`.
- **Expected (production):** `400` with per-field type errors.
- **Actual (JSONPlaceholder):** `201`, echoes the values unchanged.
  See finding F-02.

### NEG-13 — POST with malformed JSON

- **Steps:** Send `POST /posts` with raw body `{ "title": ` and
  `Content-Type: application/json`.
- **Expected (production):** `400 Bad Request`; the server must not crash
  or return `500`.
- **Actual (JSONPlaceholder):** `500 Internal Server Error` with a
  plain-text stack trace (`SyntaxError: Unexpected end of JSON input …`).
  See finding F-03.

### NEG-14 — DELETE a non-existent post

- **Steps:** Send `DELETE /posts/9999`.
- **Expected (production):** `404`, or `200`/`204` if deletes are treated
  as idempotent — the contract must be explicit and consistent.
- **Actual (JSONPlaceholder):** `200` with `{}` (same as deleting an
  existing post). See finding F-04.
