/**
 * Per-topic Open Graph image for the Australian pages.
 *
 * Same mechanism as the trade pages: these pages declare their own
 * `openGraph` metadata, so they do not inherit the root image and would
 * otherwise share as a bare link.
 */

import { australiaTopic, australiaTopicSlugs } from '@/content/australia-topics';
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return australiaTopicSlugs.map((topic) => ({ topic }));
}

export async function generateImageMetadata({ params }) {
  const { topic: slug } = await params;
  const topic = australiaTopic(slug);
  return [
    {
      id: slug,
      size: OG_SIZE,
      contentType: OG_CONTENT_TYPE,
      alt: topic?.metaDescription ?? 'Universal Virtual Support',
    },
  ];
}

export default async function Image({ params }) {
  const { topic: slug } = await params;
  const topic = australiaTopic(slug);
  if (!topic) {
    return renderOgImage({
      eyebrow: 'Australia',
      title: 'Universal Virtual Support',
      accent: 'iris',
    });
  }
  return renderOgImage({
    eyebrow: `Australia · ${topic.label}`,
    title: `${topic.headline.lead} ${topic.headline.accent ?? ''}`.trim(),
    note: topic.metaDescription,
    accent: 'iris',
    badge: 'Run',
  });
}
