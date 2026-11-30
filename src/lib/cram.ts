import { getCollection } from 'astro:content';
import { items, domains, mid } from './outline';

export type Priority = 'high' | 'medium' | 'low';
const rank: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

/** Priority per item from authored frontmatter; items not yet authored default to medium. */
export async function priorities() {
  const skills = await getCollection('skills');
  const map: Record<string, Priority> = {};
  for (const s of skills) for (const it of s.data.items) map[it.id] = it.priority;
  return map;
}

/** Cram order: priority, then exam weight of the domain, then outline order. */
export async function cramOrder() {
  const p = await priorities();
  const dw = Object.fromEntries(domains.map((d) => [d.id, mid(d.weight)]));
  return [...items]
    .map((it, idx) => ({ ...it, idx, priority: (p[it.id] ?? 'medium') as Priority }))
    .sort((a, b) => rank[a.priority] - rank[b.priority] || dw[b.domain] - dw[a.domain] || a.idx - b.idx);
}
