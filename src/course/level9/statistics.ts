import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Reading a trial result.
 *
 * Local constants with sources (full citations in `sources`):
 * - SELECT: 17,604 randomised; primary composite 569/8,803 (6.5%) semaglutide vs 701/8,801 (8.0%) placebo,
 *   HR 0.80 (95% CI 0.72-0.90); cardiovascular death 2.5% vs 3.0%, HR 0.85 (0.71-1.01), P = 0.07;
 *   mean follow-up 39.8 months.
 * - ATTR-ACT: 441 randomised; all-cause mortality at month 30 78/264 (29.5%) tafamidis vs 76/177 (42.9%) placebo,
 *   HR 0.70 (0.51-0.96).
 * - FLAURA: median PFS 18.9 vs 10.2 months, HR 0.46; final OS 38.6 (34.5-41.8) vs 31.8 (26.6-36.0) months,
 *   HR 0.799 (95.05% CI 0.641-0.997), P = 0.046; alive at 36 months 54% vs 44%; 31% of the control arm crossed over.
 * - ISIS-2 astrological subgroups (Sleight 2000): aspirin's overall benefit P < 0.00001, yet Gemini and Libra
 *   showed a nonsignificant adverse effect of 9% +- 13%; splitting a trial into 40 subgroups gives about two
 *   "significant" results at P < 0.05 by chance.
 */
const SELECT_DRUG_RATE = 0.065
const SELECT_PLACEBO_RATE = 0.08
const ATTR_DRUG_RATE = 0.295
const ATTR_PLACEBO_RATE = 0.429
const FLAURA_HR_PFS = 0.46

/** Statistics and what they do not tell you, for the matching problem. */
const MEASURES = [
  { measure: 'Relative risk reduction', blindSpot: 'says nothing about how common the event was, so it looks identical in a population at 40% risk and one at 0.4%' },
  { measure: 'Absolute risk reduction', blindSpot: 'depends on how long the trial ran, so it cannot be compared between a two-year and a ten-year trial' },
  { measure: 'Hazard ratio', blindSpot: 'averages the ratio of event rates over the whole follow-up and assumes that ratio is constant' },
  { measure: 'Median survival', blindSpot: 'describes only the patient in the middle, and can be unchanged while a tail of patients does far better' },
  { measure: 'p-value', blindSpot: 'measures compatibility with no effect, not the size of the effect nor the probability that the finding is true' },
]

const arr = (control: number, treated: number) => control - treated
const nnt = (control: number, treated: number) => 1 / (control - treated)
const rrr = (control: number, treated: number) => (control - treated) / control

export const statistics: Topic = {
  id: 'l9-statistics',
  level: 9,
  unit: 'evidence',
  title: 'Reading a trial result',
  summary:
    'Absolute against relative risk, number needed to treat, hazard ratios and survival curves, what a confidence interval and a p-value each mean, and the two traps that catch careful people: subgroups and base rates.',
  prereqs: ['l9-trials'],
  minutes: 24,
  why: `A headline says a treatment cuts risk by a fifth. Does that mean two fewer events or twenty fewer in a
thousand people? You need the starting risk and the length of follow-up to make sense of the claim.`,
  body: [
    {
      kind: 'text',
      md: `Two trials, both positive, both in this level.

**SELECT** followed 17,604 people with overweight or obesity and existing cardiovascular disease for an
average of 39.8 months. One group received weekly semaglutide and the other a placebo. The trial counted
anyone who experienced at least one of three events, cardiovascular death, a nonfatal heart attack or a
nonfatal stroke. That combined outcome occurred in **6.5%** of the treatment group and **8.0%** of the
placebo group.

**ATTR-ACT** studied 441 people with transthyretin amyloid cardiomyopathy, a disease in which protein
deposits interfere with the heart’s pumping. They received tafamidis or placebo for 30 months.
Death from any cause occurred in **29.5%** of the drug arm and **42.9%** of placebo.

Imagine each group had a thousand people. How many fewer people would have had the outcome in the
treatment group in each trial?`,
    },
    {
      kind: 'text',
      md: `## Absolute, relative, and the number you can act on

Three quantities, computed from the same two numbers.

$$\\text{ARR} = p_c - p_t, \\qquad \\text{RRR} = \\frac{p_c - p_t}{p_c}, \\qquad \\text{NNT} = \\frac{1}{\\text{ARR}}$$

where $p_c$ is the control-arm event rate and $p_t$ the treated-arm rate. The **absolute risk reduction** is in
percentage points, the **relative risk reduction** is a fraction of the baseline risk, and the **number needed to
treat** estimates how many people would need treatment for the study period for one fewer person to experience
the outcome, on average. Use proportions in the formula. A difference of 1.5 percentage points means 0.015.

| | SELECT | ATTR-ACT |
|---|---|---|
| Control rate | 8.0% | 42.9% |
| Treated rate | 6.5% | 29.5% |
| Absolute reduction | ${fmt(arr(SELECT_PLACEBO_RATE, SELECT_DRUG_RATE) * 100, 2)} points | ${fmt(arr(ATTR_PLACEBO_RATE, ATTR_DRUG_RATE) * 100, 3)} points |
| Relative reduction | ${fmt(rrr(SELECT_PLACEBO_RATE, SELECT_DRUG_RATE) * 100, 3)}% | ${fmt(rrr(ATTR_PLACEBO_RATE, ATTR_DRUG_RATE) * 100, 3)}% |
| Number needed to treat | ${fmt(nnt(SELECT_PLACEBO_RATE, SELECT_DRUG_RATE), 2)} for 3.3 years | ${fmt(nnt(ATTR_PLACEBO_RATE, ATTR_DRUG_RATE), 2)} for 2.5 years |

Read down each column first. In SELECT, 80 people per thousand in the placebo group had an event, compared
with 65 per thousand in the treatment group. That leaves 15 fewer per thousand, or roughly one fewer per 67
people over the study period. The relative reduction uses a different denominator, the 80 who had an event per
thousand on placebo. Dividing 15 by 80 gives about 19%.

The other trial has both a higher starting risk and a larger relative reduction. It also counts a different
outcome in a different population over a different time. These columns illustrate the arithmetic. They cannot
rank the two treatments against each other.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Absolute reduction = starting risk × relative reduction.** To isolate the role of starting risk,
hold the relative reduction fixed. That is an assumption in the example below. In real trials both can change.`,
    },
    {
      kind: 'check',
      prompt: `Hold the relative reduction fixed in this hypothetical comparison. If the untreated risk doubles, what
happens to the number of events prevented per thousand over the same period?`,
      figure: 'risk',
      explanation: `It doubles. The same fraction is removed from twice as many expected events. The number needed to treat
therefore halves. This comparison assumes the relative effect stays fixed across groups.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `An NNT is meaningless without its time horizon. "67" above means 67 patients treated for 3.3 years, because
that is the average follow-up in SELECT. If we watched for twice as long, the event curves could move closer
together or farther apart.`,
    },
    {
      kind: 'text',
      md: `## Hazard ratios and survival curves

When the endpoint is time to an event, the natural summary is not a rate at one moment but a **survival curve**: for
each time $t$, the fraction of patients who have not yet had the event. Because patients enter at different dates and
some are still event-free when the analysis is done, the curve is built by the **Kaplan-Meier** method, which steps
down at each observed event by the fraction of patients still at risk, and treats the rest as *censored*: counted up
to the moment they left, not counted afterwards.

The **hazard** is the instantaneous rate of events among those still at risk. The **hazard ratio** is the ratio of
that rate between arms, assumed constant over follow-up (**proportional hazards**). So a hazard ratio of 0.46 says
that at any moment a patient on the drug is progressing at 46% of the rate of a patient on the comparator.

If the hazard really is constant in each arm, survival is exponential, and then median times scale as the inverse of
the hazard ratio:

$$\\frac{\\text{median}_t}{\\text{median}_c} = \\frac{1}{\\theta}$$

In FLAURA, first-line osimertinib against an older EGFR inhibitor gave median progression-free survival of
**18.9 against 10.2 months**, a ratio of ${fmt(18.9 / 10.2, 3)}, with a hazard ratio of **0.46**, whose inverse is
${fmt(1 / FLAURA_HR_PFS, 3)}. Close, not equal: real hazards are not constant, and the mismatch between those two
numbers is a crude check on the proportional-hazards assumption.`,
    },
    {
      kind: 'text',
      md: `Three habits make survival results readable.

- **Read the curves, not the medians.** The median is one patient; the shape tells you whether the arms separate
  early and stay apart, separate late, or cross. A plateau in the tail (some patients apparently cured) is invisible
  in a median.
- **Ask what the landmark percentages are.** FLAURA's final analysis reported medians of 38.6 against 31.8 months
  for overall survival and **54% against 44% alive at 36 months**. The second pair is often the more honest summary.
- **Check for crossover.** In FLAURA, **31%** of the control arm went on to receive osimertinib after progressing.
  That is good medicine and it dilutes the survival comparison, so an overall-survival hazard ratio from a trial with
  heavy crossover understates the difference between the strategies being compared.`,
    },
    {
      kind: 'text',
      md: `## Confidence intervals and p-values

A **95% confidence interval** is the set of effect sizes compatible with the data at the conventional threshold.
Its width scales roughly as $1/\\sqrt{n}$, so a trial four times larger halves it. Read it as a range of possible
truths and look at **both ends**: the lower end tells you how good the drug could plausibly be, the upper end how
disappointing.

FLAURA's final overall survival was a hazard ratio of **0.799** with an interval of **0.641 to 0.997** and
$P = 0.046$. That is a positive trial by convention, and one whose interval reaches almost exactly to no effect. The
drug's benefit is established at the 5% level and its magnitude is anything from a 36% reduction in the death rate to
nothing at all.

A **p-value** is the probability of seeing data at least this extreme if the drug had no effect. It is not the
probability that the drug works, not the size of the effect, and not the probability that the result will replicate.
The threshold of 0.05 is a convention from the 1920s. Distinguish three statements that get confused:

| Statement | What it needs |
|---|---|
| "The effect is probably not zero" | a confidence interval excluding no effect |
| "The effect is large enough to matter" | a comparison with a pre-stated clinically important difference |
| "The effect is real" | replication, consistency across endpoints, and a plausible mechanism |`,
    },
    {
      kind: 'text',
      md: `## Composite endpoints

SELECT's primary endpoint was a composite: cardiovascular death **or** heart attack **or** stroke, whichever came
first. Composites are used because they accumulate events faster, which (from the previous topic) is what buys
power. They have a standard failure mode: the components are not equally important, and the composite can be driven
by the least serious one.

So check the components. In SELECT, cardiovascular death alone was **2.5% against 3.0%**, a hazard ratio of 0.85
with an interval of 0.71 to 1.01 and $P = 0.07$: in the same direction, not significant on its own. The trial
establishes an effect on the composite. It does not, by itself, establish an effect on cardiovascular death, and a
report that says "reduced cardiovascular death by 15%" has quietly promoted a component to a conclusion.`,
    },
    {
      kind: 'text',
      md: `## Trap 1: subgroups

The ISIS-2 trial showed that aspirin after a heart attack saves lives, with an overall significance better than
$P < 0.00001$. The investigators had each patient's birth date, so they split the result by astrological sign. Two
signs, Gemini and Libra, showed an apparent *adverse* effect of aspirin, reported as 9% ± 13%.

Nobody believes the stars. The example is there to show how such a finding looks: exactly like the subgroup findings
that get believed, when the subgroup happens to be plausible (men, diabetics, patients over 70).

The arithmetic is unavoidable. At a 5% threshold, each subgroup you examine has a 1 in 20 chance of crossing it by
chance alone; split a trial into 40 subgroups and you expect about two "significant" results with no effect anywhere.
A subgroup claim is worth attention only if it was pre-specified, if the *interaction* (not the subgroup itself) is
significant, and if there is a mechanism that predicts it. Otherwise it is a hypothesis for the next trial.`,
    },
    {
      kind: 'text',
      md: `## Trap 2: base rates

The final trap is the one that catches people who are good at the rest. Any test, of a patient or of a hypothesis,
has to be read against how often the thing being tested for is true.

Suppose a biomarker test identifies patients who will respond to a drug, with 90% sensitivity (it is positive in 90%
of true responders) and 90% specificity (negative in 90% of non-responders). In a disease where 10% of patients are
responders, out of 1,000 patients:

- true responders: 100, of whom 90 test positive
- non-responders: 900, of whom 90 test positive anyway

So 180 positive tests, of which 90 are right: a **positive predictive value of 50%**, from a test that sounded 90%
accurate. The same arithmetic applies to research findings. If one in ten tested hypotheses is true, a trial with
80% power and a 5% false-positive rate produces 8 true positives for every 4.5 false ones: a positive result is
about 64% likely to be real. Raise the prior to one in two and the same trial's positive result is 94% likely to be
real.

This is why the biomarker finding from the previous topic matters so much: programmes that selected patients with a
biomarker succeeded 10.3% of the time against 5.5% without. Choosing better hypotheses does more for the odds than
any amount of statistical rigour applied afterwards.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `$\\text{PPV} = \\dfrac{\\text{prior} \\times \\text{power}}{\\text{prior} \\times \\text{power} + (1-\\text{prior}) \\times \\alpha}$.
With a prior of 0.1, 80% power and $\\alpha = 0.05$: ${num(((0.1 * 0.8) / (0.1 * 0.8 + 0.9 * 0.05)) * 100, 3)}%.`,
    },
    {
      kind: 'text',
      md: `## A reading order

Faced with a result, in this order:

1. What was the **primary endpoint**, and was it met?
2. What were the **absolute** rates in both arms, and over how long?
3. What is the **confidence interval**, and what does its disappointing end imply?
4. What are the **components** of any composite?
5. Who was **randomised**, and does the control arm resemble current practice?
6. How many **patients dropped out**, and were they analysed in their original arms?
7. Which claims rest on **subgroups** or on secondary endpoints?

Most of the distance between a press release and a trial result is contained in steps 2, 3 and 4.`,
    },
  ],
  worked: {
    problem: `A trial reports that its drug "cut the risk of the primary endpoint by 25%". The event rates were 4.0% on
placebo and 3.0% on the drug over two years. Compute the absolute risk reduction and the number needed to treat, and
say how many events the trial would have needed to detect this with a hazard ratio of 0.75.`,
    steps: [
      `Relative risk reduction: $(4.0 - 3.0)/4.0 = ${fmt(rrr(0.04, 0.03), 3)}$, i.e. ${fmt(rrr(0.04, 0.03) * 100, 2)}%. The headline is accurate.`,
      `Absolute risk reduction: $4.0\\% - 3.0\\% = 1.0$ percentage point over two years.`,
      `Number needed to treat: $1/0.01 = 100$ patients for two years to prevent one event.`,
      `Events required, from the previous topic: $E \\approx 31.4/(\\ln 0.75)^2 = 31.4/${fmt(Math.log(0.75) ** 2, 3)} = ${fmt(31.4 / Math.log(0.75) ** 2, 3)}$ events.`,
      `With a combined event rate of about 3.5% over two years, that needs roughly $${fmt(31.4 / Math.log(0.75) ** 2, 3)}/0.035 \\approx ${fmt(31.4 / Math.log(0.75) ** 2 / 0.035, 2)}$ patients.`,
    ],
    answer: `ARR 1 percentage point, NNT 100 over two years, from a trial needing about ${fmt(31.4 / Math.log(0.75) ** 2, 2)} events in roughly ${fmt(31.4 / Math.log(0.75) ** 2 / 0.035, 2)} patients. "A 25% reduction in risk" and "one event prevented for every hundred patients treated for two years" describe the same result, and only the second tells a patient what to expect.`,
  },
  problems: [
    {
      id: 'arr-nnt',
      make(rng) {
        const control = rng.pick([0.08, 0.12, 0.2, 0.429, 0.04])
        const relative = rng.pick([0.15, 0.2, 0.25, 0.3])
        const treated = control * (1 - relative)
        const years = rng.pick([1, 2, 3, 5])
        return {
          kind: 'numeric',
          prompt: `Over ${years} year${years > 1 ? 's' : ''}, the primary endpoint occurred in ${fmt(control * 100, 3)}% of
the placebo arm and ${fmt(treated * 100, 3)}% of the drug arm. What is the number needed to treat?`,
          answer: nnt(control, treated),
          unit: 'patients',
          tolerance: 0.03,
          solution: `ARR $= ${fmt(control * 100, 3)}\\% - ${fmt(treated * 100, 3)}\\% = ${fmt((control - treated) * 100, 3)}$ percentage points.
NNT $= 1/${fmt(control - treated, 3)} = ${fmt(nnt(control, treated), 3)}$ patients treated for ${years} year${years > 1 ? 's' : ''} to prevent one event.`,
        }
      },
    },
    {
      id: 'rrr-from-rates',
      make(rng) {
        const control = rng.pick([0.08, 0.429, 0.113, 0.3])
        const treated = rng.pick([0.065, 0.295, 0.098, 0.21]).valueOf()
        const safeTreated = treated >= control ? control * 0.8 : treated
        return {
          kind: 'numeric',
          prompt: `Event rates were ${fmt(control * 100, 3)}% on placebo and ${fmt(safeTreated * 100, 3)}% on the drug.
What is the relative risk reduction, in percent?`,
          answer: rrr(control, safeTreated) * 100,
          unit: '%',
          tolerance: 0.03,
          solution: `$(${fmt(control, 3)} - ${fmt(safeTreated, 3)})/${fmt(control, 3)} = ${fmt(rrr(control, safeTreated), 3)}$, i.e. ${fmt(rrr(control, safeTreated) * 100, 3)}%.
Note what this number does not contain: the absolute rates, and therefore the number of patients who have to be
treated to help one of them.`,
        }
      },
    },
    {
      id: 'same-rrr-different-nnt',
      make(rng) {
        const relative = rng.pick([0.2, 0.25, 0.3])
        const highRisk = rng.pick([0.4, 0.3])
        const lowRisk = rng.pick([0.02, 0.01, 0.005])
        const nntHigh = 1 / (highRisk * relative)
        const nntLow = 1 / (lowRisk * relative)
        return {
          kind: 'numeric',
          prompt: `A drug reduces the risk of an event by ${fmt(relative * 100)}% in relative terms. In a high-risk
population the event rate is ${fmt(highRisk * 100)}% and in a low-risk population ${fmt(lowRisk * 100)}%, over the same
period. How many times larger is the number needed to treat in the low-risk population?`,
          answer: nntLow / nntHigh,
          unit: 'x',
          tolerance: 0.02,
          hint: 'Work out each NNT separately: ARR = baseline risk x relative reduction.',
          solution: `High risk: ARR $= ${fmt(highRisk, 3)} \\times ${fmt(relative, 2)} = ${fmt(highRisk * relative, 3)}$, NNT $= ${fmt(nntHigh, 3)}$.
Low risk: ARR $= ${fmt(lowRisk, 3)} \\times ${fmt(relative, 2)} = ${fmt(lowRisk * relative, 4)}$, NNT $= ${fmt(nntLow, 3)}$.
Ratio $= ${fmt(nntLow / nntHigh, 3)}$, which is just the ratio of the baseline risks. This is why the same drug is
indispensable in one population and barely worth the side effects in another.`,
        }
      },
    },
    {
      id: 'hazard-ratio-to-median',
      make(rng) {
        const hr = rng.pick([0.46, 0.5, 0.65, 0.8])
        const controlMedian = rng.pick([6, 10.2, 12, 24])
        const predicted = controlMedian / hr
        return {
          kind: 'numeric',
          prompt: `A trial reports a hazard ratio of ${hr} and a median time to event of ${controlMedian} months in the
control arm. Assuming constant hazards in both arms (exponential survival), what median would you predict in the
treated arm, in months?`,
          answer: predicted,
          unit: 'months',
          tolerance: 0.03,
          solution: `Under constant hazards, medians scale as $1/\\theta$: $${controlMedian}/${hr} = ${fmt(predicted, 3)}$ months.
In FLAURA the observed medians were 18.9 against 10.2 months, a ratio of ${fmt(18.9 / 10.2, 3)}, against $1/0.46 = ${fmt(1 / 0.46, 3)}$
from the hazard ratio. Disagreement of this size is normal and signals that the hazards were not quite proportional.`,
        }
      },
    },
    {
      id: 'subgroup-false-positives',
      make(rng) {
        const subgroups = rng.pick([10, 12, 20, 40, 60])
        const alpha = rng.pick([0.05, 0.01])
        return {
          kind: 'numeric',
          prompt: `A trial with no true effect anywhere is split into ${subgroups} subgroups, each tested at a
significance threshold of ${alpha}. How many "significant" subgroup findings do you expect by chance?`,
          answer: subgroups * alpha,
          unit: 'subgroups',
          tolerance: 0.01,
          solution: `$${subgroups} \\times ${alpha} = ${fmt(subgroups * alpha, 3)}$ expected false positives.
ISIS-2 made the point by splitting a strongly positive trial by astrological sign: Gemini and Libra came out with an
apparent adverse effect of aspirin, 9% ± 13%.`,
        }
      },
    },
    {
      id: 'ppv-biomarker',
      make(rng) {
        const prevalence = rng.pick([0.01, 0.05, 0.1, 0.3])
        const sensitivity = rng.pick([0.9, 0.95, 0.8])
        const specificity = rng.pick([0.9, 0.95, 0.99])
        const ppv = (prevalence * sensitivity) / (prevalence * sensitivity + (1 - prevalence) * (1 - specificity))
        return {
          kind: 'numeric',
          prompt: `A test for a drug-response marker has sensitivity ${fmt(sensitivity * 100)}% and specificity
${fmt(specificity * 100)}%. In a population where ${fmt(prevalence * 100)}% of patients truly carry the marker, what
percentage of positive tests are correct (the positive predictive value)?`,
          answer: ppv * 100,
          unit: '%',
          tolerance: 0.03,
          hint: 'Take 1,000 patients and count true positives and false positives separately.',
          solution: `Out of 1,000 patients: ${fmt(1000 * prevalence, 3)} carry the marker and ${fmt(1000 * prevalence * sensitivity, 3)} of them test positive;
${fmt(1000 * (1 - prevalence), 3)} do not and ${fmt(1000 * (1 - prevalence) * (1 - specificity), 3)} of them test positive anyway.
PPV $= ${fmt(1000 * prevalence * sensitivity, 3)}/(${fmt(1000 * prevalence * sensitivity, 3)} + ${fmt(1000 * (1 - prevalence) * (1 - specificity), 3)}) = ${fmt(ppv, 3)}$, i.e. ${fmt(ppv * 100, 3)}%.
The rarer the thing you are testing for, the worse a good test performs.`,
        }
      },
    },
    {
      id: 'research-finding-ppv',
      make(rng) {
        const prior = rng.pick([0.05, 0.1, 0.2, 0.5])
        const power = rng.pick([0.8, 0.9, 0.5])
        const alpha = 0.05
        const ppv = (prior * power) / (prior * power + (1 - prior) * alpha)
        return {
          kind: 'numeric',
          prompt: `Of the hypotheses a field tests, ${fmt(prior * 100)}% are true. Trials have ${fmt(power * 100)}% power
and a 5% false-positive rate. What percentage of positive results are true?`,
          answer: ppv * 100,
          unit: '%',
          tolerance: 0.03,
          solution: `True positives $= ${fmt(prior, 3)} \\times ${fmt(power, 2)} = ${fmt(prior * power, 4)}$;
false positives $= ${fmt(1 - prior, 3)} \\times 0.05 = ${fmt((1 - prior) * alpha, 4)}$.
Share true $= ${fmt(ppv, 3)}$, i.e. ${fmt(ppv * 100, 3)}%. Underpowered trials in fields with poor hypotheses produce
mostly false positives, which no amount of care in the analysis can fix.`,
        }
      },
    },
    {
      id: 'measure-blind-spots',
      make(rng) {
        const index = rng.int(0, MEASURES.length - 1)
        const target = MEASURES[index]
        const others = rng.shuffle(MEASURES.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `Which measure has this blind spot: it ${target.blindSpot}?`,
          options: options.map((option) => option.measure),
          correct: options.indexOf(target),
          solution: `${target.measure}: it ${target.blindSpot}.`,
        }
      },
    },
    {
      id: 'confidence-interval-reading',
      make() {
        return {
          kind: 'choice',
          prompt: `A trial reports a hazard ratio for death of 0.799 with a 95% confidence interval of 0.641 to 0.997
and P = 0.046. Which reading is correct?`,
          options: [
            'The data are compatible with anything from a 36% reduction in the death rate to essentially no effect; by convention the result is positive, and its magnitude is poorly pinned down.',
            'There is a 95% probability that the true hazard ratio is 0.799.',
            'The result is not statistically significant, because the interval nearly includes 1.',
            'The drug reduces the death rate by 20.1%, with an uncertainty of 4.6%.',
          ],
          correct: 0,
          solution: `A confidence interval is the range of effect sizes compatible with the data at the conventional
threshold; both ends are informative. These are FLAURA's final overall-survival numbers, and the interval reaching to
0.997 is the honest summary of how precisely a 556-patient trial could measure survival, particularly with 31% of the
control arm crossing over to the study drug.`,
        }
      },
    },
    {
      id: 'composite-components',
      make() {
        return {
          kind: 'choice',
          prompt: `SELECT met its primary composite endpoint (cardiovascular death, heart attack or stroke) with a
hazard ratio of 0.80 (95% CI 0.72-0.90). Cardiovascular death alone was 2.5% against 3.0%, hazard ratio 0.85
(0.71-1.01), P = 0.07. What is established?`,
          options: [
            'An effect on the composite. The cardiovascular-death component points the same way but is not significant on its own, and the trial was not sized to settle it.',
            'An effect on cardiovascular death of 15%, since the hazard ratio is 0.85.',
            'Nothing, because one component failed to reach significance.',
            'That the composite result was driven entirely by strokes.',
          ],
          correct: 0,
          solution: `Composites exist to accumulate events and thus power; the price is that components are not equally
important and are individually underpowered. Report the composite as the result and the components as the texture.
Which component drove it can only be said by looking at all the component counts.`,
        }
      },
    },
    {
      id: 'reading-a-result-explain',
      make() {
        return {
          kind: 'explain',
          prompt: `A press release says: "In our phase 3 trial, treatment reduced the risk of the primary endpoint by
30% (p = 0.03). Benefit was especially pronounced in patients over 65, where the risk reduction reached 52%."
What do you need before you can judge this, and what is already suspicious?`,
          modelAnswer: `What is missing is everything absolute. A 30% relative reduction is consistent with 8.0% versus
5.6% and with 0.8% versus 0.56%; the first has a number needed to treat of 42 and the second of 417, for the same
headline. So: the event rates in both arms, the length of follow-up, and the confidence interval around the 30%.
With p = 0.03 the interval will reach fairly close to no effect, which bounds how large the benefit could plausibly
be. The components of the endpoint are needed too, if it is a composite, since a composite can be carried by its
least serious element.

What is already suspicious is the subgroup. A 52% reduction in patients over 65, when the overall effect is 30%, is
exactly what chance produces: each subgroup examined has about a 1 in 20 chance of crossing a 5% threshold on its
own, and splitting a trial 40 ways yields about two such findings with no real effect anywhere. ISIS-2 made the point
by splitting a strongly positive trial by astrological sign and finding apparent harm in Gemini and Libra. The
questions that would rescue the claim: was the subgroup pre-specified, is the interaction term itself significant
rather than just the subgroup estimate, and is there a mechanism that predicts an age effect?

The deeper issue is the base rate. A positive phase 3 result is worth much more than a positive subgroup because the
prior was higher and the trial was sized for it. A subgroup finding is a hypothesis for the next trial, priced
accordingly.`,
          solution:
            'Ask for the absolute event rates, the follow-up and the confidence interval before judging a relative reduction, and treat the subgroup as a hypothesis: with a 5% threshold, each subgroup examined has about a 1 in 20 chance of crossing it by accident.',
          rubric: [
            'Asks for the absolute event rates and follow-up, and shows that the same relative reduction implies very different NNTs',
            'Asks for the confidence interval and reads both of its ends',
            'Identifies the subgroup claim as a multiplicity problem, with the expected number of chance findings',
            'States what would make a subgroup claim credible: pre-specification, a significant interaction, a mechanism',
          ],
        }
      },
    },
  ],
  sources: [
    {
      title: 'Cochrane Handbook, chapter 15, Interpreting results and drawing conclusions',
      url: 'https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15',
      detail: 'Converting relative effects to absolute effects for different baseline risks, and interpreting numbers needed to treat.',
    },
    {
      title: 'Lincoff et al. (2023), "Semaglutide and cardiovascular outcomes in obesity without diabetes" (SELECT), NEJM 389:2221',
      url: 'https://gwern.net/doc/longevity/glp/semaglutide/2023-lincoff.pdf',
      detail:
        '17,604 randomised 1:1; mean follow-up 39.8 months; primary composite of cardiovascular death, nonfatal myocardial infarction or nonfatal stroke in 569 (6.5%) vs 701 (8.0%), HR 0.80 (95% CI 0.72-0.90), P < 0.001; cardiovascular death 223 (2.5%) vs 262 (3.0%), HR 0.85 (0.71-1.01), P = 0.07.',
    },
    {
      title: 'Maurer et al. (2018), "Tafamidis treatment for patients with transthyretin amyloid cardiomyopathy" (ATTR-ACT), NEJM 379:1007',
      url: 'https://openaccess.sgul.ac.uk/id/eprint/113684/1/nejmoa1805689.pdf',
      detail:
        '441 randomised (264 pooled tafamidis, 177 placebo); all-cause mortality at month 30 78/264 (29.5%) vs 76/177 (42.9%), HR 0.70 (95% CI 0.51-0.96); cardiovascular hospitalisations 0.48 vs 0.70 per patient-year.',
    },
    {
      title: 'Ramalingam et al. (2020), "Overall survival with osimertinib in untreated, EGFR-mutated advanced NSCLC" (FLAURA final analysis), NEJM 382:41',
      url: 'https://air.unipr.it/bitstream/11381/2872427/3/Flaura.pdf',
      detail:
        '556 randomised (279 osimertinib, 277 comparator gefitinib or erlotinib); median overall survival 38.6 months (95% CI 34.5-41.8) vs 31.8 (26.6-36.0), HR 0.799 (95.05% CI 0.641-0.997), P = 0.046; alive at 36 months 54% vs 44%; 85 of 277 control patients (31%) received osimertinib as first subsequent therapy; the primary analysis had reported median progression-free survival 18.9 vs 10.2 months, HR 0.46.',
    },
    {
      title: 'Sleight (2000), "Debate: Subgroup analyses in clinical trials: fun to look at - but don\'t believe them!", Current Controlled Trials in Cardiovascular Medicine 1:25',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC59592',
      detail:
        'ISIS-2 patients split into 12 astrological subgroups; aspirin\'s overall benefit P < 0.00001, yet Gemini and Libra showed a nonsignificant adverse effect of 9% ± 13%; splitting a trial into 40 subgroups at P < 0.05 is expected to give about two positive results by chance.',
    },
    {
      title: 'Wikipedia, "Number needed to treat"',
      url: 'https://en.wikipedia.org/wiki/Number_needed_to_treat',
      detail:
        'NNT = 1/(control event rate - experimental event rate) = 1/ARR; relative risk reduction = ARR/control rate; worked ASCOT-LLA example with 2.67% vs 1.65% over 3.3 years giving ARR 1.02% and NNT about 98 despite a 36% relative risk reduction; NNT changes with follow-up time.',
    },
    {
      title: 'Wikipedia, "Logrank test"',
      url: 'https://en.wikipedia.org/wiki/Logrank_test',
      detail:
        'Hazard ratio as the constant ratio of hazard functions between arms; Kaplan-Meier assumptions (censoring unrelated to prognosis, same survival probabilities for early and late recruits); power depends on the expected number of events.',
    },
    {
      title: 'Wong, Siah & Lo (2019), "Estimation of clinical trial success rates and related parameters", Biostatistics 20:273',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6409418/',
      detail: 'Used here for the base-rate argument: biomarker-based patient selection gave an overall success rate of 10.3% against 5.5% without, 2005-2015.',
    },
  ],
}
