import { fmt, num } from '../answers'
import type { Topic } from '../types'

export const exponentials: Topic = {
  id: 'l0-exponentials',
  level: 0,
  unit: 'scale',
  title: 'Exponentials and logarithms: doubling, half-life and log plots',
  summary: 'Anything that grows or decays in proportion to itself is exponential; logs turn it into a straight line.',
  prereqs: [],
  minutes: 18,
  why: `Bacteria double, drugs and proteins decay, signals amplify: whenever a rate is proportional to the amount
present, the result is an exponential. A quick way to recognise it is to ask whether equal time steps add the same amount or multiply by the same factor.`,
  body: [
    {
      kind: 'text',
      md: `**Try this before the formulas.** Start with 5. Adding 5 each hour gives 5, 10, 15, 20. Doubling each hour gives 5, 10, 20, 40. In the second list, 40 divided by 5 is 8. How many doublings made that factor of 8? Count the jumps, starting at zero. Three jumps means $2^3=8$. A logarithm asks the question backwards: $\\log_2 8=3$. If your calculator has only a natural log key, use $\\ln(8)/\\ln(2)$. Check yourself by halving 40 three times.

Start with growth. A bacterium divides into two, each of those into two, and so on. If the **doubling
time** is $T_d$, then after time $t$ the population is

$$N(t) = N_0 \\, 2^{t/T_d}$$

*E. coli*, the gut bacterium biology uses as its standard cell, can divide about every 20 minutes in ideal
conditions. Ten hours is 30 doublings, and
$2^{30} \\approx 1.07 \\times 10^9$: one cell becomes a billion overnight. A handy fact: $2^{10} = 1024 \\approx 10^3$,
so every ten doublings is roughly a factor of a thousand.`,
    },
    {
      kind: 'text',
      md: `The same curve appears whenever the rate of change is proportional to the amount present:

$$\\frac{dN}{dt} = rN \\quad \\Longrightarrow \\quad N(t) = N_0 \\, e^{rt}$$

Here $e \\approx 2.718$ is the number whose exponential is its own derivative, $\\tfrac{d}{dt}e^{rt} = r\\,e^{rt}$,
which is exactly what the equation on the left asks for. The **rate constant** $r$ has units of 1/time. Doubling
time and rate constant are two descriptions of one curve: set $e^{rT_d} = 2$ to get

$$T_d = \\frac{\\ln 2}{r} \\approx \\frac{0.693}{r}$$`,
    },
    {
      kind: 'text',
      md: `**Decay** is the same thing with a minus sign. If each molecule has the same chance per unit time of being
destroyed, $dN/dt = -kN$, so $N(t) = N_0 e^{-kt}$, and the **half-life** is $T_{1/2} = \\ln 2 / k$. After one
half-life 50% remains, after two 25%, after three 12.5%, after ten about 0.1%.

Drugs in the body decay this way as the liver and kidneys remove them, and so do molecules inside cells, which
are constantly broken down and replaced. The table mixes both. An **mRNA** (messenger RNA) is the short-lived working
copy of a gene that a ribosome reads to build a protein; **histones** are the proteins that DNA winds around, like
thread on spools.

| What decays | Half-life |
|---|---|
| Noradrenaline (norepinephrine), a hormone and nerve signal, in the body | about 2 minutes |
| A typical mRNA in *E. coli* | about 3.5 minutes (the measured mean *lifetime* is about 5 min, most 3-8 min; a half-life is 0.69 of a lifetime) |
| Morphine (a painkiller) in the body | 1.5-4.5 hours |
| Average protein in human lung-cancer cells grown in the lab (the H1299 cell line) | about 7 hours, overall removal |
| Diazepam (Valium, a sedative) in the body | 20-50 hours |
| Histone proteins in mouse | about 200 days |

The spread runs from minutes to months, and the half-life is what you need to know about each one.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Growth and decay are one law, $N = N_0 e^{\\pm rt}$, and the time for a factor of 2 is $\\ln 2 / r$.
Ten half-lives shrink anything about a thousandfold.`,
    },
    {
      kind: 'text',
      md: `**Logarithms** undo exponentials. The natural log, $\\ln$, undoes $e^x$; the common log, $\\log_{10}$, undoes
$10^x$. They differ only by a constant factor:

$$\\ln x = \\ln 10 \\cdot \\log_{10} x \\approx 2.303 \\, \\log_{10} x$$

Three numbers carry most calculations: $\\ln 2 = 0.693$, $\\ln 10 = 2.303$ and $\\log_{10} 2 = 0.301$. The last
says a doubling is 0.3 of a power of ten, so a factor of 10 takes $1/0.301 \\approx 3.3$ doublings.`,
    },
    {
      kind: 'text',
      md: `**Reading log plots.** Plot $\\log N$ against time and an exponential becomes a straight line, because
$\\ln N = \\ln N_0 + rt$. The slope is the rate. On a base-10 axis the slope is in decades per unit time and equals
$r / 2.303$; a line that drops one decade in 3 hours has $k = 2.303/3 = 0.77$ per hour and a half-life of
$3 \\times 0.301 = 0.9$ hours. A curve that bends on such a plot is telling you the rate itself is changing.

A **log-log plot** (both axes logarithmic) does a different job: it straightens power laws. Volume against
diameter gives a line of slope 3, the cube from the previous lesson.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**This is discounting.** A cash flow discounted at a continuously compounded rate $r$ has present value
$CF \\cdot e^{-rt}$, exactly the decay law. Its "half-life" is $\\ln 2 / r$: at 7% a year, about 9.9 years, which is
the rule of 70 ($100 \\ln 2 \\approx 69$). A protein removed at 10% per hour is discounted the same way, with a
half-life of 6.9 hours. Annual compounding, $(1+r)^t = e^{t \\ln(1+r)}$, is the discrete cousin, like counting
bacterial generations instead of minutes.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Mixing up $\\ln$ and $\\log_{10}$ is the commonest error in this whole area, and it is always a factor of
2.303. Check which one your calculator's "log" button means, and remember $T_{1/2} = \\ln 2/k$, not $\\log_{10} 2/k$.`,
    },
  ],
  worked: {
    problem: `A culture of *E. coli* starts at $10^6$ cells per mL and doubles every 30 minutes. How long until it
reaches $10^9$ cells per mL, assuming growth stays exponential?`,
    steps: [
      'The fold increase needed is $10^9 / 10^6 = 1000$.',
      'Number of doublings: $\\log_2 1000 = \\log_{10} 1000 / \\log_{10} 2 = 3 / 0.301 \\approx 9.97$. (Check: $2^{10} = 1024$.)',
      'Time: $9.97 \\times 30$ min $\\approx 299$ min.',
    ],
    answer: `About 300 minutes, or 5 hours. Real cultures slow down as they get dense, so exponential growth is the
early phase of a curve that eventually flattens.`,
  },
  problems: [
    {
      id: 'grow-forward',
      make(rng) {
        const n0 = rng.pick([1, 10, 100, 1000])
        const td = rng.pick([20, 30, 60])
        const hours = rng.pick([2, 3, 4, 6, 8])
        const doublings = (hours * 60) / td
        const n = n0 * 2 ** doublings
        return {
          kind: 'numeric',
          prompt: `A population of ${n0} bacteria doubles every ${td} minutes. Assuming unchecked exponential growth,
how many cells are there after ${hours} hours?`,
          answer: n,
          unit: 'cells',
          solution: `${hours} h = ${hours * 60} min = ${num(doublings)} doublings. $N = ${n0} \\times 2^{${fmt(doublings)}} \\approx$ ${num(n)}.`,
        }
      },
    },
    {
      id: 'time-to-target',
      make(rng) {
        const exponent = rng.pick([3, 6, 9])
        const td = rng.pick([20, 30, 45, 60])
        const hours = ((exponent / Math.log10(2)) * td) / 60
        return {
          kind: 'numeric',
          prompt: `Cells doubling every ${td} minutes must increase $10^{${exponent}}$-fold. How many hours does that take?`,
          answer: hours,
          unit: 'h',
          solution: `Doublings: $\\log_2 10^{${exponent}} = ${exponent} / 0.301 \\approx$ ${num(exponent / Math.log10(2))}. Time:
× ${td} min ÷ 60 ≈ ${num(hours)} h.`,
          hint: 'A factor of 10 is about 3.32 doublings.',
        }
      },
    },
    {
      id: 'drug-remaining',
      make(rng) {
        const half = rng.pick([2, 3, 4, 20, 30, 50])
        const t = rng.pick([1, 2, 3, 5]) * (half < 10 ? 4 : 24)
        const pct = 100 * 0.5 ** (t / half)
        return {
          kind: 'numeric',
          prompt: `A drug is cleared with first-order kinetics (a fixed fraction removed per unit time, so it decays
exponentially) and a half-life of ${half} hours. What percentage of the dose remains ${t} hours after it was given?`,
          answer: pct,
          unit: '%',
          solution: `$100\\% \\times (1/2)^{${t}/${half}} = 100\\% \\times 0.5^{${fmt(t / half)}} \\approx$ ${num(pct)}%.`,
        }
      },
    },
    {
      id: 'rate-from-half-life',
      make(rng) {
        const half = rng.pick([5, 10, 20, 40, 90])
        const k = Math.LN2 / half
        return {
          kind: 'numeric',
          prompt: `An mRNA has a half-life of ${half} minutes. What is its decay rate constant $k$, in per minute?`,
          answer: k,
          unit: '1/min',
          solution: `$k = \\ln 2 / T_{1/2} = 0.693 / ${half} \\approx$ ${num(k)} per minute.`,
        }
      },
    },
    {
      id: 'semilog-read',
      make(rng) {
        const hours = rng.pick([1, 2, 5, 10, 24])
        const half = hours * Math.log10(2)
        return {
          kind: 'numeric',
          prompt: `On a plot with a base-10 logarithmic vertical axis, a protein's level falls as a straight line, dropping
by exactly one decade (a factor of 10) every ${hours} hours. What is its half-life in hours?`,
          answer: half,
          unit: 'h',
          solution: `One decade takes ${hours} h, and a halving is $\\log_{10} 2 = 0.301$ of a decade, so
$T_{1/2} = 0.301 \\times ${hours} \\approx$ ${num(half)} h.`,
          hint: 'What fraction of a decade is a factor of 2?',
        }
      },
    },
    {
      id: 'discount-half-life',
      make(rng) {
        const ratePct = rng.pick([3, 5, 7, 8, 10, 12])
        const years = Math.LN2 / (ratePct / 100)
        return {
          kind: 'numeric',
          prompt: `A cash flow is discounted continuously at ${ratePct}% per year, so its present value is
$CF \\cdot e^{-rt}$. After how many years of delay is its present value halved?`,
          answer: years,
          unit: 'years',
          solution: `Set $e^{-rt} = 1/2$: $t = \\ln 2 / r = 0.693 / ${ratePct / 100} \\approx$ ${num(years)} years. The same formula gives a
protein's half-life from its removal rate.`,
        }
      },
    },
    {
      id: 'ln-vs-log',
      make() {
        return {
          kind: 'choice',
          prompt: 'A student computes the half-life of a protein with $k = 0.2$ per hour as $\\log_{10} 2 / 0.2 = 1.5$ hours. What went wrong?',
          options: [
            'The half-life uses the natural log: $\\ln 2 / 0.2 = 3.5$ hours, 2.303 times longer.',
            'Nothing: base-10 and natural logs give the same half-life.',
            'The rate should be multiplied, not divided: $0.2 \\times \\ln 2 = 0.14$ hours.',
            'The half-life is $1/k = 5$ hours, with no logarithm at all.',
          ],
          correct: 0,
          solution: 'From $e^{-kT} = 1/2$, $T = \\ln 2 / k = 0.693/0.2 = 3.47$ h. Using $\\log_{10}$ undercounts by the factor $\\ln 10 = 2.303$. ($1/k$ is the mean lifetime, a different quantity.)',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How long does it take cells to copy their genomes?"',
      url: 'https://book.bionumbers.org/how-long-does-it-take-cells-to-copy-their-genomes/',
      detail: 'E. coli minimal division time ≈ 20 minutes under ideal conditions (BNID 103514).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do RNAs and proteins degrade?"',
      url: 'https://book.bionumbers.org/how-fast-do-rnas-and-proteins-degrade/',
      detail: 'E. coli mRNA lifetimes mostly 3-8 min, mean ≈ 5 min (half-life = ln 2 × lifetime ≈ 3.5 min); H1299 overall protein removal ≈ 0.1/h, half-life ≈ 7 h; mouse histones ≈ 200 days; T½ = ln 2/α; E. coli cell cycle ≈ 30 min in fast growth.',
    },
    {
      title: 'Wikipedia: Biological half-life',
      url: 'https://en.wikipedia.org/wiki/Biological_half-life',
      detail: 'Norepinephrine ≈ 2 min; morphine 1.5-4.5 h; diazepam 20-50 h; 50%, 25%, 12.5% remaining after 1, 2, 3 half-lives.',
    },
    {
      title: 'Cellosaurus: NCI-H1299 (CVCL_0060)',
      url: 'https://www.cellosaurus.org/CVCL_0060',
      detail: 'Human cell line from a lung large cell carcinoma (non-small cell lung cancer).',
    },
  ],
}
