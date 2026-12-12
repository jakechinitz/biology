import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Elowitz & Leibler 2000: observed period about 150 min; model protein half-life 10 min (Box 1). */
const REPRESSILATOR_PERIOD_MIN = 150
const REPRESSILATOR_PROTEIN_HALF_LIFE_MIN = 10

/** Threshold loop gain for N identical first-order stages in a negative-feedback ring: sec(π/N)^N. */
const thresholdGain = (stages: number) => (1 / Math.cos(Math.PI / stages)) ** stages
/** Period at the onset of oscillation, in stage lifetimes: 2π / tan(π/N). */
const onsetPeriod = (stages: number) => (2 * Math.PI) / Math.tan(Math.PI / stages)

/** Fixed point of the protein-only repressilator, β/(1 + xⁿ) = x, by bisection. */
function fixedPoint(beta: number, n: number): number {
  let lo = 0
  let hi = beta
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    if (beta / (1 + mid ** n) - mid > 0) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

export const oscillators: Topic = {
  id: 'l4-oscillators',
  level: 4,
  unit: 'circuits',
  title: 'Oscillators and clocks',
  summary:
    'Negative feedback that arrives late overshoots and keeps cycling: the repressilator (period about 150 min), the 24-hour clock, and a clock built from three proteins and ATP.',
  prereqs: ['l4-bistability'],
  minutes: 22,
  why: `Feedback that pushes back makes a system settle; the same feedback, delivered late, makes it swing. That one
idea explains the synthetic repressilator, the cell-cycle engine, and the daily clock that times sleep, hormones and
metabolism in almost every cell you own. It also gives a clean lesson in design: what a loop needs before it can keep
time, and what it needs to keep time well.`,
  body: [
    {
      kind: 'text',
      md: `In negative autoregulation a protein represses its own gene, and the level glides smoothly to a steady value.
Now insert a delay between making the repressor and feeling its effect. By the time enough repressor has built up to
shut the gene, more is already on the way, so the level **overshoots**. Production then stays off until the excess
has decayed, and by then the level has fallen **below** the target. The cycle repeats.

Novák and Tyson's survey of biochemical oscillators distils the requirements to four:

1. **Negative feedback**, to bring the system back toward where it started.
2. **Delay**, long enough that the correction arrives late.
3. **Nonlinearity**, steep enough to push the system away from its resting point rather than toward it.
4. **Balanced timescales**, so that no single fast step smooths out the others.`,
    },
    {
      kind: 'text',
      md: `**How much delay?** Model a ring of $N$ identical stages: each component is made in response to the one
before it and decays at rate 1 (time measured in lifetimes), and the last one represses the first. Near the steady state
a small deviation $\\delta_i$ obeys

$$\\frac{d\\delta_i}{dt} = -\\delta_i + g\\,\\delta_{i-1}\\ (\\text{activation}), \\qquad \\frac{d\\delta_1}{dt} = -\\delta_1 - g\\,\\delta_N\\ (\\text{repression}),$$

where $g$ is the gain of each stage: the fractional response of a stage to a small change in its input. Trying
$\\delta \\propto e^{\\lambda t}$ gives $(\\lambda + 1)^N = -G$ with loop gain $G = g^N$, so
$\\lambda = -1 + G^{1/N} e^{i\\pi(2k+1)/N}$. The steady state loses stability, and oscillation begins, when the real part
crosses zero:

$$G > \\sec^N\\!\\left(\\frac{\\pi}{N}\\right).$$`,
    },
    {
      kind: 'text',
      md: `| Stages in the loop $N$ | Loop gain needed | Gain per stage | Period at onset (lifetimes) |
|---|---|---|---|
| 1 or 2 | impossible | | |
| 3 | 8 | 2 | 3.6 |
| 4 | 4 | 1.41 | 6.3 |
| 6 | 2.37 | 1.15 | 10.9 |
| 10 | 1.65 | 1.05 | 19.3 |

Two lessons. A loop of one or two first-order steps can never oscillate however strong it is; it needs at least three,
which is what Novák and Tyson state for chemical networks in general. And every extra stage is extra delay, so longer
loops oscillate with weaker parts and slower periods. At onset the period is $2\\pi/\\tan(\\pi/N)$ lifetimes.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Negative feedback + delay + steep response = oscillation. A ring of $N$ first-order stages oscillates when its
loop gain exceeds $\\sec^N(\\pi/N)$: 8 for three stages, 4 for four, never for two.`,
    },
    {
      kind: 'text',
      md: `**The repressilator.** In 2000 Michael Elowitz and Stanislas Leibler built the three-stage ring from scratch in
*E. coli*: LacI represses the gene for TetR, TetR represses the gene for λ cI, and cI represses the gene for LacI. A
second copy of a TetR-repressed promoter drove green fluorescent protein, so the clock could be watched in single cells.

Modelling told them what to build. Oscillation was favoured by **strong promoters**, **steep repression** (high Hill
coefficients), and **protein lifetimes comparable to mRNA lifetimes**. Ordinary repressors are stable, so they added a
short degradation tag (a few amino acids from the bacterial ssrA system, which marks proteins for the cell's proteases) to
shorten their lives; their model used a protein half-life of 10 minutes and an
mRNA half-life of 2 minutes.`,
    },
    {
      kind: 'text',
      md: `The protein-only version of the model shows why steepness matters. Each repressor follows
$dx_i/dt = \\beta/(1 + x_{i-1}^n) - x_i$ (levels in units of the repression threshold, time in lifetimes). At the
symmetric steady state $\\beta/(1+x^{*n}) = x^*$, and the slope of the repression curve there simplifies to a
per-stage gain

$$g = n\\left(1 - \\frac{x^*}{\\beta}\\right).$$

Three stages need $g > 2$. Since $x^*/\\beta$ is positive, **a Hill coefficient of 2 can never do it**, however strong the
promoter; $n = 3$ works once $\\beta$ is large enough. Including mRNA doubles the number of stages to six, lowering the
bar to a gain of about 1.15 per stage, which is one reason the real circuit could oscillate.`,
    },
    {
      kind: 'sim',
      sim: 'gene-circuit',
      caption:
        'Choose Repressilator. With n = 2 the three proteins ring down to a steady state for any β. Raise n to 3 with β = 10 and they cycle with a period of about 5 protein lifetimes; drop β to 3 and they stop again, since the per-stage gain falls below 2.',
    },
    {
      kind: 'text',
      md: `**What they saw.** At least 40% of cells oscillated in each movie, with a period of about **150 minutes**, roughly
three times the cell-division time. With a 10-minute protein half-life (a lifetime of $10/\\ln 2 \\approx 14$ minutes),
that is about ten protein lifetimes per cycle. The state of the clock survived division: sister cells stayed correlated
for long stretches after splitting. But the oscillations were noisy, varying in period and amplitude from cell to cell
and cycle to cycle.

Sixteen years later Potvin-Trottier, Paulsson and colleagues found the noise sources and removed them, mostly by
*subtracting* parts. The reporter's degradation tag turned out to interfere with the clearing of the repressors, so it
was changed; the repressors' own degradation tags were dropped; and extra TetR binding sites were added as a "sponge" to
raise the threshold at which TetR acts. The streamlined circuit peaked every **14 generations** across a range of growth conditions, drifted in phase by only about 14% per period, and kept phase for hundreds of generations. Whole flasks of cells
oscillated in step without any coupling between them.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Oscillation is not the same as good timekeeping. The first repressilator met all four requirements and still
ran ragged; precision came from removing noise sources, not from adding loops. A natural clock has to solve the same
problem with molecules present at a few hundred copies (the next topic is about that noise).`,
    },
    {
      kind: 'text',
      md: `**The 24-hour clock.** Animals, plants, fungi and some bacteria carry circadian clocks that free-run with a period
close to a day. Measured in people kept from daylight cues, the human period averages a little over 24 hours: about
24.19 h in men and 24.09 h in women in one study. In mammals the core loop is a transcription-translation feedback loop
of the kind above:

- CLOCK and BMAL1 pair up and switch on the *Per* and *Cry* genes.
- PER and CRY proteins build up in the cytoplasm, pair, and are modified by casein kinase 1 (δ and ε), enzymes that attach phosphate groups; the phosphates govern their
  stability and entry into the nucleus.
- In the nucleus PER:CRY inhibits CLOCK:BMAL1, shutting off its own genes.
- PER and CRY are degraded, the repression lifts, and the cycle restarts about 24 hours after it began.

The slow steps of phosphorylation, nuclear entry and degradation are the delay. A master clock in the brain's
suprachiasmatic nucleus keeps the body's many cellular clocks aligned with light. The 2017 Nobel Prize in Physiology or
Medicine went to Jeffrey Hall, Michael Rosbash and Michael Young for working out this kind of mechanism, starting from the
*period* gene of fruit flies.`,
    },
    {
      kind: 'text',
      md: `**Temperature compensation.** Chemistry speeds up with heat. The temperature coefficient $Q_{10}$ is the factor
by which a rate rises for a 10 °C increase, and for most biological processes it is about 2 to 3. A clock built from
ordinary reactions would then run two to three times faster on a warm day, which is useless for telling time. Circadian
clocks are **temperature compensated**: their $Q_{10}$ is close to 1, so the period barely changes. How opposing
temperature effects cancel is still being worked out.`,
    },
    {
      kind: 'text',
      md: `**A clock in a test tube.** The cyanobacterium (a photosynthetic bacterium) *Synechococcus elongatus* keeps time with three proteins, KaiA,
KaiB and KaiC. In 2005 Nakajima, Kondo and colleagues mixed the three purified proteins with ATP and nothing else, and
KaiC's phosphorylation rose and fell with a period near 24 hours, for days. No genes, no transcription, no translation:
the delay and the feedback are built into how the proteins bind and modify one another.

KaiC is also an extraordinarily slow ATPase (an enzyme that splits ATP), burning about **15 ATP per day**, one every hour and a half or so. Across the
normal protein and five mutants that change the clock's period, this ATPase rate is proportional to the clock's frequency,
and it is itself nearly independent of temperature ($Q_{10}$ about 1.0 for KaiC alone, about 1.2 with KaiA and KaiB). A
very slow, temperature-insensitive reaction at the core sets the pace of the whole clock.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Repressilator: **about 150 min** period (3 cell divisions); improved version **14 generations**. Human circadian
period: **about 24.1-24.2 h**. KaiC: **about 15 ATP per day**. Ordinary biochemistry: $Q_{10}$ **about 2-3**; clocks:
**about 1**.`,
    },
    {
      kind: 'text',
      md: `The next oscillator in the course is the cell cycle, where the negative-feedback loop is wrapped in switches so
that the cell commits to each phase rather than drifting through it.`,
    },
  ],
  worked: {
    problem: `A protein-only repressilator has $\\beta = 10$ and Hill coefficient $n = 3$ (levels in units of the repression
threshold). Will it oscillate? Its steady state is $x^* \\approx 1.70$.`,
    steps: [
      'Check the steady state: $\\beta/(1 + x^{*3}) = x^*$ is the same as $x^{*4} + x^* = \\beta$. With $x^* = 1.70$: $1.70^4 + 1.70 = 8.35 + 1.70 = 10.05 \\approx 10$. Good.',
      'Per-stage gain: $g = n(1 - x^*/\\beta) = 3 \\times (1 - 1.70/10) = 3 \\times 0.83 = 2.49$.',
      'Loop gain: $G = g^3 = 2.49^3 \\approx 15.4$, against the threshold $\\sec^3(60°) = 2^3 = 8$.',
      'Since $G > 8$ (equivalently $g > 2$), the steady state is unstable and the ring oscillates.',
      'With $n = 2$ instead, the steady state is $x^* = 2$ ($2^3 + 2 = 10$) and $g = 2 \\times (1 - 0.2) = 1.6$: below 2, so it settles.',
    ],
    answer: `It oscillates: each stage has gain about 2.5, above the threshold of 2 for a three-stage ring. The same circuit
with $n = 2$ only rings down. Simulated, the $n = 3$ ring cycles with a period of about 5 protein lifetimes.`,
  },
  problems: [
    {
      id: 'loop-threshold',
      make(rng) {
        const N = rng.pick([3, 4, 5, 6, 8, 10])
        const G = thresholdGain(N)
        return {
          kind: 'numeric',
          prompt: `A negative-feedback ring has ${N} identical first-order stages. Using the condition $G > \\sec^N(\\pi/N)$, what loop
gain $G$ must the ring exceed to oscillate?`,
          answer: G,
          solution: `$\\pi/${N}$ rad $= ${fmt(180 / N)}°$, $\\cos(${fmt(180 / N)}°) = ${fmt(Math.cos(Math.PI / N), 4)}$, so $\\sec = ${fmt(1 / Math.cos(Math.PI / N), 4)}$.
Raised to the power ${N}: $G >$ ${num(G)}, a gain of ${num(G ** (1 / N))} per stage. More stages means more delay and a lower bar.`,
          hint: '$\\sec x = 1/\\cos x$.',
        }
      },
    },
    {
      id: 'stage-gain',
      make(rng) {
        let beta: number, n: number, x: number, g: number
        do {
          beta = rng.pick([3, 5, 10, 20, 30])
          n = rng.pick([2, 2.5, 3, 4])
          x = Number(fixedPoint(beta, n).toFixed(3))
          g = n * (1 - x / beta)
        } while (Math.abs(g - 2) < 0.05)
        return {
          kind: 'numeric',
          prompt: `In a protein-only repressilator with $\\beta = ${beta}$ and $n = ${n}$, the symmetric steady state is $x^* = ${x}$. What is the
per-stage gain $g = n(1 - x^*/\\beta)$?`,
          answer: g,
          solution: `$g = ${n} \\times (1 - ${x}/${beta}) = ${n} \\times ${fmt(1 - x / beta, 4)} \\approx$ ${num(g)}.
${g > 2 ? 'That is above 2, so the three-stage ring oscillates.' : 'That is below 2, so the ring settles to its steady state.'}`,
        }
      },
    },
    {
      id: 'onset-period',
      make(rng) {
        const N = rng.pick([3, 4, 6])
        const halfLife = rng.pick([5, 10, 20, 30])
        const lifetime = halfLife / Math.LN2
        const periodMin = onsetPeriod(N) * lifetime
        return {
          kind: 'numeric',
          prompt: `A ring of ${N} identical stages oscillates just above threshold, where the period is $2\\pi/\\tan(\\pi/N)$
lifetimes. Each component has a half-life of ${halfLife} min. What is the period, in minutes?`,
          answer: periodMin,
          unit: 'min',
          solution: `Lifetime $= t_{1/2}/\\ln 2 = ${halfLife}/0.693 = ${fmt(lifetime)}$ min. Period in lifetimes: $2\\pi/\\tan(${fmt(180 / N)}°) = ${fmt(onsetPeriod(N))}$.
Period $= ${fmt(onsetPeriod(N))} \\times ${fmt(lifetime)} \\approx$ ${num(periodMin)} min.`,
          hint: 'Convert half-life to lifetime first: lifetime = half-life / ln 2.',
        }
      },
    },
    {
      id: 'q10-period',
      make(rng) {
        const q10 = rng.pick([1.1, 1.2, 2, 2.5, 3])
        const rise = rng.pick([5, 10, 15])
        const period = 24 / q10 ** (rise / 10)
        return {
          kind: 'numeric',
          prompt: `A clock runs with a 24-hour period at 25 °C. Its pace-setting reaction has $Q_{10} = ${q10}$. If the period is set
entirely by that reaction, what is the period at ${25 + rise} °C, in hours?`,
          answer: period,
          unit: 'h',
          solution: `The rate rises by $Q_{10}^{\\Delta T/10} = ${q10}^{${rise / 10}} = ${fmt(q10 ** (rise / 10))}$; the period falls by the same factor:
$24/${fmt(q10 ** (rise / 10))} \\approx$ ${num(period)} h. ${q10 >= 2 ? 'An uncompensated clock like this would be useless outdoors.' : 'Close to compensated: the period barely moves.'}`,
        }
      },
    },
    {
      id: 'lifetimes-per-cycle',
      make(rng) {
        const halfLife = rng.pick([5, 8, 10, 15, 20])
        const lifetimes = REPRESSILATOR_PERIOD_MIN / (halfLife / Math.LN2)
        return {
          kind: 'numeric',
          prompt: `The original repressilator cycled with a period of about ${REPRESSILATOR_PERIOD_MIN} minutes. If its repressor proteins had a
half-life of ${halfLife} minutes, how many protein lifetimes does one cycle last?`,
          answer: lifetimes,
          solution: `Lifetime $= ${halfLife}/\\ln 2 = ${fmt(halfLife / Math.LN2)}$ min. Cycles: $${REPRESSILATOR_PERIOD_MIN}/${fmt(halfLife / Math.LN2)} \\approx$ ${num(lifetimes)} lifetimes.
${halfLife === REPRESSILATOR_PROTEIN_HALF_LIFE_MIN ? 'With the 10-minute half-life of Elowitz and Leibler\'s model, about ten lifetimes per cycle.' : 'The period is set by how fast the repressors are cleared.'}`,
        }
      },
    },
    {
      id: 'phase-drift',
      make(rng) {
        const drift = rng.pick([0.05, 0.1, 0.2, 0.3])
        const periods = (0.5 / drift) ** 2
        return {
          kind: 'numeric',
          prompt: `Model a noisy clock's phase as a random walk: each period adds an independent timing error with standard deviation
${drift * 100}% of a period. After how many periods does the accumulated standard deviation reach half a period?`,
          answer: periods,
          unit: 'periods',
          solution: `Independent errors add in variance, so after $k$ periods the spread is $${drift}\\sqrt{k}$ periods. Setting $${drift}\\sqrt{k} = 0.5$:
$k = (0.5/${drift})^2 =$ ${num(periods)} periods. Halving the per-cycle error quadruples how long the clock stays useful.`,
          hint: 'Random-walk spread grows as the square root of the number of steps.',
        }
      },
    },
    {
      id: 'two-stage',
      make() {
        return {
          kind: 'choice',
          prompt: 'A gene product represses its own gene through one intermediate (two first-order stages in the loop). Can the loop oscillate if the repression is made extremely steep?',
          options: [
            'No: a two-stage loop never reaches the phase lag needed; at least three stages, or an explicit delay, are required.',
            'Yes: any negative feedback loop oscillates once its Hill coefficient is large enough.',
            'Yes, but only if the protein is very stable, so the delay comes from slow decay.',
            'No: negative feedback can only produce oscillations when combined with positive feedback.',
          ],
          correct: 0,
          solution: `For $N = 2$ the threshold $\\sec^2(90°)$ is infinite: each first-order stage lags by at most 90°, so two cannot reach
the 180° needed to turn negative feedback into reinforcement. Steepness cannot fix missing delay. Positive feedback can help
make oscillators robust, but it is not required.`,
        }
      },
    },
    {
      id: 'kai-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'Purified KaiA, KaiB and KaiC with ATP oscillate with a near-24-hour period in a test tube. What does this show?',
          options: [
            'A circadian oscillator can run on protein interactions and phosphorylation alone, without transcription or translation.',
            'Cyanobacteria need no transcription-translation loops at all, so their gene expression is not rhythmic.',
            'Any three proteins mixed with ATP will oscillate if left long enough.',
            'Temperature compensation comes from the test tube, not from the proteins.',
          ],
          correct: 0,
          solution: `The in vitro rhythm proves that the core timing can be post-translational. In living cyanobacteria the Kai
oscillator still drives rhythmic gene expression; the experiment shows what is sufficient for timekeeping, not that genes play no part.`,
        }
      },
    },
    {
      id: 'mammal-loop',
      make() {
        return {
          kind: 'order',
          prompt: 'Put one turn of the mammalian circadian loop in order, starting from the active transcription factor.',
          items: [
            'CLOCK:BMAL1 switches on the *Per* and *Cry* genes',
            'PER and CRY proteins accumulate in the cytoplasm and are phosphorylated by casein kinase 1',
            'PER:CRY complexes enter the nucleus',
            'PER:CRY inhibits CLOCK:BMAL1, shutting off its own genes',
            'PER and CRY are degraded and repression lifts, about a day after the start',
          ],
          solution: 'Activation, slow accumulation and modification (the delay), nuclear entry, repression, and clearance: negative feedback with a built-in lag.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Elowitz & Leibler, "A synthetic oscillatory network of transcriptional regulators", Nature 403:335 (2000)',
      url: 'https://sites.ecse.rpi.edu/~agung/ese680files/elowitz00.pdf',
      detail:
        'LacI, TetR and λ cI ring with GFP reporter; period about 150 min, roughly threefold the cell-division time; at least 40% of cells oscillated in each movie; ssrA-based degradation tags; model protein half-life 10 min and mRNA half-life 2 min (Box 1); oscillations favoured by strong promoters, high Hill coefficients and comparable protein and mRNA decay rates; sibling cells stayed correlated after septation.',
    },
    {
      title: 'Potvin-Trottier, Lord, Vinnicombe & Paulsson, "Synchronous long-term oscillations in a synthetic gene circuit", Nature 538:514 (2016)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5637407',
      detail:
        'Reporter ssrA tag interfered with repressor degradation; streamlined circuit peaks every ~14 generations under all conditions tested; phase drift ~14% per period; kept phase for hundreds of generations; flasks oscillated synchronously.',
    },
    {
      title: 'Novák & Tyson, "Design principles of biochemical oscillators", Nat. Rev. Mol. Cell Biol. 9:981 (2008)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2796343',
      detail:
        'Requirements: negative feedback, sufficient delay, nonlinearity, balanced timescales; oscillation impossible in a two-component negative feedback loop; at least three species and three regulatory links needed.',
    },
    {
      title: 'Wikipedia: Circadian rhythm',
      url: 'https://en.wikipedia.org/wiki/Circadian_rhythm',
      detail:
        'Temperature compensation means Q10 near 1; human free-running period 24.19 h (men) and 24.09 h (women); 2017 Nobel to Hall, Rosbash and Young; Synechococcus clock reconstituted in vitro with KaiA, KaiB, KaiC and ATP.',
    },
    {
      title: 'Wikipedia: Circadian clock',
      url: 'https://en.wikipedia.org/wiki/Circadian_clock',
      detail:
        'CLOCK:BMAL1 drives Per and Cry; PER:CRY return to the nucleus and inhibit CLOCK:BMAL1; reversible phosphorylation regulates nuclear entry; CSNK1E/CSNK1D regulate turnover; loop takes about 24 h; master clock in the suprachiasmatic nucleus.',
    },
    {
      title: 'Wikipedia: Q10 (temperature coefficient)',
      url: 'https://en.wikipedia.org/wiki/Q10_(temperature_coefficient)',
      detail: 'For most biological systems Q10 is about 2 to 3.',
    },
    {
      title: 'Wikipedia: KaiC',
      url: 'https://en.wikipedia.org/wiki/KaiC',
      detail:
        'Nakajima et al. (2005): in vitro KaiC phosphorylation oscillated with a near 24 h period; KaiABC sufficient in the presence of ATP; KaiC ATPase temperature compensated, Q10 about 1.1.',
    },
    {
      title: 'Nakajima et al., "Reconstitution of circadian oscillation of cyanobacterial KaiC phosphorylation in vitro", Science 308:414 (2005)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1994132',
      detail: 'Cited via Nishiwaki et al., EMBO J. 2007: KaiA, KaiB, KaiC and ATP give a robust circadian oscillation of KaiC phosphorylation.',
    },
    {
      title: 'Terauchi et al., "ATPase activity of KaiC determines the basic timing for circadian clock of cyanobacteria", PNAS 104:16377 (2007)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2042214',
      detail:
        'KaiC ATPase about 15 ATP per day; activity of wild type and five period mutants proportional to circadian frequency; Q10 about 1.0 for KaiC alone (25-35 °C), about 1.2 with KaiA and KaiB.',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'General reference: design principles of gene circuits, including negative feedback oscillators and the repressilator' },
  ],
}
