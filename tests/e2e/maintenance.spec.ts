import { expect, test } from '@playwright/test';

// Normal runs check the switch is off. To check it on:
//   MAINTENANCE_MODE=true npx playwright test maintenance
const ON = process.env.MAINTENANCE_MODE === 'true';

test.describe('coming-soon switch off', () => {
  test.skip(ON, 'site is in coming-soon mode');

  test('the coming-soon page is hidden and sends visitors home', async ({ page }) => {
    await page.goto('/coming-soon');
    await expect(page).toHaveURL('/');
    await expect(page.locator('h1')).toHaveText('Were You Born to Fish?');
  });
});

test.describe('coming-soon switch on', () => {
  test.skip(!ON, 'set MAINTENANCE_MODE=true to run');

  for (const path of ['/', '/about', '/events', '/hope', '/contact', '/news/summer-tournament-series-wraps-up', '/no-such-page']) {
    test(`${path} shows the coming-soon page`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.headers()['x-robots-tag']).toBe('noindex');
      await expect(page).toHaveURL(path); // URL stays, content is swapped
      await expect(page.locator('h1')).toHaveText('Our New Website Is on Its Way');
      await expect(page).toHaveTitle('Coming Soon | Harbour Rod & Reel Club');
      await expect(page.locator('header nav')).toHaveCount(0);
      await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
    });
  }

  test('logo and files still load', async ({ page, request }) => {
    await page.goto('/');
    const logo = page.locator('img[alt="Harbour Rod & Reel Club"]');
    await expect(logo).toBeVisible();
    expect(await logo.evaluate((el: HTMLImageElement) => el.naturalWidth > 0)).toBe(true);
    expect((await request.get('/images/hrrc-logo.png')).status()).toBe(200);
  });

  test('fits a phone screen', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 740 });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
