import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Logic-approximation half-time of negative autoregulation, in units of 1/α, for strength r = β/(αK) > 1/2. */
const narHalf = (r: number) => Math.log(1 / (1 - 1 / (2 * r)))
/** Steady state of dx/dt = β/(1 + x) − x (n = 1, α = K = 1). */
const narN1 = (beta: number) => (-1 + Math.sqrt(1 + 4 * beta)) / 2

export const autoregulation: Topic = {
  id: 'l4-autoregulation',
  level: 4,
  unit: 'circuits',
  title: 'Autoregulation: negative and positive feedback',
  summary:
    'A repressor that represses its own gene reaches its level about five times faster than an unregulated gene and holds it steadier; an activator of itself does the opposite and can lock on.',
  prereqs: ['l4-dynamics'],
  minutes: 20,
  why: `The previous topic found a speed limit: a stable protein takes a cell cycle to respond. The commonest wiring
pattern in bacterial gene networks, a transcription factor regulating its own gene, changes that limit. Repressing
yourself makes you fast and steady; activating yourself makes you slow and, pushed far enough, gives you a memory. This
is the first circuit whose behaviour you can predict from the equations alone and then check against an experiment.`,
  body: [
    {
      kind: 'text',
      md: `**Autoregulation** means a transcription factor binds the promoter of its own gene. It is *negative* if the factor
represses itself and *positive* if it activates itself. It is common: in the *E. coli* network analysed by Shen-Orr and
colleagues, about half of the 116 transcription factors were autoregulated, and about 70% of those repressed themselves.
Rosenfeld and colleagues put negative autoregulation at over 40% of known *E. coli* factors.`,
    },
    {
      kind: 'text',
      md: `**Negative autoregulation (NAR).** With a repressor input function,

$$\\frac{dX}{dt} = \\frac{\\beta}{1 + (X/K)^n} - \\alpha X.$$

Use the logic approximation: production is $\\beta$ while $X < K$ and zero above. Starting from $X = 0$, the protein
rises as in simple regulation, $X = (\\beta/\\alpha)(1 - e^{-\\alpha t})$, heading for the high level $\\beta/\\alpha$, until it
hits $K$, where production shuts off and the level parks. The steady state is $X_{st} \\approx K$, and half of it is reached
when $(\\beta/\\alpha)(1 - e^{-\\alpha t}) = K/2$:

$$T_{1/2} = \\frac{1}{\\alpha}\\ln\\frac{1}{1 - \\alpha K/2\\beta} \\;\\approx\\; \\frac{K}{2\\beta} \\quad (\\beta \\gg \\alpha K).$$

Simple regulation to the same level $K$ needs $\\beta = \\alpha K$ and takes $\\ln 2/\\alpha$. The autoregulated gene
starts with a much stronger promoter and is braked by its own product as it arrives, like a car driven flat out and then
braked hard at the line.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Negative autoregulation speeds the response by a factor of roughly $2\\ln 2\\,\\beta/(\\alpha K)$ (the ratio of the
unrepressed level $\\beta/\\alpha$ to the actual level $K$, times 1.4). The price is a stronger promoter, but no wasted
protein: unlike adding degradation, nothing is destroyed.`,
    },
    { kind: 'sim', sim: 'gene-circuit', caption: 'Negative autoregulation (solid) against simple regulation tuned to the same steady state (dashed). With the defaults (β = 10, n = 2) both settle at 2, but the autoregulated gene gets half-way in about 0.15 lifetimes instead of 0.69. Raise β to make the gap wider.' },
    {
      kind: 'text',
      md: `With the sim's defaults the full Hill model gives $T_{1/2} \\approx 0.15$ lifetimes against $0.69$: 4.7 times faster.
**The experiment.** Rosenfeld, Elowitz and Alon (2002) built matched synthetic circuits in *E. coli*, with and
without negative autoregulation, and timed how fast the protein rose. The unregulated gene took about one cell cycle to
reach half its final level; the autoregulated one about a fifth of a cell cycle.`,
    },
    {
      kind: 'text',
      md: `**Robustness.** In the logic approximation the steady state is $K$, whatever $\\beta$ is. A cell with twice the usual
promoter activity, for example because it has two copies of the gene just after replication, ends up at nearly the same
level. Real repression is not a perfect step, but the effect is large. In units where $\\alpha = K = 1$:

| Production $\\beta$ | Simple, $X_{st} = \\beta$ | NAR $n = 1$ | NAR $n = 2$ |
|---|---|---|---|
| 10 | 10 | 2.70 | 2.00 |
| 20 | 20 | 4.00 | 2.59 |
| change | +100% | +48% | +30% |

Becskei and Serrano (2000) built autorepressing circuits in *E. coli* and found that the negative feedback made expression
more uniform from cell to cell. The noise topic develops why.`,
    },
    {
      kind: 'text',
      md: `**Positive autoregulation (PAR)** is the mirror image:

$$\\frac{dX}{dt} = \\beta_0 + \\beta\\,\\frac{(X/K)^n}{1 + (X/K)^n} - \\alpha X.$$

Starting from low $X$, production is only the basal rate $\\beta_0$; it climbs as $X$ accumulates. The curve is S-shaped:
a slow start, then acceleration. In units where $\\alpha = K = 1$, a non-cooperative loop ($n = 1$, $\\beta_0 = 0.5$,
$\\beta = 3$) takes 1.5 lifetimes to reach half its steady level, about twice simple regulation. A cooperative one
($n = 2$, $\\beta_0 = 0.2$, $\\beta = 2$) takes about 8 lifetimes, because it lingers near a point where production and
removal almost balance.`,
    },
    {
      kind: 'text',
      md: `Push PAR further (stronger, steeper, less leaky) and production and removal can balance at *three* levels, two of
them stable: low and high. A cell can then sit in either state, and which one depends on its history. Becskei, Séraphin
and Serrano (2001) showed this in yeast: a self-activating gene turned a smoothly graded input into two distinct
populations of cells, off and on. The bistability topic analyses such switches.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Negative feedback" here does not mean the gene is weakly expressed. The autoregulated gene in the comparison has a
*stronger* promoter than the simple one; the feedback just stops it at the right level. Speed comes from the strong
promoter, accuracy from the brake.`,
    },
  ],
  worked: {
    problem: `A stable repressor in *E. coli* (cell cycle 30 min, dilution only) represses its own promoter. Without the
feedback, its promoter would drive it to 20 times the repression threshold $K$. Using the logic approximation, how long
does it take to reach half its steady level? Compare a simply regulated protein with the same steady level.`,
    steps: [
      'Dilution only: $\\alpha = \\ln 2/30 = 0.0231$ per min. The unrepressed level is $\\beta/\\alpha = 20K$.',
      'Half of the steady level $K$ is $K/2$, reached when $20K(1 - e^{-\\alpha t}) = K/2$, so $e^{-\\alpha t} = 1 - 1/40 = 0.975$.',
      '$t = -\\ln(0.975)/0.0231 = 0.0253/0.0231 \\approx 1.1$ min.',
      'Simple regulation: $T_{1/2} = \\ln 2/\\alpha = 30$ min.',
    ],
    answer: `About 1 minute instead of 30. The logic approximation exaggerates the gain (real repression switches off
gradually), but a strong self-repressor really can respond in a small fraction of a cell cycle, as the experiment found.`,
  },
  problems: [
    {
      id: 'nar-half-time',
      make(rng) {
        const tcc = rng.pick([20, 30, 60])
        const r = rng.pick([2, 3, 5, 10, 20])
        const alpha = Math.LN2 / tcc
        const t = narHalf(r) / alpha
        return {
          kind: 'numeric',
          prompt: `A stable, self-repressing protein is diluted by growth (cell cycle ${tcc} min). Its unrepressed level $\\beta/\\alpha$ would be
${r} times its repression threshold $K$. In the logic approximation (production $\\beta$ below $K$, zero above), how many minutes does it
take to reach half its steady level $K$?`,
          answer: t,
          unit: 'min',
          solution: `$\\alpha = \\ln 2/${tcc} = ${fmt(alpha)}$ per min. Solve $${r}K(1 - e^{-\\alpha t}) = K/2$: $e^{-\\alpha t} = 1 - 1/${2 * r}$, so
$t = \\ln(1/(1 - 1/${2 * r}))/\\alpha = ${fmt(narHalf(r))}/${fmt(alpha)} \\approx$ ${num(t)} min.`,
        }
      },
    },
    {
      id: 'speedup',
      make(rng) {
        const r = rng.pick([1.5, 2, 4, 8, 15])
        const speed = Math.LN2 / narHalf(r)
        return {
          kind: 'numeric',
          prompt: `In the logic approximation, a negatively autoregulated gene has an unrepressed level $\\beta/\\alpha$ equal to ${r} times
its threshold $K$. By what factor is its response time shorter than that of a simply regulated gene with the same steady level
$K$ and the same removal rate?`,
          answer: speed,
          unit: '×',
          solution: `Simple: $T_{1/2} = \\ln 2/\\alpha$. NAR: $T_{1/2} = \\ln[1/(1 - 1/(2 \\times ${r}))]/\\alpha = ${fmt(narHalf(r))}/\\alpha$.
Ratio: $0.693/${fmt(narHalf(r))} \\approx$ ${num(speed)}.`,
        }
      },
    },
    {
      id: 'robustness',
      make(rng) {
        const beta = rng.pick([4, 6, 10, 20, 30])
        const x1 = narN1(beta)
        const x2 = narN1(2 * beta)
        const change = 100 * (x2 / x1 - 1)
        return {
          kind: 'numeric',
          prompt: `A self-repressing gene follows $dX/dt = \\beta/(1 + X) - X$ (units where $\\alpha = K = 1$, Hill coefficient 1). Its
production $\\beta$ doubles from ${beta} to ${2 * beta}. By what percentage does the steady-state level rise? (Simple regulation would rise 100%.)`,
          answer: change,
          unit: '%',
          solution: `Steady state: $X(1 + X) = \\beta$, so $X = (-1 + \\sqrt{1 + 4\\beta})/2$. For $\\beta = ${beta}$: ${num(x1)}. For $\\beta = ${2 * beta}$: ${num(x2)}.
Rise: ${num(change)}%.`,
          hint: 'Set $dX/dt = 0$ and solve the quadratic.',
        }
      },
    },
    {
      id: 'promoter-needed',
      make(rng) {
        const tcc = rng.pick([30, 60])
        const target = rng.pick([1, 2, 3, 5])
        // Logic approximation: T½ = (1/α) ln(1/(1 − 1/(2r))); find r for T½ = target minutes.
        const alpha = Math.LN2 / tcc
        const r = 1 / (2 * (1 - Math.exp(-alpha * target)))
        return {
          kind: 'numeric',
          prompt: `An engineer wants a stable self-repressor in bacteria dividing every ${tcc} min to reach half its steady level in ${target} min.
In the logic approximation, how many times its threshold $K$ must the unrepressed level $\\beta/\\alpha$ be?`,
          answer: r,
          unit: '× K',
          solution: `Need $(\\beta/\\alpha)(1 - e^{-\\alpha T}) = K/2$ with $\\alpha = \\ln 2/${tcc} = ${fmt(alpha)}$ per min and $T = ${target}$ min:
$1 - e^{-\\alpha T} = ${fmt(1 - Math.exp(-alpha * target))}$, so $\\beta/(\\alpha K) = 1/(2 \\times ${fmt(1 - Math.exp(-alpha * target))}) \\approx$ ${num(r)}.`,
        }
      },
    },
    {
      id: 'par-slow',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does a positively autoregulated gene respond more slowly than a simply regulated gene reaching the same steady level?',
          options: [
            'At first only the basal rate is on; production rises only as the protein itself accumulates, giving a slow S-shaped start.',
            'Activators always bind DNA more slowly than repressors, which delays transcription.',
            'Positive feedback raises the degradation rate, which makes approach to steady state slower.',
            'The protein must be diluted away before the activator can bind its own promoter.',
          ],
          correct: 0,
          solution: `In PAR, production depends on $X$, so it is weakest exactly when $X$ is lowest. The approach accelerates late, which
also means it can stall near a near-balance point, slower still.`,
        }
      },
    },
    {
      id: 'experiment',
      make() {
        return {
          kind: 'choice',
          prompt: 'Rosenfeld, Elowitz and Alon (2002) compared synthetic E. coli circuits with and without negative autoregulation. What did they find?',
          options: [
            'The self-repressing version rose to steady state in about a fifth of a cell cycle; the unregulated one took about one cell cycle.',
            'Both rose in one cell cycle, because dilution sets the response time regardless of wiring.',
            'The self-repressing version never reached a steady state but oscillated.',
            'The unregulated version was faster, because it had no feedback to slow it.',
          ],
          correct: 0,
          solution: 'Negative autoregulation sped the rise about five-fold, in line with the model: a strong promoter, braked by the protein itself near its target level.',
        }
      },
    },
    {
      id: 'why-fast',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain how negative autoregulation lets a stable protein reach its steady level faster than simple regulation, without destroying any protein.',
          modelAnswer: `The self-repressing gene can have a strong promoter, so at first it is made at a high rate aimed at a level far above
the one it will settle at. As the protein reaches its repression threshold it shuts off its own production, parking near that
level. The response time of simple regulation is fixed by the removal rate, but here the approach is set by the high initial
production rate, so it is several times faster with the same, purely dilutive, removal.`,
          rubric: [
            'States that the promoter is strong, so initial production is high',
            'Explains that the protein represses itself as it approaches its threshold, stopping the rise',
            'Contrasts with simple regulation, whose response time depends only on removal',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Rosenfeld, Elowitz & Alon (2002), "Negative autoregulation speeds the response times of transcription networks", J. Mol. Biol. 323:785 (abstract)',
      url: 'https://www.cruk.cam.ac.uk/publications/negative-autoregulation-speeds-the-response-times-of-transcription-networks/',
      detail: 'Negative autoregulation in over 40% of known E. coli transcription factors; it reduces the rise time to about one fifth of a cell cycle, against one cell cycle for non-self-regulated units; synthetic circuits in E. coli.',
    },
    {
      title: 'Shen-Orr, Milo, Mangan & Alon (2002), "Network motifs in the transcriptional regulation network of Escherichia coli", Nat. Genet. 31:64',
      url: 'https://jeti.uni-freiburg.de/studenten_seminar/term_paper_SS_22/ng881.pdf',
      detail: '116 transcription factors; 58 autoregulatory interactions (≈ 50% of factors), ≈ 70% of them autorepressors.',
    },
    {
      title: 'Becskei & Serrano (2000), "Engineering stability in gene networks by autoregulation", Nature 405:590',
      url: 'https://www.nature.com/articles/35014651',
      detail: 'Synthetic autorepressing circuits in E. coli; negative feedback increased the stability (uniformity) of expression.',
    },
    {
      title: 'Becskei, Séraphin & Serrano (2001), "Positive feedback in eukaryotic gene networks: cell differentiation by graded to binary response conversion", EMBO J. 20:2528 (PMC125456)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC125456',
      detail: 'Autocatalytic activator in budding yeast converts a graded input into a bimodal (on/off) population.',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'Ch. 3, Autoregulation: a network motif (response time and robustness of negative autoregulation; positive autoregulation)' },
  ],
}
