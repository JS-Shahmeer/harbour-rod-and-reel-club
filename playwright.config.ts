import { defineConfig, devices } from '@playwright/test';
import path from 'node:path';

const PORT = 3100;
const SINK_PORT = 2526;
export const MAIL_DIR = path.resolve(__dirname, 'tests/.mail');

// Run with `npm run test:e2e` (builds first). The site is started with SMTP pointed at
// a local test mail server, so no real email is sent.
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: `http://localhost:${PORT}`, trace: 'off' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: `node tests/e2e/smtp-sink.mjs`,
      port: SINK_PORT,
      env: { SINK_PORT: String(SINK_PORT), MAIL_DIR },
      reuseExistingServer: false,
    },
    {
      command: `npx next start -p ${PORT}`,
      url: `http://localhost:${PORT}`,
      reuseExistingServer: false,
      env: {
        SMTP_HOST: '127.0.0.1',
        SMTP_PORT: String(SINK_PORT),
        SMTP_USER: 'website@harbour.test',
        SMTP_PASS: 'test-password',
        CONTACT_TO: 'officers@harbour.test',
        MAIL_FROM_NAME: 'HRRC Website',
        MAINTENANCE_MODE: process.env.MAINTENANCE_MODE ?? '',
      },
    },
  ],
});
