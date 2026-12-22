/**
 * TRADE ANSWERING PAGES.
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
    triageTitle: 'What counts as an HVAC emergency',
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
    flowTitle: 'How the call runs',
    flow: [
      'Answer in your company name, with the greeting you supply.',
      'Confirm the address is inside your service area before anything else, so an out-of-area caller is not sent a technician.',
      'Take the fault in the caller’s own words — no heat, no cool, no airflow, noise, smell — without troubleshooting it on the phone. Diagnosis is the technician’s job and the only thing phone diagnosis produces is an argument on arrival.',
      'Ask the questions on your intake sheet: equipment type if the caller knows it, whether the system is under a maintenance plan, how long the fault has been there.',
      'Apply your escalation rule. Where the call qualifies, the on-call technician is reached by the route you chose, and the caller is told what happens next and when.',
      'Everything else is booked or written up in the system you already use, so the morning starts with jobs rather than with a voicemail list.',
    ],
    changesTitle: 'What changes',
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
      'A plumbing emergency is measured by damage per minute. The caller with a burst pipe is standing in it, and the longer the phone rings the more of the house is affected — which is why that caller rarely leaves a voicemail and rarely calls back.',
    forWhom:
      'Plumbing and drainage companies taking emergency work, from a one-van operation to a multi-crew shop with a rota, including those covering commercial contracts with a response obligation.',
    triageTitle: 'What counts as a plumbing emergency',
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
    flowTitle: 'How the call runs',
    flow: [
      'Answer in your company name and confirm the address is one you cover.',
      'Establish whether water is still escaping, and whether the caller has found and closed the stop tap. If they have not, they are talked through finding it before anything else — that is a safety and damage question, not a sales one.',
      'Record what the caller can see rather than what they think the cause is: where the water is coming from, how long it has been going, which floor, whether there is a ceiling involved.',
      'Apply your escalation rule and reach the on-call plumber by the route you set, with the detail they need to decide whether to get out of bed — not a name and the word leak.',
      'Routine calls are booked, and quote enquiries are captured with enough information that the callback is a conversation rather than a second interview.',
    ],
    changesTitle: 'What changes',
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
        a: 'You do, in writing, before the desk goes live. Most plumbing rules come down to active water, loss of an essential service, and active property damage — but a commercial contract with a response obligation changes the list, and so does a landlord client with out-of-hours duties.',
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
      'An answering service for electricians: hazard calls escalated on your rules, and panel, rewire and EV enquiries captured while you are on the tools.',
    headline: {
      lead: 'An electrician cannot answer the phone',
      accent: 'with both hands inside a live board.',
    },
    intro:
      'Electrical calls split in an unusual way. The urgent ones are a safety matter before they are a job, and the profitable ones — a panel upgrade, a rewire, an EV charger installation — arrive in the middle of the afternoon while the electrician is on a ladder and cannot pick up.',
    forWhom:
      'Electrical contractors doing domestic and small commercial work, including those on call for landlords, letting agents or facilities contracts.',
    triageTitle: 'What counts as an electrical emergency',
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
    flowTitle: 'How the call runs',
    flow: [
      'Answer in your company name, confirm the address is inside your area, and listen for the words on your stop list before running the normal questions.',
      'Where a hazard is described, deliver your safety instruction first and record the caller’s own words rather than a summary. "It smells like burning plastic near the kitchen socket" is evidence; "electrical fault" is not.',
      'Capture what an electrician actually needs: which circuits are affected, what the board is doing, whether the RCD has tripped and whether it resets, the property type and the access arrangement.',
      'Escalate hazard calls by the route you set, and tell the caller what will happen and roughly when.',
      'For quote work, take the job properly — property age, what the customer wants, whether there is a deadline such as a sale or an inspection — so the callback can be priced rather than restarted.',
    ],
    changesTitle: 'What changes',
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
];

export const tradeBySlug = Object.fromEntries(trades.map((t) => [t.slug, t]));
export const tradeSlugs = trades.map((t) => t.slug);
