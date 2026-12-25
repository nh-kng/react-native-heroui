import { expect, test } from './fixtures';

test.beforeEach(async ({ page }) => {
  await page.goto('/docs/guide/chats');
});

test('sends a message and streams the simulated reply', async ({ page }) => {
  const message = page.getByRole('textbox', { name: 'Message' });
  await message.fill('Compare the two plans');
  await message.press('Enter');

  await expect(message).toHaveValue('');
  await expect(page.getByText('Compare the two plans')).toBeVisible();
  // The prototype reveals its reply a few characters at a time.
  await expect(page.getByText('Most people start with notes under ten minutes.')).toBeVisible({
    timeout: 15_000,
  });
  await expect(page.getByRole('button', { name: 'Stop reply' })).toBeHidden();
});

test('deletes a conversation after confirmation', async ({ page }) => {
  const conversation = page.getByRole('button', { name: 'Weekend in Da Lat', exact: true });
  await expect(conversation).toBeVisible();
  await page.getByRole('button', { name: 'Options for Weekend in Da Lat' }).click();
  await page.getByRole('menuitem', { name: 'Delete' }).click();

  const dialog = page.getByRole('alertdialog', { name: 'Delete conversation?' });
  await dialog.getByRole('button', { name: 'Delete' }).click();

  await expect(dialog).toBeHidden();
  await expect(conversation).toBeHidden();
});
