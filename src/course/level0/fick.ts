import { num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** Molecules per µm³ in a 1 mM solution: 1 mol/m³ × N_A × 1e-18 m³/µm³ ≈ 6.0 × 10⁵. */
const PER_UM3_PER_MM = AVOGADRO * 1e-18

export const fick: Topic = {
  id: 'l0-fick',
  level: 0,
  unit: 'motion',
  title: "Concentration gradients and Fick's law",
  summary: 'Molecules flow down a concentration gradient at a rate D times its steepness, so every gradient decays unless something pays to keep it.',
  prereqs: ['l0-diffusion', 'l0-counting'],
  minutes: 15,
  why: `Diffusion so far was about one molecule wandering. A cell cares about crowds: how many glucose molecules per
second reach a mitochondrion, how fast ions leak across a membrane. Fick's law turns the random walk into a flow, and
it shows that a difference in concentration is a temporary thing that cells must spend energy to keep. That is
exactly why cells store energy as gradients.`,
  body: [
    {
      kind: 'text',
      md: `Drop a sugar cube into a cup of tea and leave it unstirred. Sugar spreads from where it is crowded to where
it is scarce, and the flow slows as the difference evens out. Fick's law puts a number on that flow.

Describe a crowd of molecules by its **concentration** $c(x)$, the number per unit volume at position $x$.
The **flux** $J$ is the net number crossing a unit area per unit time, for instance molecules per µm² per second.

Picture an imaginary plane at $x$ and two thin slabs of width $a$ on either side of it, where $a$ is the random-walk
step. In each step time $\\tau$, half the molecules in the left slab step right across the plane and half the
molecules in the right slab step left. Per unit area, that is $\\tfrac12 c_{\\text{left}}\\,a$ going right and
$\\tfrac12 c_{\\text{right}}\\,a$ going left. The net flux is

$$J = \\frac{a}{2\\tau}\\left(c_{\\text{left}} - c_{\\text{right}}\\right) \\approx -\\frac{a^2}{2\\tau}\\,\\frac{dc}{dx}.$$

The slabs' centres are a distance $a$ apart, so $c_{\\text{left}} - c_{\\text{right}} \\approx -a\\,dc/dx$. And
$a^2/2\\tau$ is exactly the diffusion coefficient $D$ from the last two topics.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Fick's law:** $J = -D\\,\\dfrac{dc}{dx}$.

Net flow runs from high concentration to low (that is the minus sign), at a rate set by how steep the gradient is
and how fast the molecules diffuse. No force pushes the molecules downhill. There are simply more of them on the
crowded side to take random steps across.`,
    },
    {
      kind: 'text',
      md: `**Units that make it easy.** Put $D$ in µm²/s, distances in µm and concentrations in molecules per µm³;
then $J$ comes out in molecules per µm² per second. The conversion to remember:

$$1\\ \\text{mM} = 1\\ \\text{mol/m}^3 \\approx 6.0 \\times 10^{5}\\ \\text{molecules per µm}^3.$$

Glucose diffuses at about 670 µm²/s in water at 25 °C. Small molecules move about 4 times more slowly in the
cytoplasm, so take about 170 µm²/s there. A drop of just 1 mM across 20 µm of water then carries some
$2 \\times 10^{7}$ glucose molecules through each square micron every second (see the worked example).`,
    },
    {
      kind: 'text',
      md: `**Gradients relax by themselves.** Molecules are not created or destroyed by diffusing, so if more flow
into a thin slice than out, the concentration there rises. Writing that bookkeeping down and using Fick's law gives
the **diffusion equation**:

$$\\frac{\\partial c}{\\partial t} = -\\frac{\\partial J}{\\partial x} = D\\,\\frac{\\partial^2 c}{\\partial x^2}.$$

Where the concentration profile curves upward (a dip) it fills in; where it curves downward (a peak) it drains.
Every bump is smoothed away, and a gradient across a distance $L$ flattens in a time of order $L^2/2D$. For glucose
in cytoplasm ($D \\approx 170$ µm²/s):

| Distance | Time to flatten, $\\approx L^2/2D$ |
|---|---|
| 1 µm | 3 ms |
| 10 µm | 0.3 s |
| 100 µm | 30 s |
| 1 mm | 50 min |

Within a single cell, any gradient of a small molecule that nothing maintains is gone within about a second.`,
    },
    {
      kind: 'text',
      md: `**Keeping a gradient costs energy.** A cell is full of gradients it does maintain, many of them of
**ions**, atoms that carry an electric charge because they have lost or gained electrons. A typical mammalian cell
(a cell of a mammal, such as us)
holds potassium ions (K⁺) at about 130 mM inside against 4.5 mM outside, and sodium ions (Na⁺) at about 15 mM inside against 140 mM
outside. The membrane slows the leak, but never stops it, so the cell runs a pump, the sodium-potassium pump (a
membrane protein), which
spends one ATP to push 3 Na⁺ out and 2 K⁺ in. Cells typically spend around 30% of their ATP on this pump, and nerve
cells up to 70%.

Why pay? Because a gradient is stored energy. Ions rushing back down a gradient can be made to do work, the way
water running downhill turns a mill wheel. Later topics measure that energy, and Level 3 shows that mitochondria
store the energy of food as a gradient of protons (hydrogen ions) before turning it into ATP.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Fick's law gives the **net** flux. Individual molecules still cross in both directions; there are just more
crossings one way. It also applies to each kind of molecule separately: glucose flows down the glucose gradient
whatever sodium or water are doing. For a charged molecule, a voltage adds a second push, the subject of the
electricity topics.`,
    },
  ],
  worked: {
    problem: `In a layer of water at 25 °C, glucose falls from 5 mM to 4 mM over a distance of 20 µm. Its diffusion
coefficient is 673 µm²/s. What is the flux, and how many molecules per second cross a 10 µm × 10 µm window?`,
    steps: [
      'Gradient: $\\Delta c = 1$ mM $\\approx 6.02 \\times 10^5$ molecules/µm³ over 20 µm, so $dc/dx \\approx -3.01 \\times 10^4$ molecules/µm⁴.',
      'Flux: $J = -D\\,dc/dx = 673 \\times 3.01 \\times 10^4 \\approx 2.0 \\times 10^7$ molecules per µm² per second, pointing toward the low concentration.',
      'Window area: $10 \\times 10 = 100$ µm².',
      'Rate through the window: $2.0 \\times 10^7 \\times 100 \\approx 2.0 \\times 10^9$ molecules per second.',
    ],
    answer: `About $2 \\times 10^7$ molecules per µm² per second, or $2 \\times 10^9$ per second through the window.
Even a gentle millimolar gradient moves enormous numbers of small molecules over cellular distances.`,
  },
  problems: [
    {
      id: 'flux',
      make(rng) {
        const D = rng.pick([10, 100, 170, 500, 670])
        const dc = rng.pick([0.1, 0.5, 1, 2, 5])
        const L = rng.pick([1, 5, 10, 20, 50])
        const J = (D * dc * PER_UM3_PER_MM) / L
        return {
          kind: 'numeric',
          prompt: `A molecule with $D = ${D}$ µm²/s has a concentration that falls by ${dc} mM over ${L} µm. What is
the magnitude of the diffusive flux, in molecules per µm² per second? (1 mM $\\approx 6.02 \\times 10^5$ molecules per µm³.)`,
          answer: J,
          unit: 'molecules/(µm²·s)',
          solution: `$|J| = D\\,\\Delta c / L = ${D} \\times (${dc} \\times 6.02 \\times 10^5) / ${L} \\approx$ ${num(J)} molecules/(µm²·s).`,
          hint: 'Convert the concentration drop to molecules per µm³ first.',
        }
      },
    },
    {
      id: 'through-a-pore-area',
      make(rng) {
        const J = rng.pick([1e3, 5e4, 2e5, 1e6])
        const side = rng.pick([0.5, 1, 2, 5])
        const rate = J * side * side
        return {
          kind: 'numeric',
          prompt: `A steady diffusive flux of ${num(J)} molecules per µm² per second passes through a square patch
${side} µm on a side. How many molecules cross the patch per second?`,
          answer: rate,
          unit: 'molecules/s',
          solution: `Area $= ${side}^2 = ${side * side}$ µm². Rate $= J \\times A =$ ${num(J)} $\\times ${side * side} =$ ${num(rate)} per second.`,
        }
      },
    },
    {
      id: 'infer-d',
      make(rng) {
        const D = rng.pick([5, 20, 50, 100, 400])
        const dc = rng.pick([0.2, 1, 2])
        const L = rng.pick([2, 10, 25])
        const J = Number(((D * dc * PER_UM3_PER_MM) / L).toPrecision(3))
        const Dback = (J * L) / (dc * PER_UM3_PER_MM)
        return {
          kind: 'numeric',
          prompt: `Across a ${L} µm layer the concentration of a solute drops by ${dc} mM, and the measured flux is
${num(J)} molecules per µm² per second. What is the solute's diffusion coefficient, in µm²/s? (1 mM $\\approx 6.02 \\times 10^5$ per µm³.)`,
          answer: Dback,
          unit: 'µm²/s',
          solution: `$D = J L / \\Delta c = $ ${num(J)} $\\times ${L} / (${dc} \\times 6.02 \\times 10^5) \\approx$ ${num(Dback)} µm²/s.`,
        }
      },
    },
    {
      id: 'relaxation-scaling',
      make(rng) {
        const t1 = rng.pick([0.3, 0.5, 1, 3])
        const k = rng.pick([3, 5, 10, 30])
        return {
          kind: 'numeric',
          prompt: `An unmaintained gradient of a small molecule across a 10 µm region flattens in about ${t1} s.
Roughly how long, in seconds, would the same gradient take to flatten across a region ${k} times wider?`,
          answer: t1 * k * k,
          unit: 's',
          solution: `Relaxation time scales as $L^2/D$, so it grows by $${k}^2 = ${k * k}$: ${t1} × ${k * k} = ${num(t1 * k * k)} s.`,
        }
      },
    },
    {
      id: 'direction',
      make() {
        return {
          kind: 'choice',
          prompt: `Along a thin tube, the concentration of a dye is 2 mM at $x = 0$, 1 mM at $x = 10$ µm and 0.5 mM at
$x = 20$ µm. What does Fick's law say about the net flux at $x = 10$ µm?`,
          options: [
            'It points toward larger $x$, because $dc/dx$ is negative there and $J = -D\\,dc/dx$.',
            'It points toward smaller $x$, because molecules are drawn toward where there are more of them.',
            'It is zero, because the concentration at $x = 10$ µm is exactly the average of its neighbours.',
            'It points toward larger $x$, because the dye is pushed by a force proportional to its concentration.',
          ],
          correct: 0,
          solution: `Concentration falls with $x$, so $dc/dx < 0$ and $J > 0$: net flow toward larger $x$. No force is
involved; there are simply more molecules on the high side to step across. (The local average is 1.25 mM, not 1 mM,
but the flux depends on the slope, not on that.)`,
        }
      },
    },
    {
      id: 'why-pump',
      make() {
        return {
          kind: 'choice',
          prompt: 'A cell keeps K⁺ about 30 times more concentrated inside than outside. Why must it keep spending ATP to do so?',
          options: [
            'The membrane leaks, so ions diffuse down their gradient all the time, and pumps must keep moving them back.',
            'ATP is needed to keep the K⁺ ions electrically charged while they are inside the cell.',
            'Once a gradient is established it is stable, so ATP is only needed while the cell is growing.',
            'The pump uses ATP to make new K⁺ ions to replace those that decay.',
          ],
          correct: 0,
          solution: `Any gradient that nothing maintains decays, by Fick's law. The membrane slows the leak but cannot
stop it, so the sodium-potassium pump keeps spending ATP (around 30% of a typical cell's supply) to restore it.`,
        }
      },
    },
    {
      id: 'no-force',
      make() {
        return {
          kind: 'explain',
          prompt: `Molecules flow from high to low concentration, yet nothing pushes them that way and each molecule
moves at random. In two or three sentences, explain how a net flow arises.`,
          modelAnswer: `Each molecule is equally likely to step left or right, but on the crowded side there are more
molecules taking steps. So more molecules cross the dividing line from the crowded side than from the sparse side in
any interval, giving a net flow toward low concentration. The flow is proportional to the difference in numbers, which
is why it scales with the gradient.`,
          rubric: [
            'Each molecule moves randomly with no preferred direction',
            'More molecules on the high side means more crossings from that side',
            'Net flux proportional to the concentration difference (gradient)',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'BioNumbers BNID 109504: diffusion coefficient of glucose in water at 25 °C',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109504',
      detail: '673 µm²/s (Koch 1996).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'Small metabolites diffuse roughly 4-fold slower in cytoplasm than in water.',
    },
    {
      title: 'Byrne et al., Neuroscience Online (UTHealth / Stony Brook), "Membrane Transport", Table 2',
      url: 'https://neurotext.library.stonybrook.edu/C1/C1_5/C1_5.html',
      detail: 'Typical mammalian concentrations: K⁺ 130 mM inside, 4.5 mM outside; Na⁺ 15 mM inside, 140 mM outside.',
    },
    {
      title: 'Wikipedia: Sodium–potassium pump',
      url: 'https://en.wikipedia.org/wiki/Sodium%E2%80%93potassium_pump',
      detail: '3 Na⁺ out and 2 K⁺ in per ATP; typically 30% of a cell\'s ATP, up to 70% in nerve cells.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: "Ch. 13, A Statistical View of Biological Dynamics (Fick's law, diffusion equation)" },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: "Ch. 4, Random walks, friction and diffusion (Fick's law)" },
  ],
}
