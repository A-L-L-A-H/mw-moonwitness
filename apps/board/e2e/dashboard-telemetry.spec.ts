import { expect, test } from '@playwright/test';
import { E2E_SUPERADMIN_PASSWORD } from './constants.js';

test('dashboard telemetry panels render job and outbox counters', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email or Username').fill('superadmin');
  await page.getByLabel('Password', { exact: true }).fill(E2E_SUPERADMIN_PASSWORD);
  await page.getByRole('button', { name: 'Enter the Shadow' }).click();
  await expect(page).toHaveURL(/\/board$/u);

  // Telemetry is an admin sub-view on the dashboard.
  const telemetry = page.getByRole('button', { name: /telemetry/i });
  if (await telemetry.count()) await telemetry.first().click();

  await expect(page.getByText(/queued/i).first()).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText(/running/i).first()).toBeVisible();
  await expect(page.getByText(/dead/i).first()).toBeVisible();
  await expect(page.getByText(/outbox/i).first()).toBeVisible();
});
