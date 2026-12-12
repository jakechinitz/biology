import { fmt, num } from '../answers'
import { AVOGADRO, BODY_TEMPERATURE, GAS_CONSTANT } from '../constants'
import type { Topic } from '../types'

/** B-DNA rise per base pair, nm (Wikipedia, DNA: 3.4 nm per turn of 10 bp; 3.32 Å in the double-helix table). */
const RISE_NM = 0.34
/** Base pairs per helical turn in solution (Wikipedia, Nucleic acid double helix). */
const BP_PER_TURN = 10.5
/** Average mass of one base pair without counter-ions, Da (NEB, Nucleic Acid Data: 617.96 g/mol). */
const BP_DA = 618
/** RT at 37 °C, kcal/mol (about 0.616). */
const RT_KCAL = (GAS_CONSTANT * BODY_TEMPERATURE) / 4184
/**
 * Net free energy per base pair in a long duplex at 37 °C, 100 mM Na+, kcal/mol (Yakovchuk et al. 2006, Table 1):
 * stacking −1.32 plus pairing +0.61 for A·T; stacking −1.83 plus pairing −0.01 for G·C.
 */
const AT_KCAL = -1.32 + 0.61
const GC_KCAL = -1.83 - 0.01

const GENOMES = [
  { name: 'phage λ (lambda, a virus that infects E. coli)', bp: 48502 },
  { name: 'E. coli', bp: 4.6e6 },
  { name: 'haploid budding yeast (one copy of each chromosome)', bp: 12.16e6 },
  { name: 'a diploid human cell (two copies of each chromosome)', bp: 6.2e9 },
]

export const nucleotides: Topic = {
  id: 'l1-nucleotides',
  level: 1,
  unit: 'nucleic-acids',
  title: 'Nucleotides and the double helix',
  summary: 'A base, a sugar and a phosphate; two strands pair A with T and G with C and stack into a 2 nm helix rising 0.34 nm per pair, and a human cell must fit 2 m of it into a 10 µm nucleus.',
  prereqs: ['l1-polymers', 'l0-weak-bonds'],
  minutes: 18,
  why: `DNA stores the instructions for every protein, and its structure explains how: two strands, each the
complementary copy of the other, so either can rebuild the pair. Its geometry is fixed enough to calculate with,
0.34 nm per letter, which turns genome sizes into lengths and exposes one of the cell's great engineering problems: a
human cell holds about two metres of DNA.`,
  body: [
    {
      kind: 'text',
      md: `Mash a strawberry with washing-up liquid and salt, filter it, and pour cold alcohol on top: white, snotty threads
rise into the alcohol. That is DNA, a great tangle of molecules clumped together, from the fruit's cells. This topic zooms in
on one of those molecules.

A **nucleotide** has three parts:

- a **base**, a flat ring of carbon and nitrogen: the two-ring **purines** adenine (A) and guanine (G), or the one-ring
  **pyrimidines** cytosine (C) and thymine (T) (uracil, U, replaces T in RNA);
- a five-carbon **sugar**: deoxyribose ("de-oxy": missing one oxygen) in DNA, ribose in RNA, which has one extra –OH (at
  the 2′ carbon);
- one or more **phosphate** groups.

Base plus sugar is a **nucleoside**. ATP, the cell's energy currency, is the **ribonucleotide** (a nucleotide built on
ribose) of adenine with three phosphates.`,
    },
    {
      kind: 'text',
      md: `**The backbone.** In a strand, a phosphate links the 3′ carbon of one sugar to the 5′ carbon of the next (a
**phosphodiester** bond), so the strand has a direction, written 5′ to 3′. As the polymers topic showed, each nucleotide
arrives as a triphosphate and the link forms as pyrophosphate leaves. The bases stick out sideways, like teeth on a comb.

Each phosphate in the backbone carries a negative charge in the near-neutral fluid of a cell, so DNA is a strongly
charged polymer, two negative charges per base pair, always surrounded by a cloud of positive ions (sodium Na⁺,
potassium K⁺, magnesium Mg²⁺). These are its **counter-ions**, the oppositely charged ions that gather round any charged
molecule. The charges also help protect the backbone from attack by water. A base pair weighs about 618 Da (about 650 Da
with sodium counter-ions).`,
    },
    {
      kind: 'text',
      md: `**Pairing.** In the double helix, two strands run in opposite directions and their bases meet in the middle: A
with T through two hydrogen bonds, G with C through three. Each matched pair, written A·T or G·C, is a **base pair**
(bp), one rung of the twisted ladder, and DNA lengths are counted in base pairs. Every pair puts a two-ring purine opposite a one-ring
pyrimidine, so all four pairs have the same width and the helix stays a uniform 2 nm across.

Pairing makes the strands **complementary**: the sequence of one fixes the sequence of the other. So in any
double-stranded DNA, A and T are equally abundant, as are G and C. Copying DNA and reading it into RNA both depend on
this (the next topics).`,
    },
    {
      kind: 'text',
      md: `**Stacking holds it together.** The flat bases pile on each other like a stack of coins, 0.34 nm apart, and the
van der Waals and electronic contacts between neighbouring pairs, called **stacking**, supply most of the stability.
Measurements at 37 °C in 100 mM salt split each pair's contribution:

| | Stacking with its neighbour | Pairing across the helix | Net per pair |
|---|---|---|---|
| A·T | −1.32 kcal/mol | +0.61 kcal/mol | −0.71 kcal/mol (1.2 $k_BT$) |
| G·C | −1.83 kcal/mol | −0.01 kcal/mol | −1.84 kcal/mol (3.0 $k_BT$) |

Surprisingly, the hydrogen bonds across the pair add almost nothing net, because in single strands the bases bond to
water instead. They matter for *which* base pairs with which, not for holding the strands together. G·C-rich DNA is more
stable because G·C pairs stack more strongly.`,
    },
    {
      kind: 'text',
      md: `With only 1-3 $k_BT$ per pair, a few pairs at a time open and close constantly by thermal motion, which lets
proteins read the bases. A 20 bp stretch, by contrast, is held by tens of $k_BT$ and stays paired: weak bonds strong in
crowds, as in Level 0. More salt screens the repulsion between the two negative backbones and makes the duplex more
stable.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**B-DNA, the form in cells** (the letter comes from the 1950s X-ray studies, which found an "A" and a "B" form): a right-handed helix about **2 nm** across, rising about **0.34 nm per base pair**
(measurements give 0.33-0.34 nm), with **10.5 base pairs per turn** (one turn about 3.5-3.6 nm). The two backbones leave a
**major groove** about 2.2 nm wide and a **minor groove** about 1.2 nm wide, where the edges of the bases are exposed to
proteins.`,
    },
    {
      kind: 'text',
      md: `Other forms exist. Dehydrated DNA and double-stranded RNA adopt the squatter A form (11 bp per turn, 0.23 nm per
pair, 2.3 nm wide); some sequences under twist flip into left-handed Z-DNA (12 bp per turn). DNA is also stiff on short
scales: it bends appreciably only over about 50 nm (about 150 bp), its persistence length, which Level 5 explains.`,
    },
    {
      kind: 'text',
      md: `**Genome sizes.** An organism's **genome** is one full copy of its DNA, often split into several separate
molecules called **chromosomes**. Sizes are counted in kilobases (kb, a thousand base pairs), megabases (Mb, a million)
and gigabases (Gb, a billion). Many cells hold two copies of each chromosome, one from each parent, and are called
**diploid**; a cell with one copy is **haploid**.

Genome sizes span a millionfold among cellular life, from about 0.1 Mb in insect **endosymbionts** (bacteria that live
inside an insect's cells and cannot survive outside) to about 150 Gb in some plants:

| Organism | Genome (one copy) | Protein-coding genes |
|---|---|---|
| *Nasuia* (endosymbiont), smallest known | 112 kb | |
| *E. coli* | 4.6 Mb | about 4,300 |
| Budding yeast (baker's yeast, a single-celled fungus) | 12.2 Mb on 16 chromosomes | about 6,300 |
| Human | 3.1 Gb (6.2 Gb in a diploid cell) | 19,000-20,000 |

Gene number does not track genome size. The worm *C. elegans* (a millimetre-long roundworm used as a laboratory
animal) has about as many protein-coding genes as a human in a genome more than 20 times smaller, and only 1-2% of the
human genome codes for protein. Most differences in size come from **repetitive DNA**, many copies of the same few
sequences.`,
    },
    {
      kind: 'text',
      md: `**The packing problem.** Length is base pairs times 0.34 nm. *E. coli*'s 4.6 Mb is 1.6 mm of DNA, about 800 times
the length of the 2 µm cell. A diploid human cell holds 6.2 billion base pairs, about **2 m**, in a nucleus about 10 µm
across: 200,000 times its width.

Volume is not the difficulty. Treated as a 2 nm-wide rod, 2 m of DNA occupies about 6.6 µm³, about 1% of a 10 µm
nucleus (yeast DNA fills about 0.3% of its nucleus). The difficulty is organisation: keeping two metres of thread
untangled, letting the right stretches be read, and separating the copies at division. Eukaryotes start by wrapping
147 bp at a time, about 1.75 turns, around disc-shaped spools made of **histones** (small, positively charged proteins), about 10 nm across, called
**nucleosomes**; Level 4 shows how that packing also stores memory.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Keep three counts apart: a **base pair** (bp) is one rung of the double helix, while a **nucleotide** (nt) is one
unit of one strand, so 1 kb of double-stranded DNA has 2,000 nucleotides. Genome sizes are quoted for one copy (haploid);
a human body cell has two. And 0.34 nm per pair is for B-DNA only.`,
    },
  ],
  worked: {
    problem: `A diploid human cell contains about 6.2 billion base pairs of DNA. How long is that DNA end to end, and what
fraction of a nucleus 10 µm across would it fill if it were a solid rod 2 nm wide?`,
    steps: [
      'Length: $6.2 \\times 10^9 \\times 0.34$ nm $= 2.1 \\times 10^9$ nm $= 2.1$ m.',
      'Rod volume: $\\pi r^2 L = \\pi \\times (1\\ \\text{nm})^2 \\times 2.1 \\times 10^9$ nm $\\approx 6.6 \\times 10^9$ nm³ $= 6.6$ µm³ (1 µm³ = $10^9$ nm³).',
      'Nucleus volume: $\\tfrac{4}{3}\\pi (5\\ \\text{µm})^3 \\approx 524$ µm³.',
      'Fraction: $6.6/524 \\approx 0.013$, about 1.3%.',
    ],
    answer: `About 2 m of DNA, filling only about 1% of the nucleus. The challenge is not space but order: a thread
200,000 times longer than its container must stay untangled and readable.`,
  },
  problems: [
    {
      id: 'dna-length',
      make(rng) {
        const g = rng.pick(GENOMES)
        const answer = (g.bp * RISE_NM) / 1e6
        return {
          kind: 'numeric',
          prompt: `The genome of ${g.name} is ${num(g.bp, 4)} base pairs. Laid out as B-DNA (0.34 nm per base pair), how long is it in
millimetres?`,
          answer,
          unit: 'mm',
          solution: `${num(g.bp, 4)} × 0.34 nm $=$ ${num(g.bp * RISE_NM)} nm $=$ ${num(answer)} mm (1 mm = $10^6$ nm).`,
        }
      },
    },
    {
      id: 'helical-turns',
      make(rng) {
        const bp = rng.pick([21, 147, 500, 1000, 48502])
        const answer = bp / BP_PER_TURN
        return {
          kind: 'numeric',
          prompt: `How many helical turns does a ${fmt(bp, 5)} bp stretch of B-DNA make? (${BP_PER_TURN} bp per turn.)`,
          answer,
          unit: 'turns',
          solution: `${fmt(bp, 5)} / ${BP_PER_TURN} ≈ ${num(answer)} turns, over a length of ${num(bp * RISE_NM)} nm.`,
        }
      },
    },
    {
      id: 'dna-mass',
      make(rng) {
        const g = rng.pick(GENOMES)
        const grams = (g.bp * BP_DA) / AVOGADRO
        const human = g.bp > 1e9
        const answer = human ? grams * 1e12 : grams * 1e15
        const unit = human ? 'pg' : 'fg'
        return {
          kind: 'numeric',
          prompt: `At about ${BP_DA} Da per base pair, what is the mass of the DNA of ${g.name}, ${num(g.bp, 4)} bp, in ${unit}?
(1 Da = $1.66 \\times 10^{-24}$ g.)`,
          answer,
          unit,
          solution: `${num(g.bp, 4)} × ${BP_DA} Da $=$ ${num(g.bp * BP_DA)} Da $=$ ${num(grams)} g $=$ ${num(answer)} ${unit}.`,
        }
      },
    },
    {
      id: 'chargaff',
      make(rng) {
        const a = rng.pick([18, 22, 25, 29, 31, 35])
        const answer = 50 - a
        return {
          kind: 'numeric',
          prompt: `In a sample of double-stranded DNA, ${a}% of the bases are adenine. What percentage are guanine?`,
          answer,
          unit: '%',
          solution: `A pairs with T, so T is also ${a}%. That leaves ${100 - 2 * a}% for G and C, which are equal: ${answer}% each.`,
          hint: 'A = T and G = C in a double helix.',
        }
      },
    },
    {
      id: 'duplex-stability',
      make(rng) {
        const nAT = rng.int(3, 15)
        const nGC = rng.int(3, 15)
        const kcal = nAT * AT_KCAL + nGC * GC_KCAL
        const answer = -kcal / RT_KCAL
        return {
          kind: 'numeric',
          prompt: `A DNA duplex has ${nAT} A·T and ${nGC} G·C pairs. Take the net free energy per pair at 37 °C as
${fmt(AT_KCAL)} kcal/mol for A·T and ${fmt(GC_KCAL)} kcal/mol for G·C, and ignore end effects. How many $k_BT$ hold the
strands together? ($k_BT = ${RT_KCAL.toFixed(3)}$ kcal/mol.)`,
          answer,
          unit: 'kT',
          solution: `$${nAT} \\times ${fmt(-AT_KCAL)} + ${nGC} \\times ${fmt(-GC_KCAL)} = ${fmt(-kcal)}$ kcal/mol; ÷ ${RT_KCAL.toFixed(3)} ≈ ${num(answer)} $k_BT$.
(Starting a duplex also costs a few kcal/mol, so short ones are less stable than this.)`,
        }
      },
    },
    {
      id: 'volume-fraction',
      make(rng) {
        const lengthM = rng.pick([1, 2, 2.1])
        const nucleusUm = rng.pick([5, 6, 8, 10])
        const rodUm3 = (Math.PI * 1 * lengthM * 1e9) / 1e9
        const nucUm3 = (4 / 3) * Math.PI * (nucleusUm / 2) ** 3
        const answer = (100 * rodUm3) / nucUm3
        return {
          kind: 'numeric',
          prompt: `Treat ${lengthM} m of DNA as a solid rod 2 nm in diameter. What percentage of a spherical nucleus ${nucleusUm} µm across
would it fill? (1 µm³ = $10^9$ nm³.)`,
          answer,
          unit: '%',
          solution: `Rod: $\\pi \\times 1^2 \\times ${fmt(lengthM * 1e9)}$ nm³ $=$ ${num(rodUm3)} µm³. Nucleus: $\\tfrac43 \\pi (${nucleusUm / 2})^3 =$ ${num(nucUm3)} µm³.
Fraction ≈ ${num(answer)}%.`,
        }
      },
    },
    {
      id: 'what-holds-dna',
      make() {
        return {
          kind: 'choice',
          prompt: 'What contributes most to holding the two strands of a DNA double helix together?',
          options: [
            'Stacking between neighbouring base pairs; the cross-strand hydrogen bonds mostly set which base pairs with which.',
            'The hydrogen bonds between bases: two per A·T pair and three per G·C pair, about 5 kT each.',
            'Covalent bonds between the two sugar-phosphate backbones.',
            'Attraction between the negative phosphates of one strand and the bases of the other.',
          ],
          correct: 0,
          solution: 'Measurements (Yakovchuk et al. 2006) show stacking is always stabilising, while pairing adds almost nothing net for G·C and is slightly destabilising for A·T, because unpaired bases hydrogen-bond to water instead. The backbones repel each other.',
        }
      },
    },
    {
      id: 'packing-problem',
      make() {
        return {
          kind: 'choice',
          prompt: 'A human nucleus about 10 µm across holds about 2 m of DNA. What is the real difficulty?',
          options: [
            'Organisation: the DNA fills only about 1% of the volume, but must stay untangled, readable and separable at division.',
            'Volume: 2 m of DNA is far more than a 10 µm nucleus can physically contain.',
            'Charge: the negative backbone makes it impossible to put DNA in a small space at all.',
            'Mass: the DNA is heavier than the rest of the nucleus combined.',
          ],
          correct: 0,
          solution: 'As a 2 nm rod, 2 m of DNA is about 6.6 µm³, about 1% of a 524 µm³ nucleus. The challenge is order, solved in part by nucleosomes, not space; the backbone charge is screened by counter-ions and histones.',
        }
      },
    },
    {
      id: 'pair-width',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does the DNA double helix have a constant width whatever its sequence?',
          options: [
            'Every pair puts a two-ring purine opposite a one-ring pyrimidine, so A·T and G·C pairs are the same size.',
            'All four bases are exactly the same size.',
            'The histone proteins wrapped around DNA hold it at a fixed width.',
            'Purines pair with purines and pyrimidines with pyrimidines, keeping the sizes matched.',
          ],
          correct: 0,
          solution: 'A and G are two-ring purines, C and T one-ring pyrimidines. A·T and G·C each span one of each, so the rungs are equal and the helix is a uniform 2 nm across.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Nucleic acid double helix"',
      url: 'https://en.wikipedia.org/wiki/Nucleic_acid_double_helix',
      detail: 'B-DNA right-handed, 3.32 Å per bp, 10.5 bp/turn (10.4-10.5 in solution), 20 Å diameter; major groove 22 Å, minor groove 12 Å; A-DNA 2.3 Å per bp, 11 bp/turn, 23 Å; Z-DNA left-handed, 12 bp/turn; persistence length ≈ 50 nm (≈ 150 bp).',
    },
    {
      title: 'Wikipedia, "DNA"',
      url: 'https://en.wikipedia.org/wiki/DNA',
      detail: 'Pitch 34 Å per 10 bp; A·T two hydrogen bonds, G·C three; purines two fused rings, pyrimidines one; ribose vs 2-deoxyribose; negative phosphates protect against hydrolysis; diploid human nuclear genome ≈ 6.3 Gbp, ≈ 2.05-2.08 m.',
    },
    {
      title: 'Yakovchuk, Protozanova & Frank-Kamenetskii 2006, "Base-stacking and base-pairing contributions into thermal stability of the DNA double helix", Nucleic Acids Research 34:564',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1360284/',
      detail: 'Table 1, 37 °C: stacking A·T −1.32, G·C −1.83 kcal/mol at 100 mM Na⁺; pairing A·T +0.61, G·C −0.01 kcal/mol; stacking always stabilising; salt dependence via the stacking term.',
    },
    {
      title: 'New England Biolabs, "Nucleic Acid Data"',
      url: 'https://www.neb.com/en/tools-and-resources/usage-guidelines/nucleic-acid-data',
      detail: 'Average base pair 617.96 g/mol; MW of dsDNA ≈ bp × 650 Da (rule of thumb); λ DNA 48,502 bp.',
    },
    {
      title: 'Wikipedia, "Genome size"',
      url: 'https://en.wikipedia.org/wiki/Genome_size',
      detail: 'E. coli 4.6 Mb; Nasuia deltocephalinicola 112 kb, smallest known cellular genome; C-value paradox resolved by repetitive DNA.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are genomes?"',
      url: 'https://book.bionumbers.org/how-big-are-genomes/',
      detail: 'Range from 0.16 Mbp to ≈ 150 Gbp (BNID 110278), a million-fold; C. elegans ≈ 20,000 protein-coding genes in a genome more than 20 times smaller than human.',
    },
    {
      title: 'Wikipedia, "Escherichia coli"',
      url: 'https://en.wikipedia.org/wiki/Escherichia_coli',
      detail: 'About 2.0 µm long, 0.25-1.0 µm in diameter; K-12 MG1655 genome 4.6 million bp, 4,288 protein-coding genes.',
    },
    {
      title: 'Wikipedia, "Saccharomyces cerevisiae"',
      url: 'https://en.wikipedia.org/wiki/Saccharomyces_cerevisiae',
      detail: 'Genome ≈ 12,156,677 bp, 6,275 genes, 16 chromosomes.',
    },
    {
      title: 'Wikipedia, "Human genome"',
      url: 'https://en.wikipedia.org/wiki/Human_genome',
      detail: '≈ 3.1 billion bp haploid; ≈ 6.2 billion bp diploid; 19,000-20,000 protein-coding genes; coding DNA ≈ 1-2%.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are nuclei?"',
      url: 'https://book.bionumbers.org/how-big-are-nuclei/',
      detail: 'Human fibroblast nucleus roughly 10 µm; typical nuclei 2-10 µm; yeast DNA ≈ 0.3% of nuclear volume; nucleosome 147 bp wrapped ≈ 1.75 times around a histone octamer, ≈ 10 nm disc (BNID 102979, 102985).',
    },
  ],
}
