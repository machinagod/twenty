import { expect, test } from '../lib/fixtures/screenshot';

// Read-only: opens the API key list and checks that it says when keys were used.
test('API key list shows when each key was last used', async ({ page }) => {
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('link', { name: 'Developers', exact: true }).click();

  await expect(page.getByText('Expiration', { exact: true })).toBeVisible();
  await expect(page.getByText('Last used', { exact: true })).toBeVisible();
});
