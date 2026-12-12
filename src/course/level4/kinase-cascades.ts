import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Goldbeter–Koshland cycle with equal normalised Michaelis constants K (Km divided by total substrate):
 * kinase-to-phosphatase activity ratio needed to reach 90% divided by that for 10% modified.
 */
const gkSpan = (K: number) => 81 * ((K + 0.1) / (K + 0.9)) ** 2
/** Ratio of maximal kinase to phosphatase rate that gives modified fraction x. */
const gkRatio = (x: number, K: number) => (x * (K + 1 - x)) / ((1 - x) * (K + x))
/** Hill coefficient with the same 10-90% span. */
const effectiveHill = (span: number) => Math.log(81) / Math.log(span)

/** Ferrell 1999 (BioEssays), Xenopus oocyte extracts: Hill coefficients of the responses to Mos. */
const MEK_HILL = 1.7
const MAPK_HILL = 5

export const kinaseCascades: Topic = {
  id: 'l4-kinase-cascades',
  level: 4,
  unit: 'signals',
  title: 'Kinase cascades and ultrasensitivity',
  summary:
    'A protein flipped by a kinase and flipped back by a phosphatase can switch far more sharply than simple binding when both enzymes are saturated; three such cycles in a row give the MAP kinase cascade a Hill coefficient of about 5.',
  prereqs: ['l4-signalling', 'l1-cooperativity'],
  minutes: 22,
  why: `Receptors produce graded signals, but many decisions are yes or no: divide or not, mature or not. The cell's most
common way to turn a dimmer into a switch is a chain of kinases, each phosphorylating the next, opposed by phosphatases.
The mathematics is a few lines of Michaelis-Menten, and the result, zero-order ultrasensitivity, is one of the cleanest design
principles in biology. It is also where many cancer mutations and cancer drugs act.`,
  body: [
    {
      kind: 'text',
      md: `A **kinase** transfers phosphate from ATP onto a protein; a **phosphatase** removes it. The human genome encodes
**518** protein kinases. Together a kinase and a phosphatase acting on the same target form a **covalent modification
cycle**: the target is continually phosphorylated and dephosphorylated, and its steady fraction in the phosphorylated
(here, active) state is set by the balance of the two enzymes. Each turn of the cycle spends one ATP. That steady cost buys
a switch that can be flipped in either direction within seconds.`,
    },
    {
      kind: 'text',
      md: `**The gentle case.** Let $x$ be the fraction of target phosphorylated. If both enzymes are far from saturation,
each works at a rate proportional to its substrate: the kinase at $k_1 E_K (1 - x)$ and the phosphatase at $k_2 E_P\\, x$.
Setting them equal,

$$x = \\frac{r}{1 + r}, \\qquad r = \\frac{k_1 E_K}{k_2 E_P}.$$

This is the binding curve of Level 1 with $r$ in place of concentration. Going from 10% to 90% active needs an **81-fold**
change in kinase activity. A cascade built from such cycles would be no sharper than simple binding.`,
    },
    {
      kind: 'text',
      md: `**Zero-order ultrasensitivity.** Now let both enzymes be **saturated**: the target is far more abundant than either
enzyme's Michaelis constant $K_M$. Each enzyme then runs at its maximum rate whatever the target level, like a reaction of
*zero order* in its substrate. If the kinase's maximum rate $V_K$ is even slightly larger than the phosphatase's $V_P$, the net
flow toward the phosphorylated form stays positive until almost all the target is converted and the kinase finally runs out
of substrate. Reverse the inequality and nearly everything flips back. A small change in the enzyme ratio near $V_K = V_P$
throws the switch.

Goldbeter and Koshland worked this out in 1981. Writing Michaelis-Menten rates with each $K_M$ measured in units of the total
target concentration ($K = K_M/W_{tot}$), the steady state satisfies

$$\\frac{V_K}{V_P} = \\frac{x\\,(K + 1 - x)}{(1 - x)(K + x)}.$$`,
    },
    {
      kind: 'text',
      md: `Put $x = 0.9$ and $x = 0.1$ into this and divide. With equal $K$ for both enzymes, the change in enzyme ratio needed to
go from 10% to 90% is

$$R = 81\\left(\\frac{K + 0.1}{K + 0.9}\\right)^2.$$

| $K = K_M/W_{tot}$ | 10% → 90% needs | Equivalent Hill coefficient |
|---|---|---|
| 10 (unsaturated) | 70-fold | 1.0 |
| 1 | 27-fold | 1.3 |
| 0.1 | 3.2-fold | 3.7 |
| 0.01 (strongly saturated) | 1.18-fold | 26 |

The equivalent Hill coefficient is $\\ln 81/\\ln R$, the $n$ of a Hill curve with the same span. No cooperative binding is
involved: the steepness comes entirely from two opposing enzymes each working flat out.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Opposing enzymes that are both saturated make a switch: the modified fraction flips when $V_K$ crosses $V_P$, with an
effective Hill coefficient that grows without limit as $K_M$ falls below the target concentration. The condition is
abundance: the target must be plentiful compared with each enzyme's $K_M$.`,
    },
    {
      kind: 'text',
      md: `**The MAP kinase cascade.** Growth factors acting through Ras, and many other signals, feed a three-tier chain:
a MAP kinase kinase kinase (such as Raf, or Mos in frog eggs) phosphorylates a MAP kinase kinase (MEK), which phosphorylates
a MAP kinase (ERK). Huang and Ferrell (1996) modelled the cascade and predicted that the last tier should respond as steeply as
a highly cooperative enzyme. They tested it in extracts of *Xenopus* oocytes (the large, unfertilised egg cells of the African clawed frog,
whose contents can be spun out as a working cell-free extract), adding the top kinase Mos and
measuring each tier:

| Tier | Response to Mos, Hill coefficient |
|---|---|
| MEK (MAPKK) | about 1.7 |
| p42 MAPK (ERK) | about 5 (4-5 in the 1996 paper) |

The steepness grows down the cascade. For comparison, haemoglobin's Hill coefficient is 2.8. With $n = 5$, MAPK goes from
10% to 90% active over a 2.4-fold change in Mos, against 81-fold for a simple binding curve.`,
    },
    { kind: 'sim', sim: 'binding-curve', caption: 'Set the Hill coefficient to 1.7 (MEK) and then to 5 (MAPK) and compare the marked 10-90% spans: about 13-fold against about 2.4-fold.' },
    {
      kind: 'text',
      md: `Three mechanisms stack up:

1. **Two phosphorylations per kinase.** MEK and MAPK each need two phosphates to be fully active, and they receive them in
   separate encounters (distributive, not processive). At low input the doubly phosphorylated form rises roughly as the
   square of kinase activity, a built-in Hill coefficient of up to 2 per tier.
2. **Zero-order effects** where enzymes are near saturation.
3. **Multiplication down the chain.** Write the steepness of each tier as its *elasticity*,
   $\\varepsilon = d\\ln(\\text{output})/d\\ln(\\text{input})$, the percentage change out per percentage change in. For a Hill
   curve $\\varepsilon = n(1 - \\theta)$, which is $n/2$ at half activation. By the chain rule, the elasticities of tiers in series
   **multiply**: three tiers each with elasticity 1.5 give an overall elasticity of $1.5^3 \\approx 3.4$.`,
    },
    {
      kind: 'text',
      md: `The cascade is a shaper more than a megaphone. In oocytes, about 10 nM of Mos activates much or all of the 1300 nM
of MEK and 330 nM of MAPK present, an overall amplification in concentration of only about 30-fold. Its main achievement is the
sharp threshold.

Inside a living oocyte the response is sharper still. A population of oocytes treated with the hormone progesterone shows a
graded response, but each individual oocyte is either fully on or fully off, because MAPK also feeds back positively onto its
own activation. Ultrasensitivity plus positive feedback gives the bistable, all-or-none decision of the earlier topic on
switches: the egg commits to maturation and does not go back.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A graded population average can hide all-or-none single cells. If 30% of oocytes are fully on, the average reads as
"30% activation", exactly what a dimmer would give. Ferrell's single-oocyte measurements were needed to show the switch.`,
    },
    {
      kind: 'text',
      md: `Kinase cascades return throughout the course: CaMKII as a memory switch at synapses (Level 7), and kinases stuck in
the "on" state as drivers of cancer and targets of drugs such as imatinib (Level 8).`,
    },
  ],
  worked: {
    problem: `A kinase and a phosphatase act on a target present at 20 times each enzyme's $K_M$ (so $K = 0.05$). By what factor
must the ratio $V_K/V_P$ change to take the target from 10% to 90% phosphorylated, and what Hill coefficient is that equivalent to?`,
    steps: [
      'At $x = 0.9$: $V_K/V_P = 0.9 \\times (0.05 + 0.1)/(0.1 \\times (0.05 + 0.9)) = 0.135/0.095 = 1.42$.',
      'At $x = 0.1$: $V_K/V_P = 0.1 \\times (0.05 + 0.9)/(0.9 \\times (0.05 + 0.1)) = 0.095/0.135 = 0.704$.',
      'Ratio: $1.42/0.704 = 2.02$. Check with the formula: $81 \\times (0.15/0.95)^2 = 81 \\times 0.0249 = 2.02$.',
      'Equivalent Hill coefficient: $\\ln 81/\\ln 2.02 = 4.39/0.703 = 6.2$.',
    ],
    answer: `A twofold change in the enzyme ratio flips the target from 10% to 90% on, as steep as a Hill curve with $n \\approx 6$,
with no cooperative binding anywhere. If the enzymes were unsaturated, the same flip would need an 81-fold change.`,
  },
  problems: [
    {
      id: 'linear-cycle',
      make(rng) {
        const r = rng.pick([0.25, 0.5, 2, 3, 4, 9])
        const x = r / (1 + r)
        return {
          kind: 'numeric',
          prompt: `In a modification cycle where neither enzyme is saturated, the kinase's first-order rate constant times its amount is ${r} times
the phosphatase's. What percentage of the target is phosphorylated at steady state?`,
          answer: 100 * x,
          unit: '%',
          solution: `$x = r/(1 + r) = ${r}/${1 + r} =$ ${num(100 * x)}%. This is the shape of a simple binding curve, with the enzyme ratio in place of ligand concentration.`,
        }
      },
    },
    {
      id: 'gk-span',
      make(rng) {
        const K = rng.pick([0.02, 0.05, 0.1, 0.2, 0.5, 1, 5])
        const span = gkSpan(K)
        return {
          kind: 'numeric',
          prompt: `A kinase and a phosphatase have equal normalised Michaelis constants $K = K_M/W_{tot} = ${K}$. Using $R = 81\\,[(K + 0.1)/(K + 0.9)]^2$,
by what factor must $V_K/V_P$ change to take the target from 10% to 90% modified?`,
          answer: span,
          unit: '×',
          solution: `$(K + 0.1)/(K + 0.9) = ${fmt(K + 0.1)}/${fmt(K + 0.9)} = ${fmt((K + 0.1) / (K + 0.9), 4)}$. Squared: $${fmt(((K + 0.1) / (K + 0.9)) ** 2, 4)}$.
$R = 81 \\times ${fmt(((K + 0.1) / (K + 0.9)) ** 2, 4)} \\approx$ ${num(span)}. ${K <= 0.1 ? 'Saturated enzymes: a sharp switch.' : 'Weak saturation: still fairly gentle.'}`,
        }
      },
    },
    {
      id: 'gk-ratio',
      make(rng) {
        const K = rng.pick([0.01, 0.05, 0.1, 1])
        const x = rng.pick([0.1, 0.25, 0.5, 0.75, 0.9])
        const ratio = gkRatio(x, K)
        return {
          kind: 'numeric',
          prompt: `In a Goldbeter-Koshland cycle with $K = ${K}$ for both enzymes, what ratio $V_K/V_P$ holds the target at ${x * 100}% phosphorylated?
Use $V_K/V_P = x(K + 1 - x)/[(1 - x)(K + x)]$.`,
          answer: ratio,
          solution: `$x(K + 1 - x) = ${x} \\times ${fmt(K + 1 - x)} = ${fmt(x * (K + 1 - x), 4)}$; $(1 - x)(K + x) = ${fmt(1 - x)} \\times ${fmt(K + x)} = ${fmt((1 - x) * (K + x), 4)}$.
Ratio $\\approx$ ${num(ratio)}.${x === 0.5 ? ' At the midpoint the two enzymes are exactly balanced, whatever $K$.' : ''}`,
        }
      },
    },
    {
      id: 'effective-hill',
      make(rng) {
        const span = rng.pick([1.5, 2, 2.4, 4, 9, 13])
        const n = effectiveHill(span)
        return {
          kind: 'numeric',
          prompt: `A signalling response goes from 10% to 90% of maximum when its input rises ${span}-fold. What Hill coefficient would give the same span?`,
          answer: n,
          solution: `$81^{1/n} = ${span}$, so $n = \\ln 81/\\ln ${span} = ${fmt(Math.log(81))}/${fmt(Math.log(span))} \\approx$ ${num(n)}.`,
          hint: 'For a Hill curve the 10-90% span is $81^{1/n}$.',
        }
      },
    },
    {
      id: 'elasticity-chain',
      make(rng) {
        const tiers = rng.pick([2, 3])
        const ns = Array.from({ length: tiers }, () => rng.pick([1, 1.5, 2, 2.5, 3]))
        const thetas = Array.from({ length: tiers }, () => rng.pick([0.2, 0.4, 0.5]))
        const eps = ns.map((n, i) => n * (1 - thetas[i]))
        const total = eps.reduce((a, b) => a * b, 1)
        const rows = ns.map((n, i) => `tier ${i + 1}: $n = ${n}$ at ${thetas[i] * 100}% active`).join('; ')
        return {
          kind: 'numeric',
          prompt: `A cascade has ${tiers} tiers, each behaving locally like a Hill curve (${rows}). Using elasticity $\\varepsilon = n(1 - \\theta)$ for each tier,
what is the overall elasticity: the percentage change in final output per 1% change in input?`,
          answer: total,
          solution: `Elasticities: ${eps.map((e, i) => `$${ns[i]} \\times ${fmt(1 - thetas[i])} = ${fmt(e)}$`).join(', ')}. In series they multiply: ${num(total)}.
A 1% rise in input gives about a ${fmt(total)}% rise in output${total < 1 ? ': below 1, so this cascade damps relative changes rather than sharpening them' : ''}.`,
          hint: 'Chain rule: d ln(out)/d ln(in) is the product of each tier\'s d ln(out)/d ln(in).',
        }
      },
    },
    {
      id: 'mapk-span',
      make(rng) {
        const tier = rng.pick([
          { name: 'MEK', n: MEK_HILL },
          { name: 'p42 MAPK', n: MAPK_HILL },
        ])
        const span = 81 ** (1 / tier.n)
        return {
          kind: 'numeric',
          prompt: `In *Xenopus* oocyte extracts the response of ${tier.name} to Mos has a Hill coefficient of about ${tier.n}. By what factor must Mos rise to take
${tier.name} from 10% to 90% active?`,
          answer: span,
          unit: '×',
          solution: `$81^{1/${tier.n}} \\approx$ ${num(span)}-fold. ${tier.n === MAPK_HILL ? 'The last tier is far sharper than MEK (about 13-fold) or simple binding (81-fold).' : 'The last tier, MAPK, is sharper still: about 2.4-fold.'}`,
        }
      },
    },
    {
      id: 'zero-order-condition',
      make() {
        return {
          kind: 'choice',
          prompt: 'What condition makes a kinase-phosphatase cycle ultrasensitive in the Goldbeter-Koshland sense?',
          options: [
            'The target protein is far more concentrated than the Michaelis constants of both enzymes, so each runs near its maximum rate.',
            'The target protein binds the kinase cooperatively at several sites, like oxygen binding haemoglobin.',
            'The phosphatase is much more abundant than the kinase, so it removes phosphates as fast as they arrive.',
            'The kinase uses GTP rather than ATP, which makes each phosphorylation irreversible.',
          ],
          correct: 0,
          solution: 'Zero-order ultrasensitivity needs both enzymes saturated by their substrate ($K_M \\ll$ target concentration). Then the net flux depends on the sign of $V_K - V_P$, not on how much target is in each form, and the system flips almost completely when that sign changes.',
        }
      },
    },
    {
      id: 'distributive',
      make() {
        return {
          kind: 'choice',
          prompt: 'MAPK must be phosphorylated twice, in two separate encounters with MEK, before it is active. How does that affect the response?',
          options: [
            'At low MEK activity the doubly phosphorylated form rises roughly as the square of MEK activity, steepening the curve.',
            'It halves the maximum MAPK activity, because each MAPK uses up two phosphates.',
            'It makes the response more gradual, because two steps average out fluctuations in MEK.',
            'It has no effect on steepness; only the number of tiers in the cascade matters.',
          ],
          correct: 0,
          solution: 'Two independent hits each with probability roughly proportional to MEK activity give a doubly modified fraction roughly proportional to its square at low input: a built-in Hill coefficient approaching 2. This stacks with zero-order effects and the multiplication of steepness down the cascade.',
        }
      },
    },
    {
      id: 'population-vs-cell',
      make() {
        return {
          kind: 'choice',
          prompt: 'A population of oocytes treated with a moderate dose of progesterone shows 40% of maximal MAPK activity on average. What did single-oocyte measurements reveal?',
          options: [
            'About 40% of oocytes were fully on and the rest fully off: each cell makes an all-or-none decision.',
            'Every oocyte was 40% activated, so the population average reflects each cell.',
            'Activity varied smoothly from cell to cell around 40%, following a bell-shaped curve.',
            'MAPK was fully active in all oocytes, and the average was lowered by measurement error.',
          ],
          correct: 0,
          solution: 'Each oocyte\'s MAPK response is all-or-none, thanks to ultrasensitivity combined with positive feedback. The graded population curve is the fraction of cells that have switched, not the level within each cell.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Ultrasensitivity',
      url: 'https://en.wikipedia.org/wiki/Ultrasensitivity',
      detail: 'Zero-order ultrasensitivity first described by Goldbeter and Koshland in 1981 (PNAS); MAPK response comparable to an enzyme with Hill coefficient 4.0-5.0, against haemoglobin 2.8.',
    },
    {
      title: 'Goldbeter & Koshland, "An amplified sensitivity arising from covalent modification in biological systems", PNAS 78:6840 (1981)',
      detail: 'Original derivation of zero-order ultrasensitivity (general reference; the formulas in this topic are derived in the text).',
    },
    {
      title: 'Wikipedia: Goldbeter-Koshland kinetics',
      url: 'https://en.wikipedia.org/wiki/Goldbeter%E2%80%93Koshland_kinetics',
      detail: 'Steady state of a protein interconverted by a kinase and a phosphatase; the smaller the normalised constants J1 and J2, the steeper and more switch-like the response.',
    },
    {
      title: 'Huang & Ferrell, "Ultrasensitivity in the mitogen-activated protein kinase cascade", PNAS 93:10078 (1996)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC38339',
      detail: 'MAPK predicted to behave like a highly cooperative enzyme; confirmed in Xenopus oocyte extracts, stimulus-response curve as steep as a Hill coefficient of 4-5.',
    },
    {
      title: 'Ferrell, "Building a cellular switch: more lessons from a good egg", BioEssays 21:866 (1999)',
      url: 'https://mcb.berkeley.edu/courses/mcb230/jk_pdfs/7_ferrell_bioess00.pdf',
      detail:
        'MEK1 response to Mos Hill coefficient ≈ 1.7, p42 MAPK ≈ 5; ≈ 10 nM Mos activates much or all of 1300 nM MEK1 and 330 nM p42 MAPK (overall amplification only ≈ 30-fold); MAPK dual phosphorylation is distributive; single oocytes respond all-or-none via ultrasensitivity plus positive feedback while populations look graded.',
    },
    {
      title: 'BioNumbers BNID 100623: number of protein kinases in the human genome',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100623',
      detail: '518 protein kinases (Manning et al., Science 298:1912, 2002).',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'General reference: robustness and design principles in signalling circuits' },
  ],
}
