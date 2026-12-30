// Validates authored study content against the exam outline.
// Usage: node scripts/check-content.mjs [group-slug ...]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const outline = JSON.parse(fs.readFileSync(path.join(root, 'src/data/outline.json'), 'utf8'));
const only = process.argv.slice(2);
const errors = [];
const warnings = [];
const err = (f, m) => errors.push(`${f}: ${m}`);

const groups = outline.domains.flatMap((d) => d.groups.map((g) => ({ ...g, domain: d.id })));
const knownComponents = new Set(['Item', 'Rules', 'Trap', 'Basics', 'Outside']);

function parseFrontmatter(src, file) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) { err(file, 'missing frontmatter'); return null; }
  return { raw: m[1], body: src.slice(m[0].length) };
}

let groupsDone = 0;
for (const g of groups) {
  if (only.length && !only.includes(g.slug)) continue;
  const mdxPath = path.join(root, 'src/content/skills', `${g.slug}.mdx`);
  if (!fs.existsSync(mdxPath)) { (only.length ? errors : warnings).push(`${g.slug}.mdx: not written yet`); continue; }
  groupsDone++;
  const f = `skills/${g.slug}.mdx`;
  const src = fs.readFileSync(mdxPath, 'utf8');
  const fm = parseFrontmatter(src, f);
  if (!fm) continue;
  if (!new RegExp(`^id:\\s*${g.id.replace('.', '\\.')}\\s*$`, 'm').test(fm.raw)) err(f, `frontmatter id must be ${g.id}`);
  if (!new RegExp(`^domain:\\s*${g.domain}\\s*$`, 'm').test(fm.raw)) err(f, `frontmatter domain must be ${g.domain}`);
  if (!/^summary:\s*\S/m.test(fm.raw)) err(f, 'frontmatter summary missing');
  for (const it of g.items) {
    const re = new RegExp(`-\\s*id:\\s*${it.id.replaceAll('.', '\\.')}\\s*\\n\\s*title:.+\\n\\s*priority:\\s*(high|medium|low)`, 'm');
    if (!re.test(fm.raw)) err(f, `frontmatter items entry for ${it.id} missing or malformed (id, title, priority in that order)`);
    const count = (fm.body.match(new RegExp(`<Item id="${it.id.replaceAll('.', '\\.')}">`, 'g')) || []).length;
    if (count !== 1) err(f, `body must contain exactly one <Item id="${it.id}"> (found ${count})`);
  }
  const body = fm.body;
  // Balanced components
  for (const c of knownComponents) {
    const open = (body.match(new RegExp(`<${c}[\\s>]`, 'g')) || []).length;
    const close = (body.match(new RegExp(`</${c}>`, 'g')) || []).length;
    if (open !== close) err(f, `<${c}> open ${open} / close ${close}`);
  }
  const outsideNoSrc = body.match(/<Outside(?![^>]*source="https?:\/\/)[^>]*>/g);
  if (outsideNoSrc) err(f, `<Outside> without source="https://…": ${outsideNoSrc.length}`);
  // Unknown capitalized JSX tags outside code fences
  const noCode = body.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  for (const t of new Set([...noCode.matchAll(/<([A-Z][A-Za-z]*)/g)].map((m) => m[1]))) {
    if (!knownComponents.has(t)) err(f, `unknown component <${t}> (escape it or put in backticks)`);
  }
  if (/<!--/.test(noCode)) err(f, 'HTML comments are not allowed in MDX');
  if (/^import\s/m.test(noCode)) err(f, 'imports are not allowed');
  const stray = noCode.split('\n').filter((l) => /[{}]/.test(l));
  if (stray.length) err(f, `unescaped { or } outside code (${stray.length} lines), e.g. ${stray[0].slice(0, 80)}`);
  const lt = noCode.split('\n').filter((l) => /<(?![A-Za-z/])/.test(l));
  if (lt.length) err(f, `bare "<" outside code may break MDX, e.g. ${lt[0].slice(0, 80)}`);

  // Quiz
  const qPath = path.join(root, 'src/content/quiz', `${g.slug}.json`);
  const itemIds = new Set(g.items.map((i) => i.id));
  if (!fs.existsSync(qPath)) err(`quiz/${g.slug}.json`, 'missing');
  else {
    let qs; try { qs = JSON.parse(fs.readFileSync(qPath, 'utf8')); } catch (e) { err(`quiz/${g.slug}.json`, 'invalid JSON: ' + e.message); qs = []; }
    const ids = new Set();
    const per = {};
    for (const q of qs) {
      const qf = `quiz/${g.slug}.json#${q.id}`;
      if (!q.id || ids.has(q.id)) err(qf, 'missing or duplicate id'); ids.add(q.id);
      if (!itemIds.has(q.item)) err(qf, `item ${q.item} not in ${g.id}`);
      per[q.item] = (per[q.item] || 0) + 1;
      if (!['single', 'multi'].includes(q.kind)) err(qf, 'kind must be single|multi');
      if (!q.stem || !Array.isArray(q.options) || q.options.length < 3) err(qf, 'stem/options invalid');
      const nc = (q.options || []).filter((o) => o.correct === true).length;
      if (q.kind === 'single' && nc !== 1) err(qf, `single needs exactly 1 correct (has ${nc})`);
      if (q.kind === 'multi' && nc < 2) err(qf, `multi needs 2+ correct (has ${nc})`);
      if ('legacy' in q && (typeof q.legacy !== 'string' || !q.legacy.trim())) err(qf, 'legacy must be a non-empty note');
      for (const o of q.options || []) if (!o.text || !o.why || typeof o.correct !== 'boolean') err(qf, 'option needs text, correct, why');
    }
    for (const id of itemIds) if ((per[id] || 0) < 3) err(`quiz/${g.slug}.json`, `${id} has ${per[id] || 0} questions (min 3)`);
  }
  // Cards
  const cPath = path.join(root, 'src/content/cards', `${g.slug}.json`);
  if (!fs.existsSync(cPath)) err(`cards/${g.slug}.json`, 'missing');
  else {
    let cs; try { cs = JSON.parse(fs.readFileSync(cPath, 'utf8')); } catch (e) { err(`cards/${g.slug}.json`, 'invalid JSON: ' + e.message); cs = []; }
    const ids = new Set();
    for (const c of cs) {
      const cf = `cards/${g.slug}.json#${c.id}`;
      if (!c.id || ids.has(c.id)) err(cf, 'missing or duplicate id'); ids.add(c.id);
      if (!itemIds.has(c.item)) err(cf, `item ${c.item} not in ${g.id}`);
      if (!c.front || !c.back) err(cf, 'front/back required');
    }
  }
}

// Compare sheets
const cmpDir = path.join(root, 'src/content/compare');
if (!only.length && fs.existsSync(cmpDir)) {
  for (const file of fs.readdirSync(cmpDir).filter((x) => x.endsWith('.mdx'))) {
    const src = fs.readFileSync(path.join(cmpDir, file), 'utf8');
    const fm = parseFrontmatter(src, `compare/${file}`);
    if (fm && !/^title:\s*\S/m.test(fm.raw)) err(`compare/${file}`, 'title missing');
  }
}

for (const w of warnings) console.warn('warn  ' + w);
for (const e of errors) console.error('error ' + e);
console.log(`${groupsDone}/${only.length || groups.length} groups checked, ${errors.length} errors`);
process.exit(errors.length ? 1 : 0);
