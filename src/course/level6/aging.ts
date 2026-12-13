import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** `fmt` without the surrounding dollars, for numbers that sit inside a larger math expression. */
const plain = (value: number) => fmt(value)

export const aging: Topic = {
  id: 'l6-aging',
  level: 6,
  unit: 'breakdown',
  title: 'Ageing: losing coordination over time',
  summary:
    'The chance of dying doubles about every eight years of adult life, so whatever ageing is, it compounds. Twelve hallmarks, a methylation clock accurate to 3.6 years, and senescent cells that cause frailty when transplanted are the best handles on it; which of them are causes is still open.',
  prereqs: ['l6-cancer', 'l4-epigenetics'],
  minutes: 25,
  confidence: 'contested',
  why: `Imagine two populations whose death rates differ at every age. Could the rates still rise equally fast in
proportional terms? This distinction matters whenever someone claims to have slowed ageing.`,
  body: [
    {
      kind: 'text',
      md: `**Start with the only law.** Adult mortality rises exponentially with age. The observation is Benjamin
Gompertz's, from the 1820s, and the curve carries his name. In modern notation the **hazard** $h(t)$, the probability
per year of dying for someone who has reached age $t$, is

$$h(t) = h_0 e^{\\beta t}$$

so it doubles every $\\ln 2/\\beta$ years. In low-mortality populations the fit is good from roughly age 40 to 90.
Canadian life tables over that range give a doubling time of about 7.4 years for men and 7.1 for women; the figure
usually quoted is **about 8 years**.

Everything else in this topic is an attempt to say what is doubling.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `A doubling time of 8 years means $\\beta = \\ln 2/8 = 0.087$ per year: mortality rises about **9% a year**,
every year, and about **13-fold** between 40 and 70. On the Canadian figures the yearly probability of dying reaches
about 50% by age 109, which is the same curve followed to its end.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Two very different interventions look alike in a short trial and are not alike at all.
Lowering $h_0$ shifts the whole curve down, which is worth a fixed number of years of age and does nothing to the rate
of ageing. Lowering $\\beta$ bends the curve, and its benefit grows with every year lived. Almost everything claimed
for an anti-ageing treatment, in humans, is at best evidence about $h_0$.`,
    },
    {
      kind: 'check',
      prompt: `Two populations have different death rates at the same age. In each, the rate doubles over the same
interval. How would their curves look if you plotted the logarithm of the rate against age?`,
      explanation: `They would be parallel lines. Each doubling adds the same amount on a log scale. The height difference
records the different starting rates, while the slope records how quickly the rates multiply.`,
    },
    {
      kind: 'text',
      md: `**The catalogue.** The dominant organising framework is the **hallmarks of ageing**, nine in 2013 and
twelve in the 2023 revision: genomic instability, telomere attrition, epigenetic alterations, loss of proteostasis
(the upkeep of correctly folded proteins), disabled macroautophagy (the cell's bulk recycling, from Level 4),
deregulated nutrient sensing, mitochondrial dysfunction, cellular senescence, stem cell exhaustion, altered
intercellular communication, chronic inflammation, and dysbiosis (a disturbed microbial community).

The framework's strength is that it comes with explicit admission criteria. A hallmark must (1) appear with age,
(2) accelerate ageing when experimentally accentuated, and (3) slow, stop or reverse ageing when treated. That is a
much harder standard than "changes with age", and it is why the list is short.

Its weakness is that twelve interlinked processes with a shared criterion is not a mechanism. Which ones are
upstream, and whether there is an upstream at all, is the open question.`,
    },
    {
      kind: 'text',
      md: `**The collective reading.** Three of the twelve are about the group rather than the cell: altered
intercellular communication, chronic inflammation and stem cell exhaustion. The authors describe ageing
communication as increasingly **noisy**, with hormonal, neural and immune signalling all degrading, and chronic
low-grade inflammation ("inflammaging") was promoted from a sub-item to a hallmark of its own in 2023.

This is the view that fits where we are in the course. A tissue works because its cells agree on what to be, how
often to divide and when to die, and those agreements are maintained by signals. An old tissue has the same genome,
mostly the same cell types and a worse signal-to-noise ratio.`,
    },
    {
      kind: 'text',
      md: `**A clock made of methylation.** From the epigenetics topic: cytosines in DNA carry methyl marks that a
cell copies through division. Steve Horvath found in 2013 that the marks at **353** particular sites, weighted and
summed, predict a person's chronological age with a correlation of **0.96** and a median error of **3.6 years**,
across about 8,000 samples from 51 healthy tissues and cell types. A blood-only clock does it with 71 sites; later
ones, such as GrimAge, are built to predict death rather than age and do that better.

This is a remarkable piece of measurement and a trap. Someone whose methylation age exceeds their calendar age has,
on average, a higher risk of dying. It does not follow that the marks are doing the damage: the 353 sites are
thought to have no causal effect individually, and the clock looks like an emergent readout of the epigenetic
maintenance machinery. A clock that reads the time is not the reason the time passes.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The commonest claim in this field, in the form "intervention X reduced epigenetic age by Y years", is a
statement about a biomarker. The biomarker was trained to predict age, so moving it is not evidence of moving
mortality unless somebody measures mortality. For every result in this field, ask which of three things it is about:
a biomarker, a measured function such as walking speed, or the hazard curve itself.`,
    },
    {
      kind: 'text',
      md: `**The best causal evidence, and it is in mice.** A **senescent** cell is one that has permanently stopped
dividing in response to damage or stress, and that secretes a cocktail of inflammatory signals instead of dying
quietly. Senescent cells accumulate with age. The question is whether they cause the decline or just mark it, and
transplantation answers it.

Xu and colleagues injected senescent cells into young mice. Half a million senescent cells put into a 6-month-old
mouse reduced grip strength and walking speed; 200,000 had no detectable effect, so there is a dose threshold. In
17-month-old mice, the same dose was associated with a 5.2-fold higher risk of death.

The reverse experiment uses **senolytics**, drugs that kill senescent cells preferentially, here dasatinib plus
quercetin. Given intermittently to mice aged 24 to 27 months, roughly 75 to 90 human years, they raised median
post-treatment lifespan by **36%** and cut the mortality hazard by about 65%. Note what that last number means: it is
a change in $h_0$ for the remaining life, from clearing a population of harmful cells, not a demonstration that
$\\beta$ changed.`,
    },
    {
      kind: 'text',
      md: `**In people, as of 2026: feasibility.** The human senolytic literature is still at the pilot stage.

| Study | Design | Result |
|---|---|---|
| Idiopathic pulmonary fibrosis, a progressive scarring of the lungs with no known cause (2019) | 14 patients, open-label, no control group; 9 dosing days | Six-minute walk distance 447 → 468 m (+21.5 m, p = 0.012); gait speed +0.12 m/s; lung function unchanged |
| Early Alzheimer's disease (2023) | 5 participants, open-label, 12 weeks | Tolerated; dasatinib detectable in cerebrospinal fluid in 4 of 5; cognition and imaging unchanged |

The IPF authors say plainly that without a control group the functional gains must be read with caution, and that
patients should not take senolytics outside trials. These are studies designed to show that a trial is possible, and
they succeeded at that.

The other famous intervention, partial reprogramming, was covered in Level 4: brief pulses of the Yamanaka factors
improved ageing hallmarks and extended life in mice with a premature-ageing disease, and restored vision in mice,
with the tumour risk of pushing cells too far as the known hazard. Still mice.`,
    },
    {
      kind: 'text',
      md: `**Why ageing exists at all.** The standard evolutionary account: selection acts on reproduction, and the
force of selection on a trait that appears late in life is weak, because many carriers have already reproduced or
died of something else. So late-acting damage is not efficiently removed, and genes that help early can be favoured
even if they hurt later.

This level supplies one concrete trade-off. Tissue renewal needs stem cells that divide, and dividing cells
accumulate the mutations of the previous topic. Suppress division and you hold back cancer but starve renewal; allow
it and you get renewal with cancer. Shutting a damaged cell down into senescence avoids a tumour now and leaves an
inflammatory cell behind for later.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `**What is contested.** Whether ageing is accumulated damage or a programme with a controller, with most
evidence favouring damage plus weak selection. Whether epigenetic change is a cause or a record. Whether senescent
cells are a root cause in humans or one contributing population. Whether any intervention yet changes $\\beta$ in
any mammal. And whether "ageing" is one process at all, or the name we give to a dozen that happen to accelerate
together.`,
    },
    {
      kind: 'text',
      md: `What is **not** contested: the Gompertz curve, the accumulation of senescent cells, the accuracy of the
methylation clocks as predictors, and the mouse transplantation and senolytic results. That is a solid base, and it is
much smaller than the public conversation about ageing implies.`,
    },
  ],
  worked: {
    problem: `Take human mortality as Gompertz with a doubling time of 8 years. (a) What is $\\beta$?
(b) By what factor does the hazard rise from age 40 to age 72? (c) A treatment cuts the hazard at every age by 30%.
How many years of age is that worth? (d) A different treatment reduces the doubling time's reciprocal, lowering
$\\beta$ by 10%. Starting at 40, how much lower is the hazard at 80 than it would have been?`,
    steps: [
      '(a) $\\beta = \\ln 2 / 8 = 0.0866$ per year.',
      '(b) $e^{0.0866 \\times 32} = 2^{32/8} = 2^4 = 16$.',
      '(c) Solve $e^{-\\beta \\Delta t} = 0.70$: $\\Delta t = \\ln(1/0.70)/0.0866 = 0.357/0.0866 \\approx 4.1$ years.',
      '(d) Over the 40 years from 40 to 80 the exponent grows by $0.0866 \\times 40 = 3.47$ untreated and by $0.0779 \\times 40 = 3.12$ treated, a difference of 0.347, so the hazard is $e^{-0.347} = 0.71$ of its old value: about 29% lower, and the gap keeps widening with age.',
    ],
    answer: `$\\beta \\approx 0.087$ per year; a sixteenfold rise from 40 to 72; a 30% hazard cut is worth about 4
years of age. The two treatments are not comparable: the first buys the same four years whether you are 50 or 90,
while the second's benefit was nothing at 40, 29% at 80 and about 41% at 100. A claim to have slowed ageing rather
than reduced risk is a claim about the slope, and in humans nobody has yet measured one.`,
  },
  problems: [
    {
      id: 'hazard-ratio',
      make(rng) {
        const age1 = rng.pick([30, 40, 50])
        const age2 = rng.pick([60, 70, 80, 90])
        const doubling = rng.pick([7, 8, 9])
        const ratio = 2 ** ((age2 - age1) / doubling)
        return {
          kind: 'numeric',
          prompt: `Mortality follows a Gompertz curve with a doubling time of ${doubling} years. By what factor does
the hazard rise between ages ${age1} and ${age2}?`,
          answer: ratio,
          unit: '×',
          solution: `$2^{(${age2}-${age1})/${doubling}} = 2^{${plain((age2 - age1) / doubling)}} \\approx$ ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'doubling-from-ratio',
      make(rng) {
        const span = rng.pick([30, 40, 50])
        const target = rng.pick([6, 7, 8, 9])
        const ratio = Math.round(2 ** (span / target))
        const doubling = (span * Math.LN2) / Math.log(ratio)
        return {
          kind: 'numeric',
          prompt: `In a population, the yearly risk of death rises ${ratio}-fold over the ${span} years between ages 40
and ${40 + span}. Assuming a Gompertz curve, what is the mortality doubling time, in years?`,
          answer: doubling,
          unit: 'years',
          solution: `$2^{${span}/T} = ${ratio}$, so $T = ${span}\\ln 2/\\ln ${ratio} \\approx$ ${num(doubling)} years.`,
          hint: 'Take logs of the ratio and compare with the number of doublings.',
        }
      },
    },
    {
      id: 'years-of-age',
      make(rng) {
        const reduction = rng.pick([20, 30, 50, 75])
        const doubling = rng.pick([7, 8])
        const beta = Math.LN2 / doubling
        const years = Math.log(1 / (1 - reduction / 100)) / beta
        return {
          kind: 'numeric',
          prompt: `A treatment lowers the hazard of death at every age by ${reduction}%, with no change in how fast the
hazard rises. With a mortality doubling time of ${doubling} years, how many years of age is that reduction worth?`,
          answer: years,
          unit: 'years',
          solution: `$\\beta = \\ln 2/${doubling} =$ ${num(beta)} per year. Solve $e^{-\\beta \\Delta t} =
${1 - reduction / 100}$: $\\Delta t = \\ln(${plain(1 / (1 - reduction / 100))})/\\beta \\approx$ ${num(years)} years.
Halving the hazard is worth exactly one doubling time.`,
        }
      },
    },
    {
      id: 'senolytic-lifespan',
      make(rng) {
        const months = rng.pick([6, 8, 10, 12])
        const gain = rng.pick([20, 36, 50])
        const after = months * (1 + gain / 100)
        return {
          kind: 'numeric',
          prompt: `In a senolytic experiment, control mice live a median of ${months} months after dosing starts, and
the treated group's median survival from that point is ${gain}% higher. What is the treated median, in months?`,
          answer: after,
          unit: 'months',
          solution: `${months} × ${fmt(1 + gain / 100)} = ${num(after)} months. Note that the published 36% is survival
**after** treatment began at 24-27 months of age, not total lifespan, which is the figure usually misquoted.`,
        }
      },
    },
    {
      id: 'walk-improvement',
      make(rng) {
        const before = rng.pick([420, 447, 480])
        const gain = rng.pick([15, 21.5, 30])
        const pct = (gain / before) * 100
        return {
          kind: 'numeric',
          prompt: `In the senolytic pilot study, six-minute walk distance rose from ${before} m by ${gain} m. What is
the improvement as a percentage?`,
          answer: pct,
          unit: '%',
          solution: `${gain}/${before} × 100 = ${num(pct)}%. With 14 patients, no control group and three weeks of
dosing, this is a feasibility result, not an efficacy result.`,
        }
      },
    },
    {
      id: 'clock-variance',
      make(rng) {
        const r = rng.pick([0.9, 0.95, 0.96, 0.98])
        const r2 = r * r
        return {
          kind: 'numeric',
          prompt: `An epigenetic clock predicts chronological age with a correlation of $r = ${r}$. What fraction of
the variance in age does it account for?`,
          answer: r2,
          // Tight: for r = 0.96 or 0.98, answering r itself (the mistake tested) is within 5% of r².
          tolerance: 0.01,
          solution: `$r^2 = ${r}^2 =$ ${num(r2)}. Horvath's 2013 clock reached $r = 0.96$ with a median error of 3.6
years; accuracy at predicting age is what it was fitted for, and says nothing about causation.`,
        }
      },
    },
    {
      id: 'clock-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'A drug lowers a volunteer\'s epigenetic age by four years on a methylation clock. What has been shown?',
          options: [
            'That a biomarker trained to predict chronological age has moved; whether the person\'s risk of death or disease changed is a separate measurement.',
            'That the person will live about four years longer.',
            'That the drug reversed the damage underlying ageing, since methylation drives the ageing process.',
            'Nothing at all, because methylation clocks do not predict anything.',
          ],
          correct: 0,
          solution:
            'Clocks are fitted to predict age and do it well (r = 0.96, median error 3.6 years). The 353 sites are thought to have no individual causal effect, so the clock is a readout, and shifting a readout is not the same as shifting the hazard curve.',
        }
      },
    },
    {
      id: 'causal-evidence',
      make(rng) {
        const items = [
          {
            claim: 'Transplanting 500,000 senescent cells into a young mouse reduced its grip strength and walking speed, while 200,000 did not.',
            answer: 'Causal, in mice: the intervention was applied and the outcome followed, with a dose threshold.',
          },
          {
            claim: 'Senescent cells are more abundant in old tissue than young tissue.',
            answer: 'Observational: an association, which could reflect a cause, a consequence, or a shared cause.',
          },
          {
            claim: 'People whose methylation age exceeds their calendar age die sooner on average.',
            answer: 'Observational: an association, which could reflect a cause, a consequence, or a shared cause.',
          },
          {
            claim: 'Intermittent dasatinib and quercetin raised median post-treatment lifespan of old mice by 36%.',
            answer: 'Causal, in mice: the intervention was applied and the outcome followed, with a dose threshold.',
          },
        ]
        const chosen = rng.pick(items)
        const options = [
          'Causal, in mice: the intervention was applied and the outcome followed, with a dose threshold.',
          'Observational: an association, which could reflect a cause, a consequence, or a shared cause.',
          'Causal, in humans: shown in a randomised controlled trial.',
          'Neither: the measurement is too imprecise to mean anything.',
        ]
        return {
          kind: 'choice',
          prompt: `"${chosen.claim}" What kind of evidence is this?`,
          options,
          correct: options.indexOf(chosen.answer),
          solution:
            'Transplantation and drug experiments in mice intervene, so they can support causal claims in mice. Abundance and clock associations are observational. As of 2026 no human senolytic result comes from a randomised efficacy trial.',
        }
      },
    },
    {
      id: 'hallmark-criteria',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the three admission criteria for a hallmark of ageing in the order the 2023 review states them.',
          items: [
            'The feature appears over time, accompanying the ageing process',
            'Accentuating the feature experimentally accelerates ageing',
            'Treating the feature decelerates, halts or reverses ageing',
          ],
          solution:
            'The order runs from the weakest requirement to the strongest: appearing with age is cheap, and the third criterion is the one almost nothing in human biology has met.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Gompertz-Makeham law of mortality"',
      url: 'https://en.wikipedia.org/wiki/Gompertz%E2%80%93Makeham_law_of_mortality',
      detail:
        'Adult mortality roughly doubling every eight years, varying by population, sex and period; Canadian data give a doubling of death probability about every 7.4 years for males and 7.1 for females between ages 40 and 90, reaching ~53% and ~50% by age 109; the law approximates the force of mortality from about age 40 to 90 and not infancy; late-life deceleration or plateau reported but contested, with age misreporting and cohort mixing offered as explanations.',
    },
    {
      title: 'López-Otín, Blasco, Partridge, Serrano & Kroemer (2023), "Hallmarks of aging: An expanding universe", Cell 186:243-278',
      url: 'https://doi.org/10.1016/j.cell.2022.11.001',
      detail:
        'Twelve hallmarks: genomic instability, telomere attrition, epigenetic alterations, loss of proteostasis, disabled macroautophagy, deregulated nutrient-sensing, mitochondrial dysfunction, cellular senescence, stem cell exhaustion, altered intercellular communication, chronic inflammation, dysbiosis. The three added relative to the 2013 nine are disabled macroautophagy, chronic inflammation and dysbiosis. Criteria: time-dependent manifestation accompanying ageing; accelerating ageing by experimentally accentuating it; decelerating, halting or reversing ageing by treating it. Describes progressive alterations in intercellular communication that increase the noise in the system and compromise homeostatic regulation.',
    },
    {
      title: 'Wikipedia, "Epigenetic clock"',
      url: 'https://en.wikipedia.org/wiki/Epigenetic_clock',
      detail:
        'Horvath (2013): 353 CpG markers, Pearson r = 0.96 with chronological age, median error 3.6 years, built from about 8,000 samples across 82 datasets and 51 healthy tissues and cell types; Hannum clock 71 markers in blood; GrimAge built on mortality risk outperforms others at predicting death; the 353 CpGs likely have no causal effect (Nelson et al. 2019), the clock described as an emergent property of the epigenome.',
    },
    {
      title: 'Xu et al. (2018), "Senolytics improve physical function and increase lifespan in old age", Nature Medicine 24:1246-1256',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6082705/',
      detail:
        'Transplanting 0.5 × 10^6 senescent cells into 6-month-old mice reduced grip strength and walking speed, 1 × 10^6 impaired walking speed, hanging endurance and grip strength, 0.2 × 10^6 had no detectable effect; in 17-month-old mice 0.5 × 10^6 caused dysfunction with a 5.2-fold higher risk of death; intermittent dasatinib plus quercetin from 24-27 months of age (about 75-90 human years) gave 36% higher median post-treatment lifespan and reduced the mortality hazard by 64.9%.',
    },
    {
      title: 'Justice et al. (2019), "Senolytics in idiopathic pulmonary fibrosis: results from a first-in-human, open-label, pilot study", EBioMedicine 40:554-563',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6412088/',
      detail:
        '14 patients with stable IPF, mean age 70.8; dasatinib 100 mg/day plus quercetin 1250 mg/day on 3 consecutive days in each of 3 weeks; primary endpoints retention and completion (100% retention); six-minute walk distance 447 → 468 m (+21.5 m, p = 0.012), 4-m gait speed 1.1 → 1.2 m/s (p = 0.024), chair-stand time −2.2 s, SPPB +0.9; FEV1, FVC, grip strength and frailty index unchanged; one serious adverse event (pneumonia with pulmonary oedema, fully resolved); authors state the single-arm open-label design means functional improvements must be interpreted with caution and advise against use outside trials.',
    },
    {
      title: 'Gonzales et al. (2023), "Senolytic therapy in mild Alzheimer\'s disease: a phase 1 feasibility trial", Nature Medicine 29:2481-2488',
      url: 'https://link.springer.com/article/10.1038/s41591-023-02543-w',
      detail:
        'Five participants with early symptomatic Alzheimer\'s disease (mean age 76 ± 5), 12-week open-label pilot of oral dasatinib plus quercetin; dasatinib detected in cerebrospinal fluid in 4 of 5 (CSF:plasma 0.42-0.92%), quercetin not detected; well tolerated with no early discontinuations; cognitive and neuroimaging endpoints unchanged; no correction for multiple comparisons given N = 5, and biomarker findings require placebo-controlled studies.',
    },
    {
      title: 'Ocampo et al. (2016), "In vivo amelioration of age-associated hallmarks by partial reprogramming", Cell 167:1719',
      url: 'https://doi.org/10.1016/j.cell.2016.11.052',
      detail: 'Short-term cyclic expression of the four Yamanaka factors ameliorates ageing hallmarks and prolongs lifespan in progeroid mice (covered in Level 4).',
    },
  ],
}
