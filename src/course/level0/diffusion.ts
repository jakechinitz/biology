import { num } from '../answers'
import type { Topic } from '../types'

/**
 * Exemplar topic: every other topic follows this shape. See CONTENT.md.
 */
export const diffusion: Topic = {
  id: 'l0-diffusion',
  level: 0,
  unit: 'motion',
  title: 'Diffusion: fast over a micron, hopeless over a metre',
  summary: 'Spread grows with the square root of time, which sets the size of cells and the design of neurons.',
  prereqs: ['l0-random-walk', 'l0-scales'],
  minutes: 15,
  why: `Almost nothing inside a cell is carried anywhere on purpose. Molecules find their partners by being knocked
about at random, and that random spreading is diffusion. It is astonishingly fast over the size of a bacterium
and impossibly slow over the length of an arm, and that one contrast explains why cells are small, why nerve
cells need molecular motors to carry their cargo, and why animals need hearts.`,
  body: [
    {
      kind: 'text',
      md: `A random walk (the previous topic) goes nowhere on average, but it spreads. After many steps the
walkers form a cloud whose width keeps growing. **Diffusion** is that spreading, for molecules jostled by water.
The size of the cloud is captured by the *mean-square displacement*, which grows in proportion to time:

$$\\langle x^2 \\rangle = 2Dt \\qquad \\text{(along one direction)}$$

$$\\langle r^2 \\rangle = 6Dt \\qquad \\text{(in three dimensions)}$$

$D$ is the **diffusion coefficient**, in units of area per time (here µm²/s). It bundles up how hard the
molecule is being kicked and how much the liquid resists it moving; a later topic derives it.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The typical distance covered grows with the **square root** of time, so the time to cover a distance $L$
grows with its **square**: roughly $t \\approx L^2 / 6D$ in three dimensions. Twice as far takes four times as long;
ten times as far takes a hundred times as long.`,
    },
    { kind: 'sim', sim: 'random-walk', caption: 'Release particles and watch the cloud widen. The mean-square distance climbs as a straight line in time, the signature of diffusion.' },
    {
      kind: 'text',
      md: `Some typical values:

- A small molecule such as glucose in water: several hundred µm²/s.
- A typical protein of about 30 kDa: around 100 µm²/s in water, but about 10 µm²/s inside a cell, where it is
  slowed by the crowd of other molecules. Large proteins and complexes (several molecules bound together) are slower again, around 1 µm²/s.

Put a protein with $D \\approx 10$ µm²/s into a few sizes. Two of them belong to **neurons**, nerve cells. A neuron
sends signals along an **axon**, a thin cable that grows out of the cell body; the longest axons run from the base
of the spine to the toes.

| Distance | Example | Time, $L^2/6D$ |
|---|---|---|
| 1 µm | across a bacterium | about 0.02 s |
| 20 µm | across a human cell | about 7 s |
| 1 cm | along a short axon | about 20 days |
| 1 m | along the longest axons | about 500 years |

Over the size of a bacterium, diffusion delivers a protein anywhere in a hundredth of a second, and no transport
system is needed. Over the length of a nerve cell it would never arrive. Instead, neurons carry cargo on **motor
proteins**, molecules that walk step by step along protein filaments (tracks), spending ATP, at about 1 µm/s: one
centimetre in a few hours instead of weeks.`,
    },
    {
      kind: 'media',
      id: 'kinesin-walking-graham-johnson',
      caption: 'An animation, not real footage: kinesin, a motor protein, walking along a microtubule, one of the protein tracks that run through a cell. The real molecule is jostled constantly by water; Level 5 measures its steps and its pull.',
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Diffusion has no speed. Asking "how fast does a protein diffuse?" has no single answer, because the
average speed over a distance $L$ is $L / t \\propto 1/L$: the shorter the trip, the faster it looks.
Always ask "how long to go how far?"`,
    },
  ],
  worked: {
    problem: `Nerve cells pass signals to each other at a **synapse**, a junction where one cell releases a small
signalling molecule, a **neurotransmitter**, into a gap about 20 nm wide (the synaptic cleft). **Receptor** proteins
on the far side detect it. The transmitter's diffusion coefficient in the cleft is about 330 µm²/s. Roughly how long
does the crossing take?`,
    steps: [
      'The gap is crossed in one direction, so use the one-dimensional form: $t \\approx L^2 / 2D$.',
      'Put everything in µm: $L = 20$ nm $= 0.02$ µm, so $L^2 = 4 \\times 10^{-4}$ µm².',
      '$t \\approx (4 \\times 10^{-4}) / (2 \\times 330) \\approx 6 \\times 10^{-7}$ s.',
    ],
    answer: `About 0.6 microseconds. The delay at a chemical synapse, about half a millisecond or more, comes from the
machinery that releases the transmitter, not from the trip across the gap.`,
  },
  problems: [
    {
      id: 'cross-a-cell',
      make(rng) {
        const L = rng.pick([1, 2, 5, 10, 20, 50])
        const D = rng.pick([1, 5, 10, 20])
        const t = (L * L) / (6 * D)
        return {
          kind: 'numeric',
          prompt: `A protein with diffusion coefficient $D = ${D}$ µm²/s must travel ${L} µm through the
cytoplasm (the fluid filling a cell). Using $\\langle r^2 \\rangle = 6Dt$ with $L$ as the root-mean-square distance, about how many seconds
does that take?`,
          answer: t,
          unit: 's',
          solution: `$t = L^2/6D = ${L * L} / (6 \\times ${D}) \\approx$ ${num(t)} s.`,
          hint: 'Solve $L^2 = 6Dt$ for $t$.',
        }
      },
    },
    {
      id: 'scaling',
      make(rng) {
        const t1 = rng.pick([0.02, 0.5, 2, 3, 8])
        const factor = rng.pick([2, 3, 4, 10])
        return {
          kind: 'numeric',
          prompt: `A molecule takes ${t1} s to diffuse a certain distance. How long will it take, on average, to
diffuse ${factor} times as far?`,
          answer: t1 * factor * factor,
          unit: 's',
          solution: `Time grows with the square of distance: ${t1} × ${factor}² = ${num(t1 * factor * factor)} s.`,
        }
      },
    },
    {
      id: 'rms-distance',
      make(rng) {
        const D = rng.pick([1, 10, 100, 500])
        const t = rng.pick([0.01, 0.1, 1, 10])
        const x = Math.sqrt(2 * D * t)
        return {
          kind: 'numeric',
          prompt: `A molecule with $D = ${D}$ µm²/s diffuses for ${t} s. What is its root-mean-square displacement
along one chosen direction, in µm?`,
          answer: x,
          unit: 'µm',
          solution: `$\\sqrt{2Dt} = \\sqrt{2 \\times ${D} \\times ${t}} \\approx$ ${num(x)} µm.`,
        }
      },
    },
    {
      id: 'axon',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why do long neurons move proteins from the cell body to the axon tip on motor proteins instead of letting them diffuse?',
          options: [
            'Diffusion time grows with the square of distance, so over centimetres or metres it would take weeks to centuries.',
            'Proteins cannot diffuse inside axons because the membrane blocks them.',
            'Diffusion only works for small molecules, never for proteins.',
            'Diffusion would carry the proteins backwards toward the cell body.',
          ],
          correct: 0,
          solution: `Diffusion works for proteins everywhere in the cell, but its time grows as $L^2$. Over 1 cm a
protein would take weeks; motors walking at about 1 µm/s take hours.`,
        }
      },
    },
    {
      id: 'no-speed',
      make() {
        return {
          kind: 'choice',
          prompt: 'A protein diffuses 1 µm in about 0.02 s. What is the best description of its "speed" over 100 µm?',
          options: [
            'Much slower: covering 100 µm takes about 10,000 times as long (about 200 s), so the average rate is 100 times lower.',
            'The same, 50 µm/s, because diffusion has a fixed speed.',
            '100 times faster, because longer trips average out the random steps.',
            'It cannot cover 100 µm at all.',
          ],
          correct: 0,
          solution: 'Time scales as $L^2$: $100^2 = 10^4$ times longer, about 200 s, so the apparent rate $L/t$ falls 100-fold.',
        }
      },
    },
    {
      id: 'why-small',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain why diffusion puts an upper limit on how large a cell without internal transport can usefully be.',
          modelAnswer: `Everything a cell needs reaches its targets by diffusion, and the time to diffuse grows with the
square of the distance. A bacterium a micron across is mixed in a hundredth of a second, but a cell a hundred times
wider would take ten thousand times longer, so its chemistry would be limited by delivery. Large cells get around this
with motor-driven transport, internal compartments, or flattened shapes that keep every point close to the surface.`,
          rubric: [
            'Says that molecules reach their destinations by diffusion',
            'States that diffusion time grows with the square of distance',
            'Connects that to delivery becoming too slow in a large cell',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'BioNumbers BNID 100721: typical synaptic cleft distance',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100721',
      detail: '20-40 nm; about 20 nm at central synapses.',
    },
    {
      title: '"Modulation of synaptic plasticity by glutamatergic gliotransmission: a modeling study" (arXiv 1608.03655), appendix B.1',
      url: 'https://arxiv.org/pdf/1608.03655',
      detail: 'Glutamate diffusion coefficient in the synaptic cleft 0.33 µm²/ms (330 µm²/s), from Nielsen et al.',
    },
    {
      title: 'Britannica, "synaptic delay"',
      url: 'https://britannica.com/science/synaptic-delay',
      detail: 'Squid synapse and frog neuromuscular junction: 0.5 to 4.0 ms between presynaptic and postsynaptic action potentials.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'Protein D ≈ 100 µm²/s in water, ≈ 10 µm²/s in cytoplasm, ≈ 1 µm²/s for large proteins; crossing times; motor transport at ≈ 1 µm/s.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 13, A Statistical View of Biological Dynamics (random walks and diffusion)' },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 4, Random walks, friction and diffusion' },
  ],
}
