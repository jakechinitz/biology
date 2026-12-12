import { fmt, num } from '../answers'
import { AVOGADRO, ELEMENTARY_CHARGE, PLANCK, SPEED_OF_LIGHT, kT } from '../constants'
import type { Topic } from '../types'

/** Photon energy in joules for a wavelength in nm. */
const photonJ = (nm: number) => (PLANCK * SPEED_OF_LIGHT) / (nm * 1e-9)

export const light: Topic = {
  id: 'l0-light',
  level: 0,
  unit: 'light',
  title: 'Light: photons worth about a hundred kT',
  summary: 'Light comes in photons of energy hc/λ: 60 to 120 kT for visible light, enough to drive chemistry that heat never could, and in UV enough to break DNA.',
  prereqs: ['l0-energy-scales'],
  minutes: 15,
  why: `Light is how the Sun's energy enters biology, how animals see, and how biologists look at cells. All three
depend on one fact: light arrives in packets (photons) each worth far more than thermal energy, delivered to a single
molecule at a time. That lets light do chemistry heat cannot, lets UV damage DNA, and, through its wavelength, sets
what a microscope can resolve.`,
  body: [
    {
      kind: 'text',
      md: `Sunlight on your skin feels warm, but an hour of it can also burn you, and that burn is not caused by heat.
It is ultraviolet light damaging the DNA in skin cells. Understanding why needs both faces of light: a wave, and a
stream of packets.

Light is an electromagnetic wave: oscillating electric and magnetic fields travelling at
$c \\approx 3.00 \\times 10^8$ m/s. Its **wavelength** $\\lambda$ (distance between crests) and **frequency** $f$
(crests passing per second) are tied together by

$$\\lambda f = c$$

The human eye responds to wavelengths from about 380 to 750 nm, often rounded to **400 to 700 nm**: violet below
about 450 nm, blue, green around 500 to 565 nm, yellow, orange, and red above about 625 nm. In frequency that is
about 400 to 790 THz (trillion cycles per second). Ultraviolet (UV) lies at shorter wavelengths, infrared at longer.`,
    },
    {
      kind: 'text',
      md: `Light is also absorbed and emitted in indivisible packets, **photons**. A photon's energy depends only on its
frequency:

$$E = hf = \\frac{hc}{\\lambda}$$

with $h$ Planck's constant ($6.63 \\times 10^{-34}$ J·s). Shorter wavelength means more energy per photon. A handy
form is $E \\approx 1240 / \\lambda$, with $E$ in electron volts (eV) and $\\lambda$ in nm. One eV is the energy an
electron gains crossing one volt, $1.6 \\times 10^{-19}$ J. Thermal energy at 37 °C is $k_BT \\approx 0.027$ eV
($k_BT$ is the same $kT$ as before; the B, for Boltzmann, just labels the constant).

Ultraviolet is divided into bands by wavelength: UVA (315 to 400 nm, the least energetic), UVB (280 to 315 nm) and
UVC (100 to 280 nm).`,
    },
    {
      kind: 'text',
      md: `| Light | Wavelength | Photon energy | In $k_BT$ at 37 °C | Per mole of photons |
|---|---|---|---|---|
| Deep red (the limit for chlorophyll, the green pigment plants use to catch light) | 700 nm | 1.77 eV | 66 | 171 kJ/mol |
| Green | 550 nm | 2.25 eV | 84 | 218 kJ/mol |
| Blue | 450 nm | 2.76 eV | 103 | 266 kJ/mol |
| UVB | 300 nm | 4.13 eV | 155 | 399 kJ/mol |
| UVC, DNA's absorption peak | 260 nm | 4.77 eV | 178 | 460 kJ/mol |

Compare: ATP hydrolysis in a cell is worth about 18 to 20 $k_BT$, a C–C bond about 134 $k_BT$ (3.6 eV).`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `A visible photon carries **about 60 to 120 $k_BT$**, roughly **1.7 to 3.3 eV**. Green light is about 84 $k_BT$,
several ATPs' worth, but below the energy of most single covalent bonds.`,
    },
    {
      kind: 'text',
      md: `Why can light drive chemistry? Because heat almost never concentrates that much energy in one molecule. The
Boltzmann factor for a thermal kick of 84 $k_BT$ is $e^{-84} \\approx 3 \\times 10^{-37}$. A photon delivers that energy
in one event, to one molecule, if the molecule can absorb at that wavelength.

- **Vision.** **Rhodopsin**, the light-sensing protein in the retina at the back of the eye, absorbs most strongly
  near 500 nm. The photon twists its attached **retinal** molecule (a small pigment made from vitamin A) from a bent
  (11-cis) to a straight (all-trans) shape within 200 femtoseconds (a femtosecond is $10^{-15}$ s), and the protein's change of shape
  starts the signal to the brain.
- **Photosynthesis**, the way plants turn light into chemical energy. Chlorophyll is excited (one of its electrons
  is kicked into a higher-energy state) by photons of 700 nm or shorter. Each delivers about 66 $k_BT$ or more,
  and the plant passes the excited electron down a chain that stores part of that energy in chemical form. Level 3
  follows that chain.`,
    },
    {
      kind: 'text',
      md: `Ultraviolet photons go further. UVB (280 to 315 nm) and UVC (100 to 280 nm) carry about 4 to 12 eV, comparable
to or above the energy of single covalent bonds (C–C is 3.6 eV). DNA's bases (its four "letters", A, T, G and C)
absorb strongly near 260 nm, and an absorbed UV photon can join two neighbouring bases of the kind called
pyrimidines (T or C) with new covalent bonds, kinking the DNA. Cells spend real effort repairing these damage spots
(lesions). Almost no UVC reaches the ground, because ozone high in the atmosphere absorbs it, and over 95% of the UV that does arrive is
the less energetic UVA.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Energy is necessary but not sufficient. A photon acts only if a molecule absorbs it, and absorption depends
on the molecule. Visible light carries plenty of energy, but DNA hardly absorbs it, so it passes through harmlessly.
Pigments such as retinal and chlorophyll exist precisely to absorb visible light.`,
    },
    {
      kind: 'text',
      md: `The wave nature of light matters as much as its photons. A lens cannot focus light to a point smaller than
roughly half a wavelength; a common form of this limit is $d \\approx \\lambda / (2\\,\\text{NA})$, where NA, the
numerical aperture, measures how wide a cone of light the lens collects (up to about 1.4 to 1.6). Light of 500 nm
with NA = 1 gives 250 nm. That is why an ordinary light microscope can resolve the shape of a bacterium but not of a
protein, and Level 2
is about the ingenious ways around this limit.`,
    },
  ],
  worked: {
    problem: `A green photon has a wavelength of 550 nm. Find its frequency, its energy in joules, eV and $k_BT$ (37 °C),
and how many ATP hydrolyses (47 kJ/mol each) a mole of such photons is worth at most.`,
    steps: [
      'Frequency: $f = c/\\lambda = 3.00 \\times 10^8 / 550 \\times 10^{-9} \\approx 5.45 \\times 10^{14}$ Hz (545 THz).',
      'Energy: $E = hf = 6.63 \\times 10^{-34} \\times 5.45 \\times 10^{14} \\approx 3.61 \\times 10^{-19}$ J.',
      'In eV: $3.61 \\times 10^{-19} / 1.60 \\times 10^{-19} \\approx 2.25$ eV (check: $1240/550 = 2.25$).',
      'In $k_BT$: $k_BT = 1.381 \\times 10^{-23} \\times 310.15 = 4.28 \\times 10^{-21}$ J, so $E/k_BT \\approx 84$.',
      'Per mole: $3.61 \\times 10^{-19} \\times 6.02 \\times 10^{23} \\approx 218$ kJ/mol; $218/47 \\approx 4.6$.',
    ],
    answer: `545 THz, $3.6 \\times 10^{-19}$ J, 2.25 eV, about 84 $k_BT$. At most about 4.6 ATPs' worth per photon; real
photosynthesis captures much less, because every conversion step loses some.`,
  },
  problems: [
    {
      id: 'photon-kT',
      make(rng) {
        const nm = rng.pick([260, 300, 400, 450, 500, 550, 600, 650, 700])
        const answer = photonJ(nm) / kT()
        return {
          kind: 'numeric',
          prompt: `How many $k_BT$ (at 37 °C) does one photon of ${nm} nm light carry? Use $E = hc/\\lambda$.`,
          answer,
          unit: 'kT',
          solution: `$E = (6.626 \\times 10^{-34} \\times 2.998 \\times 10^8) / (${nm} \\times 10^{-9}) = ${fmt(photonJ(nm))}$ J.
Divide by $k_BT = 4.28 \\times 10^{-21}$ J: ${num(answer)} $k_BT$.`,
          hint: 'Or $E/k_BT \\approx 46{,}400 / \\lambda$ with $\\lambda$ in nm.',
        }
      },
    },
    {
      id: 'photon-eV',
      make(rng) {
        const nm = rng.pick([280, 315, 380, 430, 480, 530, 620, 680, 750])
        const answer = photonJ(nm) / ELEMENTARY_CHARGE
        return {
          kind: 'numeric',
          prompt: `What is the energy of a ${nm} nm photon in electron volts?`,
          answer,
          unit: 'eV',
          solution: `$E = hc/\\lambda = ${fmt(photonJ(nm))}$ J, divided by $1.602 \\times 10^{-19}$ J/eV gives ${num(answer)} eV
(or $1240/${nm}$).`,
        }
      },
    },
    {
      id: 'frequency',
      make(rng) {
        const nm = rng.pick([400, 450, 500, 550, 600, 650, 700])
        const answer = SPEED_OF_LIGHT / (nm * 1e-9) / 1e12
        return {
          kind: 'numeric',
          prompt: `What is the frequency of ${nm} nm light, in THz ($10^{12}$ Hz)?`,
          answer,
          unit: 'THz',
          solution: `$f = c/\\lambda = 2.998 \\times 10^8 / (${nm} \\times 10^{-9}) = ${fmt(answer * 1e12)}$ Hz $=$ ${num(answer)} THz.`,
        }
      },
    },
    {
      id: 'threshold-wavelength',
      make(rng) {
        const { bond, kJ } = rng.pick([
          { bond: 'C–C', kJ: 345 },
          { bond: 'C–N', kJ: 290 },
          { bond: 'C–H', kJ: 415 },
          { bond: 'S–S', kJ: 215 },
          { bond: 'O–H', kJ: 464 },
        ])
        const answer = ((PLANCK * SPEED_OF_LIGHT * AVOGADRO) / (kJ * 1000)) * 1e9
        return {
          kind: 'numeric',
          prompt: `A ${bond} bond is worth about ${kJ} kJ/mol. What is the longest wavelength, in nm, whose photons each
carry at least that much energy?`,
          answer,
          unit: 'nm',
          solution: `Energy per bond: ${kJ * 1000} / $6.022 \\times 10^{23} = ${fmt((kJ * 1000) / AVOGADRO)}$ J.
$\\lambda = hc/E = ${fmt(PLANCK * SPEED_OF_LIGHT)} / ${fmt((kJ * 1000) / AVOGADRO)}$ m $=$ ${num(answer)} nm.
${answer < 380 ? 'That is ultraviolet: visible photons fall short.' : 'That is within or near the visible range.'}`,
          hint: 'Convert kJ/mol to J per bond, then $\\lambda = hc/E$.',
        }
      },
    },
    {
      id: 'photon-count',
      make(rng) {
        const nm = rng.pick([450, 550, 680])
        const power = rng.pick([1e-3, 1, 10, 1000])
        const answer = power / photonJ(nm)
        return {
          kind: 'numeric',
          prompt: `A light source delivers ${num(power)} W of ${nm} nm light. How many photons per second is that?`,
          answer,
          unit: 'photons/s',
          solution: `Each photon carries ${num(photonJ(nm))} J, so ${num(power)} W $\\div$ ${num(photonJ(nm))} J ≈ ${num(answer)} per second.`,
        }
      },
    },
    {
      id: 'abbe',
      make(rng) {
        const nm = rng.pick([405, 488, 550, 640])
        const NA = rng.pick([0.5, 0.9, 1.2, 1.4])
        const answer = nm / (2 * NA)
        return {
          kind: 'numeric',
          prompt: `Using $d = \\lambda / (2\\,\\text{NA})$, what is the smallest resolvable spacing for ${nm} nm light and a
lens of NA ${NA}, in nm?`,
          answer,
          unit: 'nm',
          solution: `$d = ${nm} / (2 \\times ${NA}) \\approx$ ${num(answer)} nm. Two objects closer together than this blur into one spot.`,
        }
      },
    },
    {
      id: 'why-uv',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does UV light damage DNA while visible light, which carries plenty of energy, does not?',
          options: [
            'DNA\'s bases absorb strongly near 260 nm but hardly at all in the visible, and UV photons also carry more energy per photon.',
            'UV light is more intense: there are more UV photons in sunlight than visible ones.',
            'Visible photons have more energy than UV photons, so they pass straight through DNA.',
            'UV light heats DNA until its bonds break, while visible light does not warm it.',
          ],
          correct: 0,
          solution: `A photon acts only when absorbed. DNA absorbs near 260 nm (4.8 eV, about 178 $k_BT$), and such a photon
can form new covalent bonds between neighbouring bases. Visible photons (about 1.7 to 3.3 eV) are not absorbed by DNA.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is carried by photons used in photosynthesis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-carried-by-photons-used-in-photosynthesis/',
      detail: 'E ≈ 1240/λ eV with λ in nm; 700 nm ≈ 1.8 eV ≈ 180 kJ/mol ≈ 70 kT; chlorophyll excited at ≤ 700 nm; photon worth several ATP hydrolyses.',
    },
    {
      title: 'Wikipedia, "Visible spectrum"',
      url: 'https://en.wikipedia.org/wiki/Visible_spectrum',
      detail: 'About 380 to 750 nm, 400–790 THz; violet 380–450, blue 450–485, green 500–565, red 625–750 nm.',
    },
    {
      title: 'Wikipedia, "Ultraviolet"',
      url: 'https://en.wikipedia.org/wiki/Ultraviolet',
      detail: 'UVA 315–400 nm, UVB 280–315 nm (3.94–4.43 eV), UVC 100–280 nm (4.43–12.4 eV); almost no UVC reaches the surface; over 95% of surface UV is UVA; UVB causes direct DNA damage.',
    },
    {
      title: 'Wikipedia, "Nucleic acid quantitation"',
      url: 'https://en.wikipedia.org/wiki/Nucleic_acid_quantitation',
      detail: 'Nucleic acids measured by absorbance at 260 nm.',
    },
    {
      title: 'Wikipedia, "Pyrimidine dimer"',
      url: 'https://en.wikipedia.org/wiki/Pyrimidine_dimer',
      detail: 'UV joins adjacent pyrimidines through new covalent bonds (cyclobutane dimers); repaired by nucleotide excision repair in humans.',
    },
    {
      title: 'Wikipedia, "Rhodopsin"',
      url: 'https://en.wikipedia.org/wiki/Rhodopsin',
      detail: 'Absorption maximum ≈ 500 nm; 11-cis-retinal isomerizes to all-trans; photorhodopsin forms within 200 fs.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: '≈ −47 kJ/mol in E. coli growing on glucose (≈ 20 kT).',
    },
    {
      title: 'LibreTexts Chemistry, "Bond Energies"',
      url: 'https://chem.libretexts.org/Courses/University_of_Toronto/Chemistry%3A_Physical_Principles/12%3A_Reference/12.02%3A_Bond_Energies',
      detail: 'C–C 345, C–N 290, C–H 415, S–S 215, O–H 464 kJ/mol.',
    },
    {
      title: 'Wikipedia, "Diffraction-limited system"',
      url: 'https://en.wikipedia.org/wiki/Diffraction-limited_system',
      detail: 'Abbe limit proportional to wavelength over numerical aperture; NA up to about 1.4–1.6; green light ≈ 500 nm with NA 1 gives ≈ 0.25 µm.',
    },
  ],
}
