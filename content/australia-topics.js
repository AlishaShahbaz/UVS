/**
 * AUSTRALIA TOPIC PAGES.
 *
 * /australia is the market page. These are the pages under it, one per thing
 * an Australian buyer actually searches for. They exist because the Australian
 * results in this category are the least contested of the three markets, and
 * because Search Console shows the demand arriving before the pages did:
 * "virtual receptionist australia" was the single largest query on the site in
 * the 28 days to 29 December 2026, at 30 impressions and no page aimed at it.
 *
 * Every entry has to pass the swap test: if the word "Australia" were replaced
 * with "the United Kingdom" and the page still read correctly, the page is not
 * worth having. What makes these pages Australian is the roster, the law the
 * contract sits under, the holidays that differ by state, and the things
 * Australian callers ask first, not the word in the title.
 *
 * No claim here goes beyond what the site already publishes: an
 * Australian-registered company, terms under Queensland law, desks staffed
 * offshore, a team native in English, and the retention period on the privacy
 * page. No prices, no response times, no client names.
 */

export const australiaTopics = [
  {
    slug: 'virtual-receptionist',
    label: 'Virtual receptionist',
    metaTitle: 'Virtual Receptionist Australia — Staffed on Your Hours',
    metaDescription:
      'A virtual receptionist for Australian businesses: calls answered in your company name on Australian hours, screened, transferred and booked into your calendar.',
    headline: {
      lead: 'A virtual receptionist in Australia',
      accent: 'is a roster decision, not a desk in a room.',
    },
    lead: 'Australian business hours are a night shift where our desks are staffed. That is our scheduling problem to solve, and it is the whole reason this costs what it does.',
    answer:
      'A virtual receptionist answers your line in your company name, screens the caller, transfers the ones who should reach you and books the rest into your calendar. For an Australian business the only question that matters is whether the desk is awake at 8:30 in Brisbane, and it is, because that window is covered by a rostered shift rather than by asking a day team to stay late.',
    sections: [
      {
        heading: 'Why is the time zone the whole question?',
        body: [
          'Every Australian business that has looked at outsourced reception has run into the same thing: the cheapest desks are offshore, and offshore is asleep when Australia is open. The usual answer is an overnight skeleton crew, which is why so many trials end with callers reaching someone who sounds like they were woken up.',
          'We treat Australian hours as a shift in their own right. The people on it start their working day when yours starts, which means the caller at 8:40 on a Tuesday gets the same desk as the caller at 2pm. You are not paying for a favour, and nobody is being asked to work a second day.',
        ],
      },
      {
        heading: 'Whose public holiday calendar applies?',
        body: [
          'Australia does not have one holiday calendar. Melbourne stops for a Tuesday in November that means nothing in Perth; Brisbane closes for a show day that Sydney works through. A desk built on a national calendar gets this wrong twice a year, usually on a day when your own office is shut and the phone is the only thing still running.',
          'Your coverage is set against the calendar of the state you trade in, and against your own closures, which are rarely the same thing. You tell us the days; they go in the roster.',
        ],
      },
      {
        heading: 'What is the receptionist allowed to say?',
        body: [
          'A receptionist who improvises is worse than voicemail, because the caller believes them. So the boundary is written down before the desk opens: the greeting, who gets put through and who gets taken a message, what counts as urgent, and the questions that get a straight "I will have someone call you back" rather than a guess.',
          'Agents are native in English and answer in your company name. We do not script a local accent, we do not claim a local address, and we do not let a receptionist invent an answer to keep a caller happy.',
        ],
      },
      {
        heading: 'Where does the company actually sit?',
        body: [
          'Universal Virtual Support is an Australian-registered company and our terms are governed by Queensland law. The desks are staffed offshore and the work is delivered remotely. There is no branch for your customers to visit, so this page will never appear in the Google map results, and we would rather say that than imply otherwise.',
          'Data handling and retention sit on the privacy page, including the five-year retention that Australian tax law requires for business records. Where your own obligations are stricter, they go in the contract and the desk is built around them.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is the receptionist in Australia?',
        a: 'No. The company is Australian-registered and the contract sits under Queensland law, but the desks are staffed offshore and the work is delivered remotely. Agents answer in your company name using your greeting, and they are native in English. We do not script them to claim an Australian location.',
      },
      {
        q: 'Can you cover Australian business hours properly?',
        a: 'Yes. Australian hours fall overnight where the desks are staffed, so they are covered by a dedicated shift rather than by stretching a day team. The practical test is whether the 8:40am caller gets the same quality as the 2pm caller, and that is what the roster is built to deliver.',
      },
      {
        q: 'What is the difference between a virtual receptionist and an answering service?',
        a: 'An answering service takes the call and passes on the message. A virtual receptionist works as part of your front desk — greeting in your name, screening, transferring to the right person and booking into your calendar. The second costs more and earns it where calls need acting on rather than recording.',
      },
      {
        q: 'How do you handle state public holidays?',
        a: 'Coverage is set against the holiday calendar of the state you trade in, plus your own closures. Australia has no single national calendar, so a desk built on one gets Melbourne Cup Day and the regional show days wrong. You give us the dates and they go in the roster.',
      },
      {
        q: 'Can the receptionist book into our calendar?',
        a: 'Yes, where you give the desk access and tell it the rules, which slots are bookable, how long a job takes, what has to be confirmed with you first. Without those rules a receptionist booking a calendar does more harm than good, so they are agreed before the desk opens.',
      },
    ],
    related: [
      {
        href: '/operations/virtual-receptionist',
        label: 'The virtual receptionist desk in full',
      },
      { href: '/operations/after-hours-answering', label: 'After-hours and weekend cover' },
      {
        href: '/australia/legal-receptionist',
        label: 'Virtual receptionist for Australian law firms',
      },
    ],
  },
  {
    slug: 'legal-receptionist',
    label: 'Legal receptionist',
    metaTitle: 'Virtual Receptionist for Lawyers — Australian Firms',
    metaDescription:
      'A virtual legal receptionist for Australian law firms: intake taken properly, conflict details captured, urgent matters escalated, no advice given at the desk.',
    headline: {
      lead: 'A law firm loses the enquiry',
      accent: 'in the ninety seconds nobody answers.',
    },
    lead: 'Legal enquiries do not wait. A person with a deadline, a dispute or a settlement date rings three firms in an afternoon and instructs the one that picked up.',
    answer:
      'A virtual legal receptionist answers your firm line in your firm name, takes the enquiry properly — parties, matter type, dates, how they found you — and routes it by rules you set. What it never does is give advice, quote a fee or tell a caller whether they have a case. That boundary is the point of the service.',
    sections: [
      {
        heading: 'Why is intake the work, not the message?',
        body: [
          'A message that says "Peter rang about a property matter" is worth almost nothing by the time you read it. The firms that convert enquiries are the ones that capture the matter type, the other side, the critical date and the referral source while the caller is still on the line.',
          "The intake fields are yours. A conveyancing practice wants the settlement date and the address; a family practice wants the other party's name so a conflict check can run before anyone calls back. We build the form around what your practice areas actually need, and the desk fills it in every time rather than when it occurs to someone.",
        ],
      },
      {
        heading: 'Who runs the conflict check?',
        body: [
          'The receptionist takes the names of the parties and flags the enquiry for your conflict check. It does not run the check, clear the matter or tell the caller you can act — a desk is not in a position to do any of that, and a firm that lets one try has a problem that no amount of call volume makes up for.',
          'Where a caller names someone your file notes already flag, the enquiry is escalated rather than booked. You set that list; the desk reads it.',
        ],
      },
      {
        heading: 'What will the desk never say?',
        body: [
          "No advice, no opinion on prospects, no fee quoted, no estimate of how long something takes, and no comment on another firm's conduct. A caller who pushes gets the same answer every time: a solicitor will come back to them, and here is when.",
          'This is written into the script before the desk opens and it is the thing we check in quality review. The risk of an untrained person answering a legal question is not a small one, and it is the single reason most firms have not outsourced their phones before.',
        ],
      },
      {
        heading: 'What happens to the calls that arrive after hours?',
        body: [
          "Family matters, bail, tenancy and anything with a court date tomorrow do not arrive between nine and five. For most firms the choice has been a partner's mobile or a voicemail box, and both have obvious costs.",
          'An escalation rule sits between them: most after-hours callers get their enquiry taken properly and a call-back time, and the narrow set you define — the matter types and the words that signal real urgency — reach the solicitor on call. You write the list of what qualifies.',
        ],
      },
      {
        heading: 'Where does the company sit?',
        body: [
          'Universal Virtual Support is an Australian-registered company with terms governed by Queensland law. Desks are staffed offshore and the work is delivered remotely, and agents are native in English. There is no branch, and no claim of one.',
          'Client confidentiality, data handling and retention are set out on the privacy page. Where your practice carries stricter obligations, those go in the contract before the desk takes a call.',
        ],
      },
    ],
    faq: [
      {
        q: 'Will the receptionist give legal advice?',
        a: 'No, and the script is written to make that impossible rather than merely discouraged. The desk takes the enquiry, captures the detail and books the call-back. A caller who presses for an opinion is told a solicitor will come back to them. We check this in quality review because it is the risk that matters most.',
      },
      {
        q: 'Can you run a conflict check?',
        a: 'No. The desk captures the names of the parties and flags the enquiry so your firm can run the check. It will not clear a matter or tell a caller you can act. Where a caller names someone on a list you have given us, the enquiry is escalated instead of booked.',
      },
      {
        q: 'What gets taken on a first call?',
        a: 'Whatever your practice areas need — typically matter type, the parties, the critical date, how the caller found you and the best time to reach them. The fields are yours to set. A conveyancing enquiry and a family law enquiry need different things, so they get different forms.',
      },
      {
        q: 'Do you cover after hours and weekends?',
        a: 'Yes, as a separate shift with its own escalation rules. Most after-hours enquiries are taken and booked for the next working day; the matter types you nominate as urgent reach the solicitor on call. You define which ones qualify rather than leaving it to the desk to judge.',
      },
      {
        q: 'Are the receptionists in Australia?',
        a: 'No. The company is Australian-registered and the contract sits under Queensland law, but the desks are staffed offshore. Agents answer in your firm name and are native in English. We do not claim an Australian location for the desk.',
      },
    ],
    related: [
      { href: '/answering/legal', label: 'Answering service for law firms' },
      {
        href: '/australia/virtual-receptionist',
        label: 'Virtual receptionist in Australia',
      },
      { href: '/operations/after-hours-answering', label: 'After-hours and weekend cover' },
    ],
  },
];

export const australiaTopicSlugs = australiaTopics.map((t) => t.slug);

export function australiaTopic(slug) {
  return australiaTopics.find((t) => t.slug === slug);
}
