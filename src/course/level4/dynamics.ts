import { fmt, num } from '../answers'
import type { Topic } from '../types'

export const dynamics: Topic = {
  id: 'l4-dynamics',
  level: 4,
  unit: 'circuits',
  title: 'How fast genes respond',
  summary:
    'After a signal, a protein rises or falls exponentially with half-time ln 2/α, where α is its degradation plus dilution rate; for a stable bacterial protein that is one cell cycle.',
  prereqs: ['l4-gene-regulation', 'l0-steady-state'],
  minutes: 16,
  why: `A transcription factor can change shape in a fraction of a second, but the proteins it controls take far longer
to change, and how long is set by one number: how fast each protein is removed. That delay is the basic speed limit of
gene circuits. Knowing it explains why bacteria need generations to retool, why some proteins are destroyed as fast as
they are made, and why the circuit motifs of the next topics exist at all.`,
  body: [
    {
      kind: 'text',
      md: `Level 0 set up the bathtub equation. In the notation of gene circuits, a protein $Y$ is made at rate $\\beta$
(set by its promoter's input function) and removed at rate $\\alpha$ per molecule:

$$\\frac{dY}{dt} = \\beta - \\alpha Y, \\qquad \\alpha = \\alpha_{deg} + \\alpha_{dil}, \\qquad Y_{st} = \\frac{\\beta}{\\alpha}.$$

$\\alpha_{deg}$ is active degradation (proteases, enzymes that cut proteins, destroying it) and $\\alpha_{dil}$ is dilution by growth,
$\\ln 2$ divided by the doubling time. Here we ask what happens when a signal suddenly changes $\\beta$.`,
    },
    {
      kind: 'text',
      md: `**Switching on.** Suppose $\\beta$ jumps from 0 to a constant at $t = 0$. Multiply both sides by $e^{\\alpha t}$:
the left side becomes $d(Y e^{\\alpha t})/dt$ and the right side $\\beta e^{\\alpha t}$. Integrating from $Y(0) = 0$,

$$Y(t) = Y_{st}\\,(1 - e^{-\\alpha t}).$$

**Switching off.** If instead $\\beta$ drops to zero from steady state, $dY/dt = -\\alpha Y$ and

$$Y(t) = Y_{st}\\,e^{-\\alpha t}.$$

Both reach half-way at the same moment, the **response time**

$$T_{1/2} = \\frac{\\ln 2}{\\alpha}.$$`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `In simple regulation the response time is $T_{1/2} = \\ln 2/\\alpha$, the same for rising and falling, and it
does not depend on $\\beta$. A stronger promoter gives a higher level, not a faster one.`,
    },
    { kind: 'sim', sim: 'gene-circuit', caption: 'Choose "Simple". Time is in protein lifetimes (1/α), so the curve passes half its final level at 0.69 lifetimes whatever production β you set; β only changes the height.' },
    {
      kind: 'text',
      md: `**The cell cycle as a clock.** In fast-growing bacteria most proteins are not actively degraded, so
$\\alpha = \\alpha_{dil} = \\ln 2/T_{cc}$, where $T_{cc}$ is the cell-cycle time, and therefore

$$T_{1/2} = T_{cc}.$$

A newly induced stable protein reaches half its final level in one generation, then 75% after two and 87.5% after three:
after $g$ generations the fraction is $1 - 2^{-g}$. Getting to 90% takes $\\log_2 10 \\approx 3.3$ generations, about 100
minutes for *E. coli* dividing every 30 minutes. Rosenfeld, Elowitz and Alon measured exactly this for a protein without
feedback in *E. coli*: a rise time of one cell cycle.`,
    },
    {
      kind: 'text',
      md: `**Two stages: mRNA, then protein.** Expression really has two steps, each a bathtub:

$$\\frac{dm}{dt} = k_m - \\gamma_m m, \\qquad \\frac{dY}{dt} = k_p\\,m - \\alpha Y.$$

The slower of the two removal rates sets the response. In *E. coli*, mRNAs last about 5 minutes against about 30 minutes
for dilution of a stable protein, so the protein is the bottleneck. In mouse fibroblasts (connective-tissue cells; here NIH 3T3, a mouse cell line kept growing in labs) the median
half-lives are about 9 hours for mRNA and 46 hours for protein: again the protein sets the pace. The faster mRNA step adds only a short lag, about
one mRNA lifetime, because the protein curve starts flat while the message builds up.`,
    },
    {
      kind: 'text',
      md: `**Speed costs.** A cell that needs a fast response can add active degradation: tag the protein so proteases destroy
it. That raises $\\alpha$ and shortens $T_{1/2}$. But to keep the same level $Y_{st} = \\beta/\\alpha$, it must raise
$\\beta$ by the same factor, making protein only to destroy it. Engineers use this trade knowingly. Unstable variants of
green fluorescent protein (GFP, a jellyfish protein that glows green and is used to report a gene's activity), carrying short degradation tags such as LVA, have half-lives of about 40 minutes in
*E. coli*, against more than a day for ordinary GFP, so a reporter built from them can show a gene switching *off*.`,
    },
    {
      kind: 'text',
      md: `| Cell and protein | Removal | Response time $T_{1/2}$ |
|---|---|---|
| *E. coli*, stable protein, 30 min cycle | dilution only | 30 min |
| *E. coli*, LVA-tagged GFP (half-life about 40 min), 30 min cycle | degradation plus dilution | about 17 min |
| Mouse fibroblast, median protein | median half-life 46 h | about 2 days |

Responses that take a generation or more are slow next to many changes a bacterium meets, such as a sugar appearing or
a sudden heat shock. Much of the circuitry in the next topics can be read as ways of beating, or deliberately exploiting,
this speed limit.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Do not confuse the speed of the signal with the speed of the response. An inducer binds its transcription factor
within seconds, and transcription changes almost as fast, but the *protein level* follows only over $T_{1/2}$. Measuring
a reporter protein after ten minutes can make a fast switch look sluggish.`,
    },
  ],
  worked: {
    problem: `*E. coli* divides every 30 minutes. A reporter protein is either stable, or carries a degradation tag giving
it a 40-minute degradation half-life. What is the response time in each case, and by what factor must the tagged
version's production rate be raised to reach the same steady level?`,
    steps: [
      'Stable: only dilution, $\\alpha = \\ln 2/30$ per min, so $T_{1/2} = 30$ min.',
      'Tagged: $\\alpha = \\ln 2/40 + \\ln 2/30$. Since every term carries $\\ln 2$, $1/T_{1/2} = 1/40 + 1/30 = 0.0583$ per min, so $T_{1/2} \\approx 17$ min.',
      'Same level requires the same $\\beta/\\alpha$, so $\\beta$ must rise by $\\alpha_{tagged}/\\alpha_{stable} = (1/40 + 1/30)/(1/30) = 1.75$.',
    ],
    answer: `30 minutes for the stable protein and about 17 minutes for the tagged one, which must be made 1.75 times as
fast. The extra synthesis is all destroyed: degradation removes $0.025/0.0583 \\approx 43\\%$ of the tagged molecules
made, against none for the stable one. Speed is bought with wasted synthesis.`,
  },
  problems: [
    {
      id: 'tagged-response',
      make(rng) {
        const tcc = rng.pick([20, 30, 45, 60, 90])
        const deg = rng.pick([10, 20, 40, 60, 110])
        const t = 1 / (1 / tcc + 1 / deg)
        return {
          kind: 'numeric',
          prompt: `A bacterium divides every ${tcc} minutes. A protein in it is degraded with a half-life of ${deg} minutes. After its gene is
switched on, how many minutes until the protein reaches half its final level?`,
          answer: t,
          unit: 'min',
          solution: `Removal rates add, and each is $\\ln 2$ over a half-life, so $1/T_{1/2} = 1/${tcc} + 1/${deg} = ${fmt(1 / tcc + 1 / deg)}$ per min, giving
$T_{1/2} \\approx$ ${num(t)} min.`,
        }
      },
    },
    {
      id: 'generations',
      make(rng) {
        const f = rng.pick([0.8, 0.9, 0.95, 0.99])
        const tcc = rng.pick([20, 30, 60])
        const g = -Math.log2(1 - f)
        return {
          kind: 'numeric',
          prompt: `A stable protein (no active degradation) is switched on in bacteria that divide every ${tcc} minutes. How many minutes
until it reaches ${100 * f}% of its new steady level?`,
          answer: g * tcc,
          unit: 'min',
          solution: `With dilution only, the fraction after $g$ generations is $1 - 2^{-g}$. Set $2^{-g} = ${fmt(1 - f)}$: $g = \\log_2(1/${fmt(1 - f)}) = ${fmt(g)}$
generations, so $t = ${fmt(g)} \\times ${tcc} \\approx$ ${num(g * tcc)} min.`,
          hint: 'Each generation halves the remaining gap to steady state.',
        }
      },
    },
    {
      id: 'production-boost',
      make(rng) {
        const tcc = rng.pick([30, 60, 100])
        const deg = rng.pick([5, 10, 15, 30])
        const factor = (1 / tcc + 1 / deg) / (1 / tcc)
        return {
          kind: 'numeric',
          prompt: `To make a stable protein respond faster in bacteria dividing every ${tcc} minutes, an engineer adds a tag giving a
${deg}-minute degradation half-life. By what factor must its production rate rise to keep the same steady-state level?`,
          answer: factor,
          unit: '×',
          solution: `$Y_{st} = \\beta/\\alpha$, so $\\beta$ must scale with $\\alpha$: $(1/${tcc} + 1/${deg})/(1/${tcc}) = 1 + ${tcc}/${deg} \\approx$ ${num(factor)}.`,
        }
      },
    },
    {
      id: 'wasted-fraction',
      make(rng) {
        const tcc = rng.pick([30, 60, 120, 1440])
        const deg = rng.pick([20, 60, 300, 600])
        const frac = 1 / deg / (1 / deg + 1 / tcc)
        return {
          kind: 'numeric',
          prompt: `A protein is degraded with a half-life of ${deg} minutes in cells that double every ${tcc} minutes. At steady state, what
percentage of the molecules made are destroyed by degradation (the rest are lost by dilution)?`,
          answer: 100 * frac,
          unit: '%',
          solution: `Each removal route takes molecules in proportion to its rate: $\\alpha_{deg}/(\\alpha_{deg} + \\alpha_{dil}) = (1/${deg})/(1/${deg} + 1/${tcc}) \\approx$ ${num(100 * frac)}%.`,
        }
      },
    },
    {
      id: 'mammalian',
      make(rng) {
        const half = rng.pick([10, 24, 46, 100])
        const perHour = rng.pick([50, 200, 1000])
        const alpha = Math.LN2 / half
        const yst = perHour / alpha
        return {
          kind: 'numeric',
          prompt: `In a mammalian cell a protein has an overall half-life of ${half} hours (degradation and dilution together) and is made at
${perHour} molecules per hour. What is its steady-state copy number?`,
          answer: yst,
          unit: 'molecules',
          solution: `$\\alpha = \\ln 2/${half} = ${fmt(alpha)}$ per h. $Y_{st} = \\beta/\\alpha = ${perHour}/${fmt(alpha)} \\approx$ ${num(yst)}. It takes ${half} h to get half-way there.`,
        }
      },
    },
    {
      id: 'symmetric',
      make() {
        return {
          kind: 'choice',
          prompt: 'In simple regulation ($dY/dt = \\beta - \\alpha Y$), how do the times to rise half-way after switching on and to fall half-way after switching off compare?',
          options: [
            'They are equal, both $\\ln 2/\\alpha$, because only the removal rate sets the approach to the new level.',
            'Rising is faster, because production starts at its full rate $\\beta$ immediately.',
            'Falling is faster, because degradation acts on every molecule at once.',
            'Rising takes $\\ln 2/\\beta$ and falling takes $\\ln 2/\\alpha$.',
          ],
          correct: 0,
          solution: '$Y_{st}(1 - e^{-\\alpha t})$ and $Y_{st}e^{-\\alpha t}$ both cross $Y_{st}/2$ at $t = \\ln 2/\\alpha$; $\\beta$ sets only the height.',
        }
      },
    },
    {
      id: 'bottleneck',
      make() {
        return {
          kind: 'choice',
          prompt: 'In mouse fibroblasts the median mRNA half-life is about 9 h and the median protein half-life about 46 h. After a gene is switched on, what mainly sets how long its protein takes to approach a new level?',
          options: [
            'The protein half-life: the slower removal step dominates, and the mRNA step adds only a short lag.',
            'The mRNA half-life, because protein cannot be made until mRNA reaches steady state.',
            'The sum of the two half-lives, 55 h, because the steps happen one after the other.',
            'The transcription elongation time, because that is the first step.',
          ],
          correct: 0,
          solution: 'In a chain of two first-order steps the slower one controls the approach; here that is the protein, with the mRNA adding a lag of about one mRNA lifetime.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Rosenfeld, Elowitz & Alon (2002), "Negative autoregulation speeds the response times of transcription networks", J. Mol. Biol. 323:785 (abstract)',
      url: 'https://www.cruk.cam.ac.uk/publications/negative-autoregulation-speeds-the-response-times-of-transcription-networks/',
      detail: 'Non-self-regulated units in E. coli have a rise time of one cell cycle.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do RNAs and proteins degrade?"',
      url: 'https://book.bionumbers.org/how-fast-do-rnas-and-proteins-degrade/',
      detail: 'α = α_active + α_dilution; E. coli mRNA lifetime ≈ 5 min; fast-growth cell cycle ≈ 30 min; in fast-growing bacteria dilution dominates protein loss.',
    },
    {
      title: 'BioNumbers BNID 106377: median half-life of proteins (NIH3T3)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=106377',
      detail: '46 h, mouse fibroblasts (Schwanhäusser et al., Nature 2011).',
    },
    {
      title: 'BioNumbers BNID 106378: median half-life of mRNA transcripts (NIH3T3)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=106378',
      detail: '9 h, mouse fibroblasts (Schwanhäusser et al., Nature 2011).',
    },
    {
      title: 'Andersen et al. (1998), "New unstable variants of green fluorescent protein for studies of transient gene expression in bacteria", Appl. Environ. Microbiol. 64:2240 (PMC106306)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC106306',
      detail: 'In E. coli: Gfp(LAA) and Gfp(LVA) ≈ 40 min, Gfp(AAV) ≈ 60 min, Gfp(ASV) ≈ 110 min; stable Gfpmut3* > 1 day.',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'Ch. 2, Transcription networks: dynamics and response time of simple regulation' },
  ],
}
