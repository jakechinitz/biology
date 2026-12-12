import { fmt, num } from '../answers'
import { kT, WATER_VISCOSITY_37C } from '../constants'
import type { Topic } from '../types'

const KT37 = kT() // J, at 37 °C
const ETA = WATER_VISCOSITY_37C // Pa·s, water at 37 °C

export const stokesEinstein: Topic = {
  id: 'l0-stokes-einstein',
  level: 0,
  unit: 'motion',
  title: 'Friction and the Stokes–Einstein relation',
  summary: 'The drag that slows a molecule and the kicks that make it wander are one phenomenon: D = kT/γ.',
  prereqs: ['l0-diffusion', 'l0-energy-scales'],
  minutes: 18,
  why: `The diffusion coefficient looked like a number you simply measure. Einstein showed it is fixed by two things
you already know: the thermal energy kT and the friction the liquid exerts. That turns a protein's size into a
prediction of how fast it wanders, and it explains why big things move through a crowded cell far more sluggishly
than small ones.`,
  body: [
    {
      kind: 'text',
      md: `Drag a small object slowly through a liquid, like a spoon through honey, and the liquid pushes back. At the low speeds that matter in
cells, the resisting force is simply proportional to the speed:

$$F_{\\text{drag}} = \\gamma\\,v.$$

$\\gamma$ (gamma) is the **friction coefficient**, in kg/s (newtons per metre-per-second). For a sphere of radius
$r$, George Stokes worked out in 1851 that

$$\\gamma = 6\\pi\\eta r,$$

where $\\eta$ (eta) is the liquid's **viscosity**: how strongly it resists being sheared, in pascal-seconds (Pa·s).
Water is about 1.0 mPa·s at 20 °C, 0.89 mPa·s at 25 °C and about 0.69 mPa·s at body temperature (warm water is
runnier). Air is about fifty times less viscous than water.`,
    },
    {
      kind: 'text',
      md: `The forces involved are minute. Take **green fluorescent protein** (GFP), a jellyfish protein that glows
green when lit with blue or ultraviolet light. Biologists attach it to other proteins to watch them move inside
living cells, which is why its motion has been measured so carefully. GFP has an effective radius of about 2.8 nm.
Dragging it through 37 °C water at 1 µm/s takes

$$F = 6\\pi \\times (0.69 \\times 10^{-3}) \\times (2.82 \\times 10^{-9}) \\times (10^{-6}) \\approx 3.7 \\times 10^{-17}\\ \\text{N},$$

about $4 \\times 10^{-5}$ piconewtons. A motor protein pulls with a few piconewtons, so it could drag a protein like
this at many centimetres per second if drag were the only thing in its way.`,
    },
    {
      kind: 'text',
      md: `**Why friction sets diffusion.** The drag and the random kicks have the same cause: collisions with water
molecules. When the molecules hit the protein harder on one side, it is kicked; when it moves, it hits more of them
on the leading face, and that is drag. So the size of the jiggling and the size of the friction must be linked.

A rough picture shows how. After a kick, drag erases the protein's velocity: Newton's law $m\\,dv/dt = -\\gamma v$
gives an exponential decay over a **memory time** $\\tau = m/\\gamma$. During that time it moves roughly straight at
its thermal speed, with $m v^2 \\approx kT$ along one axis, so it takes a step of length about $v\\tau$ every $\\tau$.
A random walk with those steps has

$$D \\sim \\frac{(\\text{step})^2}{\\text{time per step}} = v^2 \\tau = \\frac{kT}{m}\\cdot\\frac{m}{\\gamma} = \\frac{kT}{\\gamma}.$$

The mass cancels. A careful calculation, done by Sutherland, Einstein and Smoluchowski between 1904 and 1906, gives
exactly this with no extra factor.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Einstein relation:** $D = kT/\\gamma$. For a sphere this is the **Stokes–Einstein relation**,

$$D = \\frac{kT}{6\\pi\\eta r}.$$

$D$ measures how much a particle fluctuates; $\\gamma$ measures how much energy it dissipates when pushed. That the two
are tied together is the first example of a **fluctuation–dissipation relation**. Hotter means faster; more viscous
or bigger means slower; the mass does not appear.`,
    },
    {
      kind: 'text',
      md: `**A test.** GFP's Stokes radius (the radius of the sphere that would feel the same drag) is 2.82 nm. At 25 °C ($kT = 4.12 \\times 10^{-21}$ J, $\\eta = 0.89$ mPa·s),
Stokes–Einstein predicts $D \\approx 87$ µm²/s, and the measured value in dilute solution is 87 µm²/s. Agreement
this exact is partly built in, because a Stokes radius is itself often inferred from how fast a molecule moves, but
the relation holds across a huge range of sizes. At 37 °C the same protein would have $D \\approx 117$ µm²/s.

The memory time is just as revealing. GFP has 238 amino acids, about 27 kDa or $4.5 \\times 10^{-23}$ kg. Its
friction coefficient in 37 °C water is $3.7 \\times 10^{-11}$ kg/s, so $\\tau = m/\\gamma \\approx 1$ picosecond
(a heuristic: on such short times the water's own inertia matters too, but the final $D = k_BT/\\gamma$ does not
depend on it),
and each straight stretch is about $10\\ \\text{m/s} \\times 1\\ \\text{ps} \\approx 0.01$ nm, a tenth of an ångström.
The random walk of a protein is made of steps far smaller than an atom.

Spheres in 37 °C water, from $D = kT/6\\pi\\eta r$:

| Radius | $D$ (µm²/s) |
|---|---|
| 0.5 nm | 660 |
| 2.8 nm (GFP) | 117 |
| 5 nm | 66 |
| 50 nm | 6.6 |
| 500 nm | 0.66 |

Because a protein's volume grows in proportion to its mass, its radius grows only as the cube root. A protein eight
times heavier is twice as wide and diffuses half as fast.`,
    },
    {
      kind: 'text',
      md: `**Inside a cell.** The cytoplasm, the fluid that fills a cell, is not water. GFP measured in the cytoplasm
of CHO cells (a cell line from Chinese hamster ovary, a workhorse of labs and of the drug industry) moves at about
27 µm²/s, as if the liquid were 3.2 times more viscous than water; in *E. coli* it manages
only about 6-7 µm²/s, some 12-14 times slower than in water. The slowdown also depends on what is moving: small
metabolites (small molecules such as sugars and amino acids) are slowed about 4-fold, typical proteins about 10-fold, and DNA tens to hundreds of times.

The reason is crowding. An *E. coli* cell holds roughly 300-400 g of macromolecules (large molecules: proteins,
RNA and DNA) per litre (estimates range from about 200 g/L upward). Between them is water of
nearly ordinary viscosity, which a small molecule slips through. A large object cannot fit through the gaps and has
to shoulder the crowd aside, so it feels a far thicker medium, the way a cat crosses a packed station faster than
a person with a suitcase.`,
    },
    {
      kind: 'media',
      id: 'goodsell-biosites-cytoplasm',
      caption: 'An illustration, drawn to scale from real data: a patch of cytoplasm in one of our cells, with protein filaments, ribosomes and other proteins packed close together. Imagine a small sugar slipping through the gaps, and then a large complex trying to push through.',
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `There is no single "viscosity of the cytoplasm". Quoting one number only makes sense for one size of
probe. Stokes–Einstein with water's viscosity gives the upper limit on $D$ inside a cell; the real value is lower,
and lower again for bigger objects.`,
    },
  ],
  worked: {
    problem: `Estimate the diffusion coefficient of a globular protein (one folded into a compact ball) of radius
2.5 nm in water at 37 °C, and then inside a mammalian cell (such as ours) where it behaves as if the cytoplasm were 3.2 times more viscous than water.`,
    steps: [
      'Thermal energy at 37 °C: $kT = 1.38 \\times 10^{-23} \\times 310 \\approx 4.28 \\times 10^{-21}$ J.',
      'Friction: $\\gamma = 6\\pi\\eta r = 6\\pi \\times (0.69 \\times 10^{-3}\\ \\text{Pa·s}) \\times (2.5 \\times 10^{-9}\\ \\text{m}) \\approx 3.25 \\times 10^{-11}$ kg/s.',
      '$D = kT/\\gamma = (4.28 \\times 10^{-21}) / (3.25 \\times 10^{-11}) \\approx 1.32 \\times 10^{-10}$ m²/s.',
      'Convert: 1 m² $= 10^{12}$ µm², so $D \\approx 132$ µm²/s in water.',
      'In the cell, divide by the effective viscosity ratio: $132 / 3.2 \\approx 41$ µm²/s.',
    ],
    answer: `About 130 µm²/s in water and about 40 µm²/s in the cytoplasm. Larger proteins and complexes would be
slowed by more than this factor.`,
  },
  problems: [
    {
      id: 'd-from-radius',
      make(rng) {
        const r = rng.pick([1, 1.5, 2, 3, 4, 6, 10])
        const D = (KT37 / (6 * Math.PI * ETA * r * 1e-9)) * 1e12
        return {
          kind: 'numeric',
          prompt: `Use the Stokes–Einstein relation to estimate the diffusion coefficient, in µm²/s, of a spherical
protein of radius ${r} nm in water at 37 °C. Take $kT = ${fmt(KT37)}$ J and $\\eta = 0.69$ mPa·s.`,
          answer: D,
          unit: 'µm²/s',
          solution: `$\\gamma = 6\\pi\\eta r = 6\\pi \\times 0.69 \\times 10^{-3} \\times ${r} \\times 10^{-9} = ${fmt(6 * Math.PI * ETA * r * 1e-9)}$ kg/s.
$D = kT/\\gamma = ${fmt(D * 1e-12)}$ m²/s $=$ ${num(D)} µm²/s.`,
          hint: 'Work in SI units, then multiply m²/s by $10^{12}$ to get µm²/s.',
        }
      },
    },
    {
      id: 'radius-from-d',
      make(rng) {
        const D = rng.pick([20, 40, 60, 90, 150, 300])
        const r = KT37 / (6 * Math.PI * ETA * D * 1e-12) * 1e9
        return {
          kind: 'numeric',
          prompt: `A protein's diffusion coefficient in dilute buffer (a weak salt solution, as used in labs) at 37 °C is measured as ${D} µm²/s. Treating it
as a sphere, what radius (its Stokes radius) does Stokes–Einstein imply, in nm? Take $kT = ${fmt(KT37)}$ J and
$\\eta = 0.69$ mPa·s.`,
          answer: r,
          unit: 'nm',
          solution: `$r = kT / (6\\pi\\eta D) = ${fmt(KT37)} / (6\\pi \\times 0.69 \\times 10^{-3} \\times ${D} \\times 10^{-12})
= ${fmt(r * 1e-9)}$ m $=$ ${num(r)} nm.`,
        }
      },
    },
    {
      id: 'mass-scaling',
      make(rng) {
        const D1 = rng.pick([40, 60, 90, 120])
        const k = rng.pick([2, 3, 4, 5])
        const massRatio = k ** 3
        return {
          kind: 'numeric',
          prompt: `A globular protein diffuses at ${D1} µm²/s. Another globular protein of the same density is
${massRatio} times heavier. Using Stokes–Einstein, what is its diffusion coefficient in µm²/s?`,
          answer: D1 / k,
          unit: 'µm²/s',
          solution: `Same density means volume $\\propto$ mass, so radius $\\propto$ mass$^{1/3}$: $${massRatio}^{1/3} = ${k}$.
$D \\propto 1/r$, so $D = ${D1}/${k} =$ ${num(D1 / k)} µm²/s.`,
          hint: 'How does radius scale with volume?',
        }
      },
    },
    {
      id: 'drag-force',
      make(rng) {
        const r = rng.pick([0.5, 1, 2])
        const v = rng.pick([10, 20, 50, 100])
        const F = 6 * Math.PI * ETA * r * 1e-6 * v * 1e-6 * 1e12
        return {
          kind: 'numeric',
          prompt: `What force, in piconewtons, is needed to drag a sphere of radius ${r} µm through water at 37 °C
($\\eta = 0.69$ mPa·s) at a steady ${v} µm/s?`,
          answer: F,
          unit: 'pN',
          solution: `$F = 6\\pi\\eta r v = 6\\pi \\times 0.69 \\times 10^{-3} \\times ${r} \\times 10^{-6} \\times ${v} \\times 10^{-6}
= ${fmt(F * 1e-12)}$ N $=$ ${num(F)} pN.`,
        }
      },
    },
    {
      id: 'effective-viscosity',
      make(rng) {
        const Dw = rng.pick([80, 90, 100, 120])
        const Dc = rng.pick([5, 8, 10, 15, 25, 30])
        return {
          kind: 'numeric',
          prompt: `A protein diffuses at ${Dw} µm²/s in water and ${Dc} µm²/s in the cytoplasm of a cell. If you
insist on describing the cytoplasm by a single viscosity, how many times more viscous than water would it have to be
for this protein?`,
          answer: Dw / Dc,
          unit: '×',
          solution: `$D \\propto 1/\\eta$ at fixed size, so the ratio is $${Dw}/${Dc} =$ ${num(Dw / Dc)}. A smaller molecule
in the same cell would give a smaller ratio, which is why one viscosity cannot describe the cytoplasm.`,
        }
      },
    },
    {
      id: 'mass-cancels',
      make() {
        return {
          kind: 'choice',
          prompt: `Two spheres of the same radius sit in the same water. One is made of a material twice as dense as
the other. How do their diffusion coefficients compare?`,
          options: [
            'They are equal: $D = kT/6\\pi\\eta r$ does not depend on mass.',
            'The lighter sphere diffuses twice as fast, because it is kicked around more easily.',
            'The lighter sphere diffuses $\\sqrt{2}$ times as fast, because its thermal speed is higher.',
            'The heavier sphere diffuses faster, because it keeps its momentum longer between kicks.',
          ],
          correct: 0,
          solution: `The lighter sphere moves faster between collisions ($v \\propto 1/\\sqrt{m}$) but forgets its
direction sooner ($\\tau = m/\\gamma$). In $D \\sim v^2\\tau = (kT/m)(m/\\gamma)$ the two effects cancel exactly.`,
        }
      },
    },
    {
      id: 'crowding',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is a large protein complex slowed far more by the cytoplasm, relative to water, than a small metabolite is?',
          options: [
            'Crowding: small molecules slip through the watery gaps between macromolecules, but large objects must push the crowd aside.',
            'The water inside cells is itself many times more viscous than ordinary water, and big objects feel more of it.',
            'Large molecules are heavier, and heavier molecules diffuse more slowly in proportion to their mass.',
            'The cytoplasm is colder than the surrounding fluid, which slows large molecules more.',
          ],
          correct: 0,
          solution: `The slowdown grows with size (about 4-fold for metabolites, 10-fold for proteins, more for DNA)
because the cell is packed with roughly 300-400 g/L of macromolecules. The liquid between them is close to ordinary water.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Macromolecular crowding"',
      url: 'https://en.wikipedia.org/wiki/Macromolecular_crowding',
      detail: 'E. coli cytoplasm about 300-400 mg/mL of macromolecules (Zimmerman & Trach 1991).',
    },
    {
      title: 'BioNumbers BNID 104396: Stokes radius of green fluorescent protein',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104396',
      detail: 'GFP Stokes radius 2.82 nm.',
    },
    {
      title: 'BioNumbers BNID 100301: GFP diffusion rate in water',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100301',
      detail: 'D = 87 µm²/s (Swaminathan et al. 1997).',
    },
    {
      title: 'BioNumbers BNID 101997: GFP diffusion coefficient in eukaryotic cytoplasm',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101997',
      detail: '27 µm²/s in CHO cell cytoplasm; about 12 times slower than water in E. coli DH5α, 6.0-6.7 µm²/s.',
    },
    {
      title: 'BioNumbers BNID 102561: relative viscosity of cytoplasm versus water',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=102561',
      detail: '3.2 ± 0.3 (GFP photobleaching recovery, CHO cells).',
    },
    {
      title: 'BioNumbers BNID 112266: diffusion coefficient of GFP',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112266',
      detail: 'Eukaryotic cytoplasm 24-27 µm²/s, prokaryotic 3-14 µm²/s; macromolecular crowding ~200-300 g/L in E. coli by this page; other estimates 300-400 g/L.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'Small metabolites ~4-fold slower in cytoplasm than water; proteins ~10-fold; DNA tens to hundreds of times.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is the \'average\' protein?"',
      url: 'https://book.bionumbers.org/how-big-is-the-average-protein/',
      detail: 'GFP 238 amino acids, about 27 kDa (average residue about 113 Da); radius scales as sequence length to the 1/3 power.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'Molecular motors exert about 5 pN.',
    },
    {
      title: 'Wikipedia: Green fluorescent protein',
      url: 'https://en.wikipedia.org/wiki/Green_fluorescent_protein',
      detail: 'From the jellyfish Aequorea victoria; excited by ultraviolet and blue light, emits green (peak 509 nm); fused to proteins to follow them in living cells.',
    },
    {
      title: 'Wikipedia: Chinese hamster ovary cell',
      url: 'https://en.wikipedia.org/wiki/Chinese_hamster_ovary_cell',
      detail: 'Immortalised cell line from Chinese hamster ovary; used widely in research and the most common mammalian host for producing protein drugs.',
    },
    {
      title: 'Wikipedia: Viscosity',
      url: 'https://en.wikipedia.org/wiki/Viscosity',
      detail: 'Water 1.0016 mPa·s at 20 °C, about 0.89 mPa·s at 25 °C; air about 50 times less viscous than water. 37 °C value from constants.ts.',
    },
    {
      title: 'Wikipedia: Einstein relation (kinetic theory)',
      url: 'https://en.wikipedia.org/wiki/Einstein_relation_(kinetic_theory)',
      detail: 'Sutherland, Einstein and Smoluchowski (1904-1906); an early fluctuation-dissipation relation.',
    },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 4, Random walks, friction and diffusion (Einstein relation)' },
  ],
}
