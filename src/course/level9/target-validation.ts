import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * Choosing a target: human genetics.
 *
 * Local constants with sources (full citations in `sources`):
 * - Minikel et al. 2024 Nature: relative success 2.6 for genetically supported mechanisms; 3.7 for OMIM (Mendelian)
 *   support; 2.3 for somatic oncology evidence; odds of advancing 82% higher (P = 8.6e-73); 29,476 target-indication
 *   pairs, of which 2,166 (7.3%) genetically supported; only 1.1% of genetically supported gene-indication pairs
 *   pursued clinically.
 * - Nelson et al. 2015, as summarised by King, Davis & Degner 2019: about twofold; "more than two-fold" when the
 *   causal gene is clear.
 * - Wong, Siah & Lo 2019: 13.8% phase 1 to approval across all indications; 66.4% / 58.3% / 59.0% by phase;
 *   oncology 3.4%.
 * - CCR5-delta32: about 1% of Caucasians homozygous-capable allele frequency context; maraviroc FDA August 2007.
 * - Seok et al. 2013: R^2 <= 0.09 between human and mouse inflammatory gene-expression responses, 4,918 orthologous
 *   genes; nearly 150 failed anti-inflammatory trials in critically ill patients.
 */
const RS_GENETIC = 2.6
const RS_MENDELIAN = 3.7
const SUPPORTED_SHARE = 0.073
const PHASE1_TO_APPROVAL = 0.138

/** The three Mendelian randomisation assumptions, for the matching problem. */
const MR_ASSUMPTIONS = [
  {
    name: 'relevance',
    plain: 'the variant really does shift the exposure you are using it to stand for',
    breaks: 'a weak variant that barely moves the exposure, so the estimate is noise',
  },
  {
    name: 'independence',
    plain: 'nothing causes both the variant and the outcome',
    breaks: 'population structure: the variant is commoner in a group that differs in diet, wealth or ancestry',
  },
  {
    name: 'exclusion restriction',
    plain: 'the variant affects the outcome only through the exposure',
    breaks: 'horizontal pleiotropy: the gene does a second, unrelated thing that also changes the outcome',
  },
]

export const targetValidation: Topic = {
  id: 'l9-target-validation',
  level: 9,
  unit: 'mechanism',
  title: 'Choosing a target: human genetics',
  summary:
    'A person born with a broken copy of a gene is a completed human experiment; mechanisms with that evidence reach approval about 2.6 times as often as those without.',
  prereqs: ['l9-disease-mechanism'],
  minutes: 22,
  why: `A person can carry a natural change that turns down a protein from birth. If that person stays healthier,
would a medicine that turns down the same protein later in life help too? The comparison has real power
and a built-in limit.`,
  body: [
    {
      kind: 'text',
      md: `A programme starts with a sentence: *lower protein X and patients with disease Y will do better*. Everything
after that sentence, a decade of chemistry, animal work and trials, is engineering. If the sentence is wrong, the
engineering cannot save it, and the error usually surfaces only in a phase 2 or phase 3 trial, which is the last
and most expensive place to find out.

Across all indications, **13.8%** of drugs that enter phase 1 reach approval, from an analysis of 185,994 trials
between 2000 and 2015. In oncology it is **3.4%**. Most of that loss is not chemistry. It is the sentence.`,
    },
    {
      kind: 'text',
      md: `## The one experiment nobody has to run

Here is the asymmetry that human genetics exploits. Somewhere in the population there are people born with a broken
copy of almost any gene you care about. They have been carrying that perturbation since conception, in a human body,
for decades, with no investigator, no dose, and no compliance problem.

A **loss-of-function variant** is a change that stops a gene making working protein: a stop codon in the middle, a
frameshift, a deleted exon. Find people who carry one, measure what they are like, and you have the result of an
experiment that no ethics committee would approve and no budget could fund.

Level 8 followed this all the way through for **PCSK9**: carriers of nonsense variants had lower LDL cholesterol and
far fewer heart attacks, and three medicines followed. Note what the genetics delivered before any drug existed. The
target was named. The *direction* was fixed (lower it, not raise it). The size of the benefit from lifelong lowering
was measured on the outcome that matters. And the safety of lifelong absence of the protein was demonstrated, by the
carriers being ordinary healthy people.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A human loss-of-function carrier gives you four things at once: **target, direction, effect size on a real
outcome, and a safety read on permanent inhibition**. No animal model gives any of the four with confidence.`,
    },
    {
      kind: 'check',
      prompt: `An inherited change reduces the activity of a protein throughout life. A medicine affects the same protein
starting in adulthood. What assumption would you make by expecting identical effects?`,
      explanation: `You would be assuming that timing and duration make no difference. A lifelong change can affect
development or prevent damage that has already occurred by adulthood. Genetics can support a target while
leaving the treatment effect uncertain.`,
    },
    {
      kind: 'text',
      md: `## The second case: CCR5

**CCR5** is a receptor on the surface of immune cells. HIV uses it as the handle by which it enters a cell. A
deletion of 32 base pairs, **CCR5-Δ32**, produces no working receptor; the allele is found in about **1% of people
of European descent** and is commoner in Northern Europe.

People with two copies are strongly resistant to HIV-1 infection, and people with one copy progress more slowly and
carry less virus. They are also, broadly, healthy, though there is evidence of extra susceptibility to
flaviviruses such as West Nile virus and tick-borne encephalitis, because the receptor has an immune job of its
own.

Read that as a drug brief and it writes itself: block CCR5, get resistance, accept a tolerable immune cost. The CCR5
blocker **maraviroc** was approved in August 2007. The genetics also marks the limit: HIV can use a second receptor,
CXCR4, so blocking CCR5 makes infection harder rather than impossible. The natural experiment told you the ceiling
as well as the floor.`,
    },
    {
      kind: 'text',
      md: `## How much is this worth? The number

In 2015 Nelson and colleagues compared drug mechanisms that had human genetic support with those that did not, and
found targets with genetic evidence roughly **twice** as likely to get from phase 1 to approval. A 2019 reanalysis
confirmed more than twofold when the causal gene is clear.

The most careful version, Minikel and colleagues in 2024, assembled **29,476** target-indication pairs, used
**13,022** of them in its main analysis, and found:

| Evidence | Relative success |
|---|---|
| any human genetic support | **${RS_GENETIC}** |
| Mendelian (OMIM) disease genes | **${RS_MENDELIAN}** |
| somatic mutation evidence in oncology | **2.3** |

Separately, the odds of a programme advancing to a later stage were **82% higher** with genetic support
($P = ${fmt(8.6e-73)}$). And only **${(SUPPORTED_SHARE * 100).toFixed(1)}%** of the 29,476 pairs had any genetic
support at all: **2,166** of them.

Those are ratios, so turn them into absolute probabilities. If the overall phase-1-to-approval rate is
${(PHASE1_TO_APPROVAL * 100).toFixed(1)}%, and ${(SUPPORTED_SHARE * 100).toFixed(1)}% of programmes have support with
${RS_GENETIC} times the success rate of the rest, then the unsupported rate $p$ satisfies
$(1 - ${SUPPORTED_SHARE})p + ${SUPPORTED_SHARE} \\times ${RS_GENETIC} p = ${PHASE1_TO_APPROVAL}$, giving about
**12%** without support and **32%** with it. The two figures come from different datasets, so treat this as an
estimate of the size of the effect rather than a measurement: roughly one in eight against roughly one in three.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Genetic support multiplies the probability of approval by about ${RS_GENETIC}; Mendelian support by about
${RS_MENDELIAN}.** It does not make success likely. Two thirds of genetically supported programmes still fail, because
genetics tests the sentence and not the molecule, the dose, the delivery or the trial.`,
    },
    {
      kind: 'text',
      md: `## Mendelian randomisation: using variants as a trial

A randomised trial works because the coin flip is unrelated to everything else about the patient. **Mendelian
randomisation** borrows that logic from meiosis: which alleles you inherit is decided by a lottery at conception, so
a variant is largely unrelated to diet, wealth, smoking or any of the confounders that wreck observational
epidemiology. And because your genotype was fixed before the disease existed, the disease cannot have changed it, so
reverse causation is ruled out. It has been called nature's randomised controlled trial.

The method: find variants that shift the exposure you care about, measure how much they shift the outcome, and
divide. The estimate is causal only if three assumptions hold.

| Assumption | In plain words | How it breaks |
|---|---|---|
| **relevance** | the variant really does move the exposure | a weak variant, so the ratio is noise over noise |
| **independence** | nothing causes both the variant and the outcome | population structure or assortative mating |
| **exclusion restriction** | the variant touches the outcome only through the exposure | **horizontal pleiotropy**: the gene also does something else |

Pleiotropy is the one that bites. A gene rarely does exactly one thing, and if its second job also affects the
outcome, the division gives a confident wrong answer.

The method's value shows up when it contradicts observational data. Higher blood selenium looked protective against
prostate cancer in observational studies; a randomised supplementation trial found *increased* risk of prostate and
advanced prostate cancer and of type 2 diabetes, and Mendelian randomisation agrees with the trial rather than the
epidemiology.`,
    },
    {
      kind: 'text',
      md: `## Why mouse models mislead

A mouse model of a disease is usually built by making the perturbation you already believe in and then observing
that something happens. That is a test of the model's construction, not of the human mechanism.

The quantitative version of the problem: Seok and colleagues compared gene-expression responses in human burns,
trauma and bacterial-toxin-driven inflammation with the mouse models used to study them. Across **4,918** human
genes with mouse counterparts, the correlation between the human and mouse responses was $R^2 \\le 0.09$: close to
no shared signal. They note that nearly **150** clinical trials of agents designed to block the inflammatory response
in critically ill patients had been run, and all had failed.

Mice differ from people in lifespan, immune repertoire, metabolic rate, and in which paralogous gene does a given job.
None of that makes animal work useless: it is where you learn whether a molecule reaches a tissue, how it is cleared,
and what dose kills. It does mean an animal model is poor evidence that a target matters in human disease, which is
exactly the question genetics answers.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Four limits worth holding onto.

**Lifelong is not a dose.** A carrier has had the protein reduced since conception; a drug is given at 60 for five
years. The direction usually transfers; the magnitude often does not.

**A knockout is not a drug.** Permanent complete absence of a protein is 100% inhibition from birth, which no drug
achieves. If the carrier phenotype is mild, partial inhibition may be too weak to matter.

**Genetic support is not a sufficient condition.** Only **1.1%** of genetically supported gene-indication pairs have
ever been pursued clinically, so the supported set is mostly unexplored rather than exhausted; and the share of
supported programmes in the active pipeline (4.8%) was not statistically different from the historical share (4.2%),
so the industry has not actually shifted as much as the number suggests it should.

**Absence of genetic evidence is not evidence of absence.** An essential gene has no viable loss-of-function
carriers to study.`,
    },
  ],
  worked: {
    problem: `A portfolio contains 12 programmes entering phase 1. Four have human genetic support for the mechanism,
eight do not. Take the probability of approval as 12% without genetic support and 2.6 times that with it.
(a) How many approvals should you expect? (b) What fraction of the expected approvals come from the four supported
programmes? (c) How many unsupported programmes would you need to match the expected output of the four supported
ones?`,
    steps: [
      'Supported probability: $0.12 \\times 2.6 = 0.312$.',
      '(a) Expected approvals $= 8 \\times 0.12 + 4 \\times 0.312 = 0.96 + 1.248 = 2.21$.',
      '(b) Supported share $= 1.248 / 2.208 = 0.565$, about 57%.',
      '(c) $1.248 / 0.12 = 10.4$ unsupported programmes.',
    ],
    answer: `About 2.2 approvals expected; the four supported programmes supply 57% of them; and it would take about
10 unsupported programmes to match those four. That last ratio is just the 2.6 multiplied by the 4, and it is the
entire argument for spending on human genetics before spending on chemistry. It is also why the 2.6 is a statement
about portfolios, not about any single programme: a probability of 31% still means failure is the single most likely
outcome.`,
  },
  problems: [
    {
      id: 'relative-success',
      make(rng) {
        const base = rng.pick([0.08, 0.1, 0.12, 0.15])
        const rs = rng.pick([2.0, 2.3, 2.6, 3.7])
        const supported = base * rs
        return {
          kind: 'numeric',
          prompt: `Programmes without genetic support are approved from phase 1 at a rate of
${(base * 100).toFixed(0)}%. Genetic support carries a relative success of ${rs}. What approval probability does a
supported programme have, as a percentage?`,
          answer: supported * 100,
          unit: '%',
          solution: `$${base} \\times ${rs} = ${fmt(supported)}$, i.e. ${fmt(supported * 100)}%.`,
        }
      },
    },
    {
      id: 'back-out-unsupported',
      make(rng) {
        const overall = rng.pick([0.1, 0.12, 0.138, 0.16])
        const share = rng.pick([0.05, 0.073, 0.1, 0.2])
        const rs = rng.pick([2.0, 2.6, 3.0])
        const unsupported = overall / (1 - share + share * rs)
        return {
          kind: 'numeric',
          prompt: `Across a whole industry, ${(overall * 100).toFixed(1)}% of phase 1 programmes reach approval.
A fraction ${share} of programmes have genetic support, and these succeed ${rs} times as often as the rest. What is
the approval probability of an **unsupported** programme, as a percentage?`,
          answer: unsupported * 100,
          unit: '%',
          solution: `Let $p$ be the unsupported probability. Then
$(1 - ${share})p + ${share} \\times ${rs}p = ${overall}$, so
$p = ${overall} / ${fmt(1 - share + share * rs)} = ${fmt(unsupported)}$, i.e. ${fmt(unsupported * 100)}%.`,
          hint: 'Write the overall rate as a weighted average of the two groups and solve for the unsupported rate.',
        }
      },
    },
    {
      id: 'portfolio-expected',
      make(rng) {
        const nSupported = rng.int(2, 8)
        const nPlain = rng.int(4, 16)
        const base = rng.pick([0.1, 0.12, 0.14])
        const rs = rng.pick([2.0, 2.6, 3.7])
        const expected = nPlain * base + nSupported * base * rs
        return {
          kind: 'numeric',
          prompt: `A portfolio has ${nSupported} genetically supported and ${nPlain} unsupported programmes entering
phase 1. Unsupported programmes are approved ${(base * 100).toFixed(0)}% of the time; supported ones ${rs} times as
often. How many approvals are expected?`,
          answer: expected,
          unit: 'approvals',
          solution: `$${nPlain} \\times ${base} + ${nSupported} \\times ${fmt(base * rs)} = ${fmt(expected)}$
approvals.`,
        }
      },
    },
    {
      id: 'equivalent-programmes',
      make(rng) {
        const n = rng.int(3, 9)
        const rs = rng.pick([2.0, 2.3, 2.6, 3.7])
        const equiv = n * rs
        return {
          kind: 'numeric',
          prompt: `Genetic support carries a relative success of ${rs}. How many unsupported phase 1 programmes
produce the same expected number of approvals as ${n} supported ones?`,
          answer: equiv,
          unit: 'programmes',
          solution: `The baseline probability cancels: $${n} \\times ${rs} = ${fmt(equiv)}$ unsupported programmes.`,
        }
      },
    },
    {
      id: 'supported-pairs',
      make(rng) {
        const pairs = rng.pick([13022, 16808, 20292, 29476])
        const share = rng.pick([0.048, 0.069, 0.073])
        const n = pairs * share
        return {
          kind: 'numeric',
          prompt: `Of ${pairs.toLocaleString('en-US')} target-indication pairs, a fraction ${share} have human genetic
support. How many pairs is that?`,
          answer: n,
          unit: 'pairs',
          solution: `$${pairs} \\times ${share} = ${fmt(n)}$ pairs. In the 2024 analysis of 29,476 pairs the
supported count was 2,166.`,
        }
      },
    },
    {
      id: 'mr-assumption',
      make(rng) {
        const chosen = rng.pick(MR_ASSUMPTIONS)
        const options = [
          ...MR_ASSUMPTIONS.map((assumption) => assumption.name),
          'none: Mendelian randomisation is immune to this because genotype is assigned at meiosis',
        ]
        return {
          kind: 'choice',
          prompt: `A Mendelian randomisation study runs into this problem: ${chosen.breaks}. Which of its three
assumptions has failed?`,
          options,
          correct: options.indexOf(chosen.name),
          solution: `The failed assumption is **${chosen.name}**: ${chosen.plain}. Randomisation at meiosis protects
against ordinary confounding; it does not protect against a weak instrument or against a gene doing two jobs.`,
        }
      },
    },
    {
      id: 'why-lof',
      make() {
        return {
          kind: 'choice',
          prompt: `Why is a person carrying a loss-of-function variant better evidence for a target than a mouse in
which the same gene has been deleted?`,
          options: [
            'The carrier is a human, carrying the perturbation for decades, and can be measured on the clinical outcome that matters.',
            'Loss-of-function variants remove the protein more completely than a mouse knockout does.',
            'Human genomes are sequenced more accurately than mouse genomes.',
            'Mice cannot develop human diseases at all.',
          ],
          correct: 0,
          solution: `Species, duration and endpoint. Mouse and human inflammatory responses share almost no signal
($R^2 \\le 0.09$ across 4,918 orthologous genes), and the mouse is scored on a surrogate rather than on heart attacks
or lung function.`,
        }
      },
    },
    {
      id: 'direction-vs-magnitude',
      make() {
        return {
          kind: 'choice',
          prompt: `Carriers of a loss-of-function variant have 30% lower levels of a blood protein and 50% less
disease over a lifetime. A drug lowers the same protein by 30% in adults aged 60 and over. What should you expect?`,
            options: [
            'The direction of benefit should carry over, but the size should not be assumed: the carriers had the reduction from conception, over a whole lifetime of disease development.',
            'The same 50% reduction in disease, since the protein reduction is the same.',
            'No benefit at all, because only congenital changes matter.',
            'A larger benefit than the carriers, because adults have more disease to prevent.',
          ],
          correct: 0,
          solution: `Lifelong exposure to a lower level and five years of it are different interventions. Genetics is
reliable about which way to push and unreliable about how much you get for pushing late.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Minikel, Painter, Dong & Nelson (2024), "Refining the impact of genetic evidence on clinical success", Nature 629:624-629',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11096124/',
      detail:
        'Relative success 2.6 for mechanisms with genetic support; OMIM (Mendelian) support RS 3.7, somatic IntOGen oncology evidence RS 2.3, all sources RS > 2; odds of advancing to a later stage 82% higher with genetic support (P = 8.6 × 10^-73); 29,476 target-indication pairs from Pharmaprojects, 13,022 used in the main analysis, 2,166 (7.3%) genetically supported; 4.8% (284/5,968) of active phase 1-3 pairs supported versus 4.2% (560/13,355) of historical pairs (P = 0.080); of 16,808 pairs reaching phase 1, 1,155 (6.9%) supported; only 1.1% of genetically supported gene-indication pairs pursued clinically (2.1% for the most similar indication).',
    },
    {
      title: 'King, Davis & Degner (2019), "Are drug targets with genetic support twice as likely to be approved?", PLoS Genetics 15:e1008489',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/6907751/',
      detail:
        'Nelson et al. 2015 estimated that phase 1 targets with genetic evidence were about twice as likely to reach approval; this reanalysis finds a more than twofold increase where causal genes are clear (Mendelian traits and GWAS associations tied to coding variants); 21,934 gene target-indication pairs mapped to a highest pipeline phase; about 5-10% of candidate molecules in early trials are eventually approved; about 15% of candidates had genetic support at the time cited.',
    },
    {
      title: 'Wong, Siah & Lo (2019), "Estimation of clinical trial success rates and related parameters", Biostatistics 20:273-286',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6409418/',
      detail:
        '13.8% overall probability of success from phase 1 to approval (all indications, industry, path-by-path); 21.6% for lead indications; phase 1 to 2 66.4%, phase 2 to 3 58.3%, phase 3 to approval 59.0%; oncology 3.4% overall and 11.4% for lead indications; 185,994 unique trials, 406,038 data points, 21,143 compounds, January 2000 to October 2015. A corrigendum (Biostatistics 20:366) corrected rows of Tables 1 and 2.',
    },
    {
      title: 'Wikipedia, "CCR5"',
      url: 'https://en.wikipedia.org/wiki/CCR5',
      detail:
        'CCR5-Δ32 occurs in about 1% of Caucasians, with higher frequencies in Northern Europe; homozygotes lack surface CCR5 and are strongly resistant to HIV-1 but may be more susceptible to flaviviruses such as West Nile virus and tick-borne encephalitis; heterozygotes show delayed progression and lower viral loads; HIV can use the CXCR4 co-receptor instead, so absence of CCR5 makes infection harder rather than impossible; maraviroc, the first CCR5 inhibitor, FDA-approved August 2007.',
    },
    {
      title: 'Wikipedia, "Mendelian randomization"',
      url: 'https://en.wikipedia.org/wiki/Mendelian_randomization',
      detail:
        'Genotypes assigned at random during meiosis so largely unrelated to confounders; germline variation fixed at conception so reverse causation is ruled out; called "nature\'s randomized controlled trial"; three core assumptions relevance, independence (exchangeability; can fail through population substructure, non-random mating, dynastic effects) and exclusion restriction (no horizontal pleiotropy); selenium example — observational studies linked higher selenium to lower prostate cancer risk, the SELECT trial found increased risk of prostate and advanced prostate cancer and type 2 diabetes, and MR analyses agree with the trial.',
    },
    {
      title: 'Seok et al. (2013), "Genomic responses in mouse models poorly mimic human inflammatory diseases", PNAS 110:3507-3512',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3587220',
      detail:
        'Among genes changed significantly in humans, mouse orthologue responses matched about as well as chance, R^2 between 0.0 and 0.1 (R^2 ≤ 0.09 in the body); 4,918 human genes with mouse orthologues analysed; nearly 150 clinical trials of agents intended to block the inflammatory response in critically ill patients, all of which failed.',
    },
    {
      title: 'Cohen, Boerwinkle, Mosley & Hobbs (2006), "Sequence variations in PCSK9, low LDL, and protection against coronary heart disease", N Engl J Med 354:1264-1272 (via Level 8)',
      url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa054013',
      detail:
        'The PCSK9 figures themselves are given and sourced in the Level 8 topic "Reading a genome"; this topic only reuses the structure of the argument.',
    },
  ],
}
