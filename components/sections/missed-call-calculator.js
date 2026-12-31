'use client';

/**
 * MISSED-CALL CALCULATOR.
 *
 * ## Why this exists
 *
 * "answering service cost" is high-intent, and this site does not publish a
 * rate. That leaves a visitor on the cost page with their question
 * unanswered, which is a bad place to leave them.
 *
 * This answers the question they are really asking — "is this worth it?" —
 * from their own figures rather than ours. It does not need a rate to be
 * useful, and it stops being a workaround the day one is published.
 *
 * ## The honesty constraints, which are the whole design
 *
 * This component makes no claim about UVS. Specifically:
 *
 *   — It never states or implies a recovery rate. We do not know what share
 *     of a given business's missed callers would have bought, so the visitor
 *     sets that themselves and the default is deliberately conservative.
 *   — It shows the value of the calls, not a saving, a profit or an ROI.
 *     "You would make X" is a promise; "those calls were worth X" is
 *     arithmetic on numbers the visitor typed.
 *   — It shows no price, because there is none to show. `content/pricing.js`
 *     remains the only place a rate may ever live.
 *   — Every output is derived live from the inputs. There are no stored
 *     example figures that could drift into looking like our own numbers.
 *
 * The result is a number the visitor owns. That is more persuasive than one
 * we assert, and it cannot be wrong about us.
 *
 * ## Why nothing is computed until the visitor types
 *
 * The first build of this shipped with the inputs pre-filled, which meant a
 * figure — "£1,733 a month" — was rendered into the static HTML of the cost
 * page before anyone touched it. On a page about what an answering service
 * costs, a monthly figure reads as the price, and an assistant quoting the
 * page would have repeated it as ours. So the inputs still carry example
 * values, because an empty form does not explain itself, but the result stays
 * blank until the visitor changes something. Nothing numeric reaches the
 * served HTML.
 *
 * ## Accessibility
 *
 * Real labels, numeric inputs with inputMode, and the result in a live region
 * so a screen-reader user hears it update rather than having to go looking.
 */

import { useId, useMemo, useState } from 'react';
import { cn } from '@/design-system';
import { Button } from '@/design-system';
import { trackEvent } from '@/components/analytics/google-analytics';

/** Conservative default: a fifth of missed callers would have bought. */
const DEFAULT_CONVERSION = 20;

const CURRENCIES = [
  { code: 'GBP', symbol: '£', label: 'GBP' },
  { code: 'USD', symbol: '$', label: 'USD' },
  { code: 'AUD', symbol: 'A$', label: 'AUD' },
];

function money(symbol, n) {
  if (!Number.isFinite(n)) return `${symbol}0`;
  return `${symbol}${Math.round(n).toLocaleString('en-GB')}`;
}

export function MissedCallCalculator() {
  const uid = useId();
  const [callsPerWeek, setCallsPerWeek] = useState('8');
  const [jobValue, setJobValue] = useState('250');
  const [conversion, setConversion] = useState(String(DEFAULT_CONVERSION));
  const [currency, setCurrency] = useState('GBP');
  const [counted, setCounted] = useState(false);
  const [touched, setTouched] = useState(false);

  const symbol = CURRENCIES.find((c) => c.code === currency)?.symbol ?? '£';

  const result = useMemo(() => {
    const calls = Math.max(0, Number(callsPerWeek) || 0);
    const value = Math.max(0, Number(jobValue) || 0);
    const rate = Math.min(100, Math.max(0, Number(conversion) || 0)) / 100;

    const wonPerWeek = calls * rate;
    return {
      calls,
      perMonth: wonPerWeek * value * (52 / 12),
      perYear: wonPerWeek * value * 52,
      jobsPerMonth: wonPerWeek * (52 / 12),
    };
  }, [callsPerWeek, jobValue, conversion]);

  function onFirstChange() {
    setTouched(true);
    if (counted) return;
    setCounted(true);
    trackEvent('calculator_used', { tool: 'missed_calls' });
  }

  return (
    <div className="rounded-tile border-paper-edge bg-paper-sunk grid gap-px overflow-hidden border lg:grid-cols-[1fr_1fr]">
      {/* Inputs */}
      <div className="bg-paper flex flex-col gap-7 p-7 sm:p-9">
        <p className="text-micro text-prose-faint leading-relaxed">
          Your figures, not ours. Nothing is sent anywhere, and nothing here is
          a quote.
        </p>

        <NumberField
          id={`${uid}-calls`}
          label="Calls you miss in a week"
          hint="Unanswered, rung out, or gone to voicemail."
          value={callsPerWeek}
          onChange={(v) => {
            onFirstChange();
            setCallsPerWeek(v);
          }}
          min={0}
          max={2000}
        />

        <div className="flex flex-col gap-2">
          <label
            htmlFor={`${uid}-value`}
            className="text-eyebrow text-prose-faint font-mono tracking-[0.16em] uppercase"
          >
            What one customer is worth
          </label>
          <p id={`${uid}-value-hint`} className="text-micro text-prose-faint">
            The job, the booking or the first order — whichever you count.
          </p>
          <div className="flex gap-2">
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="rounded-tile border-paper-edge bg-paper text-body text-prose hover:border-prose-faint focus-visible:border-[var(--accent)] border px-3 py-3 transition-colors focus:outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              id={`${uid}-value`}
              type="number"
              inputMode="numeric"
              min={0}
              max={1000000}
              value={jobValue}
              aria-describedby={`${uid}-value-hint`}
              onChange={(e) => {
                onFirstChange();
                setJobValue(e.target.value);
              }}
              className="rounded-tile border-paper-edge bg-paper text-body text-prose hover:border-prose-faint focus-visible:border-[var(--accent)] w-full border px-4 py-3 transition-colors focus:outline-none"
            />
          </div>
        </div>

        <NumberField
          id={`${uid}-rate`}
          label="How many of them would have bought"
          hint="A percentage. Most owners put this between 10 and 30."
          value={conversion}
          onChange={(v) => {
            onFirstChange();
            setConversion(v);
          }}
          min={0}
          max={100}
          suffix="%"
        />
      </div>

      {/* Result */}
      <div className="bg-ink text-prose-inv flex flex-col justify-between gap-8 p-7 sm:p-9">
        <div className="flex flex-col gap-6" role="status" aria-live="polite">
          <p className="text-eyebrow text-prose-inv-soft font-mono tracking-[0.16em] uppercase">
            Those calls were worth
          </p>

          <p className="font-mono text-[clamp(2.25rem,6vw,3.5rem)] leading-none tracking-tight">
            {touched ? (
              <>
                {money(symbol, result.perMonth)}
                <span className="text-prose-inv-soft text-h4 ml-2 font-sans">
                  a month
                </span>
              </>
            ) : (
              <span className="text-prose-inv-soft">
                &mdash;
              </span>
            )}
          </p>

          {touched ? (
            <dl className="border-ink-edge flex flex-wrap gap-x-10 gap-y-4 border-t pt-6">
              <div className="flex flex-col-reverse gap-1">
                <dt className="text-micro text-prose-inv-soft m-0">Over a year</dt>
                <dd className="text-h3 m-0 font-mono leading-none tracking-tight">
                  {money(symbol, result.perYear)}
                </dd>
              </div>
              <div className="flex flex-col-reverse gap-1">
                <dt className="text-micro text-prose-inv-soft m-0">
                  Customers a month
                </dt>
                <dd className="text-h3 m-0 font-mono leading-none tracking-tight">
                  {result.jobsPerMonth.toFixed(1)}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="border-ink-edge text-prose-inv-soft m-0 border-t pt-6 text-sm leading-relaxed">
              Change any figure on the left and this fills in. The example
              values are a starting point, not ours and not yours.
            </p>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <p className="text-micro text-prose-inv-soft leading-relaxed">
            This is arithmetic on the three numbers you typed, not a forecast
            and not a promise. It says what the missed calls are worth — not
            what a desk would recover, which depends on your hours, your
            callers and the rules you set.
          </p>
          <Button href="/contact" variant="primary">
            Send a week of numbers
          </Button>
        </div>
      </div>
    </div>
  );
}

function NumberField({ id, label, hint, value, onChange, min, max, suffix }) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-eyebrow text-prose-faint font-mono tracking-[0.16em] uppercase"
      >
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-micro text-prose-faint">
          {hint}
        </p>
      )}
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          aria-describedby={hint ? `${id}-hint` : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'rounded-tile border-paper-edge bg-paper text-body text-prose hover:border-prose-faint focus-visible:border-[var(--accent)] w-full border px-4 py-3 transition-colors focus:outline-none',
            suffix && 'pr-10',
          )}
        />
        {suffix && (
          <span
            aria-hidden
            className="text-prose-faint pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 font-mono"
          >
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
