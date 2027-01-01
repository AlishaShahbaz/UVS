/**
 * ENQUIRY HANDLER.
 *
 * Replaces the `mailto:` fallback. Enquiries are validated on the server and
 * delivered by SMTP to the address in `content/company.js`.
 *
 * ## Why SMTP rather than a transactional API
 *
 * The company already owns mail on its own domain, so SMTP works with the
 * mailbox that exists rather than requiring a new vendor account. Any provider
 * — Google Workspace, Microsoft 365, Fastmail, a host's own server — is a
 * matter of four environment variables.
 *
 * ## Failure policy
 *
 * If SMTP is not configured or delivery fails, this returns 5xx and the form
 * tells the visitor to email directly. It never returns success for a message
 * it did not send. A contact form that appears to submit and silently drops the
 * enquiry is the worst available outcome, and it is the specific thing this
 * route exists to prevent.
 *
 * ## Required environment
 *
 *   SMTP_HOST      e.g. smtp.gmail.com
 *   SMTP_PORT      465 (implicit TLS) or 587 (STARTTLS)
 *   SMTP_USER      the mailbox that authenticates
 *   SMTP_PASSWORD  an app password, not the account password
 *   SMTP_FROM      optional; defaults to SMTP_USER
 *   ENQUIRY_TO     optional; defaults to company.email
 *
 * In development with no SMTP configured, the enquiry is logged to the server
 * console and returns success, so the form can be exercised locally.
 */

import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { company } from '@/content/company';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* ── Rate limiting ─────────────────────────────────────────────────────────
   In-memory and therefore per-instance. It stops casual form hammering, which
   is what it is for. Genuine abuse protection belongs at the edge (WAF or
   platform rate limiting) — this is not a substitute and does not pretend to
   be one. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  /* Keep the map from growing without bound on a long-lived instance. */
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

/* ── Validation ───────────────────────────────────────────────────────────
   Mirrors the client-side rules. The client copy exists for fast feedback;
   this one is the one that counts, because the client can be bypassed. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 120, email: 200, phone: 40, company: 200, message: 5000 };

/* Deliberately loose: international formats vary too much to validate strictly,
   and rejecting a real number is worse than accepting an odd one. It only has
   to look like somebody tried. */
const PHONE = /^[\d\s()+.-]{6,}$/;

function validate(body) {
  const errors = {};
  const clean = (v) => (typeof v === 'string' ? v.trim() : '');

  const name = clean(body.name);
  const email = clean(body.email);
  const phone = clean(body.phone);
  const org = clean(body.company);
  const message = clean(body.message);
  const half = clean(body.half);

  if (!name) errors.name = 'We need a name to reply to.';
  else if (name.length > LIMITS.name) errors.name = 'That name is too long.';

  if (!email) errors.email = 'We need an email address to reply to.';
  else if (!EMAIL.test(email)) errors.email = 'That address does not look right.';
  else if (email.length > LIMITS.email) errors.email = 'That address is too long.';

  if (phone && !PHONE.test(phone)) errors.phone = 'That number does not look right.';
  else if (phone.length > LIMITS.phone) errors.phone = 'That number is too long.';

  if (org.length > LIMITS.company) errors.company = 'That company name is too long.';

  if (!message) errors.message = 'Tell us what is going wrong, in your own words.';
  else if (message.length < 20)
    errors.message = 'A little more detail helps us give you a useful answer.';
  else if (message.length > LIMITS.message)
    errors.message = 'That message is too long — send us the short version.';

  if (half && !['run', 'build', 'unsure'].includes(half))
    errors.half = 'Unrecognised option.';

  return { errors, values: { name, email, phone, company: org, message, half } };
}

const HALF_LABEL = {
  run: 'Run — a queue to hold',
  build: 'Build — a system to make',
  unsure: 'Not sure yet',
};

/* Header injection guard for anything interpolated into a header value. */
const headerSafe = (s) => s.replace(/[\r\n]+/g, ' ').trim();

function transport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) return null;

  const port = Number(SMTP_PORT ?? 587);
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });
}

export async function POST(request) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    request.headers.get('x-real-ip') ??
    'unknown';

  if (rateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Too many enquiries from this connection. Please email us directly.',
      },
      { status: 429 },
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Malformed request.' }, { status: 400 });
  }

  /* Honeypot. A real visitor never sees this field, so anything in it is a bot.
     Returns success so the bot does not learn it was caught. */
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const { errors, values } = validate(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const to = process.env.ENQUIRY_TO || company.email;
  const subject = headerSafe(
    `Website enquiry — ${values.name}${values.company ? ` (${values.company})` : ''}`,
  );

  const lines = [
    `Name:    ${values.name}`,
    `Email:   ${values.email}`,
    values.phone ? `Phone:   ${values.phone}` : null,
    values.company ? `Company: ${values.company}` : null,
    values.half ? `Half:    ${HALF_LABEL[values.half]}` : null,
    '',
    values.message,
    '',
    '—',
    `Sent from the enquiry form at ${company.url}/contact`,
    `Received: ${new Date().toISOString()}`,
  ].filter((l) => l !== null);

  /* HTML alongside the plain text. Most enquiries are read on a phone, where a
     block of monospaced labels is hard to scan — the detail that matters is who
     called, how to reach them and what they said. Values are escaped because
     they come from a public form. */
  const esc = (v) =>
    String(v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const row = (label, value) =>
    value
      ? `<tr><td style="padding:6px 16px 6px 0;color:#6b6b6b;font-size:13px;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0;font-size:15px;color:#1c1c1c">${value}</td></tr>`
      : '';

  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f7f6f3;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e4e0d8;border-radius:8px;overflow:hidden">
    <div style="padding:18px 24px;border-bottom:1px solid #e4e0d8;background:#11213a">
      <div style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#9fb0c9">New website enquiry</div>
      <div style="font-size:18px;font-weight:600;color:#ffffff;margin-top:4px">${esc(values.name)}${values.company ? ` · ${esc(values.company)}` : ''}</div>
    </div>
    <div style="padding:20px 24px">
      <table style="border-collapse:collapse;width:100%">
        ${row('Email', `<a href="mailto:${esc(values.email)}" style="color:#11213a">${esc(values.email)}</a>`)}
        ${row('Phone', values.phone ? `<a href="tel:${esc(values.phone.replace(/[^\d+]/g, ''))}" style="color:#11213a">${esc(values.phone)}</a>` : '')}
        ${row('Company', values.company ? esc(values.company) : '')}
        ${row('Half', values.half ? esc(HALF_LABEL[values.half]) : '')}
      </table>
      <div style="margin-top:18px;padding-top:18px;border-top:1px solid #e4e0d8">
        <div style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#6b6b6b;margin-bottom:8px">Message</div>
        <div style="font-size:15px;line-height:1.6;color:#1c1c1c;white-space:pre-wrap">${esc(values.message)}</div>
      </div>
      <div style="margin-top:22px">
        <a href="mailto:${esc(values.email)}?subject=Re:%20your%20enquiry" style="display:inline-block;background:#11213a;color:#ffffff;text-decoration:none;font-size:14px;padding:10px 18px;border-radius:999px">Reply to ${esc(values.name)}</a>
      </div>
    </div>
    <div style="padding:14px 24px;border-top:1px solid #e4e0d8;color:#8a8a8a;font-size:12px">
      Sent from the enquiry form at ${company.url}/contact · ${new Date().toUTCString()}
    </div>
  </div>
</body></html>`;

  const mailer = transport();

  if (!mailer) {
    /* Unconfigured. In development that is expected; in production it is a
       deployment fault and must not look like a delivered message. */
    if (process.env.NODE_ENV !== 'production') {
      console.info('\n─── ENQUIRY (SMTP not configured — logged only) ───');
      console.info(lines.join('\n'));
      console.info('───────────────────────────────────────────────────\n');
      return NextResponse.json({ ok: true, delivered: false, dev: true });
    }

    /* Name the variables that are absent, never their values. Without this the
       only signal is a 503, which cannot tell a missing variable from an empty
       one — and an enquiry form that silently hands off to a mail client is
       exactly the failure this route exists to make visible. */
    const missing = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASSWORD'].filter(
      (key) => !process.env[key],
    );
    const present = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASSWORD', 'SMTP_PORT', 'SMTP_FROM']
      .filter((key) => process.env[key])
      .map((key) => `${key}(${String(process.env[key]).length} chars)`);
    console.error(
      `Enquiry received but SMTP is not configured. Enquiry was NOT delivered. Missing: ${
        missing.join(', ') || 'none'
      }. Present: ${present.join(', ') || 'none'}.`,
    );
    return NextResponse.json(
      { ok: false, error: 'We could not send that just now. Please email us directly.' },
      { status: 503 },
    );
  }

  try {
    await mailer.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      /* Reply-To carries the enquirer so a reply goes to them, while From stays
         on an authenticated domain — spoofing the sender in From is what gets
         mail rejected by SPF and DMARC. */
      replyTo: `${headerSafe(values.name)} <${headerSafe(values.email)}>`,
      subject,
      text: lines.join('\n'),
      html,
    });

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error('Enquiry delivery failed:', error?.message ?? error);
    return NextResponse.json(
      { ok: false, error: 'We could not send that just now. Please email us directly.' },
      { status: 502 },
    );
  }
}
