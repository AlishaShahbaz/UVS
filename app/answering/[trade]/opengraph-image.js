/**
 * Per-trade Open Graph image.
 *
 * Without this file these pages carried no og:image at all. The root
 * `app/opengraph-image.js` is attached to the root segment, and a child page
 * that declares its own `openGraph` metadata does not inherit it — which is
 * why every other section (services, operations, industries) has one of these
 * and why the trade pages were the only money pages rendering as a bare link
 * when shared. Same mechanism, same helper, no new design decisions.
 */

import { tradeBySlug, tradeSlugs } from '@/content/trades';
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return tradeSlugs.map((trade) => ({ trade }));
}

export async function generateImageMetadata({ params }) {
  const { trade: slug } = await params;
  const trade = tradeBySlug[slug];
  return [
    {
      id: slug,
      size: OG_SIZE,
      contentType: OG_CONTENT_TYPE,
      alt: trade?.metaDescription ?? 'Universal Virtual Support',
    },
  ];
}

export default async function Image({ params }) {
  const { trade: slug } = await params;
  const trade = tradeBySlug[slug];
  if (!trade) {
    return renderOgImage({
      eyebrow: 'Answering',
      title: 'Universal Virtual Support',
      accent: 'ember',
    });
  }
  return renderOgImage({
    eyebrow: `${trade.label} answering`,
    title: `${trade.headline.lead} ${trade.headline.accent ?? ''}`.trim(),
    note: trade.metaDescription,
    accent: 'ember',
    badge: 'Run',
  });
}
