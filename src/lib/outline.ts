import outline from '../data/outline.json';

export type Domain = (typeof outline.domains)[number];
export type Group = Domain['groups'][number] & { domain: string };
export type OutlineItem = { id: string; title: string; group: string; domain: string; weight: number };

export const exam = outline;
export const domains = outline.domains;

export const mid = (w: number[]) => (w[0] + w[1]) / 2;

export const groups: Group[] = domains.flatMap((d) => d.groups.map((g) => ({ ...g, domain: d.id })));

/** Each item carries its share of the exam: domain weight midpoint split evenly across the domain's items. */
export const items: OutlineItem[] = domains.flatMap((d) => {
  const all = d.groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.id })));
  const share = mid(d.weight) / all.length;
  return all.map((i) => ({ ...i, domain: d.id, weight: share }));
});

export const totalWeight = items.reduce((s, i) => s + i.weight, 0);

export const slugOf = (groupId: string) => groupId.toLowerCase().replace('.', '-');
export const groupOfItem = (itemId: string) => itemId.split('.').slice(0, 2).join('.');
export const anchorOf = (itemId: string) => 'i-' + itemId.toLowerCase().replaceAll('.', '-');
export const itemHref = (base: string, itemId: string) => `${base}skills/${slugOf(groupOfItem(itemId))}/#${anchorOf(itemId)}`;

export const domainShort: Record<string, string> = {
  D1: 'Plan & manage',
  D2: 'Generative AI & agents',
  D3: 'Computer vision',
  D4: 'Text analysis',
  D5: 'Information extraction',
};
