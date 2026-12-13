import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Nicklas 1983: maximum force the spindle exerts on one anaphase chromosome, pN (7 × 10⁻⁵ dyn). */
const NICKLAS_MAX = 700
/** Nicklas 1983: force needed to move a chromosome at normal speed against viscous drag, pN (10⁻⁸ dyn). */
const NICKLAS_DRAG = 0.1

export const mitosisMechanics: Topic = {
  id: 'l5-mitosis-mechanics',
  level: 5,
  unit: 'cells-move',
  title: 'Pulling chromosomes apart: the spindle',
  summary:
    'A spindle of microtubules captures every chromosome, checks that each pair is pulled from opposite poles by sensing tension, and then drags the copies apart at about 1 µm per minute, with thousands of times more force than the drag requires.',
  prereqs: ['l5-dynein-cilia', 'l4-cell-cycle'],
  minutes: 24,
  why: `Every time one of your cells divides it must hand an exact copy of 46 chromosomes to each daughter, and a single
mistake can kill the cell or start it on the road to cancer. The machine that does this, the mitotic spindle, is built from
the filaments and motors of this level, and it solves an engineering problem cleverly: it detects wrong connections by
feeling for tension. It is also the target of some of the most widely used cancer drugs.`,
  body: [
    {
      kind: 'text',
      md: `**What you would see.** The clip below is real light-microscope footage of hamster cells (Chinese hamster ovary
cells, a standard lab line) dividing. The chromosomes, already copied, condense into short rods, line up across the middle,
then split and move to opposite ends; finally the cell pinches in two.`,
    },
    { kind: 'media', id: 'mitosis-cho-cell' },
    {
      kind: 'text',
      md: `**The parts.** By the time mitosis (division of the nucleus) begins, each chromosome has been copied into two
identical **sister chromatids**, held together along their length by ring-shaped proteins called **cohesin**. The machine that
separates them is the **spindle**: a football-shaped array of microtubules growing out from two **poles**, each organised
around a centrosome (a small structure that anchors and nucleates microtubules). Microtubules come in three kinds:

- **kinetochore microtubules**, which end on a chromosome;
- **interpolar microtubules**, which overlap with ones from the other pole in the middle;
- **astral microtubules**, which reach out to the cell's outer layer and help position the spindle (dynein, anchored there,
  pulls on them).

Each sister chromatid carries a **kinetochore**, a protein assembly of more than a hundred kinds of protein built on the
chromosome's constricted region, the centromere. The kinetochore grips the ends of microtubules: in mammals some 15-35
microtubules per kinetochore, in budding yeast exactly one.`,
    },
    {
      kind: 'text',
      md: `**Search and capture.** Microtubules grow and suddenly shrink (dynamic instability, *Growing and shrinking*), so the
spindle keeps throwing out probes in all directions. When one happens to hit a kinetochore, it is captured. The goal is
**bi-orientation**: the two sister kinetochores attached to opposite poles. Wrong attachments are common at first, for
example both sisters attached to the same pole.`,
    },
    {
      kind: 'text',
      md: `**Error correction by tension.** How can a cell tell right from wrong? When sisters face opposite poles, the poles pull
them apart against the cohesin holding them together, and the connection comes under **tension**. A wrong attachment, with
both pulled the same way, is slack.

Bruce Nicklas and his colleague Koch showed in 1969 that tension itself is the signal. In grasshopper sperm-forming cells (dividing by
meiosis, where chromosomes move as pairs) they found pairs attached to only one pole. Left alone, such a pair reoriented within **16 minutes** on average. They then pulled on it with a
glass microneedle to supply the missing tension. Pairs held under tension **never** reoriented: eight of them accumulated
**more than 5 hours** under tension without letting go. Tension stabilises an attachment; its absence lets it be released
and tried again. Today the enzyme **Aurora B**, a kinase (an enzyme that adds phosphate groups), is known to destabilise
incorrect attachments, favouring bi-oriented ones.`,
    },
    {
      kind: 'check',
      prompt: `Two sister chromosomes both attach to the same pole. Why is counting attached sisters a poor way to check
that each daughter will get a copy?`,
      explanation: `The count can be perfect while the geometry is wrong. Pulls from opposite poles stretch the link between
sisters. Pulls towards the same pole usually leave it slack, making those attachments easier to release.`,
    },
    {
      kind: 'text',
      md: `**The checkpoint waits for the last one.** Anaphase (the separation) must not start until every chromosome is
attached. The **spindle assembly checkpoint** enforces this: a single unattached kinetochore can hold the whole cell in
mitosis. Rieder and colleagues filmed PtK1 cells (a kidney cell line from the rat kangaroo, a small marsupial): anaphase began on
average **23 minutes** after the last chromosome became bi-oriented, and getting that last one attached could take up to
3 hours. When they destroyed the unattached kinetochore of the last stray chromosome with a laser, the cell went into
anaphase about **20 minutes** later, leaving that chromosome behind. The "wait" signal comes from the unattached kinetochore
itself.`,
    },
    {
      kind: 'text',
      md: `**Anaphase.** When the checkpoint is satisfied, an enzyme called **separase** cuts the cohesin, and the sisters move apart
in two ways:

- **Anaphase A**: chromosomes move to the poles as their kinetochore microtubules **shorten**. The kinetochore holds on to the
  shrinking end, so the falling-apart microtubule drags the chromosome with it. Speed: usually about **1 µm per minute**
  (about 16 nm/s), up to about five times faster in some cells.
- **Anaphase B**: the poles themselves move apart, driven by motors sliding the overlapping interpolar microtubules and by
  dynein pulling on astral ones.

How strong is a shrinking microtubule? In a test tube a single depolymerising microtubule coupled to a ring of kinetochore
protein has pulled with an average of 9 pN and up to **30 pN**, several times a kinesin's stall force.`,
    },
    {
      kind: 'text',
      md: `**A huge reserve of force.** In 1983 Nicklas pressed a calibrated glass needle against moving anaphase chromosomes in
grasshopper cells and increased the load until they stopped: about $7 \\times 10^{-5}$ dyn (a dyne is $10^{-5}$ N), or
**700 pN** per chromosome.
He also calculated how much force is needed just to drag a chromosome through the viscous cytoplasm at normal speed: about
$10^{-8}$ dyn, or **0.1 pN**. The spindle can pull some 7000 times harder than it needs to (his abstract rounds this to
"nearly 10,000"). With about 15 of the kinetochore's microtubules reaching the pole, that is roughly 40-50 pN per
microtubule.

So chromosome speed is not set by force. It is set by how fast the microtubules come apart, like a governor on an engine,
and the spare force guarantees that a tangled chromosome still arrives.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The force numbers disagree. A later optical-trap study in crane-fly sperm-forming cells found that only 6-10 pN per
kinetochore stopped anaphase A, about a hundred times less than Nicklas's 700 pN. The laser may have damaged the cells, and
the reviewers who compared the two favour Nicklas's value, but methods, cell types and what exactly was stalled differ, and
the true maximum force in living cells is still debated. Both agree that the force needed against drag alone (0.1 pN) is tiny.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Kinetochore microtubules: **15-35** in mammals, **1** in budding yeast. Anaphase A about **1 µm/min**. Drag on a moving
chromosome about **0.1 pN**; maximum spindle force measured by needle about **700 pN**. Checkpoint delay after the last
chromosome bi-orients about **20 minutes**.`,
    },
    {
      kind: 'text',
      md: `**Cutting the cell in two.** Once the chromosomes have separated, a ring of actin and myosin II forms under the
membrane around the cell's equator and contracts, like a purse string, pinching the cell into two (cytokinesis). In the
one-cell embryo of the worm *C. elegans* (a millimetre-long roundworm that is a standard laboratory animal), about 15 µm in radius, the ring closes in about **200 seconds**, keeping a nearly
constant rate even as it shrinks because myosin piles up in it.`,
    },
    {
      kind: 'text',
      md: `**Drugs that jam the spindle.** Because cancer cells divide often, poisons of the spindle are cancer drugs.
**Paclitaxel** (taxol), first purified from the bark of the Pacific yew tree, binds tubulin and **stabilises** microtubules.
That can arrest mitosis, but a cell can also finish dividing and get the division wrong. In a study of breast cancer,
Zasadil and colleagues saw spindles with extra poles. Imagine pulling the two copies of each chromosome towards
three destinations. Daughter cells can inherit the wrong number of copies and die.

Paclitaxel was approved in the US at the end of 1992 and is used against ovarian, breast, lung and pancreatic cancers
among others. Vincristine and colchicine can disrupt the spindle from the other direction by blocking assembly.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The spindle **searches** with dynamic microtubules, **checks** attachments by tension (wrong ones are slack and get
released), **waits** until no kinetochore is unattached, and then **pulls** with shrinking microtubules at a speed set by
depolymerisation, not by force.`,
    },
    { kind: 'media', id: 'mitosis-3d-garvan' },
  ],
  worked: {
    problem: `Nicklas measured a maximum spindle force of about ${NICKLAS_MAX} pN on one anaphase chromosome, and calculated a drag of about
${NICKLAS_DRAG} pN at normal speed. (a) How large is the reserve? (b) If about 15 kinetochore microtubules reach the pole, what force does
each carry at maximum? (c) At 1 µm per minute, how long does a chromosome take to travel 8 µm to its pole?`,
    steps: [
      `Reserve: $${NICKLAS_MAX} / ${NICKLAS_DRAG} = ${fmt(NICKLAS_MAX / NICKLAS_DRAG)}$.`,
      `Per microtubule: $${NICKLAS_MAX} / 15 \\approx ${fmt(NICKLAS_MAX / 15)}$ pN, consistent with a single shrinking microtubule pulling tens of pN.`,
      'Travel time: $8\\ \\text{µm} / 1\\ \\text{µm per min} = 8$ min.',
    ],
    answer: `The spindle can pull about 7000 times harder than viscosity requires, roughly 47 pN per microtubule, yet the chromosome
still takes about 8 minutes to reach its pole: the speed is limited by how fast microtubules disassemble, not by force.`,
  },
  problems: [
    {
      id: 'anaphase-time',
      make(rng) {
        const speed = rng.pick([0.5, 1, 2, 4])
        const dist = rng.pick([5, 8, 10, 15])
        const t = dist / speed
        return {
          kind: 'numeric',
          prompt: `In anaphase A a chromosome moves toward its pole at ${speed} µm per minute. How many minutes does it take to travel ${dist} µm?`,
          answer: t,
          unit: 'min',
          solution: `$${dist} / ${speed} =$ ${num(t)} min.`,
        }
      },
    },
    {
      id: 'speed-nm-per-s',
      make(rng) {
        const perMin = rng.pick([0.5, 1, 2, 5])
        const nmPerS = (perMin * 1000) / 60
        return {
          kind: 'numeric',
          prompt: `A chromosome moves at ${perMin} µm per minute. What is that in nanometres per second?`,
          answer: nmPerS,
          unit: 'nm/s',
          solution: `$${perMin} \\times 1000 / 60 \\approx$ ${num(nmPerS)} nm/s.`,
        }
      },
    },
    {
      id: 'force-reserve',
      make(rng) {
        const max = rng.pick([7, 70, 700])
        const drag = rng.pick([0.05, 0.1, 0.2])
        const ratio = max / drag
        return {
          kind: 'numeric',
          prompt: `A spindle can exert at most ${max} pN on a chromosome, which needs only ${drag} pN to move through the cytoplasm at its
normal speed. By what factor does the available force exceed the force needed?`,
          answer: ratio,
          unit: '×',
          hint: `A factor tells you how many copies of the required force would fit inside the maximum.`,
          solution: `$${max} / ${drag} =$ ${num(ratio)}.${max === 7 ? ' Even the low optical-trap estimates leave a large reserve.' : ''}`,
        }
      },
    },
    {
      id: 'force-per-mt',
      make(rng) {
        const total = rng.pick([300, 500, 700])
        const n = rng.pick([10, 15, 20, 25])
        const each = total / n
        return {
          kind: 'numeric',
          prompt: `A kinetochore is pulled with ${total} pN through ${n} microtubules sharing the load equally. What force does each carry, in pN?`,
          answer: each,
          unit: 'pN',
          solution: `$${total} / ${n} \\approx$ ${num(each)} pN per microtubule.`,
        }
      },
    },
    {
      id: 'drag-force',
      make(rng) {
        const radius = rng.pick([1, 2, 3])
        const viscosity = rng.pick([0.1, 1, 10])
        const v = rng.pick([0.5, 1, 2])
        const F = 6 * Math.PI * viscosity * radius * 1e-6 * ((v * 1e-6) / 60) * 1e12
        return {
          kind: 'numeric',
          prompt: `Model a chromosome as a sphere of radius ${radius} µm moving at ${v} µm per minute through cytoplasm with an effective
viscosity of ${viscosity} Pa·s (much thicker than water's 0.001 Pa·s). Using Stokes drag $F = 6\\pi\\eta r v$, what force is needed,
in pN?`,
          answer: F,
          unit: 'pN',
          solution: `$v = ${v}$ µm/min $= ${fmt((v * 1e-6) / 60)}$ m/s. $F = 6\\pi \\times ${viscosity} \\times ${radius} \\times 10^{-6} \\times ${fmt((v * 1e-6) / 60)} = ${fmt(F * 1e-12)}$ N $=$ ${num(F)} pN.
Even in a very viscous medium, slow motion needs little force.`,
        }
      },
    },
    {
      id: 'tension-experiment',
      make() {
        return {
          kind: 'choice',
          prompt: 'Nicklas pulled with a microneedle on chromosome pairs that were attached to only one pole. What happened, and what did it show?',
          options: [
            'Pairs held under tension never reoriented, while untouched ones reoriented in about 16 minutes: tension stabilises attachments.',
            'The pairs detached immediately: any external force breaks kinetochore attachments.',
            'The pairs reoriented faster under tension: tension destabilises attachments so the cell can correct them.',
            'Nothing changed: attachment stability does not depend on force.',
          ],
          correct: 0,
          solution: 'Over 5 hours of accumulated tension produced no reorientation. Correct, bi-oriented attachments are under tension and are kept; slack ones are released.',
        }
      },
    },
    {
      id: 'checkpoint',
      make() {
        return {
          kind: 'choice',
          prompt: 'In a cell in mitosis, every chromosome is bi-oriented except one, which has a single unattached kinetochore. What happens?',
          options: [
            'Anaphase is held back: the unattached kinetochore produces a signal that keeps the checkpoint on.',
            'Anaphase starts at once, because 45 of 46 chromosomes is enough.',
            'The cell destroys the unattached chromosome and proceeds.',
            'Anaphase starts, but only the attached chromosomes separate.',
          ],
          correct: 0,
          solution: 'A single unattached kinetochore suffices to keep the spindle assembly checkpoint active; Rieder\'s laser experiments located the signal at that kinetochore.',
        }
      },
    },
    {
      id: 'taxol',
      make() {
        return {
          kind: 'choice',
          prompt: 'How can paclitaxel (taxol) disrupt chromosome separation?',
          options: [
            'It stabilises microtubules, interfering with the changes the spindle needs.',
            'It prevents tubulin from assembling into microtubules at all.',
            'It cuts cohesin early, so chromosomes separate before they are attached.',
            'It blocks the actin-myosin ring so the cell cannot pinch in two.',
          ],
          correct: 0,
          solution: 'Taxanes stabilise microtubules. A disrupted spindle may stall or it may send chromosomes to the wrong poles.',
        }
      },
    },
    {
      id: 'mitosis-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these events of mitosis in order.',
          items: [
            'Spindle microtubules search and capture kinetochores',
            'Wrong, tensionless attachments are released and retried',
            'The last kinetochore attaches and the checkpoint is satisfied',
            'Separase cuts cohesin',
            'Chromatids move to the poles as microtubules shorten',
            'An actin-myosin ring pinches the cell in two',
          ],
          solution: 'Capture, correction, checkpoint, cohesin cleavage, anaphase, cytokinesis.',
        }
      },
    },
    {
      id: 'explain-tension',
      make() {
        return {
          kind: 'explain',
          prompt: 'In three or four sentences, explain why tension is a good signal that a chromosome is correctly attached to the spindle.',
          modelAnswer: `When the two sister kinetochores are attached to opposite poles, the poles pull them in opposite directions while cohesin
holds the sisters together, so the attachments come under tension. If both are attached to the same pole, nothing resists the pull and
the attachment stays slack. A mechanism that stabilises attachments under tension and releases slack ones (as Nicklas showed with a
microneedle, and as Aurora B does molecularly) therefore keeps the right configuration and retries the wrong ones, without needing to
know where the poles are.`,
          rubric: [
            'Bi-orientation puts the sisters under tension because cohesin resists opposite pulls',
            'Wrong (same-pole) attachments are slack',
            'Stabilising tense attachments and releasing slack ones selects the correct state',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Zasadil et al. (2014), Cytotoxicity of paclitaxel in breast cancer is due to chromosome missegregation on multipolar spindles',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4176609/',
      detail: 'Breast tumour samples and cell lines. At clinically relevant concentrations, cells could divide on multipolar spindles and missegregate chromosomes.',
    },
    {
      title: 'Nicklas, "Measurements of the force produced by the mitotic spindle in anaphase", J. Cell Biol. 97:542 (1983)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2112533',
      detail: 'Grasshopper spermatocytes: maximum force ≈7 × 10⁻⁵ dyn (≈700 pN) per chromosome; force for normal movement against viscous drag ≈10⁻⁸ dyn (≈0.1 pN); "nearly 10,000 times".',
    },
    {
      title: 'Nicklas & Koch, "Chromosome micromanipulation III. Spindle fiber tension and the reorientation of mal-oriented chromosomes", J. Cell Biol. 43:40 (1969)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2107850',
      detail: 'Unipolar bivalents under micromanipulation tension never reoriented (over 5 h accumulated, eight bivalents in eight cells); without tension they reoriented within 16 min on average.',
    },
    {
      title: 'Rieder, Cole, Khodjakov & Sluder, "The checkpoint delaying anaphase in response to chromosome monoorientation is mediated by an inhibitory signal produced by unattached kinetochores", J. Cell Biol. 130:941 (1995)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2199954',
      detail: 'PtK1 cells: anaphase 23 ± 1 min after the last monooriented chromosome bi-orients, which may take 3 h; destroying the unattached kinetochore of the last monooriented chromosome led to anaphase 20 ± 2.5 min later.',
    },
    {
      title: 'Betterton & McIntosh, "Regulation of chromosome speeds in mitosis", Cell. Mol. Bioeng. (2013)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4578309',
      detail: 'Anaphase chromosome motion usually ≈1 µm/min (≈16 nm/s), some cells up to ≈5× faster; Nicklas stall ≈700 pN per kinetochore, ≈45 KMTs with ≈15 reaching the pole, ≈40 pN per microtubule; laser-trap study (Ferraro-Gideon et al. 2013, crane-fly spermatocytes) found 6-10 pN per kinetochore stopped anaphase A, possibly affected by photodamage, and the authors consider Nicklas’s values probably closer to true spindle forces; single depolymerising microtubule with a Dam1 ring: average 9 pN, maximum 30 pN (Volkov et al.).',
    },
    {
      title: 'Wikipedia, "Kinetochore"',
      url: 'https://en.wikipedia.org/wiki/Kinetochore',
      detail: '15-35 microtubules per kinetochore in mammals, one in yeast; at least 196 human proteins localised to kinetochores; Aurora B destabilises incorrect attachments.',
    },
    {
      title: 'Wikipedia, "Spindle checkpoint"',
      url: 'https://en.wikipedia.org/wiki/Spindle_checkpoint',
      detail: 'Even a single unattached kinetochore can maintain the checkpoint; Aurora B detects and destabilises incorrect attachments; tension stabilises attachments (Li & Nicklas 1997).',
    },
    {
      title: 'Wikipedia, "Anaphase"',
      url: 'https://en.wikipedia.org/wiki/Anaphase',
      detail: 'Separase cleaves cohesin after securin destruction; anaphase A driven by kinetochores and kinetochore microtubules; anaphase B by interpolar and astral microtubules.',
    },
    {
      title: 'Wikipedia, "Dynein"',
      url: 'https://en.wikipedia.org/wiki/Dynein',
      detail: 'Dynein positions the mitotic spindle and moves chromosomes.',
    },
    {
      title: 'Khaliullin et al., "A positive-feedback-based mechanism for constriction rate acceleration during cytokinesis in Caenorhabditis elegans", eLife 7:e36073 (2018)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6063732',
      detail: 'Actomyosin ring constricts at a nearly constant rate despite shrinking; cytokinesis ≈200 ± 30 s; embryo radius 14.7 ± 0.7 µm; ring myosin increases per unit length.',
    },
    {
      title: 'Wikipedia, "Paclitaxel"',
      url: 'https://en.wikipedia.org/wiki/Paclitaxel',
      detail: 'Binds β-tubulin and stabilises microtubules, blocking mitosis; originally from Pacific yew bark; FDA approval at the end of 1992; ovarian, breast, lung, pancreatic cancer and Kaposi sarcoma.',
    },
    {
      title: 'Wikipedia, "Microtubule"',
      url: 'https://en.wikipedia.org/wiki/Microtubule',
      detail: 'Taxanes block dynamic instability by stabilising GDP-tubulin; vinorelbine, nocodazole, vincristine and colchicine block polymerisation.',
    },
  ],
  media: ['mitosis-cho-cell', 'mitosis-3d-garvan'],
}
