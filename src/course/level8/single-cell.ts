import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** mRNA molecules in a typical mammalian cell (Milo & Phillips, Cell Biology by the Numbers: about 200,000). */
const MRNA_PER_MAMMALIAN_CELL = 200000
/** Cells in an adult human body, from the census used in the cell-fate topic: about 3.7 × 10¹³. */
const CELLS_IN_BODY = 3.7e13

/** Fraction of occupied droplets that hold more than one cell, for Poisson loading with mean λ. */
function multipletFraction(lambda: number): number {
  const pAtLeastOne = 1 - Math.exp(-lambda)
  const pExactlyOne = lambda * Math.exp(-lambda)
  return (pAtLeastOne - pExactlyOne) / pAtLeastOne
}

export const singleCell: Topic = {
  id: 'l8-single-cell',
  level: 8,
  unit: 'reading',
  title: 'Single-cell RNA sequencing',
  summary:
    'Barcode every cell in its own droplet and the sequencer reports each cell separately: thousands of genes per cell, mostly zeros, which is sampling noise rather than biology, and tens of millions of cells now sit in public atlases.',
  prereqs: ['l8-sequencing', 'l4-cell-fate'],
  minutes: 22,
  why: `A tissue sample contains messages from a particular gene. Are all cells making a little, or are a few
making a lot? That distinction is invisible in the average and central to identifying cell types.`,
  body: [
    {
      kind: 'text',
      md: `Start with the problem of scale. A typical mammalian cell holds on the order of 200,000 messenger RNA
molecules in total, spread over the ten-odd thousand genes it is expressing. That is a very small sample of material.
Weighed as RNA it is a few picograms (a picogram is $10^{-12}$ g), and the amount from any one gene may be a handful of
molecules.

So the central difficulty of single-cell measurement is not the sequencing. It is keeping track of which molecule came
from which cell while turning picograms into something a machine can read, which means amplification, which means
mixing everything together. The answer is to label every molecule with its cell of origin *before* mixing.`,
    },
    {
      kind: 'check',
      prompt: `Change how the messages are shared between cells. Which measurement would let you distinguish these
tissues if their totals match?`,
      figure: 'counts',
      explanation: `The pooled measurement loses the cell of origin. A separate count for each cell reveals whether the
messages are spread evenly or concentrated in a few cells. With real data, a zero count can also mean a
message went undetected.`,
    },
    {
      kind: 'text',
      md: `**Droplets and barcodes.** The commonest method, described in detail by Zheng and colleagues in 2017, works like
this.

1. Dissociate the tissue into a suspension of single cells.
2. In a **microfluidic chip**, a slab with channels a few tens of micrometres wide etched into it, meet a stream of
   cells with a stream of gel beads in oil, so that droplets form, each
   containing (ideally) one cell and one bead. Each bead carries millions of copies of a DNA primer bearing a **cell
   barcode**: a 14-base sequence, drawn from about 750,000 designed sequences, that is the same on every primer of that
   bead and different on every other bead.
3. Burst the cells inside the droplets. The primers capture mRNA (they end in a stretch of T's, which pairs with the
   tail of A's that every mRNA carries) and **reverse transcriptase**, the enzyme that copies RNA into DNA, makes a DNA
   copy, stamping the cell barcode onto every one.
4. Break the emulsion (the suspension of droplets in oil) and treat the whole mixture as one sample: amplify it,
   sequence it.

Every read now carries the identity of its cell in its own sequence, so a single sequencing run of tens of billions of
reads can be split back out into thousands of separate cells computationally.`,
    },
    {
      kind: 'text',
      md: `**Unique molecular identifiers.** Amplification destroys quantity: a molecule copied a millionfold looks like
a million molecules. The fix is a second barcode, a **unique molecular identifier** (UMI), which is 10 random bases on
each primer, so every *molecule* captured gets its own tag as well as its cell's tag. Reads that share a cell barcode,
a gene and a UMI are copies of one original molecule and are counted once.

Ten random bases give $4^{10} = 1{,}048{,}576$ possible tags, against at most a few thousand molecules captured per
gene per cell, so collisions (two different molecules drawing the same tag) are rare. The quantity a single-cell
experiment reports is therefore a count of UMIs per gene per cell, not a count of reads.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Two barcodes, two jobs. The **cell barcode** says which cell a molecule came from, and it is the same for
every molecule in that droplet. The **UMI** says which molecule it was, and it is different for every molecule in that
droplet. Together they turn one pooled sequencing library back into a table of cells by genes.`,
    },
    {
      kind: 'text',
      md: `**The loading trade-off is a Poisson problem.** Droplets are made far faster than cells arrive, so cells
land in droplets at random. If the mean number of cells per droplet is $\\lambda$, then Poisson statistics (Level 0)
give the probabilities of a droplet holding 0, 1 or more cells:

$$P(k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$$

Load heavily and you capture more cells but more droplets hold two, producing a **doublet**: one barcode, two cells,
reported as a single cell with a nonsensical mixed identity. Load lightly and doublets are rare but most droplets are
empty and most cells are wasted. The fraction of *occupied* droplets holding more than one cell is

$$\\frac{P(\\geq 2)}{P(\\geq 1)} = \\frac{1 - e^{-\\lambda} - \\lambda e^{-\\lambda}}{1 - e^{-\\lambda}} \\approx \\frac{\\lambda}{2}$$

for small $\\lambda$, so the doublet rate rises roughly in proportion to how many cells you recover. Zheng and
colleagues measured about 1.6% multiplets in a run mixing human and mouse cells (where a mixed barcode is obvious) and
estimated about 9% in runs recovering about 9,000 cells per channel. About half of the cells loaded are recovered.`,
    },
    {
      kind: 'text',
      md: `**What you actually get, and what the zeros mean.** Capture is inefficient: of the roughly 200,000 mRNA
molecules in a cell, something like 10% end up as counted UMIs. In the 2017 study, cell lines sequenced at about
100,000 reads per cell gave a median of about 4,500 genes and 27,000 UMIs per cell; 68,000 peripheral blood cells
sequenced at about 20,000 reads per cell gave a median of about 525 genes and 1,300 UMIs.

Most of the matrix is therefore zero, and the zeros are usually called **dropouts**. The word invites a wrong picture,
as if the measurement had failed. For most genes it is simply sampling. If a cell holds $n$ copies of a gene's mRNA and
each is captured with probability $p$, the chance of seeing none is

$$P(0) = (1-p)^n$$

At $p = 0.1$, a gene present in 10 copies is missed 35% of the time, and one present in a single copy is missed 90% of
the time. Nothing is broken: you counted a handful of molecules and got a handful of molecules. The practical
consequence is that single-cell data is informative about cell *populations* and about well-expressed genes, and close
to silent about whether one particular low-expressed gene is on in one particular cell.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Dissociation is not a neutral step. Grinding a tissue kills fragile cells preferentially, so the proportions
in a single-cell dataset are not the proportions in the tissue; it also triggers stress-response genes within minutes,
which then appear as a "cell state". Nuclei can be sequenced instead of whole cells to reduce this, at the cost of
losing the cytoplasmic RNA. And everything about where the cell was is gone, which is the subject of the next topic.`,
    },
    {
      kind: 'text',
      md: `**From a matrix to cell types.** The result is a table of perhaps 20,000 genes by 10,000 cells. Making sense
of it is a geometry problem: each cell is a point in a space with one axis per gene, which is exactly the space the
cell-fate topic used for Waddington's landscape.

The standard route has three steps.

- **Normalise**, because cells differ in how much RNA was captured, then take logarithms, because expression spans
  orders of magnitude.
- **Reduce dimensions linearly** with principal component analysis (PCA), which finds the directions of greatest
  variation and keeps the first few dozen. This throws away most of the noise, since noise is spread over all axes and
  real biological variation is concentrated in a few.
- **Cluster** the cells in that reduced space, and **project to two dimensions** for display with a non-linear method
  such as UMAP or t-SNE. Then name the clusters by the genes they express: the **marker genes**, genes switched on in one
  cell type and not its neighbours, by which cell types were identified long before sequencing.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A UMAP plot is a picture, not a measurement. Non-linear projections are built to preserve which points are
near which, and they do not preserve distances, areas or the gaps between clusters. Two clusters drawn far apart are
not more different than two drawn close together, and a long thin shape is not evidence of a trajectory. Any claim
about how different two cell populations are must come from the high-dimensional data, not from the layout of the
plot.`,
    },
    {
      kind: 'text',
      md: `**Atlases.** Because the method is cheap per cell and the output is standardised, the obvious project is to
do it for everything. The Human Cell Atlas, founded in 2016, had mapped about 62 million cells from around 9,100 donors
across 444 publications as of its November 2024 figures, with more than 3,600 members in 102 countries. Its stated
target is to catalogue the cell types of a body of roughly 37 trillion cells, so as a fraction of the body the atlas
is still minute; as a sample of cell types it is already changing the definitions.

This is where the cell-fate topic's question comes back quantitatively. Clustering tens of millions of cells does not
return a few hundred clean types. It returns types that split into subtypes as resolution improves, and continua where
the discrete picture fails. The attractor picture survives, but which valleys count as separate is partly a decision
about resolution rather than a fact to be read off.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `About **200,000** mRNA molecules per mammalian cell; roughly **10%** captured. Cell barcode **14 bases**
from about **750,000** designed sequences; UMI **10 random bases** ($4^{10} \\approx 10^{6}$ tags). Median per cell:
about **4,500 genes** at 100,000 reads, about **525 genes** at 20,000 reads. Doublets rise with recovery: about
**1.6%** in a species-mixing test, about **9%** at 9,000 cells per channel. Atlas scale: about **62 million** cells
(November 2024).`,
    },
  ],
  worked: {
    problem: `You want to study a cell type that makes up 0.5% of a tissue, and you need at least 100 of them to say
anything about their expression. Droplets are loaded so that 8% of cells recovered are doublets, which you will have to
discard. How many cells must you recover? And if you sequence each to 25,000 reads, how much sequencing is that?`,
    steps: [
      'Usable (non-doublet) cells must number $100 / 0.005 = 20{,}000$.',
      'Only 92% of recovered cells are usable, so recover $20{,}000 / 0.92 \\approx 21{,}700$ cells.',
      'Reads: $21{,}700 \\times 25{,}000 = 5.4 \\times 10^{8}$ reads, about 540 million.',
      'That is a few per cent of one large flow cell, so the cost is dominated by the library preparation rather than by the sequencing.',
    ],
    answer: `About 21,700 cells recovered and roughly 540 million reads. Note what sets the scale: not the gene of
interest but the *rarity* of the cell type, which is the usual reason single-cell experiments get big.`,
  },
  problems: [
    {
      id: 'doublet-rate',
      make(rng) {
        const lambda = rng.pick([0.02, 0.05, 0.1, 0.15, 0.2])
        const answer = multipletFraction(lambda) * 100
        return {
          kind: 'numeric',
          prompt: `Cells enter droplets at random with a mean of ${lambda} cells per droplet. Of the droplets that contain at
least one cell, what percentage contain more than one?`,
          answer,
          unit: '%',
          tolerance: 0.06,
          solution: `$P(\\geq 1) = 1 - e^{-${lambda}} =$ ${num(1 - Math.exp(-lambda))} and
$P(1) = ${lambda}e^{-${lambda}} =$ ${num(lambda * Math.exp(-lambda))}. The multiplet share of occupied droplets is their
difference divided by $P(\\geq 1)$: $(${fmt(1 - Math.exp(-lambda))} - ${fmt(lambda * Math.exp(-lambda))}) / ${fmt(1 - Math.exp(-lambda))} =$
${num(answer / 100)}, i.e. ${num(answer)}%. For small $\\lambda$ this is close to $\\lambda/2 =$ ${num((lambda / 2) * 100)}%.`,
          hint: 'Work with the Poisson probabilities of 0, 1 and "at least one" cells per droplet.',
        }
      },
    },
    {
      id: 'dropout-probability',
      make(rng) {
        const copies = rng.pick([1, 2, 5, 10, 20, 50])
        const capture = rng.pick([0.05, 0.1, 0.2, 0.3])
        const answer = (1 - capture) ** copies * 100
        return {
          kind: 'numeric',
          prompt: `A cell contains ${copies} ${copies === 1 ? 'molecule' : 'molecules'} of a particular mRNA, and each molecule
is captured and counted with probability ${capture}. What is the percentage chance that this gene is recorded as zero in
that cell?`,
          answer,
          unit: '%',
          solution: `$P(0) = (1 - p)^n = ${1 - capture}^{${copies}} =$ ${num((1 - capture) ** copies)}, i.e. ${num(answer)}%.`,
          hint: 'Every molecule must independently fail to be captured.',
        }
      },
    },
    {
      id: 'cells-for-rare-type',
      make(rng) {
        const freq = rng.pick([0.1, 0.05, 0.01, 0.005, 0.001])
        const confidence = rng.pick([0.95, 0.99])
        const answer = Math.log(1 - confidence) / Math.log(1 - freq)
        return {
          kind: 'numeric',
          prompt: `A cell type makes up ${freq * 100}% of a tissue. How many cells must be profiled for a
${confidence * 100}% chance of capturing at least one of them?`,
          answer,
          unit: 'cells',
          tolerance: 0.06,
          solution: `The chance of missing it in $N$ cells is $(1 - ${freq})^N$, and we want that below
${fmt(1 - confidence)}: $N = \\ln(${fmt(1 - confidence)}) / \\ln(${1 - freq}) \\approx$ ${num(answer)} cells.`,
          hint: 'Set the probability of missing it every time below your tolerance, then take logarithms.',
        }
      },
    },
    {
      id: 'reads-needed',
      make(rng) {
        const cells = rng.pick([5000, 10000, 20000, 68000])
        const readsPerCell = rng.pick([20000, 25000, 50000, 100000])
        const answer = cells * readsPerCell
        return {
          kind: 'numeric',
          prompt: `An experiment profiles ${num(cells)} cells at ${num(readsPerCell)} reads per cell. How many sequencing reads
is that in total?`,
          answer,
          unit: 'reads',
          solution: `${num(cells)} $\\times$ ${num(readsPerCell)} $=$ ${num(answer)} reads. A large flow cell yields tens of
billions, so one run holds many such experiments.`,
        }
      },
    },
    {
      id: 'umi-collisions',
      make(rng) {
        const umiLen = rng.pick([6, 8, 10, 12])
        const molecules = rng.pick([100, 1000, 5000])
        const space = 4 ** umiLen
        const answer = (molecules * (molecules - 1)) / (2 * space)
        return {
          kind: 'numeric',
          prompt: `A unique molecular identifier is ${umiLen} random bases long, so there are $4^{${umiLen}} =$
${num(space)} possible tags. If ${num(molecules)} molecules of one gene in one cell are each given a random tag, how many
pairs of molecules are expected to share a tag? (Count pairs: there are $m(m-1)/2$ of them, each colliding with
probability $1/4^{${umiLen}}$.)`,
          answer,
          unit: 'colliding pairs',
          solution: `Pairs: $${fmt(molecules)} \\times ${fmt(molecules - 1)} / 2 =$ ${num((molecules * (molecules - 1)) / 2)}.
Each pair collides with probability $1 / ${fmt(space)}$, so the expected number of colliding pairs is ${num(answer)}.
Collisions make a count an *under*-estimate, and they matter only when the number of molecules approaches the square root
of the tag space, which is ${num(Math.sqrt(space))} here.`,
          hint: 'This is the birthday problem with $4^L$ days.',
        }
      },
    },
    {
      id: 'captured-molecules',
      make(rng) {
        const capture = rng.pick([0.05, 0.1, 0.15, 0.2])
        const answer = MRNA_PER_MAMMALIAN_CELL * capture
        return {
          kind: 'numeric',
          prompt: `A mammalian cell holds about ${num(MRNA_PER_MAMMALIAN_CELL)} mRNA molecules. If ${capture * 100}% of them are
captured and counted, how many UMIs would be recorded for that cell?`,
          answer,
          unit: 'UMIs',
          solution: `${num(MRNA_PER_MAMMALIAN_CELL)} $\\times$ ${capture} $=$ ${num(answer)} UMIs. Measured medians run from
about 1,300 UMIs per cell at shallow sequencing to about 27,000 at deep sequencing, so the capture efficiency and the
sequencing depth both bite.`,
        }
      },
    },
    {
      id: 'atlas-fraction',
      make(rng) {
        const cells = rng.pick([62e6, 100e6, 1e9])
        const answer = (cells / CELLS_IN_BODY) * 100
        return {
          kind: 'numeric',
          prompt: `An atlas contains ${num(cells)} profiled cells. Taking an adult human body as
${num(CELLS_IN_BODY)} cells, what percentage of one body's cells is that?`,
          answer,
          unit: '%',
          solution: `${num(cells)} / ${num(CELLS_IN_BODY)} $=$ ${num(cells / CELLS_IN_BODY)}, i.e. ${num(answer)}%. Atlases work
because cell *types* are vastly fewer than cells, not because the sampling is dense.`,
        }
      },
    },
    {
      id: 'zero-meaning',
      make() {
        return {
          kind: 'choice',
          prompt:
            'A single-cell dataset records zero counts for a particular gene in 70% of cells of one type. What is the most defensible interpretation?',
          options: [
            'The gene is expressed at a low level, and with only about 10% of a cell\'s mRNA captured, a few copies per cell will often be counted as none; the zeros are mostly sampling, so the population average is informative and the per-cell call is not.',
            'The gene is switched off in 70% of those cells, which means the cell type contains two distinct states.',
            'The measurement failed for those cells and they should be removed from the dataset.',
            'The gene is not expressed in this cell type at all, and the 30% of non-zero counts are sequencing errors.',
          ],
          correct: 0,
          solution: `With capture probability $p$ around 0.1, a gene present in 10 copies gives $(0.9)^{10} = 35\\%$ zeros and one
present in 3 copies gives 73%. Distinguishing real bimodality from sampling needs either deeper capture or many cells, not a
reinterpretation of the zeros.`,
        }
      },
    },
    {
      id: 'umap-caution',
      make() {
        return {
          kind: 'choice',
          prompt:
            'On a UMAP plot of 10,000 cells, cluster A sits far from cluster B and close to cluster C. What can you conclude?',
          options: [
            'Almost nothing about relative similarity: UMAP preserves which cells are near which locally but not distances or the sizes of the gaps between clusters, so comparisons must be made in the high-dimensional data.',
            'That A is transcriptionally more similar to C than to B, since the projection minimises distortion of distances.',
            'That A and C share a developmental lineage, because UMAP arranges clusters along trajectories.',
            'That A and B are different cell types while A and C are states of one type, because separated clusters are types.',
          ],
          correct: 0,
          solution: `Non-linear embeddings optimise local neighbourhoods. Global geometry, including between-cluster distances
and cluster areas, is not meaningful and changes with the method's parameters.`,
        }
      },
    },
    {
      id: 'method-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of a droplet single-cell RNA-sequencing experiment in order.',
          items: [
            'Dissociate the tissue into a suspension of single cells',
            'Co-encapsulate cells and barcoded gel beads in droplets, aiming at one cell per droplet',
            'Lyse the cells inside the droplets and reverse-transcribe their mRNA, stamping each copy with the bead\'s cell barcode and a molecule-specific UMI',
            'Break the emulsion, amplify the pooled library and sequence it',
            'Split the reads by cell barcode, collapse duplicate UMIs, and build the gene-by-cell count matrix',
            'Normalise, reduce dimensions, cluster, and name the clusters by their marker genes',
          ],
          solution:
            'Everything before "break the emulsion" has to happen while the cells are still separated; everything after is bookkeeping and statistics.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Zheng et al. (2017), "Massively parallel digital transcriptional profiling of single cells", Nature Communications 8:14049',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5241818/',
      detail:
        'About 250,000 single cells across 29 samples; cell capture efficiency about 50%; multiplet rate about 1.6% in a human/mouse mix and about 9% estimated for PBMC runs of about 9,000 cells per channel, rising roughly linearly with recovered cells; 14 bp cell barcode from about 750,000 designed sequences; 10 bp UMI; anchored 30 bp oligo-dT priming; cell lines at about 100,000 reads per cell gave about 4,500 genes and 27,000 UMIs per cell; 68,000 PBMCs at about 20,000 reads per cell gave about 525 genes and 1,300 UMIs.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many mRNAs are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-mrnas-are-in-a-cell/',
      detail:
        'Mammalian cells about 200,000 mRNA per cell (estimate 10⁵-10⁶ for a 3000 µm³ cell); budding yeast 20,000-60,000; E. coli about 8,000 in rich medium and 3,000 in minimal medium, roughly one copy per gene.',
    },
    {
      title: 'Wikipedia, "Single-cell sequencing"',
      url: 'https://en.wikipedia.org/wiki/Single-cell_sequencing',
      detail:
        'Droplet platforms capture 500-20,000 cells per sample with up to 65% cell recovery and final detection of only about 10% of mRNA; libraries usually sequenced to about 1,000,000 reads, with most genes detected by 500,000; UMIs as molecular barcodes; method timeline (Tang 2009; Drop-seq 2015; CITE-seq 2017).',
    },
    {
      title: 'Wikipedia, "Human Cell Atlas"',
      url: 'https://en.wikipedia.org/wiki/Human_Cell_Atlas',
      detail:
        'As of November 2024: about 62 million cells from around 9,100 donors on the HCA Data Portal, 444 journal publications, more than 3,600 members in 102 countries, 18 Biological Networks; founded 2016; the body estimated at 37 trillion cells; a collection of more than 45 studies released November 2024 described by Nature as a significant step towards a first draft atlas.',
    },
    {
      title: 'McInnes, Healy & Melville (2018), "UMAP: Uniform Manifold Approximation and Projection for Dimension Reduction"',
      url: 'https://arxiv.org/abs/1802.03426',
      detail: 'The projection method used for single-cell visualisation; optimises local neighbourhood structure, not global distances.',
    },
  ],
}
