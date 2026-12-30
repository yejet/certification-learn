---
name: Certification Study Console
description: A certification exam outline as a proctored-exam review screen; every sub-skill is an item with a state.
colors:
  ground: "oklch(96.4% 0.004 120)"
  surface: "oklch(98.8% 0.002 120)"
  chrome: "oklch(92.6% 0.006 230)"
  chrome-2: "oklch(88.5% 0.009 235)"
  ink: "oklch(24% 0.014 250)"
  ink-2: "oklch(42% 0.014 250)"
  ink-3: "oklch(53% 0.012 250)"
  seam: "oklch(84% 0.008 240)"
  seam-strong: "oklch(70% 0.012 245)"
  nav: "oklch(43% 0.12 255)"
  nav-hover: "oklch(37% 0.12 255)"
  nav-wash: "oklch(93.5% 0.03 255)"
  flag: "oklch(56% 0.15 55)"
  flag-ink: "oklch(44% 0.1 65)"
  flag-wash: "oklch(95% 0.045 85)"
  wrong: "oklch(50% 0.16 28)"
  wrong-wash: "oklch(95.5% 0.025 28)"
  right: "oklch(46% 0.1 155)"
  right-wash: "oklch(95.5% 0.03 155)"
typography:
  headline:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.3rem + 1.5vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  title:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "1.66rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  subhead:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "1.33rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  lede:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 400
    lineHeight: 1.35
  figure:
    fontFamily: "'JetBrains Mono Variable', ui-monospace, monospace"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.2
    fontFeature: "'tnum'"
  code:
    fontFamily: "'JetBrains Mono Variable', ui-monospace, monospace"
    fontSize: "0.84rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'tnum'"
rounded:
  r: "2px"
spacing:
  s1: "0.25rem"
  s2: "0.5rem"
  s3: "0.75rem"
  s4: "1rem"
  s5: "1.5rem"
  s6: "2rem"
  s7: "3rem"
  s8: "4.5rem"
components:
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "0.62rem 1rem"
    height: "2.5rem"
  button-hover:
    backgroundColor: "{colors.chrome}"
  button-primary:
    backgroundColor: "{colors.nav}"
    textColor: "{colors.surface}"
    rounded: "{rounded.r}"
    padding: "0.62rem 1rem"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "{colors.nav-hover}"
  button-flag-pressed:
    backgroundColor: "{colors.flag-wash}"
    textColor: "{colors.flag-ink}"
  button-known-pressed:
    backgroundColor: "{colors.nav-wash}"
    textColor: "{colors.nav}"
  item-square:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    size: "2.375rem"
  item-square-read:
    backgroundColor: "{colors.chrome-2}"
  item-square-known:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  item-square-hover:
    backgroundColor: "{colors.nav-wash}"
    textColor: "{colors.nav}"
  exam-bar:
    backgroundColor: "{colors.chrome}"
    textColor: "{colors.ink-2}"
    height: "3.25rem"
  item-sheet:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.r}"
  item-sheet-head:
    backgroundColor: "{colors.chrome}"
    padding: "1rem 1.5rem"
  answer-option:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "0.75rem 1rem"
  answer-option-selected:
    backgroundColor: "{colors.nav-wash}"
  answer-option-correct:
    backgroundColor: "{colors.right-wash}"
    textColor: "{colors.right}"
  answer-option-wrong:
    backgroundColor: "{colors.wrong-wash}"
    textColor: "{colors.wrong}"
  trap-callout:
    backgroundColor: "{colors.wrong-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "0.75rem 1rem"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "0.55rem 0.75rem"
---

# Design System: Certification Study Console

## Overview

**Creative North Star: "The Exam Console"**

You study inside the grammar of the exam itself. The site borrows the chrome of a proctored-exam delivery screen: a sticky top exam bar, a review grid of numbered item squares, and item sheets with an ID box, a weight, and Flag / Mark known controls. The organizing idea is the exam outline, not a docs sidebar; the exam sub-skills are items, and each item carries a state that is read by the form of its mark, not by its color.

The material is flat and quiet. A cool off-white ground, graphite ink, hairline 1px seams, 2px corners, no shadows and no gradients. Chroma is rationed: one navigator blue does every primary and active job, amber means only "flagged for review", red appears only for wrong answers and traps, green only for correct answers. Every ID, weight, count, percentage, and date is set in a monospaced face with tabular figures, so the numbers read as instrument readouts.

Density is high and scannable. Decision rules lead an item; basics fold away behind a dashed `<details>`; long prose holds a 70ch measure inside wide sheets.

**Key Characteristics:**
- Flat exam-delivery chrome: hairline seams, 2px corners, zero elevation.
- State by mark form: empty outline, filled, inverted with check, corner flag, folded corner.
- One navigator blue for action and selection; amber reserved for flags.
- Monospaced tabular figures for every ID and number.
- Exam weight sets size and order (domain bands sized by weight midpoint).

## Colors

A near-neutral cool-paper palette with four rationed signal hues, authored in OKLCH (the frontmatter values are canonical).

### Primary
- **Navigator Blue** (`nav`): the single active/primary color. Primary buttons ("Next item", "Resume"), links, focus rings, the active nav underline, selected segmented controls, selected answer borders, the quiz progress fill, text selection, and the folded "where you stopped" corner. **Navigator Deep** (`nav-hover`) is its hover state only; **Navigator Wash** (`nav-wash`) is the selected/hover fill behind blue-bordered elements.

### Secondary
- **Review Amber** (`flag`): the flag mark only, as a clipped triangle in the top-right corner of an item square, the inline item-ID flag tab, and the pressed Flag button border. **Amber Ink** (`flag-ink`) is its legible text/icon partner; **Amber Wash** (`flag-wash`) fills the pressed Flag button.

### Tertiary
- **Wrong Red** (`wrong`) with **Wrong Wash** (`wrong-wash`): wrong answer options, the exam-trap callout, and form error notes. Nothing else.
- **Correct Green** (`right`) with **Correct Wash** (`right-wash`): correct answer options and the "right" quiz verdict line. Nothing else.

### Neutral
- **Cool Paper** (`ground`): page background.
- **Sheet White** (`surface`): item sheets, panels, the review grid, cards, fields, unseen squares.
- **Console Grey** (`chrome`): exam bar, footer, item-sheet heads, table header cells, inline code, hover fills.
- **Read Grey** (`chrome-2`): the "read" square fill and bar-control hover.
- **Graphite** (`ink`): text, known-square fill, the 2px rule over decision-rule boxes.
- **Graphite 2 / 3** (`ink-2`, `ink-3`): secondary text and square outlines; list markers, out-of-course borders, breadcrumb chevrons.
- **Seam / Strong Seam** (`seam`, `seam-strong`): 1px dividers inside containers; outer borders of controls, fields, and the review grid.

### Named Rules
**The One Blue Rule.** Navigator blue is the only color that means "act here" or "you are here". Never introduce a second action hue.

**The Reserved Signal Rule.** Amber means flagged, red means wrong, green means correct. A signal hue never decorates.

## Typography

**Display Font:** none; headings use the body sans at weight 700.
**Body Font:** Atkinson Hyperlegible Next Variable (with system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace, monospace), tabular figures

**Character:** A legibility-first workhorse sans for both chrome and prose, paired with a technical mono that turns every ID, weight, and count into a console readout.

### Hierarchy
Reading pages use a scale with steps of at least 1.25, exposed as tokens `--fs-body`, `--fs-h3`, `--fs-h2`, `--fs-h1`, `--fs-lede`.

- **Headline** (700, 1.6rem on tool pages; `--fs-h1` clamp(1.75rem, 1.3rem + 1.5vw, 2.4rem) on skill-group pages, 1.2, -0.012em): one page title per screen.
- **Title** (700, `--fs-h2` 1.66rem item heads, 1.33rem on phones and 1.0625rem when an item is collapsed; 1–1.15rem band, panel, and tier heads; 1.2): item sheet titles and section heads.
- **Subhead** (700, `--fs-h3` 1.33rem): Decision rules heading and in-item section heads.
- **Lede** (400, `--fs-lede` 1.15rem, ink): the one-sentence group summary.
- **Body** (400, 1.0625rem, 1.6): prose capped at 70ch; quiz stems at 1.12rem, flashcard fronts at 1.3rem/700.
- **Label** (400–700, 0.82–0.94rem): nav links (600), legend, meta lists, stat labels, buttons (700, 0.94rem, line-height 1).
- **Figure** (mono 700, 0.82–1.1rem, tabular): skill IDs, weight ranges, days-to-exam, known %, tallies, practice counts.
- **Code** (mono 400, 0.84rem blocks / 0.86em inline): Python samples and inline identifiers.

### Named Rules
**The Readout Rule.** Any number or exam ID is mono with tabular figures. Prose words never are.

**The No-Shouting Rule.** No uppercase labels and no tracked-out small caps; hierarchy comes from weight and size alone.

## Layout

A centered 76rem console column (`page`: padding s6/s5/s8, s5/s4/s8 under 40rem) under a sticky 3.25rem exam bar. Tool pages narrow the column to their task: quiz 52rem, flashcards 46rem, cram 60rem, skill-group pages and comparison sheets 50rem.

The root page picks the exam: one bordered sheet per exam (grey head with the mono exam code and title, then the segmented domain bar, whose segments follow the exam weight and fill with the share known, a one-line standing, and one primary Start/Continue button). It has no exam bar. Everything below describes the pages of one exam.

Each exam's home opens with the plan (daily quota: "Today N of M known", a meter, a verdict, then days left, items to go counting weak ones, and a one-line standing) and **Study next**, the ranked picks from `src/lib/pick.ts`; the bar's Next button opens the first of those picks, except inside a skill group, where it opens the next item to do in outline order. Below sit the filter chips, the Key (open on wide screens, folded under 40rem) and the review grid. The grid is one bordered sheet of domain rows in outline order (D1, D2…), matching the rest of the app (DOM, visual and tab order agree); weight reads from the big range and the bar length. Each row has a 15rem head (domain, big weight range, per-item share, a bar whose length is the domain's weight relative to the heaviest and whose fill is the share known, and known/practice stats) and its groups in an auto-filling grid of item squares with a 0.5rem gap. At 60rem and below the head stacks above the groups, the nav drops to a horizontally scrolling second row of the bar, and the lower panels collapse to one column. Skill-group and comparison pages use one centered 50rem reading column: header, item sheets, rules, traps, tables and code all share its width. Item-sheet heads are a two-column grid (ID / title+meta) that stacks to one column under 40rem; item actions live in the item footer and in the sticky item rail under the exam bar. Under 40rem, tables stack into labelled rows (`td[data-label]`).

Spacing follows an eight-step rem scale (s1 0.25rem through s8 4.5rem); s2–s5 carry nearly all component padding and gaps.

## Elevation & Depth

Flat. There are no drop shadows and no gradients on surfaces; depth comes from tonal layering (ground, then sheet white, then console grey heads) and from 1px seams. The only `box-shadow` use is a mark drawn as part of a glyph: the red bar under a square that is weak in practice. Focus is a 2px navigator-blue outline at 2px offset.

### Named Rules
**The Hairline Rule.** Separation is a 1px seam or a tonal step, never a shadow. Inset box-shadow is allowed only as a mark inside an item glyph.

## Shapes

Square-ish: one radius token (2px) on every control, field, sheet, square, tag, and inline code. Borders are 1px for containers and 1.5px for item-square outlines. Dashed borders carry one meaning: folded or secondary material (the basics disclosure, the out-of-course note, the flashcard answer divider, empty and pending states). A 2px graphite top rule marks the decision-rules box. State marks are built with `clip-path` triangles: a top-left ink corner (high priority, unread only), a top-right amber flag and a bottom-left blue fold.

## Components

### Buttons
Exam console controls: firm, compact, unadorned.
- **Shape:** gently squared (2px), 1px strong-seam border, min-height 2.5rem (2.25rem in the bar, 2rem in the quiz run bar).
- **Default:** sheet white with graphite label, 700 at 0.94rem, optional 16px stroke icon after the label.
- **Primary:** navigator blue fill and border, sheet-white label; one per region ("Next item", "Resume", "Submit answer", "Show answer").
- **Hover / Focus:** default goes to console grey, primary to navigator deep; 150ms ease-out color transitions; global blue focus ring.
- **Toggle states:** Flag pressed takes amber wash, amber border, amber ink. Mark known pressed takes a graphite fill with sheet-white text, the same inversion as a known square.
- **Disabled:** 45% opacity, not-allowed cursor.

### Item Square (signature)
The review-screen mark, 2.375rem with a 1.5px graphite-2 outline and the sub-skill number in mono 700.
- **Unseen:** sheet white, outline only. **Read:** read-grey fill. **Known:** graphite fill, white number, small white check in the bottom-right.
- **Flagged:** amber right-triangle clipped into the top-right corner. **High priority:** an ink triangle in the top-left corner, shown only while the item is unread. **Weak in practice:** a red bar just under the square (under 60% correct). **Where you stopped:** 2px blue outline at 2px offset plus a blue folded bottom-left corner.
- **Hover:** navigator wash with blue border and number; active scales to 0.96.
- A 0.95rem miniature (`mk`) repeats the same states in lists (cram rows, skill TOCs) and a 1.1rem copy forms the legend row.

### Item Sheet
One sub-skill as an exam item: sheet white, 1px seam, 2px corners. The head is console grey with a bordered mono ID box (inverted to graphite when known, amber tab when flagged), the title, a weight/priority meta list, and item position, exam share and priority; Flag / Mark known live in the item footer and the sticky item rail. The body opens with the **Decision rules** box (2px graphite top rule), then prose, the red-bordered **Exam trap** callout, the dashed **Basics** disclosure, and the dashed **Outside the course** note with a mono tag and source link.

### Exam Bar (navigation)
Sticky console-grey bar with a strong-seam bottom edge: mono exam mark ("AI-103"), an "All exams" link, section links (600, 0.94rem, graphite-2; hover read grey; current page graphite with a 2px blue underline), then the status cluster: days-to-exam button (opens a date popover), known percentage readout, and the primary Next/Resume button. On narrow screens the links scroll horizontally on a second row with a right-edge fade.

### Answer Options
Bordered rows with a native radio, a bold letter, and the option text. Hover is console grey; selected is navigator wash with blue border. After checking, correct takes green wash and border with a "(correct)" suffix, wrong takes red wash and border, and every option shows its explanation in graphite-2.

### Inputs / Fields
Sheet white, 1px strong seam, 2px corners, inherited body font (the exam date uses mono). Segmented controls join bordered segments with collapsed borders; the checked segment fills navigator blue. Focus uses the global blue ring.

### Panels and Lists
Sheet-white panels with a 1px seam and s4/s5 padding hold the flagged list, resume control, and mono tallies. Lists (flagged items, cram rows, comparison index, misses) are rows separated by 1px seams with a fixed-width mono ID column.

## Do's and Don'ts

### Do:
- **Do** express item state through mark form (outline, fill, inversion, corner triangle, fold) so it reads without color.
- **Do** set every ID, weight, count, percentage, and date in JetBrains Mono with tabular figures.
- **Do** keep every corner at 2px and every container edge at 1px.
- **Do** size and order by exam weight: band widths use the weight midpoint, cram order puts high weight first.
- **Do** use dashed borders only for folded, secondary, or out-of-course material.
- **Do** keep prose to the 70ch measure inside wider sheets.

### Don't:
- **Don't** add drop shadows, gradients, or glow; depth is tonal and seamed.
- **Don't** use navigator blue for anything but action, selection, focus, and "where you stopped".
- **Don't** use amber, red, or green outside flag, wrong/trap, and correct.
- **Don't** organize a surface as a docs site (left sidebar, prose, right TOC); the review grid and item sheets are the structure.
- **Don't** set labels in uppercase or tracked small caps.
