/**
 * NICHE TAXONOMY — who the work is actually for.
 *
 * This file exists because the old site had a failure mode worth naming: it
 * listed twelve industries on one page and nine services on another, and never
 * connected them. A visitor running a roofing company could read every word of
 * the AI Voice Agents page without once being told it was built for someone
 * like them.
 *
 * So a niche here is a *business type*, not a sector. "Healthcare" is a sector
 * and tells a reader nothing. "Multi-site clinics and telehealth groups running
 * their own front desk" is a business type, and either describes the reader or
 * does not.
 *
 * THE TEST every entry has to pass
 *   Swap the niche name for a different one. If the `pressure` and `signals`
 *   still read fine, they are filler and have to be rewritten. Nothing generic
 *   survives in this file.
 *
 * SHAPE
 *   slug        URL segment; also the join key used by `builtFor` on services.
 *   label       Short display name.
 *   who         The business type in one line — specific enough to self-select.
 *   pressure    The operational pressure that creates demand. Not a benefit.
 *   signals     Observable triggers. If a reader recognises two, they need us.
 *   constraint  The thing that must be designed around, not worked around.
 *   services    Service slugs that genuinely fit. Short lists only.
 *   operations  Operations slugs that genuinely fit.
 *   accent      Palette key from globals.css.
 */

const nicheEntries = [
  {
    slug: 'home-services',
    metaTitle: 'Answering Service for Contractors & Home Services',
    metaDescription:
      'After-hours answering, dispatch and booking support for HVAC, plumbing, roofing and electrical companies. Calls answered at the hour the job is won.',
    label: 'Home services',
    accent: 'ember',
    who: 'HVAC, plumbing, roofing, electrical, pest and restoration companies running dispatch off a phone line.',
    pressure:
      'Demand arrives as an emergency, at the worst hour, and goes to whoever picks up first. A missed call is not a delayed sale — it is a sale that closed with a competitor before the voicemail finished recording.',
    signals: [
      'Calls after 6pm go to voicemail and are returned the next morning',
      'The office manager is also the dispatcher, the scheduler and the receptionist',
      'Nobody can say how many calls came in last Tuesday, let alone how many were answered',
      'Storm weeks produce four times the call volume and the same number of people',
    ],
    constraint:
      'Booking has to respect real technician availability and real drive time. An agent that books two jobs an hour apart across town has created a problem, not solved one.',
    services: ['ai-voice-agents', 'google-ads', 'seo', 'website-development'],
    operations: [
      'after-hours-answering',
      'answering-service',
      'voice-calls',
      'order-taking',
    ],
    /* Trade-level pages. Each one is written around what counts as an emergency
       in that trade, which is the only thing that stops three near-identical
       pages. See content/trades.js. */
    tradePages: ['hvac', 'plumbing', 'electrical'],
  },
  {
    slug: 'ecommerce',
    metaTitle: 'E-commerce Customer Service Outsourcing',
    metaDescription:
      'Staffed chat, email and order support for DTC brands and marketplace sellers, scaled for peak weeks and worked inside the helpdesk and store platform you run.',
    label: 'E-commerce & DTC',
    accent: 'magenta',
    who: 'Direct-to-consumer brands, subscription boxes and marketplace sellers shipping physical product.',
    pressure:
      'Support volume is not proportional to revenue — it is proportional to shipping incidents, and those spike exactly when revenue does. Q4 doubles orders and triples tickets.',
    signals: [
      '"Where is my order" is the majority of every support queue',
      'Ad spend scales but contribution margin does not follow',
      'Refund and return handling is manual and inconsistent between agents',
      'Peak season is covered by temporary staff who are trained in November',
    ],
    constraint:
      'Anything touching an order must read live from the commerce platform. A support answer based on a stale export is worse than no answer, because the customer acts on it.',
    services: ['meta-ads', 'google-ads', 'seo', 'ai-agents', 'website-development'],
    operations: ['live-chat-support', 'email-support', 'order-taking'],
  },
  {
    slug: 'healthcare',
    metaTitle: 'Medical Answering Service & Clinic Front Desk',
    metaDescription:
      'Trained agents answering patient calls, booking appointments and covering front-desk overflow for clinics, dental practices and specialty groups.',
    label: 'Healthcare & clinics',
    accent: 'teal',
    who: 'Multi-site clinics, dental and specialty practices, and telehealth groups running their own front desk.',
    pressure:
      'The front desk is simultaneously the phone line, the scheduler, the intake team and the billing chase. Every minute on hold is a patient who books somewhere else, and every no-show is an hour of clinician time billed to nobody.',
    signals: [
      'Reception is on the phone while patients wait at the desk',
      'No-show rate sits above ten percent and nobody owns reducing it',
      'Intake forms are completed on paper and typed in twice',
      'Recall and follow-up campaigns are run when someone finds the time',
    ],
    constraint:
      'Patient data has a boundary it cannot cross, and every automated action needs an audit trail. Where data cannot leave your infrastructure, the system runs inside it — that is an architecture decision made on day one, not a setting toggled later.',
    services: ['ai-voice-agents', 'ai-agents', 'website-development', 'seo'],
    operations: ['answering-service', 'after-hours-answering', 'voice-calls', 'data-entry'],
  },
  {
    slug: 'logistics',
    metaTitle: 'Logistics Back Office & Customer Support',
    metaDescription:
      'Track and trace calls, load entry, carrier follow-up and document handling for freight brokers, 3PLs and last-mile carriers, across the hours freight moves.',
    label: 'Logistics & freight',
    accent: 'slate',
    who: 'Freight brokers, 3PL operators, last-mile carriers and warehousing companies.',
    pressure:
      'Margin lives in the gap between quoted and actual, and that gap is closed by people making phone calls. Check calls, load updates and rate confirmations are high-volume, low-judgement work that still occupies experienced staff.',
    signals: [
      'Dispatchers spend the morning on status check calls',
      'Rate confirmations and BOLs are re-keyed from PDF into the TMS',
      'Track-and-trace requests come in by phone and email at all hours',
      'Carrier onboarding paperwork takes days because someone has to read it',
    ],
    constraint:
      'The TMS is the system of record and it is usually old. Integration happens on its terms — file drops, EDI, an API written a decade ago — and the design has to accept that rather than assume a modern endpoint.',
    services: ['ai-agents', 'ai-development', 'website-development'],
    operations: ['voice-calls', 'data-entry', 'email-support', 'b2b-sales'],
  },
  {
    slug: 'real-estate',
    metaTitle: 'Real Estate Virtual Assistant & Call Answering',
    metaDescription:
      'Virtual assistants and live call answering for brokerages, property managers and proptech platforms: enquiries qualified, viewings booked, follow-up done.',
    label: 'Real estate & property',
    accent: 'amber',
    who: 'Brokerages, property management firms and proptech platforms handling inbound enquiry at volume.',
    pressure:
      'Lead value decays in minutes. A portal enquiry answered in five minutes converts several times better than the same enquiry answered in an hour — and agents are, by definition, out showing property when enquiries land.',
    signals: [
      'Portal leads sit unactioned until the end of a viewing',
      'Maintenance requests arrive by phone, text and email with no single queue',
      'Tenant screening documents are collected and checked by hand',
      'Listing content is written once, badly, and never revisited',
    ],
    constraint:
      'Qualification cannot become gatekeeping. An agent that filters too hard loses the buyer who was worth the call, so the escalation rule matters more than the qualification rule.',
    services: ['ai-voice-agents', 'google-ads', 'meta-ads', 'website-development', 'seo'],
    operations: [
      'virtual-assistant',
      'answering-service',
      'voice-calls',
      'live-chat-support',
    ],
  },
  {
    slug: 'fintech',
    metaTitle: 'KYC, AML & Support Desks for Fintech Companies',
    metaDescription:
      'Trained reviewers on verification, onboarding and alert queues, plus staffed customer support, worked to an SLA with every decision recorded and auditable.',
    label: 'Fintech, neobanks & web3',
    accent: 'cyan',
    who: 'Fintechs, neobanks, payment platforms and web3 companies growing faster than their compliance function can hire.',
    pressure:
      'Growth and compliance scale on different curves. Sign-ups can multiply in a quarter; a trained KYC reviewer takes months to bring up and cannot be hired on the day a campaign lands. Meanwhile every new market adds a regulator, and the onboarding queue that used to take an hour becomes the reason users churn before they ever fund an account.',
    signals: [
      'Onboarding backlog grows during exactly the weeks acquisition is working',
      'Verification SLA is measured in days and quoted to users in minutes',
      'Alert review is done by whoever on the ops team is free that afternoon',
      'A new market launch is blocked on headcount rather than on product',
      'Nobody can reconstruct, for a regulator, why a specific account was cleared',
    ],
    constraint:
      'Every decision has to be reconstructable months later — who reviewed it, against which policy version, on what evidence. Data residency is fixed by jurisdiction rather than chosen, and the audit trail is not a reporting feature added afterwards; it is the shape of the system from the first day.',
    services: ['ai-development', 'ai-agents', 'website-development', 'seo'],
    operations: [
      'kyc-onboarding',
      'transaction-monitoring',
      'live-chat-support',
      'email-support',
      'data-entry',
    ],

    /**
     * THE VENDOR-DUE-DILIGENCE BLOCK.
     *
     * ## Why this is written as contract terms and not as a compliance badge
     *
     * The obvious move on a fintech page is "ACPR compliant" or "GDPR
     * compliant". Both are meaningless and both are actively damaging.
     *
     * ACPR authorises banks, payment institutions and insurers. It does not
     * authorise their vendors, so no BPO can be "ACPR compliant" — the phrase
     * is a category error, in the same way an accounting firm cannot be "SEC
     * compliant". GDPR has no general certificate either; "GDPR compliant" is a
     * self-assessed adjective. An operations lead at a supervised firm reads
     * both as evidence that the vendor does not understand the regime, which is
     * the opposite of what the line was written to achieve.
     *
     * And on this site specifically it would break commitment 06 — every figure
     * we publish is one we can evidence — which is the strongest thing we have.
     *
     * So this block describes what a supervised client can actually verify: the
     * contractual position, the processing locations, and the clauses their own
     * regulator requires them to hold with any ICT third party. Terms are
     * checkable. Badges are not.
     *
     * ## The two placeholders are deliberate
     *
     * Processing location and certification status are facts only the operator
     * can supply, and both change what may honestly be written. They use the
     * same `[TOKEN]` mechanism as the legal pages: they render visibly, and
     * `verify:content` fails a production build while either remains. This copy
     * cannot reach a live site by being forgotten.
     *
     * ## Not legal advice
     *
     * These are contract and privacy statements. They need review by a
     * qualified EU data-protection adviser before publication — particularly
     * the transfer wording — and the underlying documents have to exist before
     * the claims are true.
     */
    dueDiligence: {
      headline: { lead: 'What a regulated client', accent: 'actually needs from us.' },
      intro:
        'We are not a regulated entity and we do not hold your licence — your obligations under supervision stay yours. Our job is to be a vendor you can put in your outsourcing register without a fight.',
      points: [
        {
          title: 'Processor, not controller',
          body: 'We handle personal data under Article 28 as your processor, on your DPA and your documented instructions. Sub-processors are listed and disclosed before they are used, never after.',
        },
        {
          title: 'Where your data sits',
          body: 'Agents work inside your systems under role-based access scoped to the queue they are on — we do not export customer records to ours, so there is no shadow copy of your data for anyone to ask about. Personal data is processed from Pakistan and Australia. Neither holds an EU adequacy decision, so those transfers rest on Standard Contractual Clauses with a transfer impact assessment on file. We would rather you heard that from us on this page than found it in week three of a questionnaire, and we share both documents during due diligence rather than after signature.',
        },
        {
          title: 'Terms that survive an audit',
          body: 'Audit and access rights for you and for your regulator, notice before any sub-outsourcing, breach notification without undue delay, and a written exit plan — the clauses the EBA outsourcing guidelines and DORA Article 30 require you to hold with any ICT third party.',
        },
        {
          title: 'Reconstructable decisions',
          body: 'Every onboarding approval, escalation and alert disposition is recorded against the policy version it was made under, with the evidence the reviewer actually saw. The disposition is always a person’s.',
        },
      ],
      notYet: {
        title: 'What we do not have yet',
        body: 'We do not hold ISO 27001 or SOC 2, and we will not dress up something adjacent to look like one. If a certificate is a hard requirement for this engagement, say so on the first call and we will tell you honestly whether to wait for us or go elsewhere. Otherwise we will show you our controls, our access logs and our sub-processor list instead — and tell you plainly which lines of your questionnaire we cannot answer.',
      },
      note: 'This describes contractual position, not certification. No vendor can be “ACPR compliant” — that supervision applies to you, not to us — and there is no general GDPR certificate to hold. Ask us for the documents; they are the only thing worth checking.',
    },
  },
  {
    slug: 'financial-services',
    metaTitle: 'Financial Services Back Office & Support Desks',
    metaDescription:
      'Document processing, client servicing and regulated back-office work for lenders, brokers, accountants and advisers, with an audit trail behind every action.',
    label: 'Financial services',
    accent: 'deep',
    who: 'Established lenders, insurance brokers, accounting practices and wealth advisers handling regulated client work. (Building a fintech or neobank? That is a different set of pressures — see fintech.)',
    pressure:
      'Every client interaction is a compliance artefact, and the document handling that surrounds it is enormous. Applications, statements, KYC packs and claims all arrive as unstructured files that a qualified person currently reads.',
    signals: [
      'Document review is the bottleneck between enquiry and decision',
      'The same figures are keyed into three systems',
      'Audit preparation means reconstructing what happened from email',
      'Renewal and chase campaigns depend on someone remembering',
    ],
    constraint:
      'Approximately right is the same as wrong. Every extracted figure needs a confidence score and a review threshold, and every decision needs a lineage a regulator can follow.',
    services: ['ai-development', 'ai-agents', 'website-development', 'google-ads'],
    operations: ['data-entry', 'email-support', 'voice-calls'],
  },
  {
    slug: 'legal',
    metaTitle: 'Legal Answering Service & Law Firm Intake',
    metaDescription:
      'After-hours answering and trained intake for personal injury, immigration, family and conveyancing firms. Every enquiry captured before it calls elsewhere.',
    label: 'Legal practices',
    accent: 'clay',
    who: 'Personal injury, immigration, family and conveyancing firms with high inbound enquiry volume.',
    pressure:
      'Intake is the whole business and it is done by whoever is free. A qualified case that reaches voicemail is worth nothing, and an unqualified case that reaches an attorney costs an hour.',
    signals: [
      'Intake calls are answered by paralegals between other work',
      'Case qualification criteria live in one senior person’s head',
      'Client document collection takes weeks of chasing',
      'Marketing spend is unattributed to matter type',
    ],
    constraint:
      'An intake system may collect and route, never advise. The line between qualification and legal advice has to be drawn in the prompt, enforced in the tooling, and visible in the transcript.',
    services: ['ai-voice-agents', 'google-ads', 'seo', 'website-development'],
    operations: ['after-hours-answering', 'answering-service', 'voice-calls', 'data-entry'],
  },
  {
    slug: 'saas',
    metaTitle: 'SaaS Customer Support Outsourcing for Platforms',
    metaDescription:
      'Tier one and tier two support for software and API businesses: chat, email and ticket queues worked to your SLA by agents who can read a log and file a bug.',
    label: 'B2B SaaS & platforms',
    accent: 'iris',
    who: 'Software companies, API businesses and platform operators supporting technical customers.',
    pressure:
      'Support quality is a retention input, not a cost line — but the volume is repetitive and the people qualified to answer it are the people you need building. Tier-one questions consume engineering attention.',
    signals: [
      'Engineers are in the support rotation and resent it',
      'The docs answer the question, and customers still ask it',
      'Onboarding depends on a founder-led call that does not scale',
      'Churn shows up in the dashboard before anyone spoke to the account',
    ],
    constraint:
      'Technical answers must be grounded in current docs and current API behaviour. A confidently wrong answer about an endpoint costs more trust than a slow one.',
    services: ['ai-agents', 'ai-development', 'website-development', 'seo'],
    operations: ['live-chat-support', 'email-support', 'b2b-sales'],
  },
  {
    slug: 'hospitality',
    metaTitle: 'Hotel & Hospitality Reservations Answering',
    metaDescription:
      'Live answering and reservation handling for independent hotels, restaurant groups and tour operators, so direct bookings are taken, not lost to voicemail.',
    label: 'Hospitality & travel',
    accent: 'ember',
    who: 'Independent hotels, restaurant groups, tour operators and venue businesses taking direct bookings.',
    pressure:
      'Every booking taken through an aggregator costs commission, and every booking missed on the phone goes to one. The direct channel is the margin, and the direct channel is a phone nobody has time to answer during service.',
    signals: [
      'The phone rings through dinner service and is answered when convenient',
      'Aggregator commission is the largest controllable cost line',
      'Group and event enquiries take days to quote',
      'Reviews are answered sporadically or not at all',
    ],
    constraint:
      'Availability must be live against the PMS or booking system. Taking a reservation for a room that is gone is worse than missing the call.',
    services: ['ai-voice-agents', 'meta-ads', 'seo', 'website-development'],
    operations: ['answering-service', 'voice-calls', 'order-taking', 'limo-dispatching'],
  },
  {
    slug: 'education',
    metaTitle: 'Admissions & Student Enquiry Support Desks',
    metaDescription:
      'Staffed enquiry, admissions and student support desks for course providers, tutoring companies and EdTech platforms, across the hours applicants actually ask.',
    label: 'Education & training',
    accent: 'violet',
    who: 'Online course providers, tutoring companies, training institutes and EdTech platforms.',
    pressure:
      'Enrolment is seasonal and enquiry-driven. The window between interest and enrolment is short, the questions are the same fifty questions, and the admissions team is three people in September and three people in June.',
    signals: [
      'Admissions enquiries spike tenfold in enrolment season',
      'The same eligibility and fee questions are answered daily',
      'Applicant documents are verified manually',
      'Drop-off between enquiry and application is unmeasured',
    ],
    constraint:
      'Eligibility and fee answers must come from current policy, versioned. A wrong answer about entry requirements is a complaint, sometimes a refund.',
    services: ['ai-agents', 'meta-ads', 'google-ads', 'website-development', 'seo'],
    operations: ['live-chat-support', 'email-support', 'data-entry'],
  },
  {
    slug: 'automotive',
    metaTitle: 'Dealership Answering Service & BDC Support',
    metaDescription:
      'Call answering, appointment booking and follow-up for dealership groups, service centres and fleet operators, so a booking is never lost to a ringing phone.',
    label: 'Automotive',
    accent: 'azure',
    who: 'Dealership groups, independent service centres, parts distributors and fleet operators.',
    pressure:
      'Service bays are a fixed capacity sold by the hour, and they are filled by phone. An unbooked bay is revenue that cannot be recovered later, and the service advisor booking it is also the person handing over keys.',
    signals: [
      'Service booking runs through one phone line during peak hours',
      'Parts availability questions interrupt counter staff constantly',
      'Follow-up on quoted-but-not-booked work does not happen',
      'Lead response on used stock enquiries takes hours',
    ],
    constraint:
      'Bay capacity, technician skill and parts availability are three separate constraints on one booking. A system that models only the calendar will book work that cannot be done.',
    services: ['ai-voice-agents', 'google-ads', 'meta-ads', 'website-development'],
    operations: ['answering-service', 'voice-calls', 'order-taking', 'b2b-sales'],
  },
  {
    slug: 'manufacturing',
    metaTitle: 'Manufacturing Order Processing & Back Office',
    metaDescription:
      'Order capture, quote follow-up and trade account support for manufacturers, wholesalers and distributors, worked inside your own ERP, not a separate tool.',
    label: 'Manufacturing & distribution',
    accent: 'moss',
    who: 'Industrial manufacturers, wholesalers and distributors selling into trade accounts.',
    pressure:
      'Orders arrive as emailed purchase orders, phoned-in part numbers and spreadsheets, and every one of them is typed into an ERP by a person. The error rate is small and the cost of each error is not.',
    signals: [
      'Purchase orders arrive by email as PDF and are re-keyed',
      'Quote turnaround is measured in days because it needs a specialist',
      'Stock and lead-time questions occupy inside sales all day',
      'Reorder patterns are visible in the data and acted on by nobody',
    ],
    constraint:
      'Part numbers are unforgiving. Extraction needs validation against the real catalogue and a human gate on anything below confidence, because a transposed digit ships the wrong item to a production line.',
    services: ['ai-development', 'ai-agents', 'website-development', 'seo'],
    operations: ['data-entry', 'order-taking', 'b2b-sales', 'email-support'],
  },
  {
    slug: 'limo-chauffeur',
    metaTitle: 'Limo & Chauffeur Dispatch and Booking Support',
    metaDescription:
      'Outsourced dispatch, booking and after-hours cover for limousine, chauffeur and airport transfer companies, run inside your own system and under your name.',
    label: 'Limo & chauffeur',
    accent: 'amber',
    who: 'Limousine, executive chauffeur and airport transfer companies running pre-booked, high-value journeys.',
    pressure:
      'The client has paid for certainty, and certainty is produced at the dispatch desk at four in the morning. The owner usually covers that desk personally, which is why the business stops growing at the number of hours one person can stay awake.',
    signals: [
      'The owner is still the night dispatcher',
      'Flight delays are discovered by the chauffeur at arrivals',
      'Overnight booking enquiries are answered the next morning, if at all',
      'Event weekends double the jobs and the same two people run the desk',
    ],
    constraint:
      'Dispatch has to happen inside the operator’s own booking platform and under the operator’s name. A second system that has to be reconciled — or a passenger who can tell the call was outsourced — costs more than it saves.',
    services: ['ai-voice-agents', 'website-development', 'seo', 'google-ads'],
    operations: ['limo-dispatching', 'after-hours-answering', 'voice-calls'],
  },
  {
    slug: 'taxi-private-hire',
    metaTitle: 'Taxi & Private Hire Dispatch and Controller Support',
    metaDescription:
      'Outsourced controllers for cab and private-hire fleets: bookings answered, jobs allocated and drivers kept moving across the hours you cannot staff.',
    label: 'Taxi & private hire',
    accent: 'azure',
    who: 'Taxi, cab and private-hire operators running a control room for on-demand and pre-booked work.',
    pressure:
      'Demand arrives in bursts — the last train, closing time, the first flights, a wet Friday — and the control room is staffed for the average. Every minute the phones queue, passengers book whoever answers first and drivers sit idle in the wrong part of town.',
    signals: [
      'Calls queue during exactly the peaks that pay the most',
      'Night controllers are hard to hire and impossible to cover at short notice',
      'Drivers ring the office for help while the office is answering passengers',
      'Nobody can say how many bookings were lost last weekend',
    ],
    constraint:
      'The dispatch system is the control room. Controllers have to work the live board in that system with real driver positions — a desk working from a copy of the jobs will allocate cars that are already busy.',
    services: ['ai-voice-agents', 'mobile-app-development', 'google-ads', 'seo'],
    operations: ['taxi-dispatch', 'after-hours-answering', 'voice-calls'],
  },
];

/**
 * DISPLAY ORDER — the sequence every menu, grid and index renders in.
 *
 * Kept as an explicit list rather than as the physical order of the objects
 * above, for one reason: commercial priority changes and the definitions do
 * not. Reordering this array reorders the header dropdown, the industries hub,
 * the homepage grid, the footer column and the sitemap at once, and nobody has
 * to move a forty-line object to do it.
 *
 * The header splits this list into two balanced columns, so the first
 * half reads down the left and the rest down the right.
 *
 * Anything not listed falls to the end in its original order — a new niche is
 * never dropped, it just is not prioritised until someone says so.
 */
export const DISPLAY_ORDER = [
  'fintech',
  'logistics',
  'limo-chauffeur',
  'taxi-private-hire',
  'real-estate',
  'healthcare',
  'financial-services',
  'hospitality',
  'automotive',
  'ecommerce',
  'saas',
  'home-services',
  'legal',
  'education',
  'manufacturing',
];

export const niches = [...nicheEntries].sort((a, b) => {
  const ai = DISPLAY_ORDER.indexOf(a.slug);
  const bi = DISPLAY_ORDER.indexOf(b.slug);
  return (ai === -1 ? Infinity : ai) - (bi === -1 ? Infinity : bi);
});

/** Slugs named in DISPLAY_ORDER that no longer exist. Checked by verify:content. */
export function orphanedOrderSlugs() {
  const known = new Set(nicheEntries.map((n) => n.slug));
  return DISPLAY_ORDER.filter((slug) => !known.has(slug));
}

/** Lookup by slug. Used by service pages to resolve their `builtFor` joins. */
export const nicheBySlug = Object.fromEntries(niches.map((n) => [n.slug, n]));

export const nicheSlugs = niches.map((n) => n.slug);

/**
 * Reverse index: which niches claim a given service. Lets a service page render
 * its audience without that list being maintained in two places.
 */
export function nichesForService(serviceSlug) {
  return niches.filter((n) => n.services.includes(serviceSlug));
}

export function nichesForOperation(operationSlug) {
  return niches.filter((n) => n.operations.includes(operationSlug));
}

/**
 * Unresolved `[TOKEN]` markers inside a niche's due-diligence block.
 *
 * The legal pages already have their own scanner. This one exists because the
 * due-diligence copy makes contractual statements — where data is processed,
 * which certifications are held — and those are exactly the sentences that must
 * never reach production half-written. Same gate, same production failure.
 */
export function nichePlaceholders() {
  const found = [];
  for (const niche of niches) {
    const dd = niche.dueDiligence;
    if (!dd) continue;
    const fields = [
      ['intro', dd.intro],
      ['note', dd.note],
      ...(dd.points ?? []).map((p) => [p.title, p.body]),
      ...(dd.notYet ? [[dd.notYet.title, dd.notYet.body]] : []),
    ];
    for (const [heading, text] of fields) {
      if (typeof text !== 'string') continue;
      for (const match of text.matchAll(/\[([A-Z_]+)\]/g)) {
        found.push({ page: `industries/${niche.slug}`, heading, token: match[1] });
      }
    }
  }
  return found;
}
