/**
 * WHAT AN ANSWERING SERVICE COSTS.
 *
 * The highest-intent search in this category that the site had no page for:
 * somebody asking the cost of a thing has already decided they want it.
 *
 * The page is built so it is useful and honest with no rate published. It
 * explains the four ways answering services charge and the six things that
 * move the number, which is what a buyer actually needs before any figure
 * means anything — and it is the part competitors leave out. The rate itself
 * lives in `content/pricing.js` behind a switch, so the day Tamoor confirms a
 * figure it appears here and in the FAQ with one edit, and until then the page
 * says plainly that UVS quotes per desk rather than inventing a number.
 */

import Link from 'next/link';
import { company } from '@/content/company';
import { pricing } from '@/content/pricing';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import {
  Container,
  Eyebrow,
  Headline,
  Lead,
  Prose,
  Section,
  Button,
} from '@/design-system';
import { IntentSection } from '@/components/sections/intent-section';
import { ReviewedOn } from '@/components/sections/reviewed-on';
import { HeroField } from '@/components/bento/hero-field';
import { MissedCallCalculator } from '@/components/sections/missed-call-calculator';

export const metadata = {
  title: { absolute: 'Answering Service Cost — What Moves the Price | UVS' },
  description:
    'What an answering service costs, and the six things that move the number: hours, how volume arrives, what the agent decides, systems, shared or dedicated.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'Answering Service Cost — What Moves the Price',
    description:
      'The four ways answering services charge, and the six things that move the number.',
    url: '/pricing',
    type: 'website',
  },
};

const MODELS = [
  {
    model: 'Per minute',
    how: 'You are billed for connected talk time, usually in a bundle with an overage rate.',
    watch:
      'Rewards the short call and punishes the useful one. A desk paid by the minute has no reason to take the five minutes a maintenance triage actually needs.',
  },
  {
    model: 'Per call',
    how: 'A flat rate for every call answered, whatever is said on it.',
    watch:
      'Simple to forecast. Check what counts as a call — wrong numbers, hang-ups and sales calls are still calls unless the contract says otherwise.',
  },
  {
    model: 'Per agent hour',
    how: 'You buy staffed time on your queue rather than events.',
    watch:
      'Predictable, and nobody is penalised for a caller who needs longer. It suits volume that is steady enough to fill the hour; very low volume pays for silence.',
  },
  {
    model: 'Per seat, dedicated',
    how: 'An agent, or a team, working only your queue.',
    watch:
      'Highest rate per hour and the only sensible answer above a certain volume, because a shared agent cannot hold the detail of a complex process.',
  },
];

const FAQ = [
  {
    q: 'How much does an answering service cost?',
    a: 'It depends far more on the pricing model than on the provider. The same desk can look cheap per minute and expensive per hour, so compare the model first: per minute, per call, per agent hour, or a dedicated seat. Then compare what each one includes out of hours.',
  },
  {
    q: 'Why will nobody publish a straight number?',
    a: 'Because the honest answer is a range until somebody knows your hours, your volume and what the agent has to decide. A single published figure is either the cheapest possible shape of the service or a number that changes at the first quote.',
  },
  {
    q: 'What makes an answering service more expensive?',
    a: 'Six things, in roughly this order: the hours covered, whether volume arrives steadily or in bursts, how much the agent has to decide rather than record, whether the work happens in your systems, dedicated rather than shared staffing, and the pricing model itself.',
  },
  {
    q: 'Is a cheaper per-minute rate actually cheaper?',
    a: 'Not reliably. Per minute looks cheapest on a quiet line and becomes the most expensive option the moment calls get longer, which is exactly what happens when a desk starts doing something useful like triage or booking rather than taking messages.',
  },
  {
    q: 'What does UVS charge?',
    a: 'We quote per desk rather than publishing a rate, and so does everyone else in this market — because the hours, the volume, what the agent has to decide and which systems they work in all change the answer. Send a week of real call numbers and the model comes back with a rate attached.',
  },
];

export default function PricingPage() {
  const jsonLd = [
    breadcrumbSchema([{ name: 'Pricing', path: '/pricing' }]),
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: `Answering service cost — ${company.name}`,
      description: metadata.description,
      url: `${company.url}/pricing`,
      isPartOf: { '@type': 'WebSite', url: company.url, name: company.name },
    },
    faqSchema(FAQ),
  ];

  return (
    <div data-accent="moss">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Section register="ink" size="loose" overlap className="border-ink-edge border-b">
        <HeroField />
        <Container className="relative">
          <div className="flex flex-col gap-7">
            <Eyebrow>What it costs</Eyebrow>
            <Headline
              level={1}
              headline={{
                lead: 'An answering service has no price',
                accent: 'until it has a shape.',
              }}
              className="max-w-[20ch]"
            />
            <Lead className="text-prose-inv-soft">
              The same desk can be the cheapest or the most expensive quote you get,
              depending on how it is metered. Here is how the charging works, and the six
              things that actually move the number.
            </Lead>
          </div>
        </Container>
      </Section>

      <IntentSection
        intent="orient"
        headline={{ lead: 'How do answering services', accent: 'charge?' }}
        lead="Compare the model before the rate. A number quoted in a different model is not a comparison, and this is where most of the confusion in this market lives."
      >
        <div className="rounded-tile border-paper-edge overflow-hidden border">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">How answering services charge</caption>
            <thead>
              <tr className="border-paper-edge bg-paper-sunk border-b">
                <th
                  scope="col"
                  className="text-eyebrow text-prose-faint px-5 py-3 font-mono tracking-[0.14em] uppercase"
                >
                  Model
                </th>
                <th
                  scope="col"
                  className="text-eyebrow text-prose-faint px-5 py-3 font-mono tracking-[0.14em] uppercase"
                >
                  How it bills
                </th>
                <th
                  scope="col"
                  className="text-eyebrow text-prose-faint px-5 py-3 font-mono tracking-[0.14em] uppercase"
                >
                  What to watch
                </th>
              </tr>
            </thead>
            <tbody>
              {MODELS.map((row) => (
                <tr
                  key={row.model}
                  className="border-paper-edge border-b align-top last:border-0"
                >
                  <th scope="row" className="text-h4 w-[18%] px-5 py-4 font-medium">
                    {row.model}
                  </th>
                  <td className="text-prose-soft w-[34%] px-5 py-4 leading-relaxed">
                    {row.how}
                  </td>
                  <td className="text-prose-soft px-5 py-4 leading-relaxed">{row.watch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </IntentSection>

      <IntentSection
        intent="evaluate"
        headline={{ lead: 'What moves', accent: 'the number?' }}
        lead="These are the same whoever you buy from, so they are also the questions to ask a provider who has quoted you something."
        register="sunk"
      >
        <dl className="flex flex-col gap-8">
          {pricing.drivers.map((driver) => (
            <div key={driver.factor} className="flex flex-col gap-2">
              <dt className="text-h4 font-medium">{driver.factor}</dt>
              <dd className="text-prose-soft leading-relaxed">{driver.effect}</dd>
            </div>
          ))}
        </dl>
      </IntentSection>

      <IntentSection
        intent="evaluate"
        headline={{ lead: 'What are the calls', accent: 'you miss actually worth?' }}
        lead="A rate only means something next to the thing it replaces. Put in your own figures and see what the calls you are already losing add up to."
      >
        <MissedCallCalculator />
      </IntentSection>

      <IntentSection
        intent="understand"
        headline={{ lead: 'What do we charge?', accent: '' }}
      >
        <Prose>
          {pricing.ready ? (
            <>
              <p>Our published rate:</p>
              <ul>
                {pricing.rates.map((rate) => (
                  <li key={rate.key}>
                    <strong>{rate.label}:</strong> {rate.value} {rate.unit}
                    {rate.note ? ` — ${rate.note}` : ''}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p>
                <strong>{pricing.placeholder}</strong> — and you will notice nobody else in
                this market publishes a headline rate either. That is not evasion. It is
                that all six factors above change the answer, so a single number on a page
                is either the cheapest possible shape of the service or a figure that moves
                the moment anybody looks at your actual hours.
              </p>
              <p>
                There is one number worth knowing before you compare any quote, and it is
                already running: every call that rings out is a job that went to whoever
                answered instead. Covered around the clock if you need it, that number goes
                to nearly nothing — and against most quotes in this market, the calls
                recovered in the first month are the argument, not the rate.
              </p>
              <p>
                So send a week of real call data — how many arrived, when, and how many went
                unanswered — and you get a coverage model with a rate attached to it, built
                on your numbers rather than an estimate of them.
              </p>
            </>
          )}
          <p>
            If you are comparing quotes, the useful question is not whose rate is lower. It
            is which model each one is quoting in, what happens to the price out of hours,
            and whether the agent is allowed to do the thing you actually need doing —
            booking, triaging or calling a contractor — or only to take a message about it.
          </p>
        </Prose>
      </IntentSection>

      <IntentSection
        intent="object"
        headline={{ lead: 'What do people ask', accent: 'about cost?' }}
      >
        <dl className="flex flex-col gap-10">
          {FAQ.map((item) => (
            <div key={item.q} className="flex flex-col gap-3">
              <dt className="text-h4 font-medium">{item.q}</dt>
              <dd className="text-prose-soft leading-relaxed">{item.a}</dd>
            </div>
          ))}
        </dl>
      </IntentSection>

      <IntentSection
        intent="act"
        headline={{ lead: 'Send a week of numbers,', accent: 'get a rate back.' }}
        lead="Calls answered, calls missed, and the hours they landed in. That is enough to size a desk and price it."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="primary">
            Get a quote
          </Button>
          <Button href="/operations/answering-service" variant="outline">
            How the desk works
          </Button>
        </div>
        <p className="text-micro text-prose-faint mt-6">
          Costing a specific desk?{' '}
          <Link
            href="/operations/after-hours-answering"
            className="underline underline-offset-4"
          >
            After-hours answering
          </Link>
          ,{' '}
          <Link
            href="/operations/virtual-receptionist"
            className="underline underline-offset-4"
          >
            virtual receptionist
          </Link>{' '}
          and{' '}
          <Link href="/answering/small-business" className="underline underline-offset-4">
            small business answering
          </Link>{' '}
          each price differently.
        </p>
        <ReviewedOn className="pt-8" />
      </IntentSection>
    </div>
  );
}
