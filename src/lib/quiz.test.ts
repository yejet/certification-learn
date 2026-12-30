import test from 'node:test';
import assert from 'node:assert/strict';
import { fmtBlock, fmtLine } from './quiz.ts';

test('stem: plain text is one paragraph, escaped', () => {
  assert.equal(fmtBlock('Is `a < b` **true**?'), '<p>Is <code>a &lt; b</code> <strong>true</strong>?</p>');
});

test('stem: paragraphs, line breaks and lists', () => {
  assert.equal(fmtBlock('One\nTwo\n\n- a\n- b\n\n1. x\n2. y'), '<p>One<br>Two</p><ul><li>a</li><li>b</li></ul><ol><li>x</li><li>y</li></ol>');
});

test('stem: a table keeps its header and cells', () => {
  assert.equal(
    fmtBlock('Data:\n| Tier | p95 |\n|---|---|\n| low | 3 s |\n\nWhich?'),
    '<p>Data:</p><div class="table-wrap" tabindex="0"><table><thead><tr><th>Tier</th><th>p95</th></tr></thead><tbody><tr><td>low</td><td>3 s</td></tr></tbody></table></div><p>Which?</p>',
  );
});

test('stem: fenced code keeps its text and indentation, without Markdown inside', () => {
  assert.equal(fmtBlock('Why?\n\n```yaml\na:\n  - "**x**"\n```\n\nPick.'), '<p>Why?</p><pre tabindex="0"><code>a:\n  - &quot;**x**&quot;</code></pre><p>Pick.</p>');
});

test('stem on one line: no table rules or fences, cut at a word', () => {
  assert.equal(fmtLine('Data:\n| a | b |\n|---|---|\n| 1 | 2 |'), 'Data: | a | b | | 1 | 2 |');
  assert.equal(fmtLine('```js\nrun()\n```'), 'run()');
  assert.equal(fmtLine('one two three', 9), 'one two…');
  assert.equal(fmtLine('Ends with 1. Then more', 16), 'Ends with 1…');
  assert.equal(fmtLine('Set `a b c` now', 9), 'Set…');
});
