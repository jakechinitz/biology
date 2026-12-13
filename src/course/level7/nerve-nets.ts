import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Rule-of-thumb diffusion coefficient of a typical protein in water, µm²/s (BioNumbers BNID 104058). */
const D_PROTEIN = 100
/** Conduction speed through the Hydra nerve net from earlier electrophysiology, cm/s (cited by Dupre & Yuste 2017). */
const HYDRA_SPEED_CM_S = 4.6
/** Mean interval between contraction bursts in Hydra, minutes (Dupre & Yuste 2017: 4.4 min). */
const CB_INTERVAL_MIN = 4.4
/** Share of Hydra neurons in each body-wide network, % (Dupre & Yuste 2017). */
const NETWORKS = [
  { name: 'CB (contraction burst)', short: 'CB', share: 36.8, does: 'fires with the whole-body contractions' },
  { name: 'RP1 (rhythmic potential 1)', short: 'RP1', share: 37.1, does: 'fires with elongation, the animal stretching out' },
  { name: 'RP2 (rhythmic potential 2)', short: 'RP2', share: 16, does: 'fires with radial contractions, a squeeze around the body' },
]

/** Neuron counts for the size ladder (Wikipedia, List of animals by number of neurons). */
const LADDER = [
  'a sponge (no neurons)',
  'the worm *C. elegans* (302 neurons)',
  'a box jellyfish (roughly 9,000 to 18,000 neurons)',
  'a fruit fly (about 150,000)',
  'a mouse (about 71 million)',
  'a human (about 86 billion)',
]

export const nerveNets: Topic = {
  id: 'l7-nerve-nets',
  level: 7,
  unit: 'history',
  title: 'The first nervous systems',
  summary:
    'Sponges and placozoans coordinate without neurons. Cnidarians such as Hydra and jellyfish have a diffuse nerve net that fires in a few body-wide patterns. Comb jellies have a nerve net so strange that neurons may have evolved twice.',
  prereqs: ['l7-synapse', 'l6-multicellularity'],
  minutes: 22,
  why: `Touch one part of a small animal and the whole body can contract. How does the far side find out in time?
The freshwater animal Hydra lets us ask what a network of neurons can do without a central brain.`,
  body: [
    {
      kind: 'text',
      md: `**Meet Hydra.** *Hydra* is a small freshwater animal, a soft tube between half a millimetre and about 1.5 cm long,
glued to a leaf at one end and ringed with tentacles around a mouth at the other. It is a **cnidarian**, the group that
also contains jellyfish, sea anemones and the polyps that build coral reefs. Every few minutes it scrunches into a ball,
then slowly stretches out again; when prey brushes a tentacle, it stings and swallows it.

It has no brain. Its neurons, a few hundred to a few thousand depending on its size, are spread through the body wall as
a **nerve net**: a mesh of neurons with no central cluster. The clip below is real footage of a living Hydra whose
neurons were engineered to glow when they fire (calcium imaging: a protein that fluoresces when calcium ions rush into a
firing neuron). Each circle marks one neuron.`,
    },
    {
      kind: 'media',
      id: 'hydra-neural-activity-yuste',
      caption:
        'Real calcium imaging of a behaving Hydra (Dupre and Yuste). Watch how neurons light up together across the whole body rather than one at a time: a nerve net tends to fire as a unit.',
    },
    {
      kind: 'text',
      md: `**Animals without neurons.** Not every animal has neurons. The main branches of the animal family tree differ:

| Group | Examples | Neurons? |
|---|---|---|
| Sponges | bath sponges, glass sponges | none |
| Placozoans | *Trichoplax*, a flat crawling disc about a millimetre across | none, but neuron-like secretory cells |
| Cnidarians | Hydra, jellyfish, anemones, corals | a nerve net, sometimes with rings or clusters |
| Ctenophores (comb jellies) | *Mnemiopsis*, *Pleurobrachia* | a nerve net of an unusual kind |
| Bilaterians | worms, insects, fish, us | a centralised nervous system with a brain |

A **sponge** is a filter feeder that pumps water through channels in its body. It still coordinates: its outer cells
contract together to squeeze the channels and flush out sediment, and glass sponges send electrical impulses through
their fused tissue to stop their pumping when the water turns dirty. **Placozoans** have at least six cell types and
no neurons, but they do have **peptidergic cells**, cells that release short protein signals (peptides) and carry some of
the molecular kit of neurons, though no synapses.`,
    },
    {
      kind: 'text',
      md: `**Why bother with neurons?** Chemical signals alone are slow over any distance, because diffusion time grows as
distance squared (Level 0). A typical protein in water has $D \\approx ${D_PROTEIN}$ µm²/s. To spread 1 cm, about the
length of a large Hydra, takes roughly

$$t \\approx \\frac{L^2}{2D} = \\frac{(10^4\\ \\text{µm})^2}{2 \\times ${D_PROTEIN}\\ \\text{µm}^2/\\text{s}} = ${fmt(1e8 / (2 * D_PROTEIN))}\\ \\text{s} \\approx ${fmt(1e8 / (2 * D_PROTEIN) / 86400, 2)}\\ \\text{days}.$$

A nerve net carries the same message along wires. Electrical recordings put conduction through Hydra's tentacles at
about ${HYDRA_SPEED_CM_S} cm/s, so 1 cm takes about ${fmt(1 / HYDRA_SPEED_CM_S, 2)} s, millions of times faster. That is the first thing neurons
buy: a signal that reaches the far side of the body in time to matter, and lands on particular cells instead of
everything nearby.`,
    },
    {
      kind: 'check',
      prompt: `Imagine doubling the distance between a sensor and a muscle. Compare diffusion time with travel time for a
signal moving at a fixed speed. Which pays the larger penalty?`,
      explanation: `Diffusion takes four times as long because time scales with distance squared. At fixed speed the trip
takes twice as long. The advantage of a travelling signal grows with body size.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Hydra: a few hundred to a few thousand neurons, body 0.5 mm to 1.5 cm. Conduction through the net about
**${HYDRA_SPEED_CM_S} cm/s**; a protein diffusing the same centimetre would take days. For scale: *C. elegans* has 302 neurons, a
fruit fly about 150,000, a human about $8.6 \\times 10^{10}$.`,
    },
    {
      kind: 'text',
      md: `**What the Hydra net actually does.** Dupre and Yuste (2017) imaged almost every neuron of a living Hydra at once
and found that the net is really several separate nets laid on top of each other. Three span the whole body, and no
neuron belongs to more than one:

| Network | Share of neurons | Fires with |
|---|---|---|
| CB | about 37% | whole-body contraction bursts, roughly once every ${CB_INTERVAL_MIN} min |
| RP1 | about 37% | elongation, stretching out (also in response to light) |
| RP2 | about 16% | radial contractions, a squeeze around the body |

Within a network, neurons fire nearly together, within the same tenth of a second. A fourth, local network near the
tentacle base goes with nodding. So a nerve net behaves less like a computer and more like a small set of body-wide
switches, each driving one movement.`,
    },
    {
      kind: 'text',
      md: `That design has a limit. A nerve net does not report **where** a stimulus came from: touch a Hydra anywhere and it
gives the same response. With no front end and no place where information converges, it can react but cannot aim.
Its relatives do add some structure: a box jellyfish has roughly 9,000 to 18,000 neurons in its net plus about a
thousand in each of four sensory clusters called rhopalia, which carry its eyes.

The video in the media list below, a short summary by Lovas and Yuste, shows how the net of a Hydra cut in pieces
rebuilds itself and becomes synchronised again as the animal regenerates.`,
    },
    {
      kind: 'text',
      md: `**Comb jellies: neurons twice?** Ctenophores, or comb jellies, are transparent marine animals that swim with rows
of beating cilia (hair-like rods on their cells). They look like jellyfish but are a separate branch, and their nervous
system is odd in two ways.

- **Different chemistry.** When Moroz and colleagues (2014) sequenced the genome of the sea gooseberry *Pleurobrachia
  bachei*, they found no sign that it uses serotonin, dopamine, acetylcholine or several other classic transmitters,
  and many genes that are specific to neurons in other animals were missing or not switched on in its neurons. It
  seems to rely on glutamate and many peptides instead.
- **Fused neurons.** Burkhardt and colleagues (2023) reconstructed the nerve net of a one-day-old *Mnemiopsis leidyi*
  with volume electron microscopy (a 3D reconstruction from thousands of electron-microscope images of thin
  slices). The five net neurons they traced share one continuous membrane, a single fused cell
  (a **syncytium**), with no chemical or electrical synapses between them.

Genome comparisons using the order of genes along chromosomes (Schultz et al., 2023) place comb jellies as the
sister group of **all** other animals, sponges included. If that is right, either neurons evolved twice, once in comb
jellies and once in the line leading to cnidarians and us, or sponges and placozoans lost the neurons their ancestors
had.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The comb-jelly story is not settled. Moroz and colleagues present an independent origin of neurons as a hypothesis
their data fit, and Burkhardt and colleagues say the resemblance between comb-jelly and cnidarian nerve nets "might only
be superficial". Treat "neurons evolved twice" as a live possibility, not a fact.`,
    },
    {
      kind: 'text',
      md: `**When?** Molecular clocks, which estimate dates from how far DNA sequences have diverged, put the common ancestor of cnidarians and bilaterians (the Eumetazoa) somewhere between
about 746 and 626 million years ago, and Bennett, following that literature, places the first nervous systems around
600 million years ago. Fossils of soft animals from this time are rare, so the dates carry wide error bars.

**Where this goes.** A nerve net coordinates a body, but it cannot steer it. The next topic, *Breakthrough 1:
steering*, is about the animals that added a front end, gathered their neurons into a brain, and began to turn toward
what is good and away from what is bad. Max Bennett's book *A Brief History of Intelligence* (2023) frames the rest of
this unit as five such breakthroughs; each topic says where his synthesis goes beyond the evidence.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Neurons first coordinated bodies, not decisions. A nerve net spreads a signal fast and fires in a few body-wide
patterns, each tied to one movement, but it does not encode where a stimulus is. Sponges and placozoans coordinate
without neurons at all, by contraction and secreted chemicals, and comb jellies may have invented neurons separately.`,
    },
  ],
  worked: {
    problem: `A chemical signal released at one end of a 5 mm Hydra must reach the other end. Compare (a) a protein diffusing
with $D = ${D_PROTEIN}$ µm²/s, using $t = L^2/2D$, with (b) a signal conducted through the nerve net at ${HYDRA_SPEED_CM_S} cm/s.`,
    steps: [
      '5 mm is 5,000 µm, so $L^2 = 2.5 \\times 10^{7}$ µm².',
      `Diffusion: $t = 2.5 \\times 10^{7} / (2 \\times ${D_PROTEIN}) = ${fmt(2.5e7 / (2 * D_PROTEIN))}$ s, about ${fmt(2.5e7 / (2 * D_PROTEIN) / 3600, 2)} hours.`,
      `Conduction: 5 mm is 0.5 cm, so $t = 0.5 / ${HYDRA_SPEED_CM_S} \\approx ${fmt(0.5 / HYDRA_SPEED_CM_S, 2)}$ s.`,
      `Ratio: $${fmt(2.5e7 / (2 * D_PROTEIN))} / ${fmt(0.5 / HYDRA_SPEED_CM_S, 2)} \\approx ${fmt(2.5e7 / (2 * D_PROTEIN) / (0.5 / HYDRA_SPEED_CM_S), 2)}$.`,
    ],
    answer: `Diffusion takes about a day and a half; the nerve net takes about a tenth of a second, roughly a million times
faster. Over the length of an animal, only wiring is fast enough to coordinate a movement.`,
  },
  problems: [
    {
      id: 'diffusion-vs-net',
      make(rng) {
        const Lmm = rng.pick([1, 2, 5, 10, 15])
        const Lum = Lmm * 1000
        const t = (Lum * Lum) / (2 * D_PROTEIN)
        const askHours = rng.pick([true, false])
        const answer = askHours ? t / 3600 : t
        return {
          kind: 'numeric',
          prompt: `A peptide signal with diffusion coefficient $D = ${D_PROTEIN}$ µm²/s must spread ${Lmm} mm along an animal's body.
Using $t = L^2/2D$, about how long does that take, in ${askHours ? 'hours' : 'seconds'}?`,
          answer,
          unit: askHours ? 'h' : 's',
          hint: `Convert the distance to micrometres before squaring. The diffusion coefficient then gives a time in seconds.`,
          solution: `$L = ${Lum}$ µm, so $t = ${Lum}^2 / (2 \\times ${D_PROTEIN}) = ${fmt(t)}$ s${askHours ? ` $= ${fmt(t)} / 3600 \\approx$ ${num(answer)} h` : ''}.
Doubling the distance would quadruple the time, which is why chemical signalling alone cannot coordinate a body of any size quickly.`,
        }
      },
    },
    {
      id: 'conduction-time',
      make(rng) {
        const Lcm = rng.pick([0.2, 0.5, 1, 1.5])
        const t = Lcm / HYDRA_SPEED_CM_S
        return {
          kind: 'numeric',
          prompt: `A signal travels through a Hydra's nerve net at about ${HYDRA_SPEED_CM_S} cm/s. How many seconds does it take to cross
${Lcm} cm of body?`,
          answer: t,
          unit: 's',
          solution: `$t = L / v = ${Lcm} / ${HYDRA_SPEED_CM_S} \\approx$ ${num(t)} s. Time grows only in proportion to distance, unlike diffusion.`,
        }
      },
    },
    {
      id: 'speedup',
      make(rng) {
        const Lmm = rng.pick([1, 3, 5, 10])
        const tDiff = (Lmm * 1000) ** 2 / (2 * D_PROTEIN)
        const tNet = Lmm / 10 / HYDRA_SPEED_CM_S
        const ratio = tDiff / tNet
        return {
          kind: 'numeric',
          prompt: `Over ${Lmm} mm, how many times faster is nerve-net conduction at ${HYDRA_SPEED_CM_S} cm/s than a protein diffusing with
$D = ${D_PROTEIN}$ µm²/s (use $t = L^2/2D$)? Give the ratio of the two times.`,
          answer: ratio,
          unit: '×',
          tolerance: 0.06,
          solution: `Diffusion: $(${Lmm * 1000})^2 / (2 \\times ${D_PROTEIN}) = ${fmt(tDiff)}$ s. Conduction: $${Lmm / 10} / ${HYDRA_SPEED_CM_S} = ${fmt(tNet)}$ s.
Ratio ${num(ratio)}. Because diffusion time grows as $L^2$ and conduction time as $L$, the advantage grows with body size.`,
        }
      },
    },
    {
      id: 'network-neurons',
      make(rng) {
        const n = rng.pick([600, 900, 1200, 2000])
        const net = rng.pick(NETWORKS)
        const count = (n * net.share) / 100
        return {
          kind: 'numeric',
          prompt: `In Dupre and Yuste's imaging, about ${net.share}% of a Hydra's neurons belonged to the ${net.name} network, which ${net.does}.
For a Hydra with ${n} neurons, about how many neurons is that?`,
          answer: count,
          unit: 'neurons',
          solution: `${n} × ${net.share / 100} ≈ ${num(count)} neurons. No neuron was found in more than one of the three body-wide networks.`,
        }
      },
    },
    {
      id: 'bursts-per-hour',
      make(rng) {
        const hours = rng.pick([1, 2, 6, 24])
        const bursts = (hours * 60) / CB_INTERVAL_MIN
        return {
          kind: 'numeric',
          prompt: `A Hydra's contraction-burst network fires on average about once every ${CB_INTERVAL_MIN} minutes. About how many whole-body
contraction bursts does it make in ${hours} hour${hours === 1 ? '' : 's'}?`,
          answer: bursts,
          unit: 'bursts',
          solution: `${hours} h is ${hours * 60} min; ${hours * 60} / ${CB_INTERVAL_MIN} ≈ ${num(bursts)}. The rhythm is spontaneous: it needs no stimulus.`,
        }
      },
    },
    {
      id: 'neuron-ladder',
      make(rng) {
        const start = rng.int(0, LADDER.length - 4)
        const items = LADDER.slice(start, start + 4)
        return {
          kind: 'order',
          prompt: 'Put these animals in order of how many neurons they have, fewest first.',
          items,
          solution: `In order: ${items.join('; ')}. Counts run from none at all (sponges) through a few hundred (the worm) to tens of billions (us): more than eight orders of magnitude among animals that have neurons.`,
        }
      },
    },
    {
      id: 'no-neurons',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which statement about sponges is correct?',
          options: [
            'They have no neurons, yet they coordinate contractions across the body, and glass sponges conduct electrical impulses through fused tissue.',
            'They have a simple nerve net like Hydra, which is why they can contract.',
            'They have no neurons and no coordination of any kind: each cell acts entirely alone.',
            'They have neurons but no synapses, like the nerve net of a comb jelly.',
          ],
          correct: 0,
          solution: `Adult sponges have no neurons. They still coordinate: outer cells contract to flush their water channels, and glass sponges
send electrical impulses through their syncytial tissue to stop pumping. Coordination came before neurons.`,
        }
      },
    },
    {
      id: 'net-limit',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why can a Hydra not turn toward the side where it was touched?',
          options: [
            'Its nerve net fires as a few body-wide units and does not encode where a stimulus came from, so the response is the same wherever it is touched.',
            'Its neurons are too slow: a signal takes minutes to cross the body.',
            'It has no muscle-like cells, so it cannot move at all.',
            'Its neurons cannot fire action potentials, only release peptides.',
          ],
          correct: 0,
          solution: `Conduction is fast (centimetres per second) and Hydra moves well. What it lacks is a place where the location of a
stimulus is represented and turned into a directed movement: a front end and a brain.`,
        }
      },
    },
    {
      id: 'comb-jelly',
      make() {
        return {
          kind: 'choice',
          prompt: 'What did Burkhardt and colleagues (2023) find in the nerve net of a young comb jelly?',
          options: [
            'The net neurons are fused into one continuous cell with a shared membrane, and no synapses join them.',
            'The net neurons are connected by ordinary chemical synapses using dopamine and serotonin.',
            'There is no nerve net: comb jellies coordinate only by diffusing peptides.',
            'The nerve net is a centralised brain hidden inside the body.',
          ],
          correct: 0,
          solution: `Volume electron microscopy showed a syncytium: the five reconstructed net neurons share one plasma membrane, with neither
chemical nor electrical synapses between them. Together with the missing classic transmitters (Moroz 2014), this is part of the case
that comb-jelly neurons may have evolved separately, which remains debated.`,
        }
      },
    },
    {
      id: 'why-wires',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain what neurons add to an animal that can already signal between cells with secreted chemicals.',
          modelAnswer: `Diffusion time grows with the square of distance, so a secreted chemical takes hours to days to cross even a
centimetre, while conduction along neurons takes a fraction of a second. Neurons also deliver the signal to particular cells at
the far end rather than to everything nearby. That speed and targeting let a whole body contract or move as one unit.`,
          rubric: [
            'Diffusion is slow over body-sized distances (time grows as distance squared)',
            'Conduction along neurons is much faster',
            'Neurons target particular cells, enabling coordinated whole-body movement',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Dupre & Yuste (2017), "Non-overlapping neural networks in Hydra vulgaris", Current Biology 27:1085 (PMC5423359)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/5423359',
      detail:
        'A few hundred to a few thousand neurons depending on size; animal 500 µm to 1.5 cm; about 96% of neurons imaged; three non-overlapping body-wide networks CB 36.8%, RP1 37.1%, RP2 16%; CB about once every 4.4 min, RP1 with elongation and light, RP2 with radial contraction; subtentacle network with nodding; coactivity within 100 ms frames; earlier electrophysiology gives 4.6 cm/s conduction.',
    },
    {
      title: 'Wikipedia: Nerve net',
      url: 'https://en.wikipedia.org/wiki/Nerve_net',
      detail: 'Nerve nets in cnidarians, ctenophores and echinoderms; no brain; a nerve net does not reveal the source of a stimulus, so Hydra gives the same motor output wherever touched.',
    },
    {
      title: 'Wikipedia: Sponge',
      url: 'https://en.wikipedia.org/wiki/Sponge',
      detail: 'Adult sponges have no neurons; pinacocyte contractions squeeze water channels and expel sediment; glass sponges rapidly transmit electrical impulses through their syncytium to halt flagella.',
    },
    {
      title: 'Wikipedia: Placozoa',
      url: 'https://en.wikipedia.org/wiki/Placozoa',
      detail: 'Trichoplax has no nerve cells; at least six cell types; peptidergic cells (14 types) with neuron-like features but no synapses; about 1 mm across.',
    },
    {
      title: 'Wikipedia: List of animals by number of neurons',
      url: 'https://en.wikipedia.org/wiki/List_of_animals_by_number_of_neurons',
      detail:
        'Sponge and Trichoplax 0; box jellyfish Tripedalia cystophora 8,700-17,500 plus about 1,000 in each of four rhopalia; C. elegans 302; fruit fly 150,000; mouse 71,000,000; human 8.6 × 10¹⁰.',
    },
    {
      title: 'BioNumbers BNID 104058: rule-of-thumb diffusion coefficient of a typical protein in water',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104058',
      detail: '100 µm²/s (Phillips, Kondev & Theriot, Physical Biology of the Cell, p. 110).',
    },
    {
      title: 'Moroz et al. (2014), "The ctenophore genome and the evolutionary origins of neural systems", Nature 510:109 (PMC4337882)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/4337882/',
      detail:
        'Pleurobrachia bachei; no evidence for serotonin, acetylcholine, dopamine or several other classic transmitters; many bilaterian neuron-specific genes absent or not expressed; L-glutamate a candidate transmitter; data consistent with independent evolution of ctenophore neural systems.',
    },
    {
      title: 'Burkhardt et al. (2023), "Syncytial nerve net in a ctenophore adds insights on the evolution of nervous systems", Science 380:293 (PMC7617566)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7617566',
      detail:
        'Mnemiopsis leidyi 1-day-old cydippid; serial block-face EM; five subepithelial nerve net neurons with continuous plasma membrane (syncytium); neither electrical nor chemical synapses between them; resemblance to cnidarian nets "might only be superficial".',
    },
    {
      title: 'Schultz et al. (2023), "Ancient gene linkages support ctenophores as sister to other animals", Nature 618:110 (PMC10232365)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10232365',
      detail: 'Chromosome-scale synteny places ctenophores as sister to all other animals; the alternative hypotheses imply different scenarios for the evolution of nervous systems.',
    },
    {
      title: 'dos Reis et al. (2015), "Uncertainty in the timing of origin of animals and the limits of precision in molecular timescales", Current Biology 25:2939 (PMC4651906)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/4651906',
      detail: 'Crown Eumetazoa 746-626 Ma; crown Metazoa 833-650 Ma.',
    },
    {
      title: 'Bennett (2021), "Five breakthroughs: a first approximation of brain evolution from early bilaterians to humans", Frontiers in Neuroanatomy 15:693346',
      url: 'https://frontiersin.org/articles/10.3389/fnana.2021.693346/full',
      detail: 'Nervous systems emerged in the Ediacaran, around 600 million years ago, in the eumetazoan common ancestor.',
    },
    {
      title: 'Bennett, A Brief History of Intelligence (Mariner Books, 2023)',
      detail: 'General framing for this unit: five breakthroughs (steering, reinforcing, simulating, mentalizing, speaking).',
    },
  ],
  media: ['hydra-neural-activity-yuste', 'hydra-regenerating-nervous-system-cell-press'],
}
