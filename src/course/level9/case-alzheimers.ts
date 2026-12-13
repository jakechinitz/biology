import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * Case: Alzheimer's antibodies. Contested.
 *
 * Local constants with sources (full citations in `sources`):
 * - CDR-SB is scored 0-18 (six domains, 0-3 each) and rises in 0.5-point steps early in the disease.
 * - CLARITY-AD (van Dyck 2023): 1,795 participants randomised 1:1, lecanemab 10 mg/kg every two weeks, 18 months;
 *   CDR-SB change 1.21 vs 1.66, difference -0.45 (95% CI -0.67 to -0.23), P < 0.001, reported as 27% slowing;
 *   sensitivity analysis imputing missing data gave 0.39; dropout 17.2%; discontinuation for adverse events
 *   6.9% vs 2.9%; ARIA-E 12.6% vs 1.7%, symptomatic ARIA-E 2.8%, ARIA-H 17.3% vs 9.0%, macrohaemorrhage
 *   0.6% vs 0.1%, infusion-related reactions 26.4% vs 7.4%; exploratory progression HR 0.69; no deaths attributed
 *   to lecanemab during the trial, at least two in the open-label extension possibly involving anticoagulants or
 *   thrombolytics.
 * - CDR-SB minimum clinically important difference: no established group-level (between-arm) threshold. Andrews
 *   et al. 2019, by Eli Lilly researchers, derived 0.98 (MCI due to AD) and 1.63 (mild AD) as mean CDR-SB changes
 *   between consecutive NACC visits at which a clinician recorded meaningful decline, state their MCIDs as the
 *   rounded 1 and 2 points, and caution that the estimates may not suit individual-level interpretation; Roche's
 *   estimate is 1-2.5 points over a year; CDR-SB moves in 0.5-point steps early in disease and many AD specialists
 *   regard about 0.5 points of slowing as likely tangible.
 * - TRAILBLAZER-ALZ 2 (Sims 2023): 1,736 randomised (860 donanemab, 876 placebo), 76 weeks; low/medium tau
 *   population 1,182; iADRS -6.02 vs -9.27, difference 3.25 (1.88-4.62), 35.1% slowing; CDR-SB 1.20 vs 1.88,
 *   difference -0.67 (-0.95 to -0.40), 37% slowing; combined population iADRS 22.3% and CDR-SB 28.9% slowing;
 *   ARIA-E 24.0% vs 1.9%, any ARIA 36.8% vs 14.9%, symptomatic ARIA-E 6.1% vs 0.1%; deaths 16 (1.9%) vs 10 (1.1%),
 *   three donanemab deaths (0.4%) considered treatment related; infusion-related reactions 8.7% vs 0.5%;
 *   39% lower risk of progression on global CDR (HR 0.61) and 47% vs 29% stable on CDR-SB at 12 months.
 * - Prices and labels: lecanemab about $26,500 a year, donanemab about $32,000; lecanemab approved US January 2023
 *   (accelerated) and July 2023 (traditional), EU April 2025 restricted to patients with one or no ApoE4 copy,
 *   UK MHRA August 2024 excluding ApoE4 homozygotes, with NICE calling the benefit small and the NHS declining to
 *   fund it; donanemab approved US July 2024, UK October 2024, EU September 2025 after an initial CHMP refusal.
 * - Aducanumab: approved 2021 on plaque removal, priced at $56,000 a year, with none of the 11 advisory committee
 *   members recommending approval.
 */
const CDR_SB_MAX = 18
const LECANEMAB_DRUG = 1.21
const LECANEMAB_PLACEBO = 1.66
const LECANEMAB_ARIA_E = 0.126
const LECANEMAB_ARIA_E_PLACEBO = 0.017
const DONANEMAB_CDR_DRUG = 1.2
const DONANEMAB_CDR_PLACEBO = 1.88
const MCID_LOW = 0.98
const MCID_HIGH = 1.63

/** Claims in the amyloid debate and which side they support, for the matching problem. */
const CLAIMS = [
  { claim: 'people with Down syndrome, who carry an extra copy of the APP gene on chromosome 21, develop Alzheimer-like disease by about age 40', side: 'evidence that amyloid is upstream in the causal chain' },
  { claim: 'plaque load in the brain correlates poorly with neuron loss, and many cognitively normal older people have plaques', side: 'evidence that amyloid is not sufficient on its own to explain the dementia' },
  { claim: 'removing amyloid with an antibody slowed decline on several independent clinical scales in two large randomised trials', side: 'evidence that amyloid is on the causal path, since changing it changed the clinical course' },
  { claim: 'the measured slowing, about 0.45 points on an 18-point scale over 18 months, is below published estimates of a clinically important difference', side: 'evidence that the effect, though real, may be too small for a patient or carer to notice' },
]

const percentSlowing = (drug: number, placebo: number) => ((placebo - drug) / placebo) * 100

export const caseAlzheimers: Topic = {
  id: 'l9-case-alzheimers',
  level: 9,
  unit: 'cases',
  title: 'Case: Alzheimer\'s antibodies',
  summary:
    'Two antibodies clear amyloid from the brain and slow decline by a fraction of a point on an 18-point scale. What that establishes about the amyloid hypothesis, and why clinicians disagree about whether it helps patients.',
  prereqs: ['l9-biomarkers', 'l9-transport'],
  minutes: 26,
  confidence: 'contested',
  why: `A family hears that a medicine slows decline. Does that mean a person regained an ability, stayed the
same, or lost ground more slowly? Start by reading the direction of change in each group before comparing
the groups.`,
  body: [
    {
      kind: 'text',
      md: `A 72-year-old notices she is repeating herself. Testing puts her in the range called mild cognitive
impairment; a brain scan using a tracer that sticks to amyloid lights up; a spinal fluid test shows the pattern seen
in Alzheimer's disease. On the standard clinical staging instrument, the **CDR-SB** (Clinical Dementia Rating, sum of
boxes), she scores in the low single digits. The scale runs from 0 to 18: six domains, memory, orientation, judgement,
community affairs, home and hobbies, and personal care, each scored 0 to 3 by interviewing the patient and someone who
knows her.

Untreated, people at this stage worsen by one or two points on that scale over 18 months, and keep going.

Two antibodies, approved in the US in 2023 and 2024, clear amyloid out of her brain. The question this topic is about
is what they do for her.`,
    },
    {
      kind: 'text',
      md: `## The amyloid hypothesis, as a causal chain

**Amyloid-beta** is a fragment cut out of a larger membrane protein, **APP** (amyloid precursor protein), by enzymes
including a complex containing the **presenilins**. The fragment aggregates: first into small soluble assemblies
(oligomers and protofibrils), later into the insoluble plaques seen in the brain at autopsy since Alzheimer described
them in 1906.

The hypothesis says that this aggregation is the first domino, and that everything else follows from it: **tau**
(a protein that normally stabilises the internal scaffolding of a neuron) coming loose and knotting into tangles
inside cells, then inflammation, synapse loss and dementia.

**The strongest evidence for it is genetic**, which is the kind of evidence Level 9's target topic argued is worth
most. The *APP* gene sits on chromosome 21; people with Down syndrome carry an extra copy of that chromosome, and
develop Alzheimer-like disease by about the age of 40. Mutations in *APP* and in the presenilin genes cause
early-onset familial Alzheimer's disease. Nature's own experiments point at amyloid.

**The evidence against is pathological.** Plaque load correlates poorly with neuron loss. Many cognitively normal
older people have plaques and tangles. Not every brain with the clinical disease shows the expected pathology. Glucose
hypometabolism appears before symptoms, and tau pathology tracks cognitive decline better than amyloid does, which
supports arguments that tau or something upstream of both is the driver.

And for two decades the practical evidence pointed the same way: amyloid-targeting drugs repeatedly failed to show
clinical benefit, which is the background against which the next section has to be read.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Note the structure of the disagreement. Almost nobody argues that amyloid is irrelevant. The dispute is
whether it is the **driver**, in which case removing it should change the disease, or an early **accomplice** that
sets off processes which then run on their own, in which case removing it late changes little. These two models
predict different effect sizes, not different directions, which is why the argument turns on magnitudes.`,
    },
    {
      kind: 'text',
      md: `## What the two trials measured

**Lecanemab** binds amyloid **protofibrils**, the soluble intermediate assemblies, rather than only finished plaque.
**CLARITY-AD** randomised **1,795** people with early Alzheimer's disease 1:1 to lecanemab 10 mg/kg every two weeks or
placebo, for 18 months.

| CLARITY-AD | Lecanemab | Placebo |
|---|---|---|
| CDR-SB change over 18 months | +${LECANEMAB_DRUG} | +${LECANEMAB_PLACEBO} |
| Difference | **-0.45** (95% CI -0.67 to -0.23), P < 0.001 | |
| Expressed as | **27% slowing** of decline | |
| ARIA-E (brain swelling on MRI) | 12.6% | 1.7% |
| ARIA-H (brain microhaemorrhage) | 17.3% | 9.0% |
| Infusion-related reactions | 26.4% | 7.4% |
| Stopped the drug for adverse events | 6.9% | 2.9% |

**Donanemab** targets deposited plaque. **TRAILBLAZER-ALZ 2** randomised **1,736** people, with a pre-specified
primary analysis in the **1,182** with low or medium tau burden on a scan, over 76 weeks.

| TRAILBLAZER-ALZ 2 (low/medium tau) | Donanemab | Placebo |
|---|---|---|
| iADRS change (integrated cognition and function) | -6.02 | -9.27 |
| Difference | **3.25** (95% CI 1.88-4.62), **35.1% slowing** | |
| CDR-SB change | +${DONANEMAB_CDR_DRUG} | +${DONANEMAB_CDR_PLACEBO} |
| Difference | **-0.67** (-0.95 to -0.40), 36-37% slowing depending on the analysis model | |
| ARIA-E | 24.0% | 1.9% |
| Any ARIA | 36.8% | 14.9% |
| Symptomatic ARIA-E | 6.1% | 0.1% |
| Deaths | 16 (1.9%) | 10 (1.1%) |

In the whole randomised population, rather than the low-tau subset, donanemab's slowing was **22.3%** on iADRS and
**28.9%** on CDR-SB.

Both trials met their primary endpoints with small p-values, in populations of nearly two thousand, on scales with
decades of use. Nothing about the statistics is marginal.`,
    },
    {
      kind: 'check',
      prompt: `Read the two changes from baseline in CLARITY-AD. If higher scores mean greater difficulty, did either
group improve on average? Which comparison produces the headline about slowing?`,
      figure: { kind: 'decline', placebo: LECANEMAB_PLACEBO, treated: LECANEMAB_DRUG },
      explanation: `Both changes point towards greater difficulty. The treated group worsened less on average. The headline
divides the gap between those changes by the worsening in the placebo group. It cannot tell us how many
individuals felt an improvement.`,
    },
    {
      kind: 'text',
      md: `## Reading "27% slowing"

This is where most of the public argument lives, and it is an arithmetic point.

The percentage is not 27% of the disease. It is 27% of the **decline observed over 18 months in the placebo arm**:

$$\\frac{1.66 - 1.21}{1.66} = ${fmt((LECANEMAB_PLACEBO - LECANEMAB_DRUG) / LECANEMAB_PLACEBO, 3)}$$

The thing being reduced by a quarter is itself small, because 18 months is short compared with a disease that runs
for a decade. In absolute terms the difference is **0.45 points on an 18-point scale**: ${fmt((0.45 / CDR_SB_MAX) * 100, 2)}% of
the scale's range. The scale moves in half-point steps early in the disease, so the difference between group means is smaller than one scoring step.
A mean difference does not tell us the change experienced by any one person.

Three ways to express the same number, all accurate:

| Framing | Statement |
|---|---|
| Relative | decline slowed by 27% |
| Absolute | 0.45 points less worsening on an 18-point scale over 18 months |
| Time | roughly five months of decline deferred, if decline is linear |

The time framing is a genuine attempt to make the number meaningful, and it is also the one that smuggles in an
assumption: that the effect continues to accumulate linearly, which an 18-month trial cannot establish. If the drug
delays the disease, the gap widens with years of treatment; if it produces a one-off shift, it does not. Both the
open-label extensions and the mechanistic argument are offered for the first reading, and neither settles it.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `0.45 points on CDR-SB over 18 months, as a difference between two arms' *mean* changes. The figures it gets
compared with are a different kind of quantity. The ${MCID_LOW} (mild cognitive impairment due to Alzheimer's) and
${MCID_HIGH} (mild Alzheimer's) that critics quote are the average CDR-SB change *within one patient* between
consecutive visits, in visits where a clinician had recorded meaningful decline, measured in an observational cohort
by a sponsor's researchers; that paper's own stated thresholds are the rounded 1 and 2 points, and it cautions that
its estimates may not suit individual-level interpretation either. Another sponsor's estimate is 1 to 2.5 points over
a year. **No group-level, between-arm threshold has been established for CDR-SB**, and the review cited here says
plainly that within-individual thresholds "are not intended to define clinical meaningfulness of between-group
differences", in either direction. The absence of an agreed group-level number is itself part of the dispute.`,
    },
    {
      kind: 'text',
      md: `## The case for taking the result seriously

- **Two independent antibodies, two large randomised trials, consistent direction and similar magnitudes**, on
  cognitive and functional scales that are scored separately. Donanemab's result is somewhat larger than
  lecanemab's, with a CDR-SB difference of 0.67.
- **The effect appears across endpoints**, not only the primary: donanemab reported a 39% lower risk of progressing
  on global CDR staging (hazard ratio 0.61) and 47% of patients stable on CDR-SB at 12 months against 29% on
  placebo.
- **This is the first time anything has moved the clinical course of this disease**, after decades of failures. If
  amyloid were a bystander, removing it ought to have done nothing.
- **The mechanism is confirmed in the right currency.** Amyloid imaging shows the target is being cleared, so this is
  not a drug whose engagement is in doubt.
- **The magnitude is not agreed to be too small.** The same review that reports the absence of a group-level
  threshold also records that many Alzheimer's specialists regard a slowing of about half a point on CDR-SB as likely
  to be tangible, on the ground that 0.5 is the step size of the scale in early disease. And the interval around
  lecanemab's estimate runs from 0.23 to 0.67, so the data are also compatible with donanemab's larger figure.`,
    },
    {
      kind: 'text',
      md: `## The case against treating it as a solved problem

- **The magnitude is below the published estimates of clinical importance.** A 0.45-point group difference sits under
  the 0.98-1.63 range the sponsors' own analyses produced, and critics argue that an effect this size would not be
  noticed by a patient or a carer. Hold two things about this comparison at once: those estimates are within-patient
  change magnitudes rather than between-arm thresholds, so it is not a comparison of like with like; and nobody has
  published a between-arm threshold to put in their place, so the critics' number is the only quantitative benchmark
  on offer.
- **The trials may have been partly unblinded.** A fifth to a third of treated patients had a visible MRI
  abnormality, and a quarter had infusion reactions. CDR-SB, iADRS and functional scales are built from interviews
  with patients and caregivers, which is exactly the kind of endpoint expectation can move. Censoring data after ARIA
  breaks randomisation, so the sensitivity analyses offered do not settle the question either. Lecanemab's own
  sensitivity analysis imputing missing data from placebo gave 0.39 instead of 0.45, and dropout was 17.2%.
- **The safety burden is real.** Lecanemab: ARIA-E 12.6% against 1.7%, symptomatic in 2.8%, macrohaemorrhage 0.6%
  against 0.1%. Donanemab: any ARIA 36.8% against 14.9%, symptomatic ARIA-E 6.1%, and 16 deaths (1.9%) against 10
  (1.1%), with three donanemab deaths judged treatment related. Risk is concentrated in carriers of two copies of
  **ApoE4**, the common variant of the *APOE* gene that is the strongest genetic risk factor for late-onset
  Alzheimer's disease, which is why European and UK labels exclude ApoE4 homozygotes (people with two copies) and
  recommend genotyping before treatment.
- **Generalisability is unproven.** Enrolment was not representative of the patients who have the disease: in the
  US portion of CLARITY-AD, 4.5% of randomised patients were Black and 22.5% Hispanic, on the figures in the
  commentary cited below. Trial patients were also
  managed in specialist centres with amyloid imaging or spinal fluid testing, repeated MRI and fortnightly
  infusions, and the commentary cited here argues that results obtained that way may not carry over to ordinary
  practice.
- **Independent reviews are unconvinced.** A 2026 meta-analysis and a 2026 Cochrane review concluded there was no
  effect or at best a small one; NICE described the benefit as small and the NHS declined to fund lecanemab.`,
    },
    {
      kind: 'text',
      md: `## What ARIA is, and why it matters beyond safety

**ARIA** is amyloid-related imaging abnormality: fluid leaking into brain tissue (ARIA-E, oedema) or small bleeds
(ARIA-H, haemorrhage), seen on MRI. The accepted explanation connects it directly to the mechanism. Amyloid is
deposited not only in brain tissue but in the walls of small vessels; an antibody that recruits immune clearance of
that deposit weakens the vessel wall while it is being cleared. On that account ARIA is evidence the drug is doing
what it is supposed to do, which is an uncomfortable position: the marker of efficacy and the mechanism of harm are
the same process.

It also puts the transport unit's problem in a new light. Only a small fraction of an injected antibody crosses the
blood-brain barrier at all, so these drugs are given at 10 mg/kg every two weeks to get enough into the brain, and
the dose that achieves brain clearance is also the dose that produces vascular effects. A molecule that reached the
brain more efficiently could in principle separate the two.`,
    },
    {
      kind: 'text',
      md: `## What this says about the amyloid hypothesis

The honest summary, as of 2026, has three parts.

1. **Amyloid is on the causal path.** Removing it changes the clinical course measurably. That is a real result, and
   before 2021 it was an open question.
2. **Amyloid is not the whole disease.** If it were, clearing it in early disease should do much more than defer a
   fraction of a point of decline over 18 months. Whether the ceiling is the timing (too late), the target (plaque
   versus soluble species), the depth of clearance, or the existence of parallel drivers such as tau, is unresolved.
3. **The commercial and clinical questions are different from the scientific one.** A drug can be mechanistically
   important and clinically marginal. Which it is here depends on a judgement about whether 0.45 points matters and
   whether the effect accumulates, and that judgement is where clinicians, regulators and payers have openly
   diverged: the US approved both antibodies, the EU approved them with ApoE4
   restrictions, and in England the National Institute for Health and Care Excellence (NICE), which decides what the
   health service pays for, called the benefit too small to justify the cost, so the NHS does not fund lecanemab.

The predecessor of these drugs is the cautionary note. Aducanumab was approved in 2021 on **amyloid plaque
removal**, after ten of the eleven outside experts on the FDA's advisory committee had voted against approval, at
\\$56,000 a year. Its two phase 3 trials disagreed with each other: one showed about 22-23% slowing of decline at the
high dose, the other a non-significant 2%. Its ARIA rates were higher than either successor's (ARIA-E 35% against
3%), its European application was withdrawn after rejection, and its maker abandoned commercial development in
January 2024. The field
then did what the biomarkers topic says you must do: it stopped accepting the plaque surrogate and ran trials with
clinical endpoints. Those trials are what this topic is about, and they are why the current argument is about an
effect size rather than about a scan.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Two questions, kept separate: **does amyloid cause the disease** (the trials say it contributes, and that is
new information), and **do these drugs help patients enough to justify their risks and logistics** (an effect of 0.45
to 0.67 points on an 18-point scale against ARIA in 12-37% of patients, which is a judgement, not a calculation).
Almost every confused argument about this subject comes from treating one question's answer as the other's.`,
    },
  ],
  worked: {
    problem: `CLARITY-AD reported CDR-SB worsening of 1.21 on lecanemab and 1.66 on placebo over 18 months.
(a) Compute the percent slowing. (b) Express the difference as a fraction of the 18-point scale. (c) If decline is
linear and the effect accumulates, how long would treatment take to defer 1.0 point of decline?`,
    steps: [
      `(a) $(1.66 - 1.21)/1.66 = ${fmt((LECANEMAB_PLACEBO - LECANEMAB_DRUG) / LECANEMAB_PLACEBO, 3)}$, i.e. ${fmt(percentSlowing(LECANEMAB_DRUG, LECANEMAB_PLACEBO), 3)}%.`,
      `(b) $0.45/18 = ${fmt(0.45 / CDR_SB_MAX, 4)}$, i.e. ${fmt((0.45 / CDR_SB_MAX) * 100, 3)}% of the range of the scale.`,
      `(c) The trial accrued 0.45 points of difference in 18 months, so 1.0 point needs $18 \\times 1.0/0.45 = ${fmt(18 / 0.45, 3)}$ months.`,
      `That is ${fmt(18 / 0.45 / 12, 2)} years of continuous treatment to reach the lower end of the published estimates of a clinically important difference, **assuming** the difference keeps accumulating at the same rate. The trial cannot test that assumption, because it lasted 18 months.`,
    ],
    answer: `${fmt(percentSlowing(LECANEMAB_DRUG, LECANEMAB_PLACEBO), 3)}% slowing; 0.45 points is ${fmt((0.45 / CDR_SB_MAX) * 100, 2)}% of the scale; about ${fmt(18 / 0.45 / 12, 2)} years to defer one point if the effect accumulates linearly. The last number is the crux of the dispute and the one the data do not supply.`,
  },
  problems: [
    {
      id: 'percent-slowing',
      make(rng) {
        const placebo = rng.pick([1.66, 1.88, 2.42, 1.5])
        const drug = rng.pick([1.21, 1.2, 1.72, 1.1])
        const safeDrug = drug >= placebo ? placebo * 0.75 : drug
        return {
          kind: 'numeric',
          prompt: `A trial reports worsening on a clinical scale of ${fmt(safeDrug, 3)} points on the drug and
${placebo} points on placebo over 18 months. What percentage slowing of decline is that?`,
          answer: percentSlowing(safeDrug, placebo),
          unit: '%',
          tolerance: 0.03,
          solution: `$(${placebo} - ${fmt(safeDrug, 3)})/${placebo} = ${fmt((placebo - safeDrug) / placebo, 3)}$, i.e. ${fmt(percentSlowing(safeDrug, placebo), 3)}%.
The percentage is a fraction of the decline seen in 18 months of placebo, not a fraction of the disease.`,
        }
      },
    },
    {
      id: 'fraction-of-scale',
      make(rng) {
        const scales = [
          { scale: CDR_SB_MAX, name: 'CDR-SB (0-18)', differences: [0.45, 0.39, 0.67, 0.68] },
          { scale: 30, name: 'a 30-point cognitive screen', differences: [0.5, 0.8, 1.2] },
          { scale: 144, name: 'the iADRS (0-144)', differences: [2.92, 3.25, 4.5] },
        ]
        const chosen = rng.pick(scales)
        const scale = chosen.scale
        const scaleName = chosen.name
        const difference = rng.pick(chosen.differences)
        return {
          kind: 'numeric',
          prompt: `A between-group difference of ${difference} points is reported on ${scaleName}. What percentage of
the scale's full range is that?`,
          answer: (difference / scale) * 100,
          unit: '%',
          tolerance: 0.03,
          solution: `$${difference}/${scale} = ${fmt(difference / scale, 4)}$, i.e. ${fmt((difference / scale) * 100, 3)}%.
Expressing a result against the scale's range is a useful corrective to percent-slowing language, though it is not
the whole story either: what matters clinically is the difference relative to what patients notice, not relative to
the scale's arbitrary maximum.`,
        }
      },
    },
    {
      id: 'aria-nnh',
      make(rng) {
        const drugRate = rng.pick([LECANEMAB_ARIA_E, 0.24, 0.368, 0.173])
        const placeboRate = rng.pick([LECANEMAB_ARIA_E_PLACEBO, 0.019, 0.149, 0.09])
        const safePlacebo = placeboRate >= drugRate ? drugRate / 3 : placeboRate
        const nnh = 1 / (drugRate - safePlacebo)
        return {
          kind: 'numeric',
          prompt: `An imaging abnormality occurs in ${fmt(drugRate * 100, 3)}% of treated patients and
${fmt(safePlacebo * 100, 3)}% of placebo patients. How many patients must be treated for one extra patient to
develop it (the number needed to harm)?`,
          answer: nnh,
          unit: 'patients',
          tolerance: 0.03,
          hint: `Find the excess risk as a proportion. How many people would it take for that excess to add up to one expected case?`,
          solution: `Excess risk $= ${fmt(drugRate - safePlacebo, 4)}$, so NNH $= 1/${fmt(drugRate - safePlacebo, 4)} = ${fmt(nnh, 3)}$ patients.
For lecanemab's ARIA-E (12.6% against 1.7%) that is about ${fmt(1 / (LECANEMAB_ARIA_E - LECANEMAB_ARIA_E_PLACEBO), 2)} patients
treated per extra case; the benefit side of the same trial was a 0.45-point difference on an 18-point scale.`,
        }
      },
    },
    {
      id: 'time-to-mcid',
      make(rng) {
        const perTrial = rng.pick([0.45, 0.39, 0.67])
        const mcid = rng.pick([MCID_LOW, MCID_HIGH, 1.0])
        const months = (18 * mcid) / perTrial
        return {
          kind: 'numeric',
          prompt: `A trial accrued a between-group difference of ${perTrial} points over 18 months. Assuming the
difference keeps accumulating at the same rate, how many months of treatment would be needed to reach a difference of
${mcid} points?`,
          answer: months,
          unit: 'months',
          tolerance: 0.03,
          solution: `$18 \\times ${mcid}/${perTrial} = ${fmt(months, 3)}$ months, about ${fmt(months / 12, 2)} years.
The linearity assumption is doing the work: an 18-month trial cannot tell you whether the gap widens with time or
plateaus, and the answer decides whether these drugs defer the disease or merely shift it once.`,
        }
      },
    },
    {
      id: 'mortality-difference',
      make(rng) {
        const drugDeaths = rng.pick([16, 12, 20])
        const drugN = 860
        const placeboDeaths = rng.pick([10, 8])
        const placeboN = 876
        const difference = (drugDeaths / drugN - placeboDeaths / placeboN) * 100
        return {
          kind: 'numeric',
          prompt: `In a trial, ${drugDeaths} of ${drugN} patients on the drug and ${placeboDeaths} of ${placeboN} on
placebo died. What is the difference in mortality, in percentage points?`,
          answer: difference,
          unit: 'percentage points',
          tolerance: 0.03,
          solution: `$${drugDeaths}/${drugN} = ${fmt((drugDeaths / drugN) * 100, 3)}\\%$ and
$${placeboDeaths}/${placeboN} = ${fmt((placeboDeaths / placeboN) * 100, 3)}\\%$, a difference of ${fmt(difference, 3)} points.
TRAILBLAZER-ALZ 2's own figures were 16/860 (1.9%) against 10/876 (1.1%), with three deaths judged treatment related.
With counts this small the comparison is imprecise, which is exactly why it cannot be dismissed either.`,
        }
      },
    },
    {
      id: 'claim-side',
      make(rng) {
        const index = rng.int(0, CLAIMS.length - 1)
        const target = CLAIMS[index]
        const options = rng.shuffle(CLAIMS).map((item) => item.side)
        return {
          kind: 'choice',
          prompt: `What does this observation support: ${target.claim}?`,
          options,
          correct: options.indexOf(target.side),
          solution: `${target.claim} is ${target.side}. The amyloid debate is not for and against a single claim; each
of these observations constrains a different part of the causal chain.`,
        }
      },
    },
    {
      id: 'what-27-percent-means',
      make() {
        return {
          kind: 'choice',
          prompt: `Lecanemab "slowed decline by 27%". What exactly does that number describe?`,
          options: [
            'The difference between arms as a fraction of the decline the placebo arm underwent over the trial\'s 18 months: 0.45 of 1.66 points on an 18-point scale.',
            'That 27% of patients did not decline at all.',
            'That patients retained 27% more cognitive function than they otherwise would have.',
            'That the disease progressed 27% slower over the patient\'s remaining lifetime.',
          ],
          correct: 0,
          solution: `The denominator is 18 months of placebo-arm decline, which is a small quantity in a disease
lasting years. The same result in absolute terms is 0.45 points on a scale running 0 to 18, and in time terms roughly
five months of decline deferred if the effect accumulates linearly.`,
        }
      },
    },
    {
      id: 'unblinding-concern',
      make() {
        return {
          kind: 'choice',
          prompt: `Why do critics argue that ARIA rates of 12-37% could matter for the interpretation of these trials,
and not only for safety?`,
          options: [
            'The primary endpoints are built from interviews with patients and caregivers, so patients who learn they are on active drug, through an MRI finding or an infusion reaction, could report differently; and analyses that censor data after ARIA break the randomisation.',
            'ARIA directly improves cognition, inflating the drug\'s apparent benefit.',
            'ARIA means the antibody never reached the brain.',
            'Patients with ARIA were excluded from the analysis, which removed the sickest patients from the placebo arm.',
          ],
          correct: 0,
          solution: `This is the blinding argument from the trials topic, applied to a subjective endpoint. It is an
argument about a possible bias of unknown size, not a demonstration that the effect is an artefact; it is unresolved
because the obvious analyses to check it destroy the comparison they are meant to test.`,
        }
      },
    },
    {
      id: 'amyloid-status-explain',
      make() {
        return {
          kind: 'explain',
          prompt: `Someone says: "These trials prove the amyloid hypothesis." Someone else says: "These trials refute
it." Using the actual numbers, say what the trials do establish, what they leave open, and why both statements are
too strong.`,
          modelAnswer: `What they establish: removing amyloid changes the clinical course. Two independent antibodies in
randomised trials of about 1,800 and 1,700 patients produced differences of 0.45 points (lecanemab, CDR-SB, 18 months)
and 0.67 points (donanemab, CDR-SB, low/medium tau) with small p-values, alongside confirmed clearance of the target
on amyloid imaging. Before this, it was possible that amyloid was a bystander; that position is now much harder to
hold, because changing the putative cause changed the outcome.

What they leave open: whether amyloid is the main driver. If it were, clearing it in early disease should do more than
defer a fraction of a point on an 18-point scale over 18 months. The ceiling could be timing, the species targeted,
the depth of clearance, or parallel drivers such as tau, which tracks cognition better than amyloid does. Nothing in
these trials distinguishes among those.

Why "proves" is too strong: the effect sizes sit below published estimates of a clinically important difference
(0.98 and 1.63 in one sponsor's analysis, which are within-patient change magnitudes rather than between-arm
thresholds, so the comparison is indicative and not decisive), no group-level threshold has been established at all, a 17.2% dropout and a sensitivity analysis giving 0.39 instead of 0.45 show the result
depends somewhat on handling of missing data, and ARIA in 12-37% of treated patients may have partly unblinded
endpoints that are built from caregiver interviews.

Why "refutes" is too strong: a small effect in the predicted direction, replicated across two drugs, several scales
and a progression analysis (hazard ratio 0.61 on global CDR staging for donanemab), is not the signature of a false
mechanism. A mechanism can be genuine and a drug marginal.

The useful conclusion is the one the biomarkers topic sets up: amyloid has graduated from a correlate to a
demonstrated link on the causal path, and its quantitative importance is still being measured.`,
          solution:
            'The trials establish that removing amyloid changes the clinical course (0.45 and 0.67 points on CDR-SB), which places amyloid on the causal path; they leave open whether it is the main driver, since the effect is small, below published clinical-importance estimates, and possibly affected by partial unblinding through ARIA.',
          rubric: [
            'States that removing amyloid changed clinical outcomes measurably, with the actual effect sizes',
            'Notes that the magnitude is small relative to published clinical-importance estimates, and that no group-level threshold is agreed',
            'Raises at least one methodological caveat (ARIA and unblinding, dropout, or the missing-data sensitivity analysis)',
            'Separates the scientific claim about causation from the clinical claim about benefit',
          ],
        }
      },
    },
  ],
  sources: [
    {
      title: 'van Dyck et al. (2023), Lecanemab in Early Alzheimer’s Disease, NEJM 388:9–21',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36449413/',
      detail: 'CLARITY-AD. Adjusted mean change in CDR-SB at 18 months of 1.21 on lecanemab and 1.66 on placebo, a difference of −0.45 points.',
    },
    {
      title: 'Andrews, Desai, Lai, Mostafa & Wang (2019), "Disease severity and minimal clinically important differences in clinical outcome assessments for Alzheimer\'s disease clinical trials", Alzheimer\'s & Dementia: TRCI 5:354',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6690415',
      detail:
        'The source of the 0.98 and 1.63 CDR-SB figures. Anchor-based analysis of the NACC Uniform Data Set, the anchor being whether a clinician recorded meaningful decline since the immediately preceding visit; 0.98 (MCI due to AD) and 1.63 (mild AD) are the mean CDR-SB changes between consecutive visits among visits so flagged, with distribution-based estimates used as a triangulation check and a global-CDR change as a sensitivity anchor. The paper states its MCIDs as the rounded +1 (MCI due to AD) and +2 (mild AD), says the estimates "might not be appropriate for interpretation of individual level findings", does not discuss between-arm group mean differences at all, and calls for validation against outcomes observed in contemporary trials.',
    },
    {
      title: 'Howard et al. (2023), commentary on lecanemab in CLARITY-AD, Nature Reviews Neurology',
      url: 'https://discovery.ucl.ac.uk/10169118/2/Howard_NRN_Lecanemab_MTRH.pdf',
      detail:
        'CDR-SB difference 0.45 points on the 18-point scale at 18 months; sensitivity analysis imputing missing data from placebo means gave 0.39 (P < 0.001); about 1,800 participants with 17.2% dropout; discontinuation for adverse events 6.9% vs 2.9%; ARIA-E 12.6% vs 1.7%, symptomatic ARIA-E 2.8%, ARIA-H 17.3% vs 9.0%, macrohaemorrhage 0.6% vs 0.1%, infusion-related reactions 26.4% vs 7.4%; exploratory progression hazard ratio 0.69; no deaths attributed to lecanemab during the trial, at least two in the open-label extension possibly involving anticoagulant or thrombolytic use; minimum clinically important difference estimates of 0.98 (MCI due to AD) and 1.63 (mild AD) attributed to a retrospective analysis of the NACC Uniform Data Set by Eli Lilly researchers, and 1-2.5 points over a year from Roche, without saying whether either is a within-individual or a group-level quantity; in the US portion of CLARITY-AD 4.5% of randomised patients were Black and 22.5% Hispanic, with more than 20% non-White across North America, Europe and Asia; argues the benefit is well below those thresholds and that unblinding through ARIA and infusion reactions is not addressed by the sensitivity analyses, which censor data after ARIA-E and cover neither ARIA-H nor infusion reactions.',
    },
    {
      title: 'Review of lecanemab clinical meaningfulness, Alzheimer\'s Research & Therapy (2024) 16:s13195-024-01412-z',
      url: 'https://link.springer.com/article/10.1186/s13195-024-01412-z',
      detail:
        'CLARITY-AD adjusted mean CDR-SB change 1.21 (lecanemab) vs 1.66 (placebo), difference -0.45 (95% CI -0.67 to -0.23), P < 0.001, reported as 27% slowing; states that thresholds for clinically meaningful group-level differences in the CLARITY-AD outcome measures have not been established and recommends developing stage-appropriate group-level ones; that individual-level thresholds "are not intended to define clinical meaningfulness of between-group differences" and that the reverse also holds; that CDR-SB moves in steps of at least 0.5 early in disease, so 0.5 points is the minimum for a noticeable change, and that many AD experts agree a 0.5-point slowing is likely tangible and clinically important; its table of within-individual thresholds covers other instruments, anchored on the Global Deterioration Scale and MCI-CGIC, not CDR-SB; donanemab TRAILBLAZER-ALZ 2 low/medium tau: 39% lower risk of progression on global CDR (HR 0.61, P < 0.001) and 47% vs 29% stable on CDR-SB at 12 months.',
    },
    {
      title: 'Sims et al. (2023), "Donanemab in early symptomatic Alzheimer disease: the TRAILBLAZER-ALZ 2 randomized clinical trial", JAMA 330:512',
      url: 'https://jamanetwork.com/journals/jama/fullarticle/2807533',
      detail:
        '1,736 randomised (860 donanemab, 876 placebo), 76 weeks of assessment with infusions every 4 weeks for up to 72 weeks; low/medium tau population 1,182; iADRS change -6.02 vs -9.27, difference 3.25 (95% CI 1.88-4.62), P < .001, 35.1% slowing (19.90-50.23); CDR-SB 1.20 vs 1.88, difference -0.67 (-0.95 to -0.40), P < .001, with 37.0% slowing in the NCS2 analysis; combined population iADRS 22.3% and CDR-SB 28.9% slowing; ARIA-E 205 (24.0%) vs 17-18 (1.9-2.1%), ARIA-H 19.7-31.4% vs 7.4-13.6%, any ARIA 36.8% vs 14.9%, symptomatic ARIA-E 6.1% vs 0.1%; infusion-related reactions 8.7% vs 0.5%; deaths 16 (1.9%) vs 10 (1.1%), three donanemab deaths (0.4%) considered treatment related.',
    },
    {
      title: 'Wikipedia, "Lecanemab"',
      url: 'https://en.wikipedia.org/wiki/Lecanemab',
      detail:
        'Humanised antibody derived from mAb158 recognising amyloid-beta protofibrils; CLARITY-AD 1,795 participants randomised 1:1 to placebo or 10 mg/kg every two weeks with CDR-SB decline at 18 months as the primary endpoint; statistically significant reduction in brain amyloid on PET at week 79; US accelerated approval January 2023 and traditional approval July 2023, subcutaneous maintenance August 2025; EU authorisation April 2025 restricted to people with one or no copy of ApoE4; UK MHRA August 2024 excluding ApoE4 homozygotes with genetic testing recommended; price $26,500 a year; a 2026 meta-analysis and 2026 Cochrane review found no effect or at best a small one; NICE called the benefit small and the NHS declined to cover it.',
    },
    {
      title: 'Wikipedia, "Donanemab"',
      url: 'https://en.wikipedia.org/wiki/Donanemab',
      detail:
        'Antibody attacking soluble and insoluble plaque; brain haemorrhage or swelling in 36.8% of donanemab patients vs 14.9% on placebo; ARIA can be fatal; US approval July 2024, UK October 2024, EU September 2025 after the CHMP recommended refusal in March 2025 and re-examined; list price $32,000 for a year of therapy.',
    },
    {
      title: 'Wikipedia, "Amyloid hypothesis"',
      url: 'https://en.wikipedia.org/wiki/Amyloid_hypothesis',
      detail:
        'APP gene on chromosome 21, with Down syndrome carrying an extra copy and showing Alzheimer-like disorders by about age 40; presenilins are components of the complex that processes APP; soluble oligomers proposed as the toxic species in newer versions; amyloid detectable first in cerebrospinal fluid and later by PET; described as the primary causative agent by a majority of researchers; counterarguments include plaque deposition correlating poorly with neuron loss, plaques and tangles in many older people, brains with disease but without expected pathology, tau-first models and glucose hypometabolism appearing before symptoms.',
    },
    {
      title: 'Wikipedia, "Aducanumab"',
      url: 'https://en.wikipedia.org/wiki/Aducanumab',
      detail:
        'Accelerated approval in 2021 on reduction of amyloid plaque on imaging; ten of eleven outside experts on the FDA advisory committee voted against approval in November 2020; launched at $56,000 a year, cut to $28,200 in December 2021; EMERGE showed about 22-23% slowing of decline at the high dose while ENGAGE showed a non-significant 2%; ARIA-E 35% vs 3%, ARIA-H microhaemorrhage 19% vs 7%, superficial siderosis 15% vs 2%, with brain swelling or bleeding in 41% of patients; EU marketing application withdrawn April 2022 after EMA rejection; commercial development abandoned January 2024.',
    },
    {
      title: 'Wikipedia, "Accelerated approval"',
      url: 'https://en.wikipedia.org/wiki/Accelerated_approval',
      detail:
        'Pathway created in 1992 using surrogate endpoints with required confirmatory trials; 2022 congressional investigation of aducanumab, priced at $56,000 a year and approved although none of the 11 advisory committee members recommended approval, with the label covering all Alzheimer\'s patients though testing was in early, mild disease.',
    },
  ],
}
