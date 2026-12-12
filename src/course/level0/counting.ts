import { fmt, num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** Cells with a sourced volume (see sources), in femtolitres (µm³). */
const CELLS = [
  { name: 'an *E. coli* cell', volume: 1 },
  { name: 'a budding yeast cell (baker\'s yeast, a single-celled fungus)', volume: 40 },
  { name: 'a HeLa cell (the standard human lab cell line)', volume: 2000 },
]

/** Concentrations to try, as [value, unit, molar factor]. */
const CONCENTRATIONS: [number, string, number][] = [
  [1, 'nM', 1e-9],
  [10, 'nM', 1e-9],
  [50, 'nM', 1e-9],
  [1, 'µM', 1e-6],
  [5, 'µM', 1e-6],
  [1, 'mM', 1e-3],
  [10, 'mM', 1e-3],
]

export const counting: Topic = {
  id: 'l0-counting',
  level: 0,
  unit: 'scale',
  title: 'Counting molecules: from concentration to copy number',
  summary: 'Avogadro turns molar concentrations into molecule counts; in a bacterium, 1 nM is about one molecule.',
  prereqs: ['l0-scales'],
  minutes: 15,
  why: `Chemistry speaks in concentrations, but a cell is a small box with a countable number of molecules in it.
Converting between the two tells you when a "concentration" is really a handful of molecules, which is where
randomness and noise enter biology. It is the same conversion every time, and it takes one line.`,
  body: [
    {
      kind: 'text',
      md: `A biochemist says a protein is present "at 10 nanomolar" in a cell. Is that millions of molecules, or a
handful? This lesson turns such statements into counts.

Molecules are counted in **moles**. One mole is $N_A = 6.022 \\times 10^{23}$ things, Avogadro's number.
It is chosen so that a molecule weighing $M$ **daltons** (Da, the mass unit of one hydrogen atom, near enough)
weighs $M$ grams per mole. Water is 18 Da, glucose 180 Da, and an amino acid in a protein about 100 Da, so a
protein of 300 amino acids (each one in the chain is called a **residue**) is about 30,000 Da, or 30 kDa.

**Concentration** is moles per litre, written M (molar). Biology mostly lives at millimolar (mM, $10^{-3}$ M),
micromolar (µM, $10^{-6}$ M) and nanomolar (nM, $10^{-9}$ M).`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Copy number $=$ concentration $\\times$ volume $\\times N_A$:

$$N = c \\, V \\, N_A$$

with $c$ in mol/L and $V$ in litres. Remember $1 \\text{ µm}^3 = 1 \\text{ fL} = 10^{-15}$ L.`,
    },
    {
      kind: 'text',
      md: `Put in an *E. coli* cell, $V \\approx 1$ fL, and a concentration of 1 nM:

$$N = 10^{-9} \\times 10^{-15} \\times 6.022 \\times 10^{23} \\approx 0.6$$

So **1 nM is about one molecule per bacterium.** This is the most useful conversion in cell biology. In a HeLa
cell of about 2000 fL the same 1 nM is about 1200 molecules, because copy number at fixed concentration scales
with volume.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `In *E. coli* (1 fL): **1 nM ≈ 1 molecule, 1 µM ≈ 600, 1 mM ≈ 600,000.** In a HeLa cell (about 2000 fL),
multiply by about 2000: 1 nM is about 1200 molecules.`,
    },
    {
      kind: 'text',
      md: `With that one rule, here is what an *E. coli* cell contains. Two kinds of molecule in the table are new.
**Metabolites** are the small molecules a cell is building, breaking down or burning: sugars, amino acids and the
like. A **transcription factor** is a protein that switches a gene on or off by sitting on the DNA next to it; LacI,
for example, keeps *E. coli*'s genes for digesting milk sugar (lactose) switched off until lactose appears.

| Molecule | Concentration | Copies per cell |
|---|---|---|
| Water | about 70% of the cell's mass | about $2 \\times 10^{10}$ |
| Glutamate (an amino acid, the most abundant metabolite) | about 100 mM | about $6 \\times 10^7$ |
| All free metabolites together | about 250 mM | about $1.5 \\times 10^8$ |
| All proteins together | about 5 mM | about $3 \\times 10^6$ |
| A transcription factor such as LacI | about 10-20 nM | about 10 |

Three features stand out. Water outnumbers protein about 7000 to 1. The cell's proteins, summed over every kind,
reach millimolar, but they are split among a great many different species, so a typical one is far less
abundant. And the proteins that switch genes on and off are often present at a few to a few hundred copies.`,
    },
    {
      kind: 'text',
      md: `You can check the protein count against the cell's mass. Three million proteins at 30 kDa is
$3 \\times 10^6 \\times 3 \\times 10^4 = 9 \\times 10^{10}$ Da, and dividing by $N_A$ gives
$1.5 \\times 10^{-13}$ g, or 150 fg (femtograms, $10^{-15}$ g). The cell weighs about 1 pg (a picogram,
$10^{-12}$ g), 30% of which is dry mass, and protein is about
55% of that: about 165 fg. Two independent routes agree to within 10%, which is as good as such estimates get.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A concentration of 0.1 nM in a bacterium does not mean each cell holds a tenth of a molecule. It means
most cells have none at a given moment and a few have one. At low copy number, concentration is an average over
many cells, and the cell-to-cell variation is large. Level 4 builds this into the study of gene-expression noise:
the random differences between genetically identical cells in how much of each protein they make.`,
    },
  ],
  worked: {
    problem: `*E. coli* typically carries about 10 copies of the LacI repressor (a transcription factor that switches
genes off). What concentration is that, in nM?
What would the same 10 copies amount to in a HeLa cell of 2000 µm³?`,
    steps: [
      'Moles in the cell: $10 / N_A = 10 / 6.022 \\times 10^{23} = 1.66 \\times 10^{-23}$ mol.',
      'Volume of *E. coli*: $1 \\text{ µm}^3 = 10^{-15}$ L.',
      'Concentration: $1.66 \\times 10^{-23} / 10^{-15} = 1.66 \\times 10^{-8}$ M $\\approx 17$ nM.',
      'HeLa cell: $2000 \\text{ µm}^3 = 2 \\times 10^{-12}$ L, so $1.66 \\times 10^{-23} / 2 \\times 10^{-12} = 8.3 \\times 10^{-12}$ M, about 8 pM.',
    ],
    answer: `About 17 nM in the bacterium, consistent with the "1 nM per copy" rule. The same ten molecules in a human
cell are 2000 times more dilute, about 8 pM (picomolar, $10^{-12}$ M), far too little to find their spot on the DNA
quickly. Human transcription factors
are in fact present at thousands to millions of copies.`,
  },
  problems: [
    {
      id: 'conc-to-copies',
      make(rng) {
        const cell = rng.pick(CELLS)
        const [value, unit, factor] = rng.pick(CONCENTRATIONS)
        const n = value * factor * cell.volume * 1e-15 * AVOGADRO
        return {
          kind: 'numeric',
          prompt: `A protein is present at ${value} ${unit} in ${cell.name}, whose volume is about ${fmt(cell.volume)} µm³.
About how many copies does the cell contain? Use $N_A = 6.022 \\times 10^{23}$ per mol.`,
          answer: n,
          unit: 'molecules',
          solution: `$N = c V N_A = (${fmt(value * factor)} \\text{ M}) \\times (${fmt(cell.volume)} \\times 10^{-15} \\text{ L}) \\times 6.022 \\times 10^{23} \\approx$ ${num(n)}.`,
          hint: 'Convert µm³ to litres first: 1 µm³ = $10^{-15}$ L.',
        }
      },
    },
    {
      id: 'copies-to-nM',
      make(rng) {
        const cell = rng.pick(CELLS.slice(0, 2))
        const copies = rng.pick([5, 20, 50, 200, 1000])
        const nM = (copies / AVOGADRO / (cell.volume * 1e-15)) * 1e9
        return {
          kind: 'numeric',
          prompt: `${cell.name.charAt(0).toUpperCase() + cell.name.slice(1)} (volume about ${cell.volume} µm³) contains
${copies} copies of a regulatory protein. What is its concentration in nM?`,
          answer: nM,
          unit: 'nM',
          solution: `$c = N / (N_A V) = ${copies} / (6.022 \\times 10^{23} \\times ${cell.volume} \\times 10^{-15} \\text{ L}) \\approx$
${num(nM * 1e-9)} M $=$ ${num(nM)} nM.`,
        }
      },
    },
    {
      id: 'water-count',
      make(rng) {
        const volume = rng.pick([1, 2, 40, 100])
        const fraction = rng.pick([0.65, 0.7, 0.75])
        // Take density 1 g/mL, so the cell's mass in grams is volume (fL) × 1e-15 L × 1000 g/L.
        const grams = fraction * volume * 1e-12
        const n = (grams / 18) * AVOGADRO
        return {
          kind: 'numeric',
          prompt: `A cell has a volume of ${volume} µm³ and the density of water (1 g/mL), and water is
${Math.round(fraction * 100)}% of its mass. How many water molecules does it contain? Water is 18 g/mol.`,
          answer: n,
          unit: 'molecules',
          solution: `Mass: ${volume} µm³ $= ${volume} \\times 10^{-15}$ L $\\times$ 1000 g/L $= ${volume} \\times 10^{-12}$ g; water
is ${fraction} of that, ${num(grams)} g. Moles: ÷ 18 = ${num(grams / 18)} mol. Molecules: × $N_A$ ≈ ${num(n)}.`,
        }
      },
    },
    {
      id: 'protein-in-a-tube',
      make(rng) {
        const kDa = rng.pick([20, 30, 50, 100, 150])
        const micrograms = rng.pick([1, 5, 10, 50])
        const n = ((micrograms * 1e-6) / (kDa * 1000)) * AVOGADRO
        return {
          kind: 'numeric',
          prompt: `A tube holds ${micrograms} µg of a ${kDa} kDa protein. How many protein molecules is that?`,
          answer: n,
          unit: 'molecules',
          solution: `A ${kDa} kDa protein weighs ${kDa * 1000} g/mol. Moles: $${micrograms} \\times 10^{-6} / ${kDa * 1000} =$
${num((micrograms * 1e-6) / (kDa * 1000))} mol. Molecules: × $6.022 \\times 10^{23}$ ≈ ${num(n)}.`,
          hint: 'A dalton is a gram per mole.',
        }
      },
    },
    {
      id: 'same-copies-bigger-cell',
      make(rng) {
        const nM = rng.pick([10, 20, 50, 100])
        const ratio = rng.pick([40, 100, 2000])
        const answer = nM / ratio
        return {
          kind: 'numeric',
          prompt: `A regulator is at ${nM} nM in a bacterium. A different cell, ${ratio} times larger in volume, holds the
same number of copies. What is the concentration there, in nM?`,
          answer,
          unit: 'nM',
          solution: `Same copies in ${ratio} times the volume: ${nM} / ${ratio} = ${num(answer)} nM.`,
        }
      },
    },
    {
      id: 'sub-nM-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'A protein is measured at an average of 0.1 nM in a population of *E. coli* (volume about 1 fL). What does that mean for a single cell?',
          options: [
            'About 0.06 copies on average: most cells have none at a given moment and a few have one.',
            'Each cell holds about a tenth of a molecule, spread evenly through its volume.',
            'Each cell has about 60 copies, since 1 nM is about 600 molecules per fL.',
            'The value must be a measurement error, because concentrations below 1 nM cannot exist.',
          ],
          correct: 0,
          solution: '$0.1 \\times 10^{-9} \\times 10^{-15} \\times 6.022 \\times 10^{23} \\approx 0.06$ copies per cell on average. Molecules come whole, so this is an average over cells.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Lac repressor',
      url: 'https://en.wikipedia.org/wiki/Lac_repressor',
      detail: 'LacI binds DNA and keeps the lactose-digesting genes off when lactose is absent; allolactose (from lactose) releases it.',
    },
    {
      title: 'BioNumbers BNID 102068: rule of thumb for one molecule per E. coli cell',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=102068',
      detail: 'One molecule per cell ≈ 1 nM, from Avogadro’s number and a cell volume of 10⁻¹⁵ L.',
    },
    {
      title: 'BioNumbers BNID 104519: one molecule per HeLa cell',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104519',
      detail: 'For HeLa volumes of 500-5000 µm³, 1 nM corresponds to roughly 10³-10⁴ molecules per cell.',
    },
    {
      title: 'BioNumbers BNID 101851: number of water molecules per E. coli cell',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101851',
      detail: '≈ 2 × 10¹⁰ water molecules, from 70% of a 1 pg cell mass.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the concentrations of free metabolites in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-concentrations-of-free-metabolites-in-cells/',
      detail: 'Glutamate ≈ 100 mM (≈ 10⁸ copies per E. coli); total free metabolites ≈ 250 mM; 1 nM ≈ one copy per E. coli.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the copy numbers of transcription factors?"',
      url: 'https://book.bionumbers.org/what-are-the-copy-numbers-of-transcription-factors/',
      detail: 'LacI ≈ 10 tetrameric copies per cell (≈ 10 nM); bacterial transcription factors 1-1000 copies; mammalian 10³-10⁶.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many proteins are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-proteins-are-in-a-cell/',
      detail: 'E. coli ≈ 3 × 10⁶ proteins per µm³; budding yeast (haploid) ≈ 40 µm³; ≈ 100 Da per amino acid.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is an E. coli cell and what is its mass?"',
      url: 'https://book.bionumbers.org/how-big-is-an-e-coli-cell-and-what-is-its-mass/',
      detail: 'Volume ≈ 1 µm³ (BNID 101788); mass ≈ 1 pg.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the macromolecular composition of the cell?"',
      url: 'https://book.bionumbers.org/what-is-the-macromolecular-composition-of-the-cell/',
      detail: 'E. coli ≈ 70% water, ≈ 30% dry mass; protein ≈ 55% of dry weight.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is a human cell?"',
      url: 'https://book.bionumbers.org/how-big-is-a-human-cell/',
      detail: 'HeLa volume rule of thumb ≈ 2000 µm³.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is the average protein?"',
      url: 'https://book.bionumbers.org/how-big-is-the-average-protein/',
      detail: 'Median protein length ≈ 300 aa in bacteria; ≈ 100 Da per amino acid.',
    },
  ],
}
