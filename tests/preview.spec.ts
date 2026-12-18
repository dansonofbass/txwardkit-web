import { test, expect } from '@playwright/test';
test('homepage preview loads the real SDK on demand and applies the selected fee ceiling', async ({
  page,
}) => {
  await page.goto('/');
  await page
    .getByRole('button', { name: 'Fee ≤ 300,000 wei', exact: true })
    .click();
  await expect(page.locator('.preview-code pre')).toContainText(
    '"decision": "passed"',
  );
  await expect(page.locator('.preview-code pre')).toContainText(
    '"value": "210000"',
  );
  await page.setViewportSize({ width: 375, height: 812 });
  await page
    .getByRole('button', { name: 'Fee ≤ 100,000 wei', exact: true })
    .click();
  await expect(page.locator('.preview-code pre')).toContainText(
    '"decision": "blocked"',
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
});
