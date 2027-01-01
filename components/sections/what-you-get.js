/**
 * WHAT YOU ACTUALLY GET.
 *
 * ## Why this exists
 *
 * Everything else on this site describes the service. Nothing shows it. A
 * buyer deciding between answering services is comparing things they cannot
 * see, so they fall back on price — which is the one comparison we lose by
 * default and the one we are least able to answer.
 *
 * So this section shows the three artefacts a client actually receives: the
 * message as it lands, the morning report, and the triage rule they wrote.
 * The claim "a person answers and you get a proper message" is weak. The
 * message itself is not.
 *
 * ## Why it is drawn rather than photographed
 *
 * A screenshot of a real client's inbox cannot be published — it is their
 * data, and blurring it leaves something that looks like it is hiding
 * something. These are built from markup in the site's own design language,
 * with invented sample data that is obviously sample data: a fictional
 * company, a 555 number, a named caller who does not exist.
 *
 * Nothing here is a claim about response times, volumes or outcomes. It is
 * the *shape* of the deliverable, which is what the buyer cannot otherwise
 * picture.
 */

const SAMPLE_MESSAGE = {
  when: 'Tue 21:14',
  from: 'Danielle Okafor',
  phone: '(555) 010-4417',
  reason: 'Burst pipe, kitchen',
  detail:
    'Water coming through the ceiling below. Has turned the stopcock off. Asking whether someone can come tonight or first thing.',
  routed: 'Escalated — on-call engineer, per your water-ingress rule',
};

const SAMPLE_REPORT = [
  { label: 'New enquiries', value: '6', note: 'quoted back with job type' },
  { label: 'Existing customers', value: '4', note: 'booking changes' },
  { label: 'Escalated to you', value: '1', note: 'the 21:14 burst pipe' },
  { label: 'Not for you', value: '2', note: 'sales calls, filtered' },
];

const SAMPLE_RULE = [
  {
    test: 'Water, gas or no heat in a house with children or an elderly resident',
    then: 'Ring the on-call engineer. Keep ringing.',
  },
  {
    test: 'Any other emergency word',
    then: 'Take the detail, text the on-call engineer, confirm receipt.',
  },
  {
    test: 'Quote, booking or question',
    then: 'Take it fully. It goes in the morning report.',
  },
  { test: 'Sales call', then: 'Ends there. You never hear about it.' },
];

export function WhatYouGet() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {/* 1. The message, as it arrives */}
      <figure className="rounded-tile border-paper-edge bg-paper m-0 flex flex-col gap-5 border p-6">
        <figcaption className="text-eyebrow text-prose-faint font-mono tracking-[0.16em] uppercase">
          The message, as it lands
        </figcaption>

        <div className="rounded-tile bg-paper-sunk flex flex-col gap-3 p-5">
          <div className="text-micro text-prose-faint flex items-baseline justify-between gap-3 font-mono">
            <span>{SAMPLE_MESSAGE.when}</span>
            <span>{SAMPLE_MESSAGE.phone}</span>
          </div>

          <p className="text-h4 m-0 font-medium">{SAMPLE_MESSAGE.from}</p>

          <p className="text-micro m-0 font-mono tracking-wide text-[var(--accent)] uppercase">
            {SAMPLE_MESSAGE.reason}
          </p>

          <p className="text-prose-soft m-0 text-sm leading-relaxed">
            {SAMPLE_MESSAGE.detail}
          </p>

          <p className="border-paper-edge text-micro text-prose-faint m-0 border-t pt-3 leading-relaxed">
            {SAMPLE_MESSAGE.routed}
          </p>
        </div>

        <p className="text-micro text-prose-faint m-0 leading-relaxed">
          Delivered where you want it — text, email, or straight into your system. The
          fields are yours to set.
        </p>
      </figure>

      {/* 2. The morning report */}
      <figure className="rounded-tile border-paper-edge bg-paper m-0 flex flex-col gap-5 border p-6">
        <figcaption className="text-eyebrow text-prose-faint font-mono tracking-[0.16em] uppercase">
          The morning report
        </figcaption>

        <dl className="rounded-tile bg-paper-sunk m-0 flex flex-col gap-px overflow-hidden">
          {SAMPLE_REPORT.map((row) => (
            /* A <div> inside a <dl> may hold only <dt>/<dd>. An earlier version
               put the count in a <span> beside an inner <div>, which broke the
               definition list and, with it, Lighthouse's accessibility-tree
               audit. The count now lives in the <dd> where it belongs, so it is
               also read out instead of being hidden from screen readers. */
            <div
              key={row.label}
              className="bg-paper-sunk flex items-baseline justify-between gap-4 px-5 py-4"
            >
              <dt className="m-0 flex flex-col gap-1">
                <span className="text-sm font-medium">{row.label}</span>
                <span className="text-micro text-prose-faint">{row.note}</span>
              </dt>
              <dd className="text-h3 m-0 shrink-0 font-mono leading-none tracking-tight">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        <p className="text-micro text-prose-faint m-0 leading-relaxed">
          Overnight arrives as a worked list, not a voicemail box. The counts are what turn
          &ldquo;the phone rang a lot&rdquo; into a number you can plan against.
        </p>
      </figure>

      {/* 3. The triage rule */}
      <figure className="rounded-tile border-paper-edge bg-paper m-0 flex flex-col gap-5 border p-6">
        <figcaption className="text-eyebrow text-prose-faint font-mono tracking-[0.16em] uppercase">
          The rule you wrote
        </figcaption>

        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            A sample triage rule: what happens to each kind of call
          </caption>
          <thead>
            <tr className="text-micro text-prose-faint font-mono tracking-[0.16em] uppercase">
              <th scope="col" className="border-paper-edge border-b pb-2 font-normal">
                If the call is
              </th>
              <th scope="col" className="border-paper-edge border-b pb-2 pl-3 font-normal">
                Then
              </th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_RULE.map((row) => (
              <tr
                key={row.test}
                className="border-paper-edge border-b align-top last:border-0"
              >
                <th
                  scope="row"
                  className="text-prose-soft w-[46%] py-3 pr-3 text-sm leading-relaxed font-normal"
                >
                  {row.test}
                </th>
                <td className="py-3 pl-3 text-sm leading-relaxed">{row.then}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="text-micro text-prose-faint m-0 leading-relaxed">
          Written before the desk opens and agreed with you, so no agent is ever deciding on
          the night what counts as urgent.
        </p>
      </figure>
    </div>
  );
}
