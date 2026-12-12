import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')

/** Rayleigh range of a Gaussian beam, z_R = π w0² n / λ (Wikipedia, "Gaussian beam"); lengths in µm. */
const rayleighRange = (w0: number, lambdaUm: number, n: number) => (Math.PI * w0 * w0 * n) / lambdaUm
/** Water, the usual immersion medium for living samples (Wikipedia, "Refractive index"). */
const WATER = 1.333
/** Keller et al. 2008: multiview light-sheet recording of zebrafish at 1.5 billion voxels per minute. */
const KELLER_VOXELS_PER_MIN = 1.5e9

export const lightSheet: Topic = {
  id: 'l2-light-sheet',
  level: 2,
  unit: 'fluorescence',
  title: 'Light-sheet microscopy',
  summary: 'Light only the plane being imaged, from the side, and record it with a camera: fast, gentle enough to film embryos developing for days.',
  prereqs: ['l2-confocal'],
  minutes: 16,
  why: `Confocal microscopes bleach the whole sample to image one plane, and record it one point at a time. A light sheet
excites only the plane in focus and captures all of it in one camera frame, so it is both faster and far gentler. That
combination made it possible to film whole embryos from a single cell to a body plan (the basic layout of head, tail,
back and belly), tracking every cell, and it now
underpins most of the large developmental and whole-brain datasets later levels draw on.`,
  body: [
    {
      kind: 'text',
      md: `A zebrafish, a small striped aquarium fish, starts life as a single cell in a transparent egg. Over its first
day that cell divides again and again, and the growing ball of cells spreads, moves and folds into the outline of a
fish. Biologists would like to film every cell of that day. A confocal microscope would bleach and cook the embryo long before the end. The trick that works is to
light the embryo the way sunlight through a gap in the curtains lights a sliver of dust in a dark room: from the side,
in a thin flat sheet.`,
    },
    {
      kind: 'media',
      id: 'zebrafish-digital-embryo-embl',
      caption: 'Real light-sheet footage of a zebrafish embryo developing, assembled from hundreds of thousands of images. Each bright dot is the glowing nucleus of one cell. Notice how the cells move and multiply, and that the embryo survives being watched.',
    },
    {
      kind: 'text',
      md: `A thin **sheet** of laser light enters the specimen from the side, and a detection objective
looks at it from above, at right angles. The sheet is placed exactly in the objective's focal plane. Only molecules in that
plane are excited, so everything that glows is in focus: the optical sectioning comes from the illumination, as in
two-photon microscopy, but with ordinary one-photon excitation. A camera records the whole plane at once, and the sample
is stepped through the sheet to build a 3D stack. Each tiny box of that stack, the 3D version of a pixel, is a
**voxel**.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Each molecule is excited only when its own plane is imaged. In a widefield or confocal stack of $N$ planes, every
molecule in the cone is excited for every plane, about $N$ times. A light sheet cuts the dose by roughly that factor, and
because a camera reads a whole plane in parallel, it images 100 to 1000 times faster than point scanning.`,
    },
    {
      kind: 'text',
      md: `The geometry is old. In 1902 Siedentopf and Zsigmondy lit gold particles in glass with a sheet of
sunlight shaped by a slit, and watched them from the side: their **ultramicroscope** revealed particles smaller than the
resolution limit by the light they scattered, and Zsigmondy received a Nobel Prize in 1925. 

Fluorescence came
much later. In 1993 Voie and colleagues imaged the inner ear (cochlea) with a sheet from a **cylindrical lens** (one
curved in only one direction, like a slice of a glass rod, so it squeezes a beam into a line rather than a point), at
about 10 µm resolution. In 2004 Huisken and colleagues introduced **selective plane illumination microscopy (SPIM)**,
imaging living embryos of medaka (a small Japanese rice fish) and of the fruit fly *Drosophila* about 500 µm deep.`,
    },
    {
      kind: 'text',
      md: `How thin can the sheet be? A focused laser beam is a **Gaussian beam**: across the beam its brightness falls off
from the centre in a bell curve (a Gaussian). Like an hourglass, it narrows to its thinnest at the focus and widens
again on either side. Its narrowest half-width $w_0$ (the **waist**) is reached at the focus, and it widens by a factor $\\sqrt{2}$ within a distance

$$z_R = \\frac{\\pi w_0^2 n}{\\lambda}$$

the **Rayleigh range**. The sheet is usefully thin only over about $2z_R$, so the field of view and the thickness are tied:
$\\text{field} \\approx 2\\pi w_0^2 n/\\lambda$. Halve the thickness and the usable field shrinks fourfold. This is the
same diffraction physics as the Airy disk, seen along the beam rather than across it.`,
    },
    {
      kind: 'text',
      md: `With 488 nm light in water, a sheet with $w_0 = 0.5$ µm (about 1 µm thick) stays thin over only about 4 µm, while
covering a 300 µm embryo needs $w_0 \\approx 4$ µm, a sheet about 8 µm thick. In practice sheets of about 1 µm are used for
samples 20 to 100 µm across, and 5 to 10 µm for samples a few millimetres across. Lateral resolution is set by the
detection objective (250 to 500 nm for green light); axial resolution is set mostly by the sheet and is typically about four
times worse, unless several views from different angles are combined.`,
    },
    {
      kind: 'text',
      md: `Two inventions loosened the trade-off. **Digital scanned light-sheet microscopy (DSLM)** builds the sheet by sweeping
a thin beam rapidly up and down. In 2008 Keller and colleagues used it to record entire zebrafish embryos over the
first 24 hours of development at 1.5 billion voxels per minute, and reconstructed "digital embryos" with 55 million
entries recording where each cell's nucleus was, when it divided and where it moved. Scanning also allows non-Gaussian
beams, such as **Bessel beams** (a beam shaped by a ring-shaped opening, with a needle-like bright core), which stay
narrow over long distances but carry **side lobes**, fainter rings around the core that excite out-of-focus light.`,
    },
    {
      kind: 'media',
      id: 'zebrafish-digital-embryo-tracking-embl',
      caption: 'The digital embryo: a computer reconstruction from real light-sheet data, in which every cell is found and followed in 3D as it moves and divides. The colours mark tracked cells, not real dyes.',
    },
    {
      kind: 'text',
      md: `**Lattice light-sheet microscopy** (Chen and colleagues, 2014) builds the sheet from a two-dimensional optical
lattice, a pattern of interfering beams, like the criss-cross ripples of several overlapping pond waves, whose side
lobes largely cancel. **Dithered** (jiggled rapidly sideways so the pattern smooths into an even sheet), it gives a sheet
about 1 µm thick (full width at half maximum, the width measured where the brightness is half its peak) across a 50 µm
field, about half the thickness a Gaussian sheet can hold over that length. It reached 200 planes
per second in several colours (1000 in one), resolution of about 230 nm across and 370 nm in depth, and hundreds to
thousands of 3D volumes of single living cells.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Confocal and lattice light-sheet microscopes put similar power, about 1 to 100 µW (microwatts, millionths of a
watt), onto the sample, but the sheet
spreads it over an area $10^4$ to $10^5$ times larger. The lattice study collected nearly a hundred times more images per
specimen than typical confocal datasets. An earlier light-sheet design bleached about 100 times less than a laser-scanning
confocal.`,
    },
    {
      kind: 'text',
      md: `Gentle, fast imaging makes long experiments possible: 3D stacks every 10 seconds to 10 minutes, for days. It also
makes data. At Keller's 1.5 billion voxels per minute, stored at 2 bytes per voxel, one day of recording is about 4 TB
(terabytes, $10^{12}$ bytes, the capacity of a large laptop drive several times over). Turning that into cell tracks and
**lineage trees** (family trees showing which cell came from which by division) is now as much a computational problem as
an optical one.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Light sheets need clear samples. The sheet must cross the specimen sideways, so anything that scatters or absorbs
casts dark and bright **stripes** behind it, partly cured by pivoting the sheet through a few degrees or lighting from two
sides. Opaque tissue such as an adult mouse brain must be **fixed** (killed and preserved with chemicals that lock its
molecules in place) and chemically **cleared** (its fats washed out and its refractive index evened, so it turns glassy
and transparent; methods such as CLARITY, CUBIC and 3DISCO) first. And the side-on geometry needs special mounting, often embedding the sample in a gel cylinder.`,
    },
    {
      kind: 'text',
      md: `Light-sheet movies of embryos are where Level 6 begins: cells dividing, moving and folding into tissues, recorded
without being harmed by the act of watching. The next topic turns to single molecules, measuring how fast tagged proteins
move inside living cells.`,
    },
  ],
  worked: {
    problem: `You need a Gaussian light sheet (488 nm, in water, $n = 1.333$) that stays thin across a 300 µm zebrafish embryo, so
$2z_R = 300$ µm. (a) What waist $w_0$ and sheet thickness $2w_0$ does that require? (b) The stack has 200 planes spaced 2 µm
apart. Roughly how many times is each fluorophore illuminated, compared with 200 times for a widefield or confocal stack?
(c) At 1.5 billion voxels per minute and 2 bytes per voxel, how much data does a 24-hour recording produce?`,
    steps: [
      '$z_R = 150$ µm. Solve $z_R = \\pi w_0^2 n / \\lambda$: $w_0 = \\sqrt{150 \\times 0.488 / (\\pi \\times 1.333)} = \\sqrt{17.5} \\approx 4.2$ µm, so the sheet is about 8.4 µm thick.',
      'A fluorophore is lit while its position lies within the sheet: about $8.4/2 \\approx 4$ consecutive planes, instead of all 200. The dose falls about 50-fold.',
      'Data: $1.5 \\times 10^9 \\times 2$ bytes $= 3$ GB per minute; $\\times 60 \\times 24 \\approx 4.3 \\times 10^{12}$ bytes, about 4.3 TB per day.',
    ],
    answer: `A waist of about 4.2 µm (sheet about 8 µm thick); each fluorophore lit about 4 times instead of 200; about 4 TB of
data per day. Covering a whole embryo costs axial resolution, which is why multiview imaging and thinner, lattice-shaped
sheets were developed.`,
  },
  problems: [
    {
      id: 'sheet-length',
      make(rng) {
        const w0 = rng.pick([0.5, 1, 2, 3, 5])
        const nm = rng.pick([488, 561, 640])
        const answer = 2 * rayleighRange(w0, nm / 1000, WATER)
        return {
          kind: 'numeric',
          prompt: `A Gaussian light sheet of ${nm} nm light in water ($n = ${WATER}$) has waist $w_0 = ${w0}$ µm. Over what length, $2z_R$,
does it stay within $\\sqrt{2}$ of its thinnest, in µm? ($z_R = \\pi w_0^2 n/\\lambda$.)`,
          answer,
          unit: 'µm',
          solution: `$z_R = \\pi \\times ${w0}^2 \\times ${WATER} / ${nm / 1000} \\approx ${fmt(answer / 2)}$ µm, so $2z_R \\approx$ ${num(answer)} µm.`,
        }
      },
    },
    {
      id: 'sheet-thickness',
      make(rng) {
        const field = rng.pick([20, 50, 100, 300, 1000])
        const nm = rng.pick([488, 561])
        const lambda = nm / 1000
        const w0 = Math.sqrt(((field / 2) * lambda) / (Math.PI * WATER))
        const answer = 2 * w0
        return {
          kind: 'numeric',
          prompt: `A Gaussian sheet of ${nm} nm light in water must stay thin over a ${field} µm field ($2z_R = ${field}$ µm). What is the
sheet thickness $2w_0$, in µm?`,
          answer,
          unit: 'µm',
          solution: `$w_0 = \\sqrt{z_R \\lambda / (\\pi n)} = \\sqrt{${field / 2} \\times ${lambda} / (\\pi \\times ${WATER})} \\approx ${fmt(w0)}$ µm,
so the sheet is about ${num(answer)} µm thick. Thickness grows as the square root of the field.`,
          hint: 'Solve $z_R = \\pi w_0^2 n / \\lambda$ for $w_0$ with $z_R$ half the field.',
        }
      },
    },
    {
      id: 'dose-ratio',
      make(rng) {
        const planes = rng.pick([50, 100, 200, 400])
        const step = rng.pick([1, 2, 5])
        const sheet = rng.pick([1, 2, 4, 8])
        const lit = Math.max(1, sheet / step)
        const answer = planes / lit
        return {
          kind: 'numeric',
          prompt: `A 3D stack has ${planes} planes spaced ${step} µm apart. In a widefield or confocal microscope each fluorophore is excited
for every plane. With a light sheet ${sheet} µm thick, a fluorophore is excited only while within the sheet. By what factor
is its light dose reduced?`,
          answer,
          unit: '×',
          solution: `Light sheet: lit for about $\\max(1, ${sheet}/${step}) = ${fmt(lit)}$ planes. Conventional: ${planes}. Ratio
$${planes}/${fmt(lit)} \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'data-volume',
      make(rng) {
        const hours = rng.pick([6, 12, 24, 48])
        const bytes = rng.pick([1, 2])
        const answer = (KELLER_VOXELS_PER_MIN * bytes * 60 * hours) / 1e12
        return {
          kind: 'numeric',
          prompt: `A light-sheet microscope records 1.5 billion voxels per minute, stored at ${bytes} byte${bytes > 1 ? 's' : ''} per voxel.
How many terabytes ($10^{12}$ bytes) does a ${hours}-hour recording produce?`,
          answer,
          unit: 'TB',
          solution: `$1.5 \\times 10^9 \\times ${bytes} \\times 60 \\times ${hours} = ${fmt(answer * 1e12)}$ bytes $\\approx$ ${num(answer)} TB.`,
        }
      },
    },
    {
      id: 'volume-rate',
      make(rng) {
        const planesPerSec = rng.pick([100, 200, 1000])
        const depth = rng.pick([10, 20, 40])
        const step = rng.pick([0.2, 0.4, 0.5])
        const planes = Math.round(depth / step)
        const answer = planesPerSec / planes
        return {
          kind: 'numeric',
          prompt: `A lattice light-sheet microscope records ${planesPerSec} planes per second. A cell ${depth} µm thick is imaged with planes
${step} µm apart. How many complete 3D volumes per second is that?`,
          answer,
          unit: 'volumes/s',
          solution: `Planes per volume: $${depth}/${step} = ${planes}$. Volumes per second: $${planesPerSec}/${planes} \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'why-gentle',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why can a light-sheet microscope film a developing embryo for a day or more, when repeated confocal stacks bleach and damage it much sooner?',
          options: [
            'Only the plane being imaged is lit, so each fluorophore is excited only while its own slice is imaged, not for every plane, and the power is spread over a whole plane.',
            'Light-sheet microscopes use infrared light, which fluorophores cannot absorb and which therefore cannot bleach them.',
            'Light-sheet microscopes use a pinhole that blocks the excitation light before it reaches out-of-focus planes.',
            'The embryo is rotated continuously, so no part of it is lit for long.',
          ],
          correct: 0,
          solution: `A confocal excites the whole cone for every plane, so the dose grows with the number of planes; the sheet lights only
the plane in focus. Spreading the power over a plane instead of a point also keeps peak intensity low.`,
        }
      },
    },
    {
      id: 'thin-vs-long',
      make() {
        return {
          kind: 'choice',
          prompt: 'You make a Gaussian light sheet three times thinner to improve axial resolution. What happens to the field of view over which it stays thin?',
          options: [
            'It shrinks about ninefold, because the Rayleigh range scales as the square of the waist.',
            'It shrinks about threefold, in proportion to the waist.',
            'It is unchanged: thickness and length of a beam are independent.',
            'It grows, because a thinner beam diverges less.',
          ],
          correct: 0,
          solution: `$z_R = \\pi w_0^2 n/\\lambda$: a third of the waist gives a ninth of the range. Bessel and lattice sheets were developed to
escape this trade-off.`,
        }
      },
    },
    {
      id: 'history',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these steps in the history of side illumination in order, earliest first.',
          items: [
            'Siedentopf and Zsigmondy\'s ultramicroscope lights a slice of sample with a sheet of sunlight (1902)',
            'Orthogonal-plane fluorescence sectioning images the cochlea (1993)',
            'Selective plane illumination microscopy images live fish and fly embryos (2004)',
            'Scanned light sheets record whole zebrafish embryos for 24 hours (2008)',
            'Lattice light sheets image single living cells in 3D at subsecond intervals (2014)',
          ],
          solution: '1902, 1993, 2004, 2008, 2014: the geometry is over a century old; lasers, cameras and computing made it a tool for living embryos.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Light sheet fluorescence microscopy"',
      url: 'https://en.wikipedia.org/wiki/Light_sheet_fluorescence_microscopy',
      detail: 'Sheet usually a few hundred nm to a few µm; 100 to 1,000 times faster than point scanning; lateral resolution 250–500 nm at 525 nm; axial about 4× worse; stacks every 10 s–10 min over days; stripe artifacts and pivoting (~10°); Zsigmondy ultramicroscope, Nobel 1925; Voie et al. 1993 OPFOS of the cochlea (10 µm lateral); Huisken et al. 2004; clearing with 3DISCO, CUBIC, CLARITY; gel-cylinder mounting.',
    },
    {
      title: 'Huisken & Stainier, "Selective plane illumination microscopy techniques in developmental biology", Development 136, 1963 (2009)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2685720/',
      detail: 'Sheets ~1 µm for 20–100 µm samples, 5–10 µm for 1–5 mm samples; larger fields need thicker sheets; OCPI bleaches ~100× less than laser-scanning confocal; Huisken 2004 imaged medaka and Drosophila ~500 µm deep at 6 µm resolution; Siedentopf and Zsigmondy 1902.',
    },
    {
      title: 'Keller et al., "Reconstruction of zebrafish early embryonic development by scanned light sheet microscopy", Science 322, 1065 (2008), abstract',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18845710/',
      detail: 'DSLM recording of whole zebrafish embryos over the first 24 hours; 1.5 billion voxels per minute; digital embryos with 55 million nucleus entries.',
    },
    {
      title: 'Chen et al., "Lattice light-sheet microscopy: imaging molecules to embryos at high spatiotemporal resolution", Science 346, 1257998 (2014)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4336192/',
      detail: 'Dithered lattice sheet ~1.0 µm FWHM over 50 µm; up to 200 planes/s per colour (1000 single colour); ~230 nm x, ~370 nm z; hundreds to thousands of volumes; confocal and lattice at similar 1–100 µW over areas differing 10⁴–10⁵×; nearly two orders of magnitude more images than typical confocal datasets; Bessel side lobes add background.',
    },
    {
      title: 'Wikipedia, "Gaussian beam"',
      url: 'https://en.wikipedia.org/wiki/Gaussian_beam',
      detail: 'Rayleigh range z_R = π w0² n / λ; width √2 larger than the waist at z_R.',
    },
    {
      title: 'Wikipedia, "Refractive index"',
      url: 'https://en.wikipedia.org/wiki/Refractive_index',
      detail: 'Water 1.333.',
    },
  ],
  media: ['isoview-drosophila-time-lapse', 'drosophila-embryogenesis-keller'],
}
