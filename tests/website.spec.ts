import { test, expect } from '@playwright/test';
import { docs } from '../lib/docs';
test('all documentation routes, anchors and internal destinations resolve', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const doc of docs) {
    await page.goto(`/docs/${doc.slug}`);
    await expect(page.locator('h1')).toBeVisible();
    const links = await page
      .locator('main a[href^="/"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('href')!));
    for (const link of [...new Set(links)])
      expect(
        link === '/' ||
          link === '/playground' ||
          docs.some((d) => link === `/docs/${d.slug}`),
        link,
      ).toBeTruthy();
    const anchors = await page
      .locator('main a[href^="#"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('href')!.slice(1)));
    for (const anchor of anchors)
      await expect(page.locator(`[id="${anchor}"]`)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});
test('real browser inspections are offline and distinguish outcomes', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/playground');
  await page
    .getByRole('button', { name: 'Inspect transaction', exact: true })
    .waitFor();
  // Confirm hydration through a real interaction before isolating inspection.
  await page.getByRole('button', { name: '₿ Bitcoin', exact: true }).click();
  await expect(page.getByLabel('Bitcoin request')).toBeVisible();
  await page.getByRole('button', { name: 'Ξ Ethereum', exact: true }).click();
  await expect(page.getByLabel('Ethereum transaction')).toBeVisible();
  const calls: string[] = [];
  page.on('request', (r) => {
    if (['fetch', 'xhr', 'websocket'].includes(r.resourceType()))
      calls.push(r.url());
  });
  await page.context().setOffline(true);
  await page
    .getByRole('button', { name: 'Inspect transaction', exact: true })
    .click();
  await expect(page.locator('.result-heading .status')).toHaveText('passed');
  await page.getByRole('button', { name: 'JSON', exact: true }).click();
  await expect(page.locator('.json-output')).toContainText('"value": "210000"');
  await page.getByLabel('Sample transaction').selectOption('blocked');
  await page
    .getByRole('button', { name: 'Inspect transaction', exact: true })
    .click();
  await expect(page.locator('.result-heading .status')).toHaveText('blocked');
  await page.getByLabel('Sample transaction').selectOption('unknown');
  await page
    .getByRole('button', { name: 'Inspect transaction', exact: true })
    .click();
  await expect(page.locator('.result-heading .status')).toHaveText('unknown');
  await page.getByRole('button', { name: '₿ Bitcoin', exact: true }).click();
  await page.getByLabel('Sample transaction').selectOption('passed');
  await page
    .getByRole('button', { name: 'Inspect transaction', exact: true })
    .click();
  await expect(page.locator('.result-heading .status')).toHaveText('passed');
  await page.getByLabel('Bitcoin request').fill('{ invalid');
  await page
    .getByRole('button', { name: 'Inspect transaction', exact: true })
    .click();
  await expect(page.locator('.inspection-error[role="alert"]')).toContainText(
    'Invalid JSON',
  );
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  await expect(page.locator('.inspection-error[role="alert"]')).toHaveCount(0);
  expect(calls).toEqual([]);
  expect(errors).toEqual([]);
});
test('search, code tabs, keyboard access and mobile navigation', async ({
  page,
  browserName,
}) => {
  await page.goto('/');
  // WebKit's native tab-to-links preference differs by host platform.
  if (browserName === 'webkit')
    await page.getByRole('link', { name: 'Skip to content' }).focus();
  else await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await page.getByRole('tab', { name: 'Bitcoin', exact: true }).click();
  await expect(page.getByRole('tabpanel')).toContainText('inspectBitcoin');
  await page.keyboard.press('ArrowRight');
  await expect(
    page.getByRole('tab', { name: 'CLI', exact: true }),
  ).toBeFocused();
  await page.goto('/docs/introduction');
  await page
    .getByRole('textbox', { name: 'Search documentation' })
    .fill('unlimited');
  await expect(page.locator('.search-results')).toContainText(
    'ERC-20 Inspection',
  );
  await page
    .locator('.search-results')
    .getByRole('link', { name: /ERC-20 Inspection/ })
    .click();
  await expect(page).toHaveURL(/erc-20-inspection/);
  await page.setViewportSize({ width: 375, height: 812 });
  await page
    .getByRole('button', { name: 'Open navigation', exact: true })
    .click();
  await page
    .locator('#main-navigation')
    .getByRole('link', { name: 'Playground', exact: true })
    .click();
  await expect(page).toHaveURL(/playground/);
  await page.goto('/docs/introduction');
  await page.getByRole('button', { name: 'Documentation menu' }).click();
  await page
    .getByRole('textbox', { name: 'Search documentation' })
    .fill('PSBT');
  await expect(page.locator('.search-results')).toContainText(
    'PSBT Inspection',
  );
  await page.keyboard.press('Escape');
  await expect(page.locator('.docs-sidebar')).not.toBeVisible();
});
test('responsive layouts and reduced motion preserve visible content', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/docs/api-reference', '/playground']) {
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      const sizes = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        width: window.innerWidth,
      }));
      expect(sizes.scroll, `${path} at ${width}`).toBeLessThanOrEqual(
        sizes.width,
      );
    }
  }
  await page.goto('/');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({
    path: `test-results/${testInfo.project.name}-home-desktop.png`,
    fullPage: true,
  });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.screenshot({
    path: `test-results/${testInfo.project.name}-home-mobile.png`,
    fullPage: true,
  });
});
test('copy controls report success only after clipboard write', async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName !== 'chromium',
    'Clipboard permission testing uses Chromium',
  );
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('button', { name: 'Copy install command' }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe('npm install txwardkit');
  await expect(
    page.getByRole('button', { name: 'Copy install command' }),
  ).toContainText('Copied');
  await page.goto('/docs/quick-start');
  await page.getByRole('button', { name: 'Copy code', exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('inspectEthereum');
  await page.goto('/playground');
  await page
    .getByRole('button', { name: 'Inspect transaction', exact: true })
    .click();
  await page.getByRole('button', { name: 'Copy result', exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('"decision": "passed"');
});
