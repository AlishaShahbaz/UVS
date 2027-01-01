/**
 * Dark surfaces must declare the ink register.
 *
 * globals.css inverts the whole token set on [data-register='ink'] so a
 * component can drop into either register unchanged. Applying `bg-ink` as a
 * utility WITHOUT that attribute gives you the dark background while every
 * text token keeps its paper value — so `text-[var(--accent)]` renders the
 * paper accent on an ink ground, at about 3:1.
 *
 * Lighthouse found exactly that on the desk cards on 2 Jan 2027, twice, after
 * two rounds of palette tuning that could never have fixed it: the tokens were
 * fine, the register was missing. verify:contrast cannot see this, because it
 * reads the stylesheet and this is a markup mistake.
 *
 * Runs against the built HTML, so it checks what is actually served.
 *   node scripts/verify-registers.mjs
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = '.next/server/app';

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

let pages;
try {
  pages = walk(ROOT);
} catch {
  console.error(`verify:registers — no build output at ${ROOT}. Run npm run build first.`);
  process.exit(1);
}

// Opening tags carrying a base (non-hover, non-lift, non-edge) bg-ink class.
const TAG = /<[a-z][^>]*\sclass="[^"]*"[^>]*>/gi;
const failures = [];
let checked = 0;

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const match of html.matchAll(TAG)) {
    const tag = match[0];
    const cls = (tag.match(/\sclass="([^"]*)"/) ?? [, ''])[1];
    if (!/(?:^|\s)bg-ink(?:\s|$)/.test(cls)) continue;
    checked += 1;
    if (tag.includes('data-register="ink"')) continue;
    // An empty element — a dot, a swatch, an animated pulse — paints no text,
    // so no token can be misread inside it. Only a dark surface with content
    // can show the paper accent on an ink ground.
    const after = html.slice(match.index + tag.length, match.index + tag.length + 12);
    if (after.startsWith('</')) continue;
    failures.push(`${page.replace(ROOT, '') || '/'}: ${tag.slice(0, 120)}`);
  }
}

if (failures.length) {
  console.error('verify:registers failed — bg-ink without data-register="ink":\n');
  for (const f of [...new Set(failures)].slice(0, 10)) console.error(`  ${f}`);
  console.error(
    `\n${failures.length} occurrence(s). Add data-register="ink" to the dark element.`,
  );
  process.exit(1);
}

console.log(
  `verify:registers passed — ${checked} dark surfaces across ${pages.length} pages all declare the ink register`,
);
