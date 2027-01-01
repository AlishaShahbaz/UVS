/**
 * IndexNow ping. Tells Bing, Yandex and the other participating engines that
 * URLs have changed, instead of waiting for them to re-crawl. Google does not
 * take part — for Google, request indexing in Search Console.
 *
 * Added 2 Jan 2027: an audit found IndexNow was not set up, which left the
 * site's only notify-on-publish route closed on every engine but Google.
 *
 *   npm run indexnow                     # every URL in the live sitemap
 *   node scripts/indexnow.mjs /pricing   # only these paths
 *
 * Runs automatically as package.json's postbuild, so a production deploy
 * notifies the engines without anyone remembering to. The URL list is read
 * from the live sitemap rather than imported from app/sitemap.js, because
 * that module uses the "@/" path alias, which plain Node cannot resolve.
 */

const KEY = '23e29c78156d2ebeca8db8387400a0b5';
const HOST = 'www.universalvirtualsupport.com';
const ORIGIN = `https://${HOST}`;
const onVercel = Boolean(process.env.VERCEL);

// A preview deploy is not the live site, so there is nothing to announce.
if (onVercel && process.env.VERCEL_ENV !== 'production') {
  console.log(`indexnow: skipped (VERCEL_ENV=${process.env.VERCEL_ENV})`);
  process.exit(0);
}

/** Never fail a deploy over a notification; still fail a manual run. */
function give(reason) {
  console.error(`indexnow: ${reason}`);
  process.exit(onVercel ? 0 : 1);
}

const args = process.argv.slice(2);

try {
  // The key file proves to every engine that we control this host. Check it is
  // actually served before submitting, so a silent 404 cannot look like success.
  const keyUrl = `${ORIGIN}/${KEY}.txt`;
  const keyRes = await fetch(keyUrl);
  const keyBody = (await keyRes.text()).trim();
  if (!keyRes.ok || keyBody !== KEY) {
    give(`key file not served: ${keyUrl} -> ${keyRes.status} "${keyBody.slice(0, 40)}"`);
  }
  console.log(`indexnow: key file OK (${keyUrl})`);

  let urlList;
  if (args.length) {
    urlList = args.map((p) =>
      p.startsWith('http') ? p : `${ORIGIN}${p.startsWith('/') ? p : `/${p}`}`,
    );
  } else {
    const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
    urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    if (!urlList.length) give('sitemap returned no URLs');
  }

  const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: keyUrl, urlList }),
  });
  const ok = res.status === 200 || res.status === 202;
  console.log(`indexnow: submitted ${urlList.length} URLs -> HTTP ${res.status}`);
  if (!ok) give(`rejected: ${(await res.text()).slice(0, 200)}`);
  console.log('indexnow: accepted');
} catch (error) {
  give(`submission failed — ${error.message}`);
}
