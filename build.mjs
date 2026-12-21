// Builds the static site into docs/, which GitHub Pages serves. No dependencies.
import { mkdirSync, writeFileSync, readFileSync, copyFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import c from './site.config.mjs';
import { pages, faq, LB, OP } from './src/content.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'docs');
const base = new URL(c.baseUrl).pathname.replace(/\/$/, '');
const u = p => base + p;
const abs = p => c.baseUrl + p;
const strip = s => s.replace(/<[^>]+>/g, '');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const save = (f, s) => { const p = join(out, f); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s); };

if (c.googleHtmlFile && !/^google[\w-]+\.html$/.test(c.googleHtmlFile)) throw new Error('googleHtmlFile should look like google1234abcd.html');

rmSync(out, { recursive: true, force: true });
const css = readFileSync(join(root, 'src/site.css'), 'utf8');
save('assets/site.css', css);
const cssUrl = u('/assets/site.css?v=' + createHash('sha256').update(css).digest('hex').slice(0, 8));
for (const f of ['archivo.woff2', 'archivo-LICENSE.txt', 'favicon.svg', 'apple-touch-icon.png', 'share.png']) copyFileSync(join(root, 'src/assets', f), join(out, 'assets', f));

// Structured data: one @id per entity, reused on every page.
const id = { me: abs('/#lawson-wren'), brody: abs('/#brody-hill'), lb: abs('/#lb-dynamics'), op: abs('/#opium-ai'), hold: abs('/#lb-holdings'), site: abs('/#website') };
const same = a => (a.length ? { sameAs: a } : {});
const entities = [
  {
    '@type': 'Person', '@id': id.me, name: 'Lawson Wren', givenName: 'Lawson', familyName: 'Wren', url: abs('/about/'),
    description: 'Software developer and technology entrepreneur from Bartlett, Tennessee. Co-founder of LB Dynamics and Opium AI.',
    jobTitle: ['Software developer', 'Technology entrepreneur', 'Co-founder'],
    homeLocation: { '@type': 'Place', name: 'Bartlett, Tennessee, United States', address: { '@type': 'PostalAddress', addressLocality: 'Bartlett', addressRegion: 'TN', addressCountry: 'US' } },
    worksFor: [{ '@id': id.lb }, { '@id': id.op }],
    knowsAbout: ['Artificial intelligence', 'Machine learning', 'Language models', 'Software engineering', 'Game development'],
    sibling: { '@id': id.brody },
    ...same(c.sameAs.person),
  },
  { '@type': 'Person', '@id': id.brody, name: 'Brody Hill', givenName: 'Brody', familyName: 'Hill', url: abs('/brody-hill/'), description: 'Co-founder of LB Dynamics and Opium AI, from Tennessee.', jobTitle: 'Co-founder', homeLocation: { '@type': 'Place', name: 'Tennessee, United States', address: { '@type': 'PostalAddress', addressRegion: 'TN', addressCountry: 'US' } }, sibling: { '@id': id.me }, worksFor: [{ '@id': id.lb }, { '@id': id.op }] },
  { '@type': 'Organization', '@id': id.lb, name: 'LB Dynamics', url: abs('/lb-dynamics/'), description: LB, founder: [{ '@id': id.me }, { '@id': id.brody }], knowsAbout: ['Game development', 'Interactive experiences', 'Software'], ...same(c.sameAs.lbDynamics) },
  { '@type': 'Organization', '@id': id.op, name: 'Opium AI', url: abs('/opium-ai/'), description: OP, founder: [{ '@id': id.me }, { '@id': id.brody }], knowsAbout: ['Artificial intelligence', 'Language models', 'Machine learning'], ...same(c.sameAs.opiumAi) },
  { '@type': 'Organization', '@id': id.hold, name: 'LB Holdings', url: abs('/'), logo: abs('/assets/apple-touch-icon.png'), description: 'The shared name for LB Dynamics and Opium AI, co-founded by Lawson Wren and Brody Hill.', founder: [{ '@id': id.me }, { '@id': id.brody }], subOrganization: [{ '@id': id.lb }, { '@id': id.op }] },
  { '@type': 'WebSite', '@id': id.site, name: 'LB Holdings', url: abs('/'), inLanguage: 'en-US', publisher: { '@id': id.hold } },
];

const list = pages(u, c);
const pageLd = p => {
  const n = { '@type': 'WebPage', '@id': abs(p.path) + '#webpage', url: abs(p.path), name: p.title, description: p.desc, inLanguage: 'en-US', isPartOf: { '@id': id.site }, about: { '@id': id.hold }, datePublished: c.launched, dateModified: c.modified };
  if (p.path === '/about/') Object.assign(n, { '@type': 'ProfilePage', dateCreated: c.launched, about: { '@id': id.me }, mainEntity: { '@id': id.me } });
  if (p.path === '/brody-hill/') Object.assign(n, { '@type': 'ProfilePage', about: { '@id': id.brody }, mainEntity: { '@id': id.brody }, datePublished: '2026-12-21', dateCreated: '2026-12-21' });
  if (p.path === '/lb-dynamics/') n.about = n.mainEntity = { '@id': id.lb };
  if (p.path === '/opium-ai/') n.about = n.mainEntity = { '@id': id.op };
  if (p.path === '/faq/') Object.assign(n, { '@type': 'FAQPage', mainEntity: faq(u).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
  const graph = [n, ...entities];
  if (p.path !== '/') {
    n.breadcrumb = { '@id': abs(p.path) + '#breadcrumb' };
    graph.push({ '@type': 'BreadcrumbList', '@id': abs(p.path) + '#breadcrumb', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'LB Holdings', item: abs('/') }, { '@type': 'ListItem', position: 2, name: p.nav, item: abs(p.path) }] });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
};

const html = (p, indexable = true) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
${indexable ? `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<link rel="canonical" href="${abs(p.path)}">` : '<meta name="robots" content="noindex">'}
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#0a0a0b">
${c.googleMetaToken && p.path === '/' ? `<meta name="google-site-verification" content="${esc(c.googleMetaToken)}">\n` : ''}${c.bingMetaToken && p.path === '/' ? `<meta name="msvalidate.01" content="${esc(c.bingMetaToken)}">\n` : ''}<link rel="preload" href="${u('/assets/archivo.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${cssUrl}">
<link rel="icon" href="${u('/assets/favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${u('/assets/apple-touch-icon.png')}">
${indexable ? `<meta property="og:type" content="${['/about/', '/brody-hill/'].includes(p.path) ? 'profile' : 'website'}">
<meta property="og:site_name" content="LB Holdings">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${abs(p.path)}">
<meta property="og:image" content="${abs('/assets/share.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="LB Holdings: LB Dynamics and Opium AI. Co-founded by Lawson Wren and Brody Hill.">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${pageLd(p)}</script>
` : ''}</head>
<body${p.cls ? ` class="${p.cls}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
<header>
<a class="brand" href="${u('/')}">LB Holdings</a>
<nav aria-label="Main">
<ul>
${list.filter(x => x.path !== '/').map(x => `<li><a href="${u(x.path)}"${x.path === p.path ? ' aria-current="page"' : ''}>${x.nav}</a></li>`).join('\n')}
</ul>
</nav>
</header>
<main id="main">
${p.body}
</main>
<footer>
<p>LB Holdings: <a href="${u('/lb-dynamics/')}">LB Dynamics</a> and <a href="${u('/opium-ai/')}">Opium AI</a>. Co-founded by <a href="${u('/about/')}">Lawson Wren</a> and <a href="${u('/brody-hill/')}">Brody Hill</a>.${c.sameAs.person.filter(x => x.startsWith('https://github.com/')).map(x => ` <a href="${x}" rel="me">Lawson Wren on GitHub</a>`).join('')}</p>
</footer>
</body>
</html>
`;

for (const p of list) save(p.path.slice(1) + 'index.html', html(p));
save('404.html', html({ path: '/404.html', title: 'Page not found | LB Holdings', desc: 'This page does not exist on the LB Holdings website.', body: `<div class="intro">
<h1>Page not found</h1>
<p class="lead">There is nothing at this address. Try the <a href="${u('/')}">homepage</a> or the <a href="${u('/faq/')}">FAQ</a>.</p>
</div>` }, false));
save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list.map(p => `<url><loc>${abs(p.path)}</loc><lastmod>${c.modified}</lastmod></url>`).join('\n')}
</urlset>
`);
save('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
save('.nojekyll', '');
if (c.googleHtmlFile) save(c.googleHtmlFile, `google-site-verification: ${c.googleHtmlFile}`);
console.log(`Built ${list.length} pages for ${c.baseUrl}`);
