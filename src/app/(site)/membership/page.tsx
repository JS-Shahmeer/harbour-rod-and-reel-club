import type { Metadata } from 'next';
import PageHeader from '@/components/layout/PageHeader';
import WhyJoin from '@/components/home/WhyJoin';
import MembershipCTA from '@/components/home/MembershipCTA';
import SectionHeading from '@/components/brand/SectionHeading';
import ClubButton from '@/components/brand/ClubButton';

export const metadata: Metadata = { title: 'Membership' };

const CATEGORIES = [
  ['Family', 'A couple, or a single parent, together with their single children and grandchildren under 21.'],
  ['Individual', 'Any angler 21 or older.'],
  ['Junior', 'Anglers under 21 whose parents are not club members.'],
  ['Associate', 'Professional guides and crew who are paid to fish aboard sportfishing or passenger boats, and their families.'],
] as const;

const EXTRAS = [
  ['Annual membership dues', '$195'],
  ['Custom member badge (name and “Member Since” year)', '$25 each'],
  ['Club bergee (flag)', '$40'],
  ['Outreach donation: Kids in Need fishing trip', 'Any amount'],
] as const;

const STEPS = [
  ['Come Fish With Us', 'Attend a club meeting or event as a guest and meet the members.'],
  ['Submit Your Interest', 'Send the club a note through the contact page and tell us about your fishing.'],
  ['Membership Review', 'The Membership Chairman presents your application to the board for approval.'],
  ['Welcome Aboard', 'Pay your annual dues and join the club’s tournaments, seminars, trips, and social events.'],
];

export default function Membership() {
  return (
    <>
      <PageHeader
        eyebrow="Membership"
        title="Join the Club"
        intro="Membership is open to anglers of every experience level — boat owners, crew, surf anglers, and families who simply love being on the water."
      />
      <section className="bg-offwhite">
        <div className="max-w-4xl mx-auto px-5 py-20">
          <SectionHeading eyebrow="How to Join" title="Four Steps to Membership" />
          <ol className="mt-10 divide-y divide-harbour/15 border-y border-harbour/15">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="flex gap-6 py-7">
                <span className="font-heading text-2xl text-seagreen w-10 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-harbour">{title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-charcoal/75">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div id="dues" className="mt-16 scroll-mt-32">
            <SectionHeading eyebrow="Dues & Categories" title="Membership Categories" />
            <dl className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-6">
              {CATEGORIES.map(([name, text]) => (
                <div key={name} className="border-t border-harbour/15 pt-5">
                  <dt className="text-[13px] font-semibold uppercase tracking-[0.16em] text-harbour">{name}</dt>
                  <dd className="mt-2 text-[14px] leading-relaxed text-charcoal/75">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[13px] text-charcoal/60">
              Members 18 and older may vote in club elections. People who fish commercially and sell their catch
              are not eligible.
            </p>
            <table className="mt-10 w-full border border-harbour/15 bg-white text-[14px]">
              <caption className="sr-only">Dues and optional items</caption>
              <tbody>
                {EXTRAS.map(([item, price]) => (
                  <tr key={item} className="border-b border-harbour/10 last:border-0">
                    <th scope="row" className="px-5 py-4 text-left font-normal text-charcoal/80">{item}</th>
                    <td className="px-5 py-4 text-right font-heading text-harbour whitespace-nowrap">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10 border border-harbour/15 bg-sand-light p-7">
            <p className="eyebrow text-seagreen mb-3">Renewing Members</p>
            <p className="text-[14px] leading-relaxed text-charcoal/75">
              Fill in the 2027 Membership Information Update form with anything that has changed, so the club can
              update the roster. Make payments out to HRRC and mail the form with your dues to 16835 Algonquin St.
              #281, Huntington Beach, CA 92649-3810.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <ClubButton href="/docs/2027-hrrc-membership-update-form.pdf" variant="green">Download the 2027 Form (PDF)</ClubButton>
              <ClubButton to="/contact?subject=Membership" variant="outline">Ask About Joining</ClubButton>
            </div>
          </div>
        </div>
      </section>
      <WhyJoin />
      <MembershipCTA />
    </>
  );
}
