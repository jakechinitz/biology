import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** A whole number with thousands separators, for counts that must be shown exactly. */
function exact(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

/** Binomial coefficient n choose k, for counting barcode words. */
function choose(n: number, k: number): number {
  let result = 1
  for (let i = 1; i <= k; i++) result = (result * (n - k + i)) / i
  return Math.round(result)
}

/** Visium capture-spot diameter and centre-to-centre spacing, µm (Wikipedia, Spatial transcriptomics). */
const VISIUM_SPOT_UM = 55
const VISIUM_PITCH_UM = 100

export const spatial: Topic = {
  id: 'l8-spatial',
  level: 8,
  unit: 'reading',
  title: 'Spatial omics',
  summary:
    'Two ways to keep the map: image thousands of genes in place by reading a binary barcode over rounds of hybridisation, or capture RNA onto a grid of barcoded spots and sequence it, trading gene coverage against resolution.',
  prereqs: ['l8-single-cell', 'l2-fluorescence'],
  minutes: 20,
  why: `Dissociating a tissue to measure its cells one at a time throws away the one variable that often explains their
state: where they were and what they were touching. A liver cell's job depends on its distance from the incoming blood
vessel; an immune cell inside a tumour behaves differently from the same cell type at its rim. Spatial methods put the
single-cell measurement back on the map, and they are the reason "cell state" is now treated as something a
neighbourhood produces rather than a property a cell carries.`,
  body: [
    {
      kind: 'text',
      md: `The ancestor of all of this is **fluorescence in situ hybridisation** (FISH), which is simple in principle.
Make a short piece of DNA whose sequence is the complement of the mRNA you are interested in and attach a fluorescent
dye to it. Fix the tissue (cross-link it chemically so nothing moves) and **permeabilise** it (make the membranes leaky so
molecules can get in), let the probe in, and it pairs with its target and nothing else. Wash away
what did not bind, and look down the microscope. With enough dye molecules per target, each individual mRNA shows up as
one bright diffraction-limited spot: **single-molecule FISH**.

What stops this from being the whole answer is the colour budget. Fluorophores have broad spectra (the fluorescence
topic), so a microscope can cleanly separate perhaps four or five dyes. One dye per gene means four or five genes, when
a cell type is defined by hundreds.`,
    },
    {
      kind: 'media',
      id: 'clathrin-pits-fluorescence-cil10105',
      caption:
        'What "one bright diffraction-limited spot per molecule" looks like down a microscope. This is a real fluorescence micrograph, and the green dots are not mRNA: they are clathrin-coated pits in human retinal cells, each a single object too small for the microscope to resolve, so each is drawn as the same small blur. A single-molecule FISH image of one gene looks like this, with one dot per mRNA.',
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The way out is to spend **rounds** instead of **colours**. Give each gene a binary word, and over $n$ rounds
of hybridisation and imaging make its probes light up in exactly the rounds where its word has a 1. A spot's pattern of
on and off across the rounds spells out which gene it is. Information grows as $2^n$ with rounds rather than linearly
with dyes.`,
    },
    {
      kind: 'check',
      prompt: `Imagine that every cell keeps its identity but the cells swap places. Which facts survive the shuffle, and
which are lost from a list of cell types?`,
      figure: 'neighbours',
      explanation: `The counts of each type stay fixed. The neighbours can change completely. A list of cells alone cannot
show whether two types meet along a narrow boundary or mingle throughout the tissue.`,
    },
    {
      kind: 'text',
      md: `**MERFISH** (Chen, Boettiger, Moffitt, Wang and Zhuang, 2015) is the method that made this work, and the
design choices are worth following because they are an error-correcting code built for a physical measurement.

Words are not assigned freely. Each is $n$ bits long with a fixed number of 1s, which keeps every gene's total
brightness the same, and the words are chosen far apart from each other in **Hamming distance** (the number of bits in
which two words differ).

- The first experiment used 16 rounds with four 1s per word, a code with minimum Hamming distance 4 (MHD4). Of the
  $\\binom{16}{4} = 1820$ words with four 1s, a subset of 140 was used, 130 for genes and 10 as deliberate
  misidentification controls. A distance-4 code detects any two-bit error and corrects any single-bit error, which
  matters because the commonest failure in the experiment is a probe not binding in one round.
- The scaled-up experiment used 14 rounds with four 1s and minimum distance 2 (MHD2), which uses every available word:
  $\\binom{14}{4} = 1001$, which is exactly the number of barcodes needed for 985 genes plus 16 misidentification
  controls. A distance-2 code detects a single-bit error but cannot correct it.

The price of the bigger library is visible in the data. With error correction the 140-gene code called about 80% of
spots and its copy numbers matched conventional single-molecule FISH at a ratio of $0.82 \\pm 0.06$. The 1001-gene MHD2
code had roughly threefold lower calling rate, and 73% of gene species passed the confidence filter against 91% for
MHD4. Sensitivity was about one copy per cell; the camera pixel corresponded to 167 nm in the sample and
round-to-round alignment was good to about 20 nm.

Later imaging methods push the gene count further: seqFISH+ (Eng and colleagues, 2019) targets up to 10,000 genes.`,
    },
    {
      kind: 'text',
      md: `**Why rounds are physically necessary, not just economical.** Count the space. A light microscope cannot separate two
points closer than about 250 nm, its **diffraction limit**, which is set by the wavelength of light. So a 10 µm by 10 µm
patch of a cell holds roughly $(10/0.25)^2 = 1600$ distinguishable positions. A
mammalian cell contains of order 200,000 mRNA molecules. If every one were lit at once, spots would overlap many times
over and nothing could be localised.

Lighting one quarter of a few hundred genes per round keeps the density low enough that individual molecules stay
separable. The combinatorial code is therefore not only a way to beat the colour budget; it is a way to beat the
crowding limit, by never having more than a fraction of the targets visible at a time. This is the same logic as the
super-resolution methods of Level 2, which get their resolution by only ever switching on a sparse subset of
fluorophores.`,
    },
    {
      kind: 'text',
      md: `**The other family: capture and sequence.** Imaging methods are *targeted*: you must choose the genes in
advance, because you must synthesise probes for them. The complementary approach keeps the whole **transcriptome**,
meaning every RNA message a cell happens to be making rather than a chosen list, and gives up resolution instead, by
moving the barcode from the molecule to the *place*.

Lay the tissue section on a surface covered in spots of DNA primers, where every spot carries its own positional
barcode. Permeabilise the tissue so its mRNA falls onto the surface directly beneath, let it be captured and
reverse-transcribed, and sequence the result. Each read now carries a barcode saying where on the slide it came from,
and the slide was photographed first, so the barcode maps back onto the image of the tissue.

| Platform | Spot size | Spacing | What that means |
|---|---|---|---|
| Visium (10x Genomics, 2019) | 55 µm | 100 µm centres, about 5,000 spots per capture area | 1-10 cells per spot: a neighbourhood, not a cell |
| Slide-seq (Broad Institute, 2019) | — | about 10 µm resolution | roughly cell-sized |
| Stereo-seq (STOmics) | 220 nm | 500 nm centres, $4 \\times 10^{8}$ spots per cm² | sub-cellular grid; several spots per cell |

Note what the Visium geometry implies. Spots of 55 µm diameter on a 100 µm pitch cover
$\\pi (27.5)^2 / 100^2 = 24\\%$ of the tissue area, so three quarters of the section falls between spots and is not
measured at all. Finer grids fix the coverage but each spot then captures less material, so the counts per spot fall
and the data gets sparser, exactly the sampling problem of the previous topic.`,
    },
    {
      kind: 'text',
      md: `| | Imaging (MERFISH, seqFISH+) | Capture and sequence (Visium, Slide-seq, Stereo-seq) |
|---|---|---|
| Genes | chosen in advance: hundreds to about 10,000 | whole transcriptome, unchosen |
| Resolution | single molecules, well below a cell | 55 µm down to sub-micron, depending on platform |
| Sensitivity | high: about one copy per cell | lower, and falls as the grid gets finer |
| Main cost | probe design and synthesis, microscope time | sequencing |
| Fails at | genes you did not think of | resolving which cell a transcript came from, on coarse grids |

In practice the two are used together: a sequencing-based run to find out which genes vary across a tissue, then an
imaging panel built from that list to see where they are, cell by cell.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Single-cell resolution" is claimed loosely in this field. A spot smaller than a cell does not by itself
assign transcripts to cells: that needs **segmentation**, drawing the boundary of each cell in the image, which is
error-prone where cells are packed or interdigitated, as in brain tissue. Mis-segmentation produces the spatial version
of a doublet: a cell that appears to express two incompatible programmes because part of its neighbour was counted
inside it.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `MERFISH: **16 rounds**, four 1s per word, $\\binom{16}{4} = 1820$ possible words, **140** used with minimum
Hamming distance 4; or **14 rounds** giving exactly $\\binom{14}{4} = 1001$ words, used for 985 genes and 16
controls at distance 2.
Calling rate about **80%** with error correction; agreement with single-molecule FISH **0.82**. Visium: **55 µm**
spots on a **100 µm** pitch covering **24%** of the area, 1-10 cells each. Stereo-seq: **220 nm** spots at **500 nm**
spacing.`,
    },
  ],
  worked: {
    problem: `You want to image 500 genes with a combinatorial code that uses four 1s per word and a minimum Hamming
distance of 4, so that single-round failures can be corrected. Roughly how many rounds of hybridisation do you need?
Compare with the number you would need if you gave each gene its own round.`,
    steps: [
      'Words with exactly four 1s in $n$ bits number $\\binom{n}{4}$. For $n = 12$ that is 495, just short; for $n = 13$ it is 715.',
      'But a distance-4 subset uses only a fraction of those words. MERFISH took 140 of the 1820 words available at $n = 16$, which is 7.7%.',
      'Applying a similar fraction, 500 genes needs roughly $500 / 0.077 \\approx 6500$ available words, so $\\binom{n}{4} \\gtrsim 6500$: $n = 21$ gives 5985 and $n = 22$ gives 7315.',
      'So about 22 rounds of imaging, against 500 rounds (or 500 separable colours) for one gene at a time.',
    ],
    answer: `About 22 rounds. The gain is roughly exponential in rounds, which is why combinatorial coding, not better
dyes, is what made multiplexed imaging possible. The exact number depends on how sparse the chosen code is, which is
the price paid for error correction.`,
  },
  problems: [
    {
      id: 'codewords',
      make(rng) {
        const bits = rng.pick([12, 14, 16, 18, 20])
        const ones = rng.pick([2, 3, 4])
        const answer = choose(bits, ones)
        return {
          kind: 'numeric',
          prompt: `A combinatorial imaging code uses ${bits} rounds of hybridisation, and each gene's barcode has exactly
${ones} rounds in which it lights up. How many different barcodes are possible?`,
          answer,
          unit: 'barcodes',
          solution: `$\\binom{${bits}}{${ones}} =$ ${num(answer)}. Fixing the number of 1s keeps every gene's total brightness
equal, at the cost of using fewer than the $2^{${bits}} =$ ${num(2 ** bits)} words a free binary code would allow.`,
          hint: 'Choose which rounds are the "on" rounds.',
        }
      },
    },
    {
      id: 'rounds-needed',
      make(rng) {
        const genes = rng.pick([200, 500, 1000, 2000, 5000])
        let n = 4
        while (choose(n, 4) < genes) n++
        return {
          kind: 'numeric',
          prompt: `Using barcodes of exactly four "on" rounds, what is the smallest number of rounds that gives at least
${num(genes)} distinct barcodes?`,
          answer: n,
          unit: 'rounds',
          tolerance: 0.02,
          solution: `We need $\\binom{n}{4}$ to be at least ${exact(genes)}. At $n = ${n - 1}$, $\\binom{${n - 1}}{4} = ${exact(choose(n - 1, 4))}$,
which is too few; at $n = ${n}$, $\\binom{${n}}{4} = ${exact(choose(n, 4))}$. So ${n} rounds.`,
          hint: 'Increase $n$ until the binomial coefficient is big enough.',
        }
      },
    },
    {
      id: 'visium-coverage',
      make(rng) {
        const spot = rng.pick([VISIUM_SPOT_UM, 100, 20, 10])
        const pitch = rng.pick([VISIUM_PITCH_UM, 200, 25])
        const valid = spot <= pitch ? spot : pitch
        const answer = ((Math.PI * (valid / 2) ** 2) / pitch ** 2) * 100
        return {
          kind: 'numeric',
          prompt: `A spatial capture slide has circular spots of ${valid} µm diameter on a square grid with ${pitch} µm between
spot centres. What percentage of the tissue area sits on a spot?`,
          answer,
          unit: '%',
          solution: `Spot area: $\\pi (${valid / 2})^2 =$ ${num(Math.PI * (valid / 2) ** 2)} µm². Area per grid square:
$${pitch}^2 =$ ${num(pitch ** 2)} µm². Ratio: ${num(answer / 100)}, i.e. ${num(answer)}%. Even a perfectly packed grid of
circles reaches only about 78%.`,
          hint: 'Compare the area of one circle with the area of the square it sits in.',
        }
      },
    },
    {
      id: 'spots-per-area',
      make(rng) {
        const pitchUm = rng.pick([0.5, 1, 2, 10, 50, 100])
        const sideUm = rng.pick([100, 500, 1000])
        const answer = (sideUm / pitchUm) ** 2
        return {
          kind: 'numeric',
          prompt: `Barcoded capture spots sit on a square grid with ${pitchUm} µm between centres. How many spots fall under a
piece of tissue ${sideUm} µm on a side?`,
          answer,
          unit: 'spots',
          solution: `Spots per side: ${sideUm}/${pitchUm} $=$ ${num(sideUm / pitchUm)}. Squared: ${num(answer)} spots. A 0.5 µm
pitch gives 4 spots per µm², which is $4 \\times 10^{8}$ per cm², the figure quoted for Stereo-seq.`,
        }
      },
    },
    {
      id: 'detection-efficiency',
      make(rng) {
        const trueCopies = rng.pick([20, 50, 100, 400])
        const ratio = rng.pick([0.82, 0.8, 0.5, 0.25])
        const answer = trueCopies * ratio
        return {
          kind: 'numeric',
          prompt: `A gene is present at ${num(trueCopies)} copies per cell. A multiplexed imaging method recovers counts that
are on average ${ratio} times the true number. How many copies does it report?`,
          answer,
          unit: 'copies per cell',
          solution: `${num(trueCopies)} $\\times$ ${ratio} $=$ ${num(answer)}. MERFISH's measured ratio against conventional
single-molecule FISH was $0.82 \\pm 0.06$, so most but not all molecules are counted; a constant efficiency is tolerable because
comparisons between cells are unaffected.`,
        }
      },
    },
    {
      id: 'crowding-limit',
      make(rng) {
        const sideUm = rng.pick([5, 10, 20])
        const resUm = rng.pick([0.2, 0.25, 0.3])
        const answer = (sideUm / resUm) ** 2
        return {
          kind: 'numeric',
          prompt: `A microscope resolves two points ${resUm} µm apart. How many separately resolvable positions are there in a
${sideUm} µm by ${sideUm} µm patch of tissue?`,
          answer,
          unit: 'positions',
          solution: `$(${sideUm}/${resUm})^2 = ${fmt(sideUm / resUm)}^2 =$ ${num(answer)} positions. Compare with the roughly
200,000 mRNA molecules in a mammalian cell: only a small fraction may be lit at once, which is why the barcode is read over
many rounds.`,
          hint: 'Count resolvable spots along one side, then square.',
        }
      },
    },
    {
      id: 'targeted-vs-untargeted',
      make(rng) {
        const task = rng.pick([
          {
            q: 'find out which genes distinguish the cells at the edge of a tumour from those at its centre, with no prior hypothesis about which genes those are',
            right:
              'A capture-and-sequence method, because it measures the whole transcriptome without choosing genes in advance; the cost is that each spot covers several cells.',
            wrong: [
              'MERFISH, because imaging has the higher sensitivity and therefore detects unexpected genes more reliably.',
              'Single-cell RNA sequencing of the dissociated tumour, because the edge and the centre cells remain distinguishable afterwards.',
              'Single-molecule FISH for five candidate genes, because a focused panel gives cleaner statistics.',
            ],
          },
          {
            q: 'measure, for 300 genes you have already chosen, which individual cell in a dense brain region expresses each one',
            right:
              'A combinatorial imaging method such as MERFISH, because it localises individual molecules well below cell size and 300 genes fit comfortably in a coded panel.',
            wrong: [
              'Visium, because 55 µm spots on a 100 µm pitch give whole-transcriptome coverage of every cell.',
              'Bulk RNA sequencing of the dissected region, because the genes are already known.',
              'Single-cell RNA sequencing, because its capture efficiency is higher than that of imaging methods.',
            ],
          },
        ])
        return {
          kind: 'choice',
          prompt: `Which spatial approach fits this job: ${task.q}?`,
          options: [task.right, ...task.wrong],
          correct: 0,
          solution: `The dividing line is whether you can name the genes in advance. If you can, image them and get resolution.
If you cannot, sequence everything and accept a coarser grid.`,
        }
      },
    },
    {
      id: 'error-correction-choice',
      make() {
        return {
          kind: 'choice',
          prompt:
            'Why are MERFISH barcodes chosen to differ from one another in at least four of their bits, rather than using every available word?',
          options: [
            'The commonest failure is a probe not binding in one round, which flips one bit; with a minimum distance of 4 such a word is still closer to its true barcode than to any other, so the error can be corrected.',
            'Words that differ in fewer bits fluoresce at different brightnesses, which would bias the counts.',
            'A larger minimum distance allows more genes to be encoded in the same number of rounds.',
            'It keeps the number of "on" rounds the same for every gene, which is what equalises the signal.',
          ],
          correct: 0,
          solution: `Distance 4 gives single-error correction and two-error detection. It costs words: only 140 of the 1820
available at 16 rounds were usable. The equal-brightness property comes separately, from fixing the number of 1s per word.`,
        }
      },
    },
    {
      id: 'merfish-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of a MERFISH experiment in order.',
          items: [
            'Assign each target gene a binary barcode with a fixed number of 1s and a large minimum Hamming distance',
            'Fix and permeabilise the tissue, then hybridise encoding probes that carry each gene\'s barcode as readout sequences',
            'Hybridise the dye-labelled readout probe for round 1, image the whole field, then strip the dye',
            'Repeat for every round, so each molecule produces an on/off pattern across the images',
            'Align the rounds, read each spot\'s word, and correct single-bit errors to call the gene',
          ],
          solution:
            'The code is designed first, because the encoding probes have to carry it. Everything after that is one round of imaging per bit, then decoding.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Chen, Boettiger, Moffitt, Wang & Zhuang (2015), "Spatially resolved, highly multiplexed RNA profiling in single cells", Science 348:aaa6090',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4662681/',
      detail:
        '140 genes (130 encoded plus 10 misidentification controls) with a 16-bit MHD4 code, four 1s per word, read over 16 hybridisation rounds; 1001 genes (985 encoded plus 16 controls) with a 14-bit MHD2 code over 14 rounds; MHD4 detects two-bit and corrects single-bit errors, MHD2 detects only; calling rate about 80% after error correction, which raised molecule counts about fourfold; copy numbers matched conventional smFISH at 0.82 ± 0.06; 73% of species passed the confidence filter for MHD2 against 91% for MHD4; sensitivity about one copy per cell; camera pixel 167 nm in the sample plane; round-to-round alignment error about 20 nm; about 15% of molecules outside the focal range.',
    },
    {
      title: 'Wikipedia, "Spatial transcriptomics"',
      url: 'https://en.wikipedia.org/wiki/Spatial_transcriptomics',
      detail:
        'Visium (10x Genomics, launched 2019): spots 55 µm in diameter, centres about 100 µm apart, roughly 5,000 barcoded spots per capture area, each capturing mRNA from about 1-10 cells. Slide-seq (Broad Institute, 2019): about 10 µm resolution. Stereo-seq (STOmics): spots about 220 nm with 500 nm centre-to-centre spacing, up to 4 × 10⁸ spots per cm². MERFISH images 140 RNA species at a time; seqFISH+ targets up to 10,000 genes (Eng et al., Nature 2019).',
    },
  ],
}
