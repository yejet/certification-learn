# Authoring guide

This app replaces the official course of each certification for one developer cramming for the exam.
They already know AI/LLM basics, Azure fundamentals, portal navigation and lab setup.
For AI-500 they also hold (or are about to hold) AI-103: teach what AI-500 adds, and recap AI-103 facts in one line.

`<cert>` below is the certification slug: `ai-103`, `ai-500`, `ccar-f`, `ccar-p`, `ccdv-f`. For the last three, also read "Anthropic exams" at the end. The outline the app reads is `src/data/certs/<cert>.json`.
Read PRODUCT.md (repo root) first.

## Inputs
- `content/<cert>/study-guide.md`: the official outline. IDs: domain D1, group D1.1, item D1.1.1.
- `content/<cert>/raw/<path>/<NN>-<module>.md`: the course text (git-ignored). `scripts/fetch-course.mjs` downloads it.
- `content/<cert>/gaps/*.md`: official-doc research on skills the course covers thinly, with sources.
- `content/<cert>/manifest.json`: module titles and URLs.

## Output files (one skill group = one set)
For group `D1.1` the slug is `d1-1`.

### 1. `src/content/<cert>/skills/d1-1.mdx`
Frontmatter (YAML, exact keys):
```yaml
id: D1.1
domain: D1
title: Choose the appropriate Foundry services for generative AI and agents   # verbatim from the study guide
summary: One sentence on what the exam tests in this group.
items:
  - id: D1.1.1
    title: Choose an appropriate model for each task   # short, from the study guide
    priority: high        # high | medium | low: how likely and how tricky on the exam
    sources: [genai/02-model-catalog-evaluate]   # raw module keys "<path>/<NN-slug without NN->" or gap file names
```
Body: one `<Item>` per item, in outline order. Components are available globally (do not import):

```mdx
<Item id="D1.1.1">

<Rules>
- **Use a small language model (Phi family) when** … not an LLM because …
- **Choose X over Y when** …
</Rules>

Dense explanation in plain English. Tables for comparisons. Python code fenced as ```python.
Keep exact names: services, SDK packages, classes, methods, parameters, roles, limits.

<Trap>The wrong answer the exam likes to offer, and why it is wrong.</Trap>

<Basics title="What an embedding is">
Material the user already knows (AI/LLM basics, Azure fundamentals, portal click-paths, lab setup).
Collapsed by default. Keep it short.
</Basics>

<Outside source="https://learn.microsoft.com/...">
Material not in the course, from content/gaps. Always set `source` to the official URL.
</Outside>

</Item>
```
Rules:
- English only. Be concise and use decision rules. Write no filler, no "In this section we will", no marketing language.
- Start each Item with `<Rules>` (3–7 bullets): the decision rules and facts an exam scenario hinges on.
- Then cover everything exam-relevant from the sources: the full list of options, parameters, limits, and code shapes. Leave nothing out that the exam could ask, and cut the walkthrough prose.
- Code: Python only, minimal, from the course or labs. Where the course shows old and new API names, show the current one and note the old name in one line.
- Wrap trivial content in `<Basics>`. Do not put lab setup steps anywhere except inside `<Basics>`.
- Wrap anything taken from content/gaps in `<Outside source="…">`.
- No HTML comments, no imports, no emojis. Escape `{` `}` and `<` in prose (MDX), or put them in code spans.
- If an item has no course coverage and no gap file, write what the official study guide implies, mark it `<Outside source="https://learn.microsoft.com/credentials/certifications/resources/study-guides/ai-103">` and keep claims conservative.

### 2. `src/content/<cert>/quiz/d1-1.json`
Exam-style practice questions, about 5 per item. JSON array:
```json
[{
  "id": "D1.1.1-q1",
  "item": "D1.1.1",
  "kind": "single",
  "stem": "Scenario … Which should you use?",
  "options": [
    {"text": "…", "correct": true,  "why": "Why it is right."},
    {"text": "…", "correct": false, "why": "Why it is wrong, specifically."}
  ]
}]
```
- `kind`: "single" (exactly 1 correct) or "multi" (2+ correct; the stem says "Each correct answer presents part of the solution. Choose two.").
- Most questions should be scenarios ("A company needs… You need to… What should you do?"), like real Microsoft exams. Mix in a few code-completion questions ("Which method completes the code?") where the content has SDK code.
- Use 4 options. Distractors must be real Azure or Foundry services, options, or parameters, and plausible. Every option needs a `why`.
- Stems render paragraphs, `- ` and `1. ` lists, `|` tables, fenced code, `code` and `**bold**`. Options and `why` texts are one line: only `code` and `**bold**`.
- The app shuffles the options and letters them A–D, so never call an alternative in the stem A, B, C or D when the options refer to it: use X and Y, or a name.
- Option length must not reveal the key. Keep the four options similar in length and detail; across an exam the key should be the longest, and the shortest, about a quarter of the time. The validator rejects more than 35%. Move extra detail to the `why`.
- The questions are authored practice, not official ones. Never claim otherwise.

### 3. `src/content/<cert>/cards/d1-1.json`
Flashcards for hard facts: names, limits, parameters, "which service does X". About 5–8 per item.
```json
[{"id": "D1.1.1-c1", "item": "D1.1.1", "front": "Question or term", "back": "Answer, 1–3 lines"}]
```

### 4. Comparison sheets (only when asked): `src/content/<cert>/compare/<slug>.mdx`
```yaml
title: Content Understanding vs Document Intelligence
items: [D5.2.1, D3.2.5]
```
Body: a one-line verdict, a markdown comparison table, then "Pick X when / Pick Y when" bullets.

## Current docs vs the course (reviewed 2026-12-30)
The course and the exam can lag behind the product. When they disagree:
- **Current docs are the main answer.** Rules, tables, code, quiz keys and card backs teach what learn.microsoft.com says today.
- **Retired material stays, labeled.** In skill pages, keep one short paragraph that starts `**Legacy, may still appear on the exam:**`, says what was retired and when, what replaces it, and what the course teaches. Say it once per item, next to the current answer, inside `<Outside source="…">` with the doc that announces the change.
- **Quiz:** a question whose premise is retired but still worth drilling gets `"legacy": "One sentence: what was retired, when, and what replaces it."`. The app shows a "Legacy" label and that note after answering. Prefer rewriting a question to the current product; use `legacy` when the outline or course still tests the old one.
- **Cards:** start the front with `Legacy:` when the fact is only true of a retired product.
- Never state a conflict as settled. If two official pages disagree, say so in one line and give the safer exam answer.

## Anthropic exams (`ccar-f`, `ccar-p`, `ccdv-f`)
The rules above apply, with these differences:
- **Sources:** the public exam guide (`source` in the cert JSON) and public docs: `code.claude.com/docs/en/<page>.md`, `platform.claude.com/docs/en/<page>.md`, `modelcontextprotocol.io/<page>.md`. Never use or quote Anthropic's partner courses, real exam items, or the guide's sample questions: this repository is public.
- **Own words.** Task statement titles are official; everything else is written from scratch, not copied from the guide.
- **`<Outside source="…">`** marks facts that come from the docs and that the guide doesn't mention. Facts the guide covers go in the body, with a docs link where it helps.
- **Guide vs docs.** The guide is recent, so its vocabulary is what the exam uses. When the docs renamed or replaced something, teach the current name first and add one line: `**On the exam:** the guide calls this …`. Every quiz key must be right under both the guide and the docs.
- **Scenarios (`ccar-f`).** Exam questions sit inside six published scenarios. Set most quiz questions in one of them, with your own facts and numbers. Distractors are plausible engineering choices: a prompt instruction where a hook is needed, a bigger model, a heavier architecture than the problem needs.
- **Out of scope in the `ccar-f` guide** (streaming, prompt caching details, OAuth, hosting MCP servers, vision, rate limits, cloud providers…): leave it out.
- **`ccar-p` builds on `ccar-f`.** Its guide treats the Foundations scope as known: recap a Foundations fact in one line, link to `/ccar-f/`, and spend the space on the judgment Professional adds. Topics Foundations leaves out (prompt caching, authentication, rate limits, cloud surfaces, Managed Agents) are in scope here.
- **`ccar-p` questions start from an artifact:** an architecture, a trace, a log excerpt, telemetry, a config file, an ADR draft or an SLA clause, with stated constraints. The reader finds what binds or fails first, then picks the fix. Give the facts that rule out each distractor. Put short artifacts in the stem.
- **`ccdv-f` stands alone.** It has no prerequisite, so teach each topic in full even when a CCAR page covers it. Facts can match the CCAR pages; questions and scenarios must be new.
- **`ccdv-f` questions are a developer's day:** a request or response body, an event stream, an error, a usage record, a hook or settings file, a tool definition, a trace. The reader finds the defect or predicts the behavior, then picks the fix. Code in Python; TypeScript where the difference matters.
- **Engineering judgment vs product fact.** Say which one a rule is. Product facts link to a doc; design rules that no doc states are written as reasoning, not as Anthropic's position.

## Validation
Run `node scripts/check-content.mjs <cert>` (or `<cert>/d1-1`) from the repo root after writing. It must pass.
