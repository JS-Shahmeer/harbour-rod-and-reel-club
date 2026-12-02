import { NextResponse, type NextRequest } from 'next/server';

// Coming-soon switch. Set MAINTENANCE_MODE=true in the environment (or .env) and
// restart or redeploy: every page then shows /coming-soon. Remove it to bring the
// site back. Runs on the Node.js runtime so the value is read when the server
// starts, not baked in at build time.
export const config = {
  runtime: 'nodejs',
  // Everything except Next.js assets and files with an extension (images, PDFs, icons).
  matcher: ['/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)'],
};

const isOn = () => ['true', '1', 'on', 'yes'].includes((process.env.MAINTENANCE_MODE || '').trim().toLowerCase());

export function middleware(req: NextRequest) {
  const onComingSoon = req.nextUrl.pathname === '/coming-soon';

  if (!isOn()) {
    return onComingSoon ? NextResponse.redirect(new URL('/', req.url)) : NextResponse.next();
  }

  const res = onComingSoon ? NextResponse.next() : NextResponse.rewrite(new URL('/coming-soon', req.url));
  res.headers.set('X-Robots-Tag', 'noindex');
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
