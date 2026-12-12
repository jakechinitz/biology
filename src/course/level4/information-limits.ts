import { AVOGADRO } from '../constants'
import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Molecules per µm³ at 1 nM: 1e-9 mol/L × 1e-15 L/µm³ × Avogadro ≈ 0.602. */
const PER_UM3_PER_NM = 1e-9 * 1e-15 * AVOGADRO
/** Berg & Purcell 1977: small-molecule diffusion constant about 1e-5 cm²/s = 1000 µm²/s. */
const D_SMALL = 1000
/** Mao, Cremer & Manson 2003: lowest aspartate concentration E. coli responded to, nM. */
const ECOLI_THRESHOLD_NM = 3.2
/** √(2πe), the width factor in the information of a Gaussian error. */
const GAUSS = Math.sqrt(2 * Math.PI * Math.E)

const bitsFromError = (fraction: number) => Math.log2(1 / (fraction * GAUSS))

export const informationLimits: Topic = {
  id: 'l4-information-limits',
  level: 4,
  unit: 'signals',
  title: 'How precisely can a cell sense?',
  summary:
    'A cell measures concentration by counting molecules that happen to arrive, so precision is at best about 1/√(DacT). Bacteria come close to that limit, and fly embryos read position to about 1% using a few bits per gene.',
  prereqs: ['l4-noise', 'l0-diffusion'],
  minutes: 22,
  why: `Every decision a cell makes rests on a measurement, and every measurement is made with molecules that arrive at
random. Physics therefore sets a floor on how well any cell can know its surroundings, however clever its circuitry. Working
out that floor, and finding that real cells sit close to it, is one of the clearest cases of biology being shaped by physical
limits. Information theory then gives a common currency, the bit, for comparing how much a signal tells a cell.`,
  body: [
    {
      kind: 'text',
      md: `A receptor cannot read a concentration off a dial. It can only register molecules that bump into it. At low
concentration that is a counting problem, and counting problems have Poisson noise: count $N$ independent events and the
relative uncertainty is $1/\\sqrt{N}$. The question is how many independent molecules a cell gets to count.

Howard Berg and Edward Purcell answered it in 1977. Picture a sensor of size $a$ (a single receptor, or a whole cell
covered in them) in a solution at concentration $c$ with diffusion constant $D$.`,
    },
    {
      kind: 'text',
      md: `**The estimate.**

1. At any moment the sensor's neighbourhood, a volume of about $a^3$, holds about $c\\,a^3$ molecules.
2. That sample is not refreshed instantly. Molecules wander in and out by diffusion, replacing the contents in a time
   $\\tau \\approx a^2/D$. Counting the same molecules twice adds no information.
3. Over an averaging time $T$ the sensor therefore sees about $T/\\tau = TD/a^2$ independent samples.
4. Total independent molecules counted: $N \\approx c\\,a^3 \\times TD/a^2 = D\\,a\\,c\\,T$.

$$\\frac{\\delta c}{c} \\approx \\frac{1}{\\sqrt{D\\,a\\,c\\,T}}$$

Berg and Purcell's careful calculation adds a factor of order one; the scaling is the point. Precision improves only as the
square root of each factor: a sensor four times bigger, or four times more patient, is twice as precise.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The Berg-Purcell limit: $\\delta c/c \\approx 1/\\sqrt{DacT}$. No receptor, however well built, can measure
concentration more precisely than counting the independent molecules that diffusion brings it.`,
    },
    {
      kind: 'text',
      md: `**Numbers.** Small molecules in water have $D \\approx 10^{-5}$ cm²/s, which is 1000 µm²/s. One nanomolar is
0.6 molecules per µm³, so a volume the size of a bacterium (about 1 µm³) holds less than one molecule at 1 nM.

- A perfect sensor 1 µm across in 1 µM of a small molecule: $DacT$ reaches $10^4$ (1% precision) in about **0.01 s**.
- A single receptor, a binding site about 1 nm across, in the same 1 µM needs about **17 s** for 1%.
- Berg and Purcell showed that a few thousand receptors (about $\\pi a/s$, with $s$ the size of one site) scattered over a
  1 µm cell capture half as many molecules as a cell made entirely of receptor, while covering well under a thousandth of its
  surface. Spreading receptors out is nearly as good as covering the cell.`,
    },
    {
      kind: 'text',
      md: `**How close do bacteria come?** *E. coli* responds to aspartate at **3.2 nM**, about two molecules per µm³. Plug in
$a \\approx 1$ µm, $D \\approx 1000$ µm²/s and $T \\approx 1$ s (Berg and Purcell concluded that these bacteria compare concentrations
over intervals of about a second): $N \\approx 1000 \\times 1 \\times 1.9 \\times 1 \\approx 1900$ independent molecules, so
$\\delta c/c \\approx 2\\%$. A cell whose volume holds about two attractant molecules can still estimate the concentration to a few
percent in a second, because diffusion keeps bringing new ones. Berg and Purcell concluded that *E. coli*'s chemotactic
sensitivity approaches that of an optimally designed cell.

The same arithmetic explains why bacteria compare **in time** rather than across their bodies. The difference in concentration
between the two ends of a 2 µm cell in a gentle gradient is tiny compared with the counting error; swimming carries the cell
through many body lengths in a second, so a temporal comparison sees a much bigger change.`,
    },
    {
      kind: 'text',
      md: `**Information in bits.** Precision alone does not say how much a measurement *tells* the cell. If a response can
take $K$ reliably distinguishable values, it can specify one of $K$ possibilities, which is $\\log_2 K$ **bits**. One bit is a
yes/no answer; two bits pick one of four; four bits pick one of sixteen.

The formal quantity is **mutual information**: how much knowing the output reduces uncertainty about the input, in bits. It
accounts for noise automatically: an output that wobbles a lot for a given input carries fewer bits. The maximum over all
possible input distributions is the **channel capacity** of the pathway.`,
    },
    {
      kind: 'text',
      md: `**A pathway that carries one bit.** Cheong, Levchenko and colleagues (2011) measured how much individual mammalian
cells learn about TNF (tumour necrosis factor, a signalling protein released during inflammation) from the
response of NF-κB, a transcription factor that moves into the nucleus when the cell detects TNF. The answer was about
**0.9 bits**, and at most about 1 bit even combining two downstream pathways. A single cell can essentially tell "TNF present"
from "TNF absent", not how much. The receptor stage alone limits the network to about 1.25 bits; feedback, averaging over time,
and pooling many cells raise the capacity only to 1-2 bits.`,
    },
    {
      kind: 'text',
      md: `**Position, in bits.** The early embryo of the fruit fly *Drosophila* (the insect geneticists have studied for over a
century; the clip below is real time-lapse footage of one developing) is a single large cell holding many nuclei, and each
nucleus must work out where it sits along the embryo's length to switch on the right genes. A **morphogen**, a signal whose
concentration varies with position, provides the cue: the protein Bicoid (Level 6) is most concentrated at the head end and
fades toward the tail, and a handful of **gap genes** respond at different positions. Dubuis, Tkačik, Wieschaus,
Gregor and Bialek (2013) measured the gap gene proteins in many embryos and asked how well a nucleus could infer its position
from the levels it sees:

- Each gap gene alone carries **nearly 2 bits** of positional information, twice what an on/off boundary would give.
- The four together carry somewhat more than **4 bits**, enough to specify position with an error of about **1%** of the
  embryo's length, nearly enough for each cell along the axis to have a unique identity.

An earlier analysis (Tkačik, Callan and Bialek, 2008) found that the step from Bicoid to the gap gene Hunchback transmits
about 90% of the maximum information its noise level allows.`,
    },
    { kind: 'media', id: 'drosophila-embryogenesis-keller' },
    {
      kind: 'text',
      md: `Where does "1% means about 4.6 bits" come from? If position $x$ is spread evenly along a length $L$ and the cell's
estimate has a Gaussian error of width $\\sigma$, the information is

$$I \\approx \\log_2\\frac{L}{\\sigma\\sqrt{2\\pi e}}.$$

With $\\sigma = 0.01 L$: $\\log_2(100/4.13) = \\log_2 24 \\approx 4.6$ bits, consistent with "more than 4 bits". Each halving of the
error adds one bit.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Berg-Purcell: 1% precision at 1 µM in **about 0.01 s** for a perfect 1 µm sensor, **about 17 s** for one receptor.
*E. coli*: responds to **3.2 nM** aspartate. TNF to NF-κB: **about 1 bit** per cell. Gap genes: **nearly 2 bits each**, **over 4
bits** together, **1%** positional error.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Bits measure distinguishability, not importance. A one-bit pathway can make a life-or-death decision perfectly well;
and a cell can integrate many one-bit pathways, or many cells can pool their answers, to recover more. "Only one bit" describes
one channel in one cell, not the tissue.`,
    },
    {
      kind: 'text',
      md: `The idea that evolution pushes cells toward physical limits, and that those limits predict how circuits should be built,
is the theme of William Bialek's *Biophysics: Searching for Principles*. Level 7 applies the same information measures to
neurons and their spikes.`,
    },
  ],
  worked: {
    problem: `*E. coli* responds to 3.2 nM aspartate. Treat the whole cell as a sensor of size $a = 1$ µm, with
$D = 1000$ µm²/s and averaging time $T = 1$ s. Estimate the number of independent molecules counted and the best possible
fractional precision.`,
    steps: [
      'Concentration in molecules per µm³: $3.2 \\times 0.602 = 1.93$ per µm³.',
      'Independent molecules: $N \\approx D\\,a\\,c\\,T = 1000 \\times 1 \\times 1.93 \\times 1 \\approx 1930$.',
      'Precision: $\\delta c/c \\approx 1/\\sqrt{1930} \\approx 0.023$, about 2%.',
      'Contrast: the cell volume holds only about 2 molecules at any instant; it is the replacement of molecules by diffusion that supplies the count.',
    ],
    answer: `About 1900 independent molecules per second, giving a best possible precision of about 2%. To reach 1% the
cell would need $(2.3/1)^2 \\approx 5$ times longer, or a fivefold higher concentration.`,
  },
  problems: [
    {
      id: 'berg-purcell',
      make(rng) {
        const cNm = rng.pick([1, ECOLI_THRESHOLD_NM, 10, 100, 1000])
        const a = rng.pick([0.5, 1, 2])
        const T = rng.pick([0.1, 1, 5])
        const c = cNm * PER_UM3_PER_NM
        const N = D_SMALL * a * c * T
        const precision = 1 / Math.sqrt(N)
        return {
          kind: 'numeric',
          prompt: `A cell of size $a = ${a}$ µm senses a small molecule ($D = ${D_SMALL}$ µm²/s) at ${cNm} nM, averaging for ${T} s. Using
$\\delta c/c \\approx 1/\\sqrt{DacT}$ and 1 nM = 0.602 molecules per µm³, what is the best fractional precision, in percent?`,
          answer: 100 * precision,
          unit: '%',
          solution: `$c = ${cNm} \\times 0.602 = ${fmt(c)}$ per µm³. $DacT = ${D_SMALL} \\times ${a} \\times ${fmt(c)} \\times ${T} = ${fmt(N)}$.
$\\delta c/c = 1/\\sqrt{${fmt(N)}} \\approx$ ${num(100 * precision)}%.`,
          hint: 'Convert nM to molecules per µm³ first so the units of DacT cancel.',
        }
      },
    },
    {
      id: 'time-needed',
      make(rng) {
        const target = rng.pick([1, 2, 5, 10])
        const cNm = rng.pick([1, 10, 100])
        const a = rng.pick([1, 2])
        const c = cNm * PER_UM3_PER_NM
        const T = 1 / ((target / 100) ** 2 * D_SMALL * a * c)
        return {
          kind: 'numeric',
          prompt: `How long must a sensor of size $a = ${a}$ µm average to measure a ${cNm} nM small-molecule concentration ($D = ${D_SMALL}$ µm²/s) to ${target}%
precision, using $\\delta c/c = 1/\\sqrt{DacT}$? Give the answer in seconds.`,
          answer: T,
          unit: 's',
          solution: `$T = 1/[(\\delta c/c)^2 D a c] = 1/[${fmt(target / 100)}^2 \\times ${D_SMALL} \\times ${a} \\times ${fmt(c)}]$, with $c = ${cNm} \\times 0.602 = ${fmt(c)}$ per µm³.
$T \\approx$ ${num(T)} s. Halving the error costs four times the time.`,
        }
      },
    },
    {
      id: 'scaling',
      make(rng) {
        const factor = rng.pick([4, 9, 16, 100])
        const what = rng.pick(['concentration', 'averaging time'])
        const improvement = Math.sqrt(factor)
        return {
          kind: 'numeric',
          prompt: `A cell measures concentration at the Berg-Purcell limit. If the ${what} rises ${factor}-fold, by what factor does the fractional error
$\\delta c/c$ fall?`,
          answer: improvement,
          unit: '×',
          solution: `$\\delta c/c \\propto 1/\\sqrt{DacT}$, so a ${factor}-fold rise in the ${what} lowers the error by $\\sqrt{${factor}} =$ ${num(improvement)}.`,
        }
      },
    },
    {
      id: 'bits',
      make(rng) {
        const mode = rng.pick(['bits', 'states'] as const)
        if (mode === 'bits') {
          const K = rng.pick([2, 3, 5, 8, 10, 24, 100])
          return {
            kind: 'numeric',
            prompt: `A signalling pathway's output can take ${K} reliably distinguishable levels. How many bits can it convey?`,
            answer: Math.log2(K),
            unit: 'bits',
            solution: `$\\log_2 ${K} = \\ln ${K}/\\ln 2 = ${fmt(Math.log(K))}/0.693 \\approx$ ${num(Math.log2(K))} bits.`,
          }
        }
        const I = rng.pick([1.5, 2, 3, 4.6])
        return {
          kind: 'numeric',
          prompt: `A pathway transmits ${I} bits about its input. About how many input levels can a cell tell apart reliably?`,
          answer: 2 ** I,
          unit: 'levels',
          solution: `$2^{${I}} \\approx$ ${num(2 ** I)} levels.`,
        }
      },
    },
    {
      id: 'positional-bits',
      make(rng) {
        const errorPct = rng.pick([0.5, 1, 2, 5, 10])
        const I = bitsFromError(errorPct / 100)
        return {
          kind: 'numeric',
          prompt: `Nuclei infer their position along an embryo with a Gaussian error of ${errorPct}% of its length. Using $I \\approx \\log_2[L/(\\sigma\\sqrt{2\\pi e})]$
with $\\sqrt{2\\pi e} = 4.13$, how many bits of positional information is that?`,
          answer: I,
          unit: 'bits',
          solution: `$L/\\sigma = ${fmt(100 / errorPct)}$. $${fmt(100 / errorPct)}/4.13 = ${fmt(100 / errorPct / GAUSS)}$. $\\log_2 ${fmt(100 / errorPct / GAUSS)} \\approx$ ${num(I)} bits.
The fly's gap genes reach about 1% error, a little over 4.5 bits on this estimate.`,
        }
      },
    },
    {
      id: 'single-receptor',
      make(rng) {
        const s = rng.pick([1, 2])
        const cUm = rng.pick([0.1, 0.5, 1])
        const c = cUm * 1000 * PER_UM3_PER_NM
        const T = 1 / (0.01 ** 2 * D_SMALL * (s / 1000) * c)
        return {
          kind: 'numeric',
          prompt: `A single receptor site of size ${s} nm senses a small molecule ($D = ${D_SMALL}$ µm²/s) at ${cUm} µM. Using $\\delta c/c = 1/\\sqrt{DacT}$ with $a$ = the site size,
how long must it average for 1% precision, in seconds?`,
          answer: T,
          unit: 's',
          solution: `$a = ${s}$ nm $= ${fmt(s / 1000)}$ µm; $c = ${cUm} \\times 602 = ${fmt(c)}$ per µm³. $T = 1/(10^{-4} \\times ${D_SMALL} \\times ${fmt(s / 1000)} \\times ${fmt(c)}) \\approx$ ${num(T)} s.
One receptor is slow; spreading thousands over the cell surface brings the cell close to the perfect-sensor limit.`,
        }
      },
    },
    {
      id: 'renewal',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does the Berg-Purcell count of independent molecules grow with averaging time T, rather than being fixed by how many molecules surround the sensor?',
          options: [
            'Diffusion replaces the molecules near the sensor every a²/D or so, so each interval brings a fresh, independent sample.',
            'The receptor pulls more molecules toward itself the longer it is switched on.',
            'Molecules bound to the receptor split into several fragments, each of which is counted.',
            'Over time the cell makes more receptors, which raises the number of molecules it can hold.',
          ],
          correct: 0,
          solution: 'At any instant the neighbourhood holds about $ca^3$ molecules, but diffusion renews that sample every $\\tau \\approx a^2/D$. Over time $T$ there are $T/\\tau$ independent samples, so $N \\approx ca^3 \\cdot TD/a^2 = DacT$.',
        }
      },
    },
    {
      id: 'one-bit',
      make() {
        return {
          kind: 'choice',
          prompt: 'Single cells transmit about 1 bit of information from TNF dose to NF-κB response. What does that mean?',
          options: [
            'A single cell can reliably distinguish about two input conditions, such as TNF absent versus present, but not finer dose differences.',
            'Each cell responds to exactly one TNF molecule and ignores the rest.',
            'The pathway is broken in most cells and works in only half of them.',
            'The cell can distinguish every dose, but only one dose per hour.',
          ],
          correct: 0,
          solution: 'One bit means two distinguishable states. Noise in the pathway blurs responses to different doses so that, in one cell, only the presence or absence of TNF is read reliably. Populations or repeated measurements can recover more.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Berg & Purcell, "Physics of chemoreception", Biophys. J. 20:193 (1977)',
      url: 'https://www.damtp.cam.ac.uk/user/gold/pdfs/teaching/old_literature/BergPurcell1977.pdf',
      detail:
        'Least fractional error ≈ (TcaD)^(-1/2); D ≈ 10⁻⁵ cm²/s; perfect 1 µm instrument measures 1 µM to 1% in about 0.01 s; single receptor (s = 10 Å) needs about 17 s; N = πa/s ≈ 3100 receptors give half the maximum intake; E. coli makes temporal comparisons over about 1 s; chemotactic sensitivity approaches that of the optimal cell.',
    },
    {
      title: 'Mao, Cremer & Manson, "A sensitive, versatile microfluidic assay for bacterial chemotaxis", PNAS 100:5449 (2003)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC154365',
      detail: 'Wild-type E. coli responded significantly to 3.2 nM L-aspartate.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is an E. coli cell and what is its mass?"',
      url: 'https://book.bionumbers.org/how-big-is-an-e-coli-cell-and-what-is-its-mass/',
      detail: 'Rule of thumb: diameter ≈ 1 µm, length ≈ 2 µm, volume ≈ 1 µm³ (1 fL).',
    },
    {
      title: 'Rhee, Cheong & Levchenko, "The application of information theory to biochemical signaling systems", Phys. Biol. 9:045011 (2012)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3820280',
      detail:
        'Summarises Cheong et al., Science 334:354 (2011): TNF to NF-κB or ATF-2 each ~0.9 bits; both together at most ~1.0 bit (a binary choice); receptor level limits capacity to ~1.25 bits; feedback, temporal averaging and multiple cells give at most ~1-2 bits.',
    },
    {
      title: 'Dubuis, Tkačik, Wieschaus, Gregor & Bialek, "Positional information, in bits", PNAS 110:16301 (2013)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3799327',
      detail: 'Individual gap genes carry nearly two bits; four gap genes together carry more than four bits, defining position with an error bar of ~1% along the anterior-posterior axis, nearly enough for each cell to have a unique identity.',
    },
    {
      title: 'Tkačik, Callan & Bialek, "Information flow and optimization in transcriptional regulation", PNAS 105:12265 (2008)',
      url: 'https://arxiv.org/abs/0705.0313',
      detail: 'The Bicoid/Hunchback system achieves ~90% of its theoretical maximum information transmission.',
    },
    { title: 'Bialek, Biophysics: Searching for Principles (Princeton, 2012)', detail: 'General reference: noise and the physical limits to chemical sensing (Berg-Purcell); information theory in biology' },
  ],
}
