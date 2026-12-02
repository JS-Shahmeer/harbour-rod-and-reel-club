import type { Metadata } from 'next';
import PageHeader from '@/components/layout/PageHeader';
import HopeSection from '@/components/home/HopeSection';
import SectionHeading from '@/components/brand/SectionHeading';
import ClubButton from '@/components/brand/ClubButton';

export const metadata: Metadata = { title: 'H.O.P.E.' };

// From the club's H.O.P.E. write-up (December 2026).
const STATS = [
  ['1995', 'Year H.O.P.E. was formed and the pen received its first fish'],
  ['55,000+', 'White seabass raised in the Huntington Harbour pen'],
  ['800–1,200', 'Young seabass delivered to the pen every spring'],
  ['11', 'Grow-out pens along the coast, from Channel Islands Marina to San Diego'],
] as const;

const STEPS = [
  ['From the Hatchery', 'Baby seabass come by truck from the hatchery in Carlsbad and are carried into the pen in large buckets.'],
  ['Three to Four Months in the Pen', 'An automatic feeder feeds them five times a day. They grow to about twelve inches and put on roughly five hundred percent in weight.'],
  ['Tagged and Released', 'Each fish carries a small metal wire tag in its cheek before it is released into the wild.'],
  ['Tracked by Anglers', 'Tags from heads that anglers turn in tell scientists how long each fish has been free, how much it grew, and how far it travelled.'],
] as const;

export default function Hope() {
  return (
    <>
      <PageHeader
        eyebrow="H.O.P.E."
        title="Harbour Ocean Preservation Enhancement"
        intro="H.O.P.E. is a 501(c)(3) nonprofit that raises young white seabass in a grow-out pen in Huntington Harbour, helping to rebuild the wild population."
      />
      <section id="conservation" className="bg-offwhite">
        <div className="max-w-5xl mx-auto px-5 py-20">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <SectionHeading eyebrow="The Program" title="Rebuilding the White Seabass" />
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-charcoal/80">
                <p>
                  H.O.P.E. runs the white seabass grow-out pen off Warner Avenue, behind the Huntington Beach fire
                  station. It was formed in 1995 with joint sponsorship from the Harbour Rod &amp; Reel Club, the
                  Huntington Harbour Anglers (now the Anglers of Huntington Harbour), and the Bolsa Chica
                  Foundation.
                </p>
                <p>
                  The pen was built from donated materials and funds and put together by volunteers from those
                  groups. It is still run entirely by volunteers and donations.
                </p>
                <p>
                  Fish raised here have been caught at San Clemente Island, Catalina Island, Santa Cruz Island, and off
                  Ventura. They had been free for 4.5 to 9.2 years and had grown from 7.4 to 32.7 pounds.
                </p>
              </div>
            </div>
            <figure className="framed">
              <img src="/images/hope/wsb-catch-1.jpg" alt="Four club anglers at night holding a large white seabass aboard a boat" className="w-full h-[360px] object-cover" />
              <figcaption className="sr-only">Club members with a white seabass</figcaption>
            </figure>
          </div>

          <dl className="mt-16 grid grid-cols-2 lg:grid-cols-4 border-t border-l border-harbour/15">
            {STATS.map(([value, label]) => (
              <div key={label} className="border-b border-r border-harbour/15 bg-white px-5 py-6">
                <dt className="sr-only">{label}</dt>
                <dd className="font-heading text-2xl sm:text-3xl text-seagreen">{value}</dd>
                <dd className="mt-2 text-[13px] leading-snug text-charcoal/70">{label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-20">
            <SectionHeading eyebrow="How It Works" title="From Fingerling to the Open Ocean" />
            <ol className="mt-10 grid sm:grid-cols-2 gap-x-12 gap-y-10">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="flex gap-4 border-t border-harbour/15 pt-6">
                  <span className="font-heading text-2xl text-seagreen w-9 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-harbour">{title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-charcoal/75">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div id="save-the-heads" className="mt-20 grid lg:grid-cols-[1fr_320px] gap-10 items-center border border-harbour/15 bg-sand-light p-8 scroll-mt-32">
            <div>
              <p className="eyebrow text-seagreen mb-3">Caught a White Seabass?</p>
              <h2 className="font-heading text-2xl text-harbour">Please Save the Head</h2>
              <ul className="mt-5 space-y-2.5 text-[14px] leading-relaxed text-charcoal/80 list-disc pl-5">
                <li>Put the head in a plastic bag.</li>
                <li>Attach your catch details and your return address.</li>
                <li>Take it to a local tackle store.</li>
                <li>Do not remove the ear stones.</li>
              </ul>
              <p className="mt-5 text-[14px] leading-relaxed text-charcoal/75">
                The hatchery reads the tag and sends you the stones with a report on where your fish was raised.
                You get the stones back even if no tag is found.
              </p>
              <div className="mt-7"><ClubButton to="/contact?subject=H.O.P.E." variant="green">Volunteer or Ask a Question</ClubButton></div>
            </div>
            <div className="framed">
              <img src="/images/hope/wsb-catch-2.jpg" alt="Two anglers on deck at night holding three large white seabass" className="w-full h-[380px] object-cover" />
            </div>
          </div>
        </div>
      </section>
      <HopeSection />
    </>
  );
}
