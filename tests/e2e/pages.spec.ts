import { expect, test } from '@playwright/test';
import { ROUTES, watchErrors } from './helpers';

test.describe('Every page loads', () => {
  for (const r of ROUTES) {
    test(`${r.path} renders with its heading, title and no script errors`, async ({ page }) => {
      const errors = watchErrors(page);
      const res = await page.goto(r.path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1').first()).toHaveText(r.h1);
      await expect(page).toHaveTitle(/Harbour Rod & Reel Club/);
      await expect(page.locator('header')).toBeVisible();
      await expect(page.locator('footer')).toContainText('Harbour Rod & Reel Club');
      expect(errors).toEqual([]);
    });
  }

  test('every page has a unique, descriptive title', async ({ page }) => {
    const titles = new Set<string>();
    for (const r of ROUTES) {
      await page.goto(r.path);
      titles.add(await page.title());
    }
    expect(titles.size).toBe(ROUTES.length);
  });

  test('every image has alt text', async ({ page }) => {
    for (const r of ROUTES) {
      await page.goto(r.path);
      const missing = await page.locator('img:not([alt]), img[alt=""]').count();
      expect(missing, `images without alt on ${r.path}`).toBe(0);
    }
  });

  test('the club logo loads in the header and footer', async ({ page }) => {
    await page.goto('/');
    const logos = page.locator('img[alt="Harbour Rod & Reel Club"]');
    await expect(logos).toHaveCount(2);
    for (const img of await logos.all()) {
      expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  });

  test('unknown pages show the branded 404', async ({ page }) => {
    for (const p of ['/does-not-exist', '/gallery/no-such-album', '/news/no-such-article']) {
      const res = await page.goto(p);
      expect(res?.status(), p).toBe(404);
      await expect(page.getByRole('heading', { name: 'This one got away.' })).toBeVisible();
      await page.getByRole('link', { name: 'Back to Home' }).click();
      await expect(page).toHaveURL('/');
    }
  });

  test('home page shows live content sections', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Upcoming Club Events' })).toBeVisible();
    await expect(page.locator('section', { hasText: 'Upcoming Club Events' }).locator('article')).toHaveCount(4);
    await expect(page.getByText('Next Tournament')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Fill the Leaderboard', exact: true })).toBeVisible();
    await expect(page.locator('section', { hasText: 'From the Club Albums' }).locator('a[href^="/gallery/"]')).toHaveCount(3);
    await expect(page.locator('section', { hasText: 'Fishing Flashes' }).first().locator('article')).toHaveCount(3);
    await expect(page.getByText('Club Founded')).toBeVisible();
  });
});
