import { expect, test } from './fixtures';

test.describe('documentation search', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Search documentation' }).click();
    await expect(page.getByRole('dialog', { name: 'Search documentation' })).toBeVisible();
  });

  test('opens the best match with Enter', async ({ page }) => {
    const dialog = page.getByRole('dialog', { name: 'Search documentation' });
    await dialog.getByRole('searchbox').fill('segmented control');
    await expect(dialog.getByRole('button', { name: /^SegmentedControl/ })).toBeVisible();

    await page.keyboard.press('Enter');

    await expect(page).toHaveURL('/docs/component/segmented-control');
    await expect(dialog).toBeHidden();
  });

  test('moves through the results with the arrow keys', async ({ page }) => {
    const dialog = page.getByRole('dialog', { name: 'Search documentation' });
    await dialog.getByRole('searchbox').fill('button');
    await expect(dialog.getByRole('button', { name: /^ButtonGroup/ })).toBeVisible();

    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL('/docs/component/button-group');
  });

  test('limits the results to guides', async ({ page }) => {
    const dialog = page.getByRole('dialog', { name: 'Search documentation' });
    const component = dialog.getByRole('button', { name: /^ButtonGroup/ });
    await dialog.getByRole('searchbox').fill('button');
    await expect(component).toBeVisible();

    const guides = dialog.getByRole('button', { name: 'Guides', exact: true });
    await guides.click();

    await expect(guides).toHaveAttribute('aria-pressed', 'true');
    await expect(component).toBeHidden();
  });

  test('says when nothing matches', async ({ page }) => {
    const dialog = page.getByRole('dialog', { name: 'Search documentation' });
    await dialog.getByRole('searchbox').fill('zzzz');

    await expect(dialog.getByText('No matching pages.')).toBeVisible();
  });

  test('closes with Escape and returns focus to its button', async ({ page }) => {
    await expect(
      page.getByRole('searchbox', { name: 'Search guides and components' })
    ).toBeFocused();

    await page.keyboard.press('Escape');

    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Search documentation' })).toBeFocused();
  });
});
