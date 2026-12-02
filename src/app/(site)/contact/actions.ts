'use server';

import { z } from 'zod';
import { CONTACT_SUBJECTS } from '@/lib/categories';
import { escapeHtml, sendMail } from '@/lib/mailer';

const schema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(120, 'Please shorten your name to 120 characters or fewer.'),
  email: z.string().trim().email('Please enter a valid email address.').max(200, 'Please enter a valid email address.'),
  phone: z.string().trim().max(40, 'Please enter a shorter phone number.').optional().or(z.literal('')),
  subject: z.enum(CONTACT_SUBJECTS as [string, ...string[]], { message: 'Please choose a subject.' }),
  message: z.string().trim().min(1, 'Please enter a message.').max(5000, 'Please keep your message under 5,000 characters.'),
});

export type ContactState = { ok: boolean; error?: string; values?: Record<string, string> };

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = Object.fromEntries(formData) as Record<string, string>;
  const values = { name: raw.name ?? '', email: raw.email ?? '', phone: raw.phone ?? '', subject: raw.subject ?? '', message: raw.message ?? '' };
  // Honeypot: real visitors never fill this hidden field. Bots get a normal thank-you and nothing is sent.
  if (raw.website) return { ok: true };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? 'Please check the form.', values };

  const { name, email, phone, subject, message } = parsed.data;

  const rows: [string, string][] = [['Name', name], ['Email', email], ['Phone', phone || '—'], ['Subject', subject]];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${message}\n\n— Sent from the website contact form`;
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#243238">
      <h2 style="color:#123B56;margin:0 0 12px">New website inquiry: ${escapeHtml(subject)}</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows.map(([k, v]) => `<tr><td style="color:#3F7F78;font-weight:bold">${k}</td><td>${escapeHtml(v)}</td></tr>`).join('')}
      </table>
      <p style="white-space:pre-wrap;border-top:1px solid #E7D9BD;padding-top:12px">${escapeHtml(message)}</p>
      <p style="color:#888;font-size:12px">Sent from the Harbour Rod &amp; Reel Club website. Reply to this email to answer ${escapeHtml(name)} directly.</p>
    </div>`;

  try {
    await sendMail({ subject: `[Website] ${subject} inquiry from ${name}`, text, html, replyTo: `"${name.replace(/["<>\r\n]/g, '')}" <${email}>` });
  } catch (e) {
    console.error('[contact] email failed', e);
    return { ok: false, error: 'Sorry, your message could not be sent right now. Please try again in a few minutes.', values };
  }
  return { ok: true };
}
