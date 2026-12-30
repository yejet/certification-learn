// Build-time restructuring of a rendered item body (HTML string).
// 1. Pull every trap out of the flow and group them right under the decision rules.
// 2. Fold long code samples.
// 3. Link the first mention of a service to its comparison sheet.

/** Find the end index (exclusive) of the element that opens at `start` (a `<div`). */
function matchDiv(html: string, start: number): number {
  const re = /<(\/?)div\b[^>]*>/g;
  re.lastIndex = start;
  let depth = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return re.lastIndex;
  }
  return html.length;
}

function extractBlocks(html: string, cls: string) {
  const blocks: string[] = [];
  let out = '';
  let pos = 0;
  const open = new RegExp(`<div class="${cls}"[^>]*>`, 'g');
  let m: RegExpExecArray | null;
  while ((m = open.exec(html))) {
    const end = matchDiv(html, m.index);
    out += html.slice(pos, m.index);
    blocks.push(html.slice(m.index, end));
    pos = end;
    open.lastIndex = end;
  }
  out += html.slice(pos);
  return { rest: out, blocks };
}

function groupTraps(html: string) {
  const { rest, blocks } = extractBlocks(html, 'trap');
  if (!blocks.length) return html;
  const items = blocks.map((b) => `<li>${b.replace(/^<div class="trap"[^>]*>/, '').replace(/<\/div>$/, '')}</li>`).join('');
  const group = `<section class="traps" aria-label="Exam traps"><h3 class="traps-h">Exam traps <span class="mono">${blocks.length}</span></h3><ol class="trap-list">${items}</ol></section>`;
  const rulesAt = rest.search(/<div class="rules"/);
  if (rulesAt === -1) return group + rest;
  const rulesEnd = matchDiv(rest, rulesAt);
  return rest.slice(0, rulesEnd) + group + rest.slice(rulesEnd);
}

function foldCode(html: string) {
  return html.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/g, (pre) => {
    const lines = (pre.match(/\n/g) || []).length + 1;
    if (lines < 16) return pre;
    const lang = /data-language="([^"]+)"/.exec(pre)?.[1] ?? 'code';
    return `<details class="code-fold"><summary><span class="mono">${lang}</span> sample · ${lines} lines</summary>${pre}</details>`;
  });
}

// Term → comparison sheet slug. Longer terms first so they win over substrings.
const TERMS: Record<string, [string, string][]> = {
  'ai-103': [
    ['Content Understanding', 'extraction-cu-vs-docintel-vs-language-vs-llm'],
    ['Document Intelligence', 'extraction-cu-vs-docintel-vs-language-vs-llm'],
    ['Foundry IQ', 'agent-knowledge-foundry-iq-vs-search-vs-file-search-vs-web'],
    ['File Search', 'agent-knowledge-foundry-iq-vs-search-vs-file-search-vs-web'],
    ['Web IQ', 'agent-knowledge-foundry-iq-vs-search-vs-file-search-vs-web'],
    ['agentic retrieval', 'search-vector-hybrid-semantic-agentic'],
    ['semantic ranker', 'search-vector-hybrid-semantic-agentic'],
    ['hybrid search', 'search-vector-hybrid-semantic-agentic'],
    ['vector search', 'search-vector-hybrid-semantic-agentic'],
    ['fine-tuning', 'prompting-vs-rag-vs-fine-tuning'],
    ['Global Standard', 'deployment-types'],
    ['Data Zone', 'deployment-types'],
    ['PTU', 'deployment-types'],
    ['Responses API', 'apis-and-sdks'],
    ['Chat Completions', 'apis-and-sdks'],
    ['Agent Framework', 'apis-and-sdks'],
    ['OpenAPI', 'agent-tool-types'],
    ['function calling', 'agent-tool-types'],
    ['group chat', 'multi-agent-orchestration'],
    ['handoff', 'multi-agent-orchestration'],
    ['Magentic', 'multi-agent-orchestration'],
    ['A2A', 'multi-agent-orchestration'],
    ['Voice Live', 'speech-options'],
    ['Translator', 'speech-options'],
    ['Prompt Shields', 'guardrails-and-safety-evaluation'],
    ['groundedness', 'guardrails-and-safety-evaluation'],
    ['red teaming', 'guardrails-and-safety-evaluation'],
    ['managed identity', 'auth-keys-vs-entra-vs-managed-identity'],
    ['keyless', 'auth-keys-vs-entra-vs-managed-identity'],
    ['Sora', 'image-and-video-generation'],
    ['gpt-image', 'image-and-video-generation'],
  ],
  'ai-500': [
    ['Agent Framework', 'orchestration-frameworks'],
    ['LangGraph', 'orchestration-frameworks'],
    ['A2A', 'agent-protocols-a2a-vs-mcp'],
    ['hosted agent', 'agent-compute-hosting'],
    ['Container Apps', 'agent-compute-hosting'],
    ['semantic memory', 'agent-memory-and-state-stores'],
    ['Cosmos DB', 'agent-memory-and-state-stores'],
    ['compaction', 'context-management-techniques'],
    ['sliding window', 'context-management-techniques'],
    ['hub-and-spoke', 'orchestration-patterns'],
    ['Magentic', 'orchestration-patterns'],
    ['group chat', 'orchestration-patterns'],
    ['semantic caching', 'caching-strategies'],
    ['prompt caching', 'caching-strategies'],
    ['MCP server', 'mcp-server-hosting'],
    ['LLM-as-a-judge', 'evaluation-methods'],
    ['human evaluation', 'evaluation-methods'],
    ['summary drift', 'context-window-failures'],
    ['OpenTelemetry', 'monitoring-signals-and-tools'],
    ['Application Insights', 'monitoring-signals-and-tools'],
    ['on-behalf-of', 'agent-auth-flows'],
    ['agent identity', 'agent-auth-flows'],
    ['blue/green', 'release-strategies'],
    ['canary', 'release-strategies'],
    ['Prompt Shields', 'guardrail-intervention-points'],
  ],
  'ccar-f': [
    ['prompt chaining', 'decomposition-patterns'],
    ['dynamic decomposition', 'decomposition-patterns'],
    ['coordinator', 'decomposition-patterns'],
    ['fork_session', 'session-resume-fork-or-fresh'],
    ['permission rules', 'claude-code-customization'],
    ['path-scoped rules', 'claude-code-customization'],
    ['slash commands', 'claude-code-customization'],
    ['MCP resources', 'mcp-scopes-and-primitives'],
    ['project scope', 'mcp-scopes-and-primitives'],
    ['structured outputs', 'structured-output-options'],
    ['forced tool', 'structured-output-options'],
    ['Message Batches API', 'batch-vs-synchronous'],
    ['transient errors', 'error-types-and-recovery'],
    ['valid empty result', 'error-types-and-recovery'],
    ['scratchpad', 'context-preservation-techniques'],
    ['case facts', 'context-preservation-techniques'],
  ],
  'ccar-p': [
    ['augmented LLM', 'architectural-patterns'],
    ['Amazon Bedrock', 'deployment-surfaces'],
    ['Microsoft Foundry', 'deployment-surfaces'],
    ['Managed Agents', 'agent-runtimes'],
    ['headless', 'agent-runtimes'],
    ['model tier', 'model-tiers'],
    ['context editing', 'context-lifecycle-strategies'],
    ['compaction', 'context-lifecycle-strategies'],
    ['agentic search', 'retrieval-architectures'],
    ['contextual retrieval', 'retrieval-architectures'],
    ['agent-to-agent', 'connection-mechanisms'],
    ['idempotency', 'reliability-controls'],
    ['fallback routing', 'reliability-controls'],
    ['self-preference', 'judge-biases'],
    ['position bias', 'judge-biases'],
    ['retrieval failure', 'failure-root-causes'],
    ['prompt injection', 'guardrail-and-injection-controls'],
    ['zero data retention', 'compliance-controls'],
    ['data residency', 'compliance-controls'],
    ['permission mode', 'permission-modes'],
    ['managed settings', 'plugin-and-policy-distribution'],
  ],
  'ccdv-f': [
    ['tool runner', 'agent-harness-options'],
    ['Managed Agents', 'agent-harness-options'],
    ['terminal event', 'streaming-events-and-stop-reasons'],
    ['stop reason', 'streaming-events-and-stop-reasons'],
    ['overloaded', 'api-errors-and-retries'],
    ['backoff', 'api-errors-and-retries'],
    ['Message Batches API', 'realtime-vs-batch'],
    ['settings.json', 'configuration-precedence'],
    ['slash command', 'extension-mechanisms'],
    ['golden set', 'graders'],
    ['LLM judge', 'graders'],
    ['format drift', 'failure-modes'],
    ['context loss', 'failure-modes'],
    ['cache breakpoint', 'cost-levers'],
    ['token budget', 'cost-levers'],
    ['compaction', 'context-techniques'],
    ['structured outputs', 'structured-output-techniques'],
    ['citations', 'full-context-vs-retrieval'],
    ['Admin API key', 'keys-and-credentials'],
    ['workspace-scoped', 'keys-and-credentials'],
    ['stdio', 'mcp-transports'],
    ['Streamable HTTP', 'mcp-transports'],
    ['custom tools', 'capability-mechanisms'],
  ],
};

const SKIP = new Set(['a', 'code', 'pre', 'h2', 'h3', 'h4', 'summary', 'th', 'script', 'style']);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function linkTerms(html: string, cert: string, base: string) {
  const used = new Set<string>();
  const parts = html.split(/(<[^>]+>)/);
  const stack: string[] = [];
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (p.startsWith('<')) {
      const m = /^<(\/?)([a-zA-Z0-9]+)/.exec(p);
      if (!m || p.endsWith('/>')) continue;
      const tag = m[2].toLowerCase();
      if (!SKIP.has(tag)) continue;
      if (m[1]) { const at = stack.lastIndexOf(tag); if (at !== -1) stack.splice(at, 1); }
      else stack.push(tag);
      continue;
    }
    if (stack.length || !p.trim()) continue;
    // Collect non-overlapping matches against the original text, then splice once.
    const hits: { at: number; len: number; slug: string; word: string }[] = [];
    for (const [term, slug] of TERMS[cert] ?? []) {
      if (used.has(slug)) continue;
      const re = new RegExp(`(^|[^\\w-])(${esc(term)})(?![\\w-])`, term === term.toLowerCase() ? 'i' : '');
      const m = re.exec(p);
      if (!m) continue;
      const at = m.index + m[1].length;
      if (hits.some((h) => at < h.at + h.len && h.at < at + m[2].length)) continue;
      hits.push({ at, len: m[2].length, slug, word: m[2] });
      used.add(slug);
    }
    if (!hits.length) continue;
    hits.sort((a, b) => b.at - a.at);
    let text = p;
    for (const h of hits) {
      text = text.slice(0, h.at) + `<a class="ref" href="${base}compare/${h.slug}/">${h.word}</a>` + text.slice(h.at + h.len);
    }
    parts[i] = text;
  }
  return parts.join('');
}

export function restructureItem(html: string, cert: string, base: string) {
  return linkTerms(foldCode(groupTraps(html)), cert, base);
}
