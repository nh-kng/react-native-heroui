import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { pagePath } from '../../example/gallery/routes';
import { pageKey, pageOrder, pageTitle } from '../../example/gallery/sidebar';

/** Full-screen prototypes replace the document layout, so they have no page heading. */
const prototypes: Record<string, (page: Page) => ReturnType<Page['getByRole']>> = {
  'guide:chats': (page) => page.getByRole('textbox', { name: 'Message' }),
  'guide:recording': (page) => page.getByRole('heading', { name: 'Summary template', exact: true }),
};

test.describe('every gallery page opens from its URL', () => {
  for (const item of pageOrder) {
    const path = pagePath(item);
    const title = pageTitle(item);

    test(`${title} (${path})`, async ({ page }) => {
      await page.goto(path);

      const content =
        prototypes[pageKey(item)]?.(page) ??
        // The title comes first; a demo, such as Markdown's, can repeat it further down.
        page.getByRole('heading', { level: 1, name: title, exact: true }).first();
      await expect(content).toBeVisible();
    });
  }
});

test('an unknown page offers a way back to the components', async ({ page }) => {
  await page.goto('/docs/component/does-not-exist');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();

  await page.getByRole('button', { name: 'Browse components' }).click();

  await expect(page).toHaveURL('/components');
  await expect(page.getByRole('heading', { level: 1, name: 'All Components' })).toBeVisible();
});
