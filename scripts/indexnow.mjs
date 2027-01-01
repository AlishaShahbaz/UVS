/**
 * IndexNow ping. Tells Bing, Yandex and the other participating engines that
 * URLs have changed, instead of waiting for them to re-crawl. Google does not
 * take part — for Google, request indexing in Search Console.
 *
 * Added 2 Jan 2027: an audit found IndexNow was not set up, which left the
 * site's only notify-on-publish route closed on every engine but Google.
 *
 *   node scripts/indexnow.mjs                      # every URL in the sitemap
 *   node scripts/indexnow.mjs /pricing /about      # only these paths
 */
import sitemap from '../app/sitemap.js';

const KEY = '23e29c78156d2ebeca8db8387400a0b5';
const HOST = 'www.universalvirtualsupport.com';
const ORIGIN = `https://${HOST}`;

const args = process.argv.slice(2);
const urlList = args.length
  ? args.map((p) =>
      p.startsWith('http') ? p : `${ORIGIN}${p.startsWith('/') ? p : `/${p}`}`,
    )
  : (await sitemap()).map((entry) => entry.url);

// Verify the key file is actually being served before claiming anything.
const keyUrl = `${ORIGIN}/${KEY}.txt`;
const keyRes = await fetch(keyUrl);
const keyBody = (await keyRes.text()).trim();
if (!keyRes.ok || keyBody !== KEY) {
  console.error(
    `key file not valid: ${keyUrl} -> ${keyRes.status} "${keyBody.slice(0, 40)}"`,
  );
  console.error('deploy first, then re-run.');
  process.exit(1);
}
console.log(`key file OK (${keyUrl})`);

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: keyUrl, urlList }),
});

console.log(`submitted ${urlList.length} URLs -> HTTP ${res.status}`);
console.log(res.status === 200 || res.status === 202 ? 'accepted' : await res.text());
