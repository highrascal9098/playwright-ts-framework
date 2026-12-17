# playwright-ts-framework

[![CI](https://github.com/highrascal9098/playwright-ts-framework/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/highrascal9098/playwright-ts-framework/actions/workflows/ci.yml)
[![Playwright](https://img.shields.io/badge/Playwright-1.57-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A small, production-minded Playwright + TypeScript framework: typed fixtures, page objects that expose intent, API contract checks with Zod, and CI that runs the whole thing.

The tests target two public demos so the repo is reproducible without any setup:

- **E2E:** [Playwright TodoMVC](https://demo.playwright.dev/todomvc/) — desktop Chromium + mobile Chrome (Pixel 7)
- **API:** [JSONPlaceholder](https://jsonplaceholder.typicode.com) — JSON contract validation with Zod

> This is a reference implementation, not a template to copy blindly. The point is the structure and the decisions behind it.

## Quick start

```bash
npm install
npx playwright install chromium
npm test
```

Useful scripts:

| Command | What it does |
| --- | --- |
| `npm test` | Runs all E2E and API tests on all projects |
| `npm run test:e2e` | Runs only browser tests |
| `npm run test:api` | Runs only API contract tests |
| `npm run typecheck` | Strict TypeScript check |
| `npm run lint` | ESLint (flat config, typescript-eslint) |
| `npm run report` | Opens the last HTML report |
| `APP_URL=... API_URL=... npm test` | Points the suite at a staging environment |

## Project layout

```text
.
├── src/
│   ├── api/
│   │   ├── ApiClient.ts      # thin wrapper around Playwright's APIRequestContext
│   │   ├── PostsApi.ts       # endpoint methods; no assertions, no schema logic
│   │   └── schemas.ts        # Zod contracts — the source of truth for response shapes
│   ├── config/
│   │   └── env.ts            # APP_URL / API_URL with public demo defaults
│   ├── fixtures/
│   │   └── test.ts           # test.extend: injects a ready TodoPage and PostsApi
│   └── pages/
│       ├── BasePage.ts
│       └── TodoPage.ts       # intent-level methods (addTodo, toggle, filter...)
├── tests/
│   ├── e2e/todo.spec.ts
│   └── api/posts.spec.ts
├── playwright.config.ts
└── .github/workflows/ci.yml
```

## Design decisions worth talking about

### 1. Fixtures seed state once

Every E2E test receives a `todoPage` that has already been opened, so tests begin with the product, not with navigation boilerplate. When a test needs something more specific, add a fixture instead of a `beforeEach` chain.

### 2. Page objects expose intent, not selectors

Selectors live in one place. Tests read like behaviour:

```ts
await todoPage.addTodo('Write the test strategy');
await todoPage.toggle('Draft the scope');
await todoPage.editTodo('Original title', 'Edited title');
```

If the markup changes, the tests usually do not.

### 3. API contracts are validated, not assumed

`PostsApi` only makes requests. Tests validate responses with `PostSchema.parse(...)` from Zod. A breaking API change fails with a precise validation error instead of a vague assertion mismatch.

### 4. No retries, by design

`retries: 0` in `playwright.config.ts`. A test that needs a retry is a finding to fix, not a pass to count. CI runs with `forbidOnly: true` so a stray `.only` fails the build.

### 5. Failures leave evidence

Traces, screenshots, and video are kept only when a test fails, and CI uploads `playwright-report/` and `test-results/` as artifacts. Locally, `npm run report` opens the HTML report.

### 6. Parallel by default, mobile included

The suite runs fully parallel. The mobile project reuses the same E2E specs with a Pixel 7 device profile and skips API tests, so browser coverage grows without duplicating tests.

```ts
// playwright.config.ts
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'mobile-chrome', use: { ...devices['Pixel 7'] }, testIgnore: /tests\/api\/.*/ },
]
```

## Extending it

1. **Add a page object** in `src/pages/` and register a fixture in `src/fixtures/test.ts`.
2. **Add an API domain** in `src/api/` with a Zod schema in `schemas.ts`.
3. **Authenticated flows:** add a `setup` project that logs in once and saves `storageState`; point fixtures at that state. Do not log in again in every test.
4. **CI sharding:** split `npm test` with `--shard=${{ matrix.shard }}/2` and merge the blob reports before publishing. For a suite this size, two workers are enough; the pattern is documented here for teams that need it.

## What this repo intentionally leaves out

- No proprietary wrappers or helpers that hide Playwright.
- No fake client names, logos, or metrics.
- No `beforeEach` soup, no `waitForTimeout`, no retries.

## License

MIT © 2026 Unnamed
