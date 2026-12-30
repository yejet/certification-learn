// One source of truth for "what to study next" and the daily quota.
// Used by the exam bar (every page) and the home "Study next" list.
import { nextInOutline } from './outline';
import { daysTo, type State } from './store';

/** `pos` is the item's place in the exam outline; lists of items come in priority order. */
export type PickItem = { id: string; pos: number; title: string; href: string; prio: string; share: number; domain: string };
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

/** Still to do: not known, or known but weak in practice. */
const isTodo = (s: State, it: PickItem, prac: Practice) => !s.items[it.id]?.known || isWeak(prac.get(it.id));

/** Items still to do. */
export function pending(s: State, items: PickItem[], prac = practiceByItem(s)) {
  return items.filter((it) => isTodo(s, it, prac));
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

export type Pick = { it: PickItem; why: string; kind: 'resume' | 'following' | 'weak' | 'flagged' | 'unread' | 'notknown' };

/** While reading: the next item to do in outline order, so no chapter is passed over. */
export function following(s: State, items: PickItem[], from: string, inclusive = false): Pick | undefined {
  const prac = practiceByItem(s);
  const it = nextInOutline(items, from, (i) => isTodo(s, i, prac), inclusive);
  return it && { it, why: 'Next in the outline', kind: 'following' };
}

/** Ordered picks: resume (or what follows it, once known), weak practice, flagged, unread (priority order), then read-but-not-known. */
export function picks(s: State, items: PickItem[], limit = 5): Pick[] {
  const prac = practiceByItem(s);
  const byId = new Map(items.map((i) => [i.id, i]));
  const out: Pick[] = [];
  const seen = new Set<string>();
  const add = (it: PickItem | undefined, why: string, kind: Pick['kind']) => {
    if (it && !seen.has(it.id) && out.length < limit) { seen.add(it.id); out.push({ it, why, kind }); }
  };
  if (s.stop && !s.items[s.stop.label]?.known) add(byId.get(s.stop.label), 'Resume where you stopped', 'resume');
  else if (s.stop) add(following(s, items, s.stop.label)?.it, `Follows ${s.stop.label}, where you stopped`, 'following');
  for (const it of items) {
    const p = prac.get(it.id);
    if (isWeak(p)) add(it, `${s.items[it.id]?.known ? 'Marked known, but practice' : 'Practice'} ${pct(p!)}% (${p!.ok}/${p!.n})`, 'weak');
  }
  for (const it of items) if (s.items[it.id]?.flagged && !s.items[it.id]?.known) add(it, 'Flagged', 'flagged');
  for (const it of items) { const st = s.items[it.id]; if (!st?.read && !st?.known) add(it, it.prio === 'high' ? 'High priority, not read' : 'Not read', 'unread'); }
  for (const it of items) { const st = s.items[it.id]; if (!st?.known) add(it, 'Read, not known yet', 'notknown'); }
  return out;
}
