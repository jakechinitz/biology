import { num } from '../answers'
import { AVOGADRO, ELEMENTARY_CHARGE, VACUUM_PERMITTIVITY, kT } from '../constants'
import type { Topic } from '../types'

/** Molar concentration of pure water at 25 °C: 997.05 g/L / 18.015 g/mol. */
const WATER_MOLAR = 997.05 / 18.015

/** Energy of two opposite unit charges at distance r (nm) in a medium of relative permittivity eps, in kT at 37 °C. */
const pairEnergyKT = (rNm: number, eps: number) =>
  ELEMENTARY_CHARGE ** 2 / (4 * Math.PI * VACUUM_PERMITTIVITY * eps * rNm * 1e-9) / kT()

/** Relative permittivities (Wikipedia, Relative permittivity). */
const MEDIA = [
  { name: 'water', eps: 80 },
  { name: 'methanol', eps: 32.7 },
  { name: 'ethanol', eps: 24.3 },
  { name: 'benzene', eps: 2.3 },
  { name: 'hexane (an oil)', eps: 1.89 },
]

export const water: Topic = {
  id: 'l0-water',
  level: 0,
  unit: 'chemistry',
  title: 'Water: a crowded, polar, restless medium',
  summary: 'Bent and polar, 55 molar, hydrogen-bonded in a network that rearranges every few picoseconds, and an 80-fold weakener of charges.',
  prereqs: ['l0-weak-bonds'],
  minutes: 15,
  why: `Everything in a cell happens in water, and water is not a passive background. Its polarity lets it dissolve
salts, its hydrogen-bond network drives oil and water apart, and its sheer numbers make it a participant in almost
every reaction. The next three topics (the hydrophobic effect, pH and electrostatics) are all properties of water.`,
  body: [
    {
      kind: 'text',
      md: `A water molecule is an oxygen with two hydrogens, bent at an angle of about 104.5°. Oxygen is strongly
electronegative, so it pulls the shared electrons toward itself: the oxygen side is partly negative and the two
hydrogens partly positive. The molecule is a small **dipole**, a separated pair of charges, with a dipole moment of
1.85 debye (the unit chemists use for dipole strength), large for so small a molecule.

Each water molecule can make up to four hydrogen bonds: two through its own hydrogens and two through the two pairs
of outer electrons on its oxygen that are not used in bonds (its lone pairs). In the liquid, each molecule averages somewhere between about 2.4 and 3.6 of them,
depending on how a "bond" is defined.`,
    },
    {
      kind: 'text',
      md: `Liquid water is therefore a **hydrogen-bond network**: a continuous, tangled web of molecules linked to their
neighbours. It is not a fixed lattice. Each bond lasts about 10 picoseconds before thermal motion breaks it and a new
one forms elsewhere, so the network reshapes itself about $10^{11}$ times a second.

That web is why water is so odd for its size. It boils at 100 °C, while the similar molecule hydrogen sulfide (H₂S,
the rotten-egg gas, with sulfur in place of oxygen) is a gas at room temperature. Pulling one molecule out of the liquid at the boiling point costs 40.7 kJ/mol, about 13 $k_BT$ at
100 °C, which is several hydrogen bonds' worth.`,
    },
    {
      kind: 'text',
      md: `Water is also extraordinarily concentrated. A litre weighs 997 g and a mole of water is 18.0 g, so pure water
is $997 / 18.0 \\approx 55$ **molar** (moles per litre). For comparison, the salt in a cell is about 0.15 M, so water
outnumbers salt about 370 to 1, and most proteins sit at nanomolar to micromolar levels.

A cell is about 70% water by mass. But it is not a dilute soup: large molecules fill 20 to 30% of its volume, and on
average only about ten water molecules separate one protein from the next. Water is the crowded medium every other
molecule is jostled in, and it is often a reactant too, as in the hydrolysis reactions of the atoms-and-bonds topic.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Pure water is 55 M.** A $1\\ \\mu\\text{m}^3$ volume of it (about the size of a bacterium) holds
$55.3 \\times 6.02 \\times 10^{23} \\times 10^{-15} \\approx 3 \\times 10^{10}$ water molecules.`,
    },
    {
      kind: 'text',
      md: `Water's polarity has one more consequence, perhaps the most important. When a charge sits in water, the
nearby water dipoles swing round to face it: their negative oxygen ends toward a positive **ion** (an atom that has
lost or gained electrons and so carries a net charge), their positive hydrogens toward a negative one. This cloud of oriented dipoles cancels most of the ion's field.

The factor by which a medium weakens the force between charges is its **dielectric constant** (relative
permittivity), $\\varepsilon_r$. Vacuum is 1 by definition.

| Medium | $\\varepsilon_r$ |
|---|---|
| Hexane (an oil) | 1.9 |
| Benzene | 2.3 |
| Ethanol | 24 |
| Water, 20 °C | 80 |
| Water, 37 °C | about 74 |

The value falls as water warms, because faster tumbling dipoles line up less well. This course uses the round
value 80.`,
    },
    {
      kind: 'text',
      md: `Now dissolve table salt. In the crystal, sodium ions (Na⁺) and chloride ions (Cl⁻) touch at about 0.28 nm
(the sum of their ionic radii, 116 and 167 pm, picometres, thousandths of a nanometre). In vacuum the attraction at that distance is worth about 190 $k_BT$: they would never come apart.
In water it is divided by 80, leaving about 2.4 $k_BT$, which thermal kicks overcome easily. And each separated ion is
then surrounded by water dipoles that stabilise it.

In hexane, with $\\varepsilon_r \\approx 2$, the same pair is held by about 100 $k_BT$. That is why salt dissolves to
about 6 moles per kilogram of water (360 g per litre of water) and essentially not at all in oil.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The "divide by 80" picture is a simplification. Very close to an ion, the water is already fully lined up
and cannot screen further, and real dissolving also involves the energy of packing water around each ion. The
picture gets the order of magnitude right, which is what matters here; the electrostatics topic adds salt screening.`,
    },
  ],
  worked: {
    problem: `An *E. coli* cell has a volume of about 1 µm³ and is about 70% water by mass. Roughly how many water
molecules does it contain? Treat the water as filling 70% of the volume at 55.3 M.`,
    steps: [
      '1 µm³ $= (10^{-6}\\ \\text{m})^3 = 10^{-18}$ m³ $= 10^{-15}$ L.',
      'Water volume $\\approx 0.7 \\times 10^{-15}$ L.',
      'Moles $= 55.3 \\times 0.7 \\times 10^{-15} \\approx 3.9 \\times 10^{-14}$ mol.',
      'Molecules $= 3.9 \\times 10^{-14} \\times 6.02 \\times 10^{23} \\approx 2.3 \\times 10^{10}$.',
    ],
    answer: `About $2 \\times 10^{10}$ water molecules, matching the $2 \\times 10^{10}$ of BioNumbers BNID 101851. (Cell
Biology by the Numbers rounds this up to $10^{11}$ in its pH chapter, more than a 1 µm³ cell can hold.) Against the million or more proteins in that volume, that is of
order $10^4$ water molecules per protein.`,
  },
  problems: [
    {
      id: 'molarity',
      make(rng) {
        const { label, density } = rng.pick([
          { label: '25 °C', density: 0.99705 },
          { label: '0 °C', density: 0.99984 },
          { label: '4 °C', density: 0.99997 },
        ])
        const molar = 18.015
        const answer = (density * 1000) / molar
        return {
          kind: 'numeric',
          prompt: `Water at ${label} has a density of ${density} g/mL and a molar mass of ${molar} g/mol. What is the
concentration of water molecules in pure water, in mol/L?`,
          answer,
          unit: 'M',
          tolerance: 0.01,
          solution: `One litre weighs ${(density * 1000).toFixed(2)} g, so it holds ${(density * 1000).toFixed(2)} / ${molar}
≈ ${num(answer)} mol: about 55 M.`,
        }
      },
    },
    {
      id: 'water-per-solute',
      make(rng) {
        const { what, molar, shown } = rng.pick([
          { what: 'salt', molar: 0.15, shown: '150 mM' },
          { what: 'a sugar', molar: 0.005, shown: '5 mM' },
          { what: 'a protein', molar: 1e-6, shown: '1 µM' },
          { what: 'a signalling molecule', molar: 1e-9, shown: '1 nM' },
        ])
        const answer = WATER_MOLAR / molar
        return {
          kind: 'numeric',
          prompt: `Take water as ${WATER_MOLAR.toFixed(1)} M. In a solution of ${shown} ${what}, how many water molecules
are there for each dissolved molecule (or, for salt, each Na⁺Cl⁻ pair)?`,
          answer,
          unit: 'waters per solute',
          solution: `Ratio of concentrations: ${WATER_MOLAR.toFixed(1)} / ${num(molar)} ≈ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'molecules-in-volume',
      make(rng) {
        const V = rng.pick([0.3, 1, 5, 10, 100, 1000])
        const answer = V * 1e-15 * WATER_MOLAR * AVOGADRO
        return {
          kind: 'numeric',
          prompt: `How many water molecules are in a droplet of pure water with volume ${V} µm³? Use ${WATER_MOLAR.toFixed(1)} M
and $1\\ \\mu\\text{m}^3 = 10^{-15}$ L.`,
          answer,
          unit: 'molecules',
          solution: `${V} × $10^{-15}$ L × ${WATER_MOLAR.toFixed(1)} mol/L × $6.02 \\times 10^{23}$ ≈ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'ion-pair-energy',
      make(rng) {
        const medium = rng.pick(MEDIA)
        const r = rng.pick([0.28, 0.3, 0.4, 0.5])
        const answer = pairEnergyKT(r, medium.eps)
        const vacuum = pairEnergyKT(r, 1)
        return {
          kind: 'numeric',
          prompt: `Two ions of charge $+e$ and $-e$ sit ${r} nm apart in ${medium.name} ($\\varepsilon_r = ${medium.eps}$).
Using $U = e^2 / (4\\pi\\varepsilon_0 \\varepsilon_r r)$, how large is their attraction in units of $k_BT$ at 37 °C?`,
          answer,
          unit: 'kT',
          solution: `In vacuum, $e^2/(4\\pi\\varepsilon_0 r) = $ ${num(ELEMENTARY_CHARGE ** 2 / (4 * Math.PI * VACUUM_PERMITTIVITY * r * 1e-9))} J, which is
${num(vacuum)} $k_BT$ (with $k_BT = 4.28 \\times 10^{-21}$ J). Divide by ${medium.eps}: ${num(answer)} $k_BT$.`,
          hint: '$e = 1.602 \\times 10^{-19}$ C, $\\varepsilon_0 = 8.854 \\times 10^{-12}$ F/m.',
        }
      },
    },
    {
      id: 'medium-ratio',
      make(rng) {
        const [a, b] = rng.shuffle(MEDIA).slice(0, 2)
        const [weak, strong] = a.eps > b.eps ? [a, b] : [b, a]
        const answer = weak.eps / strong.eps
        return {
          kind: 'numeric',
          prompt: `The same ion pair, at the same distance, is moved from ${weak.name} ($\\varepsilon_r = ${weak.eps}$)
into ${strong.name} ($\\varepsilon_r = ${strong.eps}$). By what factor does the electrostatic energy holding them
together grow?`,
          answer,
          unit: '×',
          solution: `Energy goes as $1/\\varepsilon_r$, so it grows by ${weak.eps} / ${strong.eps} ≈ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'salt-dissolves',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does table salt dissolve readily in water but hardly at all in oil?',
          options: [
            'Water\'s dipoles turn to face each ion and cut the Na⁺–Cl⁻ attraction about 80-fold, to a few $k_BT$; oil weakens it only about 2-fold.',
            'Water molecules form covalent bonds with Na⁺ and Cl⁻ that are stronger than the ionic bond.',
            'Oil molecules carry charges that repel the ions and push them back into the crystal.',
            'Salt crystals melt at body temperature in water but not in oil.',
          ],
          correct: 0,
          solution: `At contact the pair is worth about 190 $k_BT$ in vacuum, about 2.4 $k_BT$ in water ($\\varepsilon_r = 80$)
and about 100 $k_BT$ in hexane ($\\varepsilon_r \\approx 2$). Thermal motion pulls ions apart only in water.`,
        }
      },
    },
    {
      id: 'network',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which description of liquid water\'s hydrogen bonds is right?',
          options: [
            'A continuous network in which each bond lasts about 10 ps before breaking and re-forming elsewhere.',
            'A fixed lattice like ice, in which each molecule keeps the same four partners.',
            'Isolated pairs of molecules, with most molecules making no hydrogen bonds at all.',
            'Covalent links between molecules that break only when water boils.',
          ],
          correct: 0,
          solution: 'Each molecule averages roughly 2.4 to 3.6 hydrogen bonds, and each bond lasts about 10 picoseconds: a network that is always rearranging.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'BioNumbers BNID 101851: number of water molecules per E. coli cell',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101851',
      detail: '≈ 2 × 10¹⁰ water molecules, from 70% of a 1 pg cell mass.',
    },
    {
      title: 'Wikipedia, "Properties of water"',
      url: 'https://en.wikipedia.org/wiki/Properties_of_water',
      detail: 'Dipole moment 1.8546 D; H–O–H angle 104.48° (gas); up to four hydrogen bonds per molecule; density 0.99704702 g/mL at 25 °C, 0.99984283 at 0 °C, 0.99997495 near 4 °C; molar mass 18.015 g/mol; heat of vaporization 40.65 kJ/mol at the boiling point; H2S a gas at room temperature.',
    },
    {
      title: 'Wikipedia, "Hydrogen bond"',
      url: 'https://en.wikipedia.org/wiki/Hydrogen_bond',
      detail: 'Hydrogen bonds per water molecule: 3.59 (TIP4P, 25 °C), 2.357 (another study); lifetime ≈ 10 ps.',
    },
    {
      title: 'Wikipedia, "Relative permittivity"',
      url: 'https://en.wikipedia.org/wiki/Relative_permittivity',
      detail: 'Water 80.1 at 20 °C, 78.4 at 25 °C; n-hexane 1.89; benzene 2.3; ethanol 24.3; methanol 32.7.',
    },
    {
      title: 'Wikipedia, "Water (data page)"',
      url: 'https://en.wikipedia.org/wiki/Water_(data_page)',
      detail: 'Dielectric constant 75.00 at 35 °C and 73.28 at 40 °C, so about 74 at 37 °C.',
    },
    {
      title: 'Wikipedia, "Sodium chloride"',
      url: 'https://en.wikipedia.org/wiki/Sodium_chloride',
      detail: 'Ionic radii Na⁺ 116 pm, Cl⁻ 167 pm; solubility 360 g/L at 25 °C.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the macromolecular composition of the cell?"',
      url: 'https://book.bionumbers.org/what-is-the-macromolecular-composition-of-the-cell/',
      detail: 'Cell ≈ 70% water by mass; average protein separated from its neighbour by only ≈ 10 water molecules.',
    },
    {
      title: 'BioNumbers BNID 106973: fraction of cell volume occupied by macromolecules',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=106973',
      detail: '20–30% (Ellis 2001, Trends Biochem Sci).',
    },
    {
      title: 'BioNumbers BNID 105901: salt concentration inside cells',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105901',
      detail: '≈ 150 mM.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the pH of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-ph-of-a-cell/',
      detail: 'About 10^11 water molecules in an E. coli cell; in excess of a million proteins per µm³.',
    },
  ],
}
