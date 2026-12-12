import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Haemoglobin: Hill coefficient (BNID 103169) and P50 in mmHg (Wikipedia, oxygen-haemoglobin dissociation curve). */
const HB_N = 2.8
const HB_P50 = 26.6

const hill = (c: number, K: number, n: number) => c ** n / (c ** n + K ** n)

export const cooperativity: Topic = {
  id: 'l1-cooperativity',
  level: 1,
  unit: 'binding',
  title: 'Cooperativity: sharp switches from soft parts',
  summary: 'When binding at one site helps the next, occupancy rises as cⁿ/(cⁿ + Kⁿ): haemoglobin (n ≈ 2.8) goes from 10% to 90% full over a 5-fold change in oxygen instead of 81-fold.',
  prereqs: ['l1-binding'],
  minutes: 18,
  why: `Simple binding responds gently: to go from mostly empty to mostly full, the ligand must rise almost a
hundredfold. Cells often need a decision instead, a response that flips over a narrow range of input. Cooperativity,
where filling one site makes the next easier to fill, is the simplest way to build such a switch from parts that are
each soft, and the Hill equation that describes it reappears in gene regulation, signalling and pharmacology.`,
  body: [
    {
      kind: 'text',
      md: `Your blood loads oxygen in the lungs and unloads it in your muscles, yet the oxygen level in the two places
differs only a few-fold. A carrier that loads almost fully in one place and unloads a large share in the other, over
so small a change, has to be a switch. This topic shows why simple binding cannot do that, and how the oxygen carrier
in your blood does.

Start from the previous topic. With $p = c/(c + K_d)$, the concentration that gives occupancy $p$ is
$c = K_d\\,p/(1-p)$. So 10% occupancy needs $c = K_d/9$ and 90% needs $c = 9K_d$:

$$\\frac{c_{90}}{c_{10}} = \\frac{9K_d}{K_d/9} = 81.$$

**A single site needs an 81-fold change in input to go from 10% to 90% on.** On a log axis the curve is a gentle
S almost two decades wide. That is a dimmer, not a switch.`,
    },
    {
      kind: 'text',
      md: `**Two sites that help each other.** Give a protein two identical sites, each with dissociation constant $K_d$ on
its own, and write $x = c/K_d$. Bound ligands on the two sites interact with energy $J$ (negative if they help each
other), which multiplies the doubly bound state by $\\omega = e^{-J/kT}$. Counting states with their Boltzmann weights,
as in the lattice model:

| State | Number of ways | Weight |
|---|---|---|
| Both empty | 1 | 1 |
| One filled | 2 | $x$ each |
| Both filled | 1 | $\\omega x^2$ |

The average fraction of sites filled is

$$\\theta = \\frac{1}{2}\\cdot\\frac{2x + 2\\omega x^2}{1 + 2x + \\omega x^2} = \\frac{x + \\omega x^2}{1 + 2x + \\omega x^2}.$$`,
    },
    {
      kind: 'text',
      md: `Check the limits. With no interaction ($\\omega = 1$) the denominator is $(1+x)^2$ and $\\theta = x/(1+x)$: two
independent sites behave like one. With strong help ($\\omega \\gg 1$), the half-filled state becomes rare: the protein
is either empty or full, and

$$\\theta \\approx \\frac{\\omega x^2}{1 + \\omega x^2},$$

which depends on $c^2$. An interaction of $J = -4.6\\,kT$ ($\\omega = 100$, about 12 kJ/mol, a few hydrogen bonds)
already shrinks the 10-90% span from 81-fold to about 12-fold.`,
    },
    {
      kind: 'text',
      md: `**The Hill equation.** The oxygen carrier is **haemoglobin**, the protein that fills red blood cells: four
folded chains, each holding a **haem** group (a flat ring with an iron atom at its centre) that binds one oxygen
molecule. In 1910 the physiologist Archibald Hill fitted haemoglobin's S-shaped oxygen curve with

$$\\theta = \\frac{c^n}{c^n + K^n},$$

where $K$ is the concentration giving half occupancy and $n$, the **Hill coefficient**, measures steepness. Rearranged,
$\\ln[\\theta/(1-\\theta)] = n\\ln c - n\\ln K$: on a **Hill plot** of $\\ln[\\theta/(1-\\theta)]$ against $\\ln c$ the data
fall on a line of slope $n$. Repeating the 10-90% calculation gives $c_{90}/c_{10} = 81^{1/n}$:

| Hill coefficient $n$ | 10% → 90% needs |
|---|---|
| 1 (independent sites) | 81-fold |
| 2 | 9-fold |
| 2.8 (haemoglobin) | about 4.8-fold |
| 4 | 3-fold |`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `$$\\theta = \\frac{c^n}{c^n + K^n}, \\qquad \\frac{c_{90}}{c_{10}} = 81^{1/n}$$

The Hill coefficient can never exceed the number of sites; it reaches that limit only if partly filled states never
occur. Real proteins fall short, so $n$ is a measure of steepness, not a count of sites.`,
    },
    { kind: 'sim', sim: 'binding-curve', caption: 'Raise the Hill coefficient from 1 to 4 and watch the marked 10-90% span shrink from 81-fold to 3-fold while the midpoint stays at K.' },
    {
      kind: 'text',
      md: `**Haemoglobin, the classic.** Oxygen levels in blood are given as a **partial pressure**, the part of the gas
pressure due to oxygen alone, in **mmHg** (millimetres of mercury, the old barometer unit; the whole atmosphere at sea
level presses at about 760 mmHg). Haemoglobin carries four haem groups, so four oxygen sites, and its curve has
$n \\approx 2.8$ with half saturation at a partial pressure ($P_{50}$) of about 26.6 mmHg. Blood leaving the lungs
(in the arteries) is at about 75-100 mmHg of oxygen; blood returning in the veins is at about 30-40 mmHg. Compare it with an imaginary
non-cooperative carrier with the same $P_{50}$:

| Oxygen (mmHg) | Haemoglobin ($n = 2.8$) | Same $P_{50}$, $n = 1$ |
|---|---|---|
| 100 (lungs) | 98% | 79% |
| 40 (resting tissue) | 76% | 60% |
| 30 | 58% | 53% |
| 20 | 31% | 43% |`,
    },
    {
      kind: 'text',
      md: `Two things follow. In the lungs haemoglobin fills almost completely, where the gentle curve would leave a fifth
of its capacity empty. And the steepest part of haemoglobin's curve lies just where tissues sit: if a working tissue
pulls its oxygen down from 40 to 20 mmHg, haemoglobin releases another 45% of its load, against 17% for the gentle
curve. Delivery rises automatically with demand.

Myoglobin, the single-site oxygen store in muscle, binds
non-cooperatively and more tightly than haemoglobin, so inside muscle it can pull oxygen off haemoglobin and hold it
in reserve.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `$n = 2.8$ does not mean haemoglobin has 2.8 sites, or that 2.8 oxygens bind at once. It has four sites and
binds oxygen one at a time; the coefficient says how strongly each binding raises the affinity of the rest. A Hill
coefficient below 1 means the opposite, **negative cooperativity**: each ligand makes the next harder to bind.`,
    },
    {
      kind: 'text',
      md: `The Hill equation describes the switch; it does not say how one site influences another a few nanometres away.
The next topic, allostery, answers that with shape changes. Level 4 reuses the Hill curve to describe how strongly
a gene is switched on by its regulators, and builds even sharper switches from **enzyme cascades** (chains of enzymes,
each switching on the next).`,
    },
  ],
  worked: {
    problem: `Using a Hill curve with $n = 2.8$ and $P_{50} = 26.6$ mmHg, what fraction of its oxygen does haemoglobin
release between the lungs (100 mmHg) and resting tissue (40 mmHg)? Compare a non-cooperative carrier with the same
$P_{50}$.`,
    steps: [
      'Write $\\theta = 1/(1 + (P_{50}/p)^n)$, which is the Hill equation divided through by $p^n$.',
      'Lungs: $(26.6/100)^{2.8} = 0.266^{2.8} \\approx 0.0245$, so $\\theta = 1/1.0245 \\approx 0.976$.',
      'Tissue: $(26.6/40)^{2.8} = 0.665^{2.8} \\approx 0.319$, so $\\theta = 1/1.319 \\approx 0.758$.',
      'Released: $0.976 - 0.758 = 0.218$, about 22% of capacity.',
      'Non-cooperative: $100/126.6 = 0.790$ and $40/66.6 = 0.601$, a difference of 0.189, about 19%.',
    ],
    answer: `About 22% against 19% at rest: similar. The difference appears under load. Haemoglobin starts fuller (98%
against 79%) and, because its curve is steepest between 20 and 40 mmHg, releases far more as tissue oxygen falls.`,
  },
  problems: [
    {
      id: 'span',
      make(rng) {
        const n = rng.pick([0.7, 1.5, 2, 2.8, 3.5, 4])
        const span = 81 ** (1 / n)
        return {
          kind: 'numeric',
          prompt: `A binding curve follows the Hill equation with $n = ${n}$. By what factor must the ligand concentration rise
to take occupancy from 10% to 90%?`,
          answer: span,
          unit: '×',
          solution: `$c_{90}/c_{10} = 81^{1/n} = 81^{1/${n}} \\approx$ ${num(span)}.${n < 1 ? ' With $n < 1$ (negative cooperativity) the switch is even softer than simple binding.' : ''}`,
          hint: 'From $\\theta = c^n/(c^n+K^n)$: $(c/K)^n = \\theta/(1-\\theta)$.',
        }
      },
    },
    {
      id: 'hill-occupancy',
      make(rng) {
        // Keep to the informative middle of the curve (between 2% and 98% filled).
        let n: number, K: number, c: number, theta: number
        do {
          n = rng.pick([1, 2, 3, 4])
          K = rng.pick([1, 5, 10, 50])
          c = rng.pick([0.5, 2, 3, 8, 20, 40, 100])
          theta = hill(c, K, n)
        } while (theta < 0.02 || theta > 0.98)
        return {
          kind: 'numeric',
          prompt: `A protein's occupancy follows $\\theta = c^n/(c^n + K^n)$ with $n = ${n}$ and $K = ${K}$ µM. What percentage of
sites is filled at $c = ${c}$ µM?`,
          answer: 100 * theta,
          unit: '%',
          solution: `$(c/K)^n = (${c}/${K})^{${n}} = ${fmt((c / K) ** n)}$. $\\theta = ${fmt((c / K) ** n)}/(1 + ${fmt((c / K) ** n)}) \\approx$ ${num(100 * theta)}%.`,
        }
      },
    },
    {
      id: 'haemoglobin-release',
      make(rng) {
        const pTissue = rng.pick([20, 25, 30, 35, 40])
        const pLung = rng.pick([80, 90, 100])
        const sL = hill(pLung, HB_P50, HB_N)
        const sT = hill(pTissue, HB_P50, HB_N)
        const released = 100 * (sL - sT)
        return {
          kind: 'numeric',
          prompt: `Model haemoglobin with a Hill curve, $n = 2.8$ and $P_{50} = 26.6$ mmHg. Blood leaves the lungs at ${pLung} mmHg
of oxygen and reaches a tissue at ${pTissue} mmHg. What percentage of haemoglobin's oxygen capacity is released?`,
          answer: released,
          unit: '%',
          solution: `$\\theta = 1/(1 + (26.6/p)^{2.8})$. At ${pLung} mmHg: ${num(100 * sL)}%. At ${pTissue} mmHg: ${num(100 * sT)}%.
Released: ${num(released)}% of capacity.`,
          tolerance: 0.05,
        }
      },
    },
    {
      id: 'n-from-span',
      make(rng) {
        const span = rng.pick([3, 5, 9, 20, 40])
        const n = Math.log(81) / Math.log(span)
        return {
          kind: 'numeric',
          prompt: `An experiment finds that a receptor goes from 10% to 90% occupied when the ligand rises ${span}-fold. What
Hill coefficient does that imply?`,
          answer: n,
          solution: `$81^{1/n} = ${span}$, so $n = \\ln 81/\\ln ${span} = ${fmt(Math.log(81))}/${fmt(Math.log(span))} \\approx$ ${num(n)}.`,
        }
      },
    },
    {
      id: 'two-site',
      make(rng) {
        const omega = rng.pick([1, 10, 100, 1000])
        const x = rng.pick([0.05, 0.1, 0.3, 1])
        const theta = (x + omega * x * x) / (1 + 2 * x + omega * x * x)
        return {
          kind: 'numeric',
          prompt: `A protein has two identical sites. With $x = c/K_d = ${x}$ and an interaction factor $\\omega = ${omega}$ for the
doubly bound state, what fraction of sites is filled? Use $\\theta = (x + \\omega x^2)/(1 + 2x + \\omega x^2)$.`,
          answer: theta,
          solution: `$\\omega x^2 = ${omega} \\times ${fmt(x * x)} = ${fmt(omega * x * x)}$. $\\theta = (${x} + ${fmt(omega * x * x)})/(1 + ${fmt(2 * x)} + ${fmt(omega * x * x)}) \\approx$ ${num(theta)}.
For comparison, independent sites ($\\omega = 1$) would give $x/(1+x) = ${fmt(x / (1 + x))}$.`,
        }
      },
    },
    {
      id: 'hill-plot',
      make(rng) {
        const n = rng.pick([1, 1.5, 2, 2.5, 3])
        const K = 10
        const c1 = rng.pick([4, 5, 6])
        const c2 = rng.pick([15, 20, 25])
        const t1 = Number(hill(c1, K, n).toFixed(3))
        const t2 = Number(hill(c2, K, n).toFixed(3))
        const slope = (Math.log(t2 / (1 - t2)) - Math.log(t1 / (1 - t1))) / (Math.log(c2) - Math.log(c1))
        return {
          kind: 'numeric',
          prompt: `Binding measurements give occupancy ${t1} at ${c1} µM and ${t2} at ${c2} µM. Assuming a Hill curve, estimate the
Hill coefficient from the slope of $\\ln[\\theta/(1-\\theta)]$ against $\\ln c$.`,
          answer: slope,
          solution: `$\\ln[\\theta/(1-\\theta)]$: ${num(Math.log(t1 / (1 - t1)))} at ${c1} µM and ${num(Math.log(t2 / (1 - t2)))} at ${c2} µM.
$\\ln c$: ${num(Math.log(c1))} and ${num(Math.log(c2))}. Slope $\\approx$ ${num(slope)}.`,
          hint: 'The Hill plot is a straight line of slope $n$.',
        }
      },
    },
    {
      id: 'hill-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'Haemoglobin has four oxygen sites but a Hill coefficient of about 2.8. What does that tell you?',
          options: [
            'Binding is strongly cooperative, but partly filled molecules still occur, so the curve is less steep than the four-site limit.',
            'Only 2.8 of the four sites can hold oxygen at any one time.',
            'Oxygen binds in groups of about three molecules simultaneously.',
            'One of the four sites binds oxygen non-cooperatively and lowers the average from 4 to 2.8.',
          ],
          correct: 0,
          solution: `The Hill coefficient measures steepness. It equals the number of sites only if intermediate states never
occur; haemoglobin's partly oxygenated forms are rare but real, so $n$ falls between 1 and 4.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'BioNumbers BNID 103169: Hill coefficient for oxygen affinity to haemoglobin',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=103169',
      detail: 'n = 2.8 (Milo et al., PNAS 2007, Supplementary Table 2).',
    },
    {
      title: 'Wikipedia: Oxygen-haemoglobin dissociation curve',
      url: 'https://en.wikipedia.org/wiki/Oxygen%E2%80%93hemoglobin_dissociation_curve',
      detail: 'P50 typically about 26.6 mmHg (3.5 kPa); curve relatively flat above about 60 mmHg.',
    },
    {
      title: 'Wikipedia: Blood gas tension',
      url: 'https://en.wikipedia.org/wiki/Blood_gas_tension',
      detail: 'Arterial PO₂ 75-100 mmHg; venous PO₂ 30-40 mmHg at sea level.',
    },
    {
      title: 'Wikipedia: Hill equation (biochemistry)',
      url: 'https://en.wikipedia.org/wiki/Hill_equation_(biochemistry)',
      detail: 'Formulated by A. V. Hill in 1910 for haemoglobin; the Hill coefficient is not a reliable count of binding sites; negative cooperativity when n < 1.',
    },
    {
      title: 'Wikipedia: Hemoglobin',
      url: 'https://en.wikipedia.org/wiki/Hemoglobin',
      detail: 'Four subunits, each with one haem; binds up to four O₂; cooperative, S-shaped binding; myoglobin is a non-cooperative monomer used for storage.',
    },
    {
      title: 'Wikipedia: Myoglobin',
      url: 'https://en.wikipedia.org/wiki/Myoglobin',
      detail: 'Higher oxygen affinity than haemoglobin; no cooperative binding.',
    },
    {
      title: 'Wikipedia: Millimetre of mercury',
      url: 'https://en.wikipedia.org/wiki/Millimetre_of_mercury',
      detail: 'Originally the pressure of a 1 mm column of mercury, now 133.322 Pa; 1 standard atmosphere ≈ 760 mmHg.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 7, Two-state systems: from ion channels to cooperative binding' },
  ],
}
