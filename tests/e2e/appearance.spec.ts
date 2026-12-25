import { expect, test } from './fixtures';

test('follows the system color scheme by default', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toContainClass('dark');

  await page.emulateMedia({ colorScheme: 'light' });

  await expect(page.locator('html')).toContainClass('light');
});

test('an explicit choice overrides the system color scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const appearance = page.getByRole('grid', { name: 'Appearance' });
  await expect(appearance.getByRole('row', { name: 'System' })).toHaveAttribute(
    'aria-selected',
    'true'
  );

  const dark = appearance.getByRole('row', { name: 'Dark' });
  await dark.click();

  await expect(dark).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('html')).toContainClass('dark');
});
