// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * API tests for the /users and /comments resources of JSONPlaceholder.
 * Test case IDs match manual/api-test-cases.md.
 */

test.describe('Users & Comments API', () => {
  test('API-08: GET /users returns 10 users with nested address and company', async ({ request }) => {
    const response = await request.get('/users');

    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(users).toHaveLength(10);

    const first = users[0];
    expect(first).toMatchObject({
      id: expect.any(Number),
      name: expect.any(String),
      username: expect.any(String),
      email: expect.stringContaining('@'),
    });
    expect(first.address.city.length).toBeGreaterThan(0);
    expect(first.company.name.length).toBeGreaterThan(0);

    // Every user must have a plausible email address.
    for (const user of users) {
      expect(user.email).toContain('@');
    }
  });

  test('API-08b: GET /users/1 returns a single user', async ({ request }) => {
    const response = await request.get('/users/1');

    expect(response.status()).toBe(200);
    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user.name.length).toBeGreaterThan(0);
    expect(user.email).toContain('@');
  });

  test('API-09: GET /comments?postId=1 returns 5 comments for post 1', async ({ request }) => {
    const response = await request.get('/comments', { params: { postId: 1 } });

    expect(response.status()).toBe(200);
    const comments = await response.json();
    expect(comments).toHaveLength(5);
    for (const comment of comments) {
      expect(comment.postId).toBe(1);
      expect(comment.email).toContain('@');
      expect(comment.body.length).toBeGreaterThan(0);
    }
  });

  test('API-10b: GET /users/9999 returns 404 for a non-existent user', async ({ request }) => {
    const response = await request.get('/users/9999');

    expect(response.status()).toBe(404);
    expect(await response.json()).toEqual({});
  });
});
