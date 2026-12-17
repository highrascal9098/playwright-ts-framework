import { test, expect } from '../../src/fixtures/test';
import { NewPostSchema, PostListSchema, PostSchema } from '../../src/api/schemas';

test.describe('Posts API — contract', () => {
  test('GET /posts/1 matches the Post schema', async ({ postsApi }) => {
    const response = await postsApi.get(1);

    expect(response.status()).toBe(200);
    const post = PostSchema.parse(await response.json());
    expect(post.id).toBe(1);
  });

  test('GET /posts returns 100 valid posts', async ({ postsApi }) => {
    const response = await postsApi.list();

    expect(response.status()).toBe(200);
    const posts = PostListSchema.parse(await response.json());
    expect(posts).toHaveLength(100);
  });

  test('GET /posts/999999 returns 404', async ({ postsApi }) => {
    const response = await postsApi.get(999_999);

    expect(response.status()).toBe(404);
  });

  test('POST /posts creates a post and echoes the payload', async ({ postsApi }) => {
    const payload = NewPostSchema.parse({
      title: 'QA contract enquiry',
      body: 'Playwright + TypeScript framework audit',
      userId: 1,
    });

    const response = await postsApi.create(payload);

    expect(response.status()).toBe(201);
    const created = PostSchema.parse(await response.json());
    expect(created).toMatchObject(payload);
    expect(created.id).toBe(101);
  });

  test('DELETE /posts/1 returns 200', async ({ postsApi }) => {
    const response = await postsApi.remove(1);

    expect(response.status()).toBe(200);
  });
});
