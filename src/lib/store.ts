// Client-side progress store (localStorage). Shared by every island.
import type { ExamResult, ExamRun } from './exam';

export type ItemState = { read?: boolean; known?: boolean; flagged?: boolean; knownOn?: string };
export type QuizRecord = { ok: boolean; at: number; misses: number };
export type CardRecord = { box: number; due: number };
export type State = {
  v: 1;
  items: Record<string, ItemState>;
  quiz: Record<string, QuizRecord>;
  cards: Record<string, CardRecord>;
  examDate?: string;
  /** Exam simulation in progress, so a reload does not lose it. */
  exam?: ExamRun;
  exams?: ExamResult[];
  stop?: { href: string; label: string; at: number };
};

/** Every certification keeps its own progress: "ai-103" is stored under "ai103:v1". */
const prefixOf = (cert: string) => cert.replace('-', '');
const CERT = (window as any).__CERT as string | undefined;
export const PREFIX = CERT ? prefixOf(CERT) : 'study';
const KEY = `${PREFIX}:v1`;
const empty = (): State => ({ v: 1, items: {}, quiz: {}, cards: {} });

export function load(cert?: string): State {
  try {
    const raw = localStorage.getItem(cert ? `${prefixOf(cert)}:v1` : KEY);
    if (!raw) return empty();
    const s = JSON.parse(raw);
    return s && s.v === 1 ? { ...empty(), ...s } : empty();
  } catch {
    return empty();
  }
}

export function save(s: State) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage full or blocked: progress stays in memory for this tab */
  }
  window.dispatchEvent(new CustomEvent('study:change'));
}

export function update(fn: (s: State) => void) {
  const s = load();
  fn(s);
  save(s);
  return s;
}

export function setItem(id: string, patch: Partial<ItemState>) {
  return update((s) => {
    const next = { ...s.items[id], ...patch };
    // Remember the day an item became known, for the daily quota.
    if (patch.known === true && !s.items[id]?.known) next.knownOn = new Date().toISOString().slice(0, 10);
    if (patch.known === false) delete next.knownOn;
    s.items[id] = next;
  });
}

export function onChange(fn: () => void) {
  window.addEventListener('study:change', fn);
  window.addEventListener('storage', (e) => e.key === KEY && fn());
}

export function itemMark(st: ItemState | undefined): 'unseen' | 'read' | 'known' {
  if (st?.known) return 'known';
  if (st?.read) return 'read';
  return 'unseen';
}

export function daysTo(date?: string) {
  if (!date) return null;
  const d = new Date(date + 'T09:00:00');
  if (Number.isNaN(d.getTime())) return null;
  return Math.ceil((d.getTime() - Date.now()) / 86_400_000);
}

/** True when this browser lets the app keep progress between visits. */
export function storageOk() {
  try {
    const k = '__study_probe';
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

export function exportState() {
  return JSON.stringify({ cert: CERT, ...load() }, null, 2);
}

export function importState(json: string) {
  const { cert = 'ai-103', ...s } = JSON.parse(json); // files exported before other exams existed carry no cert
  if (s.v !== 1) throw new Error('This is not a progress file.');
  if (cert !== CERT) throw new Error(`This file holds ${cert.toUpperCase()} progress.`);
  save({ ...empty(), ...s });
}

export function reset() {
  save(empty());
}
