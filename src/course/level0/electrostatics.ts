import { fmt, num } from '../answers'
import { AVOGADRO, BODY_TEMPERATURE, BOLTZMANN, ELEMENTARY_CHARGE, VACUUM_PERMITTIVITY, WATER_DIELECTRIC, kT } from '../constants'
import type { Topic } from '../types'

/** Bjerrum length in nm for a medium of relative permittivity eps at temperature T. */
const bjerrumNm = (eps: number, kelvin = BODY_TEMPERATURE) =>
  (ELEMENTARY_CHARGE ** 2 / (4 * Math.PI * VACUUM_PERMITTIVITY * eps * BOLTZMANN * kelvin)) * 1e9

/** Debye length in nm for a 1:1 salt at ionic strength I (mM, equal to mol/m³) in water at 37 °C. */
const debyeNm = (ionicStrength_mM: number, eps = WATER_DIELECTRIC) =>
  Math.sqrt((VACUUM_PERMITTIVITY * eps * kT()) / (2 * AVOGADRO * ELEMENTARY_CHARGE ** 2 * ionicStrength_mM)) * 1e9

const LB_WATER = bjerrumNm(WATER_DIELECTRIC) // about 0.67 nm
const LD_CELL = debyeNm(150) // about 0.81 nm

export const electrostatics: Topic = {
  id: 'l0-electrostatics',
  level: 0,
  unit: 'chemistry',
  title: 'Charges in water: a nanometre of reach',
  summary: 'Water weakens charges 80-fold and salt hides them beyond about 0.8 nm, so in a cell charges only feel their near neighbours.',
  prereqs: ['l0-water', 'l0-energy-scales'],
  minutes: 18,
  why: `Proteins, DNA and membranes are covered in charges, and the forces between charges are, in vacuum, enormous.
In a cell they are tamed twice: by water, which weakens them about 80-fold, and by dissolved salt, which hides each
charge behind a cloud of opposite ions. The result is that electrostatics in biology acts over about a nanometre,
which shapes how molecules recognise each other in Level 1 and why ions need channels to cross membranes.`,
  body: [
    {
      kind: 'text',
      md: `A grain of table salt is a lattice of Na⁺ and Cl⁻ ions held together by electric attraction, yet it falls
apart in water (previous topic). Inside a cell, how far does one charge's pull actually reach?

**Coulomb's law** gives the energy of two charges $q_1$ and $q_2$ a distance $r$ apart:

$$U = \\frac{q_1 q_2}{4\\pi\\varepsilon_0 \\varepsilon_r\\, r}$$

$\\varepsilon_0$ is the vacuum permittivity, a constant, and $\\varepsilon_r$ the dielectric constant of the medium
(previous topic). Like charges give positive $U$ (repulsion); opposite charges give negative $U$ (attraction).
Biological charges come in whole units of the proton charge $e$: a lysine side chain carries $+e$, each phosphate
group in DNA's backbone (the chain running along each strand) carries $-e$, a magnesium ion (Mg²⁺) $+2e$.`,
    },
    {
      kind: 'text',
      md: `Put two unit charges 1 nm apart. In vacuum their energy is about $2.3 \\times 10^{-19}$ J, which is 54 $k_BT$ at
37 °C: a strong bond. In water, divide by 80: about 0.67 $k_BT$, less than thermal energy. The same two charges go
from inseparable to barely aware of each other.

A good way to capture this is the distance at which the electrostatic energy of two unit charges equals $k_BT$.
It is called the **Bjerrum length**:

$$\\ell_B = \\frac{e^2}{4\\pi\\varepsilon_0 \\varepsilon_r\\, k_BT}$$

With it, the energy of charges $z_1 e$ and $z_2 e$ is simply $U / k_BT = z_1 z_2\\, \\ell_B / r$.`,
    },
    {
      kind: 'text',
      md: `| Medium | $\\varepsilon_r$ | Bjerrum length at 37 °C |
|---|---|---|
| Vacuum | 1 | 54 nm |
| Hydrocarbon (like hexane, or the oily core of a membrane) | about 2 | 27 nm |
| Ethanol | 24 | 2.2 nm |
| Water | 80 | 0.67 nm |

The value usually quoted for water at room temperature is 0.71 nm; at 37 °C, with the true dielectric constant of
about 74, it is 0.73 nm. Either way, **about 0.7 nm**: closer than that, two ions' attraction beats thermal energy, though for single
charges only modestly (Na⁺ and Cl⁻ at contact are held by a few $k_BT$ and still come apart easily); farther
apart, thermal motion dominates. The table uses the round value 80 throughout.

In oil the reach is 40 times longer. The same weak screening is why a lone ion essentially never enters the inside
of a membrane: pulling an ion out of water into a medium with $\\varepsilon_r \\approx 2$ costs it about half of
$\\ell_B/a$ in that medium, where $a$ is the ion's radius, some 50 $k_BT$ for a small ion. Level 1 calls this the
Born energy.`,
    },
    {
      kind: 'text',
      md: `Water inside a cell is not pure; it holds about 150 mM of salt ions. These mobile ions rearrange around any
fixed charge: near a positive charge, negative ions gather a little more and positive ions a little less. That cloud
of extra opposite charge cancels the fixed charge when seen from farther away. This is **screening**.

The cloud's size is the **Debye length** $\\lambda_D$. For a salt of single charges at concentration $c$ (in mol/m³;
1 mM = 1 mol/m³):

$$\\lambda_D = \\sqrt{\\frac{\\varepsilon_0 \\varepsilon_r k_BT}{2 N_A e^2 c}} = \\frac{1}{\\sqrt{8\\pi\\, \\ell_B N_A c}}$$

At 150 mM and 37 °C this gives about **0.8 nm**. The interaction between two charges is then cut off exponentially:

$$\\frac{U}{k_BT} = z_1 z_2 \\frac{\\ell_B}{r}\\, e^{-r/\\lambda_D}$$`,
    },
    {
      kind: 'text',
      md: `| Salt | Debye length |
|---|---|
| 1.5 mM | 8 nm |
| 15 mM | 2.6 nm |
| 150 mM (inside cells, and in blood) | 0.8 nm |

Ten times more salt shrinks the Debye length by $\\sqrt{10} \\approx 3.2$.

Now combine the two effects for two unit charges in the cytoplasm, the salty fluid that fills a cell:

| Distance | In vacuum | Water, unscreened | Water + 150 mM salt |
|---|---|---|---|
| 1 nm | 54 $k_BT$ | 0.67 $k_BT$ | 0.20 $k_BT$ |
| 2 nm | 27 $k_BT$ | 0.34 $k_BT$ | 0.03 $k_BT$ |
| 3 nm | 18 $k_BT$ | 0.22 $k_BT$ | 0.006 $k_BT$ |`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `In a cell, two single charges matter to each other only within about a nanometre: the Bjerrum length
(0.7 nm) sets how close they must be to beat thermal motion, and the Debye length (0.8 nm) hides them beyond that.
Electrostatics in biology is a contact sport.`,
    },
    {
      kind: 'text',
      md: `Two consequences carry forward. First, charged groups recognise each other only when they touch, as in the
salt bridges of the weak-bonds topic, so charge adds to the specificity of a fit rather than acting at a distance.
Second, where many charges crowd together, as along DNA's backbone or on a membrane surface, their effects add up and
can still be large; Level 1 deals with these highly charged molecules.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `These formulas treat water as a smooth continuum with one dielectric constant. At distances of a few water
molecules, inside proteins, and near very highly charged surfaces, that picture breaks down and the effective
dielectric constant can be quite different. Use them for orders of magnitude, not for precise energies.`,
    },
  ],
  worked: {
    problem: `A lysine (+1) on one protein and a glutamate (−1) on another are 1.5 nm apart in cytoplasm (150 mM salt,
37 °C). Estimate their interaction energy in vacuum, in pure water, and in salty water, using $\\ell_B = 0.67$ nm in
water and $\\lambda_D = 0.81$ nm.`,
    steps: [
      'Vacuum: $\\ell_B = 0.67 \\times 80 \\approx 54$ nm, so $U/k_BT = -54/1.5 \\approx -36$.',
      'Pure water: $U/k_BT = -0.67/1.5 \\approx -0.45$.',
      'With salt: multiply by $e^{-1.5/0.81} = e^{-1.85} \\approx 0.16$, giving $-0.45 \\times 0.16 \\approx -0.07$.',
    ],
    answer: `About 36 $k_BT$ in vacuum, 0.45 $k_BT$ in pure water and 0.07 $k_BT$ in cytoplasm: an attraction more than ten
times smaller than thermal energy. At 1.5 nm, the two proteins can barely tell the charges are there.`,
  },
  problems: [
    {
      id: 'coulomb-kT',
      make(rng) {
        const [z1, z2] = rng.pick([
          [1, -1],
          [1, 1],
          [2, -1],
          [2, -2],
        ])
        const eps = rng.pick([1, 2, 80])
        const r = rng.pick([0.3, 0.5, 1, 2])
        const energyJ = (z1 * z2 * ELEMENTARY_CHARGE ** 2) / (4 * Math.PI * VACUUM_PERMITTIVITY * eps * r * 1e-9)
        const answer = Math.abs(energyJ) / kT()
        return {
          kind: 'numeric',
          prompt: `Charges of ${z1 > 0 ? '+' : '−'}${Math.abs(z1)}e and ${z2 > 0 ? '+' : '−'}${Math.abs(z2)}e sit ${r} nm apart in a medium with
$\\varepsilon_r = ${eps}$. What is the magnitude of their electrostatic energy in units of $k_BT$ at 37 °C
($k_BT = 4.28 \\times 10^{-21}$ J)?`,
          answer,
          unit: 'kT',
          solution: `$|U| = |z_1 z_2| e^2 / (4\\pi\\varepsilon_0 \\varepsilon_r r) = $ ${num(Math.abs(energyJ))} J, which is
${num(answer)} $k_BT$. ${z1 * z2 > 0 ? 'Like charges: repulsion.' : 'Opposite charges: attraction.'}`,
          hint: 'Or use $|U|/k_BT = |z_1 z_2|\\,\\ell_B/r$ with $\\ell_B = 54$ nm $/ \\varepsilon_r$.',
        }
      },
    },
    {
      id: 'bjerrum',
      make(rng) {
        const { name, eps, T } = rng.pick([
          { name: 'water at 25 °C', eps: 78.5, T: 298.15 },
          { name: 'water at 37 °C', eps: 74.3, T: 310.15 },
          { name: 'ethanol at 25 °C', eps: 24.3, T: 298.15 },
          { name: 'methanol at 25 °C', eps: 32.7, T: 298.15 },
          { name: 'a hydrocarbon at 37 °C', eps: 2, T: 310.15 },
        ])
        const answer = bjerrumNm(eps, T)
        return {
          kind: 'numeric',
          prompt: `What is the Bjerrum length $\\ell_B = e^2/(4\\pi\\varepsilon_0\\varepsilon_r k_BT)$ in ${name}
($\\varepsilon_r = ${eps}$, $T = ${T}$ K), in nm?`,
          answer,
          unit: 'nm',
          solution: `$e^2/(4\\pi\\varepsilon_0) = 2.307 \\times 10^{-28}$ J·m; $k_BT = $ ${num(BOLTZMANN * T)} J. So
$\\ell_B = 2.307 \\times 10^{-28} / (${eps} \\times ${fmt(BOLTZMANN * T)}) \\approx$ ${num(answer)} nm.`,
        }
      },
    },
    {
      id: 'debye',
      make(rng) {
        const I = rng.pick([1, 10, 50, 100, 150, 300])
        const answer = debyeNm(I)
        return {
          kind: 'numeric',
          prompt: `Using $\\lambda_D = \\sqrt{\\varepsilon_0 \\varepsilon_r k_BT / (2 N_A e^2 c)}$ with the round value $\\varepsilon_r = ${WATER_DIELECTRIC}$
and $T$ = 37 °C, what is the Debye length in a ${I} mM solution of a 1:1 salt, in nm? (${I} mM $= ${I}$ mol/m³.)`,
          answer,
          unit: 'nm',
          solution: `Numerator: $${fmt(VACUUM_PERMITTIVITY, 4)} \\times ${WATER_DIELECTRIC} \\times ${fmt(kT())}$ = ${num(VACUUM_PERMITTIVITY * WATER_DIELECTRIC * kT())}.
Denominator: $2 \\times ${fmt(AVOGADRO)} \\times (${fmt(ELEMENTARY_CHARGE, 4)})^2 \\times ${I}$ = ${num(2 * AVOGADRO * ELEMENTARY_CHARGE ** 2 * I)}.
Square root of the ratio, converted to nm: ${num(answer)} nm.`,
          hint: 'At 150 mM the answer is about 0.8 nm, and it scales as $1/\\sqrt{c}$.',
        }
      },
    },
    {
      id: 'debye-scaling',
      make(rng) {
        const I = rng.pick([1.5, 5, 15, 50, 600])
        const answer = 0.8 * Math.sqrt(150 / I)
        return {
          kind: 'numeric',
          prompt: `The Debye length is 0.8 nm at 150 mM salt. What is it at ${I} mM?`,
          answer,
          unit: 'nm',
          solution: `$\\lambda_D \\propto 1/\\sqrt{c}$: $0.8 \\times \\sqrt{150/${I}} \\approx$ ${num(answer)} nm.`,
        }
      },
    },
    {
      id: 'screened-energy',
      make(rng) {
        const r = rng.pick([0.5, 0.7, 1, 1.5, 2, 3])
        const lb = 0.7
        const ld = 0.8
        const answer = (lb / r) * Math.exp(-r / ld)
        return {
          kind: 'numeric',
          prompt: `Two opposite unit charges are ${r} nm apart in cytoplasm. With $\\ell_B = ${lb}$ nm and $\\lambda_D = ${ld}$ nm,
use $|U|/k_BT = (\\ell_B/r)\\, e^{-r/\\lambda_D}$ to find the size of their attraction in $k_BT$.`,
          answer,
          unit: 'kT',
          solution: `$(${lb}/${r}) \\times e^{-${r}/${ld}} = ${(lb / r).toFixed(3)} \\times ${Math.exp(-r / ld).toFixed(3)} \\approx$ ${num(answer)} $k_BT$.`,
        }
      },
    },
    {
      id: 'reach',
      make(rng) {
        const [z1, z2, label] = rng.pick([
          [1, 1, 'two monovalent ions such as Na⁺ and Cl⁻'],
          [2, 1, 'a Mg²⁺ ion and a single negative phosphate'],
          [2, 2, 'a Mg²⁺ ion and a doubly charged phosphate'],
          [3, 1, 'a +3 ion and a −1 ion'],
        ] as const)
        const answer = z1 * z2 * LB_WATER
        return {
          kind: 'numeric',
          prompt: `Ignoring salt screening, at what distance does the attraction between ${label} in water equal $k_BT$?
Use $\\ell_B = ${LB_WATER.toFixed(2)}$ nm.`,
          answer,
          unit: 'nm',
          solution: `Set $z_1 z_2 \\ell_B / r = 1$: $r = ${z1} \\times ${z2} \\times ${LB_WATER.toFixed(2)} \\approx$ ${num(answer)} nm.
Higher charges reach farther, but salt still cuts things off beyond about ${LD_CELL.toFixed(1)} nm.`,
        }
      },
    },
    {
      id: 'why-local',
      make() {
        return {
          kind: 'choice',
          prompt: 'Two proteins with opposite charges are 5 nm apart in a cell. Why do they barely attract?',
          options: [
            'Water weakens the force about 80-fold and the salt ions screen each charge beyond about 0.8 nm.',
            'Proteins are electrically neutral overall, so their charges never interact.',
            'Electrostatic forces only act in vacuum, not in liquids.',
            'The force falls as $1/r^2$, so it is always negligible beyond 1 nm in any medium.',
          ],
          correct: 0,
          solution: `In vacuum two unit charges 5 nm apart still interact with about 11 $k_BT$; in water that falls to
0.13 $k_BT$, and salt screening multiplies it by $e^{-5/0.8} \\approx 0.002$.`,
        }
      },
    },
    {
      id: 'low-salt',
      make() {
        return {
          kind: 'choice',
          prompt: 'An experimenter moves a protein from 150 mM salt into 1.5 mM salt. What happens to electrostatic interactions between charged groups?',
          options: [
            'They reach about 10 times farther, because the Debye length grows from about 0.8 nm to about 8 nm.',
            'They become 100 times weaker, because there are fewer ions to carry the force.',
            'Nothing changes, because the dielectric constant of water is the same.',
            'They reach 100 times farther, because the Debye length is proportional to 1/c.',
          ],
          correct: 0,
          solution: '$\\lambda_D \\propto 1/\\sqrt{c}$: a 100-fold drop in salt lengthens it $\\sqrt{100} = 10$-fold. This is why changing salt is a standard test of whether an interaction is electrostatic.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'BioNumbers BNID 106405: Bjerrum length in water',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=106405',
      detail: '7.1 Å (Stevens 2001, Biophys J).',
    },
    {
      title: 'BioNumbers BNID 105902: Debye length at 150 mM salt inside cells',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105902',
      detail: '8 Å (Ando & Skolnick 2010, PNAS).',
    },
    {
      title: 'BioNumbers BNID 105901: salt concentration inside cells',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105901',
      detail: '≈ 150 mM.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the thermal energy scale and how is it relevant to biology?"',
      url: 'https://book.bionumbers.org/what-is-the-thermal-energy-scale-and-how-is-it-relevant-to-biology/',
      detail: 'Bjerrum length roughly 0.7 nm for two opposite charges in water.',
    },
    {
      title: 'Wikipedia, "Relative permittivity"',
      url: 'https://en.wikipedia.org/wiki/Relative_permittivity',
      detail: 'Water 80.1 at 20 °C, 78.4 at 25 °C; n-hexane 1.89; ethanol 24.3; methanol 32.7.',
    },
    {
      title: 'Wikipedia, "Water (data page)"',
      url: 'https://en.wikipedia.org/wiki/Water_(data_page)',
      detail: 'Dielectric constant 75.00 at 35 °C, 73.28 at 40 °C (about 74.3 at 37 °C by interpolation).',
    },
    {
      title: 'Wikipedia, "Debye length"',
      url: 'https://en.wikipedia.org/wiki/Debye_length',
      detail: 'Definition of the Debye length in an electrolyte in terms of ionic strength, permittivity and temperature.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 9, Electrostatics for Salty Solutions' },
  ],
}
