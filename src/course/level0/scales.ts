import { num } from '../answers'
import type { Topic } from '../types'

/** Structures from small to large, with a typical size for order problems. */
const LADDER = [
  'a carbon atom (about 0.15 nm between bonded carbons)',
  'a glucose molecule (about 1 nm)',
  'a typical protein (about 5 nm)',
  'a ribosome (about 20-30 nm)',
  'a bacteriophage, a virus that infects bacteria (about 70 nm)',
  'an E. coli cell (about 2 µm long)',
  'a red blood cell (about 7-8 µm across)',
  'a human egg cell (about 120 µm across)',
]

export const scales: Topic = {
  id: 'l0-scales',
  level: 0,
  unit: 'scale',
  title: 'Sizes in biology: from atoms to cells',
  summary: 'Between five and six powers of ten separate an atom from a human cell, and volumes grow with the cube of size.',
  prereqs: ['l0-first-look'],
  minutes: 15,
  why: `Every argument in this course starts with "how big is it?". Size decides how fast things diffuse, how
many molecules fit in a compartment, and which forces matter. Getting the ladder from atoms to cells into your
head, with the right powers of ten, is the single most useful habit in quantitative biology.`,
  body: [
    {
      kind: 'text',
      md: `In the first look you met *E. coli*, a rod a couple of thousandths of a millimetre long, and inside it
ribosomes and proteins far too small to see. This lesson puts a number on each of them.

Biology spans a huge range of lengths, so we count in **powers of ten**. The two units you need most:

- the **nanometre**, $1 \\text{ nm} = 10^{-9}$ m, the scale of molecules;
- the **micrometre** (micron), $1 \\text{ µm} = 10^{-6}$ m $= 1000$ nm, the scale of cells.

Almost everything in this lesson is invisible to the naked eye, and the smaller half of it is too small even
for an ordinary light microscope (Level 2 explains why).

Molecules are also weighed, in **daltons** (Da). One dalton is very nearly the mass of a single hydrogen atom, the
lightest atom (precisely, a twelfth of a carbon atom). A water molecule is 18 Da. Big molecules are counted in
kilodaltons (kDa, a thousand daltons) and megadaltons (MDa, a million).`,
    },
    {
      kind: 'text',
      md: `Here is the ladder, each rung with a representative size:

| Object | Typical size | Notes |
|---|---|---|
| Bonded atoms | 0.1-0.15 nm apart | an O–H bond in water is about 0.1 nm, a C–C bond about 0.15 nm |
| Water molecule | about 0.3 nm spacing | molecules in liquid water sit roughly 0.3 nm apart |
| Small molecule (glucose, an amino acid) | about 1 nm | building blocks of a few hundred daltons |
| Typical protein | 3-6 nm across | about 300 amino acids in bacteria, 400 in eukaryotic cells like ours |
| Ribosome | 20-30 nm | the protein-making machine; about 2.5 million daltons in *E. coli* |
| Virus | tens to hundreds of nm | about 100 nm is typical; a common bacteriophage (a virus that infects bacteria) is about 70 nm |
| Bacterium (*E. coli*) | about 1 µm wide, 2 µm long | volume about 1 µm³ |
| Red blood cell | 7-8 µm across | the disc-shaped cells that carry oxygen in blood; volume about 100 µm³ |
| Typical human cell (HeLa, the standard lab human cell, explained below) | about 20 µm (spread flat on a dish) | volume about 2000 µm³, varying several-fold |
| Human egg cell | about 120 µm | one of the largest human cells |

**HeLa** cells are the standard human cell of the laboratory: a **cell line** (cells that keep dividing in a dish
indefinitely) grown from a cervical cancer taken from Henrietta Lacks in 1951. When biologists need "a typical human
cell", they often mean one of these.

Notice the steps: an atom to a protein is about a factor of 30, a protein to a bacterium a factor of a few
hundred, a bacterium to a human cell a factor of 10-20. From 0.1 nm to 20 µm is a factor of 200,000: between five and
six powers of ten.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Rules of thumb worth memorising: **small molecule 1 nm, protein 5 nm, ribosome 25 nm, virus 100 nm,
bacterium 1 µm, human cell 10-20 µm.** And $1 \\text{ µm}^3 = 1$ femtolitre (fL) $= 10^{-15}$ L.`,
    },
    {
      kind: 'text',
      md: `Why is $1 \\text{ µm}^3$ a femtolitre? A litre is a cube 10 cm on a side, so $1 \\text{ L} = (0.1 \\text{ m})^3 =
10^{-3}$ m³. A cubic micron is $(10^{-6} \\text{ m})^3 = 10^{-18}$ m³, which is $10^{-15}$ L. Converting units of
volume always means cubing the conversion of length, which is easy to forget.`,
    },
    {
      kind: 'text',
      md: `That cubing is the deepest point in this lesson. **Volume grows as the cube of length**: double the
diameter of a cell and its volume grows $2^3 = 8$ times; make it ten times wider and it holds a thousand times
as much. Surface area grows only as the square, so the **surface-to-volume ratio** falls as a cell grows (for a
sphere it is $3/r$).

This is why a HeLa cell, about 2000 µm³ (a sphere about 16 µm across, though on a dish it spreads flat to about
20 µm), has about 2000 times the volume of *E. coli* while being only 10-20 times wider. It is also why a large cell has relatively little membrane through which to feed its interior,
a theme that returns with diffusion and metabolism.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Comparing sizes by eye misleads by the cube. A ribosome looks "five times bigger" than a protein in a
drawing, but its volume is about a hundred times larger. When a claim is about how much *stuff* fits somewhere,
compare volumes, not lengths.`,
    },
    {
      kind: 'text',
      md: `The cube also lets you check numbers against each other. *E. coli* has a volume of about
$1 \\text{ µm}^3 = 10^9 \\text{ nm}^3$ and holds about 3 million proteins. A protein 5 nm across occupies about
65 nm³, so those proteins fill about $3 \\times 10^6 \\times 65 \\approx 2 \\times 10^8$ nm³: a fifth of the cell.
The interior of a cell is not a dilute soup; it is crowded, a fact that later shapes diffusion and binding.`,
    },
    {
      kind: 'media',
      id: 'goodsell-ecoli-2021',
      caption: 'The painting from the first look again, now with numbers in mind. It is an illustration drawn to scale, not a photograph. Each blob is a protein about 5 nm across or a ribosome about 25 nm across; together they fill a large share of the space.',
    },
  ],
  worked: {
    problem: `Treat a typical protein as a sphere 5 nm in diameter and *E. coli* as a container of volume 1 µm³.
How many protein-sized spheres could fit in the cell if it held nothing else, and how does that compare with the
roughly 3 million proteins it actually contains?`,
    steps: [
      'Convert the cell volume to nm³: $1 \\text{ µm} = 1000$ nm, so $1 \\text{ µm}^3 = (1000)^3 = 10^9$ nm³.',
      'Volume of one protein: $\\tfrac{4}{3}\\pi r^3$ with $r = 2.5$ nm gives $\\tfrac{4}{3}\\pi (2.5)^3 \\approx 65$ nm³.',
      'Number that fit: $10^9 / 65 \\approx 1.5 \\times 10^7$, about 15 million.',
      'Compare: 3 million actual proteins is $3 \\times 10^6 / 1.5 \\times 10^7 \\approx 0.2$ of that.',
    ],
    answer: `About 15 million protein-sized spheres would fill the cell, so its 3 million proteins take up roughly 20%
of the volume. Proteins make up about half the dry mass, and the rest of the space holds water, RNA, DNA,
metabolites (the sugars, amino acids and other small molecules the cell is using or building) and membranes.`,
  },
  problems: [
    {
      id: 'volume-ratio',
      make(rng) {
        const small = rng.pick([1, 2, 5])
        const factor = rng.pick([2, 3, 4, 5, 10, 20])
        const big = small * factor
        const ratio = factor ** 3
        return {
          kind: 'numeric',
          prompt: `Two spherical cells have diameters of ${small} µm and ${big} µm. How many times larger is the
volume of the bigger cell?`,
          answer: ratio,
          unit: '×',
          solution: `Volume scales as diameter cubed: $(${big}/${small})^3 = ${factor}^3 =$ ${num(ratio)}.`,
          hint: 'The diameter ratio, cubed.',
        }
      },
    },
    {
      id: 'sphere-femtolitres',
      make(rng) {
        const d = rng.pick([1, 2, 5, 8, 10, 15, 20])
        const v = (Math.PI / 6) * d ** 3
        return {
          kind: 'numeric',
          prompt: `A roughly spherical cell is ${d} µm in diameter. What is its volume in femtolitres
(1 fL = 1 µm³)? Use $V = \\tfrac{\\pi}{6} d^3$.`,
          answer: v,
          unit: 'fL',
          solution: `$V = \\tfrac{\\pi}{6} \\times ${d}^3 = \\tfrac{\\pi}{6} \\times ${d ** 3} \\approx$ ${num(v)} µm³, which is
${num(v)} fL.`,
        }
      },
    },
    {
      id: 'linear-from-volume',
      make(rng) {
        const vRatio = rng.pick([8, 27, 64, 125, 1000, 2000])
        const linear = Math.cbrt(vRatio)
        return {
          kind: 'numeric',
          prompt: `One cell has ${vRatio} times the volume of another of the same shape. How many times larger is
its diameter?`,
          answer: linear,
          unit: '×',
          solution: `Length scales as the cube root of volume: $\\sqrt[3]{${vRatio}} \\approx$ ${num(linear)}.`,
          hint: 'Undo the cube.',
        }
      },
    },
    {
      id: 'ladder',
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
      id: 'surface-to-volume',
      make(rng) {
        const r1 = rng.pick([0.5, 1, 2])
        const factor = rng.pick([2, 4, 5, 10])
        const r2 = r1 * factor
        return {
          kind: 'numeric',
          prompt: `A spherical cell of radius ${r1} µm grows to a radius of ${r2} µm. By what factor does its
surface-to-volume ratio ($3/r$ for a sphere) fall?`,
          answer: factor,
          unit: '×',
          solution: `$S/V = 3/r$, so the ratio falls in proportion to the radius: ${r2} / ${r1} = ${factor}. Surface
grew ${factor * factor}-fold but volume ${factor ** 3}-fold.`,
        }
      },
    },
    {
      id: 'double-diameter',
      make() {
        return {
          kind: 'choice',
          prompt: 'A cell doubles its diameter while keeping its shape. What happens to its volume and its surface area?',
          options: [
            'Volume grows 8-fold and surface area 4-fold, so each unit of membrane must serve twice as much interior.',
            'Volume and surface area both double, so the cell is simply a scaled-up copy.',
            'Volume grows 4-fold and surface area 2-fold, keeping the ratio between them fixed.',
            'Volume grows 8-fold and surface area 8-fold, since both depend on the diameter.',
          ],
          correct: 0,
          solution: 'Volume goes as length cubed ($2^3 = 8$) and area as length squared ($2^2 = 4$), so the surface-to-volume ratio halves.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Dalton (unit)',
      url: 'https://en.wikipedia.org/wiki/Dalton_(unit)',
      detail: '1 Da = 1/12 of the mass of a carbon-12 atom, 1.66 × 10⁻²⁷ kg; a hydrogen-1 atom is 1.008 Da; kDa and MDa used for proteins and other large molecules.',
    },
    {
      title: 'Wikipedia: HeLa',
      url: 'https://en.wikipedia.org/wiki/HeLa',
      detail: 'Immortal cell line derived from cervical cancer cells taken from Henrietta Lacks on 8 February 1951.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are biochemical nuts and bolts?"',
      url: 'https://book.bionumbers.org/how-big-are-biochemical-nuts-and-bolts/',
      detail: 'H–O bond ≈ 0.1 nm; C–C bond ≈ 0.15 nm; water molecule spacing ≈ 0.3 nm; glucose ≈ 1 nm; 1 nm rule of thumb for small building blocks.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is the average protein?"',
      url: 'https://book.bionumbers.org/how-big-is-the-average-protein/',
      detail: 'Typical soluble proteins 3-6 nm in diameter; median length ≈ 300 aa (bacteria), ≈ 400 aa (eukaryotes).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the molecular machines of the central dogma?"',
      url: 'https://book.bionumbers.org/how-big-are-the-molecular-machines-of-the-central-dogma/',
      detail: 'Ribosome diameter 20-30 nm; E. coli ribosome mass ≈ 2.5 MDa.',
    },
    {
      title: 'BioNumbers BNID 102320: size of the intact 70S ribosome (E. coli)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=102320',
      detail: '21 nm (210 Å particle), from the 3.5 Å crystal structure (Schuwirth et al. 2005).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are viruses?"',
      url: 'https://book.bionumbers.org/how-big-are-viruses/',
      detail: 'Characteristic virus size ≈ 100 nm; smaller viruses several tens of nm, larger several hundred nm; bacteriophage ≈ 70 nm diameter.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is an E. coli cell and what is its mass?"',
      url: 'https://book.bionumbers.org/how-big-is-an-e-coli-cell-and-what-is-its-mass/',
      detail: 'Diameter ≈ 1 µm, length ≈ 2 µm, volume ≈ 1 µm³ = 1 fL (BNID 101788).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is a human cell?"',
      url: 'https://book.bionumbers.org/how-big-is-a-human-cell/',
      detail: 'Red blood cell 7-8 µm, ≈ 100 µm³; HeLa ≈ 2000 µm³ (range 500-4000), ≈ 20 µm when confluent; oocyte ≈ 120 µm.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many proteins are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-proteins-are-in-a-cell/',
      detail: 'E. coli (1 µm³): 2-4 million proteins, ≈ 3 × 10⁶ per µm³.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the macromolecular composition of the cell?"',
      url: 'https://book.bionumbers.org/what-is-the-macromolecular-composition-of-the-cell/',
      detail: 'E. coli ≈ 70% water; protein ≈ 55% of dry weight.',
    },
  ],
}
