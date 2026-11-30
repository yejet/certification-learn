---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface brief: AI-103 study app (whole site)

Scope: the entire static study site (home review screen, domain/skill reading pages, quiz, flashcards, cheat-sheets). Visitor mode: Read, with Operate pieces (quiz, flashcards, progress).
Audience/job: one developer cramming for AI-103 in under two weeks, desktop and phone. Job: learn what each exam sub-skill tests and drill it.
Constraints: English content, Python code, basics collapsed, out-of-course content labeled, authored practice questions labeled as non-official.

## Direction contract

THESIS: You study inside the grammar of the exam itself. Every one of the 64 exam sub-skills is an item on a proctored-exam review screen with a state. Refuses the category default of a docs site (sidebar + prose + right TOC) as the home and organizing idea.

OWN-WORLD: Flat exam-delivery chrome. Cool off-white ground (#f2f3ef family), graphite ink (#1c2229), one navigator blue for the active/primary control, amber reserved for "flagged for review", a muted red only for wrong answers. Hairline 1px seams, no shadows, no gradients, square-ish 2px corners. A workhorse UI sans for chrome and a readable text face for long prose; monospaced figures for every ID, weight, count, timer. Item squares are the signature component.

STORY: The visitor sees immediately where the exam points are (domain bands sized by weight), what they have not seen, what they flagged, and resumes with one button. They read a sub-skill page as an "item": skill ID, weight, decision rules first, details and basics collapsed after. They drill items with exam-style questions and flashcards, then mark them known.

FIRST VIEWPORT: Top exam bar: exam code AI-103, countdown "N days to exam" (editable date), overall weighted readiness as a mono percentage, a "Next item" primary button at right. Below: the review grid filling the viewport: five domain bands, each band's width proportional to its exam weight midpoint, sub-skill squares numbered by ID, state by mark form (empty outline = unseen, filled = read, corner flag = flagged, struck/check = known). A legend row like the exam's review screen. On phone the bands stack vertically and keep their squares.

FORM: Exam Console (proctored exam review screen), position 7 on my ordered list; seed key 378c73f6. Raises: hairline seams + mono figures (dev console); state by mark form not hue (emission rail); folded flag where you stopped, resumed on return (cutting bench); service names as reference links to their comparison sheet (patent sheet).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
