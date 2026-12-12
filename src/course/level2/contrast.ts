import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')

/** Culture medium refractive index used by MicroscopyU's phase-contrast introduction. */
const MEDIUM_N = 1.335
/**
 * Specific refraction increment of protein, α ≈ 0.1845 mL/g (Liu et al. 2016, Lab Chip, Table 1 footnote):
 * n rises by 0.001845 per 1% (w/v). 0.1845 mL/g = 0.1845 µm³/pg.
 */
const ALPHA = 0.1845

export const contrast: Topic = {
  id: 'l2-contrast',
  level: 2,
  unit: 'light-microscopy',
  title: 'Seeing transparent cells: phase and DIC',
  summary: 'Living cells barely absorb light but delay it; phase contrast and DIC turn that delay into brightness, so cells can be watched alive without stains.',
  prereqs: ['l2-lenses'],
  minutes: 16,
  why: `A living cell in a dish is almost invisible in an ordinary microscope: it is mostly water and absorbs very little
light. Stains fix that but kill the cell. Phase contrast, which won a Nobel Prize, and DIC let you watch cells crawl and
divide unlabelled, and their modern descendants weigh a cell's dry mass from the light alone.`,
  body: [
    {
      kind: 'text',
      md: `Put a drop of pond water or a dish of living cells under an ordinary microscope and you mostly see nothing:
faint ghostly outlines, as hard to make out as a clean glass marble at the bottom of a bath. In this plain
**brightfield** microscope, light passes up through the specimen and what you see is how much each part absorbs.

A **stained tissue section** works well: a slice of preserved tissue a few micrometres thick, soaked in coloured
dyes that stick to particular parts and absorb light. But staining kills cells. A living cell sitting in
**medium** (the nutrient broth cells are grown in) absorbs almost nothing. Chinese hamster ovary (CHO) cells, a line
of cells first taken from a hamster and grown in labs for decades, look transparent. Yet the cell does act on the
light: it delays it.`,
    },
    {
      kind: 'text',
      md: `Cells are denser than their surroundings, because they are packed with protein. Measured refractive indices
are below. **HeLa** cells are a human cell line grown in labs since 1951; the **cytoplasm** is everything inside the
cell outside the nucleus; **nucleoli** are dense spots inside the nucleus where ribosomes are assembled.

| Material | Refractive index |
|---|---|
| Water | 1.333 |
| Culture medium | about 1.335 |
| Nucleus (living HeLa cells) | 1.355 to 1.365 |
| Cytoplasm (living HeLa cells) | 1.360 to 1.390 |
| Nucleoli | 1.375 to 1.385 |
| A whole *E. coli* cell | 1.386 |

The HeLa values come from tomographic phase imaging of living cells (measuring the light's delay from many angles
and combining the views into a 3D map, as a hospital CT scanner does with X-rays). Older work held that the nucleus is denser than the
cytoplasm; these measurements put it slightly lower, so the ordering should not be taken as settled.

Light crossing a thickness $t$ of cell with index $n_c$, in a medium of index $n_m$, falls behind light that went around by an
**optical path difference** $\\text{OPD} = (n_c - n_m)\\,t$. Picture two runners side by side, one of whom has to wade
through a shallow pool: they come out with the same stride, but one is a little behind. The **phase** of a wave says
where it is in its cycle (crest, trough or in between), measured as an angle with a full wavelength as 360° or $2\\pi$
radians, so the delay is a phase lag of

$$\\varphi = 2\\pi \\frac{(n_c - n_m)\\,t}{\\lambda}$$

A cell 5 µm thick with $n_c = 1.36$ in medium of 1.335 delays the light by 125 nm, about a quarter of a wavelength.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Eyes and cameras record **intensity** (brightness), the square of the wave's **amplitude** (the height of its
crests). A pure phase shift changes when the
crests arrive, not how tall they are, so it is invisible. Every contrast method for transparent cells is a way to convert
phase into amplitude.`,
    },
    {
      kind: 'text',
      md: `Frits Zernike's insight (1930s) is clearest for a thin, weak region where $\\varphi$ is small. A convenient
picture of a wave is an arrow (its length is the amplitude, its angle is the phase) and adding two waves means adding
their arrows tip to tail. In that picture a phase shift $\\varphi$ is written $e^{i\\varphi}$, an arrow of length 1
turned by $\\varphi$, and multiplying by $i$ means turning an arrow by 90°. Write the light that passed through the
region as the unchanged wave plus a correction:

$$e^{i\\varphi} \\approx 1 + i\\varphi$$

The "1" is the **background** wave, which goes straight through as if the cell were absent. The $i\\varphi$ is a weak
**scattered** wave, and the factor $i$ means it is a quarter cycle (90°) out of step with the background. Waves 90° apart
add **in quadrature**, like perpendicular arrows: a short arrow at right angles to a long one barely changes the long
one's length (Pythagoras), so to first order in $\\varphi$ the intensity does not change at all; carried to every order it is exactly
$|e^{i\\varphi}|^2 = 1$. What little contrast an unstained cell shows in brightfield is second order, of size about $\\varphi^2$
(it comes from slight defocus or scattered light missing the objective): for $\\varphi = 0.1$, at most about 1%.
(Here $\\varphi$ is in radians: 0.1 rad is about 6°.)`,
    },
    {
      kind: 'text',
      md: `Now shift the background wave by a quarter cycle, so its arrow points exactly opposite the scattered one. The sum becomes
$1 - \\varphi$ (up to an overall phase), and the intensity $(1-\\varphi)^2 \\approx 1 - 2\\varphi$: for $\\varphi = 0.1$, a 19% darkening instead of 1%.
The contrast is now proportional to $\\varphi$, not $\\varphi^2$. Dimming the background as well, to amplitude $a$, gives
intensity relative to background $(1 - \\varphi/a)^2$, so a dimmer background boosts contrast further.`,
    },
    {
      kind: 'text',
      md: `How do you shift only the background? The background and scattered waves travel by different routes.

Below the specimen sits the **condenser**, a lens that gathers the lamp's light onto the specimen. In phase
contrast it lights the specimen through a ring-shaped opening (an **annulus**). Unscattered light from that ring is
focused by the objective into a matching ring in its **back focal plane** (a plane inside the objective, a few
millimetres behind its front lens, where light that left the specimen at the same angle comes together at the same
point), while scattered light spreads across the whole plane. A **phase
plate** there carries a ring that shifts the light passing through it by a quarter wavelength and usually transmits only
about 25% of its intensity.

Zernike received the **1953 Nobel Prize in Physics** "for his demonstration of the phase contrast
method, especially for his invention of the phase contrast microscope".`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The small-$\\varphi$ algebra is exactly where phase contrast works best: ideal specimens have path differences
below about a tenth of a wavelength. Thicker regions give bright **halos** around edges, **shade-off** (large uniform areas
fading toward their centres), and eventually contrast that reverses. Phase-contrast brightness is not a measurement of
thickness or density.`,
    },
    {
      kind: 'text',
      md: `**Differential interference contrast (DIC)**, also called Nomarski microscopy, takes another route. It uses
**polarised** light, light whose waves all vibrate in one plane (the kind polarising sunglasses pass or block). A
**birefringent** crystal is one whose refractive index depends on that plane of vibration, so it can split one beam into
two.

A prism of such crystal (a Nomarski-modified Wollaston prism) splits the light into two beams polarised at right
angles and displaced sideways (**sheared**) by about 0.2 µm, close to the smallest detail a light microscope can
resolve (the topic on the diffraction limit explains why). Each passes through a neighbouring point of the specimen; a second prism recombines them so
they **interfere**: where their crests line up they reinforce into brightness, where crest meets trough they cancel. The brightness then depends on the **difference** in optical
path between neighbouring points: DIC images the *slope* of the OPD along the shear direction.`,
    },
    {
      kind: 'text',
      md: `That gives DIC its look: cells appear lit from one side, with one edge bright and the other shadowed. The relief is
optical, not a true height map, and an edge running parallel to the shear gives no difference and vanishes. 

DIC uses the
full condenser aperture (the whole width of the condenser lens, not a ring), so it has no halo, handles thick
specimens, and gives a thin **optical section**, a sharp image of just one thin layer of the specimen, which can be
moved up and down through a cell by focusing. Its weakness is practical: plastic culture dishes are themselves birefringent and scramble the
polarisation, so living cells in them cannot be imaged well by DIC; phase contrast is the standard there. The method was
invented by Francis Smith and developed by Georges Nomarski in 1952.

| | Phase contrast | DIC |
|---|---|---|
| Signal | Phase (OPD) itself | Gradient of OPD along the shear |
| Artefacts | Halo, shade-off | Orientation dependence |
| Thick specimens | Poor | Good |
| Plastic dishes | Fine | Poor (birefringent) |`,
    },
    {
      kind: 'text',
      md: `Measure the phase properly, rather than just converting it to contrast, and it becomes a balance. Refractive
index rises in proportion to the concentration of dissolved protein, by about $\\alpha = 0.18$ mL/g (0.0018 per 1% w/v,
where 1% w/v means 1 g of protein per 100 mL).
So the OPD integrated over a cell's area gives its **dry mass** (everything but the water), $m = \\frac{1}{\\alpha}\\int \\text{OPD}\\,dA$. Conveniently,
0.1845 mL/g is 0.1845 µm³ per picogram, so an OPD in µm times an area in µm² divided by 0.1845 gives picograms. 

This
**quantitative phase imaging** follows cells growing without any label.`,
    },
    {
      kind: 'text',
      md: `Label-free imaging shows *where* matter is and how much, not *what* it is: every protein raises the refractive index
alike. To see one kind of molecule among thousands you need a label that glows, the subject of the fluorescence unit.`,
    },
  ],
  worked: {
    problem: `A cell body 4 µm thick has refractive index 1.370 in medium of 1.335. At 550 nm, what are its OPD and phase lag,
and what dry concentration does the index difference imply? At its thin edge (0.5 µm thick, same index) compare the
brightfield contrast $\\varphi^2$ with phase contrast through a ring of amplitude $a = 0.5$, using
$1 - (1-\\varphi/a)^2$.`,
    steps: [
      'OPD $= (1.370 - 1.335) \\times 4000$ nm $= 140$ nm. Phase $= 360° \\times 140/550 \\approx 92°$, about a quarter wave.',
      'Dry concentration $= \\Delta n / \\alpha = 0.035 / 0.1845 \\approx 0.19$ g/mL, about 190 mg of protein and other solids per mL.',
      'Edge: OPD $= 0.035 \\times 500 = 17.5$ nm, below a tenth of a wavelength, so the weak-phase picture applies. $\\varphi = 2\\pi \\times 17.5/550 \\approx 0.20$ rad.',
      'Brightfield: no first-order change; the second-order residue is at most about $\\varphi^2 \\approx 0.04$, a 4% change, lost in noise and dust.',
      'Phase contrast: $1 - (1 - 0.20/0.5)^2 = 1 - 0.6^2 = 0.64$, a 64% darkening.',
    ],
    answer: `140 nm of path (about 92°), a dry concentration near 190 mg/mL, and at the thin edge a 4% brightfield
contrast becomes about 64% with phase contrast.`,
  },
  problems: [
    {
      id: 'phase-lag',
      make(rng) {
        const nc = rng.pick([1.355, 1.36, 1.37, 1.38, 1.39])
        const t = rng.pick([1, 2, 3, 5, 8])
        const nm = rng.pick([500, 550, 600])
        const opd = (nc - MEDIUM_N) * t * 1000
        const answer = (360 * opd) / nm
        return {
          kind: 'numeric',
          prompt: `A region of a cell ${t} µm thick has refractive index ${nc}; the medium is ${MEDIUM_N}. By how many degrees does it
delay ${nm} nm light relative to light passing through medium alone?`,
          answer,
          unit: '°',
          solution: `OPD $= (${nc} - ${MEDIUM_N}) \\times ${t * 1000}$ nm $= ${fmt(opd)}$ nm. Phase $= 360° \\times ${fmt(opd)}/${nm} \\approx$
${num(answer)}°.`,
          hint: 'OPD $= (n_c - n_m)\\,t$; one wavelength of OPD is 360°.',
        }
      },
    },
    {
      id: 'thickness',
      make(rng) {
        const nc = rng.pick([1.36, 1.37, 1.38])
        const fraction = rng.pick([0.05, 0.1, 0.25, 0.5])
        const nm = rng.pick([500, 550])
        const answer = (fraction * nm) / (nc - MEDIUM_N) / 1000
        return {
          kind: 'numeric',
          prompt: `Quantitative phase imaging shows a cell delays ${nm} nm light by ${fraction} of a wavelength. If its refractive index is
${nc} in medium of ${MEDIUM_N}, how thick is it, in µm?`,
          answer,
          unit: 'µm',
          solution: `OPD $= ${fraction} \\times ${nm} = ${fmt(fraction * nm)}$ nm. Thickness $= \\text{OPD}/\\Delta n = ${fmt(fraction * nm)}/${fmt(
            nc - MEDIUM_N,
          )} \\approx ${fmt(answer * 1000)}$ nm $\\approx$ ${num(answer)} µm.`,
        }
      },
    },
    {
      id: 'contrast-gain',
      make(rng) {
        const phi = rng.pick([0.05, 0.1, 0.15, 0.2])
        const a = rng.pick([1, 0.5])
        const answer = (1 - (1 - phi / a) ** 2) * 100
        return {
          kind: 'numeric',
          prompt: `A thin region shifts the phase by $\\varphi = ${phi}$ rad. In phase contrast with the background shifted to oppose the
scattered wave and its amplitude set to $a = ${a}$, the region's intensity relative to background is $(1 - \\varphi/a)^2$.
By what percentage is it darker than the background?`,
          answer,
          unit: '%',
          solution: `$(1 - ${phi}/${a})^2 = ${fmt((1 - phi / a) ** 2)}$, so it is ${num(answer)}% darker. In brightfield the change
would be at most $\\varphi^2 = ${fmt(phi * phi * 100)}$%.`,
        }
      },
    },
    {
      id: 'dry-mass',
      make(rng) {
        const area = rng.pick([150, 300, 500, 800])
        const opd = rng.pick([0.05, 0.1, 0.15, 0.2])
        const answer = (area * opd) / ALPHA
        return {
          kind: 'numeric',
          prompt: `A spread-out cell covers ${area} µm² and its mean optical path difference is ${opd} µm. Using
$m = \\frac{1}{\\alpha}\\int \\text{OPD}\\,dA$ with $\\alpha = 0.1845$ µm³/pg, what is its dry mass, in pg?`,
          answer,
          unit: 'pg',
          solution: `$\\int \\text{OPD}\\,dA = ${area} \\times ${opd} = ${fmt(area * opd)}$ µm³. Divide by 0.1845 µm³/pg:
${num(answer)} pg.`,
        }
      },
    },
    {
      id: 'concentration',
      make(rng) {
        const nc = rng.pick([1.355, 1.36, 1.365, 1.375, 1.385])
        const answer = ((nc - MEDIUM_N) / ALPHA) * 1000
        return {
          kind: 'numeric',
          prompt: `A compartment has refractive index ${nc}, in medium of ${MEDIUM_N}. With a refraction increment of 0.1845 mL/g,
what concentration of dry matter (mostly protein) does that imply, in mg/mL?`,
          answer,
          unit: 'mg/mL',
          solution: `$c = \\Delta n/\\alpha = ${fmt(nc - MEDIUM_N)}/0.1845 \\approx ${fmt(answer / 1000)}$ g/mL $=$ ${num(answer)} mg/mL.`,
        }
      },
    },
    {
      id: 'why-invisible',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is an unstained living cell nearly invisible in brightfield, even though light passing through it is delayed by a quarter wavelength?',
          options: [
            'Detectors record intensity, and a pure phase delay leaves the wave\'s amplitude, and so its intensity, almost unchanged.',
            'The cell is smaller than the finest detail the microscope can resolve, so it blurs into the background.',
            'The delay is far too small to matter: a quarter wavelength is negligible compared with the cell\'s thickness.',
            'The cell absorbs light at exactly the same rate as water because it is mostly water.',
          ],
          correct: 0,
          solution: `$|e^{i\\varphi}|^2 = 1$. The information is all in the phase, which eyes and cameras cannot see until an
optical trick (a phase plate, or interference between neighbouring beams) turns it into brightness.`,
        }
      },
    },
    {
      id: 'which-method',
      make(rng) {
        const scenarios = [
          {
            prompt: 'You want to watch living fibroblasts (the flat, crawling cells of connective tissue) crawl in a standard plastic culture flask. Which method suits best?',
            correct: 0,
            why: 'Plastic is birefringent and ruins the polarisation DIC depends on; phase contrast does not use polarised light.',
          },
          {
            prompt:
              'You want to focus through a thick living embryo (an animal in its earliest stage of development, a ball of cells) and see a thin optical section without halos. Which method suits best?',
            correct: 1,
            why: 'DIC uses the full condenser aperture, so its depth of field is shallow, and it does not produce phase halos; phase contrast performs poorly on thick specimens.',
          },
        ]
        const s = rng.pick(scenarios)
        return {
          kind: 'choice',
          prompt: s.prompt,
          options: [
            'Phase contrast',
            'DIC (Nomarski)',
            'Brightfield with the condenser closed down',
            'Brightfield with a stronger eyepiece',
          ],
          correct: s.correct,
          solution: s.why,
        }
      },
    },
    {
      id: 'dic-shear',
      make() {
        return {
          kind: 'choice',
          prompt: 'In a DIC image, one long straight edge of a cell is invisible while the others show strong relief. What is the most likely reason?',
          options: [
            'The edge runs parallel to the shear direction, so neighbouring sheared beams see no path difference across it.',
            'The edge is thinner than the finest detail the microscope can resolve, so it cannot be seen.',
            'DIC only shows the cell\'s top surface, and that edge lies underneath.',
            'The cell has the same refractive index as the medium along that edge only.',
          ],
          correct: 0,
          solution: `DIC images the gradient of optical path along one direction. A feature that changes only perpendicular to that
direction gives no difference between the two beams. Rotating the specimen brings it back.`,
        }
      },
    },
    {
      id: 'zernike-explain',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two to four sentences, explain how a phase plate turns an invisible phase shift into visible contrast.',
          modelAnswer: `Light through a thin transparent region is the unchanged background wave plus a weak scattered wave a quarter
cycle out of step, and adding those gives almost the same intensity as the background alone (the change is second order
in the phase). The background and scattered light take different paths, so a phase plate in the objective's back focal
plane can shift only the background by a quarter wave. Then the two waves are exactly in step or opposed, and the
intensity changes in proportion to the phase. Dimming the background ring increases the contrast further.`,
          rubric: [
            'Splits the light into an undeviated background and a weak scattered wave about 90° out of step',
            'Explains that without the plate the intensity change is tiny (second order)',
            'States that the plate shifts only the background by a quarter wavelength, making the contrast first order',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'MicroscopyU (Nikon), "Introduction to Phase Contrast Microscopy"',
      url: 'https://www.microscopyu.com/techniques/phase-contrast/introduction-to-phase-contrast-microscopy',
      detail: 'CHO cells transparent in brightfield; cell n ≈ 1.36 vs medium 1.335; monolayer cells around 5 µm thick; scattered wave retarded ~90° (quarter wavelength); phase plate advances surround by a quarter wavelength; ring transmittance about 25%; halo, shade-off and contrast reversal.',
    },
    {
      title: 'Liu, Chin, Ser et al., "Cell refractive index for cell biology and disease diagnosis: past, present and future", Lab on a Chip 16, 634 (2016), accepted manuscript',
      url: 'https://pubs.rsc.org/en/content/getauthorversionpdf/c5lc01445j',
      detail: 'Living HeLa cells (Choi et al. 2007, tomographic phase imaging): cytoplasm 1.360–1.390, nucleus 1.355–1.365, nucleoli 1.375–1.385, departing from the earlier claim that the nucleus is higher than the cytoplasm; E. coli effective index 1.386; protein specific refraction increment 1.845 × 10⁻³ per 1% (α = 0.1845 mL/g).',
    },
    {
      title: 'Wikipedia, "Refractive index"',
      url: 'https://en.wikipedia.org/wiki/Refractive_index',
      detail: 'Water 1.333 at 20 °C, 589 nm.',
    },
    {
      title: 'Wikipedia, "Phase-contrast microscopy"',
      url: 'https://en.wikipedia.org/wiki/Phase-contrast_microscopy',
      detail: 'Scattered light from unstained specimens is phase-shifted by about −90° relative to the background; invented in the early 1930s; Zernike Nobel Prize in Physics 1953.',
    },
    {
      title: 'The Nobel Prize in Physics 1953 (nobelprize.org)',
      url: 'https://www.nobelprize.org/prizes/physics/1953/summary/',
      detail: 'Frits Zernike, "for his demonstration of the phase contrast method, especially for his invention of the phase contrast microscope".',
    },
    {
      title: 'Molecular Expressions (Florida State University), "Comparison of Phase Contrast and DIC Microscopy"',
      url: 'https://micro.magnet.fsu.edu/primer/techniques/dic/dicphasecomparison.html',
      detail: 'Ideal phase specimens below about one-tenth wavelength OPD; halos largely absent in DIC; phase-contrast aperture fixed by the annulus; DIC handles thick specimens; cells in birefringent plastic vessels cannot be imaged satisfactorily by DIC.',
    },
    {
      title: 'Wikipedia, "Differential interference contrast microscopy"',
      url: 'https://en.wikipedia.org/wiki/Differential_interference_contrast_microscopy',
      detail: 'Two orthogonally polarised beams sheared ~0.2 µm; contrast proportional to the OPD gradient along the shear; not topographic; features parallel to the shear not visible; invented by Smith, developed by Nomarski in 1952; cell in water Δn ≈ 0.05.',
    },
  ],
}
