import { expect, test } from './fixtures';

test('the drawer opens a page, and Go back returns', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  const close = page.getByRole('button', { name: 'Close navigation' });
  await expect(close).toBeInViewport();

  await page.getByRole('searchbox', { name: 'Filter components' }).fill('modal');
  await page.getByRole('button', { name: 'Modal', exact: true }).click();

  await expect(page).toHaveURL('/docs/component/modal');
  await expect(page.getByRole('heading', { level: 1, name: 'Modal', exact: true })).toBeVisible();
  // A closed drawer slides off screen and can stay in the page.
  await expect(close).not.toBeInViewport();

  await page.getByRole('button', { name: 'Go back' }).click();

  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Introduction' })).toBeVisible();
});
