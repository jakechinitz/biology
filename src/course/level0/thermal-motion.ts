import { fmt, num } from '../answers'
import { AVOGADRO, BODY_TEMPERATURE, kT } from '../constants'
import type { Topic } from '../types'

/** One dalton in kilograms (1 g/mol divided by Avogadro's number). */
const DALTON = 1e-3 / AVOGADRO
const G = 9.81 // m/s², standard gravity

/** Root-mean-square speed in m/s of a particle of `daltons` at `kelvin`. */
const vrms = (daltons: number, kelvin = BODY_TEMPERATURE) => Math.sqrt((3 * kT(kelvin)) / (daltons * DALTON))

const MOLECULES = [
  { name: 'a water molecule', da: 18 },
  { name: 'a glucose molecule', da: 180 },
  { name: 'ATP', da: 507 },
  { name: 'a 30 kDa protein', da: 30000 },
  { name: 'a 55 kDa subunit of Rubisco (the enzyme plants use to capture CO₂)', da: 55000 },
  { name: 'an *E. coli* ribosome (2.5 MDa, million daltons)', da: 2.5e6 },
]

export const thermalMotion: Topic = {
  id: 'l0-thermal-motion',
  level: 0,
  unit: 'energy',
  title: 'Temperature is motion: equipartition and Brownian motion',
  summary: 'Every degree of freedom holds ½kT on average, so molecules move fast but are knocked off course a trillion times a second.',
  prereqs: ['l0-energy-scales'],
  minutes: 15,
  why: `Temperature is not a substance; it is the jiggling of molecules. Knowing how hard and how often molecules are
kicked explains why everything at the cell's scale is in restless random motion, why gravity is irrelevant there,
and why molecules find each other by diffusion. Brownian motion was also the experiment that finally proved atoms
are real.`,
  body: [
    {
      kind: 'text',
      md: `Put a drop of milk under a microscope and the tiny fat droplets in it never sit still. They jitter
endlessly, with nothing visible pushing them. Here is that jitter on film:`,
    },
    {
      kind: 'media',
      id: 'brownian-milk-graphite-de-podesta',
      caption: 'Real footage through a home microscope: fat droplets in milk and specks of graphite in water. Each speck is far larger than a molecule, yet it is shoved about because water molecules hit it unevenly from different sides. This lesson explains how hard and how often.',
    },
    {
      kind: 'text',
      md: `Heat is the random motion of molecules, and **temperature** measures how energetic that motion is. The
precise statement is the **equipartition theorem**: in thermal equilibrium, every way a molecule can store energy
that enters the energy as a square (a velocity component in $\\tfrac{1}{2}mv_x^2$, a spring stretch in
$\\tfrac{1}{2}\\kappa x^2$, with $\\kappa$ the spring's stiffness) holds, on average,

$$\\langle E \\rangle = \\tfrac{1}{2} kT$$

Each such way is a **degree of freedom**. Motion in three directions gives three, so the average kinetic energy of
moving around is $\\tfrac{3}{2}kT$, whatever the molecule.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The average kinetic energy does not depend on mass. A water molecule and a ribosome a hundred thousand
times heavier carry the same $\\tfrac{3}{2}kT$ of motion, so the heavy one moves more slowly, with speed falling
as $1/\\sqrt{m}$.`,
    },
    {
      kind: 'text',
      md: `Setting $\\tfrac{1}{2}m\\langle v^2 \\rangle = \\tfrac{3}{2}kT$ gives the root-mean-square speed:

$$v_{rms} = \\sqrt{\\frac{3kT}{m}}$$

At 37 °C, with one dalton $= 1.66 \\times 10^{-27}$ kg:

| Object | Mass | $v_{rms}$ |
|---|---|---|
| Water molecule | 18 Da | about 660 m/s |
| Glucose | 180 Da | about 210 m/s |
| Typical protein | 30 kDa | about 16 m/s |
| Ribosome | 2.5 MDa | about 1.8 m/s |
| *E. coli* cell | 1 pg | about 3.6 mm/s |

Water molecules move at hundreds of metres per second, and even a protein moves at tens of kilometres per hour.`,
    },
    {
      kind: 'text',
      md: `So why does a protein take seconds to cross a cell 20 µm wide? Because it never keeps going. It is packed
in water and struck from all sides, and its velocity is randomised in about a picosecond ($10^{-12}$ s, a figure
that follows from water's **viscosity**, its resistance to flowing, the property that makes honey thick; it is
derived in a later lesson; it is an order-of-magnitude estimate, since
the surrounding water also has to get moving, so the real velocity memory fades over one to a few picoseconds with a
long, weak tail). In that time the protein, moving at about 9 m/s along any one axis, travels about 0.01 nm, a tenth
of an ångström (1 Å $= 0.1$ nm), far smaller than an atom. Then it heads off in a new random direction. Fast motion with no memory
is a random walk, and that is what diffusion is.`,
    },
    {
      kind: 'text',
      md: `**Brownian motion** is this jiggling made visible. In 1827 the botanist Robert Brown watched tiny particles
from inside pollen grains dance ceaselessly in water, then saw the same dance in specks of glass and rock dust,
so it was not a sign of life. In 1905 Einstein explained it as the visible result of molecular kicks and predicted
that the mean-square displacement (the average of the squared distance a particle has strayed) should grow in
proportion to time, in a way that would reveal Avogadro's number.
Jean Perrin's measurements around 1908-1909 confirmed the prediction and ended the debate over whether atoms exist;
he received the 1926 Nobel Prize in Physics.`,
    },
    {
      kind: 'text',
      md: `**At the molecular scale, thermal kicks dominate.** Lifting a 30 kDa protein by 1 µm against gravity costs
$mgh \\approx 5 \\times 10^{-28}$ J, about $10^{-7}$ kT. Put the other way, one kT could lift the protein about 9
metres (ignoring buoyancy, which only lowers its effective weight). The same reasoning applied to air molecules gives
the height over which the atmosphere thins, about 10 km. For anything inside a cell, gravity is negligible; what
matters is how thermal energy compares with the bonds and forces holding things together.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Equipartition fails for motions whose quantum energy steps are large compared with kT. The stretching
vibrations of covalent bonds are like this: at body temperature they are "frozen out" and hold much less than
$\\tfrac{1}{2}kT$ each. Translation and rotation of molecules in water obey equipartition well.`,
    },
  ],
  worked: {
    problem: 'What is the root-mean-square speed of a glucose molecule (180 Da) at 37 °C?',
    steps: [
      'Mass: $180 \\times 1.661 \\times 10^{-27}$ kg $= 2.99 \\times 10^{-25}$ kg.',
      'Thermal energy: $3kT = 3 \\times 1.381 \\times 10^{-23} \\times 310 = 1.28 \\times 10^{-20}$ J.',
      '$v^2 = 3kT/m = 1.28 \\times 10^{-20} / 2.99 \\times 10^{-25} = 4.3 \\times 10^4$ m²/s².',
      '$v_{rms} = \\sqrt{4.3 \\times 10^4} \\approx 207$ m/s.',
    ],
    answer: `About 210 m/s, or roughly 750 km/h. Yet glucose spreads only by diffusion,
because its direction is scrambled by collisions far more often than once a picosecond.`,
  },
  problems: [
    {
      id: 'rms-speed',
      make(rng) {
        const mol = rng.pick(MOLECULES)
        const v = vrms(mol.da)
        return {
          kind: 'numeric',
          prompt: `What is the root-mean-square speed of ${mol.name} (${num(mol.da)} Da) at 37 °C (310 K)? Use $v_{rms} = \\sqrt{3kT/m}$,
$k = 1.381 \\times 10^{-23}$ J/K and 1 Da $= 1.661 \\times 10^{-27}$ kg.`,
          answer: v,
          unit: 'm/s',
          solution: `$m = ${fmt(mol.da)} \\times 1.661 \\times 10^{-27} = ${fmt(mol.da * DALTON)}$ kg. $v = \\sqrt{3 \\times ${fmt(kT())} / ${fmt(mol.da * DALTON)}} \\approx$ ${num(v)} m/s.`,
        }
      },
    },
    {
      id: 'speed-ratio',
      make(rng) {
        const [a, b] = rng.shuffle(MOLECULES).slice(0, 2).sort((x, y) => x.da - y.da)
        const ratio = Math.sqrt(b.da / a.da)
        return {
          kind: 'numeric',
          prompt: `At the same temperature, how many times faster (in root-mean-square speed) does ${a.name} (${num(a.da)} Da)
move than ${b.name} (${num(b.da)} Da)?`,
          answer: ratio,
          unit: '×',
          solution: `Equal average kinetic energy means $v \\propto 1/\\sqrt{m}$: $\\sqrt{${fmt(b.da)} / ${fmt(a.da)}} \\approx$ ${num(ratio)}.`,
          hint: 'Both carry 3/2 kT on average.',
        }
      },
    },
    {
      id: 'temperature-scaling',
      make(rng) {
        const [c1, c2] = rng.pick([[25, 37], [4, 37], [37, 95], [20, 70], [0, 100]] as const)
        const v1 = rng.pick([100, 200, 600, 650])
        const v2 = v1 * Math.sqrt((c2 + 273.15) / (c1 + 273.15))
        return {
          kind: 'numeric',
          prompt: `A molecule's root-mean-square speed is ${v1} m/s at ${c1} °C. What is it at ${c2} °C?`,
          answer: v2,
          unit: 'm/s',
          solution: `$v \\propto \\sqrt{T}$ with $T$ in kelvin: ${v1} × $\\sqrt{${fmt(c2 + 273.15, 5)} / ${fmt(c1 + 273.15, 5)}} \\approx$ ${num(v2, 4)} m/s.`,
          hint: 'Convert to kelvin before taking the ratio.',
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'degrees-of-freedom',
      make(rng) {
        const [desc, n] = rng.pick([
          ['moving in three directions (translation only)', 3],
          ['moving in three directions and tumbling about three axes', 6],
          ['confined to slide along a single filament without turning', 1],
          ['diffusing in a membrane (two directions) and spinning about one axis', 3],
        ] as const)
        const e = (n / 2) * (kT() / 1e-21)
        return {
          kind: 'numeric',
          prompt: `By equipartition, what is the average kinetic energy at 37 °C, in pN·nm, of a rigid molecule ${desc}?
(kT = 4.28 pN·nm.)`,
          answer: e,
          unit: 'pN·nm',
          solution: `${n} quadratic degree${n === 1 ? '' : 's'} of freedom × ½kT = ${n / 2} × 4.28 ≈ ${num(e)} pN·nm.`,
        }
      },
    },
    {
      id: 'gravity-height',
      make(rng) {
        const kDa = rng.pick([30, 500, 2500, 50000])
        const h = kT() / (kDa * 1000 * DALTON * G)
        return {
          kind: 'numeric',
          prompt: `How high, in metres, could one kT of energy (at 37 °C) lift a particle of mass ${num(kDa)} kDa against
gravity? Solve $mgh = kT$ with $g = 9.81$ m/s² and ignore buoyancy.`,
          answer: h,
          unit: 'm',
          solution: `$m = ${fmt(kDa * 1000)} \\times 1.661 \\times 10^{-27} = ${fmt(kDa * 1000 * DALTON)}$ kg. $h = kT/mg = ${fmt(kT())} / (${fmt(kDa * 1000 * DALTON)} \\times 9.81) \\approx$ ${num(h)} m.`,
        }
      },
    },
    {
      id: 'fast-but-slow',
      make() {
        return {
          kind: 'choice',
          prompt: 'A 30 kDa protein moves at about 16 m/s at body temperature, yet takes seconds to cross a 20 µm cell. Why?',
          options: [
            'Collisions with water randomise its direction about every picosecond, so it random-walks instead of travelling straight.',
            'Its 16 m/s is only reached at the cell surface, where the membrane accelerates it.',
            'Proteins in cells are held still, and only move when a motor protein carries them.',
            'Gravity pulls it to the bottom of the cell, so it has to climb back each time.',
          ],
          correct: 0,
          solution: 'Between direction changes it covers only about 0.01 nm. Progress then grows with the square root of time, as diffusion, not linearly.',
        }
      },
    },
    {
      id: 'brownian-history',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these events in the history of Brownian motion in order.',
          items: [
            'Robert Brown sees particles from pollen grains jiggling in water and the same motion in rock dust (1827)',
            'Einstein explains the motion as molecular kicks and predicts mean-square displacement grows with time (1905)',
            'Perrin measures the motion and confirms the prediction, settling that atoms exist (1908-1909)',
            'Perrin receives the Nobel Prize in Physics (1926)',
          ],
          solution: 'Observation (1827), theory (1905), measurement (1908-1909), recognition (1926).',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Equipartition theorem',
      url: 'https://en.wikipedia.org/wiki/Equipartition_theorem',
      detail: '½kT per quadratic degree of freedom; 3/2 kT average translational kinetic energy; breakdown when kT is much smaller than the level spacing ("frozen out").',
    },
    {
      title: 'Wikipedia: Brownian motion',
      url: 'https://en.wikipedia.org/wiki/Brownian_motion',
      detail: 'Brown 1827 (particles from Clarkia pollen; repeated with glass and rock dust); Einstein 1905 (mean-square displacement ∝ time, route to Avogadro’s number); Perrin 1908/1909 confirmation; Perrin Nobel Prize 1926.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the thermal energy scale and how is it relevant to biology?"',
      url: 'https://book.bionumbers.org/what-is-the-thermal-energy-scale-and-how-is-it-relevant-to-biology/',
      detail: 'Atmospheric scale height h = kT/mg ≈ 10 km.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is the average protein?"',
      url: 'https://book.bionumbers.org/how-big-is-the-average-protein/',
      detail: 'Typical protein ≈ 300 aa at ≈ 100 Da each (≈ 30 kDa), 3-6 nm across; Rubisco monomer 55 kDa; ATP 507 Da.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the molecular machines of the central dogma?"',
      url: 'https://book.bionumbers.org/how-big-are-the-molecular-machines-of-the-central-dogma/',
      detail: 'E. coli ribosome ≈ 2.5 MDa.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is an E. coli cell and what is its mass?"',
      url: 'https://book.bionumbers.org/how-big-is-an-e-coli-cell-and-what-is-its-mass/',
      detail: 'Cell mass ≈ 1 pg.',
    },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 3, The molecular dance (equipartition, thermal speeds)' },
  ],
}
