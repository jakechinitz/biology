import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Elowitz, Levine, Siggia & Swain 2002, Table 1 (noise = standard deviation / mean).
 * lacI⁻ strain M22 (constitutive, high expression) and wild-type MG22 (repressed, low expression).
 */
const ELOWITZ = {
  constitutive: { intrinsic: 0.055, extrinsic: 0.054 },
  repressed: { intrinsic: 0.19, extrinsic: 0.32 },
}
/** Taniguchi et al. 2010: extrinsic noise floor, η² ≈ 0.1, reached above about 10 molecules per cell. */
const NOISE_FLOOR = 0.1

export const noise: Topic = {
  id: 'l4-noise',
  level: 4,
  unit: 'circuits',
  title: 'Noise: why identical cells differ',
  summary:
    'Molecules made and destroyed one at a time give Poisson noise, CV = 1/√n; bursts, and cell-to-cell differences in the shared machinery, add more. Cells live with it and sometimes use it.',
  prereqs: ['l4-dynamics', 'l0-counting'],
  minutes: 22,
  why: `Two bacteria with the same genes, in the same flask, can hold very different numbers of the same protein. The
reason is counting: when a gene makes a handful of messages and a few hundred proteins, chance decides how many each cell
gets. This noise limits how precisely a cell can respond, forces circuits to be designed around it, and is sometimes
exploited, as when a few dormant cells in a population survive an antibiotic that kills the rest.`,
  body: [
    {
      kind: 'text',
      md: `The rate equation $dx/dt = \\beta - \\alpha x$ treats a protein as a smooth concentration. Inside one cell it is a
**count**. Each message and each protein is made in a single discrete event and removed in another, and those events
happen at random times. In *E. coli*, average protein abundances run from about 0.1 to 10,000 copies per cell, and a gene's
messages, which last only minutes, are present at a few copies or none. At those numbers the randomness is not a small
correction.

The standard measure of variability is the **noise** $\\eta$, the coefficient of variation: standard deviation divided by
mean. Its square, $\\eta^2 = \\sigma^2/\\langle n \\rangle^2$, is convenient because independent sources of noise add in
$\\eta^2$.`,
    },
    {
      kind: 'text',
      md: `**The Poisson floor.** Suppose molecules are made at random at a constant average rate and each one decays
independently. Chop time into many short intervals; in each, a molecule is made with a small probability, and the
number present now is a sum of many independent yes/no events, each unlikely. A single yes/no event with small probability
$p$ has mean $p$ and variance $p(1-p) \\approx p$. Summing, the **variance equals the mean**:

$$\\sigma^2 = \\langle n \\rangle \\quad\\Rightarrow\\quad \\eta = \\frac{\\sigma}{\\langle n \\rangle} = \\frac{1}{\\sqrt{\\langle n \\rangle}}.$$

This is the Poisson distribution. The **Fano factor** $F = \\sigma^2/\\langle n \\rangle$ equals 1 for it, which makes $F$
a handy test: anything above 1 means extra noise.

| Mean copies | Poisson noise $1/\\sqrt{n}$ |
|---|---|
| 1 | 100% |
| 10 | 32% |
| 100 | 10% |
| 1,000 | 3.2% |
| 10,000 | 1% |`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Counting noise falls only as the square root: **a hundredfold more molecules buys a tenfold smaller spread.**
Precision is expensive, and cells pay for it in protein synthesis.`,
    },
    {
      kind: 'text',
      md: `**Bursts make it worse.** Genes switch between on and off states, and transcripts come in bursts. Golding and
colleagues (2005) counted single mRNAs in living *E. coli* and found a gene active for about 6 minutes, then silent for about
37, making about 2 transcripts per active spell. The variance in mRNA number was about **4.1 times the mean**, not 1.

A simple model explains the excess. If messages arrive in independent bursts whose sizes follow a geometric distribution
with mean $b$, and each message decays on its own, the Fano factor becomes

$$F = 1 + b.$$

Each burst is a lump of molecules that arrive and leave together, so the count swings more than independent arrivals
would allow. Golding's $F \\approx 4$ corresponds to bursts of about 3, the same order as the roughly 2 per burst they could
count directly. Proteins can inherit the bursts, since each short-lived message is translated several times before it
decays.`,
    },
    {
      kind: 'text',
      md: `**Intrinsic versus extrinsic.** Some of the variation belongs to the gene itself (when its promoter happens to fire,
which message happens to decay). Some comes from the cell: how many polymerases and ribosomes it has, how big it is, where it
is in the cell cycle. These are **intrinsic** and **extrinsic** noise. Elowitz, Levine, Siggia and Swain separated them in
2002 with a simple trick: put two identical promoters in the same *E. coli* cell, one driving cyan fluorescent protein ($c$)
and the other yellow ($y$).

Extrinsic factors move both colours together; intrinsic events hit each copy independently. So, across many cells,

$$\\eta_{int}^2 = \\frac{\\langle (c - y)^2 \\rangle}{2\\langle c \\rangle \\langle y \\rangle}, \\qquad
\\eta_{ext}^2 = \\frac{\\langle c y \\rangle - \\langle c \\rangle \\langle y \\rangle}{\\langle c \\rangle \\langle y \\rangle}, \\qquad
\\eta_{tot}^2 = \\eta_{int}^2 + \\eta_{ext}^2.$$

On a scatter plot of yellow against cyan, spread **along** the diagonal is extrinsic, spread **across** it is intrinsic.`,
    },
    {
      kind: 'text',
      md: `Their numbers:

| Strain | Intrinsic $\\eta$ | Extrinsic $\\eta$ | Total $\\eta$ |
|---|---|---|---|
| Repressor absent, high expression | 0.055 | 0.054 | 0.077 |
| Wild type, repressed, low expression | 0.19 | 0.32 | 0.37 |

At low expression the noise is five times higher. Raising transcription with an inducer lowered intrinsic noise steadily, as
counting predicts, while extrinsic noise peaked at intermediate levels. Their repressilator strain was dominated by extrinsic
noise (0.42 of a total 0.43).`,
    },
    {
      kind: 'text',
      md: `**The whole proteome.** Taniguchi, Xie and colleagues (2010) tagged about a thousand *E. coli* proteins with yellow
fluorescent protein, one per strain, and counted them with single-molecule sensitivity. Average abundances ran from 0.1 to
$10^4$ copies per cell. Below about ten copies, $\\eta^2$ fell as $1/\\langle n \\rangle$, the counting regime. Above that it
stopped improving and levelled off at $\\eta^2 \\approx 0.1$, an extrinsic floor: even an abundant protein varies by about 30%
from cell to cell. A rough summary is $\\eta^2 \\approx 1/\\langle n \\rangle + 0.1$.

In the same cells, the number of a gene's mRNAs and the number of its proteins were essentially **uncorrelated** ($r = 0.01$).
A bacterial message lives a few minutes while the protein lasts about a cell cycle, so the protein count reflects the history
of many past messages, not the one or two present now.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Poisson: $\\eta = 1/\\sqrt{n}$. Bursty *E. coli* mRNA: Fano factor **about 4**. Two-colour noise: intrinsic and
extrinsic **about 0.05 each** at high expression, **0.19 and 0.32** when repressed. Proteome-wide floor: $\\eta^2$ **about
0.1**, or **about 30%**.`,
    },
    {
      kind: 'text',
      md: `**Noise as a feature.** Variability can be useful when the future is unpredictable. A population whose members
differ is **bet hedging**: some cells are suited to conditions that have not yet arrived. The sharpest example is antibiotic
**persistence**. Balaban, Leibler and colleagues (2004) watched *E. coli* in microfluidic channels (grooves moulded in clear plastic, narrow enough to hold lines of single cells
under a microscope) and found that the rare
cells surviving an antibiotic that kills growing cells had been growing slowly or not at all *before* the drug arrived.
Persisters are not resistant mutants; the survival came from a pre-existing difference in state, not in genes. A mutation in the *hipA* gene (the high-persistence allele hipA7) raised the persister
fraction more than thousandfold, showing that the switch into dormancy is regulated.

Cells also suppress noise where precision matters. Negative autoregulation (the autoregulation topic) is one way: a protein
that overshoots shuts its own gene down. Making more molecules is another, at a price set by the square root above.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Identical" cells are genetically identical, not identical in state. Measurements that average over millions of
cells hide this: a population at half-maximal expression may be every cell half on, or half the cells fully on and half off.
Single-cell measurements are needed to tell which, and the answer often decides how a circuit works.`,
    },
    {
      kind: 'text',
      md: `Noise also sets the limit on how precisely a cell can measure its surroundings, a question taken up later in this
level, and it is the reason single-cell RNA sequencing (Level 8) shows such wide spreads in gene counts.`,
    },
  ],
  worked: {
    problem: `In a two-colour experiment, both reporters average 100 fluorescence units per cell. Across the population,
$\\langle (c - y)^2 \\rangle = 722$ and the covariance $\\langle cy \\rangle - \\langle c \\rangle\\langle y \\rangle = 1024$. Find the
intrinsic, extrinsic and total noise.`,
    steps: [
      '$\\langle c \\rangle \\langle y \\rangle = 100 \\times 100 = 10^4$.',
      'Intrinsic: $\\eta_{int}^2 = 722/(2 \\times 10^4) = 0.0361$, so $\\eta_{int} = 0.19$.',
      'Extrinsic: $\\eta_{ext}^2 = 1024/10^4 = 0.1024$, so $\\eta_{ext} = 0.32$.',
      'Total: $\\eta_{tot}^2 = 0.0361 + 0.1024 = 0.1385$, so $\\eta_{tot} = 0.37$.',
    ],
    answer: `Intrinsic 0.19, extrinsic 0.32, total 0.37: the values Elowitz and colleagues measured for the repressed wild-type
strain. Most of the spread comes from differences between cells, not from the gene's own randomness.`,
  },
  problems: [
    {
      id: 'poisson-cv',
      make(rng) {
        const n = rng.pick([4, 9, 25, 50, 200, 400, 2500])
        const eta = 1 / Math.sqrt(n)
        return {
          kind: 'numeric',
          prompt: `A protein is made and degraded at random, so its copy number is Poisson distributed with mean ${n}. What is its noise
(standard deviation divided by mean), in percent?`,
          answer: 100 * eta,
          unit: '%',
          solution: `For a Poisson distribution $\\sigma = \\sqrt{n}$, so $\\eta = 1/\\sqrt{${n}} = ${fmt(eta)}$, or ${num(100 * eta)}%.`,
        }
      },
    },
    {
      id: 'copies-for-precision',
      make(rng) {
        const pct = rng.pick([1, 2, 5, 10, 20])
        const n = 1 / (pct / 100) ** 2
        return {
          kind: 'numeric',
          prompt: `With Poisson noise alone, what mean copy number does a cell need for the cell-to-cell spread to be ${pct}% of the mean?`,
          answer: n,
          unit: 'copies',
          solution: `$\\eta = 1/\\sqrt{n}$, so $n = 1/\\eta^2 = 1/${fmt(pct / 100)}^2 =$ ${num(n)} copies. Halving the noise costs four times the molecules.`,
        }
      },
    },
    {
      id: 'two-colour',
      make(rng) {
        const mean = rng.pick([50, 100, 200, 500])
        const ei = rng.pick([0.05, 0.1, 0.15, 0.2, 0.3])
        const ee = rng.pick([0.05, 0.1, 0.2, 0.3])
        const diff2 = Math.round(2 * ei * ei * mean * mean)
        const cov = Math.round(ee * ee * mean * mean)
        const ask = rng.pick(['intrinsic', 'extrinsic', 'total'] as const)
        const etaI = Math.sqrt(diff2 / (2 * mean * mean))
        const etaE = Math.sqrt(cov / (mean * mean))
        const answer = ask === 'intrinsic' ? etaI : ask === 'extrinsic' ? etaE : Math.hypot(etaI, etaE)
        return {
          kind: 'numeric',
          prompt: `Two identical promoters drive cyan and yellow reporters in the same cells; both average ${mean} units. Across the
population $\\langle (c - y)^2 \\rangle = ${diff2}$ and $\\langle cy \\rangle - \\langle c \\rangle\\langle y \\rangle = ${cov}$. What is the ${ask} noise
$\\eta_{${ask === 'intrinsic' ? 'int' : ask === 'extrinsic' ? 'ext' : 'tot'}}$?`,
          answer,
          solution: `$\\langle c \\rangle\\langle y \\rangle = ${mean * mean}$. $\\eta_{int}^2 = ${diff2}/(2 \\times ${mean * mean}) = ${fmt(etaI * etaI)}$, so $\\eta_{int} = ${fmt(etaI)}$.
$\\eta_{ext}^2 = ${cov}/${mean * mean} = ${fmt(etaE * etaE)}$, so $\\eta_{ext} = ${fmt(etaE)}$. Total: $\\sqrt{${fmt(etaI * etaI)} + ${fmt(etaE * etaE)}} = ${fmt(Math.hypot(etaI, etaE))}$.
The ${ask} noise is ${num(answer)}.`,
          hint: 'Intrinsic noise comes from the difference between the two colours, extrinsic from their covariance.',
        }
      },
    },
    {
      id: 'burst-noise',
      make(rng) {
        const mean = rng.pick([2, 5, 10, 20, 50])
        const b = rng.pick([1, 2, 3, 5, 10])
        const eta = Math.sqrt((1 + b) / mean)
        return {
          kind: 'numeric',
          prompt: `An mRNA is made in independent bursts of average size ${b} (geometrically distributed) and averages ${mean} copies per cell.
Using Fano factor $F = 1 + b$, what is its noise $\\sigma/\\langle n \\rangle$?`,
          answer: eta,
          solution: `$\\sigma^2 = F\\langle n \\rangle = ${1 + b} \\times ${mean} = ${(1 + b) * mean}$, so $\\sigma = ${fmt(Math.sqrt((1 + b) * mean))}$ and $\\eta = ${fmt(Math.sqrt((1 + b) * mean))}/${mean} =$ ${num(eta)}.
Without bursts it would be $1/\\sqrt{${mean}} = ${fmt(1 / Math.sqrt(mean))}$: bursting multiplies the noise by $\\sqrt{${1 + b}}$.`,
        }
      },
    },
    {
      id: 'noise-floor',
      make(rng) {
        const n = rng.pick([0.5, 2, 5, 10, 30, 100, 1000])
        const eta2 = 1 / n + NOISE_FLOOR
        return {
          kind: 'numeric',
          prompt: `Model *E. coli* protein noise as $\\eta^2 \\approx 1/\\langle n \\rangle + 0.1$ (counting plus an extrinsic floor). For a protein
averaging ${n} copies per cell, what is the noise $\\eta$?`,
          answer: Math.sqrt(eta2),
          solution: `$\\eta^2 = 1/${n} + 0.1 = ${fmt(1 / n)} + 0.1 = ${fmt(eta2)}$, so $\\eta =$ ${num(Math.sqrt(eta2))}.
${n >= 10 ? 'Above about ten copies the extrinsic floor dominates; more molecules barely help.' : 'At this abundance counting noise dominates.'}`,
        }
      },
    },
    {
      id: 'total-from-parts',
      make(rng) {
        const which = rng.pick(['constitutive', 'repressed'] as const)
        const { intrinsic, extrinsic } = ELOWITZ[which]
        const total = Math.hypot(intrinsic, extrinsic)
        return {
          kind: 'numeric',
          prompt: `In Elowitz and colleagues' ${which === 'constitutive' ? 'high-expression strain (no repressor)' : 'repressed wild-type strain'},
intrinsic noise was ${intrinsic} and extrinsic noise ${extrinsic}. What was the total noise?`,
          answer: total,
          solution: `Noise adds in squares: $\\eta_{tot} = \\sqrt{${intrinsic}^2 + ${extrinsic}^2} = \\sqrt{${fmt(intrinsic ** 2)} + ${fmt(extrinsic ** 2)}} \\approx$ ${num(total)}.
Note the total is less than the sum ${fmt(intrinsic + extrinsic)}.`,
        }
      },
    },
    {
      id: 'scatter',
      make() {
        return {
          kind: 'choice',
          prompt: 'In a two-colour experiment, cells fall in a long thin cloud stretched along the diagonal of the yellow-versus-cyan plot. What does that mean?',
          options: [
            'Extrinsic noise dominates: cells differ in shared factors that move both reporters together.',
            'Intrinsic noise dominates: each gene copy fires independently of the other.',
            'There is no noise: both reporters are expressed at exactly the same level in every cell.',
            'The two promoters are not identical, so one is always stronger than the other.',
          ],
          correct: 0,
          solution: 'Spread along the diagonal means $c$ and $y$ rise and fall together, the signature of extrinsic noise. Independent (intrinsic) noise would spread the cloud across the diagonal.',
        }
      },
    },
    {
      id: 'mrna-protein',
      make() {
        return {
          kind: 'choice',
          prompt: 'Taniguchi and colleagues found that in single *E. coli* cells, the number of a gene\'s mRNAs and the number of its proteins are almost uncorrelated. Why?',
          options: [
            'The mRNA lives a few minutes but the protein about a cell cycle, so the protein count reflects many past messages, not the current one.',
            'Most proteins are made from mRNAs of other genes, so the counts are unrelated.',
            'Ribosomes translate mRNAs at random, so the number of messages has no effect on protein output.',
            'Proteins are imported from neighbouring cells, so their number does not depend on the cell\'s own mRNA.',
          ],
          correct: 0,
          solution: 'Mismatched lifetimes: a snapshot of mRNA shows the last few minutes; a snapshot of protein integrates over a generation. Averaged over many cells the two are related; in one cell at one moment they need not be.',
        }
      },
    },
    {
      id: 'persisters',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain how cell-to-cell variability can help a clonal bacterial population survive an antibiotic, using persisters as the example.',
          modelAnswer: `In any population a few cells switch, apparently at random, into a slow-growing or dormant state before any drug
arrives. Many antibiotics kill only growing cells, so these dormant cells survive and later regrow the population;
their descendants are as sensitive as before, so this is variability, not resistance. Spreading phenotypes is a bet hedge:
the population pays a small growth cost to insure against an unpredictable catastrophe.`,
          rubric: [
            'Says a small fraction of cells is slow-growing or dormant before exposure',
            'Says the antibiotic kills growing cells, so the dormant ones survive',
            'Distinguishes persistence from genetic resistance (offspring still sensitive)',
            'Frames it as bet hedging against an unpredictable environment',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Elowitz, Levine, Siggia & Swain, "Stochastic gene expression in a single cell", Science 297:1183 (2002)',
      url: 'https://www.math.pku.edu.cn/teachers/litj/notes/stoch_topics2015/Science_Elowitz.pdf',
      detail:
        'CFP/YFP two-reporter method; η_int² + η_ext² = η_tot²; Table 1: lacI⁻ M22 intrinsic 0.055, extrinsic 0.054, total 0.077; wild-type MG22 0.19, 0.32, 0.37; repressilator strain 0.12, 0.42, 0.43; intrinsic noise falls with transcription, extrinsic peaks at intermediate rates.',
    },
    {
      title: 'BioNumbers BNID 107859: noise measurements in selected strains (Elowitz et al. 2002, Table 1)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=107859',
      detail: 'Relationship η_int² + η_ext² = η_tot².',
    },
    {
      title: 'Golding, Paulsson, Zawilski & Cox, "Real-time kinetics of gene activity in individual bacteria", Cell 123:1025 (2005)',
      url: 'https://www.rpgroup.caltech.edu/mpi-pboc/2024/papers/Golding2005.pdf',
      detail: 'Mean off time ≈ 37 min, on time ≈ 6 min; 1 transcript per 2.5 min while on; mean burst ≈ 2.2 transcripts; variance/mean = 4.1 ± 0.5, about four times the Poisson value.',
    },
    {
      title: 'Taniguchi et al., "Quantifying E. coli proteome and transcriptome with single-molecule sensitivity in single cells", Science 329:533 (2010)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2922915',
      detail:
        '1,018 YFP-fusion strains; average abundances 0.1 to 10⁴ molecules per cell; below ten molecules η² ∝ 1/mean; above, plateau of ≈ 0.1 attributed to extrinsic noise; single-cell mRNA and protein uncorrelated (r = 0.01 ± 0.03).',
    },
    {
      title: 'Balaban, Merrin, Chait, Kowalik & Leibler, "Bacterial persistence as a phenotypic switch", Science 305:1622 (2004)',
      url: 'https://perso.crans.org/frenoy/compbiol/articles/Balaban2004.pdf',
      detail:
        'Persistence linked to pre-existing heterogeneity; type I (hipA7) persisters non-growing before antibiotic, type II grow an order of magnitude slower; wild-type persister fraction more than three orders of magnitude smaller than in hipA7.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do RNAs and proteins degrade?"',
      url: 'https://book.bionumbers.org/how-fast-do-rnas-and-proteins-degrade/',
      detail: 'E. coli mRNA lifetimes mostly 3-8 min (median ≈ 5 min); fast-growth cell cycle ≈ 30 min; only 2-7% of the bacterial proteome actively degraded, so most proteins are removed by dilution over a cell cycle.',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'General reference: cell-to-cell variability in gene circuits' },
  ],
}
