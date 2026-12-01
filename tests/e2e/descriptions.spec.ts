import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('descriptions：基础与边框布局', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  await page.locator('.u-descriptions.is-bordered').scrollIntoViewIfNeeded();
  await expect(page.locator('.u-descriptions.is-bordered')).toBeVisible();
  await captureStep(page, testInfo, '02-bordered');

  expect(errors).toEqual([]);
});
