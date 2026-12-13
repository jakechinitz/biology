import { num } from '../answers'
import type { Topic } from '../types'

/** What each part of a cell does, for matching problems. */
const PARTS = [
  { name: 'DNA', subject: 'DNA', job: 'stores the instructions (genes), written in a four-letter chemical code' },
  { name: 'A protein', subject: 'a protein', job: 'does most of the work: a folded chain that acts as a machine, a pump, a sensor or a girder' },
  { name: 'A ribosome', subject: 'a ribosome', job: 'reads a copy of a gene and builds the protein it describes' },
  { name: 'The membrane', subject: 'the membrane', job: 'a thin oily skin that encloses the cell and decides what gets in and out' },
  { name: 'A mitochondrion', subject: 'a mitochondrion', job: 'a compartment in our cells that burns fuel to make the cell\'s energy currency' },
  { name: 'Glucose', subject: 'glucose', job: 'a small sugar molecule the cell burns as fuel' },
]

/** Smallest to largest, for order problems (sizes from the next topic's table). */
const LADDER = [
  'an atom',
  'a water molecule',
  'a sugar molecule such as glucose',
  'a protein',
  'a ribosome',
  'a virus',
  'a bacterium such as E. coli',
  'a human cell',
]

export const firstLook: Topic = {
  id: 'l0-first-look',
  level: 0,
  unit: 'scale',
  title: 'A first look: what a cell is made of',
  summary: 'Before measuring anything, meet the cast: cells, membranes, DNA, proteins, ribosomes, viruses, molecules and atoms.',
  prereqs: [],
  minutes: 15,
  why: `This whole course zooms in on one thing, the living cell, until it reaches atoms, and then climbs back up
to tissues, brains and medicines. Before any numbers, it helps to know what the main characters are and to have
seen them. This lesson is a guided tour with pictures; everything in it is built on properly later.`,
  body: [
    {
      kind: 'text',
      md: `**Every living thing is made of cells.** A cell is a tiny bag of watery fluid, wrapped in a thin oily skin
called the **membrane**, and packed with molecules that keep it alive. Some living things are a single cell; you
are about 30 trillion of them ($3 \\times 10^{13}$), plus a similar number of bacteria living in and on you.

Cells are far too small to see with the naked eye. Here is a photograph of some, taken with an electron
microscope, which can see much smaller things than a light microscope:`,
    },
    {
      kind: 'media',
      id: 'ecoli-sem-niaid',
      caption: 'A real electron micrograph of E. coli bacteria. Each rod is one complete living cell, about 2 thousandths of a millimetre long.',
    },
    {
      kind: 'text',
      md: `Those rods are ***E. coli***, a bacterium that lives in your gut. Biologists use it as their standard
example of a cell because it is simple, grows fast and has been studied for a century, so you will meet it again
and again.

**There are two great kinds of cell.**

- **Bacteria** (and a similar group called archaea): small, about a thousandth of a millimetre across, with their
  contents in one open space.
- **Eukaryotic cells**, the kind that make up animals, plants and fungi, including you: usually ten or more
  times wider, with internal compartments, each wrapped in its own membrane. The biggest is the **nucleus**, which
  holds the DNA. Others include **mitochondria**, the cell's power stations.`,
    },
    {
      kind: 'media',
      id: 'mitochondria-tem-howard',
      caption: 'A real electron micrograph of a thin slice through tissue, showing two mitochondria. The folded internal membranes are where food is burned to make energy (Level 3).',
    },
    {
      kind: 'text',
      md: `**What is inside?** By weight a cell is about 70% water. The rest, the "dry mass", is mostly a few kinds
of large molecule, each with a job:

| Molecule | What it is | What it does | Share of *E. coli* dry mass |
|---|---|---|---|
| **Protein** | a long chain of building blocks called amino acids, folded into a precise shape | most of the work: machines, pumps, sensors, structure | about 55% |
| **RNA** | a working copy of a gene, and the material of ribosomes | carries instructions; ribosomes build proteins | about 20% |
| **Lipids** (fats) | small oily molecules that line up into sheets | form membranes | about 10% |
| **DNA** | a very long chain written in four chemical "letters" | stores the instructions, as genes | about 3% |
| Everything else | sugars, salts, building blocks, energy carriers | fuel, raw materials, signals | the remainder |

A **gene** is a stretch of DNA with instructions for a functional product. Some genes make RNA that does a job itself, like the RNA in a ribosome. For a protein-coding gene, the cell makes an RNA copy. Different ways of processing that copy can give several protein versions from one gene. A
**ribosome**, itself a big machine made of RNA and protein, reads that copy and strings amino acids together in
the order it specifies. That chain then folds up into a working protein. Levels 1 and 4 tell this story in detail.`,
    },
    {
      kind: 'text',
      md: `Here is a painting of the inside of an *E. coli* cell, drawn to scale from what is known about every
molecule in it. It is an illustration, not a photograph, because no microscope can yet show all the molecules of a
living cell at once in colour.`,
    },
    {
      kind: 'media',
      id: 'goodsell-ecoli-2021',
      caption: 'An illustration by David Goodsell, to scale. The blobs are individual proteins and ribosomes; the long strands are DNA; the layered band at the edge is the membranes and cell wall. Notice how crowded it is.',
    },
    {
      kind: 'text',
      md: `**Viruses are not cells.** A virus is a few genes packed in a protein shell, roughly ten times smaller
than a bacterium. It has no machinery of its own; it gets into a cell and uses the cell's ribosomes to make more
viruses.

**Molecules are made of atoms.** A **molecule** is a group of atoms held together by chemical bonds. Water is
three atoms (one oxygen, two hydrogens). A sugar such as glucose is 24. A typical protein is thousands. Atoms
themselves are a few tenths of a nanometre across, where a **nanometre** is a millionth of a millimetre.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The cast, from big to small: **a cell** (a membrane bag of watery fluid) contains **compartments** (in our
cells), which contain **large molecules** (DNA, RNA, proteins, lipids), which are built from **small molecules**,
which are made of **atoms**. A **virus** sits between a cell and a protein in size and is not alive on its own.`,
    },
    {
      kind: 'text',
      md: `Use the zoom below to fly from a human egg cell down to a single atom. Everything is drawn at its true size
relative to everything else. Notice how many times you have to zoom by ten to get from a cell to an atom: that
journey is what the next lesson measures.`,
    },
    { kind: 'sim', sim: 'zoom', caption: 'Drag the slider to zoom in. Each shape is drawn at its real relative size.' },
    {
      kind: 'text',
      md: `Finally, some motion. Cells are not still. Here is a real film from the 1950s of a white blood cell, part
of your immune system, crawling after a bacterium and swallowing it:`,
    },
    {
      kind: 'media',
      id: 'neutrophil-chasing-bacterium-rogers',
      caption: 'Real footage, sped up. A neutrophil (white blood cell) chases a bacterium among red blood cells. Level 5 explains how a cell crawls and steers.',
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Many pictures of cells you will see, including in this course, are **animations or paintings**. They are
built from real data but simplify a lot: real cells are far more crowded, and molecules jiggle constantly instead
of moving purposefully. Every clip in this course is labelled real footage, animation, lecture or illustration.`,
    },
  ],
  worked: {
    problem: `An *E. coli* cell is about 2 µm long, where a micrometre (µm) is a thousandth of a millimetre. How many
of them would fit end to end across a 1 mm gap, the width of a pencil line?`,
    steps: [
      '1 mm is 1000 µm.',
      'Each cell is 2 µm long, so the number is $1000 / 2 = 500$.',
    ],
    answer: 'About 500 bacteria, end to end, span one millimetre.',
  },
  problems: [
    {
      id: 'part-job',
      make(rng) {
        const index = rng.int(0, PARTS.length - 1)
        const part = PARTS[index]
        const others = rng.shuffle(PARTS.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([part, ...others])
        return {
          kind: 'choice',
          prompt: `Which of these best describes ${part.subject}?`,
          options: options.map((option) => option.job),
          correct: options.indexOf(part),
          solution: `${part.name} ${part.job}.`,
        }
      },
    },
    {
      id: 'which-not-cell',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which of these is not a cell?',
          options: ['A virus', 'An E. coli bacterium', 'A red blood cell', 'A human egg'],
          correct: 0,
          solution: 'A virus is genes in a protein shell, with no machinery of its own; it can only reproduce inside a cell. The others are all complete cells.',
        }
      },
    },
    {
      id: 'size-order',
      make(rng) {
        const start = rng.int(0, LADDER.length - 5)
        const chosen = LADDER.slice(start, start + 5)
        return {
          kind: 'order',
          prompt: 'Put these in order from smallest to largest.',
          items: chosen,
          solution: `In order: ${chosen.join('; ')}.`,
        }
      },
    },
    {
      id: 'end-to-end',
      make(rng) {
        const length = rng.pick([1, 2, 4, 5])
        const gap = rng.pick([1, 2, 5, 10])
        const count = (gap * 1000) / length
        return {
          kind: 'numeric',
          prompt: `A cell is ${length} µm long (1 µm is a thousandth of a millimetre). How many such cells fit end to end
across ${gap} mm?`,
          answer: count,
          unit: 'cells',
          tolerance: 0.001,
          solution: `${gap} mm is ${gap * 1000} µm, and ${gap * 1000} / ${length} = ${num(count)}.`,
        }
      },
    },
    {
      id: 'nm-in-um',
      make(rng) {
        const um = rng.pick([0.1, 0.02, 0.005, 2, 0.3])
        const nm = um * 1000
        return {
          kind: 'numeric',
          prompt: `A nanometre (nm) is a thousandth of a micrometre (µm). Something ${um} µm across is how many nanometres across?`,
          answer: nm,
          unit: 'nm',
          tolerance: 0.001,
          solution: `Multiply by 1000: ${um} µm = ${num(nm)} nm.`,
        }
      },
    },
    {
      id: 'water-share',
      make(rng) {
        const grams = rng.pick([1, 2, 5, 10])
        const dry = grams * 0.3
        return {
          kind: 'numeric',
          prompt: `A cell is about 70% water by weight. In ${grams} picograms of cells, how many picograms are not water (the "dry mass")?`,
          answer: dry,
          unit: 'pg',
          tolerance: 0.001,
          solution: `30% is not water: ${grams} × 0.3 = ${num(dry)} pg.`,
        }
      },
    },
    {
      id: 'gene-to-protein',
      make() {
        return {
          kind: 'choice',
          prompt: 'How does a cell turn a gene into a protein?',
          options: [
            'It copies the gene from DNA into RNA, and a ribosome reads the RNA and links amino acids in the order it specifies.',
            'The DNA folds up directly into the protein.',
            'Proteins are taken in from food and placed where the gene says.',
            'A ribosome reads the DNA inside the nucleus and the protein forms there.',
          ],
          correct: 0,
          solution: 'DNA is copied into RNA; ribosomes read the RNA copy and build the chain of amino acids, which folds into the protein. (In our cells the ribosomes work outside the nucleus.)',
        }
      },
    },
  ],
  sources: [
    {
      title: 'NHGRI, Gene',
      url: 'https://www.genome.gov/genetics-glossary/Gene',
      detail: 'Genes can encode proteins or functional RNA.',
    },
    {
      title: 'Sender, Fuchs & Milo (2016), "Revised estimates for the number of human and bacterial cells in the body", PLoS Biology 14:e1002533',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4991899/',
      detail: 'Reference 70 kg man: about 3.0 × 10¹³ human cells and about 3.8 × 10¹³ bacteria.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the macromolecular composition of the cell?"',
      url: 'https://book.bionumbers.org/what-is-the-macromolecular-composition-of-the-cell/',
      detail: 'Cell about 70% water; dry mass about 55% protein, 20% RNA, 10% lipid, 3% DNA (E. coli).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are biochemical nuts and bolts?"',
      url: 'https://book.bionumbers.org/how-big-are-biochemical-nuts-and-bolts/',
      detail: 'Atomic and small-molecule sizes used in the zoom (C–C bond 0.15 nm, water spacing 0.3 nm, glucose about 1 nm).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are viruses?" and "How big is E. coli?" (see the next topic for the full size table)',
      url: 'https://book.bionumbers.org/how-big-is-an-e-coli-cell-and-what-is-its-mass/',
      detail: 'E. coli about 1 µm wide and 2 µm long; viruses typically about 100 nm.',
    },
  ],
}
