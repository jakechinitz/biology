import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * What AI changes in drug discovery. Mainstream.
 *
 * Local constants with sources (full citations in `sources`):
 * - Wong, Siah & Lo (2019): overall probability of success phase 1 to approval 13.8%; transitions 66.4%, 58.3%,
 *   59.0%; biomarker-selected programmes 10.3% vs 5.5%.
 * - Wikipedia "Phases of clinical research": phase 1 cost $1.4-6.6M, phase 2 $7-20M, phase 3 $11-53M with a median
 *   of $19M.
 * - BIO / Informa / QLS, "Clinical Development Success Rates 2011-2020" (Feb 2021), read directly: phase transitions
 *   52.0% (n=4,414), 28.9% (n=4,933), 57.8% (n=1,928), 90.6% (n=1,453); LOA from phase 1 7.9%; a transition counts
 *   advanced / (advanced + suspended); the report warns its phase 1 rate may be inflated by omission bias.
 * - Wouters, McKee & Luyten (2020): median capitalised R&D per approved agent $985.3M, mean $1,335.9M; median
 *   uncapitalised outlays $319.3M.
 * - Brown et al. (2022): median 8.3 years from first-in-human to approval, 405 drugs approved 2010-2020.
 * - Jayatunga et al. (2024), Drug Discovery Today 29(6):104009: AI-discovered molecules show an 80-90% phase 1
 *   success rate, substantially above historic industry averages, and about 40% in phase 2, comparable to historic
 *   averages, on a limited sample.
 * - Insilico Medicine, as reported with the rentosertib paper: 22 preclinical candidates nominated 2021-2024,
 *   12-18 months on average from project start to candidate nomination against a typical 2.5-4 years, with about
 *   60-200 molecules synthesised per project (company-reported figures).
 * - Rentosertib (ISM001-055), Nature Medicine, 3 June 2025: generative-AI-identified TNIK target and
 *   AI-designed molecule; phase 2a GENESIS-IPF, 71 patients at 22 sites in China, four arms (placebo, 30 mg once
 *   daily, 30 mg twice daily, 60 mg once daily) for 12 weeks; forced vital capacity change +98.4 mL at 60 mg once
 *   daily vs -20.3 mL on placebo; adverse event rates similar across groups.
 */
const POS_OVERALL = 0.138
const P1 = 0.664
const P2 = 0.583
const P3 = 0.59
const COST_CAPITALISED_M = 985.3
const COST_OUTLAYS_M = 319.3
const MEDIAN_DEV_YEARS = 8.3
const FVC_DRUG = 98.4
const FVC_PLACEBO = -20.3

/** Steps of drug development and how much current AI changes them, for the matching problem. */
const STEPS = [
  { step: 'predicting the three-dimensional structure of a protein from its sequence', change: 'transformed: a problem that took years per structure is now minutes, with accuracy competitive with experiment for many proteins' },
  { step: 'generating candidate molecules that fit a known pocket and have drug-like properties', change: 'substantially faster and cheaper: tens to low hundreds of molecules synthesised per project instead of thousands' },
  { step: 'deciding which target in a disease is worth attacking', change: 'helped at the margins: models can rank hypotheses, but the human data that would settle them often do not exist' },
  { step: 'establishing that engaging the target changes the disease in patients', change: 'essentially unchanged: it requires a randomised trial, and no model has access to the answer in advance' },
  { step: 'running a trial long enough for clinical events to accumulate', change: 'unchanged: the timescale is set by human biology and recruitment, not by computation' },
]

export const aiDrugDiscovery: Topic = {
  id: 'l9-ai-drug-discovery',
  level: 9,
  unit: 'cases',
  title: 'What AI changes in drug discovery',
  summary:
    'Where the eight years and the billion dollars actually go, which of those steps machine learning has already compressed, what the first clinical data on AI-discovered molecules show, and why phase 2 is still the wall.',
  prereqs: ['l8-ai-scientists', 'l9-trials'],
  minutes: 24,
  confidence: 'mainstream',
  why: `Suppose a computer cuts the time needed to find a promising molecule in half. What happens to the time and
cost of getting a medicine to patients? Follow the candidates that fail as well as the ones that succeed.`,
  media: ['alphafold-making-of-deepmind'],
  body: [
    {
      kind: 'text',
      md: `Start with the thing that is being optimised.

Across 405 innovative drugs approved between 2010 and 2020, the median time from the first dose in a human to
approval was **${MEDIAN_DEV_YEARS} years**. The probability that a molecule entering phase 1 is eventually approved
is about **13.8%**, so each approval stands on roughly ${fmt(1 / POS_OVERALL, 2)} molecules that entered phase 1.
The median **capitalised** research and development cost per approved agent, meaning the figure that also carries
the cost of the programmes that failed and of capital tied up for a decade, has been estimated at
**\\$${COST_CAPITALISED_M} million**, against median out-of-pocket outlays, for the drug's own programme, of
**\\$${COST_OUTLAYS_M} million**.

Those three numbers contain the whole problem. The direct cost of the work on a successful drug is a few hundred
million dollars. The reported cost per approval is three times that, and the difference is **failure and the cost of
time**. Drug development is not expensive because experiments are expensive. It is expensive because most
development programmes are wrong, and finding out takes the better part of a decade.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A technology improves drug development to the extent that it raises the probability of being right, or
shortens the time to discover that you are wrong. Making the molecules faster helps only in proportion to what the
molecules cost, which is the smallest term in the sum.`,
    },
    {
      kind: 'text',
      md: `## Where the failures are

Put the transition probabilities from the trials topic next to the cost of each phase.

| Phase | Chance of moving on | Typical trial cost |
|---|---|---|
| Phase 1 | about 66% | \\$1.4-6.6 million |
| Phase 2 | about 58% | \\$7-20 million |
| Phase 3 | about 59% | \\$11-53 million (median about \\$19 million) |

Two observations. First, the phases get more expensive as you go, so a failure in phase 3 destroys the most value,
and a programme's expected cost is dominated by the probability of reaching phase 3 at all. Second, and more
important: the *reasons* for failure differ by phase, and so does what any method could do about them. What follows
is the standard account of those reasons rather than a measured decomposition of them.

- **Phase 1 failures** are mostly about the molecule: unexpected toxicity, pharmacokinetics that cannot reach the
  needed exposure, intolerable side effects. These are properties of chemistry, measurable in large datasets of past
  compounds.
- **Phase 2 failures** are mostly about the biology: the drug hit the target, the target turned out not to drive the
  disease, or not in the patients recruited. This is a fact about human physiology that no existing dataset
  contains, because the experiment has not been done.
- **Phase 3 failures** are about magnitude and population: the effect was real but smaller than the trial needed, or
  present in a subgroup only.

That taxonomy predicts, in advance, which parts of the process a model trained on molecules and structures can
improve.`,
    },
    {
      kind: 'check',
      prompt: `Imagine a new method doubles the number of candidates that reach the first trial. Has it doubled the
probability that any one of those candidates will succeed?`,
      explanation: `More entrants can yield more successes even if each entrant’s chances stay fixed. Compare the proportion
that pass each later stage, following both groups long enough for failures to appear.`,
    },
    {
      kind: 'text',
      md: `## What the models have actually changed

Here is the drug-discovery pipeline step by step, in order of how settled each is. The first two rows are the
Level 8 tools you have met; the rest are steps Level 8 does not cover, included so the picture is complete.

| Step | State as of 2026 |
|---|---|
| Protein structure prediction (working out the folded shape of a protein from its amino-acid sequence alone, which until 2020 meant months to years of crystallography or cryo-electron microscopy per structure) | Transformed. Accurate structures from sequence in minutes, at a scale no experimental programme could match. |
| Hit generation and optimisation | Substantially faster. Generative models propose molecules that fit a pocket and satisfy property constraints; one company reports synthesising about 60-200 molecules per project rather than thousands. |
| Synthesis planning (working out a route of chemical reactions that would actually make a proposed molecule), property prediction (estimating solubility, stability or toxicity before synthesising it) and patent-space navigation (checking whether a molecule is already claimed) | Routine, incremental, real. Software has done these for years; the models made them better, not new. |
| Target selection | Helped at the margins. Models rank hypotheses from omics and literature; the ranking cannot be validated except by the clinic. |
| Clinical development | Barely touched, except in operations: site selection, recruitment, monitoring. |

A company's reported timeline makes the shape concrete. Insilico Medicine says that across **22** preclinical
candidates nominated between 2021 and 2024, the average time from project start to candidate nomination was
**12-18 months** against a typical **2.5-4 years**, with 60-200 molecules synthesised per project. Those are
company-reported figures, not an independent audit, and they are about the stage before any human has taken the drug.

Take them at face value and ask what they buy. If discovery to candidate shrinks from 3 years to 1.25, and the
clinical phase is unchanged at a median 8.3 years, the total falls from about 11.3 to about 9.6 years: a saving of
about ${fmt(((3 - 1.25) / (3 + MEDIAN_DEV_YEARS)) * 100, 2)}% of the timeline, with the probability of success
unchanged.`,
    },
    {
      kind: 'text',
      md: `## The first clinical evidence

Two kinds of evidence exist as of 2026: one molecule with a published randomised phase 2 result, and one portfolio-level
analysis.

**The molecule.** Rentosertib (ISM001-055) came from a programme in which the target, a kinase called **TNIK**, was
proposed by a generative model trained on **omics** data from the disease, meaning genome-wide measurements of gene
expression, protein levels and the like, and the molecule was designed by generative chemistry. In a
phase 2a trial published in *Nature Medicine* in June 2025, **71** patients with idiopathic pulmonary fibrosis, a
progressive scarring of the lung with no known cause and a survival measured in a few years, at 22 sites in China
were randomised to placebo or one of three dose schedules for **12 weeks**. Forced vital capacity, the
volume a patient can exhale and the standard measure of progression in this disease, changed by
**+${FVC_DRUG} mL** on the 60 mg once-daily arm against **${FVC_PLACEBO} mL** on placebo, a difference of about
${fmt(FVC_DRUG - FVC_PLACEBO, 3)} mL, with adverse event rates similar across groups.

Read it with the trials topic in hand. Four arms and 71 patients means roughly 18 per arm; 12 weeks is short; the
endpoint is a surrogate for progression; the trial was run in one country. It is a genuine phase 2a signal, which is
exactly what it is labelled, and it is the first time a target proposed by a model and a molecule designed by a model
have produced one together. It is not evidence that the drug works.

**The portfolio.** An analysis of the clinical pipelines of AI-native biotechnology companies found that
AI-discovered molecules had a phase 1 success rate of **80-90%**, well above historic industry averages (66% by the
transition-based estimate, 52% by the programme-based one), and a phase 2 success rate of about **40%**, comparable to
historic averages, on a small sample.

Before reading anything into that, note that BIO's own report warns its phase 1 figure is probably flattered: a
large company need not disclose a phase 1 programme it quietly drops, while an AI-native company's whole pipeline is
its pitch. Part of the phase 1 gap could be disclosure rather than chemistry.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Phase 1: 80-90% for AI-discovered molecules against about 66% historically. Phase 2: about 40% against
either 58.3% or 28.9% historically, depending on which compilation you take as the base
rate. The gap between those two is not a disagreement about what happened; it is the definitional problem the trials
topic set out. 58.3% is Wong and colleagues' phase-2-to-phase-3 *transition*, estimated pairwise over 2000-2015, in
which a compound entering phase 2 again in a second indication counts again. 28.9% comes from BIO's count of
12,728 phase transitions over 2011-2020, which divides programmes that advanced by programmes that advanced *or were
suspended*, so a programme dropped for commercial or portfolio reasons counts against it. That second rule is the
reason it is so much lower, and it cuts both ways here: it makes 40% look good, but the AI figure is not computed
that way either. Whichever you take, 40% is above one benchmark and below the other, which is why
the authors call it comparable to historic averages rather than better or worse. The honest reading: a large
improvement in the cheap phase, and nothing yet distinguishable from the base rate in the phase where programmes
actually die.`,
    },
    {
      kind: 'text',
      md: `## Why that pattern is exactly what you would predict

Phase 1 asks whether a molecule behaves in a body: absorption, exposure, tolerability. That is a question about
chemistry, and chemistry is where the data are. Decades of compound measurements, structures, assay results and
failed candidates exist in machine-readable form, so a model can learn what a molecule with good properties looks
like. Designing a compound that passes phase 1 is a well-posed optimisation problem, and the improvement is real.

Phase 2 asks whether a target matters in human disease. There is no training set for that, because every entry in it
would be a completed clinical trial. The information that would answer the question in advance mostly does not
exist; what exists is a few thousand historical readouts, scattered across targets and indications, each one
confounded by its trial's design.

So the honest summary is that current models are very good at the step the industry was already fairly good at, and
have not yet changed the step that destroys most of the value. That is not a criticism of the technology; it is a
statement about where the information is.`,
    },
    {
      kind: 'text',
      md: `### The lever that does move phase 2

There is a known way to raise the odds of a target being right, and it was the subject of this level's target topic:
human genetics. Programmes that used a biomarker to select patients succeeded **10.3%** of the time against **5.5%**
without one, and genetic support for a target is associated with substantially better odds of approval.

That suggests where the models are most likely to earn their keep in the next decade, and it is not molecule
generation. It is making sense of human data at scale: genetic associations and their direction of effect, functional
genomics screens of the kind Level 8 described, single-cell maps that say which cell type expresses a target, and
eventually models of cellular behaviour good enough to predict a perturbation's consequence. Those are attempts to
produce the missing training set for phase 2, rather than to optimise around its absence.`,
    },
    {
      kind: 'text',
      md: `## What will not change

- **Trials take time because events take time.** A cardiovascular outcome trial needs hundreds of events; a
  neurodegeneration trial needs patients to decline measurably. No amount of computation accelerates the accrual of
  deaths and heart attacks, and attempts to substitute surrogates for them are the subject of this level's
  biomarkers topic and its failures.
- **Recruitment is a logistics problem in the physical world.** Finding several thousand patients with one disease,
  consenting them across hundreds of sites, and keeping them in the study for years.
- **Biology is still partly unmeasured.** The reason phase 2 fails is usually that nobody knew whether the target
  mattered. Prediction cannot outrun missing data indefinitely.
- **The base rate of being wrong about human disease is high.** Any claim of a large improvement in overall success
  should be read as a claim about that base rate, which is measurable only with a decade of readouts.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"AI-discovered" has no standard definition, and companies apply it to themselves. It can mean a target
nominated by a model, a scaffold generated de novo, a property optimised with machine learning, or a conventional
programme with a model somewhere in it. Any success rate computed over a self-described category deserves the
treatment the statistics topic gives to subgroup analyses: look at how the category was drawn, and at how many
molecules are in it.`,
    },
    {
      kind: 'text',
      md: `## How to read a claim in this field

Four questions, in order.

1. **Which step is being accelerated, and what share of cost and risk does that step carry?** Candidate nomination
   is a small share of a capitalised cost dominated by clinical failure.
2. **What is the comparison?** A "typical 2.5-4 years" benchmark is an industry average over programmes of varying
   difficulty, not a controlled comparison.
3. **What stage is the clinical evidence at?** As of 2026 the published randomised data on molecules from these
   programmes are at phase 2a, in tens of patients, on surrogate endpoints.
4. **Does the claim bear on phase 2 probability?** That is the number that governs the economics, and so far nothing
   has been shown to move it.

None of this is an argument that the tools are unimportant. Structure prediction alone has changed how structural
biology is done, and a shorter, cheaper path to a candidate means more hypotheses can be tested per dollar, which is
worth having when most hypotheses are wrong. It is an argument for keeping the accounting straight: the field's
bottleneck is knowledge about human biology, and the first generation of these models was trained mostly on
molecules.`,
    },
  ],
  worked: {
    problem: `Suppose phase transition probabilities of 66% (phase 1 to 2), 58% (2 to 3) and 59% (3 to approval), with
trial costs of \\$5 million, \\$15 million and \\$19 million respectively. Compute the expected trial cost per
approval. Then compare what happens if a technology raises phase 1 success to 90% against one that raises phase 2
success to 80%.`,
    steps: [
      `Expected cost of one programme: $5 + 0.66(15 + 0.58 \\times 19) = 5 + 0.66 \\times ${fmt(15 + 0.58 * 19, 3)} = ${fmt(5 + 0.66 * (15 + 0.58 * 19), 3)}$ million.`,
      `Probability of approval: $0.66 \\times 0.58 \\times 0.59 = ${fmt(0.66 * 0.58 * 0.59, 4)}$.`,
      `Cost per approval: $${fmt(5 + 0.66 * (15 + 0.58 * 19), 3)}/${fmt(0.66 * 0.58 * 0.59, 4)} = ${fmt((5 + 0.66 * (15 + 0.58 * 19)) / (0.66 * 0.58 * 0.59), 3)}$ million.`,
      `Phase 1 to 90%: probability $0.9 \\times 0.58 \\times 0.59 = ${fmt(0.9 * 0.58 * 0.59, 4)}$, programme cost $5 + 0.9 \\times ${fmt(15 + 0.58 * 19, 3)} = ${fmt(5 + 0.9 * (15 + 0.58 * 19), 3)}$, cost per approval ${fmt((5 + 0.9 * (15 + 0.58 * 19)) / (0.9 * 0.58 * 0.59), 3)} million.`,
      `Phase 2 to 80%: probability $0.66 \\times 0.8 \\times 0.59 = ${fmt(0.66 * 0.8 * 0.59, 4)}$, programme cost $5 + 0.66(15 + 0.8 \\times 19) = ${fmt(5 + 0.66 * (15 + 0.8 * 19), 3)}$, cost per approval ${fmt((5 + 0.66 * (15 + 0.8 * 19)) / (0.66 * 0.8 * 0.59), 3)} million.`,
    ],
    answer: `About \\$${fmt((5 + 0.66 * (15 + 0.58 * 19)) / (0.66 * 0.58 * 0.59), 3)} million of trial cost per approval at baseline, falling to about \\$${fmt((5 + 0.9 * (15 + 0.58 * 19)) / (0.9 * 0.58 * 0.59), 3)} million if phase 1 success rises to 90%, and to about \\$${fmt((5 + 0.66 * (15 + 0.8 * 19)) / (0.66 * 0.8 * 0.59), 3)} million if phase 2 success rises to 80%. Both improvements raise the probability of approval by about the same proportion, so the difference between \\$92 million and \\$80 million is entirely in what each one does to spending: a better phase 1 pass rate pushes more programmes into the expensive later phases, while a better phase 2 pass rate converts money already spent into approvals. Phase 2 is the step AI-discovered molecules have not yet improved, which is why the economics have not moved.`,
  },
  problems: [
    {
      id: 'starts-per-approval-ai',
      make(rng) {
        const pos = rng.pick([0.138, 0.2, 0.25, 0.1])
        return {
          kind: 'numeric',
          prompt: `If the probability that a molecule entering phase 1 is approved is ${fmt(pos * 100, 3)}%, how many
phase 1 starts does each approval require on average?`,
          answer: 1 / pos,
          unit: 'molecules',
          tolerance: 0.02,
          solution: `$1/${fmt(pos, 3)} = ${fmt(1 / pos, 3)}$ molecules.
At the industry figure of 13.8%, that is about ${fmt(1 / POS_OVERALL, 2)}, and the cost of the ${fmt(1 / POS_OVERALL - 1, 2)}
failures is most of the capitalised cost of the one success.`,
        }
      },
    },
    {
      id: 'phase-improvement-comparison',
      make(rng) {
        const newP1 = rng.pick([0.8, 0.85, 0.9])
        const baseline = P1 * P2 * P3
        const improved = newP1 * P2 * P3
        const relative = (improved / baseline - 1) * 100
        return {
          kind: 'numeric',
          prompt: `Phase transitions are 66.4%, 58.3% and 59.0%. A technology raises the first from 66.4% to
${fmt(newP1 * 100, 3)}% and changes nothing else. By what percentage does the overall probability of approval rise,
in relative terms?`,
          answer: relative,
          unit: '%',
          tolerance: 0.03,
          solution: `Baseline $= ${fmt(P1, 3)} \\times ${fmt(P2, 3)} \\times ${fmt(P3, 3)} = ${fmt(baseline, 4)}$;
improved $= ${fmt(newP1, 3)} \\times ${fmt(P2, 3)} \\times ${fmt(P3, 3)} = ${fmt(improved, 4)}$.
Relative rise $= ${fmt(improved / baseline - 1, 3)}$, i.e. ${fmt(relative, 3)}%.
Because the phases multiply, the same proportional improvement anywhere raises the overall probability by the same
proportion. What differs is the cost. Raising the phase 1 pass rate sends more programmes on to pay for phases 2 and
3, so expected spending per programme rises steeply; raising the phase 2 pass rate turns spending that was already
committed into approvals. The worked example on this page puts numbers to it.`,
        }
      },
    },
    {
      id: 'cost-per-approval',
      make(rng) {
        const p1 = rng.pick([0.664, 0.85])
        const p2 = rng.pick([0.583, 0.7])
        const c1 = 5
        const c2 = 15
        const c3 = 19
        const programme = c1 + p1 * (c2 + p2 * c3)
        const pos = p1 * p2 * P3
        const perApproval = programme / pos
        return {
          kind: 'numeric',
          prompt: `Trials cost \\$${c1}M (phase 1), \\$${c2}M (phase 2) and \\$${c3}M (phase 3). Transition
probabilities are ${fmt(p1 * 100, 3)}%, ${fmt(p2 * 100, 3)}% and 59.0%. What is the expected trial cost per approval,
in millions of dollars?`,
          answer: perApproval,
          unit: 'million dollars',
          tolerance: 0.03,
          hint: 'Expected cost of one programme divided by the probability that a programme ends in approval.',
          solution: `Expected programme cost $= ${c1} + ${fmt(p1, 3)}(${c2} + ${fmt(p2, 3)} \\times ${c3}) = ${fmt(programme, 3)}$ million.
Probability of approval $= ${fmt(p1, 3)} \\times ${fmt(p2, 3)} \\times ${fmt(P3, 3)} = ${fmt(pos, 4)}$.
Cost per approval $= ${fmt(programme, 3)}/${fmt(pos, 4)} = ${fmt(perApproval, 3)}$ million.
This counts only trial costs; the reported median capitalised cost per approved agent is about \\$985 million, which
also includes discovery, preclinical work, overheads and the cost of capital over about a decade.`,
        }
      },
    },
    {
      id: 'timeline-saving',
      make(rng) {
        const discoveryBefore = rng.pick([3, 3.5, 4])
        const discoveryAfter = rng.pick([1.25, 1.5])
        const saving = ((discoveryBefore - discoveryAfter) / (discoveryBefore + MEDIAN_DEV_YEARS)) * 100
        return {
          kind: 'numeric',
          prompt: `Discovery to preclinical candidate takes ${discoveryBefore} years conventionally and
${discoveryAfter} years with a generative platform. Clinical development takes a median of ${MEDIAN_DEV_YEARS} years
either way. What percentage of the total timeline does the platform save?`,
          answer: saving,
          unit: '%',
          tolerance: 0.03,
          solution: `Total before $= ${discoveryBefore} + ${MEDIAN_DEV_YEARS} = ${fmt(discoveryBefore + MEDIAN_DEV_YEARS, 3)}$ years;
saving $= ${fmt(discoveryBefore - discoveryAfter, 3)}$ years.
Share $= ${fmt(discoveryBefore - discoveryAfter, 3)}/${fmt(discoveryBefore + MEDIAN_DEV_YEARS, 3)} = ${fmt(saving / 100, 3)}$, i.e. ${fmt(saving, 3)}%.
Real and worth having, and much smaller than the headline comparison of discovery timelines alone suggests.`,
        }
      },
    },
    {
      id: 'fvc-difference',
      make(rng) {
        const drug = rng.pick([FVC_DRUG, 60, 120])
        const placebo = rng.pick([FVC_PLACEBO, -50, -80])
        const difference = drug - placebo
        return {
          kind: 'numeric',
          prompt: `In a 12-week trial, forced vital capacity changed by ${drug} mL on the drug and ${placebo} mL on
placebo. What is the between-group difference, in mL?`,
          answer: difference,
          unit: 'mL',
          tolerance: 0.02,
          solution: `$${drug} - (${placebo}) = ${fmt(difference, 3)}$ mL.
Rentosertib's phase 2a reported +98.4 mL against -20.3 mL, a difference of about ${fmt(FVC_DRUG - FVC_PLACEBO, 3)} mL,
in roughly 18 patients per arm over 12 weeks: a signal on a surrogate, not a demonstration of clinical benefit.`,
        }
      },
    },
    {
      id: 'sample-size-for-signal',
      make(rng) {
        const difference = rng.pick([80, 100, 118.7])
        const sd = rng.pick([150, 200, 250])
        const n = (16 * sd ** 2) / difference ** 2
        return {
          kind: 'numeric',
          prompt: `A phase 3 trial wants 80% power at two-sided 5% significance to confirm a difference of
${difference} mL in forced vital capacity, where the standard deviation of change is ${sd} mL. How many patients per
arm are needed? (Use $n = 16\\sigma^2/\\delta^2$.)`,
          answer: n,
          unit: 'patients per arm',
          tolerance: 0.04,
          solution: `$n = 16 \\times ${sd}^2/${difference}^2 = ${fmt((16 * sd ** 2) / difference ** 2, 3)}$ per arm.
A phase 2a with about 18 patients per arm is not sized to establish this; it is sized to decide whether to run the
trial that is.`,
        }
      },
    },
    {
      id: 'step-change-match',
      make(rng) {
        const index = rng.int(0, STEPS.length - 1)
        const target = STEPS[index]
        const others = rng.shuffle(STEPS.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `How much has current machine learning changed this step: ${target.step}?`,
          options: options.map((option) => option.change),
          correct: options.indexOf(target),
          solution: `${target.step}: ${target.change}.`,
        }
      },
    },
    {
      id: 'why-phase1-easier',
      make() {
        return {
          kind: 'choice',
          prompt: `AI-discovered molecules show an 80-90% phase 1 success rate but about 40% in phase 2. What is the
best explanation?`,
          options: [
            'Phase 1 tests properties of the molecule, which decades of chemical data let a model optimise; phase 2 tests whether the target drives the disease in humans, and no dataset contains that answer.',
            'Phase 2 trials are much larger, so they are harder to pass for statistical reasons alone.',
            'The molecules are designed to pass phase 1 and are not expected to work.',
            'Phase 2 results are reported less reliably, so the rate is an artefact.',
          ],
          correct: 0,
          solution: `The pattern follows from where the training data are. Tolerability, exposure and pharmacokinetics
are chemistry; whether a target matters in human disease is a fact about physiology that has to be measured in
patients. The lever that is known to move phase 2 odds is better target choice, principally from human genetics.`,
        }
      },
    },
    {
      id: 'reading-a-platform-claim',
      make() {
        return {
          kind: 'choice',
          prompt: `A company reports taking a programme from target to preclinical candidate in 13 months, against an
industry benchmark of about 3 years. What is the right first question?`,
          options: [
            'What share of a drug\'s total cost and risk does that stage carry, given that the capitalised cost per approval is dominated by clinical failure?',
            'How many molecules did they synthesise?',
            'Was the target previously known?',
            'How does the speed compare with other AI companies?',
          ],
          correct: 0,
          solution: `All four are reasonable questions, but only the first bears on value. Candidate nomination
precedes the phases where most programmes die and most money is spent, so a large proportional saving there is a
small saving overall. The others are useful follow-ups once the first is answered.`,
        }
      },
    },
    {
      id: 'ai-discovered-definition',
      make() {
        return {
          kind: 'choice',
          prompt: `Why should a reported success rate for "AI-discovered drugs" be read cautiously?`,
          options: [
            'The category has no standard definition and is self-applied, and the samples are small, so the rate describes a group drawn after the fact rather than a pre-specified cohort.',
            'Success rates cannot be computed for drugs still in development.',
            'AI companies do not publish their clinical results.',
            'Phase 1 success rates are not meaningful for any drug class.',
          ],
          correct: 0,
          solution: `The label can mean a model-nominated target, a generated scaffold, machine-learning property
optimisation, or a conventional programme with a model in it. Treat it the way the statistics topic treats a subgroup:
ask how the group was drawn and how many members it has before believing the number.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Jayatunga, Ayers, Bruens, Jayanth & Meier (2024), "How successful are AI-discovered drugs in clinical trials? A first analysis and emerging lessons", Drug Discovery Today 29(6):104009',
      url: 'https://tlooto.com/paper/149839699845',
      detail:
        'Analysis of the clinical pipelines of AI-native biotechnology companies: AI-discovered molecules show an 80-90% success rate in phase 1, described as substantially higher than historic industry averages, and about 40% in phase 2, comparable to historic averages, on a limited sample; published 1 April 2024.',
    },
    {
      title: 'Wong, Siah & Lo (2019), "Estimation of clinical trial success rates and related parameters", Biostatistics 20:273',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6409418/',
      detail:
        'Overall probability of success from phase 1 to approval 13.8% for industry programmes; phase transitions 66.4% (1 to 2), 58.3% (2 to 3), 59.0% (3 to approval); oncology 3.4% and vaccines 33.4%; biomarker-based patient selection 10.3% vs 5.5%.',
    },
    {
      title: 'Wouters, McKee & Luyten (2020), "Estimated research and development investment needed to bring a new medicine to market, 2009-2018", JAMA 323:844',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7054832',
      detail:
        'Median capitalised R&D investment per new therapeutic agent $985.3 million (mean $1,335.9 million), against median uncapitalised outlays of $319.3 million; 63 of 355 agents approved 2009-2018; medians by therapeutic area from $765.9 million to $2,771.6 million.',
    },
    {
      title: 'Brown, Wobst, Kapoor, Kenna & Southall (2022), "Clinical development times for innovative drugs", Nature Reviews Drug Discovery 21:793',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/9869766/',
      detail: 'Median 8.3 years from initiation of the first-in-human study to marketing authorisation across 405 of 440 innovative drugs approved by the FDA 2010-2020.',
    },
    {
      title: 'Wikipedia, "Phases of clinical research"',
      url: 'https://en.wikipedia.org/wiki/Phases_of_clinical_research',
      detail:
        'Phase 1 cost about $1.4-6.6 million, phase 2 $7-20 million and phase 3 $11-53 million (Sertkaya et al. 2016), with a median of about $19 million across the 59 approvals of 2015-16 (Moore et al. 2018); whole process about 12-18 years; about 90% of candidates fail across phases 1-3. The page also tabulates phase success rates with no citation; the 52.0%, 28.9% and 57.8% used here come from the BIO report below instead.',
    },
    {
      title: 'BIO, Informa Pharma Intelligence and QLS Advisors, "Clinical Development Success Rates and Contributing Factors 2011-2020"',
      url: 'https://go.bio.org/rs/490-EHZ-999/images/ClinicalDevelopmentSuccessRates2011_2020.pdf',
      detail:
        'February 2021, from Biomedtracker and Pharmapremia data: 12,728 phase transitions across 9,704 development programmes at 1,779 companies, 1 January 2011 to 30 November 2020. Phase I to II 52.0% (n=4,414), Phase II to III 28.9% (n=4,933), Phase III to NDA/BLA 57.8% (n=1,928), NDA/BLA to approval 90.6% (n=1,453). A transition success rate is programmes that advanced divided by programmes that advanced or were suspended, so terminations for commercial, regulatory or portfolio reasons count against it. The report cautions that the Phase I rate may be inflated by delayed reporting or omission bias, since some larger companies do not disclose failed Phase I programmes.',
    },
    {
      title: 'EurekAlert news release (2025) for Huang et al., "A generative AI-discovered TNIK inhibitor for idiopathic pulmonary fibrosis: a randomized phase 2a trial", Nature Medicine, 3 June 2025 (doi 10.1038/s41591-025-03743-2)',
      url: 'https://www.eurekalert.org/news-releases/1086096',
      detail:
        'Target TNIK identified by a generative AI approach and the molecule designed on Insilico\'s platform; phase 2a GENESIS-IPF: double-blind, placebo-controlled, 71 patients at 22 sites in China, arms of placebo, 30 mg once daily, 30 mg twice daily and 60 mg once daily for 12 weeks; forced vital capacity change +98.4 mL at 60 mg once daily vs -20.3 mL on placebo; treatment-emergent adverse event rates similar across groups, mostly mild to moderate; company-reported platform figures of 22 preclinical candidates nominated 2021-2024 in 12-18 months on average against a typical 2.5-4 years, with about 60-200 molecules synthesised per project.',
    },
  ],
}
