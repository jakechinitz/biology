import { fmt, num } from '../answers'
import { ELEMENTARY_CHARGE, FARADAY, thermalVoltage_mV } from '../constants'
import type { Topic } from '../types'

const VT37 = thermalVoltage_mV() // kT/e in mV at 37 °C, ≈ 26.7

export const chargeVoltage: Topic = {
  id: 'l0-charge-voltage',
  level: 0,
  unit: 'electricity',
  title: 'Charge, voltage, current and energy',
  summary: 'Voltage is energy per charge; a membrane holds about a tenth of a volt across 4 nm, a field of about 10⁷ V/m.',
  prereqs: ['l0-energy-scales'],
  minutes: 15,
  why: `Every cell is a battery. A tenth of a volt across its membrane powers nerve impulses, drives nutrients in and,
in mitochondria, makes ATP. To follow any of that you need the four words of electricity (charge, voltage, current,
energy) and one conversion that ties them to the thermal energy kT.`,
  body: [
    {
      kind: 'text',
      md: `**Charge** comes in whole multiples of the elementary charge $e = 1.602 \\times 10^{-19}$ coulombs (C), the
charge of a proton (the positive particle in an atom's nucleus). In cells the charges that move are carried by **ions**: atoms that have lost or gained electrons
and so carry a net charge. The main ones are sodium (Na⁺), potassium (K⁺), calcium (Ca²⁺) and chloride (Cl⁻).
An ion's **valence** $z$ says how many charges it carries: Na⁺ and K⁺ have $z = +1$, Ca²⁺ has $z = +2$, Cl⁻ has
$z = -1$. A mole of unit charges is the **Faraday constant**, $F = e N_A \\approx 96{,}485$ C/mol.

**Current** is charge flowing per second: one ampere (A) is one coulomb per second. An open **ion channel** (a
protein pore in the membrane that lets ions through) passes about
ten million ions a second, which is a current of about a picoampere (1 pA $= 10^{-12}$ A, or $6.2 \\times 10^{6}$
unit charges per second).`,
    },
    {
      kind: 'text',
      md: `**Voltage** is potential energy per unit charge: one volt (V) is one joule per coulomb. Moving a charge $q$
from a place at potential $V_1$ to one at $V_2$ changes its energy by

$$\\Delta U = q\\,(V_2 - V_1).$$

Only differences matter, just as only differences in height matter for a falling ball. Positive charges roll
"downhill" toward lower potential; negative charges roll toward higher potential.

A handy unit of energy at this scale is the **electron-volt** (eV): the energy one unit charge gains crossing one
volt, $1.602 \\times 10^{-19}$ J. Thermal energy at 37 °C is $kT = 4.28 \\times 10^{-21}$ J $\\approx 0.0267$ eV,
or 26.7 meV.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**The thermal voltage** $kT/e \\approx 26.7$ mV at 37 °C (25.7 mV at 25 °C). A unit charge crossing this
voltage gains or loses exactly $1\\,kT$. Biological voltages are a few times this: 100 mV is about $3.7\\,kT$ for a
monovalent ion (one with a single charge, such as Na⁺), and twice that for Ca²⁺. Big enough to push ions decisively, small enough that thermal motion still
matters.`,
    },
    {
      kind: 'text',
      md: `**Membrane voltage.** The convention used throughout this course:

$$V_m = V_{\\text{inside}} - V_{\\text{outside}}.$$

A negative $V_m$ means the inside is negative relative to the outside. Measured resting values span a wide range:

| Membrane | Typical voltage |
|---|---|
| Neurons (nerve cells) | −60 to −70 mV |
| Skeletal muscle (the muscles that move bones) | about −95 mV |
| Red blood cells | about −8 mV |
| *E. coli* inner membrane (it has two membranes) | about −120 mV |
| Mitochondrial inner membrane (the matrix, its innermost space, relative to outside) | about −160 mV (150-180) |

The scale to remember is 100 mV.`,
    },
    {
      kind: 'media',
      id: 'action-potential-harvard',
      caption: 'An animation, not real footage: a neuron resting with its inside negative, then firing a nerve impulse as ions rush across its membrane. Level 7 explains the firing. For now, notice that the voltage lives at the membrane and is made by ions sitting on its two sides.',
    },
    {
      kind: 'text',
      md: `**The field.** A voltage across a gap of thickness $d$ makes an electric field $E = V/d$, in volts per
metre. The membrane is only about 4 nm thick, so −70 mV across it gives

$$E = \\frac{0.070\\ \\text{V}}{4 \\times 10^{-9}\\ \\text{m}} \\approx 1.75 \\times 10^{7}\\ \\text{V/m}.$$

Air breaks down into sparks at about $3 \\times 10^{6}$ V/m, so this is roughly six times the field of a spark. Across
the inner membrane of a mitochondrion, 150 mV over about 5 nm gives $3 \\times 10^{7}$ V/m, a field that has been
compared to a lightning bolt. The membrane does not spark because its oily core has almost no free charges to carry
a current and is only a few molecules thick. Proteins sitting in the membrane feel this field fully: Level 7 shows
channels whose charged segments move when it changes, which is how a neuron senses voltage.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Always say "relative to what". A "membrane potential of −70 mV" means inside minus outside. Making it less
negative (say to −50 mV) is called **depolarisation**; making it more negative is **hyperpolarisation**. When an ion
moves from outside to inside, its energy changes by $z e V_m$: negative (downhill) for a cation (positive ion)
entering a cell that
is negative inside.`,
    },
  ],
  worked: {
    problem: `A cell's membrane potential is −70 mV (inside relative to outside). How much does the energy of one Na⁺
ion change when it moves from outside to inside? Give the answer in joules, electron-volts and units of $kT$ at
37 °C, and per mole.`,
    steps: [
      'The ion goes from $V_{\\text{out}}$ to $V_{\\text{in}}$, so $\\Delta U = ze(V_{\\text{in}} - V_{\\text{out}}) = ze V_m$ with $z = +1$.',
      '$\\Delta U = (1.602 \\times 10^{-19}\\ \\text{C}) \\times (-0.070\\ \\text{V}) \\approx -1.12 \\times 10^{-20}$ J.',
      'In electron-volts: one unit charge across −0.070 V is $-0.070$ eV.',
      'In units of $kT$: $-1.12 \\times 10^{-20} / 4.28 \\times 10^{-21} \\approx -2.6\\,kT$ (or $-70/26.7$).',
      'Per mole: $zFV_m = 96{,}485 \\times (-0.070) \\approx -6{,}750$ J/mol $\\approx -6.8$ kJ/mol.',
    ],
    answer: `The ion's electrical energy falls by about $1.1 \\times 10^{-20}$ J $= 0.07$ eV $\\approx 2.6\\,kT$, or
6.8 kJ per mole. The voltage alone pulls Na⁺ into the cell; the next topics add the effect of its concentration.`,
  },
  problems: [
    {
      id: 'energy-in-kt',
      make(rng) {
        const ion = rng.pick([
          { name: 'Na⁺', z: 1 },
          { name: 'K⁺', z: 1 },
          { name: 'Ca²⁺', z: 2 },
          { name: 'Cl⁻', z: -1 },
        ])
        const Vm = rng.pick([-90, -70, -60, -40, 30])
        const dU = (ion.z * Vm) / VT37
        return {
          kind: 'numeric',
          prompt: `The membrane potential is ${Vm} mV (inside relative to outside). By how much does the electrical
energy of one ${ion.name} ion change when it moves from **outside to inside**, in units of $kT$ at 37 °C
($kT/e = 26.7$ mV)? Give a signed answer: negative means its energy falls.`,
          answer: dU,
          unit: 'kT',
          solution: `$\\Delta U / kT = z V_m / (kT/e) = (${ion.z}) \\times (${Vm}) / 26.7 \\approx$ ${num(dU)}.`,
          hint: '$\\Delta U = zeV_m$ for a move from outside to inside.',
        }
      },
    },
    {
      id: 'field',
      make(rng) {
        const V = rng.pick([50, 70, 90, 120, 150, 180])
        const d = rng.pick([3, 4, 5])
        const E = (V * 1e-3) / (d * 1e-9)
        return {
          kind: 'numeric',
          prompt: `A membrane ${d} nm thick holds a voltage of ${V} mV across it. What is the magnitude of the electric
field inside it, in V/m?`,
          answer: E,
          unit: 'V/m',
          solution: `$E = V/d = ${V} \\times 10^{-3} / (${d} \\times 10^{-9}) =$ ${num(E)} V/m, about ${num(E / 3e6, 2)} times the
field at which air sparks.`,
        }
      },
    },
    {
      id: 'current-to-ions',
      make(rng) {
        const I = rng.pick([0.5, 1, 2, 5, 10])
        const ion = rng.pick([
          { name: 'K⁺', z: 1 },
          { name: 'Na⁺', z: 1 },
          { name: 'Ca²⁺', z: 2 },
        ])
        const n = (I * 1e-12) / (ion.z * ELEMENTARY_CHARGE)
        return {
          kind: 'numeric',
          prompt: `A single open channel carries a steady current of ${I} pA, entirely by ${ion.name} ions. How many
ions pass through it per second? ($e = 1.602 \\times 10^{-19}$ C.)`,
          answer: n,
          unit: 'ions/s',
          solution: `Each ion carries ${ion.z}e $= ${fmt(ion.z * ELEMENTARY_CHARGE)}$ C. Ions per second $= ${I} \\times 10^{-12} / ${fmt(ion.z * ELEMENTARY_CHARGE)} \\approx$ ${num(n)}.`,
        }
      },
    },
    {
      id: 'per-mole',
      make(rng) {
        const z = rng.pick([1, 2, -1])
        const Vm = rng.pick([-90, -70, -50, -160])
        const G = (z * FARADAY * Vm * 1e-3) / 1000
        return {
          kind: 'numeric',
          prompt: `The membrane potential is ${Vm} mV (inside relative to outside). What is the change in electrical
energy, in kJ per mole, when one mole of ions of valence $z = ${z}$ moves from outside to inside? Use
$F = 96{,}485$ C/mol and give a signed answer.`,
          answer: G,
          unit: 'kJ/mol',
          solution: `$\\Delta G = zFV_m = (${z}) \\times 96{,}485 \\times (${Vm} \\times 10^{-3}) \\approx$ ${num(G)} kJ/mol.`,
        }
      },
    },
    {
      id: 'voltage-for-kt',
      make(rng) {
        const n = rng.pick([1, 2, 4, 10])
        const z = rng.pick([1, 2])
        const V = (n * VT37) / z
        return {
          kind: 'numeric',
          prompt: `At 37 °C ($kT/e = ${fmt(VT37)}$ mV), what voltage, in mV, must an ion of valence ${z} cross for its
electrical energy to change by ${n} $kT$?`,
          answer: V,
          unit: 'mV',
          solution: `$zeV = n\\,kT$, so $V = n(kT/e)/z = ${n} \\times ${fmt(VT37)} / ${z} \\approx$ ${num(V)} mV.`,
        }
      },
    },
    {
      id: 'sign-convention',
      make() {
        return {
          kind: 'choice',
          prompt: 'A neuron has a membrane potential of −65 mV. Which statement is correct?',
          options: [
            'The inside is 65 mV lower in potential than the outside, so a K⁺ ion’s electrical energy is lower inside.',
            'The outside is 65 mV lower in potential than the inside, so cations are pulled outward.',
            'The membrane holds 65 mV of negative charge, spread evenly through the cytoplasm.',
            'The inside is 65 mV lower in potential, so a Cl⁻ ion’s electrical energy is lower inside.',
          ],
          correct: 0,
          solution: `$V_m = V_{\\text{in}} - V_{\\text{out}} = -65$ mV. A cation's energy $zeV$ is lower where $V$ is lower,
so inside. A Cl⁻ ion ($z = -1$) has the opposite sign: its electrical energy is higher inside.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the electric potential difference across membranes?"',
      url: 'https://book.bionumbers.org/what-is-the-electric-potential-difference-across-membranes/',
      detail: 'Characteristic scale 100 mV; mitochondria ≈ 160 mV; E. coli ≈ 120 mV; membrane width ≈ 4 nm; 100 mV ≈ 4 kT per unit charge; negative sign = inside more negative.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many ions pass through an ion channel per second?"',
      url: 'https://book.bionumbers.org/how-many-ions-pass-through-an-ion-channel-per-second/',
      detail: 'Open channel ≈ 10⁷ ions/s (BNID 103163), currents of about 1 pA to a few pA.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the thickness of the cell membrane?"',
      url: 'https://book.bionumbers.org/what-is-the-thickness-of-the-cell-membrane/',
      detail: 'Bilayer thickness ≈ 4 nm (BNID 107247).',
    },
    {
      title: 'Wikipedia: Resting potential',
      url: 'https://en.wikipedia.org/wiki/Resting_potential',
      detail: 'Table: skeletal muscle −95 mV; neurons −60 to −70 mV; erythrocytes −8.4 mV.',
    },
    {
      title: 'BioNumbers BNID 101102: electric potential across mitochondrial membrane',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101102',
      detail: '175 ± 4 mV (isolated mitochondria, safranin O).',
    },
    {
      title: 'BioNumbers BNID 105801: electric field across the mitochondrial membrane',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105801',
      detail: '3 × 10⁷ V/m (150-200 mV across ≈ 5 nm), compared to a lightning bolt (Lane & Martin 2010).',
    },
    {
      title: 'Wikipedia: Dielectric strength',
      url: 'https://en.wikipedia.org/wiki/Dielectric_strength',
      detail: 'Air: 3 MV/m.',
    },
  ],
}
