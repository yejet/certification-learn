import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import type { Question } from './bank';
import { allocate, domainOf, draw, isRight, score, type ExamRun } from './exam.ts';

const root = new URL('..', import.meta.url);
const { domains } = JSON.parse(fs.readFileSync(new URL('data/outline.json', root), 'utf8'));
const dir = new URL('content/quiz/', root);
const bank: Question[] = fs.readdirSync(dir).flatMap((f) => JSON.parse(fs.readFileSync(new URL(f, dir), 'utf8')));
const byId = new Map(bank.map((q) => [q.id, q]));

test('allocation follows the domain weights and adds up', () => {
  for (const n of [25, 50]) {
    const a = allocate(domains, n);
    assert.equal(Object.values(a).reduce((x, y) => x + y, 0), n);
    assert.ok(a.D2 > a.D1 && a.D1 > a.D3);
  }
});

test('a form has unique questions, the domain quota, and spreads over items', () => {
  for (let k = 0; k < 50; k++) {
    const form = draw(bank, domains, 50);
    assert.equal(new Set(form.map((e) => e.id)).size, 50);
    const quota = allocate(domains, 50);
    for (const d of domains) {
      const items = form.map((e) => byId.get(e.id)!.item).filter((i) => domainOf(i) === d.id);
      assert.equal(items.length, quota[d.id]);
      const available = d.groups.flatMap((g: { items: unknown[] }) => g.items).length;
      assert.equal(new Set(items).size, Math.min(items.length, available));
    }
    for (const e of form) assert.deepEqual([...e.order].sort(), byId.get(e.id)!.options.map((_, i) => i));
  }
});

test('multi answers are all or nothing and blanks are wrong', () => {
  const q = bank.find((x) => x.kind === 'multi')!;
  const key = q.options.flatMap((o, i) => (o.correct ? [i] : []));
  assert.ok(isRight(q, key));
  assert.ok(!isRight(q, key.slice(1)));
  assert.ok(!isRight(q, q.options.map((_, i) => i)));
  assert.ok(!isRight(q, []));
});

test('score counts by domain and caps the time at the deadline', () => {
  const entries = draw(bank, domains, 25);
  entries[0].answer = byId.get(entries[0].id)!.options.flatMap((o, i) => (o.correct ? [i] : []));
  const run: ExamRun = { startedAt: 0, endsAt: 1000, pos: 0, entries };
  const r = score(run, byId, 99_999);
  assert.deepEqual([r.n, r.ok, r.ms], [25, 1, 1000]);
  assert.equal(Object.values(r.domains).reduce((a, d) => a + d.n, 0), 25);
});
