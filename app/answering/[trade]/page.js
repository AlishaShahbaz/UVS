/**
 * TRADE ANSWERING PAGE.
 *
 * One template, three pages, and the content file carries everything that
 * differs — which is most of it. See content/trades.js for why these are not
 * the same page with the noun swapped.
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { tradeBySlug, tradeSlugs, trades } from '@/content/trades';
import { operationBySlug } from '@/content/operations';
import { company } from '@/content/company';
import { breadcrumbSchema, areaServed, ORG_ID } from '@/lib/schema';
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

export function generateStaticParams() {
  return tradeSlugs.map((trade) => ({ trade }));
}

export async function generateMetadata({ params }) {
  const { trade: slug } = await params;
  const trade = tradeBySlug[slug];
  if (!trade) return {};
  return {
    title: { absolute: `${trade.metaTitle} | ${company.short}` },
    description: trade.metaDescription,
    alternates: { canonical: `/answering/${trade.slug}` },
    openGraph: {
      title: trade.metaTitle,
      description: trade.metaDescription,
      url: `/answering/${trade.slug}`,
      type: 'website',
    },
  };
}

export default async function TradePage({ params }) {
  const { trade: slug } = await params;
  const trade = tradeBySlug[slug];
  if (!trade) notFound();

  const desks = trade.related.map((s) => operationBySlug[s]).filter(Boolean);
  const siblings = trades.filter((t) => t.slug !== trade.slug);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: trade.metaTitle,
      serviceType: `${trade.label} answering service`,
      description: trade.metaDescription,
      url: `${company.url}/answering/${trade.slug}`,
      provider: { '@id': ORG_ID },
      areaServed,
    },
    breadcrumbSchema([
      { name: 'Run', path: '/operations' },
      { name: `${trade.label} answering`, path: `/answering/${trade.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: trade.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <div data-accent="ember">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Section register="ink" size="loose" overlap className="border-ink-edge border-b">
        <HeroField />
        <Container className="relative">
          <div className="flex flex-col gap-7">
            <Eyebrow>{trade.label} answering</Eyebrow>
            <Headline level={1} headline={trade.headline} className="max-w-[22ch]" />
            <Lead className="text-prose-inv-soft">{trade.intro}</Lead>
          </div>
        </Container>
      </Section>

      <IntentSection
        intent="qualify"
        headline={{ lead: 'Who is this', accent: 'written for?' }}
      >
        <Prose>
          <p>{trade.forWhom}</p>
        </Prose>
      </IntentSection>

      <IntentSection
        intent="evaluate"
        headline={{ lead: trade.triageTitle, accent: '' }}
        lead={trade.triageLead}
        register="sunk"
      >
        {/* A table rather than a list, deliberately. The triage rule answers
            the question people actually search — what counts as an emergency
            for this trade — and a two-column table is the format featured
            snippets and AI answers quote. The 27 Dec 2026 audit found no table
            anywhere on the site; this is the same content, in a shape that can
            be lifted. */}
        <div className="rounded-tile border-paper-edge overflow-hidden border">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{trade.triageTitle}</caption>
            <thead>
              <tr className="border-paper-edge bg-paper-sunk border-b">
                <th
                  scope="col"
                  className="text-eyebrow text-prose-faint px-5 py-3 font-mono tracking-[0.14em] uppercase"
                >
                  If the call is
                </th>
                <th
                  scope="col"
                  className="text-eyebrow text-prose-faint px-5 py-3 font-mono tracking-[0.14em] uppercase"
                >
                  What happens
                </th>
              </tr>
            </thead>
            <tbody>
              {trade.triage.map((item) => (
                <tr
                  key={item.label}
                  className="border-paper-edge border-b align-top last:border-0"
                >
                  <th scope="row" className="text-h4 w-[32%] px-5 py-4 font-medium">
                    {item.label}
                  </th>
                  <td className="text-prose-soft px-5 py-4 leading-relaxed">{item.body}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </IntentSection>

      <IntentSection intent="understand" headline={{ lead: trade.flowTitle, accent: '' }}>
        <ol className="flex flex-col gap-5">
          {trade.flow.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span className="text-eyebrow text-prose-faint pt-1 font-mono">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-prose-soft leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </IntentSection>

      <IntentSection
        intent="justify"
        headline={{ lead: trade.changesTitle, accent: '' }}
        register="sunk"
      >
        <dl className="flex flex-col gap-8">
          {trade.changes.map((item) => (
            <div key={item.label} className="flex flex-col gap-2">
              <dt className="text-h4 font-medium">{item.label}</dt>
              <dd className="text-prose-soft leading-relaxed">{item.body}</dd>
            </div>
          ))}
        </dl>
      </IntentSection>

      <IntentSection
        intent="object"
        headline={{ lead: 'What do owners', accent: 'ask before signing?' }}
      >
        <dl className="flex flex-col gap-10">
          {trade.faq.map((item) => (
            <div key={item.q} className="flex flex-col gap-3">
              <dt className="text-h4 font-medium">{item.q}</dt>
              <dd className="text-prose-soft leading-relaxed">{item.a}</dd>
            </div>
          ))}
        </dl>
      </IntentSection>

      <IntentSection
        intent="extend"
        headline={{ lead: 'Which desks', accent: 'sit behind this page?' }}
        lead="A trade line is one shape of the same staffed desk. These are the others."
        register="sunk"
      >
        <ul className="rounded-tile border-paper-edge bg-paper-edge grid gap-px overflow-hidden border sm:grid-cols-3">
          {desks.map((desk) => (
            <li key={desk.slug} className="bg-paper">
              <Link
                href={`/operations/${desk.slug}`}
                className="hover:bg-paper-sunk flex h-full flex-col gap-2 p-6 transition-colors"
              >
                <span className="text-h4 font-medium">{desk.title}</span>
                <span className="text-micro text-prose-faint leading-relaxed">
                  {desk.summary}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-micro text-prose-faint mt-8 leading-relaxed">
          Other trades:{' '}
          {siblings.map((s, i) => (
            <span key={s.slug}>
              {i > 0 && ' · '}
              <Link href={`/answering/${s.slug}`} className="underline underline-offset-4">
                {s.label} answering service
              </Link>
            </span>
          ))}{' '}
          ·{' '}
          <Link href="/industries/home-services" className="underline underline-offset-4">
            all home services
          </Link>
          {(trade.alsoSee ?? []).map((item) => (
            <span key={item.href}>
              {' · '}
              <Link href={item.href} className="underline underline-offset-4">
                {item.label}
              </Link>
            </span>
          ))}
        </p>
      </IntentSection>

      <IntentSection
        intent="act"
        headline={{ lead: 'Send a week of calls,', accent: 'we will send back the rule.' }}
        lead="The fastest way to start is to write down what you would want woken up for. We will turn that into a triage rule and tell you what the cover would look like."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="primary">
            Start a conversation
          </Button>
          <Button href="/operations/after-hours-answering" variant="outline">
            See after-hours answering
          </Button>
        </div>
        <ReviewedOn className="pt-8" />
      </IntentSection>
    </div>
  );
}
