import { fmt, num } from '../answers'
import { BODY_TEMPERATURE, GAS_CONSTANT, ROOM_TEMPERATURE } from '../constants'
import type { Topic } from '../types'

/** RT in kJ/mol at a temperature in kelvin. */
const RTkJ = (kelvin = BODY_TEMPERATURE) => (GAS_CONSTANT * kelvin) / 1000

export const boltzmann: Topic = {
  id: 'l0-boltzmann',
  level: 0,
  unit: 'energy',
  title: 'The Boltzmann factor: how likely is a higher-energy state?',
  summary: 'Probability falls as e^(−E/kT): a 1 kT gap is crossed constantly, a 20 kT gap essentially never.',
  prereqs: ['l0-thermal-motion', 'l0-exponentials'],
  minutes: 18,
  why: `A molecule jostled by heat does not sit in its lowest-energy state; it visits higher ones, less often the
higher they are. The Boltzmann factor says exactly how much less often, and it is the most important formula in
this level: it governs binding, folding, channel opening, reaction rates and the voltage across every membrane.`,
  body: [
    {
      kind: 'text',
      md: `Take a molecule with two possible states: a protein in two shapes, or an **ion channel** open or closed. (An
ion channel is a protein pore in a cell's membrane that, when open, lets **ions** through: atoms that carry an
electric charge because they have lost or gained electrons, such as sodium, Na⁺.) Call
them A and B, with B higher in energy by $\\Delta E$. Thermal kicks keep pushing the molecule back and forth. Watched
for long enough, what fraction of the time does it spend in each?

The answer, worked out by Boltzmann, is that the probability of a state falls exponentially with its energy:

$$P \\propto e^{-E/kT} \\qquad \\Longrightarrow \\qquad \\frac{P_B}{P_A} = e^{-\\Delta E / kT}$$

For a molecule whose "state" is really a family of many similar shapes, $\\Delta E$ is replaced by a free energy
$\\Delta G$; the next two lessons show why.

The quantity $e^{-\\Delta E/kT}$ is the **Boltzmann factor**. Only the ratio $\\Delta E/kT$ matters, which is why
kT is the natural unit of energy.`,
    },
    {
      kind: 'text',
      md: `You have already met one Boltzmann factor. Air molecules higher in the atmosphere have more gravitational
energy, $mgh$, and the air thins as $e^{-mgh/kT}$: by a factor of $e$ every $kT/mg \\approx 10$ km. Why exponential
in general? To climb to a higher state a molecule must borrow energy from its surroundings, and each extra slice of
energy borrowed cuts the number of ways the surroundings can be arranged by the same factor. Equal steps multiplying
by equal factors is exactly what an exponential is; the next lesson on entropy makes this precise.`,
    },
    {
      kind: 'text',
      md: `With only two states the probabilities must add to 1, which gives

$$P_B = \\frac{e^{-\\Delta E/kT}}{1 + e^{-\\Delta E/kT}} = \\frac{1}{1 + e^{\\Delta E/kT}}$$

Equal energies give 50:50; a gap of 1 kT gives 27% in the upper state. Here is how fast the factor falls:

| Gap $\\Delta E$ | $P_B/P_A$ | In words |
|---|---|---|
| 1 kT | 0.37 | flips back and forth constantly |
| 2.3 kT | 0.1 | one-tenth as likely |
| 5 kT | 0.0067 | about 1 in 150 |
| 10 kT | $4.5 \\times 10^{-5}$ | about 1 in 22,000 |
| 20 kT | $2.1 \\times 10^{-9}$ | about 1 in 500 million |
| 40 kT | $4.2 \\times 10^{-18}$ | never, in practice |`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Every 2.3 kT is a factor of 10.** At 37 °C that is $RT \\ln 10 \\approx 5.9$ kJ/mol. A single weak hydrogen
bond of about 6 kJ/mol therefore shifts a population ratio about tenfold; the 20 kT from one ATP shifts it about
$5 \\times 10^8$-fold.`,
    },
    { kind: 'sim', sim: 'boltzmann', caption: 'Set the energy gap and the temperature and watch the populations. Gaps of a few kT give lively traffic; at 20 kT the upper level is empty.' },
    {
      kind: 'text',
      md: `This is why **~1 kT gaps flip constantly while ~20 kT gaps essentially never do**. An *E. coli* cell holds about
3 million proteins. If each had a state 20 kT above its normal one, the number in that state at any moment would be
$3 \\times 10^6 \\times 2 \\times 10^{-9} \\approx 0.006$: across the whole cell, almost always none. The same
exponential also sets how often thermal kicks carry a molecule over an energy *barrier*, so a 20 kT barrier is
crossed roughly $5 \\times 10^8$ times less often than a negligible one. Level 1 turns that into reaction rates.`,
    },
    {
      kind: 'text',
      md: `Two refinements. Temperature enters only through $\\Delta E/kT$, so warming a system raises the population of
higher states, strongly so when the gap is many kT. And if the upper state can be realised in $g$ different ways (say
$g$ slightly different shapes of the same energy), each way gets its own Boltzmann factor, so
$P_B/P_A = g \\, e^{-\\Delta E/kT}$. Counting those ways is what entropy is about, which comes next.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Higher energy does not mean impossible; it means exponentially rarer. A state 3 kT up is visited 5% of the
time, which for a molecule that switches quickly means frequent visits. "Unfavourable" in biology almost always means
"rare", and rare events with big consequences, such as a channel flickering open, are built into how cells work.`,
    },
  ],
  worked: {
    problem: `A protein switches between two shapes. The "open" shape is 3 kJ/mol higher in energy than the "closed"
one. At 37 °C, what fraction of the time is it open?`,
    steps: [
      'Convert the gap to kT: $RT = 2.58$ kJ/mol at 310 K, so $\\Delta E/kT = 3 / 2.58 = 1.16$.',
      'Boltzmann factor: $e^{-1.16} = 0.31$, so open:closed is 0.31 : 1.',
      'Fraction open: $0.31 / (1 + 0.31) = 0.24$.',
    ],
    answer: `About 24% of the time. A gap of a little over 1 kT leaves the protein spending about a quarter of its time in
the higher state, switching back and forth continuously.`,
  },
  problems: [
    {
      id: 'ratio-from-kt',
      make(rng) {
        const gap = rng.pick([0.5, 1, 2, 3, 4.6, 7, 10, 15])
        const ratio = Math.exp(-gap)
        return {
          kind: 'numeric',
          prompt: `State B lies ${gap} kT above state A. At equilibrium, what is the ratio of the probabilities $P_B/P_A$?`,
          answer: ratio,
          solution: `$P_B/P_A = e^{-${gap}} \\approx$ ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'fraction-upper',
      make(rng) {
        const kj = rng.pick([1, 2.5, 4, 6, 8, 12])
        const x = kj / 2.58
        const p = 1 / (1 + Math.exp(x))
        return {
          kind: 'numeric',
          prompt: `An ion channel (a membrane pore that lets charged atoms through) has an open state ${kj} kJ/mol higher in energy than its closed state. At 37 °C ($RT = 2.58$
kJ/mol), what percentage of the time is it open, treating it as a two-state system?`,
          answer: 100 * p,
          unit: '%',
          solution: `$\\Delta E/kT = ${kj} / 2.58 = ${fmt(x)}$. $P_{open} = 1/(1 + e^{${fmt(x)}}) \\approx$ ${num(100 * p)}%.`,
        }
      },
    },
    {
      id: 'gap-from-ratio',
      make(rng) {
        const ratio = rng.pick([0.5, 0.2, 0.1, 0.01, 0.001, 1e-6])
        const gap = -Math.log(ratio)
        return {
          kind: 'numeric',
          prompt: `A molecule is found in its upper state ${num(ratio)} times as often as in its lower state. How large is the
energy gap, in units of kT?`,
          answer: gap,
          unit: 'kT',
          solution: `$\\Delta E/kT = -\\ln(${fmt(ratio)}) \\approx$ ${num(gap)}. (Check: each factor of 10 is 2.3 kT.)`,
          hint: 'Take the natural log of the ratio.',
        }
      },
    },
    {
      id: 'warming',
      make(rng) {
        const kj = rng.pick([10, 20, 30, 50])
        const r25 = Math.exp(-kj / RTkJ(ROOM_TEMPERATURE))
        const r37 = Math.exp(-kj / RTkJ(BODY_TEMPERATURE))
        const factor = r37 / r25
        return {
          kind: 'numeric',
          prompt: `A state lies ${kj} kJ/mol above the ground state. By what factor does its relative population grow when the
temperature rises from 25 °C (298 K) to 37 °C (310 K)? Use $R = 8.314$ J/(mol·K).`,
          answer: factor,
          unit: '×',
          solution: `At 298 K: $e^{-${kj * 1000}/(8.314 \\times 298.15)} = ${fmt(r25)}$. At 310 K: $e^{-${kj * 1000}/(8.314 \\times 310.15)} = ${fmt(r37)}$.
Ratio ≈ ${num(factor)}. Bigger gaps are more sensitive to temperature.`,
          tolerance: 0.1,
        }
      },
    },
    {
      id: 'cell-wide-count',
      make(rng) {
        const n = rng.pick([1e4, 1e5, 3e6])
        const gap = rng.pick([5, 8, 10, 12, 15])
        const count = n * Math.exp(-gap)
        return {
          kind: 'numeric',
          prompt: `A cell contains ${num(n)} copies of a protein, each of which has a rare shape ${gap} kT above its normal one. On
average, how many copies are in the rare shape at any moment? (Use $N e^{-\\Delta E/kT}$, since the rare state is
sparsely occupied.)`,
          answer: count,
          unit: 'molecules',
          solution: `$${fmt(n)} \\times e^{-${gap}} = ${fmt(n)} \\times ${fmt(Math.exp(-gap))} \\approx$ ${num(count)}.`,
        }
      },
    },
    {
      id: 'which-frozen',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which energy gap leaves the upper state essentially never occupied in a single molecule at body temperature?',
          options: [
            '50 kJ/mol, about 20 kT: the Boltzmann factor is about $10^{-9}$.',
            '2.6 kJ/mol, about 1 kT: the Boltzmann factor is about $10^{-9}$.',
            '6 kJ/mol, about 2.3 kT: any gap larger than kT is never crossed.',
            '12 kJ/mol, about 5 kT: the upper state is visited about half the time.',
          ],
          correct: 0,
          solution: '$e^{-20} \\approx 2 \\times 10^{-9}$. A 1 kT gap gives 0.37, 2.3 kT gives 0.1, and 5 kT about 0.007: rare, but visited often by a fast-flipping molecule.',
        }
      },
    },
    {
      id: 'degenerate-upper',
      make(rng) {
        const g = rng.pick([2, 5, 10, 100])
        const gap = rng.pick([1, 2, 3, 5])
        const ratio = g * Math.exp(-gap)
        const p = ratio / (1 + ratio)
        return {
          kind: 'numeric',
          prompt: `A molecule has one lower state and ${g} distinct upper states, each ${gap} kT higher. What fraction of the time
is it in one of the upper states?`,
          answer: p,
          solution: `Upper : lower $= ${g} e^{-${gap}} = ${fmt(ratio)}$ : 1, so $P_{upper} = ${fmt(ratio)} / (1 + ${fmt(ratio)}) \\approx$ ${num(p)}.`,
          hint: 'Each upper state gets its own Boltzmann factor.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the thermal energy scale and how is it relevant to biology?"',
      url: 'https://book.bionumbers.org/what-is-the-thermal-energy-scale-and-how-is-it-relevant-to-biology/',
      detail: 'Atmospheric density falls by a factor of e over kT/mg ≈ 10 km; kT·ln 10 ≈ 6 kJ/mol per factor of ten.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the energy of a hydrogen bond?"',
      url: 'https://book.bionumbers.org/what-is-the-energy-of-a-hydrogen-bond/',
      detail: 'ΔE ≈ 6 kJ/mol (≈ 2.3 kT) gives a roughly tenfold probability difference.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many proteins are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-proteins-are-in-a-cell/',
      detail: 'E. coli ≈ 3 × 10⁶ proteins per µm³.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 6, Entropy rules! (Boltzmann distribution, two-state systems)' },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 6, Entropy, temperature and free energy (Boltzmann distribution)' },
  ],
}
