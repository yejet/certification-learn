// Shared by practice and the exam simulation.
export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Question text to HTML: escaped, with `code` and **strong**. */
export const fmt = (s: string) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

/**
 * Question stem to HTML blocks. Stems can hold an artifact (a trace, a table, a config file), so this
 * covers the little Markdown they use: ``` fences, | tables |, - and 1. lists, and line breaks.
 */
export function fmtBlock(s: string): string {
  const out: string[] = [];
  // Odd parts are the insides of fences, first line = language.
  s.split(/^```/m).forEach((part, i) => {
    if (i % 2) { out.push(`<pre tabindex="0"><code>${esc(part.replace(/^[^\n]*\n/, '').trimEnd())}</code></pre>`); return; }
    let run: string[] = [];
    let kind = '';
    const flush = () => {
      if (run.length) out.push(block(kind, run));
      run = [];
    };
    for (const line of part.split('\n')) {
      const k = !line.trim() ? '' : /^\s*\|/.test(line) ? 'table' : /^- /.test(line) ? 'ul' : /^\d+\. /.test(line) ? 'ol' : 'p';
      if (k !== kind) { flush(); kind = k; }
      if (k) run.push(line.trim());
    }
    flush();
  });
  return out.join('');
}

function block(kind: string, lines: string[]): string {
  if (kind === 'p') return `<p>${lines.map(fmt).join('<br>')}</p>`;
  if (kind !== 'table') return `<${kind}>${lines.map((l) => `<li>${fmt(l.replace(/^(-|\d+\.) /, ''))}</li>`).join('')}</${kind}>`;
  const rows = lines.filter((l) => !isRule(l)).map((l) => l.replace(/^\||\|$/g, '').split('|').map((c) => fmt(c.trim())));
  const row = (cells: string[], tag: string) => `<tr>${cells.map((c) => `<${tag}>${c}</${tag}>`).join('')}</tr>`;
  const [head, ...body] = isRule(lines[1] ?? '') ? rows : [null, ...rows];
  return `<div class="table-wrap" tabindex="0"><table>${head ? `<thead>${row(head, 'th')}</thead>` : ''}<tbody>${body.map((r) => row(r, 'td')).join('')}</tbody></table></div>`;
}
const isRule = (line: string) => /^\|[\s:|-]+\|$/.test(line);

/** The same stem on one line, for lists of questions. Cuts the text, never the markup. */
export function fmtLine(s: string, max = Infinity): string {
  const flat = s.replace(/^```.*$/gm, '').split('\n').filter((l) => !isRule(l.trim())).join(' ').replace(/\s+/g, ' ').trim();
  if (flat.length <= max) return fmt(flat);
  let cut = flat.slice(0, max).replace(/\s\S*$/, '');
  for (const mark of ['`', '**']) if (cut.split(mark).length % 2 === 0) cut = cut.slice(0, cut.lastIndexOf(mark));
  return `${fmt(cut.replace(/[\s.,:;]+$/, ''))}…`;
}

export const shuffle = <T>(a: readonly T[], rnd: () => number = Math.random): T[] => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
