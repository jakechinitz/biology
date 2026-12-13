import { fmt, num } from '../answers'
import { AVOGADRO, ELEMENTARY_CHARGE } from '../constants'
import type { Topic } from '../types'

/** Mean unitary EPSP between layer 5 pyramidal neurons, 0.77 mV (Song et al. 2005). */
const EPSP_MV = 0.77
/** Threshold about 15 mV above rest (Wikipedia: Action potential). */
const THRESHOLD_ABOVE_REST = 15
/** Brain power about 20 W (Kováč 2010); about 86 billion neurons (Wikipedia: Human brain). */
const BRAIN_W = 20
const NEURONS = 86e9
/** In vivo free energy of ATP hydrolysis, 47-70 kJ/mol (Cell Biology by the Numbers). */
const ATP_KJ = { low: 47, high: 70 }
/** Na⁺ entry per spike relative to the minimum in cortical pyramidal neurons (Howarth et al. 2012, from Carter & Bean 2009). */
const OVERLAP_CORTEX = 1.24
/** Specific capacitance, F/µm² (1 µF/cm²). */
const C_UM2 = 1e-14

/** Leaky integrate-and-fire firing rate, Hz: f = 1 / (t_ref + τ ln(RI / (RI − θ))), times in ms. */
const lifRate = (tau: number, RI: number, theta: number, tref: number) =>
  1000 / (tref + tau * Math.log(RI / (RI - theta)))

const perNeuronW = BRAIN_W / NEURONS
const atpPerSecond = (kJ: number) => perNeuronW / ((kJ * 1000) / AVOGADRO)

export const neuronComputation: Topic = {
  id: 'l7-neuron-computation',
  level: 7,
  unit: 'synapses',
  title: 'What a single neuron computes',
  summary:
    'A neuron adds up thousands of small synaptic inputs over a few tens of milliseconds and fires when they cross threshold, but its dendrites add nonlinear spikes of their own: a detailed cortical neuron needs a five-to-eight-layer deep network to imitate. Every spike and synapse costs energy, which shapes how brains code.',
  prereqs: ['l7-cable', 'l7-synapse'],
  minutes: 25,
  why: `Artificial neural networks were inspired by a cartoon of a neuron: add up weighted inputs, apply a threshold. Real
neurons do that, and more. Knowing how much more, what the dendritic tree adds and what it costs in energy, is the bridge
from the biophysics of this unit to connectomes, to brain-inspired AI and to the evolutionary story of intelligence that
follows.`,
  body: [
    {
      kind: 'text',
      md: `**One neuron, many inputs.** The picture below is a real one of the cell this topic is about. Look at how much
of it is dendrite: that branching tree is where the computing happens.`,
    },
    {
      kind: 'media',
      id: 'pyramidal-neuron-gfp-lee-2006',
      caption:
        'A real confocal micrograph, not a drawing: one pyramidal neuron in a slice of mouse cerebral cortex, filled with a green fluorescent protein so that it stands out from its neighbours (the red cells are inhibitory interneurons). The thick dendrite climbing upward is the apical dendrite described below; the scale bar is 100 µm.',
    },
    {
      kind: 'text',
      md: `A **pyramidal neuron** is the main excitatory neuron of the cerebral cortex and
hippocampus, whose axon carries signals to other regions; it is named for its cone-shaped cell body, about 20 µm long. From the tip of the cone a single long,
thick **apical dendrite** climbs toward the brain surface and branches; from the base, three to five **basal
dendrites** spread out. One axon leaves from the base, and the cell releases glutamate.

Those dendrites are covered in synapses. A pyramidal neuron in the hippocampus receives about **30,000 excitatory** and
about **1,700 inhibitory** synapses; neurons of the human neocortex make about 7,000 connections each on average. Each
input is small. In pairs of connected cortical pyramidal neurons, a single presynaptic spike moves the target's voltage by
on average **0.77 mV**, and most connections are weaker than that: the distribution has a long tail, with the strongest
17% of connections carrying about half of the total strength.`,
    },
    {
      kind: 'text',
      md: `**The arithmetic of firing.** With threshold about 15 mV above rest, a neuron needs about
20 average inputs ($15 / 0.77 \\approx ${fmt(THRESHOLD_ABOVE_REST / EPSP_MV, 2)}$) arriving close together to fire, out of thousands. "Close together" is set by
the membrane **time constant** $\\tau = R_mC_m$ from the cable topic, typically about 20 ms: an **EPSP** (excitatory
postsynaptic potential, the small depolarisation one excitatory input produces) decays roughly as
$e^{-t/\\tau}$, so inputs within a few tens of milliseconds add up (**temporal summation**), and inputs onto different
branches add up too (**spatial summation**). Inhibition subtracts, or, when it reverses near rest, divides (the previous
topics).

The simplest model that captures this is the **leaky integrate-and-fire neuron**. The membrane is an RC circuit charged
by input current $I$:

$$\\tau\\,\\frac{dV}{dt} = -(V - V_{\\text{rest}}) + RI,$$

and when $V$ reaches threshold $\\theta$ above rest, it records a spike and resets to rest. Under a steady input the voltage
climbs as $V(t) = RI\\,(1 - e^{-t/\\tau})$. It reaches $\\theta$ only if $RI > \\theta$, after a time
$\\tau\\ln\\frac{RI}{RI - \\theta}$, so with a refractory period $t_{\\text{ref}}$ the firing rate is

$$f = \\frac{1}{t_{\\text{ref}} + \\tau\\ln\\dfrac{RI}{RI - \\theta}}.$$

This is the membrane as the plain leaky capacitor of the cable topic, with the spike-generating channels stripped out
and replaced by a rule, and it is, more or less, the unit of a classic artificial neural network: a weighted sum, a
threshold, an output rate.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The **point neuron**: sum weighted inputs over a window of about $\\tau$, compare with a threshold, fire.
It is the right first approximation, and the basis of artificial networks. The rest of this topic is about why it is only
a first approximation.`,
    },
    {
      kind: 'check',
      prompt: `A point neuron receives the same inputs at the same times in two trials. Keep the input weights fixed.
Only the branches receiving the inputs change. Can the point model tell the trials apart?`,
      explanation: `With the weights fixed, the model adds the same numbers in both trials. It has no place to enter a branch
address. A difference in real responses would be evidence that the geography of the inputs matters.`,
    },
    {
      kind: 'text',
      md: `**Dendrites are cables, and cables fade.** The cable topic showed that passive voltage falls as $e^{-x/\\lambda}$
with a length constant of tenths of a millimetre for thin processes, and a pyramidal neuron's apical dendrite can be that
long or longer. Taken alone, that would make distant synapses nearly useless: an input at $x = \\lambda$ arrives at the
cell body at 37% of its size, and fast inputs fade even more, because a brief pulse spreads and leaks as it diffuses.

But dendrites are not passive. Their membranes carry voltage-gated sodium and calcium channels and, at excitatory
synapses, NMDA receptors, whose magnesium block makes them conduct more the more depolarised the branch is. So a cluster
of inputs arriving together on one thin branch can trigger a local **dendritic spike**, a regenerative event confined to
that branch, which reaches the cell body far larger than the sum of the inputs would have.`,
    },
    {
      kind: 'text',
      md: `**Three findings that changed the picture.**

1. **Coincidence across the tree** (Larkum, Zhu and Sakmann, 1999). In cortical pyramidal neurons, a spike fired by the
   axon travels back up into the dendrites. If it coincides, within a window of several milliseconds, with input to the
   far end of the apical dendrite, the two together trigger a large **calcium spike** in the dendrite, which makes the
   axon fire a burst of spikes. Neither alone does. The far dendrite and the cell body lie in different layers of the cortex, which receive
   different inputs, so the neuron is detecting a match between two streams of information.
2. **A neuron as a two-layer network** (Poirazi, Brannon and Mel, 2003). In a detailed model of a hippocampal pyramidal
   cell, the firing rate was well predicted by treating each of the several dozen thin terminal branches as its own
   sigmoidal unit (a smooth threshold), summing their outputs at the cell body, and thresholding again: a two-layer
   artificial network inside one cell.
3. **A neuron as a deep network** (Beniaguev, Segev and London, 2021). They trained artificial networks to reproduce, at
   millisecond resolution, the spikes and voltage of a detailed model of a large pyramidal neuron from layer 5 of the cortex
   (the cortex is a sheet built in layers), receiving thousands of synaptic inputs. Matching it took a **temporally
   convolutional deep network with five to eight layers**: each layer's units look at a sliding window of recent input
   history.
   When they removed the NMDA receptors from the model neuron, a network with a **single hidden layer** was enough. The
   dendritic NMDA nonlinearity is what makes the neuron deep.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"A neuron is a deep network" is a statement about one detailed computer model of one cell type, and about the
smallest network of one architecture that could imitate it. It does not say a real neuron learns like a deep network, and
other cell types, or the same cell under different conditions, may be simpler or more complex. What it shows robustly is
that dendritic nonlinearities can multiply the computing power of a single cell.`,
    },
    {
      kind: 'text',
      md: `**The price.** A human brain draws about **20 W**, about 20% of the body's energy for about 2% of its mass. Spread
over 86 billion neurons that is about ${fmt(perNeuronW * 1e9, 2)} nW each, or, at 47-70 kJ/mol for ATP in cells, roughly
${fmt(atpPerSecond(ATP_KJ.high) / 1e9, 1)}-${fmt(atpPerSecond(ATP_KJ.low) / 1e9, 1)} billion ATP per neuron per second
(an average that includes the glia and everything else).

Where does it go? Attwell and Laughlin (2001) built an energy budget for signalling in the brain's grey matter, ion by ion,
from the capacitance and channel arithmetic of this unit. They found action potentials took 47% of the signalling energy,
postsynaptic effects of glutamate 34%, resting potentials 13% and glutamate recycling 3%. Their spike costs assumed sodium
entry four times the minimum, the squid figure. When mammalian axons turned out to need only about 1.3 times the minimum
(about 1.24 for cortical pyramidal neurons), a 2012 update moved the weight to synapses: postsynaptic glutamate receptors
50%, action potentials 21%, resting potentials 20%, presynaptic calcium and vesicle cycling 5%, transmitter recycling 4%,
at a mean firing rate of 4 spikes per second. **Most of the brain's signalling energy is spent at synapses.**`,
    },
    {
      kind: 'text',
      md: `**Energy shapes the code.** Because energy use rises steeply with spike rate, Attwell and Laughlin predicted that
the cortex must use **sparse** codes, with about 15% or fewer of its neurons active at any moment. Spikes and the synaptic
activity they cause are expensive, so a code that uses few of them at a time lets the same energy support more neurons.
It is one of the clearest cases of physics constraining computation in biology, and the last unit of this level returns
to it when comparing brains with artificial networks.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Inputs per pyramidal neuron: **thousands to about 30,000**; average single EPSP **about 0.8 mV**; about
**20** coincident inputs to reach threshold; membrane time constant **about 20 ms**. A detailed cortical neuron needed a
**5-8 layer** deep network to imitate, **1 hidden layer** without NMDA receptors. Brain: **20 W**; most signalling energy
goes to **synapses**.`,
    },
  ],
  worked: {
    problem: `A leaky integrate-and-fire neuron has membrane time constant $\\tau = 20$ ms, threshold $\\theta = 15$ mV above
rest and a refractory period of 2 ms. A steady input current would, on its own, hold the voltage $RI = 20$ mV above rest.
At what rate does it fire?`,
    steps: [
      'Since $RI = 20$ mV exceeds $\\theta = 15$ mV, the voltage reaches threshold and the neuron fires repeatedly.',
      'Time to climb from rest to threshold: $\\tau\\ln\\frac{RI}{RI - \\theta} = 20 \\times \\ln\\frac{20}{5} = 20 \\times 1.386 \\approx 27.7$ ms.',
      'Add the refractory period: one cycle takes $2 + 27.7 = 29.7$ ms.',
      `Rate: $1/29.7\\ \\text{ms} \\approx ${fmt(lifRate(20, 20, 15, 2), 3)}$ spikes per second.`,
    ],
    answer: `About 34 Hz. Weaken the input to $RI = 15$ mV or below and the neuron never fires at all, however long it waits:
a leaky integrator has a minimum input, not just a threshold voltage.`,
  },
  problems: [
    {
      id: 'lif-rate',
      make(rng) {
        const tau = rng.pick([10, 20, 30])
        const theta = rng.pick([10, 15, 20])
        const RI = theta + rng.pick([2, 5, 10, 20])
        const tref = rng.pick([2, 3, 5])
        const f = lifRate(tau, RI, theta, tref)
        return {
          kind: 'numeric',
          prompt: `A leaky integrate-and-fire neuron has $\\tau = ${tau}$ ms, threshold $\\theta = ${theta}$ mV above rest and a
refractory period of ${tref} ms. A steady input gives $RI = ${RI}$ mV. What is its firing rate, in spikes per second? Use
$f = 1/(t_{\\text{ref}} + \\tau\\ln[RI/(RI - \\theta)])$.`,
          answer: f,
          unit: 'Hz',
          // Tight enough that leaving the refractory period out of the period is marked wrong.
          tolerance: 0.02,
          solution: `$\\tau\\ln\\frac{${RI}}{${RI - theta}} = ${tau} \\times ${fmt(Math.log(RI / (RI - theta)))} = ${fmt(tau * Math.log(RI / (RI - theta)))}$ ms.
Period $= ${tref} + ${fmt(tau * Math.log(RI / (RI - theta)))} = ${fmt(tref + tau * Math.log(RI / (RI - theta)))}$ ms, so $f =$ ${num(f)} Hz.`,
        }
      },
    },
    {
      id: 'time-to-threshold',
      make(rng) {
        const tau = rng.pick([10, 20, 40])
        const theta = 15
        const RI = rng.pick([16, 18, 20, 30, 45])
        const t = tau * Math.log(RI / (RI - theta))
        return {
          kind: 'numeric',
          prompt: `Starting from rest, a neuron with membrane time constant ${tau} ms receives a step of input that would
eventually hold it ${RI} mV above rest. Its threshold is 15 mV above rest. How long until it fires, in ms? (The voltage
follows $RI(1 - e^{-t/\\tau})$.)`,
          answer: t,
          unit: 'ms',
          solution: `Solve $${RI}(1 - e^{-t/${tau}}) = 15$: $e^{-t/${tau}} = ${fmt((RI - theta) / RI)}$, so $t = ${tau}\\ln(${RI}/${RI - theta}) =$ ${num(t)} ms.
${RI < 20 ? 'Input only just above the minimum takes a long time to reach threshold.' : 'Stronger input reaches threshold sooner.'}`,
        }
      },
    },
    {
      id: 'inputs-needed',
      make(rng) {
        const epsp = rng.pick([0.5, 0.77, 1])
        const lam = rng.pick([200, 300, 500])
        const x = rng.pick([0, 100, 200, 300])
        const atSoma = epsp * Math.exp(-x / lam)
        const n = THRESHOLD_ABOVE_REST / atSoma
        return {
          kind: 'numeric',
          prompt: `Each synapse produces a ${epsp} mV EPSP where it lands, ${x} µm out along a dendrite with length constant
${lam} µm. Treating the dendrite as a passive cable ($e^{-x/\\lambda}$ attenuation) and assuming the inputs add linearly,
how many such inputs arriving together are needed to depolarise the cell body by 15 mV, its threshold?`,
          answer: n,
          unit: 'inputs',
          solution: `At the cell body each gives $${epsp} \\times e^{-${x}/${lam}} = ${fmt(atSoma)}$ mV. $15 / ${fmt(atSoma)} \\approx$ ${num(n)} inputs.
Dendritic spikes can beat this: clustered inputs on one branch can fire a local spike that arrives much larger.`,
        }
      },
    },
    {
      id: 'temporal-summation',
      make(rng) {
        const a = rng.pick([0.5, 0.8, 1])
        const tau = rng.pick([10, 20, 30])
        const dt = rng.pick([2, 5, 10, 20, 40])
        const peak = a * (1 + Math.exp(-dt / tau))
        return {
          kind: 'numeric',
          prompt: `Two identical EPSPs of ${a} mV arrive ${dt} ms apart at a neuron whose membrane time constant is ${tau} ms.
Treat each EPSP as an instant jump of ${a} mV that then decays as $e^{-t/\\tau}$. How large is the total depolarisation just
after the second arrives, in mV?`,
          answer: peak,
          unit: 'mV',
          hint: `Only the first input has had time to fade when the second one arrives. Add what remains to a fresh jump.`,
          solution: `The first has decayed to $${a} \\times e^{-${dt}/${tau}} = ${fmt(a * Math.exp(-dt / tau))}$ mV; add ${a}: ${num(peak)} mV. Inputs
within about one time constant add up; inputs much further apart barely do.`,
        }
      },
    },
    {
      id: 'atp-per-spike',
      make(rng) {
        const area = rng.pick([5000, 10000, 20000, 50000])
        const dV = 100
        const ions = (OVERLAP_CORTEX * C_UM2 * area * dV * 1e-3) / ELEMENTARY_CHARGE
        const atp = ions / 3
        return {
          kind: 'numeric',
          prompt: `Suppose a spike swings ${area.toLocaleString('en-US')} µm² of neuronal membrane (1 µF/cm², i.e. $10^{-14}$ F
per µm²) by ${dV} mV, and lets in ${OVERLAP_CORTEX} times the minimum sodium. The sodium-potassium pump removes 3 Na⁺ per ATP.
How many ATP molecules does it cost to pump this sodium back out? ($e = 1.602 \\times 10^{-19}$ C.)`,
          answer: atp,
          unit: 'ATP',
          solution: `Minimum charge $= 10^{-14} \\times ${area} \\times 0.1 = ${fmt(1e-14 * area * 0.1)}$ C, or ${num((C_UM2 * area * dV * 1e-3) / ELEMENTARY_CHARGE)} ions.
Times ${OVERLAP_CORTEX}: ${num(ions)} Na⁺. Divided by 3: ${num(atp)} ATP per spike.`,
        }
      },
    },
    {
      id: 'atp-per-neuron',
      make(rng) {
        const kJ = rng.pick([47, 50, 60, 70])
        const watts = rng.pick([15, 20, 25])
        const per = watts / NEURONS / ((kJ * 1000) / AVOGADRO)
        return {
          kind: 'numeric',
          prompt: `A brain uses ${watts} W and has 86 billion neurons. If all of that power came from ATP releasing ${kJ} kJ/mol,
how many ATP molecules per second is that per neuron, on average? ($N_A = 6.02 \\times 10^{23}$.)`,
          answer: per,
          unit: 'ATP/s',
          solution: `Per neuron: ${watts} / ${num(NEURONS)} = ${num(watts / NEURONS)} W. Energy per ATP: ${kJ * 1000} / ${num(AVOGADRO)} = ${num((kJ * 1000) / AVOGADRO)} J.
Ratio: ${num(per)} ATP per second.`,
        }
      },
    },
    {
      id: 'deep-network',
      make() {
        return {
          kind: 'choice',
          prompt: 'Beniaguev, Segev and London (2021) trained artificial networks to imitate a detailed model of a cortical pyramidal neuron. What did they find?',
          options: [
            'A temporally convolutional network of five to eight layers was needed; with the model\'s NMDA receptors removed, one hidden layer sufficed.',
            'A single weighted sum and threshold reproduced the neuron\'s spikes to millisecond precision.',
            'No artificial network could imitate it, because neurons are not computable.',
            'Removing NMDA receptors made the neuron harder to imitate, needing even deeper networks.',
          ],
          correct: 0,
          solution: `Depth came from the dendritic NMDA nonlinearity. Without it, the cell behaved much more like a simple, shallow unit.`,
        }
      },
    },
    {
      id: 'bac-firing',
      make() {
        return {
          kind: 'choice',
          prompt: 'In Larkum, Zhu and Sakmann\'s experiments, what made a cortical pyramidal neuron fire a burst of spikes?',
          options: [
            'A spike travelling back into the dendrite coinciding, within several milliseconds, with input to the far end of the apical dendrite, which together triggered a dendritic calcium spike.',
            'Input to the far dendrite alone, which always reaches the cell body without loss.',
            'A spike at the cell body alone, which always produces a burst.',
            'Inhibitory input to the dendrite, which triggers a rebound burst.',
          ],
          correct: 0,
          solution: `Either input alone was weak; together they triggered a calcium spike in the dendrite and a burst at the axon.
Dendritic inhibition could block it. The neuron was detecting coincidence between two input streams.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Megías, Emri, Freund & Gulyás (2001), "Total number and distribution of inhibitory and excitatory synapses on hippocampal CA1 pyramidal cells", Neuroscience 102:527-540 (via the Waterloo Computational Neuroscience constants page)',
      url: 'https://compneuro.uwaterloo.ca/research/constants-constraints/typical-number-of-inputs.html',
      detail: 'About 30,000 excitatory and about 1,700 inhibitory inputs per CA1 pyramidal cell.',
    },
    {
      title: 'Wikipedia: Pyramidal cell',
      url: 'https://en.wikipedia.org/wiki/Pyramidal_cell',
      detail: 'Excitatory glutamatergic projection neurons of cortex, hippocampus and amygdala; named for the conic soma, about 20 µm long; one apical dendrite toward the cortical surface, three to five basal dendrites; about 30,000 excitatory and 1,700 inhibitory inputs.',
    },
    {
      title: 'BioNumbers BNID 112055: synaptic connections per neocortical neuron',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112055',
      detail: 'About 7,000 (Pakkenberg et al. 2003).',
    },
    {
      title: 'Song, Sjöström, Reigl, Nelson & Chklovskii (2005), "Highly nonrandom features of synaptic connectivity in local cortical circuits", PLoS Biol. 3:e68',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1054880',
      detail: 'Rat visual cortex layer 5 pairs: mean unitary EPSP 0.77 mV, lognormal; connections above 1.2 mV are 17% of connections and carry about half the total weight.',
    },
    {
      title: 'Wikipedia: Action potential',
      url: 'https://en.wikipedia.org/wiki/Action_potential',
      detail: 'Threshold typically 15 mV above rest.',
    },
    {
      title: 'Wikipedia: Cable theory',
      url: 'https://en.wikipedia.org/wiki/Cable_theory',
      detail: 'Typical membrane time constant about 20 ms; 36.8% remaining at one length constant.',
    },
    {
      title: 'Larkum, Zhu & Sakmann (1999), "A new cellular mechanism for coupling inputs arriving at different cortical layers", Nature 398:338-341',
      url: 'https://ideas.repec.org/a/nat/nature/v398y1999i6725d10.1038_18686.html',
      detail: 'Back-propagating spike plus distal dendritic input within a window of several ms triggers a dendritic calcium spike and axonal burst; dendritic inhibition can block it.',
    },
    {
      title: 'Poirazi, Brannon & Mel (2003), "Pyramidal neuron as two-layer neural network", Neuron 37:989-999',
      url: 'https://bibbase.org/network/publication/poirazi-brannon-mel-pyramidalneuronastwolayerneuralnetwork-2003',
      detail: 'CA1 pyramidal model; firing rate predicted by treating several dozen thin terminal branches as independent sigmoidal subunits summed and thresholded at the soma.',
    },
    {
      title: 'Beniaguev, Segev & London (2021), "Single cortical neurons as deep artificial neural networks", Neuron 109:2727-2739',
      url: 'https://cris.huji.ac.il/en/publications/single-cortical-neurons-as-deep-artificial-neural-networks/',
      detail: 'A temporally convolutional DNN with five to eight layers was required to capture the I/O mapping of a detailed layer 5 pyramidal cell model at millisecond resolution; without NMDA receptors, a fully connected network with one hidden layer sufficed.',
    },
    {
      title: 'Kováč (2010), "The 20 W sleep-walkers", EMBO Reports 11:2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2816633',
      detail: 'Brain power about 20 W; about 20% of the body\'s energy for about 2% of its mass.',
    },
    {
      title: 'Wikipedia: Human brain',
      url: 'https://en.wikipedia.org/wiki/Human_brain',
      detail: 'About 86 billion neurons; brain about 2% of body weight; up to 20% of the body\'s energy.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'In vivo about 47 kJ/mol (E. coli) to about 70 kJ/mol (recovering human muscle).',
    },
    {
      title: 'Attwell & Laughlin (2001), "An energy budget for signaling in the grey matter of the brain", J. Cereb. Blood Flow Metab. 21:1133-1145 (PubMed abstract)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11598490/',
      detail: 'Action potentials 47%, postsynaptic glutamate effects 34%, resting potentials 13%, glutamate recycling 3% of signalling energy; predicts distributed codes with about 15% or fewer of neurons simultaneously active.',
    },
    {
      title: 'Howarth, Gleeson & Attwell (2012), "Updated energy budgets for neural computation in the neocortex and cerebellum", J. Cereb. Blood Flow Metab. 32:1222-1232',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3390818',
      detail: 'Cortex: postsynaptic glutamate receptors 50%, action potentials 21%, resting potentials 20%, presynaptic Ca²⁺ and vesicle cycling 5%, transmitter recycling 4%; Na⁺ overlap factor 1.24 for cortical pyramidal neurons (from Carter & Bean 2009) instead of 4; mean firing rate 4 Hz.',
    },
    {
      title: 'Alle, Roth & Geiger (2009), Science 325:1405 (PubMed abstract)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19745156/',
      detail: 'Na⁺ entry 1.3 times the theoretical minimum in hippocampal mossy fibre axons.',
    },
  ],
  media: ['pyramidal-neuron-golgi-hippocampus', 'cajal-cortex-drawings'],
}
