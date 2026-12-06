import { expect, test } from '@playwright/test';

// Mode demo: data contoh, nggak manggil GitHub/Firebase, jadi stabil di CI.
test('virtual office kebuka di HP (mode demo) tanpa error', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
  });

  await page.goto('/?demo=1');

  const canvas = page.locator('#scene canvas');
  await expect(canvas).toBeVisible();
  const box = await canvas.boundingBox();
  expect(box?.width).toBeGreaterThan(0);
  expect(box?.height).toBeGreaterThan(0);

  await expect(page.locator('#src')).toContainText('Demo');
  await page.waitForTimeout(1500);

  expect(errors, errors.join('\n')).toEqual([]);
});
