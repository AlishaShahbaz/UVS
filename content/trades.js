/**
 * VERTICAL ANSWERING PAGES.
 *
 * Three pages, one template, and a hard rule: swap the trade name between any
 * two of them and both have to stop making sense. That is the test Google
 * applies to scaled content, and the reason most "answering service for
 * [trade]" pages on the internet rank for nothing — they are the same page
 * with the noun replaced.
 *
 * What makes these three genuinely different is the triage, because the
 * definition of an emergency is different in each trade:
 *   HVAC       — no heat or no cooling, and the season decides the volume.
 *   Plumbing   — water that is still moving, and whether the stop tap is off.
 *   Electrical — a safety call first and a service call second.
 *
 * The commercial shape differs too. For HVAC and plumbing the money is in the
 * emergency. For an electrician the emergency protects the reputation, and the
 * money is in the panel upgrade, rewire or EV charger quote that comes in at
 * two in the afternoon while they are inside a live board and cannot pick up.
 *
 * Nothing here claims an integration, a response time or a price. Where a
 * number would have helped, it was left out rather than sourced from a
 * competitor's marketing page.
 */

export const trades = [
  {
    slug: 'hvac',
    label: 'HVAC',
    metaTitle: 'HVAC Answering Service — After Hours & Peak Season',
    metaDescription:
      'An answering service for HVAC contractors: no-heat and no-AC calls triaged on your rules, the on-call tech reached, and routine work booked instead of lost.',
    headline: {
      lead: 'A no-heat call at nine on a January night',
      accent: 'is not a message. It is a job.',
    },
    intro:
      'Heating and cooling demand does not arrive evenly. It arrives on the first cold night of the year, in the first week over thirty-five degrees, and at the hours when the office is closed and the caller is uncomfortable enough to keep dialling until somebody picks up.',
    forWhom:
      'Residential and light commercial HVAC companies running an on-call rotation, usually between two and twenty trucks, where the office manager is also the dispatcher and the scheduler.',
    triageTitle: 'What counts as an HVAC emergency?',
    triageLead:
      'You write the rule, we follow it. Most HVAC desks end up sorting calls into three piles that look roughly like this:',
    triage: [
      {
        label: 'Out tonight',
        body: 'No heat with a vulnerable occupant, no cooling in extreme heat, a gas smell, or water coming out of the air handler. These reach the on-call technician while the caller is still on the line, or immediately after.',
      },
      {
        label: 'First thing tomorrow',
        body: 'A system running badly but running, an intermittent fault, a unit short-cycling. Booked into the first available slot and written up with enough detail that the technician does not arrive blind.',
      },
      {
        label: 'Business hours',
        body: 'Maintenance plan renewals, filter questions, quotes for replacement systems, and the caller who wants to talk about a heat pump. Captured properly and left for the office.',
      },
    ],
    flowTitle: 'How does the call run?',
    flow: [
      'Answer in your company name, with the greeting you supply.',
      'Confirm the address is inside your service area before anything else, so an out-of-area caller is not sent a technician.',
      'Take the fault in the caller’s own words — no heat, no cool, no airflow, noise, smell — without troubleshooting it on the phone. Diagnosis is the technician’s job and the only thing phone diagnosis produces is an argument on arrival.',
      'Ask the questions on your intake sheet: equipment type if the caller knows it, whether the system is under a maintenance plan, how long the fault has been there.',
      'Apply your escalation rule. Where the call qualifies, the on-call technician is reached by the route you chose, and the caller is told what happens next and when.',
      'Everything else is booked or written up in the system you already use, so the morning starts with jobs rather than with a voicemail list.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'Peak weeks stop being a staffing problem',
        body: 'The first cold snap triples the calls and your headcount does not move. A desk absorbs the spike without you hiring for a week you cannot predict.',
      },
      {
        label: 'The on-call rotation gets quieter, not louder',
        body: 'Technicians are woken for calls that meet your rule, not for every caller who used the word emergency. Filtering is the point.',
      },
      {
        label: 'Maintenance plan members are treated as members',
        body: 'If your rule says plan holders get priority, the desk knows that at the moment the call lands rather than the next morning.',
      },
    ],
    faq: [
      {
        q: 'Will the agent try to diagnose the fault over the phone?',
        a: 'No. Phone diagnosis is how a technician arrives to a customer who has already been told what is wrong and what it should cost. Agents capture symptoms in the caller’s own words and leave the diagnosis to the person who opens the unit.',
      },
      {
        q: 'How does the on-call technician get the call?',
        a: 'By whatever route you set: a patched call, an SMS, a push into your scheduling system, or a cascade that tries the second name if the first does not answer within the window you define. The failed-attempt path matters more than the first one, and it is written down before the desk goes live.',
      },
      {
        q: 'Can you book into our scheduling system?',
        a: 'Agents work in the system you already use rather than keeping a separate list, so the job is where your technicians look for it. Which system you run is part of the setup conversation, not something we ask you to change.',
      },
      {
        q: 'What happens to a call from outside our service area?',
        a: 'It is checked first and handled the way you choose — a polite decline, a referral, or a message if you want to see it. Nobody is sent a truck for an address you do not cover.',
      },
      {
        q: 'Do we have to use this all day, or only after hours?',
        a: 'Either. Most HVAC companies start with evenings, weekends and holidays, then add daytime overflow for the hours when the office phone is already engaged. Starting after hours is the cheaper way to find out whether the calls are worth the cover.',
      },
    ],
    related: ['after-hours-answering', 'answering-service', 'order-taking'],
  },
  {
    slug: 'plumbing',
    label: 'Plumbing',
    metaTitle: 'Plumber Answering Service — Emergency Call Triage',
    metaDescription:
      'An answering service for plumbers: active-water calls split from routine work, the stop tap question asked first, and the on-call plumber reached fast.',
    headline: {
      lead: 'The question that sorts a plumbing call',
      accent: 'is whether the water is still moving.',
    },
    intro:
      'A plumbing emergency is measured by damage per minute. The caller with a burst pipe is standing in it, and the longer the phone rings the more of the house is affected, which is why that caller rarely leaves a voicemail and rarely calls back.',
    forWhom:
      'Plumbing and drainage companies taking emergency work, from a one-van operation to a multi-crew shop with a rota, including those covering commercial contracts with a response obligation.',
    triageTitle: 'What counts as a plumbing emergency?',
    triageLead:
      'Water is the test, not the word emergency. These are the categories most plumbing desks are given:',
    triage: [
      {
        label: 'Active water',
        body: 'A burst pipe, an overflowing cylinder, a leak coming through a ceiling. The first question is whether the stop tap is off, because that answer changes the urgency more than anything else the caller says.',
      },
      {
        label: 'Loss of an essential service',
        body: 'No water in the property, no hot water in winter, a blocked only toilet, or a sewer backup. Not dramatic, but not something a household can wait two days for.',
      },
      {
        label: 'Routine',
        body: 'A dripping tap, a slow drain, a quote for a bathroom, a boiler service. Booked into the diary and left there.',
      },
    ],
    flowTitle: 'How does the call run?',
    flow: [
      'Answer in your company name and confirm the address is one you cover.',
      'Establish whether water is still escaping, and whether the caller has found and closed the stop tap. If they have not, they are talked through finding it before anything else, that is a safety and damage question, not a sales one.',
      'Record what the caller can see rather than what they think the cause is: where the water is coming from, how long it has been going, which floor, whether there is a ceiling involved.',
      'Apply your escalation rule and reach the on-call plumber by the route you set, with the detail they need to decide whether to get out of bed, not a name and the word leak.',
      'Routine calls are booked, and quote enquiries are captured with enough information that the callback is a conversation rather than a second interview.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'Freeze weeks are covered',
        body: 'A hard frost produces a week of burst-pipe calls arriving together. A desk takes them in parallel instead of one at a time while the rest go to voicemail.',
      },
      {
        label: 'The on-call plumber gets a usable message',
        body: 'Address, access, what is leaking, whether the water is off, and the callback number — enough to judge the job before driving to it.',
      },
      {
        label: 'Quote enquiries stop leaking',
        body: 'The bathroom refit enquiry that arrives at seven in the evening is worth more than most emergencies, and it is the one that most often goes unanswered.',
      },
    ],
    faq: [
      {
        q: 'Who decides what counts as an emergency?',
        a: 'You do, in writing, before the desk goes live. Most plumbing rules come down to active water, loss of an essential service, and active property damage, but a commercial contract with a response obligation changes the list, and so does a landlord client with out-of-hours duties.',
      },
      {
        q: 'Will the agent tell the caller to turn the water off?',
        a: 'Yes, where that is your instruction, and it usually is. Closing the stop tap is the single thing a caller can do to stop the damage clock, and an agent who does not ask about it has taken a message rather than handled a call.',
      },
      {
        q: 'Can you take payment or card details for a call-out fee?',
        a: 'Card details are not something we ask callers to read out. Where a deposit or call-out fee is part of your process, the caller is sent to your own payment link or handled by your office, and the desk records that it was done.',
      },
      {
        q: 'What about a caller who says it is an emergency and it is not?',
        a: 'They are treated politely and sorted by your rule, not by the word they used. The log shows what was said and how it was classified, so if the rule is sorting wrongly you can see it and change it.',
      },
      {
        q: 'Do you cover overflow during the day as well?',
        a: 'Yes. For many plumbing companies the daytime second call is the one that is lost, because the office is already on the phone to a customer. Overflow cover catches that without changing your number.',
      },
    ],
    related: ['after-hours-answering', 'answering-service', 'virtual-receptionist'],
  },
  {
    slug: 'electrical',
    label: 'Electrical',
    metaTitle: 'Electrician Answering Service — Safety-First Triage',
    metaDescription:
      'An answering service for electricians: hazard calls escalated on the rules you set, and panel, rewire and EV enquiries captured while you are on the tools.',
    headline: {
      lead: 'An electrician cannot answer the phone',
      accent: 'with both hands inside a live board.',
    },
    intro:
      'Electrical calls split in an unusual way. The urgent ones are a safety matter before they are a job, and the profitable ones — a panel upgrade, a rewire, an EV charger installation — arrive in the middle of the afternoon while the electrician is on a ladder and cannot pick up.',
    forWhom:
      'Electrical contractors doing domestic and small commercial work, including those on call for landlords, letting agents or facilities contracts.',
    triageTitle: 'What counts as an electrical emergency?',
    triageLead:
      'The first sort is safety, not scheduling. A desk working an electrical line is given a short list of words that stop the normal script:',
    triage: [
      {
        label: 'Stop the script',
        body: 'Burning smell, smoke, sparking, a hot socket or switch, a shock from an appliance or fitting. The caller is given your safety instruction — usually to stop using the circuit and isolate it at the board if it is safe to do so — before any booking question is asked.',
      },
      {
        label: 'Urgent but not dangerous',
        body: 'A total loss of power, a circuit that will not reset, no lighting in an occupied property, a failed supply to a tenanted flat. Escalated by your rule, with the detail the on-call electrician needs.',
      },
      {
        label: 'Work worth quoting',
        body: 'Consumer unit upgrades, rewires, EV charger installations, EICR reports, extra circuits for an extension. These are the calls that pay for the cover, and they arrive during the working day.',
      },
    ],
    flowTitle: 'How does the call run?',
    flow: [
      'Answer in your company name, confirm the address is inside your area, and listen for the words on your stop list before running the normal questions.',
      'Where a hazard is described, deliver your safety instruction first and record the caller’s own words rather than a summary. "It smells like burning plastic near the kitchen socket" is evidence; "electrical fault" is not.',
      'Capture what an electrician actually needs: which circuits are affected, what the board is doing, whether the RCD has tripped and whether it resets, the property type and the access arrangement.',
      'Escalate hazard calls by the route you set, and tell the caller what will happen and roughly when.',
      'For quote work, take the job properly — property age, what the customer wants, whether there is a deadline such as a sale or an inspection — so the callback can be priced rather than restarted.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'The daytime quote call gets answered',
        body: 'The enquiry that is worth four figures arrives while you are working. Missing it costs more than missing an evening fault call, and it is the one most electricians miss.',
      },
      {
        label: 'Storm days do not collapse the line',
        body: 'A storm produces a wave of outage calls in a few hours. They are answered in parallel, sorted into supply faults and property faults, and your own work is not buried under them.',
      },
      {
        label: 'Hazard calls have a record',
        body: 'What the caller described, what instruction they were given, when it was escalated and to whom. For a trade with liability attached to the advice, that log matters.',
      },
    ],
    faq: [
      {
        q: 'Are your agents qualified to give electrical safety advice?',
        a: 'No, and they do not improvise any. Agents read the instruction you have written for hazard calls — typically to stop using the circuit and isolate at the board if it is safe — and escalate. Anything beyond that script is left to a qualified electrician.',
      },
      {
        q: 'How do you separate a supply fault from a problem in the property?',
        a: 'By the questions on your intake sheet: whether neighbours are affected, whether the board is tripped, whether the RCD resets. The desk is not diagnosing — it is collecting the answers that let you decide whether the job is yours or the network operator’s.',
      },
      {
        q: 'Can you handle landlord and letting agent calls differently?',
        a: 'Yes. Where a contract carries a response obligation, those callers are identified at the start and routed by a separate rule, with the clock recorded.',
      },
      {
        q: 'What do you do with EICR and compliance enquiries?',
        a: 'They are captured as quote work with the detail that decides the price — property size, number of circuits, whether a report is needed by a deadline — and booked or passed to you by your rule.',
      },
      {
        q: 'Can the desk cover only the hours we are on site?',
        a: 'Yes. Daytime overflow is the common starting point for electrical contractors, which is the reverse of what HVAC and plumbing companies usually need, because your missed calls cluster during working hours rather than after them.',
      },
    ],
    related: ['answering-service', 'after-hours-answering', 'virtual-receptionist'],
  },
  {
    slug: 'roofing',
    label: 'Roofing',
    metaTitle: 'Roofing Answering Service — Storm Weeks Covered',
    metaDescription:
      'An answering service for roofers: leak calls separated from quote enquiries, storm surges absorbed, and inspections booked while you are still up on a roof.',
    headline: {
      lead: 'A roof leak is a water emergency',
      accent: 'that happens to be on a roof.',
    },
    intro:
      'Roofing demand does not arrive steadily. It arrives with the weather — a storm passes through on Tuesday night and Wednesday brings a week of calls in a single morning, from people whose ceilings are already marked.',
    forWhom:
      'Roofing contractors doing repair and replacement work, including storm and insurance work, where the owner is usually on a roof and the phone is in a van.',
    triageTitle: 'What counts as a roofing emergency?',
    triageLead:
      'Water inside the building is the line. Everything else is a job with a date on it:',
    triage: [
      {
        label: 'Water coming in now',
        body: 'An active leak into a room, a ceiling that is bulging or staining while the caller watches, or a section of roof that has come off. These are sorted by your rule and escalated, usually with a temporary-cover question attached.',
      },
      {
        label: 'Damage, but dry inside',
        body: 'Missing tiles or slates, a dislodged ridge, a blocked or broken gutter, flashing lifted by wind. Booked for inspection, with the detail that tells you whether it needs a ladder or a scaffold.',
      },
      {
        label: 'Quote work',
        body: 'Full replacements, flat roof renewals, insurance claims and surveys. The slowest calls and the largest invoices, and the ones most often lost because nobody answered during a working day.',
      },
    ],
    flowTitle: 'How does the call run?',
    flow: [
      'Answer in your company name and confirm the property is inside your area.',
      'Establish whether water is entering the building right now, and whether the caller can safely contain it. That single answer decides which pile the call goes in.',
      'Take what the caller can see from the ground, which part of the roof, what came off, whether there is scaffolding already up, how old the roof is if they know.',
      'Record the property type and height, because a bungalow and a three-storey terrace are different jobs before anyone quotes.',
      'Ask whether an insurance claim is involved, so the paperwork conversation starts on the first call rather than the third.',
      'Escalate by your rule or book the inspection, and leave the job written up where your team already looks for work.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'Storm days get answered',
        body: 'The morning after a storm produces more calls in two hours than a normal week. Those calls are answered in parallel instead of landing in a voicemail box that fills up.',
      },
      {
        label: 'Quote enquiries stop going to whoever picks up',
        body: 'A full roof is a five-figure job that often goes to the first company that answers the phone. Being on a roof is not a reason to lose it.',
      },
      {
        label: 'Insurance work arrives with its facts attached',
        body: 'Claim reference, insurer, date of damage and whether a loss adjuster has been out — captured on the first call, not reconstructed later.',
      },
    ],
    faq: [
      {
        q: 'Can you tell the difference between a real leak and a blocked gutter?',
        a: 'Agents do not diagnose roofs. They ask the questions on your intake sheet and record the answers, and your rule decides what happens. In practice the sorting question is whether water is entering the building, which a caller can answer without knowing anything about roofing.',
      },
      {
        q: 'What happens during a storm when calls arrive together?',
        a: 'They are answered in parallel rather than queued behind one person. Every call is logged with the time it came in, so when you work through the list the order reflects who called first and how bad it was.',
      },
      {
        q: 'Do you book inspections directly into our diary?',
        a: 'Where you want that, yes — agents work in the system you already use. Some roofing companies prefer every job to come back as a message so the owner sets the route for the day. Both are normal and it is decided before the desk goes live.',
      },
      {
        q: 'Can agents give a price over the phone?',
        a: 'No, unless you supply a published price list and tell us to read from it. Roofing prices depend on access, pitch and what is under the covering, and a number given on the phone becomes an argument on the scaffold.',
      },
      {
        q: 'We only want cover for storm weeks. Is that possible?',
        a: 'Yes. Some roofing companies run the desk permanently, others switch it on when the forecast turns. Seasonal and on-demand cover are both workable, though a desk that runs continuously knows your rules better by the time the weather arrives.',
      },
    ],
    related: ['after-hours-answering', 'answering-service', 'order-taking'],
  },
  {
    slug: 'construction',
    label: 'Construction',
    metaTitle: 'Construction Answering Service — Bids & Site Calls',
    metaDescription:
      'An answering service for builders: tender and quote enquiries qualified, site and supplier calls handled, and nothing missed while you are out on the site.',
    headline: {
      lead: 'The call worth six figures',
      accent: 'arrives while you are on site.',
    },
    intro:
      'Construction is the trade where the emergency is not the problem. The problem is that the calls that matter — a tender invitation, an architect with a project, a client ready to start — all arrive between eight and five, which is exactly when the phone is in a pocket on a noisy site.',
    forWhom:
      'Main contractors, builders, fit-out and specialist trade firms where the person who wins work is also the person running the site.',
    triageTitle: 'What does a construction desk sort?',
    triageLead:
      'The sorting here is commercial rather than urgent. Most construction desks run three lanes:',
    triage: [
      {
        label: 'New work',
        body: 'Tender invitations, architects, developers, and clients with a project. These are qualified properly — scope, location, timescale, whether drawings exist, whether planning is in place — and reach you as something you can price rather than a name and a number.',
      },
      {
        label: 'Live job traffic',
        body: 'Suppliers confirming deliveries, subcontractors chasing information, clients asking when the plasterer is coming. Handled against the job record so the site manager is not fielding them from a scaffold.',
      },
      {
        label: 'Everything else',
        body: 'Recruitment calls, sales calls and the ones that are not worth your afternoon. Filtered out, logged, and not passed on.',
      },
    ],
    flowTitle: 'How does the call run?',
    flow: [
      'Answer in your company name, and identify quickly whether this is new work, a live job, or neither.',
      'For new work, run your qualification questions: type of project, location, approximate value or size, when it starts, who else is involved, and whether there are drawings or a specification already.',
      'For live job calls, take the job reference and the question, and route by your rule — some go to the site manager, most do not need to.',
      'Capture the caller’s preferred callback window, because a developer who cannot reach you twice will call the next contractor.',
      'Write it up where your team already works, so the enquiry is in the pipeline rather than in somebody’s phone.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'Tender invitations stop being missed',
        body: 'An invitation to price has a deadline on it. Missing the call can mean missing the window entirely, and the next invitation may not come.',
      },
      {
        label: 'The site manager stops being a switchboard',
        body: 'Supplier and subcontractor calls are absorbed before they reach the person who is meant to be running the work.',
      },
      {
        label: 'Enquiries arrive priced-ready',
        body: 'Scope, location, value band and timescale captured on the first call, so the callback is a conversation about the job rather than about the basics.',
      },
    ],
    faq: [
      {
        q: 'Can your agents qualify a construction enquiry properly?',
        a: 'They work from your qualification sheet, not from judgement. You decide the questions — project type, value band, location, start date, procurement route — and the agent asks all of them in order. The skill is in asking consistently, which is what gets lost when a site manager answers between deliveries.',
      },
      {
        q: 'Do you answer during the day or only after hours?',
        a: 'Mostly during the day, which is the opposite of what plumbing and HVAC companies need. Construction calls cluster inside working hours, and that is exactly when nobody is free to answer them.',
      },
      {
        q: 'What about calls from our own subcontractors?',
        a: 'They are handled against the job record by your rule. Many firms want them taken, logged and batched rather than put through, so the site manager deals with ten messages at a sensible point in the day instead of ten interruptions.',
      },
      {
        q: 'Will you filter out sales and recruitment calls?',
        a: 'Yes, and that is often the first thing clients notice. They are logged so you can see what was blocked, and never put through unless your rule says otherwise.',
      },
      {
        q: 'Can you handle calls for more than one trading name?',
        a: 'Yes. Agents answer in whichever company name the number belongs to, with a separate greeting and separate rules for each. Groups running a main contractor and a specialist arm usually do exactly this.',
      },
    ],
    related: ['answering-service', 'b2b-sales', 'virtual-receptionist'],
  },
  {
    slug: 'real-estate',
    label: 'Real estate and property management',
    metaTitle: 'Real Estate Answering Service for Busy Agents',
    metaDescription:
      'An answering service for estate agents and property managers: viewing enquiries answered first, and out-of-hours tenant repairs triaged by your own rules.',
    headline: {
      lead: 'Two phone lines, one number:',
      accent: 'the buyer, and the tenant with a leak.',
    },
    intro:
      'Property is unusual because the same number carries two completely different calls. One is an applicant who is ringing three agencies and will register with whoever answers. The other is a tenant at eleven at night with water coming through a light fitting, and a landlord obligation attached to the answer.',
    forWhom:
      'Sales and lettings agencies, property managers and block managers, including those carrying out-of-hours obligations for landlords or freeholders.',
    triageTitle: 'How do the two lines get sorted?',
    triageLead:
      'The first question is which business the call belongs to, because the rules after that are different:',
    triage: [
      {
        label: 'Tenant emergency',
        body: 'Water entering a property, no heating or hot water in winter, no power, a failed lock or anything affecting security. Handled by your out-of-hours protocol, with the contractor or on-call manager reached by the route you set and the time recorded.',
      },
      {
        label: 'Tenant routine',
        body: 'A dripping tap, a broken appliance, a repair chase. Logged against the property and the tenancy, and left for the office rather than waking anybody.',
      },
      {
        label: 'New business',
        body: 'Viewing requests, valuation enquiries, applicants and landlords looking for an agent. Speed decides these. A viewing booked at eight in the evening is a viewing your competitor did not get.',
      },
    ],
    flowTitle: 'How does the call run?',
    flow: [
      'Answer in your agency name, and establish immediately whether the caller is a tenant, an applicant, a landlord or a contractor.',
      'For a tenant, take the property address and the tenancy reference if they have it, then work your emergency definition — is there water, heat, power or security involved.',
      'Where it qualifies, follow your out-of-hours protocol exactly: the named contractor, the on-call manager, or the escalation list in order, with each attempt recorded.',
      'For an applicant, book the viewing or register the enquiry while they are still on the phone, with budget, area and timescale captured.',
      'Everything is written into your system against the right property, so the morning starts with a diary rather than a voicemail list.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'The evening applicant becomes a viewing',
        body: 'Most property searching happens after work. An agency that answers at seven in the evening is registering the applicants the nine-to-five agencies hear about the next day.',
      },
      {
        label: 'Out-of-hours obligations have a record',
        body: 'What the tenant reported, when, who was contacted and when they answered. If a landlord or a complaint asks later, the log answers instead of memory.',
      },
      {
        label: 'Negotiators stop fielding maintenance calls',
        body: 'The people paid to let and sell property stop spending their afternoons on repair chases, which is the most common quiet drain in an agency.',
      },
    ],
    faq: [
      {
        q: 'Can you follow our out-of-hours repair protocol exactly?',
        a: 'That is the main thing this desk does. You supply the definition of an emergency, the contractor list and the escalation order, and the agent follows it and records each step. Where a block or a landlord has its own protocol, that one is used for those properties.',
      },
      {
        q: 'Do you contact our contractors directly?',
        a: 'Where you want that, yes — many managers prefer the contractor called straight away for genuine emergencies, with the manager informed rather than woken. Where you want every call to come to you first, it does.',
      },
      {
        q: 'Can agents book viewings into our diary?',
        a: 'Yes, against your availability rather than into an empty slot. Which properties can be booked without a confirmation step is something you set.',
      },
      {
        q: 'How do you handle a tenant who calls something an emergency when it is not?',
        a: 'Politely, and by your definition rather than theirs. The call is logged with what was described, so if your definition is sorting wrongly you can see it in the log and change it rather than discovering it through a complaint.',
      },
      {
        q: 'We manage blocks as well as lets. Can the rules differ?',
        a: 'Yes. Block management calls — communal failures, lifts, door entry, leaks between flats — usually need a different list and a different urgency rule, and they can run as a separate protocol on the same line.',
      },
    ],
    related: ['virtual-assistant', 'answering-service', 'after-hours-answering'],
  },
  {
    slug: 'medical',
    label: 'Medical',
    metaTitle: 'Medical Office Answering Service for Clinics',
    metaDescription:
      'A medical office and clinic answering service: patient calls answered and booked, urgent ones routed by your protocol, and no clinical advice given at the desk.',
    headline: {
      lead: 'The one thing a medical desk must never do',
      accent: 'is give an opinion.',
    },
    intro:
      'A medical answering service is defined by its boundary rather than its script. Agents take calls, book appointments and follow a practice protocol, and they do not assess symptoms, advise, or decide how serious anything is. Everything else is built around holding that line.',
    forWhom:
      'GP surgeries, clinics, specialty practices and telehealth groups running their own front desk, including those with an on-call clinician out of hours. Dental practices run a different protocol and have their own desk.',
    triageTitle: 'What will the desk do, and what will it not?',
    triageLead: 'The split is simple and it is not negotiable:',
    triage: [
      {
        label: 'Routed by protocol',
        body: 'A caller describing something on your urgent list is routed the way you have written it — to the on-call clinician, to your out-of-hours provider, or told to use the emergency number. The agent reads your words; they do not judge the symptom.',
      },
      {
        label: 'Handled by the desk',
        body: 'Appointment booking, rescheduling and cancellations, recall calls, repeat-prescription requests passed to your process, directions, opening times and account questions.',
      },
      {
        label: 'Never',
        body: 'Clinical advice, symptom assessment, reassurance about whether something can wait, or any sentence that could be read as triage. If a call goes beyond the protocol, it goes to a clinician.',
      },
    ],
    flowTitle: 'How does the call run?',
    flow: [
      'Answer in the practice name with the greeting you supply.',
      'Identify the patient against your system, and confirm the detail your practice uses for that.',
      'Listen for anything on your urgent list. Where it appears, stop the booking conversation and follow the protocol you have written, word for word.',
      'Otherwise, book, move or cancel the appointment in your own system, respecting the rules that govern which clinician and which appointment type.',
      'Record the call against the patient record the way your practice requires, so the morning list and the notes agree.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'Reception stops choosing between the desk and the phone',
        body: 'The person in front of you and the person ringing both get answered, instead of one of them waiting.',
      },
      {
        label: 'The cancellation gets refilled',
        body: 'A cancellation taken at eight in the evening can be offered to somebody on the waiting list before the clinic opens, which is the difference between a lost slot and a used one.',
      },
      {
        label: 'Out-of-hours routing is consistent',
        body: 'The protocol is followed the same way at three in the morning as at three in the afternoon, and each routing decision is logged.',
      },
    ],
    faq: [
      {
        q: 'Will your agents ever advise a patient?',
        a: 'No. That is the boundary this desk is built around. Agents follow a written protocol and route anything on your urgent list to a clinician or to the number you nominate. They do not assess, reassure or judge urgency, and the script is written so they are never asked to.',
      },
      {
        q: 'Is the service HIPAA compliant?',
        a: 'Compliance is an arrangement, not a badge. What matters is what data the desk touches, where it is stored, what the agreement says and what is logged, and that is written down and signed before the desk goes live rather than claimed on a web page. Practices outside the United States have their own equivalent, and the same applies.',
      },
      {
        q: 'Can you book into our practice management system?',
        a: 'Agents work in the system your practice already uses, with access limited to what the role needs. Which appointment types can be booked without a clinician confirming is a rule you set.',
      },
      {
        q: 'What about repeat prescription requests?',
        a: 'They are taken and passed into your own process. The desk does not make a decision about a prescription and does not chase one.',
      },
      {
        q: 'What happens to a call that arrives mid-clinic?',
        a: 'It is answered rather than queued. Reception cannot be with the patient at the desk and on the phone at the same time, and the call that waits is usually the one trying to book. Dental practices run a different protocol again, which is why they have their own desk.',
      },
    ],
    related: ['answering-service', 'after-hours-answering', 'virtual-receptionist'],
  },
  {
    slug: 'property-management',
    label: 'Property management',
    metaTitle: 'Property Management Answering & Maintenance Line',
    metaDescription:
      'An answering service for property managers: tenant maintenance calls triaged on your own rules, emergencies escalated, and every call logged as a work order.',
    headline: {
      lead: 'A tenant with no heat at ten at night',
      accent: 'is not a message for Monday morning.',
    },
    intro:
      'Property management is the only service business where the customer has your number because they live in the building. Maintenance calls do not respect office hours, and the manager who answers them at eleven at night is the same person opening viewings at nine.',
    forWhom:
      'Residential, HMO and mixed-portfolio property managers, letting agents and build-to-rent operators whose tenants call one number for everything.',
    triageTitle: 'What counts as an emergency in a let property?',
    triageLead: 'Habitability and damage are the line, and your rule draws it:',
    triage: [
      {
        label: 'Contractor tonight',
        body: 'Water escaping, no heating or hot water in cold weather, no power, a gas smell, a door or window that will not secure, or a vulnerable tenant with no facilities. These go to your on-call contractor list in the order you set, while the caller is still on the line.',
      },
      {
        label: 'Work order for the morning',
        body: 'A dripping tap, an appliance that has stopped, a slow drain, a blown bulb in a communal area. Logged with the detail a contractor needs — unit, access, pets, parking — so nobody has to ring the tenant back to ask.',
      },
      {
        label: 'Not maintenance at all',
        body: 'Rent queries, notice periods, deposit questions, lease terms and anything a landlord is asking. These are recorded and routed to you rather than answered, because a wrong answer about a tenancy is a dispute rather than a callback.',
      },
    ],
    flowTitle: 'How does a tenant call run?',
    flow: [
      'Answer in your agency name, with the greeting you supply.',
      'Identify the property and unit against your own system before anything else — a maintenance call that cannot be matched to an address is not a work order, it is a note.',
      'Establish whether the issue affects habitability or is causing damage right now. That one answer decides which pile the call goes in.',
      'Take the access details a contractor will need: who is home and when, pets, parking, key arrangements, and whether the tenant can isolate water or power.',
      'For an emergency, call your contractors in your listed order and keep calling until one accepts, then tell the tenant what was arranged.',
      'Log the call as a work order in your system with what was said, so the morning starts with a queue rather than a voicemail box.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'The out-of-hours phone stops being yours',
        body: 'Evening and weekend cover is the part of property management nobody budgets for and everybody absorbs personally. It moves to a desk working your rules, and the rules are yours to change.',
      },
      {
        label: 'Contractors stop being called for non-emergencies',
        body: 'An out-of-hours callout costs a premium whoever it is for. A desk that triages against your written rule only escalates what your rule says is an emergency, which is the whole saving.',
      },
      {
        label: 'Every call becomes a record',
        body: 'Reported, triaged, actioned — in the system, against the unit. That matters when a tenant later says they reported something three weeks ago, and it matters more when a landlord asks what happened.',
      },
    ],
    faq: [
      {
        q: 'Can you call out our contractors directly?',
        a: 'Yes, from your own list, in the order you set, for the categories you define as emergencies. The desk keeps calling until one accepts and then tells the tenant what was arranged. Anything outside those categories is logged for the morning instead.',
      },
      {
        q: 'How do you know which property a tenant is calling about?',
        a: 'By matching the caller to the unit in your own system before the call goes anywhere. A maintenance report that is not tied to an address cannot be actioned, so identifying the property is the first step rather than a detail collected at the end.',
      },
      {
        q: 'What stops a tenant getting a contractor sent out for something minor?',
        a: 'Your triage rule, written down before the desk goes live. The agent does not judge whether a fault is urgent; they ask the questions on your sheet and your rule decides. That is also what keeps two different agents giving the same answer.',
      },
      {
        q: 'Can you handle landlord calls as well as tenant calls?',
        a: 'Yes, and they are usually routed differently. Landlords ask about statements, arrears, renewals and compliance dates, which are questions for you rather than for a desk, so those calls are captured with the detail you need and passed on.',
      },
      {
        q: 'Do you work in our own property management software?',
        a: 'That is the intention. Work orders are raised in the system you already run, so there is no second list to reconcile. Where a system cannot give outside access, the desk records into whatever you can share and the handover is agreed before going live.',
      },
    ],
    related: ['after-hours-answering', 'answering-service', 'virtual-assistant'],
  },
  {
    slug: 'small-business',
    label: 'Small business',
    metaTitle: 'Small Business Answering Service — Every Call Taken',
    metaDescription:
      'An answering service for small businesses: calls answered in your name by a person, messages in the shape you asked for, and urgent callers put through to you.',
    headline: {
      lead: 'The call you cannot take',
      accent: 'is the one that was worth taking.',
    },
    intro:
      'In a business of one to ten people, the phone competes with the work. Every call answered is an interruption and every call missed is a customer who rings the next number on the list, and there is no version of the day where one person does both well.',
    forWhom:
      'Owner-run and small-team businesses — trades, consultants, agencies, clinics, local services, where the person who answers the phone is also the person doing the work.',
    triageTitle: 'What happens to each kind of call?',
    triageLead: 'Three piles, and you decide what goes in each:',
    triage: [
      {
        label: 'Put through',
        body: 'The callers you always want: an existing client with a live job, anyone your list names, or a new enquiry over the value you set. The desk reaches you the way you have asked, and if you do not pick up, the caller is handled rather than dropped.',
      },
      {
        label: 'Taken and sent',
        body: 'Everything ordinary. Name, number, what they want and when they are free, captured in the format you asked for and sent where you asked — message, email or straight into your system.',
      },
      {
        label: 'Filtered',
        body: 'Sales calls, recruiters, cold outreach and the supplier chasing a decision you already made. Handled politely and not passed on, which is most of the reason the phone is a problem in the first place.',
      },
    ],
    flowTitle: 'How does the call run?',
    flow: [
      'Answer in your business name, with the greeting you wrote.',
      'Establish who is calling and what they want, in their words, without reading a script at them.',
      'Check the caller against your put-through list and your value rule.',
      'Where it is a new enquiry, take the details you say you need to quote — the ones that stop the second phone call.',
      'Deliver the message the way you chose, with the detail you asked for and nothing you did not.',
      'Keep the record, so at the end of the month you can see how many calls arrived, when, and what they were about.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'You stop choosing between the job and the phone',
        body: 'The interruption is the cost people underestimate. Getting back into work after a call takes longer than the call did, and a desk removes most of them without removing the callers.',
      },
      {
        label: 'Missed calls stop being invisible',
        body: 'Most small businesses cannot say how many calls they missed last week, which means the cost of the phone is never actually counted. Once every call is answered and recorded, the number stops being a guess.',
      },
      {
        label: 'The business sounds bigger than one person',
        body: 'A call answered in your name by someone who knows what you do reads as an organisation. That is not a trick — it is simply what callers expect before they will leave a number.',
      },
    ],
    faq: [
      {
        q: 'Will callers know it is not someone in my office?',
        a: 'They should not. The desk answers in your business name with the greeting you supply, and agents work from what you tell them about the business. A caller who can tell the call was answered elsewhere costs more than the desk saves.',
      },
      {
        q: 'I only need cover sometimes. Is that possible?',
        a: 'Yes. Overflow is the usual starting point — the desk picks up only when your own line is busy or unanswered, so you keep taking the calls you can and nothing falls to voicemail when you cannot.',
      },
      {
        q: 'Can you stop sales calls reaching me?',
        a: 'That is one of the most common reasons owners start. Cold sales calls, recruiters and supplier chasing are handled politely and not passed on, under a rule you write, so what reaches you is customers rather than everyone with your number.',
      },
      {
        q: 'How do I get the message?',
        a: 'However you want it: a message, an email, a record in your own system, or a call put straight through for the ones you have named. The format is agreed before the desk goes live, because a message in the wrong shape just creates another job.',
      },
      {
        q: 'What if I want to answer my own phone most of the time?',
        a: 'Then you should. The desk exists for the hours and the moments you genuinely cannot, which for most small businesses is a few hours a day rather than all of them. The hours it holds are set by you and changed by you.',
      },
    ],
    related: ['answering-service', 'virtual-receptionist', 'after-hours-answering'],
  },
  {
    slug: 'dental',
    label: 'Dental',
    metaTitle: 'Dental Answering Service — Pain Calls and Recalls',
    metaDescription:
      'An answering service for dental practices: pain calls sorted from routine ones, cancellations refilled from your own list, and new patient enquiries answered.',
    headline: {
      lead: 'A patient in pain rings three practices',
      accent: 'and books with whoever answers.',
    },
    intro:
      'A dental front desk is a phone, a reception queue and a recall list being worked by the same person. The call that matters most — somebody in pain who will book today — arrives while that person is taking a payment with a patient standing in front of them.',
    forWhom:
      'General and specialist dental practices, including multi-site groups, with their own reception team and an on-call arrangement for out of hours.',
    triageTitle: 'How are dental calls sorted?',
    triageLead: 'Pain and swelling set the order, and your protocol decides the rest:',
    triage: [
      {
        label: 'Urgent by protocol',
        body: 'Swelling, trauma, bleeding that will not stop, a knocked-out tooth, severe pain. Routed exactly as your written protocol says — into your emergency slots, or to your on-call clinician out of hours. The desk follows the protocol; it does not assess the patient.',
      },
      {
        label: 'Booked by the desk',
        body: 'Check-ups, hygiene, routine pain that your protocol allows to wait, broken dentures, lost crowns, new patient registrations. Booked into your practice management system against real availability.',
      },
      {
        label: 'Never from a desk',
        body: 'Any clinical advice — whether to take a painkiller, whether it can wait, what the problem might be. Agents say plainly that they cannot answer that and route it the way your protocol says. The line is written into the script and visible in the record.',
      },
    ],
    flowTitle: 'How does the call run?',
    flow: [
      'Answer in the practice name, with your greeting.',
      'Establish whether the caller is in pain, and ask the questions on your protocol sheet — no more and no fewer.',
      'Identify the patient in your system, or take registration details if they are new.',
      'Route by protocol: an emergency slot, your on-call clinician, or a booking against live availability.',
      'Offer the cancelled slot where one has come free, working your short-notice list before it goes to waste.',
      'Record what was said against the patient, so reception does not start the morning reconstructing the night.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'Pain calls stop going to voicemail',
        body: 'Somebody in pain does not leave a message and wait. They ring the next practice, and that practice keeps them. Answering the call is most of the work.',
      },
      {
        label: 'Cancellations get refilled',
        body: 'A chair that empties at short notice is billed to nobody. Working a short-notice list takes phone time the front desk does not have during clinic hours, and that is desk work rather than clinical work.',
      },
      {
        label: 'Reception stops splitting attention',
        body: 'The person at the desk is with the patient in front of them instead of the one on hold, which is the complaint patients actually make about practices.',
      },
    ],
    faq: [
      {
        q: 'Will an agent ever tell a patient what to do about pain?',
        a: 'No. Agents collect what your protocol asks and route the call; they do not advise. The boundary is written into the script, enforced in the tooling and visible in the record, because a desk giving clinical guidance is the one outcome a practice cannot accept.',
      },
      {
        q: 'Can you book into our practice management software?',
        a: 'That is the intention — bookings against your real availability in the system you already use, so a slot cannot be double-booked. What the desk may book and what has to come back to the practice is set by you before it goes live.',
      },
      {
        q: 'What happens with a knocked-out tooth at nine in the evening?',
        a: 'Whatever your protocol says. The desk does not decide urgency, it recognises the category you have defined and follows the route attached to it, usually your on-call clinician, reached while the caller is still on the line.',
      },
      {
        q: 'Can you work our recall and short-notice lists?',
        a: 'Yes. Recalls and cancellation filling are phone work with a defined script and a defined list, which makes them well suited to a desk. Reception rarely has an uninterrupted hour to work them, which is why they slip.',
      },
      {
        q: 'How is this different from a general medical answering service?',
        a: 'Dental protocols are shorter and more specific, the urgent list is mostly pain and trauma, and far more of the work is cancellations and recalls rather than triage. The desks are built separately for that reason.',
      },
    ],
    related: ['answering-service', 'after-hours-answering', 'virtual-receptionist'],
  },
  {
    slug: 'chiropractic',
    label: 'Chiropractic',
    metaTitle: 'Chiropractic Answering Service for Busy Clinics',
    metaDescription:
      'An answering service for chiropractic clinics: new patient enquiries answered while you adjust, appointments booked against your diary, plan questions logged.',
    headline: {
      lead: 'Nobody can answer the phone',
      accent: 'with their hands on a patient.',
    },
    intro:
      'A chiropractic clinic runs on back-to-back appointments, which means the phone rings when every pair of hands in the building is already occupied. The new patient enquiry that pays for the week arrives during the adjustment that is paying for today.',
    forWhom:
      'Chiropractic, osteopathic and physiotherapy clinics running an appointment book, including single-practitioner clinics with no dedicated reception.',
    triageTitle: 'What does the desk do with each call?',
    triageLead:
      'New patients and existing plans behave differently, so they are handled differently:',
    triage: [
      {
        label: 'New patient enquiry',
        body: 'The call worth the most and the one most likely to be missed. Qualified against what you need to know — what hurts, how long, whether they have been before, how they heard of you — and booked into a first appointment rather than promised a callback.',
      },
      {
        label: 'Existing patient',
        body: 'Rebooking, moving an appointment, cancelling, asking where they are in a plan. Handled against your book, with the plan question captured for you rather than guessed at.',
      },
      {
        label: 'Passed to the clinic',
        body: 'Anything clinical — whether an adjustment is suitable, what a symptom means, whether to keep an appointment after a flare-up — and anything about insurance decisions. Recorded and routed, never answered from the desk.',
      },
    ],
    flowTitle: 'How does the call run?',
    flow: [
      'Answer in the clinic name, with your greeting.',
      'Establish whether the caller is a new or existing patient, because almost everything after that differs.',
      'For a new enquiry, ask your intake questions and book the first appointment against live availability.',
      'For an existing patient, find them in your system and handle the booking change there.',
      'Capture anything clinical or insurance-related as a question for the clinic, with enough detail that somebody can answer it without ringing back for context.',
      'Work the cancellation list when a slot frees up, so the gap is filled before the day starts.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'New patient calls get answered',
        body: 'A first-time caller comparing clinics books with whoever picks up and sounds organised. That call arriving during a treatment is the normal case, not the exception.',
      },
      {
        label: 'The book fills itself',
        body: 'Short-notice gaps are filled by phoning a list, which is exactly the task nobody has time for between patients and exactly what a desk can hold.',
      },
      {
        label: 'You find out what the phone is worth',
        body: 'Once every call is answered and recorded, the number of enquiries a week stops being a feeling and becomes a figure you can plan against.',
      },
    ],
    faq: [
      {
        q: 'Can the desk book a new patient straight into our diary?',
        a: 'Yes, against your real availability, with the intake questions you specify asked first. Booking a new patient on the call is the point — a promised callback converts far worse than an appointment taken while the person is still interested.',
      },
      {
        q: 'Will agents answer questions about treatment?',
        a: 'No. Anything clinical is captured and routed to the clinic rather than answered. The line between taking a booking and giving health guidance is written into the script and visible in the record of the call.',
      },
      {
        q: 'What about insurance and plan questions?',
        a: 'They are recorded with enough detail that somebody at the clinic can answer without ringing the patient back for context. Cover decisions and plan balances are yours to confirm, not a desk\u2019s to interpret.',
      },
      {
        q: 'Can you cover only the hours we are in treatment?',
        a: 'Yes, and that is the usual shape. Many clinics start with overflow only — the desk picks up when the clinic line is busy or unanswered — rather than handing over the phone entirely.',
      },
      {
        q: 'Do you handle cancellations and the waiting list?',
        a: 'Yes. Taking the cancellation and then working your short-notice list to refill the slot is one task, and it is the one that recovers the revenue a late cancellation would otherwise cost.',
      },
    ],
    related: ['answering-service', 'virtual-receptionist', 'after-hours-answering'],
  },
  {
    slug: 'legal',
    label: 'Law firms',
    metaTitle: 'Virtual Receptionist for Law Firms & Solicitors',
    alsoSee: [
      {
        href: '/australia/legal-receptionist',
        label: 'legal receptionist for Australian firms',
      },
    ],
    metaDescription:
      'A virtual receptionist for law firms: new enquiries qualified against your own criteria, callers never advised, and every intake recorded against the matter.',
    headline: {
      lead: 'A qualified case that reaches voicemail',
      accent: 'is worth exactly nothing.',
    },
    intro:
      'In a law firm the phone is the top of the funnel, and it is answered by whoever is free. That means the enquiry worth taking competes for attention with the one that was never going to qualify, and both are handled by someone billing their time to something else.',
    forWhom:
      'Solicitors, law firms and chambers with inbound enquiry volume — personal injury, immigration, family, employment and conveyancing, where intake is done between other work.',
    triageTitle: 'What may the desk do, and what may it not?',
    triageLead: 'The boundary is the whole design, and it is not flexible:',
    triage: [
      {
        label: 'Collected and routed',
        body: 'Who is calling, what happened, when it happened, what they want, whether there is a deadline, and how they found you. Recorded against your criteria and routed to the fee earner or the intake queue you name.',
      },
      {
        label: 'Booked',
        body: 'An initial consultation in the diary where your criteria are met and your rule allows it, so a qualified caller leaves the call with a time rather than a promise that somebody will ring back.',
      },
      {
        label: 'Never advised',
        body: 'Whether they have a case, what the law says, what they should do, what it is worth, or how long they have. An intake desk may collect and route, never advise. The line is written into the script, enforced in the tooling and visible in the transcript.',
      },
    ],
    flowTitle: 'How does an enquiry run?',
    flow: [
      'Answer in the firm name, with your greeting.',
      'Establish the matter type and route it — a conveyancing enquiry and an injury enquiry do not need the same questions.',
      'Work through your qualification criteria as written, recording the answers rather than judging them.',
      'Flag anything time-critical — a limitation date, a hearing, a deadline the caller mentions — so it reaches you as an alert rather than a note.',
      'Book the consultation where your rule allows, or route the enquiry to the named fee earner with everything already captured.',
      'Record the enquiry and its source against the matter in your system, which is what makes marketing spend attributable later.',
    ],
    changesTitle: 'What changes once the desk is on?',
    changes: [
      {
        label: 'Intake stops being interruption work',
        body: 'Qualification done between other tasks is done inconsistently, and the inconsistency is invisible until a good enquiry is lost. A desk working written criteria does it the same way every time.',
      },
      {
        label: 'Out-of-hours enquiries get answered',
        body: 'People ring about legal problems in the evening, because that is when they stop and think about them. A firm whose phone stops at five is competing only for the callers who ring during the working day.',
      },
      {
        label: 'You can finally attribute the spend',
        body: 'Recording how each caller found you, at the point of intake, is what turns advertising from an act of faith into a number per matter type.',
      },
    ],
    faq: [
      {
        q: 'How do you make sure an agent never gives legal advice?',
        a: 'The script has no path to it. Agents ask your qualification questions and record the answers; where a caller asks what they should do, they say plainly that they cannot advise and route the enquiry. Every call is recorded, so the boundary is auditable rather than assumed.',
      },
      {
        q: 'What happens if a caller mentions a deadline?',
        a: 'It is flagged immediately rather than left in a note. Limitation dates, hearings and filing deadlines are the one thing that cannot wait for somebody to read a message in the morning, so they are escalated by the rule you set.',
      },
      {
        q: 'Can you run conflict checks?',
        a: 'A desk can collect the names and record them for your check, which is the part that takes phone time. The check itself and the decision that follows stay inside the firm, that is a judgement with professional consequences attached.',
      },
      {
        q: 'Can you book consultations straight into a fee earner\u2019s diary?',
        a: 'Yes, where your rule allows it and the enquiry meets your criteria. Which matter types may be booked directly, and which must be reviewed first, is decided by you and is usually the first thing written down.',
      },
      {
        q: 'Do different practice areas need different scripts?',
        a: 'Yes, and that is usually the first piece of work. The questions that qualify an injury enquiry are not the ones that qualify a conveyancing instruction, and a single script across both produces intake nobody trusts.',
      },
    ],
    related: ['answering-service', 'after-hours-answering', 'virtual-receptionist'],
  },
];

export const tradeBySlug = Object.fromEntries(trades.map((t) => [t.slug, t]));
export const tradeSlugs = trades.map((t) => t.slug);
