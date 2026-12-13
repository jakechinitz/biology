import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Rng } from '../rng'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')
/** An exact count with thousands separators, for plain text (outside math). */
const count = (value: number) => value.toLocaleString('en-US')

/** Georgopoulos et al. 1982: 606 arm-related cells, 323 active in the task, 241 directionally tuned; 8 directions 45° apart; cosine fit in about 75% of tuned cells. */
const GEORGOPOULOS = { examined: 606, active: 323, tuned: 241, directions: 8 }
/** Gallego et al. 2017: arrays record about 100 neurons; wrist task with 68 neurons, 10 modes ≈ 70% of variance; manifolds of 3, 6 and 10 dimensions in different studies. */
const MANIFOLD = { neurons: 68, modes: 10, variancePct: 70 }
/** Churchland et al. 2012: 4 monkeys, 469 single neurons plus 364 from two 96-electrode arrays; top 6 PCs; jPCA plane 28% of variance; rotations up to ≈ 2.5 Hz. */
const CHURCHLAND = { monkeys: 4, single: 469, arrays: 364, pcs: 6, planePct: 28, hz: 2.5 }
/** Manley et al. 2024: up to 1 million neurons; half the variance in 16 dimensions. */
const MANLEY = { neurons: 1e6, halfDims: 16 }
/** Thorpe, Fize & Marlot 1996: images flashed for 20 ms; processing done in under 150 ms. */
const THORPE = { flashMs: 20, ms: 150 }
/** Speech and handwriting BCIs. Natural conversation 160 words per minute (cited by Willett et al. 2023). */
const CONVERSATION_WPM = 160
const BCIS = [
  { name: 'Willett et al. 2023 (attempted speech, 125,000-word vocabulary)', wpm: 62, wer: 0.238 },
  { name: 'Willett et al. 2023 (attempted speech, 50-word vocabulary)', wpm: 62, wer: 0.091 },
  { name: 'Metzger et al. 2023 (surface electrodes, large vocabulary)', wpm: 78, wer: 0.25 },
]
const VOCAB = { large: 125000, small: 50 }

/** Angle in degrees, 0-360, of a 2D vector. */
const angleDeg = (x: number, y: number) => ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360
const rad = (deg: number) => (deg * Math.PI) / 180
/** fmt, wrapped in parentheses when negative, for use after an operator. */
const signed = (value: number, figures = 3) => (value < 0 ? `(${fmt(value, figures)})` : fmt(value, figures))

/** Worked example: four hypothetical cosine-tuned cells, baseline 20 spikes/s, modulation 15 spikes/s, movement at 60°. */
const WORKED = (() => {
  const b0 = 20
  const c1 = 15
  const move = 60
  const cells = [0, 90, 180, 270].map((pref) => {
    const rate = Math.round((b0 + c1 * Math.cos(rad(move - pref))) * 10) / 10
    const w = (rate - b0) / c1
    return { pref, rate, w }
  })
  const x = cells.reduce((s, c) => s + c.w * Math.cos(rad(c.pref)), 0)
  const y = cells.reduce((s, c) => s + c.w * Math.sin(rad(c.pref)), 0)
  return { b0, c1, move, cells, x, y, angle: angleDeg(x, y) }
})()

/** Circular distance between two angles in degrees, 0-180. */
const angleGap = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180)

/**
 * A population-vector problem whose answer is safely away from 0°/360°, and at least 15° from every preferred
 * direction, so that naming the most active cell's preferred direction is marked wrong.
 */
function populationCase(rng: Rng) {
  const b0 = rng.pick([10, 15, 20, 25])
  const c1 = rng.pick([8, 10, 12, 15])
  for (;;) {
    const move = rng.int(3, 33) * 10
    const prefs = rng.pick([
      [0, 90, 180, 270],
      [0, 120, 240],
      [45, 135, 225, 315],
      [30, 150, 270],
    ])
    const cells = prefs.map((pref) => ({ pref, rate: Math.round(b0 + c1 * Math.cos(rad(move - pref))) }))
    const x = cells.reduce((s, c) => s + ((c.rate - b0) / c1) * Math.cos(rad(c.pref)), 0)
    const y = cells.reduce((s, c) => s + ((c.rate - b0) / c1) * Math.sin(rad(c.pref)), 0)
    const angle = angleDeg(x, y)
    const clear = prefs.every((pref) => angleGap(angle, pref) > 15)
    if (angle > 20 && angle < 340 && clear && Math.hypot(x, y) > 0.3) return { b0, c1, cells, x, y, angle }
  }
}

export const neuralCodes: Topic = {
  id: 'l7-neural-codes',
  level: 7,
  unit: 'brains',
  title: 'Neural codes and population dynamics',
  summary:
    'Neurons signal with how often they fire, sometimes with exactly when, and above all as populations: a weighted sum of broadly tuned motor cortex cells points in the direction of the arm. Population activity is often confined to a few dimensions, and decoders built on it now let paralysed people speak through a computer at 30-80 words a minute.',
  prereqs: ['l7-recording'],
  // Rate versus timing is still argued over, and the rotation reading of motor cortex is mainstream but debated.
  confidence: 'mainstream',
  minutes: 28,
  why: `Imagine hearing a click and seeing a row of electrical spikes on a screen. Could you tell how loud the
click was, or when it happened? The answer depends on which features of the recording you keep.`,
  body: [
    {
      kind: 'text',
      md: `**More weight, more spikes.** In 1926 Edgar Adrian and Yngve Zotterman hung weights from a muscle and recorded from
the sensory nerve that carries signals from it to the spinal cord. Heavier weights did not make bigger spikes: every spike was the same
size, the all-or-none event of the action-potential topic. What changed was how many spikes came per second.

That is a **rate code**: the message is the firing rate, the number of spikes $n$ counted in a window of time $T$,

$$r = \\frac{n}{T},$$

with windows of a few hundred milliseconds (100 ms or 500 ms are typical choices) and any finer timing ignored. Most of
what follows treats rates as the currency, because they are robust and easy to measure.`,
    },
    {
      kind: 'text',
      md: `**Counting is noisy.** A neuron's spikes are irregular, and a common simple model treats them as random events
at an average rate $r$ (a **Poisson process**). Then the count in a window has mean $rT$ and standard deviation
$\\sqrt{rT}$, so the relative error of a rate read from one neuron is

$$\\frac{\\sqrt{rT}}{rT} = \\frac{1}{\\sqrt{rT}}.$$

Say a neuron fires at 20 spikes per second and you have 100 ms: you expect 2 spikes, give or take 1.4, a 70% error. And
there is little time to spare. Thorpe and colleagues (1996) flashed photographs for ${THORPE.flashMs} ms and asked people
whether each contained an animal; brain signals separating the two answers appeared about ${THORPE.ms} ms after the
flash. That leaves no time for any one neuron to average its spikes over long windows. Two ways out: read **many neurons at once**, or use **when** the spikes come, not just how many.`,
    },
    {
      kind: 'text',
      md: `**Timing codes.** In a **temporal code** information sits in the precise timing of spikes, on a millisecond scale. The
two trains 000111000111 and 001100110011 (1 = a spike in a 1 ms bin) have the same count and the same rate, but different
patterns, and a downstream neuron that sums inputs over a few milliseconds can tell them apart. Very brief events, such
as the arrival-time difference that tells you which side a sound came from, seem to need timing. How much the cortex
relies on precise timing, beyond rates, is still argued over.`,
    },
    {
      kind: 'check',
      prompt: `Suppose a burst of spikes marks the start of a sound. The rows show equal time windows.
Could you tell which sound started later if you kept only the spike counts?`,
      figure: 'spikes',
      explanation: `Both trains contain the same number of spikes, so they give the same average rate. Moving the burst
changes when it happens. Once the decoder throws away the spike times it cannot recover that onset from
the count.`,
    },
    {
      kind: 'text',
      md: `**Population codes: a vote of broadly tuned cells.** The **motor cortex** is the strip of cortex that drives
voluntary movement. Apostolos Georgopoulos and colleagues (1982) recorded its neurons one at a time while monkeys moved a
handle across a flat surface, always from the same starting point and by the same distance, in ${GEORGOPOULOS.directions}
directions 45° apart. Of ${GEORGOPOULOS.examined}
arm-related cells, ${GEORGOPOULOS.active} were active in the task, and ${GEORGOPOULOS.tuned} of those changed their rate in an
orderly way with direction. Each fired most for one **preferred direction** $\\theta_0$ and less and less for directions
further away. For about three-quarters of them the rate was a cosine:

$$r(\\theta) = b_0 + c_1 \\cos(\\theta - \\theta_0)$$

where $b_0$ is the cell's average rate and $c_1$ how strongly it is tuned. That tuning is broad: a cell fires above its
average for every direction within 90° of its preference, so no single cell can say precisely where the arm is going.
Different cells prefer different directions.`,
    },
    {
      kind: 'text',
      md: `In 1986 they combined them. Give each cell an arrow $\\hat u_i$ pointing along its preferred direction, scale the
arrow by how far the cell's rate is above or below its average, and add up all the arrows:

$$\\vec P = \\sum_i w_i\\, \\hat u_i, \\qquad w_i = \\frac{r_i - b_{0,i}}{c_{1,i}}.$$

The sum, the **population vector**, pointed in the direction the arm moved. Why it works: with cosine tuning,
$w_i = \\cos(\\theta - \\theta_i)$ for a movement in direction $\\theta$. If the preferred directions are spread evenly around
the circle,

$$\\sum_{i=1}^{N} \\cos(\\theta - \\theta_i) \\begin{pmatrix} \\cos\\theta_i \\\\ \\sin\\theta_i \\end{pmatrix} = \\frac{N}{2} \\begin{pmatrix} \\cos\\theta \\\\ \\sin\\theta \\end{pmatrix},$$

because the cross terms average to zero. Many vague votes, each pulling toward its own preference, add up to a sharp
answer. The population vector is the simplest **decoder**: a rule that turns a population's activity into a variable
the experimenter can read, here a direction.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Single neurons are broadly tuned and noisy; populations are precise. Decoding is a weighted sum (or a learned
function) of many neurons' rates.`,
    },
    {
      kind: 'text',
      md: `**Population activity lives on a manifold.** Record $N$ neurons and their rates at any instant form a point in an
$N$-dimensional space, one axis per neuron. As behaviour unfolds the point moves. If the neurons varied independently it
could wander anywhere, but it does not: the activity stays close to a much smaller surface, a **neural manifold**,
because neurons that share inputs and connections rise and fall together. Its few axes, called **neural modes**, are
usually found by **principal component analysis** (PCA), which finds the directions along which the cloud of points is
most spread out.

In one motor cortex recording of ${MANIFOLD.neurons} neurons during a wrist task, ${MANIFOLD.modes} modes captured about
${MANIFOLD.variancePct}% of the variance; studies of reaching found manifolds of 3, 6 and 10 dimensions. The manifold is not
just a convenient summary. Sadtler and colleagues (2014) let monkeys move a cursor with their motor cortex activity
through a brain-computer interface, then changed the mapping. When the new mapping used activity patterns already on the
manifold, the monkeys adapted within a session; when it required patterns off the manifold, they largely could not.`,
    },
    {
      kind: 'text',
      md: `**Dynamics: motor cortex as an engine.** Churchland and colleagues (2012) looked at how the population state
moves during a reach, in ${CHURCHLAND.monkeys} monkeys (${CHURCHLAND.single} neurons recorded singly, plus ${CHURCHLAND.arrays}
recorded together on two 96-electrode arrays). Within the top ${CHURCHLAND.pcs} principal components they found a plane in
which the state **rotates**, about one cycle per movement at up to about ${CHURCHLAND.hz} Hz, with the starting point of
the rotation set by the activity just before movement. That plane held on average ${CHURCHLAND.planePct}% of the variance.

The finding is the rotation. The interpretation, now mainstream but still debated, is that motor cortex is less a map of
movement variables (direction, speed) than a **dynamical system**, $\\dot{\\vec x} = f(\\vec x)$, whose preparatory state sets
an initial condition and whose own dynamics then generate the time course of the muscle commands. Single neurons' complex,
confusing responses become simple once viewed as projections of that low-dimensional motion.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Low-dimensional" depends on the task, the area and how many neurons you record. In mouse visual cortex responding
to natural images, the variance spread across many dimensions, falling off only as $1/n$ for the $n$-th component
(Stringer et al., 2019). Imaging up to a million neurons across mouse cortex, Manley and colleagues (2024) found half the
variance in ${MANLEY.halfDims} dimensions tied to behaviour, but the number of dimensions kept growing as more neurons were
added. Simple reaching tasks yield simple manifolds; rich stimuli and big recordings do not.`,
    },
    {
      kind: 'text',
      md: `**Decoding a voice.** In 2023 a woman with **ALS** (amyotrophic lateral sclerosis, a disease that destroys the nerve
cells controlling the muscles), who could still make sounds but no longer intelligible speech, had four small
**microelectrode arrays**, square grids of 64 electrodes each that penetrate a small patch of cortex, placed in
speech-related areas (only the two in a speech motor area, called 6v, turned out to be useful). As she
attempted to say sentences, Willett and colleagues decoded them:

1. spikes on the electrodes were counted in 20 ms bins;
2. a **recurrent neural network** (an artificial network that keeps an internal state over time) turned those counts into
   the probability of each of the 39 English phonemes (speech sounds), plus silence, every 80 ms;
3. a language model, which knows which word sequences are likely, chose the most probable words from a 125,000-word
   vocabulary;
4. the words appeared on a screen.

She reached 62 words per minute, against about 160 for natural conversation, with 23.8% of words wrong on the full
vocabulary and 9.1% on a 50-word one.`,
    },
    {
      kind: 'text',
      md: `Other groups and methods, published 2021-2025:

| Study | Recording | Result |
|---|---|---|
| Willett et al. 2021 | intracortical arrays, attempted handwriting | 90 characters per minute, 94.1% correct before autocorrect |
| Willett et al. 2023 | 4 × 64-electrode arrays, attempted speech | 62 words/min; 23.8% word errors (125,000 words) |
| Metzger et al. 2023 | electrode sheet on the cortex surface | 78 words/min; 25% word errors; also a talking face and synthesised voice |
| Card et al. 2024 | 4 arrays, 256 electrodes | 97.5% of words correct in self-paced use over 8.4 months and 248 hours; about 32 words/min in a self-paced copying task |
| Wairagkar et al. 2025 | 256 electrodes | voice synthesised instantly as the man attempted to speak, with intonation and simple singing |
| Kunz et al. 2025 | arrays in 4 people | imagined (inner) speech also decodable from motor cortex, and ways to block unintended decoding |

As of late 2026 these are the reference results; check current reports before quoting a "record", because the field moves
fast.`,
    },
    {
      kind: 'text',
      md: `**How much information is that?** Choosing one item from $V$ equally likely options carries $\\log_2 V$ **bits**.
One word from ${count(VOCAB.large)} is $\\log_2 ${count(VOCAB.large).replace(/,/g, '{,}')} \\approx ${fmt(Math.log2(VOCAB.large))}$ bits, so 62 words per minute
is at most

$$\\frac{62 \\times ${fmt(Math.log2(VOCAB.large))}}{60} \\approx ${fmt((62 * Math.log2(VOCAB.large)) / 60)} \\text{ bits per second}.$$

The real figure is lower: words are far from equally likely (which is exactly what the language model exploits), and
errors cost information. Still, the comparison with a population vector, a single direction, shows how far decoding has
come: from reading one variable to reading language.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Motor cortex: **${GEORGOPOULOS.tuned} of ${GEORGOPOULOS.active}** task cells directionally tuned, mostly as cosines. Manifold: about
**${MANIFOLD.modes}** modes for **${MANIFOLD.variancePct}%** of the variance of ${MANIFOLD.neurons} neurons. Speech BCIs: **62-78** words per
minute in demonstrations, about **32** in self-paced copying sustained over months, versus **160** for normal speech.`,
    },
  ],
  worked: {
    problem: `Four motor cortex cells follow $r = b_0 + c_1\\cos(\\theta - \\theta_0)$ with $b_0 = ${WORKED.b0}$ and $c_1 = ${WORKED.c1}$ spikes/s,
and preferred directions 0°, 90°, 180° and 270°. During one reach they fire at ${WORKED.cells.map((c) => c.rate).join(', ')}
spikes/s. In which direction did the arm move?`,
    steps: [
      `Weights $w_i = (r_i - ${WORKED.b0})/${WORKED.c1}$: ${WORKED.cells.map((c) => `$${fmt(c.w, 3)}$`).join(', ')}.`,
      `x-component: $\\sum w_i \\cos\\theta_i = ${fmt(WORKED.cells[0].w, 3)} \\times 1 + ${signed(WORKED.cells[2].w)} \\times (-1) = ${fmt(WORKED.x, 3)}$ (the 90° and 270° cells have $\\cos = 0$).`,
      `y-component: $\\sum w_i \\sin\\theta_i = ${fmt(WORKED.cells[1].w, 3)} \\times 1 + ${signed(WORKED.cells[3].w)} \\times (-1) = ${fmt(WORKED.y, 3)}$.`,
      `Direction: $\\arctan(${fmt(WORKED.y, 3)} / ${fmt(WORKED.x, 3)}) \\approx ${fmt(WORKED.angle, 3)}$°, in the first quadrant since both components are positive.`,
    ],
    answer: `About ${Math.round(WORKED.angle)}°. No single cell said this: the 90° cell was most active, but the 0° cell's
moderate excitation and the 180° and 270° cells' suppression pulled the vector to the true direction.`,
  },
  problems: [
    {
      id: 'tuning-rate',
      make(rng) {
        const b0 = rng.pick([10, 15, 20, 30])
        // Modulation below the baseline rate, so the cosine never asks for a negative firing rate.
        const c1 = rng.pick([5, 8, 10, 12].filter((c) => c < b0))
        const pref = rng.pick([0, 45, 90, 135, 180, 225, 270, 315])
        const offset = rng.pick([0, 30, 45, 60, 120, 135, 150])
        const move = (pref + offset) % 360
        const r = b0 + c1 * Math.cos(rad(move - pref))
        return {
          kind: 'numeric',
          prompt: `A motor cortex cell has cosine tuning $r = b_0 + c_1\\cos(\\theta - \\theta_0)$ with $b_0 = ${b0}$ spikes/s,
$c_1 = ${c1}$ spikes/s and preferred direction $\\theta_0 = ${pref}$°. What is its firing rate for a movement toward ${move}°?`,
          answer: r,
          unit: 'spikes/s',
          solution: `The angle from the preferred direction is ${offset}°, and $\\cos ${offset}° = ${fmt(Math.cos(rad(offset)), 3)}$.
Rate: $${b0} + ${c1} \\times ${Math.cos(rad(offset)) < 0 ? `(${fmt(Math.cos(rad(offset)), 3)})` : fmt(Math.cos(rad(offset)), 3)} = ${fmt(r, 3)}$ spikes/s.`,
        }
      },
    },
    {
      id: 'population-vector',
      make(rng) {
        const c = populationCase(rng)
        return {
          kind: 'numeric',
          prompt: `Cosine-tuned cells share $b_0 = ${c.b0}$ and $c_1 = ${c.c1}$ spikes/s. Their preferred directions and rates during
one movement are: ${c.cells.map((cell) => `${cell.pref}°: ${cell.rate} spikes/s`).join('; ')}. Compute the population vector
$\\vec P = \\sum_i \\frac{r_i - b_0}{c_1}\\hat u_i$ and give its direction in degrees, between 0 and 360.`,
          answer: c.angle,
          unit: '°',
          tolerance: 0.03,
          solution: `Weights: ${c.cells.map((cell) => `${cell.pref}°: $${fmt((cell.rate - c.b0) / c.c1, 3)}$`).join(', ')}.
$P_x = \\sum w_i\\cos\\theta_i = ${fmt(c.x, 3)}$, $P_y = \\sum w_i \\sin\\theta_i = ${fmt(c.y, 3)}$.
Direction: $\\operatorname{atan2}(P_y, P_x) = ${fmt(c.angle, 3)}$°.`,
          hint: 'Weight each preferred-direction arrow by (rate − b₀)/c₁, add the x and y components, then take the angle; check the quadrant.',
        }
      },
    },
    {
      id: 'counting-noise',
      make(rng) {
        const r = rng.pick([5, 10, 20, 40, 80])
        const askWindow = rng.next() < 0.5
        if (askWindow) {
          const err = rng.pick([0.1, 0.2, 0.3])
          const T = 1 / (r * err * err)
          return {
            kind: 'numeric',
            prompt: `Model a neuron firing at ${r} spikes/s as a Poisson process. How long a counting window $T$ (in seconds) is needed
for the relative error of its rate estimate, $1/\\sqrt{rT}$, to fall to ${err * 100}%?`,
            answer: T,
            unit: 's',
            solution: `$1/\\sqrt{rT} = ${err}$ gives $rT = 1/${err}^2 = ${fmt(1 / (err * err))}$ spikes, so $T = ${fmt(1 / (err * err))}/${r} = ${fmt(T)}$ s.
Far longer than the brain takes to recognise an image, which is why it must pool many neurons.`,
          }
        }
        const Tms = rng.pick([50, 100, 200, 500])
        const rel = 1 / Math.sqrt((r * Tms) / 1000)
        return {
          kind: 'numeric',
          prompt: `Model a neuron firing at ${r} spikes/s as a Poisson process. Counting its spikes for ${Tms} ms, what is the relative error
$1/\\sqrt{rT}$ of the rate estimate, as a percentage?`,
          answer: rel * 100,
          unit: '%',
          solution: `Expected count $rT = ${r} \\times ${Tms / 1000} = ${fmt((r * Tms) / 1000)}$. Relative error $1/\\sqrt{${fmt((r * Tms) / 1000)}} = ${fmt(rel, 3)}$, about ${num(rel * 100)}%.`,
        }
      },
    },
    {
      id: 'silent-window',
      make(rng) {
        const r = rng.pick([2, 5, 10, 20])
        const Tms = rng.pick([20, 50, 100])
        const p = Math.exp((-r * Tms) / 1000)
        return {
          kind: 'numeric',
          prompt: `A neuron fires as a Poisson process at ${r} spikes/s. What is the probability, as a percentage, that it fires no spike at
all in a ${Tms} ms window? (For a Poisson process, $P(0) = e^{-rT}$.)`,
          answer: p * 100,
          unit: '%',
          solution: `$rT = ${r} \\times ${Tms / 1000} = ${fmt((r * Tms) / 1000)}$, so $P(0) = e^{-${fmt((r * Tms) / 1000)}} = ${fmt(p, 3)}$, or ${num(p * 100)}%.
In a short window a single neuron is often silent whatever the stimulus, so one neuron's count says little; a population of
hundreds says a lot.`,
        }
      },
    },
    {
      id: 'info-rate',
      make(rng) {
        const wpm = rng.pick([32, 62, 78, 90, 160])
        const vocab = rng.pick([50, 1000, 125000])
        const bits = Math.log2(vocab)
        const rate = (wpm * bits) / 60
        return {
          kind: 'numeric',
          prompt: `A decoder outputs ${wpm} words per minute, each chosen from a vocabulary of ${count(vocab)} words. If every word were equally
likely and none were wrong, how many bits per second would that carry?`,
          answer: rate,
          unit: 'bits/s',
          solution: `Bits per word: $\\log_2 ${count(vocab).replace(/,/g, '{,}')} = ${fmt(bits, 3)}$. Per second: $${wpm} \\times ${fmt(bits, 3)} / 60 = ${fmt(rate, 3)}$ bits/s.
Real language is predictable, so the true information rate is lower.`,
          hint: '$\\log_2 V$ bits per choice; divide words per minute by 60.',
        }
      },
    },
    {
      id: 'correct-words',
      make(rng) {
        const b = rng.pick(BCIS)
        const askFraction = rng.next() < 0.5
        const correct = b.wpm * (1 - b.wer)
        return {
          kind: 'numeric',
          prompt: askFraction
            ? `${b.name}: ${b.wpm} words per minute with a word error rate of ${fmt(b.wer * 100, 3)}%. Treating each error as one lost word,
how many correct words per minute is that, as a percentage of natural conversation at ${CONVERSATION_WPM} words per minute?`
            : `${b.name}: ${b.wpm} words per minute with a word error rate of ${fmt(b.wer * 100, 3)}%. Treating each error as one lost word,
how many correct words per minute is that?`,
          answer: askFraction ? (100 * correct) / CONVERSATION_WPM : correct,
          unit: askFraction ? '%' : 'words/min',
          solution: `Correct words per minute: ${b.wpm} × (1 − ${fmt(b.wer, 3)}) = ${num(correct, 3)}.${
            askFraction ? ` As a share of ${CONVERSATION_WPM}: ${num(correct, 3)} / ${CONVERSATION_WPM} = ${num((100 * correct) / CONVERSATION_WPM, 3)}%.` : ''
          }`,
        }
      },
    },
    {
      id: 'which-code',
      make(rng) {
        const cases = [
          {
            q: 'A stretch receptor fires more spikes per second as a heavier weight pulls on the muscle, each spike the same size. What kind of code is this?',
            options: [
              'A rate code: intensity is carried by the number of spikes per unit time',
              'An amplitude code: heavier weights make each spike larger',
              'A population code: the weight is read from a vector sum of preferred directions',
              'A timing code: the weight is carried by the exact millisecond of the first spike',
            ],
          },
          {
            q: 'Individual motor cortex cells fire above average for any arm direction within 90° of their preference, yet the arm direction can be read precisely. How?',
            options: [
              'By combining many broadly tuned cells, each weighted by its activity, into a population vector',
              'By finding the one cell whose preferred direction matches the movement exactly',
              'By averaging one cell\'s rate over a long window until its noise disappears',
              'By reading the size of each cell\'s spikes, which grows near the preferred direction',
            ],
          },
          {
            q: 'Two spike trains have the same number of spikes in 10 ms but different patterns, and a downstream neuron responds differently to them. What does this show?',
            options: [
              'Information can be carried by spike timing, not only by spike count',
              'The downstream neuron is measuring the average firing rate over the window',
              'The spikes in the two trains must have had different amplitudes',
              'The two trains must come from neurons with different preferred directions',
            ],
          },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: c.q,
          options: c.options,
          correct: 0,
          solution: `Spikes are all-or-none, so size carries nothing. Information is in how many (rate), when (timing), and across which
cells (population). Broad tuning is overcome by pooling.`,
        }
      },
    },
    {
      id: 'manifold-meaning',
      make() {
        return {
          kind: 'choice',
          prompt:
            'Monkeys controlling a cursor through a brain-computer interface quickly adapted when the decoder was changed to use activity patterns inside their usual neural manifold, but not when it required patterns outside it. What does this suggest?',
          options: [
            'The circuit constrains which population patterns can be produced, at least on a timescale of hours',
            'Every neuron can be controlled independently, so any activity pattern is equally easy',
            'The decoder outside the manifold was broken, since monkeys cannot learn new decoders',
            'Motor cortex activity is random noise with no structure that a decoder could use',
          ],
          correct: 0,
          solution: `Activity patterns are tied together by the network's connections, so recombining existing modes is easy and making new
ones is hard (Sadtler et al., 2014). That is evidence that the manifold reflects real structure in the circuit.`,
        }
      },
    },
    {
      id: 'bci-pipeline',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of a speech brain-computer interface in order.',
          items: [
            'The participant attempts to say a sentence',
            'Electrode arrays in motor cortex record spikes',
            'Spikes are counted in 20 ms bins',
            'A recurrent neural network outputs phoneme probabilities',
            'A language model picks the most likely words',
            'Text appears on the screen or is spoken by a synthetic voice',
          ],
          solution: 'Intent, then neural activity, then binned counts, then phoneme probabilities, then words, then output.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Neural coding"',
      url: 'https://en.wikipedia.org/wiki/Neural_coding',
      detail:
        'Adrian and Zotterman (1926): spikes from sensory nerves rise in number with weight on the muscle, spikes unitary; rate code counted over windows such as 100 or 500 ms; temporal codes on a millisecond scale (example 000111000111 vs 001100110011); sound localisation may need timing.',
    },
    {
      title: 'Thorpe, Fize & Marlot (1996), "Speed of processing in the human visual system", Nature 381:520 (abstract via Europe PMC)',
      url: 'https://europepmc.org/article/MED/8632824',
      detail: 'Photographs flashed for 20 ms, animal / no animal go-no-go task; frontal ERP difference develops about 150 ms after onset.',
    },
    {
      title: 'Georgopoulos, Kalaska, Caminiti & Massey (1982), "On the relations between the direction of two-dimensional arm movements and cell discharge in primate motor cortex", J. Neurosci. 2:1527',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6564361/',
      detail: '8 directions 45° apart; 606 cells examined, 323 active, 241 (74.6%) directionally tuned; in about 75% of those D = b0 + c1 cos(θ − θ0); broad overlapping tuning.',
    },
    {
      title: 'Georgopoulos, Schwartz & Kettner (1986), "Neuronal population coding of movement direction", Science 233:1416 (abstract via Europe PMC)',
      url: 'https://europepmc.org/article/MED/3749885',
      detail: 'Cells represented as vectors weighted by activity along their preferred direction; the vector sum (population vector) was congruent with the movement direction.',
    },
    {
      title: 'Gallego, Perich, Miller & Solla (2017), "Neural manifolds for the control of movement", Neuron 94:978',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6122849/',
      detail: 'Arrays record about a hundred neurons; wrist task (68 neurons): ten modes ≈ 70% of variance; manifolds of 3, 6 and 10 dimensions in different studies.',
    },
    {
      title: 'Sadtler et al. (2014), "Neural constraints on learning", Nature 512:423',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4393644/',
      detail: 'BCI perturbations within the intrinsic manifold readily learned; outside-manifold perturbations much harder on a timescale of hours.',
    },
    {
      title: 'Churchland et al. (2012), "Neural population dynamics during reaching", Nature 487:51',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3393826/',
      detail: 'Four monkeys; 469 single-neuron recordings and 364 simultaneous from two 96-electrode arrays; jPCA within top 6 PCs; rotational plane captured on average 28% of variance; rotations up to ≈ 2.5 Hz, about one cycle.',
    },
    {
      title: 'Stringer, Pachitariu, Steinmetz, Carandini & Harris (2019), "High-dimensional geometry of population responses in visual cortex", Nature 571:361',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6642054/',
      detail: 'Responses to natural images high-dimensional; nth principal component variance scaled as 1/n.',
    },
    {
      title: 'Manley et al. (2024), "Simultaneous, cortex-wide dynamics of up to 1 million neurons reveal unbounded scaling of dimensionality with neuron number", Neuron 112:1694',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11098699/',
      detail: 'Half of neural variance within sixteen dimensions correlated with behaviour; dimensionality kept growing with neuron number up to 1 million.',
    },
    {
      title: 'Willett et al. (2023), "A high-performance speech neuroprosthesis", Nature 620:1031',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10468393/',
      detail:
        'Participant with ALS; four 64-electrode arrays (two in area 6v used for decoding, two in area 44); 20 ms bins; RNN outputs 39 phonemes plus silence every 80 ms; 125,000-word language model; 62 words per minute; word error 9.1% (50 words) and 23.8% (125,000 words); natural conversation 160 words per minute.',
    },
    {
      title: 'Willett et al. (2021), "High-performance brain-to-text communication via handwriting", Nature 593:249',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8163299/',
      detail: '90 characters per minute with 94.1% raw accuracy online, > 99% offline with autocorrect.',
    },
    {
      title: 'Metzger et al. (2023), "A high-performance neuroprosthesis for speech decoding and avatar control", Nature 620:1037',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10826467/',
      detail: 'High-density surface recordings; median 78 words per minute, median word error rate 25%; speech audio and facial avatar.',
    },
    {
      title: 'Card et al. (2024), "An accurate and rapidly calibrating speech neuroprosthesis", NEJM 391:609',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11328962/',
      detail: 'Four arrays, 256 electrodes; 97.5% accuracy sustained over 8.4 months; the participant\'s self-paced rate in the Copy Task was 31.6 words per minute (the paper gives no words-per-minute figure for conversation mode); > 248 cumulative hours; conversational English ≈ 160 words per minute (Yuan et al. 2006).',
    },
    {
      title: 'Wairagkar et al. (2025), "An instantaneous voice-synthesis neuroprosthesis", Nature',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12369848/',
      detail: '256 microelectrodes in ventral precentral gyrus; instantaneous voice synthesis with closed-loop audio feedback; intonation and short melodies.',
    },
    {
      title: 'Kunz et al. (2025), "Inner speech in motor cortex and implications for speech neuroprostheses", Cell',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12360486/',
      detail: 'Four participants; inner speech represented in motor cortex and decodable in real time; strategies to prevent unintended decoding of private inner speech.',
    },
    {
      title: 'Stanford Medicine news release via EurekAlert (30 November 2026)',
      url: 'https://www.eurekalert.org/news-releases/1153910',
      detail: 'Restates the 62 words per minute and 9.1% / 23.8% error figures; checked for newer results as of late 2026.',
    },
  ],
}
