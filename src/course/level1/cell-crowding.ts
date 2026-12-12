import { fmt, num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** Partial specific volume of an average protein, mL per gram (BNID 104272). */
const PROTEIN_SPECIFIC_VOLUME = 0.73

export const cellCrowding: Topic = {
  id: 'l1-cell-crowding',
  level: 1,
  unit: 'cell',
  title: 'The crowded cell: an inventory',
  summary:
    'An E. coli cell packs about three million proteins into a cubic micron, so macromolecules fill a fifth to a third of the space, sit a few nanometres apart, and diffuse ten times slower than in water.',
  prereqs: ['l1-translation', 'l1-bilayer'],
  minutes: 18,
  why: `Biochemistry is mostly done in dilute **buffer** (a watery salt solution held at a fixed pH), but the inside of a cell is closer to a dense gel. Counting what is
actually in a bacterium shows how close together everything sits, and that crowding changes how fast molecules move and
how tightly they bind. Every number about rates and affinities in later levels should be read with this picture in mind.`,
  body: [
    {
      kind: 'text',
      md: `Take one *E. coli* cell of about 1 µm³ (one femtolitre) and count everything in it. First, a picture of what
the count adds up to:`,
    },
    {
      kind: 'media',
      id: 'goodsell-ecoli-2021',
      caption: 'A painting, not a photograph, drawn to scale by David Goodsell from what is known about each molecule. The blobs are individual proteins and ribosomes, the strands are DNA, and the layered band at the edge is the membranes and wall. Notice how little empty space there is.',
    },
    {
      kind: 'text',
      md: `Level 0 already converted concentrations into copy numbers; here is the whole inventory, using the topics just
covered:

| Contents of one *E. coli* cell | Copies |
|---|---|
| Water molecules (about 70% of the mass) | about $2 \\times 10^{10}$ |
| Free metabolite molecules (about 250 mM in all; glutamate alone about 100 mM) | about $1.5 \\times 10^8$ |
| Protein molecules | about $3 \\times 10^6$ (2-4 million) |
| Ribosomes | 6800 (slow growth) to 72,000 (fast growth) |
| RNA polymerases | 1500 to 11,000 |
| mRNA molecules | about 3000-8000 |
| A typical transcription factor, such as LacI | about 10 |

The protein mass alone comes to about 0.2 g per mL of cytoplasm, and all **macromolecules** (the large molecules:
proteins, RNA and DNA) together (protein, RNA and
DNA) to about 300-400 g per litre: a third or more of the mass of the same volume of pure water.`,
    },
    {
      kind: 'text',
      md: `**How much of the space is taken?** A gram of protein occupies about 0.73 mL, so 0.2 g/mL of protein fills
about 15% of the volume on its own. Adding RNA, DNA and the rest, estimates for the fraction of cytoplasm occupied by
macromolecules range from 20-30% to as much as 34-44%, depending on the method. No single protein is at high
concentration; the crowding is the sum of thousands of different species.

**How far apart are they?** Three million proteins in 1 µm³ ($10^9$ nm³) give each one about 330 nm³ of room. That is
a cube about 7 nm on a side, so centre to centre, neighbouring proteins sit about 7 nm apart. A typical soluble protein
(one floating free in the cytoplasm rather than set in a membrane) is 3-6 nm across, so the gap between surfaces is only one to a few nanometres: less than the size of the proteins
themselves.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Mean spacing from a number density $n$: each particle has volume $1/n$, so the typical distance between
neighbours is

$$d \\approx n^{-1/3}$$

For *E. coli* proteins, $n \\approx 3 \\times 10^6$ µm⁻³ gives $d \\approx 7$ nm, barely more than the width of a protein.`,
    },
    {
      kind: 'text',
      md: `**Consequence 1: diffusion slows.** Green fluorescent protein (GFP), a small jellyfish protein that glows green
and is used to make other proteins visible, diffuses at about 87 µm²/s in water but about 7.7 µm²/s in the *E. coli*
cytoplasm, about 11 times slower. A larger **fusion protein** (two genes joined so that they make a single chain) of
72 kDa managed only 2.5 µm²/s. Small metabolites are slowed about fourfold, and DNA tens to hundreds of times. Crowding is one cause, along
with the viscosity of the fluid between molecules and transient sticking to other molecules.

Even slowed, diffusion is quick on this scale: with $t \\approx L^2/6D$, GFP crosses 1 µm of cytoplasm in about 0.02 s.
The slowdown matters more for searches: a protein looking for one site among millions makes fewer attempts per second.`,
    },
    {
      kind: 'text',
      md: `**Consequence 2: binding gets stronger.** Crowding molecules take space that another molecule cannot enter, so
that molecule's effective concentration, its chemical *activity*, is higher than its count suggests. A point-sized
molecule among crowders filling a fraction $\\phi$ of space sees only $1 - \\phi$ of the volume, so its activity rises by
$1/(1-\\phi)$. For a protein-sized molecule the effect is much larger, because a crowder keeps the centre of a molecule
of similar size out of a sphere of twice its own radius: eight times its own volume.

Association reduces the total excluded volume, so crowding favours binding and assembly. In the test tube, adding 150 g/L
of the protein albumin (the most abundant protein of blood plasma) raised one DNA-binding constant about 10-fold, and 200 g/L of the sugar polymer dextran raised the
assembly constant of a ten-subunit complex about 500,000-fold. Crowding also slows reactions limited by diffusion and
can speed slow ones limited by a chemical step.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A dissociation constant measured in dilute buffer is not guaranteed to hold in a cell. Excluded volume pushes
toward tighter binding, but weak nonspecific attractions between proteins push the other way, and how much the two
cancel inside real cells is still being measured. Treat test-tube $K_d$ values as a good first estimate, uncertain by a
factor that can be large for big assemblies.`,
    },
    {
      kind: 'text',
      md: `Pictures mislead in both directions. Many animations, including the original *Inner Life of the Cell*, show a
nearly empty cytoplasm so that the machines can be seen; its "protein packing" version and David Goodsell's paintings
fill the space to realistic density. Compare the clip below with the painting above.`,
    },
    {
      kind: 'media',
      id: 'protein-packing-biovisions',
      caption: 'An animation, not footage: the "protein packing" version of The Inner Life of the Cell, with the cytoplasm filled to something like its real density. Notice how much harder it is to pick out any one machine. Real molecules also jiggle constantly rather than moving purposefully.',
    },
    {
      kind: 'text',
      md: `The next topic tours the compartments into which eukaryotes divide this crowd, and Level 2 shows cryo-electron
tomograms (3D pictures of frozen cells made with an electron microscope) in which individual ribosomes can be counted in
place.`,
    },
  ],
  worked: {
    problem: `An *E. coli* cell of 1 µm³ contains about 3 × 10⁶ proteins with an average mass of about 30 kDa (about 300
residues, rounding each to 100 Da as Level 0 does). Estimate the mean spacing between proteins, their mass concentration in g/mL, and the fraction of the
volume they occupy (use 0.73 mL per gram of protein).`,
    steps: [
      'Volume per protein: $10^9 \\text{ nm}^3 / 3 \\times 10^6 \\approx 333$ nm³, so the spacing is $333^{1/3} \\approx 6.9$ nm.',
      'Mass: $3 \\times 10^6 \\times 3 \\times 10^4$ Da $= 9 \\times 10^{10}$ Da $= 9 \\times 10^{10} / 6.022 \\times 10^{23} \\approx 1.5 \\times 10^{-13}$ g.',
      'Concentration: 1 µm³ is $10^{-12}$ mL, so about $0.15$ g/mL.',
      'Volume fraction: $0.15 \\times 0.73 \\approx 0.11$, so proteins alone fill about 11%.',
    ],
    answer: `Proteins sit about 7 nm apart and fill roughly a tenth of the cell. Ribosomes, RNA and DNA bring the total
macromolecular share to the 20-30% (or more) that crowding measurements report.`,
  },
  problems: [
    {
      id: 'spacing',
      make(rng) {
        const perUm3 = rng.pick([1e6, 2e6, 3e6, 4e6, 1e5, 1e4])
        const spacing = Math.cbrt(1e9 / perUm3)
        return {
          kind: 'numeric',
          prompt: `Molecules are present at ${num(perUm3)} per µm³. Using $d \\approx n^{-1/3}$, what is their typical spacing in nm?
(1 µm³ = $10^9$ nm³.)`,
          answer: spacing,
          unit: 'nm',
          solution: `Volume per molecule: $10^9 / (${fmt(perUm3)}) =$ ${num(1e9 / perUm3)} nm³. Cube root: ${num(spacing)} nm.`,
        }
      },
    },
    {
      id: 'volume-fraction',
      make(rng) {
        const count = rng.pick([2e6, 3e6, 4e6])
        const kDa = rng.pick([25, 30, 40])
        const volume = rng.pick([0.7, 1, 2])
        const grams = (count * kDa * 1000) / AVOGADRO
        const fraction = (100 * grams * PROTEIN_SPECIFIC_VOLUME) / (volume * 1e-12)
        return {
          kind: 'numeric',
          prompt: `A bacterium of ${volume} µm³ holds ${num(count)} proteins of average mass ${kDa} kDa. Protein occupies
${PROTEIN_SPECIFIC_VOLUME} mL per gram. What percentage of the cell's volume do the proteins fill? (1 µm³ = $10^{-12}$ mL.)`,
          answer: fraction,
          unit: '%',
          tolerance: 0.05,
          solution: `Mass: ${num(count)} × ${kDa * 1000} Da ÷ $N_A$ = ${num(grams)} g. Volume: × ${PROTEIN_SPECIFIC_VOLUME} mL/g =
${num(grams * PROTEIN_SPECIFIC_VOLUME)} mL. Fraction: ÷ ${num(volume * 1e-12)} mL ≈ ${num(fraction)}%.`,
          hint: 'A dalton is a gram per mole.',
        }
      },
    },
    {
      id: 'crowded-crossing',
      make(rng) {
        const dWater = rng.pick([60, 87, 100])
        const slowdown = rng.pick([4, 10, 11, 30])
        const length = rng.pick([1, 2, 5, 20])
        const dCell = dWater / slowdown
        const t = (length * length) / (6 * dCell)
        return {
          kind: 'numeric',
          prompt: `A protein diffuses at ${dWater} µm²/s in water and ${slowdown} times slower in cytoplasm. Using $t = L^2/6D$,
how many seconds does it take to cover ${length} µm inside the cell?`,
          answer: t,
          unit: 's',
          solution: `$D_{cell} = ${dWater}/${slowdown} =$ ${num(dCell)} µm²/s. $t = ${length * length} / (6 \\times ${fmt(dCell)}) \\approx$ ${num(t)} s.`,
        }
      },
    },
    {
      id: 'neighbours',
      make(rng) {
        const perUm3 = rng.pick([2e6, 3e6, 4e6])
        const radius = rng.pick([10, 15, 20, 30])
        const volumeUm3 = (4 / 3) * Math.PI * Math.pow(radius / 1000, 3)
        const count = perUm3 * volumeUm3
        return {
          kind: 'numeric',
          prompt: `Proteins are at ${num(perUm3)} per µm³. On average, how many protein molecules lie within ${radius} nm of a
given point in the cytoplasm?`,
          answer: count,
          unit: 'proteins',
          solution: `Sphere volume: $\\tfrac{4}{3}\\pi (${radius / 1000} \\,\\mu\\text{m})^3 =$ ${num(volumeUm3)} µm³. Times ${num(perUm3)} per µm³ ≈ ${num(count)}.`,
          hint: 'Convert nm to µm first: 1 nm = 0.001 µm.',
        }
      },
    },
    {
      id: 'free-volume',
      make(rng) {
        const phi = rng.pick([0.1, 0.2, 0.3, 0.4])
        const conc = rng.pick([1, 5, 10, 50])
        const effective = conc / (1 - phi)
        return {
          kind: 'numeric',
          prompt: `A very small molecule is present at ${conc} µM averaged over the whole cytoplasm, but crowders occupy ${Math.round(phi * 100)}%
of the volume and it cannot enter them. Treating it as a point, what is its effective concentration in the space it can
reach, in µM?`,
          answer: effective,
          unit: 'µM',
          solution: `Only $1 - ${phi} = ${fmt(1 - phi)}$ of the volume is available, so the concentration there is ${conc} / ${fmt(1 - phi)} ≈ ${num(effective)} µM.
For a molecule as large as the crowders, the excluded volume and the effect are much larger.`,
        }
      },
    },
    {
      id: 'copy-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these contents of a single *E. coli* cell from most to fewest copies.',
          items: [
            'Water molecules',
            'Free metabolite molecules',
            'Protein molecules (all kinds together)',
            'Ribosomes',
            'LacI repressor molecules',
          ],
          solution: 'About $2 \\times 10^{10}$ water, $1.5 \\times 10^8$ metabolites, $3 \\times 10^6$ proteins, $10^4$-$10^5$ ribosomes, about 10 LacI.',
        }
      },
    },
    {
      id: 'kd-in-cell',
      make() {
        return {
          kind: 'choice',
          prompt: 'Two proteins bind with $K_d$ = 1 µM in dilute buffer. What is the best expectation inside a crowded cytoplasm?',
          options: [
            'Excluded volume tends to strengthen binding, but nonspecific attractions can offset it, so the in-cell value may differ and must be measured.',
            'Exactly 1 µM, because a dissociation constant is a fixed property of the two molecules.',
            'Much weaker binding, because crowders always occupy the binding sites.',
            'Binding becomes irreversible, because the complex cannot diffuse apart in a crowded space.',
          ],
          correct: 0,
          solution: 'Excluded volume raises the activity of each partner and favours the more compact complex; weak stickiness to other proteins pulls the other way. The net in-cell effect is an empirical question.',
        }
      },
    },
    {
      id: 'why-slower',
      make() {
        return {
          kind: 'choice',
          prompt: 'GFP diffuses about 11 times more slowly in *E. coli* cytoplasm than in water. Which explanation fits the evidence best?',
          options: [
            'Crowding by macromolecules, a more viscous fluid between them, and transient binding together slow it down.',
            'GFP unfolds inside cells and becomes a long, slow-moving chain.',
            'The cytoplasm is solid, so GFP moves only when the cell membrane flexes.',
            'Cells are colder than the water used in the test tube, which slows diffusion tenfold.',
          ],
          correct: 0,
          solution: 'GFP stays folded and fluorescent in cells, the cytoplasm remains fluid, and temperature differences change $D$ by tens of percent at most. Crowding, viscosity and sticking account for the slowdown.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many proteins are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-proteins-are-in-a-cell/',
      detail: 'E. coli ≈ 3 × 10⁶ proteins per µm³ (2-4 million per 1 µm³ cell); protein mass density ≈ 0.19 g/mL derived, 0.24 g/mL measured; ≈ 70% water; average 300 aa at ≈ 100 Da.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the concentrations of free metabolites in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-concentrations-of-free-metabolites-in-cells/',
      detail: 'Total free metabolites ≈ 250 mM; glutamate ≈ 100 mM.',
    },
    {
      title: 'BioNumbers BNID 101851: number of water molecules per E. coli cell',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101851',
      detail: '≈ 2 × 10¹⁰.',
    },
    {
      title: 'BioNumbers BNID 101441: ribosomes per E. coli cell',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101441',
      detail: '6800 (≈ 100-min doubling) to 72,000 (≈ 24-min doubling).',
    },
    {
      title: 'BioNumbers BNID 101440: RNA polymerase molecules per E. coli cell',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101440',
      detail: '1500-11,400 per cell.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many mRNAs are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-mrnas-are-in-a-cell/',
      detail: 'E. coli ≈ 3000-8000 mRNAs per cell.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the copy numbers of transcription factors?"',
      url: 'https://book.bionumbers.org/what-are-the-copy-numbers-of-transcription-factors/',
      detail: 'LacI ≈ 10 copies per cell.',
    },
    {
      title: 'Wikipedia, "Macromolecular crowding"',
      url: 'https://en.wikipedia.org/wiki/Macromolecular_crowding',
      detail: 'E. coli cytoplasm 300-400 mg/mL of macromolecules (Zimmerman & Trach 1991); crowding raises activity and favours association.',
    },
    {
      title: 'BioNumbers BNID 106973: fraction of cell volume occupied by macromolecules',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=106973',
      detail: '20-30% (Ellis 2001, "Macromolecular crowding: obvious but underappreciated").',
    },
    {
      title: 'BioNumbers BNID 105814: excluded volume fraction in E. coli cytoplasm',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105814',
      detail: '34-44% (Zimmerman & Trach 1991); other estimates 20-40%.',
    },
    {
      title: 'BioNumbers BNID 110500: fraction of bacterial cytoplasm occupied by macromolecules',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110500',
      detail: '20-40% (Parry et al. 2014).',
    },
    {
      title: 'BioNumbers BNID 104272: partial specific volume of average protein',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104272',
      detail: '0.73 mL/g.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is the average protein?"',
      url: 'https://book.bionumbers.org/how-big-is-the-average-protein/',
      detail: 'Typical soluble proteins ≈ 3-6 nm in diameter.',
    },
    {
      title: 'Elowitz, Surette, Wolf, Stock & Leibler (1999), "Protein mobility in the cytoplasm of Escherichia coli", J. Bacteriol. 181:197-203',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC103549',
      detail: 'GFP 7.7 ± 2.5 µm²/s in cytoplasm vs 87 µm²/s in water (≈ 11-fold); 72 kDa fusion 2.5 µm²/s.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'Cytoplasmic slowdown from viscosity, binding and crowding; small metabolites ≈ 4-fold slower, DNA tens to hundreds of times.',
    },
    {
      title: 'Zhou, Rivas & Minton (2008), "Macromolecular crowding and confinement: biochemical, biophysical, and potential physiological consequences", Annu. Rev. Biophys. 37:375-397',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2826134',
      detail: '≈ 200 g/L dextran raised a decamer association constant ≈ 500,000-fold; 150 g/L BSA raised a DNA-binding constant ≈ 10-fold; crowding slows diffusion-limited and speeds transition-state-limited association; soft attractions offset excluded volume.',
    },
  ],
}
