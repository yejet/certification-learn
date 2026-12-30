// Fails when a built page links to an internal page or anchor that does not exist. Run after `astro build`.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(import.meta.dirname, '..', 'dist');
const base = process.env.BASE || '/';
const pages = new Map(); // "/x/" -> set of ids
const html = fs.readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
for (const f of html) {
  const src = fs.readFileSync(path.join(dist, f), 'utf8');
  pages.set(`/${f}`.replace(/index\.html$/, ''), { src, ids: new Set([...src.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) });
}
const broken = [];
for (const [page, { src }] of pages) {
  for (const [, raw] of src.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(raw)) continue;
    const url = new URL(raw.replaceAll('&amp;', '&'), `http://x${base}${page.slice(1)}`);
    const target = url.pathname.startsWith(base) ? pages.get(`/${url.pathname.slice(base.length)}`) : undefined;
    if (!target) broken.push(`${page} -> ${raw}`);
    else if (url.hash && !target.ids.has(decodeURIComponent(url.hash.slice(1)))) broken.push(`${page} -> ${raw} (no such anchor)`);
  }
}
const unique = [...new Set(broken)];
for (const b of unique.slice(0, 20)) console.error(`error ${b}`);
if (unique.length > 20) console.error(`… and ${unique.length - 20} more`);
console.log(`${pages.size} pages, ${unique.length} broken internal links`);
process.exit(unique.length ? 1 : 0);
