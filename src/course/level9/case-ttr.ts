import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * Case: TTR amyloidosis, four ways.
 *
 * Local constants with sources (full citations in `sources`):
 * - Tafamidis is a pharmacological chaperone binding one of the two thyroxine sites of the TTR tetramer; 20 or
 *   80 mg orally; US list price about $225,000/year in 2020 rising to about $268,000 by 2024; EU approval 2011
 *   (polyneuropathy), US May 2019 (cardiomyopathy).
 * - ATTR-ACT: 441 randomised (264 pooled tafamidis, 177 placebo); all-cause mortality at month 30 29.5% vs 42.9%,
 *   HR 0.70 (95% CI 0.51-0.96); cardiovascular hospitalisations 0.48 vs 0.70 per patient-year, RR 0.68 (0.56-0.81);
 *   6-minute walk decline reduced by 75.68 m and KCCQ-OS decline by 13.65 points; win ratio 1.70 (1.26-2.29).
 * - APOLLO (patisiran): 225 randomised 2:1; 0.3 mg/kg IV every 3 weeks for 18 months; mNIS+7 change -6.0 vs +28.0,
 *   difference -34.0 points (95% CI -39.9 to -28.1); median serum TTR reduction 81%; Norfolk QOL-DN difference
 *   -21.1 points; infusion-related reactions 19% vs 9%; US and EU approval August 2018; price $451,430-$677,145/yr.
 * - Vutrisiran: siRNA-GalNAc conjugate, 25 mg subcutaneously every 3 months; HELIOS-A steady-state TTR reduction
 *   87.6% peak and 81.0% trough; HELIOS-B 655 randomised, primary composite of death and recurrent cardiovascular
 *   events HR 0.72 (0.56-0.93, P = 0.01), monotherapy population HR 0.67 (0.49-0.93), all-cause mortality through
 *   42 months HR 0.65 (0.46-0.90); 259 patients (about 40%) were on tafamidis at baseline; US approval 2022
 *   (polyneuropathy) and 2025 (cardiomyopathy).
 * - Eplontersen: TTR-directed antisense oligonucleotide with GalNAc groups, subcutaneous; US approval December 2023;
 *   phase 3 trials in cardiomyopathy did not meet their primary endpoints.
 * - NTLA-2001 / nexiguran ziclumeran: lipid nanoparticle carrying Cas9 mRNA and a TTR guide RNA; 2021 report in
 *   6 patients, mean serum TTR -52% (47-56) at 0.1 mg/kg and -87% (80-96) at 0.3 mg/kg at day 28, all adverse
 *   events grade 1; 2024 report in 36 ATTR-CM patients, -89% (95% CI -92 to -87) at day 28 and -90% (-93 to -87) at
 *   month 12, single infusion, median follow-up 18 months, one death judged unrelated.
 */
const ATTR_DRUG_MORTALITY = 0.295
const ATTR_PLACEBO_MORTALITY = 0.429
const PATISIRAN_INTERVAL_WEEKS = 3
const VUTRISIRAN_INTERVAL_WEEKS = 12
const NEXZ_KNOCKDOWN = 0.89

/** The four approaches, for the matching problem. */
const APPROACHES = [
  { approach: 'tafamidis, a small molecule taken daily', idea: 'hold the existing tetramer together so it stops falling apart into misfolding monomers' },
  { approach: 'patisiran or vutrisiran, an siRNA', idea: 'destroy the messenger RNA in liver cells so less of the protein is made' },
  { approach: 'eplontersen, an antisense oligonucleotide', idea: 'bind the messenger RNA with a short synthetic DNA-like strand and have the cell degrade it' },
  { approach: 'nexiguran ziclumeran, an in vivo CRISPR editor', idea: 'cut the gene in liver cells once, so those cells never make the protein again' },
]

const injectionsPerDecade = (intervalWeeks: number) => (52 / intervalWeeks) * 10

export const caseTtr: Topic = {
  id: 'l9-case-ttr',
  level: 9,
  unit: 'cases',
  title: 'Case: TTR amyloidosis, four ways',
  summary:
    'One protein, four modalities attacking it at different points: a stabiliser, an siRNA, an antisense oligo and a single-shot gene editor, with the evidence each has and what it costs to take.',
  prereqs: ['l9-degraders-sirna', 'l8-gene-delivery'],
  minutes: 24,
  why: `A protein comes apart and its pieces accumulate in tissue. Would you try to hold it together or reduce how
much is made? The two approaches make very different predictions for a blood test.`,
  media: ['lindquist-protein-folding-disease'],
  body: [
    {
      kind: 'text',
      md: `A man in his seventies is short of breath climbing stairs. His heart is thickened on an echo, but not in the
way high blood pressure thickens it; there is stiffness rather than muscle. A scan shows the walls studded with
deposits, and a biopsy shows **amyloid**: protein that has left its folded state and polymerised into ordered,
insoluble fibrils, the same general class of structure Level 1 introduced as the failure mode of folding.

The protein is **transthyretin**, TTR. Normally it is a tetramer, four identical chains, made almost entirely by the
liver, which carries thyroid hormone and vitamin A in the blood. The pathology begins when the tetramer comes apart.
Freed monomers are unstable, misfold, and stack into fibrils that deposit in the heart and in nerves.

Two versions of the disease exist. In the **hereditary** form, a mutation in *TTR* makes the tetramer less stable;
over a hundred such mutations are known. In the **wild-type** form, the normal protein does the same thing slowly,
over decades, which is why this is substantially a disease of older men.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The whole causal chain is unusually clean: one protein, made in one organ, which does damage only when it
leaves its folded state. That is why the disease became the proving ground for four different modalities, and why
you can compare them directly.`,
    },
    {
      kind: 'text',
      md: `## Four places to intervene

Look at the chain and count the places a drug could attach.

$$\\text{TTR gene} \\to \\text{mRNA} \\to \\text{tetramer} \\to \\text{monomer} \\to \\text{fibril} \\to \\text{organ damage}$$

- Stop the **gene** being read: edit it.
- Destroy the **mRNA**: siRNA or antisense.
- Hold the **tetramer** together: a small-molecule stabiliser.
- Clear the **fibrils** already deposited: antibodies against amyloid, in trials.

All four have been tried, three are approved, and the comparison is the subject of the rest of this topic.`,
    },
    {
      kind: 'check',
      prompt: `One treatment keeps a protein assembled. Another reduces the amount made. Would a ranking by the fall in
blood protein alone be a fair comparison?`,
      explanation: `That measurement favours a treatment whose job is to lower the amount. The other could stabilise the
protein without lowering its concentration. A fair comparison needs a common clinical outcome in
comparable patients over comparable periods.`,
    },
    {
      kind: 'text',
      md: `## 1. Hold it together: tafamidis

**Tafamidis** is a small molecule that binds in one of the two thyroxine-binding pockets at the interface of the
tetramer, which is exactly where the complex comes apart. Occupying that site raises the energy barrier for
dissociation, so less monomer is released. It is a daily oral capsule, and it does not change how much TTR the liver
makes.

**ATTR-ACT** randomised **441** patients with transthyretin amyloid cardiomyopathy to tafamidis or placebo for
**30 months**.

| | Tafamidis | Placebo | |
|---|---|---|---|
| Death from any cause by month 30 | 78/264 (**29.5%**) | 76/177 (**42.9%**) | HR 0.70 (0.51-0.96) |
| Cardiovascular hospitalisations | 0.48 per patient-year | 0.70 per patient-year | RR 0.68 (0.56-0.81) |
| 6-minute walk distance | decline reduced by 75.68 m | | P < 0.001 |
| Quality of life (KCCQ-OS, a questionnaire about symptoms and daily activities in heart failure) | decline reduced by 13.65 points | | P < 0.001 |

The **HR** in the last column is the hazard ratio: the ratio of the rate at which events arrive in one arm to the
rate in the other, with the range after it the 95% confidence interval, the set of hazard ratios the data are
compatible with. A hazard ratio of 0.70 means deaths arrived at 70% of the placebo rate.

Run the arithmetic on the mortality row. The absolute reduction is
${fmt((ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY) * 100, 3)} percentage points, so a number needed to treat of
about ${fmt(1 / (ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY), 2)} patients for two and a half years to prevent one
death. (The **number needed to treat** is one divided by the absolute risk reduction: how many patients must be
treated, for as long as the trial ran, to prevent one event.) That is among the lowest numbers needed to treat in
modern cardiology, and it comes from a mechanism that only slows the release of monomer.

The US list price was reported at about **\\$225,000** a year in 2020, rising to about **\\$268,000** by 2024.`,
    },
    {
      kind: 'text',
      md: `## 2. Stop making it: siRNA

The liver makes nearly all circulating TTR, and the liver is the one organ that systemic nucleic-acid delivery
reaches easily (Level 8's delivery topic: lipid nanoparticles and GalNAc conjugates both end up in hepatocytes).
That makes TTR the textbook target for RNA interference.

**Patisiran** is an siRNA in a lipid nanoparticle, infused intravenously at 0.3 mg/kg **every three weeks**. In
**APOLLO**, 225 patients with hereditary ATTR with polyneuropathy were randomised 2:1 for 18 months. The
neuropathy score mNIS+7 *improved* by 6.0 points on patisiran while worsening by 28.0 points on placebo: a
difference of **-34.0 points** (95% CI -39.9 to -28.1). Median serum TTR fell by **81%**.

**Vutrisiran** is the same idea with better chemistry: an siRNA conjugated to **GalNAc**, a sugar that the
asialoglycoprotein receptor on hepatocytes takes up, so it can be given as a **25 mg subcutaneous injection every
three months** instead of an infusion every three weeks. Steady-state TTR reduction is **87.6%** at peak and
**81.0%** at trough.

In **HELIOS-B**, **655** patients with ATTR cardiomyopathy were randomised to vutrisiran or placebo for up to
36 months:

| | Result |
|---|---|
| Death and recurrent cardiovascular events (overall) | HR **0.72** (95% CI 0.56-0.93, P = 0.01) |
| Same, in patients not already on tafamidis | HR **0.67** (0.49-0.93) |
| All-cause mortality through 42 months | HR **0.65** (0.46-0.90) |

About **40%** of the trial was already taking tafamidis at baseline, so the headline result is largely an answer to
a different question from ATTR-ACT's: what lowering TTR adds on top of stabilising it.`,
    },
    {
      kind: 'text',
      md: `## 3. Stop making it, differently: antisense

An **antisense oligonucleotide** is a short synthetic strand complementary to the target mRNA; the cell's own RNase H
destroys the resulting hybrid. **Eplontersen** is a TTR-directed antisense oligo carrying GalNAc groups for liver
uptake, given subcutaneously, and approved in the US in **December 2023** for hereditary ATTR polyneuropathy.

Its honest footnote belongs here: phase 3 trials of this class in **cardiomyopathy** have not all succeeded, and
eplontersen's did not meet their primary endpoints. Same target, same organ, similar knockdown, different clinical
result. Whenever two drugs lower the same protein by similar amounts and only one of them shows a clinical benefit,
the difference lies in the trial (population, duration, endpoint, background therapy) and not in the biology of the
target. Reading which is which is most of the work.`,
    },
    {
      kind: 'text',
      md: `## 4. Stop making it, once: in vivo CRISPR

**NTLA-2001**, now **nexiguran ziclumeran**, is a lipid nanoparticle carrying mRNA for Cas9 and a guide RNA against
*TTR*. It is infused once. The particles go to the liver, hepatocytes translate the Cas9 mRNA, the complex cuts the
gene, and the cell's repair leaves indels that destroy it. Then the mRNA and the protein are degraded, as mRNA
always is, and what remains is a permanent change in the hepatocytes' genome.

This was the first demonstration of **in vivo** gene editing in humans. The 2021 report had **six patients**, three
per dose; at day 28, mean serum TTR had fallen **52%** (range 47-56) at 0.1 mg/kg and **87%** (80-96) at 0.3 mg/kg,
with all adverse events grade 1.

The larger report, with a 2024 data cut, treated **36** patients with ATTR cardiomyopathy and found a mean serum
TTR reduction of **89%** (95% CI -92 to -87) at day 28, still **90%** at month 12, after a single infusion, with a
median 18 months of follow-up and one death judged unrelated to treatment. A phase 3 trial with clinical endpoints
is running.

Notice what has and has not been shown. The pharmacodynamics are the best of any approach here, and they are
durable after one dose. There is no clinical outcome result at all.`,
    },
    {
      kind: 'text',
      md: `## The comparison

| | Tafamidis | Patisiran | Vutrisiran | Eplontersen | Nex-z |
|---|---|---|---|---|---|
| Modality | small molecule | siRNA in a lipid nanoparticle | siRNA with a GalNAc sugar cluster | antisense with a GalNAc cluster | in vivo CRISPR |
| Acts on | the tetramer | the mRNA | the mRNA | the mRNA | the gene |
| Dosing | daily, oral | intravenous every 3 weeks | an injection under the skin every 3 months | under the skin | a single infusion |
| TTR lowering | none (stabilises) | about 81% | 81-88% | lowers | about 89-90% |
| Clinical outcome evidence | mortality and hospitalisation (ATTR-ACT) | neuropathy score (APOLLO) | death and CV events (HELIOS-B) | polyneuropathy; cardiomyopathy trials missed | none yet |
| Reversible | stop the capsules | stop the infusions | stops within months | stops | no |

Three readings worth carrying out of the table.

**Knockdown is not benefit.** The editor removes the most protein and has the least clinical evidence; the stabiliser
removes none and has the clearest mortality result. A percentage knockdown is a pharmacodynamic surrogate, and
everything from the biomarkers topic applies to it.

**Dosing burden is a real quantity.** Over a decade, three-weekly infusions mean about
${fmt(injectionsPerDecade(PATISIRAN_INTERVAL_WEEKS), 3)} visits; quarterly injections mean about
${fmt(injectionsPerDecade(VUTRISIRAN_INTERVAL_WEEKS), 2)}; a single infusion means one. For an elderly patient with
heart failure, that difference is not administrative.

**Irreversibility cuts both ways.** A once-and-done editor removes the adherence problem entirely and removes any
possibility of stopping. TTR carries thyroxine and vitamin A; people with naturally very low TTR appear to do
fine, and vitamin A is supplemented in these trials, but "we cannot undo it" is a different risk posture from "stop
the capsules".`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Comparing hazard ratios across these trials is a trap. ATTR-ACT compared tafamidis against placebo in
untreated patients; HELIOS-B compared vutrisiran against placebo when 40% of both arms were already on tafamidis.
The second asks what you add to existing care, which is a harder question and a smaller effect, and the answer is
not comparable with the first.`,
    },
  ],
  worked: {
    problem: `In ATTR-ACT, 29.5% of the tafamidis arm and 42.9% of the placebo arm had died by month 30. Compute the
absolute and relative reductions and the number needed to treat. Then compare with an in vivo editor that lowers
serum TTR by 89%: what would you need before you could put a number needed to treat on that?`,
    steps: [
      `Absolute reduction: $42.9\\% - 29.5\\% = ${fmt((ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY) * 100, 3)}$ percentage points.`,
      `Relative reduction: $${fmt((ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY) * 100, 3)}/42.9 = ${fmt((ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY) / ATTR_PLACEBO_MORTALITY, 3)}$, about ${fmt(((ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY) / ATTR_PLACEBO_MORTALITY) * 100, 2)}%.`,
      `NNT: $1/${fmt(ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY, 3)} = ${fmt(1 / (ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY), 3)}$ patients treated for 30 months to prevent one death.`,
      `For the editor: an 89% knockdown is a measurement of the drug acting on its target, not of patients. To get a number needed to treat you need a randomised trial with a clinical endpoint, long enough for deaths and hospitalisations to accumulate, in a defined population and against the current standard of care.`,
    ],
    answer: `ARR ${fmt((ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY) * 100, 3)} points, RRR about ${fmt(((ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY) / ATTR_PLACEBO_MORTALITY) * 100, 2)}%, NNT about ${fmt(1 / (ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY), 2)} over 30 months. The editor's 89% has no NNT yet, and no amount of pharmacodynamic data will produce one.`,
  },
  problems: [
    {
      id: 'attr-nnt',
      make(rng) {
        const placebo = rng.pick([0.429, 0.35, 0.5])
        const drug = rng.pick([0.295, 0.25, 0.4])
        const safeDrug = drug >= placebo ? placebo * 0.7 : drug
        return {
          kind: 'numeric',
          prompt: `In a 30-month trial, ${fmt(placebo * 100, 3)}% of the placebo arm and ${fmt(safeDrug * 100, 3)}% of
the treated arm died. How many patients must be treated for 30 months to prevent one death?`,
          answer: 1 / (placebo - safeDrug),
          unit: 'patients',
          tolerance: 0.03,
          solution: `ARR $= ${fmt(placebo - safeDrug, 3)}$, NNT $= 1/${fmt(placebo - safeDrug, 3)} = ${fmt(1 / (placebo - safeDrug), 3)}$.
ATTR-ACT's own figures (42.9% and 29.5%) give ${fmt(1 / (ATTR_PLACEBO_MORTALITY - ATTR_DRUG_MORTALITY), 3)}.`,
        }
      },
    },
    {
      id: 'residual-protein',
      make(rng) {
        const knockdown = rng.pick([0.52, 0.81, NEXZ_KNOCKDOWN, 0.9])
        const baseline = rng.pick([200, 250, 300])
        const residual = baseline * (1 - knockdown)
        return {
          kind: 'numeric',
          prompt: `Serum transthyretin is ${baseline} mg/L before treatment. A drug lowers it by
${fmt(knockdown * 100, 3)}%. What concentration remains, in mg/L?`,
          answer: residual,
          unit: 'mg/L',
          tolerance: 0.02,
          solution: `$${baseline} \\times (1 - ${fmt(knockdown, 3)}) = ${fmt(residual, 3)}$ mg/L.
Going from 81% to 89% knockdown nearly halves what is left, which is the argument for pushing knockdown further; it
is an argument about the surrogate, and whether the remaining protein still drives disease is an empirical question.`,
        }
      },
    },
    {
      id: 'dosing-burden',
      make(rng) {
        const intervalWeeks = rng.pick([PATISIRAN_INTERVAL_WEEKS, 4, VUTRISIRAN_INTERVAL_WEEKS, 26])
        const years = rng.pick([5, 10, 20])
        const doses = (52 / intervalWeeks) * years
        return {
          kind: 'numeric',
          prompt: `A drug is given every ${intervalWeeks} weeks. How many doses does a patient receive over ${years}
years? (Take a year as 52 weeks.)`,
          answer: doses,
          unit: 'doses',
          tolerance: 0.02,
          solution: `$52/${intervalWeeks} = ${fmt(52 / intervalWeeks, 3)}$ doses a year, so $${fmt(52 / intervalWeeks, 3)} \\times ${years} = ${fmt(doses, 3)}$ doses.
Compare a single infusion of an in vivo editor. Dosing burden is part of a modality's value, and for frail patients
it can dominate.`,
        }
      },
    },
    {
      id: 'knockdown-to-halflife',
      make(rng) {
        const knockdown = rng.pick([0.5, 0.8, 0.9])
        const halfLivesNeeded = Math.log(1 - knockdown) / Math.log(0.5)
        const proteinHalfLifeDays = rng.pick([1, 2, 3])
        const days = halfLivesNeeded * proteinHalfLifeDays
        return {
          kind: 'numeric',
          prompt: `Production of a protein is switched off completely and the protein is cleared with a half-life of
${proteinHalfLifeDays} day${proteinHalfLifeDays > 1 ? 's' : ''}. How many days until its concentration has fallen by
${fmt(knockdown * 100)}%?`,
          answer: days,
          unit: 'days',
          tolerance: 0.03,
          hint: 'How many half-lives leave 1 - knockdown of the original?',
          solution: `We need $0.5^{n} = ${fmt(1 - knockdown, 3)}$, so $n = ${fmt(halfLivesNeeded, 3)}$ half-lives, i.e.
$${fmt(halfLivesNeeded, 3)} \\times ${proteinHalfLifeDays} = ${fmt(days, 3)}$ days.
This is why knockdown measured at day 28 is a fair steady-state figure for a protein with a short half-life: the
protein that was already in the blood has long gone.`,
        }
      },
    },
    {
      id: 'tetramer-logic',
      make(rng) {
        const monomerFraction = rng.pick([0.02, 0.05, 0.1])
        const stabilisation = rng.pick([0.5, 0.7])
        const after = monomerFraction * (1 - stabilisation)
        return {
          kind: 'numeric',
          prompt: `Suppose a fraction ${monomerFraction} of circulating transthyretin is dissociated into monomers at
any moment, and a stabiliser reduces the rate of dissociation by ${fmt(stabilisation * 100)}%. What monomer fraction
remains, assuming the clearance of monomer is unchanged?`,
          answer: after,
          unit: 'fraction',
          tolerance: 0.02,
          solution: `$${monomerFraction} \\times (1 - ${fmt(stabilisation, 2)}) = ${fmt(after, 3)}$.
A stabiliser does not lower total TTR at all; it lowers the misfolding-competent fraction. That is why "percentage of
TTR removed" cannot be used to compare a stabiliser with an siRNA.`,
        }
      },
    },
    {
      id: 'approach-match',
      make(rng) {
        const index = rng.int(0, APPROACHES.length - 1)
        const target = APPROACHES[index]
        const others = rng.shuffle(APPROACHES.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `Which approach works like this: ${target.idea}?`,
          options: options.map((option) => option.approach),
          correct: options.indexOf(target),
          solution: `${target.approach}: ${target.idea}.`,
        }
      },
    },
    {
      id: 'why-liver-target',
      make() {
        return {
          kind: 'choice',
          prompt: `Why is transthyretin amyloidosis the textbook target for siRNA and in vivo editing?`,
          options: [
            'Nearly all circulating TTR is made by the liver, and the liver is the organ that lipid nanoparticles and GalNAc conjugates reach efficiently, so the delivery problem is already solved.',
            'TTR is the only human protein whose messenger RNA can be targeted by siRNA.',
            'Amyloid deposits in the heart can be dissolved directly by siRNA.',
            'The liver regenerates, so any damage from the editor repairs itself.',
          ],
          correct: 0,
          solution: `The disease is a delivery coincidence as much as a biology one: the pathogenic protein is made in
the single most accessible organ for nucleic-acid drugs. Neither siRNA nor an editor touches amyloid that has already
been deposited; they stop new material arriving and let slow clearance do the rest.`,
        }
      },
    },
    {
      id: 'evidence-tier',
      make(rng) {
        const items = [
          { claim: 'serum TTR fell by 89% at day 28 and 90% at month 12 after a single infusion', tier: 'a pharmacodynamic result: the drug does what it was designed to do to its target' },
          { claim: 'all-cause mortality at 30 months was 29.5% against 42.9% on placebo', tier: 'a clinical outcome result from a randomised comparison' },
          { claim: 'the neuropathy score improved by 6 points while placebo worsened by 28', tier: 'a clinical measure of function, randomised, but not survival' },
          { claim: 'cardiovascular hospitalisations fell from 0.70 to 0.48 per patient-year', tier: 'an event-rate result that matters to patients and to payers' },
        ]
        const index = rng.int(0, items.length - 1)
        const target = items[index]
        const options = rng.shuffle(items).map((item) => item.tier)
        return {
          kind: 'choice',
          prompt: `What kind of evidence is this: ${target.claim}?`,
          options,
          correct: options.indexOf(target.tier),
          solution: `${target.claim}: ${target.tier}. The four approaches to TTR sit at different tiers, and the one
with the strongest pharmacodynamics has the weakest clinical evidence.`,
        }
      },
    },
    {
      id: 'cross-trial-comparison',
      make() {
        return {
          kind: 'choice',
          prompt: `ATTR-ACT reported a mortality hazard ratio of 0.70 for tafamidis against placebo; HELIOS-B reported
0.65 for all-cause mortality with vutrisiran against placebo, in a trial where about 40% of both arms were already
taking tafamidis. What follows?`,
          options: [
            'The two numbers answer different questions: one is a drug against nothing, the other is a drug added to existing care, so they cannot be ranked against each other.',
            'Vutrisiran is about 7% better than tafamidis.',
            'The trials are directly comparable because both used all-cause mortality.',
            'Tafamidis adds nothing, since the vutrisiran result holds in patients taking it.',
          ],
          correct: 0,
          solution: `Background therapy changes the question. HELIOS-B's monotherapy subgroup (HR 0.67) is closer to a
comparison against nothing, and the overall figure is an estimate of what lowering TTR adds on top of stabilising it.
Only a head-to-head randomised trial could rank the drugs.`,
        }
      },
    },
    {
      id: 'irreversibility-explain',
      make() {
        return {
          kind: 'explain',
          prompt: `A patient with wild-type TTR cardiomyopathy, aged 78, is offered either quarterly injections of an
siRNA with a published outcome trial or enrolment in a trial of a single-infusion gene editor with 89% knockdown and
no outcome data. Lay out the considerations on each side, as a matter of evidence rather than of advice.`,
          modelAnswer: `The siRNA's case is the evidence. HELIOS-B randomised 655 patients and reported a hazard ratio
of 0.72 for death and recurrent cardiovascular events and 0.65 for all-cause mortality through 42 months. That is a
measured clinical effect in a population resembling this patient. The cost is four injections a year indefinitely,
about forty over a decade, and continued reliance on adherence and supply.

The editor's case is mechanism and durability. A single infusion produced a mean 89% fall in serum TTR at day 28 and
still 90% at month 12 in 36 patients, better knockdown than the siRNAs achieve and with nothing to remember to take.
But knockdown is a pharmacodynamic surrogate. Everything in the biomarkers topic applies: lowering the protein is on
the causal path here, which is a much better position than HDL was in, and it is still not a measured effect on
death or hospitalisation. The phase 3 trial exists precisely because that question is open.

Two asymmetries matter. First, irreversibility: if a late harm emerged, the siRNA can be stopped and the protein
returns within months, while an edited hepatocyte genome cannot be restored. Second, the patient's age and disease
stage: at 78 with symptomatic cardiomyopathy, the horizon over which durability pays off is short, which argues for
the option with outcome data, while for a 45-year-old with hereditary disease and decades of exposure ahead the
calculus around a one-time therapy is different.

The honest summary is that the two options are at different evidential tiers, and choosing between them is a
judgement about how much weight to put on a surrogate, not a calculation.`,
          solution:
            'The siRNA has randomised outcome evidence (HELIOS-B: hazard ratio 0.72 for death and recurrent cardiovascular events, 0.65 for mortality); the editor has an 89-90% knockdown, which is a pharmacodynamic surrogate, plus durability after one dose and no way to stop it. The two options sit at different evidential tiers.',
          rubric: [
            'Identifies HELIOS-B as randomised outcome evidence and names its result',
            'Identifies 89-90% knockdown as a pharmacodynamic surrogate, with the biomarker caveat',
            'Raises irreversibility and the ability to stop an siRNA as a distinct consideration',
            'Notes that dosing burden and the patient\'s time horizon affect how durability is valued',
          ],
        }
      },
    },
  ],
  sources: [
    {
      title: 'Maurer et al. (2018), "Tafamidis treatment for patients with transthyretin amyloid cardiomyopathy" (ATTR-ACT), NEJM 379:1007',
      url: 'https://openaccess.sgul.ac.uk/id/eprint/113684/1/nejmoa1805689.pdf',
      detail:
        '441 randomised (264 pooled tafamidis 80/20 mg, 177 placebo), 30 months; all-cause mortality 78/264 (29.5%) vs 76/177 (42.9%), HR 0.70 (95% CI 0.51-0.96); cardiovascular hospitalisations 0.48 vs 0.70 per patient-year, RR 0.68 (0.56-0.81); 6-minute walk decline reduced by 75.68 m and KCCQ-OS decline by 13.65 points (both P < 0.001); Finkelstein-Schoenfeld win ratio 1.70 (1.26-2.29); entry required septal thickness > 12 mm, NT-proBNP >= 600 pg/mL and 6-minute walk > 100 m.',
    },
    {
      title: 'Wikipedia, "Tafamidis"',
      url: 'https://en.wikipedia.org/wiki/Tafamidis',
      detail:
        'Pharmacological chaperone binding one of the two thyroxine-binding sites of the transthyretin tetramer, stabilising the folded form; 20 or 80 mg orally; about 90% of ATTR-ACT patients were also on heart failure drugs; EU approval November 2011 (polyneuropathy), US May 2019 (cardiomyopathy); 2020 US list price $225,000 a year, about $268,000 by 2024.',
    },
    {
      title: 'Adams et al. (2018), "Patisiran, an RNAi therapeutic, for hereditary transthyretin amyloidosis" (APOLLO), NEJM 379:11',
      url: 'https://discovery-pp.ucl.ac.uk/id/eprint/10053003/5/nejmoa1716153.pdf',
      detail:
        '225 randomised 2:1 (148 patisiran, 77 placebo); 0.3 mg/kg intravenously every 3 weeks for 18 months; mNIS+7 change -6.0 +- 1.7 vs +28.0 +- 2.6, difference -34.0 points (95% CI -39.9 to -28.1, P < 0.001); median serum TTR reduction 81% (range -38 to 95); Norfolk QOL-DN difference -21.1 points; infusion-related reactions 19% vs 9%; deaths 5% vs 8%.',
    },
    {
      title: 'Wikipedia, "Patisiran"',
      url: 'https://en.wikipedia.org/wiki/Patisiran',
      detail:
        'siRNA formulated in lipid nanoparticles (DLin-MC3-DMA, DSPC, cholesterol, DMG-PEG 2000) reducing hepatic transthyretin production; intravenous; approved in the US and EU in August 2018; price $451,430 to $677,145 per patient per year depending on vials needed.',
    },
    {
      title: 'Fontana et al. (2025), "Vutrisiran in patients with transthyretin amyloidosis with cardiomyopathy" (HELIOS-B), NEJM',
      url: 'https://discovery.ucl.ac.uk/10198019/1/NEJMoa2409134.pdf',
      detail:
        '655 randomised (326 vutrisiran, 329 placebo), 25 mg subcutaneously every 12 weeks for up to 36 months; primary composite of all-cause death and recurrent cardiovascular events HR 0.72 (95% CI 0.56-0.93, P = 0.01) overall and 0.67 (0.49-0.93, P = 0.02) in the monotherapy population; all-cause mortality through 42 months HR 0.65 (0.46-0.90, P = 0.01); mean trough serum TTR reduction 81.0% (79.0-83.0) at 30 months; 259 patients (about 40%) on tafamidis at baseline.',
    },
    {
      title: 'Wikipedia, "Vutrisiran"',
      url: 'https://en.wikipedia.org/wiki/Vutrisiran',
      detail:
        'Double-stranded siRNA-GalNAc conjugate degrading mutant and wild-type TTR mRNA; 25 mg subcutaneously every 3 months; HELIOS-A (164 patients) steady-state serum TTR reduction 87.6% at peak and 81.0% at trough; US approval June 2022 for ATTRv polyneuropathy and 2025 for familial amyloid cardiomyopathy; EU September 2022.',
    },
    {
      title: 'Wikipedia, "Eplontersen"',
      url: 'https://en.wikipedia.org/wiki/Eplontersen',
      detail:
        'Transthyretin-directed antisense oligonucleotide with GalNAc groups, given subcutaneously; US approval December 2023, UK October 2024, EU March 2025; most common adverse reactions decreased vitamin A and vomiting; phase 3 trials in transthyretin amyloid cardiomyopathy did not meet their primary endpoints.',
    },
    {
      title: 'Gillmore et al. (2021), "CRISPR-Cas9 in vivo gene editing for transthyretin amyloidosis", NEJM 385:493',
      url: 'https://discovery-pp.ucl.ac.uk/10133469/1/Gillmore_nejmoa2107454.pdf',
      detail:
        'Six patients with hereditary ATTR with polyneuropathy, three per dose; single intravenous infusion of a lipid nanoparticle carrying Streptococcus pyogenes Cas9 mRNA and a TTR single guide RNA at 0.1 or 0.3 mg/kg total RNA; mean serum TTR at day 28 down 52% (47-56) and 87% (80-96); all adverse events grade 1, one grade 1 infusion reaction, transient d-dimer rise in five of six.',
    },
    {
      title: 'Gillmore et al. (2024), phase 1 report of nexiguran ziclumeran (nex-z, NTLA-2001) in transthyretin amyloid cardiomyopathy, NEJM',
      url: 'https://discovery.ucl.ac.uk/id/eprint/10204600/1/Gillmore_24-12309_NEJM_Fontana.pdf',
      detail:
        '36 patients with ATTR cardiomyopathy, data cut 21 August 2024; single infusion (part 1: 0.7 mg/kg n = 9, 1 mg/kg n = 3; part 2: 55 mg n = 24); mean serum TTR -89% (95% CI -92 to -87) at day 28 and -90% (-93 to -87) at month 12; median follow-up 18 months (range 12-27); 0.16 cardiac events per patient-year (95% CI 0.08-0.36); one death from ischaemic heart disease judged not treatment related; patients to be followed 15 years.',
    },
  ],
}
