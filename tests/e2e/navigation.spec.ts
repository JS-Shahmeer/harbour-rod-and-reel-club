import { expect, test } from '@playwright/test';

const NAV = [
  ['Home', '/'], ['About', '/about'], ['Membership', '/membership'], ['Fishing', '/fishing'], ['Tournaments', '/tournaments'],
  ['Events', '/events'], ['Gallery', '/gallery'], ['H.O.P.E.', '/hope'], ['News', '/news'],
];

test.describe('Desktop navigation', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('main menu reaches every section and highlights the current page', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    for (const [label, path] of NAV) {
      await nav.getByRole('link', { name: label, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(nav.getByRole('link', { name: label, exact: true })).toHaveClass(/text-sand/);
    }
  });

  test('header calls to action', async ({ page }) => {
    await page.goto('/about');
    await page.getByRole('link', { name: 'Join the Club' }).first().click();
    await expect(page).toHaveURL('/membership');
    await page.getByRole('link', { name: 'Member Login' }).click();
    await expect(page).toHaveURL('/members');
    await page.getByRole('link', { name: 'Harbour Rod & Reel Club home' }).click();
    await expect(page).toHaveURL('/');
  });

  test('footer links work, including in-page anchors', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await footer.getByRole('link', { name: 'History' }).click();
    await expect(page).toHaveURL('/about#history');
    await expect(page.locator('#history')).toBeInViewport();
    await footer.getByRole('link', { name: 'Charters' }).click();
    await expect(page).toHaveURL('/charters');
    await footer.getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL('/contact');
  });

  test('mobile menu button is hidden on desktop', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Toggle navigation' })).toBeHidden();
  });
});

test.describe('Mobile navigation', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('menu opens, navigates and closes', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
    const toggle = page.getByRole('button', { name: 'Toggle navigation' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const menu = page.getByRole('navigation', { name: 'Mobile' });
    await expect(menu).toBeVisible();
    for (const [label] of NAV) await expect(menu.getByRole('link', { name: label, exact: true })).toBeVisible();
    await menu.getByRole('link', { name: 'Events', exact: true }).click();
    await expect(page).toHaveURL('/events');
    await expect(menu).toBeHidden();

    await toggle.click();
    await menu.getByRole('link', { name: 'Join the Club' }).click();
    await expect(page).toHaveURL('/membership');

    await toggle.click();
    await toggle.click();
    await expect(menu).toBeHidden();
  });
});
