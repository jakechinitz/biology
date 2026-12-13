# Biology

A Math Academy–style course from physics of the very small to cells, tissues, brains and the tools that read and edit them. It runs in the browser as an installable app (PWA); progress lives in the browser and can be backed up to a zip.

Live: https://jakechinitz.github.io/biology/ (after GitHub Pages is turned on: Settings → Pages → Source: GitHub Actions).

## What is in it

- **Course**: a knowledge graph of short topics. Each topic has a why, a lesson, a worked example, generated practice problems and the sources its numbers come from. The graph view shows what builds on what.
- **Study** offers open lessons and a prerequisite-aware plan. A lesson requires four of five correct including calculation and reasoning, with a written response wherever available. Test-outs require both questions per topic. A pass opens the next topics in the plan. A scheduled direct review confirms mastery (two of three with both skills). Review gaps grow from 1 to 300 days. Missed problems return first.
- **Watch**: a step-by-step animation of one glucose molecule through glycolysis, the Krebs cycle, the electron transport chain and ATP synthase, with an oxygen switch, plus a library of clips. Every clip is labelled real footage, animation, lecture or illustration.
- **Lab**: ten simulations — a powers-of-ten zoom from a cell to an atom, random walk and diffusion, membrane
  voltage, the Boltzmann factor, binding curves, enzyme kinetics with inhibitors, gene circuits (negative
  autoregulation, a toggle switch, the repressilator), the Hodgkin–Huxley action potential, Turing patterns, the
  diffraction limit, and run-and-tumble chemotaxis.
- **Claude (optional)**: add an Anthropic API key in Settings to have written explanations graded against a rubric. The key stays in the browser and is never included in backups. Without a key you compare your answer with a model answer.

## Levels

| Level | Subject | Topics |
|---|---|---|
| 0 | Physics of the very small | 26 |
| 1 | Molecules of life | 20 |
| 2 | How we know: seeing cells and molecules | 19 |
| 3 | Energy: electrons, protons and mitochondria | 19 |
| 4 | Information: how cells decide | 20 |
| 5 | Mechanics and movement | 16 |
| 6 | Collectives: tissues with goals | 19 |
| 7 | Nervous systems and intelligence | 18 |
| 8 | Tools and the frontier | 20 |
| 9 | Medicine: from mechanism to evidence | 18 |

`src/course/plan.ts` is the course map: every topic's unit, prerequisites and scope. A topic listed there without a
file yet shows on the course page as "coming". Nothing is locked: any topic can be started at any time, and topics
whose prerequisites you have not done are marked "Ahead".

Opening the app downloads the course map only (about 360 KiB with the app itself); a level's topics arrive when you
open one, and the rest follow quietly in the background so everything works offline afterwards.

Every level has been read by an independent reviewer who recomputed the numbers, checked the claims against the
cited sources, and reread each topic as a beginner. Those reviews are in `reviews/`: what was wrong, what was fixed, and what still needs journal access.

## Develop

```
npm install
npm run dev        # local server
npx vitest run     # tests (course graph, every problem generator for 200 seeds, scheduler, physics)
npx tsc --noEmit   # types
npm run build      # production build in dist/
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

See `CLAUDE.md` for how the code is laid out and `CONTENT.md` for the standard every topic is written to.

Study also includes cumulative practice through each level, ten fictional evidence cases and independent paper and trial critiques. These are formative activities and leave review dates unchanged.
