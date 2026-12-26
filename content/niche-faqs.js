/**
 * INDUSTRY FAQs.
 *
 * Why this file exists: the fifteen industry pages were the only money pages
 * on the site carrying no question-and-answer block at all. Every answering
 * page, service page and desk page has one; the pages a buyer actually lands
 * on from an industry search did not. That is an answer-engine surface missing
 * exactly where it matters, and it is the largest single finding of the
 * 27 December 2026 audit.
 *
 * THE RULES every entry here has to pass
 *
 *   1. The question is one a buyer in that industry would type, not a prompt
 *      written backwards from an answer we wanted to give.
 *   2. The answer is 40 to 60 words and answers the question in the first
 *      sentence. No warm-up.
 *   3. Nothing is claimed that is not already true and already on the site.
 *      No hours, no response times, no prices, no headcount, no client names,
 *      no certifications. If an answer needs one of those to work, it is the
 *      wrong answer and gets rewritten rather than hedged.
 *   4. The swap test applies as it does to the rest of the niche file. Change
 *      the industry name: if the answer still reads correctly, it is filler.
 *      Every answer here is built from that niche's own `pressure`,
 *      `constraint`, `signals` and desks.
 *
 * Kept in its own file rather than inside each niche object because fifteen
 * five-item arrays inline would bury the taxonomy the niche file exists to
 * hold. It is merged in `content/niches.js`, so a niche without FAQs fails
 * `verify:content` rather than silently rendering an empty block.
 */

export const nicheFaqs = {
  fintech: [
    {
      q: 'Can you work our KYC and onboarding queue without us handing over customer data?',
      a: 'Yes. Reviewers work inside your systems under role-based access scoped to the queue they are on, so customer records are never exported to ours. There is no second copy of your data to account for in a questionnaire, and access ends with the engagement.',
    },
    {
      q: 'How do you keep verification decisions auditable?',
      a: 'Every decision records who reviewed it, which policy version applied and what evidence was seen. That is the shape of the queue from day one rather than a report added later, because reconstructing a specific clearance months afterwards is the thing a regulator actually asks for.',
    },
    {
      q: 'We are launching in a new market and cannot hire reviewers in time. Can you cover the gap?',
      a: 'That is the usual reason firms call. A trained reviewer takes months to bring up and cannot be hired on the day a campaign lands, so the queue is covered by a desk that already runs to your policy while your own hiring catches up.',
    },
    {
      q: 'Who is accountable for a wrong decision — you or us?',
      a: 'You are. We are a processor acting on your documented instructions, not a regulated entity, and we do not hold your licence. Your obligations under supervision stay yours. Our job is to be a vendor you can put in your outsourcing register without an argument.',
    },
    {
      q: 'Can you handle alert review as well as onboarding?',
      a: 'Yes — alert review and account investigations are worked with the reasoning recorded, not only the outcome. It is the same discipline as onboarding: a decision nobody can explain later is worth less than no decision, whatever the queue it came from.',
    },
  ],

  logistics: [
    {
      q: 'Can you make check calls and status updates for our loads?',
      a: 'Yes. Check calls, load updates and track-and-trace requests are high-volume work that still occupies experienced dispatchers. A desk takes the calls and the chasing, and your dispatchers keep the judgement work that actually protects margin on a load.',
    },
    {
      q: 'Our TMS is old. Can you still work in it?',
      a: 'Usually, yes. Integration happens on the TMS\u2019s terms — file drops, EDI, an API written a decade ago — and the desk is designed around what the system can do rather than assuming a modern endpoint. The TMS stays the system of record.',
    },
    {
      q: 'Can you key rate confirmations and BOLs into the TMS for us?',
      a: 'Yes. Re-keying rate confirmations and bills of lading out of PDFs is exactly the kind of work that sits between quoted and actual margin. It is handled as a queue with a check on the fields that are expensive to get wrong.',
    },
    {
      q: 'What about carrier onboarding paperwork?',
      a: 'Onboarding packets are read, checked against what you require and entered, so a carrier is not waiting days because nobody had time to read the file. Anything that fails a check comes back to you rather than being decided on the desk.',
    },
    {
      q: 'Do you answer track-and-trace calls outside office hours?',
      a: 'Coverage is set by you rather than fixed by us. Freight does not stop when the office closes, so the usual shape is a desk that holds the hours your own team does not, with escalation rules agreed before the first call is taken.',
    },
  ],

  'limo-chauffeur': [
    {
      q: 'Will passengers know the dispatch desk is outsourced?',
      a: 'No. Calls are answered in your company name with the greeting you supply, and dispatch happens inside your own booking platform. A passenger who can tell the call was outsourced costs more than the desk saves, which is why it is built that way.',
    },
    {
      q: 'Can you cover the overnight desk so the owner does not have to?',
      a: 'That is the most common reason operators call. The business stops growing at the number of hours one person can stay awake, and a pre-booked journey at four in the morning still needs someone watching it. The hours are yours to set.',
    },
    {
      q: 'Do you work inside our booking system or your own?',
      a: 'Yours. A second system that has to be reconciled afterwards creates more work than it removes, so controllers work your live board with your real vehicle availability — not a copy of the jobs that goes stale the moment something changes.',
    },
    {
      q: 'Who watches flight delays on airport transfers?',
      a: 'The desk does, so a delay is caught before the chauffeur discovers it at arrivals. Flight status is checked against the booking and the pickup is moved under the rule you set, with the client told rather than left to find out on landing.',
    },
    {
      q: 'What happens on an event weekend when jobs double?',
      a: 'Peak weekends are the point. The same two people cannot run a desk through a weekend that doubles the work, and a desk absorbs that without you hiring for a weekend you cannot predict. The escalation rule decides what still reaches you.',
    },
  ],

  'taxi-private-hire': [
    {
      q: 'Can you take overflow calls during our peak hours?',
      a: 'Yes, and overflow is the usual starting point. Demand arrives in bursts — the last train, closing time, a wet Friday — and a control room staffed for the average queues at exactly the hours that pay best. The desk takes the overflow.',
    },
    {
      q: 'Do your controllers work our dispatch system?',
      a: 'Yes. Controllers work the live board in your system with real driver positions, because a desk working from a copy of the jobs will allocate cars that are already busy. The dispatch system stays the control room; the people are simply elsewhere.',
    },
    {
      q: 'We cannot hire night controllers. Can you cover nights?',
      a: 'Night cover is the hardest shift to hire for and the easiest to lose at short notice, so it is the shift most operators hand over first. Which hours the desk holds, and when work returns to your own controllers, is set by you.',
    },
    {
      q: 'Can the desk handle driver calls as well as passenger calls?',
      a: 'Yes. Drivers ringing the office for help while the office is answering passengers is one of the signals that a control room is past its capacity. Driver queries can sit on the same desk, routed by the rules you give us.',
    },
    {
      q: 'How do we find out how many bookings we lost?',
      a: 'You get the call record. Most operators cannot say how many bookings were lost last weekend, which is why the first month is usually spent establishing what volume actually arrives, when it queues and what it was worth before anything else changes.',
    },
  ],

  'real-estate': [
    {
      q: 'How quickly can portal enquiries be answered?',
      a: 'The target is set by you, and the point of the desk is that it is not set by whether an agent is mid-viewing. Lead value decays in minutes: an enquiry answered quickly converts several times better than the same enquiry answered an hour later.',
    },
    {
      q: 'Will qualification filter out buyers we wanted?',
      a: 'It should not, and the escalation rule matters more than the qualification rule for exactly that reason. An agent that filters too hard loses the buyer who was worth the call, so anything near the line is passed through rather than closed down.',
    },
    {
      q: 'Can you handle maintenance requests for managed properties?',
      a: 'Yes. Maintenance requests that arrive by phone, text and email with no single queue are a common reason property managers call. They can be taken into one queue, logged in your system and routed under rules you set for urgency.',
    },
    {
      q: 'Can you collect and check tenant screening documents?',
      a: 'Document collection and checking can sit on the desk, with anything that fails a check returned to you rather than decided for you. It is the same handling as any document queue: consistent checks, recorded, and a human gate on the judgement calls.',
    },
    {
      q: 'Do you work in our CRM?',
      a: 'Yes. Enquiries are worked in your CRM so the record stays where your agents already look, rather than in a parallel system somebody has to reconcile later. What gets logged, and against which fields, is agreed before the desk goes live.',
    },
  ],

  healthcare: [
    {
      q: 'Can a desk answer our front desk calls while reception is with patients?',
      a: 'Yes, and that overlap is the usual reason clinics call. Reception cannot be on the phone and with the patient at the desk at the same time, and every minute a caller spends on hold is a patient who books somewhere else.',
    },
    {
      q: 'What happens to patient data?',
      a: 'It stays inside your boundary. Where data cannot leave your infrastructure, the desk runs inside it — that is an architecture decision made at the start, not a setting changed later — and every automated action leaves an audit trail.',
    },
    {
      q: 'Can you book and reschedule appointments in our system?',
      a: 'Yes. Scheduling is worked in your own system against real availability, so a booking cannot be taken for a slot that has gone. What the desk may move, and what has to come back to the practice, is set by you.',
    },
    {
      q: 'Can you help with no-shows?',
      a: 'Reminder and recall work can sit on the desk rather than being done when somebody finds the time. A no-show is an hour of clinician time billed to nobody, and it is usually unowned work rather than difficult work.',
    },
    {
      q: 'Can you take intake details before the appointment?',
      a: 'Yes. Intake completed on paper and then typed in twice is one of the clearest signals that the front desk is carrying work a desk can take. Details can be captured into your system once, in the structure you already use.',
    },
  ],

  'financial-services': [
    {
      q: 'Can you handle document review for applications and claims?',
      a: 'Yes — applications, statements, KYC packs and claims arrive as unstructured files that a qualified person currently reads. A desk works that queue with checks on the fields that matter, and anything below the confidence threshold goes to your reviewer rather than through.',
    },
    {
      q: 'How do you stop extraction errors reaching our systems?',
      a: 'Every extracted figure carries a confidence score and a review threshold. Approximately right is the same as wrong in regulated work, so the design assumes a human gate rather than treating review as an exception when something looks unusual.',
    },
    {
      q: 'Can you follow a decision back for an audit?',
      a: 'That is the point of recording the reasoning rather than the outcome. Every decision has a lineage — who handled it, against which policy, on what evidence — so audit preparation is not an exercise in reconstructing what happened from old email.',
    },
    {
      q: 'The same figures are keyed into three systems. Can that stop?',
      a: 'Re-keying between systems is ordinary desk work and it is where the errors come from. It can be handled as one queue with validation at the point of entry, which is cheaper than finding the mismatch during a reconciliation weeks later.',
    },
    {
      q: 'Can you run renewal and chase campaigns?',
      a: 'Yes. Renewals and chases that depend on somebody remembering are work with no owner, which is why they slip. They can run as a scheduled queue with the contact record updated in your system, under the wording and limits you approve.',
    },
  ],

  hospitality: [
    {
      q: 'Can you take direct bookings so we stop losing them to aggregators?',
      a: 'Yes, and that is usually the whole business case. Every booking missed on the phone goes to an aggregator and costs commission, and the direct channel is the margin. A desk answers the line that nobody can reach during service.',
    },
    {
      q: 'How do you avoid double-booking a room or table?',
      a: 'Availability is read live from your PMS or booking system. Taking a reservation for a room that has gone is worse than missing the call, so the desk works your real availability rather than a copy that goes stale between services.',
    },
    {
      q: 'Can you quote group and event enquiries?',
      a: 'The desk can take the enquiry, capture what you need to quote it and route it the same day, so a group enquiry is not sitting for days. What can be quoted directly and what has to reach you is your rule.',
    },
    {
      q: 'Can you answer reviews?',
      a: 'Review responses can sit on the desk, drafted to the voice and limits you set, with anything contentious passed to you. Reviews answered sporadically or not at all is a common signal, and it is usually a time problem rather than a judgement one.',
    },
    {
      q: 'What about the phone during service?',
      a: 'That is the hour the desk exists for. The line rings through dinner service and is answered when convenient, which is the same as not being answered — so the hours the desk holds are usually the hours your own team physically cannot.',
    },
  ],

  automotive: [
    {
      q: 'Can you book service appointments for us?',
      a: 'Yes. Service bays are fixed capacity sold by the hour and filled by phone, and an unbooked bay is revenue that cannot be recovered later. The desk answers the booking line so your advisor is not choosing between the phone and the customer at the counter.',
    },
    {
      q: 'How do you avoid booking work the workshop cannot do?',
      a: 'Bay capacity, technician skill and parts availability are three separate constraints on one booking, and a system that models only the calendar will book work that cannot be done. The desk books against all three, under rules you define.',
    },
    {
      q: 'Can the desk answer parts availability questions?',
      a: 'Yes. Parts questions interrupting counter staff all day is one of the clearest signals in this sector. The desk can take those calls against your live stock position and pass through only the ones that genuinely need a specialist.',
    },
    {
      q: 'Can you follow up on quoted work that was never booked?',
      a: 'Yes, and it is usually the fastest return. Quoted-but-not-booked work rarely gets chased because nobody owns it, so it runs as a scheduled queue with the outcome recorded in your system rather than depending on a spare half hour.',
    },
    {
      q: 'What about enquiries on used stock?',
      a: 'Lead response on used stock can sit on the same desk. These enquiries decay quickly and are usually lost to whoever replies first, so the value is in answering at the hour the enquiry lands rather than the next morning.',
    },
  ],

  ecommerce: [
    {
      q: 'Can you handle "where is my order" tickets?',
      a: 'Yes, and they are usually the majority of the queue. Support volume tracks shipping incidents rather than revenue, so the same questions arrive in bulk exactly when a promotion lands. It is repetitive work with a clear rule set, which is what a desk handles best.',
    },
    {
      q: 'Will agents see live order data?',
      a: 'Yes. Anything touching an order is read live from your commerce platform, because a support answer based on a stale export is worse than no answer — the customer acts on it. The desk works your tools rather than a copy of the data.',
    },
    {
      q: 'How do you keep refunds and returns consistent between agents?',
      a: 'By writing the rule down and working to it. Refund and return handling that is manual and inconsistent between agents is a policy gap rather than a staffing one, so the thresholds are agreed with you and anything outside them is escalated.',
    },
    {
      q: 'Can you cover peak season?',
      a: 'Peak is the usual reason brands call. Q4 doubles orders and triples tickets, and cover built on temporary staff trained in November is thin by the week it matters. A desk that already knows the queue scales into that without a hiring round.',
    },
    {
      q: 'Can you handle chat as well as email?',
      a: 'Yes. Chat and email can sit on the same desk with the same rules, which matters because a customer who starts in chat and follows up by email should not have to explain the order twice to two different people.',
    },
  ],

  saas: [
    {
      q: 'Can you take tier-one support off our engineers?',
      a: 'That is the usual brief. Tier-one volume is repetitive but the people qualified to answer it are the people you need building, so the desk takes the questions the docs already answer and escalates the ones that genuinely need engineering.',
    },
    {
      q: 'How do you stop agents giving wrong technical answers?',
      a: 'Answers are grounded in your current docs and current API behaviour, and anything outside that is escalated rather than guessed. A confidently wrong answer about an endpoint costs more trust than a slow one, so the desk is built to escalate early.',
    },
    {
      q: 'The docs already answer the question. Why do customers still ask?',
      a: 'Because finding the answer is work and asking is not. That gap is a support load rather than a documentation failure, and it is steady, predictable volume — which makes it the cheapest part of the queue to hand over.',
    },
    {
      q: 'Can you help with onboarding calls?',
      a: 'Onboarding that depends on a founder-led call does not scale, and the parts that are the same every time can move to a desk. Which parts those are is decided with you, because the call that closes an account should not.',
    },
    {
      q: 'Can you spot churn before it shows in the dashboard?',
      a: 'The desk can flag accounts whose support pattern changes, under rules you set. Churn that shows up in the dashboard before anyone spoke to the account is a visibility problem, and support contact is usually the earliest signal available.',
    },
  ],

  'home-services': [
    {
      q: 'What happens to calls that come in after 6pm?',
      a: 'They get answered. Calls going to voicemail after six and returned the next morning is the single most expensive habit in this trade — a missed emergency call is not a delayed sale, it is a sale that closed with a competitor.',
    },
    {
      q: 'Can the desk book jobs into our schedule?',
      a: 'Yes, and booking respects real technician availability and real drive time. An agent that books two jobs an hour apart across town has created a problem rather than solved one, so the scheduling rules are set with you before the desk goes live.',
    },
    {
      q: 'How do you know which calls are emergencies?',
      a: 'By the triage rule you agree. The caller describes the fault in their own words, the desk matches it against your definition of what goes out tonight and what waits, and anything genuinely urgent reaches your on-call number rather than a queue.',
    },
    {
      q: 'What happens in a storm week when calls quadruple?',
      a: 'Storm weeks produce four times the volume and the same number of people, which is the week the office manager stops coping. A desk absorbs that spike without you hiring for a week nobody can forecast.',
    },
    {
      q: 'Can you tell us how many calls we actually get?',
      a: 'Yes, and most companies cannot answer that today. You get the record of what arrived, when and what happened to it — which is usually the first time the cost of the missed ones is visible rather than assumed.',
    },
  ],

  legal: [
    {
      q: 'Can a desk run our intake without giving legal advice?',
      a: 'Yes, and that line is drawn deliberately. An intake desk may collect and route, never advise. The boundary is written into the script, enforced in the tooling and visible in the transcript, so what was said can be checked rather than trusted.',
    },
    {
      q: 'How do you qualify a case?',
      a: 'Against your criteria, written down. Qualification that lives in one senior person\u2019s head cannot be delegated or audited, so the first piece of work is usually getting that into a form the desk can apply consistently and you can change.',
    },
    {
      q: 'What happens to enquiries that arrive out of hours?',
      a: 'They are answered rather than left to voicemail. A qualified case that reaches voicemail is worth nothing, and intake calls answered by paralegals between other work means the ones arriving in the evening are not answered at all.',
    },
    {
      q: 'Can you chase client documents?',
      a: 'Yes. Document collection that takes weeks of chasing is work with no owner, and it can run as a scheduled queue with every contact recorded against the matter in your system rather than in somebody\u2019s sent folder.',
    },
    {
      q: 'Can we tell which marketing spend produced which matters?',
      a: 'Only if intake records it, which is why capture is set up at the start. Marketing spend unattributed to matter type is a recording gap rather than a reporting one, and it is fixed at the point the enquiry is taken.',
    },
  ],

  education: [
    {
      q: 'Can you cover admissions during enrolment season?',
      a: 'Yes, and seasonality is the usual reason providers call. Enquiries spike tenfold in enrolment season while the admissions team is the same three people it was in June, and the window between interest and enrolment is short.',
    },
    {
      q: 'How do you make sure fee and eligibility answers are right?',
      a: 'Answers come from your current policy, versioned, and anything not covered is escalated rather than inferred. A wrong answer about entry requirements is a complaint and sometimes a refund, so the desk is built to say "I will check" rather than guess.',
    },
    {
      q: 'The same fifty questions come in every day. Can that be handled?',
      a: 'That repetition is what makes the queue suitable. The same eligibility, fee and start-date questions answered daily are predictable work with a defined answer set, which is the cheapest kind of volume to move off your admissions team.',
    },
    {
      q: 'Can you verify applicant documents?',
      a: 'Document checks can sit on the desk against the criteria you set, with anything failing a check returned to you rather than decided. It is the same handling as any document queue: consistent checks, recorded, and a human gate on judgement.',
    },
    {
      q: 'Can we see where applicants drop off?',
      a: 'Yes. Drop-off between enquiry and application is usually unmeasured because nobody owns the record end to end. Once every enquiry runs through one desk and is logged against the same stages, the point at which applicants stop responding becomes visible rather than assumed, and you can see which stage to fix first.',
    },
  ],

  manufacturing: [
    {
      q: 'Can you key purchase orders into our ERP?',
      a: 'Yes. Orders arriving as emailed PDFs, phoned-in part numbers and spreadsheets all end up typed into the ERP by a person, and that is a queue rather than a skill. The desk takes it with validation at the point of entry.',
    },
    {
      q: 'What stops a wrong part number reaching production?',
      a: 'Extraction is validated against your real catalogue, and anything below the confidence threshold goes to a person rather than through. Part numbers are unforgiving — a transposed digit ships the wrong item to a production line — so the gate is deliberate.',
    },
    {
      q: 'Can you handle stock and lead-time questions?',
      a: 'Yes. Those calls occupy inside sales all day and most of them have a lookup answer rather than a commercial one. The desk takes them against your live position and passes through only what genuinely needs your specialist.',
    },
    {
      q: 'Our quotes take days because they need a specialist. Can that improve?',
      a: 'The parts that do not need the specialist can move. Gathering the detail, checking the catalogue and preparing the quote are desk work; the pricing judgement stays with you, which is usually what the days were actually waiting on.',
    },
    {
      q: 'Can you act on reorder patterns?',
      a: 'Reorder patterns visible in the data and acted on by nobody is a common signal here. Outreach on those accounts can run as a scheduled queue, under the wording and limits you approve, with the outcome recorded against the account.',
    },
  ],
};
