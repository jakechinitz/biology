# Instructions for Claude (and any other agent) working in this repo

Jake's personal course: biology from first principles to research level, in the style of Math Academy. Vite + React + TypeScript PWA, deployed to GitHub Pages from `main`. The shell (router, storage, backup, assistant, service worker) is shared in pattern with `jakechinitz/music`.

**Content standard: read `CONTENT.md` before writing or editing any topic.** In short: every number comes from a source you opened, listed in the topic's `sources`; prose is original; numeric answers are computed in code; choice problems set the correct index explicitly.

## Map

| Path | What |
|---|---|
| `src/course/types.ts` | Topic, Block, Problem, Source, Level, Unit types |
| `src/course/levels.ts` | Levels 0–9 and their units |
| `src/course/level0/` | Level 0 topics, one file per topic; `index.ts` sets the course order (`LEVEL0_ORDER`) |
| `src/course/registry.ts` | All topics; add a new level's array here |
| `src/course/graph.ts` | Prerequisite graph: validation, topological order, ancestors, depths |
| `src/course/constants.ts` | Physical constants and helpers (kT, thermal voltage). Use these, never retype values |
| `src/course/answers.ts`, `rng.ts` | Number parsing/tolerance and the seeded RNG for generators |
| `src/learning/scheduler.ts` | Mastery, spaced intervals, implicit repetition credit, test-out, the daily plan |
| `src/learning/session.ts`, `store.ts` | Building lessons/reviews from generators; the learner's saved progress |
| `src/study/` | Lesson, review and test-out screens; `ProblemView.tsx` renders all answer kinds |
| `src/course/ui/` | Course list, knowledge graph, topic page |
| `src/media/catalog.json` | Verified clips and images. Each has `nature` (real/animation/lecture/illustration), `shows`, `timescale`, `topics` and a `verified` date. Tag a clip with topic ids and it appears on those topic pages |
| `src/sims/` | Simulations (`registry.tsx` lists them by id; topics embed them with a `sim` block). `physics.ts` holds the tested formulas |
| `src/watch/glucose/` | The glucose animation. `model.ts` holds every step's counters and positions; `model.test.ts` checks the accounting (32 ATP, 6 CO₂, 6 O₂, 112 H⁺; 2 ATP without oxygen) |
| `src/assistant/` | Optional Claude grading of written answers (key in browser only, lazy-loaded SDK) |
| `src/shared/markdown/` | Small markdown parser with KaTeX math. In TS strings, backslashes are doubled (`'$\\Delta G$'`) |

## Adding a topic

1. Create `src/course/levelN/<topic-id>.ts` exporting one `Topic` (copy `level0/diffusion.ts` as the model).
2. Add it to the level's list and order, with direct prerequisites only.
3. `npx vitest run src/course` validates the graph and runs every generator for 200 seeds.
4. Tag any relevant clips in `catalog.json` with the topic id.

## Checks before pushing

`npx tsc --noEmit`, `npx vitest run`, `npx vite build`. Then look at the changed pages in a browser (Playwright against `npx vite preview`) and check the console for errors.

## Rules

- Never put the API key in backups, logs or commits.
- Media: YouTube only through the click-to-load nocookie embed; verify each video with oEmbed before adding it, and say whether it is real footage or a drawing. Images need a licence that allows reuse, with the credit line the source asks for.
- Mark contested science as such (a topic's `confidence` field), and keep claims to what the cited source supports.
