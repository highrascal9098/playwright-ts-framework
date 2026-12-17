import type { Locator, Page } from '@playwright/test';
import { env } from '../config/env';
import { BasePage } from './BasePage';

export type TodoFilter = 'All' | 'Active' | 'Completed';

export class TodoPage extends BasePage {
  readonly newTodo: Locator;
  readonly items: Locator;
  readonly todoCount: Locator;
  readonly clearCompleted: Locator;

  constructor(page: Page) {
    super(page);
    this.newTodo = page.getByPlaceholder('What needs to be done?');
    this.items = page.locator('.todo-list li');
    this.todoCount = page.locator('.todo-count');
    this.clearCompleted = page.locator('.clear-completed');
  }

  async goto(): Promise<void> {
    await this.open(env.appUrl);
  }

  item(title: string): Locator {
    return this.items.filter({ hasText: title });
  }

  get visibleItems(): Locator {
    return this.page.locator('.todo-list li:visible');
  }

  async addTodo(title: string): Promise<void> {
    await this.newTodo.fill(title);
    await this.newTodo.press('Enter');
  }

  async addTodos(titles: string[]): Promise<void> {
    for (const title of titles) {
      await this.addTodo(title);
    }
  }

  async toggle(title: string): Promise<void> {
    await this.item(title).locator('.toggle').click();
  }

  async editTodo(currentTitle: string, nextTitle: string): Promise<void> {
    await this.item(currentTitle).dblclick();
    const editor = this.page.locator('.todo-list li.editing .edit');
    await editor.fill(nextTitle);
    await editor.press('Enter');
  }

  async deleteTodo(title: string): Promise<void> {
    const item = this.item(title);
    await item.hover();
    await item.locator('.destroy').click();
  }

  async filter(name: TodoFilter): Promise<void> {
    await this.page.getByRole('link', { name }).click();
  }

  async clearCompletedTodos(): Promise<void> {
    await this.clearCompleted.click();
  }
}
