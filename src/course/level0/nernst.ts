import { fmt, num } from '../answers'
import { ROOM_TEMPERATURE, thermalVoltage_mV } from '../constants'
import type { Topic } from '../types'

/** (kT/e) ln 10 at 37 °C, in mV: ≈ 61.5. */
const DECADE_37 = thermalVoltage_mV() * Math.LN10
/** Same at 25 °C: ≈ 59.2. */
const DECADE_25 = thermalVoltage_mV(ROOM_TEMPERATURE) * Math.LN10

/** Nernst potential in mV, inside relative to outside, at 37 °C. */
function nernst37(z: number, cOut: number, cIn: number): number {
  return (DECADE_37 / z) * Math.log10(cOut / cIn)
}

interface IonCase {
  name: string
  z: number
  cIn: number
  cOut: number
}

export const nernst: Topic = {
  id: 'l0-nernst',
  level: 0,
  unit: 'electricity',
  title: 'The Nernst potential',
  summary: 'The voltage that exactly balances an ion\'s concentration ratio: about 61.5 mV per tenfold ratio at 37 °C.',
  prereqs: ['l0-boltzmann', 'l0-charge-voltage'],
  minutes: 18,
  why: `Cells keep potassium in and sodium out, and those two gradients are why the inside of a cell is negative. The
Nernst equation says exactly what voltage each gradient is worth, straight from the Boltzmann factor. With it, a table of
ion concentrations becomes a set of voltages, the starting point for the voltages that run nerves, muscles and
mitochondria.`,
  body: [
    {
      kind: 'text',
      md: `Imagine a membrane that lets only K⁺ through, with K⁺ concentrated inside. Potassium diffuses out, down its
gradient. Each K⁺ that leaves takes a positive charge with it and leaves an unpaired negative charge behind (the
cell's **anions**, negatively charged molecules such as proteins, are too big to follow). The inside turns negative, and that negative voltage starts pulling K⁺ back in.

The outward push of the concentration gradient and the inward pull of the voltage come into balance at one particular
voltage. At that voltage K⁺ still crosses both ways, but the flows cancel. From the previous topic, getting there
takes only a few thousand ions per µm², so the concentrations hardly change while it happens.`,
    },
    {
      kind: 'text',
      md: `**Deriving the balance.** In thermal equilibrium, the Boltzmann factor says the concentration of a particle
at two places differs by $e^{-\\Delta U / kT}$, where $\\Delta U$ is the difference in its energy between them. An ion
of valence $z$ has electrical energy $zeV$, so with $V_m = V_{\\text{in}} - V_{\\text{out}}$:

$$\\frac{c_{\\text{in}}}{c_{\\text{out}}} = e^{-zeV_m/kT}.$$

Take logarithms and solve for the voltage at which this ion is in equilibrium. That voltage is the ion's **Nernst
potential** (or equilibrium potential, or reversal potential), $E_{\\text{ion}}$:

$$E_{\\text{ion}} = \\frac{kT}{ze}\\,\\ln\\frac{c_{\\text{out}}}{c_{\\text{in}}}.$$

At 37 °C, $kT/e = 26.7$ mV. Switching to base-10 logarithms multiplies by $\\ln 10 = 2.303$:

$$E_{\\text{ion}} \\approx \\frac{61.5\\ \\text{mV}}{z}\\,\\log_{10}\\frac{c_{\\text{out}}}{c_{\\text{in}}} \\qquad (37\\ ^\\circ\\text{C}).$$

At 25 °C the factor is 59.2 mV. Chemists often write $RT/zF$ instead of $kT/ze$; it is the same ratio per mole.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Every tenfold concentration ratio is worth about 61.5 mV** for a monovalent ion at body temperature
(half that for Ca²⁺). The Nernst potential is the voltage at which that ion has no net tendency to cross: the
electrical energy difference, $zeE$, exactly cancels the concentration's $kT \\ln(c_{\\text{out}}/c_{\\text{in}})$.`,
    },
    {
      kind: 'text',
      md: `**Typical numbers for mammalian cells** such as ours (they vary between cell types, most of all for Cl⁻),
at 37 °C, in millimolar (mM, thousandths of a mole per litre):

| Ion | Inside (mM) | Outside (mM) | Ratio out/in | $E_{\\text{ion}}$ |
|---|---|---|---|---|
| K⁺ | 130 | 4.5 | 0.035 | −90 mV |
| Na⁺ | 15 | 140 | 9.3 | +60 mV |
| Cl⁻ | 7 | 116 | 17 | −75 mV |
| Ca²⁺ | 0.0001 | 1 | 10,000 | +123 mV |

Potassium pulls the membrane toward −90 mV, sodium toward +60 mV. For Cl⁻ the ratio favours the outside, but the
negative charge flips the sign, so its Nernst potential is negative. Calcium is kept 10,000 times more dilute inside
than out, so even divided by $z = 2$ its equilibrium voltage is large and positive.`,
    },
    { kind: 'sim', sim: 'membrane-voltage', caption: 'Set the inside and outside concentrations and the temperature, make the membrane permeable to one ion at a time, and watch the voltage settle at that ion\'s Nernst potential.' },
    {
      kind: 'text',
      md: `Real resting potentials, −60 to −70 mV in neurons, sit near $E_K$ but not on it, and far from $E_{Na}$. That
says a resting membrane is mainly permeable to K⁺ (lets it through) with a small leak of Na⁺, and the next topic makes that precise. When
a neuron fires (Level 7), sodium channels open and the voltage races up toward $E_{Na}$.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Three sign traps. The Nernst potential is **inside relative to outside**. The ratio is **outside over
inside**. And $z$ carries its sign, so for an anion such as Cl⁻ the voltage comes out with the opposite sign to a
cation with the same ratio.`,
    },
  ],
  worked: {
    problem: `A mammalian cell has 130 mM K⁺ inside and 4.5 mM outside. What is the potassium Nernst potential at
37 °C, inside relative to outside?`,
    steps: [
      'Ratio outside over inside: $4.5 / 130 \\approx 0.0346$.',
      '$\\log_{10} 0.0346 \\approx -1.461$.',
      'Multiply by $61.5\\ \\text{mV}/z$ with $z = +1$: $61.5 \\times (-1.461) \\approx -89.9$ mV.',
      'Check the sign: K⁺ is more concentrated inside, so it tends to leave, and only a negative inside can hold it back. Negative is right.',
    ],
    answer: `$E_K \\approx -90$ mV. A membrane permeable only to K⁺ would settle at −90 mV, inside negative.`,
  },
  problems: [
    {
      id: 'compute-e',
      make(rng) {
        const ion = rng.pick<IonCase>([
          { name: 'K⁺', z: 1, cIn: rng.pick([100, 120, 140, 150]), cOut: rng.pick([3, 4, 5, 10]) },
          { name: 'Na⁺', z: 1, cIn: rng.pick([5, 10, 12, 20]), cOut: rng.pick([130, 140, 145]) },
          { name: 'Cl⁻', z: -1, cIn: rng.pick([5, 10, 30]), cOut: rng.pick([100, 110, 120]) },
          { name: 'Ca²⁺', z: 2, cIn: rng.pick([0.0001, 0.0002]), cOut: rng.pick([1, 1.5, 2]) },
        ])
        const E = nernst37(ion.z, ion.cOut, ion.cIn)
        return {
          kind: 'numeric',
          prompt: `A cell holds ${ion.name} at ${ion.cIn} mM inside and ${ion.cOut} mM outside. What is its Nernst
potential at 37 °C, inside relative to outside, in mV? Use $E = (${fmt(DECADE_37)}\\ \\text{mV}/z)\\log_{10}(c_{\\text{out}}/c_{\\text{in}})$
and give the sign.`,
          answer: E,
          unit: 'mV',
          solution: `$z = ${ion.z}$. $\\log_{10}(${ion.cOut}/${ion.cIn}) = ${fmt(Math.log10(ion.cOut / ion.cIn))}$.
$E = (${fmt(DECADE_37)}/${ion.z}) \\times ${fmt(Math.log10(ion.cOut / ion.cIn))} \\approx$ ${num(E)} mV.`,
          hint: 'Mind the valence, including its sign.',
        }
      },
    },
    {
      id: 'ratio-from-e',
      make(rng) {
        const E = rng.pick([-100, -90, -80, -61.5, 30, 60])
        const ratio = 10 ** (E / DECADE_37)
        return {
          kind: 'numeric',
          prompt: `For a monovalent cation at 37 °C, what concentration ratio $c_{\\text{out}}/c_{\\text{in}}$ gives a
Nernst potential of ${E} mV (inside relative to outside)? Use ${fmt(DECADE_37)} mV per tenfold ratio.`,
          answer: ratio,
          solution: `$\\log_{10}(c_{\\text{out}}/c_{\\text{in}}) = E/${fmt(DECADE_37)} = ${E}/${fmt(DECADE_37)} = ${fmt(E / DECADE_37)}$, so the
ratio is $10^{${fmt(E / DECADE_37)}} \\approx$ ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'raise-outside-k',
      make(rng) {
        const cIn = rng.pick([120, 130, 140])
        const cOut1 = rng.pick([4, 5])
        const k = rng.pick([2, 4, 10])
        const cOut2 = cOut1 * k
        const E2 = nernst37(1, cOut2, cIn)
        return {
          kind: 'numeric',
          prompt: `A cell has ${cIn} mM K⁺ inside. The outside K⁺ is raised from ${cOut1} mM to ${cOut2} mM. What is the new potassium Nernst potential at 37 °C, inside relative to
outside, in mV? (${fmt(DECADE_37)} mV per tenfold ratio.)`,
          answer: E2,
          unit: 'mV',
          solution: `$E_K = ${fmt(DECADE_37)} \\log_{10}(${cOut2}/${cIn}) \\approx$ ${num(E2)} mV. It rose by
${fmt(DECADE_37)} × log₁₀(${k}) ≈ ${num(DECADE_37 * Math.log10(k))} mV from ${num(nernst37(1, cOut1, cIn))} mV, which depolarises a cell whose resting membrane is dominated by K⁺.`,
        }
      },
    },
    {
      id: 'temperature',
      make(rng) {
        const cIn = rng.pick([130, 140])
        const cOut = rng.pick([4, 5])
        const E25 = (DECADE_25 / 1) * Math.log10(cOut / cIn)
        return {
          kind: 'numeric',
          prompt: `A neuroscientist records from cells in a dish at 25 °C, with ${cIn} mM K⁺ inside and ${cOut} mM outside.
What is $E_K$ at this temperature, in mV? ($kT/e = ${fmt(thermalVoltage_mV(ROOM_TEMPERATURE))}$ mV at 25 °C, so the factor is
${fmt(DECADE_25)} mV per tenfold ratio.)`,
          answer: E25,
          unit: 'mV',
          solution: `$E_K = ${fmt(DECADE_25)} \\times \\log_{10}(${cOut}/${cIn}) \\approx$ ${num(E25)} mV, compared with
${num(nernst37(1, cOut, cIn))} mV at 37 °C. Cooler means a slightly smaller voltage for the same ratio.`,
        }
      },
    },
    {
      id: 'calcium-error',
      make() {
        return {
          kind: 'choice',
          prompt: `A student computes the calcium Nernst potential for 0.0001 mM inside and 1 mM outside at 37 °C as
$61.5 \\times \\log_{10}(10^4) = +246$ mV. What is wrong?`,
          options: [
            'Ca²⁺ has $z = 2$, so the factor is 61.5/2 = 30.8 mV per decade, giving about +123 mV.',
            'The ratio is upside down; it should be inside over outside, giving −246 mV.',
            'Nernst potentials cannot exceed about 100 mV, so the answer must be capped there.',
            'Calcium is bound to proteins, so the Nernst equation does not apply to it at all.',
          ],
          correct: 0,
          solution: `Each charge gains $zeV$, so a divalent ion balances the same concentration ratio at half the voltage:
$E_{Ca} = 30.8 \\times 4 \\approx +123$ mV. The ratio out/in was right.`,
        }
      },
    },
    {
      id: 'at-equilibrium',
      make() {
        return {
          kind: 'choice',
          prompt: 'A membrane permeable only to K⁺ sits exactly at $V_m = E_K$. What are K⁺ ions doing?',
          options: [
            'Crossing in both directions at equal rates, so there is no net flow.',
            'Not crossing at all, because the voltage blocks the channels.',
            'Flowing steadily outward, down their concentration gradient.',
            'Flowing steadily inward, pulled by the negative inside.',
          ],
          correct: 0,
          solution: `Equilibrium is a balance of flows, not an absence of them. Thermal motion keeps carrying ions both ways;
at $E_K$ the electrical and concentration effects cancel, so the two flows are equal.`,
        }
      },
    },
    {
      id: 'rank-potentials',
      make() {
        return {
          kind: 'order',
          prompt: `Using the typical mammalian concentrations (K⁺ 130 in / 4.5 out; Cl⁻ 7 in / 116 out; Na⁺ 15 in / 140 out;
Ca²⁺ 0.0001 in / 1 out, all mM), order the Nernst potentials from most negative to most positive.`,
          items: ['E_K (potassium)', 'E_Cl (chloride)', 'E_Na (sodium)', 'E_Ca (calcium)'],
          solution: `$E_K = 61.5\\log(4.5/130) \\approx -90$; $E_{Cl} = -61.5\\log(116/7) \\approx -75$; $E_{Na} = 61.5\\log(140/15) \\approx +60$;
$E_{Ca} = 30.8\\log(10^4) \\approx +123$ mV.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Byrne et al., Neuroscience Online (UTHealth / Stony Brook), "Membrane Transport", Table 2',
      url: 'https://neurotext.library.stonybrook.edu/C1/C1_5/C1_5.html',
      detail: 'Typical mammal: Na⁺ 15 in / 140 out; K⁺ 130 / 4.5; Ca²⁺ 0.0001 / 1; Cl⁻ 7 / 116 mM. Values vary between cell types and species.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the concentrations of different ions in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-concentrations-of-different-ions-in-cells/',
      detail: 'K⁺ 10-30 times higher inside than outside; Ca²⁺ gradient about 10,000-fold.',
    },
    {
      title: 'Wikipedia: Resting potential',
      url: 'https://en.wikipedia.org/wiki/Resting_potential',
      detail: 'Neurons −60 to −70 mV.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 17, Biological Electricity and the Hodgkin–Huxley Model (Nernst equation)' },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 4 (the Nernst relation) and Ch. 11, Machines in membranes' },
  ],
}
