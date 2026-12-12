import { fmt, num } from '../answers'
import type { Topic } from '../types'

export const geneRegulation: Topic = {
  id: 'l4-gene-regulation',
  level: 4,
  unit: 'genes',
  title: 'Turning genes on and off',
  summary:
    'Transcription factors bind short DNA sites near promoters; how often a site is occupied sets how often the gene is read. About 300 such proteins run E. coli and about 1600 run a human cell.',
  prereqs: ['l1-transcription', 'l1-binding'],
  minutes: 18,
  why: `Every cell carries its whole genome but reads only part of it, and which part changes with food, stress, signals
and cell type. The proteins that make those choices work by the binding physics of Level 1: a site on DNA is occupied
some fraction of the time, and that fraction sets the rate of transcription. Every circuit in this level, from the lac
operon to toggle switches and clocks, is built from this one step.`,
  body: [
    {
      kind: 'text',
      md: `A **transcription factor** (TF) is a protein that binds a specific short DNA sequence near a gene and changes how
often RNA polymerase starts transcribing it. It changes the *initiation rate* from Level 1, not the elongation speed. TFs
come in two kinds:

- A **repressor** binds a site called an **operator** that overlaps the promoter, so the polymerase and the repressor
  cannot both sit there. While the repressor is bound, the gene is silent.
- An **activator** binds next to the promoter and touches the polymerase, adding a favourable contact that makes the
  polymerase more likely to bind and start. While the activator is bound, the gene is read more often.

The same protein can be both, depending on where its site lies relative to the promoter.`,
    },
    {
      kind: 'text',
      md: `**How many?** *E. coli* has about 300 kinds of TF (a genome-based count of 268), roughly 6% of its genes. The
most careful census of human TFs lists 1639. At the other extreme, two
bacteria with stripped-down genomes get by with about 4: *Mycoplasma pneumoniae*, a parasite of human airways, and
*Buchnera*, which lives only inside the cells of aphids.

The copy numbers are small. A bacterial TF typically has 1 to 1000 copies per cell; in *E. coli*, where one molecule
per cell is a concentration of about 1 nM, that is the nanomolar range. Mammalian cells hold $10^3$ to $10^6$ copies of
each TF (p53, a factor that halts the division of cells with damaged DNA, has about 100,000 copies, around 100 nM).`,
    },
    {
      kind: 'text',
      md: `**Signals reach genes by changing TFs.** A TF is usually an **allosteric** protein: one whose shape, and so its
grip on DNA, is switched by something binding elsewhere on it. A small molecule, a phosphate group or a partner protein shifts it between a form that binds its DNA site well and a form that binds poorly.
So the chain of command is

$$\\text{signal} \\;\\to\\; \\text{active TF} \\;\\to\\; \\text{site occupancy} \\;\\to\\; \\text{transcription rate} \\;\\to\\; \\text{protein}.$$

The first steps are fast (Level 1: weak binding equilibrates within milliseconds), the last is slow (proteins accumulate over
their lifetimes), and the rest of this level is about what that chain can compute.`,
    },
    {
      kind: 'text',
      md: `**Occupancy sets the rate.** Take the simplest case: one repressor site, and transcription only when it is empty.
The repressor binds with dissociation constant $K_d$ and is present at free concentration $[R]$. From Level 1, the site
is empty with probability $1 - [R]/([R] + K_d) = 1/(1 + [R]/K_d)$, so the rate is

$$\\text{rate} = r_{max}\\,\\frac{1}{1 + [R]/K_d}.$$

Biologists report this as the **fold-change**: expression with the repressor divided by expression without it,

$$\\text{fold-change} = \\frac{1}{1 + [R]/K_d}.$$

Ten free repressors per *E. coli* cell (about 10 nM) acting on a site with $K_d = 0.1$ nM give a fold-change of $1/101$:
the gene is turned down about a hundredfold.`,
    },
    {
      kind: 'text',
      md: `**An activator** works the other way round. Suppose the promoter fires at a basal rate $r_0$ when the activator
site is empty and $f$ times faster when it is filled. With activator at concentration $[A]$ and dissociation constant
$K_A$, the site is filled a fraction $p_A = [A]/([A] + K_A)$ of the time, and

$$\\frac{\\text{rate}}{r_0} = (1 - p_A) + f\\,p_A = \\frac{1 + f\\,[A]/K_A}{1 + [A]/K_A}.$$

At low $[A]$ this is 1 (basal); at high $[A]$ it approaches $f$; halfway between, $[A] = K_A$. The number $f$ measures
how hard the activator pulls on the polymerase.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Gene regulation is binding. A TF's concentration relative to its $K_d$ sets the occupancy of its site, and the
occupancy sets the initiation rate. TF concentrations in cells are often close to their $K_d$ values for DNA, which keeps
genes in the range where a modest change in TF activity makes a large change in output.`,
    },
    {
      kind: 'text',
      md: `**Eukaryotes add distance and committees.** In animal cells, TFs bind not only near the promoter but at
**enhancers**: stretches of 50-1500 bp (bp, base pairs, the rungs of the DNA ladder) that can sit up to 1 Mb away, upstream or downstream, even inside other genes.
The human genome holds hundreds of thousands of them, and each cell type uses its own subset. The DNA loops so that an
enhancer touches its promoter, and a large complex called **Mediator** (about 26 proteins) passes the signal from the
enhancer-bound TFs to RNA polymerase II.

Because an enhancer usually carries sites for several TFs, a gene can respond to a *combination* of inputs. That is
how about 1600 TFs can specify many different cell types: by committees, not by one master switch per gene. Chromatin
(Level 4, Memory and fate) adds another layer, deciding whether a site can be reached at all.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The $[R]$ in the fold-change formula is the *free* repressor able to reach the site, not the total. Most TF copies
are stuck to the millions of non-specific sites on the rest of the genome: about 90% of the lac repressor in *E. coli* is
bound to DNA at any moment. The lac operon topic counts those non-specific sites explicitly, and the agreement with
experiment is remarkable.`,
    },
  ],
  worked: {
    problem: `An *E. coli* repressor binds its operator with $K_d = 0.5$ nM. Treat each copy per cell as 1 nM of free
repressor. How many copies does the cell need to repress the gene 50-fold? An activator on a different gene has
$K_A = 20$ nM and $f = 30$; what is that gene's expression relative to basal at 40 nM activator?`,
    steps: [
      'Repression: fold-change $= 1/(1 + [R]/K_d) = 1/50$ requires $[R]/K_d = 49$.',
      '$[R] = 49 \\times 0.5 = 24.5$ nM, so about 25 copies per cell.',
      'Activation: $[A]/K_A = 40/20 = 2$, so $p_A = 2/3$.',
      'Relative rate $= (1 + 30 \\times 2)/(1 + 2) = 61/3 \\approx 20$.',
    ],
    answer: `About 25 repressor copies give 50-fold repression, and the activated gene runs about 20 times its basal rate.
Both use the same occupancy formula; the only difference is whether a filled site blocks or helps the polymerase.`,
  },
  problems: [
    {
      id: 'repression-fold',
      make(rng) {
        const R = rng.pick([2, 5, 10, 20, 50, 100])
        const kd = rng.pick([0.05, 0.1, 0.5, 1, 5])
        const fc = 1 / (1 + R / kd)
        return {
          kind: 'numeric',
          prompt: `A repressor is present at ${R} nM free concentration and binds its operator with $K_d = ${kd}$ nM. The gene is
transcribed only when the operator is empty. What is the fold-change in expression (expression with repressor divided by
expression without)?`,
          answer: fc,
          solution: `$[R]/K_d = ${R}/${kd} = ${fmt(R / kd)}$. Fold-change $= 1/(1 + ${fmt(R / kd)}) \\approx$ ${num(fc)}, a ${num(1 / fc)}-fold repression.`,
          hint: 'The fold-change is the probability that the operator is empty.',
        }
      },
    },
    {
      id: 'repressor-needed',
      make(rng) {
        const kd = rng.pick([0.1, 0.2, 1, 2])
        const fold = rng.pick([10, 20, 100, 500, 1000])
        const R = kd * (fold - 1)
        return {
          kind: 'numeric',
          prompt: `In *E. coli*, one molecule per cell is about 1 nM. A repressor binds its operator with $K_d = ${kd}$ nM. How many
free repressor molecules per cell are needed to turn the gene down ${fold}-fold?`,
          answer: R,
          unit: 'molecules',
          solution: `Fold-change $1/${fold}$ means $1 + [R]/K_d = ${fold}$, so $[R] = (${fold} - 1) \\times ${kd} = ${fmt(R)}$ nM, about
${num(R)} molecules.`,
        }
      },
    },
    {
      id: 'activator-level',
      make(rng) {
        const KA = rng.pick([5, 10, 20, 50])
        const A = rng.pick([2, 10, 25, 50, 100, 200])
        const f = rng.pick([5, 10, 20, 50, 100])
        const x = A / KA
        const rel = (1 + f * x) / (1 + x)
        return {
          kind: 'numeric',
          prompt: `An activator binds next to a promoter with $K_A = ${KA}$ nM. When its site is filled the promoter fires ${f} times
as often as when it is empty. At ${A} nM activator, what is the transcription rate relative to the basal (activator-free)
rate?`,
          answer: rel,
          unit: '× basal',
          solution: `$[A]/K_A = ${fmt(x)}$, so $p_A = ${fmt(x / (1 + x))}$. Relative rate $= (1 - p_A) + ${f}\\,p_A = (1 + ${f} \\times ${fmt(x)})/(1 + ${fmt(x)}) \\approx$ ${num(rel)}.`,
        }
      },
    },
    {
      id: 'copies-to-occupancy',
      make(rng) {
        const copies = rng.pick([1, 3, 10, 30, 100])
        const kd = rng.pick([1, 5, 10, 50])
        const p = copies / (copies + kd)
        return {
          kind: 'numeric',
          prompt: `An *E. coli* cell holds ${copies} free cop${copies === 1 ? 'y' : 'ies'} of an activator (take one molecule per cell as 1 nM). Its site has
$K_d = ${kd}$ nM. What percentage of the time is the site occupied?`,
          answer: 100 * p,
          unit: '%',
          solution: `${copies} cop${copies === 1 ? 'y' : 'ies'} ≈ ${copies} nM. $p = ${copies}/(${copies} + ${kd}) \\approx$ ${num(100 * p)}%.`,
        }
      },
    },
    {
      id: 'activator-kd-from-data',
      make(rng) {
        const f = rng.pick([10, 20, 50])
        const target = rng.pick([0.25, 0.5, 0.75])
        // Rate halfway (by fraction `target`) between basal and maximal requires p_A = target.
        const KA = rng.pick([4, 8, 15, 30])
        const A = (KA * target) / (1 - target)
        const rel = 1 + (f - 1) * target
        return {
          kind: 'numeric',
          prompt: `An activated promoter fires at most ${f} times its basal rate. At ${fmt(A)} nM activator it runs at ${fmt(rel)} times basal.
Assuming simple binding of one activator, what is $K_A$ in nM?`,
          answer: KA,
          unit: 'nM',
          solution: `Rate/basal $= 1 + (f - 1)p_A$, so $p_A = (${fmt(rel)} - 1)/(${f} - 1) = ${fmt(target)}$. Then
$K_A = [A](1 - p_A)/p_A = ${fmt(A)} \\times ${fmt(1 - target)}/${fmt(target)} \\approx$ ${num(KA)} nM.`,
          hint: 'First find the occupancy from where the rate sits between 1 and $f$.',
        }
      },
    },
    {
      id: 'repressor-vs-activator',
      make() {
        return {
          kind: 'choice',
          prompt: 'What is the usual physical difference between how a bacterial repressor and a bacterial activator change transcription?',
          options: [
            'A repressor sits on a site overlapping the promoter and excludes RNA polymerase; an activator sits beside it and adds a favourable contact that recruits the polymerase.',
            'A repressor cuts the mRNA after it is made; an activator protects the mRNA from degradation.',
            'A repressor slows the elongating polymerase along the gene; an activator speeds it up.',
            'A repressor binds RNA polymerase in solution; an activator binds the ribosome.',
          ],
          correct: 0,
          solution: `Both act on initiation by binding DNA near the promoter. Exclusion (repression) and recruitment (activation)
are two signs of the same occupancy-based mechanism. Elongation speed and mRNA stability are controlled in other ways.`,
        }
      },
    },
    {
      id: 'enhancer',
      make() {
        return {
          kind: 'choice',
          prompt: 'In a human cell, how can an enhancer 200,000 bp away from a gene control it?',
          options: [
            'The DNA loops so that the enhancer, with its bound transcription factors, contacts the promoter, and Mediator relays the signal to RNA polymerase II.',
            'The transcription factor slides along the DNA from the enhancer to the promoter, which takes about a second.',
            'The enhancer is transcribed first, and its RNA is spliced onto the gene.',
            'It cannot: enhancers only work within a few hundred base pairs of the promoter.',
          ],
          correct: 0,
          solution: `Enhancers can act from up to about 1 Mb away by looping. Mediator, a complex of about 26 proteins, bridges
the enhancer-bound factors and the polymerase at the promoter. Level 4's genome-in-3D topic covers how those loops form.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the copy numbers of transcription factors?"',
      url: 'https://book.bionumbers.org/what-are-the-copy-numbers-of-transcription-factors/',
      detail:
        'E. coli has 200-300 kinds of TF; Mycoplasma pneumoniae and Buchnera (an aphid endosymbiont) ≈ 4; copy numbers 1-1000 per bacterium and 10³-10⁶ per mammalian cell, in the nM range and often comparable to their Kd for DNA; LacI ≈ 10 tetramers per cell (≈ 10 nM), ≈ 90% bound to DNA; p53 ≈ 100,000 copies, ≈ 100 nM.',
    },
    {
      title: 'BioNumbers BNID 109202: numbers of DNA-binding transcription factors in five organisms',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109202',
      detail: 'About 300 TFs in E. coli, ≈ 6% of encoded proteins (Babu et al. 2004).',
    },
    {
      title: 'BioNumbers BNID 105088: predicted number of transcription factors in E. coli K-12',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105088',
      detail: '268 (Madan Babu, Teichmann & Aravind 2006).',
    },
    {
      title: 'Lambert, Jolma, Campitelli et al., Human TFs database (humantfs.ccbr.utoronto.ca)',
      url: 'https://humantfs.ccbr.utoronto.ca/',
      detail: 'Catalogue of 1639 known and likely human transcription factors (version 1.01), from Lambert et al., Cell 2018.',
    },
    {
      title: 'BioNumbers BNID 102068: rule of thumb, one molecule per cell to concentration',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=102068',
      detail: 'In E. coli, 1 molecule per cell ≈ 1 nM.',
    },
    {
      title: 'Wikipedia: Enhancer (genetics)',
      url: 'https://en.wikipedia.org/wiki/Enhancer_(genetics)',
      detail: 'Enhancers 50-1500 bp; up to 1 Mbp from the gene, upstream or downstream; hundreds of thousands in the human genome; act by looping to the promoter; Mediator ≈ 26 proteins relays the signal to RNA polymerase II.',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'Ch. 2, Transcription networks: basic concepts (activators, repressors, signals, input functions)' },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 19, The Logic of Biological Switches (thermodynamic models of repression and activation)' },
  ],
}
