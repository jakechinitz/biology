import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Sender & Milo (2021): about 0.33 × 10¹² cells replaced per day in a reference adult. */
const CELLS_PER_DAY = 0.33e12
const SECONDS_PER_DAY = 86400

/** Populations with sizes and mean lifetimes, for production-rate problems. */
const POPULATIONS = [
  // Wikipedia, "Red blood cell": 20-30 trillion, 100-120 days.
  { name: 'red blood cells', count: 25e12, lifetimeDays: 120 },
  { name: 'red blood cells', count: 25e12, lifetimeDays: 100 },
  { name: 'red blood cells', count: 20e12, lifetimeDays: 110 },
  { name: 'red blood cells', count: 30e12, lifetimeDays: 120 },
]

/** Annual replacement rates (fraction per year): fat cells ~10% (Spalding 2008); heart endothelial cells >15% and
 * adult cardiomyocytes <1% (Bergmann 2015; 0.5% is a representative value within that bound). */
const RATES = [
  { name: 'fat cells (adipocytes)', rate: 0.1, note: 'about 10% a year' },
  { name: 'the endothelial cells lining the heart\'s blood vessels', rate: 0.15, note: 'more than 15% a year; 15% used here' },
  { name: 'adult heart muscle cells', rate: 0.005, note: 'under 1% a year; 0.5% used here' },
]

export const stemCells: Topic = {
  id: 'l6-stem-cells',
  level: 6,
  unit: 'patterns',
  title: 'Stem cells and tissue upkeep',
  summary:
    'An adult replaces about 330 billion cells a day, from a gut lining renewed every few days to neurons kept for life. Stem cells balance copying themselves against making specialised cells, held in place by niches, and in the gut they compete by neutral drift.',
  prereqs: ['l6-development'],
  minutes: 22,
  why: `Development does not stop at birth. Most of your tissues are being rebuilt continuously, and the cells that do it
must solve a collective problem: make exactly enough new cells, of the right kinds, in the right places, for decades,
without running out or running away. How tissues manage that, and how it fails, underlies organoids, regeneration,
cancer and ageing.`,
  body: [
    {
      kind: 'text',
      md: `**A body that is always being rebuilt.** The cells lining your gut live only about three and a half days. Your bone
marrow makes about 2.4 million red blood cells every second. Yet the neurons at the back of your brain, in the visual
cortex, are as old as you are. They were dated with a natural experiment: nuclear bomb tests spiked the carbon-14 in the
air until 1963, and the level has fallen every year since. A cell's DNA records the level of the year the cell was made,
and these neurons carry the level of their owner's year of birth.


Sender and Milo (2021) added up the whole body. A reference adult replaces about **330 billion cells a day**, about
3.8 million every second, weighing about 80 grams. Close to 90% of those cells are blood cells; by mass, blood and the
gut lining dominate.`,
    },
    {
      kind: 'media',
      id: 'mitosis-cho-cell',
      caption:
        'Real footage, sped up: cultured hamster cells dividing under a light microscope. Each replacement cell in your body comes from a division like this; you run millions of them every second.',
    },
    {
      kind: 'text',
      md: `**Turnover by tissue.** Rates span from days to never:

| Tissue | Turnover | How measured |
|---|---|---|
| Gut lining (enterocytes) | about 3.5 days on average in humans | pooled from 85 studies |
| Red blood cells | live 100-120 days | labelling and survival in the blood |
| Fat cells | about 10% replaced per year | carbon-14 in DNA |
| Heart muscle cells (adult) | under 1% per year | carbon-14 in DNA |
| Neurons of the visual cortex | not replaced after birth | carbon-14 in DNA |

At steady state, production equals loss. If a population of $N$ cells each lives an average time $\\tau$, the body must
make

$$\\text{production rate} = \\frac{N}{\\tau}.$$

For red cells, $25 \\times 10^{12}$ cells over 120 days gives $25 \\times 10^{12} / (120 \\times 86{,}400\\ \\text{s}) \\approx 2.4$
million per second, the measured figure.`,
    },
    {
      kind: 'text',
      md: `**Two ways to die.** Red blood cells have a roughly fixed lifespan, about four months, after which they are
removed. If instead cells are lost at random at rate $r$ per year, whatever their age, the fraction of today's cells still
present after $t$ years falls exponentially:

$$f(t) = e^{-rt}.$$

Fat cells behave closer to this: at about 10% a year, $e^{-0.1 \\times 10} \\approx 37\\%$ of today's fat cells will still
be there in ten years. A fixed lifespan gives a cliff, random loss a smooth decay, even when the average lifetime is the
same.`,
    },
    {
      kind: 'text',
      md: `**What a stem cell is.** A **stem cell** has two abilities: it can make more of itself (**self-renewal**) and it can
make specialised cells (**differentiation**). Stem cells are graded by how many kinds of cell they can make, their
*potency*:

| Potency | Can make | Example |
|---|---|---|
| Totipotent | everything, including the placenta | the fertilised egg |
| Pluripotent | every cell of the body | embryonic stem cells; iPS cells (Level 4) |
| Multipotent | several related types | blood stem cells (all blood cells); gut stem cells (all gut-lining cells) |
| Unipotent | one type | (a narrower case; the boundaries are not sharp) |

Much of the multiplying is not done by stem cells themselves. Many of their daughters become **transit-amplifying
cells**, which divide a few more times and then specialise, so a handful of stem cells can feed a large tissue.`,
    },
    {
      kind: 'text',
      md: `**The gut crypt: a case study.** The small intestine is lined with finger-like *villi* and, between them,
pits called *crypts*. Barker, Clevers and colleagues (2007) found cells at the bottom of each crypt marked by the gene
**Lgr5** and showed, by permanently labelling them and their descendants (*lineage tracing*), that they make all the
cell types of the gut lining over 60 days. There are about six such stem cells per crypt, and each divides about once a
day.

How do they stay at six? One idea is that every division is **asymmetric**, one daughter staying a stem cell and the other
leaving.
Snippert and colleagues (2010) tested it by labelling single stem cells in one of several colours and following
their clones. Most divisions were **symmetric**: both daughters stayed stem cells, or both left. The balance holds only
on average, through competition for a limited number of places at the crypt base.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Neutral drift.** If $N$ equivalent stem cells share a crypt and a lost cell is replaced by the division of a
random neighbour, each cell's lineage performs a random walk in size until it either takes over the crypt or disappears.
No cell is better than another, so each of the $N$ lineages wins with probability $1/N$. With about six stem cells, a
labelled one has about a one-in-six chance of taking over its crypt. Crypts in mice become a single clone within 1-6
months.`,
    },
    {
      kind: 'check',
      prompt: `Each stem cell in a small pocket starts with a different heritable colour. Much later, every cell in the
pocket has the same colour. Does that prove the winning lineage divided faster?`,
      explanation: `No. Even equally likely replacements can eliminate colours by chance. Once a colour disappears it cannot
win a later round. A consistent advantage across many independent pockets would be stronger evidence for
selection.`,
    },
    {
      kind: 'text',
      md: `**The niche.** A stem cell is partly a matter of where it sits. The **niche** is the local environment that keeps
a cell a stem cell.

- In the fruit fly ovary, each egg-making tube holds about two germline stem cells, held against a cluster of supporting
  *cap cells*. A daughter pushed away from that spot differentiates; when a stem cell is lost, the remaining one divides
  and its daughter refills the empty place as a new stem cell (Xie and Spradling 2000).
- In the gut, the Lgr5 stem cells sit between **Paneth cells**, which are their own daughters. Paneth cells supply growth
  signals (EGF, Wnt3 and the Notch ligand Dll4, all needed to keep stem cells going in culture), and removing Paneth cells
  from mice removes the stem cells too (Sato and colleagues 2011).

So the collective decides which cells are stem cells: there are as many as there are niche places, and the niche is
built by the tissue itself.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Not every renewing tissue relies on dedicated stem cells. Liver cells (hepatocytes) normally turn over very
slowly but can divide when needed, and after liver injury hepatocytes and bile-duct cells can turn into each other.
"Stem cell" names a behaviour that some cells show in some conditions, not a fixed type of cell.`,
    },
    {
      kind: 'text',
      md: `**Where this leads.** Lgr5 stem cells can build a whole gut structure in a dish (organoids, next). Neutral drift
means a mutation in one stem cell can take over a crypt by chance, a first step toward cancer (later in this level).
Planarians run a body on stem cells that can make everything (regeneration).`,
    },
  ],
  worked: {
    problem: `The body replaces about $3.3 \\times 10^{11}$ cells per day. (a) How many is that per second? (b) Red blood
cells number about $25 \\times 10^{12}$ and live about 120 days; how many must be made per second? (c) What share of all
cell replacement is that?`,
    steps: [
      '(a) A day is 86,400 s: $3.3 \\times 10^{11} / 86{,}400 \\approx 3.8 \\times 10^{6}$ cells per second.',
      '(b) Production $= N/\\tau = 25 \\times 10^{12} / (120 \\times 86{,}400\\ \\text{s}) = 25 \\times 10^{12} / 1.04 \\times 10^{7}\\ \\text{s} \\approx 2.4 \\times 10^{6}$ per second.',
      '(c) $2.4 / 3.8 \\approx 0.63$: red cells alone are about 63% of all cell replacement. With white blood cells and platelets added, blood reaches close to 90%.',
    ],
    answer: `About 3.8 million cells a second in total, about 2.4 million of them red blood cells. Most of your body's
renewal effort goes into blood.`,
  },
  problems: [
    {
      id: 'production-rate',
      make(rng) {
        const p = rng.pick(POPULATIONS)
        const perSecond = p.count / (p.lifetimeDays * SECONDS_PER_DAY)
        return {
          kind: 'numeric',
          prompt: `An adult has about ${num(p.count)} ${p.name}, each living about ${p.lifetimeDays} days. At steady state, how many
must be made per second?`,
          answer: perSecond,
          unit: 'cells/s',
          solution: `Production $= N/\\tau = ${fmt(p.count)} / (${p.lifetimeDays} \\times 86{,}400\\ \\text{s}) \\approx$ ${num(perSecond)} per second.`,
          hint: 'Convert the lifetime to seconds and divide the number of cells by it.',
        }
      },
    },
    {
      id: 'whole-body',
      make(rng) {
        const unit = rng.pick([
          { label: 'second', s: 1 },
          { label: 'minute', s: 60 },
          { label: 'hour', s: 3600 },
        ])
        const n = (CELLS_PER_DAY * unit.s) / SECONDS_PER_DAY
        return {
          kind: 'numeric',
          prompt: `An adult replaces about ${num(CELLS_PER_DAY)} cells per day. How many is that per ${unit.label}?`,
          answer: n,
          unit: `cells per ${unit.label}`,
          solution: `A day has ${fmt(SECONDS_PER_DAY / unit.s)} ${unit.label}s, so $${fmt(CELLS_PER_DAY)} / ${fmt(SECONDS_PER_DAY / unit.s)} \\approx$ ${num(n)}.`,
        }
      },
    },
    {
      id: 'lifetime-from-rate',
      make(rng) {
        const count = rng.pick([20e12, 25e12, 30e12])
        const rate = rng.pick([2e6, 2.4e6, 3e6])
        const days = count / rate / SECONDS_PER_DAY
        return {
          kind: 'numeric',
          prompt: `A cell population of ${num(count)} is in steady state, with ${num(rate)} new cells made every second. What is the
average lifetime of a cell, in days?`,
          answer: days,
          unit: 'days',
          solution: `$\\tau = N/\\text{rate} = (${fmt(count)}) / (${fmt(rate)}) = ${fmt(count / rate)}$ s, divided by 86,400 s per day $\\approx$ ${num(days)} days.`,
        }
      },
    },
    {
      id: 'random-loss',
      make(rng) {
        const c = rng.pick(RATES)
        const years = rng.pick([5, 10, 20, 40])
        const f = Math.exp(-c.rate * years) * 100
        return {
          kind: 'numeric',
          prompt: `Suppose ${c.name} are replaced at random at a rate of ${c.rate * 100}% per year (${c.note}). Using $f = e^{-rt}$, what percentage
of today's cells will still be present after ${years} years?`,
          answer: f,
          unit: '%',
          solution: `$f = e^{-${c.rate} \\times ${years}} = e^{-${fmt(c.rate * years)}} \\approx$ ${num(f / 100)}, or ${num(f)}%.`,
        }
      },
    },
    {
      id: 'gut-renewals',
      make(rng) {
        const days = rng.pick([3, 3.5, 4, 5])
        const period = rng.pick([{ label: 'a year', d: 365 }, { label: 'a 30-day month', d: 30 }, { label: 'ten weeks', d: 70 }])
        const n = period.d / days
        return {
          kind: 'numeric',
          prompt: `If the gut lining is completely replaced every ${days} days, how many times is it replaced in ${period.label}?`,
          answer: n,
          unit: 'times',
          solution: `${period.d} / ${days} ≈ ${num(n)}.`,
        }
      },
    },
    {
      id: 'neutral-drift',
      make(rng) {
        const n = rng.pick([4, 5, 6, 8])
        const crypts = rng.pick([60, 120, 300, 1000])
        const expected = crypts / n
        return {
          kind: 'numeric',
          prompt: `In each of ${crypts} gut crypts, one of the ${n} equivalent stem cells is given a permanent colour label. Stem cells
are lost and replaced by neighbours at random (neutral drift). After many months, about how many crypts will be entirely
coloured?`,
          answer: expected,
          unit: 'crypts',
          solution: `Each labelled lineage takes over its crypt with probability $1/N = 1/${n}$, so expect ${crypts}/${n} ≈ ${num(expected)} fully coloured crypts; the rest lose the label.`,
          hint: 'With no lineage favoured, each of the N lineages is equally likely to be the one that wins.',
        }
      },
    },
    {
      id: 'fixed-vs-random',
      make() {
        return {
          kind: 'choice',
          prompt: 'Two cell populations have the same average lifetime of 100 days. In A every cell lives exactly 100 days; in B cells are lost at random. Of the cells present today, what fraction remains after 100 days?',
          options: [
            'A: none; B: about 37% ($e^{-1}$).',
            'A: about 37%; B: none.',
            'Both about 50%, because the average lifetime is the same.',
            'Both none, because the average lifetime has passed.',
          ],
          correct: 0,
          solution: 'With a fixed lifespan, today\'s cells are of all ages from 0 to 100 days, so all of them have died within 100 days. With random loss at rate $1/\\tau$, the surviving fraction is $e^{-t/\\tau} = e^{-1} \\approx 0.37$.',
        }
      },
    },
    {
      id: 'niche-test',
      make(rng) {
        const cases = [
          {
            prompt: 'Removing Paneth cells from the mouse gut also removes the Lgr5 stem cells. What does this show?',
            right: 'Paneth cells form the niche: the signals they supply are needed for cells to remain stem cells.',
          },
          {
            prompt: 'When a germline stem cell in the fly ovary is lost, the remaining stem cell divides and its daughter, settling in the empty place against the cap cells, becomes a stem cell instead of differentiating. What does this show?',
            right: 'Stem-cell behaviour depends on position in the niche, not only on what the cell inherited.',
          },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: c.prompt,
          options: [
            c.right,
            'Stem cells are a fixed cell type set in the embryo and can never be replaced.',
            'Stem cells divide only when other cells die, so they need no signals.',
            'The stem cells were contaminants that had never been part of the tissue.',
          ],
          correct: 0,
          solution: 'A niche is the local environment that keeps a cell a stem cell. Lose the niche and the stem cells go; give a cell the niche and it can become one.',
        }
      },
    },
    {
      id: 'potency',
      make(rng) {
        const cases = [
          { cell: 'a fertilised egg', answer: 0 },
          { cell: 'an induced pluripotent stem (iPS) cell', answer: 1 },
          { cell: 'a blood stem cell in the bone marrow', answer: 2 },
          { cell: 'an Lgr5 stem cell at the base of a gut crypt', answer: 2 },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: `Which best describes the potency of ${c.cell}?`,
          options: [
            'Totipotent: every cell type, including the placenta',
            'Pluripotent: every cell type of the body',
            'Multipotent: several related cell types',
            'Unipotent: a single cell type',
          ],
          correct: c.answer,
          solution: 'The fertilised egg makes everything, including the placenta; embryonic and iPS cells make every body cell; adult stem cells such as blood and gut stem cells make the several types of their own tissue.',
        }
      },
    },
    {
      id: 'why-symmetric',
      make() {
        return {
          kind: 'explain',
          prompt: `Gut stem cells mostly divide symmetrically, so a single division can produce two stem cells or none.
In two or three sentences, explain how the tissue can still keep a steady number of stem cells, and what this implies for
the fate of a single stem cell's descendants.`,
          modelAnswer: `The number of stem cells is set by the number of places in the niche at the crypt base, not by each
division: when one stem cell leaves or dies, a neighbour divides to fill the place, so the total stays steady on average.
Individual lineages therefore drift at random, growing or shrinking until one takes over the crypt (with probability 1/N
for N equivalent cells) and the others are lost.`,
          rubric: [
            'Says the stem-cell number is held by limited niche space or competition, on average',
            'Explains that losses are replaced by neighbours dividing',
            'States that single lineages drift randomly to takeover or loss (about 1/N chance of takeover)',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Sender & Milo (2021), "The distribution of cellular turnover in the human body", Nature Medicine 27:45',
      url: 'https://doi.org/10.1038/s41591-020-01182-9',
      detail: 'Cellular mass turnover 80 ± 20 g per day; (0.33 ± 0.02) × 10¹² cells per day, close to 90% of them blood cells; mass turnover dominated by blood and gut epithelial cells.',
    },
    {
      title: 'Darwich et al. (2014), "Meta-analysis of the turnover of intestinal epithelia in preclinical animal species and humans", Drug Metab. Dispos. 42:2016',
      url: 'https://doi.org/10.1124/dmd.114.058404',
      detail: '85 studies; human enterocyte turnover 3.48 ± 1.55 days (geometric weighted mean); mice 2.81 days.',
    },
    {
      title: 'Wikipedia, "Red blood cell"',
      url: 'https://en.wikipedia.org/wiki/Red_blood_cell',
      detail: 'Lifetime about 100-120 days; adults have roughly 20-30 trillion; about 2.4 million produced per second; made in the bone marrow.',
    },
    {
      title: 'Spalding, Bhardwaj, Buchholz, Druid & Frisén (2005), "Retrospective birth dating of cells in humans", Cell 122:133',
      url: 'https://doi.org/10.1016/j.cell.2005.04.028',
      detail: 'Bomb-test carbon-14 in genomic DNA dates cell birth; occipital cortex neurons are as old as the individual.',
    },
    {
      title: 'Spalding et al. (2008), "Dynamics of fat cell turnover in humans", Nature 453:783',
      url: 'https://doi.org/10.1038/nature06902',
      detail: 'Approximately 10% of fat cells are renewed annually at all adult ages and body-mass indices.',
    },
    {
      title: 'Bergmann et al. (2015), "Dynamics of cell generation and turnover in the human heart", Cell 161:1566',
      url: 'https://doi.org/10.1016/j.cell.2015.05.026',
      detail: 'Cardiomyocyte exchange below 1% per year in adulthood; endothelial cells over 15% per year.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How quickly do different cells in the body replace themselves?"',
      url: 'https://book.bionumbers.org/how-quickly-do-different-cells-in-the-body-replace-themselves/',
      detail: 'Red blood cells live about 4 months; fat cells 8 ± 6% per year; most neurons and lens cells are exceptions to renewal.',
    },
    {
      title: 'Barker et al. (2007), "Identification of stem cells in small intestine and colon by marker gene Lgr5", Nature 449:1003',
      url: 'https://doi.org/10.1038/nature06196',
      detail: 'Lgr5 marks cycling cells at the crypt base; lineage tracing shows they generate all epithelial lineages over 60 days.',
    },
    {
      title: 'Sato et al. (2009), "Single Lgr5 stem cells build crypt-villus structures in vitro without a mesenchymal niche", Nature 459:262',
      url: 'https://doi.org/10.1038/nature07935',
      detail: 'About six cycling Lgr5+ stem cells at the bottom of each small-intestinal crypt.',
    },
    {
      title: 'Snippert et al. (2010), "Intestinal crypt homeostasis results from neutral competition between symmetrically dividing Lgr5 stem cells", Cell 143:134',
      url: 'https://doi.org/10.1016/j.cell.2010.09.016',
      detail: 'Lgr5hi stem cells divide every day; multicolour fate mapping; most divisions symmetric; crypts drift to clonality within 1-6 months; neutral drift.',
    },
    {
      title: 'Lopez-Garcia, Klein, Simons & Winton (2010), "Intestinal stem cell replacement follows a pattern of neutral drift", Science 330:822',
      url: 'https://doi.org/10.1126/science.1196236',
      detail: 'Equipotent stem cells; loss of one is compensated by a neighbour\'s multiplication; clones expand and contract at random until they take over or are lost.',
    },
    {
      title: 'Xie & Spradling (2000), "A niche maintaining germ line stem cells in the Drosophila ovary", Science 290:328',
      url: 'https://doi.org/10.1126/science.290.5490.328',
      detail: 'About two germline stem cells per ovariole; anterior somatic cells (cap cells key) form the niche; lost stem cells are efficiently replaced.',
    },
    {
      title: 'Sato et al. (2011), "Paneth cells constitute the niche for Lgr5 stem cells in intestinal crypts", Nature 469:415',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3547360',
      detail: 'Paneth cells express EGF, TGF-α, Wnt3 and Dll4; genetic removal of Paneth cells removes Lgr5 stem cells; Paneth cells are a specialised daughter of the stem cells.',
    },
    {
      title: 'Michalopoulos & Bhushan (2021), "Liver regeneration: biological and pathological mechanisms and implications", Nat. Rev. Gastroenterol. Hepatol. 18:40',
      url: 'https://doi.org/10.1038/s41575-020-0342-4',
      detail: 'Normal liver cell turnover very slow; hepatocytes and cholangiocytes can act as facultative stem cells and transdifferentiate into each other.',
    },
  ],
  media: ['mitosis-3d-garvan'],
}
