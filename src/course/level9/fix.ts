import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * Root versus product: what a drug actually changes.
 *
 * Local constants with sources (full citations in `sources`):
 * - Phenylketonuria: about 1 in 12,000 babies; lifelong low-phenylalanine diet with a target blood phenylalanine of
 *   120-360 µmol/L (2-6 mg/dL); untreated, severe intellectual disability; diet must start within about two weeks;
 *   sapropterin is a BH4 cofactor; pegvaliase, an enzyme substitute, FDA-approved 2018.
 * - Elexacaftor/tezacaftor/ivacaftor: correctors plus a potentiator; ppFEV1 13.8 points higher at week 4 and 14.3
 *   through week 24, sweat chloride 41.8 mmol/L lower, pulmonary exacerbations 63% lower; US approval October 2019;
 *   list price US$322,000 a year; at least one F508del covers about 90% of the CF population.
 * - Cystic fibrosis: US predicted median survival 65.4 years in 2024 against 46.1 in 2019 and 40.1 in 2014.
 * - Enzyme replacement therapy: IV every week to every two weeks (some every four), over $200,000 a year in the US,
 *   less available to bone, lung and brain, efficacy often reduced by an immune response.
 * - Haemophilia B: F9 on the X chromosome, about 1 in 40,000, 15% of haemophilia; treated by intravenous factor IX;
 *   etranacogene dezaparvovec (AAV, FDA November 2022, US$3.5 million) gave a 54% reduction in annualised bleeding
 *   over months 7-18 (the label's window); the five-year final analysis gives 1.52 against 4.16, a 63% reduction
 *   (95% CI 24-82), factor IX 36.1 +- 15.7 IU/dL at 5 years, 51 of 54 off prophylaxis
 *   rate in 54 participants; fitusiran, an siRNA, US-approved March 2025 with once-monthly or less frequent dosing.
 * - Exagamglogene autotemcel: 29 of 31 evaluable patients (93.5%) free of severe vaso-occlusive crises for at least
 *   12 consecutive months; US$2.2 million.
 * - Atorvastatin lowers LDL cholesterol 37.1-51.7% over 10-80 mg/day.
 */
const TRIKAFTA_ANNUAL = 322_000
const CASGEVY_PRICE = 2_200_000
const PPFEV1_GAIN = 13.8

/** The rungs of intervention, root first, for the ordering problem. */
const RUNGS = [
  'correct the gene itself, so the cell makes the right protein from its own DNA',
  'supply the missing protein from outside, by infusion',
  'repair the faulty protein the cell already makes, with a small molecule',
  'block a product further down the chain, so the damage is not done',
  'remove the input the broken pathway cannot handle',
  'treat the symptom and leave the chain intact',
]

/** Therapies and the rung each occupies, for the matching problem. */
const EXAMPLES = [
  { therapy: 'a one-time AAV infusion delivering a working factor IX gene to the liver', rung: 'correcting the root: the cell is given the gene it lacks' },
  { therapy: 'intravenous factor IX concentrate every few days', rung: 'replacing the missing product from outside' },
  { therapy: 'a CFTR corrector and potentiator combination taken twice daily', rung: 'repairing the faulty protein the cell already makes' },
  { therapy: 'a statin, lowering LDL cholesterol', rung: 'blocking a product further down the chain' },
  { therapy: 'a diet low in phenylalanine', rung: 'removing the input the broken pathway cannot handle' },
  { therapy: 'a bronchodilator inhaler for breathlessness', rung: 'treating the symptom, with the chain left intact' },
]

export const fix: Topic = {
  id: 'l9-fix',
  level: 9,
  unit: 'fix',
  title: 'Root versus product: what a drug actually changes',
  summary:
    'Six rungs between the gene and the symptom, each with real medicines on it; how far up you go decides durability, cost and whether you can change your mind.',
  prereqs: ['l9-disease-mechanism', 'l9-modalities'],
  minutes: 24,
  why: `Two people lack the same protein activity. One makes a protein that folds poorly and the other makes none
at all. The same diagnosis can hide a difference that matters when choosing where to intervene.`,
  body: [
    {
      kind: 'text',
      md: `A newborn has a heel pricked. A few days later the parents are told the blood phenylalanine is high, and
the baby is put on a diet.

Phenylketonuria is caused by a broken enzyme, **phenylalanine hydroxylase**, which should convert the amino acid
phenylalanine into tyrosine. Without it phenylalanine accumulates, and at high concentrations it damages the
developing brain. The treatment is not a drug. It is a diet that keeps blood phenylalanine between **120 and
360 µmol/L**, started within about two weeks of birth and continued for life, and it converts severe intellectual
disability into a normal childhood.

Notice where that intervention sits. The gene is untouched. The enzyme is still broken. What changed is the *input*,
and that was enough, because the chain had only one dangerous step. This topic is about choosing that spot on
purpose.`,
    },
    {
      kind: 'text',
      md: `## Six rungs

Take the chain from the first topic of this level, and list the places a therapy can attach, from the top down.

| Rung | What it does | Real example |
|---|---|---|
| **1. Correct the root** | change the gene, so the cell makes the right protein itself | a one-time infusion of a working factor IX gene carried in an AAV (adeno-associated virus) shell; editing a patient's own stem cells outside the body in sickle cell disease |
| **2. Replace the product** | supply the missing protein from outside | intravenous factor IX; insulin; enzyme replacement therapy |
| **3. Repair the product** | make the faulty protein the cell does produce work better | CFTR correctors and potentiators |
| **4. Block a downstream product** | stop the damage further along the chain | a statin lowering LDL; an antihypertensive |
| **5. Remove the input** | take away what the broken pathway cannot handle | a low-phenylalanine diet |
| **6. Treat the symptom** | relieve the complaint, chain intact | a bronchodilator; a painkiller |

These are not ranked by merit. A statin on rung 4 is a cheap daily tablet given to a very large population; a rung 1
therapy is a single multi-million-dollar procedure for a rare disease. The list ranks only *how much of the chain is
addressed*, and that is what sets durability, not what sets value.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Higher up the chain means **more of the disease addressed per intervention and fewer interventions**;
lower down means **easier delivery, cheaper goods, and the ability to stop**. There is no general answer: the right
rung depends on how far the chain's damage has already gone, how reachable the tissue is, and how confident you are.`,
    },
    {
      kind: 'check',
      prompt: `Suppose a cell makes none of a required protein. Which has a clearer starting point, supplying the missing
protein or helping the existing protein fold?`,
      explanation: `A folding aid needs something to act on. Replacement supplies the missing product. This tells us which
mechanism is plausible, leaving open whether the replacement can reach the right place and last long
enough.`,
    },
    {
      kind: 'text',
      md: `## Rung 2 against rung 1, with numbers: haemophilia B

Haemophilia B is a bleeding disorder caused by mutations in the *F9* gene on the X chromosome, so the liver does not
secrete clotting factor IX. It affects about **1 in 40,000** people and makes up about 15% of haemophilia.

- **Rung 2, for decades:** infuse factor IX. It works, immediately and reversibly. It also means lifelong
  intravenous infusions, and a bleed that happens between doses is a bleed.
- **Rung 1, since November 2022:** **etranacogene dezaparvovec**, one intravenous AAV vector carrying a factor IX
  gene, after which the patient's own liver secretes the factor. In its trial of 54 participants, factor IX activity
  rose, prophylactic infusions were no longer routinely needed, and the annualised bleeding rate fell by **54%** over
  months 7 to 18, the window the label reports. The trial then ran to five years: over months 7 to 60 the adjusted
  rate was **1.52 against 4.16** before treatment, a **63%** reduction, with a wide confidence interval (24 to 82%),
  mean factor IX activity still **36 IU/dL** at five years, and **51 of the 54** off prophylaxis.
  List price **\\$3.5 million**, once.
- **A different link, since March 2025:** **fitusiran**, an siRNA that lowers **antithrombin**, a protein whose job is
  to *restrain* clotting, instead of supplying factor IX. Starting dose **50 mg every two months** under the skin,
  then adjusted to hold antithrombin activity between **15 and 35%** using a cleared companion test. A different
  link, a different modality, the same clinical goal. It also works for haemophilia A, because the link it pulls is
  downstream of which factor is missing.
- **The same idea, a different modality, since December 2024:** **concizumab**, an antibody that blocks *tissue factor
  pathway inhibitor*, another protein that restrains clotting. Also release-the-brakes, also indifferent to which
  factor is missing, but **once daily** under the skin rather than every two months, because an antibody is cleared
  in weeks while an siRNA leaves a silenced liver behind. Two drugs with the same strategy, dosed about sixty times
  apart, and the modality is the whole reason.

Four attachment points, four products, one disease. And note the asymmetry in what you learn: the infusion is
reversible and its effect is measurable within an hour; the gene therapy is irreversible and its durability is
something you discover over years.`,
    },
    {
      kind: 'text',
      md: `## Rung 3, which is easy to miss: cystic fibrosis

The *CFTR* mutation F508del makes a protein that folds badly and barely reaches the cell surface. Rung 1 would be
gene therapy, which for the lung is hard. Rung 3 turned out to be enough.

The three-drug combination approved in **October 2019** contains two **correctors**, which help the mutant protein
reach the surface, and a **potentiator**, which helps the channels that got there to open. The protein is not
replaced and the gene is not touched; the defective product is coaxed into working.

Results from the phase 3 trial: percent predicted FEV1, a measure of how much air a patient can blow out in one
second as a fraction of what someone their size should manage, was **${PPFEV1_GAIN} points higher** at week 4 and
14.3 points higher through week 24; sweat chloride, the marker from the first topic, fell by **41.8 mmol/L**; and
pulmonary exacerbations were **63% lower**. It is approved for patients with at least one F508del, which is about
**90%** of the cystic fibrosis population, and the US list price is **\\$${TRIKAFTA_ANNUAL.toLocaleString('en-US')}
a year**.

For context on what rung 3 achieved: the predicted median survival in cystic fibrosis in the United States was
**40.1 years in 2014**, 46.1 in 2019 and **65.4 in 2024**. Modulators are part of that and not all of it; better
infection control, nutrition and transplantation also contributed, and a predicted median is a projection rather
than an observed lifespan. But the direction of a rung 3 intervention taken at scale is visible in a national
statistic, which is rare.`,
    },
    {
      kind: 'text',
      md: `## What rung 2 cannot do

Enzyme replacement therapy is the honest test of the "just supply the missing protein" idea. In a **lysosomal
storage disease** one of the enzymes inside the lysosome, the cell's digestive compartment, is missing, so its
substrate piles up undigested and the cell swells with it. For several of these diseases the missing enzyme is
manufactured and infused intravenously **every week or every two weeks**, for life, at over
**\\$200,000 a year**.

It helps. It is also limited in three ways that follow directly from earlier topics in this level:

- **Transport.** The infused enzyme spreads unevenly, reaching bone, lung and brain far less well than blood and
  liver, so the symptoms in those tissues, the neurological ones above all, go untreated.
- **Immunogenicity.** Patients make antibodies against the enzyme, which reduces its effect.
- **Delivery burden.** Infusions last hours and never stop.

Rung 2 is a perpetual subscription to a transport problem. That is precisely the argument for rung 1 in these
diseases: if the patient's own cells make the enzyme, it is made in the tissue that needs it.`,
      },
    {
      kind: 'callout',
      tone: 'number',
      md: `**The crossover arithmetic.** \\$${TRIKAFTA_ANNUAL.toLocaleString('en-US')} a year for 40 years is
\\$${fmt((TRIKAFTA_ANNUAL * 40) / 1e6, 3)} million undiscounted, but only about
\\$${fmt((TRIKAFTA_ANNUAL * (1 - 1.05 ** -40)) / 0.05 / 1e6, 2)} million in present value at 5%, using the annuity
factor $(1 - 1.05^{-40})/0.05 = 17.16$. Against a one-time price of
\\$${fmt(CASGEVY_PRICE / 1e6, 2)} million, discounting is doing most of the work in any argument about which is
better value, which is why the discount rate is the thing people actually disagree about.`,
    },
    {
      kind: 'text',
      md: `## Durability, and the cost of not being able to change your mind

Durability is set by what persists, as the previous topic laid out. Put that beside the rungs and the pattern is
clean: rung 1 therapies persist because a gene persists; rung 2 to 6 therapies persist as long as you keep dosing.

A one-time therapy therefore buys four things and sells three.

**Buys:** no adherence problem, no infusion burden, no gaps in cover, and an effect that may continue after the
patient stops being able to afford or access treatment.

**Sells:** the option to stop if harm appears; the option to titrate; and the option to switch to something better
when it arrives, since a vector that has been given cannot usually be given again because of the immune response to
the capsid (Level 8).

It also changes what evidence is needed before the first dose, because there is no dose two in which to correct
course. And it shifts the payment problem: a chronic therapy is an annual expense a payer can plan, while a
one-time therapy is a lump sum for a benefit that accrues over decades, which is the structural reason durable
therapies are commercially difficult despite being clinically attractive.

Ex vivo editing adds a cost that is easy to overlook. **Exagamglogene autotemcel** freed **29 of 31** evaluable
patients (**93.5%**) from severe sickle-cell pain crises for at least 12 consecutive months, at
\\$${CASGEVY_PRICE.toLocaleString('en-US')} once. But the procedure requires high-dose chemotherapy to clear the
patient's bone marrow so the edited cells can take hold. That conditioning is a serious intervention in its own
right, which is why the therapy is given in a transplant centre and why the comparison with a daily tablet is not
only about money.`,
    },
    {
      kind: 'text',
      md: `## How to read a therapy you have just been shown

Four questions, in order.

1. **Which rung is it on?** Say it in one sentence: *this blocks a downstream product*, *this replaces the missing
   protein*.
2. **What persists, and for how long?** That is the durability, and it is a biological statement, not a marketing
   one.
3. **Is the damage already done?** A rung 1 therapy cannot regrow destroyed lung or dead neurons. Correcting the
   root stops further damage; it does not undo the past, which is why most genetic therapies are most valuable
   early and why newborn screening keeps appearing in these stories.
4. **What is the alternative's lifetime present value, and what happens if you have to stop?**

A drug that moves a marker on the chain without changing the outcome fails test three of this level even if it
passes the first two. That is the next topic.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Three traps. **Higher is not better**: a rung 4 tablet taken by millions can deliver more health in total than a
rung 1 procedure for a rare disease, however much more of the chain the procedure addresses. **One-time is not cured**: durability is
measured in years of follow-up, and the first AAV therapies are only a few years old at scale. And **correcting the
root does not reverse the damage**: a therapy given after the tissue is destroyed is prevention offered too late.`,
    },
  ],
  worked: {
    problem: `A chronic therapy for a genetic disease costs \\$322,000 a year and would be taken for 40 years. A
one-time therapy for the same disease is priced at \\$2.2 million. (a) What is the undiscounted 40-year cost of the
chronic option? (b) What is its present value at a 5% discount rate? (c) At what discount rate would the two be
equal? (d) Name one thing the arithmetic leaves out in each direction.`,
    steps: [
      '(a) $322{,}000 \\times 40 = \\$12.88$ million.',
      '(b) Annuity factor $(1 - 1.05^{-40})/0.05 = 17.16$, so $PV = 322{,}000 \\times 17.16 = \\$5.53$ million.',
      '(c) Set $322{,}000 \\times (1 - (1+r)^{-40})/r = 2{,}200{,}000$, so the annuity factor must be 6.83. Solving numerically gives $r \\approx 14.6\\%$.',
      '(d) Against the one-time therapy: its durability is assumed, not observed, and its conditioning or procedure risk is not in the price. For the chronic therapy: adherence is never perfect, the price may fall when competitors or generics arrive, and the patient bears decades of treatment burden that no discount rate captures.',
    ],
    answer: `\\$12.9 million undiscounted, \\$5.5 million in present value at 5%, and the two break even at a
discount rate near 15%. The spread between \\$12.9 million and \\$5.5 million is the whole argument, and it is pure
finance: no biology changed between the two numbers. That is why a one-time therapy's price is defended with the
undiscounted figure and attacked with the discounted one, and why the honest version of the comparison states the
rate.`,
  },
  problems: [
    {
      id: 'undiscounted-lifetime',
      make(rng) {
        const annual = rng.pick([200_000, 322_000, 375_000, 450_000])
        const years = rng.pick([10, 20, 40, 60])
        return {
          kind: 'numeric',
          prompt: `A chronic therapy costs \\$${annual.toLocaleString('en-US')} a year and is taken for ${years}
years. What is the total undiscounted cost, in dollars?`,
          answer: annual * years,
          unit: '$',
          solution: `$${annual} \\times ${years} = ${fmt(annual * years)}$ dollars.`,
        }
      },
    },
    {
      id: 'present-value-of-chronic',
      make(rng) {
        const annual = rng.pick([200_000, 322_000, 375_000])
        const years = rng.pick([20, 30, 40, 50])
        const rate = rng.pick([0.03, 0.05, 0.08])
        const factor = (1 - (1 + rate) ** -years) / rate
        return {
          kind: 'numeric',
          prompt: `A chronic therapy costs \\$${annual.toLocaleString('en-US')} a year for ${years} years, discounted at
${(rate * 100).toFixed(0)}% a year. What is the present value, in dollars?
Use $PV = A(1 - (1+r)^{-n})/r$.`,
          answer: annual * factor,
          unit: '$',
          solution: `Annuity factor $= (1 - ${fmt(1 + rate)}^{-${years}})/${rate} = ${fmt(factor)}$, so
$PV = ${annual} \\times ${fmt(factor)} = ${fmt(annual * factor)}$ dollars. Compare the undiscounted
$${fmt(annual * years)}$: discounting at ${(rate * 100).toFixed(0)}% removes
${fmt((1 - factor / years) * 100)}% of it.`,
          hint: 'This is an ordinary annuity. The biology only supplies the number of years.',
        }
      },
    },
    {
      id: 'breakeven-rate-factor',
      make(rng) {
        const annual = rng.pick([200_000, 322_000, 375_000])
        const oneTime = rng.pick([2_125_000, 2_200_000, 3_500_000])
        const factor = oneTime / annual
        return {
          kind: 'numeric',
          prompt: `A one-time therapy costs \\$${oneTime.toLocaleString('en-US')} and the chronic alternative
\\$${annual.toLocaleString('en-US')} a year. What annuity factor would make the two equal in present value, i.e.
what must $(1 - (1+r)^{-n})/r$ equal?`,
          answer: factor,
          solution: `$${oneTime}/${annual} = ${fmt(factor)}$. Any combination of rate and duration giving that factor
makes the two equal; a 40-year stream at 5% gives 17.16, far above it, so at that rate the chronic option costs
much more.`,
        }
      },
    },
    {
      id: 'nnt',
      make(rng) {
        const control = rng.pick([0.2, 0.3, 0.12, 0.08])
        const relative = rng.pick([0.25, 0.4, 0.54, 0.63])
        const treated = control * (1 - relative)
        const arr = control - treated
        const nnt = 1 / arr
        return {
          kind: 'numeric',
          prompt: `Over one year, ${(control * 100).toFixed(0)}% of untreated patients have the event a therapy is
meant to prevent. The therapy reduces the event rate by ${(relative * 100).toFixed(0)}% in relative terms. How many
patients must be treated for a year to prevent one event (the number needed to treat)?`,
          answer: nnt,
          unit: 'patients',
          solution: `Treated rate $= ${fmt(control)} \\times ${fmt(1 - relative)} = ${fmt(treated)}$. Absolute
reduction $= ${fmt(control)} - ${fmt(treated)} = ${fmt(arr)}$. $NNT = 1/${fmt(arr)} = ${fmt(nnt)}$ patients. The
relative reduction is the same whatever the baseline; the number needed to treat is not, which is why a rung 4
therapy in a common disease can be worth more than a rung 1 therapy in a rare one.`,
          hint: 'Work out the absolute difference in event rates first, then invert it.',
        }
      },
    },
    {
      id: 'cost-per-event',
      make(rng) {
        const annual = rng.pick([1000, 5000, 60_000, 322_000])
        const nnt = rng.pick([5, 20, 50, 200])
        return {
          kind: 'numeric',
          prompt: `A therapy costs \\$${annual.toLocaleString('en-US')} per patient-year, and ${nnt} patients must be
treated for a year to prevent one event. What is the cost per event prevented, in dollars?`,
          answer: annual * nnt,
          unit: '$',
          solution: `$${annual} \\times ${nnt} = ${fmt(annual * nnt)}$ dollars per event prevented. This product,
not the price, is what a payer is comparing across therapies.`,
        }
      },
    },
    {
      id: 'ppfev1-from-baseline',
      make(rng) {
        const baseline = rng.pick([45, 55, 62, 75])
        const gain = rng.pick([13.8, 14.3, 10, 4])
        return {
          kind: 'numeric',
          prompt: `A patient's percent predicted FEV1 (the fraction of expected one-second breath volume they can
manage) is ${baseline}. A CFTR modulator raises it by ${gain} percentage points. What is the new value, and by what
**relative** percentage has their lung function improved? Give the relative improvement, as a percentage.`,
          answer: (gain / baseline) * 100,
          unit: '%',
          solution: `New value $= ${baseline} + ${gain} = ${fmt(baseline + gain)}$. Relative improvement
$= ${gain}/${baseline} = ${fmt(gain / baseline)}$, i.e. ${fmt((gain / baseline) * 100)}%. The trial reported a gain
of 13.8 percentage points at week 4, which means very different relative gains for patients starting at 45 and at
75.`,
          hint: 'A percentage-point gain and a percentage improvement are different quantities.',
        }
      },
    },
    {
      id: 'rung-match',
      make(rng) {
        const chosen = rng.pick(EXAMPLES)
        const options = [
          chosen.rung,
          ...rng.shuffle(EXAMPLES.filter((entry) => entry.rung !== chosen.rung).map((entry) => entry.rung)).slice(0, 3),
        ]
        return {
          kind: 'choice',
          prompt: `Which rung does **${chosen.therapy}** occupy?`,
          options,
          correct: 0,
          solution: `It is ${chosen.rung}. Saying the rung out loud is the quickest way to predict a therapy's
durability, its dosing and its price structure.`,
        }
      },
    },
    {
      id: 'rung-order',
      make(rng) {
        const start = rng.int(0, 1)
        return {
          kind: 'order',
          prompt: 'Put these intervention points in order along the causal chain, starting closest to the root cause.',
          items: RUNGS.slice(start, start + 5),
          solution: `Gene, then the protein product (supplied or repaired), then a downstream product, then the input
to the broken pathway, then the symptom. Position on this list predicts durability; it does not predict value.`,
        }
      },
    },
    {
      id: 'damage-already-done',
      make() {
        return {
          kind: 'choice',
          prompt: `A gene therapy corrects the root cause of a disease that destroys neurons over the first two years
of life. Why is newborn screening central to its value?`,
          options: [
            'Correcting the gene stops further loss but cannot regrow neurons already destroyed, so the benefit depends almost entirely on treating before the damage accumulates.',
            'The therapy only works in patients under two years old for pharmacokinetic reasons.',
            'Screening is needed because gene therapies cannot be given twice.',
            'Without screening the diagnosis would be wrong, since the gene test is the only diagnostic.',
          ],
          correct: 0,
          solution: `Correcting the root prevents future damage; it does not reverse the past. This is why so many
genetic-medicine stories are also newborn-screening stories, and why the same therapy can look transformative in an
infant and marginal in an adult.`,
        }
      },
    },
    {
      id: 'rung-two-limits',
      make(rng) {
        const limits = [
          {
            limit: 'the infused enzyme reaches bone, lung and brain poorly, so symptoms in those tissues go untreated',
            kind: 'a transport problem',
          },
          {
            limit: 'patients make antibodies against the infused protein, which reduces its effect over time',
            kind: 'an immunogenicity problem',
          },
          {
            limit: 'infusions take hours and have to be repeated every one or two weeks for life',
            kind: 'a delivery-burden problem',
          },
        ]
        const chosen = rng.pick(limits)
        const options = ['a transport problem', 'an immunogenicity problem', 'a delivery-burden problem', 'a potency problem']
        return {
          kind: 'choice',
          prompt: `Enzyme replacement therapy supplies a missing enzyme by infusion. One of its limits is that
${chosen.limit}. What kind of problem is that?`,
          options,
          correct: options.indexOf(chosen.kind),
          solution: `It is ${chosen.kind}. All three of enzyme replacement's limits are consequences of supplying a
protein from outside rather than having the patient's own cells make it, which is the argument for moving up a rung
in these diseases.`,
        }
      },
    },
    {
      id: 'one-time-tradeoff',
      make() {
        return {
          kind: 'explain',
          prompt: `A one-time therapy and a daily tablet achieve the same effect on a disease. In three or four
sentences, set out what the one-time therapy gives up, not what it gains.`,
          modelAnswer: `It gives up the ability to stop: if harm appears, there is no dose to withhold, and for a
vector-delivered gene there is nothing to clear. It gives up titration, so a dose that turns out to be too much or
too little cannot be adjusted. It gives up the option to switch to a better therapy later, because the immune
response to the vector usually prevents re-dosing and the patient has already been committed. And it demands a
higher standard of evidence before the first administration, since there is no second administration in which to
correct course, which also means its durability is assumed from a few years of follow-up rather than observed over
the decades the price implies.`,
          rubric: [
            'Loss of the ability to stop if harm appears',
            'Loss of titration or dose adjustment',
            'Loss of the option to switch later, including the re-dosing problem',
            'A higher evidential bar before the first dose, or durability being assumed rather than observed',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Phenylketonuria"',
      url: 'https://en.wikipedia.org/wiki/Phenylketonuria',
      detail:
        'PAH mutations make phenylalanine hydroxylase nonfunctional, so phenylalanine is not converted to tyrosine and accumulates, being toxic to the brain and competing with other large neutral amino acids for transport across the blood-brain barrier; about 1 in 12,000 babies (1 in 25,000 in the United States, 1 in 2,600 in Turkey); lifelong low-phenylalanine diet targeting blood phenylalanine of 120-360 µmol/L (2-6 mg/dL); untreated, severe intellectual disability, seizures and microcephaly; heel-prick screening 2-7 days after birth; diet started within 2 weeks matters and later starts may leave permanent disability; sapropterin is a form of the BH4 cofactor useful in some patients; pegvaliase, an enzyme substitute that metabolises phenylalanine, FDA-approved 2018.',
    },
    {
      title: 'Wikipedia, "Elexacaftor/tezacaftor/ivacaftor"',
      url: 'https://en.wikipedia.org/wiki/Elexacaftor/tezacaftor/ivacaftor',
      detail:
        'Elexacaftor and tezacaftor are CFTR correctors helping the mutant protein reach the cell surface; ivacaftor is a potentiator increasing channel opening; in the 2019 phase 3 trial percent predicted FEV1 was 13.8 points higher at week 4 and 14.3 points higher through week 24, sweat chloride was 41.8 mmol/L lower and pulmonary exacerbations were 63% lower; US approval October 2019 for people with at least one F508del, about 90% of the CF population, expanded to 177 further mutations in December 2020; US list price US$322,000 per year, with an ICER health-benefit price estimate of about $67,900-$85,500 a year.',
    },
    {
      title: 'Wikipedia, "Cystic fibrosis"',
      url: 'https://en.wikipedia.org/wiki/Cystic_fibrosis',
      detail:
        'US predicted median survival 65.4 years in 2024, up from 46.1 in 2019 and 40.1 in 2014; Canada 64.3 years in 2024; in 2010 estimates were 37 years for women and 40 for men.',
    },
    {
      title: 'Wikipedia, "Enzyme replacement therapy"',
      url: 'https://en.wikipedia.org/wiki/Enzyme_replacement_therapy',
      detail:
        'Replaces a deficient or absent enzyme, usually by intravenous infusion, and "does not correct the underlying genetic defect"; used in Gaucher, Fabry, MPS I, II and VI, Pompe and others; infusions typically every week or every two weeks, for some types every four weeks; may cost over $200,000 annually in the United States and about €369,000 a year in Germany for certain lysosomal storage diseases; the enzyme is "less available to certain areas in the body, like the bones, lungs, brain", so many symptoms, especially neurological ones, remain untreated; efficacy is often reduced by an immune response; infusions last several hours and must be repeated for life.',
    },
    {
      title: 'Pipe et al. (2026), "Final Analysis of a Study of Etranacogene Dezaparvovec for Hemophilia B", N Engl J Med 394:463',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41358585/',
      detail:
        'HOPE-B five-year end-of-study analysis. In the full analysis population of 54 participants, the adjusted annualised bleeding rate for all bleeding events was 4.16 during the lead-in period and 1.52 during months 7 through 60 after gene therapy, a reduction of 63% (95% CI 24 to 82). Factor IX expression remained stable; mean activity at 5 years 36.1 +- 15.7 IU/dL. Exogenous factor IX consumption fell 96%, from 257,339 IU/year during lead-in to 10,924 IU/year. 51 of 54 participants (94%) were able to forgo prophylaxis. The 54% figure in the FDA label is the narrower months 7-18 primary-analysis window.',
    },
    {
      title: 'Wikipedia, "Haemophilia B"',
      url: 'https://en.wikipedia.org/wiki/Haemophilia_B',
      detail:
        'X-linked recessive; the F9 gene at Xq27.1-q27.2 encodes clotting factor IX; prevalence about 1 in 40,000 and about 15% of haemophilia cases; treated by intravenous infusion of factor IX and/or blood transfusion; fitusiran (Qfitlia, Sanofi), an antithrombin-directed siRNA, FDA-approved 28 March 2025 for haemophilia A or B with or without inhibitors, 12 years and older: subcutaneous, initial 50 mg every two months, dose and interval then set by antithrombin activity (target 15-35%) measured with the cleared INNOVANCE Antithrombin companion test; concizumab (Alhemo, Novo Nordisk), an antibody against tissue factor pathway inhibitor binding its Kunitz-2 domain, FDA-approved 20 December 2024 for haemophilia A or B with inhibitors, 12 years and older, given once daily subcutaneously with the maintenance dose set from a plasma concentration measured at four weeks; later expanded to patients without inhibitors; etranacogene dezaparvovec (Hemgenix), an AAV vector delivering a modified factor IX gene in a single dose, was the first FDA-approved gene therapy for haemophilia B, in November 2022.',
    },
    {
      title: 'Wikipedia, "Etranacogene dezaparvovec"',
      url: 'https://en.wikipedia.org/wiki/Etranacogene_dezaparvovec',
      detail:
        'AAV vector carrying a factor IX gene, given by intravenous infusion; FDA November 2022, EU February 2023, Canada October 2023; in a study of 54 participants, increased factor IX activity, decreased need for routine prophylaxis and a 54% reduction in annualised bleeding rate; US list price US$3.5 million per dose.',
    },
    {
      title: 'Wikipedia, "Exagamglogene autotemcel"',
      url: 'https://en.wikipedia.org/wiki/Exagamglogene_autotemcel',
      detail:
        'The patient\'s own blood stem cells are collected, modified and re-infused after high-dose chemotherapy, raising fetal haemoglobin; of 44 treated participants in the sickle cell trial, 29 of the 31 with sufficient follow-up (93.5%) were free of severe vaso-occlusive crises for at least 12 consecutive months within 24 months, with no graft failure or rejection; list price US$2.2 million.',
    },
    {
      title: 'Wikipedia, "Atorvastatin"',
      url: 'https://en.wikipedia.org/wiki/Atorvastatin',
      detail: 'LDL cholesterol lowered 37.1% to 51.7% across 10 to 80 mg/day in a Cochrane review.',
    },
  ],
}
