import { fmt, num } from '../answers'
import { AVOGADRO, BODY_TEMPERATURE, ELEMENTARY_CHARGE, GAS_CONSTANT, ROOM_TEMPERATURE, kT_pNnm } from '../constants'
import type { Topic } from '../types'

/** The thermochemical kilocalorie, 4184 J exactly by definition. */
const KCAL = 4184

/** RT in kJ/mol at a temperature in kelvin. */
const RTkJ = (kelvin: number) => (GAS_CONSTANT * kelvin) / 1000

export const energyScales: Topic = {
  id: 'l0-energy-scales',
  level: 0,
  unit: 'energy',
  title: 'Energy scales: kT as the yardstick',
  summary: 'Thermal energy kT is the natural unit: weak bonds are a few kT, ATP about 20, covalent bonds over 100.',
  prereqs: ['l0-scales'],
  minutes: 15,
  why: `Biology works at the energy where heat matters. A bond that is a few times the thermal energy breaks and
re-forms all the time; one a hundred times larger essentially never breaks on its own. Measuring every energy in
units of thermal energy, kT, tells you at a glance which is which, and lets you move between the half-dozen
units that biologists, chemists and physicists all use.`,
  body: [
    {
      kind: 'text',
      md: `Some links between molecules break and re-form thousands of times a second; others last for years. What
decides which? The answer is a comparison between two energies: the energy of the link, and the energy of heat.

Every molecule in a cell is constantly being struck by its neighbours. The typical energy involved in
those collisions is of order $kT$: Boltzmann's constant $k = 1.381 \\times 10^{-23}$ J/K
times the absolute temperature $T$ in kelvin (degrees Celsius plus 273.15, counted from absolute zero, so body
temperature, 37 °C, is 310 K). The next lessons show exactly why kT is the right yardstick; here we get to know its
size.

Any energy you meet can then be asked one question: how many kT is it? A few kT and thermal motion overwhelms it.
Tens of kT and it holds against heat for a long time.`,
    },
    {
      kind: 'text',
      md: `The same energy appears in many units, depending on who is talking:

| Unit | kT at 37 °C (310 K) | kT at 25 °C (298 K) | Who uses it |
|---|---|---|---|
| joules per molecule | $4.28 \\times 10^{-21}$ J | $4.12 \\times 10^{-21}$ J | physicists |
| pN·nm per molecule | 4.28 | 4.12 | single-molecule mechanics |
| kJ/mol | 2.58 | 2.48 | biochemists |
| kcal/mol | 0.616 | 0.592 | older biochemistry, structural biology |
| meV per molecule | 26.7 | 25.7 | electron-transfer chemistry, light |

The conversions behind the table:

- **Per molecule to per mole:** a **mole** is a fixed, huge count, $N_A = 6.022 \\times 10^{23}$ (Avogadro's number),
  used by chemists because molecules are too many to count singly; the Counting lesson works with it. To go from per
  molecule to per mole, multiply by $N_A$. $k N_A = R = 8.314$ J/(mol·K), the gas constant, so
  "kT per molecule" becomes "RT per mole".
- **pN·nm:** a piconewton (pN) is $10^{-12}$ newtons, the scale of forces on single molecules.
  $1 \\text{ pN} \\times 1 \\text{ nm} = 10^{-12} \\times 10^{-9} = 10^{-21}$ J. Energy is force times
  distance, so kT ≈ 4 pN·nm says a force of 4 piconewtons acting over 1 nm does about one kT of work.
- **eV:** the energy one electron gains crossing 1 volt, $1.602 \\times 10^{-19}$ J, which is 96.5 kJ/mol.
- **kcal:** 1 kcal = 4.184 kJ exactly.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `At body temperature, **kT ≈ 4.3 pN·nm ≈ 2.6 kJ/mol ≈ 0.6 kcal/mol ≈ 0.027 eV.** At room temperature it is
about 4% smaller (4.1 pN·nm, 2.5 kJ/mol).`,
    },
    {
      kind: 'text',
      md: `Now the ladder of biological energies. Four of its rungs may be new:

- A **covalent bond** is the strong link that holds atoms together inside a molecule, made by sharing electrons
  (the Atoms and bonds lesson).
- A **hydrogen bond** is a much weaker attraction between a hydrogen atom on one molecule and an oxygen or nitrogen
  atom on another (the Weak bonds lesson).
- **ATP** is the small molecule cells use as an energy currency, like a charged battery. Snipping off its last
  phosphate group with a water molecule (**hydrolysis**) releases energy that pays for other work, and the cell then
  recharges it. "Standard conditions" means every ingredient at a fixed reference concentration; inside a cell the
  concentrations differ, and the Free energy lesson shows why that makes ATP worth more.
- A **photon** is a single packet of light energy (the Light lesson).

Each in kT at 37 °C:

| Energy | Value | In kT |
|---|---|---|
| Thermal energy | 2.6 kJ/mol | 1 |
| A hydrogen bond (depends strongly on its surroundings) | 6-30 kJ/mol | 2-12 |
| ATP hydrolysis, standard conditions | 28-34 kJ/mol | 11-13 |
| ATP hydrolysis inside a cell | 47 kJ/mol (*E. coli*) to 70 kJ/mol (muscle recovering from exercise) | 18-27 |
| A photon of green light (550 nm) | 2.25 eV, about 218 kJ/mol | about 84 |
| A carbon-carbon single bond | 347-377 kJ/mol | 135-146 |

Three regimes stand out. **Weak bonds, a few kT**, break and re-form constantly, which is why molecules in cells
stick to their partners only for a while and then let go. **Covalent bonds, over 100 kT**, hold the molecules'
skeletons together and are essentially never broken by heat; cells need **enzymes** (protein machines that speed up
particular chemical reactions) to rearrange them. **ATP, about 20 kT**, sits
in between: big enough to push a reaction decisively one way, small enough to be made and spent in small change.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Always check "per molecule" or "per mole". A hydrogen bond of 20 kJ/mol is $20000 / N_A = 3.3 \\times 10^{-20}$ J
per bond, about 33 pN·nm. Mixing the two is an error of $6 \\times 10^{23}$, which tends to be noticed, but mixing
kJ and kcal (a factor of 4.2) often is not.`,
    },
    {
      kind: 'text',
      md: `Later levels lean on this yardstick constantly. ATP's 20 kT is what molecular motors (proteins that walk
along filaments, one step per ATP) convert into work in Level 5. And DNA is two strands held to each other by weak
bonds, each strand a chain of covalent bonds: the gap between a few kT and a hundred kT is why the two strands can be
unzipped while each strand's backbone stays intact.`,
    },
  ],
  worked: {
    problem: `Inside a growing *E. coli* cell, hydrolysing one ATP releases a free energy (the usable energy, defined in
the Free energy lesson) of about 47 kJ/mol. Express this
per molecule in joules, in pN·nm, in kT at 37 °C and in eV.`,
    steps: [
      'Per molecule: $47{,}000 \\text{ J/mol} / 6.022 \\times 10^{23} \\text{ mol}^{-1} = 7.80 \\times 10^{-20}$ J.',
      'In pN·nm: divide by $10^{-21}$ J, giving 78 pN·nm.',
      'In kT: $78 / 4.28 \\approx 18$ kT. (Equivalently $47 / 2.58 \\approx 18$, staying per mole.)',
      'In eV: $7.80 \\times 10^{-20} / 1.602 \\times 10^{-19} \\approx 0.49$ eV.',
    ],
    answer: `About $7.8 \\times 10^{-20}$ J, 78 pN·nm, 18 kT or 0.49 eV: the same energy, four dialects. "About 20 kT"
is the number to remember.`,
  },
  problems: [
    {
      id: 'kj-to-kt',
      make(rng) {
        const [label, kelvin] = rng.pick([['37 °C', BODY_TEMPERATURE], ['25 °C', ROOM_TEMPERATURE]] as const)
        const energy = rng.pick([5, 12, 20, 30, 47, 60, 350])
        const rt = RTkJ(kelvin)
        const answer = energy / rt
        return {
          kind: 'numeric',
          prompt: `An interaction has an energy of ${energy} kJ/mol. How many kT is that at ${label}? Use $R = 8.314$ J/(mol·K).`,
          answer,
          unit: 'kT',
          solution: `$RT = 8.314 \\times ${kelvin} = ${fmt(rt * 1000)}$ J/mol $= ${fmt(rt)}$ kJ/mol. ${energy} / ${fmt(rt)} ≈ ${num(answer)} kT.`,
        }
      },
    },
    {
      id: 'kcal-to-kt',
      make(rng) {
        const kcal = rng.pick([1, 2, 5, 7.3, 10, 15])
        const kj = (kcal * KCAL) / 1000
        const answer = kj / 2.58
        return {
          kind: 'numeric',
          prompt: `A paper reports a binding energy of ${kcal} kcal/mol. Express it in kT at 37 °C (1 kcal = 4.184 kJ;
$RT = 2.58$ kJ/mol at 310 K).`,
          answer,
          unit: 'kT',
          solution: `${kcal} × 4.184 = ${fmt(kj)} kJ/mol; ÷ 2.58 ≈ ${num(answer)} kT.`,
        }
      },
    },
    {
      id: 'ev-to-kj',
      make(rng) {
        const ev = rng.pick([0.1, 0.25, 0.5, 1, 1.8, 2.5])
        const answer = (ev * ELEMENTARY_CHARGE * AVOGADRO) / 1000
        return {
          kind: 'numeric',
          prompt: `An electron transfer releases ${ev} eV per electron. What is that per mole of electrons, in kJ/mol?
(1 eV $= 1.602 \\times 10^{-19}$ J.)`,
          answer,
          unit: 'kJ/mol',
          solution: `${ev} × $1.602 \\times 10^{-19}$ J × $6.022 \\times 10^{23}$ /mol ≈ ${num(answer)} kJ/mol. (1 eV ≈ 96.5 kJ/mol.)`,
        }
      },
    },
    {
      id: 'kt-at-temperature',
      make(rng) {
        const celsius = rng.pick([0, 4, 20, 37, 42, 70, 95])
        const kelvin = celsius + 273.15
        const answer = kT_pNnm(kelvin)
        return {
          kind: 'numeric',
          prompt: `What is kT in pN·nm at ${celsius} °C? Use $k = 1.381 \\times 10^{-23}$ J/K and 1 pN·nm $= 10^{-21}$ J.`,
          answer,
          unit: 'pN·nm',
          solution: `$T = ${celsius} + 273.15 = ${fmt(kelvin, 5)}$ K. $kT = 1.381 \\times 10^{-23} \\times ${fmt(kelvin, 5)} = ${fmt(answer * 1e-21)}$ J $=$ ${num(answer)} pN·nm.`,
        }
      },
    },
    {
      id: 'energy-ladder',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these energies from smallest to largest (per molecule or per mole, at body temperature).',
          items: [
            'The thermal energy kT',
            'A typical hydrogen bond',
            'Hydrolysis of one ATP inside a cell',
            'A photon of green light',
            'A carbon-carbon covalent bond',
          ],
          solution: 'About 1 kT, 2-12 kT, about 20 kT, about 84 kT and about 140 kT.',
        }
      },
    },
    {
      id: 'force-from-energy',
      make(rng) {
        const kts = rng.pick([10, 15, 20, 25])
        const step = rng.pick([4, 8, 16, 36])
        const answer = (kts * kT_pNnm()) / step
        return {
          kind: 'numeric',
          prompt: `Suppose a molecular motor (a protein that walks along a filament) converts ${kts} kT of energy (at 37 °C, kT = 4.28 pN·nm) into work during each
step of ${step} nm. What is the largest constant force it could pull against, in pN?`,
          answer,
          unit: 'pN',
          solution: `Work = force × distance, so $F = E / d = ${kts} \\times 4.28 / ${step} \\approx$ ${num(answer)} pN.`,
          hint: 'Express the energy in pN·nm, then divide by the distance in nm.',
        }
      },
    },
    {
      id: 'why-weak',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is it useful that the hydrogen bonds holding molecular partners together are only a few kT each?',
          options: [
            'Thermal kicks can break them, so binding is reversible and partners can let go and be reused.',
            'Being weak, they cannot form at body temperature at all, so only covalent bonds hold partners.',
            'Their weakness means they store more energy than covalent bonds of the same length.',
            'Weak bonds are immune to thermal motion because they are smaller than kT.',
          ],
          correct: 0,
          solution: 'At 2-12 kT, individual hydrogen bonds break and re-form under thermal motion; many acting together can still hold firmly, yet the interaction can come apart. Covalent bonds, over 100 kT, would lock partners together permanently.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the energy of a hydrogen bond?"',
      url: 'https://book.bionumbers.org/what-is-the-energy-of-a-hydrogen-bond/',
      detail: 'Hydrogen bond 6-30 kJ/mol (≈ 2-12 kT), strongly context dependent (BNID 105374, 103914, 103913).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'Standard ΔG −28 to −34 kJ/mol (≈ 12 kT) depending on Mg²⁺; in vivo −47 kJ/mol (≈ 20 kT) in E. coli on glucose, ≈ −70 kJ/mol (≈ 30 kT) in recovering human muscle.',
    },
    {
      title: 'Wikipedia: Bond-dissociation energy',
      url: 'https://en.wikipedia.org/wiki/Bond-dissociation_energy',
      detail: 'Typical alkane C–C bond 347-377 kJ/mol at 298 K.',
    },
    {
      title: 'Wikipedia: Calorie',
      url: 'https://en.wikipedia.org/wiki/Calorie',
      detail: 'Thermochemical calorie defined as exactly 4.184 J.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the thermal energy scale and how is it relevant to biology?"',
      url: 'https://book.bionumbers.org/what-is-the-thermal-energy-scale-and-how-is-it-relevant-to-biology/',
      detail: 'kT as the reference energy scale; kT·ln 10 ≈ 6 kJ/mol.',
    },
    { title: 'CODATA constants via src/course/constants.ts', url: 'https://physics.nist.gov/cuu/Constants/', detail: 'k, N_A, e, h, c; kT values computed from these.' },
  ],
}
