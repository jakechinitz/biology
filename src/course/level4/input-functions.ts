import { fmt, num } from '../answers'
import type { Topic } from '../types'

const act = (x: number, n: number) => x ** n / (1 + x ** n)
const rep = (x: number, n: number) => 1 / (1 + x ** n)
/** "2K_x", or just "K_x" when the multiple is 1. */
const times = (x: number, K: string) => `${x === 1 ? '' : x}${K}`

export const inputFunctions: Topic = {
  id: 'l4-input-functions',
  level: 4,
  unit: 'genes',
  title: 'Input functions: Hill curves and logic gates',
  summary:
    'A promoter turns the activities of its transcription factors into a rate: a Hill curve for one input, AND- or OR-like surfaces for two. Steep curves can be idealised as on/off switches.',
  prereqs: ['l4-gene-regulation', 'l1-cooperativity'],
  minutes: 18,
  why: `To reason about circuits we need a compact description of each gene: given the levels of its regulators, how fast
is it transcribed? That description is the gene's input function. Hill curves give it for one regulator, products and sums
give it for two, and in the limit of steep curves the whole thing becomes Boolean logic, which turns circuit equations
into pieces simple enough to solve by hand. Every circuit topic that follows uses this idealisation.`,
  body: [
    {
      kind: 'text',
      md: `Call the active form of a transcription factor $X^*$ (active meaning in its DNA-binding shape, after any signal
has acted). The **input function** is the promoter's transcription rate as a function of $X^*$. Alon's standard forms are
Hill curves:

$$f_{act}(X^*) = \\beta\\,\\frac{(X^*/K)^n}{1 + (X^*/K)^n}, \\qquad f_{rep}(X^*) = \\beta\\,\\frac{1}{1 + (X^*/K)^n}.$$

- $\\beta$ is the **maximal rate** (fully activated, or fully free of repressor).
- $K$ is the **activation** (or repression) **coefficient**: the concentration of $X^*$ at half-maximal effect. It
  folds together the factor's affinity for its site and how the bound factor acts on the polymerase.
- $n$ is the **Hill coefficient**, set by how many factor molecules must bind together, for example as dimers or
  tetramers or at neighbouring sites that help each other.

Real promoters also have a **basal** (leaky) rate $\\beta_0$ added on. The previous topics gave the $n = 1$ case from
one binding site.`,
    },
    {
      kind: 'text',
      md: `**How steep in practice?** Effective Hill coefficients for transcription are small numbers, not tens.
Take the lac promoter of *E. coli*, which controls the genes for digesting the sugar lactose (the lac operon topic
covers it): a repressor, LacI, keeps it off, and an activator, CAP, turns it up. Its response to IPTG (a lactose mimic
that disables the repressor, a four-subunit tetramer) fits $n \\approx 4$, and its response to cAMP (the small molecule
that switches on CAP, a two-subunit dimer) fits $n \\approx 2$. From the cooperativity topic, going from 10% to 90% of the
response takes an input change of $81^{1/n}$: 81-fold for $n = 1$, 9-fold for $n = 2$, 3-fold for $n = 4$.`,
    },
    { kind: 'sim', sim: 'binding-curve', caption: 'Read occupancy as promoter activity for an activator. Raise the Hill coefficient and the curve approaches a step at K: the logic approximation.' },
    {
      kind: 'text',
      md: `**The logic approximation.** For large $n$ the Hill curve becomes a step: off below $K$, fully on above. Alon
writes this with the step function $\\theta$ (1 if its argument is true, 0 otherwise):

$$f_{act}(X^*) \\approx \\beta\\,\\theta(X^* > K), \\qquad f_{rep}(X^*) \\approx \\beta\\,\\theta(X^* < K).$$

How wrong is this for real coefficients? For an activator with $n = 2$, the curve gives 20% of maximum at $X^* = K/2$ and
80% at $2K$, where the step says 0 and 100%. With $n = 4$ it gives 6% and 94%. The approximation is crude near $K$ and good
away from it, and its value is that it makes each gene either "producing at $\\beta$" or "not producing", so the
circuit equations of the next topics become linear between switching moments and can be solved exactly.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `$$f_{act} = \\beta\\,\\frac{(X^*/K)^n}{1 + (X^*/K)^n} \\;\\xrightarrow{\\;n \\to \\infty\\;}\\; \\beta\\,\\theta(X^* > K)$$

Three numbers describe a one-input promoter: its maximal rate $\\beta$, its threshold $K$, and its steepness $n$. Steep
enough, and it is a switch.`,
    },
    {
      kind: 'text',
      md: `**Two inputs.** Many promoters listen to two factors, $X$ and $Y$. If both are activators that bind independently,
and the polymerase starts only when **both** are bound, the probabilities multiply:

$$f_{AND}(X^*, Y^*) = \\beta\\,p_X\\,p_Y, \\qquad p_X = \\frac{(X^*/K_x)^{n}}{1 + (X^*/K_x)^{n}}, \\; \\text{same for } p_Y.$$

If **either** suffices, the promoter is off only when both are absent:

$$f_{OR}(X^*, Y^*) = \\beta\\,[1 - (1 - p_X)(1 - p_Y)].$$

With an activator $X$ and a repressor $Y$, the AND form becomes $\\beta\\,p_X\\,(1 - p_Y)$: "$X$ AND NOT $Y$". In the logic
approximation each $p$ is 0 or 1 and these become truth tables. A third form, the **SUM** $\\beta_x p_X + \\beta_y p_Y$,
occurs when each factor recruits the polymerase separately and the contributions add.`,
    },
    {
      kind: 'text',
      md: `**What real promoters do.** The lac promoter's two-input surface, mapped over about a hundred combinations of IPTG
and cAMP, has four plateaus in the ratio of roughly 1 : 2 : 4 : 14 rather than the two levels of an AND gate, so it lies
between AND and OR. The binding model that fits it predicts that a few point mutations in the regulatory DNA would push it
towards a pure AND or a pure OR. A survey of 19 *E. coli* sugar-utilisation promoters (each mapped against cAMP and its
sugar) found shapes as varied as their wiring is similar, some even peaking at intermediate input; but most could be
written as a product of two one-input functions, as in the AND form above.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `An input function is a steady-state description: the rate at fixed inputs, after binding has equilibrated. That
is a good approximation because factor binding settles in seconds or less, while the protein it controls changes over tens
of minutes or more (the next topic). It also says nothing about cell-to-cell variation, which the noise topic adds.`,
    },
  ],
  worked: {
    problem: `A promoter needs two activators, $X$ and $Y$, both bound (AND). For $X$: $K_x = 10$ nM, $n = 2$. For $Y$:
$K_y = 50$ nM, $n = 1$. With $X^* = 20$ nM and $Y^* = 50$ nM, what fraction of its maximal rate does the promoter run at?
What would an OR promoter with the same parts give?`,
    steps: [
      '$p_X = (20/10)^2/(1 + (20/10)^2) = 4/5 = 0.8$.',
      '$p_Y = (50/50)/(1 + 50/50) = 0.5$.',
      'AND: $p_X p_Y = 0.8 \\times 0.5 = 0.40$.',
      'OR: $1 - (1 - 0.8)(1 - 0.5) = 1 - 0.2 \\times 0.5 = 0.90$.',
    ],
    answer: `40% of maximum for the AND promoter and 90% for the OR promoter. With $Y$ sitting at its threshold, AND
halves the output while OR barely notices, which is how the two forms differ in practice.`,
  },
  problems: [
    {
      id: 'activator-hill',
      make(rng) {
        const n = rng.pick([1, 2, 3, 4])
        const x = rng.pick([0.25, 0.5, 1.5, 2, 3, 5])
        const f = act(x, n)
        return {
          kind: 'numeric',
          prompt: `An activator's input function is $\\beta (X^*/K)^n/(1 + (X^*/K)^n)$ with $n = ${n}$. At $X^* = ${x}K$, what percentage of
the maximal rate $\\beta$ does the promoter reach?`,
          answer: 100 * f,
          unit: '%',
          solution: `$(X^*/K)^n = ${x}^{${n}} = ${fmt(x ** n)}$, so $f/\\beta = ${fmt(x ** n)}/(1 + ${fmt(x ** n)}) \\approx$ ${num(100 * f)}%.
The logic approximation would say ${x > 1 ? '100' : '0'}%.`,
        }
      },
    },
    {
      id: 'repressor-to-ten',
      make(rng) {
        const n = rng.pick([1, 1.5, 2, 3, 4])
        const K = rng.pick([5, 10, 20, 100])
        const residual = rng.pick([0.1, 0.05, 0.01])
        const X = K * (1 / residual - 1) ** (1 / n)
        return {
          kind: 'numeric',
          prompt: `A repressor acts with input function $\\beta/(1 + (X^*/K)^n)$, $K = ${K}$ nM and $n = ${n}$. What concentration of active
repressor, in nM, brings the promoter down to ${100 * residual}% of its maximal rate?`,
          answer: X,
          unit: 'nM',
          solution: `Need $1 + (X^*/K)^n = ${fmt(1 / residual)}$, so $X^* = K \\times ${fmt(1 / residual - 1)}^{1/${n}} = ${K} \\times ${fmt((1 / residual - 1) ** (1 / n))} \\approx$ ${num(X)} nM.`,
          hint: 'Set $1/(1 + (X^*/K)^n)$ equal to the target fraction and solve for $X^*$.',
        }
      },
    },
    {
      id: 'and-gate',
      make(rng) {
        const nx = rng.pick([1, 2])
        const ny = rng.pick([1, 2, 4])
        const x = rng.pick([0.5, 1, 2, 3])
        const y = rng.pick([0.5, 1, 2, 4])
        const f = act(x, nx) * act(y, ny)
        return {
          kind: 'numeric',
          prompt: `A promoter fires only when activators $X$ and $Y$ are both bound, independently. $X^* = ${times(x, 'K_x')}$ with $n_x = ${nx}$, and
$Y^* = ${times(y, 'K_y')}$ with $n_y = ${ny}$. What fraction of its maximal rate does it reach?`,
          answer: f,
          solution: `$p_X = ${fmt(x ** nx)}/(1 + ${fmt(x ** nx)}) = ${fmt(act(x, nx))}$; $p_Y = ${fmt(y ** ny)}/(1 + ${fmt(y ** ny)}) = ${fmt(act(y, ny))}$.
AND: $p_X p_Y \\approx$ ${num(f)}.`,
        }
      },
    },
    {
      id: 'or-gate',
      make(rng) {
        const px = rng.pick([0.1, 0.2, 0.5, 0.7])
        const py = rng.pick([0.1, 0.3, 0.5, 0.9])
        const f = 1 - (1 - px) * (1 - py)
        return {
          kind: 'numeric',
          prompt: `Two activators can each switch on a promoter by itself (OR logic), binding independently. Activator $X$ occupies its
site ${100 * px}% of the time and $Y$ occupies its site ${100 * py}% of the time. What percentage of the maximal rate does the
promoter reach?`,
          answer: 100 * f,
          unit: '%',
          solution: `Off only when both sites are empty: $(1 - ${px})(1 - ${py}) = ${fmt((1 - px) * (1 - py))}$. On: $1 - ${fmt((1 - px) * (1 - py))} =$ ${num(f)}, that is ${num(100 * f)}%.`,
        }
      },
    },
    {
      id: 'and-not',
      make(rng) {
        const x = rng.pick([2, 3, 5])
        const y = rng.pick([0.2, 0.5, 1, 2])
        const n = rng.pick([1, 2])
        const f = act(x, n) * rep(y, n)
        return {
          kind: 'numeric',
          prompt: `A promoter is switched on by activator $X$ and off by repressor $Y$ ("X AND NOT Y"), modelled as
$\\beta\\,p_X(1 - p_Y)$ with Hill occupancies, both with $n = ${n}$. If $X^* = ${times(x, 'K_x')}$ and $Y^* = ${times(y, 'K_y')}$, what fraction of $\\beta$ is
produced?`,
          answer: f,
          solution: `$p_X = ${fmt(x ** n)}/(1 + ${fmt(x ** n)}) = ${fmt(act(x, n))}$. $1 - p_Y = 1/(1 + ${fmt(y ** n)}) = ${fmt(rep(y, n))}$.
Product $\\approx$ ${num(f)}.`,
        }
      },
    },
    {
      id: 'truth-table',
      make() {
        return {
          kind: 'choice',
          prompt: 'In the logic approximation, a promoter computes "X AND NOT Y", where X is an activator and Y a repressor. When is it on?',
          options: [
            'Only when X is above its threshold and Y is below its threshold.',
            'Whenever X is above its threshold, whatever Y does.',
            'Whenever either X is above its threshold or Y is below its threshold.',
            'Only when both X and Y are above their thresholds.',
          ],
          correct: 0,
          solution: '$\\theta(X^* > K_x)\\,\\theta(Y^* < K_y)$ is 1 only when both conditions hold. The lac operon is the classic case, with CAP-cAMP as X and the active repressor as Y.',
        }
      },
    },
    {
      id: 'real-promoters',
      make() {
        return {
          kind: 'choice',
          prompt: 'When the lac promoter\'s output was measured over about a hundred combinations of IPTG and cAMP, what did the input function look like?',
          options: [
            'A surface with four plateaus, lying between an AND gate and an OR gate.',
            'A clean AND gate: off unless both inputs were high, then fully on.',
            'A pure OR gate: fully on if either input was high.',
            'A single Hill curve in cAMP that ignored IPTG altogether.',
          ],
          correct: 0,
          solution: `Setty et al. (2003) found four plateaus (about 1 : 2 : 4 : 14). Logic gates are a useful idealisation, and the
binding model that fits the data suggests a few mutations could move the promoter towards either pure form.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Setty, Mayo, Surette & Alon (2003), "Detailed map of a cis-regulatory input function", PNAS 100:7702 (PMC164651)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC164651',
      detail: 'Lac promoter mapped over ≈ 100 IPTG × cAMP combinations; four plateaus ≈ 1:2:4:14; Hill coefficients ≈ 4 (IPTG via LacI) and ≈ 2 (cAMP via CRP); a few mutations could make it more AND-like or OR-like.',
    },
    {
      title: 'Kaplan, Bren, Zaslaver, Dekel & Alon (2008), "Diverse two-dimensional input functions control bacterial sugar genes", Mol. Cell 29:786 (PMC2366073)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2366073',
      detail: '19 E. coli sugar genes mapped against cAMP and their sugar; diverse shapes, some non-monotonic; most show separation of variables (product of one-input functions); more intricate than Boolean AND/OR.',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'Ch. 2, Transcription networks: Hill input functions, the logic approximation, multi-dimensional input functions' },
  ],
}
