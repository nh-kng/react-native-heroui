import AxeBuilder from '@axe-core/playwright';
import { test as base, expect, type Locator } from '@playwright/test';

interface Fixtures {
  /** Fails the test when the page throws, and keeps it off third-party servers. */
  guardedPage: void;
  /** One gallery preview, found by its section heading. */
  preview: (title: string) => Locator;
  /** An axe scan limited to WCAG 2 A and AA rules. */
  makeAxeBuilder: () => AxeBuilder;
}

export const test = base.extend<Fixtures>({
  guardedPage: [
    async ({ page, baseURL }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.stack ?? error.message));
      const { origin } = new URL(baseURL ?? 'http://localhost');
      await page.route(
        (url) => url.protocol.startsWith('http') && url.origin !== origin,
        (route) => route.abort()
      );
      await use();
      expect(errors, 'uncaught page errors').toEqual([]);
    },
    { auto: true },
  ],
  preview: async ({ page }, use) => {
    await use((title) =>
      page
        .getByTestId('preview')
        .filter({ has: page.getByRole('heading', { name: title, exact: true }) })
    );
  },
  makeAxeBuilder: async ({ page }, use) => {
    await use(() =>
      new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    );
  },
});

export { expect };
