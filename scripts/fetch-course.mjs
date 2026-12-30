// Downloads a Microsoft Learn course as markdown into content/<cert>/raw/ (git-ignored source material).
// Usage: node scripts/fetch-course.mjs <cert-slug> <course-uid>   e.g. ai-500 course.ai-500t00
import fs from 'node:fs';
import path from 'node:path';

const [cert, courseUid] = process.argv.slice(2);
if (!cert || !courseUid) { console.error('Usage: node scripts/fetch-course.mjs <cert-slug> <course-uid>'); process.exit(1); }
const root = path.resolve(import.meta.dirname, '..', 'content', cert);
const clean = (u) => u.split('?')[0];

async function get(url, accept) {
  for (let i = 0; ; i++) {
    const res = await fetch(url, { headers: { accept } });
    if (res.ok) return res.text();
    if (i === 3) throw new Error(`${res.status} ${url}`);
    await new Promise((r) => setTimeout(r, 2000 * (i + 1)));
  }
}
const md = (url) => get(`${url}?accept=text/markdown`, 'text/markdown');

const catalog = JSON.parse(await get('https://learn.microsoft.com/api/catalog/?type=courses,learningPaths,modules&locale=en-us', 'application/json'));
const byUid = (list) => new Map(list.map((x) => [x.uid, x]));
const paths = byUid(catalog.learningPaths);
const modules = byUid(catalog.modules);
const course = catalog.courses.find((c) => c.uid === courseUid);
if (!course) throw new Error(`Course ${courseUid} not found`);

const manifest = [];
for (const { uid } of course.study_guide) {
  const lp = paths.get(uid);
  const entry = { key: uid.split('.').pop(), title: lp.title, url: clean(lp.url), modules: [] };
  manifest.push(entry);
  await Promise.all(lp.modules.map(async (mid, i) => {
    const m = modules.get(mid);
    const url = clean(m.url);
    const slug = url.split('/').filter(Boolean).pop();
    const index = await md(url);
    const units = [...index.matchAll(/^\s*- \[([^\]]+)\]\((\d+-[^)]+)\)/gm)].map((u) => ({ title: u[1], slug: u[2] }));
    const parts = [`# ${m.title}\nSource: ${url} (updated ${m.last_modified.slice(0, 10)})\n`];
    for (const u of units) parts.push(`\n---\n\nUNIT ${u.slug}\n\n${(await md(url + u.slug)).replace(/^---\n[\s\S]*?\n---\n/, '')}`);
    const file = path.join(root, 'raw', entry.key, `${String(i + 1).padStart(2, '0')}-${slug}.md`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, parts.join('\n'));
    entry.modules[i] = { n: i + 1, slug, title: m.title, url, minutes: m.duration_in_minutes, updated: m.last_modified.slice(0, 10), units: units.length };
  }));
}
fs.writeFileSync(path.join(root, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(manifest.map((p) => `${p.key}: ${p.modules.length} modules, ${p.modules.reduce((n, m) => n + m.units, 0)} units`).join('\n'));
