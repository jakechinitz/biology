import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Early Drosophila nuclear cycles, about 8 min each (BioNumbers BNID 108577). */
const FLY_CYCLE_MIN = 8
/** Human cleavage divisions take 12-24 h each (Wikipedia, "Human embryonic development"). */
const HUMAN_DIVISION_H = [12, 18, 24]

/** Tissues and the germ layer they come from (Wikipedia, "Gastrulation"). */
const TISSUES = [
  { tissue: 'the outer layer of the skin (epidermis)', layer: 0 },
  { tissue: 'the brain and spinal cord', layer: 0 },
  { tissue: 'the neural crest, migrating cells that build much of the face', layer: 0 },
  { tissue: 'skeletal muscle', layer: 1 },
  { tissue: 'bone', layer: 1 },
  { tissue: 'the heart', layer: 1 },
  { tissue: 'blood and blood vessels', layer: 1 },
  { tissue: 'the lining of the gut', layer: 2 },
  { tissue: 'the lining of the lungs and airways', layer: 2 },
  { tissue: 'the liver', layer: 2 },
  { tissue: 'the pancreas', layer: 2 },
]
const LAYERS = ['Ectoderm (outer layer)', 'Mesoderm (middle layer)', 'Endoderm (inner layer)']

/** Mutant phenotypes of the segmentation gene classes (Wikipedia gap, pair-rule and segment polarity gene pages). */
const CLASSES = [
  { name: 'A gap gene', phenotype: 'a whole block of several neighbouring segments is missing' },
  { name: 'A pair-rule gene', phenotype: 'every other segment is missing, so the larva has half the usual number of segment bands' },
  { name: 'A segment polarity gene', phenotype: 'every segment loses part of itself, and the remaining part is duplicated as a mirror image' },
  { name: 'A maternal gene such as bicoid', phenotype: 'the front of the larva (head and thorax) fails, and the defect depends on the mother\'s genes, not the embryo\'s' },
]

export const development: Topic = {
  id: 'l6-development',
  level: 6,
  unit: 'patterns',
  title: 'From egg to body plan',
  summary:
    'One cell becomes a patterned body: cleavage, gastrulation into three germ layers, axes, and in the fly a four-tier cascade of transcription factors that turns smooth gradients into fourteen sharp segments.',
  prereqs: ['l6-morphogens', 'l4-cell-fate'],
  minutes: 25,
  why: `An embryo is the clearest case of cells building something none of them could build alone. Every cell carries the
same genome, yet within a day (a fly) or eight weeks (a human) they have laid out a head, a gut, a back and a belly. The
fly showed how: a cascade of transcription factors reads gradients with thresholds and sharpens them by mutual repression,
coarse to fine. The same logic returns in Hox genes, stem cells, organoids and regeneration.`,
  body: [
    {
      kind: 'media',
      id: 'zebrafish-digital-embryo-tracking-embl',
      caption:
        'Real light-sheet microscopy: every cell of a zebrafish embryo tracked in 3D through about its first 24 hours, shown in 51 seconds. Watch a cap of cells on top of the yolk spread down over it, then gather into a body with a head and a tail.',
    },
    {
      kind: 'text',
      md: `**One cell to a body.** A zebrafish egg is transparent, so its development can be filmed directly. It has divided
into two cells by 45 minutes after fertilisation and into thousands of small cells by about 3 hours. By 8 hours those
cells are spreading down the sides of the yolk; by 16 hours a head and tail are forming; by 24 hours the tail has lifted
free; and within 36 hours the beginnings of every major organ are present.

No cell holds a drawing of the fish. Each one divides, moves and switches genes on according to the signals it receives
from its neighbours, the collective behaviour this level is about. This topic follows the stages every animal embryo goes
through, then looks inside the one embryo whose genetic logic is understood in most detail, the fruit fly's.`,
    },
    {
      kind: 'text',
      md: `**Stage 1: cleavage.** The fertilised egg (a single cell, the *zygote*) divides again and again without growing,
so the same volume is cut into ever smaller cells. The pace varies enormously:

| | One cleavage division | Landmarks |
|---|---|---|
| Fruit fly | about 8 minutes in the fastest early rounds, nine to twelve averaged over the first thirteen | about 13 rounds of division make roughly 6,000 nuclei; the larva hatches about 24 hours after fertilisation |
| Zebrafish | well under an hour | thousands of cells by about 3 hours; organ precursors by 36 hours |
| Human | 12-24 hours | a ball of about 16 cells (the *morula*) after a few days; the embryonic period ends at 8 weeks |

The fly is a special case. Its early nuclei divide without building cell membranes between them, so for its first
few hours the embryo is one giant cell with thousands of nuclei sharing a cytoplasm (a *syncytium*). Only after about 13
rounds does a membrane form around each nucleus. That is why a transcription factor such as Bicoid, made at one end
(previous topic), can spread directly from nucleus to nucleus.`,
    },
    {
      kind: 'check',
      prompt: `Imagine an egg dividing repeatedly while its total volume stays fixed. After each cell divides once, what
happens to the average volume of a cell? What else would you have to measure to establish growth?`,
      explanation: `Twice as many cells share the same volume, so the average halves. Count cells to follow division and
measure the whole embryo to follow growth in size. During cleavage those measurements can tell very
different stories.`,
    },
    {
      kind: 'text',
      md: `**Stage 2: gastrulation.** Next, sheets of cells move inside the embryo and fold it into layers. This
rearrangement, **gastrulation**, makes the three **germ layers** from which every tissue descends:

| Germ layer | Position | Becomes |
|---|---|---|
| **Ectoderm** | outer | epidermis of the skin, the brain and spinal cord, the neural crest (cells that migrate through the embryo) |
| **Mesoderm** | middle | muscle, bone and cartilage, heart, blood and blood vessels, the inner layer of skin |
| **Endoderm** | inner | lining of the gut and airways, liver, pancreas |

In humans the first sign is the *primitive streak*, a groove on the embryo that appears around day 14; gastrulation runs
through the third week. Several countries limit research on human embryos to the first 14 days for this reason. The
embryologist Lewis Wolpert put the stage's importance this way: it is not birth, marriage or death, but gastrulation,
that is the most important time in your life.`,
    },
    {
      kind: 'text',
      md: `**Stage 3: axes.** A body needs a head-to-tail axis (anterior-posterior), a back-to-belly axis (dorsal-ventral)
and a left and a right. A round egg has none of these, so symmetry must be broken somewhere.

The fly's mother does it in advance. She places messenger RNA (mRNA, a gene's working copy) for **bicoid** at the
front of the egg and for **nanos** at the back, so the head-tail axis exists before fertilisation. Mammalian embryos rely
far less on a map from the mother; their axes emerge from signals passed among the embryo's own cells around the time of
implantation, and a small ball of mouse embryonic stem cells can break its symmetry on its own (the organoids topic).`,
    },
    {
      kind: 'text',
      md: `**The fly's segmentation cascade.** Around 1980 Christiane Nüsslein-Volhard and Eric Wieschaus did something
ambitious: they mutated fly genes at random, roughly half the genome, and examined the dead embryos for defects in the
pattern of the larva's **segments**, the repeating units along an insect's body (on a larva each carries a band of tiny
bristles, so missing or doubled segments are easy to count). They found 15 genes whose mutation altered that pattern, probably most such genes
in the fly. The mutants fell into groups that worked at three scales: the whole egg, a unit two segments long, and the
single segment. They shared the 1995 Nobel Prize in Physiology or Medicine with Edward Lewis (next topic).

Put together, these genes form a cascade of four tiers, each made of transcription factors (Level 4) reading the tier
above:

| Tier | Examples | Pattern in the embryo | What a mutant lacks |
|---|---|---|---|
| Maternal | *bicoid*, *nanos* | smooth gradients across the whole egg | the front or back of the body |
| Gap | *hunchback*, *Krüppel*, *knirps*, *giant* | a few broad blocks | a block of neighbouring segments (a "gap") |
| Pair-rule | *even-skipped*, *fushi tarazu*, *hairy* | 7 stripes, one every two segments | every other segment |
| Segment polarity | *engrailed*, *hedgehog*, *wingless* | 14 stripes, one per segment | part of each segment, replaced by a mirror image |

The result is 14 repeating units (strictly *parasegments*, slightly offset from the final segments). Hox genes, the next
topic, then give each one its identity: this one grows legs, that one wings.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Development runs **coarse to fine**. Each tier reads the concentrations of the tier above with thresholds (the
French flag of the morphogens topic), and genes in the same tier repress each other, which sharpens soft gradients into
crisp boundaries (bistability, Level 4). Fourteen stripes come from a gradient a fifth of the embryo long, without any cell
ever "seeing" the whole pattern.`,
    },
    {
      kind: 'text',
      md: `**How one stripe is drawn.** The second of the seven *even-skipped* stripes is controlled by a 480-base-pair
stretch of DNA next to the gene, an *enhancer*. Small, Blair and Levine (1992) showed that this piece is necessary and
sufficient to make a stripe in the right place, and that four transcription factors bind it:

- **Bicoid** and **Hunchback**, both high at the front, switch it on, working cooperatively;
- **Giant**, made in a band further forward, switches it off and sets the stripe's front edge;
- **Krüppel**, made in the middle of the embryo, switches it off and sets the back edge.

So the stripe appears where "Bicoid AND Hunchback AND NOT Giant AND NOT Krüppel" is true: a logic gate of the kind in
Level 4's input functions, evaluated by every nucleus at once. Other stripes are drawn by other combinations.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The fly is the best-understood embryo, not a typical one. Because its early nuclei share one cytoplasm,
transcription factors can act as morphogens directly; in most embryos signals must cross membranes and work through
receptors. And most vertebrates do not make all their segments at once: their **somites** (blocks of tissue that become
vertebrae, muscle and dermis) bud off one at a time from the tail end, one every 30 minutes in zebrafish and 90 minutes in
chicks, set by an oscillating gene circuit (Level 4's oscillators). Humans make 37 pairs; snakes make several hundred.`,
    },
    {
      kind: 'text',
      md: `**Where this leads.** Hox genes (next) turn positions into identities. Stem cells and organoids show that cells
keep some of this self-organising ability for life, and regeneration shows some animals can rerun it as adults.`,
    },
  ],
  worked: {
    problem: `A fly embryo starts as one nucleus. (a) If 13 rounds of division were all synchronous and complete, how many
nuclei would there be? (b) At 8 minutes per round, how long would 13 rounds take? (c) A human cleavage division takes
12-24 hours; how long does a human embryo take to reach about 16 cells, and how many times slower is one human division
than one early fly division?`,
    steps: [
      '(a) Each round doubles the count: $2^{13} = 8{,}192$. The measured estimate is about 6,000, so treat $2^{13}$ as an upper bound.',
      '(b) $13 \\times 8 = 104$ minutes, under two hours. In reality the later rounds are slower, so the 13 rounds take a few hours; after them, as patterning genes switch on, cycles stretch to over 3 hours.',
      '(c) 16 cells is $2^4$, four divisions: $4 \\times 12 = 48$ to $4 \\times 24 = 96$ hours, about 2 to 4 days.',
      'Ratio of division times: $12\\ \\text{h} = 720$ min, and $720 / 8 = 90$; at 24 h it is 180. One human cleavage takes 90 to 180 times as long as an early fly cycle.',
    ],
    answer: `About 8,000 nuclei at most (6,000 measured) in under two hours of fast cycles for the fly, against 2-4 days to
reach 16 cells for a human. The fly packs its early development into a race against the clock; mammals take their time
and pattern a much smaller number of cells first.`,
  },
  problems: [
    {
      id: 'nuclei-count',
      make(rng) {
        const n = rng.int(6, 14)
        const count = 2 ** n
        return {
          kind: 'numeric',
          prompt: `A fly embryo starts with one nucleus, and every nucleus divides once per round. How many nuclei are there
after ${n} complete rounds?`,
          answer: count,
          unit: 'nuclei',
          tolerance: 0.001,
          hint: `Write down the count after each of the first three rounds. Each nucleus from the last round contributes two.`,
          solution: `Each round doubles the number: $2^{${n}} = ${count.toLocaleString('en-US')}$.`,
        }
      },
    },
    {
      id: 'time-to-cells',
      make(rng) {
        const hours = rng.pick(HUMAN_DIVISION_H)
        const cells = rng.pick([4, 8, 16, 32])
        const divisions = Math.log2(cells)
        const days = (divisions * hours) / 24
        return {
          kind: 'numeric',
          prompt: `A human cleavage division takes about ${hours} hours. Starting from the one-cell zygote, how many days
does it take to reach ${cells} cells, assuming every cell divides each round?`,
          answer: days,
          unit: 'days',
          solution: `${cells} cells is $2^{${divisions}}$, so ${divisions} divisions: ${divisions} × ${hours} h = ${divisions * hours} h = ${num(days)} days.`,
        }
      },
    },
    {
      id: 'fly-vs-human',
      make(rng) {
        const hours = rng.pick(HUMAN_DIVISION_H)
        const ratio = (hours * 60) / FLY_CYCLE_MIN
        return {
          kind: 'numeric',
          prompt: `An early fly nuclear division takes about ${FLY_CYCLE_MIN} minutes; a human cleavage division takes about ${hours} hours.
How many times longer is the human division?`,
          answer: ratio,
          unit: '×',
          solution: `${hours} h = ${hours * 60} min, and ${hours * 60} / ${FLY_CYCLE_MIN} = ${fmt(ratio)}.`,
        }
      },
    },
    {
      id: 'germ-layer',
      make(rng) {
        const item = rng.pick(TISSUES)
        return {
          kind: 'choice',
          prompt: `Which germ layer does ${item.tissue} come from?`,
          options: LAYERS,
          correct: item.layer,
          solution: `Ectoderm makes the skin's surface and the nervous system (including the neural crest); mesoderm makes muscle, bone, heart and blood; endoderm makes the linings of the gut and airways and the organs that bud from the gut, such as liver and pancreas. So ${item.tissue}: ${LAYERS[item.layer].toLowerCase()}.`,
        }
      },
    },
    {
      id: 'mutant-class',
      make(rng) {
        const index = rng.int(0, CLASSES.length - 1)
        const target = CLASSES[index]
        return {
          kind: 'choice',
          prompt: `A fly larva from a mutant line has this defect: ${target.phenotype}. Which kind of gene is most likely mutated?`,
          options: CLASSES.map((c) => c.name),
          correct: index,
          solution: `Gap genes act in broad blocks, pair-rule genes in 7 stripes one every two segments, segment polarity genes in 14 stripes one per segment, and maternal genes such as bicoid are made by the mother and laid in the egg. ${target.name} fits: ${target.phenotype}.`,
        }
      },
    },
    {
      id: 'cascade-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the tiers of the fly\'s body-patterning cascade in the order they act, from first to last.',
          items: [
            'Maternal gradients (bicoid at the front, nanos at the back)',
            'Gap genes in a few broad blocks',
            'Pair-rule genes in 7 stripes',
            'Segment polarity genes in 14 stripes',
            'Hox genes giving each segment its identity',
          ],
          solution: 'Coarse to fine: the mother\'s gradients are read by gap genes, gap genes by pair-rule genes, pair-rule genes by segment polarity genes. Hox genes, read from the gap and pair-rule pattern, then say which segment is which.',
        }
      },
    },
    {
      id: 'stripe-logic',
      make(rng) {
        const cases = [
          {
            prompt: 'Krüppel, which represses the stripe from behind, is removed',
            options: [
              'The stripe spreads further toward the back of the embryo.',
              'The stripe spreads further toward the front of the embryo.',
              'The stripe disappears, because Krüppel is needed to switch it on.',
              'Nothing changes, because the enhancer only reads Bicoid.',
            ],
          },
          {
            prompt: 'Giant, which represses the stripe from in front, is removed',
            options: [
              'The stripe spreads further toward the front of the embryo.',
              'The stripe spreads further toward the back of the embryo.',
              'The stripe disappears, because Giant is needed to switch it on.',
              'Nothing changes, because the enhancer only reads Bicoid.',
            ],
          },
          {
            prompt: 'a binding site for Bicoid in the enhancer is destroyed',
            options: [
              'The stripe becomes much weaker or vanishes, because Bicoid and Hunchback activate it together.',
              'The stripe spreads to cover the whole embryo, because Bicoid was holding it back.',
              'The stripe moves to the back of the embryo, where Bicoid is low.',
              'Nothing changes, because Krüppel can activate the stripe instead.',
            ],
          },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: `The *even-skipped* stripe 2 enhancer is switched on by Bicoid and Hunchback and switched off by Giant (in front of the stripe) and Krüppel (behind it). What happens if ${c.prompt}?`,
          options: c.options,
          correct: 0,
          solution: 'The stripe is where the activators are present and both repressors absent. Removing a repressor lets the stripe extend into that repressor\'s territory; weakening activation (Bicoid and Hunchback act cooperatively, so losing one site is costly) weakens the stripe.',
        }
      },
    },
    {
      id: 'cascade-why',
      make() {
        return {
          kind: 'explain',
          prompt: `The Bicoid gradient falls smoothly over the whole embryo, yet the larva ends up with 14 sharp, evenly spaced
segments. In two or three sentences, explain how a cascade of tiers achieves this when a single gradient could not.`,
          modelAnswer: `A single smooth gradient can only set a few reliable thresholds, because neighbouring positions differ by
little in concentration. The cascade divides the job: gap genes read the maternal gradients to make a few broad blocks,
pair-rule genes read combinations of gap proteins (activators and repressors at each enhancer) to make 7 stripes, and
segment polarity genes refine those to 14. Mutual repression between genes in a tier sharpens each boundary, so
precision is rebuilt at every step instead of being demanded from the first gradient.`,
          rubric: [
            'Says one gradient can define only a few positions reliably',
            'Describes each tier reading combinations of the tier above to make finer patterns',
            'Mentions sharpening by repression or thresholds at each step',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Zebrafish" (embryonic development)',
      url: 'https://en.wikipedia.org/wiki/Zebrafish',
      detail: 'Transparent eggs; two cells at 0.75 h; thousands of cells by 3.25 h; cells migrate over the yolk by 8 h; head and tail forming at 16 h; tail separates at 24 h; precursors to all major organs within 36 h.',
    },
    {
      title: 'BioNumbers BNID 108577 and 108578: early Drosophila cell cycle (from Morgan, The Cell Cycle, 2007, p. 7)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=108577',
      detail: 'Early embryo cycles about 8 min with no cytokinesis (a syncytium); membranes form only after about 13 rounds of nuclear division (BNID 108578).',
    },
    {
      title: 'BioNumbers BNID 101971: duration of embryonic cell division in Drosophila (Shermoen & O\'Farrell 1991)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101971',
      detail: 'Cycle times change from as short as 8 min to more than 180 min while pattern-formation genes are expressed.',
    },
    {
      title: 'Wikipedia, "Drosophila embryogenesis"',
      url: 'https://en.wikipedia.org/wiki/Drosophila_embryogenesis',
      detail: 'Thirteen mitotic divisions give an estimated 6,000 nuclei; larva hatches about 24 h after fertilisation; 14 parasegments; pair-rule genes in seven bands; gap, segment polarity and maternal genes (bicoid, nanos).',
    },
    {
      title: 'Wikipedia, "Human embryonic development"',
      url: 'https://en.wikipedia.org/wiki/Human_embryonic_development',
      detail: 'Embryonic period covers the first eight weeks; each cleavage division takes 12-24 h; morula at about sixteen cells; gastrulation around day 17 (week 3).',
    },
    {
      title: 'Wikipedia, "Gastrulation"',
      url: 'https://en.wikipedia.org/wiki/Gastrulation',
      detail: 'Three germ layers and their derivatives; primitive streak forms 14 days after fertilisation; 14-day rule; Wolpert quotation.',
    },
    {
      title: 'Nüsslein-Volhard & Wieschaus (1980), "Mutations affecting segment number and polarity in Drosophila", Nature 287:795 (abstract via Princeton)',
      url: 'https://collaborate.princeton.edu/en/publications/mutations-affecting-segment-number-and-polarity-in-drosophila/',
      detail: '15 loci that alter the segmental pattern when mutated, probably the majority of such genes; three levels of spatial organisation (egg, two-segment repeat, segment).',
    },
    {
      title: 'NobelPrize.org, press release for the 1995 Nobel Prize in Physiology or Medicine',
      url: 'https://www.nobelprize.org/prizes/medicine/1995/press-release/',
      detail: 'Lewis, Nüsslein-Volhard and Wieschaus; mutated approximately half the Drosophila genes at random; 15 genes; gap, pair-rule and segment polarity classes.',
    },
    {
      title: 'Wikipedia, "Gap gene", "Pair-rule gene" and "Segment polarity gene"',
      url: 'https://en.wikipedia.org/wiki/Gap_gene',
      detail: 'Gap mutants lose contiguous segments; gap genes encode transcription factors and repress each other; pair-rule mutants lose alternate segments (even-skipped: half the denticle bands); segment polarity mutants delete half of each segment and duplicate the rest as a mirror image; engrailed in the posterior of every segment.',
    },
    {
      title: 'Small, Blair & Levine (1992), "Regulation of even-skipped stripe 2 in the Drosophila embryo", EMBO J 11:4047',
      url: 'https://doi.org/10.1002/j.1460-2075.1992.tb05498.x',
      detail: 'A 480 bp region is necessary and sufficient for stripe 2; bound by bicoid, hunchback, Krüppel and giant; activation by cooperative bcd and hb; giant sets the anterior border, Krüppel the posterior.',
    },
    {
      title: 'Wikipedia, "Somitogenesis"',
      url: 'https://en.wikipedia.org/wiki/Somitogenesis',
      detail: 'Somites bud off periodically from the presomitic mesoderm; clock period 30 min (zebrafish), 90 min (chick); somite numbers: humans 37, chicks 50, mice 65, snakes over 300.',
    },
    {
      title: 'van den Brink et al. (2014), "Symmetry breaking, germ layer specification and axial organisation in aggregates of mouse embryonic stem cells", Development 141:4231',
      url: 'https://doi.org/10.1242/dev.113001',
      detail: 'Aggregates of about 300 mouse ES cells break symmetry and organise axes on their own.',
    },
    {
      title: 'Beccari et al. (2018), "Multi-axial self-organization properties of mouse embryonic stem cells into gastruloids", Nature 562:272',
      url: 'https://doi.org/10.1038/s41586-018-0578-0',
      detail: 'The multiple body axes of the mammalian embryo emerge shortly after implantation, through gene regulatory networks.',
    },
    { title: 'Gilbert, Developmental Biology (6th ed., NCBI Bookshelf)', detail: 'General reference: early development of Drosophila; gastrulation; axis formation.' },
  ],
  media: ['isoview-drosophila-time-lapse', 'zebrafish-digital-embryo-embl'],
}
