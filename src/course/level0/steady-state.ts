import { fmt, num } from '../answers'
import type { Topic } from '../types'

export const steadyState: Topic = {
  id: 'l0-steady-state',
  level: 0,
  unit: 'scale',
  title: 'Rates and steady state: making, removing, and the level in between',
  summary: 'Constant production against proportional removal settles at production ÷ removal rate, with a response time set by removal alone.',
  prereqs: ['l0-exponentials', 'l0-counting'],
  minutes: 18,
  why: `Almost every molecule in a cell is being made and removed at the same time. Its level is not fixed by how
much was made but by the balance of two rates, and how quickly that level can change is set by just one of them.
This single equation underlies gene regulation, drug dosing and signalling, and Level 4 builds circuits out of it.`,
  body: [
    {
      kind: 'text',
      md: `Picture a bathtub with the tap running at a fixed rate and a drain that empties faster the fuller the tub
is. The level rises until outflow matches inflow, then stays there. Molecules in a cell behave the same way. A
protein is made at a constant rate $k_{make}$ (molecules per unit time) while its gene is switched on (being
copied), and each copy has the same chance per unit time, $k_{decay}$, of being broken down or otherwise removed:

$$\\frac{dN}{dt} = k_{make} - k_{decay} \\, N$$

The first term does not depend on $N$; the second grows with it. That asymmetry is what produces a stable level.`,
    },
    {
      kind: 'text',
      md: `**Steady state** is where the level stops changing, $dN/dt = 0$:

$$N_{ss} = \\frac{k_{make}}{k_{decay}}$$

Since $1/k_{decay} = \\tau$ is the average lifetime of one molecule, this also reads $N_{ss} = k_{make} \\times \\tau$:
**stock equals flow times residence time.** It is the same identity as inventory equals throughput times days
held, and it works for proteins, for drugs given by infusion and for a warehouse.`,
    },
    {
      kind: 'text',
      md: `**How fast is steady state reached?** Measure the distance from it, $x = N - N_{ss}$. Substituting gives
$dx/dt = -k_{decay}\\,x$, which is pure exponential decay. So the gap closes exponentially, and starting from zero,

$$N(t) = N_{ss}\\left(1 - e^{-k_{decay} t}\\right)$$

| Time | Fraction of steady state |
|---|---|
| $\\tau = 1/k_{decay}$ | 63% |
| one half-life, $\\ln 2/k_{decay}$ | 50% |
| $2.3\\,\\tau$ | 90% |
| $4.6\\,\\tau$ | 99% |`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The **level** depends on both rates, but the **response time** depends only on removal. Making a protein
twice as fast doubles its steady level and does not get it there one minute sooner. To respond quickly, a cell must
destroy molecules quickly.`,
    },
    {
      kind: 'text',
      md: `**Dilution counts as removal.** A growing cell doubles its volume every cell cycle (the time from one
division to the next), so even a protein that is
never destroyed has its concentration halved each generation. Growth at doubling time $T_d$ dilutes at rate
$\\mu = \\ln 2 / T_d$, and the two removal routes add:

$$k_{removal} = k_{degradation} + \\mu$$

| Case | Degradation | Dilution | Response time $\\tau$ |
|---|---|---|---|
| mRNA in *E. coli* (mean lifetime about 5 min, 30 min cycle) | 0.2 /min | 0.023 /min | about 4.5 min |
| Stable protein in *E. coli* (30 min cycle) | about 0 | 0.023 /min | about 43 min |
| Average protein in a human cell line | overall removal about 0.1 /h | | about 10 h |

In fast-growing bacteria most proteins are not actively degraded, so dilution sets their lifetime and their
levels can change only about as fast as the cells divide. Human cells divide much more slowly (a cell cycle of
a day or more, about 3000 minutes in the Cell Biology by the Numbers estimate), so active degradation does more of the work.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A common mistake is to think that switching a gene off makes its protein disappear. In a bacterium, a stable
protein that stops being made simply halves each generation: after three divisions one-eighth is still there.
Shutting off production stops the inflow; only removal empties the tub.`,
    },
  ],
  worked: {
    problem: `Suppose a human cell makes a particular protein at 100 molecules per minute and removes it at
$k_{decay} = 0.1$ per hour (degradation and dilution together). What is the steady-state copy number, and how long
after the gene switches on does the protein reach 90% of it?`,
    steps: [
      'Put the rates in the same time unit: 100 per minute $= 6000$ per hour.',
      'Steady state: $N_{ss} = k_{make}/k_{decay} = 6000 / 0.1 = 60{,}000$ copies.',
      'Approach: $1 - e^{-k t} = 0.9$ gives $e^{-kt} = 0.1$, so $t = \\ln 10 / k = 2.303 / 0.1 = 23$ hours.',
    ],
    answer: `60,000 copies, reached to 90% after about 23 hours. Nearly a day to settle, entirely because each copy
lasts about 10 hours on average. A stronger promoter (the stretch of DNA in front of a gene that sets how often the
gene is copied) would raise the level but not shorten that wait.`,
  },
  problems: [
    {
      id: 'steady-level',
      make(rng) {
        const make = rng.pick([0.5, 1, 2, 5, 10])
        const half = rng.pick([2, 5, 10, 20])
        const k = Math.LN2 / half
        const nss = make / k
        return {
          kind: 'numeric',
          prompt: `An mRNA is transcribed (copied from its gene) at ${make} molecules per minute and decays with a half-life of ${half} minutes.
What is its steady-state copy number? Ignore dilution.`,
          answer: nss,
          unit: 'molecules',
          solution: `$k_{decay} = \\ln 2 / ${half} = ${fmt(k)}$ per min. $N_{ss} = ${make} / ${fmt(k)} \\approx$ ${num(nss)}.`,
          hint: 'Turn the half-life into a rate constant first.',
        }
      },
    },
    {
      id: 'time-to-fraction',
      make(rng) {
        const fraction = rng.pick([0.5, 0.75, 0.9, 0.95, 0.99])
        const k = rng.pick([0.05, 0.1, 0.2, 0.5])
        const t = -Math.log(1 - fraction) / k
        return {
          kind: 'numeric',
          prompt: `A protein starts at zero and is removed at $k_{decay} = ${k}$ per hour. How many hours until it reaches
${Math.round(fraction * 100)}% of its steady-state level?`,
          answer: t,
          unit: 'h',
          solution: `$1 - e^{-kt} = ${fraction}$, so $t = -\\ln(1 - ${fraction}) / ${k} = ${fmt(-Math.log(1 - fraction))} / ${k} \\approx$ ${num(t)} h.`,
        }
      },
    },
    {
      id: 'dilution-only',
      make(rng) {
        const make = rng.pick([1, 5, 10, 50])
        const td = rng.pick([20, 30, 60, 90])
        const nss = (make * td) / Math.LN2
        return {
          kind: 'numeric',
          prompt: `A bacterium makes a stable (never degraded) protein at ${make} molecules per minute and divides every
${td} minutes. Treating dilution as the only removal, what is the steady-state number of copies per average cell?`,
          answer: nss,
          unit: 'molecules',
          solution: `Dilution rate $\\mu = \\ln 2 / ${td} = ${fmt(Math.LN2 / td)}$ per min. $N_{ss} = ${make} / \\mu = ${make} \\times ${td} / 0.693 \\approx$ ${num(nss)}.`,
        }
      },
    },
    {
      id: 'effective-half-life',
      make(rng) {
        const degHalf = rng.pick([20, 30, 60, 120])
        const td = rng.pick([20, 30, 60])
        const eff = 1 / (1 / degHalf + 1 / td)
        return {
          kind: 'numeric',
          prompt: `A protein in a growing bacterium is degraded with a half-life of ${degHalf} minutes, and the cells double
every ${td} minutes. What is its effective half-life, counting dilution, in minutes?`,
          answer: eff,
          unit: 'min',
          solution: `Rates add: $\\ln 2/T_{eff} = \\ln 2/${degHalf} + \\ln 2/${td}$, so $1/T_{eff} = 1/${degHalf} + 1/${td}$ and
$T_{eff} \\approx$ ${num(eff)} min.`,
          hint: 'Removal rates add, so reciprocal half-lives add.',
        }
      },
    },
    {
      id: 'shut-off',
      make(rng) {
        const nss = rng.pick([500, 2000, 10000, 60000])
        const half = rng.pick([1, 2, 7, 10])
        const t = rng.pick([1, 3, 5, 12, 24])
        const left = nss * 0.5 ** (t / half)
        return {
          kind: 'numeric',
          prompt: `A protein sits at its steady state of ${nss} copies, with an overall half-life of ${half} h. Its gene is
switched off completely. How many copies remain ${t} h later?`,
          answer: left,
          unit: 'molecules',
          solution: `With no production, $N = ${nss} \\times (1/2)^{${t}/${half}} \\approx$ ${num(left)}.`,
        }
      },
    },
    {
      id: 'double-production',
      make() {
        return {
          kind: 'choice',
          prompt: 'A cell doubles the production rate of a protein while its removal rate stays the same. What happens?',
          options: [
            'The steady level doubles, and the time to approach it is unchanged.',
            'The steady level doubles, and it is reached in half the time.',
            'The steady level is unchanged, but it is reached in half the time.',
            'The steady level quadruples, because more protein also means more removal.',
          ],
          correct: 0,
          solution: '$N_{ss} = k_{make}/k_{decay}$ doubles, but the approach follows $e^{-k_{decay} t}$, which does not involve $k_{make}$.',
        }
      },
    },
    {
      id: 'why-slow',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain why a fast-growing bacterium cannot quickly lower the level of a stable protein by switching off its gene, and what it could do instead.',
          modelAnswer: `The response time of a level is set by the removal rate, not the production rate. A stable protein
is removed only by dilution as the cell grows, so after its gene is switched off it only halves each cell cycle. To
lower it quickly the cell must actively degrade it (for example by tagging it for a protease, a protein-cutting
machine) or inactivate it directly.`,
          rubric: [
            'States that response time depends on removal, not production',
            'Identifies dilution by growth as the only removal for a stable protein, halving per division',
            'Proposes active degradation or direct inactivation as the faster route',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do RNAs and proteins degrade?"',
      url: 'https://book.bionumbers.org/how-fast-do-rnas-and-proteins-degrade/',
      detail: 'Removal rate α = α_active + α_dilution and T½ = ln 2/α; E. coli mRNA mean lifetime ≈ 5 min (half-life ≈ 3.5 min); cell cycle in fast growth ≈ 30 min (E. coli), ≈ 3000 min (human); in fast-growing bacteria dilution dominates protein loss; H1299 overall removal ≈ 0.1/h.',
    },
    {
      title: 'BioNumbers BNID 112249: half-life of degradation of most intracellular proteins',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112249',
      detail: 'Most intracellular proteins have a half-life approximating the cell doubling time (Larance et al. 2013).',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'Ch. 2, Transcription networks: response time set by the removal rate' },
  ],
}
