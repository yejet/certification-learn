// Exam simulation rules: how a form is drawn and how it is scored. No DOM, no storage.
import type { Question } from './bank';
import { shuffle } from './quiz.ts';

export type DomainWeight = { id: string; weight: number[] };
/** order: option indexes as displayed. answer: chosen option indexes in the bank's order. */
export type ExamEntry = { id: string; order: number[]; answer: number[]; flagged?: boolean };
export type ExamRun = { startedAt: number; endsAt: number; pos: number; entries: ExamEntry[] };
export type Tally = { n: number; ok: number };
export type ExamResult = { at: number; ms: number; n: number; ok: number; domains: Record<string, Tally> };

export const domainOf = (itemId: string) => itemId.split('.')[0];

/** Questions per domain, proportional to the weight midpoints, adding up to exactly n (largest remainder). */
export function allocate(domains: DomainWeight[], n: number): Record<string, number> {
  const mids = domains.map((d) => (d.weight[0] + d.weight[1]) / 2);
  const total = mids.reduce((a, b) => a + b, 0);
  const rows = domains.map((d, i) => {
    const exact = (mids[i] / total) * n;
    return { id: d.id, n: Math.floor(exact), rest: exact % 1 };
  });
  const left = n - rows.reduce((a, r) => a + r.n, 0);
  [...rows].sort((a, b) => b.rest - a.rest).slice(0, left).forEach((r) => r.n++);
  return Object.fromEntries(rows.map((r) => [r.id, r.n]));
}

/** Draws a form: weighted by domain, covering as many different items as possible inside each one. */
export function draw(bank: Question[], domains: DomainWeight[], n: number, rnd: () => number = Math.random): ExamEntry[] {
  const quota = allocate(domains, n);
  const picked = domains.flatMap((d) => {
    const taken = new Map<string, number>();
    const rounds = shuffle(bank.filter((q) => domainOf(q.item) === d.id), rnd).map((q) => {
      const round = taken.get(q.item) ?? 0;
      taken.set(q.item, round + 1);
      return { q, round };
    });
    return rounds.sort((a, b) => a.round - b.round).slice(0, quota[d.id]).map((r) => r.q);
  });
  return shuffle(picked, rnd).map((q) => ({ id: q.id, order: shuffle(q.options.map((_, i) => i), rnd), answer: [] }));
}

/** All or nothing, unanswered counts as wrong. */
export const isRight = (q: Question, answer: number[]) => q.options.every((o, i) => o.correct === answer.includes(i));

export function score(run: ExamRun, byId: Map<string, Question>, now: number): ExamResult {
  const domains: Record<string, Tally> = {};
  let ok = 0;
  for (const e of run.entries) {
    const q = byId.get(e.id)!;
    const t = (domains[domainOf(q.item)] ??= { n: 0, ok: 0 });
    t.n++;
    if (isRight(q, e.answer)) { t.ok++; ok++; }
  }
  const at = Math.min(now, run.endsAt);
  return { at, ms: at - run.startedAt, n: run.entries.length, ok, domains };
}
