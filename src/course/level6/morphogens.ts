import { fmt, num } from '../answers'
import type { Topic } from '../types'

export const morphogens: Topic = {
  id: 'l6-morphogens',
  level: 6,
  unit: 'patterns',
  title: 'Morphogen gradients: positional information',
  summary:
    'A molecule made at one end of a tissue, spreading and decaying, forms an exponential gradient with length λ = √(D/k). Cells read their position from the local concentration, as in the fly embryo\'s Bicoid gradient.',
  prereqs: ['l0-fick', 'l4-input-functions'],
  minutes: 26,
  why: `Every cell in an embryo carries the same genome, yet a head forms at one end and a tail at the other. One answer,
Wolpert's positional information, is that cells read their position from the concentration of a signal that spreads from
a source. Fick's law plus a decay term gives the shape of that signal in one line, and the fly embryo lets us test it
with real molecule counts, down to how precisely a cell can know where it is.`,
  body: [
    {
      kind: 'media',
      id: 'drosophila-embryogenesis-keller',
    },
    {
      kind: 'text',
      md: `**The question.** The clip above is a real time-lapse microscope recording of a fruit fly (*Drosophila*) embryo developing:
an oval about half a millimetre long that turns into a segmented larva. At first it is a single giant cell whose nuclei
divide again and again, every nine to twelve minutes, without separate cell membranes around each nucleus, until thousands of nuclei line its
surface. Then each nucleus must choose which part of the body it will help build. How does a nucleus know whether it is near the head end or the tail?`,
    },
    {
      kind: 'text',
      md: `**Wolpert's French flag.** In 1969 Lewis Wolpert framed the problem as a flag. Picture a row of cells that must
become blue, white and red thirds, like the French flag, whatever the length of the row. Suppose a substance, a
**morphogen**, is made at the left end and its concentration falls with distance. Each cell compares the local
concentration with two thresholds: above the high one it turns on its "blue" genes, between the two its "white" genes,
below both it stays at the default, "red". The gradient carries **positional information**; the thresholds turn it into
discrete fates.`,
    },
    {
      kind: 'text',
      md: `**The shape of the gradient.** Let molecules be made at $x = 0$, diffuse along $x$ with diffusion coefficient $D$,
and be destroyed everywhere at rate $k$ per second. Adding the decay to the diffusion equation of Fick's-law topic gives

$$\\frac{\\partial c}{\\partial t} = D\\,\\frac{\\partial^2 c}{\\partial x^2} - k\\,c.$$

At steady state the left side is zero, so $D\\,c'' = k\\,c$. The solutions are $e^{\\pm x/\\lambda}$ with $\\lambda^2 = D/k$;
only the decaying one stays finite far from the source, so

$$c(x) = c_0\\,e^{-x/\\lambda}, \\qquad \\lambda = \\sqrt{D/k}.$$

If the source pushes in $j$ molecules per unit area per second at $x = 0$, Fick's law at the boundary, $j = -D\\,c'(0) = D c_0/\\lambda$,
fixes the amplitude: $c_0 = j\\lambda/D$. The **decay length** $\\lambda$ is the distance over which the concentration falls
by a factor $e \\approx 2.7$; it falls tenfold every $\\lambda \\ln 10 \\approx 2.3\\lambda$.`,
    },
    {
      kind: 'check',
      prompt: `Raise the source concentration in this model. Which boundary moves farther, the one near the source or the
one farther away? Watch the width of the white stripe.`,
      figure: 'gradient',
      explanation: `Both boundaries move the same distance. Multiplying an exponential by a constant shifts it sideways. The
distance between fixed thresholds stays the same as long as both crossings remain inside the tissue.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Synthesis, diffusion, degradation.** A source plus diffusion plus uniform decay gives an exponential
$c_0 e^{-x/\\lambda}$ with $\\lambda = \\sqrt{D/k}$. A cell that responds at threshold $T$ sits at the boundary
$x_T = \\lambda\\ln(c_0/T)$. Because the profile is exponential, multiplying the source by $f$ shifts **every** boundary by
the same distance, $\\lambda \\ln f$.`,
    },
    {
      kind: 'text',
      md: `**How long until steady state?** Starting from nothing, the profile near the source settles first. For this model
Berezhkovskii, Sample and Shvartsman (2010) found the local time to approach steady state is

$$\\tau(x) = \\frac{1}{2k}\\left(1 + \\frac{x}{\\lambda}\\right),$$

half a molecular lifetime at the source and growing linearly with distance. A slowly degraded morphogen gives a long
gradient but takes a long time to set up.`,
    },
    {
      kind: 'text',
      md: `**Bicoid, the first morphogen found.** The mother fly places the messenger RNA (mRNA, the gene's working copy) for
a protein called **Bicoid** at the head end of the egg. Bicoid protein is made there and spreads backwards. It is a
transcription factor, so the nuclei it reaches read it directly. Gregor, Wieschaus, Bialek, Tank and colleagues (2007) made
flies whose Bicoid was fused to a **green fluorescent protein** (a jellyfish protein that glows green under blue light;
joined to another protein, it makes that protein visible in a living cell) and measured it in living embryos:

| Quantity | Value |
|---|---|
| Embryo length $L$ | about 490 µm |
| Decay length $\\lambda$ | about 100 µm, roughly a fifth of the embryo |
| Concentration at the head end | 55 nM |
| Concentration in nuclei at mid-embryo | 8 nM, about 690 molecules per nucleus |
| Time to establish the gradient | about 1 hour after fertilisation |
| Spacing of neighbouring nuclei (cycle 14) | about 8 µm |

Bicoid switches on the gene *hunchback* in the front half. Its promoter has seven Bicoid binding sites, and the response
fits a Hill curve (Level 4) with an effective coefficient of about 5, a steep switch whose boundary falls at about 48% of
the embryo's length.`,
    },
    {
      kind: 'text',
      md: `**How precise is it?** Neighbouring nuclei 8 µm apart see Bicoid levels differing by only $1 - e^{-8/100} \\approx 8\\%$.
To behave differently, each must measure its concentration to about 10%. Gregor and colleagues found four independent
measures, the difference between neighbours, the physical noise limit, the noise of the *hunchback* readout, and the
embryo-to-embryo variation of Bicoid, all close to **10%**, and boundaries placed to within 1-2% of the embryo's length.

The link between concentration noise and position error is the slope: an error $\\sigma_c$ in concentration moves the
inferred position by $\\sigma_x = \\sigma_c / |dc/dx|$. For an exponential, $|dc/dx| = c/\\lambda$, so

$$\\sigma_x = \\lambda\\,\\frac{\\sigma_c}{c}.$$

10% concentration noise with $\\lambda = 100$ µm gives $\\sigma_x = 10$ µm, about 2% of the embryo: right at the observed
precision. The Berg-Purcell limit (Level 4: a sensor's accuracy grows with the number of molecules it counts) sets how fast such accuracy can be reached: counting Bicoid molecules
arriving at one nucleus would take about 7,000 s (nearly two hours), while averaging over neighbouring nuclei could bring
this down to about 200 s.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `**The simple model is under strain for Bicoid.** Photobleaching measurements (destroy the fluorescence in a small
patch with a strong light, then time how fast glowing molecules wander back in) gave a diffusion coefficient of only
about 0.3 µm²/s, yet setting up a 100 µm gradient within about 90 minutes would need $D$ well above 2 µm²/s. Later methods
that track the flickering of fluorescence at a single spot found about 7 µm²/s, so the "effective" and local diffusion coefficients differ,
and how Bicoid really spreads (and whether its gradient is at steady state when read) is still argued over. The
exponential shape, the decay length and the precision are measured; the mechanism behind them is less settled.`,
    },
    {
      kind: 'text',
      md: `**Other gradients and the scaling problem.** In the fly's developing wing, Kicheva and colleagues (2007) measured
all the parameters of the signal **Dpp**: $D = 0.10$ µm²/s, $k = 2.52 \\times 10^{-4}$ per second (a half-life of about 45
minutes), and a decay length of 20.2 µm, matching $\\sqrt{D/k} \\approx 20$ µm. The related signal Wingless reaches only about
6 µm.

A French flag should look the same on a small flag and a large one, but $\\lambda = \\sqrt{D/k}$ is fixed by molecular
properties and knows nothing about the size of the tissue. Yet the Bicoid gradient scales with embryo length across fly
species whose eggs differ fivefold in length. Gradients that scale need something extra, such as feedback from the
tissue's size onto $D$, $k$ or the source; how it is done is an open question. Noise at low concentration and the need for
sinks are other standard criticisms of the plain French flag.

Gradients are one way to make pattern. The next topic shows a second way that needs no source at all.`,
    },
  ],
  worked: {
    problem: `A wing-disc signal has $D = 0.10$ µm²/s and $k = 2.52 \\times 10^{-4}$ per second (Dpp). (a) What is its decay
length? (b) Cells switch on a target gene where the concentration exceeds 1/10 of the level at the source. How far out
does the target reach? (c) If the source doubles its output, how far does that boundary move?`,
    steps: [
      '(a) $\\lambda = \\sqrt{D/k} = \\sqrt{0.10 / 2.52 \\times 10^{-4}} = \\sqrt{397}$ µm $\\approx 19.9$ µm.',
      '(b) $c_0 e^{-x/\\lambda} = c_0/10$ gives $x = \\lambda \\ln 10 = 19.9 \\times 2.303 \\approx 45.8$ µm.',
      '(c) Doubling the source multiplies $c_0$ by 2, so the boundary moves out by $\\lambda \\ln 2 = 19.9 \\times 0.693 \\approx 13.8$ µm.',
    ],
    answer: `$\\lambda \\approx 20$ µm (Kicheva and colleagues measured 20.2 µm); the target reaches about 46 µm; doubling the
source pushes it out by about 14 µm, the same shift for every threshold.`,
  },
  problems: [
    {
      id: 'boundary',
      make(rng) {
        const lambda = rng.pick([20, 50, 100, 150])
        const ratio = rng.pick([2, 3, 5, 7, 10, 20])
        const x = lambda * Math.log(ratio)
        return {
          kind: 'numeric',
          prompt: `A morphogen has the steady profile $c(x) = c_0 e^{-x/\\lambda}$ with $\\lambda = ${lambda}$ µm. A target gene is on where
$c$ is above $c_0/${ratio}$. How far from the source, in µm, is the boundary of the target's expression?`,
          answer: x,
          unit: 'µm',
          solution: `$x_T = \\lambda \\ln(c_0/T) = ${lambda} \\times \\ln ${ratio} = ${lambda} \\times ${fmt(Math.log(ratio))} \\approx$ ${num(x)} µm.`,
        }
      },
    },
    {
      id: 'source-dose',
      make(rng) {
        const lambda = rng.pick([20, 50, 100])
        const f = rng.pick([0.5, 1.5, 2, 3, 4])
        const shift = lambda * Math.log(f)
        return {
          kind: 'numeric',
          prompt: `A morphogen gradient has decay length ${lambda} µm. A mutation ${f > 1 ? `multiplies the source's output by ${f}` : `halves the source's output`}. By how many µm does every
threshold boundary shift? (Give a positive number for a shift away from the source, negative for towards it.)`,
          answer: shift,
          unit: 'µm',
          solution: `All boundaries move by $\\lambda \\ln f = ${lambda} \\times \\ln ${f} \\approx$ ${num(shift)} µm.`,
        }
      },
    },
    {
      id: 'positional-error',
      make(rng) {
        const lambda = rng.pick([80, 100, 120])
        const noise = rng.pick([5, 10, 15, 20])
        const L = 490
        const sx = (lambda * noise) / 100
        const pct = (100 * sx) / L
        return {
          kind: 'numeric',
          prompt: `In a ${L} µm embryo, a gradient with decay length ${lambda} µm is read with ${noise}% concentration noise. Using
$\\sigma_x = \\lambda\\,\\sigma_c/c$, what is the position error as a percentage of embryo length?`,
          answer: pct,
          unit: '%',
          solution: `$\\sigma_x = ${lambda} \\times ${noise / 100} = ${fmt(sx)}$ µm, which is ${fmt(sx)}/${L} ≈ ${num(pct)}% of the embryo.`,
        }
      },
    },
    {
      id: 'fit-lambda',
      make(rng) {
        const lambda = rng.pick([20, 40, 60, 100])
        const x1 = rng.pick([20, 50, 100])
        const dx = rng.pick([50, 100, 150])
        const c1 = rng.pick([40, 55, 80])
        const c2 = Number((c1 * Math.exp(-dx / lambda)).toPrecision(3))
        const fit = dx / Math.log(c1 / c2)
        return {
          kind: 'numeric',
          prompt: `A fluorescent morphogen measures ${c1} nM at ${x1} µm from the source and ${fmt(c2)} nM at ${x1 + dx} µm. Assuming an exponential profile,
what is the decay length, in µm?`,
          answer: fit,
          unit: 'µm',
          hint: `Divide the high reading by the low one to cancel the unknown source strength. The natural log of that ratio counts decay lengths.`,
          solution: `$c_1/c_2 = e^{\\Delta x/\\lambda}$, so $\\lambda = \\Delta x / \\ln(c_1/c_2) = ${dx} / \\ln(${c1}/${fmt(c2)}) \\approx$ ${num(fit)} µm.`,
        }
      },
    },
    {
      id: 'neighbours',
      make(rng) {
        const spacing = rng.pick([5, 8, 10])
        const lambda = rng.pick([20, 50, 100, 200])
        const diff = 100 * (1 - Math.exp(-spacing / lambda))
        return {
          kind: 'numeric',
          prompt: `Nuclei ${spacing} µm apart sit on a gradient with decay length ${lambda} µm. By what percentage is the concentration at the farther
nucleus lower than at the nearer one?`,
          answer: diff,
          unit: '%',
          solution: `Ratio $e^{-${spacing}/${lambda}} = ${fmt(Math.exp(-spacing / lambda))}$, so the drop is ${num(diff)}%. ${lambda >= 100 ? 'Shallow gradients demand precise measurement.' : 'A steeper gradient makes neighbours easier to tell apart.'}`,
        }
      },
    },
    {
      id: 'settle-time',
      make(rng) {
        const D = rng.pick([0.1, 0.3, 1, 3])
        const lambda = rng.pick([20, 50, 100])
        const x = rng.pick([0, 50, 100, 200])
        const k = D / (lambda * lambda)
        const tauH = ((1 + x / lambda) / (2 * k)) / 3600
        return {
          kind: 'numeric',
          prompt: `A morphogen with $D = ${D}$ µm²/s forms a gradient of decay length ${lambda} µm. Using $\\tau(x) = (1 + x/\\lambda)/(2k)$ with
$k = D/\\lambda^2$, roughly how many hours does it take the concentration ${x === 0 ? 'at the source' : `${x} µm from the source`} to approach steady state?`,
          answer: tauH,
          unit: 'h',
          solution: `$k = ${D}/${lambda * lambda} = ${fmt(k)}$ /s. $\\tau = (1 + ${x}/${lambda})/(2 \\times ${fmt(k)}) = ${fmt(tauH * 3600)}$ s $\\approx$ ${num(tauH)} h.`,
        }
      },
    },
    {
      id: 'diffusion-up',
      make(rng) {
        const f = rng.pick([4, 9, 16])
        return {
          kind: 'choice',
          prompt: `A mutation makes a morphogen diffuse ${f} times faster without changing its degradation rate. What happens to the gradient?`,
          options: [
            `Its decay length grows ${Math.sqrt(f)}-fold, because $\\lambda = \\sqrt{D/k}$.`,
            `Its decay length grows ${f}-fold, because $\\lambda$ is proportional to $D$.`,
            'Its decay length is unchanged; only the time to reach steady state changes.',
            `Its decay length shrinks ${Math.sqrt(f)}-fold, because faster molecules escape the tissue.`,
          ],
          correct: 0,
          solution: `$\\lambda \\propto \\sqrt{D}$: ${f} times faster diffusion gives a $\\sqrt{${f}} = ${Math.sqrt(f)}$ times longer gradient.`,
        }
      },
    },
    {
      id: 'scaling',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain the scaling problem for the synthesis-diffusion-degradation model and why the Bicoid data make it pressing.',
          modelAnswer: `In the simple model the decay length is $\\sqrt{D/k}$, set by the molecule's diffusion and lifetime, so it does not depend on
the size of the tissue; a bigger embryo would get the same gradient and its boundaries at the same absolute distances, not the same
fractions of its length. But the Bicoid gradient scales with egg length across fly species with fivefold differences in size, so some
additional mechanism must link the gradient to tissue size.`,
          rubric: [
            'States that λ = √(D/k) is fixed by molecular parameters, not tissue size',
            'Explains that proportions would then not be preserved in tissues of different size',
            'Mentions that Bicoid scales across species with different egg lengths',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wolpert (1969), "Positional information and the spatial pattern of cellular differentiation", J. Theor. Biol. 25:1 (PMID 4390734)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/4390734/',
      detail: 'The positional-information idea and the French flag problem.',
    },
    {
      title: 'Wikipedia: French flag model',
      url: 'https://en.wikipedia.org/wiki/French_flag_model',
      detail: 'Wolpert, 1960s; concentration thresholds set blue, white and red (default) fates; Bicoid identified by Nüsslein-Volhard as the first morphogen; criticisms: scaling, noise at low concentration, sinks.',
    },
    {
      title: 'Gregor, Wieschaus, McGregor, Bialek & Tank (2007), "Stability and nuclear dynamics of the Bicoid morphogen gradient", Cell 130:141 (PMC2253672)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2253672/',
      detail: 'Bicoid-eGFP; gradient established about 1 h after fertilisation; λ ~ 100 µm; embryo length ~490 µm; FRAP D = 0.30 ± 0.09 µm²/s; steady state in ~90 min would need D ≫ 2 µm²/s; nuclei double every nine to twelve minutes; gradient scales with embryo length over a fivefold range across dipteran species.',
    },
    {
      title: 'Gregor, Tank, Wieschaus & Bialek (2007), "Probing the limits to positional information", Cell 130:153 (PMC2253670)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2253670/',
      detail: 'c_max = 55 ± 3 nM; mid-embryo 8 ± 1 nM, 690 molecules per nucleus; neighbours ~8 µm apart differ by ~10%; four measures of precision all ~10%; reliability 1-2% of embryo length; Hb boundary at x/L ~ 48%; effective Hill coefficient ~5, seven Bcd sites; Berg-Purcell T ~ 7000 s, ~200 s with spatial averaging.',
    },
    {
      title: 'Müller, Rogers, Yu, Brand & Schier (2013), "Morphogen transport", Development 140:1621 (PMC3621481)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3621481/',
      detail: 'Bicoid effective diffusivity ~0.3 µm²/s by FRAP; local ~7 µm²/s by FCS (Abu-Arish et al. 2010); reassessment ~1 µm²/s.',
    },
    {
      title: 'Wartlick, Kicheva & González-Gaitán (2009), "Morphogen gradient formation", Cold Spring Harb. Perspect. Biol. 1:a001255 (PMC2773637)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2773637/',
      detail: 'Derivation 1/λ² = k/D; Bicoid λ ~100 µm and D ~0.3 µm²/s imply steady state in > 9 h; Dpp half-life estimates ~45 min to ~2 h.',
    },
    {
      title: 'Kicheva et al. (2007), "Kinetics of morphogen gradient formation", Science 315:521',
      url: 'https://publications.mpi-cbg.de/Kicheva_2007_915.pdf',
      detail: 'Dpp: λ = 20.2 ± 5.7 µm, D = 0.10 ± 0.05 µm²/s, k = 2.52 × 10⁻⁴ /s, half-life about 45 min; Wingless λ = 5.8 ± 2.04 µm.',
    },
    {
      title: 'Berezhkovskii, Sample & Shvartsman (2010), "How long does it take to establish a morphogen gradient?", Biophys. J. 99:L59 (PMC2955507)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2955507/',
      detail: 'Semi-infinite domain, boundary source, uniform degradation: τ(x) = (1 + x/λ)/(2k).',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 20, Biological Patterns: Order in Space and Time (morphogen gradients)' },
  ],
}
