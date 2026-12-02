import type { Metadata } from 'next';
import PageHeader from '@/components/layout/PageHeader';
import HistoryTimeline from '@/components/home/HistoryTimeline';
import HeritageStrip from '@/components/home/HeritageStrip';
import MembershipCTA from '@/components/home/MembershipCTA';
import SectionHeading from '@/components/brand/SectionHeading';
import { IMG } from '@/lib/images';
import ClubButton from '@/components/brand/ClubButton';
import { BOARD, BOARD_YEAR, OBJECTIVES } from '@/lib/content';

export const metadata: Metadata = { title: 'About' };

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About the Club"
        title="A Club Built Around the Love of Fishing"
        intro="Harbour Rod & Reel Club is a community of anglers based in Huntington Harbour, Huntington Beach — fishing the waters of Orange County and Southern California together."
      />
      <HeritageStrip />

      <section className="bg-offwhite">
        <div className="max-w-6xl mx-auto px-5 py-20 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHeading eyebrow="Our Story" title="Anglers, First and Always" />
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-charcoal/80">
              <p>
                In the early 1990s the Huntington Harbor Anglers was the only angling club in Huntington Beach. It was
                a men&apos;s club, and women could not fish the tournaments or sit on the board. A number of families
                were unhappy with that, so they got together and started a more open club of their own.
              </p>
              <p>
                After several meetings, the Harbour Rod &amp; Reel Club was founded in late 1993. The founding group
                included Bill Woodard, Punky Langston, Preston King, and Ed Martin, who wrote the club&apos;s first
                angling rules, which gave no credit for a killed marlin. Early meetings were held in members&apos;
                homes and then in a clubhouse at Captain Jack&apos;s, until in 1995 the Huntington Harbor Yacht Club
                agreed to host the club&apos;s monthly meetings.
              </p>
              <p>
                Today members meet regularly, fish leaderboard and memorial tournaments through the season, host
                monthly seminars, and support H.O.P.E., the white seabass program the club helped found.
              </p>
              <p>
                Newcomers are welcome. You don&apos;t need a boat, a tournament record, or years of experience — only
                an interest in being on the water and the willingness to learn from the anglers around you.
              </p>
            </div>
          </div>
          <div className="framed">
            <img src={IMG.heritage} alt="Archival photograph of a fishing boat in Huntington Harbour" className="w-full h-[400px] object-cover" />
          </div>
        </div>
      </section>

      <HistoryTimeline />

      <section id="goals" className="bg-white border-t border-harbour/10">
        <div className="max-w-4xl mx-auto px-5 py-20">
          <SectionHeading eyebrow="Goals & Objectives" title="What the Club Stands For">
            The club promotes angling with rod, reel, and line as an enjoyable sport, with an emphasis on good
            sportsmanship, cooperation, and conservation, so there is good fishing for years to come.
          </SectionHeading>
          <ol className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-5">
            {OBJECTIVES.map((o, i) => (
              <li key={o} className="flex gap-4 border-t border-harbour/15 pt-4 text-[14px] leading-relaxed text-charcoal/75">
                <span className="font-heading text-lg text-seagreen w-7 shrink-0">{i + 1}</span>
                <span>{o}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="leadership" className="bg-sand-light border-y border-harbour/10">
        <div className="max-w-4xl mx-auto px-5 py-20">
          <SectionHeading eyebrow="Leadership" title="Club Officers">
            The club is run by its members. These are the {BOARD_YEAR} board members.
          </SectionHeading>
          <dl className="mt-10 grid sm:grid-cols-2 border-t border-l border-harbour/15 bg-white">
            {BOARD.map((b) => (
              <div key={b.role} className="border-b border-r border-harbour/15 px-6 py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-seagreen">{b.role}</dt>
                <dd className={`mt-1.5 font-heading text-lg ${b.name === 'Open' ? 'text-charcoal/45 italic' : 'text-harbour'}`}>{b.name}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 text-[14px] text-charcoal/70">
            <p>Interested in one of the open positions? The board would love to hear from you.</p>
            <ClubButton to="/contact?subject=Membership" variant="green">Contact the Club</ClubButton>
          </div>
        </div>
      </section>

      <MembershipCTA />
    </>
  );
}
