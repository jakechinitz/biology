import { fmt, num } from '../answers'
import { BODY_TEMPERATURE, GAS_CONSTANT, PLANCK, kT } from '../constants'
import type { Topic } from '../types'

/** Thermal energy per mole at 37 °C, in kJ/mol (about 2.58). */
const RT_KJ = (GAS_CONSTANT * BODY_TEMPERATURE) / 1000
/** Rough attempt frequency for crossing an energy barrier, kT/h, in 1/s (about 6.5e12 at 37 °C). */
const ATTEMPT = kT() / PLANCK

/** Average bond energies, kJ/mol (LibreTexts, Bond Energies, Table 1). */
const BONDS: { bond: string; kJ: number }[] = [
  { bond: 'C–C', kJ: 345 },
  { bond: 'C–H', kJ: 415 },
  { bond: 'C–O', kJ: 350 },
  { bond: 'C=O', kJ: 741 },
  { bond: 'C–N', kJ: 290 },
  { bond: 'N–H', kJ: 390 },
  { bond: 'O–H', kJ: 464 },
  { bond: 'S–S', kJ: 215 },
  { bond: 'P–O', kJ: 350 },
]

export const atomsBonds: Topic = {
  id: 'l0-atoms-bonds',
  level: 0,
  unit: 'chemistry',
  title: 'Atoms and covalent bonds: a skeleton that heat cannot break',
  summary: 'Six elements, shared electrons, and bonds worth over 100 kT, so only enzymes decide which ones change.',
  prereqs: ['l0-energy-scales'],
  minutes: 15,
  why: `Every molecule in a cell is a set of atoms held together by covalent bonds. Those bonds are worth more than
a hundred times the thermal energy, so at body temperature they essentially never break on their own. That single
fact explains why a cell's molecular skeletons are stable, and why almost every chemical change a cell wants has to
be made by an enzyme. The reactions that do happen without one, such as the spontaneous loss of a few thousand DNA
"letters" (bases) per human cell per day, are mostly damage that the cell must repair.`,
  body: [
    {
      kind: 'text',
      md: `An **atom** is a small, dense, positively charged nucleus surrounded by electrons. Chemistry is entirely
about the outer electrons: which atoms they can be shared with, and how tightly they are held. The nucleus just
sets how many electrons there are.

Life is built mainly from six elements: carbon (C), hydrogen (H), oxygen (O), nitrogen (N), phosphorus (P) and
sulfur (S). Counted by atoms, the dry matter of *E. coli* is about 4 C : 7 H : 2 O : 1 N, with roughly one
phosphorus for every 60 carbons. P sits in DNA, RNA, ATP and membrane lipids; S sits in two of the twenty amino acids.`,
    },
    {
      kind: 'text',
      md: `This is not simply what was lying around. Counted by atoms, the Earth's crust is about 60% oxygen, 20%
silicon and 6% aluminium (by weight 46%, 28% and 8%), and carbon ranks only 17th. Life selected elements for what their electrons can do. Each forms a fixed
number of bonds: H forms 1, O forms 2, N forms 3, C forms 4. Carbon's four bonds let it build chains, branches and
rings of almost any shape, which is why biology is carbon chemistry.`,
    },
    {
      kind: 'text',
      md: `A **covalent bond** is a pair of electrons shared between two atoms. The shared electrons spend much of their
time between the two nuclei, where they are attracted by both at once, and that lowers the total energy. The
**bond energy** is the energy needed to pull the two atoms apart again.

Chemists quote bond energies per mole of bonds, in kJ/mol. To compare with thermal energy, divide by $RT$, the
thermal energy per mole: $RT = N_A k_B T \\approx 2.58$ kJ/mol at 37 °C. One $k_BT$ per molecule is the same thing as
$RT$ per mole. ($k_BT$ is the same $kT$ as in earlier lessons; the subscript B, for Boltzmann, just labels the
constant.)`,
    },
    {
      kind: 'text',
      md: `| Bond | Energy (kJ/mol) | In $k_BT$ at 37 °C | Boltzmann factor $e^{-E/k_BT}$ |
|---|---|---|---|
| C–C | 345 | 134 | $10^{-58}$ |
| C–H | 415 | 161 | $10^{-70}$ |
| C–N | 290 | 112 | $10^{-49}$ |
| C=O (double) | 741 | 287 | $10^{-125}$ |
| O–H | 464 | 180 | $10^{-78}$ |
| S–S | 215 | 83 | $10^{-36}$ |

These are averages over many molecules; a particular bond can differ by 10% or so depending on its neighbours.
A double bond such as C=O shares two pairs of electrons and is roughly twice as strong as a single one.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Single covalent bonds in biomolecules are worth roughly **80 to 180 $k_BT$**. Thermal energy is **1 $k_BT$**.
Weak interactions (next topic) are **a few $k_BT$**.`,
    },
    {
      kind: 'text',
      md: `How often would heat alone snap a C–C bond? The Boltzmann factor says the chance that a given attempt carries
enough energy is $e^{-134} \\approx 8 \\times 10^{-59}$. A bond "attempts" to break each time it vibrates, which is
about $10^{13}$ times a second (molecular vibrations run at $10^{13}$ to $10^{14}$ Hz; transition-state theory, the
standard theory of reaction rates, uses
$k_BT/h \\approx 6.5 \\times 10^{12}$ per second; measured values for bond breaking are higher still, but no plausible
prefactor rescues a factor of $10^{-58}$). So the rate is about $6.5 \\times 10^{12} \\times 8 \\times 10^{-59} \\approx
5 \\times 10^{-46}$ per second.

The average wait is $2 \\times 10^{45}$ seconds, about $10^{38}$ years. The universe is $1.4 \\times 10^{10}$ years
old. For practical purposes, a C–C bond in a cell never breaks by itself.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Because the Boltzmann factor is exponential, the gap between "a few $k_BT$" and "a hundred $k_BT$" is not 30-fold
but about $10^{56}$-fold ($e^{130}$). A 4 $k_BT$ contact breaks about $10^{11}$ times a second; a 134 $k_BT$ bond waits longer than
the age of the universe.`,
    },
    {
      kind: 'text',
      md: `Yet cells rebuild and digest molecules all the time. They do it without ever pulling two atoms straight apart.
A real reaction swaps partners: a water molecule attacks as an old bond loosens, so the energy needed at the worst
moment, the **activation barrier**, is much smaller than the bond energy. It is still large.

Breaking a peptide bond (the C–N link that joins amino acids) with water releases energy, 8 to 16 kJ/mol. It is
downhill. But at 25 °C its half-life is 350 to 600 years, which puts the barrier near 53 $k_BT$ (at 25 °C).
Downhill and fast are different questions.`,
    },
    {
      kind: 'text',
      md: `An **enzyme** is a catalyst, almost always a protein, that lowers the barrier by holding the reactants in just
the right geometry and charge environment. Lowering a barrier by $\\Delta$ speeds the reaction by $e^{\\Delta}$, with
$\\Delta$ in units of $k_BT$. The record holder, orotidine 5'-phosphate decarboxylase (an enzyme on the route that
makes some of the building blocks of DNA and RNA), turns a reaction with an
uncatalysed half-life of 78 million years into one finished in 18 milliseconds, a factor of $10^{17}$: the barrier
drops by $\\ln 10^{17} \\approx 39\\ k_BT$.

So the covalent skeleton is fixed, and a cell decides which bonds change, and when, by which enzymes it makes.
Level 1 shows how enzymes do this; Level 3 follows the bonds that carry energy.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Do not confuse the energy *released* by a reaction with the *barrier* in its way. Peptide hydrolysis
releases energy but takes centuries; burning sugar releases a great deal but sugar sits in air unburnt. Whether a
reaction can go is set by the start and end energies; how fast it goes is set by the barrier.`,
    },
  ],
  worked: {
    problem: `A disulfide bond (S–S) links two cysteines (an amino acid with a sulfur atom in its side chain) in many
proteins that cells export. Its bond energy is about
215 kJ/mol. At 37 °C, how many $k_BT$ is that, and roughly how long would one wait for heat alone to break it,
taking about $6.5 \\times 10^{12}$ attempts per second?`,
    steps: [
      '$RT$ at 37 °C is $8.314 \\times 310.15 \\approx 2579$ J/mol $= 2.58$ kJ/mol.',
      '$E / RT = 215 / 2.58 \\approx 83\\ k_BT$.',
      'Boltzmann factor: $e^{-83.4} = 10^{-83.4/2.303} \\approx 10^{-36.2} \\approx 6 \\times 10^{-37}$.',
      'Rate $\\approx 6.5 \\times 10^{12} \\times 6 \\times 10^{-37} \\approx 4 \\times 10^{-24}$ per second.',
      'Mean wait $\\approx 1 / (4 \\times 10^{-24}) \\approx 2.5 \\times 10^{23}$ s, about $8 \\times 10^{15}$ years.',
    ],
    answer: `About 83 $k_BT$, and a wait of order $10^{16}$ years: far longer than the age of the universe, even though
S–S is one of the weakest covalent bonds in proteins. Cells open disulfides with enzymes and reducing agents
(molecules that hand over electrons), which swap electrons instead of pulling the atoms apart.`,
  },
  problems: [
    {
      id: 'bond-in-kT',
      make(rng) {
        const { bond, kJ } = rng.pick(BONDS)
        const answer = kJ / RT_KJ
        return {
          kind: 'numeric',
          prompt: `The average energy of a ${bond} bond is ${kJ} kJ/mol. How many $k_BT$ is that per bond at 37 °C?
Use $RT = ${RT_KJ.toFixed(3)}$ kJ/mol.`,
          answer,
          unit: 'kT',
          solution: `Divide by the thermal energy per mole: ${kJ} / ${RT_KJ.toFixed(3)} ≈ ${num(answer)} $k_BT$.`,
          hint: 'One $k_BT$ per molecule equals $RT$ per mole.',
        }
      },
    },
    {
      id: 'powers-of-ten',
      make(rng) {
        const E = rng.pick([20, 50, 83, 112, 134, 161, 180])
        const answer = E / Math.LN10
        return {
          kind: 'numeric',
          prompt: `A bond is worth ${E} $k_BT$. Its Boltzmann factor $e^{-${E}}$ can be written as $10^{-x}$. What is $x$?`,
          answer,
          solution: `$e^{-E} = 10^{-E/\\ln 10}$, so $x = ${E} / 2.303 \\approx$ ${num(answer)}.`,
          hint: 'Every 2.303 $k_BT$ is one factor of ten.',
        }
      },
    },
    {
      id: 'barrier-from-half-life',
      make(rng) {
        const years = rng.pick([10, 100, 500, 10000, 1e6, 78e6])
        const A = 1e13
        const seconds = years * 3.156e7
        const k = Math.LN2 / seconds
        const answer = Math.log(A / k)
        return {
          kind: 'numeric',
          prompt: `An uncatalysed reaction has a half-life of ${num(years)} years. Treat it as barrier crossing with
rate $k = A\\,e^{-E^\\ddagger/k_BT}$, attempt frequency $A = 10^{13}$ per second, and $k = \\ln 2 / t_{1/2}$
(1 year $= 3.156 \\times 10^7$ s). What is the barrier $E^\\ddagger$ in units of $k_BT$?`,
          answer,
          unit: 'kT',
          tolerance: 0.03,
          solution: `$t_{1/2} = $ ${num(seconds)} s, so $k = 0.693 / t_{1/2} = $ ${num(k)} per second.
Then $E^\\ddagger / k_BT = \\ln(A/k) = \\ln(10^{13} / (${fmt(k)})) \\approx$ ${num(answer)}.`,
          hint: 'Solve $k = A e^{-E}$ for $E$: $E = \\ln(A/k)$.',
        }
      },
    },
    {
      id: 'enzyme-speedup',
      make(rng) {
        const drop = rng.pick([5, 10, 15, 20, 25, 30])
        const answer = Math.exp(drop)
        return {
          kind: 'numeric',
          prompt: `An enzyme lowers the activation barrier of a reaction by ${drop} $k_BT$ and changes nothing else.
By what factor does it speed the reaction up?`,
          answer,
          unit: '×',
          solution: `The rate goes as $e^{-E^\\ddagger}$, so lowering the barrier by ${drop} multiplies the rate by
$e^{${drop}} \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'barrier-drop',
      make(rng) {
        const exponent = rng.pick([6, 8, 10, 12, 14, 17])
        const answer = exponent * Math.LN10
        return {
          kind: 'numeric',
          prompt: `An enzyme speeds a reaction by a factor of $10^{${exponent}}$. If it works only by lowering the barrier,
by how many $k_BT$ does it lower it?`,
          answer,
          unit: 'kT',
          solution: `$\\Delta = \\ln(10^{${exponent}}) = ${exponent} \\times 2.303 \\approx$ ${num(answer)} $k_BT$.`,
        }
      },
    },
    {
      id: 'weak-vs-covalent-rate',
      make(rng) {
        const E = rng.pick([2, 3, 4, 5, 6])
        const answer = ATTEMPT * Math.exp(-E)
        return {
          kind: 'numeric',
          prompt: `For contrast with a covalent bond, take a weak contact worth ${E} $k_BT$ with an attempt frequency of
${num(ATTEMPT, 2)} per second. Using rate $= A e^{-E/k_BT}$, about how many times per second does it break?`,
          answer,
          unit: 'per second',
          solution: `${num(ATTEMPT, 2)} $\\times e^{-${E}} \\approx$ ${num(answer)} per second: many billions of times a
second, against once in $10^{38}$ years for a C–C bond.`,
        }
      },
    },
    {
      id: 'why-enzymes',
      make() {
        return {
          kind: 'choice',
          prompt: 'Breaking a peptide bond (the link between amino acids) with water releases energy. Why do cells still need protease (protein-cutting) enzymes to do it?',
          options: [
            'The reaction is downhill, but its activation barrier is tens of $k_BT$, so uncatalysed it takes centuries.',
            'The reaction needs an input of energy, which the enzyme supplies by burning ATP.',
            'Peptide bonds break constantly by heat, and enzymes are needed to control the direction.',
            'Without an enzyme the reaction would release too much heat and damage the cell.',
          ],
          correct: 0,
          solution: `Releasing energy says the reaction *can* go; the barrier says how fast. The peptide bond's half-life
is 350 to 600 years at 25 °C, a barrier near 53 $k_BT$. Proteases lower the barrier; they do not supply energy.`,
        }
      },
    },
    {
      id: 'elements',
      make() {
        return {
          kind: 'choice',
          prompt: 'Counting atoms in the dry matter of a bacterium, which list is in the right proportions?',
          options: [
            'About 4 C : 7 H : 2 O : 1 N, with roughly one P per 60 C.',
            'Mostly O and Si, like the Earth\'s crust, with traces of C.',
            'About equal numbers of C, H, O, N, P and S.',
            'About 1 C : 1 N : 1 P, the ratio found in DNA.',
          ],
          correct: 0,
          solution: `*E. coli* dry matter is about C₄H₇O₂N by atom count, and the C : N : P ratio is near 60 : 15 : 1.
Life draws on a handful of elements quite different from the rock around it.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'BioNumbers BNID 112975: number of DNA depurinations (Lindahl 1993, Nature 362:709)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112975',
      detail: '2,000-10,000 depurinations per human cell per day; DNA damage that repair systems must fix.',
    },
    {
      title: 'Wikipedia, "Abundance of elements in Earth\'s crust"',
      url: 'https://en.wikipedia.org/wiki/Abundance_of_elements_in_Earth%27s_crust',
      detail: 'By weight: oxygen 46.1%, silicon 28.2%, aluminium 8.2%.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the elemental composition of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-elemental-composition-of-a-cell/',
      detail: 'E. coli dry weight C4:H7:O2:N1 (BNID 101800); C:N:P ≈ 60:15:1 from composition estimate; Earth\'s crust O 60.5%, Si 20.5%, Al 6.2% (these are atom percentages; the figure labels them by weight), carbon 17th.',
    },
    {
      title: 'LibreTexts Chemistry, "Bond Energies" (University of Toronto, Chemistry: Physical Principles, 12.02)',
      url: 'https://chem.libretexts.org/Courses/University_of_Toronto/Chemistry%3A_Physical_Principles/12%3A_Reference/12.02%3A_Bond_Energies',
      detail: 'Table 1, kJ/mol: C–C 345, C–H 415, C–O 350, C=O 741, C–N 290, N–H 390, O–H 464, S–S 215, P–O 350.',
    },
    {
      title: 'Wikipedia, "Bond-dissociation energy"',
      url: 'https://en.wikipedia.org/wiki/Bond-dissociation_energy',
      detail: 'C–C in alkanes 347–377 kJ/mol; individual bonds vary with their neighbours (e.g. C–H 372–473 kJ/mol).',
    },
    {
      title: 'Wikipedia, "Molecular vibration"',
      url: 'https://en.wikipedia.org/wiki/Molecular_vibration',
      detail: 'Typical vibration frequencies from below 10^13 Hz to about 10^14 Hz.',
    },
    {
      title: 'Wikipedia, "Peptide bond"',
      url: 'https://en.wikipedia.org/wiki/Peptide_bond',
      detail: 'Hydrolysis releases 8–16 kJ/mol; uncatalysed half-life 350–600 years per bond at 25 °C; catalysed by peptidases/proteases.',
    },
    {
      title: 'Wikipedia, "Orotidine 5\'-phosphate decarboxylase"',
      url: 'https://en.wikipedia.org/wiki/Orotidine_5%27-phosphate_decarboxylase',
      detail: 'Uncatalysed half-life 78 million years, catalysed 18 ms; rate enhancement 10^17.',
    },
    {
      title: 'Wikipedia, "Age of the universe"',
      url: 'https://en.wikipedia.org/wiki/Age_of_the_universe',
      detail: '13.8 billion years (Planck 2018).',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 5, Mechanical and Chemical Equilibrium in the Living Cell (energy scales)' },
  ],
}
