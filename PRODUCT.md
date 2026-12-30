# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro + MDX, fully static output. Interactive pieces (quizzes, flashcards, progress) are client islands that persist to localStorage. No backend, no auth. Deployed to GitHub Pages through a GitHub Actions workflow.

## Users

One person: a working software developer preparing for AI certifications, one exam at a time: Microsoft AI-103 and AI-500, and Anthropic's Claude Certified Architect – Foundations (CCAR-F) and Professional (CCAR-P), and Claude Certified Developer – Foundations (CCDV-F). They already know AI/LLM basics, Azure fundamentals, portal navigation, and lab setup, and they do not want to spend time on any of it. They study on desktop and on their phone.

## Product Purpose

Replace the official course of each exam (AI-103T00, AI-500T00) with one dense, exam-oriented study surface. Content is organized by the exam domains and their sub-skills, weighted by exam percentage, so study time goes where the points are. Success means the user can walk into the exam knowing which Foundry service, model, deployment option, or pattern fits each scenario, and has drilled that knowledge with practice questions.

## Positioning

The official course is organized by product and module. This is organized by what the exam measures. Every page answers "what will the exam ask about this skill, and how do I recognize the right answer". Basic material is collapsed instead of removed, and topics the course barely covers are filled in from official docs and labeled as outside the course.

## Operating Context

- Short, intense study sessions in the weeks before an exam, on desktop and mobile.
- Exam questions are scenario-based ("which service/option should you choose"), so comparisons and decision rules matter more than walkthroughs.
- Source material: the Microsoft Learn course and study guide of each exam.

## Capabilities and Constraints

- Several certifications: the root page picks the exam; every exam has the same surfaces under its own path and its own progress.
- Navigation by exam domain (D1, D2…) → skill group → sub-skill, each showing its exam weight.
- Explanations written in English, matching exam vocabulary.
- Code samples in Python only.
- "Basics" content (AI/LLM concepts, Azure fundamentals, portal click-paths, lab setup) stays available but collapsed and labeled.
- Content not in the course, filled in from official Microsoft docs, is labeled "outside the course" and cites its source.
- Exam-style quizzes (~5 per sub-skill, scenario questions, an explanation for every option), flashcards for hard facts, comparison cheat-sheets ("when to use X vs Y").
- Exam simulation: timed form drawn by domain weight, flag and review screen, results by domain. Feedback only after submitting.
- Retired product features stay, labeled as legacy, because the exam can lag behind the docs.
- Progress tracking: mark sub-skills as known or mastered, see coverage weighted by exam percentage; stored in localStorage only.
- A cram path for the limited time: highest-weight and least-obvious material first.

## Evidence on Hand

- `content/<exam>/manifest.json`: course learning paths and modules with URLs.
- `content/<exam>/study-guide.md`: official skills outline with IDs (D1.1.1 …).
- `content/<exam>/raw/**`: course text.
- `content/<exam>/gaps/**`: official-doc research for exam skills the course covers thinly.
- Quiz questions and flashcards are authored from this material. They are not official Microsoft questions and must never be presented as such.

## Product Principles

1. Exam weight decides prominence and order.
2. Decision rules over descriptions: "use X when…, not Y because…".
3. Dense but scannable; collapse what the user already knows rather than delete it.
4. Every fact traceable to a source (course module or official doc).
5. Honest provenance: label authored practice material and out-of-course content.
