/**
 * ROOT LAYOUT.
 *
 * Type choice is the site's signature and worth stating plainly:
 *   Inter Tight  — UI and headlines. Tight, neutral, holds at display size.
 *   Instrument Serif italic — exactly one phrase per headline. This is the
 *     memorable half of the design, and it only stays memorable because it is
 *     rationed to one use per heading.
 *   JetBrains Mono — eyebrows, figures, labels. The instrument register.
 *
 * All three load through next/font, so they are self-hosted, preloaded and
 * emit no third-party request. Fonts are the largest render-blocking asset on
 * most marketing sites; treating them as a performance decision rather than a
 * brand decision is the reason this one is fast.
 */

import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { company } from '@/content/company';
import { GoogleAnalytics } from '@/components/analytics/google-analytics';
import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: `${company.name} — support and AI engineering`,
    template: `%s | ${company.short}`,
  },
  description:
    'We build the systems — AI, software and campaigns — then staff the queues they create. Chat, voice, email, orders, sales and back office, to a service level you set.',
  applicationName: company.name,
  authors: [{ name: company.name }],
  openGraph: {
    type: 'website',
    siteName: company.name,
    locale: 'en_GB',
    url: company.url,
  },
  twitter: { card: 'summary_large_image' },
  /* Site verification. Google has a named field; Bing does not, so its tag
     goes through `other`, which Next renders as a plain meta tag. Both are
     public strings by design — they prove control of the site to the engine
     and carry nothing else. */
  verification: {
    google: 'AW_K9P9gms67VELL4SZ4qkriFV7pZpp95Bxf5fJstlE',
    other: { 'msvalidate.01': 'D681C743EC4C9E3D597B74B70353EC5F' },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: '/' },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfaf8' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0b0d' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      {/* The brand accent lives on <body>, not on a page wrapper.
       *
       * The header and footer are siblings of <main>, so anything scoped inside
       * a page could never reach them — and for a while nothing did: both were
       * resolving `--accent` to the neutral `:root` fallback, which rendered the
       * logo's accent arc, the active nav underline and every footer hover in
       * plain white instead of iris.
       *
       * Setting it here gives the whole document a default. Pages still set
       * their own `data-accent` on their wrapper, which wins inside that subtree
       * by proximity — so a service page tints itself while the chrome around it
       * stays on the brand hue, which is what a logo should do. */}
      <body data-accent="iris" className="min-h-screen antialiased">
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
