import test from 'node:test';
import assert from 'node:assert/strict';
import { nextInOutline } from './outline.ts';

// In priority order, as the app passes them: the outline order is `pos`.
const items = [{ id: 'D1.1.1', pos: 0 }, { id: 'D1.1.3', pos: 2 }, { id: 'D1.2.1', pos: 3 }, { id: 'D1.1.2', pos: 1 }];
const next = (from: string | undefined, done: string[] = [], inclusive = false) => nextInOutline(items, from, (i) => !done.includes(i.id), inclusive)?.id;

test('next: follows the outline, not the priority', () => {
  assert.equal(next('D1.1.1'), 'D1.1.2');
  assert.equal(next('D1.1.1', ['D1.1.1'], true), 'D1.1.2');
});

test('next: crosses into the following group', () => assert.equal(next('D1.1.3'), 'D1.2.1'));

test('next: passes over items already done', () => assert.equal(next('D1.1.1', ['D1.1.2']), 'D1.1.3'));

test('next: inclusive keeps an unfinished item', () => assert.equal(next('D1.1.2', [], true), 'D1.1.2'));

test('next: nothing after the last item, or from an unknown one', () => {
  assert.equal(next('D1.2.1'), undefined);
  assert.equal(next(undefined), undefined);
  assert.equal(next('D9.9.9'), undefined);
});
