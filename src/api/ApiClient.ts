import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string,
  ) {}

  get(path: string): Promise<APIResponse> {
    return this.request.get(this.url(path));
  }

  post(path: string, data: unknown): Promise<APIResponse> {
    return this.request.post(this.url(path), { data });
  }

  delete(path: string): Promise<APIResponse> {
    return this.request.delete(this.url(path));
  }

  private url(path: string): string {
    const suffix = path.startsWith('/') ? path : `/${path}`;
    return `${this.baseUrl}${suffix}`;
  }
}
