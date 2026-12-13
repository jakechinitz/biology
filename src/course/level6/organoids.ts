import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Lancaster et al. (2013): regions seen in 35 cerebral organoids. */
const REGIONS = [
  { region: 'dorsal cortex', count: 35 },
  { region: 'choroid plexus (the tissue that makes brain fluid)', count: 25 },
  { region: 'ventral forebrain', count: 12 },
  { region: 'retina', count: 4 },
]
const ORGANOIDS_SCORED = 35

/** Diffusion coefficients in water, µm²/s: small molecules several hundred, a typical protein about 100
 * (Cell Biology by the Numbers, as used in the diffusion topic). */
const MOLECULES = [
  { name: 'a small-molecule drug', D: 400 },
  { name: 'a small-molecule drug', D: 500 },
  { name: 'a typical protein', D: 100 },
]

export const organoids: Topic = {
  id: 'l6-organoids',
  level: 6,
  unit: 'patterns',
  title: 'Organoids: tissues that build themselves',
  summary:
    'Given a gel and a few signals, a single gut stem cell builds a crypt-and-villus structure with every cell type of the gut lining. Human stem cells make brain-like tissue and embryo-like bodies; patients\' organoids now help test drugs, within clear limits.',
  prereqs: ['l6-stem-cells'],
  minutes: 22,
  why: `A gut lining has pockets where new cells are born. If you start with a single cell, where do the
instructions for a pocket come from? A small model of the lining lets you watch the distinction between an
organ and one part of it.`,
  body: [
    {
      kind: 'text',
      md: `**One cell, one gut.** In 2009 Toshiro Sato, Hans Clevers and colleagues took a single Lgr5 stem cell from the
bottom of a mouse gut crypt (previous topic) and put it in a drop of **Matrigel**, a jelly of the proteins that make up the *basement membrane* (the thin sheet
that lining cells sit on: laminin, collagen and others), produced by a mouse tumour cell line. They added three signals:

- **R-spondin**, which strengthens Wnt signalling, the crypt's main "stay a stem cell" signal (Lgr5 itself is a receptor
  for R-spondin);
- **EGF** (epidermal growth factor), a signal to grow and divide;
- **Noggin**, which binds and inactivates BMPs (bone morphogenetic proteins), another family of signals, blocking
  their effect.

Within about four days the cell had become a ball of about 100 cells. Over the next weeks it grew buds that behaved like
crypts, with stem cells in them, and a central hollow lined with cells like those on a villus. Every cell type of
the gut lining was present, and the buds split to make new crypts (*crypt fission*) as they do in the gut.`,
    },
    {
      kind: 'text',
      md: `Picture a hollow ball with small pockets budding from its surface. In this model, the buds are crypts, and the lining faces inward, onto a central cavity where the gut's contents would be.

What was surprising was what was **absent**. In the body, crypts sit on connective tissue that supplies signals; the
dish contained none, only epithelial cells (the cells that line surfaces). Sato and colleagues concluded that the
crypt-villus unit is **self-organising**: the cells of the lining can build it without the usual supporting tissue, given the signals supplied in the dish.

Two years later
the same lab found why. The stem cells' own daughters, the Paneth cells, make the niche signals; adding Paneth cells to
sorted stem cells greatly improved organoid formation, and a pulse of Wnt could stand in for them.`,
    },
    {
      kind: 'check',
      prompt: `A single stem cell gives rise to a gut lining with folds. Why would it be a mistake to conclude that each
cell works alone?`,
      explanation: `A single founder soon becomes a community. Some daughters provide signals that sustain neighbouring stem
cells. The resulting tissue can organise itself even though each cell still depends on its neighbours.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `An **organoid** is a small, simplified, three-dimensional version of an organ that grows from stem cells and
arranges itself into some of the organ's structure and cell types. Two starting points: **adult stem cells** of a tissue
(gut, stomach, liver), which rebuild their own tissue; and **pluripotent cells** (embryonic or iPS cells), which are first
pushed toward a lineage and then follow a developmental programme (brain, retina, kidney). The structure is not imposed;
the cells generate it.`,
    },
    {
      kind: 'text',
      md: `The idea is old. In 1907 Henry Van Peters Wilson separated a sponge into single cells and watched them gather back
into a whole sponge. Organoids add division and signalling to that reassembly: the cells do not just find each other,
they rebuild the tissue from a few founders.

Gut organoids also grow well: Clevers reported about 500-fold expansion a month, and they could be broken up and replated
again and again without losing their ability to form new organoids.`,
    },
    {
      kind: 'text',
      md: `**Brain organoids.** Madeline Lancaster, Jürgen Knoblich and colleagues (2013) started from human pluripotent
stem cells, made small aggregates, steered them toward nervous tissue, embedded them in Matrigel and grew them in a
spinning flask to improve the supply of nutrients. Neural identity appeared within 8-10 days and recognisable brain
regions by 20-30 days. The tissues grew to about 4 mm across, reached full size by about 2 months, and could be kept for
at least 10 months.

They were variable. Of 35 organoids examined:

| Region | Organoids showing it |
|---|---|
| Dorsal cortex | 35 of 35 |
| Choroid plexus (makes the brain's fluid) | 25 of 35 |
| Ventral forebrain | 12 of 35 |
| Retina | 4 of 35 |

They also modelled a disease. **Microcephaly** is a condition in which the brain is much smaller than normal; mice with
the corresponding mutations do not reproduce it well. Organoids grown from a patient's iPS cells, carrying mutations in
the gene *CDK5RAP2*, were smaller, and their progenitor cells turned into neurons too early, which would use up the pool
of cells that should have built a larger brain.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `**Brain organoids are not small brains.** They have no blood vessels, so they stop growing at a few millimetres
and cells die in the core, where nutrients and oxygen cannot reach. They lack the mature six-layered structure of the
cortex. Bhaduri, Kriegstein and colleagues (2020) compared them cell by cell with human fetal brain: organoids contain
the broad classes of brain cells but not their specific subtypes, and their cells switch on stress pathways that disturb
specification.

Transplanting organoids into a mouse brain, where blood vessels grow into them, relieves some of these
defects. Some neuroscientists have asked whether advanced brain organoids could ever have simple sensations and have
called for oversight.`,
    },
    {
      kind: 'text',
      md: `**Embryos from stem cells.** About 300 mouse embryonic stem cells, aggregated in a small well and given the right
signals, break their own symmetry, make all three germ layers and elongate along an axis. Van den Brink, Martinez Arias
and colleagues (2014) called these **gastruloids**. In later work they developed head-to-tail, back-to-belly and
left-right axes and switched on their **Hox genes** (the genes that give each body region its identity) in
**colinear order**, matching their order on the chromosome, along the elongating body, as an embryo does. Embedded in a matrix, similar aggregates make a **neural tube** (the precursor of the spinal cord) flanked by
**somites** (Veenvliet and colleagues 2020).

Going further, Tarazi and colleagues (2022) combined three kinds of mouse stem cell, two of them nudged toward the
tissues that normally form the placenta and yolk sac, and grew **whole embryo models** that passed through gastrulation and
formed organ precursors, resembling a mouse embryo at 8.5 days after fertilisation. Human versions raise ethical
questions about how such models should be regulated, alongside the 14-day limit on embryo research (development topic).`,
    },
    {
      kind: 'text',
      md: `**Testing drugs on a patient's own cells.** *Cystic fibrosis* is caused by mutations in **CFTR**, a channel that
lets chloride out of cells lining the lungs and gut; water follows the chloride. Dekkers and colleagues (2013)
grew gut organoids from small rectal biopsies. Adding forskolin, a compound that switches CFTR on, makes healthy organoids swell
quickly as fluid pours into their centre; organoids from people with cystic fibrosis barely swell.

Drugs that restore
CFTR restore the swelling, so a patient's response can be predicted in a dish. This was the first use of organoids to
choose a treatment for a person.

**Tumour organoids.** Vlachogiannis and colleagues (2018) grew organoids from biopsies of 71 people with advanced
bowel and gastro-oesophageal cancers (from 70% of suitable biopsies) and compared how the organoids responded to drugs with
how the same patients responded in clinical trials. Over 21 comparisons the organoids predicted response with **100%
sensitivity, 93% specificity, 88% positive predictive value and 100% negative predictive value**.

| Term | Meaning |
|---|---|
| Sensitivity | of the patients who responded, the share the organoids called responders |
| Specificity | of the patients who did not respond, the share the organoids called non-responders |
| Positive predictive value (PPV) | of the organoid "responder" calls, the share that were right |
| Negative predictive value (NPV) | of the organoid "non-responder" calls, the share that were right |

21 comparisons is a small sample from one study, but the logic is clear: test on the patient's tissue before treating
the patient.`,
    },
    {
      kind: 'text',
      md: `**Regulators are moving.** In the United States the FDA Modernization Act 2.0 (signed 29 December 2022) allows
non-animal methods such as cell-based assays to support a drug application. In April 2025 the FDA announced a plan to
reduce, refine or replace animal testing for antibody drugs (monoclonal antibodies) and other drugs, promoting human
organoids and organ-on-a-chip systems (devices in which human cells grow in small channels that mimic an organ), and in December 2025 it issued draft guidance on reducing tests in monkeys (as of 2026).`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A gut organoid is gut lining only: no immune cells, blood vessels, nerves or gut bacteria, and no other organs to
talk to. Matrigel's composition varies from batch to batch. Organoids are best at questions about the cells themselves
(how a mutation changes a channel, how a tumour's cells respond to a drug) and worst at questions about whole bodies
(how a drug is absorbed, distributed and cleared).`,
    },
  ],
  worked: {
    problem: `Vlachogiannis and colleagues reported, over 21 comparisons between organoid and patient responses, 100%
sensitivity, 93% specificity, 88% positive predictive value (PPV) and 100% negative predictive value (NPV). Find the
smallest set of counts (true positives TP, false positives FP, true negatives TN, false negatives FN) consistent with these
figures.`,
    steps: [
      'Sensitivity $= TP/(TP + FN) = 100\\%$ and NPV $= TN/(TN + FN) = 100\\%$ both mean $FN = 0$: the organoids missed no responder.',
      'Specificity is below 100%, so there is at least one false positive. Try $FP = 1$: then PPV $= TP/(TP + 1) = 0.88$ gives $TP \\approx 7.3$, so $TP = 7$ (PPV $= 7/8 = 87.5\\%$, which rounds to 88%).',
      'All 21 comparisons: $TN = 21 - 7 - 1 - 0 = 13$. Specificity $= 13/(13 + 1) = 92.9\\%$, which rounds to 93%. Everything fits.',
    ],
    answer: `7 true positives, 1 false positive, 13 true negatives, no false negatives. In plain terms: every patient the
organoids called a non-responder indeed did not respond, and 7 of the 8 called responders did. With only 8 predicted
responders, a single extra false positive would drop the PPV from 87.5% to 78% (7 of 9).`,
  },
  problems: [
    {
      id: 'predictive-values',
      make(rng) {
        // The mistake this tests is conditioning on the test's call instead of on the truth, so the
        // false positives and false negatives must be far enough apart that swapping rows for
        // columns (sensitivity for PPV, specificity for NPV) cannot land inside the tolerance.
        const tp = rng.int(5, 15)
        const tn = rng.int(8, 20)
        const fn = rng.pick([1, 2, 3])
        const fp = fn + rng.pick([4, 5, 6, 7])
        const which = rng.pick(['sensitivity', 'specificity', 'PPV', 'NPV'] as const)
        const values = {
          sensitivity: { v: tp / (tp + fn), f: `TP/(TP+FN) = ${tp}/${tp + fn}` },
          specificity: { v: tn / (tn + fp), f: `TN/(TN+FP) = ${tn}/${tn + fp}` },
          PPV: { v: tp / (tp + fp), f: `TP/(TP+FP) = ${tp}/${tp + fp}` },
          NPV: { v: tn / (tn + fn), f: `TN/(TN+FN) = ${tn}/${tn + fn}` },
        }
        const pick = values[which]
        return {
          kind: 'numeric',
          prompt: `Patient-derived tumour organoids were tested against a drug, and their predictions compared with how the patients
responded. Of the patients who responded, the organoids correctly called ${tp} and missed ${fn}. Of those who did not respond, the
organoids correctly called ${tn} and wrongly labelled ${fp} as responders. What is the ${which === 'PPV' ? 'positive predictive value' : which === 'NPV' ? 'negative predictive value' : which}, in percent?`,
          answer: pick.v * 100,
          unit: '%',
          solution: `TP = ${tp}, FN = ${fn}, TN = ${tn}, FP = ${fp}. ${which}: ${pick.f} ≈ ${num(pick.v * 100)}%.`,
          hint: 'Sensitivity and specificity condition on the truth; predictive values condition on the test\'s call.',
        }
      },
    },
    {
      id: 'doubling-time',
      make(rng) {
        const cells = rng.pick([64, 100, 128, 200])
        const days = rng.pick([4, 5, 6])
        const doublings = Math.log2(cells)
        const hours = (days * 24) / doublings
        return {
          kind: 'numeric',
          prompt: `A single gut stem cell grows into a ball of about ${cells} cells in ${days} days. Assuming steady exponential growth,
what is the average doubling time, in hours?`,
          answer: hours,
          unit: 'h',
          solution: `Doublings $= \\log_2 ${cells} \\approx ${fmt(doublings)}$. Doubling time $= ${days * 24}\\ \\text{h} / ${fmt(doublings)} \\approx$ ${num(hours)} h.`,
          hint: 'Count how many doublings take one cell to that number.',
        }
      },
    },
    {
      id: 'expansion',
      make(rng) {
        const fold = rng.pick([100, 500, 1000])
        const months = rng.pick([2, 3, 4, 6])
        const total = fold ** months
        return {
          kind: 'numeric',
          prompt: `An organoid culture expands about ${fold}-fold per month. By what factor has it expanded after ${months} months?`,
          answer: total,
          unit: '×',
          solution: `Growth compounds: ${fold}^${months} = ${num(total)}. Starting from one biopsy, this is why organoid banks can supply many experiments.`,
        }
      },
    },
    {
      id: 'region-frequency',
      make(rng) {
        const r = rng.pick(REGIONS)
        const percent = (r.count / ORGANOIDS_SCORED) * 100
        return {
          kind: 'numeric',
          prompt: `Lancaster and colleagues examined ${ORGANOIDS_SCORED} cerebral organoids and found ${r.region} in ${r.count} of them. In what
percentage of organoids did it form?`,
          answer: percent,
          unit: '%',
          solution: `${r.count} / ${ORGANOIDS_SCORED} = ${num(percent)}%. Dorsal cortex formed in every organoid, retina in only about one in nine: organoids are variable.`,
        }
      },
    },
    {
      id: 'diffuse-in',
      make(rng) {
        const m = rng.pick(MOLECULES)
        const radiusUm = rng.pick([100, 250, 500, 1000, 2000])
        const t = (radiusUm * radiusUm) / (6 * m.D)
        return {
          kind: 'numeric',
          prompt: `Roughly how long does ${m.name} with $D = ${m.D}$ µm²/s take to diffuse from the surface to the centre of an organoid of
radius ${radiusUm} µm? Use $t \\approx R^2/6D$ and give seconds.`,
          answer: t,
          unit: 's',
          solution: `$t = ${radiusUm}^2 / (6 \\times ${m.D}) = ${fmt(radiusUm * radiusUm)} / ${6 * m.D} \\approx$ ${num(t)} s (${num(t / 60)} min). This uses $D$ in water; through packed tissue it is several times smaller, so the real time is longer. Time grows as the square of size, and cells on the way consume what they absorb, which is why large organoids without blood vessels starve at the core.`,
        }
      },
    },
    {
      id: 'starting-cell',
      make(rng) {
        const cases = [
          { organoid: 'a gut organoid from a patient\'s rectal biopsy', answer: 0 },
          { organoid: 'a cerebral (brain) organoid', answer: 1 },
          { organoid: 'a gastruloid that makes all three germ layers', answer: 1 },
          { organoid: 'a tumour organoid from a cancer biopsy', answer: 0 },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: `What is the usual starting material for ${c.organoid}?`,
          options: [
            'Adult stem cells (or tumour cells) of that tissue, which rebuild their own kind of tissue',
            'Pluripotent cells (embryonic or iPS), steered toward a lineage before they self-organise',
            'Fully specialised cells that are reprogrammed inside the gel by Matrigel alone',
            'Cells from any tissue, because the growth factors decide the organ',
          ],
          correct: c.answer,
          solution: 'Adult-stem-cell organoids regrow the tissue the cells came from (gut, stomach, liver, tumours). Organs that are not renewed in adults, such as the brain, and whole-embryo models start from pluripotent cells.',
        }
      },
    },
    {
      id: 'forskolin',
      make() {
        return {
          kind: 'choice',
          prompt: 'In the cystic fibrosis organoid test, forskolin is added to gut organoids grown from a patient. What result suggests the patient\'s CFTR channel works poorly, and why?',
          options: [
            'Little swelling: forskolin opens CFTR, and without chloride flowing into the centre, water does not follow.',
            'Strong swelling: a faulty CFTR channel leaks water directly into the organoid.',
            'The organoids shrink to nothing, because CFTR is needed for cells to survive in Matrigel.',
            'The organoids turn into lung tissue, showing the disease is in the lung, not the gut.',
          ],
          correct: 0,
          solution: 'Healthy organoids swell as chloride is secreted into the lumen and water follows; with defective CFTR there is little swelling, and drugs that restore CFTR restore it.',
        }
      },
    },
    {
      id: 'brain-limits',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which is a documented limitation of current brain organoids?',
          options: [
            'With no blood supply they stop growing at a few millimetres with a dying core, and their neurons do not reach the specific subtypes of the real cortex.',
            'They cannot be made from human cells, only from mouse cells.',
            'They form only one cell type, because pluripotent cells cannot become neurons.',
            'They reproduce the adult human brain so closely that they cannot be told apart from it.',
          ],
          correct: 0,
          solution: 'Lancaster\'s organoids reached about 4 mm with cell death in the core; Bhaduri and colleagues found broad cell classes but not subtype identities, with stress pathways switched on. Grafting into a mouse brain, which supplies blood vessels, relieves some of this.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Sato et al. (2009), "Single Lgr5 stem cells build crypt-villus structures in vitro without a mesenchymal niche", Nature 459:262',
      url: 'https://doi.org/10.1038/nature07935',
      detail: 'Long-term culture: crypt fission and villus-like domains with all differentiated cell types; single sorted Lgr5+ cells initiate organoids; no non-epithelial niche needed.',
    },
    {
      title: 'Nature Reports Stem Cells (2009), "Even without a supporting niche, intestinal stem cells can self-organize into a mini-organ in a dish"',
      url: 'https://www.nature.com/articles/stemcells.2009.52',
      detail: 'R-spondin 1, EGF and Noggin in Matrigel; single cells formed structures of about 100 cells; replating at least four times without loss of efficiency; about 500-fold expansion every month.',
    },
    {
      title: 'Sato et al. (2011), "Paneth cells constitute the niche for Lgr5 stem cells in intestinal crypts", Nature 469:415',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3547360',
      detail: 'Medium with 50 ng/ml EGF, 100 ng/ml noggin, 1 µg/ml R-spondin; co-culture with Paneth cells markedly improves organoid formation; a Wnt pulse substitutes.',
    },
    {
      title: 'de Lau et al. (2011), "Lgr5 homologues associate with Wnt receptors and mediate R-spondin signalling", Nature 476:293',
      url: 'https://doi.org/10.1038/nature10337',
      detail: 'R-spondins are secreted Wnt agonists that bind Lgr4, 5 and 6 and enhance Wnt signalling.',
    },
    {
      title: 'Wikipedia, "Noggin (protein)"',
      url: 'https://en.wikipedia.org/wiki/Noggin_(protein)',
      detail: 'Noggin binds and inactivates TGF-beta superfamily proteins such as BMP4.',
    },
    {
      title: 'Wikipedia, "Matrigel"',
      url: 'https://en.wikipedia.org/wiki/Matrigel',
      detail: 'Solubilised basement membrane secreted by Engelbreth-Holm-Swarm mouse sarcoma cells; laminin, nidogen, collagen, heparan sulfate proteoglycans; composition varies from lot to lot.',
    },
    {
      title: 'Wikipedia, "Organoid"',
      url: 'https://en.wikipedia.org/wiki/Organoid',
      detail: 'Definition; Wilson 1907 sponge reaggregation; Sato 2009 as the first organoids; Lancaster 2013; organoids from tissue, embryonic or iPS cells; cystic fibrosis organoids as the first personalised application; concern about possible simple sensations in cerebral organoids and calls for oversight.',
    },
    {
      title: 'Lancaster et al. (2013), "Cerebral organoids model human brain development and microcephaly", Nature 501:373',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3817409/',
      detail: 'Neural identity in 8-10 days, regions by 20-30 days; up to 4 mm; maximum size by about 2 months; kept up to 10 months; size limit and core cell death from lack of circulation; of 35 organoids: dorsal cortex 35, choroid plexus 25, ventral forebrain 12, retina 4; CDK5RAP2 patient organoids show premature neuronal differentiation.',
    },
    {
      title: 'Bhaduri et al. (2020), "Cell stress in cortical organoids impairs molecular subtype specification", Nature 578:142',
      url: 'https://doi.org/10.1038/s41586-020-1962-0',
      detail: 'Organoids contain broad cell classes but not distinct subtypes; ectopic stress pathways; defects alleviated by transplantation into mouse cortex.',
    },
    {
      title: 'Mansour et al. (2018), "An in vivo model of functional and vascularized human brain organoids", Nature Biotechnology 36:432',
      url: 'https://doi.org/10.1038/nbt.4127',
      detail: 'Human brain organoids grafted into mouse brain become vascularised and functionally connected.',
    },
    {
      title: 'van den Brink et al. (2014), "Symmetry breaking, germ layer specification and axial organisation in aggregates of mouse embryonic stem cells", Development 141:4231',
      url: 'https://doi.org/10.1242/dev.113001',
      detail: 'Aggregates of about 300 mESCs self-organise: symmetry breaking, germ layers, axis elongation; named gastruloids.',
    },
    {
      title: 'Beccari et al. (2018), "Multi-axial self-organization properties of mouse embryonic stem cells into gastruloids", Nature 562:272',
      url: 'https://doi.org/10.1038/s41586-018-0578-0',
      detail: 'Three major body axes; collinear Hox transcription along the extending antero-posterior axis.',
    },
    {
      title: 'Veenvliet et al. (2020), "Mouse embryonic stem cells self-organize into trunk-like structures with neural tube and somites", Science 370:eaba4937',
      url: 'https://doi.org/10.1126/science.aba4937',
      detail: 'Aggregates embedded in matrix form neural tube and somites.',
    },
    {
      title: 'Tarazi et al. (2022), "Post-gastrulation synthetic embryos generated ex utero from mouse naive ESCs", Cell 185:3290',
      url: 'https://doi.org/10.1016/j.cell.2022.07.028',
      detail: 'Naive ESCs plus ESCs transiently expressing Cdx2 or Gata4; embryo models complete gastrulation and form organ progenitors resembling E8.5 embryos.',
    },
    {
      title: 'Dekkers et al. (2013), "A functional CFTR assay using primary cystic fibrosis intestinal organoids", Nature Medicine 19:939',
      url: 'https://doi.org/10.1038/nm.3201',
      detail: 'Forskolin induces rapid swelling of control organoids, strongly reduced in cystic fibrosis organoids and absent without CFTR; restored by CFTR-restoring compounds.',
    },
    {
      title: 'Vlachogiannis et al. (2018), "Patient-derived organoids model treatment response of metastatic gastrointestinal cancers", Science 359:920',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6112415/',
      detail: '110 biopsies from 71 patients; organoids from 70% of suitable biopsies; 100% sensitivity, 93% specificity, 88% PPV, 100% NPV in 21 comparisons.',
    },
    {
      title: 'FDA press release, "FDA announces plan to phase out animal testing requirement for monoclonal antibodies and other drugs" (10 April 2025)',
      url: 'https://www.fda.gov/news-events/press-announcements/fda-announces-plan-phase-out-animal-testing-requirement-monoclonal-antibodies-and-other-drugs',
      detail: 'Reduce, refine or replace animal testing; promote lab-grown human organoids and organ-on-a-chip systems.',
    },
    {
      title: 'Healio (May 2026), "FDA efforts to reduce animal testing signal shift toward AI, organ-on-chip study methods"',
      url: 'https://www.healio.com/news/rheumatology/20260512/fda-efforts-to-reduce-animal-testing-signal-shift-toward-ai-organonchip-study-methods',
      detail: 'FDA Modernization Act 2.0 signed 29 December 2022 (allows cell-based assays and microphysiological systems); FDA draft guidance on reducing nonhuman primate testing, 2 December 2025.',
    },
  ],
}
