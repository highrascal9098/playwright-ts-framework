export const env = {
  appUrl: process.env.APP_URL ?? 'https://demo.playwright.dev/todomvc/',
  apiUrl: process.env.API_URL ?? 'https://jsonplaceholder.typicode.com',
} as const;
