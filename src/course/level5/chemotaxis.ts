import { fmt, num } from '../answers'
import { BOLTZMANN, BODY_TEMPERATURE, WATER_VISCOSITY_37C } from '../constants'
import type { Topic } from '../types'

/** Hill coefficient of the single-motor CW bias versus CheY-P (Cluzel, Surette & Leibler 2000, via Berg 2003). */
const MOTOR_HILL = 10.3
/** Brownian diffusion coefficient of a 1 µm-radius sphere in water at 37 °C, µm²/s (Stokes-Einstein). */
const D_BODY = ((BOLTZMANN * BODY_TEMPERATURE) / (6 * Math.PI * WATER_VISCOSITY_37C * 1e-6)) * 1e12

export const chemotaxis: Topic = {
  id: 'l5-chemotaxis',
  level: 5,
  unit: 'swimming',
  title: 'Chemotaxis: a bacterium that steers',
  summary:
    'E. coli cannot steer, so it runs for about a second, tumbles, and runs again, lengthening runs that happen to go uphill. A random walk with a bias, read out in time rather than across a 2 µm body, carries it toward food.',
  prereqs: ['l5-flagellar-motor', 'l4-adaptation'],
  minutes: 25,
  why: `A bacterium has no eyes, no nose and no rudder, yet a population of *E. coli* placed in a gradient of sugar ends up at
the sweet end. How it does so is one of the most complete stories in biology: the motor of the previous topic, a
signalling chain of six proteins, and a clever piece of physics about measuring in time instead of in space. It is also
the simplest example of behaviour, the starting point for the nervous systems of Level 7.`,
  body: [
    {
      kind: 'text',
      md: `**Chemotaxis** means moving in response to a chemical: toward an **attractant** such as a sugar or an amino acid,
or away from a repellent. The swimmer here is *E. coli*, the 2 µm rod-shaped gut bacterium of the previous topic, pushed
by its spinning flagella.

The clip below is real measurement, not animation: 3D tracks of single swimming *E. coli*, recorded by holographic
microscopy and colour-coded. Look for long straight stretches broken by sudden changes of direction.`,
    },
    { kind: 'media', id: 'ecoli-run-tumble-wilson' },
    {
      kind: 'text',
      md: `**Runs and tumbles.** Follow one *E. coli* under a tracking microscope (Berg and Brown did this in 3D in 1972) and its
path is a series of nearly straight **runs** broken by brief **tumbles**:

- runs last about **1 s** on average, and their lengths are random, distributed exponentially;
- tumbles last about **0.1 s**, also random;
- the cell swims at roughly **20-30 µm/s**, about 10-15 body lengths per second;
- each tumble turns the cell by a random angle, on average about **70°**, somewhat biased toward continuing forward.

A run is all motors turning counterclockwise, their filaments in one bundle. A tumble begins when one or more motors
reverse; the reversed filament flies out of the bundle and changes shape, and the cell body lurches to a new heading.
Even without tumbles the cell cannot hold a course for long: rotational Brownian motion knocks it off by as much as 90°
within about 10 s.`,
    },
    {
      kind: 'text',
      md: `**A random walk with a speed.** With no gradient, runs and tumbles make a random walk (Level 0), but one whose steps
are long and fast. Take runs of speed $v$ and random duration $t$ with mean $\\tau$, each followed by a new direction chosen
at random. For an exponential distribution, $\\langle t^2\\rangle = 2\\tau^2$, so one run covers a mean-square distance of
$v^2\\langle t^2\\rangle = 2v^2\\tau^2$. In a time $T$ there are about $T/\\tau$ runs, and because their directions are
independent their squared lengths add:

$$\\langle r^2\\rangle \\approx \\frac{T}{\\tau}\\,2v^2\\tau^2 = 2v^2\\tau\\,T \\equiv 6D_{\\text{eff}}\\,T \\quad\\Rightarrow\\quad D_{\\text{eff}} = \\frac{v^2\\tau}{3}.$$

With $v = 20$ µm/s and $\\tau = 1$ s, $D_{\\text{eff}} \\approx 130$ µm²/s. The cell body diffusing passively, a sphere of
radius 1 µm in water at 37 °C, has, by the Stokes-Einstein relation of Level 0, $D = kT/6\\pi\\eta a \\approx ${fmt(D_BODY, 2)}$ µm²/s. Swimming makes the cell spread
several hundred times faster. Tumbles that do not fully randomise the heading keep some memory of direction, which makes
$D_{\\text{eff}}$ somewhat larger still.`,
    },
    {
      kind: 'text',
      md: `**The bias.** A bacterium cannot turn toward food. What it can do is change **when it tumbles**. If things have been
getting better, it delays the next tumble; runs that happen to point up the gradient therefore last longer than runs
pointing down. The walk acquires a drift.

The drift is modest. In Berg's simulation of a cell swimming at 20 µm/s, the average progress up a gradient was about
**1.7 µm/s**, only about 8% of the swimming speed. The cell wastes most of its swimming on runs in useless directions, but
over minutes the bias adds up: a millimetre in about ten minutes.`,
    },
    {
      kind: 'sim',
      sim: 'chemotaxis',
      caption:
        'Each cell swims at 25 µm/s and tumbles about once a second into a random new direction. With chemotaxis on, a cell compares the attractant level now with its memory of about a second ago and tumbles less while things improve. No cell ever turns toward the attractant, yet the population drifts up the gradient. Turn chemotaxis off and the cloud just spreads.',
    },
    {
      kind: 'check',
      prompt: `Track only the instant just after each tumble. Must the new headings point towards food more often for the
population to drift that way?`,
      explanation: `No. Even with equally likely headings, a cell spends longer on the runs that take it uphill. Sample at
random times instead and those long runs are overrepresented.`,
    },
    {
      kind: 'text',
      md: `**Why in time, not in space?** The cell is about 2 µm long. In a gradient, the difference in concentration between its
front and back is tiny, and the receptors at each end can only count the molecules that happen to hit them, which carries
Poisson noise, the random scatter of any count of independent events, about $\\sqrt{N}$ for $N$ molecules (*How precisely can a cell sense?*, Level 4). In one second of running, though, the cell travels 20-30 µm,
ten or more body lengths, so comparing now with a second ago sees a concentration difference ten times larger, measured by
all its receptors together. Berg and Purcell worked out that a cell this small must sense temporally; a eukaryotic cell
(one with a nucleus, like ours) ten or more microns across, crawling slowly, can compare front and back instead (*How a cell crawls*).

The cell's memory has a definite shape. Measured as the response to a brief pulse of attractant, it weighs roughly the
last second positively and the three seconds before that negatively, and subtracts: a time derivative, computed by
chemistry.`,
    },
    {
      kind: 'text',
      md: `**The circuit.** Six cytoplasmic proteins, named Che for chemotaxis, connect receptors to motors.

1. **Receptors**, proteins that bind a specific molecule and change shape when they do, span the inner membrane and bind attractants such as aspartate or serine outside. A cell carries roughly
   15,000-26,000 of them, packed with the kinase and an adaptor (CheW) into a dense lattice, mostly at the cell poles. The
   basic unit is a trimer of receptor dimers.
2. **CheA**, a kinase (an enzyme that attaches phosphate groups to proteins), phosphorylates itself when the receptors are in their active state. Attractant binding switches it
   down. Because receptors in the array switch together, a small change in occupancy gives a large change in activity, a
   gain of about 35 (Level 4).
3. **CheY** takes the phosphate from CheA and diffuses to the motors. CheY-P binding makes them turn clockwise: a tumble.
   **CheZ** removes the phosphate, so CheY-P always reflects the last fraction of a second.
4. **CheR** and **CheB** add and remove methyl groups (small CH₃ tags) on the receptors, slowly resetting their activity whatever the
   background: exact adaptation by integral feedback (*Adaptation*, Level 4). They are scarce, only about 140 and 240 copies
   per cell, which is part of why adaptation takes seconds while signalling takes a fraction of a second.

The motor completes the amplification: its clockwise bias follows CheY-P with a Hill coefficient of about **10**, so a
change of a few percent in CheY-P swings tumbling substantially.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A biased random walk: runs lengthen when conditions improve, and a fast-versus-slow comparison (CheY-P now,
methylation later) turns concentration into a rate of change. The cell never knows which way is up; it only knows whether
things are getting better.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Run about **1 s**, tumble about **0.1 s**, speed **20-30 µm/s**, tumble angle about **70°**, drift up a gradient about
**8%** of swimming speed. Receptors **15,000-26,000** per cell, gain about **35**, motor Hill coefficient about **10**.
Effective diffusion $v^2\\tau/3 \\approx$ **100-300 µm²/s**.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Chemotaxis does not point the cell. Every run starts in a random direction; the gradient only changes how long runs
last. Mistaking this for steering hides the real trick: turning a time series into a bias, with no spatial map at all.`,
    },
    {
      kind: 'text',
      md: `The same logic, of acting on whether things improve, reappears in *Breakthrough 1: steering* (Level 7), where the
first animals with a front and back used neurons to approach good and avoid bad.`,
    },
  ],
  worked: {
    problem: `An *E. coli* swims at 25 µm/s with runs of mean duration 1 s, and each tumble picks a random new direction.
(a) What is its effective diffusion coefficient? (b) About how long does it take to spread 1 mm (root-mean-square, in 3D)?
(c) Compare with the cell's own Brownian motion, $D \\approx ${fmt(D_BODY, 2)}$ µm²/s.`,
    steps: [
      `$D_{\\text{eff}} = v^2\\tau/3 = 25^2 \\times 1 / 3 \\approx ${fmt((25 * 25) / 3)}$ µm²/s.`,
      `Spreading time from $\\langle r^2\\rangle = 6Dt$: $t = L^2/6D = (1000)^2 / (6 \\times ${fmt((25 * 25) / 3)}) \\approx ${fmt(1e6 / (6 * ((25 * 25) / 3)))}$ s, about ${fmt(1e6 / (6 * ((25 * 25) / 3)) / 60, 2)} minutes.`,
      `Brownian motion alone: $t = (1000)^2 / (6 \\times ${fmt(D_BODY, 2)}) \\approx ${fmt(1e6 / (6 * D_BODY))}$ s, about ${fmt(1e6 / (6 * D_BODY) / 86400, 2)} days.`,
    ],
    answer: `About 210 µm²/s; it spreads a millimetre in roughly 13 minutes, against nearly 6 days for a passive particle of
the same size. Swimming turns a cell into a fast diffuser, and chemotaxis then adds a small, steady drift on top.`,
  },
  problems: [
    {
      id: 'effective-diffusion',
      make(rng) {
        const v = rng.pick([15, 20, 25, 30])
        const tau = rng.pick([0.5, 0.8, 1, 1.5, 2])
        const D = (v * v * tau) / 3
        return {
          kind: 'numeric',
          prompt: `A bacterium swims at ${v} µm/s in runs of mean duration ${tau} s, and each tumble chooses a completely random
new direction. Using $D_{\\text{eff}} = v^2\\tau/3$, what is its effective diffusion coefficient, in µm²/s?`,
          answer: D,
          unit: 'µm²/s',
          solution: `$D_{\\text{eff}} = ${v}^2 \\times ${tau} / 3 = ${v * v} \\times ${tau} / 3 \\approx$ ${num(D)} µm²/s.`,
        }
      },
    },
    {
      id: 'spread-time',
      make(rng) {
        const D = rng.pick([100, 150, 200, 300])
        const L = rng.pick([100, 500, 1000, 2000])
        const t = (L * L) / (6 * D)
        return {
          kind: 'numeric',
          prompt: `A population of swimming bacteria behaves like a diffuser with $D_{\\text{eff}} = ${D}$ µm²/s. About how many
seconds does it take to spread ${L} µm (root-mean-square, using $\\langle r^2\\rangle = 6Dt$)?`,
          answer: t,
          unit: 's',
          solution: `$t = L^2/6D = ${L}^2 / (6 \\times ${D}) \\approx$ ${num(t)} s.`,
        }
      },
    },
    {
      id: 'time-vs-space',
      make(rng) {
        const v = rng.pick([20, 25, 30])
        const T = rng.pick([0.5, 1, 2])
        const len = rng.pick([2, 3])
        const ratio = (v * T) / len
        return {
          kind: 'numeric',
          prompt: `In a smooth, gentle gradient the concentration difference between two points is proportional to their
separation. A bacterium ${len} µm long swims at ${v} µm/s and compares concentrations ${T} s apart. How many times larger
is the difference it sees over time than the difference between its two ends?`,
          answer: ratio,
          unit: '×',
          solution: `In ${T} s it moves $${v} \\times ${T} = ${v * T}$ µm, against a body length of ${len} µm: ${num(ratio)} times larger.
On top of that, a temporal comparison can use all the cell's receptors at once.`,
        }
      },
    },
    {
      id: 'tumble-fraction',
      make(rng) {
        const run = rng.pick([0.5, 0.8, 1, 2])
        const tumble = rng.pick([0.1, 0.14, 0.2])
        const pct = (100 * tumble) / (run + tumble)
        return {
          kind: 'numeric',
          prompt: `A bacterium alternates runs averaging ${run} s with tumbles averaging ${tumble} s. What percentage of its time
does it spend tumbling?`,
          answer: pct,
          unit: '%',
          hint: `Draw one complete run and tumble. Both intervals belong in the total time.`,
          solution: `$${tumble} / (${run} + ${tumble}) \\approx$ ${num(pct)}%.`,
        }
      },
    },
    {
      id: 'drift-time',
      make(rng) {
        const v = rng.pick([20, 25, 30])
        const pct = rng.pick([5, 8, 10])
        const L = rng.pick([0.5, 1, 2])
        const drift = (v * pct) / 100
        const t = (L * 1000) / drift / 60
        return {
          kind: 'numeric',
          prompt: `A bacterium swims at ${v} µm/s, and chemotaxis gives it a net drift up a gradient of ${pct}% of its swimming
speed. How many minutes does it take to climb ${L} mm?`,
          answer: t,
          unit: 'min',
          solution: `Drift $= ${pct}\\% \\times ${v} = ${fmt(drift)}$ µm/s. Time $= ${L * 1000} / ${fmt(drift)} = ${fmt((L * 1000) / drift)}$ s $\\approx$ ${num(t)} min.`,
        }
      },
    },
    {
      id: 'motor-hill',
      make(rng) {
        const rise = rng.pick([5, 10, 20])
        const x = 1 + rise / 100
        const bias = x ** MOTOR_HILL / (1 + x ** MOTOR_HILL)
        return {
          kind: 'numeric',
          prompt: `A motor's clockwise bias follows CheY-P with a Hill function, $B = x^n/(1+x^n)$, where $x$ is CheY-P relative
to the level giving $B = 0.5$, and $n = ${MOTOR_HILL}$. Starting at $B = 0.5$, CheY-P rises by ${rise}%. What is the new
clockwise bias? (Give a fraction between 0 and 1.)`,
          answer: bias,
          solution: `$x = ${fmt(x)}$, $x^n = ${fmt(x)}^{${MOTOR_HILL}} \\approx ${fmt(x ** MOTOR_HILL)}$, so $B = ${fmt(x ** MOTOR_HILL)}/(1+${fmt(x ** MOTOR_HILL)}) \\approx$ ${num(bias)}.
A ${rise}% change in signal moves the motor from 50% to ${fmt(bias * 100, 2)}% clockwise: steep amplification at the last step.`,
        }
      },
    },
    {
      id: 'attractant-step',
      make() {
        return {
          kind: 'choice',
          prompt: 'An *E. coli* suddenly swims into higher attractant. What happens in the first second?',
          options: [
            'CheA activity falls, CheY-P falls, motors stay counterclockwise longer, and the current run is extended.',
            'CheA activity rises, CheY-P rises, motors turn clockwise, and the cell tumbles toward the attractant.',
            'Receptor methylation rises at once, which immediately points the cell up the gradient.',
            'The motors speed up, so the cell swims faster in the direction it is already going.',
          ],
          correct: 0,
          solution: `Attractant binding switches the receptor-kinase array down, so less CheY-P is made and CheZ removes what is
there; motors stay CCW and the run lasts longer. Methylation changes later, over seconds, and resets the system (adaptation).
Nothing points the cell: only run durations change.`,
        }
      },
    },
    {
      id: 'why-temporal',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does *E. coli* compare concentrations over time instead of between its two ends?',
          options: [
            'Its body is so short that the front-to-back difference is buried in counting noise, while a one-second run spans ten or more body lengths.',
            'It has receptors only at one pole, so it cannot compare two places on its body.',
            'Diffusion is too slow at the scale of a bacterium for molecules to reach both ends.',
            'Its membrane potential changes too slowly to report a spatial difference.',
          ],
          correct: 0,
          solution: `Receptors at both poles exist, and diffusion is fast over 2 µm. The problem is signal against noise: a 2 µm
baseline gives a minute difference, while swimming at 20-30 µm/s for a second gives a baseline ten times longer.`,
        }
      },
    },
    {
      id: 'signal-chain',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the chemotaxis signal in order, from a cell swimming into lower attractant to the change in behaviour.',
          items: [
            'Fewer attractant molecules bound to the receptors',
            'Receptor array switches CheA kinase activity up',
            'CheA phosphorylates CheY',
            'CheY-P diffuses to the motors and binds FliM',
            'Motors switch to clockwise and the cell tumbles',
            'CheR methylation and CheB demethylation slowly reset receptor activity',
          ],
          solution: `Loss of attractant raises kinase activity, more CheY-P reaches the motors, and tumbling increases within a
fraction of a second. Over the following seconds the methylation enzymes adjust the receptors until activity returns to its
set point.`,
        }
      },
    },
    {
      id: 'explain-bias',
      make() {
        return {
          kind: 'explain',
          prompt:
            'In three or four sentences, explain how a bacterium that cannot turn toward food still ends up moving toward it.',
          modelAnswer: `Every run starts in a random direction, so the cell cannot aim. But it compares the attractant level now with
a few seconds ago, and when things are improving it delays its next tumble. Runs that happen to point up the gradient
therefore last longer than runs pointing down, so on average the cell spends more time going up than down. The result is a
random walk with a small net drift, about a tenth of the swimming speed, toward higher attractant.`,
          rubric: [
            'Run directions are random after each tumble',
            'The cell senses change over time and suppresses tumbling when conditions improve',
            'Longer runs up the gradient than down give a net drift (biased random walk)',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Berg, "A physicist looks at bacterial chemotaxis", Cold Spring Harbor Symp. Quant. Biol. 53 (1988)',
      url: 'https://uio.no/studier/emner/matnat/fys/FYS4715/h19/Course%20material/berg1988_physicslocomotion.pdf',
      detail:
        'Runs exponentially distributed, mean ≈1 s; tumbles mean ≈0.1 s; speed ≈20 µm/s; tumble angles peaked somewhat forward; rotational Brownian motion carries the cell off course by as much as 90° within 10 s; a cell must sense temporally rather than spatially; impulse response weights the past 1 s positively and the previous 3 s negatively; simulated drift ≈1.7 µm/s (≈8% of run speed).',
    },
    {
      title: 'BioNumbers BNID 106819 (Berg & Brown, Nature 239:500, 1972): run-twiddle analysis by 3D tracking',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=106819',
      detail: 'Three-dimensional tracking of single E. coli; runs and twiddles (tumbles); behavioural differences mainly in run lengths.',
    },
    {
      title: 'Wikipedia, "Run-and-tumble motion"',
      url: 'https://en.wikipedia.org/wiki/Run_and_tumble',
      detail: 'Run duration exponentially distributed with mean ≈1 s; tumbles ≈0.1 s; mean turn angle ≈70°; attractants lengthen CCW intervals and runs.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do cells move?"',
      url: 'https://book.bionumbers.org/how-fast-do-cells-move/',
      detail: 'E. coli ≈30 µm/s, about 15 body lengths per second (length ≈2 µm).',
    },
    {
      title: 'Cates, "Diffusive transport without detailed balance in motile bacteria", arXiv 1208.3957 (2012)',
      url: 'https://arxiv.org/pdf/1208.3957',
      detail: 'Run-and-tumble diffusivity D = v²/(αd) for random reorientation (α the tumble rate, d the dimension); E. coli v ≈20 µm/s, runs ≈1 s, tumbles ≈0.1 s; diffusivity hundreds of times that of a colloid of the same size.',
    },
    {
      title: 'Turner, Ryu & Berg, "Real-time imaging of fluorescent flagellar filaments", J. Bacteriol. 182:2793 (2000)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC101988',
      detail: 'Tumbles vary; one filament reversing can cause a tumble; polymorphic transformations during tumbles.',
    },
    {
      title: 'Li & Hazelbauer, "Cellular stoichiometry of the components of the chemotaxis signaling complex", J. Bacteriol. 186:3687 (2004)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC419939',
      detail: 'Strain RP437: total receptors ≈15,000 (rich medium) and ≈26,000 (minimal); CheY ≈8200; CheR ≈140; CheB ≈240; core unit a trimer of receptor dimers with CheA and CheW.',
    },
    {
      title: 'Sourjik & Berg, "Receptor sensitivity in bacterial chemotaxis", PNAS 99:123 (2002)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC117525/',
      detail: 'Kinase activity changes about 35 times the fractional change in receptor occupancy.',
    },
    {
      title: 'Berg, "The rotary motor of bacterial flagella", Annual Review of Biochemistry 72:19-54 (2003)',
      url: 'https://scispace.com/pdf/the-rotary-motor-of-bacterial-flagella-2hpi24ymyf.pdf',
      detail: 'Single-cell motor response to CheY-P with Hill coefficient 10.3 (Cluzel, Surette & Leibler 2000).',
    },
    {
      title: 'Berg & Purcell, "Physics of chemoreception", Biophys. J. 20:193 (1977)',
      url: 'https://www.damtp.cam.ac.uk/user/gold/pdfs/teaching/old_literature/BergPurcell1977.pdf',
      detail: 'Counting noise limits; E. coli compares concentrations over about 1 s in time.',
    },
    {
      title: 'Wikipedia, "Chemotaxis"',
      url: 'https://en.wikipedia.org/wiki/Chemotaxis',
      detail: 'E. coli cannot detect a gradient directly because of its size and uses temporal sensing; eukaryotic chemotaxis compares receptor activation at the two ends of the cell.',
    },
    { title: 'Berg, E. coli in Motion (Springer, 2004)', detail: 'General reference: runs, tumbles, the chemotaxis network and the motor' },
  ],
  media: ['ecoli-run-tumble-wilson', 'ecoli-sem-niaid'],
}
