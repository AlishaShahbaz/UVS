/**
 * NICHE TAXONOMY, who the work is actually for.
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

import { nicheFaqs } from './niche-faqs.js';

const nicheEntries = [
  {
    slug: 'home-services',
    metaTitle: 'Answering Service for Contractors & Home Services',
    metaDescription:
      'After-hours answering, dispatch and booking support for HVAC, plumbing, roofing and electrical companies. Calls answered at the hour the job is won or lost.',
    label: 'Home services',
    accent: 'ember',
    answer:
      'We run your phone when the vans are out and after you close: calls answered, emergencies triaged by a rule you wrote, jobs booked into your own diary and the rest waiting in a morning report. The missed call stops being the thing that loses the job.',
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
      {
        slug: 'after-hours-answering',
        note: 'The seven in the evening no-heat call that decides whether the job is yours or the next company’s.',
      },
      {
        slug: 'answering-service',
        note: 'Every call answered while the office manager is dispatching, scheduling and quoting at once.',
      },
      {
        slug: 'voice-calls',
        note: 'Storm weeks arrive as four times the calls and the same number of people.',
      },
      {
        slug: 'order-taking',
        note: 'Jobs booked against real technician availability and real drive time, not into an empty slot.',
      },
    ],
    /* Trade-level pages. Each one is written around what counts as an emergency
       in that trade, which is the only thing that stops three near-identical
       pages. See content/trades.js. */
    tradePages: ['hvac', 'plumbing', 'electrical', 'roofing', 'construction'],
  },
  {
    slug: 'ecommerce',
    metaTitle: 'E-commerce Customer Service & Support Outsourcing',
    metaDescription:
      'Staffed chat, email and order support for DTC brands and marketplace sellers, scaled for peak weeks and worked inside the helpdesk and store platform you run.',
    label: 'E-commerce & DTC',
    accent: 'magenta',
    answer:
      'We run the support queues a DTC brand lives or dies by: live chat, email and order taking, handled in your own helpdesk and to your own tone. Response times hold through a launch or a peak season without you hiring for a spike that ends in January.',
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
    operations: [
      {
        slug: 'live-chat-support',
        note: 'The pre-purchase question answered in the minute it is asked, while the basket is still open.',
      },
      {
        slug: 'email-support',
        note: 'Peak-week backlogs worked down overnight so the morning does not start two days behind.',
      },
      {
        slug: 'order-taking',
        note: 'Where is my order, changed address, wrong size: handled against the store, not a spreadsheet.',
      },
    ],
  },
  {
    slug: 'healthcare',
    metaTitle: 'Medical Answering Service & Clinic Front Desk',
    metaDescription:
      'Trained agents answering patient calls, booking appointments and covering front-desk overflow for clinics, dental practices, specialty and telehealth groups.',
    label: 'Healthcare & clinics',
    accent: 'teal',
    answer:
      'We run your front desk when it cannot pick up: patient calls answered and booked, urgent ones routed by your own protocol, and everything logged for the morning. Nobody at the desk gives clinical advice, and the boundary is written down before a single call is taken.',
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
      'Patient data has a boundary it cannot cross, and every automated action needs an audit trail. Where data cannot leave your infrastructure, the system runs inside it, that is an architecture decision made on day one, not a setting toggled later.',
    services: ['ai-voice-agents', 'ai-agents', 'website-development', 'seo'],
    operations: [
      {
        slug: 'answering-service',
        note: 'Patient calls answered while reception is checking somebody in at the desk.',
      },
      {
        slug: 'after-hours-answering',
        note: 'Evening and weekend calls sorted by your rules, urgent ones escalated and the rest booked.',
      },
      {
        slug: 'voice-calls',
        note: 'Recall campaigns, appointment reminders and the Monday morning queue that never clears.',
      },
      {
        slug: 'data-entry',
        note: 'Referrals, forms and records keyed into your system with an audit trail behind each entry.',
      },
    ],
    tradePages: ['medical', 'dental', 'chiropractic'],
  },
  {
    slug: 'logistics',
    metaTitle: 'Logistics Back Office & Customer Support Desks',
    metaDescription:
      'Track and trace calls, load entry, carrier follow-up and document handling for freight brokers, 3PLs and last-mile carriers, across the hours freight moves.',
    label: 'Logistics & freight',
    accent: 'slate',
    answer:
      'We staff the desks a freight business runs on: the phone, the email inbox, the data entry behind every load, and outbound to shippers. Work happens in your own TMS under your own reference numbers, so nothing has to be reconciled afterwards.',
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
    operations: [
      {
        slug: 'voice-calls',
        note: 'Track-and-trace calls taken off the dispatchers who should be moving freight.',
      },
      {
        slug: 'data-entry',
        note: 'Load entry, proof-of-delivery capture and carrier paperwork worked while your lanes are quiet.',
      },
      {
        slug: 'email-support',
        note: 'Rate requests and status chasers answered to a target rather than whenever somebody reaches the inbox.',
      },
      {
        slug: 'b2b-sales',
        note: 'Shipper follow-up and carrier onboarding kept moving between the loads that pay today.',
      },
    ],
  },
  {
    slug: 'real-estate',
    metaTitle: 'Real Estate Virtual Assistant & Call Answering',
    metaDescription:
      'Virtual assistants and live call answering for brokerages, property managers and proptech platforms: enquiries qualified, viewings booked, follow-up done.',
    label: 'Real estate & property',
    accent: 'amber',
    answer:
      'We take the inbound a property business cannot answer at volume: enquiry calls, chat, email and the viewing bookings that follow. Leads are qualified against the rules you set and land in your CRM, so the agents spend their day on the ones worth their time.',
    who: 'Brokerages, property management firms and proptech platforms handling inbound enquiry at volume.',
    pressure:
      'Lead value decays in minutes. A portal enquiry answered in five minutes converts several times better than the same enquiry answered in an hour, and agents are, by definition, out showing property when enquiries land.',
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
      {
        slug: 'virtual-assistant',
        note: 'Listing admin, viewing diaries and landlord paperwork handled while agents are out of the office.',
      },
      {
        slug: 'answering-service',
        note: 'Enquiries answered on the first ring — an applicant who rings three agencies books with whoever picks up.',
      },
      {
        slug: 'voice-calls',
        note: 'Viewing confirmations, chase calls and the maintenance line that rings all weekend.',
      },
      {
        slug: 'live-chat-support',
        note: 'Portal and website enquiries qualified before they land in an inbox nobody is watching.',
      },
    ],
    tradePages: ['real-estate', 'property-management'],
  },
  {
    slug: 'fintech',
    metaTitle: 'KYC, AML & Support Desks for Fintech Companies',
    metaDescription:
      'Trained reviewers on verification, onboarding and alert queues, plus staffed customer support, worked to an SLA with every decision recorded and auditable.',
    label: 'Fintech, neobanks & web3',
    accent: 'cyan',
    answer:
      'We run the compliance-adjacent queues a fintech cannot staff fast enough: KYC onboarding, transaction monitoring review, live chat and email. The desks sit inside your own tooling and follow your written policy, so the decisions stay yours and only the volume moves.',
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
      'Every decision has to be reconstructable months later, who reviewed it, against which policy version, on what evidence. Data residency is fixed by jurisdiction rather than chosen, and the audit trail is not a reporting feature added afterwards; it is the shape of the system from the first day.',
    services: ['ai-development', 'ai-agents', 'website-development', 'seo'],
    operations: [
      {
        slug: 'kyc-onboarding',
        note: 'Verification queues worked to an SLA, so a funded account is not waiting two days on a document check.',
      },
      {
        slug: 'transaction-monitoring',
        note: 'Alert review and account investigations worked with the reasoning recorded, not only the outcome.',
      },
      {
        slug: 'live-chat-support',
        note: 'In-app chat for users who are mid-transaction and will not wait for an email reply.',
      },
      {
        slug: 'email-support',
        note: 'Ticket queues held to a first-response target through the growth weeks that break them.',
      },
      {
        slug: 'data-entry',
        note: 'Document checks and the manual steps that sit behind an automated product.',
      },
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
     * we publish is one we can evidence, which is the strongest thing we have.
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
     * the transfer wording, and the underlying documents have to exist before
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
        body: 'We do not hold ISO 27001 or SOC 2, and we will not dress up something adjacent to look like one. If a certificate is a hard requirement for this engagement, say so on the first call and we will tell you honestly whether to wait for us or go elsewhere. Otherwise we will show you our controls, our access logs and our sub-processor list instead, and tell you plainly which lines of your questionnaire we cannot answer.',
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
    answer:
      'We take the administrative load off regulated client work: data entry, document handling, inbox cover and client calls. The desks work to your procedures inside your own systems, and anything that needs a qualified opinion is routed to you rather than answered.',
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
    operations: [
      {
        slug: 'data-entry',
        note: 'Client files, forms and regulated paperwork keyed with an audit trail behind every entry.',
      },
      {
        slug: 'email-support',
        note: 'Client servicing queues answered to a standard your compliance team can evidence.',
      },
      {
        slug: 'voice-calls',
        note: 'The enquiry line, renewal calls and the chase work advisers never get to.',
      },
    ],
  },
  {
    slug: 'legal',
    metaTitle: 'Legal Answering Service & Law Firm Intake Desk',
    metaDescription:
      'After-hours answering and trained intake for personal injury, immigration, family and conveyancing firms. Every enquiry captured before it calls elsewhere.',
    label: 'Legal practices',
    accent: 'clay',
    answer:
      "We take your firm's inbound enquiries properly: the matter type, the parties, the critical date and how they found you, captured while the caller is still on the line. No advice is given and no fee is quoted at the desk, and urgent matters reach the solicitor on call.",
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
    tradePages: ['legal'],
    services: ['ai-voice-agents', 'google-ads', 'seo', 'website-development'],
    operations: [
      {
        slug: 'after-hours-answering',
        note: 'The enquiry at nine in the evening that will call the next firm if nobody answers.',
      },
      {
        slug: 'answering-service',
        note: 'Calls answered in your firm’s name while fee earners are in court or with a client.',
      },
      {
        slug: 'voice-calls',
        note: 'Client updates, chase calls and the switchboard work that pulls paralegals off matters.',
      },
      {
        slug: 'data-entry',
        note: 'Matter files, forms and bundles prepared with the detail a file review will look for.',
      },
    ],
  },
  {
    slug: 'saas',
    metaTitle: 'SaaS Customer Support Outsourcing for Platforms',
    metaDescription:
      'Tier one and tier two support for software and API businesses: chat, email and ticket queues worked to your SLA by agents who can read a log and file a bug.',
    label: 'B2B SaaS & platforms',
    accent: 'iris',
    answer:
      'We staff technical support queues properly: live chat and email handled by named agents briefed on your product and your stack, with a written escalation line to your engineers. Your own team stops being interrupted by the questions your documentation already answers, and keeps shipping.',
    who: 'Software companies, API businesses and platform operators supporting technical customers.',
    pressure:
      'Support quality is a retention input, not a cost line, but the volume is repetitive and the people qualified to answer it are the people you need building. Tier-one questions consume engineering attention.',
    signals: [
      'Engineers are in the support rotation and resent it',
      'The docs answer the question, and customers still ask it',
      'Onboarding depends on a founder-led call that does not scale',
      'Churn shows up in the dashboard before anyone spoke to the account',
    ],
    constraint:
      'Technical answers must be grounded in current docs and current API behaviour. A confidently wrong answer about an endpoint costs more trust than a slow one.',
    services: ['ai-agents', 'ai-development', 'website-development', 'seo'],
    operations: [
      {
        slug: 'live-chat-support',
        note: 'Tier one chat handled by agents who can read a log before escalating to your engineers.',
      },
      {
        slug: 'email-support',
        note: 'Ticket queues worked to your SLA, including the weekend backlog that greets Monday.',
      },
      {
        slug: 'b2b-sales',
        note: 'Trial follow-up and demo booking done on the day the trial starts, not the week after.',
      },
    ],
  },
  {
    slug: 'hospitality',
    metaTitle: 'Hotel & Hospitality Reservations Answering Desk',
    metaDescription:
      'Live answering and reservation handling for independent hotels, restaurant groups and tour operators, so direct bookings are taken, not lost to voicemail.',
    label: 'Hospitality & travel',
    accent: 'ember',
    answer:
      "We take the bookings and enquiries your team cannot reach during service: calls answered in your venue's name, reservations entered in your own system, and orders taken accurately at the times you are busiest. Direct bookings stop leaking to the platforms that charge you for them.",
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
    operations: [
      {
        slug: 'answering-service',
        note: 'The direct booking call answered instead of lost to the aggregator the guest tries next.',
      },
      {
        slug: 'voice-calls',
        note: 'Reservation changes, late arrivals and the group enquiry that lands after the office closes.',
      },
      {
        slug: 'order-taking',
        note: 'Table, room and event bookings written into your system rather than a notepad behind the desk.',
      },
      {
        slug: 'limo-dispatching',
        note: 'Guest transfers arranged and tracked, so the car is there before the guest is.',
      },
    ],
  },
  {
    slug: 'education',
    metaTitle: 'Admissions, Enrolment & Student Enquiry Desks',
    metaDescription:
      'Staffed enquiry, admissions and student support desks for course providers, tutoring companies and EdTech platforms, across the hours applicants actually ask.',
    label: 'Education & training',
    accent: 'violet',
    answer:
      'We cover the enquiry and support load around a teaching business: live chat, email and the data entry behind enrolments. The desks hold through the intake peaks that make hiring impossible to plan, and quiet down again without a redundancy conversation.',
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
    operations: [
      {
        slug: 'live-chat-support',
        note: 'Course enquiries answered during the evenings and weekends applicants actually browse.',
      },
      {
        slug: 'email-support',
        note: 'Admissions and student queues answered to a standard through intake season.',
      },
      {
        slug: 'data-entry',
        note: 'Applications, enrolments and records processed through the weeks they arrive together.',
      },
    ],
  },
  {
    slug: 'automotive',
    metaTitle: 'Dealership Answering Service & BDC Support Desks',
    metaDescription:
      'Call answering, appointment booking and follow-up for dealership groups, service centres and fleet operators, so a booking is never lost to a ringing phone.',
    label: 'Automotive',
    accent: 'azure',
    answer:
      'We answer the service line when the workshop cannot: bookings taken, parts enquiries handled, and outbound follow-up on quotes that went quiet. Everything lands in your own DMS, so the service advisers walk in to a diary that is already filled rather than a voicemail box.',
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
    operations: [
      {
        slug: 'answering-service',
        note: 'Service bookings answered while the advisers are on the ramp with a customer.',
      },
      {
        slug: 'voice-calls',
        note: 'Service reminders, parts enquiries and the callback nobody in the workshop has time for.',
      },
      {
        slug: 'order-taking',
        note: 'Parts and service orders captured against live availability rather than promised blind.',
      },
      {
        slug: 'b2b-sales',
        note: 'Fleet and trade account follow-up worked as a process rather than when the diary allows.',
      },
    ],
  },
  {
    slug: 'manufacturing',
    metaTitle: 'Manufacturing Order Processing & Back Office',
    metaDescription:
      'Order capture, quote follow-up and trade account support for manufacturers, wholesalers and distributors, worked inside your own ERP, not a separate tool.',
    label: 'Manufacturing & distribution',
    accent: 'moss',
    answer:
      "We run the order desk and the admin behind it: trade orders taken accurately, data entered into your own ERP, inbox cover and outbound to accounts that have gone quiet. The people who know the product stop spending their day typing other people's purchase orders.",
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
    operations: [
      {
        slug: 'data-entry',
        note: 'Purchase orders, specifications and trade paperwork keyed into your ERP rather than a parallel sheet.',
      },
      {
        slug: 'order-taking',
        note: 'Trade orders captured against live stock and written where production can see them.',
      },
      {
        slug: 'b2b-sales',
        note: 'Quote follow-up and dormant account work done between the orders that arrive by themselves.',
      },
      {
        slug: 'email-support',
        note: 'Distributor and trade enquiries answered to a target rather than when the office is quiet.',
      },
    ],
  },
  {
    slug: 'limo-chauffeur',
    metaTitle: 'Limo & Chauffeur Dispatch and Booking Support',
    metaDescription:
      'Outsourced dispatch, booking and after-hours cover for limousine, chauffeur and airport transfer companies, run inside your own system and under your name.',
    label: 'Limo & chauffeur',
    accent: 'amber',
    answer:
      'We run your dispatch desk inside your own booking platform and under your own name: bookings taken, chauffeurs allocated, flight times watched and the overnight enquiries answered. The owner stops being the four-in-the-morning dispatcher, and the passenger never hears a difference.',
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
    operations: [
      {
        slug: 'limo-dispatching',
        note: 'Bookings taken, chauffeurs allocated and flight times watched inside your own system.',
      },
      {
        slug: 'after-hours-answering',
        note: 'The two in the morning airport change that decides whether the account stays with you.',
      },
      {
        slug: 'voice-calls',
        note: 'Corporate account calls and repeat bookings handled without a driver answering mid-journey.',
      },
    ],
  },
  {
    slug: 'taxi-private-hire',
    metaTitle: 'Taxi & Private Hire Dispatch and Controller Support',
    metaDescription:
      'Outsourced controllers for cab and private-hire fleets: bookings answered, jobs allocated and drivers kept moving across the peak hours you cannot fully staff.',
    label: 'Taxi & private hire',
    accent: 'azure',
    answer:
      'We run your control room alongside your own team or instead of the night shift: on-demand and pre-booked jobs taken, drivers allocated in your own dispatch system, and the calls that used to ring out at two in the morning answered by a person.',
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
    operations: [
      {
        slug: 'taxi-dispatch',
        note: 'Jobs allocated and drivers kept moving through the hours your control room is thinnest.',
      },
      {
        slug: 'after-hours-answering',
        note: 'Friday and Saturday night overflow, when the phone rings faster than one controller can answer.',
      },
      {
        slug: 'voice-calls',
        note: 'Account work, pre-bookings and the complaint call that needs a person rather than an app.',
      },
    ],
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

export const niches = [...nicheEntries]
  .map((niche) => ({ ...niche, faq: nicheFaqs[niche.slug] ?? [] }))
  .sort((a, b) => {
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
 * due-diligence copy makes contractual statements, where data is processed,
 * which certifications are held, and those are exactly the sentences that must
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
