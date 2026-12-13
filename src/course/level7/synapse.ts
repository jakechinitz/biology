import { fmt, num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** Miniature end-plate potential at the frog neuromuscular junction, about 0.4 mV (Wikipedia: End-plate potential). */
const MEPP_MV = 0.4
/** Slope of log(release) vs log[Ca] (Dodge & Rahamimoff 1967): 3.78 ± 0.2; about 4 Ca²⁺ ions per quantum. */
const CA_SLOPE = 3.78
/** Synapses in the human cerebral cortex, about 1.5 × 10¹⁴ (BNID 112056). */
const CORTEX_SYNAPSES = 1.5e14

const factorial = (k: number): number => (k <= 1 ? 1 : k * factorial(k - 1))
const poisson = (m: number, k: number) => (Math.exp(-m) * m ** k) / factorial(k)

export const synapse: Topic = {
  id: 'l7-synapse',
  level: 7,
  unit: 'synapses',
  title: 'The chemical synapse',
  summary:
    'A spike arriving at a nerve terminal lets calcium in, and calcium makes vesicles of a few thousand transmitter molecules fuse with the membrane. Release comes in whole packets, each with a probability well below one, which makes synapses statistical machines.',
  prereqs: ['l7-action-potential', 'l5-membrane-mechanics'],
  minutes: 22,
  why: `A spike can travel a metre along an axon, but it cannot jump to the next cell: neurons are separate cells with a
gap between them. At most junctions the electrical signal is turned into a chemical one and back. That conversion is
where the nervous system does much of its computing and nearly all of its learning, and where most drugs that act on the
brain take hold. It is also surprisingly unreliable, in a way that can be measured and counted.`,
  body: [
    {
      kind: 'text',
      md: `**A nerve meets a muscle.** Follow the axon of a **motor neuron** (a neuron that commands a muscle) to its end on a muscle fibre (a long muscle
cell). The
axon splits into fine branches that end in swellings, **nerve terminals**, pressed against the fibre. Between terminal
and muscle there is a gap about 30 nm wide. A spike arrives in the terminal; about half a millisecond to a few
milliseconds later, the muscle fibre fires a spike of its own and contracts. This junction, the **neuromuscular
junction**, is the best-studied **synapse**: a contact where one cell passes a signal to another.

The terminal is the **presynaptic** side, the receiving cell the **postsynaptic** side, and the gap the **synaptic
cleft** (20-40 nm at most synapses). The terminal is packed with **synaptic vesicles**, small membrane spheres about
40 nm across (average 39.5 nm) filled with a signalling molecule, the **neurotransmitter**. At the neuromuscular junction
the transmitter is **acetylcholine**; at most synapses in the brain it is **glutamate**. The postsynaptic membrane is
studded with **receptors**, proteins that bind the transmitter and respond, here by opening an ion channel.`,
    },
    {
      kind: 'media',
      id: 'neuromuscular-synapse-tem-heuser',
      caption:
        'A real electron micrograph, not a drawing, of the junction described above. The nerve terminal is the pouch filled with small round synaptic vesicles; the muscle fibre is the darker tissue beneath it, and the narrow pale band between them is the synaptic cleft. Everything in this topic is about the step across that band.',
    },
    {
      kind: 'media',
      id: 'inner-life-of-the-cell',
      caption:
        'An animation, not real footage, of the inside of a white blood cell rather than a neuron. Look for the small membrane vesicles budding and being carried along filaments: synaptic vesicles are the same kind of object, about 40 nm across, kept waiting at the terminal membrane until calcium arrives.',
    },
    {
      kind: 'text',
      md: `**From spike to transmitter, step by step.**

1. The spike depolarises the terminal and opens **voltage-gated calcium channels**.
2. Calcium rushes in. Its driving force is enormous: free Ca²⁺ inside is about 100 nM against about 1 mM outside, a
   Nernst potential over +120 mV (Levels 0 and 4), so the terminal's calcium rises steeply right next to the open
   channels.
3. Calcium binds **synaptotagmin**, a calcium sensor on the vesicle. Vesicles already docked at the membrane are held
   by **SNARE proteins**: synaptobrevin on the vesicle and syntaxin and SNAP-25 on the terminal membrane, which coil
   together like a zip. Calcium releases the last brake, the zip closes, and the two membranes fuse (the bending and
   fusing of Level 5).
4. The vesicle's contents spill into the cleft. Crossing 20 nm by diffusion takes under a microsecond (the worked example
   in the diffusion topic).
5. Transmitter binds receptors, channels open, and ions flow into the postsynaptic cell: a **postsynaptic potential**.
6. Transmitter is cleared: at the neuromuscular junction an enzyme in the cleft, acetylcholinesterase, splits
   acetylcholine; in the brain, transporters pump glutamate back into cells.

The whole delay from presynaptic spike to postsynaptic response, the **synaptic delay**, is 0.5 to 4 ms in the classic
preparations (squid and frog). Since diffusion across the cleft takes a microsecond, almost all of it is calcium entry and
the fusion machinery.`,
    },
    {
      kind: 'text',
      md: `**Calcium is a steep dial.** Dodge and Rahamimoff varied the calcium outside a neuromuscular
junction and measured the response. On log-log axes the release rose with a slope of nearly four (3.78 on average):
release goes roughly as $[\\text{Ca}]^4$, as if about four calcium ions must bind cooperatively (Level 1) to release each
packet. Doubling calcium entry multiplies release by about $2^4 = 16$. This steepness lets small changes in calcium
entry, from the shape of the spike or from earlier activity, change synaptic strength a lot. The machinery itself, from
SNAREs to synaptotagmin, earned the 2013 Nobel Prize for James Rothman, Randy Schekman and Thomas Südhof.`,
    },
    {
      kind: 'text',
      md: `**Quanta.** In 1952 Paul Fatt and Bernard Katz, recording inside a muscle fibre at the junction, noticed
small spontaneous blips of about 0.4-0.5 mV arriving at random, about one a second, with no nerve spike at all. They had
the same shape as the normal response, only far smaller. Lower the calcium in the bath so that the nerve releases very
little, and the nerve-evoked responses come in **whole multiples** of that blip: 0, 1, 2, 3
times its size, never in between.

Katz's interpretation: transmitter is released in fixed packets, **quanta**, and each spontaneous blip is one packet
released by chance. When electron microscopes revealed the vesicles, the packet had a body. A normal nerve spike
releases on the order of a hundred quanta at a neuromuscular junction (a 40 mV response is about 100 blips), which
is why the muscle fires every time. Katz shared the 1970 Nobel Prize for this.

How big is one quantum? Each acetylcholine vesicle holds roughly 5,000-10,000 molecules; each glutamate vesicle in the
brain about 1,800 (if filled at 150 mM) to 3,600 (measured). One quantum at the neuromuscular junction opens about
2,000 receptors.`,
    },
    {
      kind: 'check',
      prompt: `Suppose the average response doubles. How could you tell whether each packet now has twice the effect or
twice as many packets arrive on average?`,
      explanation: `Compare the tiny responses to individual packets. If their size stays the same and responses add linearly,
a larger mean points to more packets. If the tiny responses themselves grow, the effect per packet has
changed.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Cleft **20-40 nm**; vesicle about **40 nm** across holding **a few thousand** transmitter molecules; one
quantum gives about **0.4 mV** at the neuromuscular junction, which releases about **100** per spike; synaptic delay
**0.5-4 ms**; release rises as about **[Ca]⁴**.`,
    },
    {
      kind: 'text',
      md: `**Counting with probability.** Suppose a terminal has $n$ sites where a vesicle may be released, and each
releases independently with probability $p$ when a spike arrives. This is coin-flipping: the number released, $k$,
follows the **binomial distribution**,

$$P(k) = \\binom{n}{k} p^k (1 - p)^{n - k}, \\qquad \\text{mean } m = np,$$

where $\\binom{n}{k}$ counts the ways of choosing which $k$ of the $n$ sites release.

When $n$ is large and $p$ small, as at a junction bathed in low calcium, the binomial becomes simpler: it depends only on
the mean $m$, and turns into the **Poisson distribution**

$$P(k) = \\frac{e^{-m}\\, m^k}{k!},$$

where $k! = 1 \\times 2 \\times \\cdots \\times k$ and $0! = 1$. For example, with $m = 2$ a spike releases nothing
${fmt(poisson(2, 0) * 100, 2)}% of the time, one quantum ${fmt(poisson(2, 1) * 100, 2)}% and two ${fmt(poisson(2, 2) * 100, 2)}%.

Del Castillo and Katz used it in 1954 for a beautiful check. The fraction of spikes that release *nothing* is
$P(0) = e^{-m}$, so counting failures gives $m = \\ln(N/N_0)$, where $N$ is the number of trials and $N_0$ the number of
failures. Independently, the mean response divided by the size of one blip also gives $m$. The two estimates agreed, and
the whole histogram of response sizes matched a Poisson sum of quanta. Quantal release became a law.`,
    },
    {
      kind: 'text',
      md: `**Central synapses are unreliable, perhaps usefully.** Many synapses in the brain are tiny, with one or a few release
sites, and their release probability is well below one. For connections with a single release site the mean $p$ is about
0.7; with about four sites, 0.25-0.4 each; with about ten, about 0.1. A spike therefore often releases nothing at a given
synapse. One reason this may be acceptable, even useful, is energy: each released vesicle has to be refilled and recycled,
and the postsynaptic current it causes has to be pumped back out, so a neuron that reaches its target through many weak,
unreliable synapses can transmit information at lower cost.

**Numbers for the brain.** A human brain has about 86 billion neurons. The cerebral cortex alone, with about 20 billion
neurons by one careful count, each making about 7,000 synaptic connections on average, holds about
**$1.5 \\times 10^{14}$ synapses**, roughly a trillion per cubic centimetre.`,
    },
    {
      kind: 'text',
      md: `**Electrical synapses.** Not every synapse is chemical. At an **electrical synapse**, the two cells are joined by
**gap junctions**: pairs of channels, each made of six **connexin** proteins, that line up across the narrow gap and make
a pore 1.2-2 nm wide straight from one cytoplasm to the other. Ions, and so current, flow directly. There is almost no
delay, and the coupling usually works in both directions. Electrical synapses were first shown between the giant
neurons that drive the crayfish's escape response, in the late 1950s; in vertebrates they are found in places such as the
retina and the inferior olive, a nucleus in the brainstem. Chemical synapses are slower, but they can
amplify (one vesicle opens thousands of channels), change sign (excitatory or inhibitory, next topic) and change strength
with use.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A chemical synapse converts **voltage → calcium → vesicle fusion → transmitter → receptor current**. Release is
**quantal** (whole vesicles) and **probabilistic** (each site releases with probability $p$), so a synapse's strength is
roughly $n \\times p \\times q$: number of release sites, release probability, and the response to one quantum. Learning
(two topics on) can change any of the three.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Synaptic delay is **not** the time for transmitter to diffuse across the cleft; that takes about a
microsecond. And "the synapse released" does not mean every vesicle went: at a small central synapse a single spike
often releases nothing at all.`,
    },
  ],
  worked: {
    problem: `In a low-calcium solution, a neuromuscular junction is stimulated 200 times. 50 stimuli produce no
response at all. Spontaneous blips at the same junction average 0.4 mV. Assuming Poisson release, estimate the mean
number of quanta per stimulus and the mean response size.`,
    steps: [
      'Failures estimate $P(0) = e^{-m}$: $P(0) = 50/200 = 0.25$.',
      '$m = -\\ln 0.25 = \\ln 4 \\approx 1.39$ quanta per stimulus.',
      `Mean response: $m \\times$ one quantum $= 1.39 \\times 0.4 \\approx ${fmt(Math.log(4) * MEPP_MV, 2)}$ mV.`,
      `Check other predictions: $P(1) = m e^{-m} \\approx ${fmt(poisson(Math.log(4), 1), 2)}$, so about ${fmt(200 * poisson(Math.log(4), 1), 2)} of the 200 responses should be single quanta, and $P(2) \\approx ${fmt(poisson(Math.log(4), 2), 2)}$, about ${fmt(200 * poisson(Math.log(4), 2), 2)} doubles.`,
    ],
    answer: `About 1.4 quanta per stimulus and a mean response of about 0.55 mV. If the measured mean response also comes
out near 0.55 mV, the two independent estimates agree, which is exactly the test del Castillo and Katz made.`,
  },
  problems: [
    {
      id: 'failures',
      make(rng) {
        const N = rng.pick([100, 200, 400, 500])
        const frac = rng.pick([0.1, 0.2, 0.3, 0.5, 0.6])
        const N0 = Math.round(N * frac)
        const m = Math.log(N / N0)
        return {
          kind: 'numeric',
          prompt: `A synapse is stimulated ${N} times and fails to release anything on ${N0} of them. Assuming Poisson
release, what is the mean number of quanta released per stimulus, $m$?`,
          answer: m,
          unit: 'quanta',
          solution: `$P(0) = e^{-m} = ${N0}/${N} = ${fmt(N0 / N)}$, so $m = \\ln(${N}/${N0}) =$ ${num(m)}.`,
          hint: 'Only the failures are needed: $P(0) = e^{-m}$.',
        }
      },
    },
    {
      id: 'poisson-k',
      make(rng) {
        const m = rng.pick([0.5, 1, 1.5, 2, 3])
        const k = rng.pick([1, 2, 3])
        const p = poisson(m, k)
        return {
          kind: 'numeric',
          prompt: `A junction releases on average $m = ${m}$ quanta per spike, following Poisson statistics. What fraction of
spikes release exactly ${k} quant${k === 1 ? 'um' : 'a'}?`,
          answer: p,
          solution: `$P(${k}) = e^{-${m}} \\times ${m}^${k} / ${k}! = ${fmt(Math.exp(-m))} \\times ${fmt(m ** k)} / ${factorial(k)} =$ ${num(p)}.`,
        }
      },
    },
    {
      id: 'binomial-success',
      make(rng) {
        const n = rng.pick([1, 2, 4, 10])
        const p = rng.pick([0.1, 0.2, 0.3, 0.5, 0.7])
        const success = 1 - (1 - p) ** n
        return {
          kind: 'numeric',
          prompt: `A synapse has ${n} release site${n > 1 ? 's' : ''}, each releasing a vesicle independently with probability
${p} per spike. What is the probability that a spike releases at least one vesicle?`,
          answer: success,
          solution: `The chance that every site fails is $(1 - ${p})^{${n}} = ${fmt((1 - p) ** n)}$. So at least one releases with
probability $1 - ${fmt((1 - p) ** n)} =$ ${num(success)}. The mean number released is $np = ${fmt(n * p)}$.`,
        }
      },
    },
    {
      id: 'calcium-power',
      make(rng) {
        const f = rng.pick([1.2, 1.5, 2, 0.5, 0.8])
        const exponent = 4
        const r = f ** exponent
        return {
          kind: 'numeric',
          prompt: `Transmitter release grows roughly as the fourth power of the calcium that enters the terminal. If a
change in the spike's shape multiplies calcium entry by ${f}, by what factor does release change?`,
          answer: r,
          unit: '×',
          solution: `${f}⁴ = ${num(r)}. ${f > 1 ? 'A modest rise in calcium gives a much larger rise in release.' : 'A modest fall in calcium cuts release much more.'} (The measured
slope was 3.78, which gives ${num(f ** CA_SLOPE)}.)`,
        }
      },
    },
    {
      id: 'vesicle-concentration',
      make(rng) {
        const N = rng.pick([1500, 2000, 3000, 5000])
        // Pair the larger contents with the larger vesicles, so the answer stays in the few-hundred-mM range that is measured.
        const dIn = rng.pick(N >= 3000 ? [30, 34] : [25, 30, 34])
        const rM = (dIn / 2) * 1e-9
        const volumeL = ((4 / 3) * Math.PI * rM ** 3) * 1000
        const cmM = (N / AVOGADRO / volumeL) * 1000
        return {
          kind: 'numeric',
          prompt: `A synaptic vesicle has an inner diameter of ${dIn} nm and holds ${N.toLocaleString('en-US')} transmitter
molecules. What is the transmitter concentration inside it, in mM? ($N_A = 6.02 \\times 10^{23}$; 1 m³ = 1000 L.)`,
          answer: cmM,
          unit: 'mM',
          solution: `Volume $= \\tfrac43\\pi (${fmt(rM)}\\ \\text{m})^3 = ${fmt(volumeL / 1000)}$ m³ $= ${fmt(volumeL)}$ L.
Moles $= ${N} / 6.02 \\times 10^{23} = ${fmt(N / AVOGADRO)}$. Concentration $= ${fmt(N / AVOGADRO)} / ${fmt(volumeL)} = ${fmt(cmM / 1000)}$ M $=$ ${num(cmM)} mM,
far above anything in the cytoplasm: a vesicle is a tiny, very concentrated packet.`,
        }
      },
    },
    {
      id: 'quantal-content',
      make(rng) {
        const q = rng.pick([0.3, 0.4, 0.5])
        const epp = rng.pick([1.2, 2, 3, 5])
        const m = epp / q
        return {
          kind: 'numeric',
          prompt: `Spontaneous miniature potentials at a junction average ${q} mV. Nerve stimulation gives responses averaging
${epp} mV, small enough that the quanta add linearly. About how many quanta does each nerve spike release on average?`,
          answer: m,
          unit: 'quanta',
          solution: `$m = $ mean response / quantum size $= ${epp} / ${q} \\approx$ ${num(m)} quanta.`,
        }
      },
    },
    {
      id: 'synapse-count',
      make(rng) {
        const neurons = rng.pick([16e9, 20e9])
        const per = rng.pick([5000, 7000, 10000])
        const total = neurons * per
        return {
          kind: 'numeric',
          prompt: `Suppose the cerebral cortex has ${fmt(neurons / 1e9)} billion neurons, each making about ${per.toLocaleString('en-US')} synaptic
connections. Roughly how many synapses is that?`,
          answer: total,
          unit: 'synapses',
          solution: `${num(neurons)} × ${per.toLocaleString('en-US')} = ${num(total)}. Stereological counts give about ${num(CORTEX_SYNAPSES, 2)} for the human cortex.`,
        }
      },
    },
    {
      id: 'quantum-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'In Katz\'s experiments, what physically corresponds to one "quantum" of transmitter?',
          options: [
            'The contents of one synaptic vesicle, a few thousand transmitter molecules released together.',
            'A single transmitter molecule binding a single receptor.',
            'The calcium ions that enter the terminal during one spike.',
            'The current through a single open receptor channel.',
          ],
          correct: 0,
          solution: `Spontaneous blips of fixed size, and evoked responses in whole multiples of them, matched one vesicle
fusing and releasing its few thousand molecules at once. A single channel's current is far smaller.`,
        }
      },
    },
    {
      id: 'electrical-vs-chemical',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which statement correctly contrasts electrical and chemical synapses?',
          options: [
            'Electrical synapses pass current directly through gap-junction pores with almost no delay, usually both ways; chemical synapses add a delay of about a millisecond but can amplify and change strength.',
            'Electrical synapses use vesicles of ions instead of vesicles of transmitter.',
            'Chemical synapses are faster, because diffusion across a 20 nm cleft takes under a microsecond.',
            'Electrical synapses only work in one direction, from axon to dendrite.',
          ],
          correct: 0,
          solution: `Gap junctions connect the two cytoplasms through 1-2 nm pores. Chemical transmission is slower because of
calcium entry and vesicle fusion, not the cleft, and it buys gain, sign changes and plasticity.`,
        }
      },
    },
    {
      id: 'release-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of chemical transmission in order.',
          items: [
            'A spike depolarises the presynaptic terminal',
            'Voltage-gated calcium channels open and Ca²⁺ enters',
            'Ca²⁺ binds synaptotagmin and the SNAREs zip the vesicle into the membrane',
            'Transmitter diffuses across the cleft',
            'Transmitter binds receptors and their channels open',
            'Transmitter is broken down or taken back up',
          ],
          solution: 'Voltage, calcium, fusion, diffusion, receptor, clearance. The slow steps are calcium entry and fusion; diffusion across the cleft takes about a microsecond.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'BioNumbers BNID 100721: typical synaptic cleft distance',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100721',
      detail: '20-40 nm (Kandel et al. 2000).',
    },
    {
      title: 'Wikipedia: Neuromuscular junction',
      url: 'https://en.wikipedia.org/wiki/Neuromuscular_junction',
      detail: '30 nm cleft; nerve impulse fuses several hundred vesicles; 7,000-10,000 acetylcholine molecules per vesicle; about one spontaneous vesicle per second; one quantum activates about 2,000 receptors; miniature potential about 0.5 mV.',
    },
    {
      title: 'Wikipedia: End-plate potential',
      url: 'https://en.wikipedia.org/wiki/End-plate_potential',
      detail: 'One vesicle gives about 0.4 mV; normal EPP about 40 mV (100 times a MEPP); about 100-200 vesicles released per contraction; about 5,000 acetylcholine molecules per vesicle.',
    },
    {
      title: 'Wikipedia: Synaptic vesicle',
      url: 'https://en.wikipedia.org/wiki/Synaptic_vesicle',
      detail: 'Average diameter 39.5 nm (SD 5.1 nm); acetylcholine content originally estimated at 1,000-2,000 molecules.',
    },
    {
      title: 'BioNumbers BNID 102777: neurotransmitter molecules per vesicle at 150 mM',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=102777',
      detail: '1,790 molecules of glutamate assuming 150 mM (Takamori et al. 2006, Cell 127:831).',
    },
    {
      title: 'BioNumbers BNID 108622: glutamate molecules per synaptic vesicle in rat cortex',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=108622',
      detail: '3,640 molecules per vesicle (Riveros et al. 1986).',
    },
    {
      title: 'Dodge & Rahamimoff (1967), "Co-operative action of calcium ions in transmitter release at the neuromuscular junction", J. Physiol. 193:419-432',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1365607',
      detail: 'Initial slope of log e.p.p. vs log [Ca] nearly four (3.78 ± 0.2, 28 experiments); about four calcium ions act cooperatively per quantum.',
    },
    {
      title: 'Wikipedia: SNARE protein',
      url: 'https://en.wikipedia.org/wiki/SNARE_protein',
      detail: 'Synaptobrevin (VAMP) on the vesicle, syntaxin 1 and SNAP-25 on the cell membrane; synaptotagmin 1 as the calcium sensor; botulinum and tetanus toxins cleave SNAREs.',
    },
    {
      title: 'Wikipedia: Thomas C. Südhof',
      url: 'https://en.wikipedia.org/wiki/Thomas_C._S%C3%BCdhof',
      detail: '2013 Nobel Prize in Physiology or Medicine with James Rothman and Randy Schekman for vesicle trafficking; synaptotagmin as calcium sensor.',
    },
    {
      title: 'Wikipedia: Bernard Katz',
      url: 'https://en.wikipedia.org/wiki/Bernard_Katz',
      detail: '1970 Nobel Prize (with Axelrod and von Euler); with Paul Fatt, discovered quantal release (Fatt & Katz 1952, "Spontaneous subthreshold activity at motor nerve endings").',
    },
    {
      title: 'Augustine & Kasai (2007), "Bernard Katz, quantal transmitter release and the foundations of presynaptic physiology", J. Physiol. 578:623-625',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2151334',
      detail: 'Del Castillo & Katz (1954) found EPP amplitudes fit a Poisson series with peaks at multiples of the mean miniature amplitude.',
    },
    {
      title: 'del Castillo & Katz (1954), "Quantal components of the end-plate potential", J. Physiol. 124:560',
      url: 'https://bioweb.supagro.inrae.fr/ESTHER/paper/Del%20Castillo_1954_J.Physiol_124_560',
    },
    {
      title: 'BioNumbers BNID 111652: probability of release of a vesicle at a synapse',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=111652',
      detail: 'About 0.7 for a single release site, 0.25-0.4 for 4 sites, about 0.1 for about 10 sites (Harris, Jolivet & Attwell 2012, Neuron 75:762).',
    },
    {
      title: 'Wikipedia: Electrical synapse',
      url: 'https://en.wikipedia.org/wiki/Electrical_synapse',
      detail: 'Connexons of six connexins; pore 1.2-2.0 nm; chemical synaptic delay 0.5-4.0 ms in squid and frog, electrical almost none; mostly bidirectional; first shown in crayfish escape neurons in the late 1950s (Furshpan & Potter 1957).',
    },
    {
      title: 'BioNumbers BNID 112056: number of synapses in the human cerebral cortex',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112056',
      detail: 'About 1.5 × 10¹⁴ (0.15 quadrillion), about a trillion per cm³ (Drachman 2005, from Pakkenberg et al. 2003).',
    },
    {
      title: 'BioNumbers BNID 112055: synaptic connections per neocortical neuron',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112055',
      detail: 'About 7,000 per neuron, with about 20 billion neocortical neurons (Pakkenberg et al. 2003).',
    },
    {
      title: 'Wikipedia: Human brain',
      url: 'https://en.wikipedia.org/wiki/Human_brain',
      detail: 'About 86 billion neurons; about 16 billion in the cerebral cortex.',
    },
    {
      title: 'Byrne et al., Neuroscience Online, "Membrane Transport", Table 2',
      url: 'https://neurotext.library.stonybrook.edu/C1/C1_5/C1_5.html',
      detail: 'Typical mammal: Ca²⁺ 0.0001 mM (100 nM) inside, 1 mM outside.',
    },
  ],
  media: ['nerve-ending-vesicles-sem-cil214', 'neuromuscular-junction-tem-nimh'],
}
