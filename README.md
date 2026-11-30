<img src="assets/icon.svg" width="64" height="64" alt="">

# AI-103 Study Console

Study app for Microsoft exam **AI-103** (Developing AI Apps and Agents on Azure). It is built from course AI-103T00 and the official skills outline, and it is organized by exam domain and weight.

- **Review screen**: the 64 exam sub-skills as items, each with a state (unseen, read, known, flagged, where you stopped).
- **Skill pages**: decision rules first, then the detail. Basics are collapsed. Content from outside the course is labeled with its official source.
- **Cram path, practice questions, flashcards and comparison sheets.** Practice questions and flashcards are authored for study. They are not official exam questions.
- Progress is stored in localStorage only. You can export and import it at `/progress/`.

## Develop

```sh
npm install
npm run dev            # http://localhost:4321
npm run build          # validates content, then builds to dist/
npm run check:content  # content validator only
```

## Content

- `content/raw/`: faithful extraction of the 31 course modules (source material)
- `content/gaps/`: official-doc research for exam skills the course covers thinly
- `content/AUTHORING.md`: format for skill pages, quizzes, flashcards and comparison sheets
- `src/content/skills|quiz|cards|compare/`: what the app renders

## Deploy

`.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main`. In the repo settings, set Pages → Source to **GitHub Actions**.
