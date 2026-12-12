import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Cycle and mitosis lengths used in problems. Human: Alberts, "An overview of the cell cycle" (24 h cycle, M about 1 h);
 * HeLa: Cell Biology by the Numbers (20 h cycle, M about 1 h); intestinal crypt: Wikipedia, "Cell cycle" (9-10 h).
 */
const LINES = [
  { name: 'a typical human cell line with a 24-hour cycle', total: 24, m: 1 },
  { name: 'HeLa cells with a 20-hour cycle', total: 20, m: 1 },
  { name: 'fast-cycling intestinal crypt cells with a 10-hour cycle', total: 10, m: 1 },
]

export const cellCycle: Topic = {
  id: 'l4-cell-cycle',
  level: 4,
  unit: 'fate',
  title: 'The cell cycle: a decision clock',
  summary:
    'Cyclins rise and are destroyed, driving CDK kinases through G1, S, G2 and M; positive feedback turns the key transitions into one-way switches, and the restriction point (Rb-E2F) is where a cell commits to divide.',
  prereqs: ['l4-bistability', 'l4-oscillators'],
  minutes: 20,
  why: `Deciding to divide is the most consequential choice a cell makes, and getting it wrong is cancer. The cell cycle is
built from parts you have already met: an oscillator that keeps time, bistable switches that make each step
irreversible, and protein destruction that resets the clock. It is also where most anti-cancer drugs act.`,
  body: [
    {
      kind: 'text',
      md: `A dividing cell runs through four phases:

- **G1** (gap 1): the cell grows and decides whether to divide.
- **S** (synthesis): the DNA is copied.
- **G2** (gap 2): the cell checks the copies and prepares.
- **M** (mitosis, then cytokinesis): the chromosomes are separated and the cell splits in two.

Cells that stop dividing leave G1 into a resting state called **G0**.`,
    },
    {
      kind: 'text',
      md: `**How long it takes:**

| Cell | Cycle | Notes |
|---|---|---|
| Typical human cell in culture | about 24 h | about 23 h interphase, about 1 h mitosis; S phase 10-12 h |
| HeLa (human cancer line) | about 20 h | G1 almost half; G2 2-3 h; M about 1 h |
| Fastest mammalian cells (intestinal crypt) | 9-10 h | |
| Budding yeast, rich medium | about 90 min | about 140 min in synthetic medium |
| Frog egg after fertilisation | 30 min | 11 cycles at 30-min intervals after a 90-min first one; S and M about 15 min each, no gaps |
| Fly embryo, cycles 10-11 | about 8 min | |

The embryos are the clue. They skip the gap phases and cycle like a clock. Somatic
cells add G1 and G2, and G1 is the phase whose length varies most: when conditions are poor, G1 stretches.`,
    },
    { kind: 'media', id: 'mitosis-cho-cell' },
    {
      kind: 'text',
      md: `**The engine: CDKs and cyclins.** Progress is driven by **cyclin-dependent kinases** (CDKs), enzymes that add phosphates to many target proteins. A CDK is inactive on its own; it needs a **cyclin** partner. Humans have about
half a dozen cell-cycle CDKs and about ten cyclins, and each pair works in one part of the cycle:

| Pair | Acts in |
|---|---|
| Cyclin D + CDK4/6 | G1: responds to growth signals |
| Cyclin E + CDK2 | late G1: pushes the cell into S |
| Cyclin B + CDK1 | entry into mitosis |

The cyclins rise and fall through the cycle, which is how they got their name; each CDK works only while its cyclin is
present. Leland Hartwell (over a hundred *cdc* genes in budding
yeast, the baker's yeast that buds off daughters, and the idea of checkpoints), Paul Nurse (the CDK *cdc2* in fission
yeast, a yeast that divides by splitting in two, and its human equivalent) and Tim Hunt
(cyclins, destroyed at every division) shared the 2001 Nobel Prize in Physiology or Medicine.`,
    },
    {
      kind: 'text',
      md: `**The clock is an oscillator with a switch inside.** In the early frog embryo, cyclin B and CDK1 oscillate by
themselves, even if DNA replication is blocked. The core is a negative feedback loop with a delay (the previous topic's
recipe): cyclin B accumulates, activates CDK1, CDK1 switches on the **anaphase-promoting complex** (APC/C, an E3
ubiquitin ligase: an enzyme complex that tags proteins with the small protein ubiquitin, marking them for the proteasome,
the cell's protein shredder), and the APC/C has cyclin B destroyed, which resets CDK1 to zero.

Inside the loop sits positive feedback: active CDK1 turns on its own activator (Cdc25) and turns off its inhibitors (Wee1
and Myt1). Pomerening, Sontag and Ferrell (2003) showed this makes CDK1 activation **bistable with hysteresis**. Sha and
colleagues (2003) found the same in frog egg extracts: the cyclin B level needed to push an extract into mitosis is
distinctly higher than the level needed to keep it there, and unreplicated DNA raises the entry threshold.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Hysteresis makes the cycle one-way.** Because entering mitosis needs more cyclin than staying in it, small
fluctuations cannot flip a cell back and forth. And a **checkpoint** is, in this picture, a widening of the hysteresis
loop: unreplicated DNA raises the threshold, so the cell waits.`,
    },
    {
      kind: 'text',
      md: `**The restriction point.** Somatic cells (the body's ordinary cells, as opposed to eggs and early embryos) divide only
when told to, by **growth factors**, signal proteins that tell cells to divide. In culture these come from **serum**, the
liquid part of clotted blood, added to the medium. Arthur Pardee
(1974) found a point in G1 after which removing the growth factors no longer stops the cycle: the **restriction point**.
Before it, withdrawing serum sends the cell back to rest; after it, the cell copies its DNA regardless.

The molecular switch is the **Rb-E2F** circuit:

1. **E2F** is a transcription factor that turns on S-phase genes, including cyclin E and E2F itself.
2. The **Rb** protein binds E2F and blocks it.
3. Growth signals make cyclin D, whose CDK4/6 begins phosphorylating Rb, loosening its grip.
4. Freed E2F makes cyclin E; cyclin E-CDK2 phosphorylates Rb further, freeing more E2F.

Steps 1 and 4 are positive feedback loops. Yao and colleagues (2008) measured E2F activity in single cells and found it
**bistable**: graded doses of serum gave all-or-none E2F responses, and once switched on, E2F stayed on after serum was
removed. Its switching correlated with passing the restriction point.`,
    },
    { kind: 'sim', sim: 'gene-circuit', caption: 'Choose "Toggle switch". Think of one protein as free E2F and the other as active (unphosphorylated) Rb; each suppresses the other, which is a positive feedback loop. A strong enough push (growth signal) flips the system to the E2F side, and it stays there after the push stops: commitment as memory.' },
    {
      kind: 'text',
      md: `The classic picture is being refined. With a live-cell sensor for CDK2 activity, Spencer, Meyer and colleagues
(2013) found that cells split into two groups as they leave mitosis: many build up CDK2 activity at once and go straight
into the next cycle, while others suppress it and pause in a quiescent state, a choice set by the CDK inhibitor p21 and by
growth signals received late in the previous cycle. For those cells, much of the decision is made before G1 begins.`,
    },
    {
      kind: 'text',
      md: `**Checkpoints.** The main ones sit at G1/S (is the DNA damaged? the tumour suppressor p53, a protein that halts cells
with damaged DNA, enforces it and also acts at G2/M), G2/M (is replication complete and correct?) and in mitosis (has the
**spindle**, the fibre machine that pulls the chromosome copies apart, formed, with every chromosome attached to it?). Each one
holds a switch shut until a condition is met. Mitosis ends when the APC/C tags mitotic cyclins for destruction, so a cell
that cannot degrade cyclin B cannot finish dividing. Level 5 covers the spindle mechanics; Level 6 covers what happens when
these brakes fail in cancer.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Typical human cell: **about 24 h**, of which mitosis **about 1 h**. Budding yeast: **about 90 min**. Early frog
embryo: **30 min**; fly embryo: **about 8 min**. The longest and most variable phase in somatic cells is **G1**.`,
    },
  ],
  worked: {
    problem: `An unsynchronised human cell culture has a 24 h cycle: G1 10 h, S 10 h, G2 3 h, M 1 h. (a) What fraction of
cells are in mitosis and what fraction in S at any moment? (b) Growth factor is reduced and the cycle stretches to 36 h,
all of it in G1. What are the new fractions in M and in G1? Assume cells are spread evenly through the cycle.`,
    steps: [
      'Evenly spread cells: the fraction in a phase is its duration over the cycle length.',
      '(a) M: $1/24 \\approx 0.042$, about 4%. S: $10/24 \\approx 0.42$, about 42%.',
      '(b) G1 grows from 10 h to $10 + 12 = 22$ h. M: $1/36 \\approx 0.028$, about 3%. G1: $22/36 \\approx 0.61$, about 61%.',
      'In a real growing culture young cells slightly outnumber old ones, so the fraction in late phases is a little lower than this; the even-spread rule is the usual first estimate.',
    ],
    answer: `About 4% in mitosis and 42% in S at first. After the slowdown, mitosis falls to about 3% and G1 rises to about 61%,
because the extra time is spent waiting in G1, where the decision to divide is made.`,
  },
  problems: [
    {
      id: 'mitotic-index',
      make(rng) {
        const line = rng.pick(LINES)
        const pct = (100 * line.m) / line.total
        return {
          kind: 'numeric',
          prompt: `In ${line.name}, mitosis lasts about ${line.m} h, as in most mammalian cells. If cells are spread evenly through the cycle, what percentage
of an unsynchronised culture is in mitosis at any moment?`,
          answer: pct,
          unit: '%',
          solution: `Fraction = M duration / cycle length = ${line.m}/${line.total} ≈ ${num(pct)}%.`,
        }
      },
    },
    {
      id: 'phase-from-fraction',
      make(rng) {
        const total = rng.pick([20, 24, 30])
        const pct = rng.pick([30, 35, 40, 45])
        const hours = (total * pct) / 100
        return {
          kind: 'numeric',
          prompt: `A DNA stain shows that ${pct}% of cells in an unsynchronised culture are in S phase. The culture doubles every
${total} h. Assuming cells are spread evenly through the cycle, about how long is S phase, in hours?`,
          answer: hours,
          unit: 'h',
          solution: `Duration = fraction × cycle = ${pct / 100} × ${total} h = ${num(hours)} h.`,
        }
      },
    },
    {
      id: 'frog-cleavage',
      make(rng) {
        const n = rng.pick([4, 6, 8, 10, 12])
        const minutes = 90 + (n - 1) * 30
        return {
          kind: 'numeric',
          prompt: `A frog egg's first division takes about 90 min after fertilisation and each later division takes 30 min.
How many minutes after fertilisation does the embryo complete its ${n}th division (when it has ${2 ** n} cells)?`,
          answer: minutes,
          unit: 'min',
          solution: `90 min for the first, then ${n - 1} more at 30 min: 90 + ${n - 1} × 30 = ${minutes} min (${num(minutes / 60)} h) for ${2 ** n} cells.`,
        }
      },
    },
    {
      id: 'yeast-growth',
      make(rng) {
        const doubling = rng.pick([90, 140])
        const hours = rng.pick([3, 6, 9, 12])
        const n0 = rng.pick([1000, 10000, 100000])
        const n = n0 * Math.pow(2, (hours * 60) / doubling)
        return {
          kind: 'numeric',
          prompt: `Budding yeast doubles every ${doubling} min (${doubling === 90 ? 'rich medium' : 'synthetic medium'}). Starting from ${num(n0)} cells growing
exponentially, about how many cells are there after ${hours} h?`,
          answer: n,
          unit: 'cells',
          solution: `Doublings: ${hours * 60}/${doubling} = ${num((hours * 60) / doubling)}. Cells: ${num(n0)} × $2^{${fmt((hours * 60) / doubling)}} \\approx$ ${num(n)}.`,
        }
      },
    },
    {
      id: 'g1-stretch',
      make(rng) {
        const base = rng.pick([20, 24])
        const g1 = base === 20 ? 9 : 10
        const longer = rng.pick([30, 36, 48])
        const g1New = g1 + (longer - base)
        const pct = (100 * g1New) / longer
        return {
          kind: 'numeric',
          prompt: `A cell line cycles in ${base} h, of which G1 is ${g1} h. Under poorer growth conditions the cycle lengthens to ${longer} h,
with S, G2 and M unchanged. What percentage of the new cycle is G1?`,
          answer: pct,
          unit: '%',
          solution: `Only G1 stretches: ${g1} + (${longer} − ${base}) = ${g1New} h, so ${g1New}/${longer} ≈ ${num(pct)}% of the cycle.`,
        }
      },
    },
    {
      id: 'serum-memory',
      make() {
        return {
          kind: 'choice',
          prompt: 'Cells are given enough serum to switch E2F fully on, then the serum is washed out. What did Yao and colleagues (2008) find?',
          options: [
            'E2F stays on: the Rb-E2F circuit is bistable, so it remembers the signal and the cell is committed.',
            'E2F falls back in proportion to the serum lost, because the response is graded.',
            'E2F oscillates on and off with a period of about one cell cycle.',
            'E2F switches off at once, because Rb is immediately dephosphorylated when serum goes.',
          ],
          correct: 0,
          solution: 'Graded serum gave all-or-none E2F responses, and once on, E2F stayed on without serum: memory from positive feedback, the molecular face of the restriction point.',
        }
      },
    },
    {
      id: 'hysteresis',
      make() {
        return {
          kind: 'choice',
          prompt: 'In frog egg extracts, more cyclin B is needed to push an extract into mitosis than to keep it there. What does that property give the cell?',
          options: [
            'Irreversibility: once in mitosis, a modest fall in cyclin does not flip the cell back to interphase.',
            'A faster oscillation, because less cyclin needs to be made each cycle.',
            'Precise measurement of cell size, because cyclin is proportional to volume.',
            'Protection from DNA damage, because cyclin B repairs breaks during mitosis.',
          ],
          correct: 0,
          solution: 'Different thresholds up and down (hysteresis) come from positive feedback on CDK1. They make entry and exit decisive, and checkpoints work by raising the entry threshold.',
        }
      },
    },
    {
      id: 'g1-s-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the events of a cell committing to divide in order.',
          items: [
            'Growth factors induce cyclin D, activating CDK4/6',
            'CDK4/6 begins phosphorylating Rb, releasing some E2F',
            'E2F turns on cyclin E (and more E2F)',
            'Cyclin E-CDK2 phosphorylates Rb fully: the switch locks on',
            'DNA replication begins (S phase)',
          ],
          solution: 'Signal, partial release, positive feedback through cyclin E and E2F, full commitment, then S phase.',
        }
      },
    },
    {
      id: 'stable-cyclin',
      make() {
        return {
          kind: 'choice',
          prompt: 'A cell expresses a mutant cyclin B that the APC/C cannot tag for destruction. What happens?',
          options: [
            'It enters mitosis but cannot complete it, because CDK1 stays active without cyclin B destruction.',
            'It never enters mitosis, because stable cyclin B cannot bind CDK1.',
            'It divides normally, because the wild-type cyclin B is still degraded.',
            'It skips S phase and goes straight from G1 into mitosis repeatedly.',
          ],
          correct: 0,
          solution: 'Exit from mitosis needs CDK1 activity to fall, which requires cyclin B destruction by the APC/C. Non-degradable cyclin B keeps CDK1 on.',
        }
      },
    },
    {
      id: 'why-switch',
      make() {
        return {
          kind: 'explain',
          prompt: 'Why is it useful for the decision to replicate DNA to be a bistable switch rather than a graded response to growth signals? Two or three sentences.',
          modelAnswer: `Replicating half a genome would be a disaster, so the cell needs an all-or-none decision: a bistable switch
turns a graded, noisy growth signal into a clean on or off. Because of hysteresis the switch then stays on after the signal
fades, so the cell finishes what it started instead of stalling partway. Positive feedback in Rb-E2F (and in CDK1 at
mitosis) provides both properties.`,
          rubric: [
            'Explains that partial replication or division must be avoided (all-or-none)',
            'Notes that the switch converts a graded input into a binary output',
            'Mentions memory or hysteresis: commitment persists after the signal is removed',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Alberts et al., Molecular Biology of the Cell, 4th ed., "An overview of the cell cycle" (NCBI Bookshelf)',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK26869/',
      detail: 'Typical human cell in culture: 23 h interphase of a 24 h cycle, 1 h M; S phase 10-12 h; frog embryo first division ≈ 90 min then 11 divisions at 30 min, S and M ≈ 15 min each, no G1/G2; Start/restriction point.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How long do the different stages of the cell cycle take?"',
      url: 'https://book.bionumbers.org/how-long-do-the-different-stages-of-the-cell-cycle-take/',
      detail: 'HeLa 20 h cycle, G1 almost half, G2 ≈ 2-3 h, M ≈ 1 h; G1 most variable; fly embryo cycle 10-11 ≈ 8 min.',
    },
    {
      title: 'BioNumbers BNID 108255: doubling time of laboratory haploid budding yeast (Sherman 2002)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=108255',
      detail: '≈ 90 min in YPD (rich), ≈ 140 min in synthetic media.',
    },
    {
      title: 'Wikipedia, "Cell cycle"',
      url: 'https://en.wikipedia.org/wiki/Cell_cycle',
      detail: 'Intestinal crypt cells 9-10 h; G1 most variable; cyclin D-CDK4/6, cyclin E-CDK2, cyclin B-CDK1; Rb-E2F; checkpoints G1/S, G2/M, metaphase; p21, activated by p53 after DNA damage, halts the cycle in G1; the G2 checkpoint is also regulated by p53; APC targets mitotic cyclins for degradation.',
    },
    {
      title: 'NobelPrize.org, The Nobel Prize in Physiology or Medicine 2001, press release',
      url: 'https://www.nobelprize.org/prizes/medicine/2001/press-release/',
      detail: 'Hartwell (more than 100 CDC genes, START, checkpoints), Nurse (cdc2, human CDK1), Hunt (cyclins degraded each division); about half a dozen CDKs and about ten cyclins in humans.',
    },
    {
      title: 'Pomerening, Sontag & Ferrell (2003), "Building a cell cycle oscillator: hysteresis and bistability in the activation of Cdc2", Nature Cell Biology 5',
      url: 'https://doi.org/10.1038/ncb954',
      detail: 'Embryonic Cdc2-cyclin B autonomous oscillator; negative feedback via APC and cyclin degradation; positive feedback via Cdc25, Wee1, Myt1; Cdc2 activation is switch-like with hysteresis.',
    },
    {
      title: 'Sha et al. (2003), "Hysteresis drives cell-cycle transitions in Xenopus laevis egg extracts", PNAS 100',
      url: 'https://doi.org/10.1073/pnas.0235349100',
      detail: 'Cyclin B threshold to enter mitosis distinctly higher than to remain; unreplicated DNA raises the activation threshold (checkpoints enlarge the hysteresis loop).',
    },
    {
      title: 'Wikipedia, "Restriction point"',
      url: 'https://en.wikipedia.org/wiki/Restriction_point',
      detail: 'Pardee 1974; withdrawal before R returns cells to quiescence, after R cells are committed; Rb-E2F, cyclin D-CDK4/6, cyclin E; E2F positive feedback; Zetterberg: cycle-length variability mostly after R.',
    },
    {
      title: 'Yao, Lee, Mori, Nevins & You (2008), "A bistable Rb-E2F switch underlies the restriction point", Nature Cell Biology 10',
      url: 'https://doi.org/10.1038/ncb1711',
      detail: 'Single-cell measurements: graded serum → all-or-none E2F; E2F stays ON without continued serum; correlates with passing the R-point.',
    },
    {
      title: 'Spencer et al. (2013), "The proliferation-quiescence decision is controlled by a bifurcation in CDK2 activity at mitotic exit", Cell 155',
      url: 'https://doi.org/10.1016/j.cell.2013.08.062',
      detail: 'Live CDK2 sensor: cells bifurcate at mitotic exit into CDK2-increasing and CDK2-low (quiescent) groups; controlled by p21 and by mitogens late in the previous cycle.',
    },
  ],
  media: ['mitosis-3d-garvan'],
}
