import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Activator-inhibitor linearisation: J = [[a, b], [c, d]] with a > 0 (self-activation), d < 0, b < 0, c > 0.
 * With diffusion ratio δ = D_v/D_u, a uniform steady state that is stable without diffusion becomes unstable to
 * some wavelength when (aδ + d)² > 4δ det J with aδ + d > 0. Solving the equality for δ gives the critical ratio.
 */
function criticalRatio(a: number, d: number, det: number): number {
  return (2 * det - a * d + 2 * Math.sqrt(det * (det - a * d))) / (a * a)
}

/** Jacobians with a > 0, d < 0, trace < 0, det > 0 (stable without diffusion). Entries in units of a rate. */
const JACOBIANS = [
  { a: 1, b: -1, c: 2, d: -1.5 },
  { a: 1, b: -1, c: 3, d: -2 },
  { a: 1, b: -2, c: 2, d: -3 },
  { a: 2, b: -1, c: 7, d: -3 },
  { a: 1, b: -1, c: 4, d: -3 },
  { a: 0.5, b: -1, c: 1, d: -1 },
] as const

const det = (J: { a: number; b: number; c: number; d: number }) => J.a * J.d - J.b * J.c

export const turing: Topic = {
  id: 'l6-turing',
  level: 6,
  unit: 'patterns',
  title: 'Turing patterns: spots and stripes from nothing',
  summary:
    'Two interacting substances, a self-enhancing activator and a faster-spreading inhibitor, turn a uniform tissue into evenly spaced spots or stripes. The spacing is set by the chemistry, not by the size of the tissue.',
  prereqs: ['l6-morphogens', 'l4-bistability'],
  minutes: 28,
  why: `A morphogen gradient needs a source placed in advance. Alan Turing showed in 1952 that a uniform tissue can make a
periodic pattern by itself, because diffusion, which normally smooths everything out, can amplify ripples of one particular
wavelength. The idea explains why digits, hair follicles and fish stripes come evenly spaced, and it is the clearest example
of a collective of cells generating structure that no single cell contains.`,
  body: [
    {
      kind: 'text',
      md: `**Spacing without a ruler.** Hair follicles in skin, the digits of a hand and the stripes of a zebrafish are evenly
spaced, yet nothing lays out a grid beforehand. Each element seems to keep its distance from its neighbours. What kind of
chemistry produces a regular spacing out of a uniform start?`,
    },
    {
      kind: 'media',
      id: 'zebrafish-adult-stripes-meguro-2024',
      caption:
        'Photographs of adult zebrafish: dark and light stripes running head to tail, evenly spaced, and continuing onto the fins. (The red boxes are from the study the picture comes from, which used the fin patterns to tell individual fish apart.) This topic ends with how these particular stripes are made.',
    },
    { kind: 'sim', sim: 'turing', caption: 'A uniform sheet with a few random seeds. Watch it organise into spots or stripes with a typical spacing. Try the presets, then move the feed and kill rates slowly: the pattern type changes but the spacing stays similar.' },
    {
      kind: 'text',
      md: `**What the simulation runs.** It is the Gray–Scott model, a standard toy chemistry on a 128 × 128 grid. A substrate
$U$ is fed in everywhere at the feed rate; an autocatalyst $V$ consumes it by the reaction $U + 2V \\to 3V$, so $V$ makes
more $V$ wherever it already is; and $V$ is removed at the feed plus kill rate. $U$ diffuses twice as fast as $V$. A patch of
$V$ grows by eating the local $U$; because $U$ moves faster, the patch drains $U$ from a wider ring around it, and $V$
cannot start in that ring. Self-enhancement close by, suppression farther out. This is a model of the *logic*, not of any
real tissue: no organism runs Gray–Scott chemistry.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Turing's recipe.** An **activator** that enhances its own production (positive feedback, as in the bistability
topic) and also makes an **inhibitor**, which suppresses the activator and **diffuses faster**. A small bump of activator
grows; the inhibitor it makes spreads beyond the bump and stops new bumps nearby; farther away, the inhibitor has thinned
out and another bump can form. *Local activation, long-range inhibition*, Gierer and Meinhardt's later name for it.`,
    },
    {
      kind: 'check',
      prompt: `A small patch starts making more activator. For a pattern of separate peaks, which needs to reach farther
in this model, the local boost or the brake?`,
      explanation: `The brake. A local boost lets the patch grow stronger while inhibition spreads beyond it and suppresses
nearby peaks. Farther away the brake weakens and another peak can form.`,
    },
    {
      kind: 'text',
      md: `**Read the symbols as a prediction.** Imagine a flat sheet with a faint stripe. Will the stripe fade or grow? A steady state means production balances removal. To linearise, zoom in so closely that a curved response looks straight. Its slope gives the change in production rate for a small change in concentration.

A matrix is a table of slopes. Read across its first row to predict how the activator rate changes, then across its second for the inhibitor. With rows $(1,-1)$ and $(2,-1.5)$, a tiny activator increase of 0.01 alone raises the two rates by 0.01 and 0.02. The inhibitor will push back. The trace (sum of the diagonal) is $1-1.5=-0.5$. The determinant (diagonal product minus the other product) is $-1.5-(-2)=0.5$. Together those signs tell us that small uniform disturbances die away in this two-variable system.

Now compare stripes of different widths. Each has a fastest growth rate, the largest real part of its eigenvalues. A positive rate amplifies a faint stripe. A negative one erases it. Look below for where diffusion changes that sign.

**The mathematics: when does diffusion destabilise?** Let $u$ be the activator and $v$ the inhibitor, with
reactions $f(u, v)$, $g(u, v)$ and diffusion coefficients $D_u$, $D_v$:

$$\\partial_t u = f(u,v) + D_u\\,\\partial_x^2 u, \\qquad \\partial_t v = g(u,v) + D_v\\,\\partial_x^2 v.$$

Near a uniform steady state, linearise: small deviations follow the matrix $J = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$
of partial derivatives. For an activator-inhibitor pair, $a > 0$ (self-activation), $c > 0$ (activator makes inhibitor),
$b < 0$ (inhibitor suppresses activator), $d < 0$ (inhibitor decays). Without diffusion we want the uniform state to be
**stable**, so nothing happens in a well-stirred dish: trace $a + d < 0$ and determinant $\\det J = ad - bc > 0$.

Now try a ripple of wavenumber $q$ (wavelength $2\\pi/q$): deviations $\\propto e^{\\sigma t}\\cos qx$. Diffusion turns
$\\partial_x^2$ into $-q^2$, so the ripple obeys the matrix

$$J_q = \\begin{pmatrix} a - D_u q^2 & b \\\\ c & d - D_v q^2 \\end{pmatrix}.$$

Its trace is even more negative than $J$'s, so the only way to get a growing mode ($\\sigma > 0$) is $\\det J_q < 0$:

$$h(q^2) = D_u D_v\\,q^4 - (D_v a + D_u d)\\,q^2 + \\det J < 0.$$`,
    },
    {
      kind: 'text',
      md: `$h$ is a parabola in $q^2$ with its minimum at

$$q_m^2 = \\frac{D_v a + D_u d}{2 D_u D_v}.$$

It dips below zero, and a band of wavelengths grows, when

$$D_v a + D_u d > 2\\sqrt{D_u D_v \\det J}.$$

Write $\\delta = D_v/D_u$. Since $a + d < 0$ with $a > 0$, we have $|d| > a$, so $D_v a + D_u d > 0$ needs $\\delta > |d|/a > 1$:
**the inhibitor must diffuse faster than the activator.** The exact threshold $\\delta_c$ comes from solving the condition
as an equality, $(a\\delta + d)^2 = 4\\delta\\det J$:

$$\\delta_c = \\frac{2\\det J - ad + 2\\sqrt{\\det J\\,(\\det J - ad)}}{a^2}.$$

Two things to notice. Instability picks out a band of wavelengths near $2\\pi/q_m$, so the **spacing is set by the
diffusion coefficients and reaction rates**, not by the size of the tissue: a bigger tissue gets more stripes, not wider
ones. And scaling both diffusion coefficients by $m$ scales the wavelength by $\\sqrt m$.`,
    },
    {
      kind: 'text',
      md: `**Is it real? Activators and inhibitors in embryos.** Kondo and Miura (2010) reviewed the evidence: the model's
relevance was long doubted, but a number of compelling cases have reduced the scepticism.

- **Diffusion differs as required.** In zebrafish embryos the signal Nodal and its inhibitor Lefty form an
  activator-inhibitor pair. Müller and colleagues (2012) measured effective diffusion coefficients of 0.7 and 3.2 µm²/s for
  two Nodals and 11.1 and 18.9 µm²/s for two Leftys, with similar clearance (half-lives 95-218 minutes). The inhibitor's
  longer range comes from faster diffusion, as Turing's condition demands.
- **Hair follicles.** Sick and colleagues (2006) identified the signal WNT as activator and its inhibitor DKK as the
  inhibitor setting the spacing of mouse hair follicles: making extra DKK lowered follicle density, and moderately damping
  WNT signalling made follicles form in clusters, as their model predicted.
- **Digits.** In mice lacking the gene *Gli3*, limbs make 7-9 digits instead of 5. Sheth and colleagues (2012) also removed
  copies of the distal *Hox* genes (*Hoxa13*, *Hoxd11-13*), regulators of limb development: with both *Hoxd11-13* copies gone,
  9-11 digits; with only one copy of *Hoxa13* left, at least 12-14, thinner and closer together but still regularly
  spaced. Lowering the Hox dose shortened the wavelength, as if tuning a parameter of a Turing system. Raspopovic and
  colleagues (2014) proposed the molecules: a Bmp-Sox9-Wnt network, modulated by the limb's morphogen gradients.`,
    },
    {
      kind: 'text',
      md: `**Turing logic without diffusing molecules: zebrafish stripes.** Zebrafish skin has black pigment cells
(**melanophores**) and yellow ones (**xanthophores**). Nakamasu, Takahashi, Kanbe and Kondo (2009) killed pigment cells in a
patch with a laser and watched the stripes regenerate over about two weeks. They worked out how the cells affect each other:
next to each other, melanophores and xanthophores drive each other out, but melanophores need a mass of xanthophores at a
distance, at least half a stripe-width away, to develop and survive. The short-range effect is opposite to the long-range
one, which satisfies the conditions of the reaction-diffusion model, and a simulation of this cell network reproduced the
normal stripes and mutant patterns. Here the "activator" and "inhibitor" are cells and their contacts. A stripe is only 7-12
pigment cells wide.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `**Limits of the model.** A pattern that *looks* periodic is not proof of a Turing mechanism; the test is to
identify the interacting components and show that changing them changes the wavelength as predicted, which has been done in
only a few systems. Real tissues grow while they pattern, have edges, and combine self-organisation with pre-existing
gradients (the digit model needs both). Simple Turing models are also sensitive to parameters, which raises the question,
still studied, of how embryos make such patterns reliably. Treat "Turing pattern" as a well-supported mechanism in specific
cases, not a universal explanation of biological pattern.`,
    },
  ],
  worked: {
    problem: `An activator-inhibitor system has linearised reaction matrix $J = \\begin{pmatrix} 1 & -1 \\\\ 2 & -1.5 \\end{pmatrix}$
(per hour). Is the uniform state stable without diffusion? How much faster must the inhibitor diffuse for spots or stripes to
appear? With $D_u = 1$ µm²/min and $D_v = 10$ µm²/min, what wavelength is most destabilised?`,
    steps: [
      'Trace $= 1 - 1.5 = -0.5 < 0$; $\\det J = (1)(-1.5) - (-1)(2) = 0.5 > 0$. Stable when well mixed.',
      'Threshold: $\\delta_c = [2(0.5) - (1)(-1.5) + 2\\sqrt{0.5 \\times (0.5 + 1.5)}]/1^2 = 1 + 1.5 + 2 = 4.5$. Check: $(4.5 - 1.5)^2 = 9 = 4 \\times 4.5 \\times 0.5$. ✓',
      'With $\\delta = 10 > 4.5$ a band of wavelengths grows. Rates are per hour, so put $D$ in µm²/h: $D_u = 60$, $D_v = 600$.',
      '$q_m^2 = (D_v a + D_u d)/(2 D_u D_v) = (600 - 90)/(2 \\times 60 \\times 600) = 510/72{,}000 \\approx 7.08 \\times 10^{-3}$ µm⁻², so $q_m \\approx 0.0842$ µm⁻¹.',
      'Wavelength $2\\pi/q_m \\approx 75$ µm.',
    ],
    answer: `Stable when mixed; the inhibitor must diffuse at least 4.5 times faster than the activator; with a tenfold
ratio the pattern repeats about every 75 µm, roughly a handful of cells. Doubling every rate would shrink it by $\\sqrt 2$.`,
  },
  problems: [
    {
      id: 'critical-ratio',
      make(rng) {
        const J = rng.pick([...JACOBIANS])
        const D = det(J)
        const dc = criticalRatio(J.a, J.d, D)
        return {
          kind: 'numeric',
          prompt: `An activator-inhibitor pair has linearised reaction matrix $J = \\begin{pmatrix} ${J.a} & ${J.b} \\\\ ${J.c} & ${J.d} \\end{pmatrix}$, stable without
diffusion. What is the smallest ratio $\\delta = D_v/D_u$ (inhibitor over activator diffusion) for a Turing instability? Use
$\\delta_c = [2\\det J - ad + 2\\sqrt{\\det J(\\det J - ad)}]/a^2$.`,
          answer: dc,
          solution: `$\\det J = (${J.a})(${J.d}) - (${J.b})(${J.c}) = ${fmt(D)}$, $ad = ${fmt(J.a * J.d)}$.
$\\delta_c = [${fmt(2 * D)} + ${fmt(-J.a * J.d)} + 2\\sqrt{${fmt(D)} \\times ${fmt(D - J.a * J.d)}}]/${fmt(J.a * J.a)} \\approx$ ${num(dc)}.`,
        }
      },
    },
    {
      id: 'pattern-or-not',
      make(rng) {
        const J = rng.pick([...JACOBIANS])
        const D = det(J)
        const dc = criticalRatio(J.a, J.d, D)
        const delta = rng.pick([1.5, 3, 6, 10, 20, 40])
        const forms = delta > dc
        return {
          kind: 'choice',
          prompt: `An activator-inhibitor system has $J = \\begin{pmatrix} ${J.a} & ${J.b} \\\\ ${J.c} & ${J.d} \\end{pmatrix}$ and the inhibitor diffuses ${delta} times faster
than the activator. Starting from a nearly uniform state with tiny random fluctuations, what happens?`,
          options: [
            'A periodic pattern of peaks grows, with a spacing set by the reaction rates and diffusion coefficients.',
            'The fluctuations die away and the tissue stays uniform.',
            'The activator grows everywhere at once, uniformly, without limit.',
            'The two substances oscillate in time but stay uniform in space.',
          ],
          correct: forms ? 0 : 1,
          solution: `$\\det J = ${fmt(D)}$ and the critical ratio is $\\delta_c \\approx ${fmt(dc)}$. Here $\\delta = ${delta}$ is ${forms ? 'above' : 'below'} it, so ${forms ? 'a band of wavelengths is unstable and a pattern grows' : 'every wavelength decays and the uniform state survives'}.`,
        }
      },
    },
    {
      id: 'wavelength',
      make(rng) {
        const J = rng.pick([...JACOBIANS])
        const Du = rng.pick([30, 60, 120])
        const D = det(J)
        const dc = criticalRatio(J.a, J.d, D)
        const ratio = rng.pick([10, 15, 20, 30].filter((r) => r > dc * 1.2))
        const Dv = Du * ratio
        const q2 = (Dv * J.a + Du * J.d) / (2 * Du * Dv)
        const wl = (2 * Math.PI) / Math.sqrt(q2)
        return {
          kind: 'numeric',
          prompt: `An activator-inhibitor system has $J = \\begin{pmatrix} ${J.a} & ${J.b} \\\\ ${J.c} & ${J.d} \\end{pmatrix}$ per hour, with $D_u = ${Du}$ and $D_v = ${fmt(Dv)}$
µm²/h. Using $q_m^2 = (D_v a + D_u d)/(2 D_u D_v)$, what is the most destabilised wavelength $2\\pi/q_m$, in µm?`,
          answer: wl,
          unit: 'µm',
          hint: `Read the diagonal entries of the matrix. The formula gives the square of the wave number, so one step remains before finding the wavelength.`,
          solution: `$q_m^2 = (${fmt(Dv)} \\times ${J.a} + ${Du} \\times (${J.d}))/(2 \\times ${Du} \\times ${fmt(Dv)}) = ${fmt(q2)}$ µm⁻², $q_m = ${fmt(Math.sqrt(q2))}$ µm⁻¹,
wavelength $= 2\\pi/q_m \\approx$ ${num(wl)} µm.`,
        }
      },
    },
    {
      id: 'scale-wavelength',
      make(rng) {
        const wl = rng.pick([50, 100, 200, 300])
        const m = rng.pick([0.25, 2, 4, 9])
        const out = wl * Math.sqrt(m)
        return {
          kind: 'numeric',
          prompt: `A Turing pattern has a wavelength of ${wl} µm. A change in the tissue multiplies both diffusion coefficients by ${m}, leaving the reaction
rates unchanged. What is the new wavelength, in µm?`,
          answer: out,
          unit: 'µm',
          solution: `$q_m^2 \\propto 1/D$ when both $D$s scale together, so the wavelength scales as $\\sqrt{m}$: ${wl} × $\\sqrt{${m}}$ = ${num(out)} µm.`,
        }
      },
    },
    {
      id: 'digits',
      make(rng) {
        const width = 800
        const wl = rng.pick([100, 160])
        const f = rng.pick([1.5, 2])
        const after = width / (wl / f)
        return {
          kind: 'numeric',
          prompt: `Treat a limb bud's digit field as ${width} µm wide, patterned by a Turing system with a wavelength of ${wl} µm (one digit plus one gap per
wavelength). Lowering a gene dose shortens the wavelength ${f}-fold, as reducing distal Hox genes does in Sheth and colleagues' mice. About
how many digits fit now?`,
          answer: after,
          tolerance: 0.1,
          solution: `Before: ${width}/${wl} = ${fmt(width / wl)} digits. After: wavelength ${fmt(wl / f)} µm, so ${width}/${fmt(wl / f)} ≈ ${num(after)}: more, thinner digits
in the same space, as in the mutant mice (from 7-9 up to 12-14).`,
        }
      },
    },
    {
      id: 'nodal-lefty',
      make(rng) {
        const nodal = rng.pick([
          { n: 'Cyclops', D: 0.7 },
          { n: 'Squint', D: 3.2 },
        ])
        const lefty = rng.pick([
          { n: 'Lefty1', D: 11.1 },
          { n: 'Lefty2', D: 18.9 },
        ])
        const ratio = lefty.D / nodal.D
        return {
          kind: 'numeric',
          prompt: `In zebrafish embryos, ${nodal.n} (a Nodal, the activator) has an effective diffusion coefficient of ${nodal.D} µm²/s and ${lefty.n} (its
inhibitor) ${lefty.D} µm²/s. What is the ratio $\\delta = D_{inhibitor}/D_{activator}$? (For comparison, the made-up reaction matrix of the worked
example needs a ratio above 4.5.)`,
          answer: ratio,
          solution: `$\\delta = ${lefty.D}/${nodal.D} \\approx$ ${num(ratio)}, ${ratio > 4.5 ? 'above' : 'below'} 4.5. Measured activator-inhibitor pairs can differ in
diffusivity by the margins Turing's condition needs, though whether a given pair actually forms a periodic pattern depends on its reactions too.`,
        }
      },
    },
    {
      id: 'zebrafish',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which observation of Nakamasu and colleagues made zebrafish pigment cells fit the conditions for a Turing pattern?',
          options: [
            'Melanophores and xanthophores eliminate each other when adjacent, but melanophores need xanthophores farther away to survive.',
            'Melanophores secrete a pigment that diffuses faster than the xanthophores\' pigment.',
            'Each stripe is laid down by a morphogen made at the fish\'s head.',
            'Xanthophores and melanophores attract each other at every distance.',
          ],
          correct: 0,
          solution: `The short-range interaction (mutual exclusion) is opposite in sign to the long-range one (support), the cell-level version of local
activation with long-range inhibition. After laser ablation, the stripes regenerated.`,
        }
      },
    },
    {
      id: 'spot-error',
      make() {
        return {
          kind: 'choice',
          prompt: 'A student summarises Turing\'s mechanism. Which statement is wrong?',
          options: [
            'The inhibitor must diffuse more slowly than the activator, so it stays where it is made.',
            'The uniform state must be stable when the tissue is well mixed.',
            'The activator must enhance its own production.',
            'The pattern\'s spacing depends on the diffusion coefficients and reaction rates.',
          ],
          correct: 0,
          solution: 'It is the reverse: the inhibitor must spread faster, so that it suppresses new peaks around each existing one (long-range inhibition).',
        }
      },
    },
    {
      id: 'peak-sequence',
      make() {
        return {
          kind: 'order',
          prompt: 'Order the events by which a single Turing peak forms and spaces itself from the next.',
          items: [
            'A small random excess of activator appears at one spot.',
            'The activator enhances its own production there, and the bump grows.',
            'The activator also makes inhibitor, which spreads faster and farther than the activator.',
            'Inhibitor around the peak suppresses activator in a surrounding zone.',
            'Beyond that zone the inhibitor has thinned out, and the next peak can form there.',
          ],
          solution: 'Self-enhancement makes the peak; the faster inhibitor sets the exclusion zone, and so the spacing.',
        }
      },
    },
    {
      id: 'limits',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain why finding evenly spaced stripes in an animal does not by itself show that a Turing mechanism made them, and what evidence would.',
          modelAnswer: `Many mechanisms can produce periodic patterns, including a gradient read at several thresholds, a segmentation clock, or
mechanical buckling, so the appearance alone does not identify the cause. The evidence that counts is to identify the interacting
components, show that they act as a self-enhancing activator and a longer-range inhibitor, and show that changing them changes the
wavelength as the model predicts (as with Hox dose and digit spacing, or DKK and hair follicle density).`,
          rubric: [
            'Says that other mechanisms can also make periodic patterns',
            'Says the components and their interactions must be identified',
            'Says perturbing the components should change the wavelength as predicted',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Turing (1952), "The chemical basis of morphogenesis", Phil. Trans. R. Soc. B 237(641):37-72',
      detail: 'Patterns arising autonomously from a homogeneous state through reaction and diffusion; bibliographic details as given by Wikipedia.',
    },
    {
      title: 'Wikipedia: Turing pattern',
      url: 'https://en.wikipedia.org/wiki/Turing_pattern',
      detail: 'Self-enhancing substance that also makes an inhibitor; the inhibitor must diffuse more readily; particular wavelengths amplified; Meinhardt and Gierer\'s local autoactivation-lateral inhibition framework.',
    },
    {
      title: 'Kondo & Miura (2010), "Reaction-diffusion model as a framework for understanding biological pattern formation", Science 329:1616 (PMID 20929839)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20929839/',
      detail: 'Real-world relevance long debated; compelling examples have alleviated much of the scepticism.',
    },
    {
      title: 'Müller et al. (2012), "Differential diffusivity of Nodal and Lefty underlies a reaction-diffusion patterning system", Science 336:721 (PMC3525670)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3525670/',
      detail: 'Effective D: Cyclops 0.7, Squint 3.2, Lefty1 11.1, Lefty2 18.9 µm²/s; similar clearance, half-lives 95-218 min; differential diffusivity the major determinant of range.',
    },
    {
      title: 'Sick, Reinker, Timmer & Schlake (2006), "WNT and DKK determine hair follicle spacing through a reaction-diffusion mechanism", Science 314:1447 (PMID 17082421)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17082421/',
      detail: 'DKK overexpression reduces appendage density; moderate suppression of WNT signalling makes follicles form clusters; confirms model predictions.',
    },
    {
      title: 'Sheth et al. (2012), "Hox genes regulate digit patterning by controlling the wavelength of a Turing-type mechanism", Science 338:1476 (PMC4486416)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4486416/',
      detail: 'Gli3-null: 7 to 9 digits; without both Hoxd11-13 alleles 9 to 11; with one copy of Hoxa13 at least 12 to 14 thinner, regularly spaced digits; Hox dose modulates wavelength.',
    },
    {
      title: 'Raspopovic, Marcon, Russo & Sharpe (2014), "Digit patterning is controlled by a Bmp-Sox9-Wnt Turing network modulated by morphogen gradients", Science 345:566 (PMID 25082703)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25082703/',
      detail: 'Bmp, Sox9 and Wnt implement a Turing network; modulated by morphogen gradients.',
    },
    {
      title: 'Nakamasu, Takahashi, Kanbe & Kondo (2009), "Interactions between zebrafish pigment cells responsible for the generation of Turing patterns", PNAS 106:8429 (PMC2689028)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2689028/',
      detail: 'Laser ablation, stripes regenerated (shown at day 14); adjacent melanophores and xanthophores exclude one another; melanophores need distant xanthophores (at least half a stripe width away); stripe width 7-12 pigment cells; simulations reproduce wild-type and mutant patterns.',
    },
    { title: 'Murray, Mathematical Biology II: Spatial Models and Biomedical Applications, 3rd ed.', detail: 'Ch. 2, Spatial pattern formation with reaction-diffusion systems (linear stability and the Turing conditions)' },
  ],
}
