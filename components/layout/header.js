'use client';

/**
 * HEADER — a mega menu that states the two halves.
 *
 * The navigation is the positioning. "Build" and "Run" are not clever labels
 * for Services and Support; they are the two halves of the business, and a
 * visitor should understand the model from the menu before reading a word of
 * the homepage.
 *
 * Behaviour notes worth keeping:
 *   — Hover opens on desktop, but click also works, and Escape always closes.
 *     Hover-only mega menus are unusable with a keyboard and on touch.
 *   — A short close delay stops the panel snapping shut when the pointer
 *     crosses the gap between the trigger and the panel.
 *   — The panel is one shared element that re-renders per section rather than
 *     four stacked panels, so only one thing can ever be open.
 */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { primaryNav } from '@/content/navigation';
import { company } from '@/content/company';
import { Button, cn } from '@/design-system';
import { LogoLink, Mark } from '@/components/brand/logo';

export function Header() {
  const [openLabel, setOpenLabel] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef(null);
  const pathname = usePathname();

  /* Route change closes everything. Without this the menu survives navigation
     and hangs over the page you just opened. */
  useEffect(() => {
    setOpenLabel(null);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenLabel(null);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const open = (label) => {
    clearTimeout(closeTimer.current);
    setOpenLabel(label);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenLabel(null), 140);
  };

  const active = primaryNav.find((s) => s.label === openLabel);

  /* At rest the header floats over the page's ink hero, so it takes the ink
     register and its own text flips light through tokens rather than through a
     second set of variant classes. Once scrolled — or once the mega panel is
     open, which needs an opaque backdrop to be readable — it returns to paper.
     Every page on this site opens with an ink hero, so "at rest" and "over ink"
     are the same state and this stays correct. */
  const floating = !scrolled && !openLabel;

  /* Three states, not two.
   *
   * Frosted translucency is right for a bar that content scrolls beneath — it
   * reads as glass and the movement explains it. It is wrong for the mega
   * panel, which is a discrete surface with nothing moving behind it: at 95%
   * opacity a large dark headline underneath ghosts straight through, and a
   * translucent header strip above a more opaque panel leaves a visible tonal
   * seam between the two.
   *
   * So when the panel is open, the header and the panel both go fully opaque
   * and become one surface. */
  const menuOpen = Boolean(openLabel);

  return (
    <header
      data-register={floating ? 'ink' : undefined}
      className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        floating && 'border-b border-transparent bg-transparent',
        menuOpen && 'border-paper-edge bg-paper border-b',
        !floating && !menuOpen && 'border-paper-edge bg-paper/85 border-b backdrop-blur-xl',
      )}
      onMouseLeave={scheduleClose}
    >
      <a
        href="#main"
        className="focus:bg-prose focus:text-micro focus:text-paper sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <div className="px-gutter mx-auto flex h-16 max-w-[88rem] items-center gap-8">
        <LogoLink size={26} />

        {/* Desktop navigation */}
        <nav className="hidden flex-1 items-center gap-1 lg:flex" aria-label="Primary">
          {primaryNav.map((section) => (
            <button
              key={section.label}
              onMouseEnter={() => open(section.label)}
              onFocus={() => open(section.label)}
              onClick={() =>
                setOpenLabel(openLabel === section.label ? null : section.label)
              }
              aria-expanded={openLabel === section.label}
              aria-haspopup="true"
              className={cn(
                'text-micro relative rounded-full px-3.5 py-2 transition-colors',
                openLabel === section.label
                  ? 'text-prose'
                  : 'text-prose-soft hover:text-prose',
              )}
            >
              {section.label}
              <span
                aria-hidden
                className={cn(
                  'absolute inset-x-3.5 -bottom-px h-px bg-[var(--accent)] transition-transform duration-300',
                  openLabel === section.label ? 'scale-x-100' : 'scale-x-0',
                )}
              />
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Button href="/contact" variant="primary" className="hidden sm:inline-flex">
            Start a conversation
          </Button>
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            className="border-paper-edge flex h-10 w-10 items-center justify-center rounded-full border lg:hidden"
          >
            <span aria-hidden className="flex flex-col gap-1">
              <span className="bg-prose block h-px w-4" />
              <span className="bg-prose block h-px w-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Mega panel — one element, re-rendered per section. */}
      <div
        className={cn(
          /* Opaque, not frosted — see the note on `menuOpen` above. */
          'border-paper-edge bg-paper absolute inset-x-0 top-full hidden overflow-hidden border-b shadow-[0_18px_40px_-24px_rgba(10,11,13,0.28)] transition-[max-height,opacity] duration-300 lg:block',
          active ? 'max-h-[32rem] opacity-100' : 'pointer-events-none max-h-0 opacity-0',
        )}
        onMouseEnter={() => clearTimeout(closeTimer.current)}
        onMouseLeave={scheduleClose}
      >
        {active && (
          <div className="px-gutter mx-auto grid max-w-[88rem] grid-cols-[minmax(0,15rem)_1fr] gap-12 py-10">
            <div className="flex flex-col gap-3">
              <p className="rule-eyebrow">{active.label}</p>
              <p className="text-micro text-prose-soft leading-relaxed">{active.summary}</p>
              <Link
                href={active.href}
                className="text-micro text-prose decoration-paper-edge mt-auto underline underline-offset-4 hover:decoration-[var(--accent)]"
              >
                All {active.label.toLowerCase()} →
              </Link>
            </div>

            <div
              className={cn(
                'grid gap-x-8 gap-y-6',
                active.columns.length > 2 ? 'grid-cols-3' : 'grid-cols-2',
              )}
            >
              {active.columns.map((column, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <p className="text-eyebrow text-prose-faint font-mono tracking-[0.16em] uppercase">
                    {column.title}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          data-accent={link.accent}
                          className="group text-micro text-prose-soft hover:text-prose flex items-center gap-2.5 transition-colors"
                        >
                          <span
                            aria-hidden
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                          />
                          <span className="-ml-4 transition-transform duration-200 group-hover:translate-x-4">
                            {link.label}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  );
}

function MobileDrawer({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 lg:hidden',
        open ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-hidden={!open}
      /* `inert` as well as `aria-hidden`. aria-hidden alone hides the closed
         drawer from assistive technology but leaves its 53 links in the tab
         order, so a keyboard user tabs into an invisible menu. Lighthouse
         reports it as "[aria-hidden] elements contain focusable descendents",
         and it is also what fails the Agentic Browsing accessibility-tree
         check. One attribute, no visual change. */
      inert={!open}
    >
      <div
        onClick={onClose}
        className={cn(
          'bg-ink/40 absolute inset-0 transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          'bg-paper absolute inset-y-0 right-0 flex w-full max-w-sm flex-col transition-transform duration-300 ease-[var(--ease-out-quint)]',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="border-paper-edge px-gutter flex h-16 items-center justify-between border-b">
          <Mark size={22} />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="border-paper-edge text-prose flex h-10 w-10 items-center justify-center rounded-full border"
          >
            <span aria-hidden>✕</span>
          </button>
        </div>

        <nav className="px-gutter flex-1 overflow-y-auto py-6" aria-label="Mobile">
          {primaryNav.map((section) => (
            <div key={section.label} className="border-paper-edge border-b py-2">
              <button
                onClick={() =>
                  setExpanded(expanded === section.label ? null : section.label)
                }
                aria-expanded={expanded === section.label}
                className="flex w-full items-center justify-between py-3 text-left"
              >
                <span className="text-h4 font-medium">{section.label}</span>
                <span
                  aria-hidden
                  className={cn(
                    'text-prose-faint transition-transform duration-300',
                    expanded === section.label && 'rotate-45',
                  )}
                >
                  +
                </span>
              </button>
              <div
                className={cn(
                  'grid transition-[grid-template-rows] duration-300',
                  expanded === section.label ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
              >
                <div className="overflow-hidden">
                  <ul className="flex flex-col gap-1 pb-4">
                    {section.columns
                      .flatMap((c) => c.links)
                      .map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            data-accent={link.accent}
                            className="text-micro text-prose-soft flex items-center gap-2.5 py-2"
                          >
                            <span
                              aria-hidden
                              className="h-1 w-1 rounded-full bg-[var(--accent)]"
                            />
                            {link.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="border-paper-edge p-gutter border-t">
          <Button href="/contact" className="w-full">
            Start a conversation
          </Button>
        </div>
      </div>
    </div>
  );
}
