<img src="assets/icon.svg" width="64" height="64" alt="">

# Certification Study Console

Study app for Microsoft certification exams, organized by exam domain and weight. Each exam is built from its official course and skills outline, and keeps its own progress.

| Exam | Path | Built from |
| --- | --- | --- |
| **AI-103** Developing AI Apps and Agents on Azure | `/ai-103/` | AI-103T00 |
| **AI-500** Designing and Implementing Multi-Agent AI Solutions | `/ai-500/` | AI-500T00 |

- **Review screen**: every exam sub-skill as an item, each with a state (unseen, read, known, flagged, where you stopped).
- **Skill pages**: decision rules first, then the detail. Basics are collapsed. Content from outside the course is labeled with its official source.
- **Cram path, practice questions, flashcards and comparison sheets.** Practice questions and flashcards are authored for study. They are not official exam questions.
- **Exam simulation** (`/<exam>/exam/`): 50 questions in 100 minutes (or 25 in 50), drawn by domain weight, with no feedback until you submit. It survives a reload; the clock keeps running.
- Retired features stay in the content labeled "Legacy, may still appear on the exam"; current Microsoft docs are the main answer (last reviewed 2026-12-30).
- Progress is stored in localStorage only. You can export and import it at `/<exam>/progress/`.

## Develop

```sh
npm install
npm run dev            # http://localhost:4321
npm run build          # validates content, then builds to dist/
npm run check:content  # content validator only
npm test               # exam draw and scoring
```

## Content

- `src/data/certs/<exam>.json`: outline, weights and facts of each exam. The app builds its pages from these files.
- `src/content/<exam>/skills|quiz|cards|compare/`: what the app renders
- `content/<exam>/study-guide.md` and `gaps/`: official outline and research notes with sources
- `content/<exam>/raw/`: course text, git-ignored. Download it with `node scripts/fetch-course.mjs ai-500 course.ai-500t00`.
- `content/AUTHORING.md`: format for skill pages, quizzes, flashcards and comparison sheets

### Add an exam

1. Create `src/data/certs/<exam>.json` from the official study guide (copy the shape of `ai-500.json`).
2. Fetch the course with `scripts/fetch-course.mjs`, then write the content following `content/AUTHORING.md`.
3. Add the terms that link to its comparison sheets in `src/lib/itemhtml.ts`.
4. Run `npm run build`: it checks the content against the outline and every internal link.

## Deploy

`.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main`. In the repo settings, set Pages → Source to **GitHub Actions**.
