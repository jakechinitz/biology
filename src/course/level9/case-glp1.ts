import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * Case: GLP-1 drugs.
 *
 * Local constants with sources (full citations in `sources`):
 * - Native GLP-1: made by intestinal L cells, plasma half-life 1-2 minutes, cleaved by DPP-4 at the N-terminal
 *   His-Ala to the inactive GLP-1(9-36) amide; stimulates glucose-dependent insulin secretion, suppresses glucagon,
 *   slows gastric emptying, reduces food intake through brainstem and hypothalamic receptors.
 * - Semaglutide: half-life about 7 days (165-184 h); C18 fatty diacid on a lysine side chain binds albumin;
 *   2-aminoisobutyric acid at position 2 blocks DPP-4; molar mass 4,113.6 g/mol.
 * - STEP 1: 1,961 adults (1,306 semaglutide 2.4 mg weekly, 655 placebo), 68 weeks, baseline 105.4 kg and BMI 37.8;
 *   -14.9% vs -2.4% body weight (difference -12.4 points, 95% CI -13.4 to -11.5); -15.3 kg vs -2.6 kg;
 *   >=5% in 86.4% vs 31.5%, >=10% 69.1% vs 12.0%, >=15% 50.5% vs 4.9%, >=20% 32.0% vs 1.7%;
 *   any gastrointestinal adverse event 74.2% vs 47.9%; discontinuation for adverse events 7.0% vs 3.1%.
 * - SURMOUNT-1 (tirzepatide, dual GIP/GLP-1 agonist, half-life about 5 days), 72 weeks: -15.0% (5 mg),
 *   -19.5% (10 mg), -20.9% (15 mg), -3.1% placebo.
 * - SELECT: 17,604 randomised; primary composite 6.5% vs 8.0%, HR 0.80 (0.72-0.90); cardiovascular death
 *   2.5% vs 3.0%, HR 0.85 (0.71-1.01); weight -9.39% vs -0.88% at week 104; discontinuation for adverse
 *   events 16.6% vs 8.2%; mean follow-up 39.8 months.
 * - Oral semaglutide: Rybelsus (diabetes) approved US September 2019; oral Wegovy approved US December 2025;
 *   CHMP recommended tablets of 1.5, 4, 9 and 25 mg in May 2026.
 * - Orforglipron: oral non-peptide GLP-1 receptor agonist, half-life 29-49 h, approved in the US in April 2026 and
 *   the UK in August 2026; phase 3 in type 2 diabetes, 559 adults, 40 weeks, HbA1c down 1.3-1.6 points from 8%,
 *   about 8% body weight (16 lb, 7.3 kg) at the highest dose.
 */
const NATIVE_HALF_LIFE_MIN = 2
const SEMA_HALF_LIFE_DAYS = 7
const STEP1_BASELINE_KG = 105.4
const STEP1_DRUG_PERCENT = 14.9
const STEP1_PLACEBO_PERCENT = 2.4
const SELECT_DRUG_RATE = 0.065
const SELECT_PLACEBO_RATE = 0.08

/** The engineering changes and what each one buys, for the matching problem. */
const MODIFICATIONS = [
  { change: 'a C18 fatty diacid chain attached to a lysine side chain', buys: 'reversible binding to albumin, which keeps the peptide in the circulation and out of the kidney filtrate' },
  { change: '2-aminoisobutyric acid in place of alanine at position 2', buys: 'the DPP-4 enzyme can no longer clip off the first two residues' },
  { change: 'an extra agonist activity at the GIP receptor', buys: 'a second incretin pathway, which in trials produced larger weight loss than GLP-1 alone' },
  { change: 'a non-peptide small molecule that fits the same receptor', buys: 'oral dosing without a peptide to protect, so the drug can be swallowed as an ordinary tablet' },
]

const remaining = (halfLives: number) => 0.5 ** halfLives
const accumulation = (interval: number, halfLife: number) => 1 / (1 - 0.5 ** (interval / halfLife))

export const caseGlp1: Topic = {
  id: 'l9-case-glp1',
  level: 9,
  unit: 'cases',
  title: 'Case: GLP-1 drugs',
  summary:
    'A gut hormone that lasts two minutes, turned into a once-weekly drug by two chemical changes, and what its trials established about weight, about cardiovascular events, and about the difference between the two.',
  prereqs: ['l9-fix', 'l9-pk'],
  minutes: 24,
  why: `A signal released after a meal fades in minutes. How did it lead to a long-lasting medicine, and how did
researchers find out what changed beyond the number on a scale?`,
  body: [
    {
      kind: 'text',
      md: `Eat a meal and the cells lining your lower intestine release a peptide hormone called **GLP-1**
(glucagon-like peptide-1). It does four things: it makes the pancreas release insulin, but only while blood glucose
is high; it suppresses glucagon, the hormone that raises glucose; it slows the stomach's emptying; and, acting on
receptors in the brainstem and hypothalamus, it reduces appetite.

That is close to a complete description of what you would want a diabetes and obesity drug to do, and it was known
by the early 1990s. The hormone was useless as a medicine for one reason: **its half-life in blood is one to two
minutes**.

The enzyme responsible is **DPP-4** (dipeptidyl peptidase-4), which snips the first two residues, His-Ala, off the
N-terminus and leaves an inactive fragment. Whatever escapes DPP-4 is filtered out by the kidney.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `A two-minute half-life means a week contains
$7 \\times 24 \\times 60 / 2 = ${fmt((7 * 24 * 60) / NATIVE_HALF_LIFE_MIN, 4)}$ half-lives. There is no dose of the
natural hormone, however large, that a patient could be given weekly: the quantity needed to still have a therapeutic
level a week later exceeds the mass of the patient by many orders of magnitude.`,
    },
    {
      kind: 'text',
      md: `## The two changes

From the pharmacokinetics unit: a drug's half-life is set by how fast it is destroyed and how fast it is cleared.
Semaglutide is the natural hormone with both routes blocked.

| Change | What it does |
|---|---|
| **2-aminoisobutyric acid at position 2** | replaces the alanine that DPP-4 recognises, so the enzyme cannot cut |
| **A C18 fatty diacid on a lysine side chain** | binds reversibly to **albumin**, the most abundant protein in blood |

The second change is the clever one. Albumin is a 66,000-dalton carrier protein at about 600 µM in plasma; it is too
large to pass the kidney's filter. A small peptide that spends most of its time stuck to albumin is hidden from
filtration and from peptidases, and is released slowly as free drug. The result is a half-life of **165 to 184 hours**,
about **7 days**: roughly five thousand times the natural hormone's.

Nothing about the receptor was redesigned. The entire difference between a hormone and a drug here is residence time
in the body.`,
    },
    {
      kind: 'text',
      md: `### What a 7-day half-life does to dosing

Three consequences follow from the exponential decay of the pharmacokinetics topic.

- **The dosing interval can equal the half-life.** After one week, ${fmt(remaining(1) * 100)}% of a dose remains, so
  weekly injections give a sawtooth that stays within a factor of two.
- **Steady state takes about a month.** Levels accumulate to
  $1/(1 - 2^{-\\tau/t_{1/2}}) = ${fmt(accumulation(7, SEMA_HALF_LIFE_DAYS), 3)}$ times the first dose's peak for
  weekly dosing at a 7-day half-life, and reach that plateau after four or five half-lives, i.e. four to five weeks.
- **Mistakes last.** A patient who becomes intolerably nauseated cannot stop being exposed; the drug takes about five
  weeks to wash out. This is the price of the same property that makes the drug convenient.

In practice the dose is escalated over 16 weeks, from 0.25 mg to 2.4 mg weekly. That schedule is not set by
pharmacokinetics, which would need only a month: it is set by the gastrointestinal side effects, which the body
adapts to slowly.`,
    },
    {
      kind: 'text',
      md: `## What the weight trials showed

**STEP 1** randomised **1,961** adults with obesity, 2:1, to semaglutide 2.4 mg weekly or placebo, both with
lifestyle counselling, for **68 weeks**. Mean baseline weight was **105.4 kg**.

| | Semaglutide | Placebo |
|---|---|---|
| Mean weight change | **-14.9%** | **-2.4%** |
| Mean absolute change | -15.3 kg | -2.6 kg |
| Lost at least 5% | 86.4% | 31.5% |
| Lost at least 10% | 69.1% | 12.0% |
| Lost at least 15% | 50.5% | 4.9% |
| Lost at least 20% | 32.0% | 1.7% |
| Any gastrointestinal adverse event | 74.2% | 47.9% |
| Stopped for adverse events | 7.0% | 3.1% |

The estimated difference was **-12.4 percentage points** (95% CI -13.4 to -11.5). For context, the placebo arm had
the same lifestyle counselling and lost 2.4%, and half the semaglutide arm crossed 15%, a magnitude no drug had
previously reached in a trial of this size.

**Tirzepatide** then did better. It agonises both the GLP-1 receptor and the receptor for **GIP**, the other
**incretin**: the two gut hormones that are released when food arrives and that amplify the pancreas's response to
glucose. In **SURMOUNT-1**, at 72 weeks, mean weight change was **-15.0%** at 5 mg,
**-19.5%** at 10 mg and **-20.9%** at 15 mg, against **-3.1%** on placebo.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Mean percentage change and mean kilogram change are not interchangeable. STEP 1's -14.9% applied to a
105.4 kg baseline would be ${fmt((STEP1_BASELINE_KG * STEP1_DRUG_PERCENT) / 100, 3)} kg, while the trial reported
-15.3 kg, because the two means are taken over slightly different quantities and populations. Differences of this
size between a percentage and an absolute figure are normal, and larger discrepancies are worth querying.`,
    },
    {
      kind: 'check',
      prompt: `Suppose a trial measures a clear difference in weight. Can you calculate how many heart attacks were
prevented from that difference alone?`,
      explanation: `The weight data give no count of heart attacks in either group. To estimate a difference in cardiovascular
events directly, define which events count and follow both groups. Watch for the change of outcome in the
next trial.`,
    },
    {
      kind: 'text',
      md: `## From a surrogate to an outcome

Weight and **HbA1c** (the fraction of haemoglobin carrying a stuck-on sugar, which reports average blood glucose
over about three months) are the endpoints these drugs were approved on. Both are **surrogate endpoints**: measures
accepted in place of the outcome that matters, on the assumption that moving them moves the outcome. The biomarkers
topic in this unit is about when that assumption holds. Obesity is associated with cardiovascular disease, but the inference "a drug that reduces weight
reduces heart attacks" is exactly the inference that failed for HDL and for suppressed ventricular beats. Appetite
suppression could in principle come with harms of its own.

**SELECT** tested it. **17,604** people with established cardiovascular disease, a BMI of 27 or more and no diabetes
were randomised to semaglutide 2.4 mg weekly or placebo and followed a mean of 39.8 months.

| | Semaglutide | Placebo | |
|---|---|---|---|
| Cardiovascular death, heart attack or stroke | 6.5% | 8.0% | HR 0.80 (0.72-0.90) |
| Cardiovascular death alone | 2.5% | 3.0% | HR 0.85 (0.71-1.01) |
| Weight change at week 104 | -9.39% | -0.88% | |
| Stopped for adverse events | 16.6% | 8.2% | |

Run the arithmetic the statistics topic sets out: an absolute reduction of
${fmt((SELECT_PLACEBO_RATE - SELECT_DRUG_RATE) * 100, 2)} percentage points, so a **number needed to treat** (one
divided by that absolute reduction: how many patients you must treat, for as long as the trial ran, to prevent one
event) of ${fmt(1 / (SELECT_PLACEBO_RATE - SELECT_DRUG_RATE), 2)} for about three and a half years, in a population
at high risk to begin with. The composite was met; cardiovascular death alone was not significant on its own.

Note also the weight loss in SELECT: **-9.39%**, against -14.9% in STEP 1. Same drug, same dose, less weight lost,
because this was an unselected cardiovascular population rather than people enrolled in a weight-loss programme.
Effect sizes travel worse than they look.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `SELECT is the piece of evidence that changes what the drug class *is*: not a weight drug with a plausible
story about long-term benefit, but a drug with a measured effect on cardiovascular events. Which surrogate a drug is
approved on and which outcome has actually been measured are different facts, and the second is the one that governs
how a treatment is positioned in guidelines and in reimbursement.`,
    },
    {
      kind: 'text',
      md: `## Getting rid of the needle

A peptide swallowed as a tablet is digested and poorly absorbed, which is why these drugs began as injections. Two
routes around it are now in use, both dated here as of 2026.

**Oral semaglutide** is the same molecule, formulated with an absorption enhancer. Tablets were approved for
diabetes in the US in September 2019, and an oral version for weight management was approved there in December 2025,
with the European regulator's committee recommending strengths of 1.5, 4, 9 and 25 mg in May 2026. Compare the
quantities: 25 mg a day orally against 2.4 mg a week by injection, which is roughly
${fmt((25 * 7) / 2.4, 2)} times as much peptide per week. Most of an oral dose never reaches the blood, and the
ratio is a rough measure of how expensive it is to feed a peptide through a gut wall.

**Orforglipron** takes the other route: not a peptide at all, but a small molecule that fits the same receptor, with
a half-life of 29-49 hours and ordinary tablet pharmacokinetics. It was approved in the US in April 2026 and in the
UK in August 2026. In a 40-week phase 3 trial in 559 adults with type 2 diabetes it lowered HbA1c by 1.3 to 1.6
percentage points from a baseline of 8%, with about 8% body weight (around 7.3 kg) lost at the highest dose, and
gastrointestinal side effects in 44-70% of participants against 18% on placebo.

The pattern to notice: the same receptor, reached by three different modalities, with the trade-offs the modalities
topic predicted. The peptide injection gives the largest effect per milligram and the best control of exposure; the
oral peptide trades material efficiency for convenience; the small molecule trades some effect size for manufacture
and distribution as a pill.`,
    },
    {
      kind: 'text',
      md: `## What is still unsettled

- **Durability.** The trials dosed continuously: 68 weeks in STEP 1, with only 7 weeks of off-treatment follow-up
  afterwards, and a mean 34 months of exposure in SELECT. What happens to weight and to cardiovascular risk after
  stopping is the question that decides whether these are courses of treatment or lifelong medicines, and it is not
  what these trials measured.
- **Tolerability in practice.** Three quarters of STEP 1 participants had a gastrointestinal adverse event, and
  16.6% of SELECT participants stopped the drug for adverse events against 8.2% on placebo, in trials with
  structured dose escalation and close follow-up. How many patients stay on the drug outside a trial is the gap
  between efficacy and effectiveness that phase 3 cannot measure.
- **Where else the receptor matters.** The same mechanism is being approved for further indications: tirzepatide for
  moderate-to-severe obstructive sleep apnoea in the US in December 2024, and semaglutide for metabolic liver
  disease (MASH) with moderate to advanced fibrosis, approved in the US in August 2025 and recommended by the
  European regulator's committee in March 2026. That is what happens when a
  mechanism turns out to sit upstream of several diseases at once.`,
    },
  ],
  worked: {
    problem: `A patient injects 2.4 mg of semaglutide weekly, and the half-life is 7 days. (a) What fraction of a dose
remains when the next one is given? (b) What is the steady-state accumulation factor? (c) If the patient stops, how
long until less than 5% of the steady-state level remains?`,
    steps: [
      `(a) One week is exactly one half-life, so ${fmt(remaining(1) * 100)}% remains.`,
      `(b) Each dose adds to half of the previous total, so the plateau is $1 + 1/2 + 1/4 + \\cdots = ${fmt(accumulation(7, SEMA_HALF_LIFE_DAYS), 2)}$ times a single dose's peak.`,
      `(c) From the steady-state peak, we need $0.5^{n} < 0.05$, so $n > \\log(0.05)/\\log(0.5) = ${fmt(Math.log(0.05) / Math.log(0.5), 3)}$ half-lives.`,
      `That is ${fmt((Math.log(0.05) / Math.log(0.5)) * SEMA_HALF_LIFE_DAYS, 3)} days, about a month, and five half-lives (35 days) to be properly clear.`,
    ],
    answer: `50% remains at one week; steady state is twice the first peak; washout to under 5% takes about ${fmt((Math.log(0.05) / Math.log(0.5)) * SEMA_HALF_LIFE_DAYS, 2)} days. The convenience of weekly dosing and the slowness of stopping are the same property.`,
  },
  problems: [
    {
      id: 'native-decay',
      make(rng) {
        const minutes = rng.pick([4, 6, 10, 20, 30])
        const fraction = remaining(minutes / NATIVE_HALF_LIFE_MIN) * 100
        return {
          kind: 'numeric',
          prompt: `Native GLP-1 has a plasma half-life of 2 minutes. What percentage of an injected dose is still in
the blood ${minutes} minutes later?`,
          answer: fraction,
          unit: '%',
          tolerance: 0.03,
          solution: `${minutes} minutes is ${fmt(minutes / NATIVE_HALF_LIFE_MIN, 3)} half-lives, so
$0.5^{${fmt(minutes / NATIVE_HALF_LIFE_MIN, 3)}} = ${fmt(remaining(minutes / NATIVE_HALF_LIFE_MIN), 3)}$, i.e. ${fmt(fraction, 3)}%.
This is why the natural hormone can only be given as a continuous infusion, and why the first drugs in the class were
engineered peptides rather than the hormone itself.`,
        }
      },
    },
    {
      id: 'half-life-ratio',
      make(rng) {
        const drugHalfLifeHours = rng.pick([168, 175, 184, 120])
        const ratio = (drugHalfLifeHours * 60) / NATIVE_HALF_LIFE_MIN
        return {
          kind: 'numeric',
          prompt: `An engineered analogue has a half-life of ${drugHalfLifeHours} hours; the natural hormone's is
2 minutes. By what factor has the half-life been extended?`,
          answer: ratio,
          unit: 'x',
          tolerance: 0.02,
          solution: `$${drugHalfLifeHours} \\times 60 = ${fmt(drugHalfLifeHours * 60, 4)}$ minutes, and
$${fmt(drugHalfLifeHours * 60, 4)}/2 = ${fmt(ratio, 3)}$.
Two chemical changes, one blocking the protease and one parking the peptide on albumin, account for essentially all
of it.`,
        }
      },
    },
    {
      id: 'accumulation-factor',
      make(rng) {
        const halfLife = rng.pick([5, 7, 2, 1.5])
        const interval = rng.pick([7, 14, 1])
        const factor = accumulation(interval, halfLife)
        return {
          kind: 'numeric',
          prompt: `A drug with a half-life of ${halfLife} days is given every ${interval} day${interval > 1 ? 's' : ''}.
By what factor do peak levels accumulate at steady state compared with the first dose?
(Use $1/(1 - 2^{-\\tau/t_{1/2}})$.)`,
          answer: factor,
          unit: 'x',
          tolerance: 0.03,
          solution: `$\\tau/t_{1/2} = ${interval}/${halfLife} = ${fmt(interval / halfLife, 3)}$, so
$2^{-${fmt(interval / halfLife, 3)}} = ${fmt(0.5 ** (interval / halfLife), 3)}$ and the factor is
$1/(1 - ${fmt(0.5 ** (interval / halfLife), 3)}) = ${fmt(factor, 3)}$.
Dosing more often than the half-life means a higher plateau and a smoother curve; dosing much less often means the
drug is nearly gone between doses.`,
        }
      },
    },
    {
      id: 'kg-from-percent',
      make(rng) {
        const baseline = rng.pick([85, 95, STEP1_BASELINE_KG, 120])
        const percent = rng.pick([STEP1_DRUG_PERCENT, STEP1_PLACEBO_PERCENT, 20.9, 9.39])
        const kg = (baseline * percent) / 100
        return {
          kind: 'numeric',
          prompt: `A trial reports a mean weight loss of ${percent}% of body weight in a population whose mean baseline
weight was ${baseline} kg. How many kilograms is that?`,
          answer: kg,
          unit: 'kg',
          tolerance: 0.02,
          solution: `$${baseline} \\times ${fmt(percent / 100, 4)} = ${fmt(kg, 3)}$ kg.
STEP 1 reported both: -14.9% and -15.3 kg from a 105.4 kg baseline, which do not match exactly because the two means
are computed over slightly different quantities.`,
        }
      },
    },
    {
      id: 'select-nnt',
      make(rng) {
        const placebo = rng.pick([0.08, 0.1, 0.05])
        const hrLike = rng.pick([0.8, 0.85, 0.75])
        const drug = placebo * hrLike
        return {
          kind: 'numeric',
          prompt: `In a cardiovascular outcome trial the primary composite occurred in ${fmt(placebo * 100, 3)}% of the
placebo arm and ${fmt(drug * 100, 3)}% of the drug arm over about three and a half years. How many patients must be
treated for that period to prevent one event?`,
          answer: 1 / (placebo - drug),
          unit: 'patients',
          tolerance: 0.03,
          hint: `Subtract the two risks and convert percentage points to a proportion before taking the reciprocal.`,
          solution: `ARR $= ${fmt(placebo * 100, 3)}\\% - ${fmt(drug * 100, 3)}\\% = ${fmt((placebo - drug) * 100, 3)}$ points, so
NNT $= ${fmt(1 / (placebo - drug), 3)}$.
SELECT's own figures, 8.0% against 6.5%, give an NNT of ${fmt(1 / (SELECT_PLACEBO_RATE - SELECT_DRUG_RATE), 3)}.`,
        }
      },
    },
    {
      id: 'responder-threshold',
      make(rng) {
        const threshold = rng.pick([5, 10, 15, 20])
        const rates: Record<number, [number, number]> = {
          5: [86.4, 31.5],
          10: [69.1, 12.0],
          15: [50.5, 4.9],
          20: [32.0, 1.7],
        }
        const [drug, placebo] = rates[threshold]
        const ratio = drug / placebo
        return {
          kind: 'numeric',
          prompt: `In STEP 1, ${drug}% of the semaglutide arm and ${placebo}% of the placebo arm lost at least
${threshold}% of their body weight. What is the risk ratio for reaching that threshold?`,
          answer: ratio,
          unit: 'x',
          tolerance: 0.02,
          solution: `$${drug}/${placebo} = ${fmt(ratio, 3)}$.
The ratio grows as the threshold rises, from about ${fmt(86.4 / 31.5, 2)} at 5% to about ${fmt(32.0 / 1.7, 2)} at 20%:
responder analyses at demanding thresholds flatter a drug, which is why the threshold is always declared in advance.`,
        }
      },
    },
    {
      id: 'oral-dose-ratio',
      make(rng) {
        const oralDaily = rng.pick([14, 25, 50])
        const injectedWeekly = 2.4
        const ratio = (oralDaily * 7) / injectedWeekly
        return {
          kind: 'numeric',
          prompt: `An oral tablet of a peptide is dosed at ${oralDaily} mg daily, while the injected form of the same
peptide is 2.4 mg weekly for a comparable effect. How many times more peptide per week does the oral route consume?`,
          answer: ratio,
          unit: 'x',
          tolerance: 0.02,
          solution: `Oral: $${oralDaily} \\times 7 = ${fmt(oralDaily * 7, 3)}$ mg per week. Ratio $= ${fmt(oralDaily * 7, 3)}/2.4 = ${fmt(ratio, 3)}$.
If the two routes produce similar exposure, the inverse of this ratio is a rough estimate of oral bioavailability,
about ${fmt((1 / ratio) * 100, 2)}%. It is only an estimate: the two formulations differ in how the exposure is spread
over time as well as in how much of it there is.`,
        }
      },
    },
    {
      id: 'modification-purpose',
      make(rng) {
        const index = rng.int(0, MODIFICATIONS.length - 1)
        const target = MODIFICATIONS[index]
        const others = rng.shuffle(MODIFICATIONS.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `Which change buys this: ${target.buys}?`,
          options: options.map((option) => option.change),
          correct: options.indexOf(target),
          solution: `${target.change}: ${target.buys}.`,
        }
      },
    },
    {
      id: 'what-select-establishes',
      make() {
        return {
          kind: 'choice',
          prompt: `Before SELECT, semaglutide was approved on weight and HbA1c. What did SELECT add?`,
          options: [
            'A measured effect on cardiovascular events (6.5% vs 8.0%, HR 0.80), replacing an inference from the surrogate with an outcome.',
            'Proof that weight loss causes the reduction in cardiovascular events.',
            'A demonstration that the drug reduces cardiovascular death, with a hazard ratio of 0.85.',
            'Nothing new, since weight loss was already known to reduce cardiovascular risk.',
          ],
          correct: 0,
          solution: `SELECT measured the outcome instead of assuming it followed from the surrogate. It does not
establish *why*: the benefit could come from weight, from blood pressure, from direct vascular effects or from all
three, and the trial cannot separate them. Cardiovascular death alone had a hazard ratio of 0.85 with an interval
reaching 1.01, so that component was not established on its own.`,
        }
      },
    },
    {
      id: 'why-not-the-hormone',
      make() {
        return {
          kind: 'choice',
          prompt: `Why was native GLP-1 never developed as a drug, even though its biology was understood by the
early 1990s?`,
          options: [
            'A half-life of one to two minutes: DPP-4 cleaves it and the kidney clears it, so no practical dose maintains a therapeutic level.',
            'It does not bind its own receptor tightly enough to be useful.',
            'It cannot be manufactured in sufficient quantity.',
            'Its effects on insulin secretion would cause dangerous hypoglycaemia.',
          ],
          correct: 0,
          solution: `Potency was never the problem; residence time was. The hormone's insulin effect is also
glucose-dependent, which is precisely why the class rarely causes hypoglycaemia on its own. Manufacture of peptides at
scale is demanding but was not the obstacle.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Semaglutide"',
      url: 'https://en.wikipedia.org/wiki/Semaglutide',
      detail:
        'Elimination half-life about 7 days (165-184 hours); C18 fatty diacid side chain on the lysine at GLP-1 position 26 binds albumin; 2-aminoisobutyric acid at position 2 blocks DPP-4; molar mass 4,113.641 g/mol; STEP 1 mean weight change -14.9% vs -2.4% at week 68 in 1,961 adults randomised 2:1; SELECT 17,604 participants with 569/8,803 (6.5%) vs 701/8,801 (8%) events; approvals: Ozempic US December 2017, Rybelsus US September 2019 (EU April 2020), Wegovy US June 2021, Wegovy indication extended to non-cirrhotic MASH with stage F2-F3 fibrosis in the US in August 2025, oral Wegovy US December 2025, CHMP recommendation for oral tablets of 1.5, 4, 9 and 25 mg in May 2026 and for Kayshild in non-cirrhotic MASH with fibrosis in March 2026.',
    },
    {
      title: 'Wilding et al. (2021), "Once-weekly semaglutide in adults with overweight or obesity" (STEP 1), NEJM 384:989',
      url: 'https://discovery.ucl.ac.uk/10127569/1/nejmoa2032183.pdf',
      detail:
        '1,961 adults randomised 2:1 (1,306 semaglutide, 655 placebo); 2.4 mg weekly after escalation from 0.25 mg over 16 weeks; 68 weeks of treatment; baseline weight 105.4 kg, BMI 37.8; -14.9% vs -2.4% (difference -12.4 points, 95% CI -13.4 to -11.5); -15.3 kg vs -2.6 kg; >=5% in 86.4% vs 31.5%, >=10% 69.1% vs 12.0%, >=15% 50.5% vs 4.9%, >=20% 32.0% vs 1.7%; any gastrointestinal adverse event 74.2% vs 47.9%, nausea 44.2% vs 17.4%; discontinuation for adverse events 7.0% vs 3.1%.',
    },
    {
      title: 'Lincoff et al. (2023), "Semaglutide and cardiovascular outcomes in obesity without diabetes" (SELECT), NEJM 389:2221',
      url: 'https://gwern.net/doc/longevity/glp/semaglutide/2023-lincoff.pdf',
      detail:
        '17,604 randomised 1:1; age >=45, BMI >=27, established cardiovascular disease, no diabetes; 2.4 mg weekly; mean follow-up 39.8 months; primary composite 569 (6.5%) vs 701 (8.0%), HR 0.80 (95% CI 0.72-0.90), P < 0.001; cardiovascular death 223 (2.5%) vs 262 (3.0%), HR 0.85 (0.71-1.01), P = 0.07; weight -9.39% vs -0.88% at week 104; permanent discontinuation for adverse events 16.6% vs 8.2%.',
    },
    {
      title: 'Wikipedia, "Tirzepatide"',
      url: 'https://en.wikipedia.org/wiki/Tirzepatide',
      detail:
        'Dual GIP and GLP-1 receptor agonist with greater affinity for the GIP receptor; half-life about 5 days; molar mass 4,813.527 g/mol; SURMOUNT-1 weight change at week 72: -15.0% (5 mg), -19.5% (10 mg), -20.9% (15 mg), -3.1% placebo; approvals: US May 2022 (diabetes), US November 2023 (weight), US December 2024 (obstructive sleep apnoea).',
    },
    {
      title: 'D\'Alessio (2016), "Is GLP-1 a hormone: whether and when?", Journal of Diabetes Investigation 7(Suppl 1):50',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4854505',
      detail:
        'Plasma half-life of GLP-1 given as 1-2 minutes in mammals, set by DPP-4, which cleaves the N-terminal His-Ala dipeptide to give the inactive GLP-1(9-36) amide; GLP-1 stimulates insulin secretion when glucose is elevated and suppresses glucagon; much of secreted GLP-1 is inactivated before reaching the arterial circulation.',
    },
    {
      title: 'Wikipedia, "Glucagon-like peptide-1"',
      url: 'https://en.wikipedia.org/wiki/Glucagon-like_peptide-1',
      detail:
        'Produced by intestinal L cells, mainly distal ileum and colon; half-life about 2 minutes; degraded chiefly by DPP-4 and also by neutral endopeptidase and insulin-degrading enzyme; stimulates glucose-dependent insulin secretion, suppresses glucagon above fasting glucose, delays gastric emptying and reduces food intake via appetite-regulating brain structures; receptors on pancreatic beta cells, brainstem and hypothalamus.',
    },
    {
      title: 'Wikipedia, "Orforglipron"',
      url: 'https://en.wikipedia.org/wiki/Orforglipron',
      detail:
        'Oral non-peptide small-molecule GLP-1 receptor agonist (partial agonist), elimination half-life 29-49 hours; phase 3 in type 2 diabetes with 559 adults over 40 weeks lowered HbA1c by 1.3-1.6 points from 8% and produced about 8% weight loss (about 7.3 kg) at the highest dose; gastrointestinal adverse events in 44-70% vs 18% on placebo; approved in the US in April 2026 and the UK in August 2026.',
    },
  ],
}
