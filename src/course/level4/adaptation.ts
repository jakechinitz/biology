import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Sourjik & Berg 2002: fractional change in CheA kinase activity ≈ 35 × change in receptor occupancy. */
const CHEMOTAXIS_GAIN = 35
/** Weber fraction for lifted weight (Wikipedia, Weber–Fechner law): about 5%. */
const WEBER_WEIGHT = 0.05

export const adaptation: Topic = {
  id: 'l4-adaptation',
  level: 4,
  unit: 'signals',
  title: 'Adaptation: responding to change, not level',
  summary:
    'A sensor that resets itself under a steady stimulus can stay sensitive across a vast range. Integral feedback makes the reset exact, as in bacterial chemotaxis, and responding to fold change gives Weber\'s law.',
  prereqs: ['l4-kinase-cascades', 'l4-motifs'],
  minutes: 22,
  why: `A sharp switch has a problem: it is sensitive only near its threshold. Real environments vary over many orders of
magnitude, and what usually matters is whether things are getting better or worse. Cells solve this by adapting, returning to
a set point under any steady input so that only changes register. The bacterial version is exact and robust, and the
reason, integral feedback, is the same principle engineers use in thermostats and cruise control.`,
  body: [
    {
      kind: 'text',
      md: `*E. coli* swims by spinning a few corkscrew-shaped tails, its **flagella**, and steers toward food by comparing the
present with the recent past (the full mechanics are in Level 5; the clip below shows real tracks of swimming cells). It
responds to the amino acid aspartate, a food signal, at concentrations as low as **3.2 nM**, and it senses aspartate over a range of **at least five orders of
magnitude**. A Hill curve with $n = 5$ spans only a 2.4-fold range between 10% and 90%; even a simple binding curve covers
less than two decades. No fixed curve could do this.

The answer is **adaptation**: after a step in attractant the cell's behaviour changes, then returns to its prestimulus level
even though the attractant stays high. The response encodes the *change*. When the return is complete, adaptation is called
**exact** (or perfect).`,
    },
    { kind: 'media', id: 'ecoli-run-tumble-wilson' },
    {
      kind: 'text',
      md: `**The chemotaxis circuit in brief.** Receptors in the membrane control a kinase, CheA, which phosphorylates the
messenger CheY; phosphorylated CheY makes the rotary motors at the base of the flagella reverse, so the cell **tumbles** and picks a new direction.
Attractant binding lowers kinase activity $A$, so the cell tumbles less and keeps swimming up the gradient. Two enzymes then
reset the receptors: **CheR** adds methyl groups, which raise activity, and **CheB** removes them.

The receptors also amplify. Sourjik and Berg (2002) measured kinase activity in living cells by fluorescence and found that
the fractional change in activity is about **35 times** the change in receptor occupancy. A swimming cell can respond to a
change in occupancy of a few tenths of a percent.`,
    },
    {
      kind: 'text',
      md: `**Why the reset is exact.** Barkai and Leibler (1997) noticed two facts: CheR works at saturation, adding methyl
groups at a constant rate $V_R$; and CheB removes them only from *active* receptors, at a rate proportional to activity.
So the methylation level $m$ obeys

$$\\frac{dm}{dt} = V_R - V_B\\,A.$$

At steady state $dm/dt = 0$, which forces

$$A^* = \\frac{V_R}{V_B}.$$

Ligand does not appear. Whatever the background, methylation drifts until activity is back at exactly $A^*$.`,
    },
    {
      kind: 'text',
      md: `Integrate the equation and the logic becomes visible:

$$m(t) = m(0) - V_B \\int_0^t \\big(A(s) - A^*\\big)\\,ds.$$

The methylation level is a running **integral of the error**, the accumulated difference between activity and its set point.
Integral control is a standard engineering idea: a controller that keeps adding up the error cannot rest until the error is zero.
Yi, Huang, Simon and Doyle (2000) showed that the chemotaxis network is an integral controller and argued that some form of
integral feedback is necessary for adaptation to be both exact and robust.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Integral feedback: if a slow variable changes at a rate proportional to (set point − output), the only steady
state has output exactly at the set point, independent of the input and of most parameters. In chemotaxis the slow
variable is receptor methylation.`,
    },
    {
      kind: 'text',
      md: `**Robust, not fine-tuned.** Alon, Surette, Barkai and Leibler (1999) tested the prediction by changing the levels of
chemotaxis proteins inside cells. The **precision** of adaptation stayed essentially exact across these changes, while the
**adaptation time** and the steady tumbling rate varied strongly. That is the signature of integral feedback: the set point is
built into the wiring ($V_R/V_B$ and the rule that CheB reads activity), while how fast the system gets there depends on the
parameters.`,
    },
    {
      kind: 'text',
      md: `**A second way to adapt.** Ma, Tang, Lim and colleagues (2009) searched all 16,038 possible networks of three nodes for
designs that adapt well. Only two core designs did so robustly:

| Design | How it adapts |
|---|---|
| **Negative feedback with a buffering node** | The output drives a slow node that pushes back on it (integral feedback, as in chemotaxis) |
| **Incoherent feed-forward loop with a proportioner node** | The input activates the output directly and also, more slowly, activates something that inhibits it |

The incoherent feed-forward loop is the pulse generator of the motifs topic. If the output is proportional to $u/v$, where $v$
is a repressor that slowly comes to track the input $u$, then a step in $u$ produces a pulse whose height is the **ratio** of new
to old input, after which $u/v$ returns to its old value.`,
    },
    { kind: 'sim', sim: 'chemotaxis', caption: 'Each cell compares the attractant level now with its memory of about a second ago and tumbles less while things improve. Turn chemotaxis off and the cells spread evenly; turn it on and they drift up the gradient although none of them ever measures the gradient across its body.' },
    {
      kind: 'text',
      md: `**Weber's law and fold-change detection.** In the 19th century Ernst Weber found that the smallest change people can
notice in a stimulus is a fixed fraction of the stimulus: about 5% for lifted weight, so 105 g can be told from 100 g, and 1050
g from 1000 g. A sensor that obeys **Weber's law** responds to relative change.

A stronger property is **fold-change detection** (Shoval, Alon and colleagues, 2010): the *entire* response, its amplitude and
its time course, depends only on the fold change in input. Scale the background and the stimulus together and the response is
unchanged. Fold-change detection implies exact adaptation and Weber's law, but those two alone do not guarantee it.`,
    },
    {
      kind: 'text',
      md: `Lazova, Shimizu and colleagues (2011) found that *E. coli* chemotaxis has this property. Over two ranges of the
attractant methylaspartate (an aspartate mimic the cells sense but do not eat), about 0.018 to 0.23 mM and about 0.82 to 10.3 mM, the cells' signalling response to a given
fold change was the same whatever the background, and their measurements spanned a roughly 30,000-fold range of backgrounds.

Why would a bacterium want this? Near a food source that releases attractant which spreads and decays, concentration often
falls off roughly exponentially with distance. In an exponential profile a run of fixed length always multiplies the
concentration by the same factor, however far from the source the cell is. A fold-change detector therefore sees the same
signal everywhere along the climb.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Exact adaptation of the *output* does not mean nothing has changed inside. The methylation level, or the repressor
in a feed-forward loop, carries a record of the background. Remove the attractant suddenly and the adapted cell overreacts
in the opposite direction until methylation catches up.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `*E. coli*: responds to **3.2 nM** aspartate, senses over **at least 5 decades**, kinase gain **about 35**. Weber fraction
for weight **about 5%**. Fold-change detection measured over a **30,000-fold** range of backgrounds.`,
    },
  ],
  worked: {
    problem: `Linearise the chemotaxis circuit near its operating point: activity $A = a\\,m - b\\,L$, with
$dm/dt = V_R - V_B A$. Take $a = 0.5$, $b = 0.2$ per µM, $V_R = 0.3$ per s and $V_B = 1$ per s. The cell is adapted when attractant
steps up by 1 µM. Find the set-point activity, the immediate change in activity, the adaptation time, and the change in
methylation once adapted.`,
    steps: [
      'Set point: $A^* = V_R/V_B = 0.3/1 = 0.3$, before and after the step.',
      'Immediately, methylation has not changed, so $A$ falls by $b\\,\\Delta L = 0.2 \\times 1 = 0.2$, from 0.3 to 0.1.',
      'Recovery: $dA/dt = a\\,dm/dt = -a V_B (A - A^*)$, so the deviation decays as $e^{-t/\\tau}$ with $\\tau = 1/(a V_B) = 1/(0.5 \\times 1) = 2$ s.',
      'Once adapted $A$ is back at $A^*$, so $a\\,\\Delta m = b\\,\\Delta L$: $\\Delta m = 0.2 \\times 1/0.5 = 0.4$ units of methylation.',
    ],
    answer: `Activity drops from 0.3 to 0.1, recovers with a 2-second time constant, and settles at exactly 0.3 again. The lasting
record of the step is a methylation level 0.4 units higher. Doubling $V_B$ would halve the adaptation time but leave the
precision exact.`,
  },
  problems: [
    {
      id: 'set-point',
      make(rng) {
        const vr = rng.pick([0.1, 0.2, 0.3, 0.5])
        const vb = rng.pick([0.5, 1, 2, 4])
        const L = rng.pick([1, 10, 100, 1000])
        return {
          kind: 'numeric',
          prompt: `In an integral-feedback circuit, methylation changes as $dm/dt = V_R - V_B A$ with $V_R = ${vr}$ per s and $V_B = ${vb}$ per s.
The cell has been sitting in ${L} µM attractant for a long time. What is its kinase activity $A$?`,
          answer: vr / vb,
          solution: `At steady state $dm/dt = 0$, so $A = V_R/V_B = ${vr}/${vb} =$ ${num(vr / vb)}. The attractant level (${L} µM) does not enter: that is exact adaptation.`,
        }
      },
    },
    {
      id: 'recovery',
      make(rng) {
        const a = rng.pick([0.25, 0.5, 1])
        const vb = rng.pick([0.5, 1, 2])
        const tau = 1 / (a * vb)
        const t = rng.pick([1, 2, 5])
        const recovered = 1 - Math.exp(-t / tau)
        return {
          kind: 'numeric',
          prompt: `In the linearised chemotaxis model $A = a\\,m - b\\,L$, $dm/dt = V_R - V_B A$, with $a = ${a}$ and $V_B = ${vb}$ per s, what percentage of the
initial drop in activity has been recovered ${t} s after a step in attractant?`,
          answer: 100 * recovered,
          unit: '%',
          solution: `The deviation decays with $\\tau = 1/(a V_B) = 1/(${a} \\times ${vb}) = ${fmt(tau)}$ s. Recovered: $1 - e^{-${t}/${fmt(tau)}} = 1 - ${fmt(Math.exp(-t / tau))} =$ ${num(100 * recovered)}%.`,
          hint: '$dA/dt = a\\,dm/dt$ when L is constant after the step.',
        }
      },
    },
    {
      id: 'methylation-shift',
      make(rng) {
        const a = rng.pick([0.25, 0.5, 1, 2])
        const b = rng.pick([0.1, 0.2, 0.5])
        const dL = rng.pick([1, 2, 5, 10])
        const dm = (b * dL) / a
        return {
          kind: 'numeric',
          prompt: `With activity $A = a\\,m - b\\,L$ ($a = ${a}$, $b = ${b}$ per µM) and exact adaptation, attractant rises by ${dL} µM and the cell fully adapts.
By how many units has methylation $m$ changed?`,
          answer: dm,
          unit: 'units',
          solution: `Adapted means $A$ is back at its set point, so $a\\,\\Delta m = b\\,\\Delta L$: $\\Delta m = ${b} \\times ${dL}/${a} =$ ${num(dm)}. The memory of the background lives in $m$.`,
        }
      },
    },
    {
      id: 'weber',
      make(rng) {
        const base = rng.pick([50, 200, 1000, 5000])
        const jnd = WEBER_WEIGHT * base
        return {
          kind: 'numeric',
          prompt: `Weber's law for lifted weight has a Weber fraction of about 5%. Holding ${base} g, what is the smallest extra weight a person can
just notice, in grams?`,
          answer: jnd,
          unit: 'g',
          solution: `$\\Delta S = 0.05 \\times ${base} =$ ${num(jnd)} g. The just-noticeable change grows in proportion to the background.`,
        }
      },
    },
    {
      id: 'gain',
      make(rng) {
        const Kd = rng.pick([1, 5, 20])
        const c = rng.pick([1, 5, 20, 50])
        const stepPct = rng.pick([1, 2, 5])
        const c2 = c * (1 + stepPct / 100)
        const dTheta = c2 / (c2 + Kd) - c / (c + Kd)
        const response = CHEMOTAXIS_GAIN * dTheta
        return {
          kind: 'numeric',
          prompt: `Receptors with $K_d = ${Kd}$ µM sit in ${c} µM attractant, which then rises by ${stepPct}%. Kinase activity changes by a fraction equal to
${CHEMOTAXIS_GAIN} times the change in the fraction of receptors occupied. By what percentage does kinase activity change?`,
          answer: 100 * response,
          unit: '%',
          tolerance: 0.06,
          solution: `Occupancy before: $${c}/(${c} + ${Kd}) = ${fmt(c / (c + Kd), 4)}$. After: $${fmt(c2, 4)}/(${fmt(c2, 4)} + ${Kd}) = ${fmt(c2 / (c2 + Kd), 4)}$.
Change in occupancy: $${fmt(dTheta, 3)}$. Kinase change: $${CHEMOTAXIS_GAIN} \\times ${fmt(dTheta, 3)} \\approx$ ${num(100 * response)}%.
${c / Kd >= 5 ? 'Far above $K_d$ the receptors are nearly full and respond weakly; adaptation of receptor sensitivity (via methylation) is how real cells avoid this.' : c / Kd <= 0.2 ? 'Far below $K_d$ few receptors are occupied, so the change in occupancy is small.' : 'Near $K_d$ the change in occupancy, $\\theta(1-\\theta)\\,\\Delta c/c$, is close to its largest.'}`,
        }
      },
    },
    {
      id: 'exponential-gradient',
      make(rng) {
        const lambda = rng.pick([50, 100, 200, 500])
        const run = rng.pick([10, 20, 30])
        const fold = Math.exp(run / lambda)
        return {
          kind: 'numeric',
          prompt: `Attractant falls off exponentially from a source, $c(x) = c_0 e^{-x/\\lambda}$ with $\\lambda = ${lambda}$ µm. A bacterium swims ${run} µm straight toward
the source. By what percentage does the concentration it experiences rise? (Notice whether the answer depends on where it starts.)`,
          answer: 100 * (fold - 1),
          unit: '%',
          solution: `$c(x - ${run})/c(x) = e^{${run}/${lambda}} = ${fmt(fold, 4)}$, a rise of ${num(100 * (fold - 1))}%, the same wherever the cell starts. A fold-change
detector therefore gets the same signal near the source and far from it.`,
        }
      },
    },
    {
      id: 'barkai-leibler',
      make() {
        return {
          kind: 'choice',
          prompt: 'In the Barkai-Leibler model of chemotaxis, what makes adaptation exact?',
          options: [
            'CheR methylates at a constant, saturated rate, while CheB demethylates only active receptors, so the only steady state has a fixed activity.',
            'CheR and CheB are present in exactly equal amounts, so methylation and demethylation always cancel.',
            'Attractant binding is weak, so receptors are never more than slightly occupied.',
            'The kinase CheA is inactivated by attractant for a fixed time and then recovers on its own.',
          ],
          correct: 0,
          solution: '$dm/dt = V_R - V_B A$ vanishes only at $A = V_R/V_B$. No balance of protein levels is needed; changing CheR or CheB moves the set point and speed, but adaptation remains exact.',
        }
      },
    },
    {
      id: 'robust-property',
      make() {
        return {
          kind: 'choice',
          prompt: 'Alon and colleagues changed the levels of chemotaxis proteins in *E. coli*. Which property stayed essentially fixed?',
          options: [
            'The precision of adaptation: activity returned to its prestimulus level.',
            'The adaptation time: every strain took the same time to recover.',
            'The steady tumbling frequency: every strain tumbled at the same rate.',
            'The size of the initial response: every strain reacted equally strongly.',
          ],
          correct: 0,
          solution: 'Exactness of adaptation is a structural property of integral feedback and stayed robust. Adaptation time and steady-state behaviour depend on parameters and varied strongly.',
        }
      },
    },
    {
      id: 'fcd',
      make() {
        return {
          kind: 'choice',
          prompt: 'A fold-change detector is adapted to 1 µM attractant when the level jumps to 3 µM. Which later step gives an identical response?',
          options: [
            'From 10 µM to 30 µM, after adapting to 10 µM.',
            'From 10 µM to 12 µM, after adapting to 10 µM (the same 2 µM increase).',
            'From 1 µM to 30 µM, since only the final level matters.',
            'Any step at all, because an adapted sensor always gives the same response.',
          ],
          correct: 0,
          solution: 'Fold-change detection responds only to the ratio of new to old input: 3/1 and 30/10 are both threefold. The same absolute increase at a higher background is a smaller fold change and gives a smaller response.',
        }
      },
    },
    {
      id: 'why-integral',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain why integral feedback gives exact adaptation that does not depend on fine-tuning the levels of the proteins involved.',
          modelAnswer: `In integral feedback a slow variable, such as receptor methylation, changes at a rate proportional to the
difference between the output and a set point, so it keeps accumulating the error. The system can only stop changing when
that difference is zero, so at steady state the output sits exactly at the set point whatever the input. Protein levels
change the set point's value and how fast it is reached, but not the fact that the error is driven to zero.`,
          rubric: [
            'Describes a variable that integrates (accumulates) the error between output and set point',
            'States that steady state requires the error to be zero, independent of the input',
            'Explains that parameters affect speed or set point but not the exactness',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Mao, Cremer & Manson, "A sensitive, versatile microfluidic assay for bacterial chemotaxis", PNAS 100:5449 (2003)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC154365',
      detail: 'Wild-type E. coli responded significantly to 3.2 nM L-aspartate, three orders of magnitude below the capillary assay limit (≈ 1 µM).',
    },
    {
      title: 'Commentary on Sourjik & Berg 2002, PNAS 99 (2002), PMC117503',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC117503/',
      detail: 'E. coli senses aspartate over a range of at least 5 orders of magnitude in concentration; front-end amplification about 35.',
    },
    {
      title: 'Sourjik & Berg, "Receptor sensitivity in bacterial chemotaxis", PNAS 99:123 (2002)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC117525/',
      detail: 'Fractional change in kinase activity about 35 times the change in fractional receptor occupancy (37 ± 9); swimming-cell step changes occupancy by about 0.003, tethered-cell step by 0.002.',
    },
    {
      title: 'Barkai & Leibler, "Robustness in simple biochemical networks", Nature 387:913 (1997)',
      url: 'https://www.physics.uci.edu/~tritz/BP06/Barkai97.pdf',
      detail: 'CheB demethylates only active receptors; CheR works at saturation; steady-state activity independent of ligand; adaptation robust without fine-tuning.',
    },
    {
      title: 'Yi, Huang, Simon & Doyle, "Robust perfect adaptation in bacterial chemotaxis through integral feedback control", PNAS 97:4649 (2000)',
      url: 'https://authors.library.caltech.edu/999',
      detail: 'Integral control is structurally inherent in the Barkai-Leibler model and some form of integral control is necessary for robust perfect adaptation.',
    },
    {
      title: 'Alon, Surette, Barkai & Leibler, "Robustness in bacterial chemotaxis", Nature 397:168 (1999)',
      url: 'https://www.nature.com/articles/16483',
      detail: 'Precision of adaptation robust to changes in protein concentrations; adaptation time and steady-state behaviour vary strongly.',
    },
    {
      title: 'Ma, Trusina, El-Samad, Lim & Tang, "Defining network topologies that can achieve biochemical adaptation", Cell 138:760 (2009)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3068210',
      detail: '16,038 possible three-node topologies; two core robust designs: negative feedback loop with a buffering node, incoherent feedforward loop with a proportioner node.',
    },
    {
      title: 'Shoval et al., "Fold-change detection and scalar symmetry of sensory input fields", PNAS 107:15995 (2010)',
      url: 'https://authors.library.caltech.edu/58274',
      detail: 'Response whose entire shape depends only on fold changes in input; FCD entails exact adaptation and Weber\'s law, which are not sufficient for FCD.',
    },
    {
      title: 'Lazova, Ahmed, Bellomo, Stocker & Shimizu, "Response rescaling in bacterial chemotaxis", PNAS 108:13870 (2011)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3158140',
      detail: 'FCD in E. coli chemotaxis over MeAsp backgrounds of about 0.018-0.23 mM and 0.82-10.3 mM; FRET data over a ~30,000-fold range of backgrounds.',
    },
    {
      title: 'Wikipedia: Weber-Fechner law',
      url: 'https://en.wikipedia.org/wiki/Weber%E2%80%93Fechner_law',
      detail: 'JND proportional to the pre-existing stimulus; weight example: 5% (105 g distinguishable from 100 g); Weber 1795-1878.',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'General reference: robustness of bacterial chemotaxis, exact adaptation and fold-change detection' },
  ],
  media: ['ecoli-run-tumble-wilson'],
}
