/**
 * FOOTER — the site index, and the last statement of the model.
 *
 * Deliberately large. On a site where the value is in twenty-one specific pages
 * rather than one general one, the footer is a real navigation surface and a
 * real internal-linking surface. Hiding it behind four columns of "Company"
 * links wastes both.
 */

import Link from 'next/link';
import { footerNav } from '@/content/navigation';
import { company } from '@/content/company';
import { Container } from '@/design-system';
import { Logo } from '@/components/brand/logo';
import { SocialLinks } from '@/components/brand/socials';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-register="ink" className="border-ink-edge border-t">
      <Container size="wide" className="pt-16 pb-10 md:pt-24 md:pb-12">
        {/* The model, restated. */}
        <div className="border-paper-edge grid gap-10 border-b pb-14 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div className="flex flex-col gap-6">
            {/* Full lockup here — 40px is the size at which the descriptor is
                legible, so the footer is where the company name is spelled out. */}
            <Logo size={40} descriptor />
            <p className="text-h2 leading-[1.05] font-medium [text-wrap:balance]">
              We build the system.{' '}
              <span className="accent-phrase text-prose-soft">Then we run it.</span>
            </p>
          </div>
          <div className="flex flex-col justify-end gap-4">
            <p className="text-micro text-prose-soft measure leading-relaxed">
              {company.positioning.body}
            </p>
            <Link
              href="/contact"
              className="bg-prose text-micro text-paper inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 font-medium transition-opacity hover:opacity-90"
            >
              Start a conversation
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        {/* The index. */}
        <nav
          aria-label="Footer"
          className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4"
        >
          {footerNav.map((column) => (
            <div key={column.title}>
              <p className="text-eyebrow text-prose-faint font-mono tracking-[0.16em] uppercase">
                {column.title}
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-micro text-prose-soft hover:text-prose transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Contact routes, and the social links alongside them.

            No postal address, here or anywhere else on the site — it was pulled
            from the footer, then the contact page, then the Organization JSON-LD
            and llms.txt. See the note in content/company.js before re-adding it.

            The socials sit in this row rather than in the bar below, which left
            the bar carrying nothing but the copyright line.

            Flex with space-around rather than the four-column grid used above:
            the grid put both emails in columns one and two and pushed the
            socials to the far right edge, leaving a void across the middle.
            Three blocks of unequal width read better evenly distributed than
            snapped to a column track. */}
        <div className="border-paper-edge flex flex-col gap-8 border-t pt-10 lg:flex-row lg:items-start lg:justify-around lg:gap-10">
          {company.emails.map((route) => (
            <div key={route.key} className="flex flex-col gap-2">
              <p className="text-eyebrow text-prose-faint font-mono tracking-[0.16em] uppercase">
                {route.label}
              </p>
              <a
                href={`mailto:${route.address}`}
                className="text-micro text-prose-soft hover:text-prose break-all transition-colors"
              >
                {route.address}
              </a>
            </div>
          ))}

          <div className="flex flex-col gap-2">
            <p className="text-eyebrow text-prose-faint font-mono tracking-[0.16em] uppercase">
              Elsewhere
            </p>
            <SocialLinks size={19} />
          </div>
        </div>

        {/* Copyright alone, centred — the only thing left in the bottom bar. */}
        <div className="border-paper-edge text-micro text-prose-faint mt-10 border-t pt-8">
          <p className="text-center">
            © {year} {company.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
