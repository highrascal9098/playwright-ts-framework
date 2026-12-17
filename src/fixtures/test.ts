import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../api/ApiClient';
import { PostsApi } from '../api/PostsApi';
import { env } from '../config/env';
import { TodoPage } from '../pages/TodoPage';

type Fixtures = {
  todoPage: TodoPage;
  postsApi: PostsApi;
};

export const test = base.extend<Fixtures>({
  // Seeds the page once per test. Tests start from the product, not from a URL.
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await use(todoPage);
  },

  // The API client is injectable: point API_URL at a staging environment and the same tests run.
  postsApi: async ({ request }, use) => {
    const client = new ApiClient(request, env.apiUrl);
    await use(new PostsApi(client));
  },
});

export { expect };
