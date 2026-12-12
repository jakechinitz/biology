import { num } from '../answers'
import { BODY_TEMPERATURE, GAS_CONSTANT } from '../constants'
import type { Topic } from '../types'

/** Thermal energy per mole at 37 °C, in kJ/mol (about 2.58). */
const RT_KJ = (GAS_CONSTANT * BODY_TEMPERATURE) / 1000

export const weakBonds: Topic = {
  id: 'l0-weak-bonds',
  level: 0,
  unit: 'chemistry',
  title: 'Weak bonds: a few kT each, strong in crowds',
  summary: 'Hydrogen bonds, salt bridges and van der Waals contacts break constantly; many together hold molecules in place.',
  prereqs: ['l0-atoms-bonds', 'l0-boltzmann'],
  minutes: 15,
  why: `Covalent bonds fix what a molecule *is*. Weak, non-covalent interactions decide what it *does*: which
partner it binds, what shape it folds into, how long a complex (two or more molecules stuck together) lasts. Each one is only a few $k_BT$, so it forms and
breaks many times a second, and biological strength and specificity come from adding many of them up. Binding,
folding and recognition in Level 1 are all built on this.`,
  body: [
    {
      kind: 'text',
      md: `A protein grabs its partner, holds it for a moment and lets go. DNA's two strands stay zipped together, yet
the cell can unzip a few letters at a time to read them. Neither trick would work with covalent bonds, which heat
cannot break. Both use weak bonds.

Atoms differ in how hard they pull on shared electrons, a property called **electronegativity**. Oxygen and
nitrogen pull hard; carbon and hydrogen much less. So in an O–H or N–H bond the electrons sit closer to the O or N,
leaving it slightly negative and the hydrogen slightly positive. These **partial charges** are the raw material of
almost every weak interaction in biology.

A **weak interaction** (or non-covalent interaction) shares no electron pair. It is an attraction between charges,
partial charges or fluctuating charges on molecules that touch, and it is worth a few $k_BT$ or less.`,
    },
    {
      kind: 'text',
      md: `There are three main kinds.

- A **hydrogen bond** forms when a hydrogen on O or N (the *donor*) points at an O or N on another group (the
  *acceptor*). The donor and acceptor atoms end up about 0.3 nm apart. It is directional: bend it and it weakens.
- An **ionic interaction**, called a **salt bridge** in proteins, pairs a full negative charge with a full positive
  one, closer than 0.4 nm. In proteins the charges sit on **side chains**, the small chemical group that sticks out
  from each amino acid in the chain and differs from one kind of amino acid to the next: negative on aspartate or
  glutamate, positive on lysine or arginine.
- **Van der Waals** attraction comes from the electron clouds of neighbouring atoms jiggling in step, creating
  brief matching **dipoles** (a slightly positive end next to a slightly negative end). Every pair of touching atoms has it, but it fades quickly beyond contact (0.3 to 0.5 nm).`,
    },
    {
      kind: 'text',
      md: `| Interaction | Typical energy | In $k_BT$ at 37 °C | Reach |
|---|---|---|---|
| Van der Waals, one atom pair | 0.4 to 2.4 kJ/mol | 0.2 to 0.9 | contact only |
| Salt bridge, exposed, in salty water | 5 to 6 kJ/mol | about 2 | under 0.4 nm |
| Salt bridge, buried in a protein | up to about 17 kJ/mol | about 7 | under 0.4 nm |
| Hydrogen bond in biology | 6 to 30 kJ/mol | 2 to 12 | about 0.3 nm |
| Covalent C–C bond | 345 kJ/mol | 134 | 0.15 nm |

The ranges are wide on purpose. A weak bond's strength depends heavily on its geometry and surroundings, and the
same pair of groups can be worth 2 $k_BT$ in one place and 8 in another.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A hydrogen bond between two water molecules in the gas phase (a pair on their own, with no other molecules
around) is worth about 21 kJ/mol (8 $k_BT$). Inside a cell the gain is far smaller, because both groups were already
hydrogen-bonded to water. Forming a hydrogen bond between a protein and its **ligand** (any molecule that binds to
it) means breaking bonds to water first, so only the *difference* counts.`,
    },
    {
      kind: 'text',
      md: `Because each weak interaction is only a few $k_BT$, thermal kicks break it constantly. A simple estimate of
its lifetime is $\\tau \\approx \\tau_0 e^{E/k_BT}$, where $\\tau_0$ is the time between attempts. A standard estimate is
$\\tau_0 \\approx h/k_BT \\approx 0.15$ picoseconds, with $h$ Planck's constant. A 5 $k_BT$ bond then lasts about $0.15 \\times e^5 \\approx 20$ picoseconds. Measured hydrogen bonds
between water molecules last about 10 picoseconds, so the estimate is the right size (it is crude: friction with the
surrounding water makes real attempt rates somewhat lower).

By the Boltzmann factor, a single 3 $k_BT$ bond spends only about $e^3 \\approx 20$ times as long made as broken.
That is not a grip that holds a structure together.`,
    },
    {
      kind: 'text',
      md: `The trick is numbers. If two surfaces touch through $n$ interactions of energy $\\varepsilon$ each, the energy
holding them is about $n\\varepsilon$, and the Boltzmann factor favouring "together" over "apart" is
$e^{n\\varepsilon/k_BT}$. Ten hydrogen bonds of 3 $k_BT$ give 30 $k_BT$ and a factor of $e^{30} \\approx 10^{13}$.

This is the **Velcro principle**. Any single hook lets go many times a second, but the others hold while it
reattaches, so the whole only separates if most hooks happen to be open at once. DNA works the same way. It is two
strands wound into a double helix, and each "letter" (base) on one strand pairs with a partner on the other: A with
T, G with C. Each base pair is held by two (A–T) or three (G–C) hydrogen bonds and, more importantly, by stacking
against its neighbours. Each contact is a few $k_BT$, but a few dozen pairs together make a stable two-stranded
helix (a duplex) that can still be unzipped locally a few pairs at a time. The hydrogen bonds matter most for *which* base pairs with which.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Weak bonds add; Boltzmann factors multiply. Strength comes from many weak contacts acting together, and
**specificity** comes from the same arithmetic: a wrong partner that misses one 2.3 $k_BT$ contact binds 10 times less
often; missing three such contacts costs 1000-fold.`,
    },
    {
      kind: 'text',
      md: `Specificity is how a protein tells its partner from look-alikes. A molecule that fits slightly worse makes a
few fewer contacts, and each missing $k_BT$ costs a factor of $e \\approx 2.7$. One real example: a bacterial
phosphate-binding protein discriminates phosphate from arsenate, a near-twin, by about 500-fold, mostly because arsenate's slightly larger size
bends the hydrogen bonds. Where a single missing contact is all that separates right from wrong, a 10-fold margin is
not enough, and cells add proofreading steps (checks that reject a wrong partner after it has bound); Level 1
covers how.`,
    },
  ],
  worked: {
    problem: `A small drug binds a pocket on an enzyme through 5 hydrogen bonds worth 3 $k_BT$ each and one salt
bridge worth 2 $k_BT$. A modified version of the drug can make only 4 of the hydrogen bonds. How strongly is each
favoured over being unbound, and how much better does the original bind?`,
    steps: [
      'Original: total energy $5 \\times 3 + 2 = 17\\ k_BT$. Boltzmann factor $e^{17} \\approx 2.4 \\times 10^{7}$.',
      'Modified: $4 \\times 3 + 2 = 14\\ k_BT$. Boltzmann factor $e^{14} \\approx 1.2 \\times 10^{6}$.',
      'Ratio: $e^{17}/e^{14} = e^{3} \\approx 20$.',
    ],
    answer: `The original binds about 20 times more strongly. One lost hydrogen bond, worth 3 $k_BT$, costs a factor of
$e^3$ whatever else is holding the drug in place. (Real binding also pays entropy costs, covered in Level 1; this
counts only the contacts.)`,
  },
  problems: [
    {
      id: 'total-contacts',
      make(rng) {
        const n = rng.int(3, 12)
        const eps = rng.pick([1.5, 2, 2.5, 3, 4])
        const total = n * eps
        const answer = total / Math.LN10
        return {
          kind: 'numeric',
          prompt: `Two protein surfaces touch through ${n} hydrogen bonds of ${eps} $k_BT$ each. Counting only these
contacts, the Boltzmann factor favouring "bound" over "apart" is $e^{n\\varepsilon/k_BT}$. Write it as $10^x$: what is $x$?`,
          answer,
          solution: `Total energy $= ${n} \\times ${eps} = ${total}\\ k_BT$. Then $e^{${total}} = 10^{${total}/2.303}$, so
$x \\approx$ ${num(answer)}.`,
          hint: 'Add the energies, then divide by $\\ln 10 \\approx 2.303$.',
        }
      },
    },
    {
      id: 'specificity',
      make(rng) {
        const missing = rng.int(1, 3)
        const eps = rng.pick([1, 2, 2.3, 3, 4])
        const answer = Math.exp(missing * eps)
        return {
          kind: 'numeric',
          prompt: `A receptor is a protein that recognises one particular molecule, its ligand. The correct ligand makes every contact; a look-alike misses ${missing} contact${missing > 1 ? 's' : ''}
worth ${eps} $k_BT$${missing > 1 ? ' each' : ''} and is otherwise identical. By what factor does the receptor favour the correct ligand?`,
          answer,
          unit: '×',
          solution: `The energy difference is ${missing} × ${eps} $= ${(missing * eps).toFixed(1)}\\ k_BT$, so the ratio is
$e^{${(missing * eps).toFixed(1)}} \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'lifetime',
      make(rng) {
        const E = rng.pick([2, 3, 4, 5, 6, 8])
        const tau0 = rng.pick([0.1, 0.15, 0.2])
        const answer = tau0 * Math.exp(E)
        return {
          kind: 'numeric',
          prompt: `A weak bond of ${E} $k_BT$ breaks with lifetime $\\tau \\approx \\tau_0 e^{E/k_BT}$, with
$\\tau_0 = ${tau0}$ ps. About how many picoseconds does it last?`,
          answer,
          unit: 'ps',
          solution: `$\\tau = ${tau0} \\times e^{${E}} \\approx$ ${num(answer)} ps.`,
        }
      },
    },
    {
      id: 'how-many-bonds',
      make(rng) {
        const eps = rng.pick([2, 3, 4])
        const powerOfTen = rng.pick([6, 9, 12, 15])
        const exact = (powerOfTen * Math.LN10) / eps
        const answer = Math.ceil(exact)
        return {
          kind: 'numeric',
          prompt: `To keep a complex together, a cell needs the Boltzmann factor for "bound" to reach at least
$10^{${powerOfTen}}$. Each contact is worth ${eps} $k_BT$. What is the smallest whole number of contacts that does it?`,
          answer,
          unit: 'contacts',
          tolerance: 0.01,
          solution: `Need $n \\times ${eps} \\geq \\ln(10^{${powerOfTen}}) = ${powerOfTen} \\times 2.303 = ${(powerOfTen * Math.LN10).toFixed(1)}$,
so $n \\geq$ ${exact.toFixed(2)}: at least ${answer} contacts.`,
        }
      },
    },
    {
      id: 'kJ-to-kT',
      make(rng) {
        const kJ = rng.pick([1, 2.35, 5.5, 8, 17, 21, 30])
        const answer = kJ / RT_KJ
        return {
          kind: 'numeric',
          prompt: `A weak interaction is worth ${kJ} kJ/mol. How many $k_BT$ is that at 37 °C? Use $RT = ${RT_KJ.toFixed(3)}$ kJ/mol.`,
          answer,
          unit: 'kT',
          solution: `${kJ} / ${RT_KJ.toFixed(3)} ≈ ${num(answer)} $k_BT$.`,
        }
      },
    },
    {
      id: 'water-competes',
      make() {
        return {
          kind: 'choice',
          prompt: 'A water–water hydrogen bond is worth about 8 $k_BT$ in the gas phase. Why does a new hydrogen bond between a protein and a ligand (a molecule that binds it) in water usually gain only a few $k_BT$?',
          options: [
            'Both groups were already hydrogen-bonded to water, so the gain is only the difference between the new bonds and the lost ones.',
            'Hydrogen bonds are weaker at body temperature than at room temperature.',
            'Proteins can only make van der Waals contacts, not true hydrogen bonds.',
            'Water screens hydrogen bonds completely, so they contribute nothing.',
          ],
          correct: 0,
          solution: 'In water, every polar group is already hydrogen-bonded. Binding swaps partners, so the net gain is the difference between bonds made and bonds broken.',
        }
      },
    },
    {
      id: 'rank-energies',
      make() {
        return {
          kind: 'order',
          prompt: 'Order from weakest to strongest (typical values at 37 °C).',
          items: [
            'One van der Waals contact between two atoms',
            'Thermal energy $k_BT$',
            'A typical hydrogen bond in a protein',
            'Free energy of ATP hydrolysis in a cell',
            'A covalent C–C bond',
          ],
          solution: 'Van der Waals contacts are under 1 $k_BT$; hydrogen bonds 2 to 12 $k_BT$; ATP hydrolysis in a cell about 18 to 27 $k_BT$; C–C about 134 $k_BT$.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Yakovchuk, Protozanova & Frank-Kamenetskii 2006, "Base-stacking and base-pairing contributions into thermal stability of the DNA double helix", Nucleic Acids Research 34:564',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1360284/',
      detail: 'Duplex stability is mainly determined by stacking; base pairing contributes little or is slightly destabilising (A·T).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the energy of a hydrogen bond?"',
      url: 'https://book.bionumbers.org/what-is-the-energy-of-a-hydrogen-bond/',
      detail: 'Rule of thumb 6–30 kJ/mol ≈ 2–12 kT; length ≈ 0.3 nm (BNID 108091); A–T two, G–C three hydrogen bonds; 2.3 kT ≈ 10-fold discrimination; phosphate vs arsenate ≈ 500-fold.',
    },
    {
      title: 'Wikipedia, "Hydrogen bond"',
      url: 'https://en.wikipedia.org/wiki/Hydrogen_bond',
      detail: 'O−H···O (water–water) 21 kJ/mol in the vapour; water hydrogen-bond lifetime ≈ 10^-11 s (10 ps).',
    },
    {
      title: 'Wikipedia, "Salt bridge (protein and supramolecular)"',
      url: 'https://en.wikipedia.org/wiki/Salt_bridge_(protein_and_supramolecular)',
      detail: 'N–O distance under 4 Å; 1:1 ion pairs ≈ 5–6 kJ/mol at moderate ionic strength; buried Asp70–His31 in T4 lysozyme ≈ −17 kJ/mol; Asp/Glu with Lys/Arg.',
    },
    {
      title: 'Wikipedia, "Van der Waals force"',
      url: 'https://en.wikipedia.org/wiki/Van_der_Waals_force',
      detail: 'O–O between O2 molecules 0.44 kJ/mol; Xe–Xe 2.35 kJ/mol; equilibrium distance 0.3–0.5 nm.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'In E. coli ≈ −47 kJ/mol (≈ 20 kT); used in the ranking problem.',
    },
    {
      title: 'LibreTexts Chemistry, "Bond Energies"',
      url: 'https://chem.libretexts.org/Courses/University_of_Toronto/Chemistry%3A_Physical_Principles/12%3A_Reference/12.02%3A_Bond_Energies',
      detail: 'C–C 345 kJ/mol.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell, 6th ed.', detail: 'Ch. 2, Cell Chemistry and Bioenergetics (non-covalent attractions)' },
  ],
}
