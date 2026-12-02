import fs from 'node:fs';
import path from 'node:path';
import { expect, type Page } from '@playwright/test';

export const MAIL_DIR = path.resolve(__dirname, '../.mail');

export type Mail = {
  authUser: string; envelopeTo: string[]; from: string; to: string; replyTo: string; subject: string; text: string; html: string;
};

/** Waits for the email whose body contains `token`. */
export async function findMail(token: string, timeout = 10_000): Promise<Mail> {
  let found: Mail | undefined;
  await expect
    .poll(() => {
      for (const f of fs.existsSync(MAIL_DIR) ? fs.readdirSync(MAIL_DIR) : []) {
        const m = JSON.parse(fs.readFileSync(path.join(MAIL_DIR, f), 'utf8')) as Mail;
        if (m.text.includes(token) || m.subject.includes(token)) found = m;
      }
      return !!found;
    }, { timeout })
    .toBe(true);
  return found!;
}

export function mailsContaining(token: string): Mail[] {
  if (!fs.existsSync(MAIL_DIR)) return [];
  return fs
    .readdirSync(MAIL_DIR)
    .map((f) => JSON.parse(fs.readFileSync(path.join(MAIL_DIR, f), 'utf8')) as Mail)
    .filter((m) => m.text.includes(token));
}

export const token = (label: string) => `${label}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

/** Collects console errors and page errors, ignoring remote image hosts that may be unreachable in CI. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const t = m.text();
    if (/Failed to load resource/.test(t)) return; // network failures are checked separately
    errors.push(`console: ${t}`);
  });
  return errors;
}

export const ROUTES = [
  { path: '/', h1: 'Were You Born to Fish?' },
  { path: '/about', h1: 'A Club Built Around the Love of Fishing' },
  { path: '/membership', h1: 'Join the Club' },
  { path: '/fishing', h1: 'On the Water' },
  { path: '/tournaments', h1: "Competition. Sportsmanship. The One That Didn't Get Away." },
  { path: '/events', h1: 'Club Events' },
  { path: '/gallery', h1: 'Club Gallery' },
  { path: '/gallery/summer-tournament-series', h1: 'Summer Tournament Series' },
  { path: '/hope', h1: 'Harbour Ocean Preservation Enhancement' },
  { path: '/news', h1: 'From the Club' },
  { path: '/news/summer-tournament-series-wraps-up', h1: 'Summer Tournament Series Wraps Up' },
  { path: '/charters', h1: 'Fishing Charters' },
  { path: '/contact', h1: 'Contact the Club' },
  { path: '/members', h1: "Members' Dock" },
];
