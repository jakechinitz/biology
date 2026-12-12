import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** n choose k, for the small exact-probability problems. */
function choose(n: number, k: number): number {
  let result = 1
  for (let i = 1; i <= k; i++) result = (result * (n - k + i)) / i
  return result
}

export const randomWalk: Topic = {
  id: 'l0-random-walk',
  level: 0,
  unit: 'motion',
  title: 'Random walks: going nowhere, spreading anyway',
  summary: 'Random steps cancel on average, yet the mean-square distance grows in proportion to the number of steps.',
  prereqs: ['l0-thermal-motion'],
  minutes: 15,
  why: `A molecule in water is battered from every side, so its path is a chain of short moves in random directions.
The mathematics of that chain, the random walk, says how far it gets: on average nowhere, yet its typical distance
grows as the square root of the number of steps. Diffusion, binding, the search of a protein for its target on DNA
and the spread of a signal through a cell all rest on this one result.`,
  body: [
    {
      kind: 'text',
      md: `Here is the jiggling from the last lesson, filmed more carefully. Follow a single bead with your eye: it
jumps a little, in a direction that has nothing to do with its last jump, again and again.`,
    },
    {
      kind: 'media',
      id: 'brownian-beads-pritchard',
      caption: 'Real footage through a fluorescence microscope: tiny beads, dyed so they glow, wandering in water as water molecules kick them. Footage like this was used to estimate Avogadro\'s number. Notice that no bead heads anywhere in particular, yet each drifts steadily farther from where it started.',
    },
    {
      kind: 'text',
      md: `To analyse that motion, simplify it. Start on a line. A walker takes $N$ steps of length $a$. Each step goes left or right with equal odds,
regardless of what came before. Call the steps $s_1, s_2, \\ldots, s_N$, each $+a$ or $-a$, so the position after
$N$ steps is

$$x_N = s_1 + s_2 + \\cdots + s_N.$$

Each step averages to zero, so the **average position** of many such walkers is zero too: $\\langle x_N \\rangle = 0$.
The angle brackets mean an average over many walkers (or many repeats of the same walk). A zero average does not
mean the walkers stay put. Half end up to the right and half to the left, and the cloud keeps getting wider.`,
    },
    {
      kind: 'text',
      md: `To measure the width, square the position before averaging, so left and right no longer cancel.
Add one more step to a walk of $N - 1$ steps and square:

$$x_N^2 = (x_{N-1} + s_N)^2 = x_{N-1}^2 + 2\\,x_{N-1}\\,s_N + s_N^2.$$

Now average each piece. The last step has no memory of where the walker is, so $x_{N-1} s_N$ is as often
positive as negative and averages to zero. And $s_N^2 = a^2$ every time, whichever way the step went. So each
step adds exactly $a^2$ to the mean-square position:

$$\\langle x_N^2 \\rangle = \\langle x_{N-1}^2 \\rangle + a^2 \\quad\\Longrightarrow\\quad \\langle x_N^2 \\rangle = N a^2.$$`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Mean-square displacement grows linearly with the number of steps:** $\\langle x^2 \\rangle = N a^2$.
The typical distance from the start, the root-mean-square (rms) displacement $\\sqrt{\\langle x^2 \\rangle} = a\\sqrt{N}$,
grows only as the **square root** of $N$. A hundred times more steps buys ten times more distance.`,
    },
    {
      kind: 'text',
      md: `Compare that with walking straight, which covers $Na$:

| Steps $N$ | rms distance, in steps | Fraction of the straight-line distance |
|---|---|---|
| 1 | 1 | 1 |
| 100 | 10 | 0.1 |
| 10,000 | 100 | 0.01 |
| 1,000,000 | 1,000 | 0.001 |

The longer the walk, the less efficient it is, because later steps mostly undo earlier ones.

If the walker steps once every $\\tau$ seconds, then after time $t$ it has taken $N = t/\\tau$ steps and

$$\\langle x^2 \\rangle = \\frac{a^2}{\\tau}\\,t.$$

The mean-square displacement grows in proportion to **time**. That straight-line growth in time is the fingerprint
of a random walk, and the next topic names the constant: $a^2/\\tau = 2D$, where $D$ is the diffusion coefficient.`,
    },
    {
      kind: 'text',
      md: `The same argument works in three dimensions. If each step has length $a$ and points in a random
direction, each step still adds $a^2$ to the squared distance on average, so $\\langle r^2 \\rangle = N a^2$. That
total is shared equally among the three axes, so along any one axis $\\langle x^2 \\rangle = N a^2 / 3$.

One more fact, stated without proof: after many steps the positions pile up in a bell-shaped (Gaussian) cloud
centred on the start, whatever the shape of the individual steps. Only the mean-square step matters.`,
    },
    { kind: 'sim', sim: 'random-walk', caption: 'Release walkers and watch the cloud widen while its centre stays put. The mean-square displacement rises as a straight line in time.' },
    {
      kind: 'text',
      md: `**Brownian motion** is this walk, done by real particles. In 1827 the botanist Robert Brown saw tiny
particles from pollen grains jiggling endlessly in water, and found that specks of ground glass and rock did the
same, so it was not life. In 1905 Einstein explained it as the particle being kicked by water molecules, and Jean
Perrin's measurements a few years later confirmed his predictions and with them the reality of molecules.

How much does the walking slow a molecule down? Take a protein of about 30 kDa (roughly 300 amino acids at about
100 Da each). The thermal-motion topic gives its typical speed along one axis, $\\sqrt{kT/m}$, as about
9 m/s at 37 °C. Moving straight, it would cross a room in a second. Measurements of proteins this size in water
give a diffusion coefficient of about 100 µm²/s, which (next topic) means it actually strays only about 14 µm
along any one axis in that second, more than half a million times less. Collisions keep resetting its direction so often
that almost all of that speed is wasted going back and forth.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Goes nowhere on average" and "goes nowhere" are different claims. The *average* position stays at the
start only because walkers spread equally both ways. Any single walker is almost never at the start after many
steps; it is typically about $a\\sqrt{N}$ away, on one side or the other.`,
    },
  ],
  worked: {
    problem: `A tracer particle (any small particle followed to see how things move) makes a random step of 10 nm left
or right along a narrow tube once every microsecond.
How far from its start is it typically after one second, and how does that compare with moving straight?`,
    steps: [
      'Count the steps: one per microsecond for one second is $N = 10^6$ steps.',
      'Mean-square displacement: $\\langle x^2 \\rangle = N a^2 = 10^6 \\times (10\\text{ nm})^2 = 10^8$ nm².',
      'Root-mean-square displacement: $\\sqrt{10^8}$ nm $= 10^4$ nm $= 10$ µm. Equivalently $a\\sqrt{N} = 10\\text{ nm} \\times 1000$.',
      'Straight-line distance for comparison: $N a = 10^6 \\times 10$ nm $= 1$ cm.',
    ],
    answer: `About 10 µm, a thousandth of the 1 cm it would cover going straight. With a million steps, the
random walk keeps only $1/\\sqrt{N} = 1/1000$ of the straight-line distance.`,
  },
  problems: [
    {
      id: 'rms-after-n',
      make(rng) {
        const a = rng.pick([0.5, 1, 2, 5, 10])
        const N = rng.pick([100, 400, 2500, 10000, 40000, 1000000])
        const rms = a * Math.sqrt(N)
        return {
          kind: 'numeric',
          prompt: `A walker on a line takes ${N.toLocaleString('en-US')} independent steps of ${a} nm, each equally likely to
go left or right. What is its root-mean-square displacement from the start, in nm?`,
          answer: rms,
          unit: 'nm',
          solution: `$\\sqrt{\\langle x^2 \\rangle} = a\\sqrt{N} = ${a} \\times \\sqrt{${N}} =$ ${num(rms)} nm.`,
          hint: 'Use $\\langle x^2 \\rangle = N a^2$ and take the square root.',
        }
      },
    },
    {
      id: 'steps-needed',
      make(rng) {
        const a = rng.pick([1, 2, 5, 10, 50])
        const L = rng.pick([1, 2, 5, 10])
        const N = ((L * 1000) / a) ** 2
        return {
          kind: 'numeric',
          prompt: `A molecule takes random steps of ${a} nm along a line. How many steps does it need, on average,
for its root-mean-square displacement to reach ${L} µm?`,
          answer: N,
          unit: 'steps',
          solution: `Solve $a\\sqrt{N} = L$: $N = (L/a)^2 = (${L * 1000}\\text{ nm} / ${a}\\text{ nm})^2 =$ ${num(N)} steps.`,
          hint: 'Put both lengths in the same unit first.',
        }
      },
    },
    {
      id: 'scaling',
      make(rng) {
        const x1 = rng.pick([2, 3, 5, 8, 12])
        const k = rng.pick([4, 9, 16, 25, 100])
        const x2 = x1 * Math.sqrt(k)
        return {
          kind: 'numeric',
          prompt: `After some number of random steps, a walker's root-mean-square displacement is ${x1} µm. If it
keeps going until it has taken ${k} times as many steps in total, what is its root-mean-square displacement, in µm?`,
          answer: x2,
          unit: 'µm',
          solution: `rms grows as $\\sqrt{N}$: ${x1} × $\\sqrt{${k}}$ = ${x1} × ${Math.sqrt(k)} = ${num(x2)} µm.`,
        }
      },
    },
    {
      id: 'back-to-start',
      make(rng) {
        const N = rng.pick([2, 4, 6, 8])
        const p = choose(N, N / 2) / 2 ** N
        return {
          kind: 'numeric',
          prompt: `A walker on a line takes ${N} steps, each left or right with probability 1/2. What is the
probability that it ends exactly where it started? Give a decimal.`,
          answer: p,
          tolerance: 0.02,
          solution: `It must take ${N / 2} steps right and ${N / 2} left. There are $\\binom{${N}}{${N / 2}} = ${choose(N, N / 2)}$
such orderings out of $2^{${N}} = ${2 ** N}$ equally likely walks, so $p = ${choose(N, N / 2)}/${2 ** N} \\approx$ ${num(p)}.
The chance shrinks as $N$ grows: the walker drifts away even though its average position stays zero.`,
          hint: 'Count the sequences with equal numbers of left and right steps.',
        }
      },
    },
    {
      id: 'three-d',
      make(rng) {
        const a = rng.pick([1, 2, 3, 5])
        const N = rng.pick([300, 1200, 3000, 30000])
        const rmsX = a * Math.sqrt(N / 3)
        return {
          kind: 'numeric',
          prompt: `A molecule takes ${N.toLocaleString('en-US')} steps of length ${a} nm, each in a random direction in
three dimensions. What is its root-mean-square displacement along the $x$ axis alone, in nm?`,
          answer: rmsX,
          unit: 'nm',
          solution: `In 3D, $\\langle r^2 \\rangle = N a^2 = ${fmt(N * a * a)}$ nm², shared equally among three axes:
$\\langle x^2 \\rangle = N a^2 / 3 = ${fmt((N * a * a) / 3)}$ nm². The square root is ${num(rmsX)} nm.`,
          hint: '$\\langle r^2 \\rangle = \\langle x^2 \\rangle + \\langle y^2 \\rangle + \\langle z^2 \\rangle$, and no axis is special.',
        }
      },
    },
    {
      id: 'average-vs-rms',
      make(rng) {
        const a = rng.pick([1, 2, 5])
        const N = rng.pick([100, 400, 900])
        const rms = a * Math.sqrt(N)
        return {
          kind: 'choice',
          prompt: `Thousands of independent walkers each take ${N} random steps of ${a} nm along a line, starting
from the same point. Which describes the cloud they form?`,
          options: [
            `Average position 0; root-mean-square distance ${rms} nm.`,
            `Average position 0; root-mean-square distance ${N * a} nm.`,
            `Average position ${rms} nm; root-mean-square distance ${rms} nm.`,
            `Average position 0; root-mean-square distance ${(N * a) / 2} nm.`,
          ],
          correct: 0,
          solution: `Steps cancel on average, so the centre stays at 0. The width is $a\\sqrt{N} = ${a}\\sqrt{${N}} = ${rms}$ nm,
far less than the straight-line ${N * a} nm.`,
        }
      },
    },
    {
      id: 'protein-speed',
      make(rng) {
        const kDa = rng.pick([15, 30, 60, 120])
        const m = kDa * 1000 * 1.66e-27
        const v = Math.sqrt(4.28e-21 / m)
        return {
          kind: 'numeric',
          prompt: `A protein of ${kDa} kDa is in water at 37 °C. Using $\\tfrac12 m v_x^2 = \\tfrac12 kT$, what is its
typical thermal speed along one axis, in m/s? (1 Da $= 1.66 \\times 10^{-27}$ kg; $kT = 4.28 \\times 10^{-21}$ J.)`,
          answer: v,
          unit: 'm/s',
          solution: `$m = ${kDa * 1000} \\times 1.66 \\times 10^{-27} = ${fmt(m)}$ kg. $v = \\sqrt{kT/m} =
\\sqrt{4.28 \\times 10^{-21} / ${fmt(m)}} \\approx$ ${num(v)} m/s. Yet it strays only microns per second,
because collisions keep reversing it.`,
        }
      },
    },
    {
      id: 'why-linear',
      make() {
        return {
          kind: 'explain',
          prompt: `In two or three sentences, explain why each new step of a random walk adds exactly $a^2$ to the
mean-square displacement, even though the walker may already be far from the start.`,
          modelAnswer: `Squaring the new position gives the old squared position, plus twice the old position times the
new step, plus the step squared. The new step is independent of where the walker is, so the middle term is as often
positive as negative and averages to zero, while the step squared is always $a^2$. So the mean square grows by
$a^2$ per step, whatever has happened so far.`,
          rubric: [
            'Expands the square of (old position + new step)',
            'Says the cross term averages to zero because the step is independent of the current position',
            'Notes the step squared is always $a^2$',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'Diffusion coefficient of a ~30 kDa protein in water ≈ 100 µm²/s.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is the \'average\' protein?"',
      url: 'https://book.bionumbers.org/how-big-is-the-average-protein/',
      detail: 'Average amino acid ≈ 100 Da; typical proteins of a few hundred amino acids (≈300 prokaryotes, ≈400 eukaryotes).',
    },
    {
      title: 'Wikipedia: Brownian motion',
      url: 'https://en.wikipedia.org/wiki/Brownian_motion',
      detail: 'Brown 1827 (particles from Clarkia pulchella pollen; also glass and rock dust); Einstein 1905; Perrin 1908-09, Nobel Prize 1926.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 13, A Statistical View of Biological Dynamics (random walks)' },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 4, Random walks, friction and diffusion' },
  ],
}
