import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')
/** An exact count with thousands separators, for plain text (outside math). */
const count = (value: number) => value.toLocaleString('en-US')
/** An exact integer inside math, with braced thousands separators. */
const exact = (value: number) => count(value).replace(/,/g, '{,}')

/** FlyWire (Dorkenwald et al. 2024): 139,255 neurons, 54.5 million synapses; 2,700,513 connections of ≥ 5 synapses among 134,181 neurons. */
const FLYWIRE = { neurons: 139255, synapses: 54.5e6, connections: 2700513, connected: 134181, threshold: 5 }
/** Schlegel et al. 2024: 8,453 annotated cell types. */
const FLY_TYPES = 8453
/** Shiu et al. 2024: 127,400 neurons modelled; 164 predictions tested, 91% consistent. */
const SHIU = { neurons: 127400, tested: 164, pct: 91 }
/** Lappalainen et al. 2024: 64 cell types; predictions agreed with 26 studies. */
const LAPPALAINEN = { types: 64, studies: 26 }
/** Cook et al. 2019, hermaphrodite: 302 neurons; 460 nodes (with muscles and end organs); 4,887 chemical and 1,447 gap-junction edges. */
const WORM = { neurons: 302, nodes: 460, chemEdges: 4887, gapEdges: 1447 }
/** Winding et al. 2023, larval Drosophila brain: 3,016 neurons, 548,000 synapses. */
const LARVA = { neurons: 3016, synapses: 548000 }
/** Male Drosophila central nervous system (Cell, 2026; Google Research blog, 3 Sept 2026): over 166,000 neurons, 125 million synapses. */
const MALE_CNS = { neurons: 166000, synapses: 125e6 }
/** Larval zebrafish preprint (Petkova et al. 2025): > 180,000 segmented somas, 30 million synapses. */
const ZFISH = { cells: 180000, synapses: 30e6 }
/** MICrONS (2025): > 200,000 cells, 0.5 billion synapses; State of Brain Emulation report: ≈ 120,000 neurons. */
const MICRONS = { cells: 200000, synapses: 0.5e9, neurons: 120000 }
/** H01 (Shapson-Coe et al. 2024): ≈ 57,000 cells, ≈ 150 million synapses, strong inputs of up to 50 synapses. */
const H01 = { cells: 57000, synapses: 150e6, strongest: 50 }
/** Marder 2012: crab stomatogastric ganglion ≈ 30 neurons, 25 pairs of descending modulatory neurons. Prinz et al. 2004: > 20 million model versions. */
const STG = { neurons: 30, modulatoryPairs: 25, models: 20e6 }
/** State of Brain Emulation Report 2025: cost per reconstructed neuron ≈ $16,500 (C. elegans) → ≈ $100 (larval zebrafish); mouse projects target 10 mm³ (2-3% of the brain). */
const COST = { worm: 16500, now: 100 }
const MOUSE_TARGET_MM3 = 10
/** Wikipedia, List of animals by number of neurons: mouse 71 million neurons, ~1e12 synapses; human 86 billion, ~1.5e14. */
const MOUSE = { neurons: 71e6, synapses: 1e12 }
const HUMAN = { neurons: 86e9, synapses: 1.5e14 }
/** Wikipedia, Human brain: ≈ 1,260 cm³ (men). */
const HUMAN_BRAIN_MM3 = 1260 * 1000

const flyDegree = FLYWIRE.connections / FLYWIRE.connected
const flyDensity = FLYWIRE.connections / (FLYWIRE.connected * (FLYWIRE.connected - 1))
const flySynPerNeuron = FLYWIRE.synapses / FLYWIRE.neurons
const humanBytes = (HUMAN_BRAIN_MM3 * 1e18) / (4 * 4 * 40)

export const connectomics: Topic = {
  id: 'l7-connectomics',
  level: 7,
  unit: 'brains',
  title: 'Connectomes: wiring diagrams',
  summary:
    'A connectome is a matrix of who synapses onto whom. A simple model wired like a whole fly brain correctly predicted which neurons respond to taste, but wiring leaves out synapse signs, electrical contacts, neuromodulators and learned strengths. As of 2026 the largest maps are whole insect nervous systems and cubic millimetres of mammal cortex.',
  prereqs: ['l7-neuron-computation', 'l2-volume-em'],
  minutes: 25,
  why: `Volume electron microscopy can now trace every wire in a fly brain or a cubic millimetre of cortex. The question this
topic asks is what that wiring diagram is worth: how much of what a brain does can be read off from who connects to whom,
and what must be measured some other way. It is the central question for anyone hoping to understand, simulate or one day
copy a brain from a scan of its structure.`,
  body: [
    {
      kind: 'text',
      md: `**A fly brain that tastes sugar in a computer.** In 2024 Philip Shiu and colleagues built a model of an entire
fruit-fly brain from nothing but its wiring diagram. Each of ${count(SHIU.neurons)} neurons was the simple leaky
integrate-and-fire unit of the single-neuron topic (sum the inputs, fire at threshold, reset). Each was wired to exactly the
partners it has in the real fly, with the number of synapses between two cells as the strength of their connection and
one adjustable number for the whole brain. Excitatory or inhibitory was decided by each neuron's predicted transmitter.

They then switched on, in the model, the taste neurons that detect sugar and asked which other neurons fired. The model
picked out neurons that respond to sugar and are needed for the fly to start feeding. The team tested the
predictions in real flies, switching the predicted neurons on with light (optogenetics: giving chosen neurons a light-gated ion channel, so a
flash makes them fire) and watching what the flies did.
Of ${SHIU.tested} predictions they could test, ${SHIU.pct}% held up. Wiring alone, with almost no other biology, got most of
a sensory-to-motor pathway right.`,
    },
    {
      kind: 'text',
      md: `**What a connectome is, as data.** The images of the volume EM topic are traced into cells and synapses, and
the result is a table: for every pair of neurons $i$ and $j$, the number of synapses $W_{ij}$ from $i$ onto $j$. That is
a square matrix with one row and one column per neuron. It is **directed** ($W_{ij}$ need not equal $W_{ji}$) and
overwhelmingly zeros, because each neuron contacts only a tiny fraction of the others.

Two simple statistics describe such a network of $N$ neurons and $E$ connections:

$$\\bar{k} = \\frac{E}{N} \\qquad \\rho = \\frac{E}{N(N-1)}$$

The **mean degree** $\\bar k$ is the average number of partners each neuron sends to (and, since every connection has
two ends, also receives from). The **density** $\\rho$ is the fraction of all possible ordered pairs that are connected.`,
    },
    {
      kind: 'text',
      md: `In FlyWire, the adult fly brain connectome, the authors counted two neurons as connected only when they share at
least ${FLYWIRE.threshold} synapses, to guard against false detections. (The more common error is the opposite, synapses
that were missed, so true counts are if anything higher.) By that rule there are ${count(FLYWIRE.connections)} connections among ${count(FLYWIRE.connected)} neurons:
on average each neuron sends strong connections to about ${Math.round(flyDegree)} others, and the density is about
${num(flyDensity, 2)}. The brain as a whole has ${num(FLYWIRE.synapses)} synapses on ${count(FLYWIRE.neurons)} neurons,
about ${Math.round(flySynPerNeuron)} output synapses per neuron on average (and as many inputs).

The synapse count is used as a stand-in for strength: the authors write that a connection of many synapses should be
strong, other things being equal. Those other things are the subject of the second half of this topic.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A connectome is a sparse, directed, weighted graph: neurons are nodes, synaptic contacts are edges, and the weight
of an edge is a synapse count. In the adult fly, about ${Math.round(flyDegree)} strong partners per neuron out of
${count(FLYWIRE.connected)} possible.`,
    },
    {
      kind: 'check',
      prompt: `You find a path from a taste neuron through two other neurons to a motor neuron. Can you conclude that
tasting sugar will make the muscle contract?`,
      explanation: `A path establishes a possible route. A connection along it might inhibit its target, or the input might be
too weak to make the next cell fire. To predict movement you need to know what the connections do.`,
    },
    {
      kind: 'text',
      md: `**The maps so far (as of 2026).** Level 2's volume EM topic covered how these were imaged; here is
what each contains.

| Connectome | Year | Neurons | Synapses |
|---|---|---|---|
| *C. elegans* worm (hermaphrodite) | 1986, remapped 2019 | ${WORM.neurons} | ${count(WORM.chemEdges)} chemical and ${count(WORM.gapEdges)} electrical connections (pairs), among ${WORM.nodes} cells including muscles |
| Larval fruit fly brain | 2023 | ${count(LARVA.neurons)} | ${count(LARVA.synapses)} |
| Adult fruit fly brain (FlyWire, female) | 2024 | ${count(FLYWIRE.neurons)} | ${num(FLYWIRE.synapses)} |
| Adult male fly brain and nerve cord | 2026 | more than ${count(MALE_CNS.neurons)} | ${num(MALE_CNS.synapses)} |
| Larval zebrafish brain (preprint) | 2025 | more than ${count(ZFISH.cells)} cell bodies | ${num(ZFISH.synapses)} |
| Human temporal cortex, 1 mm³ (H01) | 2024 | about ${count(H01.cells)} cells, a third of them neurons | about ${num(H01.synapses)} |
| Mouse visual cortex, about 1 mm³ (MICrONS) | 2025 | more than ${count(MICRONS.cells)} cells (about ${count(MICRONS.neurons)} neurons) | about ${num(MICRONS.synapses)} |

The *C. elegans* connectome, from electron micrographs taken in the 1970s and published by White and colleagues in 1986,
was for decades the standard example of a complete wiring diagram. A **nerve cord** is the insect's equivalent of a spinal cord. The
mammalian maps are tiny fragments of their brains, yet a cubic millimetre of cortex holds more synapses than a whole
fly. The H01 and MICrONS cell counts include **glia**, the non-neuronal support cells, and the zebrafish figure counts
every cell body traced.`,
    },
    {
      kind: 'text',
      md: `**What wiring explains.** The fly taste model is one of several results showing that structure carries a lot.

- **Predicting activity from wiring plus a goal.** Lappalainen and colleagues (2024) took the wiring of ${LAPPALAINEN.types}
  cell types in the fly's motion-detecting visual pathway, left every neuron's and synapse's properties unknown, and used
  the training methods of deep learning to set those unknowns so the network could detect visual motion. The trained model
  predicted the responses of individual cell types, and it agreed with measurements in ${LAPPALAINEN.studies} published
  studies. It worked best where connections were sparse, which they are in every brain.
- **Like connects to like.** MICrONS imaged the activity of the same mouse neurons before reconstructing their wiring.
  Excitatory neurons that respond to similar visual features are more likely to be connected, within and across layers
  and areas, and even in feedback connections. Artificial recurrent networks trained on a simple classification task
  developed the same rule on their own.
- **Few strong, many weak.** In the human H01 sample, each neuron receives thousands of weak connections and a rare few
  powerful ones, single axons making up to ${H01.strongest} synapses onto one cell.
- **Cell types are real and repeatable.** The fly brain sorts into ${count(FLY_TYPES)} cell types, defined as groups of cells
  each more similar to a cell in *another* fly's brain than to any other cell in its own. Connectivity is largely the same
  from fly to fly, with occasional differences.`,
    },
    {
      kind: 'text',
      md: `**What wiring leaves out.** A synapse count is a picture of anatomy. Several things that decide what a circuit
does are not in it:

1. **Signs.** EM shows a synapse, not its chemistry. Whether it excites or inhibits is *predicted* statistically from the
   EM images, and FlyWire's authors note that predictions accurate in aggregate can be wrong for any
   given cell. They also assume each neuron releases one transmitter.
2. **Electrical synapses.** Gap junctions, where two cells are joined by channels that pass current directly, cannot be
   seen in the fly EM images, so they are missing from FlyWire. In the worm they were scored but partly filled in by
   extrapolation.
3. **Neuromodulation.** The crab **stomatogastric ganglion**, about ${STG.neurons} neurons that run the rhythmic
   movements of the crab's stomach, is a small circuit whose wiring has long been known. It is bathed by modulators from
   ${STG.modulatoryPairs} pairs of input neurons and by hormones, and each modulator changes the cells' firing properties and
   the effective strength of their synapses. One modulator can merge two separate rhythm circuits into one. Eve Marder's
   summary: the anatomical connectome provides a minimal structure, and the neuromodulatory environment builds the working
   circuits on it.
4. **Many settings give the same output.** Prinz, Bucher and Marder (2004) simulated more than ${num(STG.models)} versions
   of a three-neuron model of that circuit with different synapse strengths and cell properties. Virtually identical
   rhythms came from widely different settings. So the same wiring can do different things, and different wiring
   parameters can do the same thing.
5. **A snapshot.** A connectome is one animal at one moment, often fixed after death; synapses strengthen and weaken with
   experience, which is how animals learn.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The fly taste model ignored neuromodulation, gap junctions and neuron shape, and it still worked, but for a fast,
mostly one-way pathway from sense organ to muscle. Slow, state-dependent behaviour (hunger, arousal, learning) is
exactly where neuromodulators and changing synapses matter most. "We have the wiring diagram" is not "we can predict the
behaviour".`,
    },
    {
      kind: 'text',
      md: `**Scaling up, and the road to emulation.** The cost of reconstructing a neuron has fallen from an estimated
${count(COST.worm)} US dollars for the original worm connectome to roughly ${COST.now} dollars in recent larval zebrafish work (State of
Brain Emulation Report, 2025). The next targets are large:

| | Neurons | Synapses |
|---|---|---|
| Mouse brain | ${num(MOUSE.neurons)} | about ${num(MOUSE.synapses)} |
| Human brain | ${num(HUMAN.neurons)} | about ${num(HUMAN.synapses)} |

As of 2025, mouse projects aimed at ${MOUSE_TARGET_MM3} mm³, about 2-3% of the mouse brain; imaging a whole mouse brain at
10 nm voxels was estimated at about an exabyte ($10^{18}$ bytes). A human brain of ${count(HUMAN_BRAIN_MM3 / 1000)} cm³ at the
fly's 4 × 4 × 40 nm voxels would be about ${num(humanBytes, 2)} bytes, roughly ${Math.round(humanBytes / 1e21)} zettabytes, at one
byte per voxel.

Simulation lags further. As of 2025, whole-brain fly models predict feeding and grooming circuits, worm models reproduce
particular behaviours, and mouse models are proofs of concept. Whether a connectome plus a few general rules is enough to
reproduce a brain is open: the fly results are encouraging, the crab results say parameters must be measured or inferred
some other way. Recording the activity of the same cells before mapping them, as MICrONS did, is one way to supply what the wiring
leaves out.`,
    },
  ],
  worked: {
    problem: `FlyWire reports ${count(FLYWIRE.connections)} connections (pairs sharing at least ${FLYWIRE.threshold} synapses) among
${count(FLYWIRE.connected)} neurons, and ${num(FLYWIRE.synapses)} synapses on ${count(FLYWIRE.neurons)} neurons in all. Find the
mean number of partners per neuron, the density of the connection matrix, and the mean number of synapses each neuron makes.`,
    steps: [
      `Mean degree: $\\bar k = E/N = ${exact(FLYWIRE.connections)} / ${exact(FLYWIRE.connected)} \\approx ${fmt(flyDegree)}$ partners.`,
      `Possible ordered pairs: $N(N-1) = ${exact(FLYWIRE.connected)} \\times ${exact(FLYWIRE.connected - 1)} \\approx ${fmt(FLYWIRE.connected * (FLYWIRE.connected - 1))}$.`,
      `Density: $\\rho = ${exact(FLYWIRE.connections)} / ${fmt(FLYWIRE.connected * (FLYWIRE.connected - 1))} \\approx ${fmt(flyDensity, 2)}$, about 1.5 in 10,000.`,
      `Synapses per neuron: $${fmt(FLYWIRE.synapses)} / ${exact(FLYWIRE.neurons)} \\approx ${fmt(flySynPerNeuron)}$.`,
    ],
    answer: `About ${Math.round(flyDegree)} strong partners per neuron, a density of about ${num(flyDensity, 2)}, and about
${Math.round(flySynPerNeuron)} synapses per neuron. Dividing ${Math.round(flySynPerNeuron)} synapses among ${Math.round(flyDegree)} partners gives about
${Math.round(flySynPerNeuron / flyDegree)}, an upper limit for the average strong connection, since some synapses go to weaker
partners: a connection is a bundle of several to many synapses, not a single contact.`,
  },
  problems: [
    {
      id: 'mean-degree',
      make(rng) {
        const cases = [
          { name: 'the adult fly brain (FlyWire, connections of at least 5 synapses)', E: FLYWIRE.connections, N: FLYWIRE.connected },
          { name: 'the hermaphrodite worm (chemical connections, counting all 460 cells including muscles)', E: WORM.chemEdges, N: WORM.nodes },
          { name: 'a hypothetical network', E: rng.pick([12000, 50000, 250000]), N: rng.pick([1000, 2000, 5000]) },
        ]
        const c = rng.pick(cases)
        const askDensity = rng.next() < 0.5
        const degree = c.E / c.N
        const density = c.E / (c.N * (c.N - 1))
        return {
          kind: 'numeric',
          prompt: askDensity
            ? `In ${c.name}, there are ${count(c.E)} directed connections among ${count(c.N)} cells. What is the density $\\rho = E/(N(N-1))$, as a percentage?`
            : `In ${c.name}, there are ${count(c.E)} directed connections among ${count(c.N)} cells. What is the mean number of outgoing partners per cell?`,
          answer: askDensity ? density * 100 : degree,
          unit: askDensity ? '%' : 'partners',
          solution: askDensity
            ? `$N(N-1) = ${exact(c.N)} \\times ${exact(c.N - 1)} = ${fmt(c.N * (c.N - 1))}$. $\\rho = ${exact(c.E)} / ${fmt(c.N * (c.N - 1))} = ${fmt(density)}$, or ${num(density * 100)}%.`
            : `$\\bar k = E/N = ${exact(c.E)} / ${exact(c.N)} = ${fmt(degree)}$ partners.`,
        }
      },
    },
    {
      id: 'synapses-per-neuron',
      make(rng) {
        const cases = [
          { name: 'larval fruit fly brain', syn: LARVA.synapses, n: LARVA.neurons },
          { name: 'adult female fly brain (FlyWire)', syn: FLYWIRE.synapses, n: FLYWIRE.neurons },
          { name: 'adult male fly brain and nerve cord', syn: MALE_CNS.synapses, n: MALE_CNS.neurons },
        ]
        const c = rng.pick(cases)
        const per = c.syn / c.n
        return {
          kind: 'numeric',
          prompt: `The ${c.name} has about ${num(c.syn)} synapses and ${num(c.n)} neurons. About how many synapses is that per neuron?`,
          answer: per,
          unit: 'synapses',
          solution: `$${fmt(c.syn)} / ${exact(c.n)} \\approx ${fmt(per)}$ synapses per neuron. Fly neurons make hundreds; a mouse
brain, with about $10^{12}$ synapses on $7.1 \\times 10^{7}$ neurons, averages over ten thousand.`,
        }
      },
    },
    {
      id: 'matrix-storage',
      make(rng) {
        const c = rng.pick([
          { name: 'the adult fly brain', N: FLYWIRE.connected, E: FLYWIRE.connections },
          { name: 'the larval fly brain', N: LARVA.neurons, E: rng.pick([50000, 100000]) },
          { name: 'a hypothetical network with 1,000 partners per neuron', N: 1e6, E: 1e9 },
        ])
        const dense = c.N * c.N * 4
        const sparse = c.E * 12
        const ratio = dense / sparse
        return {
          kind: 'numeric',
          prompt: `Store the connectome of ${c.name} (${num(c.N)} neurons, ${num(c.E)} connections) two ways: as a full $N \\times N$ table
with 4 bytes per entry, or as a list holding only the connections, 12 bytes each (two 4-byte neuron IDs and a 4-byte count).
How many times larger is the full table?`,
          answer: ratio,
          unit: '×',
          solution: `Full table: $(${fmt(c.N)})^2 \\times 4 = ${fmt(dense)}$ bytes. List: $${fmt(c.E)} \\times 12 = ${fmt(sparse)}$ bytes.
Ratio: ${num(ratio)}. Because connectomes are so sparse, they are stored and analysed as lists of edges, never as full tables.`,
          hint: 'The full table has N² entries whether or not the neurons are connected.',
        }
      },
    },
    {
      id: 'scan-data',
      make(rng) {
        const target = rng.pick([
          { name: `a ${MOUSE_TARGET_MM3} mm³ block of mouse brain (the size of current targets)`, mm3: MOUSE_TARGET_MM3 },
          { name: `a whole human brain of ${count(HUMAN_BRAIN_MM3 / 1000)} cm³`, mm3: HUMAN_BRAIN_MM3 },
        ])
        const vox = rng.pick([
          { label: '4 × 4 × 40 nm', v: 640 },
          { label: '8 × 8 × 8 nm', v: 512 },
          { label: '10 × 10 × 10 nm', v: 1000 },
        ])
        const bytes = (target.mm3 * 1e18) / vox.v
        const pb = bytes / 1e15
        return {
          kind: 'numeric',
          prompt: `How many petabytes (1 PB = $10^{15}$ bytes) of images would ${target.name} produce at ${vox.label} voxels and one byte
per voxel? (1 mm³ = $10^{18}$ nm³)`,
          answer: pb,
          unit: 'PB',
          solution: `Volume: ${num(target.mm3)} mm³ = ${num(target.mm3 * 1e18)} nm³. Divide by ${vox.v} nm³ per voxel: ${num(bytes)} bytes =
${num(pb)} PB.${target.mm3 > 1000 ? ' That is ' + num(bytes / 1e21) + ' zettabytes ($10^{21}$ bytes).' : ''}`,
        }
      },
    },
    {
      id: 'reconstruction-cost',
      make(rng) {
        const animal = rng.pick([
          { name: 'a mouse brain', n: MOUSE.neurons },
          { name: 'a human brain', n: HUMAN.neurons },
          { name: 'the adult fly brain', n: FLYWIRE.neurons },
        ])
        const perNeuron = rng.pick([COST.now, 10, 1])
        const total = animal.n * perNeuron
        return {
          kind: 'numeric',
          prompt: `Reconstruction cost about ${COST.now} US dollars per neuron in recent larval zebrafish work (down from about ${count(COST.worm)}
dollars for the original worm). At ${perNeuron} dollar${perNeuron === 1 ? '' : 's'} per neuron, what would reconstructing ${animal.name}
(${num(animal.n)} neurons) cost, in millions of dollars?`,
          answer: total / 1e6,
          unit: '$ million',
          solution: `${num(animal.n)} neurons × ${perNeuron} dollar${perNeuron === 1 ? '' : 's'} = ${num(total)} dollars, which is ${num(total / 1e6)} million dollars.`,
        }
      },
    },
    {
      id: 'what-it-shows',
      make(rng) {
        const cases = [
          {
            q: 'Which of these can be read directly from an electron-microscopy connectome?',
            options: [
              'How many synapses neuron A makes onto neuron B',
              'Whether A excites or inhibits B, measured synapse by synapse',
              'How strongly B responds when A fires, in millivolts',
              'Which neuromodulators are acting on the circuit right now',
            ],
          },
          {
            q: 'Which of these is missing from the FlyWire connectome?',
            options: [
              'Electrical synapses (gap junctions)',
              'Synapses between neurons of the left and right hemispheres',
              'The neurons of the optic lobes',
              'Connections from sensory neurons to the central brain',
            ],
          },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: c.q,
          options: c.options,
          correct: 0,
          solution: `EM shows anatomy: which cells touch and how many synapses they share. The sign of a synapse is inferred, not
seen; physiological strength and the neuromodulatory state are not in the images; and gap junctions could not be seen
in the fly images, so FlyWire includes only chemical synapses.`,
        }
      },
    },
    {
      id: 'stg-lesson',
      make() {
        return {
          kind: 'choice',
          prompt:
            'The crab stomatogastric ganglion has about 30 neurons, and its wiring has long been known. What has it taught about connectomes?',
          options: [
            'Neuromodulators reshape cell and synapse properties, so one wiring diagram can produce several different circuits and rhythms',
            'Once the wiring is known, the rhythm can be predicted exactly, so small circuits are fully understood',
            'Its neurons are wired differently in every crab, so wiring diagrams cannot be compared between animals',
            'Its rhythms come from hormones in the blood, so its synapses play no part in producing them',
          ],
          correct: 0,
          solution: `Modulators change firing properties and effective synaptic strengths, even merging separate circuits. And simulations
of more than 20 million parameter sets showed near-identical rhythms from very different settings. The connectome is a
minimal structure on which the working circuit is built.`,
        }
      },
    },
    {
      id: 'synapse-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these connectomes by number of synapses, smallest first.',
          items: [
            `Larval fruit fly brain (${count(LARVA.synapses)})`,
            `Larval zebrafish brain, preprint (${count(ZFISH.synapses / 1e6)} million)`,
            `Adult female fruit fly brain (${FLYWIRE.synapses / 1e6} million)`,
            `Adult male fly brain and nerve cord (${MALE_CNS.synapses / 1e6} million)`,
            `1 mm³ of human cortex, H01 (about ${H01.synapses / 1e6} million)`,
            `About 1 mm³ of mouse visual cortex, MICrONS (about ${MICRONS.synapses / 1e9} billion)`,
          ],
          solution: `A cubic millimetre of mammalian cortex holds more synapses than an entire insect nervous system, because cortical
neurons each make thousands of synapses.`,
        }
      },
    },
    {
      id: 'why-model-worked',
      make() {
        return {
          kind: 'choice',
          prompt:
            'A leaky integrate-and-fire model wired exactly like the fly brain, with no neuromodulation or gap junctions, correctly predicted most neurons in the sugar-to-feeding pathway. What is the most reasonable conclusion?',
          options: [
            'For fast, mostly feedforward sensory-to-motor pathways, synapse counts and transmitter signs carry much of the computation',
            'Neuromodulators and gap junctions play no part in any fly behaviour',
            'Any behaviour of the fly can now be predicted from the connectome',
            'Detailed neuron shapes are the main thing that decides circuit function',
          ],
          correct: 0,
          solution: `The success shows how much the wiring of a direct pathway constrains its activity. It does not show that the left-out
biology never matters: slow, state-dependent behaviours are where neuromodulation and learning dominate, and the model
was not tested on those.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Shiu et al. (2024), "A Drosophila computational brain model reveals sensorimotor processing", Nature 634:210',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11446845/',
      detail:
        'Leaky integrate-and-fire model of all 127,400 proofread FlyWire neurons, one free parameter (W_syn); across 164 empirically tested predictions, 91% consistent; validated by optogenetic activation; ignores neuromodulation, neuropeptides, gap junctions and morphology.',
    },
    {
      title: 'Dorkenwald et al. (2024), "Neuronal wiring diagram of an adult brain", Nature 634:124',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11446842/',
      detail:
        '139,255 neurons, 54.5 million synapses; 2,700,513 connections (≥ 5 synapses) among 134,181 neurons; false negatives dominate synapse errors; many synapses expected to mean a strong connection, other things being equal; neurotransmitter predictions accurate in aggregate, can be wrong for a given synapse; Dale\'s law assumed; chemical synapses only.',
    },
    {
      title: 'Schlegel et al. (2024), "Whole-brain annotation and multi-connectome cell typing of Drosophila", Nature 634:139',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11446831/',
      detail: '8,453 annotated cell types; cell type defined across brains; broad stereotypy and occasional variability between connectomes.',
    },
    {
      title: 'Lappalainen et al. (2024), "Connectome-constrained networks predict neural activity across the fly visual system", Nature 634:1132',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11525180/',
      detail: 'Connectivity of 64 cell types, unknown single-neuron and synapse parameters optimised for motion detection; predictions agreed with measurements across 26 studies; more successful when connectivity is sparse.',
    },
    {
      title: 'Cook et al. (2019), "Whole-animal connectomes of both Caenorhabditis elegans sexes", Nature 571:63',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6889226/',
      detail:
        'Hermaphrodite: 302 neurons, 460 nodes, 4,887 chemical and 1,447 gap-junction edges; original EM series made in the 1970s (White et al. 1986); some gap junctions filled in by extrapolation; a connectome is a snapshot; extrasynaptic signalling a second layer.',
    },
    {
      title: 'Winding et al. (2023), "The connectome of an insect brain", Science 379:eadd9330',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7614541/',
      detail: 'Drosophila larva brain: 3,016 neurons and 548,000 synapses.',
    },
    {
      title: 'Google Research blog (3 September 2026), "A connectomics milestone: mapping the complete male fruit fly brain"',
      url: 'https://research.google/blog/a-connectomics-milestone-mapping-the-complete-male-fruit-fly-brain/',
      detail: 'Male Drosophila central nervous system, brain and ventral nerve cord: over 166,000 neurons and 125 million synaptic connections (Cell, 2026).',
    },
    {
      title: 'Petkova, Januszewski et al. (2025), "A connectomic resource for neural cataloguing and circuit dissection of the larval zebrafish brain", bioRxiv',
      url: 'https://vcg.seas.harvard.edu/publications/20250615-zbrain',
      detail: 'Brain and anterior spinal cord: more than 180,000 segmented somas, 30 million synapses.',
    },
    {
      title: 'MICrONS Consortium (2025), "Functional connectomics spanning multiple areas of mouse visual cortex", Nature 640:435',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11981939/',
      detail: 'Calcium imaging of around 75,000 neurons co-registered with an EM reconstruction of more than 200,000 cells and 0.5 billion synapses.',
    },
    {
      title: 'Ding et al. (2025), "Functional connectomics reveals general wiring rule in mouse visual cortex", Nature 640:459',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11981947/',
      detail: 'Neurons with similar response properties preferentially connected within and across layers and areas, including feedback; RNNs trained on a classification task develop similar rules.',
    },
    {
      title: 'Shapson-Coe et al. (2024), "A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution", Science 384:eadk4858',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11718559/',
      detail: 'About 57,000 cells and 150 million synapses; glia outnumber neurons 2:1; among thousands of weak connections to each neuron, rare powerful axonal inputs of up to 50 synapses.',
    },
    {
      title: 'Marder (2012), "Neuromodulation of neuronal circuits: back to the future", Neuron 76:1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3482119/',
      detail:
        'Crab STG ≈ 30 neurons; 25 pairs of descending modulatory neurons; modulators reconfigure circuits (RPCH merges cardiac sac and gastric mill circuits); the anatomical connectome provides a minimal structure.',
    },
    {
      title: 'Prinz, Bucher & Marder (2004), "Similar network activity from disparate circuit parameters", Nature Neuroscience 7:1345 (abstract via Europe PMC)',
      url: 'https://europepmc.org/article/MED/15558066',
      detail: 'More than 20 million versions of a three-cell pyloric model; virtually indistinguishable activity from widely disparate parameters.',
    },
    {
      title: 'Zanichelli, Schons, Freeman, Shiu & Arkhipov (2025), "State of Brain Emulation Report 2025", arXiv:2510.15745',
      url: 'https://arxiv.org/abs/2510.15745',
      detail:
        'Cost per reconstructed neuron ≈ $16,500 (original C. elegans) to ≈ $100 (recent larval zebrafish); mouse efforts target 10 mm³, roughly 2-3% of the mouse brain; 10 nm isotropic whole mouse brain ≈ 1 exabyte; MICrONS ≈ 120,000 neurons; whole-brain fly models predict feeding and grooming, worm models reproduce specific behaviours, mouse only proofs of concept.',
    },
    {
      title: 'Wikipedia, "List of animals by number of neurons" and "Human brain"',
      url: 'https://en.wikipedia.org/wiki/List_of_animals_by_number_of_neurons',
      detail: 'House mouse 71 million neurons, about 10¹² synapses; human 86 billion neurons, about 1.5 × 10¹⁴ synapses; human brain volume ≈ 1,260 cm³ (men).',
    },
  ],
}
