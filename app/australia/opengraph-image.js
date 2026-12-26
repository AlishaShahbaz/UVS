/**
 * Open Graph image for the Australia market page.
 *
 * Same reason as the trade pages: this page declares its own `openGraph`
 * metadata, so it does not inherit the root image and was rendering as a bare
 * link when shared.
 */

import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og';

export const alt =
  'Outsourced reception, answering and back-office desks for Australian businesses.';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Australia',
    title: 'Desks that cover the hours your own team cannot.',
    note: 'Reception, answering and back-office desks for Australian businesses. An Australian-registered company.',
    accent: 'iris',
    badge: 'Run',
  });
}
