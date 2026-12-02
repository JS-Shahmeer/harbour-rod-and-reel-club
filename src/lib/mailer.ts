// Sends form submissions through the club's Hostinger mailbox over SMTP.
import 'server-only';
import nodemailer, { type Transporter } from 'nodemailer';

function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

let transport: Transporter | null = null;

function getTransport() {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT || 465);
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.hostinger.com',
      port,
      secure: port === 465, // 465 = SSL, 587 = STARTTLS
      auth: { user: required('SMTP_USER'), pass: required('SMTP_PASS') },
    });
  }
  return transport;
}

export async function sendMail(opts: { subject: string; text: string; html: string; replyTo?: string; to?: string }) {
  const user = required('SMTP_USER');
  await getTransport().sendMail({
    from: `"${process.env.MAIL_FROM_NAME || 'Harbour Rod & Reel Club Website'}" <${user}>`,
    to: opts.to || process.env.CONTACT_TO || user,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: opts.text,
    html: opts.html,
  });
}

export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
