import { fmt, num } from '../answers'
import { ELEMENTARY_CHARGE, PLANCK, SPEED_OF_LIGHT } from '../constants'
import type { Topic } from '../types'

/** Electron rest mass, kg (NIST CODATA, https://physics.nist.gov/cgi-bin/cuu/Value?me). */
const ELECTRON_MASS = 9.1093837139e-31

/** Electron rest energy m0c², in volts (≈ 511 kV). */
const REST_V = (ELECTRON_MASS * SPEED_OF_LIGHT ** 2) / ELEMENTARY_CHARGE

/** Non-relativistic de Broglie wavelength h/√(2meV), metres, for accelerating voltage V (volts). */
const lambdaNR = (V: number) => PLANCK / Math.sqrt(2 * ELECTRON_MASS * ELEMENTARY_CHARGE * V)

/** Relativistic wavelength h/√(2m0eV(1 + eV/2m0c²)), metres. */
const lambdaRel = (V: number) => lambdaNR(V) / Math.sqrt(1 + V / (2 * REST_V))

/** v/c for an electron accelerated through V volts. */
const beta = (V: number) => {
  const gamma = 1 + V / REST_V
  return Math.sqrt(1 - 1 / (gamma * gamma))
}

export const electronOptics: Topic = {
  id: 'l2-electron-optics',
  level: 2,
  unit: 'electrons',
  title: 'Electrons as waves',
  summary: 'An electron accelerated through 300 kV has a wavelength of about 2 pm, 250,000 times shorter than green light; magnetic lenses and their unavoidable aberrations, not the wavelength, set what an electron microscope resolves.',
  prereqs: ['l2-diffraction-limit'],
  minutes: 18,
  why: `The diffraction limit ties resolution to wavelength, and visible light's wavelength is hundreds of nanometres. Electrons
are also waves, with wavelengths a hundred thousand times shorter, which is why electron microscopes show membranes,
ribosomes and, with cryo-EM (electron microscopy of frozen samples, later in this level), individual atoms in proteins. This topic computes the electron's wavelength properly (it needs
relativity) and explains why real instruments fall short of it, which sets up everything in electron microscopy and
structural biology that follows.`,
  body: [
    {
      kind: 'text',
      md: `An electron microscope looks nothing like a light microscope. It is a metal column taller than a person,
pumped empty of air, with a source of electrons at the top: a hot or sharply pointed tip, like the filament of a light
bulb, from which a high voltage pulls electrons and hurls them down the column.

Rings of electromagnets along the column
steer and focus the beam through a very thin sample, and at the bottom the electrons hit a detector that turns them
into an image. In the commonest kind, the **transmission electron microscope** (TEM), the beam passes *through* the
sample, as light passes through a slide. Why go to this trouble? Because electrons are waves too, and very short ones.

In 1924 Louis de Broglie proposed that every particle has a wavelength set by its momentum $p$:

$$\\lambda = \\frac{h}{p}$$

An electron (charge $e$, mass $m$) accelerated from rest through a voltage $V$ gains kinetic energy $eV$, which is
$V$ electron volts (the light topic's unit). If it stays slow compared with light,
$eV = p^2/2m$, so

$$\\lambda = \\frac{h}{\\sqrt{2m e V}} \\approx \\frac{1.23\\ \\text{nm}}{\\sqrt{V/\\text{volt}}}$$

One volt already gives 1.23 nm, shorter than any visible light. Ten thousand volts gives 12 pm (picometres, $10^{-12}$ m).`,
    },
    {
      kind: 'text',
      md: `Electron microscopes accelerate electrons through 100 to 300 kV (kilovolts, thousands of volts), and then the
electrons are not slow. Einstein's relativity says that near light speed, momentum grows faster than the simple formula
allows. The electron's **rest energy**, the energy locked in its mass, is $m_0c^2 = 511$ keV (thousand electron volts),
comparable to the energy they gain. Using the relativistic relation between energy and
momentum, $E^2 = p^2c^2 + m_0^2c^4$, with total energy $E = m_0c^2 + eV$, gives

$$p = \\sqrt{2m_0 eV\\left(1 + \\frac{eV}{2m_0c^2}\\right)} \\qquad \\lambda = \\frac{h}{\\sqrt{2m_0 eV\\left(1 + \\frac{eV}{2m_0c^2}\\right)}}$$

The bracket is the correction. At 300 kV it is $1 + 300/1022 = 1.29$, so the true wavelength is 12% shorter than the
non-relativistic formula says.`,
    },
    {
      kind: 'text',
      md: `| Accelerating voltage | $\\lambda$, non-relativistic | $\\lambda$, relativistic | Speed, $v/c$ |
|---|---|---|---|
| 1 kV | 38.8 pm | 38.8 pm | 0.06 |
| 10 kV (low-voltage instruments) | 12.3 pm | 12.2 pm | 0.19 |
| 100 kV | 3.88 pm | 3.70 pm | 0.55 |
| 200 kV | 2.74 pm | 2.51 pm | 0.70 |
| 300 kV (modern cryo-EM) | 2.24 pm | 1.97 pm | 0.78 |`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `At 300 kV an electron's wavelength is **1.97 pm**, about 0.02 Å: 250,000 times shorter than 500 nm light, and about
55 times smaller than the finest detail cryo-EM has resolved in a protein (about 1.1 Å). An ångström (Å) is
$10^{-10}$ m, a tenth of a nanometre, roughly the size of an atom; structural biology, the study of molecules' 3D shapes,
works in this unit. Abbe's formula alone would promise far more.`,
    },
    {
      kind: 'text',
      md: `**Lenses made of magnetic field.** Glass is useless for electrons: they cannot pass through it. Instead, an
electromagnet does the job, a coil of wire wrapped in an iron casing (the **yoke**) that squeezes a rotationally
symmetric magnetic field into a small gap between two shaped iron tips (the **pole pieces**).

An electron moving
through it feels the **Lorentz force**, the sideways push a magnetic field gives a moving charge, $\\mathbf{F} = -e\\,\\mathbf{v} \\times \\mathbf{B}$, which is always sideways to its motion. In a uniform field it would
circle with radius $r = p/(eB)$; in the lens's shaped field, off-axis electrons spiral and are turned back toward the axis,
the more so the farther out they are. That is a converging lens, and its focal length changes with the coil current, so
focusing means turning a knob, not moving glass. Max Knoll and Ernst Ruska built the first transmission electron microscope
in 1931 and surpassed the light microscope in 1933; Ruska was awarded the 1986 Nobel Prize in Physics.`,
    },
    {
      kind: 'text',
      md: `**Why the wavelength is not the limit.** In 1936 Otto Scherzer proved that any static, rotationally symmetric electron
lens has unavoidable **aberrations**, built-in focusing errors. (The proof also assumes no stray charge sits in the beam's
path, which is true in practice.) There are two: **spherical aberration** (rays far from the axis focus too strongly) and
**chromatic aberration** (electrons of slightly different energy focus at different points). Glass optics cancel these by
combining converging and diverging lenses, but a round magnetic lens cannot diverge. Uncorrected, the aberrations degrade
resolution to up to about a hundred times the wavelength.`,
    },
    {
      kind: 'text',
      md: `The compromise is to accept only a narrow cone of rays. A ray at angle $\\alpha$ misses the focus by about $C_s\\alpha^3$,
where $C_s$, the spherical aberration coefficient, is a length of order a millimetre. A narrow cone, though, means a large
diffraction blur, about $0.61\\lambda/\\alpha$. One blur grows with $\\alpha$, the other shrinks. Setting the derivative of their
sum to zero gives an optimum angle $\\alpha \\propto (\\lambda/C_s)^{1/4}$ and a best resolution scaling as
$C_s^{1/4}\\lambda^{3/4}$. A full wave treatment gives

$$d \\approx 0.67\\,(C_s\\lambda^3)^{1/4}$$

For a 200 kV microscope ($\\lambda = 2.51$ pm) with $C_s = 0.5$ mm that is about **200 pm** (2 Å), 80 times the wavelength.
The angles are tiny: even 2 Å with 300 kV electrons needs a cone of only about 6 milliradians (thousandths of a radian),
a third of a degree, where
an oil objective in light microscopy accepts about 67°.`,
    },
    {
      kind: 'text',
      md: `That 2 Å is the **point resolution**: the finest detail a single image shows directly. Aberrations do not destroy finer
detail; they scramble it in a known way, described by the *contrast transfer function*. Think of it as a known
distortion, like a recording played through a speaker that boosts some notes, mutes others and turns some upside down:
details of some sizes come through strongly, some faintly, some with their contrast reversed (dark printed as light).
Because the distortion is known, recording images at several focus settings and undoing it by computation recovers
detail out to the **information limit**, set by the spread of
electron energies and the instabilities of the microscope, below 1 Å on current instruments. Cryo-EM relies on exactly this correction.`,
    },
    {
      kind: 'text',
      md: `Scherzer's theorem assumed round, static lenses, so the escape is to break the symmetry. **Aberration correctors**,
stacks of **multipole** lenses (rings of four, six or eight magnet poles, whose fields are not round) that can act as
diverging lenses, cancel the spherical aberration. Correcting $C_s$ to about
1 µm in the same 200 kV microscope moves the limit to about 42 pm, and corrected instruments now resolve below 50 pm in
materials science (the study of metals, crystals and other non-living materials), separating individual columns of atoms
in a crystal.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Biological electron microscopy does not reach that. As of December 2026 the best cryo-EM maps, of the protein
apoferritin (the empty form of ferritin, a hollow ball of 24 protein chains that stores iron in cells, and a standard
test sample), are at
about 1.1 Å, about 55 times the 300 kV wavelength, and the typical single-particle map (a 3D structure built by averaging
images of many copies of one molecule) is between 3 and 4 Å. The limits are the specimen, not the optics: proteins
are made of light atoms (carbon, nitrogen, oxygen, hydrogen) that scatter weakly, they must sit in a vacuum (the
electrons would be stopped by air), they move, and above all the beam destroys them, so
each molecule can only be imaged with very few electrons. The next topic is about those problems.`,
    },
    {
      kind: 'text',
      md: `Short wavelengths have a second use: diffraction. X-rays (light with photons thousands of times more energetic
than visible ones) and electrons, with wavelengths no longer than the spacing between atoms, both diffract from the
regular rows of atoms in a crystal, the basis of X-ray crystallography later in this unit.`,
    },
  ],
  worked: {
    problem: `Electrons are accelerated through 300 kV. Find their wavelength without and with the relativistic correction, their
speed as a fraction of $c$, and how many times shorter than 500 nm green light their wavelength is.`,
    steps: [
      'Non-relativistic: $\\lambda = h/\\sqrt{2meV} = 6.626 \\times 10^{-34}/\\sqrt{2 \\times 9.109 \\times 10^{-31} \\times 1.602 \\times 10^{-19} \\times 3 \\times 10^5} \\approx 2.24$ pm.',
      'Correction: $eV/2m_0c^2 = 300/(2 \\times 511) \\approx 0.294$, so divide by $\\sqrt{1.294} \\approx 1.137$: $\\lambda \\approx 1.97$ pm.',
      'Speed: $\\gamma = 1 + 300/511 \\approx 1.587$, so $v/c = \\sqrt{1 - 1/\\gamma^2} \\approx 0.78$.',
      'Ratio: $500 \\times 10^{-9}/1.97 \\times 10^{-12} \\approx 2.5 \\times 10^5$.',
    ],
    answer: `2.24 pm uncorrected, 1.97 pm corrected (12% shorter), at 78% of the speed of light, a quarter of a million times shorter
than green light. The electron's wavelength is not what limits biological electron microscopy.`,
  },
  problems: [
    {
      id: 'lambda-low-voltage',
      make(rng) {
        const kV = rng.pick([0.1, 0.5, 1, 2, 5, 10])
        const answer = lambdaNR(kV * 1000) * 1e12
        return {
          kind: 'numeric',
          prompt: `An electron is accelerated through ${kV * 1000} V. Ignoring relativity, $\\lambda = h/\\sqrt{2meV}$, what is its de Broglie
wavelength in pm?`,
          answer,
          unit: 'pm',
          solution: `$\\lambda = 6.626 \\times 10^{-34}/\\sqrt{2 \\times 9.109 \\times 10^{-31} \\times 1.602 \\times 10^{-19} \\times ${kV * 1000}} \\approx$ ${num(
            answer,
          )} pm. (Shortcut: $1226/\\sqrt{${kV * 1000}}$ pm.)`,
          hint: 'At low voltage, λ ≈ 1.23 nm divided by the square root of the voltage in volts.',
        }
      },
    },
    {
      id: 'lambda-relativistic',
      make(rng) {
        const kV = rng.pick([60, 80, 100, 120, 200, 300])
        const answer = lambdaRel(kV * 1000) * 1e12
        const corr = 1 + kV / (2 * (REST_V / 1000))
        return {
          kind: 'numeric',
          prompt: `What is the wavelength, in pm, of electrons accelerated through ${kV} kV, including the relativistic correction
($m_0c^2 = 511$ keV)?`,
          answer,
          unit: 'pm',
          // The correction is only 2.9% at 60 kV and 4.8% at 100 kV, so the default 5% would accept the uncorrected value.
          tolerance: 0.01,
          solution: `Non-relativistic: ${num(lambdaNR(kV * 1000) * 1e12)} pm. Correction factor $\\sqrt{1 + ${kV}/1022} = ${fmt(Math.sqrt(corr), 4)}$.
So $\\lambda \\approx$ ${num(answer)} pm.`,
        }
      },
    },
    {
      id: 'correction-size',
      make(rng) {
        const kV = rng.pick([10, 30, 100, 200, 300, 1000])
        const answer = (Math.sqrt(1 + kV / (2 * (REST_V / 1000))) - 1) * 100
        return {
          kind: 'numeric',
          prompt: `By what percentage does the non-relativistic formula overestimate the wavelength of ${kV} kV electrons? It overestimates
by the factor $\\sqrt{1 + eV/2m_0c^2}$, with $m_0c^2 = 511$ keV.`,
          answer,
          unit: '%',
          solution: `$\\sqrt{1 + ${kV}/1022} = ${fmt(1 + answer / 100, 4)}$, an overestimate of ${num(answer)}%. ${
            answer < 1 ? 'Negligible for most purposes at this voltage.' : 'Large enough that it must be included.'
          }`,
        }
      },
    },
    {
      id: 'speed',
      make(rng) {
        const kV = rng.pick([10, 50, 100, 200, 300])
        const answer = beta(kV * 1000)
        return {
          kind: 'numeric',
          prompt: `Electrons are accelerated through ${kV} kV. What is their speed as a fraction of $c$? Use $\\gamma = 1 + eV/m_0c^2$ with
$m_0c^2 = 511$ keV, and $v/c = \\sqrt{1 - 1/\\gamma^2}$.`,
          answer,
          unit: '× c',
          solution: `$\\gamma = 1 + ${kV}/511 = ${fmt(1 + kV / (REST_V / 1000), 4)}$, so $v/c = \\sqrt{1 - 1/${fmt(
            1 + kV / (REST_V / 1000),
            4,
          )}^2} \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'scherzer',
      make(rng) {
        const { kV, lam } = rng.pick([
          { kV: 100, lam: 3.70 },
          { kV: 200, lam: 2.51 },
          { kV: 300, lam: 1.97 },
        ])
        const { Cs, label } = rng.pick([
          { Cs: 2.7e-3, label: '2.7 mm' },
          { Cs: 1.2e-3, label: '1.2 mm' },
          { Cs: 0.5e-3, label: '0.5 mm' },
          { Cs: 1e-6, label: '1 µm (aberration-corrected)' },
        ])
        const L = lam * 1e-12
        const answer = 0.67 * (Cs * L ** 3) ** 0.25 * 1e12
        return {
          kind: 'numeric',
          prompt: `A ${kV} kV microscope ($\\lambda = ${lam}$ pm) has a spherical aberration coefficient $C_s$ of ${label}. Using
$d \\approx 0.67\\,(C_s\\lambda^3)^{1/4}$, what resolution can it reach, in pm?`,
          answer,
          unit: 'pm',
          solution: `$C_s\\lambda^3 = ${fmt(Cs)} \\times (${lam} \\times 10^{-12})^3 = ${fmt(Cs * L ** 3)}$ m⁴. Fourth root: ${num(
            (Cs * L ** 3) ** 0.25 * 1e12,
          )} pm; times 0.67 gives ${num(answer)} pm, about ${fmt(answer / lam, 2)} wavelengths.`,
        }
      },
    },
    {
      id: 'aperture-angle',
      make(rng) {
        const { kV, lam } = rng.pick([
          { kV: 200, lam: 2.51 },
          { kV: 300, lam: 1.97 },
        ])
        const dA = rng.pick([1.5, 2, 3, 5])
        const answer = ((0.61 * lam * 1e-12) / (dA * 1e-10)) * 1000
        return {
          kind: 'numeric',
          prompt: `With ${kV} kV electrons ($\\lambda = ${lam}$ pm), what half-angle of cone, in milliradians, would diffraction alone require to
resolve ${dA} Å? Use $d = 0.61\\lambda/\\alpha$ (small angles, vacuum).`,
          answer,
          unit: 'mrad',
          solution: `$\\alpha = 0.61\\lambda/d = 0.61 \\times ${lam} \\times 10^{-12}/(${dA} \\times 10^{-10}) \\approx$ ${num(answer)} mrad, about
${fmt((answer / 1000) * (180 / Math.PI), 2)}°. Electron lenses work with tiny cones because wider ones bring in spherical aberration.`,
        }
      },
    },
    {
      id: 'orbit-radius',
      make(rng) {
        const { kV, lam } = rng.pick([
          { kV: 100, lam: 3.70 },
          { kV: 200, lam: 2.51 },
          { kV: 300, lam: 1.97 },
        ])
        const B = rng.pick([0.5, 1, 2])
        const p = PLANCK / (lam * 1e-12)
        const answer = (p / (ELEMENTARY_CHARGE * B)) * 1000
        return {
          kind: 'numeric',
          prompt: `An electron of wavelength ${lam} pm (${kV} kV) moves at right angles to a uniform magnetic field of ${B} T (tesla, the unit of magnetic field strength). What is the
radius of its circular path, $r = p/(eB)$ with $p = h/\\lambda$, in mm?`,
          answer,
          unit: 'mm',
          solution: `$p = 6.626 \\times 10^{-34}/(${lam} \\times 10^{-12}) = ${fmt(p)}$ kg·m/s. $r = ${fmt(p)}/(1.602 \\times 10^{-19} \\times ${B}) \\approx$
${num(answer)} mm. Fields of about a tesla bend fast electrons on a scale of millimetres.`,
        }
      },
    },
    {
      id: 'light-vs-electron',
      make(rng) {
        const nm = rng.pick([400, 500, 550, 650])
        const { kV, lam } = rng.pick([
          { kV: 100, lam: 3.70 },
          { kV: 300, lam: 1.97 },
        ])
        const answer = (nm * 1e-9) / (lam * 1e-12)
        return {
          kind: 'numeric',
          prompt: `How many times shorter than ${nm} nm light is the wavelength of ${kV} kV electrons (${lam} pm)?`,
          answer,
          unit: '×',
          solution: `$${nm} \\times 10^{-9}/(${lam} \\times 10^{-12}) \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'why-not-wavelength',
      make() {
        return {
          kind: 'choice',
          prompt: 'Electrons at 300 kV have a 2 pm wavelength, yet the best biological cryo-EM structures reach about 1.1 Å. What mainly limits them?',
          options: [
            'The specimen: weakly scattering light atoms, motion, and above all beam damage, which caps the electrons each molecule can receive.',
            'The wavelength: 2 pm is too long to resolve the bonds within amino acids.',
            'Magnetic lenses cannot focus electrons at all, so images are shadows.',
            'The electrons slow down to near-zero speed inside the protein.',
          ],
          correct: 0,
          solution: `The wavelength is about 55 times smaller than 1.1 Å. Aberrations limit what a single uncorrected image shows
directly to about 2 Å, but computational correction recovers finer detail, and correctors push materials imaging below 0.5 Å.
Proteins, though, are destroyed by the dose needed to see them sharply in one image.`,
        }
      },
    },
    {
      id: 'scherzer-theorem',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why could electron microscopes not simply cancel spherical aberration the way glass lens designers do?',
          options: [
            'Static, rotationally symmetric magnetic lenses always converge and always have positive aberration, so there is no diverging lens to cancel it.',
            'Electrons have too short a wavelength for aberrations to be corrected.',
            'Magnetic lenses have no aberrations; the blur comes from the electron source.',
            'Spherical aberration only affects light, not charged particles.',
          ],
          correct: 0,
          solution: `Scherzer (1936) showed $C_s$ and $C_c$ are always positive for such lenses. Correction became possible by breaking
the assumptions, with non-round multipole correctors.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Ferritin"',
      url: 'https://en.wikipedia.org/wiki/Ferritin',
      detail: 'Primary intracellular iron-storage protein; 24 subunits forming a hollow spherical nanocage; ferritin with iron removed is called apoferritin.',
    },
    {
      title: 'Wikipedia, "Transmission electron microscopy"',
      url: 'https://en.wikipedia.org/wiki/Transmission_electron_microscopy',
      detail: 'Relativistic λ = h/√(2m0E(1 + E/2m0c²)); gun typically 100–300 kV; Knoll and Ruska 1931, surpassed light 1933, Ruska Nobel 1986; magnetic lenses with iron pole pieces; q_max = 1/(0.67(Csλ³)^¼); 200 kV with Cs 0.5 mm gives 200 pm, with Cs 1 µm 42 pm; corrected resolution below 0.5 Å; low-voltage instruments 5–25 kV.',
    },
    {
      title: 'Wikipedia, "Scherzer\'s theorem"',
      url: 'https://en.wikipedia.org/wiki/Scherzer%27s_theorem',
      detail: '1936: spherical and chromatic aberration coefficients always positive for static, rotationally symmetric, space-charge-free lenses; degrade resolution up to about 100 times the wavelength; overcome by breaking symmetry.',
    },
    {
      title: 'Wikipedia, "Electron optics"',
      url: 'https://en.wikipedia.org/wiki/Electron_optics',
      detail: 'Lorentz force; circular orbit radius r = mv⊥/(eB); helical paths.',
    },
    {
      title: 'Wikipedia, "Electron microscope"',
      url: 'https://en.wikipedia.org/wiki/Electron_microscope',
      detail: 'Resolution historically limited by spherical aberration; correctors give HRTEM below 0.5 Å (50 pm); TEM energies 20–400 keV.',
    },
    {
      title: 'Wikipedia, "Matter wave"',
      url: 'https://en.wikipedia.org/wiki/Matter_wave',
      detail: 'de Broglie\'s relation λ = h/p (1924) with relativistic momentum.',
    },
    {
      title: 'Wikipedia, "High-resolution transmission electron microscopy"',
      url: 'https://en.wikipedia.org/wiki/High-resolution_transmission_electron_microscopy',
      detail: 'Point resolution = first zero of the CTF at Scherzer defocus; information limit set by envelope functions (energy spread, chromatic aberration, instabilities), well below 1 Å on current instruments; reversing the CTF (focal series, exit-wave reconstruction) uses information up to the information limit.',
    },
    {
      title: 'EMDB REST API (ebi.ac.uk/emdb/api), queried 11 Dec 2026',
      url: 'https://www.ebi.ac.uk/emdb/api/facet/*%3A*?field=structure_determination_method',
      detail: 'Best single-particle maps: EMD-57470 and EMD-19436, mouse apoferritin, 1.09 Å; of single-particle maps with a resolution, 28% at ≤ 3 Å and 73% at ≤ 4 Å (median between 3 and 4 Å).',
    },
    {
      title: 'NIST CODATA, "electron mass"',
      url: 'https://physics.nist.gov/cgi-bin/cuu/Value?me',
      detail: '9.1093837139 × 10⁻³¹ kg.',
    },
    {
      title: 'MicroscopyU (Nikon), "Numerical Aperture"',
      url: 'https://www.microscopyu.com/microscopy-basics/numerical-aperture',
      detail: 'NA = n sin α; oil objectives up to NA 1.4 (half-angle about 67° in oil of n 1.515).',
    },
  ],
}
