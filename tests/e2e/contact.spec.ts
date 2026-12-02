import { expect, test, type Page } from '@playwright/test';
import { findMail, mailsContaining, token } from './helpers';

async function fill(page: Page, v: { name?: string; email?: string; phone?: string; subject?: string; message?: string }) {
  if (v.name !== undefined) await page.fill('#name', v.name);
  if (v.email !== undefined) await page.fill('#email', v.email);
  if (v.phone !== undefined) await page.fill('#phone', v.phone);
  if (v.subject !== undefined) await page.selectOption('#subject', v.subject);
  if (v.message !== undefined) await page.fill('#message', v.message);
}
const send = (page: Page) => page.getByRole('button', { name: 'Send Message' }).click();
const thanks = (page: Page) => expect(page.getByRole('heading', { name: /Thank you/ })).toBeVisible({ timeout: 15_000 });

test.describe('Contact form email', () => {
  test('a visitor inquiry is emailed to the club with everything filled in', async ({ page }) => {
    const t = token('full');
    await page.goto('/contact');
    await fill(page, { name: 'Jane Angler', email: 'jane.angler@example.com', phone: '(714) 555-0101', subject: 'Membership', message: `Hi there,\nI'd like to join this season.\n${t}` });
    await send(page);
    await thanks(page);

    const mail = await findMail(t);
    expect(mail.authUser).toBe('website@harbour.test');
    expect(mail.envelopeTo).toEqual(['officers@harbour.test']);
    expect(mail.from).toBe('"HRRC Website" <website@harbour.test>');
    expect(mail.replyTo).toBe('"Jane Angler" <jane.angler@example.com>');
    expect(mail.subject).toBe('[Website] Membership inquiry from Jane Angler');
    for (const s of ['Name: Jane Angler', 'Email: jane.angler@example.com', 'Phone: (714) 555-0101', 'Subject: Membership', "I'd like to join this season."]) {
      expect(mail.text).toContain(s);
    }
    expect(mail.html).toContain('New website inquiry: Membership');
  });

  test('phone is optional', async ({ page }) => {
    const t = token('nophone');
    await page.goto('/contact');
    await fill(page, { name: 'Sam', email: 'sam@example.com', message: t });
    await send(page);
    await thanks(page);
    expect((await findMail(t)).text).toContain('Phone: —');
  });

  test('every subject option can be sent', async ({ page }) => {
    await page.goto('/contact');
    const options = await page.locator('#subject option').allTextContents();
    expect(options).toEqual(['Membership', 'Tournament', 'Events', 'General Question', 'H.O.P.E.', 'Charters', 'Other']);
    for (const subject of options) {
      const t = token('subj');
      await page.goto('/contact');
      await fill(page, { name: 'Subject Tester', email: 'subjects@example.com', subject, message: t });
      await send(page);
      await thanks(page);
      expect((await findMail(t)).subject).toBe(`[Website] ${subject} inquiry from Subject Tester`);
    }
  });

  test('unsafe input is escaped in the email and cannot inject headers', async ({ page }) => {
    const t = token('xss');
    await page.goto('/contact');
    await fill(page, { name: 'Eve "<script>alert(1)</script>"', email: 'eve@example.com', message: `<img src=x onerror=alert(1)> <b>bold</b>\n${t}` });
    await send(page);
    await thanks(page);
    const mail = await findMail(t);
    expect(mail.html).not.toContain('<script>');
    expect(mail.html).not.toContain('<img src=x');
    expect(mail.html).toContain('&lt;img src=x onerror=alert(1)&gt;');
    expect(mail.replyTo).toContain('eve@example.com');
    expect(mail.replyTo).not.toContain('<script>');
    expect(mail.envelopeTo).toEqual(['officers@harbour.test']);
  });

  test('international characters and long messages arrive intact', async ({ page }) => {
    const t = token('intl');
    const body = `José Müller — ¿Hay pesca hoy? 🎣\n${'Long line of text. '.repeat(200)}\n${t}`;
    await page.goto('/contact');
    await fill(page, { name: 'José Müller', email: 'jose@example.com', message: body });
    await send(page);
    await thanks(page);
    const mail = await findMail(t);
    expect(mail.subject).toBe('[Website] General Question inquiry from José Müller');
    expect(mail.text).toContain('¿Hay pesca hoy? 🎣');
  });
});

test.describe('Contact form validation', () => {
  test('required fields stop an empty submission', async ({ page }) => {
    await page.goto('/contact');
    await send(page);
    await expect(page.getByRole('heading', { name: /Thank you/ })).toHaveCount(0);
    expect(await page.locator('#name').evaluate((el: HTMLInputElement) => el.validity.valueMissing)).toBe(true);
  });

  test('the browser rejects a malformed email', async ({ page }) => {
    await page.goto('/contact');
    await fill(page, { name: 'Bad Email', email: 'not-an-email', message: 'hello' });
    await send(page);
    await expect(page.getByRole('heading', { name: /Thank you/ })).toHaveCount(0);
    expect(await page.locator('#email').evaluate((el: HTMLInputElement) => el.validity.typeMismatch)).toBe(true);
  });

  test('the server also rejects bad input if browser checks are bypassed, and keeps what was typed', async ({ page }) => {
    const t = token('server-validate');
    await page.goto('/contact');
    await page.locator('form').evaluate((f: HTMLFormElement) => (f.noValidate = true));
    await fill(page, { name: 'Bypass', email: 'nope@', subject: 'Events', message: t });
    await send(page);
    await expect(page.locator('form [role=alert]')).toHaveText('Please enter a valid email address.');
    await expect(page.locator('#name')).toHaveValue('Bypass');
    await expect(page.locator('#message')).toHaveValue(t);
    await expect(page.locator('#subject')).toHaveValue('Events');
    await page.waitForTimeout(1000);
    expect(mailsContaining(t)).toHaveLength(0);

    await page.locator('form').evaluate((f: HTMLFormElement) => (f.noValidate = true));
    await fill(page, { email: 'ok@example.com', message: '   ' });
    await send(page);
    await expect(page.locator('form [role=alert]')).toHaveText('Please enter a message.');
  });

  test('messages are capped at 5,000 characters, in the browser and on the server', async ({ page }) => {
    await page.goto('/contact');
    await fill(page, { name: 'Verbose', email: 'v@example.com', message: 'x'.repeat(6000) });
    await expect(page.locator('#message')).toHaveValue('x'.repeat(5000));

    await page.locator('#message').evaluate((el: HTMLTextAreaElement) => { el.removeAttribute('maxlength'); el.value = 'x'.repeat(5001); });
    await send(page);
    await expect(page.locator('form [role=alert]')).toHaveText('Please keep your message under 5,000 characters.');
  });

  test('spam bots that fill the hidden field get a thank-you but no email is sent', async ({ page }) => {
    const t = token('bot');
    await page.goto('/contact');
    await fill(page, { name: 'Bot', email: 'bot@example.com', message: t });
    await page.locator('input[name="website"]').evaluate((el: HTMLInputElement) => (el.value = 'http://spam.example'));
    await send(page);
    await thanks(page);
    await page.waitForTimeout(1500);
    expect(mailsContaining(t)).toHaveLength(0);
  });
});

test.describe('Contact form when email fails', () => {
  test('the visitor sees an error, keeps their message, and can retry', async ({ page }) => {
    const t = token('retry');
    await page.goto('/contact');
    await fill(page, { name: 'Unlucky', email: 'unlucky@example.com', subject: 'Tournament', message: `SIMULATE-SMTP-FAILURE ${t}` });
    await send(page);
    await expect(page.locator('form [role=alert]')).toHaveText('Sorry, your message could not be sent right now. Please try again in a few minutes.', { timeout: 15_000 });
    await expect(page.locator('#name')).toHaveValue('Unlucky');
    await expect(page.locator('#subject')).toHaveValue('Tournament');
    await expect(page.locator('#message')).toHaveValue(`SIMULATE-SMTP-FAILURE ${t}`);

    await page.fill('#message', `Second try ${t}`);
    await send(page);
    await thanks(page);
    expect((await findMail(t)).text).toContain('Second try');
  });

  test('the button is disabled while sending so a message is not sent twice', async ({ page }) => {
    const t = token('double');
    await page.goto('/contact');
    await fill(page, { name: 'Clicker', email: 'clicker@example.com', message: t });
    const button = page.getByRole('button', { name: 'Send Message' });
    await button.dblclick();
    await thanks(page);
    await page.waitForTimeout(1500);
    expect(mailsContaining(t)).toHaveLength(1);
  });
});

test.describe('Every call to action leads to the contact form', () => {
  const ctas: [string, string, string, string][] = [
    // page, link text, expected URL, preselected subject
    ['/charters', 'Send a Charter Inquiry', '/contact?subject=Charters', 'Charters'],
    ['/membership', 'Ask About Joining', '/contact?subject=Membership', 'Membership'],
    ['/about', 'Contact the Club', '/contact?subject=Membership', 'Membership'],
    ['/hope', 'Volunteer or Ask a Question', '/contact?subject=H.O.P.E.', 'H.O.P.E.'],
    ['/hope', 'Get Involved', '/contact', 'General Question'],
    ['/members', 'Ask About Member Access', '/contact', 'General Question'],
  ];
  for (const [from, name, url, subject] of ctas) {
    test(`"${name}" on ${from}`, async ({ page }) => {
      await page.goto(from);
      await page.getByRole('link', { name }).first().click();
      await expect(page).toHaveURL(url);
      await expect(page.locator('#subject')).toHaveValue(subject);
    });
  }

  test('an unknown subject in the link falls back to General Question', async ({ page }) => {
    await page.goto('/contact?subject=<script>');
    await expect(page.locator('#subject')).toHaveValue('General Question');
  });

  test('a charter inquiry from the charters page arrives tagged as Charters', async ({ page }) => {
    const t = token('charter');
    await page.goto('/charters');
    await page.getByRole('link', { name: 'Send a Charter Inquiry' }).click();
    await fill(page, { name: 'Charter Chuck', email: 'chuck@example.com', message: `Two anglers, January. ${t}` });
    await send(page);
    await thanks(page);
    expect((await findMail(t)).subject).toBe('[Website] Charters inquiry from Charter Chuck');
  });
});
