import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Ratio between successive grid-module spacings (Stensola et al. 2012, via the 2018 survey): about 1.42, close to √2. */
const GRID_RATIO = 1.42
/** Theta rhythm used by Johnson & Redish (2007) to compare sweep length: 7 Hz (one cycle 140 ms). */
const THETA_HZ = 7

export const simulating: Topic = {
  id: 'l7-simulating',
  level: 7,
  unit: 'history',
  title: 'Breakthrough 3: simulating',
  summary:
    'A rat pausing at a junction replays possible paths in its hippocampus before choosing. Place cells and grid cells give mammals a map, replay runs it forward and backward at high speed, and Bennett argues the neocortex made this learning by imagining possible.',
  prereqs: ['l7-reinforcement', 'l7-neuron-computation'],
  minutes: 30,
  why: `Trial-and-error learning has a cost: every lesson needs a real trial, and some trials are fatal. An animal that can
try options in its head first learns faster and more safely. Max Bennett calls this the third breakthrough and ties it
to the first mammals and their neocortex. The evidence that rats really do this comes from some of the most striking
recordings in neuroscience, of a brain rehearsing paths it has not yet taken. In computing terms it is the step from
model-free to model-based reinforcement learning.`,
  body: [
    {
      kind: 'text',
      md: `**A rat hesitates.** A rat running a maze reaches a T junction where one arm leads to food. Early in training it
often stops at the junction and swings its head left, then right, then left again, before committing. Early animal psychologists
(Karl Muenzinger, Edwin Gentry and Edward Tolman) named this **vicarious trial and error** (VTE): they guessed the rat was trying out
the options in its imagination instead of with its feet.

VTE has a characteristic pattern. It is common early in learning, when the rat knows the maze but not yet the right
choice; it appears at hard choice points, not easy ones; it returns when the rules change; and it vanishes once the
behaviour becomes automatic. That is what you would expect if the rat were deliberating, and for decades it could not
be tested. Recordings from the hippocampus made it testable.`,
    },
    {
      kind: 'text',
      md: `**The brain's map.** The **hippocampus** is a curved structure deep in each side of the mammalian forebrain, needed
for remembering places and events. In 1971 John O'Keefe found **place cells** there: each fires when the rat is in one
particular spot, its "place field", and is quiet elsewhere. Different place cells prefer different spots, so together they cover the whole environment.

In 2005 May-Britt and Edvard Moser found **grid cells** in the neighbouring **entorhinal cortex**: each fires at many
spots, arranged in a regular hexagonal lattice that covers the whole floor like a sheet of graph paper. The three shared
the 2014 Nobel Prize in Physiology or Medicine for this "inner GPS"; imaging and recordings in neurosurgery patients
suggest humans have both cell types.

Grid cells come in a few discrete **modules**, at most five per rat, each with its own lattice size. Successive
module spacings differ by a factor of about **${GRID_RATIO}**, close to $\\sqrt{2}$, so the area of each hexagon doubles from one
module to the next. Several coarse and fine lattices together pin down position, much as several digits encode a
number.`,
    },
    {
      kind: 'text',
      md: `**Watching a rat imagine.** If you record many place cells at once, you can **decode** where the brain "thinks" the
rat is: find the location whose place cells best match the current firing. Usually the decoded position is where the
rat actually is. Johnson and Redish (2007) decoded hippocampal activity in rats pausing at the final choice point of a
maze. During VTE, the decoded position **swept ahead** of the animal, first down one arm, then down the other, never
both at once.

Each sweep lasted about 150 ms, roughly one cycle of the hippocampal **theta rhythm**, a regular 6-10 Hz oscillation
present while rats move and explore. The rat was not there; its hippocampus was running the path. At the same time,
reward-related cells in the **ventral striatum**, part of the basal ganglia from the previous topic, fired briefly
before the rat turned around: the imagined outcome being evaluated. With experience the sweeps went one way only, and
then both they and the head swings disappeared.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Theta sweep ≈ **150 ms** ≈ one cycle at **${THETA_HZ} Hz**. Replay events about **0.1 s**, covering up to about
**2 m** of path. Grid modules: up to **5** per rat, spacing ratio ≈ **${GRID_RATIO}**. Place cells discovered **1971**,
grid cells **2005**, Nobel **2014**.`,
    },
    {
      kind: 'text',
      md: `**Replay at rest.** When a rat stops, eats or sleeps, the hippocampus produces **sharp-wave ripples**: brief bursts
of very fast oscillation, about 150-250 Hz. Inside them, place cells fire in sequences that retrace paths at many times
running speed.

- **Reverse replay** (Foster and Wilson, 2006): after running a 162 cm track and stopping at the end, rats replayed
  the run backwards, the whole track within a few hundred milliseconds.
- **Paths to a goal** (Pfeiffer and Foster, 2013): in a 2 m × 2 m arena with 36 food wells, sequences generated while
  the rat stood still, mean duration about 104 ms and 40 to 199 cm long, tended to trace the path it was about to take
  to a remembered goal.
- **Preplay of the unvisited** (Ólafsdóttir and colleagues, 2015): rats saw food placed in one arm of a T they had
  never entered, behind a barrier. During the rest that followed, place cells produced sequences through the **baited**
  arm (7.4% of events, significant) and not the other arm (4.4%, chance level).

Replay is not just memory. It constructs trajectories, including ones never travelled, toward things the animal wants.`,
    },
    {
      kind: 'text',
      md: `**Model-free versus model-based.** The TD learner of the previous topic is **model-free**: it stores a value for each
state or action and updates it only from experience. A **model-based** learner also stores a **model**: what leads to
what (from the junction, left leads to the left arm) and what is where (food in the right arm). It can then evaluate an
option by simulating it, as the sweeping hippocampus seems to.

The difference shows when the world changes. Suppose food moves from the left arm to the right. A model-free rat keeps
going left until enough empty visits wear the old value down. A model-based rat that **sees** the food moved updates its
model and chooses right on the very next trial, as the preplay experiment suggests rats are prepared to do.`,
    },
    {
      kind: 'check',
      prompt: `An animal learns two routes to food. From a distance it sees a barrier across the usual route. Why is its
first choice after that discovery especially revealing?`,
      explanation: `An internal map can support an immediate detour. A learner that only stores the past payoff of each
starting action may need to encounter the blockage first. After repeated trips either strategy could find
the open route.`,
    },
    {
      kind: 'text',
      md: `**Bennett's third breakthrough.** In *A Brief History of Intelligence*, Bennett calls this **simulating** and assigns
it to the first mammals. He argues that the **neocortex**, the layered sheet of neurons covering the mammalian
forebrain, works as a generative model that can be run without input: it imagines, and the basal ganglia learn from the
imagined outcomes as if they were real. He links it to VTE, to remembering specific past events (episodic memory) and
to thinking "what if I had done otherwise".

Fossils fit the timing loosely: skull scans of early Jurassic mammal relatives such as *Morganucodon*, from a family
that appeared about 205 million years ago, show brains already enlarged toward mammalian size, with an expanded
neocortex (Rowe and colleagues, 2011). Bennett credits earlier vertebrates with spatial maps; his claim is that the
neocortex added the ability to run them forward.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Two things are established: place, grid and replay phenomena, and VTE with forward sweeps. Two are interpretation: that
these amount to the rat "imagining", and that the neocortex is what made simulation possible. Note too that the clearest
recordings come from the hippocampus, which is not neocortex; how the two divide the work of simulating is still
being worked out.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Simulation turns experience into a model that can be queried. Place and grid cells provide the map; theta sweeps
and ripple replay run paths through it far faster than the rat can run; and evaluating the imagined outcomes lets a
mammal choose without having to pay for every lesson with a real trial.`,
    },
  ],
  worked: {
    problem: `A rat has learned model-free values for a T-maze: $V(\\text{left}) = 0.6$, $V(\\text{right}) = 0.9$. Then the food in
the right arm is removed for good. (a) If the rat learns only from experience, with learning rate $\\alpha = 0.25$ and
reward 0 on each visit to the empty right arm, after how many visits does $V(\\text{right})$ first drop below
$V(\\text{left})$? (b) What would a model-based rat that watched the food being removed do?`,
    steps: [
      'Each empty visit gives $\\delta = 0 - V$, so $V \\leftarrow V(1-\\alpha) = 0.75\\,V$. After $n$ visits, $V = 0.9 \\times 0.75^n$.',
      `Solve $0.9 \\times 0.75^n < 0.6$: $n > \\ln(0.6/0.9)/\\ln 0.75 = ${fmt(Math.log(0.6 / 0.9) / Math.log(0.75))}$.`,
      `So after 1 visit $V = ${fmt(0.9 * 0.75)}$ (still above 0.6) and after 2 visits $V = ${fmt(0.9 * 0.75 ** 2)}$ (below).`,
      'A model-based rat updates its map ("right arm: empty") and, simulating both options, picks left on the next trial with no wasted visits.',
    ],
    answer: `Two wasted trips for the model-free learner, none for the model-based one. With bigger stakes (a predator in the right
arm instead of no food), learning only from real trials is costly: the advantage of simulating first.`,
  },
  problems: [
    {
      id: 'replay-speed',
      make(rng) {
        const L = rng.pick([40, 80, 120, 162, 199])
        const ms = rng.pick([80, 100, 150, 250])
        const speed = L / 100 / (ms / 1000)
        return {
          kind: 'numeric',
          prompt: `A replay event retraces a ${L} cm path in ${ms} ms. What is the speed of the replayed trajectory, in metres per second?`,
          answer: speed,
          unit: 'm/s',
          solution: `${L} cm = ${fmt(L / 100)} m; ${ms} ms = ${fmt(ms / 1000)} s; speed $= ${fmt(L / 100)}/${fmt(ms / 1000)} \\approx$ ${num(speed)} m/s, far faster than a rat runs.`,
        }
      },
    },
    {
      id: 'compression',
      make(rng) {
        const L = rng.pick([100, 162, 200])
        const v = rng.pick([10, 20, 30])
        const ms = rng.pick([150, 200, 300])
        const factor = L / v / (ms / 1000)
        return {
          kind: 'numeric',
          prompt: `Suppose a rat runs a ${L} cm track at ${v} cm/s, and later its place cells replay the whole run in ${ms} ms. By what factor is
the replay compressed in time?`,
          answer: factor,
          unit: '×',
          hint: `Time the real run first and put both durations in milliseconds. How many replays would fit into the run?`,
          solution: `Running time ${L}/${v} = ${fmt(L / v)} s; replay ${fmt(ms / 1000)} s; ratio ${num(factor)}.`,
        }
      },
    },
    {
      id: 'theta-period',
      make(rng) {
        const f = rng.pick([6, 7, 8, 10])
        const askCount = rng.pick([true, false])
        const period = 1000 / f
        const secs = rng.pick([2, 5, 10])
        const answer = askCount ? f * secs : period
        return {
          kind: 'numeric',
          prompt: askCount
            ? `If each forward sweep at a choice point takes one theta cycle at ${f} Hz, what is the most sweeps a rat could make in ${secs} s of pausing?`
            : `The hippocampal theta rhythm runs at about ${f} Hz. How long is one cycle, in milliseconds (one forward sweep lasts about one cycle)?`,
          answer,
          unit: askCount ? 'sweeps' : 'ms',
          solution: askCount
            ? `${f} cycles per second × ${secs} s = ${num(answer)}. (Real rats made far fewer, under one sweep per second at the choice point.)`
            : `Period $= 1/f = 1000/${f} \\approx$ ${num(period)} ms.`,
        }
      },
    },
    {
      id: 'grid-module',
      make(rng) {
        const s1 = rng.pick([30, 40, 50])
        const n = rng.int(2, 5)
        const s = s1 * GRID_RATIO ** (n - 1)
        return {
          kind: 'numeric',
          prompt: `Grid-cell modules differ in spacing by a factor of about ${GRID_RATIO}. If the finest module has a spacing of ${s1} cm, what is the
spacing of module ${n} (counting the finest as module 1)?`,
          answer: s,
          unit: 'cm',
          solution: `$s_${n} = ${s1} \\times ${GRID_RATIO}^{${n - 1}} \\approx$ ${num(s)} cm.`,
        }
      },
    },
    {
      id: 'grid-area',
      make(rng) {
        const steps = rng.int(1, 4)
        const ratio = GRID_RATIO ** (2 * steps)
        return {
          kind: 'numeric',
          prompt: `Grid spacing grows by about ${GRID_RATIO} from one module to the next. Hexagon area scales as spacing squared. By what factor does
the hexagon area grow over ${steps} module step${steps === 1 ? '' : 's'}?`,
          answer: ratio,
          unit: '×',
          solution: `$(${GRID_RATIO}^2)^{${steps}} = ${fmt(GRID_RATIO ** 2)}^{${steps}} \\approx$ ${num(ratio)}. Each step about doubles the area, since ${GRID_RATIO} ≈ $\\sqrt{2}$.`,
        }
      },
    },
    {
      id: 'unlearn-visits',
      make(rng) {
        const vHigh = rng.pick([0.8, 0.9, 1])
        const vLow = rng.pick([0.3, 0.5, 0.6])
        const alpha = rng.pick([0.1, 0.2, 0.3, 0.5])
        const n = Math.ceil(Math.log(vLow / vHigh) / Math.log(1 - alpha) + 1e-12)
        return {
          kind: 'numeric',
          prompt: `A model-free learner values the right arm at ${vHigh} and the left at ${vLow}. The right arm's food is removed. Each visit to the
empty right arm updates $V \\leftarrow V(1-\\alpha)$ with $\\alpha = ${alpha}$. How many visits until $V(\\text{right})$ first drops below ${vLow}?`,
          answer: n,
          unit: 'visits',
          tolerance: 0.001,
          solution: `Need ${vHigh} × ${fmt(1 - alpha)}$^n$ < ${vLow}: $n > \\ln(${vLow}/${vHigh})/\\ln(${fmt(1 - alpha)}) = ${fmt(Math.log(vLow / vHigh) / Math.log(1 - alpha))}$, so ${n} visits.
A model-based learner that saw the food removed would need none.`,
        }
      },
    },
    {
      id: 'model-based',
      make() {
        return {
          kind: 'choice',
          prompt: 'A rat has learned that food is in the left arm. It then watches the experimenter move the food to the right arm. Which prediction distinguishes a model-based learner from a model-free one?',
          options: [
            'The model-based rat goes right on the next trial; the model-free rat keeps going left until empty visits wear down the left arm\'s value.',
            'The model-free rat goes right at once, because watching counts as a reward.',
            'Both go right at once, because all learners update values when they see food.',
            'Neither changes, because values can only be learned by eating.',
          ],
          correct: 0,
          solution: `A model-free learner only updates values from experienced rewards. A model-based learner updates its model of where food is
and can re-plan by simulation without a single wasted trial.`,
        }
      },
    },
    {
      id: 'sweeps',
      make() {
        return {
          kind: 'choice',
          prompt: 'What did Johnson and Redish (2007) see in the hippocampus of rats pausing at a choice point?',
          options: [
            'The position decoded from place cells swept ahead of the rat, down one arm and then the other.',
            'Place cells stopped firing entirely while the rat deliberated.',
            'The decoded position stayed exactly where the rat was standing.',
            'Grid cells reorganised into a new lattice at every junction.',
          ],
          correct: 0,
          solution: `During vicarious trial and error, hippocampal activity represented paths forward of the animal, alternating between options,
each sweep lasting about one theta cycle. Reward cells in the ventral striatum fired before the rat turned.`,
        }
      },
    },
    {
      id: 'cells',
      make(rng) {
        const askGrid = rng.pick([true, false])
        return {
          kind: 'choice',
          prompt: askGrid ? 'What does a grid cell do?' : 'What does a place cell do?',
          options: askGrid
            ? [
                'Fires at many locations arranged in a hexagonal lattice covering the environment.',
                'Fires at one particular location in the environment.',
                'Fires whenever the rat faces north, wherever it is.',
                'Fires only when the rat finds food.',
              ]
            : [
                'Fires when the animal is at one particular location in the environment.',
                'Fires at many locations arranged in a hexagonal lattice.',
                'Fires whenever the animal moves, at a rate set by its speed.',
                'Fires only during sleep.',
              ],
          correct: 0,
          solution: `Place cells (hippocampus, O'Keefe 1971) each mark one location; grid cells (entorhinal cortex, Moser and Moser 2005) fire on a
hexagonal lattice. Together they form what the Nobel committee called an inner GPS.`,
        }
      },
    },
    {
      id: 'preplay-protocol',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of the Ólafsdóttir et al. (2015) preplay experiment in order.',
          items: [
            'Rats run the stem of a T-shaped track, seeing both arms behind a barrier but never entering them.',
            'Food is placed in one arm while the rat watches from the stem.',
            'The rat rests, and place-cell sequences are recorded during sharp-wave ripples.',
            'The barrier is removed and the rat runs into the arms.',
          ],
          solution: `The key is the order: during the rest, sequences through the baited arm turned up more often than chance (the other arm's did
not), before the rat had ever set foot there. The brain built a path toward a goal it had only seen.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Redish (2016), "Vicarious trial and error", Nature Reviews Neuroscience 17:147 (PMC5029271)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5029271',
      detail:
        'VTE named by Muenzinger, Gentry and Tolman; occurs early in learning, at difficult choice points, after contingency changes, and vanishes with automation; hippocampal sequences proceed ahead alternating between goals; covert ventral striatal reward signals precede turning around; theta 6-10 Hz; sharp-wave ripples.',
    },
    {
      title: 'Johnson & Redish (2007), "Neural ensembles in CA3 transiently encode paths forward of the animal at a decision point", J. Neurosci. 27:12176 (PMC6673267)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6673267',
      detail: 'Decoded position swept forward, first down one path then the other; mean sweep 153 ± 13 ms, not different from one theta cycle at 7 Hz (140 ms); 0.63 sweeps/s at the choice point; three rats, 33-72 cells per ensemble.',
    },
    {
      title: 'Nobel Prize press release, Physiology or Medicine 2014',
      url: 'https://www.nobelprize.org/prizes/medicine/2014/press-release',
      detail: 'O\'Keefe: place cells in the hippocampus (1971); May-Britt and Edvard Moser: grid cells in entorhinal cortex (2005), hexagonal grid; an "inner GPS"; evidence for both in humans.',
    },
    {
      title: '"A survey of entorhinal grid cell properties" (arXiv 1810.07429, 2018), summarising Stensola et al. (2012), Nature 492:72',
      url: 'https://arxiv.org/pdf/1810.07429',
      detail: 'Module scale ratio about 1.42 (√2), doubling hexagon area per module; at most five modules per animal; 60° symmetry.',
    },
    {
      title: 'Foster & Wilson (2006), "Reverse replay of behavioural sequences in hippocampal place cells during the awake state", Nature 440:680',
      url: 'https://courses.csail.mit.edu/6.803/pdf/2006 wilson.pdf',
      detail: 'Four rats; 162 cm linear tracks; reverse replay during stops spanning the whole track on a timescale of hundreds of milliseconds; coincident with ripples.',
    },
    {
      title: 'Pfeiffer & Foster (2013), "Hippocampal place-cell sequences depict future paths to remembered goals", Nature 497:74 (PMC3990408)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3990408',
      detail: '2 m × 2 m arena with 36 wells; up to 250 place cells; trajectory events mean 103.6 ms, 40.0-199.1 cm; resembled the future path to the home goal; ripples detected at 150-250 Hz.',
    },
    {
      title: 'Ólafsdóttir, Barry, Saleem, Hassabis & Spiers (2015), "Hippocampal place cells construct reward related sequences through unexplored space", eLife 4:e06063 (PMC4479790)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4479790',
      detail: 'T-track with barrier; arm baited in view; preplay of baited arm 7.37% of events (p < 0.001) vs 4.41% for the other (p = 0.33); four rats, 212 cells; ripple power 80-250 Hz.',
    },
    {
      title: 'Rowe, Macrini & Luo (2011), "Fossil evidence on origin of the mammalian brain", Science 332:955',
      url: 'https://ui.adsabs.harvard.edu/abs/2011Sci...332..955R',
      detail: 'Early Jurassic Morganucodon and Hadrocodium: relative brain size expanded, with enlarged olfactory bulbs, neocortex, olfactory cortex and cerebellum.',
    },
    {
      title: 'Wikipedia: Evolution of mammals',
      url: 'https://en.wikipedia.org/wiki/Evolution_of_mammals',
      detail: 'Morganucodontidae first appeared in the late Triassic, about 205 million years ago.',
    },
    {
      title: 'Bennett (2021), "Five breakthroughs", Frontiers in Neuroanatomy 15:693346',
      url: 'https://frontiersin.org/articles/10.3389/fnana.2021.693346/full',
      detail: 'Simulating in early mammals: neocortex as a model that simulates actions before acting (model-based RL); links to VTE, episodic memory, counterfactual learning; spatial maps in the vertebrate pallium earlier.',
    },
    {
      title: 'Bennett, A Brief History of Intelligence (Mariner Books, 2023)',
      detail: 'Breakthrough 3: simulating. General framing.',
    },
  ],
}
