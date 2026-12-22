// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * API tests for the /posts resource of JSONPlaceholder.
 * Test case IDs match manual/api-test-cases.md.
 */

test.describe('Posts API', () => {
  test('API-01: GET /posts returns 100 posts with the expected shape', async ({ request }) => {
    const response = await request.get('/posts');

    expect(response.status()).toBe(200);
    const posts = await response.json();
    expect(Array.isArray(posts)).toBe(true);
    expect(posts).toHaveLength(100);

    const first = posts[0];
    expect(Object.keys(first).sort()).toEqual(['body', 'id', 'title', 'userId']);
    expect(typeof first.userId).toBe('number');
    expect(typeof first.id).toBe('number');
    expect(first.title.length).toBeGreaterThan(0);
    expect(first.body.length).toBeGreaterThan(0);
  });

  test('API-02: GET /posts/1 returns the post with id 1 as JSON', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const post = await response.json();
    expect(post.id).toBe(1);
    expect(post.userId).toBe(1);
    expect(post.title.length).toBeGreaterThan(0);
    expect(post.body.length).toBeGreaterThan(0);
  });

  test('API-03: GET /posts?userId=1 returns only posts of user 1', async ({ request }) => {
    const response = await request.get('/posts', { params: { userId: 1 } });

    expect(response.status()).toBe(200);
    const posts = await response.json();
    expect(posts).toHaveLength(10);
    for (const post of posts) {
      expect(post.userId).toBe(1);
    }
  });

  test('API-04: POST /posts creates a post and returns 201', async ({ request }) => {
    const payload = { title: 'QA practice post', body: 'Created during API testing', userId: 1 };
    const response = await request.post('/posts', { data: payload });

    expect(response.status()).toBe(201);
    const created = await response.json();
    expect(created.title).toBe(payload.title);
    expect(created.body).toBe(payload.body);
    expect(created.userId).toBe(payload.userId);
    expect(typeof created.id).toBe('number');
    // JSONPlaceholder fakes creation and always generates id 101;
    // the resource is not persisted (GET /posts/101 would return 404).
    expect(created.id).toBe(101);
  });

  test('API-05: PUT /posts/1 replaces the whole post', async ({ request }) => {
    const payload = { id: 1, title: 'Updated title', body: 'Updated body', userId: 1 };
    const response = await request.put('/posts/1', { data: payload });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(payload);
  });

  test('API-06: PATCH /posts/1 updates only the title', async ({ request }) => {
    const response = await request.patch('/posts/1', { data: { title: 'Patched title' } });

    expect(response.status()).toBe(200);
    const patched = await response.json();
    expect(patched.title).toBe('Patched title');
    expect(patched.id).toBe(1);
    expect(patched.userId).toBe(1);
    expect(patched.body.length).toBeGreaterThan(0);
  });

  test('API-07: DELETE /posts/1 returns 200 with an empty object', async ({ request }) => {
    const response = await request.delete('/posts/1');

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({});
  });

  test('API-10: GET /posts/9999 returns 404 for a non-existent post', async ({ request }) => {
    const response = await request.get('/posts/9999');

    expect(response.status()).toBe(404);
    expect(await response.json()).toEqual({});
  });
});
