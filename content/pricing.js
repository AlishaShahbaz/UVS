/**
 * PRICING — the one place a rate may live.
 *
 * ## Why this file exists at all
 *
 * "answering service cost" is one of the highest-intent searches in this
 * market, and the site had no page for it. Somebody searching the cost of a
 * thing has already decided they want the thing. But a cost page is also the
 * easiest page on a site to get wrong: a number invented to fill the gap is
 * repeated by assistants, quoted back in a sales call, and then contradicted
 * at the first quote.
 *
 * So the rate lives here, behind `ready`, and nowhere else.
 *
 *   ready: false  →  the page explains how answering-service pricing works and
 *                    what moves it, and says plainly that UVS quotes per desk.
 *                    No figure appears anywhere.
 *   ready: true   →  `rates` is rendered on the page and in the FAQ.
 *
 * `verify:content` fails a production build if `ready` is true while any rate
 * is missing or still marked unverified, so a half-filled rate card cannot
 * reach the site by being forgotten. Flipping `ready` is a deliberate act by
 * the operator, not a side effect of an edit.
 *
 * ## What may go in `rates`
 *
 * Only a figure Tamoor has confirmed may be published. Not a figure from a
 * proposal, not an average, not a competitor's. If a rate is negotiable, say
 * so in `note` rather than publishing a number that is not the number.
 */

export const pricing = {
  /** Operator switch. Nothing numeric renders while this is false. */
  ready: false,

  /** ISO currency for everything in `rates`. */
  currency: 'GBP',

  /**
   * The published rate card. Each entry needs a value and a unit before
   * `ready` may be flipped. `value: null` is the honest empty state.
   */
  rates: [
    {
      key: 'desk-hour',
      label: 'Staffed desk',
      value: null,
      unit: 'per agent hour',
      note: 'Awaiting a confirmed rate.',
      unverified: true,
    },
  ],

  /** Shown wherever a rate would appear while `ready` is false. */
  placeholder: 'Quoted per desk',

  /**
   * What actually moves the price. No figures here by design — these are the
   * variables a buyer needs to understand before any number means anything,
   * and they are the same whoever they buy from.
   */
  drivers: [
    {
      factor: 'Hours covered',
      effect:
        'Evenings, weekends and public holidays cost more per hour than the working day, everywhere. Cover only the hours your own team genuinely cannot, and the bill follows.',
    },
    {
      factor: 'Volume and how it arrives',
      effect:
        'Steady volume is cheaper to staff than the same total arriving in bursts. A line that is quiet for six hours and then takes a week of calls in one morning has to be staffed for the morning.',
    },
    {
      factor: 'What the agent has to decide',
      effect:
        'Taking a message is one job. Triaging against a written rule, booking into a live diary or calling out a contractor is another, and it needs training against your process rather than a script.',
    },
    {
      factor: 'Whose systems the work happens in',
      effect:
        'Working inside your CRM, diary or dispatch platform costs more to set up than a desk that emails you a message, and far less to live with, because nothing has to be reconciled afterwards.',
    },
    {
      factor: 'Shared or dedicated',
      effect:
        'A shared desk spreads cost across clients and suits lower volume. A dedicated agent who knows only your business costs more per hour and is the only sensible answer above a certain volume.',
    },
    {
      factor: 'How the meter runs',
      effect:
        'Per minute, per call, per agent hour or per seat. Per minute rewards short calls and punishes the detailed ones; per agent hour is predictable and does not penalise a caller who needs five minutes. Compare the model before the rate.',
    },
  ],
};

/**
 * Rates that are not yet publishable. Checked by `verify:content`, which fails
 * a production build when `ready` is true and this is not empty.
 */
export function unpublishableRates() {
  if (!pricing.ready) return [];
  return pricing.rates.filter(
    (rate) =>
      rate.unverified || rate.value === null || rate.value === undefined || !rate.unit,
  );
}
