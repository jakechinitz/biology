import { fmt, num } from '../answers'
import { WATER_VISCOSITY_37C } from '../constants'
import type { Topic } from '../types'

const ETA = WATER_VISCOSITY_37C // Pa·s, water at 37 °C
/** Density of water, kg/m³ (0.997 g/mL at 25 °C); cells are close to it. */
const RHO = 1000

export const lowReynolds: Topic = {
  id: 'l0-low-reynolds',
  level: 0,
  unit: 'motion',
  title: 'Life at low Reynolds number',
  summary: 'For a bacterium, inertia is irrelevant: it stops within a fraction of an atom, and reciprocal strokes get it nowhere.',
  prereqs: ['l0-stokes-einstein', 'l0-scales'],
  minutes: 16,
  why: `Your intuition for swimming comes from a world where things coast: push off the wall and you glide. A bacterium
lives in a world where water behaves like thick honey and coasting does not exist. One dimensionless number, the
Reynolds number, says which world you are in, and it explains why bacteria swim with rotating corkscrews rather than
flapping fins.`,
  body: [
    {
      kind: 'text',
      md: `*E. coli* swims. It spins a few long, thin corkscrew tails called **flagella**, each turned by a tiny
rotary motor built into the cell's surface layers, and it covers many body lengths a second. Here are real swimming paths:`,
    },
    {
      kind: 'media',
      id: 'ecoli-run-tumble-wilson',
      caption: 'Real measurements, drawn as tracks: the 3D paths of swimming E. coli recorded by holographic microscopy. Straight runs are broken by tumbles, where the cell changes direction. Notice that the paths turn sharply, with no gliding or curving round as a fish or a boat would.',
    },
    {
      kind: 'text',
      md: `Why corkscrews, and why no gliding? Because at this size water behaves completely differently from the water
you swim in.

An object of size $L$ moving at speed $v$ through a fluid meets two kinds of resistance.

- **Inertial:** it must shove fluid out of the way, and that fluid has mass and keeps moving. This scales as
  $\\rho v^2 L^2$, where $\\rho$ (rho) is the fluid's density.
- **Viscous:** the fluid resists being sheared, the friction of the previous topic. This scales as $\\eta v L$.

Their ratio is the **Reynolds number**:

$$\\text{Re} = \\frac{\\rho\\,v\\,L}{\\eta}.$$

It has no units. When Re is large, inertia wins: things coast, leave wakes and stir up turbulence. When Re is small,
viscosity wins: the fluid stops everything the moment the push stops.`,
    },
    {
      kind: 'text',
      md: `For *E. coli*, about 2 µm long and swimming at about 30 µm/s, in water at 37 °C:

$$\\text{Re} = \\frac{1000 \\times (30 \\times 10^{-6}) \\times (2 \\times 10^{-6})}{0.69 \\times 10^{-3}} \\approx 9 \\times 10^{-5},$$

or about $10^{-4}$. Some typical values:

| Swimmer | Reynolds number |
|---|---|
| Bacterium | ~$10^{-4}$ |
| Ciliate (single-celled, covered in beating hairs) | ~$10^{-1}$ |
| Smallest fish | ~1 |
| Person swimming | ~$4 \\times 10^{6}$ |
| Blue whale | ~$4 \\times 10^{8}$ |

A bacterium and a swimmer differ by about ten orders of magnitude. They live by different physics.`,
    },
    {
      kind: 'text',
      md: `**How far does a bacterium coast?** Suppose it stops its motor. The only force left is drag, so
$m\\,dv/dt = -\\gamma v$, and the speed decays exponentially with a time constant $\\tau = m/\\gamma$. The total
distance it glides is $v_0\\tau$.

Model the cell as a sphere of radius 1 µm with the density of water. Then

- mass: $m = \\rho \\cdot \\tfrac43\\pi r^3 \\approx 4.2 \\times 10^{-15}$ kg,
- friction: $\\gamma = 6\\pi\\eta r \\approx 1.3 \\times 10^{-8}$ kg/s,
- stopping time: $\\tau = m/\\gamma \\approx 3 \\times 10^{-7}$ s, a third of a microsecond,
- coasting distance: $30\\ \\text{µm/s} \\times 3.2 \\times 10^{-7}\\ \\text{s} \\approx 10^{-11}$ m $= 0.1$ Å.

A tenth of an ångström is smaller than any atom. (This is a simplified estimate: including the inertia of the water
dragged along changes the answer by a small factor, still far below an atom.) The physicist Edward Purcell, who made this estimate famous in 1977, got the same
0.1 Å. Writing the ratio out for a sphere shows why: the coasting distance in units of the cell's own size is
$v_0\\tau / r = \\tfrac29\\,\\rho v_0 r / \\eta$, which is a Reynolds number. At Re $\\sim 10^{-4}$, the cell glides
about $10^{-4}$ of its own size, or less.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `At low Reynolds number there is no momentum to speak of. Velocity is set by the force **right now**,
$v = F/\\gamma$, and the instant the force stops, the motion stops. Pushing a bacterium at 30 µm/s takes only about
0.4 pN, but it must be pushed the whole time.`,
    },
    {
      kind: 'text',
      md: `Purcell's way of feeling this: to experience a bacterium's Reynolds number, you would swim in a pool of
molasses and be allowed to move no part of your body faster than about 1 cm per minute. Under those rules, a good
swimmer might cover a few metres in a couple of weeks.

**The scallop theorem.** At low Re the equations of fluid flow contain no time. The flow depends only on the
sequence of shapes the swimmer passes through, not on how fast it goes through them. So consider a scallop with one
hinge: open, then close. Closing undoes opening exactly, so whatever distance the opening stroke gained, the closing
stroke gives back, however fast or slow either is. A stroke that looks the same run backwards, a **reciprocal**
motion, gets nowhere. Purcell called this the scallop theorem.

To swim, a microorganism needs a stroke that runs through a loop of shapes. Bacteria spin rigid helical flagella like
corkscrews, which never retrace their path. **Cilia**, the short beating hairs on cells such as ciliates, beat with a
stiff power stroke and a different, bent recovery stroke, and sperm send waves down their tails. Level 5 shows the
rotary motor that turns a bacterial flagellum.`,
    },
    {
      kind: 'media',
      id: 'taylor-low-re-reversibility-excerpt',
      caption: 'Real footage from G. I. Taylor\'s 1967 film. Dye in a very thick syrup is stirred, then stirred back, and returns almost exactly to its starting shape. In a fluid where viscosity wins, running a motion backwards undoes it, which is why a scallop-like stroke goes nowhere.',
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A real scallop swims by snapping shut fast and opening slowly. That works at high Reynolds number, where the
fast stroke throws water with momentum. Shrink the scallop to a micron and the same trick goes nowhere, because speed
no longer matters, only shape.`,
    },
  ],
  worked: {
    problem: `A swimming bacterium, modelled as a sphere of radius 1 µm with the density of water (1000 kg/m³), moves at
30 µm/s through water at 37 °C ($\\eta = 0.69$ mPa·s). Its motor stops. How long does it take to stop, and how far
does it coast?`,
    steps: [
      'Mass: $m = \\rho\\,\\tfrac43\\pi r^3 = 1000 \\times \\tfrac43\\pi (10^{-6})^3 \\approx 4.19 \\times 10^{-15}$ kg.',
      'Friction coefficient: $\\gamma = 6\\pi\\eta r = 6\\pi \\times 0.69 \\times 10^{-3} \\times 10^{-6} \\approx 1.30 \\times 10^{-8}$ kg/s.',
      'Stopping time: $\\tau = m/\\gamma \\approx 4.19 \\times 10^{-15} / 1.30 \\times 10^{-8} \\approx 3.2 \\times 10^{-7}$ s.',
      'Coasting distance: $v_0\\tau = 30 \\times 10^{-6} \\times 3.2 \\times 10^{-7} \\approx 9.7 \\times 10^{-12}$ m.',
      'In ångströms ($1$ Å $= 10^{-10}$ m): about 0.1 Å.',
    ],
    answer: `It stops in about a third of a microsecond after gliding about 0.1 Å, a small fraction of the width of
an atom. For practical purposes it stops dead.`,
  },
  problems: [
    {
      id: 'reynolds',
      make(rng) {
        const L = rng.pick([1, 2, 5, 10, 50])
        const v = rng.pick([10, 30, 100, 500])
        const Re = (RHO * v * 1e-6 * L * 1e-6) / ETA
        return {
          kind: 'numeric',
          prompt: `A cell ${L} µm long swims at ${v} µm/s through water at 37 °C ($\\rho = 1000$ kg/m³,
$\\eta = 0.69$ mPa·s). What is its Reynolds number, $\\text{Re} = \\rho v L / \\eta$?`,
          answer: Re,
          solution: `$\\text{Re} = 1000 \\times ${v} \\times 10^{-6} \\times ${L} \\times 10^{-6} / (0.69 \\times 10^{-3}) \\approx$ ${num(Re)}.`,
          hint: 'Convert µm and µm/s to metres and metres per second first.',
        }
      },
    },
    {
      id: 'stop-time',
      make(rng) {
        const r = rng.pick([0.5, 1, 2, 5])
        const tau = (RHO * (4 / 3) * Math.PI * (r * 1e-6) ** 3) / (6 * Math.PI * ETA * r * 1e-6)
        return {
          kind: 'numeric',
          prompt: `A cell is modelled as a sphere of radius ${r} µm with density 1000 kg/m³ in water at 37 °C
($\\eta = 0.69$ mPa·s). How long, in microseconds, is the stopping time $\\tau = m/\\gamma$ once its motor stops?`,
          answer: tau * 1e6,
          unit: 'µs',
          solution: `$m = 1000 \\times \\tfrac43\\pi (${r} \\times 10^{-6})^3 = ${fmt((RHO * 4 * Math.PI * (r * 1e-6) ** 3) / 3)}$ kg;
$\\gamma = 6\\pi \\times 0.69 \\times 10^{-3} \\times ${r} \\times 10^{-6} = ${fmt(6 * Math.PI * ETA * r * 1e-6)}$ kg/s.
$\\tau = m/\\gamma = ${fmt(tau)}$ s $=$ ${num(tau * 1e6)} µs. (For a sphere this is $\\tfrac29 \\rho r^2/\\eta$.)`,
        }
      },
    },
    {
      id: 'coast-distance',
      make(rng) {
        const r = rng.pick([0.5, 1, 2])
        const v = rng.pick([20, 30, 50, 100])
        const tau = ((2 / 9) * RHO * (r * 1e-6) ** 2) / ETA
        const d = v * 1e-6 * tau
        return {
          kind: 'numeric',
          prompt: `A spherical swimmer of radius ${r} µm and density 1000 kg/m³ moves at ${v} µm/s through water at
37 °C ($\\eta = 0.69$ mPa·s) when its motor stops. How far does it coast, in ångströms (1 Å = $10^{-10}$ m)? Use
$\\tau = m/6\\pi\\eta r$.`,
          answer: d * 1e10,
          unit: 'Å',
          solution: `For a sphere, $\\tau = \\tfrac29 \\rho r^2/\\eta = ${fmt(tau)}$ s. Distance $= v\\tau = ${v} \\times 10^{-6} \\times ${fmt(tau)}
= ${fmt(d)}$ m $=$ ${num(d * 1e10)} Å.`,
        }
      },
    },
    {
      id: 'coast-scaling',
      make(rng) {
        const d1 = rng.pick([0.05, 0.1, 0.2])
        const k = rng.pick([2, 3, 10])
        return {
          kind: 'numeric',
          prompt: `A spherical cell swimming at a certain speed coasts ${d1} Å after its motor stops. A cell of the
same density, ${k} times larger in radius, swims at the same speed and stops its motor. How far does it coast, in Å?`,
          answer: d1 * k * k,
          unit: 'Å',
          solution: `Mass grows as $r^3$ and drag as $r$, so $\\tau = m/\\gamma \\propto r^2$. At the same speed the coasting
distance grows by $${k}^2 = ${k * k}$: ${d1} × ${k * k} = ${num(d1 * k * k)} Å. Still tiny: bigger swimmers only leave
the low-Re world when $r$ grows by orders of magnitude.`,
        }
      },
    },
    {
      id: 'push-force',
      make(rng) {
        const r = rng.pick([0.5, 1, 2])
        const v = rng.pick([20, 30, 60])
        const F = 6 * Math.PI * ETA * r * 1e-6 * v * 1e-6
        return {
          kind: 'numeric',
          prompt: `What steady force, in piconewtons, must a flagellar motor supply to keep a spherical cell of radius
${r} µm moving at ${v} µm/s through water at 37 °C ($\\eta = 0.69$ mPa·s)?`,
          answer: F * 1e12,
          unit: 'pN',
          solution: `At low Re, thrust balances drag at every instant: $F = 6\\pi\\eta r v = 6\\pi \\times 0.69 \\times 10^{-3}
\\times ${r} \\times 10^{-6} \\times ${v} \\times 10^{-6} = ${fmt(F)}$ N $=$ ${num(F * 1e12)} pN.`,
        }
      },
    },
    {
      id: 'scallop',
      make() {
        return {
          kind: 'choice',
          prompt: 'A micron-sized robot has a single hinge. Which stroke will move it forward through water?',
          options: [
            'None of these: any open-close cycle with one hinge retraces itself, so it ends where it started.',
            'Snapping shut quickly and opening slowly, so the fast stroke pushes more water.',
            'Opening and closing very rapidly, many thousands of times per second.',
            'Opening slowly and snapping shut quickly while also pointing the opening backwards.',
          ],
          correct: 0,
          solution: `At low Reynolds number the displacement depends only on the sequence of shapes, not on speed. With one
hinge, closing exactly reverses opening (the scallop theorem), so it needs at least two independently moving parts or a
rotating part to swim.`,
        }
      },
    },
    {
      id: 'motor-stops',
      make() {
        return {
          kind: 'choice',
          prompt: 'A bacterium swimming at 30 µm/s switches off its flagellar motor. What happens?',
          options: [
            'It stops within about a microsecond, after gliding much less than an atom’s width, then just jiggles by Brownian motion.',
            'It glides for about a body length, slowing gradually as drag removes its momentum.',
            'It keeps moving at 30 µm/s, because there is no friction at such small sizes.',
            'It glides about 30 µm, roughly one second’s worth of swimming.',
          ],
          correct: 0,
          solution: `The stopping time $m/\\gamma$ is a fraction of a microsecond, and the coasting distance is about 0.1 Å.
Inertia is irrelevant at Re $\\sim 10^{-4}$.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Purcell, "Life at low Reynolds number", American Journal of Physics 45, 3-11 (1977)',
      url: 'https://www.Gwern.net/doc/science/1977-purcell.pdf',
      detail: 'p. 4: a micron-sized swimmer at 30 µm/s coasts about 0.1 Å in about 0.6 µs; molasses analogy (1 cm/min, a few metres in a couple of weeks). p. 5: reciprocal motion goes nowhere. p. 7: E. coli rotates its flagella; swims at 20-40 µm/s.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do cells move?"',
      url: 'https://book.bionumbers.org/how-fast-do-cells-move/',
      detail: 'E. coli swims at roughly 30 µm/s with a body length of about 2 µm.',
    },
    {
      title: 'Wikipedia: Reynolds number',
      url: 'https://en.wikipedia.org/wiki/Reynolds_number',
      detail: 'Re = ρuL/µ. Swimmers: bacterium ~1e-4, ciliate ~1e-1, smallest fish ~1, person swimming ~4e6, blue whale ~4e8.',
    },
    {
      title: 'Wikipedia: Scallop theorem',
      url: 'https://en.wikipedia.org/wiki/Scallop_theorem',
      detail: 'Reciprocal motion gives no net displacement in Stokes flow; escapes: rotating helical flagella, whip-like flagella, cilia with non-reciprocal beats.',
    },
    {
      title: 'Wikipedia: Properties of water',
      url: 'https://en.wikipedia.org/wiki/Properties_of_water',
      detail: 'Density 0.997 g/mL at 25 °C (rounded to 1000 kg/m³). Viscosity at 37 °C from constants.ts (0.69 mPa·s).',
    },
  ],
}
