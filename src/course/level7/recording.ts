import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')
/** An exact count with thousands separators, for plain text (outside math). */
const count = (value: number) => value.toLocaleString('en-US')

/** Neuropixels 1.0 (Jun et al. 2017): 960 sites, 384 channels, 10 mm shank of 70 × 20 µm, 12 µm sites, AP band 30 kHz at 10 bits, LFP 2.5 kHz. */
const NP1 = { sites: 960, channels: 384, shankMm: 10, width: 70, thick: 20, site: 12, rate: 30000, bits: 10, lfpRate: 2500, neurons: 741 }
/** Neuropixels 2.0 (Steinmetz et al. 2021): four shanks of 1,280 sites, 384 channels per probe, two probes plus headstage ≈ 1.1 g. */
const NP2 = { shanks: 4, sitesPerShank: 1280, channels: 384, grams: 1.1 }
/** Henze et al. 2000: a tetrode in rat CA1 is within range of ≈ 1,000 neurons, 60-100 separable, ≈ 6 usually isolated. */
const TETRODE = { inRange: 1000, separableLow: 60, separableHigh: 100, typical: 6 }
/** Ahrens et al. 2013: > 80% of neurons at 0.8 Hz. Larval zebrafish ≈ 100,000 neurons (Wikipedia, List of animals by number of neurons). */
const ZEBRAFISH = { neurons: 100000, fraction: 0.8, volumeHz: 0.8 }
/** Human brain volume, men 1,260 cm³, women 1,130 cm³; 86 billion neurons (Wikipedia, Human brain). */
const BRAIN_CM3 = { men: 1260, women: 1130 }
const HUMAN_NEURONS = 86e9
/** jGCaMP8 paper (Zhang et al. 2023): widely used GCaMPs half-rise ≈ 100 ms; jGCaMP8 half-rise < 5 ms in vivo; half-decay 84 ms (8f), 110 ms (7f), ≈ 200 ms (8s). */
const HALF_DECAY_MS = [
  { name: 'jGCaMP8f', ms: 84 },
  { name: 'jGCaMP7f', ms: 110 },
  { name: 'jGCaMP8s', ms: 200 },
]

const np1BitsPerSecond = NP1.channels * NP1.rate * NP1.bits
const np1MBps = np1BitsPerSecond / 8 / 1e6
const np1GBperHour = (np1MBps * 3600) / 1000

export const recording: Topic = {
  id: 'l7-recording',
  level: 7,
  unit: 'brains',
  title: 'Recording the brain',
  summary:
    'Electrodes hear the spikes of neurons near them; silicon probes now carry about a thousand sites and record hundreds to thousands of neurons at once. Calcium imaging watches whole populations, even a whole fish brain, but slowly; fMRI sees the living human brain, but through blood flow. Optogenetics turns neurons on and off with light to test cause.',
  prereqs: ['l7-action-potential', 'l2-fluorescence'],
  minutes: 25,
  why: `Everything known about how brains compute was measured with a handful of tools, and each one sees only part of the
picture: some hear single spikes but few cells, some see thousands of cells but blur the timing, one sees the whole
human brain but only through blood flow. Knowing what each tool really measures is what lets you judge a claim about
neural codes, brain-computer interfaces or brain-like AI, the rest of this unit.`,
  body: [
    {
      kind: 'text',
      md: `**A wire in a rat's brain.** Lower a very fine metal wire, insulated except at its tip, into the brain of a rat
and connect it to an amplifier and a loudspeaker. Most of the time you hear a hiss. Every so often there is a sharp
click: a neuron close to the tip has fired an action potential (the 1 ms voltage spike of the earlier topic). Ions
rushing across that neuron's membrane make a small current flow through the salty fluid around it, and the wire picks
up the voltage it creates.

This is **extracellular recording**: the electrode sits outside the cells, so the signal is a tiny fraction of the
100 mV swing seen from inside one. Its great virtue is speed. A spike is a millisecond event, and the electrode
records it as it happens.`,
    },
    {
      kind: 'text',
      md: `**Whose spike was that?** One electrode hears several neighbours. Each neuron's spike arrives with its own
size and shape, set by how far away the cell is and how it is oriented, so the clicks can be sorted into groups,
one group per neuron. This step is called **spike sorting**, and a sorted group is a **unit** (a putative single neuron).
A **tetrode**, four fine wires twisted together, helps: a neuron near one wire looks different on the other three,
which gives each cell a fingerprint.

How many neurons could one tetrode hear? Henze and colleagues (2000) worked it out for the rat hippocampus (a brain
region needed for memory): about ${count(TETRODE.inRange)} neurons lie close enough to contribute any signal, and
${TETRODE.separableLow}-${TETRODE.separableHigh} of them should fire spikes big enough to sort. In practice about
${TETRODE.typical} units are found per tetrode. Their conclusion: most of the neurons near the tip were silent at any
given time.`,
    },
    {
      kind: 'text',
      md: `**From wires to silicon: Neuropixels.** The modern version is a microchip. A **Neuropixels** probe
(Jun et al., 2017) is a silicon needle ${NP1.shankMm} mm long with a cross-section of only ${NP1.width} × ${NP1.thick} µm,
lined with ${count(NP1.sites)} recording sites, each a square ${NP1.site} µm across. Amplifiers and digitisers built
into the base of the probe read ${NP1.channels} sites at a time, chosen by software. Because the sites run the whole
length of the shank, one probe pushed straight down crosses several brain regions at once.

In the first paper, two probes in one awake mouse recorded ${NP1.neurons} putative single neurons simultaneously, across
five brain structures. Neuropixels 2.0 (2021) has ${NP2.shanks} shanks with ${count(NP2.sitesPerShank)} sites each,
${count(NP2.shanks * NP2.sitesPerShank)} sites in all, and two probes with their electronics weigh about ${NP2.grams} g,
light enough for a mouse to carry while it moves freely. Its software corrects for the brain shifting against the probe,
so the same neurons can be followed for more than two months. Using two or three Neuropixels 1.0 probes at a time,
Steinmetz and colleagues (2019) recorded about 750 neurons per session, 29,134 in all over 39 sessions in 10 mice, from
42 brain regions of mice doing a visual task.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Neuropixels 1.0:** ${count(NP1.sites)} sites, ${NP1.channels} recorded at once, each sampled
${count(NP1.rate)} times a second at ${NP1.bits} bits. That is

$$${NP1.channels} \\times ${fmt(NP1.rate)} \\times ${NP1.bits} = ${fmt(np1BitsPerSecond)} \\text{ bits/s} \\approx ${fmt(np1MBps)} \\text{ MB/s},$$

about ${Math.round(np1GBperHour)} GB per hour from one probe. The same chip also records the slow **local field
potential** (LFP: the summed voltage from synaptic currents of many nearby cells) at ${count(NP1.lfpRate)} samples
per second.`,
    },
    {
      kind: 'text',
      md: `**Watching neurons light up: calcium imaging.** Electrodes hear spikes but cannot see which cell made them, and they
miss cells that happen to be far from a site. The alternative is to make neurons report their own activity as light.

When a neuron fires, channels open and calcium ions flood into it; the calcium concentration inside can rise up to a
hundredfold. **GCaMP** is a protein built from green fluorescent protein (the jellyfish protein that glows green when lit
with blue light) joined to calmodulin, a natural calcium-binding protein. When calcium binds, the protein changes shape
and glows brighter. Because it is a protein, its gene can be put into an animal and switched on in chosen cell types
only, so every labelled neuron becomes a flickering light whose brightness tracks its recent spiking. Here is what that
looks like:`,
    },
    {
      kind: 'media',
      id: 'hydra-neural-activity-yuste',
      caption:
        'Real footage: calcium imaging of a living, behaving Hydra (a small freshwater animal) whose neurons make a GCaMP-type sensor. Circles mark neurons; each flash is calcium rising after the cell fires.',
    },
    {
      kind: 'text',
      md: `Inside an opaque brain, such as a mouse's, the usual instrument is a **two-photon microscope**: a laser microscope
that excites fluorescence only at its tightly focused spot and scans that spot across the tissue, so it can take sharp
images of a plane below the brain's surface without the haze from the planes above and below.

GCaMP6 (Chen et al., 2013) made single spikes reliably visible in a living mouse: GCaMP6s detected 99% of isolated spikes in the cells tested, at a 1% false-alarm rate. The catch is speed. A
spike lasts about a millisecond, but the most widely used GCaMPs take on the order of **100 ms** to reach half their
peak brightness, and they fade over hundreds of milliseconds. The newer jGCaMP8 sensors (2023) rise to half their peak
in under 5 ms in mice, yet still take ${HALF_DECAY_MS[0].ms} ms (jGCaMP8f) to ${HALF_DECAY_MS[2].ms} ms (jGCaMP8s) to fade
by half. A calcium trace is a blurred, delayed copy of the spike train: excellent for asking *which* cells were active,
poor for asking *exactly when*.`,
    },
    {
      kind: 'check',
      prompt: `An electrode resolves two spikes close together. The calcium movie shows a single bright flash. Must one
of the recordings be wrong?`,
      explanation: `A calcium signal can outlast the spike that triggered it. The second spike can arrive while the first
signal is still fading, so two electrical events can merge into one optical response.`,
    },
    {
      kind: 'text',
      md: `**A whole brain at once.** A **larval zebrafish**, a fish a few days old, is nearly transparent and has about ${count(ZEBRAFISH.neurons)} neurons. That makes it small and clear enough for its entire brain to
be watched cell by cell. Ahrens and colleagues (2013) did it with a **light-sheet microscope**, which lights the sample from
the side with a thin sheet of light, so only one plane glows, and photographs that whole plane at once with a camera;
stepping the sheet through the brain builds up a 3D image. With GCaMP in every neuron they imaged the whole brain
${ZEBRAFISH.volumeHz} times a second (one full volume every ${1 / ZEBRAFISH.volumeHz} s), capturing more than
${ZEBRAFISH.fraction * 100}% of all its neurons at single-cell resolution.

In mice, whose brains are opaque and far larger, imaging has reached about a million neurons recorded across the
surface of the cortex (the brain's outer layer) at once (Manley et al., 2024).`,
    },
    {
      kind: 'text',
      md: `**The human brain from outside: fMRI.** None of this can be done to a healthy person. **Functional magnetic
resonance imaging** (fMRI) uses an MRI scanner, which maps the magnetic properties of tissue, to watch the brain
indirectly. Haemoglobin, the oxygen-carrying protein in red blood cells, is slightly magnetic when it has given up its
oxygen and essentially non-magnetic when it carries oxygen. Active brain tissue triggers an inflow of fresh blood that brings more oxygen than
it uses, so the share of oxygen-free haemoglobin falls and the MRI signal rises. This is the **BOLD signal**
(blood-oxygen-level dependent).

| | Typical value |
|---|---|
| Voxel (3D pixel) | 4-5 mm across in whole-brain studies; under 1 mm in specialised scans |
| Contents of one voxel | a few million neurons and tens of billions of synapses |
| Delay after activity | blood flow starts changing about 2 s later |
| Peak | about 5 s after the stimulus (4-6 s) |
| Duration | more than 10 s |

What does it track? Experiments that recorded electrical activity and BOLD together found that BOLD follows the local field
potential better than the spiking output: it reflects mainly the **inputs** arriving in a region and the processing
done there, not necessarily what the region sends out.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Each method measures a proxy. A calcium signal is spikes smoothed over about 100 ms; a BOLD signal is blood
supply, seconds late, averaged over millions of neurons, and closer to a region's input than its output. Even a spike
recording shows only the cells near a site, mostly the busy ones. "Brain area X lights up" is a statement about blood,
not about what X computes.`,
    },
    {
      kind: 'text',
      md: `**From watching to testing: optogenetics.** Recordings show what happens together; they cannot show what causes what.
To test whether some neurons *cause* a behaviour you need to switch them on or off. **Channelrhodopsin-2** (ChR2) is a
protein from a single-celled green alga, *Chlamydomonas*, which uses it to steer by light: an ion channel that opens when it absorbs
blue light (absorption peak about 480 nm) and lets positive ions, mainly sodium, into the cell. Put its gene into chosen
neurons, shine blue light, and they depolarise and fire, each pulse producing a spike within milliseconds.

Boyden, Deisseroth and colleagues showed this in mammalian neurons in 2005. The original ChR2 can follow light pulses up
to about 20-40 per second; engineered variants reach 100-200. Light-driven pumps from microbes, halorhodopsin and
archaerhodopsin, do the opposite and silence neurons. Since it is the gene that decides which cells respond, the test is
precise: activate only these neurons, now, and see whether the animal starts to feed. Optogenetics was *Nature Methods*'
method of the year in 2010, and in 2021 it partially restored vision in a blind patient.`,
    },
    {
      kind: 'text',
      md: `**The trade-offs side by side.**

| Method | What it measures | Time resolution | How many neurons | Where it is used |
|---|---|---|---|---|
| Neuropixels | spikes of nearby neurons | sub-millisecond (${count(NP1.rate)} samples/s) | hundreds to thousands | animals |
| Two-photon calcium imaging | GCaMP brightness of each cell | tens to hundreds of ms | thousands, up to about a million | mice, flies, fish |
| Light-sheet, larval zebrafish | GCaMP in the whole brain | one volume every ${1 / ZEBRAFISH.volumeHz} s | more than 80% of about 100,000 | transparent animals |
| fMRI | blood oxygen (BOLD) | seconds | millions per voxel | healthy humans |
| Optogenetics | none: it *drives* or *silences* chosen cells | milliseconds | chosen cell types | animals; first human trial (vision) |

The next topic asks what all these recorded spikes mean, and the topic after uses them to compare brains with
artificial networks. The MICrONS project of the connectomics topic combined two of these columns: it calcium-imaged
about 75,000 neurons in a mouse's visual cortex, then sliced the same tissue for electron microscopy.`,
    },
  ],
  worked: {
    problem: `A Neuropixels 1.0 probe records ${NP1.channels} channels, each sampled ${count(NP1.rate)} times a second at
${NP1.bits} bits per sample. How much spike-band data does one probe produce in an hour, in gigabytes
(1 byte = 8 bits, 1 GB = $10^9$ bytes)?`,
    steps: [
      `Bits per second: $${NP1.channels} \\times ${fmt(NP1.rate)} \\times ${NP1.bits} = ${fmt(np1BitsPerSecond)}$ bits/s.`,
      `Bytes per second: divide by 8, giving ${num(np1BitsPerSecond / 8)} bytes/s, or ${num(np1MBps)} MB/s.`,
      `Seconds in an hour: 3600. Bytes per hour: $${fmt(np1BitsPerSecond / 8)} \\times 3600 = ${fmt((np1BitsPerSecond / 8) * 3600)}$.`,
      `In gigabytes: ${num(np1GBperHour)} GB.`,
    ],
    answer: `About ${Math.round(np1GBperHour)} GB per probe per hour, before compression. A day-long recording with several probes
runs to terabytes, which is why spike sorting is done by software, not by ear.`,
  },
  problems: [
    {
      id: 'probe-data',
      make(rng) {
        const channels = rng.pick([96, 128, 384, 768, 1536])
        const rate = rng.pick([20000, 25000, 30000])
        const bits = rng.pick([10, 12, 16])
        const hours = rng.pick([1, 2, 4, 8])
        const gb = (channels * rate * bits * hours * 3600) / 8 / 1e9
        return {
          kind: 'numeric',
          prompt: `A recording system samples ${channels} channels ${count(rate)} times a second at ${bits} bits per sample. How many
gigabytes (1 GB = $10^9$ bytes, 1 byte = 8 bits) does a session of ${hours} hours produce, uncompressed?`,
          answer: gb,
          unit: 'GB',
          solution: `Bits per second: ${channels} × ${count(rate)} × ${bits} = ${num(channels * rate * bits)}. Over ${hours} h
(${count(hours * 3600)} s): ${num(channels * rate * bits * hours * 3600)} bits = ${num((channels * rate * bits * hours * 3600) / 8)} bytes = ${num(gb)} GB.`,
          hint: 'Multiply channels × samples per second × bits per sample, then convert bits to bytes and seconds to hours.',
        }
      },
    },
    {
      id: 'calcium-decay',
      make(rng) {
        const sensor = rng.pick(HALF_DECAY_MS)
        const t = rng.pick([50, 100, 150, 250, 400])
        const remaining = 100 * 0.5 ** (t / sensor.ms)
        return {
          kind: 'numeric',
          prompt: `After a single spike, the extra fluorescence of ${sensor.name} decays with a half-time of about ${sensor.ms} ms in a
mouse. Treating the decay as exponential, what percentage of the peak extra brightness is left ${t} ms after the peak?`,
          answer: remaining,
          unit: '%',
          solution: `Fraction left $= 0.5^{t/t_{1/2}} = 0.5^{${t}/${sensor.ms}} = ${fmt(remaining / 100)}$, so about ${num(remaining)}%.
A second spike in that window would land on top of the first one's tail, which is why calcium imaging blurs closely spaced spikes.`,
          hint: 'Each half-time halves what is left: fraction = $0.5^{t/t_{1/2}}$.',
        }
      },
    },
    {
      id: 'fmri-voxels',
      make(rng) {
        const side = rng.pick([1, 2, 3, 4, 5])
        const sex = rng.pick(['men', 'women'] as const)
        const mm3 = BRAIN_CM3[sex] * 1000
        const voxels = mm3 / side ** 3
        const askNeurons = rng.next() < 0.5
        const perVoxel = HUMAN_NEURONS / voxels
        return {
          kind: 'numeric',
          prompt: askNeurons
            ? `An adult brain (average volume ${count(BRAIN_CM3[sex])} cm³ in ${sex}) holds about 86 billion neurons. If fMRI divides it into
cubic voxels ${side} mm on a side, how many neurons does a voxel hold on average?`
            : `The average adult brain in ${sex} has a volume of about ${count(BRAIN_CM3[sex])} cm³. How many cubic fMRI voxels ${side} mm
on a side does it take to fill it? (1 cm³ = 1000 mm³)`,
          answer: askNeurons ? perVoxel : voxels,
          unit: askNeurons ? 'neurons' : 'voxels',
          solution: `Volume: ${count(BRAIN_CM3[sex])} cm³ = ${num(mm3)} mm³. One voxel: ${side}³ = ${side ** 3} mm³. Voxels: ${num(voxels)}.${
            askNeurons ? ` Neurons per voxel: $8.6 \\times 10^{10} / ${fmt(voxels)} \\approx ${fmt(perVoxel)}$.` : ''
          } (Only about 16 billion of the 86 billion neurons are in the cerebral cortex; most of the rest are packed into the
cerebellum, so real voxels vary enormously around this average.)`,
        }
      },
    },
    {
      id: 'zebrafish-samples',
      make(rng) {
        const minutes = rng.pick([5, 10, 20, 30, 60])
        const volumes = minutes * 60 * ZEBRAFISH.volumeHz
        const neurons = ZEBRAFISH.neurons * ZEBRAFISH.fraction
        const askTotal = rng.next() < 0.5
        return {
          kind: 'numeric',
          prompt: askTotal
            ? `A light-sheet microscope images a larval zebrafish brain at ${ZEBRAFISH.volumeHz} volumes per second and captures
${ZEBRAFISH.fraction * 100}% of its about ${count(ZEBRAFISH.neurons)} neurons. In a ${minutes}-minute experiment, how many single-neuron
measurements (one neuron in one volume) does that give?`
            : `A light-sheet microscope images a whole larval zebrafish brain at ${ZEBRAFISH.volumeHz} volumes per second. How many
complete brain volumes does it record in ${minutes} minutes?`,
          answer: askTotal ? volumes * neurons : volumes,
          unit: askTotal ? 'measurements' : 'volumes',
          solution: `Volumes: ${minutes} × 60 s × ${ZEBRAFISH.volumeHz} per s = ${num(volumes)}.${
            askTotal
              ? ` Neurons per volume: ${ZEBRAFISH.fraction} × ${count(ZEBRAFISH.neurons)} = ${count(neurons)}. Measurements: ${num(volumes)} × ${count(neurons)} = ${num(volumes * neurons)}.`
              : ''
          }`,
        }
      },
    },
    {
      id: 'sites-vs-channels',
      make(rng) {
        const which = rng.pick(['1.0', '2.0'] as const)
        const sites = which === '1.0' ? NP1.sites : NP2.shanks * NP2.sitesPerShank
        const channels = which === '1.0' ? NP1.channels : NP2.channels
        const pct = (100 * channels) / sites
        return {
          kind: 'numeric',
          prompt: `A Neuropixels ${which} probe has ${count(sites)} recording sites${
            which === '2.0' ? ` (${NP2.shanks} shanks of ${count(NP2.sitesPerShank)})` : ''
          } but reads ${channels} channels at a time. What percentage of its sites can be recorded simultaneously?`,
          answer: pct,
          unit: '%',
          solution: `${channels} / ${count(sites)} = ${num(pct / 100)}, about ${num(pct)}%. The experimenter chooses in software which sites
to read, for example a stretch along one shank or a band across all four.`,
        }
      },
    },
    {
      id: 'tetrode-yield',
      make(rng) {
        const separable = rng.pick([TETRODE.separableLow, 80, TETRODE.separableHigh])
        const pct = (100 * TETRODE.typical) / separable
        return {
          kind: 'numeric',
          prompt: `Henze and colleagues calculated that a tetrode in the rat hippocampus should be able to separate the spikes of
about ${separable} neurons, but experimenters typically isolate about ${TETRODE.typical}. What percentage of the separable neurons
is that?`,
          answer: pct,
          unit: '%',
          solution: `${TETRODE.typical} / ${separable} = ${num(pct / 100)}, about ${num(pct)}%. Their explanation: most neurons near the
tip fired too little to be found, so most cells in the region are silent at any one time.`,
        }
      },
    },
    {
      id: 'which-method',
      make(rng) {
        const cases = [
          {
            q: 'You want to know which of the neurons in a fish brain respond to a moving pattern, across the whole brain at once.',
            options: [
              'Light-sheet calcium imaging of a larval zebrafish expressing GCaMP',
              'fMRI of the fish in a small scanner',
              'One tetrode lowered into the fish\'s brain',
              'Optogenetic activation of neurons with blue light',
            ],
          },
          {
            q: 'You want the exact millisecond timing of spikes from hundreds of neurons spanning cortex and deeper structures in a mouse.',
            options: [
              'Neuropixels probes',
              'Two-photon imaging of GCaMP6s',
              'fMRI with 1 mm voxels',
              'Optogenetic silencing with halorhodopsin',
            ],
          },
          {
            q: 'You want to see which regions of a healthy volunteer\'s brain change their activity while she reads.',
            options: [
              'fMRI (BOLD signal)',
              'Neuropixels probes',
              'Two-photon calcium imaging',
              'Light-sheet imaging of the whole brain',
            ],
          },
          {
            q: 'You suspect a small group of genetically defined neurons is necessary for a mouse to start drinking, and want to test it.',
            options: [
              'Silence just those neurons with a light-driven pump and see whether drinking stops',
              'Record the neurons and show their activity rises before drinking',
              'Scan the mouse with fMRI during drinking',
              'Image all cortical neurons with GCaMP during drinking',
            ],
          },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: c.q + ' Which approach fits best?',
          options: c.options,
          correct: 0,
          solution: `Electrodes give timing, calcium imaging gives identity and coverage, fMRI is the non-invasive option for people,
and only an intervention such as optogenetics tests whether neurons are necessary or sufficient; recording shows correlation.`,
        }
      },
    },
    {
      id: 'bold-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'An fMRI study reports that a region "lit up" during a task. What did the scanner actually detect?',
          options: [
            'A rise in oxygenated blood in that region, seconds after the activity, tracking local inputs and processing more than spiking output',
            'The electrical spikes of the neurons in that region, averaged over each voxel with millisecond timing',
            'The calcium entering the neurons of that region, made visible by a fluorescent protein in the blood',
            'Increased oxygen consumption that leaves the region with less oxygenated blood than before the task',
          ],
          correct: 0,
          solution: `BOLD is a blood signal: active tissue gets more fresh, oxygenated blood than it uses, so oxygen-free haemoglobin
(which is magnetic) falls and the MRI signal rises, peaking about 5 s later. It correlates best with the local field
potential, a measure of synaptic input and local processing, rather than with the region's output spikes.`,
        }
      },
    },
    {
      id: 'time-resolution',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these measurements from finest time resolution to coarsest.',
          items: [
            `A Neuropixels spike-band sample (1/${count(NP1.rate)} s)`,
            'The half-rise of a jGCaMP8 calcium signal (under 5 ms)',
            'The half-decay of a jGCaMP8f calcium signal (about 84 ms)',
            'One whole-brain volume of a larval zebrafish (1.25 s)',
            'The peak of the BOLD response after a stimulus (about 5 s)',
          ],
          solution: `Electrodes sample every 33 µs; calcium sensors rise in milliseconds but fade over tens to hundreds; imaging a whole
brain takes over a second per volume; blood flow peaks seconds after the activity.`,
        }
      },
    },
    {
      id: 'why-optogenetics',
      make() {
        return {
          kind: 'explain',
          prompt:
            'Neurons in a region fire just before a mouse licks a water spout. Explain why this recording alone does not show the neurons cause licking, and how optogenetics could test it.',
          modelAnswer: `Firing before licking is a correlation: the neurons might drive licking, or they might be driven by the same
thirst or cue that drives it, or report the plan without being needed for it. To test cause, put a light-gated channel
(channelrhodopsin) into just those neurons and switch them on with blue light: if licking follows, they are sufficient.
Put in a light-driven pump (halorhodopsin or archaerhodopsin) and silence them: if licking stops, they are necessary.
The genetic targeting and millisecond control let you intervene in exactly those cells at exactly the moment that matters.`,
          rubric: [
            'Says the recording shows correlation, with an alternative explanation (common cause, or the neurons report rather than drive)',
            'Activation with channelrhodopsin tests sufficiency',
            'Silencing with a light-driven pump tests necessity',
            'Mentions that the gene restricts the effect to chosen cells and light gives precise timing',
          ],
          solution: 'Correlation versus intervention: activate to test sufficiency, silence to test necessity, in genetically chosen cells.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Jun et al. (2017), "Fully integrated silicon probes for high-density recording of neural activity", Nature 551:232',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5955206/',
      detail:
        '384 channels addressing 960 sites; shank 10 mm long, 70 × 20 µm cross-section; 12 × 12 µm sites; AP band 30 kHz, LFP 2.5 kHz; 10-bit ADCs; 741 putative single neurons from two probes in one awake mouse, five brain structures.',
    },
    {
      title: 'Steinmetz et al. (2021), "Neuropixels 2.0: A miniaturized high-density probe for stable, long-term brain recordings", Science 372:eabf4588',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8244810/',
      detail:
        'One or four shanks, 1,280 sites per shank (5,120 in all), 384 channels per probe; two probes plus headstage ≈ 1.1 g; same neurons recorded for more than 2 months.',
    },
    {
      title: 'Steinmetz, Zatka-Haas, Carandini & Harris (2019), "Distributed coding of choice, action and engagement across the mouse brain", Nature 576:266',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6913580/',
      detail: 'Two or three probes per session; 29,134 neurons over 39 sessions in 10 mice (747 ± 38 per session), 42 brain regions, visual discrimination task.',
    },
    {
      title: 'Henze et al. (2000), "Intracellular features predicted by extracellular recordings in the hippocampus in vivo", J. Neurophysiol. 84:390 (abstract via Europe PMC, PMID 10899213)',
      url: 'https://europepmc.org/article/MED/10899213',
      detail: 'A CA1 tetrode should record signals from ≈ 1,000 neurons, of which 60-100 are separable, versus ≈ 6 units usually detected; most CA1 pyramidal cells silent in a given condition.',
    },
    {
      title: 'Chen et al. (2013), "Ultrasensitive fluorescent proteins for imaging neuronal activity", Nature 499:295',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3777791/',
      detail: 'GCaMP6s detected single action potentials in vivo with 99 ± 0.2% efficiency at a 1% false-positive rate (9 cells, 250 spikes).',
    },
    {
      title: 'Zhang et al. (2023), "Fast and sensitive GCaMP calcium indicators for imaging neural populations", Nature 615:884',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10060165/',
      detail:
        'Widely used GCaMPs have half-rise times on the order of 100 ms; all jGCaMP8 variants half-rise < 5 ms in mouse V1; half-decay median 84 ms (jGCaMP8f) vs 110 ms (jGCaMP7f); jGCaMP8s half-decay ≈ 200 ms in mouse brain.',
    },
    {
      title: 'Wikipedia, "Calcium imaging" and "GCaMP"',
      url: 'https://en.wikipedia.org/wiki/Calcium_imaging',
      detail: 'Intracellular calcium rises up to a hundredfold with electrical activity; GCaMP is a fusion of GFP, calmodulin and M13 (first reported 2001), brighter when calcium is bound.',
    },
    {
      title: 'Ahrens, Orger, Robson, Li & Keller (2013), "Whole-brain functional imaging at cellular resolution using light-sheet microscopy", Nature Methods 10:413 (abstract via Europe PMC, PMID 23524393)',
      url: 'https://europepmc.org/article/MED/23524393',
      detail: 'GCaMP5G, entire brain of larval zebrafish at 0.8 Hz, more than 80% of all neurons at single-cell resolution.',
    },
    {
      title: 'Wikipedia, "List of animals by number of neurons"',
      url: 'https://en.wikipedia.org/wiki/List_of_animals_by_number_of_neurons',
      detail: 'Larval zebrafish ≈ 100,000 neurons; human brain 86 billion neurons, cerebral cortex ≈ 16 billion.',
    },
    {
      title: 'Manley et al. (2024), "Simultaneous, cortex-wide dynamics of up to 1 million neurons reveal unbounded scaling of dimensionality with neuron number", Neuron 112:1694',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11098699/',
      detail: 'Cellular-resolution imaging near-simultaneously across mouse cortex, populations up to 1 million neurons.',
    },
    {
      title: 'Wikipedia, "Functional magnetic resonance imaging"',
      url: 'https://en.wikipedia.org/wiki/Functional_magnetic_resonance_imaging',
      detail:
        'Voxels 4-5 mm (sub-millimetre for laminar fMRI); a voxel contains a few million neurons and tens of billions of synapses; deoxyhaemoglobin paramagnetic; blood response begins ≈ 2 s after activity, peaks ≈ 5 s (4-6 s), lasts > 10 s; LFP predicts BOLD better than spiking.',
    },
    {
      title: 'Logothetis (2008), "What we can do and what we cannot do with fMRI", Nature 453:869 (abstract via Europe PMC, PMID 18548064)',
      url: 'https://europepmc.org/article/MED/18548064',
      detail: 'Review of what haemodynamic signals reflect and the limits they impose on interpreting fMRI.',
    },
    {
      title: 'MICrONS Consortium (2025), "Functional connectomics spanning multiple areas of mouse visual cortex", Nature 640:435',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11981939/',
      detail: 'Dense calcium imaging of around 75,000 neurons in mouse visual cortex, co-registered with an EM reconstruction of the same tissue.',
    },
    {
      title: 'Wikipedia, "Human brain"',
      url: 'https://en.wikipedia.org/wiki/Human_brain',
      detail: 'Volume ≈ 1,260 cm³ in men and 1,130 cm³ in women; 86 ± 8 billion neurons.',
    },
    {
      title: 'Wikipedia, "Channelrhodopsin" and "Optogenetics"',
      url: 'https://en.wikipedia.org/wiki/Channelrhodopsin',
      detail:
        'ChR2 from Chlamydomonas reinhardtii, light-gated cation channel, absorption peak 480 nm, opens and closes within milliseconds; wild-type follows about 20-40 Hz, ChETA up to 200 Hz, ChIEF 100 Hz; halorhodopsin and archaerhodopsin pumps inhibit; Boyden et al. 2005; Nature Methods Method of the Year 2010; partial vision recovery in a blind patient (Sahel et al. 2021).',
    },
    {
      title: 'Boyden, Zhang, Bamberg, Nagel & Deisseroth (2005), "Millisecond-timescale, genetically targeted optical control of neural activity", Nature Neuroscience 8:1263',
      url: 'https://europepmc.org/article/MED/16116447',
      detail: 'ChR2 delivered by lentivirus drives reliable spiking in mammalian neurons with millisecond precision.',
    },
  ],
  media: ['hydra-neural-activity-yuste', 'zebrafish-digital-embryo-embl'],
}
