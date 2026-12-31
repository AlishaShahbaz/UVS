/**
 * WHATSAPP BUTTON.
 *
 * A floating link to the company WhatsApp, present on every page. It is the
 * one contact route that costs the visitor nothing to start — no form, no
 * inbox, no waiting to find out whether anyone is there.
 *
 * ## Decisions worth knowing
 *
 * The number lives in `content/company.js` and nowhere else, like every other
 * company fact on this site. `wa.me` wants digits only, so the file keeps both
 * forms rather than letting a component strip characters and get it wrong.
 *
 * The mark is WhatsApp green. This is the only saturated colour on the site
 * and that is deliberate: a floating action button only works if it is read as
 * "WhatsApp" before it is read at all, and a monochrome version of it reads as
 * a generic chat bubble. The rest of the page is untouched.
 *
 * It sits above page content but below the mobile navigation drawer, so it
 * cannot cover the menu when that is open. On small screens it shrinks to the
 * mark alone; there is no room for the label and the label is not what makes
 * it understood.
 *
 * `rel="noopener"` because it opens a new tab, and an aria-label because the
 * glyph is decorative to a screen reader.
 */

import { company } from '@/content/company';

export function WhatsAppButton() {
  const { wa, number } = company.whatsapp;

  return (
    <a
      href={`https://wa.me/${wa}`}
      target="_blank"
      rel="noopener"
      aria-label={`Message us on WhatsApp at ${number}`}
      className="group fixed right-5 bottom-5 z-30 flex items-center gap-2.5 rounded-full bg-[#25D366] py-3 pr-4 pl-3 text-white shadow-lg transition-transform hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none sm:right-7 sm:bottom-7"
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        className="h-6 w-6 shrink-0 fill-current"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.296-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.896 9.83 9.83 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413" />
      </svg>
      <span className="hidden text-sm font-medium sm:inline">WhatsApp</span>
    </a>
  );
}
