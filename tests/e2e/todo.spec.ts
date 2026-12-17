import { test, expect } from '../../src/fixtures/test';

test.describe('TodoMVC — core journeys', () => {
  test('starts empty and adds todos in order', async ({ todoPage }) => {
    await expect(todoPage.items).toHaveCount(0);

    await todoPage.addTodos(['Write the test strategy', 'Design the fixtures']);

    await expect(todoPage.items).toHaveCount(2);
    await expect(todoPage.items.nth(0)).toContainText('Write the test strategy');
    await expect(todoPage.items.nth(1)).toContainText('Design the fixtures');
  });

  test('completes a todo and updates the remaining count', async ({ todoPage }) => {
    await todoPage.addTodos(['Draft the scope', 'Review the suite']);

    await todoPage.toggle('Draft the scope');

    await expect(todoPage.item('Draft the scope')).toHaveClass(/completed/);
    await expect(todoPage.todoCount).toContainText('1');
    await expect(todoPage.todoCount).toContainText('item left');
  });

  test('filters todos by all, active and completed', async ({ todoPage }) => {
    await todoPage.addTodos(['Active one', 'Completed one', 'Active two']);
    await todoPage.toggle('Completed one');

    await todoPage.filter('Active');
    await expect(todoPage.visibleItems).toHaveCount(2);
    await expect(todoPage.visibleItems).not.toContainText(['Completed one']);

    await todoPage.filter('Completed');
    await expect(todoPage.visibleItems).toHaveCount(1);
    await expect(todoPage.visibleItems).toContainText('Completed one');

    await todoPage.filter('All');
    await expect(todoPage.visibleItems).toHaveCount(3);
  });

  test('edits a todo inline', async ({ todoPage }) => {
    await todoPage.addTodo('Original title');

    await todoPage.editTodo('Original title', 'Edited title');

    await expect(todoPage.item('Edited title')).toBeVisible();
    await expect(todoPage.item('Original title')).toHaveCount(0);
  });

  test('deletes a todo', async ({ todoPage }) => {
    await todoPage.addTodos(['Keep me', 'Remove me']);

    await todoPage.deleteTodo('Remove me');

    await expect(todoPage.item('Remove me')).toHaveCount(0);
    await expect(todoPage.item('Keep me')).toBeVisible();
  });

  test('clears completed todos without touching active ones', async ({ todoPage }) => {
    await todoPage.addTodos(['Ship it', 'Already done', 'Also done']);
    await todoPage.toggle('Already done');
    await todoPage.toggle('Also done');

    await todoPage.clearCompletedTodos();

    await expect(todoPage.items).toHaveCount(1);
    await expect(todoPage.item('Ship it')).toBeVisible();
  });

  test('keeps todos after a reload', async ({ todoPage, page }) => {
    await todoPage.addTodo('Survives a reload');

    await page.reload();

    await expect(todoPage.item('Survives a reload')).toBeVisible();
  });
});
