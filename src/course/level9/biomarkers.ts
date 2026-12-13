import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Biomarkers and surrogate endpoints.
 *
 * Local constants with sources (full citations in `sources`):
 * - CTT 2010: 26 trials, about 170,000 participants; per 1.0 mmol/L LDL reduction, major vascular events
 *   RR 0.78 (95% CI 0.76-0.80), i.e. 22% (20-24); all-cause mortality RR 0.90 (10%); ischaemic stroke RR 0.79
 *   (21%), against 16% for total first stroke, which is the figure the prose does NOT use.
 * - Cholesterol molar mass 386.664 g/mol, so 1 mmol/L = 38.7 mg/dL (Wikipedia, "Cholesterol").
 * - FOURIER: 27,564 patients, median LDL 92 -> 30 mg/dL (-59%); primary composite 11.3% -> 9.8%
 *   (reported as a 15% relative reduction); key secondary 7.4% -> 5.9% (20%); median follow-up 26 months.
 * - CAST: 1,498 patients (755 on encainide or flecainide, 743 on placebo); arrhythmic deaths 43 vs 16
 *   (P = 0.0004); nonarrhythmic cardiac deaths 17 vs 5; mean follow-up 10 months.
 * - Torcetrapib/ILLUMINATE: 7,500 per arm; 82 deaths on torcetrapib vs 51 on atorvastatin alone;
 *   stopped 2 December 2006; over $800 million spent to reach phase 3.
 * - ACCORD: 10,251 patients; achieved median HbA1c 6.4% vs 7.5%; 257 vs 203 deaths (1.41 vs 1.14 %/yr),
 *   HR 1.22 (1.01-1.46); primary composite HR 0.90 (0.78-1.04); severe hypoglycaemia 16.2% vs 5.1%;
 *   stopped February 2008 at a mean 3.5 years.
 * - Accelerated approval created 1992; of 46 cancer indications approved 2013-2017, 43% demonstrated
 *   clinical benefit within five years, 63% converted to regular approval, 22% were withdrawn.
 */
const CTT_RR_PER_MMOL = 0.78
const MGDL_PER_MMOL_CHOL = 386.664 / 10 // 1 mmol/L of cholesterol = 38.7 mg/dL
const CAST_DRUG = 755
const CAST_PLACEBO = 743
const CAST_DRUG_DEATHS = 43
const CAST_PLACEBO_DEATHS = 16

/** Surrogates and what happened when the clinical outcome was finally measured, for the matching problem. */
const SURROGATES = [
  {
    marker: 'LDL cholesterol, lowered by a statin',
    outcome: 'the predicted reduction in heart attacks and strokes appeared, about 22% per 1 mmol/L, in trial after trial',
  },
  {
    marker: 'premature ventricular beats, suppressed by flecainide after a heart attack',
    outcome: 'the beats went away and deaths from arrhythmia nearly tripled',
  },
  {
    marker: 'HDL cholesterol, raised by torcetrapib',
    outcome: 'HDL rose, and the trial was stopped early for excess deaths',
  },
  {
    marker: 'HbA1c, driven below 6.5% with whatever combination of drugs it took',
    outcome: 'the sugar target was met and all-cause mortality went up by about a fifth',
  },
]

export const biomarkers: Topic = {
  id: 'l9-biomarkers',
  level: 9,
  unit: 'evidence',
  title: 'Biomarkers and surrogate endpoints',
  summary:
    'Why trials measure cholesterol instead of heart attacks, what a surrogate has to satisfy to be trusted, and four cases where the marker moved and the patients did not benefit.',
  prereqs: ['l9-fix'],
  minutes: 22,
  why: `Imagine a heart monitor showing a steadier rhythm while more patients die. How could a measurement improve
while the outcome gets worse? That puzzle is why the choice of what to count can decide what a trial
teaches us.`,
  body: [
    {
      kind: 'text',
      md: `In the 1980s a cardiologist fitted a patient who had survived a heart attack with a tape recorder for his
heartbeat. The tape showed **premature ventricular contractions**: extra beats fired by the ventricle itself,
out of turn. Patients with many of these extra beats were known to die suddenly more often than patients with few.

There were drugs that abolished them. Flecainide and encainide, both sodium-channel blockers, could take a tape
full of extra beats and make it almost clean. They were given to patients after heart attacks on the strength of the
cleaned-up tape.

Then somebody ran the trial.`,
    },
    {
      kind: 'text',
      md: `The **Cardiac Arrhythmia Suppression Trial** gave 1,498 patients who had survived a heart attack either one
of those drugs or a placebo, and counted deaths rather than extra beats. At a mean of 10 months there had been
**43 deaths from arrhythmia among the 755 patients on a drug and 16 among the 743 on placebo**, plus 17 versus 5
other cardiac deaths. The drugs did exactly what they were designed to do to the heartbeat, and multiplied the rate
of the death they were given to prevent by about two and a half.

The extra beats were a **biomarker**: something measurable that tracks a disease. They were being used as a
**surrogate endpoint**: a measurement accepted in place of the outcome that matters, on the assumption that moving
it moves the outcome. The assumption was wrong, and it was wrong in the worst possible direction.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `CAST: arrhythmic deaths $43/755 = ${fmt((CAST_DRUG_DEATHS / CAST_DRUG) * 100)}\\%$ on drug against
$16/743 = ${fmt((CAST_PLACEBO_DEATHS / CAST_PLACEBO) * 100)}\\%$ on placebo, a risk ratio of about
${num((CAST_DRUG_DEATHS / CAST_DRUG) / (CAST_PLACEBO_DEATHS / CAST_PLACEBO), 2)}. The surrogate improved; the patients died.`,
    },
    {
      kind: 'text',
      md: `## Why anyone uses a surrogate at all

Because the real endpoint is slow and rare. Suppose you want to know whether a cholesterol drug prevents heart
attacks in people whose yearly risk of one is 2%. In a year, a thousand patients give you about 20 events in each
arm, and a difference of a few events is noise. You need thousands of patients followed for years, which means a
trial that costs hundreds of millions and reports when the patent is half gone.

The same drug changes the cholesterol in the blood within six weeks, measurably, in twenty people.

That is the whole appeal. A surrogate converts a question about rare future events into a question about a
quantity you can measure now, in few people, with small error bars. The price is that you have to be right about
the link.`,
    },
    {
      kind: 'check',
      prompt: `A blood measurement predicts who will become ill. What would you need to see before trusting a change in
that measurement as evidence that a treatment helps?`,
      explanation: `The prediction compares people. The treatment claim compares outcomes under different interventions. Look
for trials in the relevant setting where effects on the measurement reliably predict effects on outcomes
patients experience.`,
    },
    {
      kind: 'text',
      md: `## What the link has to satisfy

Write the causal chain the way Level 9 has been writing them all along:

$$\\text{drug} \\;\\longrightarrow\\; \\text{surrogate} \\;\\longrightarrow\\; \\text{clinical outcome}$$

For the surrogate to be trustworthy, two separate things must hold.

1. **The surrogate is on the causal path.** Not merely correlated with the outcome: actually a link in the chain
   that produces it. People with many extra beats die more often, which makes the beats a good *predictor* of risk.
   They were never shown to be a *cause* of that risk, and in fact both were effects of a damaged, electrically
   unstable ventricle.
2. **The surrogate captures essentially the whole effect of the drug.** A drug is not a scalpel. It has other
   arrows out of it, and one of them can go straight to the outcome, bypassing the surrogate:

$$\\text{drug} \\longrightarrow \\text{surrogate} \\longrightarrow \\text{outcome}, \\qquad
\\text{drug} \\longrightarrow\\!\\!\\!\\!\\!\\!\\!\\longrightarrow \\text{outcome}$$

Flecainide failed the second condition catastrophically: blocking sodium channels does suppress the extra beats,
and it also makes scarred heart muscle conduct worse, which turns a survivable arrhythmia into a fatal one. The
bypass arrow was larger than the intended one.

This pair of conditions is the content of what statisticians call the **Prentice criteria**: a valid surrogate must
be a correlate of the true endpoint *and* fully capture the treatment's effect on it. Correlation on its own, in
untreated people, buys you nothing.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A biomarker that predicts outcome in untreated patients is a *prognostic* marker, and almost every disease
has several. That is a statement about the disease. A surrogate endpoint is a statement about **drugs**: that
whatever moves this marker moves the outcome by the implied amount. The second does not follow from the first.`,
    },
    {
      kind: 'text',
      md: `## A surrogate that works: LDL cholesterol

**LDL** is low-density lipoprotein: a particle a few tens of nanometres across that carries cholesterol through the
blood and deposits it in artery walls, where it drives the plaques that cause heart attacks and strokes. Its
concentration is quoted either as millimoles of cholesterol per litre or as milligrams per decilitre; since
cholesterol has a molar mass of 386.7 g/mol, 1 mmol/L is ${fmt(MGDL_PER_MMOL_CHOL, 3)} mg/dL.

The Cholesterol Treatment Trialists' collaboration pooled **26 randomised trials and about 170,000 participants**
treated mostly with **statins**, drugs that block an enzyme of cholesterol synthesis in the liver and so make liver
cells pull LDL out of the blood,
and found a startlingly simple result. Per **1.0 mmol/L** that LDL was lowered, major vascular events fell by
**22%** (risk ratio 0.78, 95% CI 0.76-0.80), all-cause mortality by about **10%**, and ischaemic stroke by about
**21%**. The relation held across trials with different drugs, different doses and different baseline risks: what
mattered was how far the LDL came down.

That is what a validated surrogate looks like. The effect per unit of marker is stable across interventions, which
is exactly the claim a surrogate makes.`,
    },
    {
      kind: 'text',
      md: `### The test that mattered: a new mechanism

A sceptic could still say that statins happen to be good drugs and LDL happens to come along for the ride. The
honest test is to lower LDL a completely different way and see whether the events follow.

Level 8 met PCSK9: people carrying loss-of-function variants have low LDL and low rates of heart disease for life.
An antibody against PCSK9 (evolocumab) does the same thing pharmacologically. In the **FOURIER** trial,
**27,564** patients already taking statins were randomised to that antibody or placebo. Median LDL fell from
**92 to 30 mg/dL**, a **59%** reduction, and over a median 26 months the primary composite of cardiovascular events
fell from **11.3% to 9.8%**, reported as a **15% relative reduction**; the tighter secondary composite of
cardiovascular death, heart attack or stroke fell from **7.4% to 5.9%**, about **20%**.

Direction right, mechanism different, magnitude in the range the LDL relation implies once you allow that benefit
accrues with years of treatment rather than months. The surrogate survived its own out-of-sample test, which is
the strongest evidence a surrogate can have.`,
    },
    {
      kind: 'text',
      md: `## A surrogate that failed: HDL cholesterol

**HDL** is the other famous lipoprotein, the one that carries cholesterol back towards the liver. Across
populations, high HDL goes with low heart disease about as reliably as high LDL goes with high heart disease, and
for decades "raise HDL" was an obvious therapeutic idea.

Torcetrapib inhibited **CETP**, the protein that transfers cholesterol out of HDL particles, and raised HDL
substantially while also lowering LDL. Pfizer spent over **\\$800 million** getting it to phase 3. In the
outcomes trial, 7,500 patients per arm, there were **82 deaths on torcetrapib against 51** on the statin alone, and
the programme was stopped on **2 December 2006**.

Part of the explanation is off-target: the drug raised blood pressure. But the deeper lesson is that HDL
concentration is a *reading*, not a mechanism. HDL particles are a heterogeneous family doing a job, and a drug
that raises the number of them by blocking a transfer step does not necessarily improve the job. Later CETP
inhibitors raised HDL as designed, and as of 2026 none has been approved as a cardiovascular drug.`,
    },
    {
      kind: 'text',
      md: `## A surrogate that works, within limits: HbA1c

**HbA1c** is the fraction of haemoglobin with a sugar stuck to it, which integrates blood glucose over the life of a
red cell, so it reports average glucose over roughly the previous three months. Regulators accept it for approving
diabetes drugs, and it does predict the small-vessel complications of diabetes: eyes, kidneys, nerves.

Then **ACCORD** randomised **10,251** people with type 2 diabetes to drive HbA1c below 6.0% or to a standard target.
The achieved medians were **6.4% versus 7.5%**: a clear win on the surrogate. Over a mean 3.5 years there were
**257 deaths in the intensive arm and 203 in the standard arm** (1.41 versus 1.14 per 100 patient-years, hazard
ratio 1.22, 95% CI 1.01-1.46), with severe hypoglycaemia in **16.2% against 5.1%**, and the intensive arm was
stopped in February 2008. The cardiovascular composite it had been designed to improve came out at a hazard ratio
of 0.90 (0.78-1.04): nothing.

The useful reading is not "HbA1c is a bad surrogate". It is that a surrogate is validated for a **class of
intervention and a range**, never in the abstract. Lowering glucose by making a tissue respond to insulin properly
is not the same intervention as lowering the same number by stacking drugs until the patient has hypoglycaemic
episodes, even though the marker reads the same.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A surrogate endpoint is a claim about a *mechanism of benefit*, not about a number. Ask three questions of
any surrogate: is it on the causal path, does this drug's effect on the outcome run mostly through it, and has
the relation been checked for a drug that works a different way?`,
    },
    {
      kind: 'text',
      md: `## Where surrogates are allowed by law: accelerated approval

Since **1992** the US FDA has been able to approve a drug for a serious disease on a surrogate endpoint judged
reasonably likely to predict clinical benefit, with the sponsor required to run a confirmatory trial afterwards.
It is how a large share of new cancer drugs reach the market: tumour shrinkage, or **progression-free survival**
(the time until a scan shows the tumour growing, or the patient dies, whichever comes first), instead of overall
survival.

What happens to those promises is measurable. Of the **46 cancer indications granted accelerated approval between
2013 and 2017**, and therefore with five years in which to confirm, **43% had demonstrated clinical benefit**
within five years; **63%** had been converted to regular approval; **22%** had been withdrawn; and **15%** still
had trials running after a median of 6.3 years.

As an analyst this is the number to keep. An accelerated approval establishes that a drug moves a marker that
regulators consider plausible. Historically, fewer than half of such approvals in oncology went on to show
clinical benefit within five years, and about a fifth were withdrawn. It is a licence to sell, not a
demonstration that patients live longer.`,
    },
    {
      kind: 'text',
      md: `The sharpest current example is Alzheimer's disease, where the surrogate is a brain scan showing amyloid
plaque. Aducanumab was approved in 2021 on plaque removal, after **ten of the eleven** outside experts on the FDA's
advisory committee had voted against approval, at **\\$56,000** a year, halved to \\$28,200 six months later; its two
phase 3 trials disagreed with each other, one showing about **22-23%** slowing of decline and the other a
non-significant **2%**; and in January 2024 its maker abandoned commercial development. The two antibodies that followed it were
approved on clinical scales rather than plaque, and the argument about what their effect sizes mean is the subject
of a later topic in this level. The question to carry into it is the one from this topic: is the plaque a link in
the chain, or a reading off the side of it?`,
    },
  ],
  worked: {
    problem: `A new drug lowers LDL cholesterol by 50 mg/dL in a population whose five-year risk of a major vascular
event is 12%. Using the Cholesterol Treatment Trialists' relation (a 22% proportional reduction in major vascular
events per 1.0 mmol/L of LDL lowering), what five-year event rate would you predict on the drug, and what does the
prediction *not* establish?`,
    steps: [
      `Convert the LDL reduction: $50 / ${fmt(MGDL_PER_MMOL_CHOL, 3)} = ${fmt(50 / MGDL_PER_MMOL_CHOL, 3)}$ mmol/L.`,
      `Apply the proportional relation. Each 1.0 mmol/L multiplies the risk by 0.78, so $${fmt(50 / MGDL_PER_MMOL_CHOL, 3)}$ mmol/L multiplies it by $0.78^{${fmt(50 / MGDL_PER_MMOL_CHOL, 3)}} = ${fmt(CTT_RR_PER_MMOL ** (50 / MGDL_PER_MMOL_CHOL), 3)}$.`,
      `Predicted event rate: $12\\% \\times ${fmt(CTT_RR_PER_MMOL ** (50 / MGDL_PER_MMOL_CHOL), 3)} = ${fmt(12 * CTT_RR_PER_MMOL ** (50 / MGDL_PER_MMOL_CHOL), 3)}\\%$, an absolute reduction of about ${fmt(12 - 12 * CTT_RR_PER_MMOL ** (50 / MGDL_PER_MMOL_CHOL), 2)} percentage points.`,
      `What it does not establish: the relation was measured for drugs that lower LDL by blocking cholesterol synthesis or clearing LDL faster, in trials lasting about five years. A drug that lowers LDL some other way may carry its own arrow to the outcome, in either direction, and the full benefit of lowering takes years to appear.`,
    ],
    answer: `About ${fmt(12 * CTT_RR_PER_MMOL ** (50 / MGDL_PER_MMOL_CHOL), 3)}% instead of 12%, roughly ${fmt(12 - 12 * CTT_RR_PER_MMOL ** (50 / MGDL_PER_MMOL_CHOL), 2)} fewer events per 100 patients over five years. It is a prediction conditional on the surrogate relation holding for this drug, which only an outcome trial can test.`,
  },
  problems: [
    {
      id: 'ctt-prediction',
      make(rng) {
        const mmol = rng.pick([0.5, 1, 1.5, 2])
        const baseline = rng.pick([6, 10, 15, 20])
        const factor = CTT_RR_PER_MMOL ** mmol
        const predicted = baseline * factor
        return {
          kind: 'numeric',
          prompt: `A trial population has a five-year risk of major vascular events of ${baseline}%. A drug lowers LDL
cholesterol by ${mmol} mmol/L. Using the Cholesterol Treatment Trialists' relation (risk ratio 0.78 per 1.0 mmol/L,
applied as $0.78$ raised to the power of the reduction), what five-year event rate do you predict, in percent?`,
          answer: predicted,
          unit: '%',
          tolerance: 0.03,
          solution: `Risk ratio $= 0.78^{${mmol}} = ${fmt(factor, 3)}$. Predicted rate $= ${baseline}\\% \\times ${fmt(factor, 3)} = ${fmt(predicted, 3)}\\%$.`,
        }
      },
    },
    {
      id: 'cast-risk-ratio',
      make(rng) {
        const drugDeaths = rng.pick([CAST_DRUG_DEATHS, 38, 48])
        const placeboDeaths = rng.pick([CAST_PLACEBO_DEATHS, 20, 12])
        const ratio = (drugDeaths / CAST_DRUG) / (placeboDeaths / CAST_PLACEBO)
        return {
          kind: 'numeric',
          prompt: `In a trial of an antiarrhythmic drug, ${drugDeaths} of ${CAST_DRUG} patients on the drug and
${placeboDeaths} of ${CAST_PLACEBO} patients on placebo died of an arrhythmia. What is the risk ratio (drug risk
divided by placebo risk)?`,
          answer: ratio,
          tolerance: 0.02,
          hint: `Compute each risk using its own group size. Dividing the death counts alone ignores unequal group sizes.`,
          solution: `Drug risk $= ${drugDeaths}/${CAST_DRUG} = ${fmt(drugDeaths / CAST_DRUG, 3)}$; placebo risk
$= ${placeboDeaths}/${CAST_PLACEBO} = ${fmt(placeboDeaths / CAST_PLACEBO, 3)}$.
Ratio $= ${fmt((drugDeaths / CAST_DRUG) / (placeboDeaths / CAST_PLACEBO), 3)}$. A ratio above 1 means the drug killed
more patients than placebo, while doing precisely what it was designed to do to the surrogate.`,
        }
      },
    },
    {
      id: 'surrogate-outcome-match',
      make(rng) {
        const index = rng.int(0, SURROGATES.length - 1)
        const target = SURROGATES[index]
        const others = rng.shuffle(SURROGATES.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `Which surrogate is being described: ${target.outcome}?`,
          options: options.map((option) => option.marker),
          correct: options.indexOf(target),
          solution: `${target.marker}: ${target.outcome}.`,
        }
      },
    },
    {
      id: 'prognostic-vs-surrogate',
      make() {
        return {
          kind: 'choice',
          prompt: `A marker is measured in 10,000 untreated patients and predicts death strongly: the top quintile has
four times the mortality of the bottom. What does that justify?`,
          options: [
            'Using it to identify high-risk patients, but not assuming that a drug which improves it will improve survival.',
            'Using it as a surrogate endpoint, because a four-fold risk gradient is a strong correlation.',
            'Using it as a surrogate endpoint only if the correlation is also seen in treated patients.',
            'Nothing at all: markers measured in untreated patients carry no information.',
          ],
          correct: 0,
          solution: `This is a prognostic marker. Surrogacy is a claim about interventions: that the drug's effect on
survival runs through the marker. Suppressed ventricular beats were a strong prognostic marker and a lethal
surrogate, because the drug had a second, larger arrow to death that bypassed the marker entirely.`,
        }
      },
    },
    {
      id: 'accelerated-approval-arithmetic',
      make(rng) {
        const indications = rng.pick([46, 60, 100, 129])
        const share = rng.pick([0.43, 0.63, 0.22])
        const label =
          share === 0.43 ? 'demonstrated clinical benefit within five years' : share === 0.63 ? 'were converted to regular approval' : 'were withdrawn'
        return {
          kind: 'numeric',
          prompt: `In one cohort of cancer indications granted accelerated approval, ${fmt(share * 100)}% ${label}.
If the same share held across ${indications} such indications, how many would that be?`,
          answer: share * indications,
          unit: 'indications',
          tolerance: 0.03,
          solution: `$${indications} \\times ${fmt(share, 2)} = ${fmt(share * indications, 3)}$ indications.
In the cohort actually studied (46 indications approved 2013-2017), 43% demonstrated benefit, 63% converted, and
22% were withdrawn.`,
        }
      },
    },
    {
      id: 'accord-reading',
      make() {
        return {
          kind: 'choice',
          prompt: `ACCORD lowered median HbA1c from 7.5% to 6.4% and increased all-cause mortality (hazard ratio 1.22,
95% CI 1.01-1.46). What is the best reading?`,
          options: [
            'A surrogate is validated for a particular kind of intervention and range; achieving the same number by piling on drugs is a different intervention from improving glucose handling.',
            'HbA1c is not a real biomarker and should not be measured.',
            'Lower blood glucose is harmful in diabetes.',
            'The result must be a false positive, since the confidence interval only just excludes 1.',
          ],
          correct: 0,
          solution: `HbA1c still predicts small-vessel complications and is still used to approve diabetes drugs. What
ACCORD showed is that the route to the number matters: severe hypoglycaemia was 16.2% versus 5.1%, and that is an
arrow from the treatment strategy to death which does not pass through the marker.`,
        }
      },
    },
    {
      id: 'validation-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these steps of validating a surrogate endpoint in order, from weakest to strongest evidence.',
          items: [
            'The marker correlates with the outcome in untreated patients',
            'A mechanism is known by which the marker causes the outcome',
            'One drug that moves the marker also improves the outcome, by the amount the marker relation implies',
            'Several drugs working by different mechanisms each move the outcome in proportion to how far they move the marker',
          ],
          solution: `Correlation is the cheapest and weakest evidence; a mechanism makes the causal claim plausible; a
single confirmatory outcome trial can still be explained by that drug's other effects; only agreement across
mechanisms shows the marker, rather than a particular drug, is carrying the benefit. LDL has reached the last rung;
HDL never did.`,
        }
      },
    },
    {
      id: 'bypass-arrow-explain',
      make() {
        return {
          kind: 'explain',
          prompt: `A company's drug lowers a biomarker that is strongly associated with disease progression, and it
proposes to seek accelerated approval on that basis. Using the cases in this topic, say what you would want to know
before believing the clinical benefit will follow.`,
          modelAnswer: `Three things, in order.

First, whether the marker is on the causal path or alongside it. Extra ventricular beats and low HDL both track
outcome beautifully in untreated people and neither is a link in the chain that produces the outcome; LDL
deposition in artery walls is. A known mechanism by which the marker causes the outcome is the minimum.

Second, whether this drug's effect on the outcome runs mostly through the marker, or whether the drug has its own
arrow around it. Flecainide suppressed the beats and separately made scarred myocardium conduct worse. Torcetrapib
raised HDL and separately raised blood pressure. ACCORD hit the HbA1c target and separately tripled severe
hypoglycaemia. In each case the bypass arrow decided the result, and no amount of marker data could have revealed it.

Third, whether the quantitative relation has been tested out of sample: has a drug with a different mechanism moved
the outcome by the amount this marker's relation predicts? LDL passed that test with PCSK9 antibodies, where LDL
fell from 92 to 30 mg/dL and events fell about 15% over 26 months. Nothing weaker than that supports a numerical
prediction of benefit.

The commercial reading follows: an accelerated approval on a surrogate is evidence the regulator found the marker
plausible, and historically fewer than half of such cancer indications had demonstrated clinical benefit five years
later, with about a fifth withdrawn.`,
          solution:
            'A valid surrogate must lie on the causal path, must carry essentially the whole of this drug\'s effect on the outcome, and should have been checked against a drug with a different mechanism. Accelerated approval on a surrogate shows only that a regulator found the marker plausible.',
          rubric: [
            'Distinguishes a prognostic correlate from a causal link on the path',
            'Raises the possibility of an effect on the outcome that bypasses the surrogate, with a real example',
            'Asks for out-of-sample validation across mechanisms, not just one trial',
            'Notes that accelerated approval on a surrogate is not a demonstration of clinical benefit',
          ],
        }
      },
    },
  ],
  sources: [
    {
      title:
        'Echt et al. (1991), "Mortality and morbidity in patients receiving encainide, flecainide, or placebo: the Cardiac Arrhythmia Suppression Trial", NEJM 324:781',
      url: 'https://read.qxmd.com/read/1900101/mortality-and-morbidity-in-patients-receiving-encainide-flecainide-or-placebo-the-cardiac-arrhythmia-suppression-trial',
      detail:
        '1,498 patients randomised (432 encainide + 323 flecainide = 755 on active drug; 425 + 318 = 743 on placebo); 43 arrhythmic deaths on active drug vs 16 on placebo (P = 0.0004); 17 vs 5 nonarrhythmic cardiac deaths; 3 vs 5 noncardiac deaths; mean follow-up 10 months.',
    },
    {
      title: 'Wikipedia, "Cardiac Arrhythmia Suppression Trial"',
      url: 'https://en.wikipedia.org/wiki/Cardiac_Arrhythmia_Suppression_Trial',
      detail:
        'Trial ran 1986-1989 at 27 centres; tested whether suppressing premature ventricular complexes after myocardial infarction reduces mortality; drugs reduced the beats and increased mortality; led to class I antiarrhythmics being avoided after infarction.',
    },
    {
      title:
        'Cholesterol Treatment Trialists\' Collaboration (2010), "Efficacy and safety of more intensive lowering of LDL cholesterol", Lancet 376:1670',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2988224',
      detail:
        '26 trials, about 170,000 participants. Per 1.0 mmol/L LDL reduction: major vascular events RR 0.78 (95% CI 0.76-0.80), i.e. 22% (20-24); all-cause mortality RR 0.90 (0.87-0.93); ischaemic stroke RR 0.79 (0.74-0.85); no effect on cancer incidence (RR 1.00). More vs less intensive statin therapy: further 0.51 mmol/L lowering, 15% fewer major vascular events.',
    },
    {
      title: 'Wikipedia, "Cholesterol"',
      url: 'https://en.wikipedia.org/wiki/Cholesterol',
      detail: 'Molar mass 386.664 g/mol, so 1 mg/dL is about 0.06 mmol/L and 1 mmol/L is about 38.7 mg/dL; LDL and HDL described as lipoprotein carriers.',
    },
    {
      title: 'American College of Cardiology press release (2017) on the FOURIER trial of evolocumab (Sabatine et al., NEJM 2017;376:1713)',
      url: 'https://www.acc.org/about-acc/press-releases/2017/03/16/22/25/fri-9am-evolocumab-significantly-reduces-risk-of-cardiovascular-events',
      detail:
        '27,564 patients on statins randomised to evolocumab or placebo; median LDL 92 mg/dL reduced 59% to 30 mg/dL; primary composite 11.3% placebo vs 9.8% evolocumab (15% relative reduction); key secondary 7.4% vs 5.9% (20%); median follow-up 26 months; no effect on cardiovascular mortality alone; adverse event rates similar between arms.',
    },
    {
      title: 'Wikipedia, "Torcetrapib"',
      url: 'https://en.wikipedia.org/wiki/Torcetrapib',
      detail:
        'CETP inhibitor raising HDL and lowering LDL; phase 3 stopped 2 December 2006 for an imbalance of mortality and cardiovascular events; 7,500 patients per arm; 82 deaths on torcetrapib vs 51 on atorvastatin alone; over $800 million spent reaching phase 3; raised systolic blood pressure.',
    },
    {
      title:
        'Skyler et al. (2009), "Intensive glycemic control and the prevention of cardiovascular events", ADA/ACC/AHA position statement, Circulation 119:351 (summarising ACCORD, Gerstein et al., NEJM 2008;358:2545)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2606812',
      detail:
        'ACCORD: 10,251 participants; achieved median HbA1c 6.4% intensive vs 7.5% standard; primary cardiovascular composite HR 0.90 (95% CI 0.78-1.04, P = 0.16); all-cause mortality 257 vs 203 deaths, 1.41 vs 1.14 per 100 patient-years, HR 1.22 (1.01-1.46); severe hypoglycaemia in 16.2% vs 5.1%; weight +3.5 vs +0.4 kg; glycaemic arm stopped February 2008 at a mean 3.5 years.',
    },
    {
      title: 'Cliff, Liu & Kesselheim (2024), AACR Annual Meeting analysis of cancer accelerated approvals, reported by the AACR',
      url: 'https://www.aacr.org/blog/2024/04/08/accelerated-approval-of-cancer-drugs-how-many-verify-clinical-benefit/',
      detail:
        '59 cancer drugs and 129 indications received accelerated approval 2013-2023; of the 46 indications approved 2013-2017, 43% demonstrated clinical benefit within five years, 63% converted to regular approval, 22% were withdrawn, 15% had ongoing trials after a median 6.3 years; conversions rested on progression-free survival (44%), overall survival (40%), response rate with duration (10%) or response rate alone (4%).',
    },
    {
      title: 'Wikipedia, "Accelerated approval"',
      url: 'https://en.wikipedia.org/wiki/Accelerated_approval',
      detail:
        'FDA programme created 1992 for serious conditions with unmet need, using surrogate endpoints thought to predict clinical benefit, with required confirmatory phase 4 trials and possible withdrawal; 2022 congressional report on aducanumab (Aduhelm) priced at $56,000 a year and approved though none of the 11 advisory committee members recommended it.',
    },
    {
      title: 'Wikipedia, "Aducanumab"',
      url: 'https://en.wikipedia.org/wiki/Aducanumab',
      detail:
        'Accelerated approval in 2021 on reduction of amyloid plaque on imaging, described as a surrogate endpoint; in November 2020 ten of the eleven outside experts on the FDA advisory committee voted against approval; launched at $56,000 a year and cut by 50% to $28,200 in December 2021; the two phase 3 trials disagreed, EMERGE showing about 22-23% slowing of decline at the high dose and ENGAGE a non-significant 2%; ARIA-E 35% vs 3% and ARIA-H microhaemorrhage 19% vs 7%; EU application withdrawn in April 2022 after rejection; Biogen abandoned commercial development in January 2024.',
    },
    {
      title: 'Wikipedia, "Surrogate endpoint"',
      url: 'https://en.wikipedia.org/wiki/Surrogate_endpoint',
      detail:
        'Definition as a biomarker intended to substitute for a clinical endpoint; a correlate is not automatically a surrogate, since the intervention\'s effect on the surrogate must predict its effect on the outcome (Prentice criteria); validation usually by meta-analysis of randomised trials measuring both; HIV viral load and CD4 count used for approvals; progression-free survival in oncology and the bevacizumab breast cancer withdrawal.',
    },
  ],
}
