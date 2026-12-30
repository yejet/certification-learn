// Certifications: one JSON per exam in src/data/certs, plus everything derived from its outline.
import type { DomainWeight } from './exam';

export type Item = { id: string; title: string };
export type Group = { id: string; slug: string; title: string; items: Item[]; domain: string };
export type Domain = DomainWeight & { title: string; short: string; groups: Omit<Group, 'domain'>[] };
export type OutlineItem = Item & { group: string; domain: string; weight: number };
type Link = { href: string; name: string; note: string };
type CertData = {
  slug: string; vendor: 'Microsoft' | 'Anthropic'; exam: string; title: string; certification: string; level: string;
  /** Official course the content was built from; null when it was written from the exam guide and public docs. */
  course: string | null;
  /** Date of the published skills outline; null when the vendor doesn't state one. */
  asOf: string | null;
  /** When the content was last checked against the docs. */
  reviewed: string;
  /** Official exam time; null when the vendor doesn't publish it. */
  minutes: number | null;
  /** Official number of questions; null when the vendor only gives a range. */
  questions: number | null;
  source: string; requires: string | null; elsewhere: Link[]; domains: Domain[];
};

export const root = import.meta.env.BASE_URL;
export const mid = (w: number[]) => (w[0] + w[1]) / 2;
/** "25–30%", or "27%" when the vendor publishes one figure. */
export const weightText = ([a, b]: number[]) => (a === b ? `${a}%` : `${a}–${b}%`);
export const slugOf = (groupId: string) => groupId.toLowerCase().replace('.', '-');
export const groupOfItem = (itemId: string) => itemId.split('.').slice(0, 2).join('.');
export const anchorOf = (itemId: string) => 'i-' + itemId.toLowerCase().replaceAll('.', '-');

function build(data: CertData) {
  const base = `${root}${data.slug}/`;
  const groups: Group[] = data.domains.flatMap((d) => d.groups.map((g) => ({ ...g, domain: d.id })));
  /** Each item carries its share of the exam: domain weight midpoint split evenly across the domain's items. */
  const items: OutlineItem[] = data.domains.flatMap((d) => {
    const all = d.groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.id })));
    return all.map((i) => ({ ...i, domain: d.id, weight: mid(d.weight) / all.length }));
  });
  return {
    ...data,
    base,
    groups,
    items,
    totalWeight: items.reduce((s, i) => s + i.weight, 0),
    /** Scaled passing score, out of 1,000. */
    passing: data.vendor === 'Anthropic' ? 720 : 700,
    /** Exam simulation lengths, full size first. */
    forms: [1, 2].map((k) => ({ n: (data.questions ?? 50) / k, min: (data.minutes ?? 100) / k, label: k === 1 ? 'Full' : 'Half' })),
    domainShort: Object.fromEntries(data.domains.map((d) => [d.id, d.short])) as Record<string, string>,
    itemHref: (itemId: string) => `${base}skills/${slugOf(groupOfItem(itemId))}/#${anchorOf(itemId)}`,
  };
}
export type Cert = ReturnType<typeof build>;

export const certs: Cert[] = Object.values(import.meta.glob<CertData>('../data/certs/*.json', { eager: true, import: 'default' }))
  .map(build)
  .sort((a, b) => a.slug.localeCompare(b.slug));

export function getCert(slug: string | undefined): Cert {
  const c = certs.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown certification ${slug}`);
  return c;
}

/** getStaticPaths for pages that exist once per certification. */
export const certPaths = () => certs.map((c) => ({ params: { cert: c.slug } }));

/** Content collection entries are named "<cert>/<kind>/<file>". */
export const ofCert = <T extends { id: string }>(entries: T[], cert: string) => entries.filter((e) => e.id.startsWith(`${cert}/`));
export const fileOf = (entryId: string) => entryId.split('/').pop()!;
