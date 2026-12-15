import { test, expect } from '@playwright/test';

test.describe('REST API Validation', () => {
  test('GET /users returns valid user list', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users');
    expect(response.status()).toBe(200);

    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toHaveProperty('email');
  });

  test('POST /posts creates a resource and returns 201', async ({ request }) => {
    const payload = { title: 'QA Automation Check', body: 'Playwright API test', userId: 1 };
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: payload,
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe(payload.title);
  });
});
