import { expect, test } from '@playwright/test';
import { ROUTES } from './helpers';

test('no broken internal links or anchors anywhere on the site', async ({ page, request }) => {
  const hrefs = new Map<string, string>(); // href -> first page it was found on
  for (const r of ROUTES) {
    await page.goto(r.path);
    for (const href of await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) {
      if (href.startsWith('/') && !hrefs.has(href)) hrefs.set(href, r.path);
    }
  }
  expect(hrefs.size).toBeGreaterThan(20);

  for (const [href, from] of hrefs) {
    const [pathAndQuery, hash] = href.split('#');
    const res = await request.get(pathAndQuery || '/');
    expect(res.status(), `${href} (linked from ${from})`).toBe(200);
    if (hash) {
      await page.goto(href);
      await expect(page.locator(`#${hash}`), `anchor ${href}`).toHaveCount(1);
    }
  }
});

test('external links open safely in a new tab', async ({ page }) => {
  await page.goto('/');
  const external = page.locator('a[href^="http"]');
  expect(await external.count()).toBeGreaterThan(0);
  for (const a of await external.all()) {
    await expect(a).toHaveAttribute('target', '_blank');
    await expect(a).toHaveAttribute('rel', /noreferrer/);
  }
  await expect(page.locator('a[href="https://www.facebook.com/HarbourRodandReelClub/"]').first()).toBeVisible();
});
