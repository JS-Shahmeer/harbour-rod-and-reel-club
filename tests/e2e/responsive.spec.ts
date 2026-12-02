import { expect, test } from '@playwright/test';
import { ROUTES } from './helpers';

const SIZES = [
  { name: 'phone', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'laptop', width: 1280, height: 800 },
  { name: 'wide', width: 1920, height: 1080 },
];

for (const size of SIZES) {
  test(`no sideways scrolling on any page at ${size.name} width (${size.width}px)`, async ({ page }) => {
    await page.setViewportSize(size);
    for (const r of [...ROUTES, { path: '/contact?subject=Charters' }]) {
      await page.goto(r.path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${r.path} overflows by ${overflow}px`).toBeLessThanOrEqual(0);
    }
  });
}

test('contact form is fully usable on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/contact');
  for (const id of ['#name', '#email', '#phone', '#subject', '#message']) {
    const box = await page.locator(id).boundingBox();
    expect(box!.width, id).toBeGreaterThan(250);
  }
  const button = await page.getByRole('button', { name: 'Send Message' }).boundingBox();
  expect(button!.height).toBeGreaterThanOrEqual(40);
});

test('header stays on screen while scrolling', async ({ page }) => {
  await page.goto('/about');
  await page.mouse.wheel(0, 3000);
  await expect(page.locator('header')).toBeInViewport();
});
