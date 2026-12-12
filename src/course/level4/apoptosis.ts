import { num } from '../answers'
import type { Topic } from '../types'

/** Daily apoptotic deaths (Wikipedia, "Apoptosis") and body cell counts (Hatton et al. 2023, PNAS). */
const BODIES = [
  { who: 'an adult man', Who: 'An adult man', deathsLow: 50e9, deathsHigh: 70e9, cells: 36e12 },
  { who: 'a 10-year-old child', Who: 'A 10-year-old child', deathsLow: 20e9, deathsHigh: 30e9, cells: 17e12 },
]

export const apoptosis: Topic = {
  id: 'l4-apoptosis',
  level: 4,
  unit: 'fate',
  title: 'Deciding to die',
  summary:
    'Tens of billions of your cells kill themselves every day by apoptosis; the BCL-2 family sets a threshold, mitochondria release the trigger in minutes, and a caspase cascade makes the outcome all-or-none. Venetoclax pushes cancer cells over that threshold.',
  prereqs: ['l4-bistability', 'l4-signalling'],
  minutes: 20,
  why: `A body stays the right shape and size only if cells die as well as divide, and a damaged cell that refuses to die is
the start of cancer. Apoptosis is a decision with no way back, so the cell uses a threshold followed by a switch that
completes in minutes. It is a clean example of turning noisy signals into an irreversible choice, and a drug target.`,
  body: [
    {
      kind: 'text',
      md: `**Apoptosis** (named by Kerr, Wyllie and Currie in 1972) is programmed cell death: the cell dismantles itself
from the inside, shrinks, chops up its DNA and is eaten by neighbours, without spilling its contents. The messy
alternative, *necrosis*, bursts the cell and inflames the tissue around it.

The scale is large. An average adult loses **50-70 billion** cells a day to apoptosis, and a child aged 8-14 about
20-30 billion. Against a body of about 36 trillion cells (a 70 kg man), that is roughly 0.14-0.19% of all cells every day,
replaced by division: about 700,000 cells a second.`,
    },
    {
      kind: 'text',
      md: `**Death as development.** In the worm *C. elegans* (a small soil roundworm whose every cell can be followed under the
microscope), development makes 1090 somatic (body) cells and exactly 131 of them
die, always the same ones, leaving 959 in the adult hermaphrodite. Robert Horvitz found the first two genes required for
those deaths (*ced-3* and *ced-4*) and a gene that protects against them (*ced-9*), and showed that humans have
counterparts. He shared the 2002 Nobel Prize in Physiology or Medicine with Sydney Brenner and John Sulston.
Their human counterparts are the core of what follows: *ced-3* turned out to encode a **caspase**, a protein-cutting enzyme (protease) of the family that dismantles the cell,
and *ced-9* a relative of BCL-2, a human protein that blocks cell death.`,
    },
    {
      kind: 'text',
      md: `**Two ways in, one way out.**

- **Extrinsic pathway.** A death signal from outside, such as TNF or TRAIL (signal proteins made by immune cells), binds a
death receptor on the surface. The
  receptor activates an *initiator* caspase, caspase-8.
- **Intrinsic (mitochondrial) pathway.** Stress inside the cell (DNA damage, missing survival signals) acts through the
  BCL-2 family. If the pro-death side wins, the proteins **BAX** and **BAK** punch pores in the outer membrane of
  mitochondria (the cell's power stations, compartments wrapped in two membranes) (*mitochondrial outer membrane permeabilisation*, MOMP). Cytochrome c (a small protein that normally carries electrons inside mitochondria) and a protein called Smac flood out.
  Cytochrome c joins Apaf-1 and ATP to build the **apoptosome**, which activates initiator caspase-9.

Both routes converge on the *executioner* caspases 3, 6 and 7, proteases that cut many cellular proteins and take the cell apart. The extrinsic route can also feed into the mitochondrial one, which is how a weak outside signal
gets amplified.`,
    },
    {
      kind: 'text',
      md: `**The threshold: the BCL-2 family.** About 25 related genes, in three roles:

| Role | Members | Job |
|---|---|---|
| Guardians (anti-apoptotic) | BCL-2, BCL-XL | bind and hold the pro-death proteins |
| Effectors | BAX, BAK | form the pores in mitochondria |
| Sensors (BH3-only) | BIM, BID, BAD | report stress; activate effectors or tie up guardians |

The simplest way to think about it is **titration**. Guardians act as a sponge for pro-death proteins. While the
sponge has spare capacity, stress signals are soaked up and nothing happens. When the pro-death load exceeds the sponge,
free BAX and BAK appear and the mitochondria open. A cell's distance from that edge, how "primed" it is, sets how
easily it dies.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Titration gives a threshold; feedback makes it a switch. Below the guardians' capacity the output is flat; above
it, pores form, release Smac and cytochrome c, and caspases activate each other. The cell is either intact or dismantled,
with no stable halfway state.`,
    },
    {
      kind: 'text',
      md: `**Variable delay, snap action.** Albeck, Sorger and colleagues (2008) filmed single human cells given TRAIL.
Each cell first spent a long, variable time with only initiator caspases slowly active; raising the dose from 2 to 1000
ng/ml shortened this delay four- to five-fold. Then, suddenly, MOMP: Smac and cytochrome c left the mitochondria within
about 15 minutes, and executioner caspases cut their targets to completion within 20-30 minutes, about the same in every
cell and at every dose. Their model needed only about 100 pores to move more than 100,000 molecules of Smac and
cytochrome c, because they are pouring down a steep gradient.

The dose sets **when**, not **how**. That is the signature of a threshold followed by a switch.`,
    },
    {
      kind: 'text',
      md: `**Why do some cells live?** In a dish of genetically identical cells given TRAIL, some die and some survive.
Spencer and colleagues (2009) filmed sister cells and found the cause was not mutation but natural cell-to-cell
differences in the levels of the apoptosis proteins. Sisters inherit their mother's protein levels, so they die at
similar times at first, but new protein synthesis soon makes them as different as two random cells. This
*fractional killing* is one reason chemotherapy leaves survivors (Level 4's noise topic explains where such variation comes
from).`,
    },
    {
      kind: 'text',
      md: `**A drug that tips the balance: venetoclax.** Cells of chronic lymphocytic leukaemia (CLL, a slow cancer of white
blood cells called B lymphocytes) rely on BCL-2 to sponge up death signals that would otherwise kill them. Venetoclax is a
**BH3 mimetic**: it sits in the groove of BCL-2 where pro-death proteins bind, freeing them. The cancer cells, already
loaded with pro-death signals, cross the threshold. It is often described as the first approved drug that works by blocking a protein-protein interaction.

The FDA first approved it in April 2016 for CLL with a 17p deletion (loss of a piece of chromosome 17, a high-risk
form), then widened the approval to CLL and the closely related small lymphocytic lymphoma (SLL) generally (2018, 2019)
and to acute myeloid leukaemia, a fast cancer of blood-forming cells, in older or less fit adults in combination therapy (November 2018).
A characteristic danger is **tumour lysis syndrome**: so many cancer cells die so quickly that the contents they release
upset the body's chemistry.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Daily apoptotic deaths: **50-70 billion** in an adult. *C. elegans*: **131 of 1090** cells die. From MOMP to full
executioner activity: **about 20-30 minutes**, after a delay of hours.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A cell that is "resistant to apoptosis" usually has not lost the machinery; it has moved its threshold, for
example by making more BCL-2. That is why drugs that shift the balance can work, and why cancer cells can escape them by
raising another guardian.`,
    },
  ],
  worked: {
    problem: `In a simple titration model, a lymphoma cell has guardian (BCL-2) capacity to bind 1000 units of pro-death
BH3 protein, and carries 700 units. A BH3 mimetic occupies a fraction $f$ of the BCL-2. Above what $f$ is there free
pro-death protein, and what happens to a normal cell with capacity 1000 that carries only 200 units at the same dose?`,
    steps: [
      'Free pro-death protein appears when load exceeds remaining capacity: $700 > 1000(1 - f)$.',
      'Solve: $1 - f < 0.7$, so $f > 0.3$. Blocking just over 30% of BCL-2 tips the lymphoma cell over.',
      'Normal cell: $200 > 1000(1 - f)$ needs $f > 0.8$. At a dose that occupies, say, 50% of BCL-2, the normal cell still has 500 units of spare capacity.',
    ],
    answer: `The lymphoma cell dies once more than 30% of its BCL-2 is blocked; the normal cell needs more than 80%. The drug
selects cells that are already close to the edge ("primed"), which is the logic of a therapeutic window.`,
  },
  problems: [
    {
      id: 'per-second',
      make(rng) {
        const b = rng.pick(BODIES)
        const perDay = rng.pick([b.deathsLow, b.deathsHigh])
        const perSecond = perDay / 86400
        return {
          kind: 'numeric',
          prompt: `About ${num(perDay)} cells die by apoptosis each day in ${b.who}. How many is that per second?`,
          answer: perSecond,
          unit: 'cells/s',
          solution: `A day is 86,400 s: ${num(perDay)} / 86,400 ≈ ${num(perSecond)} cells per second.`,
        }
      },
    },
    {
      id: 'fraction-per-day',
      make(rng) {
        const b = rng.pick(BODIES)
        const perDay = rng.pick([b.deathsLow, b.deathsHigh])
        const pct = (100 * perDay) / b.cells
        return {
          kind: 'numeric',
          prompt: `${b.Who} has about ${num(b.cells)} cells and loses about ${num(perDay)} to apoptosis per day. What percentage
of the body's cells is that per day?`,
          answer: pct,
          unit: '%',
          solution: `${num(perDay)} / ${num(b.cells)} ≈ ${num(pct / 100)}, about ${num(pct)}% per day.`,
        }
      },
    },
    {
      id: 'worm',
      make(rng) {
        const ask = rng.pick(['percent', 'survivors'] as const)
        if (ask === 'percent') {
          const pct = (100 * 131) / 1090
          return {
            kind: 'numeric',
            prompt: 'During development of the worm *C. elegans*, 1090 somatic cells are made and 131 of them undergo programmed death. What percentage is that?',
            answer: pct,
            unit: '%',
            solution: `131 / 1090 ≈ ${num(pct)}%. The same 131 cells die in every worm.`,
          }
        }
        return {
          kind: 'numeric',
          prompt: '*C. elegans* development makes 1090 somatic cells, of which 131 die by programmed cell death. How many somatic cells does the adult hermaphrodite have?',
          answer: 959,
          unit: 'cells',
          solution: '1090 − 131 = 959 cells.',
        }
      },
    },
    {
      id: 'titration',
      make(rng) {
        const capacity = 1000
        const load = rng.pick([300, 500, 600, 750, 900])
        const f = 1 - load / capacity
        return {
          kind: 'numeric',
          prompt: `In a titration model, a cell's BCL-2 can hold ${capacity} units of pro-death protein and the cell carries ${load} units.
A BH3-mimetic drug blocks a fraction $f$ of the BCL-2. What is the smallest $f$, as a percentage, at which free pro-death
protein appears?`,
          answer: 100 * f,
          unit: '%',
          solution: `Free protein appears when ${load} > ${capacity}(1 − f), so f > 1 − ${load}/${capacity} = ${num(f)}, that is ${num(100 * f)}%.
The more loaded (primed) the cell, the less drug it takes.`,
        }
      },
    },
    {
      id: 'pores',
      make(rng) {
        const pores = rng.pick([50, 100, 200])
        const molecules = rng.pick([1e5, 2e5, 5e5])
        const minutes = rng.pick([5, 10, 15])
        const rate = molecules / pores / (minutes * 60)
        return {
          kind: 'numeric',
          prompt: `During MOMP, ${num(molecules)} molecules of cytochrome c and Smac leave the mitochondria through ${pores} pores in about
${minutes} min. On average, how many molecules pass through each pore per second?`,
          answer: rate,
          unit: 'molecules per pore per s',
          solution: `${num(molecules)} / (${pores} × ${minutes * 60} s) ≈ ${num(rate)} per pore per second. Even a modest flux per pore empties the mitochondria within minutes.`,
        }
      },
    },
    {
      id: 'intrinsic-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of the intrinsic (mitochondrial) pathway of apoptosis in order.',
          items: [
            'Stress activates BH3-only sensor proteins',
            'Sensors overwhelm BCL-2 guardians, freeing BAX and BAK',
            'BAX and BAK form pores in the mitochondrial outer membrane',
            'Cytochrome c and Smac are released into the cytosol',
            'Cytochrome c, Apaf-1 and ATP build the apoptosome, activating caspase-9',
            'Executioner caspases 3 and 7 cut cellular proteins and dismantle the cell',
          ],
          solution: 'Sense stress, exceed the threshold, open mitochondria, release the trigger, activate the initiator, then the executioners.',
        }
      },
    },
    {
      id: 'snap-action',
      make() {
        return {
          kind: 'choice',
          prompt: 'Raising the dose of TRAIL on human cells shortens the time before they die. What did single-cell imaging show about the final step?',
          options: [
            'The delay before MOMP got shorter, but once MOMP began, caspase activation finished in about the same time at every dose.',
            'Each cell\'s caspase activity rose gradually, faster at high dose, with no sudden step.',
            'At high dose cells skipped MOMP and died by necrosis instead.',
            'The final step took longer at high dose because more substrates had to be cut.',
          ],
          correct: 0,
          solution: 'Albeck and colleagues found a variable delay followed by a snap-action switch: dose changes when the switch flips, not how fast it completes.',
        }
      },
    },
    {
      id: 'venetoclax',
      make() {
        return {
          kind: 'choice',
          prompt: 'How does venetoclax kill chronic lymphocytic leukaemia cells while sparing most normal cells?',
          options: [
            'It blocks BCL-2, releasing pro-death proteins; CLL cells depend on high BCL-2 and are already near the threshold.',
            'It activates caspase-3 directly, and CLL cells have more caspase-3 than normal cells.',
            'It damages DNA, and CLL cells divide faster than any normal cell.',
            'It binds the TRAIL receptor, which only cancer cells express.',
          ],
          correct: 0,
          solution: 'A BH3 mimetic frees pro-death proteins from BCL-2. Cells that are heavily loaded and rely on BCL-2 cross the threshold first.',
        }
      },
    },
    {
      id: 'fractional-killing',
      make() {
        return {
          kind: 'choice',
          prompt: 'Genetically identical cells are treated with TRAIL; some die and some survive. What best explains the difference?',
          options: [
            'Natural cell-to-cell differences in the levels of apoptosis proteins, which are partly inherited by sisters and then drift apart.',
            'Surviving cells carry mutations in the TRAIL receptor.',
            'Only cells in mitosis can respond to TRAIL.',
            'TRAIL molecules are too few to reach every cell in the dish.',
          ],
          correct: 0,
          solution: 'Spencer and colleagues showed the variability is non-genetic: protein levels differ, sisters start similar, and synthesis makes them diverge.',
        }
      },
    },
    {
      id: 'why-all-or-none',
      make() {
        return {
          kind: 'explain',
          prompt: 'Explain in two or three sentences why apoptosis is built as a threshold followed by a fast switch, rather than a graded response to stress.',
          modelAnswer: `A half-dead cell is worse than a live one or a cleanly dead one: partial caspase activity damages the cell and
its DNA without removing it. A threshold lets the cell ignore small, everyday stresses, and the positive feedback after MOMP
makes the commitment fast and complete once the threshold is crossed. The result is an all-or-none decision whose timing,
not its outcome, depends on the strength of the signal.`,
          rubric: [
            'Explains why an intermediate state is harmful',
            'Describes the threshold (BCL-2 buffering) ignoring small stresses',
            'Describes the fast, self-reinforcing commitment after MOMP',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Apoptosis"',
      url: 'https://en.wikipedia.org/wiki/Apoptosis',
      detail: 'Adults lose 50-70 billion cells per day; children aged 8-14 20-30 billion; initiator caspases 2, 8, 9, 10; effector caspases 3, 6, 7; Bax/Bak release cytochrome c, which with Apaf-1 and ATP forms the apoptosome activating caspase-9; intrinsic and extrinsic pathways; Kerr, Wyllie & Currie 1972.',
    },
    {
      title: 'Hatton et al. (2023), "The human cell count and size distribution", PNAS 120',
      url: 'https://doi.org/10.1073/pnas.2303077120',
      detail: '≈ 36 trillion cells in a 70 kg male, ≈ 28 trillion in a female, ≈ 17 trillion in a 10-year-old child.',
    },
    {
      title: 'NobelPrize.org, The Nobel Prize in Physiology or Medicine 2002, press release',
      url: 'https://www.nobelprize.org/prizes/medicine/2002/press-release/',
      detail: 'Brenner, Horvitz, Sulston; C. elegans makes 1090 cells, 131 die; adult hermaphrodite 959 somatic cells; ced-3 and ced-4 required, ced-9 protective; human counterparts.',
    },
    {
      title: 'Wikipedia, "Bcl-2 family"',
      url: 'https://en.wikipedia.org/wiki/Bcl-2_family',
      detail: '25 genes identified by 2008; anti-apoptotic Bcl-2, Bcl-xL; pro-apoptotic Bax, Bak, Bim, Bid, BAD; BH3-only proteins; Bax/Bak mediate cytochrome c release (MOMP).',
    },
    {
      title: 'Albeck, Burke, Spencer, Lauffenburger & Sorger (2008), "Modeling a snap-action, variable-delay switch controlling extrinsic cell death", PLoS Biology 6:e299',
      url: 'https://doi.org/10.1371/journal.pbio.0060299',
      detail: 'Variable delay with only initiator caspases active, then sudden effector activation; TRAIL 2 → 1000 ng/ml changes delay Td 4-5-fold while switching time Ts ≈ 20 ± 10 min stays constant; MOMP completes within ≈ 15 min; ≈ 100 pores translocate > 10⁵ Smac/CyC; effector substrate cleaved within 20-30 min.',
    },
    {
      title: 'Spencer, Gaudet, Albeck, Burke & Sorger (2009), "Non-genetic origins of cell-to-cell variability in TRAIL-induced apoptosis", Nature 459',
      url: 'https://doi.org/10.1038/nature08012',
      detail: 'Differences in protein levels/states cause variability in timing and probability of death; transient heritability in sisters, lost through protein synthesis; fractional killing.',
    },
    {
      title: 'Wikipedia, "Venetoclax"',
      url: 'https://en.wikipedia.org/wiki/Venetoclax',
      detail: 'BH3 mimetic blocking Bcl-2; first approved drug targeting a protein-protein interaction; FDA accelerated approval April 2016 (CLL with 17p deletion), June 2018 (CLL/SLL), November 2018 (AML in older or unfit adults with azacitidine, decitabine or low-dose cytarabine), May 2019 (all adult CLL/SLL); tumour lysis syndrome.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell', detail: 'Ch. 18, Apoptosis' },
  ],
}
