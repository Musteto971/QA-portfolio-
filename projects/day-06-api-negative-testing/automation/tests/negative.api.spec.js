// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Negative API tests for JSONPlaceholder.
 * Test case IDs match manual/api-test-cases.md.
 *
 * JSONPlaceholder is a fake API with almost no input validation, so the
 * tests assert its actual contract. Where a production API should behave
 * differently, the expectation is noted in a comment and logged in
 * manual/findings.md.
 */

test.describe('Non-existent resources return 404', () => {
  const notFoundCases = [
    ['NEG-01', '/posts/9999', 'non-existent post'],
    ['NEG-02', '/posts/0', 'post id 0'],
    ['NEG-03', '/posts/-1', 'negative post id'],
    ['NEG-04', '/posts/abc', 'non-numeric post id'],
    ['NEG-05', '/posts/999999999999', 'very large post id'],
    ['NEG-06', '/this-route-does-not-exist', 'unknown route'],
    ['NEG-07', '/users/9999', 'non-existent user'],
  ];

  for (const [id, path, label] of notFoundCases) {
    test(`${id}: GET ${path} (${label}) returns 404 with an empty JSON object`, async ({ request }) => {
      const response = await request.get(path);

      expect(response.status()).toBe(404);
      expect(response.headers()['content-type']).toContain('application/json');
      expect(await response.json()).toEqual({});
    });
  }
});

test.describe('Filters with no matches are not errors', () => {
  test('NEG-08: GET /posts?userId=9999 returns 200 and an empty array', async ({ request }) => {
    const response = await request.get('/posts', { params: { userId: 9999 } });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual([]);
  });

  test('NEG-09: GET /posts?userId=abc returns 200 and an empty array, not a 500', async ({ request }) => {
    const response = await request.get('/posts', { params: { userId: 'abc' } });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual([]);
  });
});

test.describe('Invalid payloads (missing validation — see findings.md)', () => {
  test('NEG-10: POST /posts with an empty body is accepted (production API should return 400)', async ({ request }) => {
    const response = await request.post('/posts', { data: {} });

    // Finding F-01: no required-field validation.
    expect(response.status()).toBe(201);
    expect(await response.json()).toEqual({ id: 101 });
  });

  test('NEG-11: POST /posts with missing fields is accepted (production API should return 400)', async ({ request }) => {
    const response = await request.post('/posts', { data: { title: 'Only a title' } });

    // Finding F-01: body and userId are not required.
    expect(response.status()).toBe(201);
    const created = await response.json();
    expect(created.title).toBe('Only a title');
    expect(created.id).toBe(101);
    expect(created.body).toBeUndefined();
    expect(created.userId).toBeUndefined();
  });

  test('NEG-12: POST /posts with wrong data types is accepted (production API should return 400)', async ({ request }) => {
    const payload = { title: 123, body: true, userId: 'one' };
    const response = await request.post('/posts', { data: payload });

    // Finding F-02: no type validation; values are echoed unchanged.
    expect(response.status()).toBe(201);
    const created = await response.json();
    expect(created.title).toBe(123);
    expect(created.body).toBe(true);
    expect(created.userId).toBe('one');
    expect(created.id).toBe(101);
  });

  test('NEG-13: POST /posts with malformed JSON returns 500 with a stack trace (finding F-03)', async ({ request }) => {
    const response = await request.post('/posts', {
      headers: { 'Content-Type': 'application/json' },
      data: '{ "title": ',
    });

    // Finding F-03: a production API should return 400 with a parse-error
    // message. JSONPlaceholder instead returns 500 and leaks a stack trace.
    expect(response.status()).toBe(500);
    expect(await response.text()).toContain('SyntaxError');
  });
});

test.describe('Deleting what does not exist', () => {
  test('NEG-14: DELETE /posts/9999 returns 200 (contract ambiguity — see finding F-04)', async ({ request }) => {
    const response = await request.delete('/posts/9999');

    // Same response as deleting an existing post, so clients cannot tell
    // whether anything was deleted.
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({});
  });
});
