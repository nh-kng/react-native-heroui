import { expect, test } from './fixtures';

test.describe('sidebar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('filters components and opens the chosen page', async ({ page }) => {
    await page.getByRole('searchbox', { name: 'Filter components' }).fill('modal');
    const entry = page.getByRole('button', { name: 'Modal', exact: true });
    await entry.click();

    await expect(page).toHaveURL('/docs/component/modal');
    await expect(page.getByRole('heading', { level: 1, name: 'Modal', exact: true })).toBeVisible();
    await expect(entry).toHaveAttribute('aria-current', 'page');
  });

  test('says when no component matches the filter', async ({ page }) => {
    await page.getByRole('searchbox', { name: 'Filter components' }).fill('zzzz');

    await expect(page.getByText('No components found.')).toBeVisible();
  });
});

test('a breadcrumb leads to the component directory, and Back returns', async ({ page }) => {
  await page.goto('/docs/component/button');
  await page.getByRole('link', { name: 'Components', exact: true }).click();
  await expect(page).toHaveURL('/components');
  await expect(page.getByRole('heading', { level: 1, name: 'All Components' })).toBeVisible();

  await page.goBack();

  await expect(page).toHaveURL('/docs/component/button');
  await expect(page.getByRole('heading', { level: 1, name: 'Button', exact: true })).toBeVisible();
});
