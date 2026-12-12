# Instructions for Claude (and any other agent) working in this repo

Jake's personal course: biology from first principles to research level, in the style of Math Academy. Vite + React + TypeScript PWA, deployed to GitHub Pages from `main`. The shell (router, storage, backup, assistant, service worker) is shared in pattern with `jakechinitz/music`.

**Content standard: read `CONTENT.md` before writing or editing any topic.** In short: every number comes from a source you opened, listed in the topic's `sources`; prose is original; numeric answers are computed in code; choice problems set the correct index explicitly.

## Map

| Path | What |
|---|---|
| `src/course/types.ts` | Topic, Block, Problem, Source, Level, Unit types |
| `src/course/levels.ts` | Levels 0–9 and their units |
| `src/course/level0/` | Level 0 topics, one file per topic; `index.ts` sets the course order (`LEVEL0_ORDER`) |
| `src/course/meta.gen.ts` | **Generated.** Every topic's id, level, unit, title, summary, prereqs and minutes, with none of its content. The home page, course map, knowledge graph and scheduler run on this alone, so opening the app does not download the course. Run `npm run gen:meta` after changing any of those fields; `meta.test.ts` fails when it is stale |
| `src/course/content.ts`, `level*/content.ts` | The topics themselves, one chunk per level, loaded when a topic from that level is opened (`useTopic`, `useTopicList`). `prefetchCourse()` fetches the rest in the background a few seconds after start, so offline still works |
| `src/course/plan.ts` | **The course map**: every topic in Levels 1-9 with its unit, prerequisites and scope. A planned topic with no file yet shows as "coming" |
| `src/course/registry.ts` | Collects the topics. Level 0 from its `index.ts`; Levels 1-9 by `import.meta.glob` over `level[1-9]/*.ts`, ordered by `plan.ts`. There is no index to edit for Levels 1-9 |
| `src/course/graph.ts` | Prerequisite graph: validation, topological order, ancestors, depths |
| `src/course/constants.ts` | Physical constants and helpers (kT, thermal voltage). Use these, never retype values |
| `src/course/answers.ts`, `rng.ts` | Number parsing/tolerance and the seeded RNG for generators |
| `src/learning/scheduler.ts` | Mastery, spaced intervals, implicit repetition credit, test-out, the daily plan |
| `src/learning/session.ts`, `store.ts` | Building lessons/reviews from generators; the learner's saved progress |
| `src/study/` | Lesson, review and test-out screens; `ProblemView.tsx` renders all answer kinds |
| `src/course/ui/` | Course list, knowledge graph, topic page |
| `src/media/catalog.json` | Verified clips and images. Each has `nature` (real/animation/lecture/illustration), `shows`, `timescale`, `topics` and a `verified` date. Tag a clip with topic ids and it appears on those topic pages |
| `src/sims/` | Ten simulations (`registry.tsx` lists them by id; topics embed them with a `sim` block). `physics.ts` and `models.ts` hold the formulas, both tested |
| `src/shared/lazy.ts` | Lazy loading that survives a deploy: a page open when a new version ships reloads once instead of showing "failed to fetch". Use `lazyWithReload`, never bare `React.lazy`, for anything imported dynamically |
| `reviews/` | One independent science review per level: what was wrong, what was fixed, what still needs journal access |
| `src/watch/glucose/` | The glucose animation. `model.ts` holds every step's counters and positions; `model.test.ts` checks the accounting (32 ATP, 6 CO₂, 6 O₂, 112 H⁺; 2 ATP without oxygen) |
| `src/assistant/` | Optional Claude grading of written answers (key in browser only, lazy-loaded SDK) |
| `src/shared/markdown/` | Small markdown parser with KaTeX math. In TS strings, backslashes are doubled (`'$\\Delta G$'`) |

## Adding a topic

1. Create `src/course/levelN/<topic-id>.ts` exporting one `Topic` (copy `level0/diffusion.ts` as the model).
2. For Levels 1-9 the file is picked up on its own; its id, unit and prerequisites must match its row in `plan.ts`
   (the course test enforces this). A topic not in the plan yet goes in the plan first. Level 0 also needs a line in
   `level0/index.ts`.
3. `npm run gen:meta` if you added a topic or changed its id, level, unit, title, summary, prereqs or minutes.
4. `npx vitest run src/course` validates the graph, runs every generator for 200 seeds, renders every topic's
   markdown and problems through KaTeX, and checks `meta.gen.ts` is up to date.
5. Tag any relevant clips in `catalog.json` with the topic id.

## Checks before pushing

`npm run gen:meta`, `npx tsc --noEmit`, `npx vitest run`, `npx vite build`. Then look at the changed pages in a browser (Playwright against `npx vite preview`) and check the console for errors.

## Rules

- Never put the API key in backups, logs or commits.
- Media: YouTube only through the click-to-load nocookie embed; verify each video with oEmbed before adding it, and say whether it is real footage or a drawing. Images need a licence that allows reuse, with the credit line the source asks for.
- Mark contested science as such (a topic's `confidence` field), and keep claims to what the cited source supports.
- Nothing in the course is locked. A topic whose prerequisites the learner has not done is marked "Ahead" and can
  still be started; do not reintroduce gating.
- The app must not import `src/course/registry.ts` (it pulls every topic eagerly); it is for tests and `gen:meta`.
  Screens use `meta.ts` for the map and `useTopic` / `useTopicList` for content.
- Assume nothing the learner has not been shown. `CONTENT.md` has the rule; it is the one Jake asked for by name.
