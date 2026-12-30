import { getCollection } from 'astro:content';
import { mid, ofCert, type Cert } from './certs';

export type Priority = 'high' | 'medium' | 'low';
const rank: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

/** Priority per item from authored frontmatter; items not yet authored default to medium. */
export async function priorities(cert: Cert) {
  const skills = ofCert(await getCollection('skills'), cert.slug);
  const map: Record<string, Priority> = {};
  for (const s of skills) for (const it of s.data.items) map[it.id] = it.priority;
  return map;
}

/** Cram order: priority, then exam weight of the domain, then outline order. */
export async function cramOrder(cert: Cert) {
  const p = await priorities(cert);
  const dw = Object.fromEntries(cert.domains.map((d) => [d.id, mid(d.weight)]));
  return cert.items
    .map((it, idx) => ({ ...it, idx, priority: (p[it.id] ?? 'medium') as Priority }))
    .sort((a, b) => rank[a.priority] - rank[b.priority] || dw[b.domain] - dw[a.domain] || a.idx - b.idx);
}
