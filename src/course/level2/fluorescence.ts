import { fmt as fmtPlain, num as numPlain } from '../answers'
import { AVOGADRO, ELEMENTARY_CHARGE, PLANCK, SPEED_OF_LIGHT, kT } from '../constants'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')

/** Photon energy in joules for a wavelength in nm. */
const photonJ = (nm: number) => (PLANCK * SPEED_OF_LIGHT) / (nm * 1e-9)
/** Absorption cross-section in cm² from a molar extinction coefficient in M⁻¹ cm⁻¹: σ = 1000 ln10 ε / N_A. */
const crossSection = (epsilon: number) => (1000 * Math.LN10 * epsilon) / AVOGADRO
/** Fraction of an isotropic emitter's light inside a cone of half-angle α: (1 − cos α)/2. */
const collected = (NA: number, n: number) => (1 - Math.cos(Math.asin(NA / n))) / 2

/** Fluorophores with sourced spectra (FPbase for the proteins; Wikipedia, "Fluorescein", in water). */
const DYES = [
  { name: 'EGFP', ex: 488, em: 507, epsilon: 55900, qy: 0.6, tau: 2.6 },
  { name: 'mCherry', ex: 587, em: 610, epsilon: 72000, qy: 0.22, tau: 1.4 },
  { name: 'EYFP', ex: 513, em: 527, epsilon: 67000, qy: 0.67, tau: undefined },
  { name: 'ECFP', ex: 434, em: 477, epsilon: 32500, qy: 0.4, tau: undefined },
]

export const fluorescence: Topic = {
  id: 'l2-fluorescence',
  level: 2,
  unit: 'fluorescence',
  title: 'Fluorescence',
  summary: 'A molecule absorbs a photon, loses a little energy in picoseconds, and re-emits a redder photon nanoseconds later; filters keep only that glow, so labelled molecules shine on black.',
  prereqs: ['l0-light', 'l0-energy-scales'],
  minutes: 18,
  why: `An ordinary microscope shows where matter is; fluorescence shows where one particular kind of molecule is. Because the
emitted light has a different colour from the light that excites it, a filter can remove everything else and leave
labelled molecules glowing against black. Nearly all of modern cell biology's images, and every method in the rest of
this unit, are built on that one trick and limited by its photon budget.`,
  body: [
    {
      kind: 'text',
      md: `Shine an ultraviolet "black light" on a highlighter pen, or on a glass of tonic water, and they glow: the
highlighter a vivid yellow-green, the tonic a ghostly blue. The lamp itself looks dim violet, yet the glow is a
different colour from the light going in. That is **fluorescence**: a molecule soaks up a photon of one colour and
shortly afterwards gives out a photon of a redder colour. A molecule that does this is a **fluorophore**; small
synthetic ones are called **dyes**.

The electrons in a molecule can only hold certain energies, like rungs on a ladder; each arrangement is an
**electronic state**. A molecule can absorb a photon only if the photon's energy matches a jump between two of these
states. For the dyes and proteins used in microscopy the jump is from the lowest rung, the **ground state** $S_0$, to the
first **excited** state $S_1$ (the S stands for "singlet", a detail about the electrons' spins that matters below), worth
about 2 to 3 eV: blue or green light, roughly 75 to 110 $k_BT$ (Level 0). Absorption itself is over in
**femtoseconds** ($10^{-15}$ s), far too fast for the atoms to move.`,
    },
    {
      kind: 'text',
      md: `The molecule usually lands in a vibrationally excited version of $S_1$: its atoms are left jiggling, with its
bonds stretched, because the electrons rearranged faster than the atoms' heavy nuclei could follow. Within **picoseconds** ($10^{-12}$ s) collisions
with water carry that vibrational energy away as heat, leaving the molecule at the bottom of $S_1$. There it waits,
typically for **nanoseconds**, before dropping back to $S_0$ and emitting a photon.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Because some energy is lost as heat before emission, the emitted photon has less energy, so a longer
wavelength, than the absorbed one. This red shift is the **Stokes shift**: about 20 nm for fluorescein, 19 nm for EGFP
(488 nm in, 507 nm out), over 100 nm for some dyes. (Fluorescein is a classic yellow-green dye; EGFP is a glowing
protein from a jellyfish, the subject of the next topic.) It is what lets a filter separate the glow from the light that
caused it.`,
    },
    {
      kind: 'text',
      md: `These steps are drawn as a **Jablonski diagram**: energy levels stacked vertically, straight arrows for
photons, wavy arrows for energy lost as heat. It also shows the other ways out of $S_1$:

- **Internal conversion:** the molecule drops to $S_0$ without a photon, its energy turned to heat.
- **Intersystem crossing:** an electron flips its **spin** (a built-in property of an electron, like a tiny magnet that
  can point up or down) and the molecule enters a **triplet** state $T_1$. Returning from
  there is "forbidden" and slow, microseconds to a second (that slow glow is **phosphorescence**). A molecule stuck in
  a triplet state is dark, and it is chemically reactive.`,
    },
    {
      kind: 'text',
      md: `The excited state decays like radioactive atoms: each excited molecule has the same small chance per instant of
emptying, whatever its history, so the chance a molecule is still excited after time $t$ is $e^{-t/\\tau}$. The
**fluorescence lifetime** $\\tau$ is 0.5 to 20 ns for common fluorophores: 2.6 ns for EGFP, 1.4 ns for mCherry (a red
glowing protein engineered from one found in *Discosoma*, a coral-like reef animal). The **quantum yield** $\\Phi$ is the fraction of excited molecules
that leave by emitting a photon, $\\Phi = k_f / \\sum k_i$, the emission rate over the total rate of all exits. It runs from
below 0.05 to nearly 1: 0.60 for EGFP, 0.22 for mCherry.`,
    },
    {
      kind: 'text',
      md: `How strongly a molecule absorbs is given by its molar **extinction coefficient** $\\varepsilon$, in
M⁻¹ cm⁻¹. It comes from the **Beer-Lambert law**: shine light through a solution and the fraction transmitted falls
by a factor of 10 for every $1/\\varepsilon$ of (concentration in M) × (path length in cm), where 1 M, one **molar**,
is a mole of molecules per litre. Converted to a single molecule, it is an effective target area, the
**absorption cross-section** $\\sigma = 1000 \\ln 10\\,\\varepsilon / N_A \\approx 3.8 \\times 10^{-21}\\,\\varepsilon$ cm².
For EGFP ($\\varepsilon = 55{,}900$) that is $2.1 \\times 10^{-16}$ cm², about 2 Å² (an ångström, Å, is
$10^{-10}$ m, a tenth of a nanometre, about the size of an atom). A fluorophore's practical
**brightness** is $\\varepsilon \\times \\Phi$: absorb well and emit efficiently.

ECFP and EYFP are cyan and yellow variants of the jellyfish protein. The **excitation peak** is the colour absorbed
best; the **emission peak** is the colour given out most.

| Fluorophore | Excitation peak | Emission peak | $\\varepsilon$ (M⁻¹ cm⁻¹) | $\\Phi$ | Brightness $\\varepsilon\\Phi$ |
|---|---|---|---|---|---|
| ECFP | 434 nm | 477 nm | 32,500 | 0.40 | 13,000 |
| EGFP | 488 nm | 507 nm | 55,900 | 0.60 | 33,500 |
| EYFP | 513 nm | 527 nm | 67,000 | 0.67 | 44,900 |
| mCherry | 587 nm | 610 nm | 72,000 | 0.22 | 15,800 |`,
    },
    {
      kind: 'text',
      md: `Two limits follow. First, a molecule cannot emit faster than it can empty its excited state: at most about
$\\Phi/\\tau$ photons per second, a few hundred million for EGFP. Second, it cannot do so forever.

Each cycle carries a
small chance of an irreversible reaction, often through the triplet state reacting with oxygen, after which the molecule
is permanently dark. This is **photobleaching**, the same fading that bleaches curtains in a sunny window. The reaction
also makes **reactive oxygen**, forms of oxygen that attack nearby molecules, so it harms the cell too
(**phototoxicity**).`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `A fluorophore's lifetime **photon budget**: roughly $10^4$ to $10^5$ photons for GFP, $10^5$ to $10^6$ for a
typical organic (carbon-based, synthetic) dye, about $3 \\times 10^4$ excitation cycles for fluorescein (FITC, the
form of fluorescein used to label proteins). Spend them fast or slowly, but
you spend them once.`,
    },
    {
      kind: 'text',
      md: `Only some of those photons are caught. A molecule emits in all directions, and a microscope's **objective**,
the lens nearest the specimen, collects a cone of half-angle $\\alpha$ (the angle from the cone's centre line to its
edge), a fraction $(1 - \\cos\\alpha)/2$ of all directions.

Lenses are rated by their **numerical aperture**,
$\\text{NA} = n\\sin\\alpha$, where $n$ is the refractive index (how much the material slows light) of what fills the
gap between specimen and lens. The best objectives are bathed in **immersion oil**, $n = 1.515$, and reach NA 1.4,
so $\\sin\\alpha = 1.4/1.515$ and the fraction is about 31%. No single lens can catch more than half. Filters and detectors lose more.`,
    },
    {
      kind: 'text',
      md: `A fluorescence microscope is built around the Stokes shift. In the usual **epi-illumination** layout ("epi"
meaning from above), the excitation light comes down through the objective itself:

1. An **excitation filter** passes only a band the fluorophore absorbs (around 488 nm for EGFP).
2. A **dichroic mirror** reflects that band down into the objective but transmits longer wavelengths.
3. Emitted light travels back up through the same objective, passes the dichroic, and an **emission filter** removes any
   remaining excitation light before the camera.

A **dichroic** ("two-coloured") mirror is a glass plate coated so that it reflects some colours and lets others
through. What reaches the camera is light from **labelled** molecules only (molecules carrying a fluorophore as a
tag), on a nearly black background.

That is why a single fluorescent molecule can be seen at all. Because light is a wave, no lens can focus it to a spot
smaller than about 200 nm (the **diffraction limit**, covered in the light-microscopy unit), so each glowing molecule,
50 times smaller than that, appears as a soft spot of light about 200 nm across, alone in the dark: a star in a night
sky, too small to see its shape but easy to see that it is there.`,
    },
    {
      kind: 'media',
      id: 'kinesin-gfp-tirf',
      caption: 'Real fluorescence footage. Each moving dot is a single motor protein carrying a glowing GFP tag, walking along a track; everything unlabelled is black. Notice that every dot is the same soft size, far bigger than the molecule itself.',
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Out-of-focus light is still there. A **widefield** fluorescence microscope (one that floods the whole field
of view with light at once) excites the whole depth of the specimen, and the glow from above and below the **focal
plane** (the one layer of the specimen that is in sharp focus) adds haze, which becomes a real problem in specimens more
than a few micrometres thick. Optical sectioning, two topics on, removes it.`,
    },
    {
      kind: 'text',
      md: `Next comes the label that changed biology: a protein that makes its own fluorophore, so a cell can be made to
tag any of its proteins by editing its genes. Later topics use the same physics to measure distances between
molecules (FRET) and to watch **neurons** (nerve cells) fire.`,
    },
  ],
  worked: {
    problem: `EGFP is excited at 488 nm and emits at 507 nm, with lifetime 2.6 ns and quantum yield 0.60. (a) How much energy,
in $k_BT$ at 37 °C, is lost as heat per cycle? (b) What is the fastest it could possibly emit? (c) If it emits $10^5$ photons
before bleaching and an NA 1.4 oil objective ($n = 1.515$) collects them, how many reach the objective?`,
    steps: [
      'Photon energies: $E = hc/\\lambda$ gives 2.541 eV at 488 nm and 2.445 eV at 507 nm. The difference is 0.095 eV.',
      'In $k_BT$ ($k_BT = 0.0267$ eV at 37 °C): $0.095/0.0267 \\approx 3.6\\,k_BT$, a small fraction of the photon\'s roughly 95 $k_BT$.',
      'Fastest emission: the excited state empties at about $1/\\tau = 1/(2.6 \\times 10^{-9}\\ \\text{s}) = 3.8 \\times 10^8$ per second, of which a fraction 0.60 emit: about $2.3 \\times 10^8$ photons/s.',
      'Collection: $\\sin\\alpha = 1.4/1.515 = 0.924$, $\\cos\\alpha = 0.382$, fraction $= (1 - 0.382)/2 = 0.309$.',
      'Photons reaching the objective: $10^5 \\times 0.309 \\approx 3.1 \\times 10^4$.',
    ],
    answer: `About 3.6 $k_BT$ is lost per cycle; at most about $2.3 \\times 10^8$ photons per second; about 31,000 photons
reach the objective over the molecule's whole life. Driven at its maximum rate it would bleach in under a millisecond,
which is why real imaging uses far gentler light.`,
  },
  problems: [
    {
      id: 'stokes-energy',
      make(rng) {
        const dye = rng.pick([
          ...DYES.map((d) => ({ name: d.name, ex: d.ex, em: d.em })),
          { name: 'fluorescein in water', ex: 494, em: 512 },
        ])
        const answer = (photonJ(dye.ex) - photonJ(dye.em)) / kT()
        return {
          kind: 'numeric',
          prompt: `${dye.name} absorbs best at ${dye.ex} nm and emits best at ${dye.em} nm. How much energy is lost as heat per cycle,
in units of $k_BT$ at 37 °C?`,
          answer,
          unit: 'kT',
          tolerance: 0.1,
          solution: `$E = hc/\\lambda$: ${num(photonJ(dye.ex) / ELEMENTARY_CHARGE, 4)} eV in, ${num(
            photonJ(dye.em) / ELEMENTARY_CHARGE,
            4,
          )} eV out. The difference, ${num((photonJ(dye.ex) - photonJ(dye.em)) / ELEMENTARY_CHARGE)} eV, divided by
$k_BT = 0.0267$ eV is ${num(answer)} $k_BT$.`,
          hint: 'Find each photon\'s energy, subtract, divide by $k_BT = 4.28 \\times 10^{-21}$ J.',
        }
      },
    },
    {
      id: 'collection',
      make(rng) {
        const { NA, n, label } = rng.pick([
          { NA: 0.25, n: 1.0, label: 'a 10× NA 0.25 dry objective' },
          { NA: 0.75, n: 1.0, label: 'a 20× NA 0.75 dry objective' },
          { NA: 0.95, n: 1.0, label: 'an NA 0.95 dry objective' },
          { NA: 1.2, n: 1.333, label: 'an NA 1.2 water objective' },
          { NA: 1.4, n: 1.515, label: 'an NA 1.4 oil objective' },
        ])
        const answer = collected(NA, n) * 100
        const alpha = (Math.asin(NA / n) * 180) / Math.PI
        return {
          kind: 'numeric',
          prompt: `What percentage of the photons emitted by a fluorophore (radiating equally in all directions) enters ${label}
(immersion index ${n})? Use the fraction $(1 - \\cos\\alpha)/2$ with $\\sin\\alpha = \\text{NA}/n$.`,
          answer,
          unit: '%',
          solution: `$\\sin\\alpha = ${NA}/${n}$, so $\\alpha \\approx ${fmt(alpha)}°$ and $\\cos\\alpha \\approx ${fmt(
            Math.cos((alpha * Math.PI) / 180),
          )}$. Fraction $= (1 - ${fmt(Math.cos((alpha * Math.PI) / 180))})/2 \\approx$ ${num(answer)}%.`,
        }
      },
    },
    {
      id: 'lifetime-decay',
      make(rng) {
        const dye = rng.pick(DYES.filter((d) => d.tau !== undefined))
        const tau = dye.tau as number
        const t = rng.pick([1, 2, 5, 10])
        const answer = Math.exp(-t / tau) * 100
        return {
          kind: 'numeric',
          prompt: `${dye.name} has a fluorescence lifetime of ${tau} ns. After a very short flash of laser light (a laser makes an
intense, single-colour beam) excites a population of molecules, what percentage is still in the excited state ${t} ns later?`,
          answer,
          unit: '%',
          solution: `$e^{-t/\\tau} = e^{-${t}/${tau}} \\approx$ ${num(answer)}%. Fluorescence-lifetime imaging measures exactly
this decay, photon by photon, timing each photon's arrival after the flash.`,
        }
      },
    },
    {
      id: 'max-rate',
      make(rng) {
        const dye = rng.pick(DYES.filter((d) => d.tau !== undefined))
        const tau = dye.tau as number
        const answer = dye.qy / (tau * 1e-9)
        return {
          kind: 'numeric',
          prompt: `${dye.name} has lifetime ${tau} ns and quantum yield ${dye.qy}. Roughly what is the most photons per second one
molecule could emit, taking the excited state to empty once every $\\tau$?`,
          answer,
          unit: 'photons/s',
          tolerance: 0.1,
          solution: `Cycles per second $\\approx 1/\\tau = 1/(${tau} \\times 10^{-9}) = ${fmt(1 / (tau * 1e-9))}$; times $\\Phi = ${dye.qy}$
gives ${num(answer)} photons/s. In practice triplet blinking and bleaching cut in long before this.`,
        }
      },
    },
    {
      id: 'photon-budget',
      make(rng) {
        const budget = rng.pick([1e4, 3e4, 1e5, 1e6])
        const collect = rng.pick([0.1, 0.2, 0.3])
        const detector = rng.pick([0.5, 0.8])
        const perFrame = rng.pick([50, 100, 200])
        const answer = (budget * collect * detector) / perFrame
        return {
          kind: 'numeric',
          prompt: `A fluorophore emits about ${num(budget)} photons before bleaching. The optics collect ${Math.round(collect * 100)}% of them and the camera
records ${Math.round(detector * 100)}% of those. If each image needs ${perFrame} detected photons from the molecule, how many images can you take
before it goes dark?`,
          answer,
          unit: 'images',
          solution: `Detected in total: ${num(budget)} $\\times ${collect} \\times ${detector} = $ ${num(budget * collect * detector)}. Divided by
${perFrame} per image: ${num(answer)} images.`,
        }
      },
    },
    {
      id: 'brightness',
      make(rng) {
        const [a, b] = rng
          .shuffle(DYES)
          .slice(0, 2)
          .sort((x, y) => y.epsilon * y.qy - x.epsilon * x.qy)
        const answer = (a.epsilon * a.qy) / (b.epsilon * b.qy)
        return {
          kind: 'numeric',
          prompt: `${a.name} has $\\varepsilon = ${fmt(a.epsilon, 5)}$ M⁻¹ cm⁻¹ and $\\Phi = ${a.qy}$; ${b.name} has
$\\varepsilon = ${fmt(b.epsilon, 5)}$ M⁻¹ cm⁻¹ and $\\Phi = ${b.qy}$. How many times brighter per molecule is ${a.name}, each excited at its own peak?`,
          answer,
          unit: '×',
          solution: `Brightness $\\varepsilon\\Phi$: ${a.name} $${fmt(a.epsilon * a.qy)}$, ${b.name} $${fmt(b.epsilon * b.qy)}$. Ratio
${num(answer)}.`,
        }
      },
    },
    {
      id: 'excitation-rate',
      make(rng) {
        const dye = rng.pick(DYES)
        const intensity = rng.pick([1, 10, 100, 1000])
        const sigma = crossSection(dye.epsilon)
        const flux = intensity / photonJ(dye.ex)
        const answer = sigma * flux
        return {
          kind: 'numeric',
          prompt: `${dye.name} ($\\varepsilon = ${fmt(dye.epsilon, 5)}$ M⁻¹ cm⁻¹) is lit at ${dye.ex} nm with an intensity of ${intensity} W/cm² (watts of light power per square centimetre).
Using $\\sigma = 1000\\ln 10\\,\\varepsilon/N_A$, how many times per second is one molecule excited?`,
          answer,
          unit: 'per s',
          tolerance: 0.1,
          solution: `$\\sigma = 2303 \\times ${dye.epsilon} / 6.022 \\times 10^{23} = ${fmt(sigma)}$ cm². Photon flux
$= ${intensity} / ${fmt(photonJ(dye.ex))}\\ \\text{J} = ${fmt(flux)}$ photons/cm²/s. Rate $= \\sigma \\times$ flux $=$ ${num(answer)} per second.`,
          hint: 'Rate = cross-section × photons per cm² per second; each photon carries $hc/\\lambda$.',
        }
      },
    },
    {
      id: 'why-filters-work',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why can a fluorescence microscope block the bright excitation light yet keep the faint glow from the sample?',
          options: [
            'The emitted light is shifted to longer wavelengths (the Stokes shift), so colour filters and a dichroic mirror can separate the two.',
            'The emitted light comes out later, so the camera simply starts recording after the lamp switches off.',
            'The emitted light is polarised and the excitation light is not, so a polariser separates them.',
            'The emitted light is brighter than the excitation light, so it dominates without any filtering.',
          ],
          correct: 0,
          solution: `Energy lost to vibration before emission makes every emitted photon redder than the absorbed one. A dichroic mirror
reflects the short excitation wavelengths toward the sample and transmits the longer emitted ones to the camera.`,
        }
      },
    },
    {
      id: 'jablonski-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Order the events in one fluorescence cycle, from first to last.',
          items: [
            'A photon is absorbed, lifting the molecule from $S_0$ to an excited vibrational level of $S_1$ (femtoseconds)',
            'Vibrational energy is lost to the surrounding water as heat (picoseconds)',
            'The molecule waits at the bottom of $S_1$ (nanoseconds)',
            'A redder photon is emitted as the molecule returns to $S_0$',
          ],
          solution: 'Absorption, vibrational relaxation, the nanosecond wait, then emission. The heat lost in the second step is the Stokes shift.',
        }
      },
    },
    {
      id: 'bleaching',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which statement about photobleaching is correct?',
          options: [
            'Each excitation cycle carries a small chance of irreversible damage, often via the triplet state and oxygen, so a fluorophore emits a roughly fixed number of photons in its life.',
            'Bleaching is reversible: fluorophores recover their brightness within a few nanoseconds once the light is switched off.',
            'Bleaching depends only on time, so a fluorophore lasts the same number of seconds whether the light is dim or bright.',
            'Bleaching happens only with ultraviolet light; visible excitation never damages fluorophores.',
          ],
          correct: 0,
          solution: `To a good approximation a fluorophore is destroyed after a set number of cycles. Brighter light spends the
budget faster: the same total photons in less time.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Molecular Expressions (Florida State University), "Fluorescence Microscopy: Basic Concepts"',
      url: 'https://micro.magnet.fsu.edu/primer/techniques/fluorescence/fluorescenceintro.html',
      detail: 'Excitation in femtoseconds, vibrational relaxation in picoseconds, emission over nanoseconds (fluorescence 10⁻⁹–10⁻⁷ s); Stokes shift ≈ 20 nm for fluorescein, 110 nm for quinine; quantum yields from ≤ 0.05 to nearly 1; FITC about 30,000 cycles before bleaching; filters separate emission from excitation.',
    },
    {
      title: 'Wikipedia, "Fluorescence"',
      url: 'https://en.wikipedia.org/wiki/Fluorescence',
      detail: 'Typical lifetimes 0.5 to 20 ns; quantum yield Φ = k_f / Σk_i; intersystem crossing to the triplet state; phosphorescence decay times from a few microseconds to a second.',
    },
    {
      title: 'Wikipedia, "Jablonski diagram"',
      url: 'https://en.wikipedia.org/wiki/Jablonski_diagram',
      detail: 'Vibrational relaxation, internal conversion, intersystem crossing; proposed by Jabłoński in 1933.',
    },
    {
      title: 'Wikipedia, "Photobleaching"',
      url: 'https://en.wikipedia.org/wiki/Photobleaching',
      detail: 'GFP 10⁴–10⁵ photons; typical organic dye 10⁵–10⁶ photons; bleaching via triplet state; roughly constant number of cycles per molecule.',
    },
    {
      title: 'Wikipedia, "Fluorescein"',
      url: 'https://en.wikipedia.org/wiki/Fluorescein',
      detail: 'In water, absorption maximum 494 nm and emission maximum 512 nm.',
    },
    {
      title: 'FPbase, "EGFP"',
      url: 'https://www.fpbase.org/protein/egfp/',
      detail: 'Ex 488 nm, em 507 nm, ε 55,900 M⁻¹ cm⁻¹, QY 0.60, brightness 33.54, lifetime 2.6 ns.',
    },
    {
      title: 'FPbase, "mCherry"',
      url: 'https://www.fpbase.org/protein/mcherry/',
      detail: 'Ex 587 nm, em 610 nm, ε 72,000 M⁻¹ cm⁻¹, QY 0.22, brightness 15.84, lifetime 1.4 ns; derived from Discosoma sp. red fluorescent protein.',
    },
    {
      title: 'FPbase, "EYFP"',
      url: 'https://www.fpbase.org/protein/eyfp/',
      detail: 'Ex 513 nm, em 527 nm, ε 67,000 M⁻¹ cm⁻¹, QY 0.67, brightness 44.89.',
    },
    {
      title: 'FPbase, "ECFP"',
      url: 'https://www.fpbase.org/protein/ecfp/',
      detail: 'Ex 434 nm, em 477 nm, ε 32,500 M⁻¹ cm⁻¹, QY 0.40, brightness 13.0.',
    },
    {
      title: 'MicroscopyU (Nikon), "Numerical Aperture"',
      url: 'https://www.microscopyu.com/microscopy-basics/numerical-aperture',
      detail: 'NA = n sin α; immersion oil about 1.51; practical oil objectives up to NA 1.4.',
    },
    {
      title: 'Wikipedia, "Green fluorescent protein"',
      url: 'https://en.wikipedia.org/wiki/Green_fluorescent_protein',
      detail: 'β-barrel 42 Å long and 24 Å in diameter (for "50 times smaller than the diffraction limit").',
    },
    {
      title: 'MicroscopyU (Nikon), "Introductory Confocal Concepts"',
      url: 'https://www.microscopyu.com/techniques/confocal/introductory-confocal-concepts',
      detail: 'Out-of-focus fluorescence in widefield is especially problematic for specimens thicker than about 2 µm.',
    },
  ],
}
