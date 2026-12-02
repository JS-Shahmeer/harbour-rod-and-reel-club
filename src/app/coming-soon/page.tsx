import type { Metadata } from 'next';
import { IMG } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Coming Soon',
  robots: { index: false, follow: false },
};

export default function ComingSoon() {
  return (
    <main className="relative min-h-screen flex items-center justify-center bg-harbour-deep text-offwhite overflow-hidden">
      <img src={IMG.hero} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-harbour-deep/70 via-harbour-deep/80 to-harbour-deep" aria-hidden="true" />
      <div className="relative max-w-xl mx-auto px-5 py-20 text-center">
        <div className="inline-block bg-offwhite rounded-[2px] px-4 py-3">
          <img src={IMG.logo} alt="Harbour Rod & Reel Club" className="h-16 w-auto" />
        </div>
        <p className="eyebrow text-sand mt-10">Coming Soon</p>
        <h1 className="mt-4 font-heading text-3xl sm:text-4xl leading-snug">Our New Website Is on Its Way</h1>
        <div className="mx-auto mt-6 h-px w-16 bg-seagreen-light" />
        <p className="mt-6 text-[15px] leading-relaxed text-offwhite/80">
          The Harbour Rod &amp; Reel Club is getting a fresh home online. Check back soon for the club calendar,
          tournaments, H.O.P.E. news, and how to join.
        </p>
        <p className="mt-10 text-[11px] uppercase tracking-[0.2em] text-offwhite/50">
          Huntington Harbour · Huntington Beach, California
        </p>
      </div>
    </main>
  );
}
