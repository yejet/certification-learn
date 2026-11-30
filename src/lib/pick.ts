// One source of truth for "what to study next" and the daily quota.
// Used by the exam bar (every page) and the home "Study next" list.
import { daysTo, type State } from './store';

export type PickItem = { id: string; title: string; href: string; prio: string; share: number; domain: string };
export type Practice = Map<string, { n: number; ok: number }>;

/** Practice results per item. Question ids are "<item>-q<n>". */
export function practiceByItem(s: State): Practice {
  const m: Practice = new Map();
  for (const [qid, r] of Object.entries(s.quiz)) {
    const id = qid.replace(/-q\d+$/, '');
    const e = m.get(id) ?? { n: 0, ok: 0 };
    e.n++;
    if (r.ok) e.ok++;
    m.set(id, e);
  }
  return m;
}

export const WEAK_BELOW = 0.6;
export const isWeak = (p?: { n: number; ok: number }) => !!p && p.n > 0 && p.ok / p.n < WEAK_BELOW;
export const pct = (p: { n: number; ok: number }) => Math.round((p.ok / p.n) * 100);

/** Items still to do: not known, or known but weak in practice. */
export function pending(s: State, items: PickItem[], prac = practiceByItem(s)) {
  return items.filter((it) => !s.items[it.id]?.known || isWeak(prac.get(it.id)));
}

const today = () => new Date().toISOString().slice(0, 10);

/** Daily quota from the exam date, and how many items were marked known today. */
export function quota(s: State, items: PickItem[]) {
  const days = daysTo(s.examDate);
  const left = pending(s, items).length;
  const perDay = days === null ? null : days > 0 ? Math.ceil(left / days) : left;
  const doneToday = Object.values(s.items).filter((v) => v.known && v.knownOn === today()).length;
  return { days, left, perDay, doneToday };
}

export type Pick = { it: PickItem; why: string; kind: 'resume' | 'weak' | 'flagged' | 'unread' | 'notknown' };

/** Ordered picks: resume, weak practice, flagged, unread (priority order), then read-but-not-known. */
export function picks(s: State, items: PickItem[], limit = 5): Pick[] {
  const prac = practiceByItem(s);
  const byId = new Map(items.map((i) => [i.id, i]));
  const out: Pick[] = [];
  const seen = new Set<string>();
  const add = (it: PickItem | undefined, why: string, kind: Pick['kind']) => {
    if (it && !seen.has(it.id) && out.length < limit) { seen.add(it.id); out.push({ it, why, kind }); }
  };
  if (s.stop && !s.items[s.stop.label]?.known) add(byId.get(s.stop.label), 'Resume where you stopped', 'resume');
  for (const it of items) {
    const p = prac.get(it.id);
    if (isWeak(p)) add(it, `${s.items[it.id]?.known ? 'Marked known, but practice' : 'Practice'} ${pct(p!)}% (${p!.ok}/${p!.n})`, 'weak');
  }
  for (const it of items) if (s.items[it.id]?.flagged && !s.items[it.id]?.known) add(it, 'Flagged', 'flagged');
  for (const it of items) { const st = s.items[it.id]; if (!st?.read && !st?.known) add(it, it.prio === 'high' ? 'High priority, not read' : 'Not read', 'unread'); }
  for (const it of items) { const st = s.items[it.id]; if (!st?.known) add(it, 'Read, not known yet', 'notknown'); }
  return out;
}
