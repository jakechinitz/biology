# Writing topics

How to add or edit a topic. The exemplar is `src/course/level0/diffusion.ts`: read it first and match it.

## What a topic is

One idea, learnable in 10-20 minutes, defined by `Topic` in `src/course/types.ts`:

| Part | What it holds |
|---|---|
| `id` | `l<level>-<slug>`, permanent (progress is stored against it) |
| `prereqs` | Direct prerequisites only. The graph supplies the rest |
| `why` | 2-3 sentences: why this matters and what it unlocks later |
| `body` | Blocks include `text`, `callout` (`key` / `number` / `caution`), `check`, `sim` and `media` |
| `worked` | One problem solved step by step, with real numbers |
| `problems` | At least 5 generators (the course test requires 4) |
| `sources` | Every source the content and its numbers rest on |

## The standard

1. **First principles, physics first.** Explain *why* before *what*. Derive when a derivation is short; when it
   is not, say where the result comes from and what it means.
2. **Numbers everywhere.** Every idea gets a real biological number and a sense of scale. "Fast" or "small" is
   never enough: how fast, compared with what.
3. **Define every term on first use.** Assume a smart adult with high-school science and some calculus.
4. **Original writing.** Never copy or closely paraphrase a textbook or web page. Read the source, close it,
   write it your own way.
5. **Short paragraphs, plain words.** At most four sentences per paragraph. Tables for comparisons.
6. **Honest about uncertainty.** If a number varies by cell type or method, say so and give a range. If a claim
   is contested, set `confidence` and say what is contested.
7. **Connect forward.** Mention what later levels build on this (membrane voltage → ATP synthase, Boltzmann →
   binding), in one sentence, not a tour.

## Assume nothing the learner hasn't been shown

The learner is smart but new to biology. Treat everything outside this topic and its prerequisites as unknown,
however familiar it feels to you.

- **Say what a thing is before measuring it.** The first time a topic mentions a protein, ribosome, virus,
  receptor, organelle, cell line, unit or technique that its prerequisites have not introduced, give it one plain
  sentence ("a ribosome, the machine that reads a gene's message and builds the protein") before any number about it.
- **No unexplained jargon or shorthand.** Spell out units (a dalton is the mass of one hydrogen atom), names of
  cell lines (HeLa, a human cell line grown in labs since 1951), organisms (*E. coli*, the gut bacterium biology
  uses as its standard cell) and abbreviations, every time a topic first uses them.
- **Show it.** When a topic is about a thing the learner has never seen (a cell, an organelle, a molecule, a
  machine), include a picture or clip from the catalog early, before the numbers, and say what the picture shows
  and whether it is a photograph, a micrograph or a drawing.
- **Concrete before abstract.** Start from an object, an experiment or a question, then the idea, then the
  equation.
- **Read it cold.** Before finishing, reread the topic as someone who knows only its prerequisites and fix every
  place they would stall.

## Numbers and sources

- Physical constants come from `src/course/constants.ts`. Import them; never retype them.
- **Every biological number must come from a page you actually opened**, and that page goes in `sources` with
  the specific value in `detail`. Good sources: Cell Biology by the Numbers (https://book.bionumbers.org),
  the BioNumbers database (https://bionumbers.hms.harvard.edu, cite the BNID), NIST, review articles.
- Textbook chapters (Phillips et al., *Physical Biology of the Cell*; Nelson, *Biological Physics*; Alberts,
  *Molecular Biology of the Cell*) may be listed as general references with a chapter in `detail`.
- If you cannot source a number, leave it out.

## Markdown

All text fields are markdown in template strings: paragraphs, `**bold**`, `*italic*`, lists, pipe tables,
`[links](url)`, `$inline math$` and `$$display math$$` (KaTeX). **Backslashes must be doubled** inside template
strings: write `$\\langle x^2 \\rangle$`, `$10^{-3}$`, `$\\Delta G$`. Use µ (not u) for micro.

## Problems

Each generator's `make(rng)` returns one problem. The `rng` (`src/course/rng.ts`) has `pick`, `int`, `range`,
`nice(min, max, figures)` and `shuffle`.

- **numeric**: pick parameters with `rng`, compute `answer` *in code* from exactly the values shown in the prompt.
  Show numbers with `num()` / `fmt()` from `../answers` (they switch to scientific notation for extremes). State
  the unit the answer must be in, and the formula or convention when more than one is reasonable
  (e.g. "use 6Dt"). Default tolerance is 5%; set `tolerance: 0.1` when reasonable rounding of constants could
  differ more. Never an answer of 0. Make the `solution` show the arithmetic.
- **choice**: write `options` in a fixed order and set `correct` to the right index; the app shuffles them.
  Distractors should be the real misconceptions, of similar length to the right answer. All options distinct.
- **order**: `items` in the correct order (at least 3); the app shuffles them.
- **explain**: a short free-response question with `modelAnswer` and a 2-4 point `rubric`. At most one per topic.
- Aim for at least 3 numeric problems per quantitative topic, at least 1 choice, and vary what is asked
  (compute it, invert it, scale it, compare two cases, spot the error), not the same formula five times.

## Reading checks

Levels 5–9 include an unscored prediction inside each lesson. Place it after the learner has the ingredients
to reason with, just before the result or a new application. Give the learner a specific change to consider
and explain the mechanism when they reveal the answer. Both fields support Markdown.

```ts
{
  kind: 'check',
  prompt: 'A filament gains a subunit at one end and loses one at the other. What happens to its length?',
  explanation: 'The two changes cancel. The length stays fixed even as the parts turn over.',
}
```

The optional `figure` field selects a diagram in `src/course/ui/CheckDiagram.tsx`. Label illustrative values
clearly, and give the same comparison in the caption for anyone who cannot see the diagram.

## Simulations

Embed with `{ kind: 'sim', sim: '<id>', caption: '...' }`, only where one genuinely helps. Available ids:

| id | What it shows |
|---|---|
| `random-walk` | Walkers spreading; mean-square displacement vs time |
| `membrane-voltage` | Ion concentrations, permeabilities, temperature → Nernst and Goldman resting potentials |
| `boltzmann` | Two energy levels; gap and temperature → populations |
| `binding-curve` | Occupancy vs ligand concentration (log axis); Kd and Hill coefficient sliders; marks the 10–90% span |
| `michaelis-menten` | Reaction rate vs substrate; Vmax, Km, and a competitive or noncompetitive inhibitor |
| `gene-circuit` | Protein level over time: simple regulation, negative autoregulation, toggle switch (bistable), repressilator |
| `action-potential` | Hodgkin–Huxley neuron: stimulus pulse → voltage and gating variables; threshold and refractory period |
| `turing` | Reaction–diffusion (Gray–Scott) patterns; feed and kill rates give spots, stripes, mazes |
| `diffraction` | Two point sources imaged through a lens; wavelength, numerical aperture and separation → resolved or not |
| `chemotaxis` | Run-and-tumble bacteria in an attractant gradient; tumbling bias on/off |

## After editing a topic

If you changed a topic's id, level, unit, title, summary, prereqs or minutes, run `npm run gen:meta`. The course map
and the scheduler read `src/course/meta.gen.ts`, not the topic files, so without it the app shows the old title or
the old prerequisites. `npx vitest run src/course` fails when it is stale.

## Writing a planned topic (Levels 1-9)

`src/course/plan.ts` is the course map. For each topic you write:

- File: `src/course/level<N>/<slug>.ts` where the id is `l<N>-<slug>`; export one `const` (camelCase of the slug)
  typed `Topic`. Files are picked up automatically; there is no index to edit.
- `id`, `level`, `unit` and `prereqs` exactly as in the plan (the course test checks). Prerequisites that are not
  written yet are fine.
- Cover the plan's `scope`; it lists what must be in the topic, not a script. Set `confidence` if the plan does.
- Clips: `src/media/catalog.json` holds verified videos and images. List relevant ids in the topic's `media` field
  (shown at the end of the page) or embed one in the body with a `media` block. Do not edit the catalog.
- Facts that change (approvals, prices, model releases, records) must be checked against a current source and
  dated in the prose ("as of 2026").



```bash
npx vitest run src/course   # graph + every generator for 200 seeds
npx tsc --noEmit
```

Then reread every number in the prose and check it against its source.
