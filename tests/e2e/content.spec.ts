import { expect, test } from '@playwright/test';

test('events show the 2027 calendar and filter by category', async ({ page }) => {
  await page.goto('/events');
  const rows = page.locator('main article');
  await expect(rows).toHaveCount(36);
  // Sorted by date, earliest first
  await expect(rows.first()).toContainText('Board Meeting');
  await expect(rows.last()).toContainText('Holiday Party');
  await page.getByRole('button', { name: 'Seminar' }).click();
  await expect(page.getByRole('button', { name: 'Seminar' })).toHaveAttribute('aria-pressed', 'true');
  await expect(rows).toHaveCount(10);
  await expect(page.getByRole('heading', { name: 'Seminar: Tuna Time' })).toBeVisible();
  await page.getByRole('button', { name: 'Club Meeting' }).click();
  await expect(rows).toHaveCount(11);
  await page.getByRole('button', { name: 'Club Trip' }).click();
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Ocean Odyssey');
  await page.getByRole('button', { name: 'All' }).click();
  await expect(rows).toHaveCount(36);
});

test('home page calendar skips board meetings', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('section', { has: page.getByRole('heading', { name: 'Upcoming Club Events' }) });
  await expect(section.locator('article')).toHaveCount(4);
  await expect(section).not.toContainText('Board Meeting');
  await expect(section.locator('article').first()).toContainText('Awards & New Board Installation Brunch');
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
  await expect(page.locator('main article').first()).toContainText('Fill the Leaderboard');
  await expect(page.getByText('Clay Wolsey Memorial Tourney')).toBeVisible();
  await expect(page.getByText('Registration: Coming Soon').first()).toBeVisible();
  await expect(page.getByText('Posted after the weigh-in.').first()).toBeVisible();

  await page.goto('/fishing');
  for (const t of ['Handling Fish for Release', 'Local Species Card', 'Regulations & Licences', 'Working Live Bait Inside the Harbour']) {
    await expect(page.getByRole('heading', { name: t })).toBeVisible();
  }

  await page.goto('/about');
  await expect(page.locator('#history li')).toHaveCount(4);
  await expect(page.locator('#history')).toContainText('1993');
  await expect(page.locator('main')).toContainText('Bill Woodard');
  await expect(page.locator('#goals li')).toHaveCount(9);
  const board = page.locator('#leadership');
  await expect(board).toContainText('2026 board members');
  await expect(board.locator('dl > div')).toHaveCount(16);
  await expect(board.locator('dl > div', { hasText: 'President' }).first()).toContainText('Larry Moore');
  await board.getByRole('link', { name: 'Contact the Club' }).click();
  await expect(page).toHaveURL('/contact?subject=Membership');
});

test('membership page shows dues and the downloadable renewal form', async ({ page, request }) => {
  await page.goto('/membership');
  await expect(page.locator('#dues')).toContainText('$195');
  for (const c of ['Family', 'Individual', 'Junior', 'Associate']) {
    await expect(page.locator('#dues dt', { hasText: c })).toBeVisible();
  }
  const pdf = page.getByRole('link', { name: 'Download the 2027 Form (PDF)' });
  await expect(pdf).toHaveAttribute('href', '/docs/2027-hrrc-membership-update-form.pdf');
  const res = await request.get('/docs/2027-hrrc-membership-update-form.pdf');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/pdf');
});

test('H.O.P.E. page shows the program, photos and the save-the-heads steps', async ({ page }) => {
  await page.goto('/hope');
  await expect(page.locator('main')).toContainText('Warner Avenue');
  await expect(page.locator('main')).toContainText('55,000+');
  await expect(page.locator('#save-the-heads li')).toHaveCount(4);
  for (const src of ['/images/hope/wsb-catch-1.jpg', '/images/hope/wsb-catch-2.jpg']) {
    const img = page.locator(`img[src="${src}"]`);
    await expect(img).toBeVisible();
    expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
  await page.getByRole('link', { name: 'Volunteer or Ask a Question' }).click();
  await expect(page).toHaveURL(/\/contact\?subject=H\.O\.P\.E\./);
  await expect(page.locator('select[name=subject]')).toHaveValue('H.O.P.E.');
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
