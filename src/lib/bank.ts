export type Option = { text: string; correct: boolean; why: string };
export type Question = { id: string; item: string; kind: 'single' | 'multi'; stem: string; options: Option[] };
export type Card = { id: string; item: string; front: string; back: string };

const q = import.meta.glob<Question[]>('../content/quiz/*.json', { eager: true, import: 'default' });
const c = import.meta.glob<Card[]>('../content/cards/*.json', { eager: true, import: 'default' });

export const questions: Question[] = Object.values(q).flat();
export const cards: Card[] = Object.values(c).flat();
