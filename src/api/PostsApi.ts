import type { APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';

export type NewPost = {
  title: string;
  body: string;
  userId: number;
};

export class PostsApi {
  constructor(private readonly client: ApiClient) {}

  list(): Promise<APIResponse> {
    return this.client.get('/posts');
  }

  get(id: number): Promise<APIResponse> {
    return this.client.get(`/posts/${id}`);
  }

  create(post: NewPost): Promise<APIResponse> {
    return this.client.post('/posts', post);
  }

  remove(id: number): Promise<APIResponse> {
    return this.client.delete(`/posts/${id}`);
  }
}
