import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')
/** An exact count with thousands separators, for plain text (outside math). */
const count = (value: number) => value.toLocaleString('en-US')

/** Brain power ≈ 20 W; communication costs ≈ 35 times computation (Balasubramanian 2021, PNAS). */
const BRAIN_W = 20
const COMM_OVER_COMPUTE = 35
/** Attwell & Laughlin 2001: energy budget predicts ≤ 15% of neurons simultaneously active. */
const SPARSE_PCT = 15
/** NVIDIA H100 SXM5 thermal design power 700 W (Wikipedia, Hopper microarchitecture). */
const GPU_W = 700
/** GPT-3 (Brown et al. 2020; Patterson et al. 2021): 175 billion parameters, 300 billion training tokens, 1,287 MWh, 14.8 days, ≈ 10,000 V100 GPUs. */
const GPT3 = { params: 175e9, tokens: 300e9, mwh: 1287, days: 14.8, gpus: 10000 }
/** Human brain: 86 billion neurons, ≈ 1.5 × 10¹⁴ synapses (Wikipedia, List of animals by number of neurons). */
const HUMAN = { neurons: 86e9, synapses: 1.5e14 }
/** Hart & Risley (as summarised by Wikipedia, Word gap): words heard per waking hour by family type; extrapolated totals by age 4. */
const WORDS_PER_HOUR = [
  { family: 'welfare', perHour: 616, byFour: 13e6 },
  { family: 'working-class', perHour: 1251, byFour: 26e6 },
  { family: 'professional', perHour: 2153, byFour: 45e6 },
]
/** Yamins et al. 2014: HMO top layer predicted 48.5% of explainable IT variance; penultimate layer 51.7% of V4 variance vs 34.1% for the best control; 168 IT and 128 V4 sites, 5,760 images, two monkeys. */
const YAMINS = { it: 48.5, v4: 51.7, v4Control: 34.1, itSites: 168, v4Sites: 128, images: 5760, monkeys: 2 }
const HOURS_PER_YEAR = 365.25 * 24

const brainMWh = (years: number, watts = BRAIN_W) => (watts * years * HOURS_PER_YEAR) / 1e6
const twentyYears = brainMWh(20)

export const brainsAndAi: Topic = {
  id: 'l7-brains-and-ai',
  level: 7,
  unit: 'brains',
  title: 'Brains and artificial neural networks',
  summary:
    'Deep networks borrowed the neuron as a weighted sum and threshold, layered hierarchies from the visual cortex, and learning by error. Networks trained to recognise objects predict monkey visual neurons better than models designed by hand. But brains learn with local rules, run on about 20 W and need far less data, and whether they do anything like backpropagation is open.',
  prereqs: ['l7-neural-codes', 'l7-reinforcement'],
  minutes: 30,
  confidence: 'mainstream',
  why: `A computer can predict how a monkey’s nerve cells will respond to a new picture. How much does that
success tell us about what happens inside the monkey’s brain? Separate the response, the computation and
the way it was learned.`,
  body: [
    {
      kind: 'text',
      md: `**A network that predicts a monkey's neurons.** In 2014 Daniel Yamins, James DiCarlo and colleagues recorded from
${YAMINS.itSites + YAMINS.v4Sites} sites in the visual cortex of ${YAMINS.monkeys} monkeys while showing them ${count(YAMINS.images)} pictures of
objects. Separately, they trained artificial networks to recognise objects in pictures. No network ever saw a monkey
neuron. Yet the better a network was at recognising objects, the better its internal units predicted the real neurons.

The best network's top layer predicted ${YAMINS.it}% of the explainable variation in responses of the **inferior temporal
(IT) cortex**, the last stage of the brain's object-recognition pathway, nearly double the best earlier models. Its
middle layers predicted ${YAMINS.v4}% for **V4**, a mid-level visual area that feeds IT, against ${YAMINS.v4Control}% for the
best hand-built alternative. ("Explainable" means the part of a neuron's response that repeats when the same picture is
shown again; the rest is noise no model can predict.) Something about the solution a network finds for seeing resembles
the brain's.`,
    },
    {
      kind: 'text',
      md: `**What was borrowed.** An artificial **unit** is a deliberately simple neuron. It receives numbers $x_i$ from other
units, multiplies each by a **weight** $w_i$ (the analogue of a synapse's strength), adds them up with a bias $b$, and
passes the total through a fixed nonlinearity $f$:

$$y = f\\Big(\\sum_i w_i x_i + b\\Big).$$

A real neuron also sums thousands of synaptic inputs and fires when its voltage crosses threshold. A common modern
choice, $f(z) = \\max(0, z)$ (the "rectified linear unit"), even looks like a firing rate: zero below threshold, rising
above it.

| Idea | From biology | In AI |
|---|---|---|
| Threshold unit | McCulloch and Pitts model a neuron as a logic element (1943) | the artificial neuron |
| Learning in synapses | Hebb's rule: cells that fire together strengthen their connection (1949) | learning by changing weights |
| Layers of feature detectors | Hubel and Wiesel's simple and complex cells in visual cortex (1959) | Fukushima's neocognitron (1980), then convolutional networks; AlexNet (2012) |
| Trial and error | animals learning from reward (previous unit) | reinforcement learning; dopamine's match to its error signal was found afterwards |

Rosenblatt's **perceptron** (1958) learned weights from examples, and the training method that made deep networks
work, **backpropagation**, was popularised by Rumelhart and colleagues in 1986. The **transformer** (2017) is the
architecture behind today's language models.`,
    },
    {
      kind: 'text',
      md: `**Learning by error, and the credit assignment problem again.** A network learns by nudging every weight downhill on
an error $L$ that measures how wrong its output is:

$$w \\leftarrow w - \\eta\\, \\frac{\\partial L}{\\partial w},$$

with a small learning rate $\\eta$. For one linear unit $y = wx$ with target $t$ and $L = \\tfrac12 (y - t)^2$, the gradient
is $(y - t)\\,x$: the output error times the input, a quantity available right at the synapse.

The trouble is the hidden layers. The reinforcement topic met credit assignment *in time* (which earlier action earned
the reward); deep networks face it *in space* (which of millions of weights, layers away from the output, should change).
Backpropagation answers with the chain rule. For a hidden unit $j$ with input $h_j$ feeding output units $k$ through
weights $W_{kj}$, its error signal is

$$\\delta_j = f'(h_j) \\sum_k W_{kj}\\, \\delta_k,$$

the output errors sent backward **through the same weights** used going forward. Every weight then changes by its unit's
$\\delta$ times its input.`,
    },
    {
      kind: 'text',
      md: `**Why that looks unbiological.** The brain is full of feedback connections, but backpropagation in its strict form
asks a lot of them:

1. **Weight transport.** The backward pathway must know the exact forward weights $W_{kj}$. Synapses carry signals one
   way, and nothing obvious copies their strengths onto a separate return path.
2. **A separate error signal.** $\\delta_j$ is not the unit's activity, so a neuron would have to carry two different
   signals, or alternate between phases.
3. **Learning rules seen in synapses are local.** The plasticity topic's rules use the activity of the two cells at a
   synapse and their relative timing, plus broadcast signals such as dopamine, not a precisely computed
   error from layers away.

Two results soften this. Lillicrap and colleagues (2016) replaced the backward weights with **fixed random** ones, and
networks still learned about as well as with backpropagation on a range of tasks (**feedback alignment**): the forward
weights come to align with the random feedback. And in a 2020 review Lillicrap, Hinton and colleagues argued that feedback
connections could make neurons' activities change, and that the *differences* in activity could stand in for the error
signals, computed locally. That is a hypothesis, not an observation: whether cortex does anything like backpropagation is
one of the open questions of the field.`,
    },
    {
      kind: 'check',
      prompt: `Two networks learn by different rules. Once trained, both predict the same responses to unfamiliar
pictures. Can those predictions tell you which learning rule the brain used?`,
      explanation: `The predictions constrain what the networks ended up computing. To distinguish the rules you would want a
case where they predict different changes during learning, then observations of the brain as it learns.`,
    },
    {
      kind: 'text',
      md: `**Where the analogy holds up.** The visual result above has been repeated and extended: networks trained on a task
are often the best available predictors of neural responses in higher visual areas. In language, Schrimpf and colleagues
(2021) found that the most powerful transformer language models predicted nearly 100% of the explainable variance in human
brain responses to sentences (measured by fMRI and by electrodes on the brain surface), and that the models best at
predicting the next word were the best at predicting the brain.

**Where it does not.** Prediction is not explanation:

- Bowers and colleagues (2022) argue that such predictions may rest on features that overlap little with how biological
  vision works, and that the same networks account for almost none of the classic findings of psychology experiments on
  vision.
- Networks trained on the ImageNet photo collection recognise objects mostly by **texture**, where people use **shape**
  (Geirhos et al., 2019). In the paper's best-known example, a cat whose surface has been given an elephant's skin texture
  is an elephant to the network and a cat to you.
- A change to an image too small for a person to notice, found by searching for the network's weak spot, can make a
  network misclassify it, and the same change often fools other networks too (Szegedy et al., 2014).`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `**Findings versus interpretation.** Findings: trained networks predict ${YAMINS.it}% of explainable IT variance; transformer
fits to language areas track next-word accuracy; random feedback can train deep networks. Interpretations, still argued:
that the brain optimises similar objectives; that cortex approximates backpropagation; that a high prediction score means
the same mechanism. A model that predicts well can still compute differently.`,
    },
    {
      kind: 'text',
      md: `**Energy.** A human brain runs on about ${BRAIN_W} W. Balasubramanian (2021) estimates that the brain's
*communication*, sending spikes along axons and across synapses, costs about ${COMM_OVER_COMPUTE} times more power than its
*computation*. That cost shapes the code: Attwell and Laughlin's (2001) energy budget for the brain's grey matter predicted that at most
about ${SPARSE_PCT}% of neurons can be active at once. A brain is sparse in activity as well as in wiring (see the
connectomics topic).

A single NVIDIA H100, a typical chip for training AI, is rated at ${GPU_W} W, ${GPU_W / BRAIN_W} brains' worth. Training
GPT-3 (2020) took an estimated ${count(GPT3.mwh)} MWh on about ${count(GPT3.gpus)} older GPUs over ${GPT3.days} days. A brain
running for 20 years uses

$$${BRAIN_W} \\text{ W} \\times 20 \\times ${count(HOURS_PER_YEAR).replace(/,/g, '{,}')} \\text{ h} \\approx ${fmt(twentyYears)} \\text{ MWh},$$

about ${Math.round(GPT3.mwh / twentyYears)} times less. The comparison is less one-sided than it looks: one can argue
that evolution spent hundreds of millions of years "pretraining" the brain's architecture, and the GPU figure is for
training once, after which the model can be copied without retraining.`,
    },
    {
      kind: 'text',
      md: `**Data and scale.**

| | Brain | GPT-3 (2020) |
|---|---|---|
| Learning signal | local plasticity plus broadcast neuromodulators | backpropagated gradient |
| Language experienced | roughly ${WORDS_PER_HOUR[0].byFour / 1e6}-${WORDS_PER_HOUR[2].byFour / 1e6} million words heard by age 4 (one contested estimate) | ${num(GPT3.tokens)} tokens (words or word pieces) |
| Adjustable connections | about ${num(HUMAN.synapses)} synapses | ${num(GPT3.params)} weights |
| Power | about ${BRAIN_W} W | ${count(GPT3.mwh)} MWh to train |
| Signals | all-or-none spikes, mostly sparse | continuous numbers, dense |

The child-language figure is Hart and Risley's 1995 extrapolation from hourly recordings of families (about 600 to
2,000 words per waking hour); later studies found smaller differences between families. Frank (2023) put the gap between children and large language models at four to five orders of magnitude
in language data, and listed candidate explanations: knowledge children start with, learning from the senses and the body
as well as words, and the social, interactive nature of their input.

A synapse is not simply a weight. Dendrites can compute nonlinearly within a single cell (the single-neuron topic), and
synapses change on many timescales, so counting synapses against parameters compares quantities of different kinds.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Open questions.** Does the cortex approximate gradient descent, and if so with what signals? What objective is the
brain optimising: prediction of the next input, reward, or many objectives at once? Why do children learn from so much
less data? Are high brain-prediction scores evidence of shared mechanism or of shared inputs? And with connectomes now
available, can a wiring diagram plus a learning rule be trained into a working model of a real circuit (the fly results of
the connectomics topic suggest sometimes yes)?`,
    },
  ],
  worked: {
    problem: `A brain uses about ${BRAIN_W} W. How many megawatt-hours (1 MWh = $10^6$ Wh) does it use in 20 years, and how does that
compare with the estimated ${count(GPT3.mwh)} MWh used to train GPT-3?`,
    steps: [
      `Hours in a year: $365.25 \\times 24 = ${fmt(HOURS_PER_YEAR, 4)}$ h.`,
      `Energy: $${BRAIN_W} \\text{ W} \\times 20 \\times ${fmt(HOURS_PER_YEAR, 4)} \\text{ h} = ${fmt(BRAIN_W * 20 * HOURS_PER_YEAR, 4)}$ Wh.`,
      `In MWh: divide by $10^6$, giving ${num(twentyYears)} MWh.`,
      `Ratio: $${count(GPT3.mwh).replace(/,/g, '{,}')} / ${fmt(twentyYears)} \\approx ${fmt(GPT3.mwh / twentyYears)}$.`,
    ],
    answer: `About ${fmt(twentyYears, 2)} MWh, roughly ${Math.round(GPT3.mwh / twentyYears)} times less than training GPT-3 once. Two caveats:
the brain's design was arguably paid for by evolution, and a trained model can be copied at no further training cost.`,
  },
  problems: [
    {
      id: 'brain-energy',
      make(rng) {
        const years = rng.pick([1, 10, 20, 50, 80])
        const mwh = brainMWh(years)
        const askRatio = rng.next() < 0.5
        return {
          kind: 'numeric',
          prompt: askRatio
            ? `A brain draws about ${BRAIN_W} W. Training GPT-3 used an estimated ${count(GPT3.mwh)} MWh. How many times more energy is that
than a brain uses in ${years} year${years === 1 ? '' : 's'}? (Use 365.25 days per year.)`
            : `A brain draws about ${BRAIN_W} W. How many megawatt-hours does it use in ${years} year${years === 1 ? '' : 's'}? (Use 365.25 days
per year; 1 MWh = $10^6$ Wh.)`,
          answer: askRatio ? GPT3.mwh / mwh : mwh,
          unit: askRatio ? '×' : 'MWh',
          solution: `$${BRAIN_W} \\times ${years} \\times ${fmt(HOURS_PER_YEAR, 4)}$ h $= ${fmt(mwh * 1e6, 4)}$ Wh $= ${fmt(mwh, 3)}$ MWh.${
            askRatio ? ` Ratio: ${count(GPT3.mwh)} / ${fmt(mwh, 3)} = ${num(GPT3.mwh / mwh)}.` : ''
          }`,
        }
      },
    },
    {
      id: 'gpu-brains',
      make(rng) {
        const gpus = rng.pick([1, 8, 1000, 10000, 100000])
        const brains = (gpus * GPU_W) / BRAIN_W
        return {
          kind: 'numeric',
          prompt: `An AI chip is rated at ${GPU_W} W and a human brain runs on about ${BRAIN_W} W. A training cluster has ${count(gpus)} chip${
            gpus === 1 ? '' : 's'
          }. Counting the chips alone, how many brains could run on the same power?`,
          answer: brains,
          unit: 'brains',
          solution: `${count(gpus)} × ${GPU_W} W = ${num(gpus * GPU_W)} W. Divided by ${BRAIN_W} W per brain: ${num(brains)} brains. (Cooling
and networking add more on top.)`,
        }
      },
    },
    {
      id: 'words-vs-tokens',
      make(rng) {
        const fam = rng.pick(WORDS_PER_HOUR)
        const hours = rng.pick([10, 12, 14])
        const years = rng.pick([4, 10, 13])
        const words = fam.perHour * hours * 365 * years
        const ratio = GPT3.tokens / words
        return {
          kind: 'numeric',
          prompt: `Hart and Risley estimated that children in ${fam.family} families heard about ${count(fam.perHour)} words per waking hour. Assume
${hours} waking hours a day for ${years} years. GPT-3 was trained on ${num(GPT3.tokens)} tokens; treating a token as a word, how many
times more language is that than the child heard?`,
          answer: ratio,
          unit: '×',
          solution: `Child: ${count(fam.perHour)} × ${hours} × 365 × ${years} = ${num(words)} words. Ratio: ${num(GPT3.tokens)} / ${num(words)} = ${num(ratio)}.
Newer language models train on far more than GPT-3, widening the gap to the four or five orders of magnitude Frank describes.`,
        }
      },
    },
    {
      id: 'artificial-unit',
      make(rng) {
        const x = [rng.pick([0, 1, 2, 3]), rng.pick([1, 2, 4]), rng.pick([0, 1, 3])]
        const w = [rng.pick([0.5, -0.5, 1.5]), rng.pick([-1, 0.25, 0.75]), rng.pick([2, -0.5, 1])]
        let b = rng.pick([-1, 0.5, 1])
        if (x.reduce((s, xi, i) => s + xi * w[i], 0) + b === 0) b += 0.5
        const z = x.reduce((s, xi, i) => s + xi * w[i], 0) + b
        // Keep the answer non-zero: if the ReLU would output 0, ask for the weighted sum instead.
        const askSum = z <= 0
        return {
          kind: 'numeric',
          prompt: `An artificial unit has inputs $x = (${x.join(', ')})$, weights $w = (${w.join(', ')})$ and bias $b = ${b}$. ${
            askSum
              ? 'What is its weighted input $z = \\sum_i w_i x_i + b$?'
              : 'What is its output $y = \\max(0, \\sum_i w_i x_i + b)$?'
          }`,
          answer: askSum ? z : Math.max(0, z),
          tolerance: 0.001,
          solution: `$z = ${x.map((xi, i) => `${xi} \\times (${w[i]})`).join(' + ')} + (${b}) = ${fmt(z, 4)}$.${
            askSum ? ` Since $z \\le 0$, a rectified unit would output 0: it is "silent", like a neuron below threshold.` : ` Positive, so $y = ${fmt(z, 4)}$.`
          }`,
        }
      },
    },
    {
      id: 'gradient-step',
      make(rng) {
        const w = rng.pick([0.5, 1, 1.5, 2])
        const x = rng.pick([1, 2, 3])
        const t = rng.pick([1, 4, 6, 8])
        const target = w * x === t ? t + 1 : t
        const grad = (w * x - target) * x
        let eta = rng.pick([0.01, 0.05, 0.1])
        if (Math.abs(w - eta * grad) < 0.05) eta = eta / 2
        const wNew = w - eta * grad
        return {
          kind: 'numeric',
          prompt: `A single linear unit $y = wx$ has weight $w = ${w}$. For input $x = ${x}$ the target is $t = ${target}$, with error
$L = \\tfrac12 (y - t)^2$. After one gradient-descent step with learning rate $\\eta = ${eta}$, what is the new weight?`,
          answer: wNew,
          tolerance: 0.01,
          solution: `$y = ${w} \\times ${x} = ${fmt(w * x, 4)}$. Gradient $\\partial L/\\partial w = (y - t)x = (${fmt(w * x, 4)} - ${target}) \\times ${x} = ${fmt(grad, 4)}$.
New weight: $${w} - ${eta} \\times (${fmt(grad, 4)}) = ${fmt(wNew, 4)}$. The update is output error times input, which a synapse could
compute locally; the hard part is getting the error to hidden layers.`,
        }
      },
    },
    {
      id: 'hidden-error',
      make(rng) {
        const useRandom = rng.next() < 0.5
        let deltas = [0.4, -0.5]
        let W = [1.5, 2]
        let B = [0.3, -1.1]
        for (;;) {
          deltas = [rng.pick([0.4, -0.2, 0.6]), rng.pick([-0.5, 0.3, 0.1])]
          W = [rng.pick([1.5, -1, 0.5]), rng.pick([2, -0.5, 1])]
          B = [rng.pick([0.3, -0.8, 1.2]), rng.pick([-1.1, 0.6, 0.9])]
          const back = useRandom ? B : W
          if (Math.abs(back[0] * deltas[0] + back[1] * deltas[1]) > 0.05) break
        }
        const weights = useRandom ? B : W
        const delta = weights[0] * deltas[0] + weights[1] * deltas[1]
        return {
          kind: 'numeric',
          prompt: `A hidden unit (active, so $f'(h_j) = 1$) feeds two output units with forward weights $W = (${W.join(', ')})$. The output
errors are $\\delta = (${deltas.join(', ')})$. ${
            useRandom
              ? `Under feedback alignment the error is sent back through fixed random weights $B = (${B.join(', ')})$ instead of $W$.`
              : 'Under backpropagation the error is sent back through the forward weights.'
          } What is its error signal $\\delta_j$?`,
          answer: delta,
          tolerance: 0.01,
          hint: `Choose the weights that carry errors backwards for this rule. Multiply each by its matching error before adding.`,
          solution: `$\\delta_j = f'(h_j)\\sum_k ${useRandom ? 'B' : 'W'}_{k}\\delta_k = ${weights[0]} \\times (${deltas[0]}) + ${weights[1]} \\times (${deltas[1]}) = ${fmt(delta, 4)}$.${useRandom ? ' The random weights need not match the forward ones; learning still works because the forward weights come to align with them.' : ' This needs the backward path to know the forward weights exactly: the weight-transport problem.'}`,
        }
      },
    },
    {
      id: 'synapses-vs-params',
      make(rng) {
        const params = rng.pick([GPT3.params, 1e12, 7e9, 7e10])
        const ratio = HUMAN.synapses / params
        return {
          kind: 'numeric',
          prompt: `A human brain has about ${num(HUMAN.synapses)} synapses. A language model has ${num(params)} weights. How many synapses per
weight is that?`,
          answer: ratio,
          unit: '',
          solution: `${num(HUMAN.synapses)} / ${num(params)} = ${num(ratio)}. A rough comparison only: a synapse has its own dynamics and sits on a
dendrite that computes nonlinearly, so it is not equivalent to one number in a matrix.`,
        }
      },
    },
    {
      id: 'weight-transport',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which feature of strict backpropagation is hardest to reconcile with what is known about synapses?',
          options: [
            'The backward error pathway must use exactly the same weights as the forward pathway',
            'Each weight change depends on the activity of the cell sending the signal into the synapse',
            'Learning happens by changing connection strengths between units',
            'Units sum many weighted inputs and pass the result through a nonlinearity',
          ],
          correct: 0,
          solution: `This is the weight-transport problem: synapses transmit one way and nothing obvious copies their strengths onto a
feedback path. The other options are things brains plainly do. Feedback alignment showed that random feedback weights
can work instead, which weakens this objection.`,
        }
      },
    },
    {
      id: 'finding-or-interpretation',
      make(rng) {
        const cases = [
          {
            statement: `Networks trained only to recognise objects predicted ${YAMINS.it}% of the explainable variance of monkey IT neurons.`,
            finding: true,
          },
          { statement: 'The visual cortex learns by backpropagation.', finding: false },
          {
            statement: 'Deep networks trained with fixed random feedback weights learned about as well as with backpropagation on a range of tasks.',
            finding: true,
          },
          { statement: 'Because a transformer predicts brain responses to sentences well, the brain processes language with attention like a transformer.', finding: false },
          { statement: 'ImageNet-trained networks rely more on texture than on shape when the two conflict.', finding: true },
          { statement: 'Children need less data than language models because evolution pretrained their brains.', finding: false },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: `Is this statement a reported finding or an interpretation that goes beyond the data? "${c.statement}"`,
          options: [
            'A reported finding: it states what was measured',
            'An interpretation: it draws a conclusion the measurements do not establish',
          ],
          correct: c.finding ? 0 : 1,
          solution: c.finding
            ? 'This is what the experiment measured. What it means for how brains work is a separate question.'
            : 'This goes beyond any measurement so far: it may be right, but it is a hypothesis about mechanism, not an observation.',
        }
      },
    },
    {
      id: 'prediction-not-mechanism',
      make() {
        return {
          kind: 'explain',
          prompt:
            'A deep network predicts the responses of visual cortex neurons better than any other model. Explain why this does not by itself show that the cortex computes the way the network does, and name one kind of evidence that would help.',
          modelAnswer: `Prediction measures how well the network's internal features can be mapped onto the neural responses, usually with
a fitted linear readout on a particular image set. Two systems can share features because they process the same images
for a similar goal while working differently inside: the network may rely on texture where people use shape, can be fooled
by imperceptible changes, and accounts for few results of psychology experiments. Better evidence comes from experiments
that test a specific mechanism: images that the hypotheses disagree on (shape versus texture conflicts), manipulations
such as silencing or perturbing parts of both systems, matching errors and learning behaviour, or checking whether the
brain's learning signals resemble the model's.`,
          rubric: [
            'Says that predicting responses is a correlation or fit, not proof of the same mechanism',
            'Gives a concrete difference (texture bias, adversarial images, failure on psychology findings, or learning rule)',
            'Names a test that discriminates mechanisms (controlled stimuli, perturbation, error patterns, learning signals)',
          ],
          solution: 'Good prediction shows shared representations on the tested images, not a shared mechanism; discriminating experiments are needed.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Yamins et al. (2014), "Performance-optimized hierarchical models predict neural responses in higher visual cortex", PNAS 111:8619',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4060707/',
      detail:
        'Top layer predicted 48.5 ± 1.3% of explainable IT variance, nearly 100% improvement over the best comparison models; penultimate layer 51.7 ± 2.3% of V4 variance vs 34.1 ± 2.4% for the V2-like control; 296 sites (168 IT, 128 V4); 5,760 images; two rhesus macaques; categorisation performance correlated with IT predictivity.',
    },
    {
      title: 'Yamins & DiCarlo (2016), "Using goal-driven deep learning models to understand sensory cortex", Nature Neuroscience 19:356 (abstract via Europe PMC)',
      url: 'https://europepmc.org/article/MED/26906502',
      detail: 'Review of goal-driven hierarchical convolutional networks as models of single-unit and population responses in higher visual areas.',
    },
    {
      title: 'Wikipedia, "History of artificial neural networks"',
      url: 'https://en.wikipedia.org/wiki/History_of_artificial_neural_networks',
      detail:
        'McCulloch and Pitts 1943; Hebb 1949; perceptron created 1957, published 1958; Hubel and Wiesel simple and complex cells (1959); neocognitron 1980 inspired by them; backpropagation popularised by Rumelhart et al. 1986; AlexNet won ImageNet 2012; transformer 2017.',
    },
    {
      title: 'Lillicrap, Cownden, Tweed & Akerman (2016), "Random synaptic feedback weights support error backpropagation for deep learning", Nature Communications 7:13276',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5105169/',
      detail: 'Backpropagation needs symmetric backward connectivity thought impossible in the brain; multiplying errors by random weights performs as effectively as backpropagation on a variety of tasks.',
    },
    {
      title: 'Lillicrap, Santoro, Marris, Akerman & Hinton (2020), "Backpropagation and the brain", Nature Reviews Neuroscience 21:335 (abstract via Europe PMC)',
      url: 'https://europepmc.org/article/MED/32303713',
      detail: 'Feedback connections may induce neural activities whose differences locally approximate error signals.',
    },
    {
      title: 'Schrimpf et al. (2021), "The neural architecture of language: Integrative modeling converges on predictive processing", PNAS 118:e2105646118',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8694052/',
      detail: 'Most powerful transformer models predict nearly 100% of explainable variance in neural responses to sentences (fMRI and ECoG); neural fit correlates with next-word prediction accuracy.',
    },
    {
      title: 'Bowers et al. (2022), "Deep problems with neural network models of human vision", Behavioral and Brain Sciences 46:e385 (abstract via Europe PMC)',
      url: 'https://europepmc.org/article/MED/36453586',
      detail: 'Brain and behaviour predictions may be mediated by features sharing little with biological vision; DNNs account for almost no results from psychological research.',
    },
    {
      title: 'Geirhos et al. (2019), "ImageNet-trained CNNs are biased towards texture; increasing shape bias improves accuracy and robustness", ICLR, arXiv:1811.12231',
      url: 'https://arxiv.org/abs/1811.12231',
      detail: 'In texture-shape cue conflicts, ImageNet-trained CNNs are strongly biased towards textures, unlike humans.',
    },
    {
      title: 'Szegedy et al. (2014), "Intriguing properties of neural networks", ICLR, arXiv:1312.6199',
      url: 'https://arxiv.org/abs/1312.6199',
      detail: 'An imperceptible perturbation found by maximising prediction error causes misclassification; the same perturbation can fool a different network trained on a different subset.',
    },
    {
      title: 'Balasubramanian (2021), "Brain power", PNAS 118:e2107022118',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8364152/',
      detail: 'The brain runs on about 20 W (glucose uptake 17-20 W); communication consumes about 35 times more power than computation.',
    },
    {
      title: 'Attwell & Laughlin (2001), "An energy budget for signaling in the grey matter of the brain", J. Cereb. Blood Flow Metab. 21:1133 (abstract via Europe PMC)',
      url: 'https://europepmc.org/article/MED/11598490',
      detail: 'Energy use predicts distributed codes with ≤ 15% of neurons simultaneously active.',
    },
    {
      title: 'Wikipedia, "Hopper (microarchitecture)"',
      url: 'https://en.wikipedia.org/wiki/Hopper_(microarchitecture)',
      detail: 'H100 SXM5 thermal design power 700 W.',
    },
    {
      title: 'Patterson et al. (2021), "Carbon emissions and large neural network training", arXiv:2104.10350',
      url: 'https://arxiv.org/pdf/2104.10350',
      detail: 'GPT-3: 175B parameters, energy consumption 1,287 MWh, V100 GPUs (≈ 10,000 per NVIDIA), 14.8 days.',
    },
    {
      title: 'Brown et al. (2020), "Language models are few-shot learners", arXiv:2005.14165',
      url: 'https://arxiv.org/pdf/2005.14165',
      detail: '175 billion parameters; all models trained for a total of 300 billion tokens (Table 2.1 caption).',
    },
    {
      title: 'Wikipedia, "List of animals by number of neurons"',
      url: 'https://en.wikipedia.org/wiki/List_of_animals_by_number_of_neurons',
      detail: 'Human: 86 billion neurons, about 1.5 × 10¹⁴ synapses.',
    },
    {
      title: 'Wikipedia, "Word gap"',
      url: 'https://en.wikipedia.org/wiki/Word_gap',
      detail:
        'Hart and Risley: words per waking hour 2,153 (professional), 1,251 (working-class), 616 (welfare); extrapolated over four years ≈ 45, 26 and 13 million words; later replications found a smaller gap.',
    },
    {
      title: 'Frank (2023), "Bridging the data gap between children and large language models", Trends in Cognitive Sciences 27:990 (abstract via Europe PMC)',
      url: 'https://europepmc.org/article/MED/37659919',
      detail: 'LLMs receive around four or five orders of magnitude more language data than children; candidate explanations: pre-existing conceptual knowledge, multimodal grounding, interactive social input.',
    },
  ],
}
