import { expect, test } from './fixtures';

test.describe('Modal', () => {
  test.beforeEach(async ({ page, preview }) => {
    await page.goto('/docs/component/modal');
    await preview('Usage').getByRole('button', { name: 'Open Modal' }).click();
    await expect(page.getByRole('dialog', { name: 'Welcome to HeroUI' })).toBeVisible();
  });

  test('closes from its action', async ({ page }) => {
    const dialog = page.getByRole('dialog', { name: 'Welcome to HeroUI' });
    await dialog.getByRole('button', { name: 'Continue' }).click();

    await expect(dialog).toBeHidden();
  });

  test('closes with Escape and returns focus to the trigger', async ({ page, preview }) => {
    await page.keyboard.press('Escape');

    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(preview('Usage').getByRole('button', { name: 'Open Modal' })).toBeFocused();
  });
});

test('Dropdown supports keyboard navigation', async ({ page, preview }) => {
  await page.goto('/docs/component/dropdown');
  const trigger = preview('Usage').getByRole('button', { name: 'Actions' });
  await trigger.press('Enter');
  const menu = page.getByRole('menu');
  await expect(menu.getByRole('menuitem', { name: 'New file' })).toBeFocused();

  await page.keyboard.press('ArrowDown');
  await expect(menu.getByRole('menuitem', { name: 'Copy link' })).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('Select reports the chosen option', async ({ page, preview }) => {
  await page.goto('/docs/component/select');
  const controlled = preview('Controlled');
  await expect(controlled.getByText('Selected: none')).toBeVisible();

  await controlled.getByRole('button', { name: /State/ }).click();
  await page.getByRole('option', { name: 'California' }).click();

  await expect(page.getByRole('listbox')).toBeHidden();
  await expect(controlled.getByText('Selected: california')).toBeVisible();
  await expect(controlled.getByRole('button', { name: /State/ })).toContainText('California');
});

test.describe('Tabs', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/docs/component/tabs');
  });

  test('switches panels by click and arrow key', async ({ page, preview }) => {
    const usage = preview('Usage');
    await usage.getByRole('tab', { name: 'Analytics' }).click();
    await expect(usage.getByRole('tabpanel')).toContainText('Your analytics content goes here.');

    await page.keyboard.press('ArrowRight');

    await expect(usage.getByRole('tab', { name: 'Settings' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    await expect(usage.getByRole('tabpanel')).toContainText('Your settings content goes here.');
  });

  test('exposes a disabled tab', async ({ preview }) => {
    await expect(preview('Disabled Tab').getByRole('tab', { name: 'Settings' })).toBeDisabled();
  });
});

test('Accordion keeps one item open at a time', async ({ page, preview }) => {
  await page.goto('/docs/component/accordion');
  const controlled = preview('Controlled');
  const first = controlled.getByRole('button', { name: 'How do I place an order?' });
  const second = controlled.getByRole('button', { name: 'Can I modify or cancel my order?' });
  await expect(first).toHaveAttribute('aria-expanded', 'true');

  await second.click();

  await expect(second).toHaveAttribute('aria-expanded', 'true');
  await expect(first).toHaveAttribute('aria-expanded', 'false');
  await expect(controlled.getByText('Expanded: item-2')).toBeVisible();
});

test('Checkbox recovers from a validation error', async ({ page, preview }) => {
  await page.goto('/docs/component/checkbox');
  const form = preview('Form Integration');
  await form.getByRole('button', { name: 'Submit' }).click();
  await expect(form.getByText('Please accept the terms to continue.')).toBeVisible();

  // React Aria hides the native input, so use the keyboard instead of a pointer click.
  const checkbox = form.getByRole('checkbox', { name: 'Accept terms and conditions' });
  await checkbox.press('Space');

  await expect(checkbox).toBeChecked();
  await expect(form.getByText('Terms accepted.')).toBeVisible();
});

test('Switch toggles with the keyboard', async ({ page, preview }) => {
  await page.goto('/docs/component/switch');
  const control = preview('Controlled').getByRole('switch', { name: 'Airplane mode' });
  await expect(control).not.toBeChecked();

  await control.press('Space');

  await expect(control).toBeChecked();
  await expect(preview('Controlled').getByText('On', { exact: true })).toBeVisible();
});

test('Form blocks an invalid email and submits a corrected one', async ({ page, preview }) => {
  await page.goto('/docs/component/form');
  const usage = preview('Usage');
  const email = usage.getByRole('textbox', { name: 'Email' });
  const submit = usage.getByRole('button', { name: 'Submit' });
  await email.fill('not-an-email');
  await usage.getByPlaceholder('Enter your password').fill('Example123');
  await submit.click();
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await expect(usage.getByText('Form submitted with:')).toBeHidden();

  await email.fill('john@example.com');
  await submit.click();

  await expect(usage.getByText('Form submitted with:')).toContainText('john@example.com');
});
