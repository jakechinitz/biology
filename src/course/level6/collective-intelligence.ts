import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** `fmt` without the surrounding dollars, for numbers that sit inside a larger math expression. */
const plain = (value: number) => fmt(value)

export const collectiveIntelligence: Topic = {
  id: 'l6-collective-intelligence',
  level: 6,
  unit: 'bioelectric',
  title: 'Cells with goals: Levin\'s collective intelligence',
  summary:
    'Tadpoles whose faces are scrambled rebuild roughly normal faces by unusual routes, and a tail eye can feed a brain that never expected one. Michael Levin reads this as goal-seeking at the tissue level; the experiments are solid, the vocabulary is contested.',
  prereqs: ['l6-regeneration'],
  minutes: 25,
  confidence: 'contested',
  why: `Regeneration showed that a tissue can rebuild a missing part. The harder question is what it is rebuilding
*towards*: whether a group of cells behaves like a control system with a target shape, and whether the words we use
for brains are the right words for it. This is the most contested topic in the course, and it is worth doing carefully,
because the experiments are strong, the interpretation is argued over by serious people, and the distinction between
the two is the skill this topic teaches.`,
  body: [
    {
      kind: 'text',
      md: `**An experiment to start from.** Laura Vandenberg, Dany Adams and Michael Levin injected frog embryos, at
the one- or two-cell stage, with messenger RNA encoding a broken version of one subunit of the proton pump that cells
use to push hydrogen ions across their membranes. Injecting a single cell of a two-cell embryo put the damage on one
side of the animal, so each tadpole was its own control.

The results were faces built wrong: jaws and gill arches in the wrong place or wrong shape, misplaced nostrils,
displaced eyes, missing or misplaced otoliths (the small mineral grains an animal uses to sense gravity). The
newspapers called them Picasso tadpoles.

Then the animals were left to grow for months, and measured again. By about day 50 to 130 the geometry of the
perturbed faces, seen from above, could no longer be told apart from normal ones. Of seven froglets whose jaws and
gill arches had been malformed, only one still showed any outwardly visible deviation, a small jaw protrusion.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The same paper is careful about what did **not** correct. Misshapen eyes rarely changed shape, even over
months. Missing otoliths were never regenerated. Nostrils moved to normal positions but kept abnormal strands of
tissue tying them to the eye, and the dorsal measurements separated again in the oldest group. The most badly
affected tadpoles were left out of the analysis because they failed to thrive. This is partial normalisation of some
structures, not a tissue that can fix anything.`,
    },
    {
      kind: 'text',
      md: `**Why it is interesting anyway.** A developmental programme that simply ran a fixed sequence of local rules
would produce a mis-built face and stop. Here organs moved along paths they never take in normal development, and
stopped at roughly the right place. That is the signature of a system with a **setpoint**: not a fixed route, but a
target, approached by whatever route is available.

The word for that in engineering is **negative feedback**: measure the difference between the current state and a
desired state, act to reduce it. The temperature in a house with a thermostat follows no fixed trajectory; it ends up
at 20 °C from above or below. Levin calls the biological version **anatomical homeostasis**: tissues holding a target
shape the way a body holds a target temperature.`,
    },
    {
      kind: 'check',
      prompt: `Two tadpoles end up with jaws in the usual position. One jaw began too far forward and one too far back.
What would you want to see in the intervening frames?`,
      explanation: `Measure each jaw relative to the rest of its growing face. Corrections in opposite directions would
challenge a rule that just moves every jaw the same way. Even then, local feedback could produce the
corrections without a mental picture of a face.`,
    },
    {
      kind: 'media',
      id: 'frog-electric-face-tufts',
      caption:
        'Real microscopy, not a drawing: a voltage-sensitive dye on a living frog embryo, from the Levin lab at Tufts. The bright pattern is a map of membrane voltage, and it appears in the shape of a face before the face exists. Where that pattern comes from and what it controls is the subject of the bioelectric topic; here it matters as the physical layer a tissue-level setpoint could be stored in.',
    },
    {
      kind: 'text',
      md: `**The strong hypothesis.** Levin's claim, set out in "The computational boundary of a self" (2019) and
expanded as TAME (2022), has three parts.

1. **Goal-directedness, in the cybernetic sense only.** He is explicit that this means error-reducing feedback to a
   setpoint, "non-magical", as in control theory, and that he makes no claim about consciousness or felt experience.
2. **It is a matter of degree, not a kind.** The useful measure is what he calls the **cognitive light cone**: the
   span of space and time over which a system can sense and act, and therefore the size of goal it can pursue. A
   single cell's cone is microns and minutes; a planarian's covers its whole body shape; a human's extends to
   decades and continents. Nothing in the definition requires neurons.
3. **Problem-solving happens in spaces that are not physical space.** Planaria exposed to barium, a poison that
   wrecks a flatworm's head, regrow heads that tolerate it, by shifting the expression of a relatively small number
   of genes: a move through *transcriptional* space. A tadpole fixing its face moves through *morphospace*, the space
   of possible anatomies. Levin borrows William James's test for minimal mentality: the same end reached by different
   means.`,
    },
    {
      kind: 'text',
      md: `**A second experiment, to show how far the flexibility goes.** Douglas Blackiston and Levin grafted eye
primordia (the clump of tissue that becomes an eye) onto the trunks and tails of tadpoles. Eyes formed in 95% of 230
grafts, anywhere along the body except the very tip of the tail.

Of 134 animals imaged, half had no nerve fibres growing out of the ectopic eye at all; 26% sent fibres towards the
stomach, 24% into the trunk towards the spine, and only six animals had bundles reaching the spinal cord directly. In
none of them did fibres reach the head.

Then the tadpoles were given a learning task with a light cue and a mild shock. Results, over two days:

| Group | Learned |
|---|---|
| Normal eyes | 40% |
| No eyes (36 animals) | 0 |
| Tail eye, no nerve outgrowth | 1 individual |
| Tail eye, fibres to the stomach (32 animals) | 0 |
| Tail eye, fibres into trunk and spine (31 animals) | 6 (19%) |

So a brain that has never had an eye in that position, receiving visual information through the spinal cord by an
unplanned route, can sometimes use it. Nothing was engineered to make this work: the nervous system made sense of a
signal arriving on the wrong cable.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Two experimental facts carry this topic, and neither is seriously disputed: perturbed anatomy can be
corrected by non-standard routes, and the body can make use of parts in places evolution never put them. What is
disputed is whether calling this *cognition*, *goals* and *intelligence* adds anything beyond the mechanisms.`,
    },
    {
      kind: 'text',
      md: `**Sorting the claim into layers.** It helps to write out which layer a statement lives in.

| Layer | Example | Status |
|---|---|---|
| Observation | Perturbed tadpole faces become geometrically indistinguishable from normal ones by day 50-130 | Measured |
| Mechanism | Membrane voltage patterns and gap-junction coupling carry information about shape across a tissue | Partly established, active research |
| Model | The tissue behaves as a feedback controller with a target morphology | A model: fits these data, not yet a quantitative theory with a measured setpoint |
| Framing | The tissue is an agent with goals, a Self with a cognitive light cone | Interpretation, and the contested part |

Levin himself defends the framing pragmatically: it is worth keeping if it leads to experiments and control that the
alternative does not, and he grants that the bioelectric hypotheses can be tested by someone who rejects the
"minds everywhere" language entirely.`,
    },
    {
      kind: 'text',
      md: `**The main criticism.** James DiFrisco and Richard Gawne put it directly in a 2025 paper titled
"Biological agency: a concept without a research program". Their argument, in three moves:

- Goal-directedness in organisms without nervous systems is what adaptation by natural selection produces; calling it
  agency renames the thing that needs explaining instead of explaining it.
- The phenomena cited can be accounted for by multiscale feedback mechanisms that evolved under selection, which is
  the ordinary mechanistic vocabulary.
- The agency framing is, in their phrase, "cryptically cognitive": it imports a psychological style of explanation
  for systems without minds, and generates no testable predictions of its own.

A fair reading of the field as of 2026: the mechanisms are a live and productive research programme, and whether the
cognitive vocabulary earns its keep is an open question that will be settled by whether it predicts something the
mechanistic account misses. Notice what is **not** at issue: nobody disputes that the tadpoles' faces improved.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Two mistakes to avoid in opposite directions. Dismissing the experiments because the language is
anthropomorphic throws away real results. Accepting the language because the experiments are striking confuses a
vocabulary with a mechanism. A setpoint, if it exists, is a physical thing that should be measurable and changeable,
and the field's best work is the work that measures and changes it.`,
    },
    {
      kind: 'text',
      md: `**What would settle it.** A target morphology stored in a tissue would be a physical state, not a
tendency, and it should be possible to read it out and to rewrite it. The two-headed planaria of the regeneration
topic are the nearest thing: a worm whose stored target has apparently been changed without changing its genome, and
which keeps rebuilding the altered shape after further cutting. A quantitative version, a measured error signal with
a gain and a time constant, is what the field does not yet have, and what would promote the model line of the table
above from "fits these data" to a theory with numbers in it.

The next topic goes the other way round: instead of perturbing an animal, take cells out of one and see what they
build when nothing tells them to be a frog.`,
    },
  ],
  worked: {
    problem: `Treat a tissue correcting its shape as a first-order controller: the error $e$ (the distance of a
structure from its correct position) decays as $e(t) = e_0 e^{-t/\\tau}$. A perturbed jaw starts 40% of a head-width
from its correct place, and the groups become statistically indistinguishable once the error falls below 5%.
(a) If the measurement says indistinguishable by day 60, what time constant does that imply? (b) With that $\\tau$,
how long would a 10% error take to correct? (c) What observation would make this model wrong?`,
    steps: [
      '(a) $0.05 = 0.40\\,e^{-60/\\tau}$, so $e^{-60/\\tau} = 0.125$ and $\\tau = 60/\\ln(8) = 60/2.079 \\approx 28.9$ days.',
      '(b) $t = \\tau \\ln(0.10/0.05) = 28.9 \\times 0.693 \\approx 20$ days.',
      '(c) A structure that corrects at a rate independent of how far off it is, or one that overshoots and oscillates, needs a different model; the paper in fact reports the jaw angle overshooting, which a pure first-order decay cannot do.',
    ],
    answer: `About a 29-day time constant, and about 20 days to clear a 10% error. Note what this exercise is and is
not. It is a way to turn "the face got better" into a number that could be compared between treatments, and that is
how a feedback claim becomes testable. It is not a measurement of a real control loop: the published analysis
compares landmark geometry between groups at intervals, not an error decaying in one animal, and the authors
themselves describe their proposed mechanism as unknown at the molecular level.`,
  },
  problems: [
    {
      id: 'error-decay',
      make(rng) {
        const start = rng.pick([20, 30, 40, 50])
        const threshold = rng.pick([2, 5])
        const tau = rng.pick([10, 20, 30, 40])
        const days = tau * Math.log(start / threshold)
        return {
          kind: 'numeric',
          prompt: `A displaced facial structure starts ${start}% of a head-width from its correct position, and the
error decays as $e^{-t/\\tau}$ with $\\tau = ${tau}$ days. How many days until the error falls below ${threshold}%?`,
          answer: days,
          unit: 'days',
          solution: `$t = \\tau \\ln(${start}/${threshold}) = ${tau} \\times ${plain(Math.log(start / threshold))}
\\approx ${plain(days)}$ days.`,
        }
      },
    },
    {
      id: 'tau-from-data',
      make(rng) {
        const start = rng.pick([30, 40, 60])
        const end = rng.pick([3, 5, 10])
        const days = rng.pick([30, 60, 90, 120])
        const tau = days / Math.log(start / end)
        return {
          kind: 'numeric',
          prompt: `An error of ${start}% has fallen to ${end}% after ${days} days. Assuming exponential decay, what is
the time constant $\\tau$, in days?`,
          answer: tau,
          unit: 'days',
          solution: `$\\tau = t/\\ln(e_0/e) = ${days}/\\ln(${start}/${end}) = ${days}/${plain(Math.log(start / end))}
\\approx ${plain(tau)}$ days.`,
          hint: 'Take logs of $e = e_0 e^{-t/\\tau}$.',
        }
      },
    },
    {
      id: 'ectopic-eye-learning',
      make(rng) {
        const cohort = rng.pick([60, 100, 150, 200])
        const expected = (cohort * 6) / 31
        return {
          kind: 'numeric',
          prompt: `In the ectopic-eye experiment, 6 of 31 tadpoles whose tail eye sent nerve fibres into the trunk
learned the light-and-shock task on both days. If the experiment were repeated with ${cohort} such tadpoles, how many
would you expect to learn?`,
          answer: expected,
          unit: 'tadpoles',
          solution: `$6/31 =$ ${num((6 / 31) * 100)}%, so ${cohort} × 6/31 $\\approx$ ${num(expected)} tadpoles. For
comparison, 40% of normal-eyed animals learned, and none of the 36 eyeless animals or the 32 whose tail eye innervated
the stomach did.`,
        }
      },
    },
    {
      id: 'innervation-counts',
      make(rng) {
        const total = 134
        const route = rng.pick([
          { pct: 50, what: 'no nerve fibres leaving the ectopic eye' },
          { pct: 26, what: 'fibres growing towards the stomach' },
          { pct: 24, what: 'fibres growing into the trunk towards the spine' },
        ])
        const count = (route.pct / 100) * total
        return {
          kind: 'numeric',
          prompt: `Of ${total} tadpoles with a grafted eye that were imaged, ${route.pct}% had ${route.what}. About how
many animals is that?`,
          answer: count,
          unit: 'animals',
          solution: `$${route.pct}\\% \\times ${total} =$ ${num(count)} animals. Only six of the ${total} had fibre
bundles reaching the spinal cord directly, and none reached the head.`,
        }
      },
    },
    {
      id: 'light-cone',
      make(rng) {
        const cell = rng.pick([10, 50, 100])
        const animal = rng.pick([0.1, 1, 10])
        const ratio = (animal * 1e6) / cell
        return {
          kind: 'numeric',
          prompt: `In Levin's "cognitive light cone" bookkeeping, a single cell can sense and act over about ${cell} µm,
while a whole animal acts over about ${animal} m. By what factor do the two spatial ranges differ?`,
          answer: ratio,
          unit: '×',
          solution: `${animal} m is ${num(animal * 1e6)} µm, so the ratio is ${num(animal * 1e6)} / ${cell} =
${num(ratio)}. The light cone is a bookkeeping device for comparing the scale of goals a system could have, not a
measurement of anything.`,
        }
      },
    },
    {
      id: 'observation-vs-interpretation',
      make(rng) {
        const items = [
          {
            claim: 'Perturbed tadpole faces became geometrically indistinguishable from normal ones between days 51 and 130.',
            answer: 'Observation: a measurement reported in the paper.',
          },
          {
            claim: 'The tissue is an agent pursuing a goal state in morphospace.',
            answer: 'Interpretation: a framing that the measurement is consistent with but does not establish.',
          },
          {
            claim: 'Eyes grafted onto the tail formed in 95% of 230 attempts.',
            answer: 'Observation: a measurement reported in the paper.',
          },
          {
            claim: 'A tissue stores a target morphology and reduces the error between its current and target shape.',
            answer: 'Model: a feedback description that fits the data and is not yet measured as a setpoint and a gain.',
          },
        ]
        const chosen = rng.pick(items)
        const options = [
          'Observation: a measurement reported in the paper.',
          'Model: a feedback description that fits the data and is not yet measured as a setpoint and a gain.',
          'Interpretation: a framing that the measurement is consistent with but does not establish.',
          'Mechanism: a molecular pathway shown to carry the signal.',
        ]
        return {
          kind: 'choice',
          prompt: `"${chosen.claim}" Which layer is this?`,
          options,
          correct: options.indexOf(chosen.answer),
          solution:
            'Keeping the layers apart is the whole discipline of this topic: measurement, mechanism, model, framing. The experiments sit in the first; the contested claims sit in the last.',
        }
      },
    },
    {
      id: 'critique',
      make() {
        return {
          kind: 'choice',
          prompt: 'What is the core of DiFrisco and Gawne\'s 2025 objection to the biological agency framing?',
          options: [
            'Goal-directedness in organisms without nervous systems is what selection produces, the phenomena are covered by multiscale feedback mechanisms, and the agency language adds no testable predictions.',
            'The experiments on tadpoles and planaria have failed to replicate.',
            'Cells cannot carry information about shape, because bioelectric signals are too slow.',
            'Only systems with consciousness can be said to have goals, and Levin claims the cells are conscious.',
          ],
          correct: 0,
          solution:
            'Their paper is a critique of the vocabulary and its explanatory payoff, not of the data. Levin, for his part, explicitly disclaims any claim about consciousness and defends the framing by its experimental usefulness.',
        }
      },
    },
    {
      id: 'experiment-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the Picasso-tadpole experiment in order.',
          items: [
            'Inject messenger RNA for a broken proton-pump subunit into one cell of a one- or two-cell frog embryo, so the damage falls on one side',
            'Score the faces as soon as they form, at the tadpole stage a few days after fertilisation, and record which structures are misplaced',
            'Raise the animals for months, photographing and measuring the same landmarks at intervals',
            'Compare the geometry of perturbed and unperturbed groups statistically at each time point',
            'Report which structures converged on normal positions, which never did, and what the convergence implies',
          ],
          solution:
            'Injecting one cell makes each animal its own control; the long follow-up is the point, because the claim is about change over months, not about the initial defect.',
        }
      },
    },
  ],
  sources: [
    {
      title:
        'Vandenberg, Adams & Levin (2012), "Normalized shape and location of perturbed craniofacial structures in the Xenopus tadpole reveal an innate ability to achieve correct morphology", Developmental Dynamics 241:863',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3428595',
      detail:
        'Perturbation: mRNA for a truncated ductin (H+-V-ATPase subunit) injected into one cell at the 1- or 2-cell stage; defects in jaws, branchial arches, eyes, nostrils and otoliths visible at Nieuwkoop-Faber stage 45-46. Ventral landmark analysis: groups differ at d9, d23, d30 but not at d91-130 or d131-167 (n = 10 unaffected, 17 left-perturbed, 19 right-perturbed); dorsal analysis: not distinguishable at d51-130, distinguishable again at d131-167. Eyes rarely changed shape, otoliths never regenerated, nostrils moved but kept tissue strands to the eye; of 7 jaw/arch-perturbed froglets only one had an external deviation (minor jaw protrusion); most severely affected tadpoles excluded for failure to thrive; proposed "ping/stop" distance-and-angle signalling with molecular mechanism unknown; jaw angle overshoots.',
    },
    {
      title: 'Blackiston & Levin (2013), "Ectopic eyes outside the head in Xenopus tadpoles provide sensory data for light-mediated learning", J. Exp. Biol. 216:1031',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3587383',
      detail:
        'Eyes formed in 95% of grafts (N = 230) at any position along the body except the posterior tail tip. Of 134 imaged animals: 50% no processes, 26% to the stomach, 24% into the trunk towards the spine, only 6 with bundles reaching the spinal cord, none into the cranial region. Learning on both days: wild type 40%; eyeless 0 of 36; tail eye with no innervation, 1 individual; stomach innervation 0 of 32; trunk/spine innervation 6 of 31 (19.2%). Punishment received: 3.9% of trials for wild type, 13.8% for eyeless.',
    },
    {
      title: 'Levin (2019), "The computational boundary of a self: developmental bioelectricity drives multicellularity and scale-free cognition", Frontiers in Psychology 10:2688',
      url: 'https://www.frontiersin.org/articles/10.3389/fpsyg.2019.02688/full',
      detail:
        'Defines the cognitive light cone as the scale and limits of what a system can sense and act on; a Self defined by the scale of goals it pursues, as a matter of degree; goal-directedness taken "in the non-magical, cybernetic, engineering, and control theory sense"; explicitly "no claims about consciousness (first person experience or a sense of self as qualia) are made"; cites tadpole craniofacial normalisation, two-headed planaria from bioelectric perturbation, induced ectopic eyes, and tail eyes that see; frames cancer as a shrinking of the cognitive boundary; says the framing should be judged by whether it improves prediction and control.',
    },
    {
      title: 'Levin (2022), "Technological Approach to Mind Everywhere: an experimentally-grounded framework for understanding diverse bodies and minds", Frontiers in Systems Neuroscience 16:768201',
      url: 'https://www.frontiersin.org/journals/systems-neuroscience/articles/10.3389/fnsys.2022.768201/full',
      detail:
        'All known minds are collective; agency as a matter of degree judged by predictive and control payoff; "persuadability" axis; problem-solving in transcriptional space (barium-adapted planaria changing a small number of genes) and in morphospace (Picasso tadpoles); William James\'s fixed-ends-by-varying-means as a test of minimal mentality; focus on cognitive function rather than phenomenal consciousness; states the bioelectric hypotheses can be tested without accepting the "minds everywhere" position.',
    },
    {
      title: 'DiFrisco & Gawne (2025), "Biological agency: a concept without a research program", Journal of Evolutionary Biology 38:143-156',
      url: 'https://academic.oup.com/jeb/article/38/2/143/7920097',
      detail:
        'Argues goal-directedness in organisms without nervous systems is adaptation explained by natural selection; that the phenomena are covered by complex multiscale feedback mechanisms evolving under selection; that "biological agency is in fact cryptically cognitive"; and that whole-organism causal claims are hard to test because whole-organism perturbations cannot separate system from parts.',
    },
    {
      title:
        'Fábregas-Tejeda & Sims (2025), "On the prospects of basal cognition research becoming fully evolutionary: promising avenues and cautionary notes", History and Philosophy of the Life Sciences 47:1',
      url: 'https://link.springer.com/article/10.1007/s40656-025-00660-y',
      detail:
        'A defence of basal cognition as a research programme by analogy with Evo-Devo, which also notes weaknesses: a strong assumption of Darwinian continuity, neglect of convergent evolution, and that comparative mechanistic work alone is unlikely to deliver a paradigm shift for cognitive science.',
    },
  ],
}
