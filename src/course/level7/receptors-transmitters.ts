import { fmt, num } from '../answers'
import { thermalVoltage_mV } from '../constants'
import type { Topic } from '../types'

/** (kT/e) ln 10 at 37 °C, mV. */
const DECADE = thermalVoltage_mV() * Math.LN10

/**
 * Fraction of NMDA receptor channels not blocked by Mg²⁺ (Jahr & Stevens 1990, as given in Ermentrout's synapse
 * notes): B(V) = 1 / (1 + [Mg]/3.57 · e^(−0.062 V)), V in mV, [Mg] in mM.
 */
const mgUnblocked = (V: number, mg = 1) => 1 / (1 + (mg / 3.57) * Math.exp(-0.062 * V))

/** Typical mammalian chloride (Byrne et al., Table 2): 7 mM in, 116 mM out. */
const E_CL = -DECADE * Math.log10(116 / 7)

/** Decay time constants used in the problems: AMPA about 5 ms; NMDA 25-120 ms (Ermentrout's synapse notes). */
const TAU_AMPA = 5

const DRUGS = [
  { drug: 'Benzodiazepines (such as diazepam)', action: 'make GABA_A receptor channels open more often when GABA binds, strengthening inhibition' },
  { drug: 'Ketamine', action: 'blocks the open channel of the NMDA receptor' },
  { drug: 'Curare', action: 'blocks the muscle\'s nicotinic acetylcholine receptors, so nerve spikes no longer excite it: paralysis' },
  { drug: 'Botulinum toxin', action: 'cuts SNARE proteins inside the terminal, so vesicles cannot fuse and release stops' },
  { drug: 'Cocaine', action: 'blocks the dopamine transporter (the pump that takes dopamine back up), so dopamine lingers in the synapse' },
  { drug: 'Fluoxetine (a selective serotonin reuptake inhibitor, SSRI)', action: 'blocks the reuptake of serotonin, so serotonin stays in the synapse longer' },
]

export const receptorsTransmitters: Topic = {
  id: 'l7-receptors-transmitters',
  level: 7,
  unit: 'synapses',
  title: 'Transmitters and receptors',
  summary:
    'Whether a synapse excites or inhibits is set by the receptor\'s channel and its reversal potential, not by the transmitter. Glutamate and GABA do the fast work through ion channels; dopamine, serotonin and others reset the state of whole circuits through slower G-protein receptors.',
  prereqs: ['l7-synapse', 'l4-signalling'],
  minutes: 22,
  why: `The same molecule can make one neuron fire, quiet another and, a second later, change how a third responds for
minutes. What a transmitter does is decided by the receptor it lands on. Knowing the few main receptor types, and the
one equation that says which way current flows through each, explains excitation and inhibition, the coincidence
detector at the heart of learning, and how anaesthetics, sedatives, antidepressants and addictive drugs act.`,
  body: [
    {
      kind: 'text',
      md: `**Two ways to respond.** A receptor is a protein that binds a transmitter and does something. At synapses there
are two families, the two you met in Level 4:

- **Ionotropic receptors** are ion channels with a binding site: transmitter binds, the pore opens, ions flow, within a
  millisecond. Their effects rise and decay in milliseconds to tens of milliseconds.
- **Metabotropic receptors** are G-protein-coupled receptors (GPCRs). Binding sets off a G protein, second messengers
  and kinases; channels are opened or closed indirectly, more slowly, and the effects can last seconds to minutes.

The same transmitter usually has both kinds. Glutamate acts on ionotropic AMPA, NMDA and kainate receptors and on
metabotropic glutamate receptors; **GABA** (gamma-aminobutyric acid, the brain's main inhibitory transmitter) on
ionotropic GABA_A and metabotropic GABA_B receptors; acetylcholine on
ionotropic nicotinic and metabotropic muscarinic receptors.`,
    },
    {
      kind: 'text',
      md: `**Which way does current flow?** An open channel passes current $I = g\\,(V - E_{\\text{rev}})$, the driving force of
Level 0 times a **conductance** $g$, which is one over a resistance and is measured in siemens (S). Single synapses
deal in nanosiemens (nS, $10^{-9}$ S) and picoamperes (pA, $10^{-12}$ A), and 1 nS times 1 mV is 1 pA.
$E_{\\text{rev}}$, the **reversal potential**, is the voltage at which the current through
that channel is zero. For a channel selective for one ion it is that ion's Nernst potential; for a channel passing
several ions it is a weighted compromise (the Goldman equation).

- **AMPA receptors** pass Na⁺ and K⁺ about equally, so $E_{\\text{rev}} \\approx 0$ mV. At a resting $-65$ mV the driving
  force is $-65$ mV: inward current, depolarisation, toward threshold. This is **excitation**, and the voltage change is an
  **excitatory postsynaptic potential** (EPSP).
- **GABA_A receptors** pass Cl⁻, so $E_{\\text{rev}} \\approx E_{Cl}$. With the typical mammalian chloride concentrations
  (7 mM in, 116 mM out), $E_{Cl} \\approx ${fmt(E_CL, 2)}$ mV; measured GABA_A responses reverse near −70 mV. Opening them pulls the
  voltage toward −70 mV, away from threshold: **inhibition**, an inhibitory postsynaptic potential (IPSP).`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A transmitter is not excitatory or inhibitory; **a receptor is**, through its reversal potential.
$I = g(V - E_{\\text{rev}})$: if $E_{\\text{rev}}$ is above threshold the synapse pushes the cell toward firing; if it is at or
below rest, it holds the cell back.`,
    },
    {
      kind: 'text',
      md: `**Inhibition can be silent.** If a neuron rests at −65 mV and GABA_A reverses at −70 mV, opening GABA_A channels
barely moves the voltage. It still inhibits. The open chloride conductance holds the membrane near −70 mV, so any
excitatory current that arrives at the same time leaks back out through it. This is **shunting inhibition**. In steady state the voltage is the conductance-weighted average of
the reversal potentials, $V = \\sum g_i E_i / \\sum g_i$, so adding a conductance whose reversal sits at rest enlarges the
denominator: it roughly *divides* the effect of excitation rather than subtracting a fixed amount.

The sign can even flip. In immature neurons, chloride is held *higher* inside than in adults (a chloride importer
dominates early, an exporter later), so $E_{Cl}$ sits above rest and GABA depolarises. Same transmitter, same receptor,
opposite effect, set entirely by an ion gradient.`,
    },
    {
      kind: 'check',
      prompt: `Opening a channel barely moves the resting voltage. How could you tell from a second input whether the
channel is doing anything?`,
      explanation: `Compare the voltage rise from the same excitatory input with the channel open and closed. An open channel
can provide a path for current to leak away, shrinking the rise even when it barely changes the starting
voltage.`,
    },
    {
      kind: 'text',
      md: `**The main fast receptors.**

| Receptor | Transmitter | Ions | Reversal | Time course |
|---|---|---|---|---|
| AMPA | glutamate | Na⁺, K⁺ | about 0 mV | rise 0.4-0.8 ms, decay about 5 ms |
| NMDA | glutamate (plus glycine or D-serine) | Na⁺, K⁺, **Ca²⁺** | about 0 mV | rise about 20 ms, decay 25-120 ms; **blocked by Mg²⁺ near rest** |
| GABA_A | GABA | Cl⁻ | about −70 mV | fast |
| Nicotinic | acetylcholine | Na⁺, K⁺ | depolarising | fast; the receptor at the neuromuscular junction |

Glutamate is the transmitter at well over 90% of the synapses in the human brain, and it excites; GABA is the inhibitory
transmitter at more than 90% of the rest. More than a hundred transmitters are known, but these two do most of the fast
traffic.`,
    },
    {
      kind: 'text',
      md: `**NMDA: a receptor that asks two questions.** The NMDA receptor opens only when glutamate is bound, but at
negative voltages its pore is plugged by a magnesium ion from the outside fluid. Depolarisation drives the positively
charged Mg²⁺ out of the pore. The fraction of channels unblocked is well described by

$$B(V) = \\frac{1}{1 + \\dfrac{[\\text{Mg}^{2+}]}{3.57\\ \\text{mM}}\\,e^{-0.062\\,V}}\\qquad (V\\ \\text{in mV}).$$

The fluid around the brain holds about 1 mM Mg²⁺ (2.0-2.5 mEq/L in cerebrospinal fluid; a milliequivalent counts
charges, so divide by 2). With 1 mM:

| Voltage | Unblocked fraction $B$ |
|---|---|
${[-70, -50, -40, -20, 0].map((V) => `| ${V < 0 ? '−' + -V : V} mV | ${fmt(mgUnblocked(V), 2)} |`).join('\n')}

At rest only about 4% of glutamate-bound NMDA channels conduct; at −20 mV about half do. So the NMDA receptor passes
current only if **glutamate has been released** (the presynaptic cell fired) **and the postsynaptic membrane is already
depolarised** (the postsynaptic cell is active). It is a molecular **AND gate**, a coincidence detector, and the calcium it
lets in is the trigger for synaptic learning in the next topic.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `AMPA decays in about **5 ms**, NMDA in **25-120 ms**; metabotropic effects last **seconds to minutes**. NMDA
unblocking with 1 mM Mg²⁺: about **4% at −70 mV**, **half at −20 mV**. Glutamate is the transmitter at **over 90%** of
human brain synapses.`,
    },
    {
      kind: 'text',
      md: `**Neuromodulators: few neurons, many targets.** A handful of transmitters, among them **dopamine**,
**serotonin**, **noradrenaline** and acetylcholine (in the brain), are made by small clusters of neurons whose axons spread
through huge territories, and they act mostly on GPCRs. Their job is less to carry a specific message than to change the
state of whole circuits: how excitable neurons are, how strongly synapses respond, whether synapses learn.

The numbers are striking. A human brain has about 86 billion neurons, but the main cluster of dopamine neurons, the
substantia nigra pars compacta, which supplies the striatum (a deep brain region involved in movement and reward),
holds only about 382,000 neurons on each side of the brain (about 12,000 in a rat). Extrapolating from
rat anatomy, each human one's axon is estimated to branch to a total length of about 4.5 metres and to make 1 to
2.4 million synapses. Serotonin neurons sit in a few brainstem clusters, the raphe nuclei; most of the body's serotonin, about 90%,
is actually made in the gut, not the brain. Later topics on valence and reinforcement return to what dopamine signals.`,
    },
    {
      kind: 'text',
      md: `**Drugs act at synapses.** Because synapses are chemical, they are where chemistry from outside gets in.

| Drug | What it does |
|---|---|
${DRUGS.map((d) => `| ${d.drug} | ${d.action} |`).join('\n')}

Barbiturates, alcohol, several general anaesthetics and some steroids also strengthen GABA_A receptors, at sites of
their own, and their effects compound: combining benzodiazepines with barbiturates is strongly synergistic and can be
dangerous. Two cautions. A drug's mechanism is not its explanation: SSRIs block serotonin reuptake, yet the simple theory
that depression is a serotonin shortage was not borne out by later research. And neuromodulators reach so many targets that a drug aimed at one disorder touches many systems.
Level 9 treats dose, occupancy and selectivity properly.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Dopamine is the pleasure chemical" and "GABA is the calming chemical" are the kind of shortcut this topic
warns against. What dopamine or GABA does depends on which receptor it reaches, in which cell, with which ion gradients,
and the same molecule can excite through one receptor and inhibit through another.`,
    },
  ],
  worked: {
    problem: `A cortical neuron sits at −65 mV. One synapse opens AMPA channels with a conductance of 1 nS (reversal
0 mV); another opens GABA_A channels with 1 nS (reversal −70 mV). Find each current. Then repeat at −50 mV, when the
cell has been depolarised by other inputs.`,
    steps: [
      'Use $I = g(V - E_{\\text{rev}})$. 1 nS × 1 mV = 1 pA.',
      'At −65 mV: $I_{AMPA} = 1 \\times (-65 - 0) = -65$ pA (inward, depolarising). $I_{GABA} = 1 \\times (-65 + 70) = +5$ pA (outward, small).',
      'At −50 mV: $I_{AMPA} = 1 \\times (-50) = -50$ pA. $I_{GABA} = 1 \\times (-50 + 70) = +20$ pA.',
      'As the cell depolarises toward threshold, the GABA_A current grows: inhibition pushes back harder the closer the cell gets to firing.',
    ],
    answer: `At rest the GABA_A synapse passes only 5 pA and seems to do nothing, while AMPA passes 65 pA inward. At −50 mV
it passes 20 pA outward, cancelling 40% of the AMPA current. Inhibition through a reversal potential near rest acts like a
brake that tightens as the voltage rises.`,
  },
  problems: [
    {
      id: 'mg-block',
      make(rng) {
        const V = rng.pick([-80, -70, -60, -40, -30, -20, -10])
        const mg = rng.pick([0.5, 1, 1.2, 2])
        const B = mgUnblocked(V, mg)
        return {
          kind: 'numeric',
          prompt: `The fraction of glutamate-bound NMDA receptors not blocked by magnesium is
$B = 1/\\left(1 + \\tfrac{[\\text{Mg}]}{3.57}e^{-0.062 V}\\right)$, with $[\\text{Mg}]$ in mM and $V$ in mV. What is $B$ at
$V = ${V}$ mV with ${mg} mM Mg²⁺?`,
          answer: B,
          solution: `$e^{-0.062 \\times (${V})} = e^{${fmt(-0.062 * V)}} = ${fmt(Math.exp(-0.062 * V))}$. Times ${mg}/3.57: ${fmt((mg / 3.57) * Math.exp(-0.062 * V))}.
$B = 1/(1 + ${fmt((mg / 3.57) * Math.exp(-0.062 * V))}) =$ ${num(B)}.`,
        }
      },
    },
    {
      id: 'coincidence-ratio',
      make(rng) {
        const Vrest = rng.pick([-75, -70, -65])
        const Vdep = rng.pick([-30, -20, -10, 0])
        const ratio = mgUnblocked(Vdep) / mgUnblocked(Vrest)
        return {
          kind: 'numeric',
          prompt: `With 1 mM Mg²⁺, by what factor does the unblocked fraction of NMDA receptors rise when the postsynaptic
membrane is depolarised from ${Vrest} mV to ${Vdep} mV? Use $B = 1/\\left(1 + \\tfrac{1}{3.57}e^{-0.062 V}\\right)$.`,
          answer: ratio,
          unit: '×',
          solution: `$B(${Vrest}) = ${fmt(mgUnblocked(Vrest))}$; $B(${Vdep}) = ${fmt(mgUnblocked(Vdep))}$. Ratio ${num(ratio)}. (The current rises by less,
because the driving force toward 0 mV also shrinks as the cell depolarises.)`,
        }
      },
    },
    {
      id: 'synaptic-current',
      make(rng) {
        const receptor = rng.pick([
          { name: 'AMPA', E: 0 },
          { name: 'GABA_A', E: -70 },
          { name: 'NMDA (fully unblocked)', E: 0 },
          { name: 'GABA_B (potassium channels)', E: -100 },
        ])
        const V = rng.pick([-75, -65, -55, -40])
        const g = rng.pick([0.5, 1, 2, 5])
        const I = g * (V - receptor.E)
        return {
          kind: 'numeric',
          prompt: `A synapse opens ${g} nS of ${receptor.name} receptor conductance while the cell is at ${V} mV. The reversal potential
is ${receptor.E} mV. What is the synaptic current in pA? Give the sign (negative means inward, depolarising).`,
          answer: I,
          unit: 'pA',
          hint: `The driving voltage is the present voltage minus the reversal potential. Keep its sign when multiplying by conductance.`,
          solution: `$I = g(V - E_{\\text{rev}}) = ${g} \\times (${V} - (${receptor.E})) =$ ${num(I)} pA: ${I < 0 ? 'inward, pushing the cell toward threshold' : 'outward, holding the cell back'}.`,
        }
      },
    },
    {
      id: 'chloride-reversal',
      make(rng) {
        const clIn = rng.pick([5, 7, 10, 20, 30])
        const clOut = rng.pick([110, 116, 120])
        const E = -DECADE * Math.log10(clOut / clIn)
        return {
          kind: 'numeric',
          prompt: `A neuron holds ${clIn} mM Cl⁻ inside, with ${clOut} mM outside. What is the reversal potential of its GABA_A
receptors (a pure chloride channel) at 37 °C, in mV? Use $E = -${fmt(DECADE)}\\log_{10}(c_{\\text{out}}/c_{\\text{in}})$ for an
anion.`,
          answer: E,
          unit: 'mV',
          solution: `$E_{Cl} = -${fmt(DECADE)} \\times \\log_{10}(${clOut}/${clIn}) = -${fmt(DECADE)} \\times ${fmt(Math.log10(clOut / clIn))} =$ ${num(E)} mV.
${E > -60 ? 'That is above a typical resting voltage, so opening GABA_A channels would depolarise this cell, as in immature neurons.' : 'That is at or below rest, so GABA_A inhibits.'}`,
        }
      },
    },
    {
      id: 'decay-remaining',
      make(rng) {
        const tau = rng.pick([TAU_AMPA, 25, 50, 100])
        const t = rng.pick([5, 10, 20, 50])
        const frac = Math.exp(-t / tau)
        return {
          kind: 'numeric',
          prompt: `A synaptic conductance decays exponentially with time constant ${tau} ms (${tau === TAU_AMPA ? 'typical of AMPA' : 'within the NMDA range of 25-120 ms'}).
What fraction of its peak remains ${t} ms after the peak?`,
          answer: frac,
          solution: `$e^{-t/\\tau} = e^{-${t}/${tau}} =$ ${num(frac)}. ${tau === TAU_AMPA ? 'AMPA input is gone within tens of milliseconds' : 'NMDA input lingers for tens of milliseconds'}, which sets how long a synapse can be "remembered" for coincidence with later activity.`,
        }
      },
    },
    {
      id: 'drug-action',
      make(rng) {
        const index = rng.int(0, DRUGS.length - 1)
        const others = rng.shuffle(DRUGS.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([DRUGS[index], ...others])
        return {
          kind: 'choice',
          prompt: `What does ${DRUGS[index].drug.charAt(0).toLowerCase() + DRUGS[index].drug.slice(1)} do at synapses?`,
          options: options.map((o) => o.action.charAt(0).toUpperCase() + o.action.slice(1) + '.'),
          correct: options.indexOf(DRUGS[index]),
          solution: `${DRUGS[index].drug} ${DRUGS[index].action}.`,
        }
      },
    },
    {
      id: 'what-sets-sign',
      make() {
        return {
          kind: 'choice',
          prompt: 'What decides whether a fast synapse excites or inhibits the postsynaptic neuron?',
          options: [
            'The reversal potential of the receptor channel it opens, compared with the cell\'s threshold and resting voltage.',
            'The identity of the transmitter: glutamate always excites and GABA always inhibits.',
            'The size of the synaptic vesicles: large vesicles excite and small ones inhibit.',
            'Whether the presynaptic neuron fires one spike or a burst.',
          ],
          correct: 0,
          solution: `$I = g(V - E_{\\text{rev}})$. A channel reversing near 0 mV drives the cell toward threshold; one reversing near or
below rest holds it back. That is why GABA depolarises immature neurons, whose chloride gradient is different.`,
        }
      },
    },
    {
      id: 'iono-vs-metabo',
      make() {
        return {
          kind: 'choice',
          prompt: 'Glutamate acts on both AMPA receptors and metabotropic glutamate receptors. How do the two responses differ?',
          options: [
            'AMPA receptors are channels that open within a millisecond and close within milliseconds; metabotropic receptors act through G proteins and second messengers, more slowly and for seconds or longer.',
            'AMPA receptors work through G proteins and are slow; metabotropic receptors are fast ion channels.',
            'Both are ion channels; metabotropic receptors simply have a larger conductance.',
            'Metabotropic receptors only work on the presynaptic side and AMPA receptors only on the postsynaptic side.',
          ],
          correct: 0,
          solution: 'Ionotropic means the receptor is the channel; metabotropic means it is a GPCR that changes cell chemistry (Level 4), acting more slowly but for longer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Neurotransmitter',
      url: 'https://en.wikipedia.org/wiki/Neurotransmitter',
      detail:
        'Glutamate excitatory at well over 90% of human brain synapses; GABA inhibitory at more than 90% of the rest; more than 100 transmitters identified; about 90% of serotonin made in the intestine, the rest by neurons of the raphe nuclei; serotonin-depression theory not borne out; cocaine blocks the dopamine transporter; curare blocks neuromuscular transmission; fluoxetine blocks serotonin reuptake.',
    },
    {
      title: 'Wikipedia: GABA_A receptor',
      url: 'https://en.wikipedia.org/wiki/GABAA_receptor',
      detail: 'Chloride-selective pentameric channel; IPSP reversal about −70 mV (GABA_B −100 mV); benzodiazepines increase opening frequency, barbiturates opening duration; ethanol, anaesthetics and neurosteroids are positive modulators; depolarising GABA in immature neurons (NKCC1 early, KCC2 later).',
    },
    {
      title: 'Wikipedia: NMDA receptor',
      url: 'https://en.wikipedia.org/wiki/NMDA_receptor',
      detail: 'Voltage-dependent Mg²⁺ block; coincidence detector requiring glutamate and depolarisation; high Ca²⁺ permeability; glycine or D-serine co-agonist; reversal near 0 mV; ketamine and PCP block the channel; triggers LTP and LTD.',
    },
    {
      title: 'Ermentrout (University of Pittsburgh), course notes on synapses: AMPA/kainate and NMDA sections',
      url: 'https://sites.pitt.edu/~phase/bard/bardware/classes/synapse/node7.html',
      detail: 'AMPA: rise 0.4-0.8 ms, decay about 5 ms, reversal 0 mV. NMDA: rise about 20 ms, decay 25-120 ms, reversal 0 mV; Mg block B(V) = 1/(1 + e^(−0.062V)[Mg]/3.57), after Jahr & Stevens.',
    },
    {
      title: 'Jahr & Stevens (1990), "Voltage dependence of NMDA-activated macroscopic conductances predicted by single-channel kinetics", J. Neurosci. 10:3178',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6570236',
      detail: 'Mg²⁺ from 1 µM to 10 mM; block described by a gating function from single-channel rate constants.',
    },
    {
      title: 'Wikipedia: Cerebrospinal fluid',
      url: 'https://en.wikipedia.org/wiki/Cerebrospinal_fluid',
      detail: 'Magnesium 2.0-2.5 mEq/L (1.0-1.25 mM).',
    },
    {
      title: 'Byrne et al., Neuroscience Online, "Membrane Transport", Table 2',
      url: 'https://neurotext.library.stonybrook.edu/C1/C1_5/C1_5.html',
      detail: 'Typical mammal: Cl⁻ 7 mM in, 116 mM out.',
    },
    {
      title: 'Wikipedia: Metabotropic receptor',
      url: 'https://en.wikipedia.org/wiki/Metabotropic_receptor',
      detail: 'Effects lasting seconds to minutes; examples metabotropic glutamate, muscarinic acetylcholine and GABA_B receptors.',
    },
    {
      title: 'Bolam & Pissadaki (2012), "Living on the edge with too many mouths to feed: why dopamine neurons die", Movement Disorders 27:1478',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3504389',
      detail: 'Human substantia nigra pars compacta about 382,000 dopamine neurons (rat 12,000); estimated total axon length about 4.5 m and 1-2.4 million striatal synapses per human neuron (extrapolated from rat).',
    },
    {
      title: 'Wikipedia: Human brain',
      url: 'https://en.wikipedia.org/wiki/Human_brain',
      detail: 'About 86 billion neurons.',
    },
    {
      title: 'Wikipedia: SNARE protein',
      url: 'https://en.wikipedia.org/wiki/SNARE_protein',
      detail: 'Botulinum toxin is a protease that cleaves SNARE proteins (types A, C, E cleave SNAP-25; B, D, F target VAMP2).',
    },
  ],
  media: ['neuromuscular-junction-tem-nimh'],
}
