import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Exponential fits to the spike-timing window of Bi & Poo (1998), from Bi & Poo (2001), Annu. Rev. Neurosci. 24:139,
 * Fig. 1: ΔW = A e^(−Δt/τ). Fractional change in synaptic strength after 60 pairings.
 */
const A_PLUS = 0.777
const TAU_PLUS = 16.8 // ms
const A_MINUS = -0.273
const TAU_MINUS = 33.7 // ms

/** Δt = t_post − t_pre in ms; positive means the presynaptic spike came first. */
const stdp = (dt: number) => (dt > 0 ? A_PLUS * Math.exp(-dt / TAU_PLUS) : A_MINUS * Math.exp(dt / TAU_MINUS))

/** NMDA receptor Mg²⁺ unblock with 1 mM Mg²⁺ (Jahr & Stevens 1990 form), V in mV. */
const mgUnblocked = (V: number) => 1 / (1 + (1 / 3.57) * Math.exp(-0.062 * V))

export const plasticity: Topic = {
  id: 'l7-plasticity',
  level: 7,
  unit: 'synapses',
  title: 'Learning in synapses: plasticity',
  summary:
    'Synapses strengthen when the sending cell helps make the receiving cell fire. The NMDA receptor detects that coincidence, calcium sets off kinases such as CaMKII, and the timing rule is sharp: within about 20 ms, before strengthens and after weakens.',
  prereqs: ['l7-receptors-transmitters', 'l4-kinase-cascades'],
  minutes: 24,
  why: `You can remember this sentence tomorrow because something in your brain will have physically changed. The
leading candidate for what changes is the strength of synapses, and the rules by which they change are among the best
understood mechanisms in neuroscience: a coincidence detector, a calcium signal, a kinase switch and a timing window
measured in milliseconds. These rules are the biological ancestors of the learning rules in artificial networks, and the
starting point for the history-of-intelligence unit that follows.`,
  body: [
    {
      kind: 'text',
      md: `**A rabbit and a train of pulses.** In 1966, in Per Andersen's laboratory in Oslo, Terje Lømo was stimulating
a bundle of axons, the **perforant path**, that runs into the **hippocampus**, a curved structure deep in each side of the brain (named for its
resemblance to a seahorse) that is needed for forming new memories of events: a patient whose hippocampi were removed
could no longer form them. He recorded the response of the neurons they contact, in a region called
the dentate gyrus. After he delivered a brief high-frequency burst of stimulation, single test pulses produced a larger
response than before, and it stayed larger.

Tim Bliss and Lømo characterised it in anaesthetised rabbits, published in 1973. Trains of 10-20 pulses per second for
10-15 s, or 100 per second for 3-4 s, enlarged the response for anything from 30 minutes to 10 hours, in 15 of the 18
rabbits. This is **long-term potentiation** (LTP): a lasting increase in synaptic strength caused by activity. Since
then LTP has been found lasting from minutes to months, together with its mirror image, **long-term depression** (LTD).`,
    },
    {
      kind: 'text',
      md: `**Hebb's guess.** Twenty-four years earlier, in *The Organization of Behavior* (1949), the psychologist Donald
Hebb had proposed exactly such a rule: when one cell repeatedly takes part in firing another, some growth or metabolic
change makes it more effective at doing so. It is often summarised as "cells that fire together wire together", but
Hebb's wording is sharper. *Taking part in firing* means the first cell must fire **just before** the second, as a cause.
That is a rule about timing and causation, and it took fifty years to measure it.`,
    },
    {
      kind: 'text',
      md: `**The coincidence detector.** Hebb's rule needs a molecule that can tell when presynaptic and postsynaptic
activity coincide. The previous topic supplied it: the **NMDA receptor** opens only when glutamate is bound (the
presynaptic cell has just released) **and** the postsynaptic membrane is depolarised enough to expel the magnesium plug
(the postsynaptic cell is active). With 1 mM Mg²⁺, going from −70 to −20 mV raises the unblocked fraction about
${fmt(mgUnblocked(-20) / mgUnblocked(-70), 2)}-fold.

The ion that matters is **calcium**. NMDA receptors are highly permeable to Ca²⁺, and on cortical neurons the
postsynaptic side of an excitatory synapse is usually a **dendritic spine**, a tiny protrusion from a dendrite whose head holds only 0.01-0.8 µm³, so a
little calcium raises the concentration sharply, and the spine's thin neck keeps the signal mostly to itself. Blocking NMDA receptors with a drug prevents both LTP and LTD at these synapses. Learning starts
with a calcium signal in one spine.`,
    },
    {
      kind: 'text',
      md: `**A kinase that remembers.** In the spine, calcium binds calmodulin, and calcium-calmodulin activates
**CaMKII** (calcium/calmodulin-dependent protein kinase II), a kinase of the kind met in Level 4. CaMKII is remarkable in
three ways:

1. **It is abundant**: 1-2% of all the protein in the brain.
2. **It is a ring of subunits**: 8 to 14 kinase subunits assemble into two stacked rings.
3. **It can lock itself on**: an active subunit phosphorylates its neighbour on a threonine (Thr286), and once phosphorylated
   there, the subunit stays active even after calcium and calmodulin are gone.

That last property is a bistable switch built from autophosphorylation, the same logic as the switches of Level 4, and it
made CaMKII a leading candidate for a molecular memory. Mice lacking the main brain form of CaMKII show about half the
normal LTP; mice with a mutation that mimics permanent phosphorylation fail to show LTP to weak stimuli and fail some
spatial learning tasks.

Active CaMKII (with another kinase, PKC) phosphorylates AMPA receptors and brings more of them into the synapse from a
nearby pool. More AMPA receptors means a bigger response to the same glutamate: the potentiation itself.`,
    },
    {
      kind: 'text',
      md: `**Early and late.** This first phase, **early LTP**, needs no new protein, and on its own it fades. Lasting LTP,
**late LTP**, requires the neuron to switch on genes and make new proteins. That raised a puzzle: new proteins are made
in the cell body or dendrite and could reach any of thousands of synapses, so how do they strengthen only the right ones?

Uta Frey and Richard Morris answered it in 1997 with **synaptic tagging**. Weak stimulation of one set of synapses
produced only early LTP, but it also left a **tag** at those synapses. If a different pathway onto the same neuron was
strongly stimulated, triggering protein synthesis, the tagged synapses captured the new proteins and their LTP became
lasting. Block protein synthesis and the conversion failed. The tag decays in less than three hours, so events within
that window can be bound into the same lasting memory.`,
    },
    {
      kind: 'text',
      md: `**The timing window.** In 1998 Guo-qiang Bi and Mu-ming Poo recorded from pairs of connected neurons grown in a
dish, from the rat hippocampus, and made each one fire at times they controlled. They paired a presynaptic spike with a
postsynaptic spike 60 times and measured the change in the synapse:

- postsynaptic spike **within about 20 ms after** the presynaptic one: the synapse strengthened (LTP);
- postsynaptic spike **within about 20 ms before** it: the synapse weakened (LTD);
- separated by more than about 40 ms either way: little or no change (the fitted curves have not quite reached zero
  there, but the measured changes were small and scattered).

Both directions needed NMDA receptors. This is **spike-timing-dependent plasticity** (STDP). Fitting exponentials to the
data gives, with $\\Delta t = t_{\\text{post}} - t_{\\text{pre}}$,

$$\\Delta W = \\begin{cases} +${A_PLUS}\\, e^{-\\Delta t/${TAU_PLUS}\\ \\text{ms}} & \\Delta t > 0 \\\\ -${-A_MINUS}\\, e^{\\Delta t/${TAU_MINUS}\\ \\text{ms}} & \\Delta t < 0 \\end{cases}$$

as a fractional change in strength after the 60 pairings. A presynaptic spike 10 ms before the postsynaptic one gives
about +${fmt(stdp(10) * 100, 2)}%; 10 ms after gives about −${fmt(-stdp(-10) * 100, 2)}%.`,
    },
    {
      kind: 'check',
      prompt: `Two cells fire equally often in two recordings. In the first the sending cell consistently fires just
before the receiving cell. In the second the order reverses. What would the timing rule predict for close
pairs?`,
      explanation: `In the experiment above, sender first favoured strengthening and receiver first favoured weakening. The
same spike counts can therefore point to opposite changes. This rule describes the particular connections
tested.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**STDP is Hebb made causal.** A synapse that fires just *before* its target, and so could have helped cause the
spike, is strengthened; one that fires just *after*, and could not have, is weakened. The window is about **±20 ms**, comparable
to the tens of milliseconds for which an NMDA receptor, once glutamate has bound, can still conduct if a postsynaptic
spike brings the depolarisation.`,
    },
    {
      kind: 'text',
      md: `**Learning in a sea slug.** Eric Kandel chose a different route: an animal simple enough to trace a whole
learned behaviour cell by cell. The sea slug *Aplysia* has only about 20,000 neurons, the largest over a millimetre
across. Touch its siphon and it withdraws its gill. Repeated gentle touches make the reflex weaker (**habituation**); a
shock to the tail makes it stronger for a while (**sensitisation**).

Kandel's group traced sensitisation to the synapse between sensory and motor neurons. The tail shock releases
**serotonin** onto the sensory neuron's terminal; a serotonin GPCR raises **cAMP** (Level 4), which activates **protein
kinase A**, which strengthens transmitter release. A single shock gives memory for minutes, by modifying existing
proteins. Repeated shocks give memory for days: PKA reaches the nucleus, activates a transcription factor called **CREB**,
new proteins are made, and the sensory neuron grows **new synaptic connections**. Short-term memory changes how strong
synapses are; long-term memory changes how many there are. Kandel shared the 2000 Nobel Prize.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `LTP after a few seconds of high-frequency stimulation lasted **30 min to 10 h** (Bliss and Lømo); STDP window **about ±20 ms**, with
time constants about **17 ms** (strengthening) and **34 ms** (weakening); synaptic tag lasts **under 3 h**; CaMKII is
**1-2%** of brain protein; *Aplysia* has about **20,000** neurons.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `LTP is a strong candidate for how memories are stored, not a proven equation of "LTP = memory". The evidence is
of several kinds: learning a task produces LTP-like changes at the relevant synapses, which then cannot be potentiated
further; mice with altered CaMKII fail some spatial learning tasks. But many memories involve many synapses, other
forms of plasticity and changes in neurons' excitability, and many of the rules here were measured in brain slices and dishes.`,
    },
  ],
  worked: {
    problem: `Using the fitted STDP window ($+${A_PLUS}e^{-\\Delta t/${TAU_PLUS}}$ for $\\Delta t > 0$,
$-${-A_MINUS}e^{\\Delta t/${TAU_MINUS}}$ for $\\Delta t < 0$, with $\\Delta t$ in ms), find the change in a synapse whose
presynaptic spike leads the postsynaptic spike by 5 ms, and one where it lags by 5 ms. Then suppose a synapse experiences
both pairings once each. Does it end up stronger or weaker? (Treat the changes as adding.)`,
    steps: [
      `Pre leads by 5 ms: $\\Delta t = +5$. $\\Delta W = ${A_PLUS} \\times e^{-5/${TAU_PLUS}} = ${A_PLUS} \\times ${fmt(Math.exp(-5 / TAU_PLUS))} \\approx +${fmt(stdp(5))}$.`,
      `Pre lags by 5 ms: $\\Delta t = -5$. $\\Delta W = -${-A_MINUS} \\times e^{-5/${TAU_MINUS}} = -${-A_MINUS} \\times ${fmt(Math.exp(-5 / TAU_MINUS))} \\approx ${fmt(stdp(-5))}$.`,
      `Sum: $${fmt(stdp(5))} ${fmt(stdp(-5))} \\approx +${fmt(stdp(5) + stdp(-5))}$.`,
    ],
    answer: `About +${fmt(stdp(5) * 100, 2)}% for the causal pairing and −${fmt(-stdp(-5) * 100, 2)}% for the anti-causal one, so the pair together
strengthens the synapse by about ${fmt((stdp(5) + stdp(-5)) * 100, 2)}%. Near zero delay, strengthening wins because its peak is larger; at long delays weakening wins because
its window is wider.`,
  },
  problems: [
    {
      id: 'stdp-change',
      make(rng) {
        const dt = rng.pick([-40, -20, -10, -5, 5, 10, 20, 40])
        const w = stdp(dt)
        return {
          kind: 'numeric',
          prompt: `Using the STDP fit $\\Delta W = +${A_PLUS}e^{-\\Delta t/${TAU_PLUS}}$ for $\\Delta t > 0$ and
$\\Delta W = -${-A_MINUS}e^{\\Delta t/${TAU_MINUS}}$ for $\\Delta t < 0$ (ms, $\\Delta t = t_{\\text{post}} - t_{\\text{pre}}$), what is
the fractional change in strength after 60 pairings when the postsynaptic spike comes ${Math.abs(dt)} ms ${dt > 0 ? 'after' : 'before'} the
presynaptic one? Give the sign.`,
          answer: w,
          solution: `$\\Delta t = ${dt}$ ms. ${dt > 0 ? `$\\Delta W = ${A_PLUS} \\times e^{-${dt}/${TAU_PLUS}}$` : `$\\Delta W = -${-A_MINUS} \\times e^{${dt}/${TAU_MINUS}}$`} $=$ ${num(w)}
(${fmt(w * 100, 2)}%): ${dt > 0 ? 'pre before post strengthens' : 'post before pre weakens'}.`,
        }
      },
    },
    {
      id: 'stdp-pair-sum',
      make(rng) {
        const a = rng.pick([2, 5, 10, 15])
        const b = rng.pick([5, 10, 20, 30])
        const total = stdp(a) + stdp(-b)
        return {
          kind: 'numeric',
          prompt: `Compare two synapses of equal initial strength. Each receives 60 pairings. The presynaptic spike
leads by ${a} ms at the first synapse and lags by ${b} ms at the second.
Using $\\Delta W = +${A_PLUS}e^{-\\Delta t/${TAU_PLUS}}$ ($\\Delta t > 0$) and $-${-A_MINUS}e^{\\Delta t/${TAU_MINUS}}$ ($\\Delta t < 0$), and adding
the two changes, what is the change in their combined strength in units of **one** synapse’s initial strength? Give the sign.`,
          answer: total,
          tolerance: 0.06,
          hint: `Give the lead and lag opposite signs. Both exponentials must decay with separation, even on the negative side.`,
          solution: `Lead: $${A_PLUS}e^{-${a}/${TAU_PLUS}} = ${fmt(stdp(a))}$. Lag: $-${-A_MINUS}e^{-${b}/${TAU_MINUS}} = ${fmt(stdp(-b))}$. Net ${num(total)}.`,
        }
      },
    },
    {
      id: 'window-width',
      make(rng) {
        const side = rng.pick(['potentiation', 'depression'] as const)
        const frac = rng.pick([0.5, 0.25, 0.1])
        const tau = side === 'potentiation' ? TAU_PLUS : TAU_MINUS
        const dt = tau * Math.log(1 / frac)
        return {
          kind: 'numeric',
          prompt: `The ${side} side of the STDP window decays exponentially with time constant ${tau} ms. At what spike
separation, in ms, has it fallen to ${frac * 100}% of its peak value?`,
          answer: dt,
          unit: 'ms',
          solution: `$e^{-\\Delta t/\\tau} = ${frac}$, so $\\Delta t = \\tau\\ln(1/${frac}) = ${tau} \\times ${fmt(Math.log(1 / frac))} =$ ${num(dt)} ms.`,
        }
      },
    },
    {
      id: 'window-area',
      make(rng) {
        const which = rng.pick(['ratio', 'plus', 'minus'] as const)
        const plus = A_PLUS * TAU_PLUS
        const minus = -A_MINUS * TAU_MINUS
        const answer = which === 'ratio' ? plus / minus : which === 'plus' ? plus : minus
        return {
          kind: 'numeric',
          prompt: `If spike pairs arrive with random timing, what matters is the area under each side of the STDP window,
$\\int A e^{-|\\Delta t|/\\tau}\\,d\\Delta t = A\\tau$. With $A_+ = ${A_PLUS}$, $\\tau_+ = ${TAU_PLUS}$ ms and $|A_-| = ${-A_MINUS}$,
$\\tau_- = ${TAU_MINUS}$ ms, ${which === 'ratio' ? 'what is the ratio of the potentiation area to the depression area?' : which === 'plus' ? 'what is the potentiation area, in ms?' : 'what is the depression area, in ms?'}`,
          answer,
          unit: which === 'ratio' ? '' : 'ms',
          solution: `Potentiation: $${A_PLUS} \\times ${TAU_PLUS} = ${fmt(plus)}$ ms. Depression: $${-A_MINUS} \\times ${TAU_MINUS} = ${fmt(minus)}$ ms.
${which === 'ratio' ? `Ratio ${num(answer)}: in these data, random timing would on balance slightly strengthen synapses.` : `Answer: ${num(answer)} ms.`}`,
        }
      },
    },
    {
      id: 'nmda-and',
      make(rng) {
        const Vrest = rng.pick([-75, -70, -65])
        const Vdep = rng.pick([-30, -20, -10])
        const ratio = mgUnblocked(Vdep) / mgUnblocked(Vrest)
        return {
          kind: 'numeric',
          prompt: `Glutamate is bound to a spine's NMDA receptors. With 1 mM Mg²⁺ the unblocked fraction is
$B = 1/(1 + e^{-0.062V}/3.57)$. The neuron then fires, and the spike spreads back out along the dendrite and depolarises
the spine from ${Vrest} mV to ${Vdep} mV. By what factor does the unblocked fraction increase?`,
          answer: ratio,
          unit: '×',
          solution: `$B(${Vrest}) = ${fmt(mgUnblocked(Vrest))}$, $B(${Vdep}) = ${fmt(mgUnblocked(Vdep))}$; ratio ${num(ratio)}. Glutamate alone opens few channels;
glutamate plus depolarisation opens many. That AND is what lets the synapse detect coincidence.`,
        }
      },
    },
    {
      id: 'why-coincidence',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is the NMDA receptor called a coincidence detector?',
          options: [
            'It conducts only when glutamate is bound (presynaptic activity) and the membrane is depolarised enough to expel its Mg²⁺ block (postsynaptic activity).',
            'It opens only when two glutamate molecules arrive at exactly the same instant.',
            'It counts how many presynaptic spikes arrive within a fixed time window and fires at a threshold.',
            'It detects coincident calcium and sodium entry and converts them into a spike.',
          ],
          correct: 0,
          solution: `The two conditions come from two different cells: glutamate says the presynaptic cell fired, depolarisation says the
postsynaptic cell is active. Only together do they let calcium in.`,
        }
      },
    },
    {
      id: 'tagging',
      make() {
        return {
          kind: 'choice',
          prompt: 'In Frey and Morris\'s synaptic tagging experiment, weakly stimulated synapses got lasting LTP only if another pathway onto the same neuron was strongly stimulated. What does this show?',
          options: [
            'Weak stimulation marks the synapses with a short-lived tag that can capture newly made proteins triggered elsewhere in the cell.',
            'Strong stimulation spreads electrically to the weak synapses and potentiates them directly.',
            'Lasting LTP does not need new proteins, only a second round of stimulation.',
            'The two pathways must share the same presynaptic neuron for LTP to last.',
          ],
          correct: 0,
          solution: `The tag says where; the protein synthesis triggered by strong stimulation supplies what. Blocking protein synthesis
prevented the conversion, and the tag lasted under three hours.`,
        }
      },
    },
    {
      id: 'aplysia-chain',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of long-term sensitisation in Aplysia in order.',
          items: [
            'A tail shock releases serotonin onto the sensory neuron',
            'A serotonin receptor (a GPCR) raises cAMP',
            'cAMP activates protein kinase A',
            'With repeated shocks, PKA reaches the nucleus and activates CREB',
            'New proteins are made and new synaptic connections grow',
          ],
          solution: 'Transmitter, GPCR, second messenger, kinase; for long-term memory, transcription and growth. A single shock stops at the kinase step and gives minutes of memory.',
        }
      },
    },
    {
      id: 'hebb-causal',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain how spike-timing-dependent plasticity sharpens Hebb\'s rule, and why the timing asymmetry makes sense for learning cause and effect.',
          modelAnswer: `Hebb's rule says a synapse strengthens when its cell takes part in firing the target; STDP measures that
directly: a presynaptic spike within about 20 ms before the postsynaptic spike strengthens the synapse, and one within
about 20 ms after weakens it. Only an input that arrives before the output could have helped cause it, so strengthening
predictive inputs and weakening those that arrive too late lets the network learn which signals predict which.`,
          rubric: [
            'States the timing rule: pre before post strengthens, post before pre weakens, within tens of milliseconds',
            'Connects the rule to causation: only earlier inputs can contribute to a spike',
            'Notes that this is more specific than "fire together, wire together"',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Bliss & Lømo (1973), "Long-lasting potentiation of synaptic transmission in the dentate area of the anaesthetized rabbit following stimulation of the perforant path", J. Physiol. 232:331-356',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1350458/',
      detail: 'Conditioning trains of 10-20/s for 10-15 s or 100/s for 3-4 s; potentiation lasting 30 min to 10 h; in 15 of 18 rabbits.',
    },
    {
      title: 'Wikipedia: Long-term potentiation',
      url: 'https://en.wikipedia.org/wiki/Long-term_potentiation',
      detail: 'First observed by Lømo in 1966 in Andersen\'s Oslo lab; lasts minutes to months; early LTP independent of protein synthesis (CaMKII, PKC, AMPA receptor phosphorylation and insertion); late LTP needs transcription and protein synthesis (CREB); learning-induced LTP and occlusion (Whitlock et al. 2006).',
    },
    {
      title: 'Wikipedia: Hebbian theory',
      url: 'https://en.wikipedia.org/wiki/Hebbian_theory',
      detail: 'Hebb, The Organization of Behavior (1949); "take part in firing" implies the presynaptic cell fires first, foreshadowing STDP.',
    },
    {
      title: 'Wikipedia: NMDA receptor',
      url: 'https://en.wikipedia.org/wiki/NMDA_receptor',
      detail: 'Coincidence detector; Mg²⁺ block relieved by depolarisation; high Ca²⁺ permeability; triggers LTP and LTD.',
    },
    {
      title: 'Ermentrout (University of Pittsburgh), course notes on NMDA synapses',
      url: 'https://sites.pitt.edu/~phase/bard/bardware/classes/synapse/node7.html',
      detail: 'Mg²⁺ block B(V) = 1/(1 + e^(−0.062V)[Mg]/3.57), after Jahr & Stevens (1990).',
    },
    {
      title: 'Wikipedia: Ca²⁺/calmodulin-dependent protein kinase II',
      url: 'https://en.wikipedia.org/wiki/Ca2%2B/calmodulin-dependent_protein_kinase_II',
      detail: 'Multimers of 8-14 subunits in two stacked rings; Thr286 autophosphorylation keeps it active without Ca²⁺/calmodulin; 1-2% of brain protein; α-CaMKII knockout mice show LTP reduced by 50%; Thr286-to-Asp mice lack LTP to weak stimuli and fail some spatial learning.',
    },
    {
      title: 'Wikipedia: Synaptic tagging',
      url: 'https://en.wikipedia.org/wiki/Synaptic_tagging',
      detail: 'Frey & Morris (1997), Nature 385:533; weak stimulation sets a tag that captures proteins made after strong stimulation; tag decays in less than three hours; protein synthesis inhibitors prevent the conversion.',
    },
    {
      title: 'Bi & Poo (1998), "Synaptic modifications in cultured hippocampal neurons: dependence on spike timing, synaptic strength, and postsynaptic cell type", J. Neurosci. 18:10464',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6793365',
      detail: 'Dissociated rat hippocampal cultures; LTP when post fires within about 20 ms after pre, LTD within about 20 ms before; no change outside about 40 ms; both require NMDA receptors.',
    },
    {
      title: 'Bi & Poo (2001), "Synaptic modification by correlated activity: Hebb\'s postulate revisited", Annu. Rev. Neurosci. 24:139-166, Fig. 1',
      url: 'https://itb.biologie.hu-berlin.de/~kempter/Hippocampus_Journal_Club/Articles/STDP/bi01.pdf',
      detail: 'Exponential fits ΔW = A e^(−Δt/τ): LTP A = 0.777, τ = 16.8 ms; LTD A = −0.273, τ = 33.7 ms; change after 60 pairings.',
    },
    {
      title: 'Wikipedia: Dendritic spine',
      url: 'https://en.wikipedia.org/wiki/Dendritic_spine',
      detail: 'Head volume 0.01-0.8 µm³; spines compartmentalise calcium and other signals, more so with high-resistance necks.',
    },
    {
      title: 'Wikipedia: Hippocampus',
      url: 'https://en.wikipedia.org/wiki/Hippocampus',
      detail: 'One in each hemisphere, in the medial temporal lobe; likened to a seahorse; removal of both (patient H.M.) prevented forming new episodic memories.',
    },
    {
      title: 'Wikipedia: Aplysia',
      url: 'https://en.wikipedia.org/wiki/Aplysia',
      detail: 'About 20,000 neurons; the largest (R2) up to 1.1 mm across; gill and siphon withdrawal reflex.',
    },
    {
      title: 'Wikipedia: Eric Kandel',
      url: 'https://en.wikipedia.org/wiki/Eric_Kandel',
      detail: '2000 Nobel Prize with Arvid Carlsson and Paul Greengard; habituation and sensitisation of the gill-withdrawal reflex; serotonin, cAMP and PKA; long-term memory needs new proteins and CREB and adds synaptic connections.',
    },
  ],
}
