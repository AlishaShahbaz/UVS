/**
 * AUSTRALIA.
 *
 * A market page, not a location page. There is no branch to visit and no
 * Google Business Profile behind it, so it makes no local claim it cannot
 * support — the one fact it states about place is that the company is
 * registered in Australia, which the terms page already relies on.
 *
 * It exists because the Australian search results for this category are the
 * least contested of the three markets: virtual receptionist runs at a
 * difficulty of 10 in Australia against 41 in the United States, and
 * after-hours answering at 4. The page targets that gap and sends the visitor
 * on to the desk pages, which is also where its internal links go.
 */

import Link from 'next/link';
import { company } from '@/content/company';
import { breadcrumbSchema, ORG_ID } from '@/lib/schema';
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

export const metadata = {
  title: 'Virtual Receptionist & Support Desks in Australia',
  description:
    'Outsourced reception, answering and back-office desks for Australian businesses, covering the hours your own team cannot. An Australian-registered company.',
  alternates: { canonical: '/australia' },
  openGraph: {
    title: 'Virtual Receptionist & Support Desks in Australia',
    description:
      'Outsourced reception, answering and back-office desks for Australian businesses, covering the hours your own team cannot.',
    url: '/australia',
    type: 'website',
  },
};

const DESKS = [
  {
    href: '/australia/virtual-receptionist',
    title: 'Virtual receptionist',
    body: 'A trained receptionist answering in your company name — greeting, screening, transferring and booking into your calendar, on Australian hours.',
  },
  {
    href: '/australia/legal-receptionist',
    title: 'Legal receptionist',
    body: 'Intake for Australian law firms: the matter taken properly, conflict details captured, urgent matters escalated, and no advice given at the desk.',
  },
  {
    href: '/operations/answering-service',
    title: 'Answering service',
    body: 'Every call answered by a person rather than a voicemail box, with messages delivered the way you ask for them.',
  },
  {
    href: '/operations/after-hours-answering',
    title: 'After-hours answering',
    body: 'Cover for evenings, weekends and public holidays, with urgent calls escalated by rules you write.',
  },
  {
    href: '/operations/live-chat-support',
    title: 'Live chat support',
    body: 'Staffed chat on your site, with the repetitive share handled by an AI layer and the rest by a person.',
  },
  {
    href: '/operations/data-entry',
    title: 'Data entry and back office',
    body: 'Document processing and data operations, automated where it is safe to automate and reviewed where it is not.',
  },
];

const FAQ = [
  {
    q: 'Do you have an office in Australia?',
    a: 'Universal Virtual Support is an Australian-registered company, and our terms are governed by Queensland law. The desks themselves are staffed offshore and the work is delivered remotely — there is no branch for customers to visit, and we would rather say so than imply otherwise.',
  },
  {
    q: 'Can you answer calls during Australian business hours?',
    a: 'Yes. Australian business hours fall overnight where the desks are staffed, so they are covered by a shift rather than by asking a day team to stay late. That is a rostering decision we make, not something your callers experience.',
  },
  {
    q: 'What is the difference between a virtual receptionist and an answering service?',
    a: 'An answering service takes the call and passes on the message. A virtual receptionist works as part of your front desk: greeting in your company name, screening, transferring to the right person and booking into your calendar. The second costs more and is worth it where calls need to be acted on rather than recorded.',
  },
  {
    q: 'Will our callers know the team is not in Australia?',
    a: 'Agents answer in your company name using the greeting you supply, and our team is native in English. We do not claim a local accent or a local address, and we do not script agents to pretend to be somewhere they are not.',
  },
  {
    q: 'How do you handle Australian privacy obligations?',
    a: 'Data handling, retention and the boundaries around client records are set out on our privacy page, including the five-year retention that Australian tax law requires for business records. Where your own obligations are stricter, those go in the contract and the desk is built around them.',
  },
];

export default function AustraliaPage() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Outsourced support desks for Australian businesses',
      description: metadata.description,
      url: `${company.url}/australia`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Australia' },
    },
    breadcrumbSchema([{ name: 'Australia', path: '/australia' }]),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <div data-accent="iris">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Section register="ink" size="loose" overlap className="border-ink-edge border-b">
        <HeroField />
        <Container className="relative">
          <div className="flex flex-col gap-7">
            <Eyebrow>Australia</Eyebrow>
            <Headline
              level={1}
              headline={{
                lead: 'A virtual receptionist in Australia',
                accent: 'is a roster, not a desk in a room.',
              }}
              className="max-w-[20ch]"
            />
            <Lead className="text-prose-inv-soft">
              Outsourced reception, answering and back-office desks for Australian
              businesses — covering the hours your own team cannot, under your own name.
            </Lead>
          </div>
        </Container>
      </Section>

      <IntentSection
        intent="orient"
        headline={{ lead: 'What is this,', accent: 'stated plainly?' }}
        lead="Australian businesses lose the same calls everyone else does: the ones that arrive after five, during a job, or while the one person who answers the phone is on another call."
      >
        <Prose>
          <p>
            Universal Virtual Support is an Australian-registered company. We staff desks —
            reception, answering, chat, email and back office — for businesses that have
            more inbound work than hours to answer it in. The team works offshore and the
            work is delivered remotely, which is how the cost sits where it does.
          </p>
          <p>
            There is no branch to walk into, so this page will never appear in the map
            results, and we are not going to pretend otherwise. What we can do is answer the
            phone every time it rings, in your company name, at an hour your own team is
            asleep.
          </p>
        </Prose>
      </IntentSection>

      <IntentSection
        intent="evaluate"
        headline={{ lead: 'Which desks do Australian businesses', accent: 'ask for most?' }}
        lead="Each one is a staffed queue with a service level you set, not a package."
      >
        <ul className="rounded-tile border-paper-edge bg-paper-edge grid gap-px overflow-hidden border sm:grid-cols-2">
          {DESKS.map((desk) => (
            <li key={desk.href} className="bg-paper">
              <Link
                href={desk.href}
                className="group hover:bg-paper-sunk flex h-full flex-col gap-2 p-6 transition-colors"
              >
                <span className="text-h4 font-medium">{desk.title}</span>
                <span className="text-micro text-prose-faint leading-relaxed">
                  {desk.body}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </IntentSection>

      <IntentSection
        intent="object"
        headline={{ lead: 'What do Australian callers', accent: 'ask first?' }}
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
        headline={{ lead: 'Tell us the volume,', accent: 'we will tell you the shape.' }}
        lead="Send a week of real numbers — calls answered, calls missed, the hours they landed in — and we will come back with a coverage model."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="primary">
            Start a conversation
          </Button>
          <Button href="/operations" variant="outline">
            See every desk
          </Button>
        </div>
        <ReviewedOn className="pt-8" />
      </IntentSection>
    </div>
  );
}
