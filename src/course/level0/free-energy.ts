import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** RT at 37 °C as the problems state it, in kJ/mol (exact value 2.5787). */
const RT_SHOWN = 2.58

export const freeEnergy: Topic = {
  id: 'l0-free-energy',
  level: 0,
  unit: 'energy',
  title: 'Free energy: what happens on its own',
  summary: 'ΔG = ΔH − TΔS decides direction; ΔG = ΔG° + RT ln Q shows how concentrations push, and cells live far from equilibrium.',
  prereqs: ['l0-entropy', 'l0-boltzmann'],
  minutes: 20,
  why: `Free energy is the bookkeeping that decides whether a reaction runs forward, runs backward or sits still. It
folds energy and entropy into one number, and it shows that concentrations matter as much as chemistry. It is also
the clearest statement of what being alive means physically: holding reactions far from equilibrium, which is what
ATP, membranes and metabolism are for.`,
  body: [
    {
      kind: 'text',
      md: `Energy alone does not decide what happens on its own. Ice melts at room temperature while absorbing heat;
the salt in an instant cold pack dissolves while making the pack cold. The previous lesson gives the real rule: things happen when they raise the
**total** entropy, of the system and its surroundings together. The trick is to express that using only properties
of the system.`,
    },
    {
      kind: 'text',
      md: `In a cell, temperature and pressure are constant. If a reaction releases heat $-\\Delta H$ to the surroundings
($H$ is the **enthalpy**, the energy with a small pressure-volume correction that is negligible in water), the
surroundings' entropy rises by $-\\Delta H / T$. The total change is

$$\\Delta S_{total} = \\Delta S - \\frac{\\Delta H}{T} = -\\frac{\\Delta H - T\\Delta S}{T}$$

Define the **Gibbs free energy** $G = H - TS$, introduced by Josiah Willard Gibbs in the 1870s. Then
$\\Delta S_{total} = -\\Delta G / T$, and the second law becomes:`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**A process happens on its own only if $\\Delta G < 0$.** At $\\Delta G = 0$ the system is at equilibrium.
$\\Delta G$ is the energy change corrected for what it costs or gains in arrangements, $T\\Delta S$. It tells you
the direction, not the speed: a reaction with very negative $\\Delta G$ can still be slow if a barrier stands in the
way, which is the job of enzymes.`,
    },
    {
      kind: 'text',
      md: `**Concentrations push too.** For a reaction such as $A \\rightarrow B$,

$$\\Delta G = \\Delta G^\\circ + RT \\ln Q, \\qquad Q = \\frac{[B]}{[A]}$$

$\\Delta G^\\circ$ is the **standard free energy change**, the value with everything at 1 M (one mole per litre;
biochemists' version, $\\Delta G^{\\circ\\prime}$, also fixes the acidity at pH 7, neutral, a scale the pH lesson
explains). $Q$ is the **reaction quotient**, products over reactants with
concentrations in M, each raised to its count in the reaction. The $RT \\ln Q$ term is the dilution entropy of the
last lesson: every tenfold change in $Q$ shifts $\\Delta G$ by $RT \\ln 10 = 5.9$ kJ/mol at 37 °C. So a reaction
that is uphill under standard conditions can run downhill if its products are kept scarce.`,
    },
    {
      kind: 'text',
      md: `At equilibrium $\\Delta G = 0$ and $Q$ equals the **equilibrium constant** $K$, so

$$\\Delta G^\\circ = -RT \\ln K, \\qquad K = e^{-\\Delta G^\\circ / RT}, \\qquad \\Delta G = RT \\ln \\frac{Q}{K}$$

The last form is the cleanest: **$\\Delta G$ measures how far, logarithmically, a reaction is from equilibrium.** At
37 °C:

| $\\Delta G^\\circ$ | $K$ |
|---|---|
| +5.9 kJ/mol | 0.1 |
| −5.9 kJ/mol | 10 |
| −11.9 kJ/mol | 100 |
| −30 kJ/mol | about $1.1 \\times 10^5$ |`,
    },
    {
      kind: 'text',
      md: `**ATP shows how far from equilibrium a cell lives.** ATP (adenosine triphosphate) carries a tail of three
phosphate groups. Hydrolysis uses a water molecule to snip off the last one, leaving ADP (adenosine diphosphate) and
a free phosphate, written $P_i$. For ATP → ADP + phosphate,
$\\Delta G^{\\circ\\prime}$ is about −28 to −34 kJ/mol depending on how much magnesium (which binds ATP) is
present; take −30. Then $K \\approx 10^5$ M:
left alone, essentially all ATP would be hydrolysed. Inside a cell the measured $\\Delta G$ is far more negative,
about −47 kJ/mol in growing *E. coli* and up to about −70 kJ/mol in recovering human muscle. With −47 kJ/mol,
$Q/K = e^{-47/2.58} \\approx 10^{-8}$: the cell holds its ATP pool about a hundred-million-fold away from
equilibrium, by regenerating ATP as fast as it is spent.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**ATP hydrolysis: about −30 kJ/mol standard (12 kT), about −47 to −70 kJ/mol in cells (18-27 kT).** The extra
comes mostly from concentrations: cells keep ATP high and ADP and phosphate low.`,
    },
    {
      kind: 'text',
      md: `Free energies of linked reactions add. A step with $\\Delta G = +20$ kJ/mol cannot run alone, but coupled to
ATP hydrolysis at −50 kJ/mol the pair has $\\Delta G = -30$ kJ/mol and goes. That is how cells pay for building
proteins, pumping ions and moving cargo. A cell at equilibrium does nothing at all; Level 3 shows how mitochondria
keep it from getting there.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A positive $\\Delta G^\\circ$ does not mean a reaction cannot happen in a cell. It describes standard
conditions that cells almost never have. What decides direction is $\\Delta G$ under the actual concentrations, and
several steps of glycolysis (the chain of reactions that begins breaking down sugar, Level 3) have positive
$\\Delta G^{\\circ\\prime}$ yet run forward because their products are removed as fast as they form.`,
    },
  ],
  worked: {
    problem: `Take $\\Delta G^{\\circ\\prime} = -30$ kJ/mol for ATP hydrolysis. In a cell where ATP is ten times as
concentrated as ADP (as in the fluid inside liver cells, the cytosol, while they break down sugar fast) and
phosphate is 10 mM (millimolar, 0.01 mol per litre), what is the actual
$\\Delta G$ at 37 °C?`,
    steps: [
      'Reaction quotient: $Q = [ADP][P_i]/[ATP] = (1/10) \\times 0.01 = 10^{-3}$ (in M, since the ratio [ADP]/[ATP] is unitless).',
      '$RT \\ln Q = 2.58 \\times \\ln(10^{-3}) = 2.58 \\times (-6.91) = -17.8$ kJ/mol.',
      '$\\Delta G = -30 - 17.8 \\approx -48$ kJ/mol.',
    ],
    answer: `About −48 kJ/mol, or roughly 18-19 kT: more than half again the standard value, purely because the cell keeps
products scarce. It matches the −47 kJ/mol measured in growing *E. coli*.`,
  },
  problems: [
    {
      id: 'k-from-dg0',
      make(rng) {
        const dg0 = rng.pick([-20, -12, -6, 3, 8, 15])
        const k = Math.exp(-dg0 / RT_SHOWN)
        return {
          kind: 'numeric',
          prompt: `A reaction has $\\Delta G^\\circ = ${dg0}$ kJ/mol. What is its equilibrium constant $K$ at 37 °C ($RT = 2.58$ kJ/mol)?`,
          answer: k,
          solution: `$K = e^{-\\Delta G^\\circ/RT} = e^{${fmt(-dg0 / RT_SHOWN)}} \\approx$ ${num(k)}.`,
        }
      },
    },
    {
      id: 'dg-from-q',
      make(rng) {
        // Skip near-cancelling pairs, where the lesson's 5.9 kJ/mol-per-tenfold shortcut would miss by more than 5%.
        let dg0: number, q: number, dg: number
        do {
          dg0 = rng.pick([-15, -5, 5, 10, 20])
          q = rng.pick([1e-4, 1e-3, 0.01, 0.1, 10, 100])
          dg = dg0 + 2.58 * Math.log(q)
        } while (Math.abs(dg) < 5)
        return {
          kind: 'numeric',
          prompt: `A reaction with $\\Delta G^\\circ = ${dg0}$ kJ/mol runs in a cell where its reaction quotient is $Q = ${fmt(q)}$.
What is $\\Delta G$ at 37 °C ($RT = 2.58$ kJ/mol), in kJ/mol? (Negative means it runs forward.)`,
          answer: dg,
          unit: 'kJ/mol',
          solution: `$\\Delta G = ${dg0} + 2.58 \\ln(${fmt(q)}) = ${dg0} + (${fmt(2.58 * Math.log(q))}) \\approx$ ${num(dg)} kJ/mol.`,
          tolerance: 0.05,
        }
      },
    },
    {
      id: 'dg0-from-k',
      make(rng) {
        const k = rng.pick([0.01, 0.1, 5, 100, 1e4, 1e6])
        const dg0 = -RT_SHOWN * Math.log(k)
        return {
          kind: 'numeric',
          prompt: `Measurements show a reaction's equilibrium constant is $K = ${fmt(k)}$ at 37 °C. What is $\\Delta G^\\circ$ in kJ/mol
($RT = 2.58$ kJ/mol)?`,
          answer: dg0,
          unit: 'kJ/mol',
          solution: `$\\Delta G^\\circ = -RT \\ln K = -2.58 \\times \\ln(${fmt(k)}) \\approx$ ${num(dg0)} kJ/mol.`,
        }
      },
    },
    {
      id: 'atp-in-cell',
      make(rng) {
        const ratio = rng.pick([1, 3, 10, 30])
        const piMM = rng.pick([1, 5, 10, 20])
        const q = (1 / ratio) * (piMM / 1000)
        const dg = -30 + RT_SHOWN * Math.log(q)
        return {
          kind: 'numeric',
          prompt: `ATP hydrolysis has $\\Delta G^{\\circ\\prime} = -30$ kJ/mol. A cell keeps [ATP]/[ADP] $= ${ratio}$ and phosphate at
${piMM} mM. What is the actual $\\Delta G$ at 37 °C ($RT = 2.58$ kJ/mol), in kJ/mol?`,
          answer: dg,
          unit: 'kJ/mol',
          solution: `$Q = [ADP][P_i]/[ATP] = (1/${ratio}) \\times ${piMM / 1000} = ${fmt(q)}$ M. $\\Delta G = -30 + 2.58 \\ln(${fmt(q)}) \\approx$ ${num(dg)} kJ/mol.`,
          hint: 'Phosphate must be in molar: 10 mM is 0.01 M.',
        }
      },
    },
    {
      id: 'melting-temperature',
      make(rng) {
        const dH = rng.pick([200, 300, 400, 500])
        const tm = rng.pick([315, 320, 325, 330, 340])
        const dS = Math.round((dH * 1000) / tm)
        const answer = (dH * 1000) / dS
        return {
          kind: 'numeric',
          prompt: `Suppose unfolding a protein has $\\Delta H = +${dH}$ kJ/mol and $\\Delta S = +${dS}$ J/(mol·K). Above what
temperature, in kelvin, does unfolding become favourable ($\\Delta G = \\Delta H - T\\Delta S < 0$)?`,
          answer,
          unit: 'K',
          solution: `$\\Delta G = 0$ when $T = \\Delta H/\\Delta S = ${dH * 1000} / ${dS} \\approx$ ${num(answer, 4)} K, about ${num(answer - 273.15, 3)} °C. Above that, the entropy term wins.`,
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'distance-from-equilibrium',
      make(rng) {
        const dg = rng.pick([-5, -12, -20, -35, -47, -60])
        const ratio = Math.exp(dg / RT_SHOWN)
        return {
          kind: 'numeric',
          prompt: `A reaction in a cell has $\\Delta G = ${dg}$ kJ/mol at 37 °C. Using $\\Delta G = RT \\ln(Q/K)$ with $RT = 2.58$ kJ/mol,
what is the ratio $Q/K$?`,
          answer: ratio,
          solution: `$Q/K = e^{\\Delta G/RT} = e^{${fmt(dg / RT_SHOWN)}} \\approx$ ${num(ratio)}.`,
          hint: 'Each 5.9 kJ/mol is a factor of 10.',
        }
      },
    },
    {
      id: 'positive-dg0',
      make() {
        return {
          kind: 'choice',
          prompt: 'A step in a metabolic pathway (a chain of enzyme reactions) has $\\Delta G^{\\circ\\prime} = +8$ kJ/mol, yet it runs forward steadily in the cell. How?',
          options: [
            'The next step removes its product quickly, keeping $Q$ so low that $RT \\ln Q$ makes $\\Delta G$ negative.',
            'Enzymes make $\\Delta G$ negative by lowering the energy barrier of the reaction.',
            'Positive $\\Delta G^{\\circ\\prime}$ reactions always run forward; only the sign of $\\Delta H$ matters.',
            'The cell raises its temperature locally until $\\Delta G^{\\circ\\prime}$ changes sign.',
          ],
          correct: 0,
          solution: 'With $Q$ below $e^{-8/2.58} \\approx 0.045$, $\\Delta G < 0$. Enzymes change speed, not $\\Delta G$; standard conditions are not cellular conditions.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'Standard ΔG −28 to −34 kJ/mol depending on Mg²⁺; in vivo ≈ −47 kJ/mol in E. coli on glucose, ≈ −70 kJ/mol in recovering muscle; rat liver cytosolic ATP:ADP ≈ 10:1 under high glycolysis; phosphate taken as ≈ 10 mM where unmeasured.',
    },
    {
      title: 'Wikipedia: Gibbs free energy',
      url: 'https://en.wikipedia.org/wiki/Gibbs_free_energy',
      detail: 'G = H − TS; negative ΔG required for a spontaneous process at constant T and p; ΔG = ΔG° + RT ln Q and ΔG° = −RT ln K; developed by J. W. Gibbs in the 1870s.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 5, Mechanical and chemical equilibrium in the living cell' },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 8, Chemical forces and self-assembly' },
    { title: 'Berg, Tymoczko, Gatto & Stryer, Biochemistry', detail: 'Ch. 16, Glycolysis and gluconeogenesis (steps with positive standard free energy that run forward in cells)' },
  ],
}
