/**
 * Open Graph image for the cost page.
 *
 * Needed for the same reason as the trade and market pages: a page that
 * declares its own `openGraph` metadata does not inherit the root image.
 */

import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og';

export const alt =
  'What an answering service costs, and the six things that move the number.';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'What it costs',
    title: 'An answering service has no price until it has a shape.',
    note: 'The four ways these services charge, and the six things that move the number.',
    accent: 'moss',
    badge: 'Run',
  });
}
