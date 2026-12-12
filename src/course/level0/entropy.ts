import { fmt, num } from '../answers'
import { GAS_CONSTANT } from '../constants'
import type { Topic } from '../types'

/** Exact binomial coefficient for small n. */
function choose(n: number, k: number): number {
  let result = 1
  for (let i = 1; i <= k; i++) result = (result * (n - k + i)) / i
  return Math.round(result)
}

export const entropy: Topic = {
  id: 'l0-entropy',
  level: 0,
  unit: 'energy',
  title: 'Entropy: counting the ways',
  summary: 'Entropy is the logarithm of the number of microscopic arrangements; the outcome with the most arrangements wins overwhelmingly.',
  prereqs: ['l0-boltzmann'],
  minutes: 18,
  why: `Energy alone does not decide what happens in a cell. Molecules spread out, mix, and explore every shape
available to them because there are vastly more ways to be spread out than gathered up. Entropy makes that
counting precise. It explains why dilution costs energy to reverse, why binding has a price, and, combined with
energy in the next lesson, which way every reaction runs.`,
  body: [
    {
      kind: 'text',
      md: `Drop a little dye into a glass of still water. It spreads until the whole glass is evenly tinted, and it
never gathers back into a drop, although no law of energy forbids that. Explaining why takes some counting.

Start by separating two descriptions of a system. A **microstate** is a complete specification: where every
molecule is and how it is moving. A **macrostate** is what we can actually observe: a pressure, a concentration, how
many molecules are in the left half of a box. Many microstates look identical from outside, and the number of them
behind a given macrostate is its **multiplicity**, $W$.`,
    },
    {
      kind: 'text',
      md: `Coins make this concrete. Toss 100 coins. "All heads" can happen exactly one way. "Fifty heads" can happen in

$$W = \\binom{100}{50} = \\frac{100!}{50!\\,50!} \\approx 1.0 \\times 10^{29}$$

ways. Each particular sequence is equally likely, yet you will see roughly half heads every time, because that
macrostate has $10^{29}$ times more sequences behind it. Thermal motion shuffles molecules among their microstates
without preference, so a physical system lands in the macrostate with the largest $W$, and with enormous molecule
numbers it does so with near certainty. That is the **second law of thermodynamics**, seen as counting.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Boltzmann's definition of entropy, carved on his tombstone in Vienna:

$$S = k \\ln W$$

The logarithm makes entropy add: two independent systems have $W_1 W_2$ joint arrangements, and
$\\ln(W_1 W_2) = \\ln W_1 + \\ln W_2$. Systems move toward higher $S$ because that is where almost all the
microstates are.`,
    },
    {
      kind: 'text',
      md: `**A gas doubling its volume.** Let $N$ molecules, initially confined to half a box, fill all of it. Each
molecule now has twice as many places to be, so the number of arrangements is multiplied by $2$ for each molecule,
$2^N$ in all:

$$\\Delta S = k \\ln 2^N = N k \\ln 2$$

For a mole that is $R \\ln 2 = 5.76$ J/K. Run it backwards and the probability that all $N$ molecules happen to
be in one half at once is $2^{-N}$: about 1 in 1000 for ten molecules, $8 \\times 10^{-31}$ for a hundred, and for
a mole a number with $1.8 \\times 10^{23}$ zeros after the decimal point. Nothing forbids it; it simply never
happens.`,
    },
    {
      kind: 'text',
      md: `**Mixing and dilution.** Put two different gases in the two halves of a box and remove the partition. Each
gas doubles its volume, so the entropy rises by $Nk \\ln 2$ for each, and they never spontaneously unmix. The same
counting applies to molecules dissolved in water: diluting a dissolved substance (a **solute**) by a factor $f$
gives each molecule $f$ times
the room, raising its entropy by $k \\ln f$. Multiplied by temperature, a tenfold dilution is worth
$kT \\ln 10 = 2.3$ kT per molecule, or 5.9 kJ/mol at 37 °C. That is exactly the "every 2.3 kT is a factor of ten"
rule from the Boltzmann lesson, now seen from the side of entropy.`,
    },
    {
      kind: 'text',
      md: `**Where the Boltzmann factor comes from.** Temperature is defined by how a system's entropy changes as it
gains energy: $1/T = \\partial S / \\partial E$. When a molecule takes energy $\\Delta E$ from the surrounding water,
the water's entropy falls by $\\Delta E / T$, so its number of arrangements is multiplied by
$e^{-\\Delta E/T k} = e^{-\\Delta E/kT}$. The Boltzmann factor is simply the shrinkage in the surroundings' options.
Energy and entropy are two sides of one count, which the next lesson combines into free energy.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Entropy is disorder" is a slogan, not a definition, and it misleads in water. Oil gathering into droplets
looks more ordered, yet it happens because it frees the surrounding water molecules to take many more arrangements
(the hydrophobic effect, a later lesson). Always ask what is being counted, and include the surroundings. A cell
builds order inside itself by exporting a larger amount of entropy, as heat, to its environment.`,
    },
  ],
  worked: {
    problem: `Suppose a drug binds to a protein and, in doing so, locks four flexible side chains (the small chemical
groups that stick out from each amino acid along a protein's chain) that could each previously sit in three
different positions into one position each. What is the entropy change of the side chains,
and what is $T\\Delta S$ at 37 °C in kT and kJ/mol?`,
    steps: [
      'Before binding: $W = 3^4 = 81$ arrangements. After: $W = 1$.',
      '$\\Delta S = k \\ln 1 - k \\ln 81 = -4.39\\,k$ per molecule.',
      '$T\\Delta S = -4.39$ kT, and with $RT = 2.58$ kJ/mol, $-4.39 \\times 2.58 = -11.3$ kJ/mol.',
    ],
    answer: `The side chains lose about 4.4 kT, or 11 kJ/mol, of entropy. Binding must make that up in energy, roughly
the worth of a hydrogen bond or two, before it gains anything. Flexibility has a price in binding, a theme Level 1
returns to.`,
  },
  problems: [
    {
      id: 'gas-expansion',
      make(rng) {
        const moles = rng.pick([0.5, 1, 2, 3])
        const factor = rng.pick([2, 3, 5, 10])
        const dS = moles * GAS_CONSTANT * Math.log(factor)
        return {
          kind: 'numeric',
          prompt: `${moles} mol of an ideal gas expands at constant temperature to ${factor} times its volume. What is its
entropy change, in J/K? Use $\\Delta S = nR \\ln(V_2/V_1)$ with $R = 8.314$ J/(mol·K).`,
          answer: dS,
          unit: 'J/K',
          solution: `$\\Delta S = ${moles} \\times 8.314 \\times \\ln ${factor} = ${moles} \\times 8.314 \\times ${fmt(Math.log(factor))} \\approx$ ${num(dS)} J/K.`,
        }
      },
    },
    {
      id: 'all-in-one-corner',
      make(rng) {
        const [label, shown, fraction] = rng.pick([['half', '1/2', 1 / 2], ['third', '1/3', 1 / 3], ['tenth', '1/10', 1 / 10]] as const)
        const n = rng.pick([5, 10, 20, 30])
        const p = fraction ** n
        return {
          kind: 'numeric',
          prompt: `${n} gas molecules move independently through a box. What is the probability that, at a given instant, all
of them are in one particular ${label} of the box?`,
          answer: p,
          solution: `Each molecule is in that region with probability ${shown}, independently: $(${shown})^{${n}} \\approx$ ${num(p)}.`,
        }
      },
    },
    {
      id: 'coin-entropy',
      make(rng) {
        const n = rng.pick([10, 20, 30])
        const heads = rng.int(1, n / 2)
        const w = choose(n, heads)
        const s = Math.log(w)
        return {
          kind: 'numeric',
          prompt: `A row of ${n} two-state molecules (think of coins) has exactly ${heads} in the "up" state. Counting the
arrangements $W = \\binom{${n}}{${heads}}$, what is the entropy $S/k = \\ln W$?`,
          answer: s,
          unit: 'k',
          solution: `$W = ${n}! / (${heads}!\\,${n - heads}!) = ${fmt(w, 6)}$, so $S/k = \\ln W \\approx$ ${num(s)}.`,
        }
      },
    },
    {
      id: 'dilution-energy',
      make(rng) {
        const factor = rng.pick([2, 10, 100, 1000])
        const tds = 2.58 * Math.log(factor)
        return {
          kind: 'numeric',
          prompt: `A solute is diluted ${factor}-fold. What is $T\\Delta S$ per mole of solute at 37 °C, in kJ/mol? Use
$T\\Delta S = RT \\ln f$ with $RT = 2.58$ kJ/mol.`,
          answer: tds,
          unit: 'kJ/mol',
          solution: `$2.58 \\times \\ln ${factor} = 2.58 \\times ${fmt(Math.log(factor))} \\approx$ ${num(tds)} kJ/mol.`,
        }
      },
    },
    {
      id: 'locking-cost',
      make(rng) {
        const chains = rng.pick([2, 3, 5, 8])
        const states = rng.pick([2, 3])
        const kts = chains * Math.log(states)
        return {
          kind: 'numeric',
          prompt: `On binding, ${chains} flexible bonds that could each take ${states} positions are frozen into one position each.
What is the entropy cost, $-T\\Delta S$, in units of kT?`,
          answer: kts,
          unit: 'kT',
          solution: `$W$ falls from $${states}^{${chains}} = ${states ** chains}$ to 1, so $-T\\Delta S = kT \\ln ${states ** chains} = ${chains} \\ln ${states} \\approx$ ${num(kts)} kT.`,
        }
      },
    },
    {
      id: 'why-spread',
      make() {
        return {
          kind: 'choice',
          prompt: 'A drop of dye spreads through a glass of water and never gathers back into a drop. What is the best explanation?',
          options: [
            'Spread-out arrangements outnumber gathered ones by an astronomical factor, and thermal motion samples them all.',
            'Dye molecules repel each other, so they push apart until they are evenly spaced.',
            'Gathering back is forbidden by energy conservation, since it would create energy.',
            'Water molecules carry the dye outward in a steady current until it reaches the walls.',
          ],
          correct: 0,
          solution: 'No force is needed. Each molecule has far more places to be when spread out; the gathered state is allowed but has a vanishingly small share of the microstates.',
        }
      },
    },
    {
      id: 'explain-boltzmann-link',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain how the Boltzmann factor $e^{-\\Delta E/kT}$ follows from counting the arrangements of the surroundings.',
          modelAnswer: `When a molecule takes energy $\\Delta E$ from the surrounding bath, the bath's entropy falls by
$\\Delta E/T$, because temperature measures how entropy changes with energy. Since $S = k \\ln W$, the bath's number of
arrangements is multiplied by $e^{-\\Delta E/kT}$. Every microstate of the whole system is equally likely, so the
higher-energy state of the molecule is less likely by exactly that factor.`,
          rubric: [
            'States that the energy is taken from the surroundings, lowering their entropy by ΔE/T',
            'Uses S = k ln W to turn that entropy loss into a multiplicative factor e^(−ΔE/kT) in arrangements',
            'Concludes that probability is proportional to the number of arrangements, giving the Boltzmann factor',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: "Wikipedia: Boltzmann's entropy formula",
      url: 'https://en.wikipedia.org/wiki/Boltzmann%27s_entropy_formula',
      detail: 'S = k ln W, W the number of microstates of a macrostate; formulated by Boltzmann 1872-1875, put in this form by Planck around 1900; on his grave in the Zentralfriedhof, Vienna.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 5, Mechanical and chemical equilibrium in the living cell; Ch. 6, Entropy rules!' },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 6, Entropy, temperature and free energy' },
    { title: 'Dill & Bromberg, Molecular Driving Forces, 2nd ed.', detail: 'Ch. 2, Extremum principles predict equilibria; Ch. 6, Entropy and the Boltzmann law' },
  ],
}
