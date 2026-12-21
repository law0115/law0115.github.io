// Checks the built site: metadata, links, structured data, sitemap, robots, privacy.
// `node check.mjs` checks docs/. `node check.mjs --live` also requests every public URL.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import c from './site.config.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const docs = join(root, 'docs');
const base = new URL(c.baseUrl).pathname.replace(/\/$/, '');
let fails = 0;
const ok = (cond, msg) => { if (!cond) { fails++; console.log('FAIL ' + msg); } };
const walk = d => readdirSync(d, { withFileTypes: true }).filter(e => !['.git', 'node_modules'].includes(e.name)).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
const get = (h, re) => h.match(re)?.[1];

const locs = [...readFileSync(join(docs, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const fileFor = path => join(docs, path.endsWith('/') ? path + 'index.html' : path);
const pathOf = loc => new URL(loc).pathname.slice(base.length);
const titles = new Set(), descs = new Set(), linked = new Set();
const html = walk(docs).filter(f => f.endsWith('index.html'));
ok(html.length === locs.length, `sitemap has ${locs.length} URLs but ${html.length} pages exist`);

for (const loc of locs) {
  const path = pathOf(loc);
  if (!existsSync(fileFor(path))) { ok(false, `${loc}: in sitemap but not built`); continue; }
  const h = readFileSync(fileFor(path), 'utf8');
  const title = get(h, /<title>(.*?)<\/title>/), desc = get(h, /name="description" content="(.*?)"/);
  ok(title?.length >= 25 && title.length <= 65, `${path}: title length ${title?.length}`);
  ok(desc?.length >= 70 && desc.length <= 160, `${path}: description length ${desc?.length}`);
  ok(!titles.has(title) && !descs.has(desc), `${path}: duplicate title or description`);
  titles.add(title); descs.add(desc);
  ok(get(h, /rel="canonical" href="(.*?)"/) === loc, `${path}: canonical differs from sitemap`);
  ok(!/noindex/i.test(h), `${path}: noindex found`);
  ok((h.match(/<h1/g) || []).length === 1, `${path}: needs exactly one h1`);
  const words = h.replace(/<head>[\s\S]*?<\/head>/, '').replace(/<[^>]+>/g, ' ').split(/\s+/).length;
  ok(words > 120, `${path}: only ${words} words`);
  for (const [, href] of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const t = href.split(/[?#]/)[0].slice(base.length);
    if (t !== path) linked.add(t);
    ok(existsSync(fileFor(t)), `${path}: broken link ${href}`);
  }
  let g;
  try { g = JSON.parse(get(h, /<script type="application\/ld\+json">(.*?)<\/script>/))['@graph']; } catch { ok(false, `${path}: JSON-LD does not parse`); continue; }
  const ids = new Set(g.map(n => n['@id']));
  JSON.stringify(g, (k, v) => { if (v && typeof v === 'object' && Object.keys(v).join() === '@id') ok(ids.has(v['@id']), `${path}: dangling @id ${v['@id']}`); return v; });
  for (const t of ['Person', 'WebSite']) ok(g.some(n => n['@type'] === t), `${path}: no ${t} entity`);
  ok(g.filter(n => n['@type'] === 'Organization' && n.founder).length === 2, `${path}: founder relationships missing`);
}
for (const loc of locs) ok(linked.has(pathOf(loc)), `${loc}: no internal links point here`);
const robots = readFileSync(join(docs, 'robots.txt'), 'utf8');
ok(/^Allow: \/$/m.test(robots) && !/^Disallow: \S/m.test(robots) && robots.includes(c.baseUrl + '/sitemap.xml'), 'robots.txt blocks crawling or lacks the sitemap');

// Privacy and secrets, across the whole public repository.
const bad = {
  credential: /gh[pousr]_\w{20,}|github_pat_\w+|sk-[\w-]{20,}|AKIA[0-9A-Z]{16}|AIza[\w-]{35}|hf_\w{30,}|-----BEGIN [A-Z ]*PRIVATE KEY/,
  'email address': /[\w.+-]+@[\w-]+\.(com|net|org|io|edu)\b/i,
  'phone number': /(?<!\d)\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}(?!\d)/,
  'local path': /[A-Z]:[\\/]Users[\\/]/i,
  'birth year': /January 15,? \d{4}|birthDate|\bborn (in|on)\b/i,
  school: /\b(high|middle|elementary) school\b|\buniversity\b/i,
};
for (const f of walk(root)) {
  if (/\.(woff2|png)$|check\.mjs$|LICENSE\.txt$/.test(f)) continue;
  ok(/\.(mjs|html|css|svg|xml|txt|md|json)$|\.(nojekyll|gitignore|gitattributes)$/.test(f), `unexpected file type in public repository: ${f}`);
  const s = readFileSync(f, 'utf8');
  for (const [k, re] of Object.entries(bad)) ok(!re.test(s), `possible ${k} in ${f}`);
}

if (process.argv.includes('--live')) {
  const urls = [...locs, c.baseUrl + '/robots.txt', c.baseUrl + '/sitemap.xml', c.baseUrl + '/assets/share.png'];
  await Promise.all(urls.map(async x => {
    const r = await fetch(x, { redirect: 'manual' });
    ok(r.status === 200, `${x}: HTTP ${r.status}`);
    ok(!/noindex/i.test(r.headers.get('x-robots-tag') || ''), `${x}: X-Robots-Tag noindex`);
    if (locs.includes(x)) ok((await r.text()).includes(`rel="canonical" href="${x}"`), `${x}: wrong canonical served`);
  }));
  ok((await fetch(c.baseUrl + '/no-such-page')).status === 404, 'missing pages do not return 404');
  console.log(`Requested ${urls.length + 1} live URLs`);
}
console.log(fails ? `${fails} problem(s)` : `All checks passed for ${locs.length} pages`);
process.exitCode = fails ? 1 : 0;
