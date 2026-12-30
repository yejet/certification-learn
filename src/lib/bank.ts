export type Option = { text: string; correct: boolean; why: string };
/** `legacy`: the premise is retired but may still be tested; the note says what replaced it. */
export type Question = { id: string; item: string; kind: 'single' | 'multi'; stem: string; options: Option[]; legacy?: string };
export type Card = { id: string; item: string; front: string; back: string };

const q = import.meta.glob<Question[]>('../content/*/quiz/*.json', { eager: true, import: 'default' });
const c = import.meta.glob<Card[]>('../content/*/cards/*.json', { eager: true, import: 'default' });

const of = <T>(files: Record<string, T[]>, cert: string) => Object.entries(files).filter(([p]) => p.startsWith(`../content/${cert}/`)).flatMap(([, v]) => v);
export const questionsOf = (cert: string) => of(q, cert);
export const cardsOf = (cert: string) => of(c, cert);
