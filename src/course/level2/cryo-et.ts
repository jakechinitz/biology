import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')

const rad = (degrees: number) => (degrees * Math.PI) / 180

export const cryoEt: Topic = {
  id: 'l2-cryo-et',
  level: 2,
  unit: 'structures',
  title: 'Cryo-electron tomography: molecules in place',
  summary:
    'Tilt a frozen cell, or a 100-200 nm slice milled from one, through about ±60° and image it at each step: the tilt series becomes a 3D tomogram in which ribosomes and other large machines can be seen, counted and averaged inside the cell, now to about 3 Å.',
  prereqs: ['l2-cryo-em'],
  minutes: 20,
  why: `Single-particle cryo-EM tells you what a purified machine looks like; it cannot tell you where that machine sits in a
cell, what it is touching or what state it is in at that moment. Cryo-electron tomography images the frozen cell itself
in 3D, so molecules are seen in their native neighbourhood: Wolfgang Baumeister's "molecular sociology". It is the closest
thing yet to the dream of looking inside a living cell at molecular resolution, and its pictures underlie many later
topics, from flagellar motors to synapses.`,
  body: [
    {
      kind: 'text',
      md: `A single image of a frozen cell is a projection, with every molecule along the beam piled on top of the others. The
fix is the one medicine uses in CT scanning: look from many directions and compute the 3D object. In **cryo-electron
tomography (cryo-ET)** the stage tilts the frozen specimen, typically in steps of 2-3° from about −60° to +60°, and an
image is recorded at each angle. Aligning the images and back-projecting them gives a 3D volume, the **tomogram**.

In 2002 Baumeister's group used this on whole, unstained *Dictyostelium* amoebae and saw individual actin filaments,
their branches and membrane attachments, and single 26S proteasomes in the cytoplasm, at 5-6 nm resolution.`,
    },
    { kind: 'media', id: 'cryo-et-explainer-jensen-atlas' },
    {
      kind: 'text',
      md: `**The dose is split many ways.** The whole tilt series must fit within the damage budget of one specimen. A modern
series of 41 images (−60° to +60° in 3° steps) used about 120 e⁻/Å² in total, so each tilt image got about 3 e⁻/Å²,
less than a tenth of a typical single-particle exposure. Each image is extremely noisy; the 3D reconstruction pools them, and
later averaging pools many molecules.`,
    },
    {
      kind: 'text',
      md: `**Thickness is the hard limit.** Electrons that scatter inelastically lose energy and blur the image, and the
thicker the ice, the more of them there are. Above about 250-300 nm an energy filter is needed to remove them; at 300 kV
the practical limit is around 400-500 nm, and nothing thicker than about 1 µm can be imaged at all. Tilting makes it
worse, because the beam crosses a slab of thickness $t$ along a path of length

$$t_{\\text{eff}} = \\frac{t}{\\cos\\theta}$$

which doubles at 60°. Small bacteria such as *Mycoplasma pneumoniae*, about 160 nm thick, can be imaged whole. Most
eukaryotic cells are micrometres thick.`,
    },
    {
      kind: 'text',
      md: `**Milling a window.** The answer is **cryo-focused ion beam (FIB) milling**: inside a cold SEM, a gallium ion beam
focused to 5-10 nm and accelerated at 30 kV sputters away the cell above and below a chosen region, leaving a thin
**lamella**, typically 85-250 nm and usually under 200 nm thick, that extends over tens of micrometres. Ion-beam
alterations are expected only within about 5-20 nm of each milled face. Milling one lamella takes on the order of an hour and a half of beam
time plus preparation, so throughput, not resolution, is often the bottleneck.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Two geometric limits.** The stage cannot tilt to ±90°, so views beyond about ±60-70° are missing; in Fourier space
this leaves an unsampled **missing wedge** that stretches features along the beam direction. And a finite number of views
leaves gaps between them. Crowther's criterion says that to reconstruct an object of diameter $D$ to resolution $d$
without such gaps, you need about

$$m = \\frac{\\pi D}{d}$$

evenly spaced views. For a ribosome-sized object about 32 nm across at 3 nm, $m \\approx 34$; at 3 Å (0.3 nm) it would be
about 335, eight times more than a tilt series records. Detail at that level has to come from averaging many copies.`,
    },
    { kind: 'media', id: 'chlamydomonas-cryo-et-foerster' },
    {
      kind: 'text',
      md: `**Subtomogram averaging.** A raw tomogram resolves roughly 1-4 nm: enough to see the shapes of ribosomes, proteasomes
and filaments, not their atoms. But a cell holds thousands of copies of its big machines. Software (template matching or
neural networks such as DeepFinder) finds them, cuts out a small subvolume around each, and aligns and averages them in
3D, as single-particle analysis does in 2D. Because the copies lie at different orientations, their missing wedges point
different ways and fill each other in. Classification then splits them into states.`,
    },
    {
      kind: 'text',
      md: `The current showcase is *Mycoplasma pneumoniae*, a tiny bacterium thin enough to image without milling:

- In 2021, tilt series of intact cells (±60° in 3° steps, 120 e⁻/Å²) gave a 3.5 Å map of the 70S ribosome with an
  antibiotic bound to it, a drug seen on its target inside a cell.
- In 2022, 101,696 ribosomes from 356 tomograms were sorted into 13 structural states that match the steps of
  translation elongation, so the cycle of protein synthesis could be animated from snapshots taken inside cells. Mapping
  where each ribosome sat showed how neighbours in a polysome coordinate, through the ribosomal protein L9.
- As of December 2026 the EMDB holds an in-cell 70S ribosome map at 3.0 Å from chloramphenicol-treated cells.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**EMDB as of 11 December 2026:** ${fmtPlain(3666)} subtomogram-averaging maps and ${fmtPlain(3067)} tomograms, against
${fmtPlain(55651)} single-particle maps. Only 111 subtomogram averages (about 3%) reach 4 Å or better, and about 31% reach
10 Å. On purified test samples subtomogram averaging has reached 1.6 Å, and tilt series can match single-particle data
on the same specimen, so the gap in cells comes mainly from the specimens (thick, crowded, varied, few copies).`,
    },
    {
      kind: 'text',
      md: `**Molecular sociology.** Baumeister and colleagues used the phrase in a 2007 review for the next goal after listing a
cell's proteins: knowing how they are arranged and who works next to whom. Cryo-ET delivers it directly. Tomograms of the HeLa
cell nuclear periphery (2016) showed the native structure and organisation of cytoplasmic ribosomes, variation between
individual nuclear pore complexes, chains of nucleosomes and the filaments of the nuclear lamina, all in place. The tomogram above shows
ribosomes lining the endoplasmic reticulum and nuclear envelope of the alga *Chlamydomonas*.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Cryo-ET sees what is big and abundant. Smaller molecules are hard to pick out of a noisy, crowded tomogram; finding
them is an active research problem (one neural network, DeepFinder, located ribosomes of about 3.2 MDa and complexes of
about 550 kDa). A tomogram is also a single frozen moment of one small region: time comes only from comparing many
snapshots, and choosing *where* to mill often relies on correlated fluorescence imaging of the same frozen cell.`,
    },
  ],
  worked: {
    problem: `A cell 160 nm thick is imaged from −60° to +60° in 3° steps with a total dose of 120 e⁻/Å². How many images are
in the tilt series, what dose does each receive, and how thick is the specimen along the beam at the highest tilt?`,
    steps: [
      'Number of images: $120° / 3° = 40$ steps, plus the starting image: $41$.',
      'Dose per image: $120 / 41 \\approx 2.9$ e⁻/Å².',
      'Path at 60°: $t/\\cos 60° = 160 / 0.5 = 320$ nm.',
    ],
    answer: `41 images of about 3 e⁻/Å² each, and 320 nm of ice at the extreme tilts, twice the thickness at 0°. That is why the
highest-tilt images are the noisiest, and why thicker cells must be milled before they can be imaged at all.`,
  },
  problems: [
    {
      id: 'tilt-count',
      make(rng) {
        const range = rng.pick([45, 54, 60, 66])
        const step = rng.pick([1, 2, 3])
        const n = (2 * range) / step + 1
        return {
          kind: 'numeric',
          prompt: `A tilt series runs from −${range}° to +${range}° in ${step}° steps, recording one image at every angle including
both ends. How many images does it contain?`,
          answer: n,
          unit: 'images',
          // Exact count: rejects the fence-post error (n − 1) even for 133 images.
          tolerance: 0.001,
          solution: `Span: ${2 * range}°, divided by ${step}° = ${(2 * range) / step} steps, plus one for the starting angle: ${n} images.`,
          hint: 'Count fence posts, not gaps.',
        }
      },
    },
    {
      id: 'dose-per-tilt',
      make(rng) {
        const total = rng.pick([80, 100, 120, 140, 160])
        const n = rng.pick([31, 41, 61])
        const each = total / n
        return {
          kind: 'numeric',
          prompt: `A total dose of ${total} e⁻/Å² is divided equally among ${n} tilt images. What dose, in e⁻/Å², does each image
receive?`,
          answer: each,
          unit: 'e⁻/Å²',
          solution: `${total} / ${n} = ${num(each)} e⁻/Å², a small fraction of the tens of e⁻/Å² in one single-particle exposure.`,
        }
      },
    },
    {
      id: 'effective-thickness',
      make(rng) {
        const t = rng.pick([100, 150, 160, 200, 250])
        const angle = rng.pick([30, 45, 50, 60, 70])
        const eff = t / Math.cos(rad(angle))
        return {
          kind: 'numeric',
          prompt: `A lamella ${t} nm thick is tilted to ${angle}°. How far, in nm, does the beam travel through it?`,
          answer: eff,
          unit: 'nm',
          solution: `$t/\\cos\\theta = ${t} / ${fmt(Math.cos(rad(angle)))} =$ ${num(eff)} nm.`,
          hint: 'The path through a tilted slab is longer by $1/\\cos\\theta$.',
        }
      },
    },
    {
      id: 'crowther',
      make(rng) {
        const solveFor = rng.pick(['views', 'resolution'] as const)
        const D = rng.pick([20, 32, 50, 100])
        if (solveFor === 'views') {
          const d = rng.pick([0.3, 0.5, 1, 2])
          const m = (Math.PI * D) / d
          return {
            kind: 'numeric',
            prompt: `By Crowther's criterion $m = \\pi D / d$, how many evenly spaced views are needed to reconstruct an object
${D} nm across to a resolution of ${d} nm without gaps?`,
            answer: m,
            unit: 'views',
            solution: `$m = \\pi \\times ${D} / ${d} =$ ${num(m)} views.`,
          }
        }
        const m = rng.pick([41, 61, 81])
        const d = (Math.PI * D) / m
        return {
          kind: 'numeric',
          prompt: `With ${m} evenly spaced views, what resolution $d$ (in nm) does Crowther's criterion $m = \\pi D / d$ allow for an
object ${D} nm across?`,
          answer: d,
          unit: 'nm',
          solution: `$d = \\pi D / m = \\pi \\times ${D} / ${m} =$ ${num(d)} nm. Larger objects need more views for the same detail.`,
        }
      },
    },
    {
      id: 'missing-wedge',
      make(rng) {
        const range = rng.pick([45, 60, 65, 70])
        const missing = (100 * (90 - range)) / 90
        return {
          kind: 'numeric',
          prompt: `A single-axis tilt series covers −${range}° to +${range}° out of the full −90° to +90° needed. What percentage of the
range of viewing angles is missing?`,
          answer: missing,
          unit: '%',
          solution: `Missing: $2 \\times (90 - ${range}) = ${2 * (90 - range)}°$ out of 180°, which is ${num(missing)}%.`,
        }
      },
    },
    {
      id: 'why-mill',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why are most eukaryotic cells milled into lamellae with a focused ion beam before cryo-ET?',
          options: [
            'They are micrometres thick, and electrons cannot pass through more than a few hundred nanometres of ice usefully.',
            'The ion beam stains the proteins with gallium so they show up in the images.',
            'Milling removes the ice, so the cell can be imaged dry.',
            'Thin lamellae let the stage tilt to ±90°, which removes the missing wedge.',
          ],
          correct: 0,
          solution: `Inelastic and multiple scattering ruin images of thick specimens (beyond roughly 400-500 nm at 300 kV, and worse when
tilted). Milling leaves a vitreous window 100-200 nm thick. The stage tilt range is unchanged, so the wedge remains.`,
        }
      },
    },
    {
      id: 'in-cell-resolution',
      make() {
        return {
          kind: 'choice',
          prompt: 'Subtomogram averages from inside cells are usually coarser than single-particle maps of the same purified complex. What is the main reason?',
          options: [
            'Each copy gets only a small share of a dose spread over a thick, crowded tilt series, and copies in cells are fewer and more varied in state.',
            'Tomography uses longer-wavelength electrons than single-particle cryo-EM.',
            'Molecules inside cells are larger, so they blur more.',
            'Subtomogram averaging cannot be done at all below 1 nm, even on purified samples.',
          ],
          correct: 0,
          solution: `The physics is the same, but the dose is divided across ~40 tilts, the specimen is thicker, neighbours crowd every
particle, and molecules in cells sit in many states. On purified samples subtomogram averaging has reached 1.6 Å.`,
        }
      },
    },
    {
      id: 'workflow',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of an in-cell cryo-ET study in order.',
          items: [
            'Grow cells on an EM grid and plunge-freeze them',
            'Mill a thin lamella through the region of interest with a focused ion beam',
            'Record a tilt series, about −60° to +60°',
            'Align the images and reconstruct a tomogram',
            'Locate copies of a complex and extract subvolumes',
            'Align, average and classify the subvolumes into states',
          ],
          solution: 'Freeze, thin, image at many tilts, reconstruct, find particles, then average and classify.',
        }
      },
    },
  ],
  media: ['baumeister-kendrew-lecture-cryo-et', 'bdellovibrio-cryo-et-jensen', 'flagellar-motor-ecT-jensen-2006', 'henderson-nobel-lecture'],
  sources: [
    {
      title: 'Wikipedia, "Cryogenic electron tomography"',
      url: 'https://en.wikipedia.org/wiki/Cryogenic_electron_tomography',
      detail: 'Tilts typically every 2-3° from about −60° to +60°; angles beyond 60-70° not used; missing wedge; samples generally < ~500 nm; FIB milling to lamellae; tomograms ~1-4 nm, subtomogram averaging better; correlative cryo-fluorescence to locate targets.',
    },
    {
      title: 'Lučić, Rigort & Baumeister (2013), "Cryo-electron tomography: the challenge of doing structural biology in situ", J. Cell Biol. 202:407',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3734081/',
      detail: 'Above 250-300 nm thickness an energy filter is crucial; samples thicker than 1 µm cannot be imaged; Crowther criterion and missing wedge; FIB lamellae over tens of µm; ion damage within 5-20 nm of milled surfaces; high-pressure freezing up to 200 µm.',
    },
    {
      title: 'Lam & Villa (2021), "Practical approaches for cryo-FIB milling and applications for cellular cryo-electron tomography", Methods Mol. Biol. (2021)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8836527/',
      detail: 'Direct cryo-ET limited to ≈ 400 nm at 300 kV; lamellae < 200 nm, typically 85-250 nm; gallium beam focused to 5-10 nm at 30 kV; step times summing to ≈ 85 min of milling; throughput limited by milling.',
    },
    {
      title: 'Wikipedia, "Crowther criterion"',
      url: 'https://en.wikipedia.org/wiki/Crowther_criterion',
      detail: 'Minimum number of views m = πD/d for a particle of diameter D at resolution d (Crowther, DeRosier & Klug 1970).',
    },
    {
      title: 'Medalia et al. (2002), "Macromolecular architecture in eukaryotic cells visualized by cryoelectron tomography", Science 298:1209',
      url: 'https://doi.org/10.1126/science.1076184',
      detail: 'Dictyostelium cells; actin cross-links, branching and membrane attachment; 26S proteasomes identified at 5-6 nm resolution.',
    },
    {
      title: 'Tegunov, Xue, Dienemann, Cramer & Mahamid (2021), "Multi-particle cryo-EM refinement with M visualizes ribosome-antibiotic complex at 3.5 Å in cells", Nature Methods 18:186',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611018/',
      detail: 'Tilt range −60° to 60° in 3° steps, total 120 e⁻/Å²; intact M. pneumoniae ≈ 160 nm thick; 3.5 Å 70S ribosome with antibiotic in cells, a drug bound to its target inside a cell; tilt-series data match frame-series resolution on a purified specimen.',
    },
    {
      title: 'Xue et al. (2022), "Visualizing translation dynamics at atomic detail inside a bacterial cell", Nature 610:205',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9534751/',
      detail: '−60° to 60° in 3° steps, 120-140 e⁻/Å²; 101,696 ribosomes from 356 tomograms; 13 states; L9 mediates polysome coordination; 320 Å spherical mask for the 70S.',
    },
    {
      title: 'EMDB REST API (ebi.ac.uk/emdb/api), facet counts and searches queried 11 Dec 2026',
      url: 'https://www.ebi.ac.uk/emdb/api/facet/*%3A*?field=structure_determination_method',
      detail: 'Subtomogram averaging 3,666 (111 at ≤ 4 Å, 1,132 at ≤ 10 Å); tomography 3,067; single particle 55,651. EMD-17132: 3.0 Å 70S ribosome in chloramphenicol-treated M. pneumoniae cells; EMD-16032: 1.6 Å apoferritin by subtomogram averaging.',
    },
    {
      title: 'Robinson, Sali & Baumeister (2007), "The molecular sociology of the cell", Nature 450:973',
      url: 'https://doi.org/10.1038/nature06523',
      detail: 'How proteins interact and are spatially arranged in functional modules; cryo-ET to view complexes in action within cells.',
    },
    {
      title: 'Mahamid et al. (2016), "Visualizing the molecular sociology at the HeLa cell nuclear periphery", Science 351:969',
      url: 'https://doi.org/10.1126/science.aad8857',
      detail: 'Ribosome organisation, variation between individual nuclear pore complexes, nucleosome chains and lamina filaments in situ.',
    },
    {
      title: 'Moebel et al. (2021), "Deep learning improves macromolecule identification in 3D cellular cryo-electron tomograms", Nature Methods 18:1386',
      url: 'https://doi.org/10.1038/s41592-021-01275-4',
      detail: 'DeepFinder localises ribosomes (≈ 3.2 MDa), RuBisCO (≈ 560 kDa) and photosystem II (≈ 550 kDa) in cellular tomograms.',
    },
  ],
}
