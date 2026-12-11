# Biology

A Math Academy–style course from physics of the very small to cells, tissues, brains and the tools that read and edit them. It runs in the browser as an installable app (PWA); progress lives in the browser and can be backed up to a zip.

Live: https://jakechinitz.github.io/biology/ (after GitHub Pages is turned on: Settings → Pages → Source: GitHub Actions).

## What is in it

- **Course**: a knowledge graph of short topics. Each topic has a why, a lesson, a worked example, generated practice problems and the sources its numbers come from. The graph view shows what builds on what.
- **Study**: lessons unlock once their prerequisites are mastered. A lesson ends after 3 right answers (or 3 wrong). Mastered topics come back as spaced reviews (1, 3, 7, 16, 35, 75, 150, 300 days); reviewing an advanced topic gives partial credit to what it builds on, and a failed review brings its prerequisites forward. Each unit has a test-out.
- **Watch**: a step-by-step animation of one glucose molecule through glycolysis, the Krebs cycle, the electron transport chain and ATP synthase, with an oxygen switch, plus a library of clips. Every clip is labelled real footage, animation, lecture or illustration.
- **Lab**: simulations (random walk and diffusion, membrane voltage, the Boltzmann factor).
- **Claude (optional)**: add an Anthropic API key in Settings to have written explanations graded against a rubric. The key stays in the browser and is never included in backups. Without a key you compare your answer with a model answer.

## Levels

| Level | Subject | Status |
|---|---|---|
| 0 | Physics of the very small | first 25 topics |
| 1 | Molecules of life | planned |
| 2 | How we know: seeing cells and molecules (light, electron and cryo-EM, cryo-ET) | planned |
| 3 | Energy: electrons, protons and mitochondria | planned |
| 4 | Information: how cells decide | planned |
| 5 | Mechanics and movement | planned |
| 6 | Collectives: tissues with goals (bioelectricity, development) | planned |
| 7 | Nervous systems and intelligence | planned |
| 8 | Tools and the frontier (CRISPR, mRNA, AlphaFold, virtual cell models) | planned |
| 9 | Research level | planned |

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
