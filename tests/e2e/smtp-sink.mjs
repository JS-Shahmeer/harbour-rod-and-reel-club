// Local SMTP server used only by the end-to-end tests. Every message is parsed
// and written as JSON to MAIL_DIR so tests can check exactly what was sent.
// A message containing "SIMULATE-SMTP-FAILURE" is rejected, to test the error path.
import { SMTPServer } from 'smtp-server';
import { simpleParser } from 'mailparser';
import fs from 'node:fs';
import path from 'node:path';

const port = Number(process.env.SINK_PORT || 2526);
const dir = process.env.MAIL_DIR || path.resolve('tests/.mail');
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });

const server = new SMTPServer({
  secure: false,
  authOptional: true,
  disabledCommands: ['STARTTLS'],
  onAuth(auth, _session, cb) {
    cb(null, { user: auth.username });
  },
  async onData(stream, session, cb) {
    try {
      const mail = await simpleParser(stream);
      const text = mail.text || '';
      if (text.includes('SIMULATE-SMTP-FAILURE')) return cb(Object.assign(new Error('Mailbox unavailable'), { responseCode: 550 }));
      const record = {
        authUser: session.user,
        envelopeTo: session.envelope.rcptTo.map((r) => r.address),
        from: mail.from?.text,
        to: mail.to?.text,
        replyTo: mail.replyTo?.text,
        subject: mail.subject,
        text,
        html: mail.html || '',
      };
      fs.writeFileSync(path.join(dir, `${Date.now()}-${Math.random().toString(36).slice(2)}.json`), JSON.stringify(record, null, 2));
      cb();
    } catch (e) {
      cb(e);
    }
  },
});

server.listen(port, '127.0.0.1', () => console.log(`SMTP sink on ${port}, writing to ${dir}`));
