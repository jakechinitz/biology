import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** C. elegans crawling speed during salt chemotaxis, mm/s (Iino & Yoshida 2009: about 0.12 mm/s). */
const WORM_SPEED = 0.12
/** Basal pirouette frequency with no change in concentration, per second (Iino & Yoshida 2009). */
const PIROUETTE_RATE = 0.0197
/** Hermaphrodite connectome (White et al. 1986, as summarised by historyofinformation.com): neurons and synapse counts. */
const NEURONS = 302
const CHEM_SYNAPSES = 5000
const GAP_JUNCTIONS = 600
/** Cook et al. 2019: male neurons and hermaphrodite graph edges. */
const MALE_NEURONS = 385
const HERM_CHEM_EDGES = 4887
const HERM_GAP_EDGES = 1447

export const steering: Topic = {
  id: 'l7-steering',
  level: 7,
  unit: 'history',
  title: 'Breakthrough 1: steering',
  summary:
    'The first bilaterians had a front and a back, so they could turn toward good things and away from bad ones. The worm C. elegans, with 302 neurons, shows how: sensory neurons that label things good or bad, and a small brain that turns those labels into turns.',
  prereqs: ['l7-nerve-nets', 'l5-chemotaxis'],
  minutes: 25,
  why: `A bacterium biases a random walk and a Hydra reacts as a whole, but neither can aim. Animals with a head end can:
they sense at the front, compare, and turn. Max Bennett calls this the first breakthrough in the history of
intelligence and argues that the first brain evolved to make exactly this decision. The tiny worm *C. elegans*, whose
every neuron and connection has been mapped, shows how much behaviour 302 neurons can produce, and it introduces
**valence**, the idea that runs through the rest of this unit.`,
  body: [
    {
      kind: 'text',
      md: `**A worm finds salt.** Put a drop of salt water on a dish of jelly and release a worm a couple of centimetres away.
The worm is *Caenorhabditis elegans*, a transparent roundworm about 1 mm long that eats bacteria in rotting vegetation;
biologists use it because its body is built from exactly 959 cells in the adult hermaphrodite (the common sex, which
fertilises its own eggs), 302 of them neurons. It crawls at about ${WORM_SPEED} mm/s, a slow sine-wave wriggle, and
before long it is at the salt. Here is the animal itself.`,
    },
    {
      kind: 'media',
      id: 'c-elegans-adult-wormatlas',
      caption:
        'A real light micrograph, not a drawing, of a whole adult C. elegans, about 1 mm long. The animal is transparent, so its gut and eggs show through. The head is the end with the mouth; the body tapers to a thin tail. Almost all of this topic follows from the fact that the worm has a head end and moves forward.',
    },
    {
      kind: 'text',
      md: `**Two tricks for finding salt.** Iino and Yoshida (2009) tracked worms crawling toward salt and found two strategies
working together:

1. **Pirouettes.** When the salt concentration has been *falling*, the worm is more likely to make a burst of sharp
   turns and reversals, then head off in a new direction. When it has been rising, it turns less. This is the bacterial
   run-and-tumble trick from *Chemotaxis* (Level 5): a biased random walk driven by a comparison over time.
2. **Weathervaning.** While crawling forward, the worm also curves gradually toward higher concentration, by biasing
   the swings of its head. This is genuine **steering**: the direction of travel itself turns toward the goal.

Simulated worms using only one strategy did worse than real ones: the two act in parallel.`,
    },
    { kind: 'sim', sim: 'chemotaxis', caption: 'For comparison: bacteria cannot steer. Each run starts in a random direction and only its length is biased. A worm adds a second trick, curving its path toward the attractant as it goes.' },
    {
      kind: 'check',
      prompt: `A worm ends up near food. What feature of its track would help you distinguish steering during a run from
changing how often it turns?`,
      explanation: `Look within each uninterrupted run. A consistent bend towards the source suggests steering. Straight runs
that persist longer when conditions improve can also bring the worm to food, by a different route.`,
    },
    {
      kind: 'text',
      md: `**Why a front end matters.** A bilaterian (an animal with a left and right side that mirror each other, a head end and
a tail end) moves mostly forward. That makes a front-mounted sense organ worth having: it samples what lies ahead, and a
left-right difference or a change over time tells the animal which way to turn. Hydra's nerve net, with no front, has
nothing to aim with.

Max Bennett, in *A Brief History of Intelligence* (2023) and a 2021 paper, calls this **Breakthrough 1: steering**. He
argues that early bilaterians gathered neurons into the first brain because steering requires **integration**: many
inputs (a smell of food, a whiff of a predator, a touch, temperature, hunger) must be combined into one decision,
forward or turn. A worm smelling food on the far side of a strip of copper salts, which it finds unpleasant and
normally refuses to cross, must weigh the one against the other.`,
    },
    {
      kind: 'text',
      md: `**When.** Molecular-clock studies, which date splits from how far DNA sequences have diverged, put the last common ancestor of living bilaterians at roughly 688 to 596 million
years ago. The oldest widely accepted bilaterian body fossil, *Ikaria wariootia* from South Australia, is 560 to 551
million years old: a rice-grain-sized animal 2 to 7 mm long with a distinguishable front and back, probably the maker of
burrows found in the same rocks. Bennett places steering at about 600 million years ago. These dates are uncertain by
tens of millions of years.`,
    },
    {
      kind: 'text',
      md: `**The worm's wiring diagram.** In 1986 White, Southgate, Thomson and Brenner published the complete wiring diagram,
or **connectome**, of the hermaphrodite *C. elegans*, traced by hand from electron micrographs of thin slices: ${NEURONS}
neurons, about ${CHEM_SYNAPSES.toLocaleString('en-US')} chemical synapses, about 2,000 connections onto muscles and about ${GAP_JUNCTIONS} gap junctions
(direct electrical contacts between cells). Cook and colleagues (2019) remapped both sexes: the male has ${MALE_NEURONS}
neurons, and the hermaphrodite graph has ${HERM_CHEM_EDGES.toLocaleString('en-US')} directed chemical connections and ${HERM_GAP_EDGES.toLocaleString('en-US')} gap-junction connections
among its neurons, muscles and other targets.

The network is sparse: each neuron connects to only a few percent of the others. And the wiring alone does not
predict behaviour, because the strength of each connection and the chemical state of the animal change from moment to
moment (*Connectomes*, later in this level).`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `*C. elegans*: about **1 mm** long, **959** somatic cells, **${NEURONS}** neurons (male ${MALE_NEURONS}), about
**${CHEM_SYNAPSES.toLocaleString('en-US')}** chemical synapses, crawls at about **${WORM_SPEED} mm/s**, roughly a tenth of a body length per second.
Oldest accepted bilaterian fossil: about **555 million years** old.`,
    },
    {
      kind: 'text',
      md: `**Valence: the neuron decides what is good.** The worm smells the buttery chemical diacetyl through a receptor
protein called ODR-10, which normally sits in a sensory neuron named AWA, and it crawls toward diacetyl. It avoids other
smells, such as 2-nonanone, that are detected by a different neuron, AWB. Troemel, Kimmel and Bargmann (1997) moved
the ODR-10 receptor into AWB instead. The engineered worms now **avoided** diacetyl, while their other responses stayed
normal.

So the meaning of a smell is set not by the molecule or its receptor but by which neuron detects it. AWA's activity
means "approach", AWB's means "avoid". That sign, good or bad, is called **valence**. Bennett argues that many sensory
neurons of early bilaterians were valence neurons: they did not report the world neutrally, they reported whether
something was worth approaching.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Steering = a front end + valence + integration. Sensory neurons label things good or bad; a small brain combines
the labels with the animal's state (hunger changes which smells are attractive) and turns the result into one choice:
keep going, or turn. A worm does this with 302 neurons; the next topic is about the internal states that tune it.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"The first brain evolved for steering" is Bennett's synthesis, not a measurement. No one has recorded a 600-million-year-old
worm. What is well established is the behaviour and neurobiology of living animals such as *C. elegans* and flatworms;
the evolutionary story is an inference from comparing them.`,
    },
  ],
  worked: {
    problem: `A worm crawls at ${WORM_SPEED} mm/s toward salt 2 cm away. (a) How long would it take heading straight there? (b) A
bacterium using only run-and-tumble drifts up a gradient at about 8% of its swimming speed of 25 µm/s. How long would it
take to cover the same 2 cm? (c) Compare the two in body lengths per second, taking the worm as 1 mm and the bacterium as
2 µm long.`,
    steps: [
      `(a) 2 cm = 20 mm; $t = 20 / ${WORM_SPEED} \\approx ${fmt(20 / WORM_SPEED)}$ s, about ${fmt(20 / WORM_SPEED / 60, 2)} minutes.`,
      `(b) Drift $= 0.08 \\times 25 = 2$ µm/s. 2 cm $= 20{,}000$ µm, so $t = 20{,}000 / 2 = 10{,}000$ s, about ${fmt(10000 / 3600, 2)} hours.`,
      `(c) Worm: $${WORM_SPEED} / 1 = ${WORM_SPEED}$ body lengths per second. Bacterium swimming: $25 / 2 = 12.5$ body lengths per second, but its net progress is only $2/2 = 1$ body length per second.`,
    ],
    answer: `About ${fmt(20 / WORM_SPEED / 60, 2)} minutes for a steering worm against nearly 3 hours for a drifting bacterium over the same distance, even
though the bacterium moves far faster relative to its size. Steering turns most of the motion into progress; a biased
random walk wastes most of it.`,
  },
  problems: [
    {
      id: 'crawl-time',
      make(rng) {
        const cm = rng.pick([1, 2, 3, 5])
        const t = (cm * 10) / WORM_SPEED / 60
        return {
          kind: 'numeric',
          prompt: `*C. elegans* crawls at about ${WORM_SPEED} mm/s. If it steered straight toward food ${cm} cm away, how many minutes would
the trip take?`,
          answer: t,
          unit: 'min',
          solution: `${cm} cm = ${cm * 10} mm; ${cm * 10} / ${WORM_SPEED} = ${fmt((cm * 10) / WORM_SPEED)} s ≈ ${num(t)} min.`,
        }
      },
    },
    {
      id: 'steer-vs-drift',
      make(rng) {
        const v = rng.pick([20, 25, 30])
        const pct = rng.pick([5, 8, 10])
        const mm = rng.pick([1, 2, 5])
        const tDrift = (mm * 1000) / ((v * pct) / 100)
        const tSteer = mm / WORM_SPEED
        const ratio = tDrift / tSteer
        return {
          kind: 'numeric',
          prompt: `A bacterium swims at ${v} µm/s but drifts up a gradient at only ${pct}% of that speed. A worm steers straight toward the
source at ${WORM_SPEED} mm/s. Over ${mm} mm, how many times longer does the bacterium take than the worm?`,
          answer: ratio,
          unit: '×',
          solution: `Bacterium: drift $= ${fmt((v * pct) / 100)}$ µm/s, so ${mm * 1000} µm takes ${fmt(tDrift)} s. Worm: ${mm} / ${WORM_SPEED} = ${fmt(tSteer)} s.
Ratio ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'pirouette-interval',
      make(rng) {
        const factor = rng.pick([1, 2, 3, 0.5])
        const rate = PIROUETTE_RATE * factor
        const interval = 1 / rate
        const label =
          factor === 1
            ? 'with no change in salt concentration'
            : factor > 1
              ? `while the salt concentration is falling, so that the rate is ${factor} times the basal rate`
              : 'while the salt concentration is rising, so that the rate is half the basal rate'
        return {
          kind: 'numeric',
          prompt: `Worms crawling on salt start pirouettes (bursts of sharp turns) at a basal rate of about ${PIROUETTE_RATE} per second.
Treating pirouettes as random events, what is the mean time between them ${label}? Give seconds.`,
          answer: interval,
          unit: 's',
          solution: `Rate $= ${fmt(rate)}$ per s, so the mean interval is $1/${fmt(rate)} \\approx$ ${num(interval)} s. More turning when things get
worse and less when they get better is the same biased random walk a bacterium uses.`,
        }
      },
    },
    {
      id: 'synapses-per-neuron',
      make(rng) {
        const which = rng.pick(['chem', 'gap'] as const)
        const count = which === 'chem' ? CHEM_SYNAPSES : GAP_JUNCTIONS
        const per = count / NEURONS
        return {
          kind: 'numeric',
          prompt: `White and colleagues (1986) counted about ${count.toLocaleString('en-US')} ${which === 'chem' ? 'chemical synapses' : 'gap junctions'} among the ${NEURONS} neurons of
*C. elegans*. On average, about how many is that per neuron?`,
          answer: per,
          unit: 'per neuron',
          solution: `${count.toLocaleString('en-US')} / ${NEURONS} ≈ ${num(per)}. The whole worm runs on a few thousand connections.`,
        }
      },
    },
    {
      id: 'speed-in-bodies',
      make(rng) {
        const speed = rng.pick([0.1, 0.12, 0.2])
        const length = rng.pick([0.8, 1, 1.2])
        const bl = speed / length
        return {
          kind: 'numeric',
          prompt: `A worm ${length} mm long crawls at ${speed} mm/s. How many body lengths per second is that?`,
          answer: bl,
          unit: 'body lengths/s',
          hint: `Imagine marking a ruler at intervals of one worm length. How many intervals does the worm cover in a second?`,
          solution: `${speed} / ${length} ≈ ${num(bl)} body lengths per second, far fewer than a swimming *E. coli* (more than ten), yet the worm gets to food sooner because it steers.`,
        }
      },
    },
    {
      id: 'receptor-swap',
      make() {
        return {
          kind: 'choice',
          prompt:
            'The diacetyl receptor ODR-10 normally sits in the AWA neuron and worms approach diacetyl. Troemel and colleagues expressed ODR-10 only in AWB, a neuron whose activity drives avoidance. What did the worms do?',
          options: [
            'They avoided diacetyl, while their responses to other smells stayed normal.',
            'They still approached diacetyl, because the receptor determines the meaning of a smell.',
            'They could no longer smell anything, because AWB cannot use ODR-10.',
            'They approached diacetyl more strongly, because two neurons now detected it.',
          ],
          correct: 0,
          solution: `The neuron, not the receptor, carries the valence. AWB activity means "avoid", so diacetyl became repulsive. (Expressing
ODR-10 in both neurons at once impaired the response, as if the worm received conflicting signals.)`,
        }
      },
    },
    {
      id: 'steer-or-bias',
      make() {
        return {
          kind: 'choice',
          prompt: 'What is the difference between weathervaning in *C. elegans* and run-and-tumble chemotaxis in *E. coli*?',
          options: [
            'The worm curves its direction of travel toward higher concentration as it crawls; the bacterium only changes how long its randomly aimed runs last.',
            'The worm compares concentrations over time; the bacterium compares its two ends.',
            'Only the bacterium responds to chemicals; the worm follows light.',
            'There is no difference: both pick a random new direction and lengthen good runs.',
          ],
          correct: 0,
          solution: `Weathervaning is true steering: biased head swings turn the path toward the goal. *E. coli* never points itself; it
lengthens runs that happen to go uphill. The worm also has the bacterial trick (pirouettes), and uses both.`,
        }
      },
    },
    {
      id: 'timeline',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these in order, oldest first (dates from molecular clocks and fossils).',
          items: [
            'Last common ancestor of all living animals (roughly 833 to 650 million years ago)',
            'Last common ancestor of cnidarians and bilaterians (roughly 746 to 626 million years ago)',
            'Last common ancestor of living bilaterians (roughly 688 to 596 million years ago)',
            'Ikaria wariootia, an early bilaterian fossil (560 to 551 million years ago)',
          ],
          solution: `Each group sits inside the one before it, so its ancestor must be younger even though the clock ranges overlap. The fossil
gives a minimum age for bilaterians with a front and back.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Iino & Yoshida (2009), "Parallel use of two behavioral mechanisms for chemotaxis in Caenorhabditis elegans", J. Neurosci. 29:5370 (PMC6665864)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6665864',
      detail:
        'Pirouettes more frequent when concentration decreases (klinokinesis); weathervane curving toward higher concentration during forward movement (klinotaxis) via biased head swings; both needed for efficient chemotaxis in simulations; speed about 0.12 mm/s; basal pirouette frequency 0.0197/s; NaCl spots 2 cm apart; ASE neurons.',
    },
    {
      title: 'Lockery lab (2005), J. Neurosci., citing Pierce-Shimomura, Morse & Lockery (1999) on pirouettes (PMC6724890)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6724890',
      detail: 'When dC/dt < 0 pirouette probability increases; when dC/dt > 0 it decreases; analogous to bacterial tumbling.',
    },
    {
      title: 'Wikipedia: Caenorhabditis elegans',
      url: 'https://en.wikipedia.org/wiki/Caenorhabditis_elegans',
      detail: 'About 1 mm long; 959 somatic cells in the hermaphrodite; 302 neurons; eats bacteria.',
    },
    {
      title: 'White, Southgate, Thomson & Brenner (1986), "The structure of the nervous system of the nematode Caenorhabditis elegans", Phil. Trans. R. Soc. B 314:1 (summary at historyofinformation.com)',
      url: 'https://historyofinformation.com/detail.php?id=2761',
      detail: '302 neurons, about 5,000 chemical synapses, 2,000 neuromuscular junctions and 600 gap junctions.',
    },
    {
      title: 'Cook et al. (2019), "Whole-animal connectomes of both Caenorhabditis elegans sexes", Nature 571:63 (PMC6889226)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6889226',
      detail: 'Hermaphrodite 302 neurons, male 385; hermaphrodite graph 4,887 chemical edges and 1,447 gap-junction edges among 460 nodes; sparse (3.2% of possible edges).',
    },
    {
      title: 'Troemel, Kimmel & Bargmann (1997), "Reprogramming chemotaxis responses: sensory neurons define olfactory preferences in C. elegans", Cell 91:161 (abstract via BVS, PMID 9346234)',
      url: 'https://busqueda.bvsalud.org/portal/resource/es/mdl-9346234',
      detail: 'Diacetyl detected by ODR-10 in AWA (attraction); 2-nonanone by AWB (repulsion); ODR-10 in AWB instead of AWA makes worms avoid diacetyl; preference is defined by the sensory neuron expressing the receptor.',
    },
    {
      title: 'Bennett (2021), "Five breakthroughs: a first approximation of brain evolution from early bilaterians to humans", Frontiers in Neuroanatomy 15:693346',
      url: 'https://frontiersin.org/articles/10.3389/fnana.2021.693346/full',
      detail: 'Steering in early bilaterians: valence sensory neurons, integration centres (the first brain), neuromodulators; C. elegans integrates food smell against copper; carbon dioxide attractive when hungry, aversive when well fed; many sensory neurons can be read as valence neurons; around 600 million years ago.',
    },
    {
      title: 'Bennett, "What brains of the past teach us about the AI of the future", Next Big Idea Club (2023)',
      url: 'https://nextbigideaclub.com/magazine/brains-past-teach-us-ai-future-bookbite/46510/',
      detail: 'The first brain, over 600 million years ago, in worm-like animals steering toward good and away from bad.',
    },
    {
      title: 'dos Reis et al. (2015), Current Biology 25:2939 (PMC4651906)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/4651906',
      detail: 'Crown Metazoa 833-650 Ma; crown Eumetazoa 746-626 Ma; crown Bilateria 688-596 Ma.',
    },
    {
      title: 'Evans et al. (2020), "Discovery of the oldest bilaterian from the Ediacaran of South Australia", PNAS 117:7845 (PMC7149385)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7149385',
      detail: 'Ikaria wariootia, 560-551 million years old; 1.9-6.7 mm long (up to about 7 mm); clear anterior/posterior differentiation; proposed maker of Helminthoidichnites burrows.',
    },
    {
      title: 'Bennett, A Brief History of Intelligence (Mariner Books, 2023)',
      detail: 'Breakthrough 1: steering. General framing.',
    },
  ],
  media: ['planarian-regeneration-time-lapse', 'ecoli-run-tumble-wilson', 'c-elegans-adult-wormatlas'],
}
