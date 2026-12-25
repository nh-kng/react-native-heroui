import { expect, test } from './fixtures';

const pages = [
  { path: '/', heading: 'Introduction' },
  { path: '/docs/component/button', heading: 'Button' },
  { path: '/docs/component/form', heading: 'Form' },
];

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`${colorScheme} appearance`, () => {
    test.use({ colorScheme });

    for (const { path, heading } of pages) {
      test(`${heading} has no detectable WCAG A or AA violations`, async ({
        page,
        makeAxeBuilder,
      }, testInfo) => {
        await page.goto(path);
        await expect(
          page.getByRole('heading', { level: 1, name: heading, exact: true })
        ).toBeVisible();
        await expect(page.locator('html')).toContainClass(colorScheme);

        const results = await makeAxeBuilder().analyze();
        await testInfo.attach('accessibility-scan-results', {
          body: JSON.stringify(results, null, 2),
          contentType: 'application/json',
        });

        expect(results.violations).toEqual([]);
      });
    }
  });
}
