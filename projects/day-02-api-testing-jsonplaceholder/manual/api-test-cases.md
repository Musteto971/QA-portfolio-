# API Test Cases — JSONPlaceholder

Base URL: `https://jsonplaceholder.typicode.com`
Tool: Postman (collection in `../postman/`) · Automated equivalent: Playwright (`../automation/`)

Priority scale: **P1** = critical path, **P2** = important, **P3** = nice to have.

| ID | Priority | Title |
| --- | --- | --- |
| API-01 | P1 | Get all posts |
| API-02 | P1 | Get a single post by ID |
| API-03 | P2 | Filter posts by userId |
| API-04 | P1 | Create a post (POST) |
| API-05 | P2 | Replace a post (PUT) |
| API-06 | P2 | Partially update a post (PATCH) |
| API-07 | P2 | Delete a post (DELETE) |
| API-08 | P1 | Get all users |
| API-09 | P2 | Get comments for a post |
| API-10 | P1 | Get a non-existent post returns 404 |
| API-11 | P3 | Response time is acceptable |
| API-12 | P3 | Response Content-Type is JSON |

---

## API-01 — Get all posts (P1)

- **Request:** `GET /posts`
- **Steps:**
  1. Send the request.
  2. Inspect the status code, headers and body.
- **Expected result:**
  - Status code is `200 OK`.
  - Body is a JSON array of 100 posts.
  - Every post has `userId` (number), `id` (number), `title` (string) and `body` (string).

## API-02 — Get a single post by ID (P1)

- **Request:** `GET /posts/1`
- **Steps:**
  1. Send the request.
  2. Verify the returned object.
- **Expected result:**
  - Status code is `200 OK`.
  - `id` equals `1` and `userId` equals `1`.
  - `title` and `body` are non-empty strings.

## API-03 — Filter posts by userId (P2)

- **Request:** `GET /posts?userId=1`
- **Steps:**
  1. Send the request with the query parameter.
  2. Check every item in the response array.
- **Expected result:**
  - Status code is `200 OK`.
  - The array contains 10 posts.
  - Every post has `userId` equal to `1` (no posts from other users leak into the result).

## API-04 — Create a post (P1)

- **Request:** `POST /posts`
- **Body (JSON):**
  ```json
  { "title": "QA practice post", "body": "Created during API testing", "userId": 1 }
  ```
- **Steps:**
  1. Send the request with header `Content-Type: application/json`.
  2. Inspect the response.
- **Expected result:**
  - Status code is `201 Created`.
  - Response echoes the sent `title`, `body` and `userId`.
  - Response contains a generated `id` (`101` on JSONPlaceholder).
  - Note: JSONPlaceholder does not persist the resource, so `GET /posts/101` afterwards returns `404` — this is documented fake-API behaviour, not a defect.

## API-05 — Replace a post (PUT) (P2)

- **Request:** `PUT /posts/1`
- **Body (JSON):**
  ```json
  { "id": 1, "title": "Updated title", "body": "Updated body", "userId": 1 }
  ```
- **Steps:**
  1. Send the request.
  2. Compare the response with the sent payload.
- **Expected result:**
  - Status code is `200 OK`.
  - Response fields match the sent payload exactly, including `id: 1`.

## API-06 — Partially update a post (PATCH) (P2)

- **Request:** `PATCH /posts/1`
- **Body (JSON):**
  ```json
  { "title": "Patched title" }
  ```
- **Steps:**
  1. Send the request with only the `title` field.
  2. Inspect the response.
- **Expected result:**
  - Status code is `200 OK`.
  - `title` equals `"Patched title"`.
  - Unchanged fields (`id`, `userId`, `body`) are still present in the response.

## API-07 — Delete a post (P2)

- **Request:** `DELETE /posts/1`
- **Steps:**
  1. Send the request.
  2. Inspect the response.
- **Expected result:**
  - Status code is `200 OK`.
  - Response body is an empty JSON object `{}`.

## API-08 — Get all users (P1)

- **Request:** `GET /users`
- **Steps:**
  1. Send the request.
  2. Inspect the first user object in detail.
- **Expected result:**
  - Status code is `200 OK`.
  - Body is a JSON array of 10 users.
  - Each user has `id`, `name`, `username`, `email`, `address` (object with `city`) and `company` (object with `name`).
  - `email` values contain `@`.

## API-09 — Get comments for a post (P2)

- **Request:** `GET /comments?postId=1`
- **Steps:**
  1. Send the request with the query parameter.
  2. Check every comment in the response.
- **Expected result:**
  - Status code is `200 OK`.
  - The array contains 5 comments.
  - Every comment has `postId` equal to `1`, plus `id`, `name`, `email` and `body`.

## API-10 — Get a non-existent post returns 404 (P1, negative)

- **Request:** `GET /posts/9999`
- **Steps:**
  1. Send the request for an ID outside the existing range (1–100).
  2. Inspect the response.
- **Expected result:**
  - Status code is `404 Not Found`.
  - Response body is an empty JSON object `{}`.
  - The API does not return `200` with empty data or a `500` error.

## API-11 — Response time is acceptable (P3)

- **Request:** `GET /posts/1`
- **Steps:**
  1. Send the request and note the response time in Postman / the test report.
- **Expected result:**
  - Response time is below 2000 ms.

## API-12 — Response Content-Type is JSON (P3)

- **Request:** `GET /posts/1`
- **Steps:**
  1. Send the request.
  2. Inspect the response headers.
- **Expected result:**
  - `Content-Type` header contains `application/json`.
