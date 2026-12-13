import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Clinical trials.
 *
 * Local constants with sources (full citations in `sources`):
 * - Wong, Siah & Lo (2019): 406,038 entries, 185,994 trials, 21,143 compounds, 2000-2015; overall probability of
 *   success phase 1 to approval 13.8%; phase transitions 66.4% (1->2), 58.3% (2->3), 59.0% (3->approval);
 *   oncology 3.4%, vaccines 33.4%, all other areas combined 20.9%; biomarker-selected 10.3% vs 5.5%.
 * - Wikipedia "Phases of clinical research": phase 1 20-100 participants, success about 52%, cost $1.4-6.6M;
 *   phase 2 100-300, 28.9%, $7-20M; phase 3 300-3,000+, 57.8%, $11-53M (median $19M across 59 approvals 2015-16);
 *   whole process 12-18 years, about $2 billion.
 * - Wouters, McKee & Luyten (2020): median capitalised R&D cost per new agent $985.3M (mean $1,335.9M);
 *   uncapitalised outlays median $319.3M; 63 of 355 agents approved 2009-2018.
 * - Brown et al. (2022): median 8.3 years from first-in-human to approval, 405 drugs approved 2010-2020.
 * - WHI: 27,347 women; oestrogen + progestin CHD HR 1.24 (1.00-1.54), breast cancer 1.24 (1.02-1.50),
 *   stroke 1.31 (1.02-1.68), hip fracture 0.67 (0.47-0.96); stopped July 2002 at mean 5.2 years.
 * - Sample size rule of thumb checked against the two-sample t-test table on the Wikipedia sample-size page:
 *   at 5% two-sided significance and 80% power, 393, 64 and 26 per group for standardised effects 0.2, 0.5, 0.8.
 */
const Z_ALPHA = 1.96 // two-sided 5%
const Z_BETA = 0.8416 // 80% power
const SAMPLE_CONSTANT = 2 * (Z_ALPHA + Z_BETA) ** 2 // about 15.7, the "16" in 16 sigma^2 / delta^2
const EVENT_CONSTANT = 4 * (Z_ALPHA + Z_BETA) ** 2 // about 31.4, for the log-rank event count
const POS_PHASE1_TO_APPROVAL = 0.138
const P1_TO_P2 = 0.664
const P2_TO_P3 = 0.583
const P3_TO_APPROVAL = 0.59

/** What each phase is for, for the matching problem. */
const PHASES = [
  { phase: 'Phase 1', job: 'find a dose a human body tolerates, and measure what the body does to the drug' },
  { phase: 'Phase 2', job: 'find out whether the drug does anything to the disease, and at which dose' },
  { phase: 'Phase 3', job: 'measure the size of the benefit and the harms against the current standard of care, in enough patients to be believed' },
  { phase: 'Phase 4', job: 'watch for rare harms and long-term effects once the drug is in ordinary use' },
]

export const trials: Topic = {
  id: 'l9-trials',
  level: 9,
  unit: 'evidence',
  title: 'Clinical trials',
  summary:
    'Why randomisation and blinding exist, what each phase is actually testing, the arithmetic that fixes how many patients you need, and where the 86% of drugs that fail drop out.',
  prereqs: ['l9-biomarkers'],
  minutes: 24,
  why: `Two groups of people take different treatments and one group fares better. How do you tell whether the
treatment made the difference? Follow who entered each group, who knew the assignment and who was still
counted at the end.`,
  body: [
    {
      kind: 'text',
      md: `By the end of the 1990s, hormone replacement therapy after menopause looked like one of the best-established
preventive treatments in medicine. Dozens of observational studies, following women who took it against women who
did not, found substantially less heart disease in the treated group. The biology was plausible: oestrogen improves
the lipid profile.

The **Women's Health Initiative** then randomised **27,347** women to hormone therapy or placebo. In the arm given
oestrogen plus a progestin, coronary heart disease came out at a **hazard ratio** of **1.24** (95% CI 1.00-1.54),
and breast cancer at **1.24** (1.02-1.50), with stroke at **1.31** (1.02-1.68) against a real benefit for fractures
(hip fracture 0.67). A **hazard ratio** is the ratio of the rate at which events happen in one arm to the rate in
the other, so 1.24 means events arrived about a quarter faster on treatment, and the bracketed pair is the **95%
confidence interval**, the range of hazard ratios compatible with the data; the next topic takes both apart.
The trial was stopped in **July 2002** after a mean 5.2 years because the harms outweighed the benefits.

The observational studies were not fraudulent or even badly done. Women who took hormone therapy were, on average,
healthier, richer and more likely to see a doctor than women who did not. The treatment was partly a marker of
being the kind of person who does not have heart attacks.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Randomisation does one thing, and it is the thing nothing else can do: it makes the treated and untreated
groups alike in **every** respect, including the ones nobody thought to measure. Every other study design is an
argument that the groups were similar enough. Randomisation is a guarantee, up to chance.`,
    },
    {
      kind: 'text',
      md: `## The three defences

A trial is built to keep out three separate kinds of error.

| Defence | What it blocks |
|---|---|
| **Randomisation** | confounding: that the people who got the drug differed to begin with |
| **Blinding** | expectation: that patients report, and doctors record, what they hope to see |
| **A pre-specified primary endpoint** | multiplicity: that out of twenty things measured, the one that came out best gets reported as the finding |

**Blinding** means neither the patient nor the assessor knows which arm the patient is in. It matters most when the
endpoint is subjective. A pain score, a cognitive scale, a judgement of whether a scan has worsened: all can move
by a useful fraction of a drug effect just from knowing the answer. It matters least for death, which is reported
the same way whoever is looking.

Blinding also fails in characteristic ways, and the failures are worth watching for. A drug with a distinctive side
effect tells patients which arm they are in. You will see this again in this level: the Alzheimer's antibodies
cause a recognisable brain-imaging abnormality in a fifth of recipients, and their critics argue that the resulting
partial unblinding could move a caregiver-reported scale by about as much as the drug did.

The **primary endpoint** is declared, with its analysis, before the data are seen. Everything else is secondary and
is read as a hypothesis rather than a result. This is a convention, not a law of nature, and it is the single
convention that most protects you as a reader: a trial that missed its primary endpoint and reports a triumphant
secondary one has told you about a hypothesis.`,
    },
    {
      kind: 'check',
      prompt: `A trial allocates treatment at random, but many participants who feel worse stop reporting their symptoms.
What can go wrong if the analysis uses only complete diaries?`,
      explanation: `Completing a diary now depends on the outcome. The people left in each group may differ systematically
even though the starting groups were randomised. Check how much follow-up is missing in each group and
why.`,
    },
    {
      kind: 'text',
      md: `## What the phases are for

The phase numbers are a regulatory convention, but they map onto genuinely different questions.

| Phase | Typical size | Question |
|---|---|---|
| Phase 1 | 20-100 (healthy volunteers, or patients in cancer) | What dose can a body tolerate, and what does the body do to the drug? |
| Phase 2 | 100-300 patients | Does it do anything to the disease, and at what dose? |
| Phase 3 | 300-3,000+ patients | How big is the benefit against standard care, and what does it cost in harms? |
| Phase 4 | everyone treated | What rare or late harms appear in ordinary use? |

Phase 1 is about the drug as a chemical in a body: the pharmacokinetics of the previous unit, plus tolerability.
Phase 2 is the first test of the *biological hypothesis*, usually on a biomarker or a short-term clinical measure.
Phase 3 is the test of the *clinical claim*, with the endpoint and the comparator that the regulator and the market
will judge.

Reported costs per trial, in the mid-2010s, ran about **\\$1.4-6.6 million** for phase 1, **\\$7-20 million** for
phase 2 and **\\$11-53 million** for phase 3, with a median of about **\\$19 million** for the phase 3 trials
supporting 59 approvals in 2015-16.`,
    },
    {
      kind: 'text',
      md: `## How many patients: the arithmetic that cannot be argued with

Everything about a trial's size follows from one comparison: the effect you are looking for against the noise in the
measurement.

For a continuous outcome measured in each of two equal groups, with standard deviation $\\sigma$ and a true
difference $\\delta$, the number per group needed for a two-sided 5% test with 80% power is

$$n = \\frac{2(z_{\\alpha/2} + z_{\\beta})^2 \\sigma^2}{\\delta^2}
= \\frac{2(1.96 + 0.84)^2 \\sigma^2}{\\delta^2} \\approx \\frac{16\\,\\sigma^2}{\\delta^2}$$

The two $z$ values are the standard normal quantiles for a 5% false-positive rate and a 20% false-negative rate.
Published tables agree with the rule of thumb: for standardised effects $\\delta/\\sigma$ of 0.2, 0.5 and 0.8 they
give 393, 64 and 26 per group, against $16/0.04 = 400$, $16/0.25 = 64$ and $16/0.64 = 25$.

Two consequences are worth internalising.

- **Size scales as the inverse square of the effect.** Halving the effect you are hunting quadruples the trial.
- **Noise is as expensive as a small effect.** A scale with twice the measurement error needs four times the
  patients, which is why so much trial design is argument about endpoints.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `$n \\approx 16\\,\\sigma^2/\\delta^2$ per group for 80% power at 5% significance. For a binary outcome with
rates $p_1$ and $p_2$, the same algebra gives $n \\approx 16\\,\\bar{p}(1-\\bar{p})/(p_1-p_2)^2$, with
$\\bar{p}$ the average of the two rates.`,
    },
    {
      kind: 'text',
      md: `### Trials that count events, not people

When the endpoint is time to an event (death, a heart attack, progression of a tumour), the trial's power depends on
the number of **events**, not the number of patients. The standard approximation for detecting a hazard ratio
$\\theta$, at the same 5% and 80%, is

$$E \\approx \\frac{4(z_{\\alpha/2}+z_{\\beta})^2}{(\\ln \\theta)^2} \\approx \\frac{31.4}{(\\ln \\theta)^2}$$

For a hazard ratio of 0.80, $\\ln 0.80 = -0.223$ and $E \\approx 631$ events. The SELECT trial of semaglutide,
which you will meet in the GLP-1 case, accumulated **1,270** events of its primary composite in 17,604 patients over
a mean 39.8 months, and reported a hazard ratio of 0.80 with a confidence interval of 0.72 to 0.90: about twice the
minimum event count, and correspondingly tight.

This is why outcome trials are run in high-risk populations and for years. You are not recruiting patients; you are
recruiting events. A population at half the risk needs twice as many patients or twice as long.`,
    },
    {
      kind: 'text',
      md: `## Attrition: where drugs die

The cleanest large study of this followed **185,994 trials of 21,143 compounds** between 2000 and 2015. For
industry-sponsored programmes it found an overall probability of **13.8%** that a drug entering phase 1 is
eventually approved, with phase-to-phase transitions of about **66%** from phase 1 to 2, **58%** from 2 to 3 and
**59%** from 3 to approval.

Those two sets of numbers do not multiply to each other, and the discrepancy is instructive rather than an error:
the overall figure is estimated path by path over whole development programmes, while the transitions are estimated
pairwise, and a compound can enter a phase more than once, in more than one indication.

A second large count, of **12,728 phase transitions** across 9,704 programmes between 2011 and 2020, puts the same
transitions at **52.0%**, **28.9%** and **57.8%**, with **7.9%** approved from phase 1. Both studies are careful and
they disagree by a factor of nearly two on the overall figure, because they count different things: this one divides
the programmes that advanced by the programmes that advanced *or were suspended*, so a programme dropped for
commercial or portfolio reasons counts as a failure, and it stops at the transition rather than following a
compound's whole path. Its authors also warn that the phase 1 figure is probably flattered, because a large company
need not disclose a phase 1 programme it quietly drops.

Neither number is the true one. When a success rate is quoted at you, the definition is doing most of the work, so
the first question is what counted as a failure.

Two differences inside that average matter more than the average:

- **Therapeutic area.** Oncology came out at **3.4%** overall, vaccines at **33.4%**, and everything else combined
  at **20.9%**. Cancer trials are cheap to start and brutal to finish.
- **Patient selection.** Programmes that used a biomarker to choose patients succeeded **10.3%** of the time against
  **5.5%** without one, in the same period. Knowing whose disease your mechanism is in is worth roughly a doubling.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `At a 13.8% overall probability of success, every approval stands on about
${num(1 / POS_PHASE1_TO_APPROVAL, 2)} molecules entering phase 1. The median capitalised research and development
cost per approved agent has been estimated at **\\$985 million** (mean \\$1,336 million), against median
out-of-pocket outlays of **\\$319 million**: most of the headline figure is failure and the cost of time.`,
    },
    {
      kind: 'text',
      md: `## Time

The median from the first dose in a human to marketing authorisation, across **405 drugs approved between 2010 and
2020**, was **8.3 years**, and it did not shorten over that decade. Add discovery and preclinical work before it and
you reach the familiar decade-plus figure.

Nothing in that interval is mostly paperwork. Phase 1 takes a year because doses are escalated in small cohorts with
waiting periods between them. Phase 2 and 3 take years because events have to happen, and because recruiting a few
thousand patients with one disease, from hundreds of hospitals, is slow. When you read that a technology will
compress drug development, the question to ask is which of those intervals it shortens.`,
    },
    {
      kind: 'text',
      md: `## Designs you will meet, and what each cannot tell you

- **Randomised, double-blind, placebo-controlled.** The reference design. Cannot be used when withholding an
  effective treatment is unethical; then the comparator is active, and the claim becomes **non-inferiority**
  (no worse than the existing drug by a margin stated in advance) or superiority against it.
- **Single-arm, response-rate.** Common for accelerated approval in cancer: give the drug to 50-150 patients with no
  remaining options and count how many tumours shrink by the amount the protocol defines. Establishes that the drug does something to tumours.
  Establishes nothing about survival, because there is no control group and the patients were selected.
- **Open-label with an objective endpoint.** Acceptable when the endpoint cannot be influenced by belief: death, a
  laboratory value, a count of transfusions.
- **Crossover of the control arm.** Patients in the control arm who progress are given the study drug. Humane, and
  it dilutes any difference in overall survival; a quarter to two-thirds of a control arm crossing over can mask a
  real survival benefit. You will see this in both the oncology cases.
- **Interim analysis and stopping rules.** An independent monitoring committee looks at the accumulating data and can
  stop for harm, as in CAST and ACCORD, or for overwhelming benefit. Trials stopped early for benefit systematically
  overstate the effect, because they stop at a favourable fluctuation.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `**Intention to treat.** Patients are analysed in the arm they were randomised to, whatever they actually
took. It sounds perverse and it is essential: analysing only the patients who completed the drug throws away the
randomisation, because tolerating a drug is not random. In SELECT, 16.6% of the semaglutide arm stopped the drug for
adverse events against 8.2% of placebo; comparing only the completers would compare the hardy with everyone.`,
    },
  ],
  worked: {
    problem: `You want to test a drug on a cognitive scale where the standard deviation of 18-month change is 2.0
points, and you think the drug slows decline by 0.45 points. How many patients per arm do you need for 80% power at
two-sided 5% significance, and what does the answer imply about the endpoint?`,
    steps: [
      `Use $n = 16\\sigma^2/\\delta^2$ per arm.`,
      `$\\sigma^2 = 2.0^2 = 4.0$ and $\\delta^2 = 0.45^2 = ${fmt(0.45 ** 2, 3)}$.`,
      `$n = 16 \\times 4.0 / ${fmt(0.45 ** 2, 3)} = ${fmt((16 * 4) / 0.45 ** 2, 3)}$ per arm, so about ${fmt((2 * 16 * 4) / 0.45 ** 2, 3)} patients in total.`,
      `The implication: an effect this small relative to the noise can only be seen in a trial of this size, and the trial is then powered to detect it but says nothing about whether 0.45 points matters to a patient. Size answers detectability; it does not answer importance.`,
    ],
    answer: `About ${fmt((16 * 4) / 0.45 ** 2, 3)} patients per arm, roughly ${fmt((2 * 16 * 4) / 0.45 ** 2, 3)} in total. The real Alzheimer's antibody trials later in this level are about three times that size, at roughly 900 per arm, and the gap is instructive: the formula assumes nobody drops out, one analysis at the end, one endpoint, and a standard deviation known in advance. The 17% dropout costs a factor of about 1.2, interim looks and several protected endpoints perhaps 1.1 each, and the rest is the standard deviation: assume 2.9 points instead of 2.0 and the requirement doubles, because $n$ goes as $\\sigma^2$. So the single most expensive assumption in sizing a trial is the one you know least about before running it. The formula gives the floor, not the enrolment.`,
  },
  problems: [
    {
      id: 'sample-size-continuous',
      make(rng) {
        const sigma = rng.pick([1.5, 2, 3, 5, 10])
        const delta = rng.pick([0.5, 1, 1.5, 2])
        const n = (SAMPLE_CONSTANT * sigma ** 2) / delta ** 2
        return {
          kind: 'numeric',
          prompt: `An endpoint has a standard deviation of ${sigma} units. You want 80% power at two-sided 5%
significance to detect a difference of ${delta} units between two equal arms. How many patients per arm do you need?
(Use $n = 16\\sigma^2/\\delta^2$.)`,
          answer: n,
          unit: 'patients per arm',
          tolerance: 0.05,
          solution: `$n = 16 \\times ${sigma}^2 / ${delta}^2 = 16 \\times ${fmt(sigma ** 2, 3)} / ${fmt(delta ** 2, 3)} = ${fmt(n, 3)}$ per arm.`,
        }
      },
    },
    {
      id: 'sample-size-doubling',
      make(rng) {
        const factor = rng.pick([2, 3, 1.5])
        return {
          kind: 'numeric',
          prompt: `A trial is powered for a given effect. The effect turns out to be ${factor} times smaller than
assumed, with the same measurement noise. By what factor must the trial grow to keep the same power?`,
          answer: factor ** 2,
          unit: 'x',
          tolerance: 0.01,
          solution: `Sample size goes as $1/\\delta^2$, so dividing the effect by ${factor} multiplies the required size
by $${factor}^2 = ${fmt(factor ** 2, 3)}$. This inverse-square law is why overestimating an effect size is the most
common way to run an underpowered trial.`,
        }
      },
    },
    {
      id: 'events-for-hazard-ratio',
      make(rng) {
        const hr = rng.pick([0.6, 0.7, 0.75, 0.8, 0.85])
        const events = EVENT_CONSTANT / Math.log(hr) ** 2
        return {
          kind: 'numeric',
          prompt: `A time-to-event trial aims to detect a hazard ratio of ${hr} with 80% power at two-sided 5%
significance. Roughly how many events must the trial accumulate?
(Use $E = 31.4/(\\ln \\theta)^2$.)`,
          answer: events,
          unit: 'events',
          tolerance: 0.05,
          solution: `$\\ln ${hr} = ${fmt(Math.log(hr), 3)}$, so $E = 31.4 / ${fmt(Math.log(hr) ** 2, 3)} = ${fmt(events, 3)}$ events.
Patients matter only through how many events they generate, which is why outcome trials recruit high-risk
populations and run for years.`,
        }
      },
    },
    {
      id: 'patients-from-events',
      make(rng) {
        const hr = rng.pick([0.7, 0.8])
        const annualRate = rng.pick([0.02, 0.03, 0.05])
        const years = rng.pick([2, 3, 4])
        const events = EVENT_CONSTANT / Math.log(hr) ** 2
        const patients = events / (annualRate * years)
        return {
          kind: 'numeric',
          prompt: `A trial needs to detect a hazard ratio of ${hr} (requiring about ${fmt(events, 3)} events). The
population suffers events at ${fmt(annualRate * 100)}% per year and the trial will run ${years} years. Ignoring
dropout and the treatment's own effect on the event rate, how many patients must be randomised in total?`,
          answer: patients,
          unit: 'patients',
          tolerance: 0.05,
          hint: 'Events per patient over the trial = annual rate x years.',
          solution: `Each patient contributes about $${fmt(annualRate, 3)} \\times ${years} = ${fmt(annualRate * years, 3)}$ events.
Total patients $= ${fmt(events, 3)} / ${fmt(annualRate * years, 3)} = ${fmt(patients, 3)}$.
Halve the risk of the population and you double this number.`,
        }
      },
    },
    {
      id: 'cumulative-attrition',
      make(rng) {
        const p1 = rng.pick([P1_TO_P2, 0.52, 0.7])
        const p2 = rng.pick([P2_TO_P3, 0.289, 0.4])
        const p3 = rng.pick([P3_TO_APPROVAL, 0.578, 0.65])
        const cumulative = p1 * p2 * p3 * 100
        return {
          kind: 'numeric',
          prompt: `A portfolio's transition probabilities are ${fmt(p1 * 100)}% from phase 1 to phase 2,
${fmt(p2 * 100)}% from phase 2 to phase 3, and ${fmt(p3 * 100)}% from phase 3 to approval. If the transitions are
independent, what percentage of molecules entering phase 1 reach approval?`,
          answer: cumulative,
          unit: '%',
          tolerance: 0.03,
          solution: `$${fmt(p1, 3)} \\times ${fmt(p2, 3)} \\times ${fmt(p3, 3)} = ${fmt(cumulative / 100, 3)}$, i.e. ${fmt(cumulative, 3)}%.
Published path-by-path estimates put the real industry figure at about 13.8%; multiplying pairwise transitions does
not reproduce it, because compounds re-enter phases and run in several indications.`,
        }
      },
    },
    {
      id: 'starts-per-approval',
      make(rng) {
        const pos = rng.pick([0.138, 0.034, 0.209, 0.334])
        const area =
          pos === 0.138 ? 'all industry programmes' : pos === 0.034 ? 'oncology' : pos === 0.209 ? 'all areas except oncology and vaccines' : 'vaccines'
        return {
          kind: 'numeric',
          prompt: `The probability that a molecule entering phase 1 is eventually approved is ${fmt(pos * 100)}% for
${area}. How many phase 1 starts does one approval require, on average?`,
          answer: 1 / pos,
          unit: 'molecules',
          tolerance: 0.03,
          solution: `$1/${fmt(pos, 3)} = ${fmt(1 / pos, 3)}$ molecules entering phase 1 per approval.
The spread between areas is the single largest driver of what research in a field costs: oncology needs about
${fmt(1 / 0.034, 2)} starts per approval, vaccines about ${fmt(1 / 0.334, 2)}.`,
        }
      },
    },
    {
      id: 'phase-jobs',
      make(rng) {
        const index = rng.int(0, PHASES.length - 1)
        const target = PHASES[index]
        const others = rng.shuffle(PHASES.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `Which phase is described: ${target.job}?`,
          options: options.map((option) => option.phase),
          correct: options.indexOf(target),
          solution: `${target.phase}: ${target.job}.`,
        }
      },
    },
    {
      id: 'why-randomise',
      make() {
        return {
          kind: 'choice',
          prompt: `Observational studies found that women taking hormone therapy had less heart disease; the randomised
Women's Health Initiative found a hazard ratio of 1.24 (95% CI 1.00-1.54) for coronary heart disease. What does the
discrepancy best illustrate?`,
          options: [
            'Treated and untreated groups in observational studies differ in ways that also affect the outcome, and randomisation is the only design that removes differences nobody measured.',
            'The observational studies must have measured heart disease incorrectly.',
            'Randomised trials are prone to false positives when the confidence interval touches 1.',
            'Hormone therapy has no effect on any outcome.',
          ],
          correct: 0,
          solution: `Women who took hormone therapy were healthier and better-off to begin with, so the treatment acted
partly as a marker for low risk. The same trial found a real benefit on fractures (hip fracture HR 0.67), which is
why "the observational studies were wrong about everything" is also the wrong lesson.`,
        }
      },
    },
    {
      id: 'single-arm-limits',
      make() {
        return {
          kind: 'choice',
          prompt: `A single-arm trial gives a drug to 120 patients with a cancer that has progressed on all available
treatments, and 36% of tumours shrink by at least 30%. What does this establish?`,
          options: [
            'That the drug has activity against these tumours; it cannot measure survival benefit, because there is no comparison group and the patients were selected.',
            'That the drug extends survival by about 36%.',
            'Nothing, because trials without a control group carry no information.',
            'That the drug is better than the available treatments, which these patients had already failed.',
          ],
          correct: 0,
          solution: `Tumour shrinkage in patients whose tumours were growing is informative: tumours do not usually
shrink on their own. But the response rate is a surrogate, the patients were chosen, and the comparison with no
treatment is imagined rather than measured. This is the standard evidence base for accelerated approval, where
43% of 2013-2017 cancer indications had demonstrated clinical benefit five years later.`,
        }
      },
    },
    {
      id: 'development-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these stages of drug development in order.',
          items: [
            'Choose a target and show that acting on it changes the disease biology in cells and animals',
            'Optimise a molecule for potency, selectivity and pharmacokinetics',
            'Phase 1: escalate the dose in a few dozen people and measure exposure and tolerability',
            'Phase 2: test the biological hypothesis in patients, usually on a biomarker or short-term measure',
            'Phase 3: measure the clinical benefit against standard care in enough patients to be believed',
            'Phase 4: watch for rare and late harms in ordinary use',
          ],
          solution: `Each stage asks a question the previous one could not answer. The median time from the first human
dose to approval, across 405 drugs approved in 2010-2020, was 8.3 years, and discovery and preclinical work come
before that.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wong, Siah & Lo (2019), "Estimation of clinical trial success rates and related parameters", Biostatistics 20:273',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6409418/',
      detail:
        '406,038 entries covering 185,994 unique trials and 21,143 compounds, January 2000 to October 2015; industry analysis of 41,040 development paths and 67,752 phase transitions; overall probability of success phase 1 to approval 13.8%; transitions 66.4% (1 to 2), 58.3% (2 to 3), 59.0% (3 to approval); oncology 3.4%, vaccines 33.4%, all other groups combined 20.9%; biomarker-based patient selection 10.3% vs 5.5% without, 2005-2015.',
    },
    {
      title: 'Wikipedia, "Phases of clinical research"',
      url: 'https://en.wikipedia.org/wiki/Phases_of_clinical_research',
      detail:
        'Phase 1 20-100 participants, cost about $1.4-6.6M; phase 2 100-300 patients, $7-20M; phase 3 300-3,000+, $11-53M with a median of $19M across the 59 approvals of 2015-16; whole process about 12-18 years and about $2 billion; about 90% of candidates fail across phases 1-3. The costs are cited on the page (Sertkaya et al. 2016; Moore et al. 2018). The page also tabulates phase success rates with no citation; this topic takes those from the BIO report below instead.',
    },
    {
      title: 'BIO, Informa Pharma Intelligence and QLS Advisors, "Clinical Development Success Rates and Contributing Factors 2011-2020"',
      url: 'https://go.bio.org/rs/490-EHZ-999/images/ClinicalDevelopmentSuccessRates2011_2020.pdf',
      detail:
        'February 2021, from Informa Pharma Intelligence Biomedtracker and Pharmapremia data: 12,728 phase transitions across 9,704 development programmes at 1,779 companies, 1 January 2011 to 30 November 2020. Phase I to II 52.0% (n=4,414), Phase II to III 28.9% (n=4,933), Phase III to NDA/BLA 57.8% (n=1,928), NDA/BLA to approval 90.6% (n=1,453); likelihood of approval from Phase I 7.9% (n=12,728). A transition success rate is programmes that advanced divided by programmes that advanced or were suspended, so terminations for commercial, regulatory or portfolio reasons count against it. The report cautions that the Phase I rate may be inflated by delayed reporting or omission bias, since some larger companies do not disclose failed Phase I programmes.',
    },
    {
      title: 'Wouters, McKee & Luyten (2020), "Estimated research and development investment needed to bring a new medicine to market, 2009-2018", JAMA 323:844',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7054832',
      detail:
        '63 of 355 new therapeutic agents approved 2009-2018; median capitalised R&D investment per agent $985.3M (95% CI 683.6-1228.9), mean $1,335.9M; uncapitalised outlays median $319.3M; medians by area from $765.9M (nervous system) to $2,771.6M (antineoplastic and immunomodulating).',
    },
    {
      title: 'Brown, Wobst, Kapoor, Kenna & Southall (2022), "Clinical development times for innovative drugs", Nature Reviews Drug Discovery 21:793',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/9869766/',
      detail:
        '405 of 440 innovative drugs approved by the FDA 2010-2020; median 8.3 years from initiation of the first-in-human study to marketing authorisation, stable across the decade.',
    },
    {
      title: 'Wikipedia, "Women\'s Health Initiative"',
      url: 'https://en.wikipedia.org/wiki/Women%27s_Health_Initiative',
      detail:
        '27,347 women in the hormone therapy trials (16,608 oestrogen plus progestin, 10,739 oestrogen alone); oestrogen plus progestin hazard ratios: coronary heart disease 1.24 (1.00-1.54), stroke 1.31 (1.02-1.68), breast cancer 1.24 (1.02-1.50), hip fracture 0.67 (0.47-0.96), total fractures 0.76 (0.69-0.83); oestrogen plus progestin stopped July 2002 at a mean 5.2 years; earlier observational work had supported a cardioprotective effect.',
    },
    {
      title: 'Wikipedia, "Sample size determination"',
      url: 'https://en.wikipedia.org/wiki/Sample_size_determination',
      detail:
        'Two-sample t-test table at 5% significance and 80% power: 393, 64 and 26 per group for standardised effect sizes 0.2, 0.5 and 0.8; z = 1.96 for a two-sided 95% interval. These values are what the 16 sigma^2/delta^2 rule of thumb used in this topic reproduces.',
    },
    {
      title: 'Wikipedia, "Logrank test"',
      url: 'https://en.wikipedia.org/wiki/Logrank_test',
      detail:
        'Power for a time-to-event comparison depends on the expected number of events (n times the probability a subject has an event), with 50/50 randomisation and an assumption of proportional hazards; hazard ratio defined as the constant ratio of the two hazard functions.',
    },
    {
      title: 'Lincoff et al. (2023), "Semaglutide and cardiovascular outcomes in obesity without diabetes" (SELECT), NEJM 389:2221',
      url: 'https://gwern.net/doc/longevity/glp/semaglutide/2023-lincoff.pdf',
      detail:
        'Used here for trial-design numbers: 17,604 randomised 1:1; mean follow-up 39.8 months; primary composite 569 (6.5%) vs 701 (8.0%) events, i.e. 1,270 events, hazard ratio 0.80 (95% CI 0.72-0.90); permanent discontinuation for adverse events 16.6% vs 8.2%.',
    },
  ],
}
