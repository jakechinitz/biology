import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')

/** Rayleigh lateral resolution, nm. */
const rayleigh = (nm: number, NA: number) => (0.61 * nm) / NA
/** Abbe lateral resolution, nm. */
const abbe = (nm: number, NA: number) => nm / (2 * NA)
/** Widefield axial resolution 2nλ/NA² (Nikon MicroscopyU resolution calculator, eq. 10), nm. */
const axial = (nm: number, n: number, NA: number) => (2 * n * nm) / (NA * NA)

/** Immersion oil index (Wikipedia, "Oil immersion"). */
const OIL = 1.515

export const diffractionLimit: Topic = {
  id: 'l2-diffraction-limit',
  level: 2,
  unit: 'light-microscopy',
  title: 'The diffraction limit',
  summary: 'A lens images a point as a blurred disk about half a wavelength across, so light microscopes resolve about 200 nm sideways and 500 to 800 nm in depth.',
  prereqs: ['l2-lenses'],
  minutes: 18,
  why: `Every light microscope, however perfect its glass, blurs each point of the specimen into a small disk, and two
points closer than about 200 nm merge. That one number decides what light microscopy can show (cells, nuclei,
mitochondria) and what it cannot (ribosomes, the shape of a protein), and every clever method later in this level is a
way around it.`,
  body: [
    {
      kind: 'text',
      md: `Look at a distant street lamp through a fine net curtain, or at a star through a telescope at full
magnification: the light is not a perfect point but a small soft disk, sometimes with faint rings or a cross of
streaks. Turn up the magnification and the disk simply grows. That blur comes from the light itself, not from bad
glass.

The reason is that light is a wave, as the topic on light showed. Think of ripples on a pond reaching a gap in a harbour wall: beyond
the gap they do not travel on as a sharp-edged strip but fan out in arcs. Each point of the opening acts as a new source
of small ripples (**wavelets**), and where crests from different points meet crests they reinforce, where crests meet
troughs they cancel. In most directions they cancel only partly. This spreading is **diffraction**, and it is why the
previous topic could not promise a perfect point focus.`,
    },
    {
      kind: 'text',
      md: `Take a slit of width $D$ lit by a **plane wave** (a wave whose crests are straight, parallel lines, like light
from a very distant source) of wavelength $\\lambda$, and look at light leaving at angle
$\\theta$. Wavelets from the two edges differ in path by $D \\sin\\theta$. Split the slit into a top half and a bottom half:
when $D\\sin\\theta = \\lambda$, every wavelet in the top half has a partner in the bottom half exactly half a wavelength
behind, and the pairs cancel. So the first dark direction is

$$\\sin\\theta = \\frac{\\lambda}{D}$$

A narrower opening spreads light more. For a circular opening the same reasoning, done with a little more calculus,
gives $\\sin\\theta = 1.22\\,\\lambda/D$.`,
    },
    {
      kind: 'text',
      md: `A lens is a circular opening, so the image of a single point is not a point but a bright central spot surrounded by
faint rings: the **Airy pattern** (George Airy worked it out in 1835). About 84% of the light falls inside the first dark
ring. In a microscope, what matters is how wide a cone of light the objective accepts from the specimen. If the cone has
**half-angle** $\\alpha$ (the angle between its central line and its edge) and the space between specimen and lens has refractive index $n$, the radius of the central spot, measured in
the specimen, is

$$r = \\frac{0.61\\,\\lambda}{n \\sin\\alpha} = \\frac{0.61\\,\\lambda}{\\text{NA}}$$

$\\text{NA} = n\\sin\\alpha$ is the **numerical aperture**. The $n$ enters because the light's wavelength inside the medium is
$\\lambda/n$: a denser medium lets the lens work with shorter waves.`,
    },
    {
      kind: 'text',
      md: `Two point sources of light each make their own Airy pattern, and their intensities add. **Rayleigh's criterion**
calls them resolved when the peak of one falls on the first dark ring of the other, a separation of exactly $r$. At that
spacing the brightness midway between them dips to about 74% of a peak, a dip the eye or a camera can just pick out.
(Research microscopes record onto a digital camera: a chip covered in a grid of light-sensitive squares, the
**pixels**, each a few micrometres wide, each counting the light that lands on it.)
Closer than that, the two blur into one elongated spot.`,
    },
    {
      kind: 'sim',
      sim: 'diffraction',
      caption:
        'Two point sources imaged through a lens. Slide them together until the dip between them disappears; then raise the NA or shorten the wavelength and watch them separate again.',
    },
    {
      kind: 'text',
      md: `Ernst Abbe reached almost the same answer in 1873 by another route.

Think of the specimen as a **grating**, a
row of fine parallel lines like the grooves on a CD, spaced $d$ apart. Lit head-on, it sends light out in a straight-through beam plus diffracted beams at
$n\\sin\\theta = \\lambda/d$. An image of the lines needs at least the straight beam and one diffracted beam to get into the
objective, so $\\lambda/d \\le \\text{NA}$. Tilt the illumination so the straight beam enters at one edge of the cone and
the diffracted beam at the opposite edge, and the best case becomes

$$d = \\frac{\\lambda}{2\\,\\text{NA}}$$

Abbe's $0.5$ and Rayleigh's $0.61$ differ only in the criterion. The physics is the same: detail finer than about
half a wavelength never makes it into the lens.`,
    },
    {
      kind: 'text',
      md: `How big can NA get? In air $n = 1$, and since $\\sin\\alpha$ cannot exceed 1, dry objectives top out near
**0.95** (a cone of half-angle 72°). Fill the gap with immersion oil, $n = 1.515$, matched to the glass of the coverslip and
lens, and two things happen: the light's wavelength shrinks, and steep rays that would have been totally reflected at a
glass-to-air surface (above 41°, as in the last topic) now pass straight into the lens. Practical oil objectives reach NA
**1.4**, some 1.45 or a little more.

| NA | Rayleigh, $0.61\\lambda/\\text{NA}$ at 550 nm | Abbe, $\\lambda/2\\text{NA}$ at 550 nm |
|---|---|---|
| 0.25 (10× dry) | 1340 nm | 1100 nm |
| 0.65 (40× dry) | 520 nm | 420 nm |
| 0.95 (best dry) | 350 nm | 290 nm |
| 1.40 (oil) | 240 nm | 200 nm |`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `With visible light and the best oil objective, a light microscope resolves about **200 to 250 nm** across the
image. Along the **optical axis** (the line from specimen up through the lens, so this is depth) it is worse: a
**widefield** microscope's focal spot (the ordinary kind, which lights the whole field of view at once) is stretched to roughly $2n\\lambda/\\text{NA}^2$,
about **500 to 800 nm** depending on wavelength and how the width is defined.`,
    },
    {
      kind: 'text',
      md: `What does 200 nm buy? Set it against real objects. Three are new here.

A **microtubule** is a hollow protein
tube, one of the girders that give a cell its shape and serve as tracks for transport. A **eukaryotic ribosome** is
the protein-building machine of first-look, in the larger version our own cells carry. **GFP**, green fluorescent
protein, is a jellyfish protein that glows green when lit with blue light; biologists attach it to other molecules to
make them glow, which is what **labelled** means in the table (a later topic covers it).

| Object | Size | Through a light microscope |
|---|---|---|
| *E. coli* | about 2 µm long, 0.25 to 1 µm wide | Shape visible, barely: only a few resolution widths across |
| Mitochondrion | 0.75 to 3 µm² in cross-section | Visible as a blob or tube; its internal membranes are not |
| Microtubule | 23 to 27 nm wide | A labelled one shows as a line about 200 nm wide; two closer than that merge |
| Eukaryotic ribosome | 25 to 30 nm | A labelled one is a featureless spot |
| GFP molecule | barrel 4.2 nm long, 2.4 nm wide | Can be *detected* if it glows, never imaged |`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Resolution is not detection. A single **fluorescent** molecule (one that absorbs light of one colour and gives
out light of another, as GFP does) 4 nm across is easily seen against a dark background:
it appears as an Airy spot a few hundred nanometres across. What you cannot do is tell it from a second molecule 50 nm away. And because
the spot is symmetric, its *centre* can be located far more precisely than its width, a loophole that **super-resolution**
microscopy (methods that beat this limit) exploits later in this level.`,
    },
    {
      kind: 'text',
      md: `The two escape routes follow from the formula. Shrink $\\lambda$: fast electrons behave as waves far shorter than
visible light's, the subject of the electron microscopy unit (an electron microscope uses a beam of electrons in
place of light). Or keep visible light and cheat the
criterion, by switching neighbouring molecules on at different times so that each blur is alone when it is measured.`,
    },
  ],
  worked: {
    problem: `Microtubules in a cell are tagged with EGFP (an improved, brighter GFP), which glows green at about 507 nm, and imaged with an NA 1.40 oil
objective ($n = 1.515$). Find the Rayleigh and Abbe lateral limits and the widefield axial extent $2n\\lambda/\\text{NA}^2$.
Two microtubules run side by side 150 nm apart. Are they resolved?`,
    steps: [
      'Rayleigh: $r = 0.61 \\times 507 / 1.40 \\approx 221$ nm.',
      'Abbe: $d = 507 / (2 \\times 1.40) \\approx 181$ nm.',
      'Axial: $2 \\times 1.515 \\times 507 / 1.40^2 = 1536 / 1.96 \\approx 784$ nm, about 3.5 times the lateral figure.',
      'At 150 nm the microtubules are closer than either criterion allows, so the image shows one line, a little wider than a single microtubule\'s.',
    ],
    answer: `About 220 nm (Rayleigh), 180 nm (Abbe) and 780 nm along the axis. The pair at 150 nm appears as one
line. Each microtubule is only about 25 nm wide, so even a single one looks roughly ten times wider than it really is.`,
  },
  problems: [
    {
      id: 'rayleigh',
      make(rng) {
        const nm = rng.pick([405, 450, 488, 520, 560, 610, 650])
        const NA = rng.pick([0.25, 0.4, 0.65, 0.95, 1.2, 1.4])
        const answer = rayleigh(nm, NA)
        return {
          kind: 'numeric',
          prompt: `Light of ${nm} nm is collected by an objective of NA ${NA}. What is the Rayleigh resolution
$0.61\\lambda/\\text{NA}$, in nm?`,
          answer,
          unit: 'nm',
          solution: `$r = 0.61 \\times ${nm} / ${NA} \\approx$ ${num(answer)} nm.`,
        }
      },
    },
    {
      id: 'na-needed',
      make(rng) {
        const nm = rng.pick([450, 500, 550, 600])
        const naTrue = rng.pick([0.5, 0.7, 0.9, 1.1, 1.3])
        const d = Number(abbe(nm, naTrue).toPrecision(3))
        const answer = nm / (2 * d)
        return {
          kind: 'numeric',
          prompt: `You want to resolve lines ${d} nm apart with ${nm} nm light. Using Abbe's $d = \\lambda / (2\\,\\text{NA})$, what is the
smallest numerical aperture that will do it?`,
          answer,
          solution: `$\\text{NA} = \\lambda/(2d) = ${nm}/(2 \\times ${d}) \\approx$ ${num(answer)}. ${
            answer > 0.95 ? 'That is beyond any dry objective (about 0.95), so it needs immersion.' : 'A dry objective can reach that.'
          }`,
          hint: 'Rearrange $d = \\lambda/(2\\,\\text{NA})$ for NA.',
        }
      },
    },
    {
      id: 'from-angle',
      make(rng) {
        const { medium, n, alpha } = rng.pick([
          { medium: 'air', n: 1.0, alpha: 30 },
          { medium: 'air', n: 1.0, alpha: 64 },
          { medium: 'water', n: 1.333, alpha: 60 },
          { medium: 'water', n: 1.333, alpha: 70 },
          { medium: 'immersion oil', n: OIL, alpha: 60 },
          { medium: 'immersion oil', n: OIL, alpha: 67 },
        ])
        const nm = rng.pick([500, 550, 600])
        const NA = n * Math.sin((alpha * Math.PI) / 180)
        const answer = rayleigh(nm, NA)
        return {
          kind: 'numeric',
          prompt: `An objective accepts a cone of half-angle ${alpha}° from a specimen in ${medium} ($n = ${n}$). For ${nm} nm light,
what is its Rayleigh resolution, in nm?`,
          answer,
          unit: 'nm',
          solution: `$\\text{NA} = n\\sin\\alpha = ${n} \\times \\sin ${alpha}° \\approx ${fmt(NA)}$. Then $r = 0.61 \\times ${nm} / ${fmt(
            NA,
          )} \\approx$ ${num(answer)} nm.`,
        }
      },
    },
    {
      id: 'axial',
      make(rng) {
        const nm = rng.pick([460, 510, 520, 580, 610])
        const { n, NA, label } = rng.pick([
          { n: OIL, NA: 1.4, label: 'an NA 1.4 oil objective' },
          { n: OIL, NA: 1.3, label: 'an NA 1.3 oil objective' },
          { n: 1.333, NA: 1.2, label: 'an NA 1.2 water objective' },
          { n: 1.0, NA: 0.95, label: 'an NA 0.95 dry objective' },
        ])
        const answer = axial(nm, n, NA)
        const lateral = rayleigh(nm, NA)
        return {
          kind: 'numeric',
          prompt: `Estimate the axial extent of the focal spot, $2n\\lambda/\\text{NA}^2$, for ${nm} nm emission and ${label}
(immersion index $n = ${n}$), in nm.`,
          answer,
          unit: 'nm',
          solution: `$2 \\times ${n} \\times ${nm} / ${NA}^2 \\approx$ ${num(answer)} nm, about ${fmt(answer / lateral, 2)} times the lateral
Rayleigh width (${num(lateral)} nm). Depth is always the blurrier direction.`,
        }
      },
    },
    {
      id: 'colour-scaling',
      make(rng) {
        const long = rng.pick([610, 650, 700])
        const short = rng.pick([405, 450, 488])
        const answer = long / short
        return {
          kind: 'numeric',
          prompt: `Switching a sample from a red fluorescent label (a glowing tag) emitting at ${long} nm to a blue one at ${short} nm, with the same objective,
by what factor does the resolvable distance shrink?`,
          answer,
          unit: '×',
          solution: `Resolution is proportional to wavelength, so the factor is $${long}/${short} \\approx$ ${num(answer)}. NA cancels.`,
        }
      },
    },
    {
      id: 'airy-on-camera',
      make(rng) {
        const nm = rng.pick([510, 580, 670])
        const { M, NA } = rng.pick([
          { M: 60, NA: 1.4 },
          { M: 100, NA: 1.4 },
          { M: 40, NA: 0.95 },
          { M: 20, NA: 0.75 },
        ])
        const pixel = rng.pick([6.5, 11, 16])
        const rSample = rayleigh(nm, NA)
        const rCamera = (rSample * M) / 1000
        const answer = rCamera / pixel
        return {
          kind: 'numeric',
          prompt: `A ${M}× objective of NA ${NA} images ${nm} nm light onto a camera with ${pixel} µm pixels. How many pixels wide is
the Airy spot's radius $0.61\\lambda/\\text{NA}$ once magnified onto the camera?`,
          answer,
          unit: 'pixels',
          solution: `In the specimen $r = 0.61 \\times ${nm}/${NA} \\approx ${fmt(rSample)}$ nm. Magnified ${M}× it is
$${fmt(rSample * M)}$ nm $= ${fmt(rCamera)}$ µm on the camera, which is $${fmt(rCamera)}/${pixel} \\approx$ ${num(answer)} pixels.
${answer < 2 ? 'Fewer than about two pixels per resolution width, so the camera, not the optics, would limit the detail recorded.' : 'At least about two pixels per resolution width, so the camera does not throw away detail the optics delivered.'}`,
        }
      },
    },
    {
      id: 'resolved',
      make(rng) {
        const nm = rng.pick([450, 520, 600, 650])
        const NA = rng.pick([0.75, 0.95, 1.2, 1.4])
        const r = rayleigh(nm, NA)
        const sep = Math.round(r * rng.pick([0.5, 0.7, 1.3, 1.8]))
        const correct = sep >= r ? 0 : 1
        return {
          kind: 'choice',
          prompt: `Two fluorescent beads (tiny plastic spheres soaked in glowing dye, much smaller than the resolution limit) ${sep} nm apart emit at ${nm} nm and are imaged with an objective of NA ${NA}. By Rayleigh's
criterion, what do you see?`,
          options: [
            'Two spots with a visible dip between them: they are resolved.',
            'One elongated spot: they are closer than the resolution limit.',
            'It depends on the magnification: a stronger eyepiece would separate them.',
          ],
          correct,
          solution: `$r = 0.61 \\times ${nm}/${NA} \\approx ${fmt(r)}$ nm. The beads are ${sep} nm apart, ${
            correct === 0 ? 'more than' : 'less than'
          } $r$. Magnification cannot change this: it enlarges the blur along with everything else.`,
        }
      },
    },
    {
      id: 'why-oil',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does an oil-immersion objective resolve finer detail than the best dry objective?',
          options: [
            'Oil (n ≈ 1.515) raises the NA above 1: the wavelength in the medium is shorter, and steep rays that would be totally reflected at glass-to-air reach the lens.',
            'Oil cleans the coverslip, removing scratches that blur the image.',
            'Oil magnifies the image more, so detail appears larger.',
            'Oil absorbs out-of-focus light, so only the focal plane contributes.',
          ],
          correct: 0,
          solution: `$\\text{NA} = n\\sin\\alpha$ cannot exceed $n$. In air the limit is about 0.95; with oil of index 1.515 it reaches
about 1.4 to 1.45, cutting the resolvable distance by roughly a third.`,
        }
      },
    },
    {
      id: 'detect-not-resolve',
      make() {
        return {
          kind: 'choice',
          prompt:
            'A single GFP molecule (a barrel about 4 nm long) is visible as a bright spot in a fluorescence microscope. What does the spot tell you?',
          options: [
            'That a molecule is there and roughly where: the spot is the Airy pattern, hundreds of nm across, not the molecule\'s shape.',
            'The molecule\'s shape, because fluorescence images are sharper than the diffraction limit.',
            'Nothing: objects smaller than 200 nm cannot appear in a light microscope at all.',
            'Its exact size, by measuring the width of the spot.',
          ],
          correct: 0,
          solution: `Detection only needs enough photons against a dark background. Resolution, telling two things apart, is what
the diffraction limit forbids below about 200 nm. Every sub-resolution light source looks the same size: the Airy spot.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Airy disk"',
      url: 'https://en.wikipedia.org/wiki/Airy_disk',
      detail: 'First dark ring at sin θ ≈ 1.22 λ/d; 83.8% of power inside the first dark ring; Rayleigh criterion (maximum of one on first minimum of the other); Airy\'s 1835 treatment.',
    },
    {
      title: 'MicroscopyU (Nikon), "Microscope Resolution: Concepts, Factors and Calculation"',
      url: 'https://www.microscopyu.com/microscopy-basics/resolution',
      detail: 'Abbe r = λ/(2NA); Rayleigh r = 0.61λ/NA; real-world best about 0.25 µm at 550 nm with NA 1.35 to 1.40; table of resolution by objective NA.',
    },
    {
      title: 'Nikon MicroTools, "Resolution Calculator"',
      url: 'https://www.microscope.healthcare.nikon.com/microtools/resolution-calculator/',
      detail: 'Widefield episcopic lateral 0.61λ/NA (eq. 8) and axial 2ηλ/NA² (eq. 10).',
    },
    {
      title: 'Leica Microsystems, "Microscope Resolution: Concepts, Factors and Calculation"',
      url: 'https://www.leica-microsystems.com/science-lab/microscope-resolution-concepts-factors-and-calculation/',
      detail: 'Oil n = 1.52 gives max objective NA 1.45; dry max 0.95; lateral limit around 200 nm and axial around 500 nm; Abbe axial d = 2λ/NA² (488 nm at 514 nm, NA 1.45). Leica writes the axial formula without the immersion index n; the Nikon form 2nλ/NA² used here is larger by n (1.5 for oil).',
    },
    {
      title: 'MicroscopyU (Nikon), "Numerical Aperture"',
      url: 'https://www.microscopyu.com/microscopy-basics/numerical-aperture',
      detail: 'NA = n sin α; dry objectives rarely exceed 0.95; most oil objectives max 1.4 (theoretical 1.51 with oil n = 1.51).',
    },
    {
      title: 'Wikipedia, "Angular resolution"',
      url: 'https://en.wikipedia.org/wiki/Angular_resolution',
      detail: 'Factor 1.22 from the first dark ring; dry max NA 0.95; oil (n 1.52) max NA typically 1.45; visible-light limit about 200 nm.',
    },
    {
      title: 'Wikipedia, "Oil immersion"',
      url: 'https://en.wikipedia.org/wiki/Oil_immersion',
      detail: 'Immersion oils n_D ≈ 1.515.',
    },
    {
      title: 'Wikipedia, "Diffraction-limited system"',
      url: 'https://en.wikipedia.org/wiki/Diffraction-limited_system',
      detail: 'Ernst Abbe first stated the diffraction limit in 1873.',
    },
    {
      title: 'Wikipedia, "Escherichia coli"',
      url: 'https://en.wikipedia.org/wiki/Escherichia_coli',
      detail: 'About 2.0 µm long and 0.25 to 1.0 µm in diameter.',
    },
    {
      title: 'Wikipedia, "Mitochondrion"',
      url: 'https://en.wikipedia.org/wiki/Mitochondrion',
      detail: 'Commonly 0.75 to 3 µm² in cross-section.',
    },
    {
      title: 'Wikipedia, "Microtubule"',
      url: 'https://en.wikipedia.org/wiki/Microtubule',
      detail: 'Outer width 23 to 27 nm.',
    },
    {
      title: 'Wikipedia, "Ribosome"',
      url: 'https://en.wikipedia.org/wiki/Ribosome',
      detail: 'Eukaryotic ribosomes 25 to 30 nm in diameter.',
    },
    {
      title: 'Wikipedia, "Green fluorescent protein"',
      url: 'https://en.wikipedia.org/wiki/Green_fluorescent_protein',
      detail: 'β-barrel 42 Å long and 24 Å in diameter.',
    },
    {
      title: 'FPbase, "EGFP"',
      url: 'https://www.fpbase.org/protein/egfp/',
      detail: 'Emission maximum 507 nm.',
    },
  ],
}
