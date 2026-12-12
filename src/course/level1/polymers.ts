import { fmt, num } from '../answers'
import { AVOGADRO, BODY_TEMPERATURE, GAS_CONSTANT } from '../constants'
import type { Topic } from '../types'

/** RT at 37 °C in kJ/mol (about 2.58). */
const RT = (GAS_CONSTANT * BODY_TEMPERATURE) / 1000
/** Mass of one dalton in grams (1 g/mol divided by Avogadro's number). */
const DALTON_G = 1 / AVOGADRO
/** Water, the molecule lost in each condensation: 18.015 Da (H2O, standard atomic masses). */
const WATER_DA = 18.015
/** Free energy released by hydrolysing pyrophosphate, kJ/mol (Wikipedia, Inorganic pyrophosphatase). */
const PPI_KJ = 19

/** Free amino acids and their residue masses in a chain, Da (Wikipedia, Proteinogenic amino acid). */
const AMINO = [
  { name: 'glycine', free: 75.07, residue: 57.05 },
  { name: 'alanine', free: 89.09, residue: 71.08 },
  { name: 'serine', free: 105.09, residue: 87.08 },
  { name: 'valine', free: 117.15, residue: 99.13 },
]

export const polymers: Topic = {
  id: 'l1-polymers',
  level: 1,
  unit: 'building-blocks',
  title: 'Monomers and polymers: the four families',
  summary: 'Cells are built from four kinds of small parts; three are strung into chains by removing water, which is uphill in water, so every link is paid for with an activated monomer.',
  prereqs: ['l0-atoms-bonds', 'l0-free-energy'],
  minutes: 18,
  why: `Dry out a bacterium and weigh what is left: more than half is protein, a fifth is RNA, and almost all the rest
is lipid, DNA and sugar. Those big molecules are made from a short list of small parts joined by one kind of reaction.
Knowing the parts, the joining reaction and why it has to be paid for is the starting point for every machine in the
rest of the course.`,
  body: [
    {
      kind: 'text',
      md: `Picture a bead necklace. Each bead is a **monomer**, a small molecule that can be joined to others like it;
the necklace is a **polymer**, a chain of many monomers linked end to end by covalent bonds (the strong, electron-sharing
bonds of Level 0 that body heat cannot break). Cells use four families of small building blocks. Three of them are made
into polymers. The fourth, the lipids, is not chained at all: lipids gather into sheets by the **hydrophobic effect**,
the tendency of oily molecules to be pushed together by the water around them, as oil drops merge in a salad dressing.

A few names before the table. **Starch** is the energy store of plants (most of the dry weight of a potato or a grain
of rice), **glycogen** is the same kind of store in animals, kept in liver and muscle, and **cellulose** is the tough
wall material of plants (cotton is almost pure cellulose).

A **nucleotide** is a sugar carrying a phosphate group and
one of four ring-shaped "letters" called **bases**. A lipid has one or two **fatty-acid tails**, long oily zigzags of
carbon and hydrogen, attached to a small water-loving **head group**. Each family's link has its own chemical name
(glycosidic, peptide, phosphodiester); all three form the same way, as the next paragraphs show.

| Family | Monomer | What it builds | Link | Main jobs |
|---|---|---|---|---|
| Sugars | glucose (180 Da) and relatives | starch, glycogen, cellulose | glycosidic bond | fuel, storage, cell walls |
| Amino acids | 20 kinds, about 110 Da each in a chain | proteins | peptide bond | almost every machine |
| Nucleotides | 4 kinds in DNA, 4 in RNA, about 310 Da each in DNA | DNA and RNA | phosphodiester bond | information; ATP is a nucleotide too |
| Lipids | fatty-acid tails on a head group, 500 to 1000 Da | membranes | none: they assemble without covalent links | barriers and compartments |`,
    },
    {
      kind: 'text',
      md: `The polymers differ in how much information they carry. Glycogen and cellulose repeat one sugar over and over.
Proteins and the **nucleic acids** (DNA and RNA) are **sequences**: the order of their monomers is the message, and a 300-unit protein can be
spelled in $20^{300}$ ways. That is why two families of chain, not one, sit at the centre of molecular biology.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**What a bacterium is made of.** An *E. coli* cell growing fast on glucose weighs about 1 pg (a picogram,
$10^{-12}$ g), roughly 70% of it water. Its dry mass, about 300 fg (femtograms, $10^{-15}$ g), is about **55% protein,
20% RNA, 10% lipid and 3% DNA**; the remaining tenth is cell-wall and storage sugars, **metabolites** (the small
molecules a cell is busy converting, such as sugars and free amino acids) and **ions** (atoms carrying an electric
charge, such as potassium, K⁺). Mammalian cells (the cells of mammals such as us) hold proportionally less RNA (about 4%
of dry mass) and more lipid.`,
    },
    {
      kind: 'text',
      md: `**Joining by removing water.** Every link in the three polymers forms the same way. One monomer gives up an
–OH (a **hydroxyl group**, an oxygen with a hydrogen on it), the other an –H, and the two leave together as a water
molecule. This is a **condensation** (or dehydration)
reaction. Running it backwards, splitting a link by adding water, is **hydrolysis**.

So a chain of $n$ monomers weighs the sum of its monomers minus $n-1$ waters. A free glycine weighs 75.07 Da, but a
glycine inside a protein (a **residue**) weighs 57.05 Da: the 18.02 Da difference is the water it lost.`,
    },
    {
      kind: 'text',
      md: `**The uphill problem.** In water, hydrolysis is the downhill direction. Breaking a peptide bond releases 8 to
16 kJ/mol, so making one costs the same. Take 10 kJ/mol as the cost of a link. With the water folded into the constant,
the equilibrium constant for joining two amino acids is

$$K = e^{-\\Delta G/RT} = e^{-10/2.58} \\approx 0.02\\ \\text{M}^{-1}.$$

At 1 mM of each amino acid, only about $0.02 \\times 0.001 = 2 \\times 10^{-5}$ of them would be paired at
equilibrium, and every further link multiplies by another such factor. Left to equilibrium, water takes polymers apart.`,
    },
    {
      kind: 'text',
      md: `Kinetics hides this most of the time: the uncatalysed hydrolysis of a peptide bond takes centuries (Level 0),
so a protein does not fall apart while it works. But a cell cannot build chains by waiting for equilibrium either. It
needs a way to make each link go downhill.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Activated monomers.** Before a monomer is linked, the cell attaches it to a high-energy **leaving group**, a
chemical handle built to break off when the link forms. The handle is usually made from ATP, which (Level 0) is the
nucleotide adenosine carrying a tail of three phosphates. GTP, UTP and CTP are the same with a different base in place
of adenine; together they are the **nucleoside triphosphates**. The link then forms as the leaving group departs, and
the energy of the phosphate bonds makes the whole step downhill. Building a chain in water is always paid for, link by
link.`,
    },
    {
      kind: 'text',
      md: `The same trick appears in all three polymers:

- **Proteins.** An enzyme joins each amino acid to ATP, making an aminoacyl-AMP (the amino acid stuck to AMP,
  adenosine with a single phosphate) and releasing **pyrophosphate** (PPi, two phosphates joined). The amino acid is
  then passed to its **transfer RNA** (tRNA), a small RNA adaptor that carries one amino acid to the ribosome, and the
  ribosome links the loaded amino acids into a chain (counted in full in Translation).
- **DNA and RNA.** The monomers arrive already activated, as triphosphates (ATP for RNA; dATP, the "deoxy" version
  with DNA's slightly different sugar, for DNA; and so on). The growing chain ends in a free 3′–OH, a hydroxyl on the
  last sugar (chemists number a nucleotide's sugar carbons 1′ to 5′). It attacks the first phosphate of the incoming
  nucleotide, and the other two phosphates leave as PPi.
- **Glycogen.** Glucose-1-phosphate (glucose carrying one phosphate) is first made into UDP-glucose (glucose attached
  to UDP, the nucleotide uridine with two phosphates), again releasing PPi. Glycogen synthase, the enzyme that builds
  glycogen, then adds the glucose from UDP-glucose to the end of the chain.

In each case the PPi is promptly split by **pyrophosphatase**, an enzyme whose one job is to cut PPi into two
phosphates, which releases about 19 kJ/mol more. That second step
multiplies the equilibrium constant by about $e^{19/2.58} \\approx 1600$ and makes the link effectively one-way.`,
    },
    {
      kind: 'text',
      md: `**Counting the parts.** The mass fractions turn into copy numbers once you know the mass of one molecule. Protein
is 55% of 300 fg, or 165 fg. A typical bacterial protein has about 300 residues of about 109 Da, so it weighs about
33,000 Da, or $5.4 \\times 10^{-20}$ g. Dividing gives about 3 million protein molecules per cell.

The same sum for lipids,
with 10% of the dry mass and about 700 Da per lipid, gives a few times $10^7$ lipid molecules, close to the measured
$2 \\times 10^7$.

| In one *E. coli* cell | Count |
|---|---|
| Protein molecules | about $3 \\times 10^6$ |
| Lipid molecules | about $2 \\times 10^7$ |
| Transfer RNAs (the amino-acid adaptors) | about 200,000 |
| Messenger RNAs (working copies of genes, read by ribosomes) | about 3,000-8,000 (more in a rich growth broth than in sugar and salts alone) |`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Lipids are not polymers. A membrane is millions of separate molecules held together by the hydrophobic effect,
with no covalent bonds between them; that is why it can flow, reseal and be rebuilt one molecule at a time. The next
topics take the families in turn: amino acids and proteins, then nucleotides and the double helix, then lipids.`,
    },
  ],
  worked: {
    problem: `An *E. coli* cell has a dry mass of about 300 fg, 55% of it protein. If an average protein has 300 residues
of 109 Da each, about how many protein molecules does the cell contain?`,
    steps: [
      'Protein mass: $0.55 \\times 300$ fg $= 165$ fg $= 1.65 \\times 10^{-13}$ g.',
      'Mass of one protein: $300 \\times 109 = 32{,}700$ Da. One dalton is $1/N_A = 1.66 \\times 10^{-24}$ g, so one protein weighs $32{,}700 \\times 1.66 \\times 10^{-24} \\approx 5.4 \\times 10^{-20}$ g.',
      'Number: $1.65 \\times 10^{-13} / 5.4 \\times 10^{-20} \\approx 3.0 \\times 10^{6}$.',
    ],
    answer: `About 3 million proteins. Cell Biology by the Numbers reaches the same 2-4 million by the same route, and
direct counts by proteomics (weighing a cell's proteins type by type in a mass spectrometer, Level 2) agree. The next topics look at what those 3 million molecules are made of.`,
  },
  problems: [
    {
      id: 'chain-mass',
      make(rng) {
        const aa = rng.pick(AMINO)
        // Short chains only: for 50-100 units, subtracting n waters instead of n − 1 falls within half a per cent.
        const n = rng.pick([3, 5, 8, 10, 20])
        const answer = n * aa.free - (n - 1) * WATER_DA
        return {
          kind: 'numeric',
          prompt: `Free ${aa.name} weighs ${aa.free} Da. What is the mass of a chain of ${n} ${aa.name} units joined by
peptide bonds, in Da? (Water is ${WATER_DA} Da.)`,
          answer,
          unit: 'Da',
          tolerance: 0.005,
          solution: `Each of the ${n - 1} links releases one water: $${n} \\times ${aa.free} - ${n - 1} \\times ${WATER_DA} =$ ${num(answer, 5)} Da.
Equivalently, ${n} residues of ${aa.residue} Da plus one water for the two chain ends.`,
          hint: 'A chain of n monomers has n − 1 links.',
        }
      },
    },
    {
      id: 'protein-count',
      make(rng) {
        const dry = rng.pick([150, 300, 600, 850])
        const fraction = rng.pick([0.5, 0.55, 0.6])
        const length = rng.pick([250, 300, 350])
        const resMass = 109
        const proteinG = dry * 1e-15 * fraction
        const oneG = length * resMass * DALTON_G
        const answer = proteinG / oneG
        return {
          kind: 'numeric',
          prompt: `A bacterial cell has a dry mass of ${dry} fg, of which ${Math.round(fraction * 100)}% is protein. If the average
protein has ${length} residues of ${resMass} Da each, how many protein molecules does the cell hold? (1 Da $= 1.66 \\times 10^{-24}$ g.)`,
          answer,
          unit: 'proteins',
          solution: `Protein mass: ${num(proteinG)} g. One protein: $${length} \\times ${resMass} = ${length * resMass}$ Da $=$ ${num(oneG)} g.
Count: ${num(proteinG)} / ${num(oneG)} ≈ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'dipeptide-equilibrium',
      make(rng) {
        const dG = rng.pick([8, 10, 12, 16])
        const cMM = rng.pick([0.1, 1, 10])
        const K = Math.exp(-dG / RT)
        const answer = K * cMM * 1e-3
        return {
          kind: 'numeric',
          prompt: `Joining two amino acids A and B in water costs $\\Delta G = +${dG}$ kJ/mol (water's concentration folded into
the constant). With $RT = ${RT.toFixed(2)}$ kJ/mol, what fraction of the A molecules would be joined to a B at equilibrium,
if free B is held at ${cMM} mM? Use $[AB]/[A] = K[B]$.`,
          answer,
          solution: `$K = e^{-${dG}/${RT.toFixed(2)}} \\approx$ ${num(K)} M⁻¹. Then $[AB]/[A] = K[B] =$ ${num(K)} × ${num(cMM * 1e-3)} M ≈ ${num(answer)}.
Equilibrium leaves almost everything as free monomers.`,
          hint: 'K = e^(−ΔG/RT), and the concentration must be in mol/L.',
        }
      },
    },
    {
      id: 'ppi-coupling',
      make(rng) {
        const step = rng.pick([5, 10, 15, 20])
        const total = step - PPI_KJ
        const answer = Math.exp(-total / RT)
        return {
          kind: 'numeric',
          prompt: `A linking step on its own has $\\Delta G = +${step}$ kJ/mol. It releases pyrophosphate, which pyrophosphatase
then hydrolyses with $\\Delta G = -${PPI_KJ}$ kJ/mol. What is the equilibrium constant of the two steps together at 37 °C
($RT = ${RT.toFixed(2)}$ kJ/mol)?`,
          answer,
          tolerance: 0.1,
          solution: `Free energies add: $${step} - ${PPI_KJ} = ${total}$ kJ/mol. $K = e^{-(${total})/${RT.toFixed(2)}} \\approx$ ${num(answer)}.
${total < 0 ? 'The coupled reaction runs forward.' : 'Even with the coupling it is uphill, so the cell would need more energy than one pyrophosphate.'}`,
          hint: 'Add the two ΔG values, then K = e^(−ΔG/RT).',
        }
      },
    },
    {
      id: 'lipid-count',
      make(rng) {
        const dry = rng.pick([150, 300, 600])
        const lipidMass = rng.pick([600, 700, 800])
        const answer = (dry * 1e-15 * 0.1) / (lipidMass * DALTON_G)
        return {
          kind: 'numeric',
          prompt: `A bacterium has a dry mass of ${dry} fg, 10% of it lipid. If an average lipid weighs ${lipidMass} Da, about how
many lipid molecules does the cell contain? (1 Da $= 1.66 \\times 10^{-24}$ g.)`,
          answer,
          unit: 'lipids',
          solution: `Lipid mass ${fmt(dry * 0.1)} fg $=$ ${num(dry * 1e-16)} g; one lipid ${num(lipidMass * DALTON_G)} g; ratio ≈ ${num(answer)}.
The measured count for a 300 fg *E. coli* is about $2 \\times 10^7$.`,
        }
      },
    },
    {
      id: 'why-activate',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why do cells attach monomers to a phosphate-carrying group (from ATP, UTP and so on) before linking them into a chain?',
          options: [
            'Linking monomers by removing water is uphill in water; the leaving group\'s phosphate bonds make each step downhill.',
            'The phosphate group is the part of the monomer that ends up as the bond between units in every polymer.',
            'Monomers cannot diffuse to the enzyme unless they carry a negative charge from the phosphate.',
            'Activation is needed only to speed the reaction up; the link would form at equilibrium anyway.',
          ],
          correct: 0,
          solution: `Hydrolysis is downhill in water (8-16 kJ/mol for a peptide bond), so at equilibrium chains fall apart. Coupling
each link to breaking phosphate bonds, often followed by pyrophosphate hydrolysis, makes the overall step favourable. It
changes the equilibrium, not just the speed.`,
        }
      },
    },
    {
      id: 'not-a-polymer',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which family of building blocks is *not* joined into covalent chains?',
          options: [
            'Lipids: membranes are separate molecules held together by the hydrophobic effect.',
            'Sugars: glycogen and cellulose are mixtures held together by hydrogen bonds only.',
            'Nucleotides: DNA strands are held together only by base pairing.',
            'Amino acids: proteins are held in a chain by attractions between charged side chains.',
          ],
          correct: 0,
          solution: 'Sugars, amino acids and nucleotides are linked by covalent glycosidic, peptide and phosphodiester bonds. Lipids assemble without any covalent bond between them.',
        }
      },
    },
    {
      id: 'rank-dry-mass',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these classes from the largest to the smallest share of a fast-growing *E. coli* cell\'s dry mass.',
          items: ['Protein', 'RNA', 'Lipid', 'DNA'],
          solution: 'Protein about 55%, RNA about 20%, lipid about 10%, DNA about 3% (Neidhardt, via Cell Biology by the Numbers).',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the macromolecular composition of the cell?"',
      url: 'https://book.bionumbers.org/what-is-the-macromolecular-composition-of-the-cell/',
      detail: 'E. coli (BNID 104954, Neidhardt): protein ≈ 55%, RNA ≈ 20%, lipid ≈ 10%, DNA ≈ 3% of dry mass; dry mass ≈ 300 fg; ≈ 70% water; 1 pg wet; mammalian RNA ≈ 4%.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many proteins are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-proteins-are-in-a-cell/',
      detail: 'E. coli roughly 2-4 million proteins; ≈ 3×10⁶ proteins per µm³; 300 aa per bacterial protein.',
    },
    {
      title: 'BioNumbers BNID 104877: average mass of an amino acid in E. coli protein',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104877',
      detail: '109 Da (Neidhardt gives 108 Da).',
    },
    {
      title: 'Wikipedia, "Proteinogenic amino acid"',
      url: 'https://en.wikipedia.org/wiki/Proteinogenic_amino_acid',
      detail: 'Free and residue average masses: glycine 75.07 / 57.05, alanine 89.09 / 71.08, serine 105.09 / 87.08, valine 117.15 / 99.13 Da.',
    },
    {
      title: 'Wikipedia, "Glucose"',
      url: 'https://en.wikipedia.org/wiki/Glucose',
      detail: 'C₆H₁₂O₆, 180.156 g/mol; building block of starch, glycogen and cellulose.',
    },
    {
      title: 'New England Biolabs, "Nucleic Acid Data"',
      url: 'https://www.neb.com/en/tools-and-resources/usage-guidelines/nucleic-acid-data',
      detail: 'Average base pair 617.96 g/mol excluding the water removed in polymerisation (so about 310 Da per nucleotide).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What lipids are most abundant in membranes?"',
      url: 'https://book.bionumbers.org/what-lipids-are-most-abundant-in-membranes/',
      detail: 'Lipid masses usually 500-1000 Da (BNID 101838).',
    },
    {
      title: 'Wikipedia, "Peptide bond"',
      url: 'https://en.wikipedia.org/wiki/Peptide_bond',
      detail: 'Hydrolysis releases 8-16 kJ/mol; half-life 350-600 years per bond at 25 °C.',
    },
    {
      title: 'Wikipedia, "Condensation reaction"',
      url: 'https://en.wikipedia.org/wiki/Condensation_reaction',
      detail: 'Two molecules combine with loss of a small molecule such as water (dehydration synthesis); hydrolysis is the reverse.',
    },
    {
      title: 'Wikipedia, "Aminoacyl tRNA synthetase"',
      url: 'https://en.wikipedia.org/wiki/Aminoacyl_tRNA_synthetase',
      detail: 'Amino acid + ATP → aminoacyl-adenylate + PPi, then transfer to the tRNA.',
    },
    {
      title: 'Wikipedia, "Nucleoside triphosphate"',
      url: 'https://en.wikipedia.org/wiki/Nucleoside_triphosphate',
      detail: '3′-OH of the chain attacks the α-phosphate of the incoming (d)NTP; β and γ phosphates leave as pyrophosphate.',
    },
    {
      title: 'Wikipedia, "Glycogenesis"',
      url: 'https://en.wikipedia.org/wiki/Glycogenesis',
      detail: 'Glucose-1-phosphate → UDP-glucose by UDP-glucose pyrophosphorylase, pyrophosphate hydrolysed; glycogen synthase adds glucose from UDP-glucose.',
    },
    {
      title: 'Wikipedia, "Inorganic pyrophosphatase"',
      url: 'https://en.wikipedia.org/wiki/Inorganic_pyrophosphatase',
      detail: 'Pyrophosphate hydrolysis ≈ −19 kJ/mol; renders coupled reactions effectively irreversible.',
    },
    {
      title: 'E. coli Metabolome Database, "Escherichia coli statistics"',
      url: 'https://ecmdb.ca/e_coli_stats',
      detail: 'Lipids 2.0-2.2×10⁷ per cell; proteins 3×10⁶; tRNA 200,000.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many mRNAs are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-mrnas-are-in-a-cell/',
      detail: 'E. coli ≈ 3000 (minimal medium) to ≈ 8000 (LB) mRNAs per cell.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell, 6th ed.', detail: 'Ch. 2, Cell Chemistry and Bioenergetics (the four families of small molecules; condensation and activated carriers)' },
  ],
}
