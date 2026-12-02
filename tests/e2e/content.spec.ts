import { expect, test } from '@playwright/test';

test('events filter by category', async ({ page }) => {
  await page.goto('/events');
  const rows = page.locator('main article');
  await expect(rows).toHaveCount(5);
  await page.getByRole('button', { name: 'Seminar' }).click();
  await expect(page.getByRole('button', { name: 'Seminar' })).toHaveAttribute('aria-pressed', 'true');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Reading Local Conditions');
  await page.getByRole('button', { name: 'Tournament' }).click();
  await expect(page.getByText('No events in this category yet.')).toBeVisible();
  await page.getByRole('button', { name: 'All' }).click();
  await expect(rows).toHaveCount(5);
  // Sorted by date, earliest first
  await expect(rows.first()).toContainText('Monthly Club Meeting');
});

test('gallery filter and album pages', async ({ page }) => {
  await page.goto('/gallery');
  const albums = page.locator('main a[href^="/gallery/"]');
  await expect(albums).toHaveCount(4);
  await page.getByRole('button', { name: 'Historical' }).click();
  await expect(albums).toHaveCount(1);
  await page.getByRole('button', { name: 'Members' }).click();
  await expect(page.getByText('No albums in this category yet.')).toBeVisible();
  await page.getByRole('button', { name: 'All' }).click();

  await albums.filter({ hasText: 'Summer Tournament Series' }).click();
  await expect(page).toHaveURL('/gallery/summer-tournament-series');
  await expect(page.locator('main .framed img')).toHaveCount(2);
  await page.getByRole('link', { name: 'All Albums' }).click();
  await expect(page).toHaveURL('/gallery');

  // An album with no extra photos falls back to its cover image
  await page.goto('/gallery/hope-conservation-days');
  await expect(page.locator('main .framed img')).toHaveCount(1);
});

test('news filter and full article pages', async ({ page }) => {
  await page.goto('/news');
  const cards = page.locator('main article');
  await expect(cards).toHaveCount(3);
  await expect(cards.first()).toContainText('Warm Water Pushes Yellowtail'); // newest first
  await page.getByRole('button', { name: 'Conservation' }).click();
  await expect(cards).toHaveCount(1);
  await cards.first().click();
  await expect(page).toHaveURL('/news/hope-volunteers-return-to-the-harbour');
  await expect(page.getByText('H.O.P.E. Committee')).toBeVisible();
  await expect(page.getByText('H.O.P.E. mornings continue through the fall.')).toBeVisible();
  await page.getByRole('link', { name: 'All News' }).click();
  await expect(page).toHaveURL('/news');
});

test('tournaments, fishing resources and history show their content', async ({ page }) => {
  await page.goto('/tournaments');
  await expect(page.locator('main article')).toHaveCount(4);
  await expect(page.getByText('Registration: Open')).toBeVisible();
  await expect(page.getByText('Posted after the weigh-in.').first()).toBeVisible();

  await page.goto('/fishing');
  for (const t of ['Handling Fish for Release', 'Local Species Card', 'Regulations & Licences', 'Working Live Bait Inside the Harbour']) {
    await expect(page.getByRole('heading', { name: t })).toBeVisible();
  }

  await page.goto('/about');
  await expect(page.locator('#history li')).toHaveCount(4);
  await expect(page.locator('#leadership')).toContainText('Club Officers');
});

test('section links on the home page lead to the right pages', async ({ page }) => {
  const links: [string, string][] = [
    ['View Full Calendar →', '/events'],
    ['View Tournaments', '/tournaments'],
    ['Explore Fishing Resources →', '/fishing'],
    ['Learn About H.O.P.E.', '/hope'],
    ['View the Gallery →', '/gallery'],
    ['View All News →', '/news'],
    ['Our Story →', '/about'],
    ['Become a Member', '/membership'],
  ];
  for (const [name, url] of links) {
    await page.goto('/');
    await page.getByRole('link', { name }).first().click();
    await expect(page, name).toHaveURL(url);
  }
});
