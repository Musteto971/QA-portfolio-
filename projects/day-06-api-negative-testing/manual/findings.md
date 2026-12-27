# Findings — Validation Gaps vs. a Production API

JSONPlaceholder is a fake API for prototyping, so missing validation is
expected. These findings are written the way they would be reported
against a real API, to practise bug reporting for negative cases. They are
**not** defects to file against JSONPlaceholder itself.

## F-01 — POST /posts accepts empty and incomplete bodies

- **Severity:** Major (in a production API)
- **Related cases:** NEG-10, NEG-11
- **Steps to reproduce:**
  1. `POST /posts` with body `{}`
  2. `POST /posts` with body `{ "title": "Only a title" }`
- **Expected:** `400 Bad Request` with the missing required fields
  (`title`, `body`, `userId`) named in the response.
- **Actual:** `201 Created`; the first response is `{ "id": 101 }`, the
  second echoes the title with `id: 101`.
- **Impact:** Invalid records can be created; downstream consumers receive
  posts without content or author.

## F-02 — POST /posts does not validate data types

- **Severity:** Major (in a production API)
- **Related case:** NEG-12
- **Steps to reproduce:** `POST /posts` with
  `{ "title": 123, "body": true, "userId": "one" }`.
- **Expected:** `400` with per-field type errors.
- **Actual:** `201 Created`, values echoed unchanged.
- **Impact:** Type confusion in stored data; clients cannot rely on the
  documented schema.

## F-03 — Malformed JSON returns 500 and leaks a stack trace

- **Severity:** Major (in a production API)
- **Related case:** NEG-13
- **Steps to reproduce:** `POST /posts` with raw body `{ "title": ` and
  `Content-Type: application/json`.
- **Expected:** `400 Bad Request` with a parse-error message; never `500`.
- **Actual:** `500 Internal Server Error`; the body is a plain-text
  stack trace starting with `SyntaxError: Unexpected end of JSON input`
  and including internal file paths.
- **Impact:** A client mistake is reported as a server fault (noisy
  monitoring/alerts), and internal implementation details are exposed.

## F-04 — DELETE of a non-existent resource returns 200

- **Severity:** Minor (contract ambiguity)
- **Related case:** NEG-14
- **Steps to reproduce:** `DELETE /posts/9999`.
- **Expected:** Either `404` (resource does not exist) or an explicitly
  documented idempotent `200`/`204`. Both are defensible; silence is not.
- **Actual:** `200` with `{}`, indistinguishable from deleting an
  existing post.
- **Impact:** Clients cannot tell whether anything was actually deleted.

## What behaves correctly

- Non-existent resources and unknown routes return `404` with a JSON body
  (`{}`), including zero, negative, non-numeric, and very large ids —
  no `500`s (NEG-01 … NEG-07).
- Filters with no matches return `200` with an empty array instead of an
  error (NEG-08, NEG-09).
