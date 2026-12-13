import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Durant et al. (2017): after octanol, ~25% double-headed at the first cut; recutting the normal-looking ("cryptic")
 * worms in plain water gives ~23% double-headed each time. */
const FIRST_DH = 0.25
const FIRST_CRYPTIC = 0.72
const RECUT_DH = 0.23

/** Wagner, Wang & Reddien (2011): 7 of 130 single-neoblast transplant hosts rescued. */
const RESCUED = 7
const TRANSPLANTED = 130

export const regeneration: Topic = {
  id: 'l6-regeneration',
  level: 6,
  unit: 'bioelectric',
  title: 'Regeneration: planaria and axolotls',
  summary:
    'A flatworm cut into pieces regrows a whole worm from each, using stem cells that can make every cell type; one such cell can rebuild a dying worm. A brief block of the junctions that couple cells electrically can make worms that regrow two heads, cut after cut. Axolotls regrow limbs from tissue-restricted cells; mammals mostly scar.',
  prereqs: ['l6-bioelectric', 'l6-stem-cells'],
  minutes: 25,
  why: `Regeneration asks the developmental question a second time, in an adult: not "how do you build a body?" but "how do
you notice what is missing and rebuild exactly that, at the right size, then stop?" Planarians and salamanders answer it
superbly, mammals mostly do not, and the experiments on why include some of the strongest evidence that tissues store
information about their own shape.`,
  body: [
    {
      kind: 'media',
      id: 'planarian-regeneration-time-lapse',
      caption:
        'Real time-lapse photographs, one a day for 7 days: two cut pieces of a planarian flatworm. The front piece grows a new tail and the back piece a new head, complete with eyes, and each reshapes itself into a smaller, correctly proportioned worm.',
    },
    {
      kind: 'text',
      md: `**A worm you cannot kill by cutting.** Planarians are freshwater flatworms, from half a millimetre to about 2 cm
long, with a brain, eyes, gut, muscles and nerves. Cut one in two and, within one to two weeks, each piece is a complete
worm, smaller but correctly proportioned. Thomas Hunt Morgan, who later turned to fruit-fly genetics, showed around 1900
that a piece as small as 1/279th of the animal could do it; a fragment from the tip of the tail of only about 10,000
cells regenerates.

The piece has to do two things. It must **make new cells** of every missing type (a brain, eyes, a throat-like feeding
tube called the pharynx), and it must **know what is missing** and rescale what remains, so that the old tissue is
remodelled into the right proportions.`,
    },
    {
      kind: 'text',
      md: `**The cells: neoblasts.** An adult planarian's dividing cells are its **neoblasts**, estimated at 20-35% of all its
cells and spread through the body. Are they a mixture of specialised precursors, or are some of them able to make
everything?

Wagner, Wang and Reddien (2011) tested it directly. A large dose of radiation kills the neoblasts, and a worm without them dies
within about six weeks.

Into 130 such worms they transplanted **one** neoblast each. In 7 of them the single
cell multiplied, from a few cells after a week to hundreds after two to three weeks, and rebuilt the whole population:
those worms regenerated, fed again by eight weeks, and carried the donor's genotype, not the host's. One adult cell had
rebuilt an animal. These *clonogenic neoblasts* are **pluripotent** adult stem cells; in mammals, pluripotent cells
occur naturally only in the early embryo, and otherwise have to be made in the lab (the iPS cells of Level 4).`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Regeneration needs **cells that can make the missing parts** and **information about what is missing**. In
planarians the cells are pluripotent neoblasts. The information turns out to be partly physiological: changing it,
without editing any gene, changes what the worm rebuilds.`,
    },
    {
      kind: 'check',
      prompt: `A wound closes and new cells fill the gap, but the wrong body part grows there. Which ability has the
tissue demonstrated, and which is still in doubt?`,
      explanation: `It can supply replacement cells. It has failed to give them the right positional instructions. Measuring
new tissue alone would miss the error in the body plan.`,
    },
    {
      kind: 'text',
      md: `**The information: gap junctions and voltage.** A cut fragment must decide which wound grows a head and which a
tail. Oviedo, Levin and colleagues (2010) found that this head-tail decision depends on signals from the nervous system
and on **innexins**, the gap-junction proteins of invertebrates. Interfering with them made fragments grow heads at
wounds that should have made tails, and the new brains persisted through later rounds of regeneration. Beane, Levin and colleagues (2013) hyperpolarised
regenerating worms by silencing a proton-potassium pump: the worms grew the normal amount of new tissue but ended up with
tiny heads and oversized pharynges, because the cell death that normally trims organs to size failed.`,
    },
    {
      kind: 'text',
      md: `**Two heads, stored without genes.** Durant, Levin and colleagues (2017) cut middle pieces from planarians (*Dugesia
japonica*) and soaked them for the first days of regeneration in octanol, which blocks gap junctions. The drug was then
washed away.

- About **25%** regrew a head at each end. About **72%** looked perfectly normal, and about 3% had no eyes.
- The normal-looking worms were then cut again, in plain water, with no drug. About **23%** of them regenerated two
  heads, and the rest looked normal again. Cutting the normal-looking ones again gave the same ratio, over months.
- Two-headed worms cut in plain water kept regenerating two heads, long after the drug was gone.
- The normal-looking "cryptic" worms did not differ from untreated worms in their tissue, in the expression of key
  head-tail genes, or in where their neoblasts were. They differed in the pattern of **resting voltage**: like normal
  worms they had depolarised cells at the head end, but they also had a second depolarised region near the tail.
- A drug that hyperpolarises planarian tissue (SCH-28080, which blocks a proton-potassium pump) sent about a third of
  two-headed worms back to normal one-headed regeneration, stably over at least four further rounds of cutting.

No gene was targeted, and the behaviour does not look like a mutation, which would not give a steady 23% from worms
that look and test identical. A brief disturbance of cell-to-cell electrical coupling rewrote, in a quarter of the
worms, the shape they rebuild after injury, and the new shape was inherited through cutting. Durant and colleagues
describe it as a **multistable** switch (several stable states, like the bistable circuits of Level 4) stored in the
bioelectric state of the tissue.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The results are striking and have been repeated within the lab, but most of the planarian bioelectric work comes
from Levin's group and collaborators. The effect is probabilistic (about a quarter of worms), the voltage maps rely on
dyes, and how a voltage pattern is stored and read out in molecular terms is not known. In another species, octanol gave
heads shaped like those of other planarian species, which then remodelled back to their own shape within weeks: some
changes stick and some do not. The collective intelligence topic takes up what this means.`,
    },
    {
      kind: 'media',
      id: 'axolotl-wild-type',
      caption:
        'A photograph of an adult axolotl in its wild colouring. The feathery fronds behind the head are external gills: it stays in the water and keeps its larval body all its life. Each of those legs can be cut off and regrown.',
    },
    {
      kind: 'text',
      md: `**Axolotls: regrowing a limb.** The axolotl is a Mexican salamander that keeps its juvenile form for life. It can
regrow whole limbs and its tail over months, and parts of its heart, eyes, spinal cord and brain, without scarring. After a
limb is cut, skin cells cover the wound, and over the next few days a bud of dividing cells forms under them, the
**blastema**, which then grows and lays out the new limb. Regeneration needs nerves to reach the wound.

It was widely accepted that the blastema is made of cells that have gone back to a blank, pluripotent state. Kragl,
Tanaka and colleagues (2009) tracked each tissue with a green fluorescent label and found otherwise: cartilage cells made
cartilage, muscle made muscle, and so on. The blastema is a **collection of restricted progenitors**, each remembering its
tissue of origin.
 Cells from cartilage also remember **where** along the limb they came from (shoulder end or hand end),
while cells from nerve sheaths do not. Two strategies, then: planarians rebuild from pluripotent stem cells, salamanders
from many lineage-restricted ones.`,
    },
    {
      kind: 'text',
      md: `**Frog tails and fish hearts.** Tadpoles of the frog *Xenopus* regrow an amputated tail, except at certain
stages when they cannot (a *refractory* period). Tseng, Levin and colleagues (2010) found that an early inflow of sodium ions into the wound is
required, and that briefly forcing a sodium current restored regeneration even during the refractory period. Zebrafish
regrow their hearts: after 20% of the main pumping chamber was removed, the heart was fully rebuilt within two months by
division of the surviving heart muscle cells (Poss and colleagues 2002).`,
    },
    {
      kind: 'text',
      md: `**And us?** Mammals are good at routine replacement (the stem cells topic) and poor at rebuilding lost structures;
wounds mostly close with scar tissue. The exceptions are instructive:

| Mammal example | What regenerates |
|---|---|
| Human liver | lost mass is restored, though not the original shape; 10% of the liver can regrow the rest, and half the mass can be rebuilt in about 30 days |
| Human children, mouse digits | a fingertip cut beyond the nail bed can regrow |
| Deer | antlers, regrown every year |
| African spiny mice | skin shed to escape predators, and holes punched in the ear, with hair follicles, glands and cartilage, via a blastema-like structure |
| Human heart | adult heart muscle cells are replaced at under 1% a year; after a heart attack too few divide to restore function |

Why mammals mostly scar is an open question. Candidate reasons include many adult cells, such as heart muscle, having left
the cell cycle for good, and wound healing that closes the gap with scar tissue (fibrosis) before a blastema can form.
Spiny mice, rodents that do regenerate, offer one way to find out. None of the explanations is established as the
main answer.`,
    },
  ],
  worked: {
    problem: `Following Durant and colleagues: 400 middle fragments are treated with octanol. About 25% regenerate two
heads and 72% look normal ("cryptic"). The cryptic worms are then cut in plain water, and about 23% of them regenerate two
heads; the normal-looking survivors are cut again with the same result. (a) How many two-headed worms after the first
cut? (b) How many more after cutting the cryptic worms once? (c) After four rounds of recutting, what fraction of the
cryptic line still regenerates normally? (d) What would you expect if octanol had caused a genetic mutation in 25% of
the worms?`,
    steps: [
      '(a) $0.25 \\times 400 = 100$ two-headed; $0.72 \\times 400 = 288$ cryptic.',
      '(b) $0.23 \\times 288 \\approx 66$ new two-headed worms, from animals that looked completely normal.',
      '(c) Each round, 77% of the cryptic worms stay one-headed: $0.77^4 \\approx 0.35$, so about 35% are still normal after four rounds.',
      '(d) A mutation would sort worms cleanly: those carrying it would give two-headed worms every time, those without never. A constant 23% from worms that look identical is the signature of a hidden, stochastic state, which Durant and colleagues traced to bioelectric patterns, not genes.',
    ],
    answer: `100 two-headed worms at once, about 66 more from the "normal" ones after one recut, and only about a third of the
cryptic line still normal after four recuts. The altered state is real, heritable through cutting and probabilistic,
and no gene was targeted to produce it.`,
  },
  problems: [
    {
      id: 'durant-first-cut',
      make(rng) {
        const n = rng.pick([100, 200, 300, 500, 600])
        const dh = n * FIRST_DH
        const cryptic = n * FIRST_CRYPTIC
        const more = cryptic * RECUT_DH
        const askMore = rng.next() < 0.5
        return {
          kind: 'numeric',
          prompt: askMore
            ? `${n} planarian fragments are briefly treated with a gap-junction blocker. ${FIRST_CRYPTIC * 100}% regenerate looking normal. These normal-looking worms are
cut again in plain water, and ${RECUT_DH * 100}% of them regenerate two heads. How many two-headed worms come from this second cut?`
            : `${n} planarian fragments are briefly treated with a gap-junction blocker, and ${FIRST_DH * 100}% of them regenerate a head at each end. How many two-headed worms is that?`,
          answer: askMore ? more : dh,
          unit: 'worms',
          solution: askMore
            ? `Normal-looking: ${n} × ${FIRST_CRYPTIC} = ${fmt(cryptic)}. Two-headed after recutting: ${fmt(cryptic)} × ${RECUT_DH} ≈ ${num(more)}.`
            : `${n} × ${FIRST_DH} = ${num(dh)}.`,
        }
      },
    },
    {
      id: 'recut-rounds',
      make(rng) {
        const k = rng.pick([2, 3, 5, 6, 8])
        const f = Math.pow(1 - RECUT_DH, k) * 100
        return {
          kind: 'numeric',
          prompt: `Each time the normal-looking ("cryptic") worms are cut in plain water, about ${RECUT_DH * 100}% regenerate two heads and the
rest regenerate normally. If only the normal ones are cut again each round, what percentage of the original cryptic worms
are still regenerating normally after ${k} rounds?`,
          answer: f,
          unit: '%',
          hint: `Find the fraction still eligible after one round. Each new round acts only on the survivors of the previous one.`,
          solution: `Each round keeps ${fmt(1 - RECUT_DH)} of them: ${fmt(1 - RECUT_DH)}^${k} ≈ ${num(f / 100)}, or ${num(f)}%.`,
        }
      },
    },
    {
      id: 'neoblast-doubling',
      make(rng) {
        const c = rng.pick([
          { cells: 4, days: 7 },
          { cells: 8, days: 7 },
          { cells: 10, days: 7 },
          { cells: 200, days: 16 },
          { cells: 400, days: 18 },
        ])
        const doublings = Math.log2(c.cells)
        const hours = (c.days * 24) / doublings
        return {
          kind: 'numeric',
          prompt: `A single transplanted neoblast grows into a colony of about ${c.cells} cells in ${c.days} days. Assuming steady
exponential growth, what is the average doubling time, in hours?`,
          answer: hours,
          unit: 'h',
          solution: `Doublings $= \\log_2 ${c.cells} \\approx ${fmt(doublings)}$. Doubling time $= ${c.days * 24}\\ \\text{h}/${fmt(doublings)} \\approx$ ${num(hours)} h.`,
        }
      },
    },
    {
      id: 'rescue-rate',
      make(rng) {
        const planned = rng.pick([50, 100, 200, 500])
        const rate = RESCUED / TRANSPLANTED
        const expected = planned * rate
        return {
          kind: 'numeric',
          prompt: `In Wagner and colleagues' experiment, ${RESCUED} of ${TRANSPLANTED} irradiated worms that each received one neoblast were rescued.
At that rate, how many rescued worms would you expect from ${planned} transplants?`,
          answer: expected,
          unit: 'worms',
          solution: `Rate $= ${RESCUED}/${TRANSPLANTED} \\approx ${fmt(rate * 100)}\\%$. ${planned} × ${fmt(rate)} ≈ ${num(expected)}. Most single cells fail (not every neoblast is clonogenic, and some transplants fail), but each success is a whole animal rebuilt from one cell.`,
        }
      },
    },
    {
      id: 'fragment-size',
      make(rng) {
        const fragmentCells = rng.pick([1e4, 2e4])
        const fraction = rng.pick([279, 100])
        const whole = fragmentCells * fraction
        return {
          kind: 'numeric',
          prompt: `Suppose a fragment of ${num(fragmentCells)} cells that regenerates a whole worm were 1/${fraction} of the animal it was cut from. How
many cells would the whole worm have had?`,
          answer: whole,
          unit: 'cells',
          solution: `${fmt(fragmentCells)} × ${fraction} = ${num(whole)} cells. The fragment rebuilds the whole plan from a hundredth of the original body or less.`,
        }
      },
    },
    {
      id: 'liver-doublings',
      make(rng) {
        const remaining = rng.pick([0.1, 0.25, 0.33, 0.5])
        const doublings = Math.log2(1 / remaining)
        return {
          kind: 'numeric',
          prompt: `After surgery, ${remaining * 100}% of a liver remains. If its cells regrow the original mass by dividing, how many doublings of
the remaining tissue are needed?`,
          answer: doublings,
          unit: 'doublings',
          solution: `Need a ${fmt(1 / remaining)}-fold increase: $\\log_2(${fmt(1 / remaining)}) \\approx$ ${num(doublings)} doublings. The liver regrows mass, not the original shape.`,
        }
      },
    },
    {
      id: 'two-strategies',
      make(rng) {
        const cases = [
          {
            prompt: 'Green-labelled cartilage cells in an axolotl limb are followed through regeneration. What do they become?',
            options: [
              'Mostly cartilage again: blastema cells keep a memory of their tissue of origin.',
              'Every tissue of the new limb, because the blastema is pluripotent.',
              'Nothing: cartilage cells die and are replaced by circulating stem cells.',
              'Neoblasts that migrate to the wound from the whole body.',
            ],
          },
          {
            prompt: 'A single neoblast transplanted into a planarian with no dividing cells of its own rebuilds the whole worm. What does this say about planarian regeneration?',
            options: [
              'It can run on pluripotent adult stem cells: one cell type can make every tissue.',
              'Each planarian tissue regrows only from precursors of its own kind.',
              'Regeneration needs no dividing cells, only remodelling of old tissue.',
              'The host\'s own irradiated cells must have recovered and done the work.',
            ],
          },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: c.prompt,
          options: c.options,
          correct: 0,
          solution: 'Two strategies: planarians use pluripotent neoblasts (Wagner and colleagues 2011, the rescued worms carried only the donor\'s genotype); salamander blastemas are collections of lineage-restricted progenitors that remember their origin (Kragl and colleagues 2009).',
        }
      },
    },
    {
      id: 'cryptic-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'Normal-looking planarians from an octanol-treated batch have the same tissue, polarity-gene expression and neoblast distribution as untreated worms, yet about 23% of them grow two heads each time they are cut. What best explains this?',
          options: [
            'They carry a hidden altered state of the tissue\'s physiology (its pattern of resting voltages), which is read out only when the worm must regenerate.',
            'Octanol mutated their DNA, and 23% of them carry the mutation.',
            'Some octanol is still in their tissues after months and acts again at each cut.',
            'Two-headed regeneration is random in all planarians, treated or not, at about 23%.',
          ],
          correct: 0,
          solution: 'A mutation would sort worms consistently; the drug was gone long before; untreated worms regenerate normally. Durant and colleagues found the difference in the pattern of resting potential, a multistable state that can also be reset by a hyperpolarising drug.',
        }
      },
    },
    {
      id: 'mammal-regrowth',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which of these does an adult human body regenerate?',
          options: [
            'Liver mass after part of the liver is removed, though not its original shape.',
            'A whole amputated finger, bone and joints included.',
            'Heart muscle after a heart attack, fully restoring the lost muscle.',
            'A lost limb, through a blastema like the axolotl\'s.',
          ],
          correct: 0,
          solution: 'The liver restores its mass (10% can regrow the rest); fingertips can regrow mainly in children and only beyond the nail bed; adult heart muscle cells are replaced at under 1% a year, far too slowly to rebuild muscle lost in a heart attack.',
        }
      },
    },
    {
      id: 'memory-test',
      make() {
        return {
          kind: 'explain',
          prompt: `How could you tell whether the "two-headed" state of a planarian line is stored in its genes or in the physiology
of its tissue? Describe in two or three sentences what you would do and what each answer would predict.`,
          modelAnswer: `Compare the worms' DNA and gene expression with untreated worms, and test whether the state can be reversed by a
physiological treatment that changes no genes. A genetic change would show up as a sequence difference, would be passed
on consistently, and could not be flipped by a brief drug; a physiological state would show no sequence change, could be
reset (for example by a drug that hyperpolarises the tissue), and might be read out probabilistically. Durant and
colleagues found no difference in histology, key genes or neoblasts, a difference in voltage pattern, and reversal by a
hyperpolarising drug.`,
          rubric: [
            'Proposes checking genes or DNA against untreated worms',
            'Proposes reversing the state with a non-genetic (drug or physiological) treatment',
            'States what a genetic versus a physiological explanation would each predict',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Whitehead Institute, "New tools for an old can of worms"',
      url: 'https://wi.mit.edu/news/new-tools-old-can-worms',
      detail: 'Morgan: a planarian slice as small as 1/279th of the animal can become a complete adult; Morgan later turned to fruit-fly genetics; new tissues are made by neoblasts.',
    },
    {
      title: 'Wikipedia, "Planarian"',
      url: 'https://en.wikipedia.org/wiki/Planarian',
      detail: 'Pieces as small as 1/279th regenerate; neoblasts 20% or more of adult cells, pluripotent; functional regenerated tissue 7-10 days after amputation.',
    },
    {
      title: 'Werner (2016), "Growth and Scaling during Development and Regeneration" (PhD thesis, TU Dresden), arXiv:1608.06918',
      url: 'https://arxiv.org/pdf/1608.06918',
      detail: 'Planarians 0.5 mm to 2 cm; tail-tip fragments of about 10⁴ cells regenerate; neoblasts estimated at 25-35% of cells; normal shape recovered within 1-2 weeks.',
    },
    {
      title: 'Pellettieri (2018), "Regenerative tissue remodeling in planarians: the mysteries of morphallaxis", Seminars in Cell & Developmental Biology',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6195476',
      detail: 'Morgan showed fragments less than 1/100th of the animal form complete new worms; regeneration in a little over a week; remodelling of old tissue.',
    },
    {
      title: 'Wagner, Wang & Reddien (2011), "Clonogenic neoblasts are pluripotent adult stem cells that underlie planarian regeneration", Science 332:811',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3338249/',
      detail: 'Single transplanted cNeoblasts restored regeneration in lethally irradiated hosts: 7 of 130 recipients lived past seven weeks; unrescued hosts died after about six weeks; colonies of 3-10 cells after one week, hundreds by 14-18 days; rescued animals fed again by eight weeks and carried the donor genotype.',
    },
    {
      title: 'Oviedo et al. (2010), "Long-range neural and gap junction protein-mediated cues control polarity during planarian regeneration", Dev. Biol. 339:188',
      url: 'https://doi.org/10.1016/j.ydbio.2009.12.012',
      detail: 'Neural signals and three innexins determine axial polarity; modulating them induces ectopic anterior blastemas whose new brains persist through further regeneration.',
    },
    {
      title: 'Beane, Morokuma, Lemire & Levin (2013), "Bioelectric signaling regulates head and organ size during planarian regeneration", Development 140:313',
      url: 'https://doi.org/10.1242/dev.086900',
      detail: 'RNAi of the H⁺,K⁺-ATPase hyperpolarises; normal blastema size but tiny heads and oversized pharynges, from lack of the apoptosis that adjusts organ size.',
    },
    {
      title: 'Durant et al. (2017), "Long-term, stochastic editing of regenerative anatomy via targeting endogenous bioelectric gradients", Biophysical Journal 112:2231',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5443973/',
      detail: 'D. japonica; 127 µM octanol (8-OH) after amputation; about 25% double-headed, 72% normal-looking, 3% eyeless; recut cryptic worms in water give 23% double-headed, same ratio on further cuts; no difference in histology, polarity genes or neoblasts; stored in resting-potential patterns; SCH-28080 reset 34% of double-headed worms, stable for at least four rounds of recutting.',
    },
    {
      title: 'Emmons-Bell et al. (2015), "Gap junctional blockade stochastically induces different species-specific head anatomies in genetically wild-type Girardia dorotocephala flatworms", Int. J. Mol. Sci. 16:27865',
      url: 'https://doi.org/10.3390/ijms161126065',
      detail: 'Octanol gives heads shaped like other species; animals remodel back to their own head shape within several weeks.',
    },
    {
      title: 'Wikipedia, "Axolotl"',
      url: 'https://en.wikipedia.org/wiki/Axolotl',
      detail: 'Limbs and tail regrow over months; parts of eye, heart and brain; blastema forms over the next few days under the wound epidermis; nerve signalling required; no scarring.',
    },
    {
      title: 'Kragl et al. (2009), "Cells keep a memory of their tissue origin during axolotl limb regeneration", Nature 460:60',
      url: 'https://doi.org/10.1038/nature08152',
      detail: 'GFP tracking: each tissue produces progenitors of restricted potential; cartilage-derived blastema cells carry positional identity, Schwann-derived cells do not; no complete dedifferentiation to pluripotency.',
    },
    {
      title: 'Tanaka & Reddien (2011), "The cellular basis for animal regeneration", Developmental Cell 21:172',
      url: 'https://doi.org/10.1016/j.devcel.2011.06.016',
      detail: 'Planarians regenerate with pluripotent stem cells; several vertebrates use lineage-restricted progenitors.',
    },
    {
      title: 'Tseng, Beane, Lemire, Masi & Levin (2010), "Induction of vertebrate regeneration by a transient sodium current", J. Neurosci. 30:13192',
      url: 'https://doi.org/10.1523/jneurosci.3315-10.2010',
      detail: 'Early sodium influx required for Xenopus tail regeneration; a transient induced sodium current restores regeneration in the refractory state.',
    },
    {
      title: 'Poss, Wilson & Keating (2002), "Heart regeneration in zebrafish", Science 298:2188',
      url: 'https://doi.org/10.1126/science.1077857',
      detail: 'Full regeneration within 2 months of 20% ventricular resection, by cardiomyocyte proliferation.',
    },
    {
      title: 'Wikipedia, "Regeneration (biology)"',
      url: 'https://en.wikipedia.org/wiki/Regeneration_(biology)',
      detail: 'Mammals: fingertip regeneration distal to the nail bed, especially in children; liver restores mass but not shape; deer antlers regrow yearly; spiny mice; only about 1% of myocytes near an infarct proliferate; heart muscle cells nearly all terminally differentiated.',
    },
    {
      title: 'Wikipedia, "Liver regeneration"',
      url: 'https://en.wikipedia.org/wiki/Liver_regeneration',
      detail: 'Only 10% of the original mass is needed to regenerate to full size; up to half the mass in 30 days in healthy patients.',
    },
    {
      title: 'Seifert et al. (2012), "Skin shedding and tissue regeneration in African spiny mice (Acomys)", Nature 489:561',
      url: 'https://doi.org/10.1038/nature11499',
      detail: 'Skin autotomy; complete regeneration of ear holes with hair follicles, sebaceous glands, dermis and cartilage, through a blastema-like structure.',
    },
    {
      title: 'Bergmann et al. (2015), "Dynamics of cell generation and turnover in the human heart", Cell 161:1566',
      url: 'https://doi.org/10.1016/j.cell.2015.05.026',
      detail: 'Adult cardiomyocyte exchange below 1% per year.',
    },
  ],
  // The Levin TED talk belongs to the bioelectric and xenobot topics; this page has the planarian footage.
  media: ['planarian-regeneration-hhmi'],
}
