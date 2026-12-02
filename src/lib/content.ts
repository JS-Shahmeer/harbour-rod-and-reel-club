// Static club content. Events, tournaments, history, board and H.O.P.E. text come from
// material the club supplied in December 2026; the rest is from the approved Base44 design.

const BASE = 'https://media.base44.com/images/public/6a7df955ee69c2a1fb81ca9a';
const img = (id: string) => `${BASE}/${id}_generated_image.png`;

// 2027 club calendar, from the club's 2027 calendar draft.
export const EVENTS = [
  { id: 'b1', title: 'Board Meeting', date: '2027-01-13', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'b2', title: 'Board Meeting', date: '2027-02-10', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'b3', title: 'Board Meeting', date: '2027-03-10', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'b4', title: 'Board Meeting', date: '2027-04-14', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'b5', title: 'Board Meeting', date: '2027-05-12', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'b6', title: 'Board Meeting', date: '2027-06-09', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'b7', title: 'Board Meeting', date: '2027-07-14', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'b8', title: 'Board Meeting', date: '2027-08-11', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'b9', title: 'Board Meeting', date: '2027-09-08', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'b10', title: 'Board Meeting', date: '2027-10-13', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'b11', title: 'Board Meeting', date: '2027-11-11', time: '6:30 PM', location: 'Zoom call', category: 'Club Meeting', description: 'Monthly meeting of the club board, held on Zoom. There is no board meeting in December.' },
  { id: 'e1', title: 'Awards & New Board Installation Brunch', date: '2027-02-07', time: '', location: 'Buon Gusto Restaurant', category: 'Social Event', description: 'The club celebrates the past season’s anglers and installs the new board.' },
  { id: 'e2', title: 'Monthly Seminar', date: '2027-02-18', time: '', location: '', category: 'Seminar', description: 'Topic to be announced.' },
  { id: 'e3', title: 'Local Bass Fishing Event', date: '2027-02-21', time: '', location: '', category: 'Tournament', description: 'A local bass fishing day for members.' },
  { id: 'e4', title: 'Monthly Seminar', date: '2027-03-18', time: '', location: '', category: 'Seminar', description: 'Topic to be announced.' },
  { id: 'e5', title: 'Cook Your Catch', date: '2027-03-21', time: '', location: 'Huntington Harbor Yacht Club', category: 'Social Event', description: 'Cook Your Catch, followed by a cookout at the HHYC.' },
  { id: 'e6', title: 'Seminar: Rockfish & Lingcod', date: '2027-04-15', time: '', location: '', category: 'Seminar', description: 'Timed for the rockfish opener on April 1. Speaker to be announced.' },
  { id: 'e7', title: 'Fill the Leaderboard', date: '2027-04-18', time: '', location: '', category: 'Tournament', description: 'A fishing event to get the season’s leaderboard going.' },
  { id: 'e8', title: 'CCA Event, Long Beach', date: '2027-04-30', time: '', location: 'Long Beach', category: 'Community Outreach', description: 'A Coastal Conservation Association (CCA) event in Long Beach.' },
  { id: 'e9', title: 'Monthly Seminar', date: '2027-05-20', time: '', location: '', category: 'Seminar', description: 'Topic to be announced.' },
  { id: 'e10', title: 'Fishing Event', date: '2027-05-23', time: '', location: '', category: 'Tournament', description: 'Details to be announced.' },
  { id: 'e11', title: 'Monthly Seminar', date: '2027-06-17', time: '', location: '', category: 'Seminar', description: 'Topic to be announced.' },
  { id: 'e12', title: 'Jackson Roeder Memorial “Butts & Bagels” Tourney', date: '2027-06-26', time: '', location: '', category: 'Tournament', description: 'Two-day memorial tournament, Saturday and Sunday, June 26–27.' },
  { id: 'e13', title: 'Olive Crest Kids Fishing Trip', date: '2027-07-21', time: '', location: '', category: 'Community Outreach', description: 'The club takes kids from Olive Crest out fishing. Date may change.' },
  { id: 'e14', title: 'Seminar: Tuna Time', date: '2027-07-22', time: '', location: '', category: 'Seminar', description: 'Getting ready for the tuna season. Speaker to be announced.' },
  { id: 'e15', title: 'Fishing Event', date: '2027-07-25', time: '', location: '', category: 'Tournament', description: 'Details to be announced.' },
  { id: 'e16', title: 'Club 2.5-Day Trip on the Ocean Odyssey', date: '2027-07-26', time: '', location: 'Ocean Odyssey', category: 'Club Trip', description: 'A 2.5-day club trip, July 26–29. See Paul for details.' },
  { id: 'e17', title: 'Clay Wolsey Memorial Tourney', date: '2027-08-14', time: '', location: '', category: 'Tournament', description: 'Memorial tournament, August 14–16.' },
  { id: 'e18', title: 'Monthly Seminar', date: '2027-08-19', time: '', location: '', category: 'Seminar', description: 'Topic to be announced.' },
  { id: 'e19', title: 'Seminar: Lobster', date: '2027-09-16', time: '', location: '', category: 'Seminar', description: 'Everything you need for lobster season. Speaker to be announced.' },
  { id: 'e20', title: 'Fishing Event', date: '2027-09-19', time: '', location: '', category: 'Tournament', description: 'Details to be announced.' },
  { id: 'e21', title: 'Monthly Seminar', date: '2027-10-14', time: '', location: '', category: 'Seminar', description: 'Topic to be announced.' },
  { id: 'e22', title: 'Fill the Leaderboard Part II', date: '2027-10-24', time: '', location: '', category: 'Tournament', description: 'A second chance to put fish on the leaderboard.' },
  { id: 'e23', title: 'Seminar: Get Ready to Fill the Leaderboard', date: '2027-11-14', time: '', location: '', category: 'Seminar', description: 'Tips for the last leaderboard event of the year.' },
  { id: 'e24', title: 'Fill the Leaderboard', date: '2027-11-22', time: '', location: '', category: 'Tournament', description: 'The last leaderboard fishing event of the year.' },
  { id: 'e25', title: 'Holiday Party', date: '2027-12-03', time: '6:30 PM', location: 'Mark & Kristy’s Clubhouse', category: 'Social Event', description: 'The club’s end-of-year holiday party.' },
];

export const TOURNAMENTS = [
  { id: 't1', title: 'Fill the Leaderboard', date: '2027-04-18', location: '', category: 'Series', registrationStatus: 'Coming Soon', resultsSummary: null, imageUrl: img('2ff9a08b0') as string | null, description: 'The first leaderboard event of 2027. Fish caught count toward the club’s season standings.' },
  { id: 't2', title: 'Jackson Roeder Memorial “Butts & Bagels” Tourney', date: '2027-06-26', location: '', category: 'Members Only', registrationStatus: 'Coming Soon', resultsSummary: null, imageUrl: null as string | null, description: 'Two-day memorial tournament, Saturday and Sunday, June 26–27.' },
  { id: 't3', title: 'Clay Wolsey Memorial Tourney', date: '2027-08-14', location: '', category: 'Members Only', registrationStatus: 'Coming Soon', resultsSummary: null, imageUrl: null as string | null, description: 'Memorial tournament held over three days, August 14–16.' },
  { id: 't4', title: 'Fill the Leaderboard Part II', date: '2027-10-24', location: '', category: 'Series', registrationStatus: 'Coming Soon', resultsSummary: null, imageUrl: null as string | null, description: 'The fall leaderboard event, with one more round on November 22.' },
];

export const ARTICLES = [
  { id: 'a1', slug: 'warm-water-pushes-yellowtail-closer-to-home', title: 'Warm Water Pushes Yellowtail Closer to Home', category: 'Fishing', publishDate: '2026-08-05', author: 'Club Reports', imageUrl: img('2ff9a08b0'), excerpt: 'Members reported steady yellowtail action inside the usual run this month, with bait holding tight to the structure.', body: 'Several members found fish shallower than expected, with the best windows early. Live bait outfished iron on most trips, though a slow-rolled surface iron produced the largest fish of the week.' },
  { id: 'a2', slug: 'summer-tournament-series-wraps-up', title: 'Summer Tournament Series Wraps Up', category: 'Tournaments', publishDate: '2026-07-28', author: 'Tournament Committee', imageUrl: img('4a2a48a61'), excerpt: 'A strong turnout closed out the summer series, with the weigh-in running late into the evening at the harbour.', body: 'Final standings and results for the summer series are posted for members in the Dock. Thanks to everyone who ran boats and crewed for others.' },
  { id: 'a3', slug: 'hope-volunteers-return-to-the-harbour', title: 'H.O.P.E. Volunteers Return to the Harbour', category: 'Conservation', publishDate: '2026-07-12', author: 'H.O.P.E. Committee', imageUrl: img('caedf7273'), excerpt: "Members spent a morning working the shoreline and docks as part of the club's ongoing conservation commitment.", body: 'H.O.P.E. mornings continue through the fall. Watch the calendar for the next date and bring a friend along.' },
];

export const ALBUMS = [
  { id: 'summer-tournament-series', title: 'Summer Tournament Series', category: 'Tournaments', albumDate: '2026-07-26', coverImageUrl: img('2ff9a08b0'), description: 'Weigh-ins, crews, and catches from the summer series.', imageUrls: [img('2ff9a08b0'), img('4a2a48a61')] },
  { id: 'mornings-out-of-the-harbour', title: 'Mornings Out of the Harbour', category: 'Fishing', albumDate: '2026-06-14', coverImageUrl: img('4a2a48a61'), description: 'Departures at first light from Huntington Harbour.', imageUrls: [img('4a2a48a61')] },
  { id: 'hope-conservation-days', title: 'H.O.P.E. Conservation Days', category: 'Conservation', albumDate: '2026-05-02', coverImageUrl: img('caedf7273'), description: 'Members working the harbour and shoreline.', imageUrls: [] as string[] },
  { id: 'from-the-club-archive', title: 'From the Club Archive', category: 'Historical', albumDate: '2026-01-10', coverImageUrl: img('ac655d5f5'), description: 'Older photographs of the harbour and club boats.', imageUrls: [img('ac655d5f5')] },
];

export const MILESTONES = [
  { id: 'm1', year: '1993', title: 'Club Founded', imageUrl: null as string | null, description: 'Families who wanted a club where women could fish the tournaments and sit on the board broke away from the Huntington Harbor Anglers. Founding members included Bill Woodard, Punky Langston, Preston King, and Ed Martin.' },
  { id: 'm2', year: '1995', title: 'A Home at the Yacht Club', imageUrl: null as string | null, description: "After meeting in members' homes and a clubhouse at Captain Jack's, the club began holding its monthly meetings at the Huntington Harbor Yacht Club." },
  { id: 'm3', year: '1995', title: 'H.O.P.E. Established', imageUrl: null as string | null, description: 'The club co-founded Harbour Ocean Preservation Enhancement, and volunteers built the white seabass grow-out pen off Warner Avenue. The first young seabass arrived that year.' },
  { id: 'm4', year: 'Today', title: 'Over 55,000 White Seabass Raised', imageUrl: null as string | null, description: 'H.O.P.E. still takes in 800 to 1,200 young seabass every spring, run entirely by volunteers and donated funds.' },
];

export const FISHING_RESOURCES = [
  { id: 'f1', title: 'Handling Fish for Release', topic: 'Catch & Release', imageUrl: null as string | null, summary: 'Wet hands, short air time, and support the belly.', body: 'Keep the fish in the water while you ready the camera, and release headfirst into moving water.' },
  { id: 'f2', title: 'Local Species Card', topic: 'Species', imageUrl: null as string | null, summary: 'Calico bass, sand bass, halibut, yellowtail, bonito, and seasonal tuna.', body: "Seasonality varies year to year — members post current observations in the club's fishing flashes." },
  { id: 'f3', title: 'Regulations & Licences', topic: 'Regulations', imageUrl: null as string | null, summary: 'Always check current California size and bag limits before heading out.', body: 'Regulations change seasonally. Confirm the current rules for the area you plan to fish.' },
  { id: 'f4', title: 'Working Live Bait Inside the Harbour', topic: 'Techniques', imageUrl: null as string | null, summary: 'Presentation, line size, and hook choice for finicky inshore fish.', body: 'Lighter fluorocarbon and a smaller hook usually beat heavier tackle when the water is clear and the fish have seen pressure.' },
];

// From "HRRC 2026 Board Members", supplied by the club. 'Open' means the seat is vacant.
export const BOARD_YEAR = '2026';
export const BOARD = [
  { role: 'President', name: 'Larry Moore' },
  { role: '1st Vice President', name: 'Open' },
  { role: '2nd Vice President', name: 'Open' },
  { role: 'Past President', name: 'Kristy O’Brien' },
  { role: 'Treasurer', name: 'Kristy O’Brien' },
  { role: 'Membership', name: 'Mark Mettler' },
  { role: 'Education / Seminars', name: 'Paul Haase & Larry Moore' },
  { role: 'Conservation / H.O.P.E.', name: 'Paul Haase' },
  { role: 'Ship’s Store', name: 'Dorie Chandler' },
  { role: 'Corresponding Secretary', name: 'Marilyn Henson' },
  { role: 'Trophies & Awards', name: 'Marilyn Henson' },
  { role: 'Communications', name: 'Scot Campbell' },
  { role: 'Parliamentarian / Outreach', name: 'Open' },
  { role: 'Historian', name: 'Open' },
  { role: 'Social Activities', name: 'Open' },
  { role: 'Webmaster', name: 'Open' },
];

// Article II of the club bylaws, lightly shortened.
export const OBJECTIVES = [
  'Welcome families and individuals who believe in and support the club’s goals.',
  'Improve members’ angling skills through education and sharing information and techniques.',
  'Foster conservation by practice and example, through catch and release.',
  'Support organizations working to enhance and preserve recreational sportfishing.',
  'Promote sportsmanship among members and across the sportfishing community.',
  'Enjoy friendly fishing competition with other angling clubs.',
  'Keep accurate records of fish caught or released, and recognize skill and achievement with awards.',
  'Encourage social ties between members and with similar clubs, locally and worldwide.',
  'Plan club activities, cruises, and trips at home and abroad.',
];
