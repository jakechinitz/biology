import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** α-helix rise per residue, nm, and residues per turn (Wikipedia, Alpha helix). */
const HELIX_RISE = 0.15
const PER_TURN = 3.6
/** Minimum radius of a protein sphere: R = 0.066 M^(1/3) nm with M in Da (Erickson 2009). */
const R_COEFF = 0.066

export const proteinStructure: Topic = {
  id: 'l1-protein-structure',
  level: 1,
  unit: 'proteins',
  title: 'Protein structure: helix, sheet, fold, complex',
  summary: 'Sequence, then helices and sheets held by backbone hydrogen bonds, then a compact fold, then assemblies of chains; a 50 kDa protein is about 5 nm across.',
  prereqs: ['l1-amino-acids', 'l0-weak-bonds'],
  minutes: 18,
  why: `A protein does its job because of its shape: a pocket that fits one molecule, a surface that grips another, a
hinge that moves. The shapes are built in layers, from the sequence to local helices and sheets to a compact fold to
complexes of several chains, and the same few motifs recur everywhere. Knowing them, and their sizes in nanometres, lets
you read any structure in the Protein Data Bank, the public archive of measured protein shapes.`,
  body: [
    {
      kind: 'text',
      md: `Think of an old coiled telephone cord. The wire itself is one long line; it is wound into a regular coil; the
coiled cord then bunches up into a tangle of one particular shape; and several cords can be bundled together. A protein
has the same four layers. The clip below, a short explainer from DeepMind (the AI company whose AlphaFold predicts
protein shapes), shows why the final shape is what matters.`,
    },
    {
      kind: 'media',
      id: 'protein-folding-explained-deepmind',
      caption: 'A short spoken explainer (lecture style, not microscope footage). Notice the main point: a protein is a chain of amino acids, and what it does depends on the 3D shape the chain folds into.',
    },
    {
      kind: 'text',
      md: `Biochemists describe a protein's structure at four levels:

| Level | What it is | Held together by |
|---|---|---|
| **Primary** | the sequence of residues, N to C | peptide bonds |
| **Secondary** | local regular shapes: α-helices and β-sheets | hydrogen bonds between backbone groups |
| **Tertiary** | the whole chain's 3D fold | hydrophobic effect, many weak bonds, sometimes disulfides |
| **Quaternary** | several chains packed into one complex | the same weak forces, between chains |`,
    },
    {
      kind: 'text',
      md: `**Why helices and sheets?** Every residue's backbone carries an N–H (a hydrogen-bond donor, the side that offers
the hydrogen) and a C=O (an acceptor, the oxygen that receives it). In water they bond to water.

A folded protein packs its oily side chains together in a **core**, away from water. Bury backbone groups in that core
without partners and each lost hydrogen bond costs a few $k_BT$. There are two regular ways for a chain to pair up all
its own N–H and C=O groups: the helix and the sheet. The chemist Linus Pauling, with Robert Corey and Herman Branson,
worked out the helix by building models in 1951, before any protein structure had been seen.`,
    },
    {
      kind: 'text',
      md: `**The α-helix.** The backbone winds into a right-handed spiral in which each C=O bonds to the N–H four residues
further along ($i \\to i+4$). The numbers:

- 3.6 residues per turn, so each residue turns the helix by 100°;
- a rise of **0.15 nm per residue** along the axis, so one turn (the pitch) is 0.54 nm;
- about 1.2 nm across including average side chains, which point outward like bristles.

A typical helix has about ten residues, three turns, 1.5 nm long, though some run to forty or more. Residues differ in
how happily they sit in a helix: alanine is the best, glycine costs about 1 kcal/mol more and proline about
3.2 kcal/mol (1 kcal is 4.18 kJ, so about 13 kJ/mol or 5 $k_BT$), because proline has no N–H to donate and its ring clashes with the turn before it.`,
    },
    {
      kind: 'text',
      md: `Because each residue turns 100°, residues $i$, $i+3$, $i+4$ and $i+7$ end up on roughly the same face. Put an
oily residue at those positions and the helix gets one oily stripe and one polar face: an **amphipathic** (Greek, "both
feelings") helix that lies along a membrane or packs against another helix.`,
    },
    {
      kind: 'text',
      md: `**The β-sheet.** Here the chain is almost fully stretched into a **strand**, and neighbouring strands lie side by
side with hydrogen bonds running between them. Two residues along a strand span about 0.6 nm, so each adds about
**0.3 nm**, twice the helix rise; neighbouring strands are about 0.5 nm apart. Strands are typically 3 to 10 residues
long and can run the same way (**parallel**) or opposite ways (**antiparallel**). Side chains alternate above and below
the sheet, so a sheet can have one oily face and one polar face.

| | α-helix | β-strand |
|---|---|---|
| Rise per residue | 0.15 nm | about 0.3 nm |
| Hydrogen bonds | within one stretch, $i \\to i+4$ | between neighbouring strands |
| Typical φ, ψ | (−60°, −45°) | (−140°, 135°) antiparallel, (−120°, 115°) parallel |`,
    },
    {
      kind: 'text',
      md: `**The fold.** Helices and sheets, joined by loops and turns, pack into a compact **tertiary structure** with oily
side chains in a core and polar ones on the surface. Its main glue is the hydrophobic effect, with hydrogen bonds, salt
bridges and close van der Waals packing (Level 0) adding up; **secreted** proteins (ones the cell exports, such as
digestive enzymes and the hormone insulin) often add covalent disulfide bonds between cysteines.

Larger proteins are built from **domains**, units of about 50 to 250 residues (about 100 on average) that fold
independently, like beads of folded chain on a string. About 40% of bacterial proteins and about 65% of eukaryotic
proteins have more than one domain. The number of distinct domain shapes is small: the CATH database, a catalogue that
classifies known domains by shape, sorts them into roughly 800 fold families, so nature reuses a limited vocabulary.`,
    },
    {
      kind: 'text',
      md: `**How big is a protein?** All proteins have nearly the same density, about 1.37 g/cm³, so each dalton occupies
$1.21 \\times 10^{-3}$ nm³. Treating a protein as a smooth sphere of mass $M$ (in Da) gives the smallest radius it could
have:

$$R_{\\min} = 0.066\\, M^{1/3}\\ \\text{nm}$$

| Mass | $R_{\\min}$ | Example size |
|---|---|---|
| 10 kDa | 1.4 nm | a small domain, about 90 residues |
| 50 kDa | 2.4 nm | a medium-sized protein, about 5 nm across |
| 100 kDa | 3.1 nm | |
| 500 kDa | 5.2 nm | a large complex |

Real **globular** proteins (compact, roughly ball-shaped ones, as opposed to long fibres) behave as if 1.2 to 1.3
times bigger, because they are not perfect spheres and carry a shell of
bound water. Radius grows only as the cube root of mass: eight times the mass, twice the radius.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Protein sizes:** helix rise 0.15 nm per residue, strand about 0.3 nm per residue; a domain about 100 residues
(11 kDa, about 3 nm across); a 50 kDa protein about 5 nm across. Metabolites usually weigh under 500 Da and the enzymes
that handle them about 100 times more, so an enzyme dwarfs what it works on.`,
    },
    {
      kind: 'text',
      md: `**Complexes.** Many proteins work as assemblies. **Haemoglobin**, the protein that carries oxygen in red blood
cells, is in adults two α chains (141 residues) and two β chains (146 residues), 64 kDa in all, with four **haem**
groups: flat rings with an iron atom at the centre, where an oxygen molecule binds. About half of all proteins function
as **oligomers** (small assemblies) of identical chains, most often **dimers** (two copies) and **tetramers** (four). At
the large end, the **proteasome**, a barrel that shreds proteins the cell no longer wants, is four rings of seven
**subunits** (the individual chains of a complex), 28 in all, and virus shells are often built from multiples of 60
copies.`,
    },
    {
      kind: 'text',
      md: `**The Protein Data Bank (PDB)** is the public archive of experimentally determined structures. As of December 2026
it holds about 264,000 entries. Three methods produced almost all of them, each explained properly in Level 2:

- **X-ray crystallography**: grow a crystal of the protein, shine X-rays through it and compute the atom positions
  from the pattern of scattered spots (about 210,000 entries);
- **cryo-electron microscopy** (cryo-EM): freeze the protein in a thin film of ice and average thousands of electron
  microscope pictures of single molecules (about 39,000);
- **NMR** (nuclear magnetic resonance, the physics of a hospital MRI scanner): measure distances between atoms in a
  dissolved protein from how their nuclei respond in a strong magnet (most of the rest).

Level 8 shows how AlphaFold learned to predict structures from this archive.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A structure in the PDB is one well-ordered snapshot, often of a protein in a crystal. Real proteins flex, and some
regions have no fixed structure at all; the topic after folding is about that motion.`,
    },
  ],
  worked: {
    problem: `A cell membrane is two sheets of lipids back to back (a **bilayer**), oily tails inside and water-loving head
groups facing out. A membrane protein crosses it with an α-helix. Suppose the oily core of the membrane is about 3.0 nm
thick (the whole bilayer, with its head groups, is 4-5 nm). How many residues must the helix have to span the core, and
how many turns is that?`,
    steps: [
      'Each residue raises an α-helix by 0.15 nm.',
      'Residues needed: $3.0 / 0.15 = 20$.',
      'Turns: $20 / 3.6 \\approx 5.6$.',
      'A β-strand, at about 0.3 nm per residue, would need only about 10 residues, but a single strand cannot pair its N–H and C=O groups with anything inside a membrane; a helix pairs them with itself.',
    ],
    answer: `About 20 residues, about 5.6 turns. Stretches of about 20 oily residues in a sequence are the signature that
predicts a membrane-spanning helix, which the membrane-proteins topic picks up.`,
  },
  problems: [
    {
      id: 'helix-length',
      make(rng) {
        const n = rng.pick([7, 10, 14, 18, 22, 28, 40])
        const answer = n * HELIX_RISE
        return {
          kind: 'numeric',
          prompt: `How long is an α-helix of ${n} residues, along its axis, in nm? (Rise ${HELIX_RISE} nm per residue.)`,
          answer,
          unit: 'nm',
          solution: `${n} × ${HELIX_RISE} = ${num(answer)} nm, or ${fmt(n / PER_TURN)} turns of ${PER_TURN} residues.`,
        }
      },
    },
    {
      id: 'helix-turns',
      make(rng) {
        const L = rng.pick([1.5, 2.7, 3.0, 4.5, 6.0])
        const residues = L / HELIX_RISE
        const answer = residues / PER_TURN
        return {
          kind: 'numeric',
          prompt: `An α-helix is ${L} nm long. How many turns does it make? (0.15 nm rise per residue, 3.6 residues per turn.)`,
          answer,
          unit: 'turns',
          solution: `Residues: ${L} / 0.15 = ${fmt(residues)}. Turns: ${fmt(residues)} / 3.6 ≈ ${num(answer)}. Equivalently, ${L} nm divided by the 0.54 nm pitch.`,
        }
      },
    },
    {
      id: 'radius-from-mass',
      make(rng) {
        const kDa = rng.pick([5, 14, 25, 40, 64, 150, 250])
        const answer = R_COEFF * (kDa * 1000) ** (1 / 3)
        return {
          kind: 'numeric',
          prompt: `Using $R_{\\min} = 0.066\\, M^{1/3}$ nm (with $M$ in Da), what is the minimum radius of a ${kDa} kDa protein, in nm?`,
          answer,
          unit: 'nm',
          solution: `$M^{1/3} = (${kDa * 1000})^{1/3} \\approx ${fmt((kDa * 1000) ** (1 / 3))}$; $\\times 0.066 \\approx$ ${num(answer)} nm. Its diameter is about ${num(2 * answer)} nm.`,
        }
      },
    },
    {
      id: 'radius-scaling',
      make(rng) {
        const m1 = rng.pick([20, 25, 30])
        const factor = rng.pick([2, 4, 8, 10, 27])
        const r1 = Number((R_COEFF * (m1 * 1000) ** (1 / 3)).toPrecision(2))
        const answer = r1 * factor ** (1 / 3)
        return {
          kind: 'numeric',
          prompt: `A ${m1} kDa protein has a radius of about ${fmt(r1, 2)} nm. A complex has ${factor} times the mass and the same
density. About what radius would it have if it were also roughly spherical, in nm?`,
          answer,
          unit: 'nm',
          tolerance: 0.06,
          solution: `Volume scales with mass, radius with its cube root: ${fmt(r1, 2)} × ${factor}$^{1/3}$ = ${fmt(r1, 2)} × ${fmt(factor ** (1 / 3))} ≈ ${num(answer)} nm.`,
          hint: 'Mass ∝ volume ∝ radius³.',
        }
      },
    },
    {
      id: 'residues-from-radius',
      make(rng) {
        const R = rng.pick([1.5, 2, 2.5, 3, 4])
        const mass = (R / R_COEFF) ** 3
        const answer = mass / 110
        return {
          kind: 'numeric',
          prompt: `A compact protein has a minimum radius of ${R} nm. Using $R_{\\min} = 0.066\\, M^{1/3}$ nm and 110 Da per residue,
about how many residues does it have?`,
          answer,
          unit: 'residues',
          solution: `$M = (${R}/0.066)^3 \\approx$ ${num(mass)} Da; ÷ 110 ≈ ${num(answer)} residues.`,
        }
      },
    },
    {
      id: 'helix-face',
      make(rng) {
        const k = rng.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
        const raw = (100 * k) % 360
        const answer = raw > 180 ? 360 - raw : raw
        return {
          kind: 'numeric',
          prompt: `In an α-helix each residue sits 100° around the axis from the one before. Looking down the axis, what is the
smallest angle between the directions of residue 1 and residue ${1 + k}, in degrees?`,
          answer,
          unit: '°',
          solution: `${k} steps × 100° = ${100 * k}°, which is ${raw}° after removing whole turns, so the smaller angle is ${answer}°.
${answer <= 60 ? 'They sit on nearly the same face.' : answer >= 140 ? 'They point to nearly opposite faces.' : 'They are partly around the helix from each other.'}`,
          hint: 'Subtract multiples of 360°, then take the smaller of the angle and 360° minus it.',
        }
      },
    },
    {
      id: 'which-level',
      make(rng) {
        const cases = [
          { text: 'Haemoglobin is made of two α chains and two β chains packed together.', correct: 3 },
          { text: 'Residues 20-31 of a chain form a right-handed spiral with C=O(i) bonded to N–H(i+4).', correct: 1 },
          { text: 'A chain\'s two domains pack against each other, with oily side chains buried in their cores.', correct: 2 },
          { text: 'The chain reads Met-Ala-Lys-Glu-... from the N-terminus.', correct: 0 },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: `Which level of protein structure does this describe? "${c.text}"`,
          options: ['Primary', 'Secondary', 'Tertiary', 'Quaternary'],
          correct: c.correct,
          solution: 'Primary is the sequence; secondary the local helices and sheets; tertiary the whole fold of one chain; quaternary the packing of several chains.',
        }
      },
    },
    {
      id: 'why-secondary',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why are α-helices and β-sheets so common inside folded proteins?',
          options: [
            'They let a buried backbone hydrogen-bond its own N–H and C=O groups, which would otherwise lose their partners when water is excluded.',
            'They are the only shapes that the side chains of the twenty amino acids can fit into.',
            'They are held together by disulfide bonds, which make them the strongest possible shapes.',
            'They form because peptide bonds rotate freely and helices are the most compact way to coil.',
          ],
          correct: 0,
          solution: 'The backbone is polar. Inside a protein there is no water to bond to, so the chain pairs its own N–H and C=O groups: within one stretch (helix) or between strands (sheet). The flat, rigid peptide bonds are what make such regular shapes possible.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Alpha helix"',
      url: 'https://en.wikipedia.org/wiki/Alpha_helix',
      detail: '3.6 residues per turn, 100° per residue; 1.5 Å (0.15 nm) rise; 5.4 Å pitch; ≈ 12 Å diameter with side chains; i+4 → i hydrogen bonds; typical helix ≈ 10 residues, 4 to 40+; propensity Gly 1.00, Pro 3.16 kcal/mol relative to Ala; Pauling, Corey & Branson 1951.',
    },
    {
      title: 'Wikipedia, "Beta sheet"',
      url: 'https://en.wikipedia.org/wiki/Beta_sheet',
      detail: 'Cα(i) to Cα(i+2) ≈ 6 Å; strands ≈ 5 Å apart; φ, ψ ≈ (−140°, 135°) antiparallel and (−120°, 115°) parallel; strands typically 3-10 residues; side chains alternate faces.',
    },
    {
      title: 'Wikipedia, "Protein domain"',
      url: 'https://en.wikipedia.org/wiki/Protein_domain',
      detail: 'Domains ≈ 50-250 residues, average ≈ 100; 40% of prokaryotic and ≈ 65% of eukaryotic proteins multi-domain; CATH ≈ 800 fold families; domains fold independently.',
    },
    {
      title: 'Erickson 2009, "Size and shape of protein molecules at the nanometer level determined by sedimentation, gel filtration, and electron microscopy", Biological Procedures Online 11:32',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3055910/',
      detail: 'Protein density ≈ 1.37 g/cm³; V = 1.212×10⁻³ nm³/Da; R_min = 0.066 M^(1/3) nm; Table 1: 10 kDa 1.42 nm, 50 kDa 2.4 nm, 100 kDa 3.05 nm, 500 kDa 5.21 nm; globular proteins Rs/Rmin ≈ 1.2-1.3.',
    },
    {
      title: 'Wikipedia, "Hemoglobin"',
      url: 'https://en.wikipedia.org/wiki/Hemoglobin',
      detail: 'Two α (141 residues) and two β (146 residues) subunits; ≈ 64,000 Da; four haem groups.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is the average protein?"',
      url: 'https://book.bionumbers.org/how-big-is-the-average-protein/',
      detail: 'About half of proteins function as homo-oligomers, dimers and tetramers most common (BNID 109185); metabolites usually under 500 Da, their enzymes about 100 times heavier.',
    },
    {
      title: 'Wikipedia, "Protein quaternary structure"',
      url: 'https://en.wikipedia.org/wiki/Protein_quaternary_structure',
      detail: 'Proteasome: four heptameric rings, 28 subunits; viral capsids often multiples of 60 proteins.',
    },
    {
      title: 'RCSB PDB Data API, current holdings and search counts (queried 11 Dec 2026)',
      url: 'https://data.rcsb.org/rest/v1/holdings/current/entry_ids',
      detail: '264,460 current entries; by experimental method: X-ray 209,871, EM 38,887, NMR 14,897.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What lipids are most abundant in membranes?"',
      url: 'https://book.bionumbers.org/what-lipids-are-most-abundant-in-membranes/',
      detail: 'Bilayer about 4-5 nm wide; lipid length about 2 nm.',
    },
  ],
}
