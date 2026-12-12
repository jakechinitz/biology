import { fmt as fmtPlain, num as numPlain } from '../answers'
import { ELEMENTARY_CHARGE, PLANCK, SPEED_OF_LIGHT } from '../constants'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')
/** An exact count with thousands separators, for plain text (outside math). */
const count = (value: number) => value.toLocaleString('en-US')

/** hc/e expressed in keV·Å, about 12.398: photon wavelength in Å = HC_KEV_ANGSTROM / energy in keV. */
const HC_KEV_ANGSTROM = ((PLANCK * SPEED_OF_LIGHT) / ELEMENTARY_CHARGE / 1e3) * 1e10
/** The same, rounded as shown to learners: 12.4. */
const HC = Number(HC_KEV_ANGSTROM.toFixed(1))

const deg = (rad: number) => (rad * 180) / Math.PI
const rad = (degrees: number) => (degrees * Math.PI) / 180

/** RCSB PDB Search API counts, queried 11 Dec 2026 (see sources). */
const PDB = { total: 264050, xray: 210004, em: 38604, nmr: 14785 }
const RELEASED_2025 = { xray: 10081, em: 7197, nmr: 224 }

export const crystallography: Topic = {
  id: 'l2-crystallography',
  level: 2,
  unit: 'structures',
  title: 'X-ray crystallography: structures from spots',
  summary:
    'A crystal turns trillions of identical molecules into one diffraction pattern; Bragg\'s law converts spot angles into spacings, but the detector loses the phases, and solving that phase problem is what turns spots into an atomic model.',
  prereqs: ['l2-electron-optics', 'l1-protein-structure'],
  minutes: 20,
  why: `Most of what we know about the shapes of proteins, from the first model of myoglobin (the oxygen-storing protein
of muscle) to the pockets on proteins where drugs bind, used in Level 8 and 9, came from shining X-rays at crystals. The method rests on one line of wave physics (Bragg's law), one deep
obstacle (detectors measure intensity, not phase) and a set of clever ways around it. Understanding resolution in
ångströms lets you read any structure paper and know what its picture can and cannot show.`,
  body: [
    {
      kind: 'text',
      md: `Shine a laser pointer through a fine mesh, such as a net curtain or the fabric of an umbrella, onto a far wall.
You do not see a magnified mesh; you see a neat grid of bright dots. The spacing of the dots tells you the spacing of the
threads (finer mesh, wider-spaced dots), and their pattern tells you how the threads are woven. X-ray crystallography is
this experiment with X-rays in place of the laser and a crystal of protein in place of the curtain.

X-rays are light whose photons carry thousands of electron volts (keV) rather than visible light's two or three. They
have wavelengths around an ångström (1 Å = 0.1 nm), comparable to the spacing between bonded atoms, so in
principle they can resolve atoms. The wavelength follows from the photon energy, $\\lambda = hc/E$, which in convenient
units is

$$\\lambda\\,[\\text{in Å}] \\approx \\frac{12.4}{E\\,[\\text{in keV}]}$$

so a 12.4 keV beam has $\\lambda \\approx 1$ Å. There is no lens for X-rays good enough to
form an image of a molecule, and one molecule scatters far too weakly to measure. X-rays are also harsh: for every
useful **elastic** scattering event (one in which the X-ray bounces off without losing energy, the kind that carries
information) they deposit several hundred times more damage than electrons do. A single protein
would be destroyed long before it scattered enough photons to be seen.`,
    },
    {
      kind: 'text',
      md: `A **crystal** solves the weakness. It is the same unit, the *unit cell* containing one or a few molecules,
repeated in three dimensions like bricks in a wall or the pattern on wallpaper. Proteins can be coaxed to form such
crystals, usually tiny, by slowly concentrating a pure protein solution until the molecules stack up in order; a hypothetical crystal 0.1 mm across built from 5 nm cells holds $(10^5/5)^3 = 8 \\times
10^{12}$ of them. Waves scattered by all those copies add up in phase only in a few sharp directions and cancel
everywhere else. Instead of a faint, smooth haze, the detector records a lattice of bright **spots** (reflections), each
the sum of trillions of identical contributions.`,
    },
    {
      kind: 'text',
      md: `**Bragg's law.** Lawrence Bragg explained the spots in November 1912 by
treating the crystal as stacks of parallel planes of atoms spaced $d$ apart. A ray reflecting off one plane and a ray
reflecting off the plane below travel paths that differ by $2d\\sin\\theta$, where $\\theta$ is the glancing angle between
the beam and the planes. The two reinforce when that difference is a whole number of wavelengths:

$$n\\lambda = 2d\\sin\\theta$$

Every set of planes through the lattice gives its own spot. Planes spaced widely give spots at small angles; finely spaced
planes give spots far out. The Braggs, father and son, shared the 1915 Nobel Prize in Physics for solving crystal
structures this way, starting with table salt.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Resolution is the finest spacing whose spots you can still measure.** If usable spots reach out to a maximum angle
$\\theta_{max}$, the structure is determined to

$$d_{min} = \\frac{\\lambda}{2\\sin\\theta_{max}}$$

A well-ordered crystal keeps diffracting to wide angles; disorder and flexibility make the outer spots fade, and with them
the fine detail.`,
    },
    {
      kind: 'text',
      md: `**The phase problem.** Each spot is a wave with an **amplitude** (how strong it is) and a **phase** (how far its
crests are shifted along, measured as an angle where a full wavelength is 360°). What X-rays actually see is the
molecule's **electron density**, a 3D map of where its electrons are, which is high on atoms and low between them.

Here is the key idea, a **Fourier series**. Any repeating pattern, however complicated, can be built by adding up plain
regular ripples (sine waves) of different spacings, strengths and offsets, the way a chord is built from pure notes.

The
crystal repeats, so its electron density is exactly such a sum, and each spot measures one ripple: the spot's position
gives the ripple's spacing and direction, its brightness gives the ripple's strength. To rebuild the molecule you add the
ripples back up, and for that you need to know where each ripple's crests sit, its phase, as well as its strength. A
detector counts photons, which measures intensity, the *square* of the amplitude. The phases are lost. Wrong phases do not
just blur the map: combined with the right amplitudes they give a confident-looking map of the wrong thing, and a model
built into it tends to reinforce itself (phase bias).

Crystallographers recover phases in a few ways:

- **Heavy atoms (isomorphous replacement).** Soak crystals in solutions of heavy-metal compounds so a few electron-dense
  metal atoms bind at fixed sites without disturbing the crystal ("isomorphous" means same shape); the small changes in
  the spot intensities locate them and give starting phases, like finding your bearings from a few bright landmarks.
  Max Perutz showed this works for proteins in 1953.
- **Anomalous scattering (MAD and SAD).** Every element strongly absorbs X-rays just above a particular energy, its
  **absorption edge**. Tune the X-ray wavelength near the edge of an atom in the crystal (usually a heavier atom built
  into or soaked into the protein), and that atom scatters slightly out of step, shifting the intensities in a
  phase-revealing way. MAD and SAD use measurements at several or a single wavelength.
- **Molecular replacement.** If a related structure is already known, place it in the cell to compute starting phases.
- **Direct methods.** For small molecules, or proteins with data better than about 1.4 Å, statistical relations between
  the spots fix the phases directly.`,
    },
    {
      kind: 'text',
      md: `**What resolution buys.** The resolution of a structure tells you how much of the picture is measured and how much is
inferred:

| Resolution | What the map shows | Landmark |
|---|---|---|
| about 6 Å | the overall fold; helices as rods | myoglobin, 1957 |
| about 3 Å | the path of the chain and the larger side chains; atom positions largely inferred from known chemistry | |
| about 2 Å | side chains clearly; an atomic model can be built with confidence | myoglobin atomic model, 1959 |
| better than about 1.5-1.7 Å | individual atoms begin to separate; bound water molecules visible | |
| about 1 Å | every atom stands out | the best-ordered crystals |

A useful check on a model deposited in the Protein Data Bank (PDB, the public archive of structures) is $R_{free}$, how
badly it predicts the ~10% of spots set aside and never used in building it (like testing a forecast on data it was
not fitted to; lower is better); as a
rule of thumb it should be about the resolution in Å divided by 10, so 0.2 at 2 Å.`,
    },
    {
      kind: 'text',
      md: `Higher resolution is expensive in a precise way. The spots themselves form a regular 3D grid, the *reciprocal
lattice*: just as a finer curtain mesh gives wider-spaced dots, a bigger unit cell gives more closely packed spots.
Measuring a spot at distance $1/d$ from the centre of this grid means measuring detail of spacing $d$. The grid has one
point per $1/V$ of its volume, where $V$ is the volume of the unit cell. Measuring to resolution $d$ means
measuring every point inside a sphere of radius $1/d$, so the number of spots is about

$$N \\approx \\frac{4\\pi}{3}\\,\\frac{V}{d^3}$$

(before symmetry, which makes some spots copies of others). Going from 3 Å to 1.5 Å means measuring $2^3 = 8$ times as many
spots, each fainter than the last.`,
    },
    {
      kind: 'text',
      md: `**History in three images.** In May 1952 Rosalind Franklin and her student Raymond Gosling recorded *Photo 51*, a
**fibre diffraction** pattern of DNA (taken from a stretched fibre of many parallel DNA molecules rather than a true
crystal) that James Watson recognised as the pattern of a helix; it was among the evidence he and
Francis Crick used for the double helix in 1953. In 1957-1959 John Kendrew's group solved myoglobin from sperm whale
muscle, first
at 6 Å and then at 2 Å, using Perutz's heavy-atom phasing; Kendrew and Perutz shared the 1962 Nobel Prize in Chemistry.
Dorothy Hodgkin solved the antibiotic penicillin (1946) and vitamin B12 (1956), won the 1964 prize, and solved insulin
(the hormone that controls blood sugar) in 1969.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**The PDB as of 11 December 2026:** ${count(PDB.total)} experimentally determined structures, of which
${count(PDB.xray)} (about 80%) were solved by X-ray crystallography, ${count(PDB.em)} by electron microscopy and
${count(PDB.nmr)} by solution NMR (nuclear magnetic resonance, which works out structures from how atomic nuclei in a
dissolved protein respond to radio waves in a strong magnet). But the flow has changed: structures released in 2015 were about 2% EM; in 2025,
${count(RELEASED_2025.em)} EM structures were released against ${count(RELEASED_2025.xray)} from crystals, about 41%
of the three methods combined.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A crystal structure is one well-ordered snapshot. Parts that move are blurred or missing, neighbouring molecules in
the crystal can push **loops** (the floppy stretches of chain between helices and strands) into unnatural positions, and
**membrane proteins** (those that sit in a cell's oily membrane) are hard to crystallise at all because the detergents
needed to pull them out of the membrane and dissolve them interfere. Those limits are exactly what single-particle cryo-EM, the next topic, gets
around.`,
    },
  ],
  worked: {
    problem: `A crystal is exposed to X-rays of energy 12.4 keV, and the outermost measurable spots lie at a glancing angle of
25°. What wavelength is the beam, and to what resolution can the structure be determined?`,
    steps: [
      'Wavelength: $\\lambda \\approx 12.4 / 12.4 = 1.0$ Å.',
      'Bragg: $d_{min} = \\lambda / (2\\sin\\theta_{max}) = 1.0 / (2 \\times \\sin 25°)$.',
      '$\\sin 25° = 0.423$, so $d_{min} = 1.0 / 0.845 \\approx 1.18$ Å.',
      'That is better than 1.5 Å, so individual atoms separate in the map: their positions are measured rather than inferred.',
    ],
    answer: `$\\lambda \\approx 1$ Å and a resolution of about 1.2 Å. Note that the angle measured on the detector between the
straight-through beam and a spot is $2\\theta$, not $\\theta$; here that is 50°.`,
  },
  problems: [
    {
      id: 'bragg-d',
      make(rng) {
        const lambda = rng.pick([0.98, 1.0, 1.54])
        const theta = rng.pick([5, 10, 15, 20, 25, 30])
        const d = lambda / (2 * Math.sin(rad(theta)))
        return {
          kind: 'numeric',
          prompt: `X-rays of wavelength ${lambda} Å give a first-order ($n = 1$) Bragg reflection at a glancing angle of ${theta}°.
What is the spacing $d$ of the planes, in Å?`,
          answer: d,
          unit: 'Å',
          solution: `$d = \\lambda / (2\\sin\\theta) = ${lambda} / (2 \\times ${fmt(Math.sin(rad(theta)))}) =$ ${num(d)} Å.`,
          hint: 'Rearrange $n\\lambda = 2d\\sin\\theta$ with $n = 1$.',
        }
      },
    },
    {
      id: 'bragg-angle',
      make(rng) {
        const lambda = rng.pick([0.98, 1.0, 1.54])
        const d = rng.pick([1.5, 2, 3, 3.4, 6])
        const theta = deg(Math.asin(lambda / (2 * d)))
        return {
          kind: 'numeric',
          prompt: `At what glancing angle $\\theta$, in degrees, does a first-order reflection appear from planes ${d} Å apart
when the wavelength is ${lambda} Å?`,
          answer: theta,
          unit: '°',
          solution: `$\\sin\\theta = \\lambda/2d = ${lambda} / ${fmt(2 * d)} = ${fmt(lambda / (2 * d))}$, so $\\theta =$ ${num(theta)}°.
Finer spacings give larger angles.`,
        }
      },
    },
    {
      id: 'energy-to-wavelength',
      make(rng) {
        const keV = rng.pick([6, 8, 10, 12.4, 13.5, 17])
        const lambda = HC / keV
        return {
          kind: 'numeric',
          prompt: `A beamline (an experimental station at a synchrotron, a ring-shaped particle accelerator built to make intense X-rays) delivers X-ray photons of ${keV} keV. What is their wavelength in Å? (Use $\\lambda = hc/E$, with
$hc \\approx ${HC}$ keV·Å.)`,
          answer: lambda,
          unit: 'Å',
          solution: `$\\lambda = ${HC} / ${keV} \\approx$ ${num(lambda)} Å.`,
        }
      },
    },
    {
      id: 'resolution-limit',
      make(rng) {
        const lambda = rng.pick([0.98, 1.0, 1.54])
        const twoTheta = rng.pick([30, 40, 50, 60, 70])
        const d = lambda / (2 * Math.sin(rad(twoTheta / 2)))
        return {
          kind: 'numeric',
          prompt: `With ${lambda} Å X-rays, the outermost spots on the detector lie at ${twoTheta}° from the straight-through beam
(that angle is $2\\theta$). What resolution, in Å, does the data set reach?`,
          answer: d,
          unit: 'Å',
          solution: `$\\theta = ${twoTheta / 2}°$, so $d_{min} = ${lambda} / (2 \\sin ${twoTheta / 2}°) = ${lambda} / ${fmt(2 * Math.sin(rad(twoTheta / 2)))} =$ ${num(d)} Å.`,
          hint: 'Halve the angle first: Bragg\'s $\\theta$ is half the scattering angle.',
        }
      },
    },
    {
      id: 'spot-count',
      make(rng) {
        const from = rng.pick([4, 3.5, 3, 2.5])
        const to = rng.pick([2, 1.8, 1.5, 1.2])
        const factor = Math.pow(from / to, 3)
        return {
          kind: 'numeric',
          prompt: `Improving a crystal so that it diffracts to ${to} Å instead of ${from} Å multiplies the number of reflections to
measure by about what factor? (The count grows as $1/d^3$.)`,
          answer: factor,
          unit: '×',
          solution: `$(${from}/${to})^3 = ${fmt(from / to)}^3 \\approx$ ${num(factor)}.`,
        }
      },
    },
    {
      id: 'em-share',
      make(rng) {
        const year = rng.pick(['2025', 'total'] as const)
        const em = year === '2025' ? RELEASED_2025.em : PDB.em
        const xr = year === '2025' ? RELEASED_2025.xray : PDB.xray
        const nmr = year === '2025' ? RELEASED_2025.nmr : PDB.nmr
        const share = (100 * em) / (em + xr + nmr)
        const what = year === '2025' ? 'structures released in 2025' : 'all structures in the archive (as of December 2026)'
        return {
          kind: 'numeric',
          prompt: `Among ${what}, the PDB lists ${count(xr)} from X-ray crystallography, ${count(em)} from electron microscopy and
${count(nmr)} from solution NMR. What percentage of these three together came from electron microscopy?`,
          answer: share,
          unit: '%',
          solution: `${count(em)} / (${count(xr)} + ${count(em)} + ${count(nmr)}) = ${num(share)}%. Crystallography still dominates the
archive, but EM's share of newly released structures rose from about 2% in 2015 to about 41% in 2025.`,
        }
      },
    },
    {
      id: 'phase-problem',
      make() {
        return {
          kind: 'choice',
          prompt: 'What exactly is the "phase problem" in crystallography?',
          options: [
            'Detectors record only the intensity of each spot, so the phase of each scattered wave, needed to sum them into a density map, is lost.',
            'Proteins change phase from liquid to solid when they crystallise, which alters their structure.',
            'X-rays and electrons travel at different speeds, so their phases drift apart during the measurement.',
            'Spots from different crystals arrive out of phase, so data from several crystals cannot be merged.',
          ],
          correct: 0,
          solution: `Intensity is the square of the amplitude; the phase never reaches the detector. Heavy atoms, anomalous scattering,
a known related structure or (for small molecules) direct methods supply starting phases.`,
        }
      },
    },
    {
      id: 'what-resolution',
      make(rng) {
        const cases = [
          {
            q: 'A structure is reported at 3.5 Å. What can you trust most?',
            options: [
              'The path of the backbone and the positions of large side chains; exact atom positions are largely inferred from chemistry.',
              'The position of every hydrogen atom.',
              'Only the outline of the molecule, with no secondary structure visible.',
              'The exact position of every side-chain atom, to within 0.1 Å.',
            ],
          },
          {
            q: 'A structure is reported at 1.1 Å. Which statement fits?',
            options: [
              'Individual atoms are resolved in the map, and bound water molecules are clearly placed.',
              'Only helices are visible, as rods.',
              'The fold is visible but side chains must be guessed.',
              'The number is too large to be meaningful: good structures are reported at 10 Å or more.',
            ],
          },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: c.q,
          options: c.options,
          correct: 0,
          solution: 'Smaller numbers are finer detail: near 1 Å every atom shows; near 3-4 Å you see the chain and big side chains, and the rest is modelled.',
        }
      },
    },
    {
      id: 'resolution-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these maps from coarsest to finest detail.',
          items: [
            '6 Å: helices appear as rods (myoglobin, 1957)',
            '3.5 Å: the chain can be traced and large side chains seen',
            '2 Å: side chains clear, an atomic model built with confidence',
            '1 Å: every atom separately visible',
          ],
          solution: 'Resolution in Å is the finest spacing measured, so smaller numbers mean finer detail.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Bragg\'s law"',
      url: 'https://en.wikipedia.org/wiki/Bragg%27s_law',
      detail: 'nλ = 2d sin θ with θ the glancing angle; path-difference derivation; presented by Lawrence Bragg on 11 Nov 1912; 1915 Nobel Prize to W.H. and W.L. Bragg (NaCl, ZnS, diamond); electron and neutron wavelengths comparable to interatomic distances (≈ 150 pm).',
    },
    {
      title: 'Wikipedia, "X-ray crystallography"',
      url: 'https://en.wikipedia.org/wiki/X-ray_crystallography',
      detail:
        'Intensity ∝ |F|², phase not recorded (phase problem); direct methods for small molecules and data better than 1.4 Å; molecular replacement; MAD/SAD; heavy-atom MIR; phase/model bias; Rfree from ~10% of reflections, ≈ resolution/10 rule of thumb; myoglobin by Kendrew (1958), Nobel 1962 with Perutz; Hodgkin: penicillin 1946, vitamin B12 1956, Nobel 1964, insulin 1969; Photo 51 (Franklin, 1952); membrane proteins hard to crystallise.',
    },
    {
      title: 'Wikipedia, "John Kendrew"',
      url: 'https://en.wikipedia.org/wiki/John_Kendrew',
      detail: 'Perutz discovered in 1953 that the phase problem could be solved by multiple isomorphous replacement; myoglobin density at 6 Å by 1957 and atomic model at 2 Å by 1959 (Nature 1960).',
    },
    {
      title: 'Wikipedia, "Photo 51"',
      url: 'https://en.wikipedia.org/wiki/Photo_51',
      detail: 'Fibre diffraction image of DNA taken by Rosalind Franklin and Raymond Gosling on 2 May 1952; key evidence for the helix used by Watson and Crick (1953).',
    },
    {
      title: 'RCSB PDB-101, "Guide to understanding PDB data: Resolution"',
      url: 'https://pdb101.rcsb.org/learn/guide-to-understanding-pdb-data/resolution',
      detail: 'At about 1 Å every atom is easy to see; at 3 Å or worse only the basic contours of the chain are visible and atomic positions must be inferred; flexibility blurs detail.',
    },
    {
      title: 'Yip et al. (2020), "Atomic-resolution protein structure determination by cryo-EM", Nature 587:157',
      url: 'https://www.nature.com/articles/s41586-020-2833-4',
      detail: 'Model building becomes possible better than 4 Å; direct visualisation of atomic positions requires better than 1.5 Å.',
    },
    {
      title: 'Nakane et al. (2020), "Single-particle cryo-EM at atomic resolution", Nature 587:152',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611073/',
      detail: 'A 1.7 Å map of a membrane protein shows solvent molecules and alternative side-chain conformations; 1.22 Å apoferritin gives a genuine atomic-resolution view.',
    },
    {
      title: 'Henderson (1995), "The potential and limitations of neutrons, electrons and X-rays for atomic resolution microscopy of unstained biological molecules", Q. Rev. Biophys. 28:171',
      url: 'https://doi.org/10.1017/s003358350000305x',
      detail: 'For X-rays the damage per useful elastic scattering event is several hundred times greater than for electrons.',
    },
    {
      title: 'RCSB PDB Search API (search.rcsb.org), entry counts by exptl.method and release year, queried 11 Dec 2026',
      url: 'https://search.rcsb.org/',
      detail: 'Experimental entries 264,050: X-ray 210,004, EM 38,604, solution NMR 14,785. Released 2015: X-ray 8,589, EM 213, NMR 419. Released 2025: X-ray 10,081, EM 7,197, NMR 224.',
    },
    { title: 'Rupp, Biomolecular Crystallography: Principles, Practice, and Application to Structural Biology (2009)', detail: 'Ch. 6 (diffraction basics) and Ch. 10 (phasing)' },
  ],
}
