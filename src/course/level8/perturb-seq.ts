import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Perturb-seq and CRISPR screens.
 *
 * Local constants with sources (full citations in `sources`):
 * - Replogle 2022: >2.5 million cells, median >100 cells per perturbation; K562 all expressed genes n = 9,866
 *   (9,608 analysed), K562 essential genes n = 2,057, RPE1 essential genes; dCas9-KRAB (K562) and ZIM3-KRAB (RPE1);
 *   median knockdown 85.5% and 91.6%; 2,987 of 9,608 perturbations (31.1%) significant versus 11 of 585 controls (1.9%);
 *   10x Chromium 3' v3 with direct sgRNA capture, NovaSeq 6000 and Ultima, mRNA:sgRNA libraries pooled 10:1.
 * - Dixit 2016: Perturb-seq introduced, 200,000 cells.
 * - Genome-scale CROP-seq CRISPRi screen in Jurkat cells: 18,595 genes, about one million cells, 374 marker genes.
 * - Lentiviral transduction at MOI 0.4-0.6 so most cells receive a single guide.
 */
const K562_GENES = 9608
const SIGNIFICANT_FRACTION = 0.311
const MEDIAN_CELLS_PER_PERTURBATION = 100

/** Poisson probability of exactly k events at mean lambda. */
const poisson = (k: number, lambda: number) => (lambda ** k * Math.exp(-lambda)) / factorial(k)
const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1))

export const perturbSeq: Topic = {
  id: 'l8-perturb-seq',
  level: 8,
  unit: 'writing',
  title: 'Perturb-seq and CRISPR screens',
  summary:
    'Knock down every gene in a pool of cells and read each cell\'s whole transcriptome: 2.5 million cells, 9,866 genes, and a phenotype rich enough to group genes by what they do.',
  prereqs: ['l8-single-cell', 'l8-crispr'],
  minutes: 20,
  why: `Two cells can grow at the same rate while doing very different things inside. How much can a single
measurement hide? Compare a verdict on growth with a record of the messages present in each cell.`,
  body: [
    {
      kind: 'text',
      md: `Here is the question. A human cell has roughly 20,000 protein-coding genes, and for a good fraction of them
nobody can tell you what they do. How would you find out?

The classical answer: pick a gene, disable it, look at the cells, repeat. At a week per gene that is four centuries.

The modern answer is to do all the genes at once, in one dish, and let sequencing sort out afterwards which cell got
which perturbation.`,
    },
    {
      kind: 'media',
      id: 'crispr-cas9-mcgovern',
      caption:
        'An animation of Cas9, guided by an RNA, finding its matching DNA sequence. In a screen, the only thing that changes from cell to cell is the 20-letter guide sequence, and that sequence is also the label saying which gene was hit.',
    },
    {
      kind: 'text',
      md: `## A pooled screen, in four moves

1. **Build a library.** Synthesise one guide RNA sequence for every gene (several per gene if you can afford it) and
   clone the whole set into a lentivirus pool. From the delivery topic: lentivirus integrates its cargo into the
   chromosome, so the guide stays with the cell and its descendants.
2. **Infect at low dose.** Use a **multiplicity of infection** of about **0.4-0.6**, that is, roughly half a virus
   particle per cell on average, so that most infected cells receive exactly **one** guide. Then one cell equals one
   perturbation.
3. **Let something happen.** Grow the cells; or stimulate them; or sort them by a marker.
4. **Sequence the guides.** Count how often each guide appears at the end compared with the start. A guide that gets
   rarer means the gene was needed; a guide that gets commoner means the gene held growth back.

This design is why CRISPR screening took over functional genomics: the readout is sequencing, which scales, and the
label is built into the perturbation itself.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A pooled screen works because the guide RNA is both the tool and the barcode. Everything else is counting.`,
    },
    {
      kind: 'text',
      md: `## The limitation: one number per gene

A growth screen tells you whether a gene is needed for growth, in one cell type, under one condition. That is a
single number per gene, and most genes are not required for growth, so most genes score zero and remain mysteries.

**Perturb-seq** replaces the readout. Instead of counting guides at the end, each cell is put through single-cell RNA
sequencing, so the measurement for each perturbed cell is the expression level of thousands of genes at once, plus a
record of which guide that cell carried.

Now each gene has a **signature** rather than a score: the pattern of everything that changed when it was knocked
down. Two genes acting in the same pathway produce similar signatures, so unknown genes can be assigned to processes
by similarity, without knowing in advance what to look for.`,
    },
    {
      kind: 'check',
      prompt: `Two groups of cells grow equally well. Can you infer that they are using the same genes to the same
extent?`,
      explanation: `Growth is a single summary of many processes. Different patterns of gene activity can yield the same
growth. A measurement of many RNA levels can distinguish some of those patterns, though it still misses
changes confined to proteins.`,
    },
    {
      kind: 'text',
      md: `## Knocking down instead of cutting: CRISPRi

For a screen across every gene there is a problem with cutting DNA: a double-strand break in an **essential** gene
(one the cell cannot live without) kills the cell, and a dead cell has no transcriptome to read.

**CRISPRi** (CRISPR interference) solves this. Use a catalytically dead Cas9, **dCas9**, which still binds where the
guide points but cuts nothing, fused to a **KRAB** domain, a protein piece that recruits the silencing machinery of
Level 4's chromatin topic. The gene is turned down rather than destroyed, in every cell, reversibly, and the
knockdown is partial, so an essential gene's cells are sick but alive and measurable.

In the genome-scale experiment below, median knockdown was **85.5%** in one cell line and **91.6%** in the other
(the two lines carried different KRAB domains), so 8-15% of the normal message was left.`,
    },
    {
      kind: 'text',
      md: `## The genome-scale experiment

The landmark dataset (Replogle and colleagues, 2022) ran three screens:

| Screen | Sampled | Genes targeted |
|---|---|---|
| K562 (a human leukaemia cell line), all expressed genes | 8 days after transduction | 9,866 (9,608 analysed) |
| K562, common essential genes | 6 days | 2,057 |
| RPE1 (a human retinal pigment epithelial line), essential plus selected genes | 7 days | common essential genes plus hand-picked ones with notable K562 phenotypes (the paper gives no total) |

In total, more than **2.5 million cells** passed quality control, with a median of over **100 cells per
perturbation**. Guides were captured directly alongside the mRNA in the droplet chemistry, and the libraries were
sequenced on both a standard high-throughput instrument and a newer, cheaper platform; 5% of each library was
non-targeting controls, which is how the false-positive rate is measured.

The headline result on what is detectable: **2,987 of 9,608 perturbations (31.1%)** produced a statistically
significant change in the transcriptome, against **11 of 585 (1.9%)** of the non-targeting controls.

Read that pair of numbers carefully. It says two things at once. Knocking down a gene changes the transcriptome
detectably about a third of the time, so most genes are not silent, and the control rate is 1.9%, so the one-in-three
is real rather than noise. It also says that two thirds of genes showed nothing in this cell type under these
conditions, which is a statement about the assay as much as about the genes.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Genome-scale Perturb-seq: 9,866 genes, >2.5 million cells, >100 cells per perturbation, 31.1% of
perturbations with a detectable transcriptional phenotype against a 1.9% control rate.**`,
    },
    {
      kind: 'text',
      md: `## The arithmetic every screen comes down to

The size of the experiment is forced by two choices: how many perturbations, and how many cells each needs.

$$\\text{cells} = \\text{perturbations} \\times \\text{cells per perturbation}$$

With 10,000 genes and 100 cells each, that is $10^6$ cells, before accounting for cells that get no guide, get two,
or fail quality control. Push to 1,000 cells per gene for more sensitivity and it is $10^7$.

Why cells per perturbation matters: the noise on a mean of $n$ measurements falls as $1/\\sqrt{n}$, so to halve your
error bar you need **four times** as many cells. That square root is the reason screens are expensive and the reason
sequencing cost per cell, not library synthesis, is what sets the scale of the field.

The other leak is the infection step. At a multiplicity of infection $\\lambda$, the number of guides a cell receives
is Poisson distributed (Level 4's noise topic), so the fraction with exactly one is

$$P(1) = \\lambda e^{-\\lambda}$$

At $\\lambda = 0.5$ that is $0.5 \\times e^{-0.5} = 30\\%$ of all cells; 61% get none and 9% get two or more and have
to be discarded or modelled. Low multiplicity is a deliberate trade of yield for interpretability.`,
    },
    {
      kind: 'text',
      md: `## Where the data goes

Perturb-seq data serves two purposes.

**Function by association.** A gene of unknown function whose knockdown signature matches that of known ribosome
assembly factors is probably a ribosome assembly factor. This is how whole clusters of unnamed genes were assigned to
processes in one pass.

**Training data.** A model that predicts a cell's expression profile after an unseen perturbation needs examples of
perturbations and profiles, at scale. These datasets, millions of cells with known interventions, are the main
training corpus for the virtual-cell models later in this level. Keep the 31.1% in mind when those models are
scored: most of the measured responses are small, so a model that predicts "not much changes" does deceptively well.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `What the readout cannot see. The transcriptome is not the phenotype: a gene can matter enormously through
protein activity, localisation or metabolism without changing mRNA levels. CRISPRi knocks down rather than out, so
residual protein can mask a function. In the genome-scale library most genes were covered by a single library element
carrying two guides, so independent guides could not be compared gene by gene. And every number here belongs to two
immortalised cell lines, not to a human tissue.`,
    },
  ],
  worked: {
    problem: `You plan a Perturb-seq screen of 2,000 genes and want 150 usable cells per perturbation. Lentivirus is used
at a multiplicity of infection of 0.5, and 80% of the cells that get exactly one guide survive quality control.
(a) How many usable cells do you need? (b) What fraction of all cells carry exactly one guide? (c) How many cells
must you put through the single-cell workflow?`,
    steps: [
      '(a) $2000 \\times 150 = 300{,}000$ usable cells.',
      '(b) $P(1) = \\lambda e^{-\\lambda} = 0.5 \\times e^{-0.5} = 0.303$.',
      '(c) Usable fraction: $0.303 \\times 0.80 = 0.243$.',
      'Cells to process: $300{,}000 / 0.243 \\approx 1.24 \\times 10^6$.',
    ],
    answer: `About 1.24 million cells must go through the workflow to yield 300,000 usable ones. The factor of four
between the two numbers is the real cost driver, and it comes almost entirely from the deliberate choice of a low
multiplicity of infection so that one cell means one perturbation.`,
  },
  problems: [
    {
      id: 'cells-needed',
      make(rng) {
        const genes = rng.pick([500, 2000, 9866, 18595])
        const perPerturbation = rng.pick([50, MEDIAN_CELLS_PER_PERTURBATION, 500])
        const cells = genes * perPerturbation
        return {
          kind: 'numeric',
          prompt: `A pooled Perturb-seq screen targets ${genes.toLocaleString('en-US')} genes and aims for ${perPerturbation} cells per perturbation. How many
cells does the experiment need in total?`,
          answer: cells,
          unit: 'cells',
          tolerance: 0.02,
          solution: `${genes.toLocaleString('en-US')} × ${perPerturbation} = ${cells.toLocaleString('en-US')} cells.`,
        }
      },
    },
    {
      id: 'poisson-single-guide',
      make(rng) {
        const lambda = rng.pick([0.3, 0.4, 0.5, 0.6, 1])
        const p = poisson(1, lambda) * 100
        return {
          kind: 'numeric',
          prompt: `Lentivirus is used at a multiplicity of infection of ${lambda}, so the number of guides a cell receives is Poisson
distributed with mean ${lambda}. What percentage of cells receive exactly one guide? (Use $P(1) = \\lambda e^{-\\lambda}$.)`,
          answer: p,
          unit: '%',
          tolerance: 0.02,
          solution: `$P(1) = ${lambda} \\times e^{-${lambda}} = ${fmt(poisson(1, lambda))}$, i.e. ${num(p)}%.`,
        }
      },
    },
    {
      id: 'poisson-multiple',
      make(rng) {
        const lambda = rng.pick([0.4, 0.5, 0.6, 1])
        const pTwoPlus = (1 - poisson(0, lambda) - poisson(1, lambda)) * 100
        return {
          kind: 'numeric',
          prompt: `At a multiplicity of infection of ${lambda}, what percentage of cells receive two or more guides and therefore have to
be discarded (or modelled separately)?`,
          answer: pTwoPlus,
          unit: '%',
          tolerance: 0.03,
          hint: 'One minus the chance of zero minus the chance of one.',
          solution: `$P(0) = e^{-${lambda}} = ${fmt(poisson(0, lambda))}$ and $P(1) = ${fmt(poisson(1, lambda))}$,
so $P(\\geq 2) = 1 - ${fmt(poisson(0, lambda))} - ${fmt(poisson(1, lambda))} = ${fmt(1 - poisson(0, lambda) - poisson(1, lambda))}$, i.e. ${num(pTwoPlus)}%.`,
        }
      },
    },
    {
      id: 'knockdown-remaining',
      make(rng) {
        const knockdown = rng.pick([70, 85.5, 91.6, 95])
        const starting = rng.pick([40, 120, 400])
        const left = starting * (1 - knockdown / 100)
        return {
          kind: 'numeric',
          prompt: `CRISPRi gives a median knockdown of ${knockdown}%. If a gene's mRNA is normally present at ${starting} copies per cell,
how many copies are left after knockdown?`,
          answer: left,
          unit: 'copies per cell',
          tolerance: 0.03,
          solution: `$${starting} \\times (1 - ${fmt(knockdown / 100)}) = ${fmt(left)}$ copies. Knockdown, unlike a knockout, leaves residual
protein, which is both why essential genes stay measurable and why some functions are missed.`,
        }
      },
    },
    {
      id: 'significant-count',
      make(rng) {
        const genes = rng.pick([1000, 5000, K562_GENES])
        const fraction = rng.pick([0.019, 0.1, SIGNIFICANT_FRACTION])
        const count = genes * fraction
        return {
          kind: 'numeric',
          prompt: `In a screen of ${genes.toLocaleString('en-US')} perturbations, ${fraction * 100}% produce a statistically significant change in the
transcriptome. How many perturbations is that?`,
          answer: count,
          unit: 'perturbations',
          tolerance: 0.03,
          solution: `${genes.toLocaleString('en-US')} × ${fraction} = ${num(count)} perturbations.`,
        }
      },
    },
    {
      id: 'noise-scaling',
      make(rng) {
        const factor = rng.pick([2, 3, 4, 5])
        const cells = rng.pick([50, 100, 200])
        const needed = cells * factor ** 2
        return {
          kind: 'numeric',
          prompt: `A screen measures ${cells} cells per perturbation. Statistical error on a mean falls as $1/\\sqrt{n}$. How many cells
per perturbation are needed to reduce the error by a factor of ${factor}?`,
          answer: needed,
          unit: 'cells per perturbation',
          tolerance: 0.02,
          solution: `Error scales as $1/\\sqrt{n}$, so dividing it by ${factor} needs ${factor}² = ${factor ** 2} times as many cells:
$${cells} \\times ${factor ** 2} = ${fmt(needed)}$ cells per perturbation.`,
        }
      },
    },
    {
      id: 'sequencing-cost',
      make(rng) {
        const cells = rng.pick([1e5, 1e6, 2.5e6])
        const centsPerCell = rng.pick([1, 5, 20])
        const cost = (cells * centsPerCell) / 100
        return {
          kind: 'numeric',
          prompt: `Processing and sequencing costs ${centsPerCell} cents per cell. What does a screen of ${cells.toLocaleString('en-US')} cells cost, in dollars?`,
          answer: cost,
          unit: 'dollars',
          tolerance: 0.02,
          solution: `${cells.toLocaleString('en-US')} × ${centsPerCell / 100} = ${cost.toLocaleString('en-US')} dollars. Cost scales with cells, not with the number of
genes targeted, which is why cells per perturbation is the decision that sets a screen's budget.`,
        }
      },
    },
    {
      id: 'why-crispri',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why do genome-scale Perturb-seq screens use CRISPRi (dCas9-KRAB) rather than a cutting Cas9?',
          options: [
            'A double-strand break in an essential gene kills the cell, and a dead cell has no transcriptome to read; knocking the gene down leaves the cell alive and measurable.',
            'dCas9 is more specific, so it has no off-target binding at all.',
            'Cutting Cas9 cannot be delivered by lentivirus, while dCas9 can.',
            'CRISPRi edits the DNA sequence permanently, which is needed so the perturbation is inherited.',
          ],
          correct: 0,
          solution:
            'CRISPRi turns a gene down without breaking DNA, so essential genes yield sick but living cells with readable transcriptomes. dCas9 still has off-target binding, both can be delivered by lentivirus, and CRISPRi changes no sequence at all.',
        }
      },
    },
    {
      id: 'why-transcriptome-readout',
      make() {
        return {
          kind: 'choice',
          prompt: 'What does a single-cell transcriptome readout give that a growth-based pooled screen does not?',
          options: [
            'A rich signature per perturbation instead of one fitness number, so genes with no growth effect can still be grouped by what their knockdown changes.',
            'Proof that the perturbed gene is essential in human tissue rather than in a cell line.',
            'Protein activity and localisation for every perturbed gene.',
            'A guarantee that each cell received exactly one guide RNA.',
          ],
          correct: 0,
          solution:
            'The gain is dimensionality: thousands of measured genes per cell instead of one survival number, which lets genes be clustered by signature. It says nothing about protein-level effects, about tissues, or about how many guides a cell got.',
        }
      },
    },
    {
      id: 'screen-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of a Perturb-seq experiment in order.',
          items: [
            'Synthesise a guide RNA library covering every gene of interest and clone it into lentivirus',
            'Transduce cells at a low multiplicity of infection so most get a single guide',
            'Grow or stimulate the cells for several days',
            'Capture single cells in droplets and sequence both their mRNA and their guide',
            'Group perturbations by the expression signature they produce',
          ],
          solution:
            'Library, low-multiplicity transduction, time, single-cell sequencing of mRNA plus guide, then analysis by signature similarity.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Replogle et al. (2022), "Mapping information-rich genotype-phenotype landscapes with genome-scale Perturb-seq", Cell 185:2559',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9380471/',
      detail:
        'More than 2.5 million high-quality cells with a median of over 100 cells per perturbation; K562 screen of all expressed genes (n = 9,866; 9,608 analysed) at day 8, K562 essential genes (n = 2,057) at day 6, RPE1 essential plus selected genes at day 7; dCas9-KRAB in K562 and ZIM3-KRAB in RPE1 with median knockdown 85.5% and 91.6%; 2,987/9,608 perturbations (31.1%) significant by energy distance versus 11/585 controls (1.9%); 10x Chromium 3′ v3 with direct sgRNA capture, NovaSeq 6000 and Ultima sequencing, mRNA:sgRNA libraries pooled 10:1, 5% non-targeting controls; most genes covered by a single library element carrying two sgRNAs.',
    },
    {
      title: 'Dixit et al. (2016), "Perturb-seq: dissecting molecular circuits with scalable single-cell RNA profiling of pooled genetic screens", Cell 167:1853',
      url: 'https://doi.org/10.1016/j.cell.2016.11.038',
      detail:
        'Introduced Perturb-seq, combining single-cell RNA sequencing with CRISPR perturbations; analysed 200,000 cells in immune cells and cell lines, focusing on transcription factors in the dendritic-cell response to lipopolysaccharide; identified gene targets, signatures, cell states and genetic interactions.',
    },
    {
      title: 'Wikipedia, "Perturb-seq"',
      url: 'https://en.wikipedia.org/wiki/Perturb-seq',
      detail:
        'Guide RNA tied to a barcode so each cell\'s profile is matched to its perturbation; lentiviral transduction at MOI 0.4-0.6 so most cells receive a single guide; original papers Adamson 2016 (unfolded protein response, CRISPRi), Dixit 2016, Jaitin 2016 (CRISP-seq), Datlinger 2017 (CROP-seq); genome-scale CROP-seq CRISPRi screen in Jurkat cells with a library targeting 18,595 human genes, about one million cells and 374 marker genes.',
    },
  ],
}
