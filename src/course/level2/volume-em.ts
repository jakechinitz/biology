import { num as numPlain } from '../answers'
import type { Topic } from '../types'

/** num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')
/** An exact count with thousands separators, for plain text (outside math). */
const count = (value: number) => value.toLocaleString('en-US')

/** Working hours in a person-year, the convention used by the FlyWire paper (Dorkenwald et al. 2024, Methods). */
const HOURS_PER_PERSON_YEAR = 2000

export const volumeEm: Topic = {
  id: 'l2-volume-em',
  level: 2,
  unit: 'electrons',
  title: 'Volume EM and connectomics',
  summary:
    'Cut or mill a stained block into thousands of slices 5-50 nm thick, image each with an electron beam, and stack them: a cubic millimetre of brain becomes about a petabyte of images, from which networks and humans trace every neuron and synapse.',
  prereqs: ['l2-sem-tem'],
  minutes: 20,
  why: `A neuron's axon (its long output wire) can wander through thousands of thin sections, and a single TEM image shows
only cross-sections of it. Volume electron microscopy images a block slice by slice and stacks the pictures into a 3D volume fine enough to
follow every wire. It has produced the complete wiring diagram of an adult fly brain and of a cubic millimetre of mouse
and human cortex (the brain's wrinkled outer layer), and its main limits are not optics but data, time and human
proofreading (people checking and correcting the computer's tracing).`,
  body: [
    {
      kind: 'text',
      md: `Imagine a bowl of cold spaghetti set in jelly, sliced like a loaf into thousands of thin slices. Each slice shows
only small round cross-sections of noodles. To follow one noodle from end to end you must line up the slices in order and
match each round section to the one directly above it, slice after slice, without jumping to a neighbouring noodle. That
is the job of volume EM, and the noodles are nerve fibres.

The brain's wiring is made of **neurons** (nerve cells). Each has a cell body, many short branching input wires
(**dendrites**) and one long output wire (the **axon**); these branches together are its **neurites**. One neuron passes
a signal to the next at a **synapse**, a tiny junction where the two touch. The full wiring diagram of a piece of brain,
every neuron and every synapse between them, is a **connectome**.

The previous topic ended on the problem: a TEM image is one projection through one slice. Cells, and above all
neurons, are three-dimensional and long. To follow a neurite you need the slice above and the slice below, aligned, for
thousands of slices. Four families of method do this, all on heavily stained, resin-embedded tissue (the **grids** and
**tape** in the table are the supports that carry the slices into the microscope):

| Method | How the next slice is made | Imaged by | Slice (z) | Notes |
|---|---|---|---|---|
| Serial-section TEM (ssTEM) | ultramicrotome cuts a ribbon of sections onto grids or tape | TEM camera, many pixels at once | 50-100 nm (40 nm in big projects) | fast imaging; sections can fold or be lost |
| Array tomography | sections laid out on a solid support | SEM | 30 nm or more | sections kept, can be re-imaged |
| Serial block-face SEM (SBF-SEM) | a diamond knife inside the SEM shaves the block face | SEM, backscattered electrons | typically 50 nm | automatic, no sections to handle (Denk and Horstmann, 2004) |
| Focused ion beam SEM (FIB-SEM) | a beam of gallium ions (charged gallium atoms) sandblasts away the face | SEM | about 5 nm | isotropic voxels (4-10 nm cubes); slow, small volumes |`,
    },
    {
      kind: 'text',
      md: `The 3D pixel of such a stack is a **voxel**: pixel size in x and y times slice thickness in z. Serial sectioning gives
*anisotropic* voxels, for example 4 × 4 × 40 nm: sharp in the image plane, ten times coarser in depth. FIB-SEM can mill
slices as thin as the pixels are wide, giving **isotropic** voxels in which a membrane running obliquely is as sharp as
one running straight down, and that makes automatic tracing much easier. The price is speed: milling and imaging a
surface a few nanometres at a time covers small volumes.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**A cubic millimetre is $10^{18}$ nm³.** At 4 × 4 × 40 nm voxels (640 nm³ each) that is

$$\\frac{10^{18}}{640} \\approx 1.6 \\times 10^{15} \\text{ voxels}$$

At one byte of grey level per voxel, about 1.6 petabytes (PB, $10^{15}$ bytes; a terabyte, TB, is $10^{12}$), before
any overlap between the separate image tiles that are stitched together to cover each slice. Halving the pixel size in x
and y alone quadruples it.`,
    },
    {
      kind: 'text',
      md: `Why such fine voxels? In brain tissue, neurites are packed membrane against membrane, and a membrane is only about
4 nm thick (a double layer of oily lipid molecules; Level 1). A tracer, human or machine, must see each membrane as a continuous line in every slice, or two
neighbouring axons merge into one. By the sampling rule of the previous topic, that pushes pixels down to a few
nanometres, and the arithmetic above turns those pixels into petabytes.`,
    },
    {
      kind: 'text',
      md: `**The landmark datasets.** Connectomics, the mapping of every neuron and synapse in a volume, has driven almost every
advance in volume EM:

| Dataset | Tissue | Imaging | Data | Result |
|---|---|---|---|---|
| *C. elegans* (White et al., 1986) | whole worm nervous system | serial-section TEM micrographs, traced by hand | | 302 neurons, about 5000 synaptic connections |
| FlyWire (2024), from the FAFB volume (2018) | whole adult fly brain, about $8 \\times 10^7$ µm³ | ssTEM, 4 × 4 × 40 nm; 7,050 sections, 21 million camera images, 16 months | about 106 TB | 139,255 neurons, $5 \\times 10^7$ synapses, more than 8,400 cell types |
| MICrONS (2025) | mouse visual cortex, 1.3 × 0.87 × 0.82 mm | ssTEM; 27,972 sections at 40 nm, 5 TEMs for about 6 months, about 4 nm pixels | about 2 PB raw | more than 200,000 cells, 0.5 billion synapses, matched to calcium imaging of about 75,000 neurons |
| H01 (2024) | human temporal cortex removed in epilepsy surgery, 1.05 mm³ | 61-beam SEM; 5,019 sections about 34 nm thick, 4 nm pixels, 326 days | 1.8 PB raw, 1.4 PB aligned | about 57,000 cells (16,087 neurons, 32,315 glia), about 150 million synapses |

*C. elegans* is a transparent worm about a millimetre long used as a standard lab animal; the fly is the fruit fly
*Drosophila*; **glia** are the brain's support cells, which are not neurons; and **calcium imaging** records which
neurons are active, using a protein that glows brighter when a neuron fires (the GFP topic), so MICrONS could compare
what the cells did with how they were wired. The fly brain, about a twelfth of a cubic millimetre, took 106 TB; the mouse and human cubes are each more than ten times
bigger, and their datasets are petabytes, as the voxel arithmetic predicts.`,
    },
    {
      kind: 'text',
      md: `**From pixels to a wiring diagram.** The images are stitched within each slice, aligned between slices, and then
**segmented** (divided up into the separate cells it contains): convolutional neural networks, the same kind of
image-recognition software that finds faces in photographs, predict, for each voxel, whether it is membrane or whether
neighbouring voxels belong to the same cell. Voxels are grouped into fragments, fragments into cells, and a second network marks synapses.
The machines make two kinds of error: **merges**, where two cells are fused, and **splits**, where one cell is broken in
pieces. People fix them by hand. FlyWire's proofreading took about 33 person-years (a person-year is one person working
full time for a year) at an average of 79 seconds per edit, compared with 50 person-years for the earlier "hemibrain"
FIB-SEM reconstruction of only part of a fly brain.`,
    },
    {
      kind: 'text',
      md: `Imaging time is the other wall. H01 was imaged at up to 190 million pixels per second with 61 electron beams working
in parallel; its 1.8 PB of raw images, about $1.8 \\times 10^{15}$ one-byte pixels, need about 110 days of pure beam time at
that rate, and the full run took 326 days, the extra being overhead beyond pure beam time. The MICrONS block needed five automated TEMs running for
six months. Scaling from cubic millimetres to whole mammalian brains therefore needs faster imaging (more beams, faster
cameras) and cheaper proofreading, and light-microscopy alternatives such as expansion (the earlier topic) are being
developed for the same reason.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A connectome is the anatomy of one animal at one moment. It shows which cells touch and how many synapses they share,
not how strong each synapse is, which chemicals turn it up or down, or what the circuit does. Level 7 returns to these datasets
and to what wiring does and does not explain.`,
    },
  ],
  worked: {
    problem: `The MICrONS volume measured 1.3 × 0.87 × 0.82 mm and was imaged at about 4 × 4 × 40 nm. Estimate its number of
voxels and its size at one byte per voxel.`,
    steps: [
      'Volume: $1.3 \\times 0.87 \\times 0.82 = 0.927$ mm³ $= 0.927 \\times 10^{18}$ nm³.',
      'Voxel volume: $4 \\times 4 \\times 40 = 640$ nm³.',
      'Voxels: $0.927 \\times 10^{18} / 640 \\approx 1.45 \\times 10^{15}$.',
      'At one byte each: $1.45 \\times 10^{15}$ bytes $\\approx 1.45$ PB.',
    ],
    answer: `About $1.4 \\times 10^{15}$ voxels, roughly 1.5 PB. The reported raw dataset was about 2 PB: real acquisitions are
larger than this estimate, partly because neighbouring image tiles must overlap to be stitched together.`,
  },
  problems: [
    {
      id: 'data-volume',
      make(rng) {
        const volume = rng.pick([0.01, 0.1, 0.5, 1, 2])
        const xy = rng.pick([4, 8, 10])
        const z = rng.pick([8, 30, 40, 50])
        const voxels = (volume * 1e18) / (xy * xy * z)
        const tb = voxels / 1e12
        return {
          kind: 'numeric',
          prompt: `A block of ${volume} mm³ is imaged with ${xy} × ${xy} nm pixels and ${z} nm slices. At one byte per voxel, how
many terabytes (1 TB = $10^{12}$ bytes) of images is that, ignoring overlaps?`,
          answer: tb,
          unit: 'TB',
          solution: `Volume: ${volume} × $10^{18}$ nm³. Voxel: ${xy} × ${xy} × ${z} = ${xy * xy * z} nm³. Voxels: ${num(voxels)}, so ${num(tb)} TB.`,
          hint: '1 mm = $10^6$ nm, so 1 mm³ = $10^{18}$ nm³.',
        }
      },
    },
    {
      id: 'imaging-days',
      make(rng) {
        const volume = rng.pick([0.1, 0.5, 1])
        const xy = 4
        const z = rng.pick([30, 35, 40])
        const rate = rng.pick([50, 100, 190, 400])
        const voxels = (volume * 1e18) / (xy * xy * z)
        const days = voxels / (rate * 1e6) / 86400
        return {
          kind: 'numeric',
          prompt: `A multibeam SEM images at ${rate} million pixels per second. How many days of pure imaging does a
${volume} mm³ block need at ${xy} × ${xy} nm pixels and ${z} nm sections? (Ignore stage moves and overlaps.)`,
          answer: days,
          unit: 'days',
          solution: `Voxels: ${volume} × $10^{18}$ / (${xy} × ${xy} × ${z}) = ${num(voxels)}. Seconds: ÷ ${num(rate * 1e6)} per s =
${num(voxels / (rate * 1e6))} s. Days: ÷ 86,400 = ${num(days)}.`,
        }
      },
    },
    {
      id: 'sections-needed',
      make(rng) {
        const depthUm = rng.pick([20, 100, 170, 500, 800])
        const thick = rng.pick([5, 30, 40, 50])
        const n = (depthUm * 1000) / thick
        return {
          kind: 'numeric',
          prompt: `How many slices ${thick} nm thick are needed to go through ${depthUm} µm of tissue?`,
          answer: n,
          unit: 'slices',
          solution: `${depthUm} µm = ${count(depthUm * 1000)} nm, divided by ${thick} nm = ${num(n)} slices.`,
        }
      },
    },
    {
      id: 'proofreading',
      make(rng) {
        const edits = rng.pick([1e5, 5e5, 1e6, 3e6, 1e7])
        const seconds = rng.pick([30, 60, 79, 120])
        const years = (edits * seconds) / 3600 / HOURS_PER_PERSON_YEAR
        return {
          kind: 'numeric',
          prompt: `A reconstruction needs ${num(edits)} proofreading edits at ${seconds} s each. With a working year of
${HOURS_PER_PERSON_YEAR} hours, how many person-years is that?`,
          answer: years,
          unit: 'person-years',
          solution: `${num(edits)} × ${seconds} s = ${num(edits * seconds)} s = ${num((edits * seconds) / 3600)} h. Divided by
${HOURS_PER_PERSON_YEAR} h per year: ${num(years)} person-years.`,
        }
      },
    },
    {
      id: 'finer-voxels',
      make(rng) {
        const cases = [
          { from: '8 × 8 × 40 nm', to: '4 × 4 × 40 nm', factor: 4, why: 'x and y halve, z unchanged: $2 \\times 2 = 4$' },
          { from: '4 × 4 × 40 nm', to: '4 × 4 × 20 nm', factor: 2, why: 'only z halves: 2' },
          { from: '8 × 8 × 8 nm', to: '4 × 4 × 4 nm', factor: 8, why: 'all three halve: $2^3 = 8$' },
          { from: '10 × 10 × 50 nm', to: '5 × 5 × 25 nm', factor: 8, why: 'all three halve: $2^3 = 8$' },
          { from: '4 × 4 × 40 nm', to: '4 × 4 × 4 nm', factor: 10, why: 'only z shrinks, tenfold: 10' },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'numeric',
          prompt: `A lab moves from ${c.from} voxels to ${c.to} voxels over the same block. By what factor does the number of
voxels (and the data, and roughly the imaging time) grow?`,
          answer: c.factor,
          unit: '×',
          solution: `Voxel count scales as 1/(voxel volume): ${c.why}.`,
        }
      },
    },
    {
      id: 'isotropic',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why do FIB-SEM datasets with isotropic voxels (for example 8 × 8 × 8 nm) make automatic segmentation easier than 4 × 4 × 40 nm serial sections?',
          options: [
            'A membrane crossing the slices at a shallow angle stays sharp, so cell boundaries can be followed in every direction.',
            'Isotropic voxels are much larger, so each one collects more electrons and the images are less noisy.',
            'FIB-SEM images are taken in transmission, so they show the inside of each slice rather than its surface.',
            'Ion milling removes the heavy-metal stain, so membranes are no longer obscured.',
          ],
          correct: 0,
          solution: `With 40 nm slices, a membrane running nearly parallel to the sections is smeared across a thick slab and can
vanish, so neighbouring cells merge. Equal resolution in x, y and z keeps boundaries sharp whatever their orientation.
(8³ = 512 nm³ against 4 × 4 × 40 = 640 nm³: the voxels are about the same size, so the gain is in shape, not in amount of data.)`,
        }
      },
    },
    {
      id: 'method-choice',
      make(rng) {
        const cases = [
          {
            q: 'You need the complete 3D shape of every organelle in one cultured cell (a cell grown in a dish), with equal sharpness in all directions.',
            options: [
              'FIB-SEM with a few-nanometre isotropic voxels',
              'Serial-section TEM at 4 × 4 × 40 nm on tape',
              'A single TEM image of a 100 nm section',
              'Secondary-electron SEM of the coated cell surface',
            ],
          },
          {
            q: 'You need a cubic millimetre of cortex at synaptic resolution within months, accepting 30-40 nm slices.',
            options: [
              'Serial sections imaged by fast automated TEMs or a multibeam SEM',
              'FIB-SEM at 4 nm isotropic voxels from a single microscope',
              'A single TEM image of the thickest section possible',
              'Secondary-electron SEM of the block surface without cutting it',
            ],
          },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: c.q + ' Which approach fits?',
          options: c.options,
          correct: 0,
          solution: `FIB-SEM gives the best, isotropic resolution but covers small volumes slowly; serial sections imaged in parallel
trade z-resolution for speed and size. A single image or a surface view gives no volume at all.`,
        }
      },
    },
    {
      id: 'pipeline',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of an EM connectomics project in order.',
          items: [
            'Fix, stain with heavy metals and embed the tissue in resin',
            'Cut or mill the block slice by slice and image each slice',
            'Stitch tiles within each slice and align the slices into a volume',
            'Segment cells and detect synapses with neural networks',
            'Proofread merges and splits by hand',
            'Read off the wiring diagram: which cell connects to which, by how many synapses',
          ],
          solution: 'Sample preparation, imaging, alignment, automatic segmentation, human correction, then the connectivity graph.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Caenorhabditis elegans"',
      url: 'https://en.wikipedia.org/wiki/Caenorhabditis_elegans',
      detail: 'A free-living transparent nematode about 1 mm in length.',
    },
    {
      title: 'Peddie et al. (2022), "Volume electron microscopy", Nature Reviews Methods Primers 2:51',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7614724/',
      detail:
        'ssTEM sections 50-100 nm; array tomography z ≥ 30 nm; in situ microtome typically 50 nm vs FIB-SEM 5 nm slices; isotropic voxels make FIB-SEM attractive for automatic segmentation; FIB-SEM at 4 nm isotropic; gas cluster ion beam SEM at 10 nm isotropic; SBF-SEM introduced by Denk and Horstmann (2004).',
    },
    {
      title: 'Dorkenwald et al. (2024), "Neuronal wiring diagram of an adult brain", Nature 634:124',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11446842/',
      detail:
        '139,255 neurons, 5 × 10⁷ chemical synapses; FAFB 4 × 4 × 40 nm ssTEM; ≈ 33 person-years of proofreading (79 s per edit, 2,000 h work year) vs 50 person-years for the hemibrain; > 8,400 cell types (Schlegel et al.).',
    },
    {
      title: 'Zheng et al. (2018), "A complete electron microscopy volume of the brain of adult Drosophila melanogaster", Cell 174:730',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6063995/',
      detail: '7,050 sections imaged; ≈ 106 TB; ≈ 21 million camera images; ≈ 16 months; brain ≈ 8 × 10⁷ µm³ and ≈ 100,000 neurons.',
    },
    {
      title: 'MICrONS Consortium (2025), "Functional connectomics spanning multiple areas of mouse visual cortex", Nature 640:435',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11981939/',
      detail:
        '1.3 × 0.87 × 0.82 mm³; 27,972 sections at nominal 40 nm; 26,652 imaged by 5 autoTEMs in ≈ 6 months; "2 Pb of raw data" at ≈ 4 nm (petabytes: the paper calls it petabyte scale, and 2 petabits would be fewer bytes than the 1.45 × 10¹⁵ voxels); > 200,000 cells, 0.5 billion synapses; calcium imaging of ≈ 75,000 neurons.',
    },
    {
      title: 'Shapson-Coe et al. (2024), "A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution", Science 384:eadk4858',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11718559/',
      detail:
        '1.05 mm³ (5,019 sections averaging 33.9 nm, 0.170 mm in total); 4 × 4 nm pixels; 61-beam Zeiss mSEM at 125-190 Mpixel/s, mostly 190; 326 days; 1.8 PB raw, 1.4 PB aligned; ≈ 57,000 cells, 16,087 neurons, 32,315 glia; 149,871,669 synapses.',
    },
    {
      title: 'Wikipedia, "Connectome"',
      url: 'https://en.wikipedia.org/wiki/Connectome',
      detail: 'C. elegans: 302 neurons and about 5000 synaptic connections; EM reconstruction by White, Southgate, Thomson and Brenner (1986).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the thickness of the cell membrane?"',
      url: 'https://book.bionumbers.org/what-is-the-thickness-of-the-cell-membrane/',
      detail: 'Overall bilayer thickness 4 nm (reported widths with protrusions 4-10 nm).',
    },
  ],
}
