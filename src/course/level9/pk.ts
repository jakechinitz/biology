import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Pharmacokinetics.
 *
 * Local constants with sources (full citations in `sources`):
 * - Steady state after 4-5 half-lives; remaining fractions 50 / 25 / 12.5 / 6.25 / 3.125% after 1-5 half-lives,
 *   about 97% eliminated by 5 and 99% by 7. (Wikipedia, "Biological half-life")
 * - Half-life examples: adenosine < 10 s, norepinephrine 2 min, oxaliplatin 14 min, morphine 1.5-4.5 h,
 *   phenytoin 20-60 h, donepezil 70 h, amiodarone 14-107 d, bedaquiline 165 d.
 * - Cytochrome P450s metabolise about 60% of prescribed drugs, CYP3A4 about half of that; CYP3A4 is the major CYP
 *   of the intestine; grapefruit juice a potent inhibitor whose effect lasts 3-7 days; FDA interaction classes:
 *   strong inhibitor >= 5-fold AUC rise, moderate >= 2-fold, weak >= 1.25-fold; strong inducer >= 80% AUC fall.
 * - IgG1/IgG2/IgG4 half-life 21 days, IgG3 7 days. (Wikipedia, "Immunoglobulin G")
 * - Nusinersen terminal half-life 135-177 days in CSF and 63-87 days in plasma. (SPINRAZA label)
 */
const LN2 = Math.LN2

/** Measured half-lives used in problems, in hours, with the way each is usually quoted. */
const HALF_LIVES = [
  { drug: 'propranolol', hours: 4, shown: '4 hours' },
  { drug: 'atorvastatin', hours: 14, shown: '14 hours' },
  { drug: 'imatinib', hours: 18, shown: '18 hours' },
  { drug: 'phenytoin', hours: 40, shown: '40 hours' },
  { drug: 'donepezil', hours: 70, shown: '70 hours (3 days)' },
  { drug: 'an IgG1 antibody', hours: 21 * 24, shown: '21 days' },
  { drug: 'bedaquiline', hours: 165 * 24, shown: '165 days' },
]

export const pk: Topic = {
  id: 'l9-pk',
  level: 9,
  unit: 'pharmacology',
  title: 'Pharmacokinetics: where the drug goes and how long it stays',
  summary:
    'Absorption, distribution, metabolism and excretion set one curve; its half-life sets the dosing interval, and four to five half-lives of dosing set the steady level.',
  prereqs: ['l9-pharmacology', 'l0-exponentials'],
  minutes: 22,
  why: `A blood sample captures one instant. To predict the next sample, ask how much drug is in the body and how
fast the body removes it. Those questions give different meanings to a falling concentration.`,
  body: [
    {
      kind: 'text',
      md: `A volunteer swallows a tablet and has blood taken at 0.5, 1, 2, 4, 8, 12 and 24 hours. The concentrations
rise to a peak and then fall, and on a logarithmic axis the fall is a straight line (Level 0). That straight line is
the whole of this topic: the body removes a fixed *fraction* per unit time, not a fixed amount, so

$$C(t) = C_0 e^{-kt}, \\qquad t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}$$

Four processes make that curve, and they are traditionally abbreviated **ADME**.`,
    },
    {
      kind: 'text',
      md: `## A: absorption

How much gets in, and how fast. For a tablet this is dissolution in the gut, crossing the gut wall, and surviving a
first pass through the liver. Those three fractions multiply to give the bioavailability $F$ of the previous topic;
the next topic takes them apart.

## D: distribution

Where it goes once it is in. Summarised by the volume of distribution $V_d$: 8 L for warfarin, held in the blood by
99% protein binding; about 30 L for ethanol and theophylline, which spread through body water; 381 L for
atorvastatin; 15,000 L for chloroquine, which piles into fat. Only the free fraction leaves the blood and only the
free fraction gets removed.

## M: metabolism

Chemical modification, mostly in the liver, mostly by the **cytochrome P450** family: membrane-bound enzymes
containing a haem iron that bolt an oxygen atom onto a drug, usually making it more water-soluble and easier to
excrete. P450s handle about **60% of prescribed drugs**, and **CYP3A4** alone does about half of that, so roughly
30% of all prescriptions pass through one enzyme. CYP3A4 is also the major P450 of the intestinal wall, which is why
it reduces oral bioavailability before the liver gets a chance.

## E: excretion

Out, mostly in urine (filtered and secreted by the kidney) or in bile and then faeces. Imatinib leaves 68% in faeces
and 13% in urine; warfarin 92% renal. Which route matters clinically, because kidney failure and liver failure each
raise the exposure of drugs cleared the other way.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Clearance**, $CL$, is the volume of plasma completely cleared of drug per unit time (L/h). It is the
property the body has; the half-life is a consequence of it and of where the drug is hiding:

$$t_{1/2} = \\frac{\\ln 2 \\, V_d}{CL}$$

A long half-life can come from slow clearance *or* from a big volume of distribution. Those have different
consequences, which is why both are reported.`,
    },
    {
      kind: 'check',
      prompt: `Two drugs have the same clearance. One has twice the apparent volume of distribution. In the simple
one-compartment model, which has the longer half-life?`,
      explanation: `The one with the larger apparent volume. At the same blood concentration both lose the same amount per
unit time, but the larger volume implies twice as much drug in the body. The fractional loss rate is
halved.`,
    },
    {
      kind: 'text',
      md: `## One enzyme, most of the interactions

Because so much goes through CYP3A4, blocking it or revving it up changes exposures by multiples rather than
percentages. Regulators classify inhibitors by exactly that:

| Class | Effect on the area under the concentration curve (AUC) |
|---|---|
| strong inhibitor | at least **5-fold** increase, or clearance cut by more than 80% |
| moderate inhibitor | at least 2-fold increase, or clearance cut 50-80% |
| weak inhibitor | 1.25- to 2-fold increase, or clearance cut 20-50% |
| strong inducer | AUC of a sensitive substrate cut by **80% or more** |

Grapefruit juice is a potent CYP3A4 inhibitor whose effect lasts **3 to 7 days**, so the interaction is not
avoided by spacing the glass and the tablet; it is greatest when the juice comes about an hour first. St John's wort
and barbiturates are inducers.

Hold the first row of that table against the safety margins of the *Identify* topic: a fivefold exposure increase
erases a fivefold margin exactly.`,
    },
    {
      kind: 'text',
      md: `## Half-life sets the dosing interval, and dosing sets the steady level

Give a dose every $\\tau$ hours. Each dose decays by a factor $e^{-k\\tau}$ before the next one lands, so the drug
accumulates to a plateau. Summing the geometric series gives the **accumulation factor**

$$R = \\frac{1}{1 - e^{-k\\tau}} = \\frac{1}{1 - 2^{-\\tau/t_{1/2}}}$$

Dose exactly one half-life apart ($\\tau = t_{1/2}$) and $R = 2$: the steady peak is twice the first peak. Dose at
three half-lives and $R = 1.14$, barely any accumulation but a big trough-to-peak swing. That is the whole trade:
short intervals give a flat curve and accumulation, long intervals give a spiky curve and none.

How long until the plateau? The approach is the same exponential, so the remaining gap halves every half-life:

| Half-lives of dosing | Fraction of steady state reached |
|---|---|
| 1 | 50% |
| 2 | 75% |
| 3 | 87.5% |
| 4 | 93.75% |
| 5 | 96.875% |

Hence the rule: **four to five half-lives to steady state**, whether you start a drug, stop it, or change the dose.
It cuts both ways. Amiodarone, a drug for dangerous heart rhythms, has a half-life quoted at 14 to 107 days, so one
of its side effects persists for months after the last tablet.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Half-lives span six orders of magnitude.** Adenosine (a signalling molecule also given to stop a
racing heart), under 10 seconds. Noradrenaline, 2 minutes. Propranolol, about 4 hours. Imatinib, 18 hours.
Donepezil (for Alzheimer's disease), 70 hours. An IgG1 antibody, 21 days. Bedaquiline (for tuberculosis), 165 days.
Nusinersen, an antisense oligonucleotide injected into the cerebrospinal fluid for spinal muscular atrophy, 135 to
177 days in that fluid. The dosing schedule of every one of these drugs is read off that column.`,
    },
    {
      kind: 'text',
      md: `## Three classes of drug, three reasons for their half-lives

The mechanisms are completely different, which is why the numbers are so far apart.

| | Small molecule | Antibody | Oligonucleotide |
|---|---|---|---|
| How it is removed | metabolised by P450s, then excreted | broken down like any protein, but rescued from the disposal route by FcRn | nuclease-resistant chemistry, taken up into tissue and released slowly |
| Typical plasma half-life | minutes to days | about 21 days (for the IgG1, IgG2 and IgG4 subclasses of antibody; IgG3 is 7 days) | hours in plasma |
| What sets the dosing interval | plasma half-life | plasma half-life | how long the *effect* lasts in the tissue |

The third column is the one that breaks the rule. Level 8's FcRn mechanism explains the antibody number: a receptor
grips IgG in the acidified endosome and returns it to the blood, which is why 150 kDa of protein lasts three weeks
instead of two days.

For oligonucleotides, plasma concentration stops being the right variable. Nusinersen is given into the
cerebrospinal fluid and has a terminal half-life there of **135 to 177 days** against **63 to 87 days** in plasma:
the compartment that matters is not the blood. A short interfering RNA carrying a cluster of the sugar **GalNAc**,
which liver cells grab out of the blood through a receptor of their own, goes further still; it is dosed every three
to six months, and what persists is not the drug in the plasma but the silencing it set up inside those cells.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `**Plasma half-life predicts the dosing interval only when the effect follows the concentration.** It fails
for an irreversible (covalent) inhibitor, where the effect lasts as long as it takes the cell to make new target; for
a degrader, where the effect lasts as long as the protein takes to be resynthesised; and for a gene therapy, where
the drug is gone and the effect is permanent. Ask which quantity the duration is tracking before quoting a
half-life.`,
    },
  ],
  worked: {
    problem: `A drug has a half-life of 18 hours and is taken once daily. (a) What is the accumulation factor?
(b) How long after starting is the patient at 95% of steady state? (c) What fraction of the steady peak is left at
the end of each dosing interval? (d) The patient starts a strong CYP3A4 inhibitor, which raises exposure fivefold.
If the therapeutic index is 4, what has happened?`,
    steps: [
      '(a) $k = \\ln 2/18 = 0.0385$ per hour. $e^{-k \\times 24} = e^{-0.924} = 0.397$. $R = 1/(1 - 0.397) = 1.66$.',
      '(b) 95% of steady state means 5% of the gap left, so $0.5^n = 0.05$, $n = \\log_{0.5} 0.05 = 4.32$ half-lives $= 4.32 \\times 18 = 78$ hours, a bit over three days.',
      '(c) Each interval multiplies the concentration by 0.397, so 40% of the peak remains at the trough.',
      '(d) The exposure is now 5 times the intended one and the toxic exposure was only 4 times it, so the patient is above the toxic level.',
    ],
    answer: `$R = 1.66$, steady state in about 78 hours, troughs at 40% of peaks, and the interaction puts the patient
over the toxic threshold. Part (d) is the general shape of a fatal drug interaction: nothing about the molecule
changed, only its clearance, and a margin expressed as a multiple is wiped out by a multiplier of the same size.`,
  },
  problems: [
    {
      id: 'accumulation-factor',
      make(rng) {
        const half = rng.pick([4, 6, 12, 18, 24, 36])
        const tau = rng.pick([6, 8, 12, 24])
        const R = 1 / (1 - 2 ** (-tau / half))
        return {
          kind: 'numeric',
          prompt: `A drug with a half-life of ${half} hours is given every ${tau} hours. What is the accumulation
factor $R = 1/(1 - 2^{-\\tau/t_{1/2}})$, i.e. the ratio of the steady-state peak to the first peak?`,
          answer: R,
          solution: `$2^{-${tau}/${half}} = ${fmt(2 ** (-tau / half))}$, so
$R = 1/(1 - ${fmt(2 ** (-tau / half))}) = ${fmt(R)}$.`,
          hint: 'Work out what fraction of a dose is left when the next one arrives.',
        }
      },
    },
    {
      id: 'time-to-steady',
      make(rng) {
        const half = rng.pick([2, 6, 14, 18, 24, 70])
        const target = rng.pick([0.9, 0.95, 0.99])
        const nHalfLives = Math.log(1 - target) / Math.log(0.5)
        const hours = nHalfLives * half
        return {
          kind: 'numeric',
          prompt: `A drug has a half-life of ${half} hours and is given on a fixed schedule. How many hours after
starting is the patient at ${(target * 100).toFixed(0)}% of the steady-state level?`,
          answer: hours,
          unit: 'h',
          solution: `The gap to steady state halves every half-life, so you need
$0.5^n = ${fmt(1 - target)}$, i.e. $n = ${fmt(nHalfLives)}$ half-lives, which is
$${fmt(nHalfLives)} \\times ${half} = ${fmt(hours)}$ hours.`,
          hint: 'How many halvings take the remaining gap down to the leftover fraction?',
        }
      },
    },
    {
      id: 'half-life-from-clearance',
      make(rng) {
        const vd = rng.pick([10, 40, 70, 200, 381])
        const cl = rng.pick([2, 5, 10, 20, 40])
        const half = (LN2 * vd) / cl
        return {
          kind: 'numeric',
          prompt: `A drug has a volume of distribution of ${vd} L and a clearance of ${cl} L/h. What is its
elimination half-life, in hours?`,
          answer: half,
          unit: 'h',
          solution: `$t_{1/2} = \\ln 2 \\, V_d / CL = 0.693 \\times ${vd} / ${cl} = ${fmt(half)}$ h.`,
        }
      },
    },
    {
      id: 'remaining-after-stopping',
      make(rng) {
        const entry = rng.pick(HALF_LIVES)
        const remaining = rng.pick([0.5, 0.1, 0.05, 0.01, 0.001])
        const nHalfLives = Math.log(remaining) / Math.log(0.5)
        const hours = nHalfLives * entry.hours
        return {
          kind: 'numeric',
          prompt: `A patient stops taking ${entry.drug}, whose elimination half-life is ${entry.shown}. How many
**hours** after the last dose does the amount in the body fall to ${remaining * 100}% of what it was?`,
          answer: hours,
          unit: 'h',
          solution: `$0.5^n = ${remaining}$ needs $n = ${fmt(nHalfLives)}$ half-lives, so
$${fmt(nHalfLives)} \\times ${fmt(entry.hours)}\\text{ h} = ${fmt(hours)}$ h.`,
          hint: 'How many halvings take 100% down to the fraction asked for?',
        }
      },
    },
    {
      id: 'cyp-interaction',
      make(rng) {
        const fold = rng.pick([2, 3, 5, 8, 12])
        const margin = rng.pick([2, 4, 5, 10, 20])
        const newMargin = margin / fold
        return {
          kind: 'numeric',
          prompt: `A drug is dosed with a safety margin of ${margin}: the exposure that causes toxicity is ${margin}
times the therapeutic exposure. The patient starts an inhibitor of the enzyme that clears it, which raises exposure
${fold}-fold. What is the remaining safety margin?`,
          answer: newMargin,
          solution: `The therapeutic exposure rises ${fold}-fold while the toxic threshold does not move, so the
margin becomes $${margin}/${fold} = ${fmt(newMargin)}$. ${newMargin < 1 ? 'Below 1 means the patient is now above the toxic exposure.' : 'A margin this small is normally handled by cutting the dose or avoiding the combination.'}`,
          hint: 'The toxic threshold is a property of the patient and does not change; the exposure does.',
        }
      },
    },
    {
      id: 'auc-class',
      make(rng) {
        const cases = [
          { fold: 6, label: 'a strong inhibitor (at least a 5-fold AUC increase)' },
          { fold: 3, label: 'a moderate inhibitor (at least a 2-fold AUC increase)' },
          { fold: 1.4, label: 'a weak inhibitor (a 1.25- to 2-fold AUC increase)' },
        ]
        const chosen = rng.pick(cases)
        const options = cases.map((entry) => entry.label)
        return {
          kind: 'choice',
          prompt: `A co-administered drug raises the area under the concentration curve of a CYP3A4 substrate
${chosen.fold}-fold. How is it classified?`,
          options: [...options, 'an inducer, because it changes the substrate\'s exposure'],
          correct: options.indexOf(chosen.label),
          solution: `The regulatory classes are set by the AUC multiple: strong at 5-fold or more, moderate at 2-fold
or more, weak from 1.25 to 2-fold. An *inducer* lowers exposure rather than raising it.`,
        }
      },
    },
    {
      id: 'interval-choice',
      make(rng) {
        const half = rng.pick([3, 4, 6])
        return {
          kind: 'choice',
          prompt: `A drug with a half-life of ${half} hours must keep its concentration above a threshold around the
clock, and its peak concentration must stay below a toxic level only three times that threshold. What is the
difficulty, and the usual fix?`,
          options: [
            'A short half-life forces either frequent dosing or a modified-release formulation, because a once-daily tablet would swing far more than threefold between peak and trough.',
            'The drug should be given once daily at a higher dose, since the half-life only affects the peak.',
            'Nothing: four to five half-lives of dosing will flatten the curve regardless of the interval.',
            'The drug should be given less often, because a short half-life means it accumulates quickly.',
          ],
          correct: 0,
          solution: `Over 24 hours a ${half}-hour half-life is ${fmt(24 / half)} half-lives, a fall of
$2^{${fmt(24 / half)}}$, i.e. ${num(2 ** (24 / half))}-fold, far beyond the threefold window. Reaching steady state
does not reduce the swing within an interval; only a shorter interval or slower release does.`,
        }
      },
    },
    {
      id: 'duration-mechanism',
      make(rng) {
        const cases = [
          {
            drug: 'a GalNAc-conjugated siRNA given every six months',
            answer: 'how long the silencing persists inside the target cells, not the time the drug spends in plasma',
          },
          {
            drug: 'a covalent inhibitor cleared from plasma in four hours',
            answer: 'how fast the cell makes new copies of the target protein',
          },
          {
            drug: 'an IgG1 antibody dosed every three weeks',
            answer: 'its plasma half-life, which FcRn recycling stretches to about 21 days',
          },
          {
            drug: 'a single intravenous dose of an AAV gene therapy',
            answer: 'how long the delivered gene keeps being expressed, which can be the rest of the patient\'s life',
          },
        ]
        const chosen = rng.pick(cases)
        const options = [chosen.answer, ...rng.shuffle(cases.filter((entry) => entry !== chosen).map((entry) => entry.answer)).slice(0, 3)]
        return {
          kind: 'choice',
          prompt: `For ${chosen.drug}, what sets the duration of effect?`,
          options,
          correct: 0,
          solution: `Duration tracks whatever persists. Here it is ${chosen.answer}. Quoting a plasma half-life is
only informative when the effect follows the plasma concentration.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Biological half-life"',
      url: 'https://en.wikipedia.org/wiki/Biological_half-life',
      detail:
        'Half-life is determined by clearance and volume of distribution; t½ = 0.693/λz; 4 to 5 half-lives to reach steady state after dosing starts, stops or changes; remaining fractions 50%, 25%, 12.5%, 6.25%, 3.125% after 1-5 half-lives, about 97% eliminated by 5 half-lives and 99% by 7; examples include adenosine under 10 s, norepinephrine 2 min, oxaliplatin 14 min, zaleplon 1 h, morphine 1.5-4.5 h, methotrexate 3-15 h, diazepam 20-50 h, phenytoin 20-60 h, donepezil 70 h, leflunomide 14-18 d, amiodarone 14-107 d, vandetanib 19 d, bedaquiline 165 d.',
    },
    {
      title: 'Wikipedia, "CYP3A4"',
      url: 'https://en.wikipedia.org/wiki/CYP3A4',
      detail:
        'Cytochrome P450 enzymes metabolise approximately 60% of prescribed drugs, with CYP3A4 responsible for about half of this; mainly in liver and intestine, and the major CYP enzyme in the intestine; grapefruit juice is a potent inhibitor whose effects last 3 to 7 days and are greatest when taken an hour before the drug; FDA classes: strong inhibitor at least 5-fold AUC increase or more than 80% clearance decrease, moderate at least 2-fold or 50-80%, weak 1.25- to 2-fold or 20-50%; strong inducer decreases AUC by 80% or more.',
    },
    {
      title: 'Wikipedia, "Volume of distribution"',
      url: 'https://en.wikipedia.org/wiki/Volume_of_distribution',
      detail:
        'Blood volume 5-6 L for a 70 kg man; warfarin 8 L (high plasma protein binding), theophylline and ethanol 30 L (total body water), chloroquine 15,000 L (sequestration into fat).',
    },
    {
      title: 'Wikipedia, "Immunoglobulin G"',
      url: 'https://en.wikipedia.org/wiki/Immunoglobulin_G',
      detail: 'IgG about 150 kDa; half-lives IgG1 21 days, IgG2 21 days, IgG3 7 days, IgG4 21 days; about 75% of serum antibodies.',
    },
    {
      title: 'SPINRAZA (nusinersen) US prescribing information, via DailyMed',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dd70cd5f-b0fc-4ba4-a5ea-89a34778bd94',
      detail:
        'Terminal elimination half-life about 135 to 177 days in cerebrospinal fluid and 63 to 87 days in plasma (section 12.3); intrathecal administration.',
    },
    {
      title: 'Ramírez-Cortés & Ménová (2025), "Hepatocyte targeting via the asialoglycoprotein receptor", RSC Medicinal Chemistry 16:525',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11609720/',
      detail: 'GalNAc-siRNA drugs need administering only every 3-6 months; inclisiran three months after the first dose, then every six months.',
    },
    {
      title: 'Wikipedia, "Imatinib"',
      url: 'https://en.wikipedia.org/wiki/Imatinib',
      detail: 'Half-life 18 h (40 h for the active metabolite); excretion 68% faecal and 13% renal; metabolised mainly by CYP3A4.',
    },
    {
      title: 'Wikipedia, "Warfarin"',
      url: 'https://en.wikipedia.org/wiki/Warfarin',
      detail: '99% protein bound; 92% renal excretion; active half-life 20-60 h.',
    },
  ],
}
