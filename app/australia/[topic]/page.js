/**
 * AUSTRALIA TOPIC PAGE.
 *
 * One route for every entry in content/australia-topics.js. The market page at
 * /australia says what the company is; these pages answer a single Australian
 * search each, and link back up.
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { company } from '@/content/company';
import { australiaTopics, australiaTopic } from '@/content/australia-topics';
import { breadcrumbSchema, faqSchema, ORG_ID } from '@/lib/schema';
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
  return australiaTopics.map((topic) => ({ topic: topic.slug }));
}

export function generateMetadata({ params }) {
  const topic = australiaTopic(params.topic);
  if (!topic) return {};
  const path = `/australia/${topic.slug}`;
  return {
    title: topic.metaTitle,
    description: topic.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: topic.metaTitle,
      description: topic.metaDescription,
      url: path,
      type: 'website',
    },
  };
}

export default function AustraliaTopicPage({ params }) {
  const topic = australiaTopic(params.topic);
  if (!topic) notFound();

  const path = `/australia/${topic.slug}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: topic.metaTitle,
      description: topic.metaDescription,
      url: `${company.url}${path}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Australia' },
    },
    breadcrumbSchema([
      { name: 'Australia', path: '/australia' },
      { name: topic.label, path },
    ]),
    faqSchema(topic.faq),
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
            <Eyebrow>
              <Link href="/australia" className="hover:underline">
                Australia
              </Link>
            </Eyebrow>
            <Headline level={1} headline={topic.headline} className="max-w-[22ch]" />
            <Lead className="text-prose-inv-soft">{topic.lead}</Lead>
          </div>
        </Container>
      </Section>

      <IntentSection
        intent="orient"
        headline={{ lead: 'What is the short answer,', accent: 'before the detail?' }}
      >
        <Prose>
          <p>{topic.answer}</p>
        </Prose>
      </IntentSection>

      {topic.sections.map((section) => (
        <IntentSection
          key={section.heading}
          intent="evaluate"
          headline={{ lead: section.heading, accent: '' }}
        >
          <Prose>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </Prose>
        </IntentSection>
      ))}

      <IntentSection
        intent="object"
        headline={{ lead: 'What do people ask', accent: 'first?' }}
      >
        <dl className="flex flex-col gap-10">
          {topic.faq.map((item) => (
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
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="primary">
              Start a conversation
            </Button>
            <Button href="/australia" variant="outline">
              Every Australian desk
            </Button>
          </div>
          <ul className="text-micro text-prose-faint flex flex-col gap-2">
            {topic.related.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-prose underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <ReviewedOn className="pt-8" />
      </IntentSection>
    </div>
  );
}
