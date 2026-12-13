import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Case: targeted cancer therapy and resistance.
 *
 * Local constants with sources (full citations in `sources`):
 * - IRIS (Hochhaus 2017): 1,106 randomised, 553 per arm; estimated overall survival at 10 years 83.3%
 *   (95% CI 80.1-86.6); cumulative complete cytogenetic response 82.8%, major cytogenetic response 89.0%;
 *   progression to accelerated phase or blast crisis in 38/553 (6.9%), freedom from progression at 10 years 92.1%;
 *   363/553 (65.6%) crossed over from interferon plus cytarabine; serious drug-related adverse events 51/551 (9.3%).
 * - EGFR mutation frequency in lung adenocarcinoma: 47% in Asia-Pacific (5,958/12,819 patients, 87 studies),
 *   15% in Europe (1,527/10,464), 22% in North America.
 * - T790M accounts for 36-56% of acquired resistance after first-generation EGFR inhibitors in Chinese cohorts;
 *   osimertinib resistance develops in about ten months, with EGFR C797S the commonest mechanism.
 * - FLAURA: 556 randomised (279 osimertinib, 277 gefitinib or erlotinib); median progression-free survival
 *   18.9 vs 10.2 months, HR 0.46; final overall survival 38.6 (34.5-41.8) vs 31.8 (26.6-36.0) months,
 *   HR 0.799 (95.05% CI 0.641-0.997), P = 0.046; 54% vs 44% alive at 36 months; 31% of controls crossed over;
 *   grade >=3 adverse events 42% vs 47%; median exposure 20.7 vs 11.5 months.
 * - KEYNOTE-024: 305 patients with PD-L1 on at least 50% of tumour cells; median progression-free survival
 *   10.3 vs 6.0 months; survival at 6 months 80.2% vs 72.4%; grade 3-5 adverse events 26.6% vs 53.3%;
 *   any-grade 73.4% vs 90.0%; immune-mediated events 29.2% vs 4.7%.
 * - Pembrolizumab tumour-agnostic MSI-H/dMMR accelerated approval (May 2017): 149 participants across five
 *   single-arm trials, objective response rate 39.6%, 11 complete responses, 78% of responses lasting >= 6 months;
 *   US launch price $150,000 a year in 2014.
 * - Haslam & Prasad (2019): in 2018, 43.63% of US patients with cancer were eligible for a checkpoint inhibitor
 *   and 12.46% were expected to respond, against 1.54% and 0.14% in 2011; estimates are upper bounds.
 */
const IRIS_OS_10YR = 83.3
const FLAURA_HR_PFS = 0.46
const EGFR_ASIA = 0.47
const EGFR_EUROPE = 0.15
const ELIGIBLE_2018 = 0.4363
const RESPOND_2018 = 0.1246

/** Resistance mechanisms and the response to each, for the matching problem. */
const RESISTANCE = [
  { mechanism: 'a second mutation in the same kinase that blocks the drug from binding (EGFR T790M)', answer: 'a next-generation inhibitor designed to bind the mutant form (osimertinib)' },
  { mechanism: 'amplification of the original driver gene, so there is more target than drug', answer: 'a more potent or higher-exposure inhibitor of the same target' },
  { mechanism: 'activation of a parallel pathway that bypasses the blocked one (MET amplification)', answer: 'a combination that blocks both routes at once' },
  { mechanism: 'the tumour switches histological type, losing the lineage the drug depends on', answer: 'a change of drug class entirely, since the target is no longer driving' },
]

export const caseOncology: Topic = {
  id: 'l9-case-oncology',
  level: 9,
  unit: 'cases',
  title: 'Case: targeted cancer therapy and resistance',
  summary:
    'Imatinib turned a fatal leukaemia into a managed condition; everything since has had to fight evolution. The arithmetic of pre-existing resistant clones, why combinations work, and who actually responds to checkpoint inhibitors.',
  prereqs: ['l6-cancer', 'l9-statistics'],
  minutes: 26,
  why: `A scan can show a shrinking tumour while the cells most likely to survive treatment become more common
within it. To understand how both can happen, follow two populations through the same treatment.`,
  body: [
    {
      kind: 'text',
      md: `In 1998, chronic myeloid leukaemia was treated with interferon injections, or with a bone marrow transplant that
carried a substantial risk of killing the patient. By 2010, patients took a tablet.

Level 8 told the molecular half of this story: a swap between chromosomes 9 and 22 fuses two genes into **BCR-ABL**,
a tyrosine kinase locked in the on position, present in about 95% of patients with the disease, and imatinib plugs
its ATP pocket.

Here is the clinical half. The **IRIS** trial randomised **1,106** newly diagnosed patients to imatinib or to
interferon plus cytarabine. At ten years, estimated overall survival in the imatinib arm was **${IRIS_OS_10YR}%**
(95% CI 80.1-86.6); **82.8%** had achieved a complete cytogenetic response, meaning no cells with the abnormal
chromosome could be found; and only **38 of 553 (6.9%)** had progressed to the accelerated or blast phase that used
to kill these patients within years. Serious drug-related adverse events occurred in **9.3%**, concentrated in the
first year.

A disease that shortened life by decades now shortens it by little, on one well-tolerated pill a day.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `IRIS cannot be read as a survival comparison, because **65.6%** of the interferon arm crossed over to
imatinib. The 83.3% is the imatinib arm's own ten-year survival against historical expectations, not against a
control arm that stayed on interferon. Humane trial conduct and clean survival comparisons are usually in conflict.`,
    },
    {
      kind: 'text',
      md: `## Why this worked, and why it was not a template

CML is the friendliest possible target, for four reasons that most cancers do not share.

| Feature of CML | Why it helps | Typical solid tumour |
|---|---|---|
| One initiating lesion, present in essentially every malignant cell | the drug addresses the whole disease | several drivers, different in different regions |
| The fusion kinase is not in healthy cells | a therapeutic window with little on-target toxicity | targets are normal proteins, needed somewhere |
| Chronic phase lasts years | time to treat before the genome destabilises | diagnosed late, often already heterogeneous |
| The malignant cells are in the blood | the drug reaches them; response is measurable monthly | penetration into a tumour is a problem of its own |

The lesson drawn in 2001 was "find the driver, block the driver". The lesson learned since is that this works for the
length of time it takes a tumour population to evolve around you.`,
    },
    {
      kind: 'text',
      md: `## The arithmetic of resistance

A tumour is a population of cells dividing, mutating and competing. Treatment is a selection pressure, and selection
needs variation that is already present.

Take a tumour of about $10^{9}$ cells, roughly a centimetre across. Suppose a particular point mutation that confers
resistance arises, per cell, with a frequency of about $10^{-6}$ by the time the tumour is detected: that figure is an
illustrative assumption, not a measurement, but it is the right order for a specific base change in a tumour with a
destabilised genome.

Then the tumour already contains about $10^{9} \\times 10^{-6} = 10^{3}$ resistant cells **before the first dose**.
Treatment does not create them. It removes their competition.

Now ask how long until they are noticed. A clone of $10^{3}$ cells must grow by a factor of $10^{6}$ to be
clinically apparent again, which takes $\\log_2(10^{6}) = ${fmt(Math.log2(1e6), 3)}$ doublings. At a doubling time of
two weeks that is about ${fmt((Math.log2(1e6) * 2) / 4.33, 2)} months.

That lands on the observed timescale: resistance to an EGFR inhibitor in lung cancer appears after a median of about
ten months. Two features of the arithmetic are worth seeing before you decide how much to make of the agreement.

The tumour's size cancels. The clone starts at $Nf$ and has to reach $N$, so the growth factor is $1/f$ and the
number of doublings is $\\log_2(1/f)$, with no $N$ in it. Only the mutation frequency and the doubling time matter.

And the logarithm makes the answer insensitive to the frequency. Moving $f$ by a hundredfold, from $10^{-5}$ to
$10^{-7}$, moves the estimate only from about 7.7 to about 10.7 months, because each tenfold change in $f$ costs
$\\log_2 10 = 3.3$ doublings, or about seven weeks. So the agreement is not the lucky hit of an order-of-magnitude
guess: almost any defensible choice of $f$ lands in the range that is observed. What the arithmetic cannot do is
predict *which* tumours relapse, or distinguish a pre-existing clone from one that arose under treatment.`,
    },
    {
      kind: 'check',
      prompt: `A tumour shrinks while the fraction of resistant cells rises. Could the number of resistant cells also
have fallen?`,
      explanation: `Yes. If sensitive cells disappear faster, the resistant cells can become a larger share of a much smaller
total. You need both the size of the tumour cell population and the fraction resistant to track their
number.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Relapse on a targeted agent is usually not a new event. It is the regrowth of a subclone that existed on day
one. This is why response duration is so much more predictable than response itself, and why "the drug stopped
working" is the wrong description of what happened.`,
    },
    {
      kind: 'text',
      md: `### The combination argument

If resistance to drug A arises at frequency $f_A$ and to drug B at $f_B$, and the two mechanisms are independent,
then a cell resistant to both occurs at $f_A f_B$. With $f_A = f_B = 10^{-6}$ that is $10^{-12}$, and a tumour of
$10^{9}$ cells contains, on average, $10^{-3}$ such cells: almost certainly none.

This is the whole quantitative case for combination therapy, and it is why diseases with fast-evolving
populations of cells or microbes are treated with combinations rather than one drug at a time. It also tells you exactly when the argument fails:

- when one mechanism confers resistance to both drugs (a pump that exports both, or a bypass pathway downstream of
  both targets), so the frequencies are not independent;
- when the drugs cannot be given together at full dose because their toxicities overlap, so each is given at a
  fraction of its effective exposure;
- when the tumour is large enough that even $f_A f_B$ times its size exceeds one.`,
    },
    {
      kind: 'text',
      md: `## Lung cancer: the same story, run twice

About **15%** of lung adenocarcinomas in European populations and **47%** in Asia-Pacific populations carry an
activating mutation in **EGFR**, a receptor tyrosine kinase from Level 4's signalling topic. Those tumours respond
dramatically to EGFR inhibitors, and then relapse.

The commonest cause of relapse, in **36-56%** of cases in published Chinese cohorts, was a single further mutation:
**T790M**, a threonine-to-methionine change in the ATP pocket that keeps the enzyme working while stopping the drug
binding well. One amino acid, chosen by selection out of the variation the tumour already had.

So a drug was designed against it. **Osimertinib** is a third-generation inhibitor that binds EGFR irreversibly and
is selective for the mutant forms, including T790M, over normal EGFR. First it was used after relapse. Then
**FLAURA** asked the evolutionary question: what if you use it first, so that the T790M route is closed from the
start?

| | Osimertinib | Older EGFR inhibitor | |
|---|---|---|---|
| Median progression-free survival | 18.9 months | 10.2 months | HR **0.46** |
| Median overall survival | 38.6 months | 31.8 months | HR 0.799 (95.05% CI 0.641-0.997), P = 0.046 |
| Alive at 36 months | 54% | 44% | |
| Grade 3 or worse adverse events | 42% | 47% | |

Two things to notice as a reader. The progression-free survival ratio, ${fmt(18.9 / 10.2, 3)}, is close to the
inverse of the hazard ratio, $1/0.46 = ${fmt(1 / FLAURA_HR_PFS, 3)}$, as the statistics topic's constant-hazard
approximation predicts. And the overall survival result is the weaker claim: its interval reaches 0.997, and
**31%** of the control arm received osimertinib after progressing, which dilutes exactly the comparison being made.

Then the cycle repeats. Resistance to osimertinib appears after about ten months in the relapsed setting, now most
often through **C797S**, a change in the very cysteine that the drug bonds to covalently. Fourth-generation
inhibitors are in trials.`,
    },
    {
      kind: 'text',
      md: `## Checkpoint inhibitors: a different shape of result

The other revolution in oncology does not target the tumour's driver at all. It releases a brake on the patient's
T cells. **PD-1** is a receptor on T cells which, when engaged by its ligand PD-L1, switches the cell off; many
tumours express PD-L1 and exploit this. An antibody blocking the interaction restores the T cell response.

The results have a characteristically different shape from targeted agents: fewer patients respond, and some of
those who do respond keep responding for years.

**KEYNOTE-024** randomised **305** patients with advanced lung cancer whose tumours expressed PD-L1 on at least half
of cells, to pembrolizumab or chemotherapy. Median progression-free survival was **10.3 against 6.0 months**, and the
toxicity comparison went the unusual way: grade 3-5 adverse events in **26.6%** against **53.3%** for chemotherapy,
with immune-mediated events in **29.2%** against 4.7%. Immune toxicity is a new category rather than a worse one:
the drug can inflame thyroid, pituitary, bowel, liver, lung or skin, sometimes permanently.

The clearest statement of the mechanism's generality came in 2017, when pembrolizumab was approved for **any** solid
tumour with mismatch-repair deficiency or high microsatellite instability, meaning the tumour has lost the system
that corrects copying errors in DNA and so carries an unusually large number of mutations for the immune system to
recognise: the first approval defined by a molecular
feature rather than an organ. It rested on **149** patients in five single-arm trials, with an **objective response
rate** (the share of patients whose tumours shrank by at least the amount the protocol defines, usually 30% in the
longest dimension) of **39.6%** and 78% of responses lasting at least six months. A single-arm response rate, with everything the trials
topic said about that.`,
    },
    {
      kind: 'text',
      md: `### How many patients does this actually reach?

Press coverage of immunotherapy and the population arithmetic are not the same thing. One analysis estimated that in
2018, **43.6%** of US patients with cancer were eligible for a checkpoint inhibitor by approved indication, and
**12.5%** would be expected to respond, using the highest response rate in each label and assuming universal access,
so these are upper bounds. In 2011 the same figures were **1.54%** and **0.14%**.

Both halves matter. An almost ninetyfold increase in the share of patients who can expect a response, over seven
years, is a genuine transformation. And the resulting number is one patient in eight, which is the quantity that belongs next to
the word revolution.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Eligible 43.6%, expected to respond ${fmt(RESPOND_2018 * 100, 3)}%: so among eligible patients the implied
response rate is about ${fmt((RESPOND_2018 / ELIGIBLE_2018) * 100, 2)}%. Selecting patients better, by PD-L1, by
mismatch-repair status, by mutational burden, is where most of the remaining value in this class lies.`,
    },
    {
      kind: 'text',
      md: `## What to carry forward

- **A driver blocked is a selection pressure applied.** Expect resistance on a schedule set by the size of the
  tumour and the frequency of the escape mutation.
- **Design for the resistance you can predict.** FLAURA's result came from using the drug that covers the known
  escape route first, not from a more potent drug.
- **Independence is the premise of combinations.** When it holds, two drugs are not twice as good but
  qualitatively different; when it fails, a combination is just more toxicity.
- **Read oncology endpoints carefully.** Response rate is a surrogate from a selected population; progression-free
  survival is a randomised but intermediate endpoint; overall survival is the outcome and is routinely diluted by
  crossover. All three appear in this topic, and they are not interchangeable.`,
    },
  ],
  worked: {
    problem: `A tumour contains $2 \\times 10^{9}$ cells. A resistance mutation is present in about 1 cell in
$10^{7}$. (a) How many resistant cells are there at diagnosis? (b) If treatment kills everything else and the
resistant clone doubles every 10 days, how long until it reaches $10^{9}$ cells? (c) What would adding a second,
independent drug do?`,
    steps: [
      `(a) $2 \\times 10^{9} \\times 10^{-7} = ${fmt(2e9 * 1e-7, 3)}$ resistant cells.`,
      `(b) The clone must grow by a factor of $10^{9}/${fmt(2e9 * 1e-7, 3)} = ${fmt(1e9 / (2e9 * 1e-7), 3)}$, which is $\\log_2(${fmt(1e9 / (2e9 * 1e-7), 3)}) = ${fmt(Math.log2(1e9 / (2e9 * 1e-7)), 3)}$ doublings.`,
      `At 10 days each, that is ${fmt(Math.log2(1e9 / (2e9 * 1e-7)) * 10, 3)} days, about ${fmt((Math.log2(1e9 / (2e9 * 1e-7)) * 10) / 30.4, 2)} months.`,
      `(c) If resistance to the second drug is independent and also 1 in $10^{7}$, doubly resistant cells occur at $10^{-14}$, so a tumour of $2 \\times 10^{9}$ cells expects $2 \\times 10^{-5}$ of them: effectively none, and relapse would require a resistant cell to arise during treatment rather than before it.`,
    ],
    answer: `About ${fmt(2e9 * 1e-7, 2)} resistant cells at diagnosis, regrowing to a clinically detectable burden in roughly ${fmt((Math.log2(1e9 / (2e9 * 1e-7)) * 10) / 30.4, 2)} months; a second independent drug makes pre-existing double resistance vanishingly unlikely. The assumptions, a single mutation conferring resistance, independence, and uniform growth, are what the real cases violate.`,
  },
  problems: [
    {
      id: 'preexisting-resistant-cells',
      make(rng) {
        const cells = rng.pick([1e9, 2e9, 1e10, 5e8])
        const frequency = rng.pick([1e-6, 1e-7, 1e-8])
        const resistant = cells * frequency
        return {
          kind: 'numeric',
          prompt: `A tumour contains ${num(cells)} cells, and a resistance mutation is present at a frequency of
${num(frequency)} per cell. How many resistant cells does the tumour contain before treatment starts?`,
          answer: resistant,
          unit: 'cells',
          tolerance: 0.02,
          solution: `$${fmt(cells, 3)} \\times ${fmt(frequency, 3)} = ${fmt(resistant, 3)}$ cells.
Treatment does not create these; it removes the sensitive cells they were competing with.`,
        }
      },
    },
    {
      id: 'time-to-relapse',
      make(rng) {
        const resistant = rng.pick([100, 1000, 10000])
        const target = 1e9
        const doublingDays = rng.pick([7, 10, 14, 21])
        const doublings = Math.log2(target / resistant)
        const days = doublings * doublingDays
        return {
          kind: 'numeric',
          prompt: `A resistant clone of ${num(resistant)} cells survives treatment and doubles every ${doublingDays}
days. How many days until it reaches ${num(target)} cells?`,
          answer: days,
          unit: 'days',
          tolerance: 0.03,
          hint: 'How many doublings take you from the clone size to the target?',
          solution: `Doublings needed: $\\log_2(${fmt(target, 3)}/${fmt(resistant, 3)}) = ${fmt(doublings, 3)}$.
Time: $${fmt(doublings, 3)} \\times ${doublingDays} = ${fmt(days, 3)}$ days, about ${fmt(days / 30.4, 2)} months.
Observed median times to resistance on EGFR inhibitors are around ten months, which is the same order.`,
        }
      },
    },
    {
      id: 'double-resistance',
      make(rng) {
        const f1 = rng.pick([1e-6, 1e-7])
        const f2 = rng.pick([1e-6, 1e-8])
        const cells = rng.pick([1e9, 1e10])
        const expected = cells * f1 * f2
        return {
          kind: 'numeric',
          prompt: `Resistance to drug A arises at ${num(f1)} per cell and to drug B at ${num(f2)} per cell,
independently. In a tumour of ${num(cells)} cells, how many cells are expected to be resistant to both?`,
          answer: expected,
          unit: 'cells',
          tolerance: 0.02,
          solution: `$${fmt(cells, 3)} \\times ${fmt(f1, 3)} \\times ${fmt(f2, 3)} = ${fmt(expected, 3)}$ cells.
When this number is far below 1, pre-existing double resistance is unlikely and the combination should hold until a
new mutation arises under treatment. The premise is independence, which fails if one mechanism defeats both drugs.`,
        }
      },
    },
    {
      id: 'egfr-prevalence',
      make(rng) {
        const patients = rng.pick([200, 500, 1000])
        const rate = rng.pick([EGFR_ASIA, EGFR_EUROPE, 0.22])
        const region = rate === EGFR_ASIA ? 'Asia-Pacific' : rate === EGFR_EUROPE ? 'Europe' : 'North America'
        return {
          kind: 'numeric',
          prompt: `In ${region}, about ${fmt(rate * 100)}% of lung adenocarcinomas carry an activating EGFR mutation.
In a clinic seeing ${patients} such patients a year, how many are candidates for an EGFR inhibitor?`,
          answer: patients * rate,
          unit: 'patients',
          tolerance: 0.02,
          solution: `$${patients} \\times ${fmt(rate, 3)} = ${fmt(patients * rate, 3)}$ patients.
The same drug addresses 15% of these tumours in Europe and 47% in Asia-Pacific populations, which changes the
commercial geography of the drug as much as the clinical one.`,
        }
      },
    },
    {
      id: 'pfs-ratio-check',
      make(rng) {
        const hr = rng.pick([0.46, 0.5, 0.6, 0.7])
        const controlMedian = rng.pick([6.0, 10.2, 4.5])
        const predicted = controlMedian / hr
        return {
          kind: 'numeric',
          prompt: `A trial reports a hazard ratio of ${hr} for progression, with a median progression-free survival of
${controlMedian} months in the control arm. Under constant hazards, what median would you expect in the treated arm?`,
          answer: predicted,
          unit: 'months',
          tolerance: 0.03,
          solution: `$${controlMedian}/${hr} = ${fmt(predicted, 3)}$ months.
FLAURA observed 18.9 against 10.2 months with a hazard ratio of 0.46: ratio ${fmt(18.9 / 10.2, 3)} against
${fmt(1 / 0.46, 3)} predicted. Close agreement supports the proportional-hazards assumption; a large gap warns you
that the curves are not simply scaled versions of each other.`,
        }
      },
    },
    {
      id: 'checkpoint-population',
      make(rng) {
        const eligible = rng.pick([ELIGIBLE_2018, 0.0154])
        const responding = eligible === ELIGIBLE_2018 ? RESPOND_2018 : 0.0014
        const year = eligible === ELIGIBLE_2018 ? 2018 : 2011
        return {
          kind: 'numeric',
          prompt: `In ${year}, an estimated ${fmt(eligible * 100, 3)}% of US patients with cancer were eligible for a
checkpoint inhibitor and ${fmt(responding * 100, 3)}% were expected to respond. Among eligible patients, what
response rate does that imply?`,
          answer: (responding / eligible) * 100,
          unit: '%',
          tolerance: 0.03,
          solution: `$${fmt(responding, 4)}/${fmt(eligible, 4)} = ${fmt(responding / eligible, 3)}$, i.e. ${fmt((responding / eligible) * 100, 3)}%.
Eligibility grew about 28-fold between 2011 and 2018 and the expected responder share about 89-fold, and the
end point of that growth is roughly one patient in eight responding.`,
        }
      },
    },
    {
      id: 'resistance-response-match',
      make(rng) {
        const index = rng.int(0, RESISTANCE.length - 1)
        const target = RESISTANCE[index]
        const others = rng.shuffle(RESISTANCE.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `A tumour escapes a targeted drug by this route: ${target.mechanism}. Which response fits?`,
          options: options.map((option) => option.answer),
          correct: options.indexOf(target),
          solution: `${target.mechanism} is met with ${target.answer}.`,
        }
      },
    },
    {
      id: 'crossover-reading',
      make() {
        return {
          kind: 'choice',
          prompt: `In IRIS, 65.6% of the interferon arm crossed over to imatinib; in FLAURA, 31% of the comparator arm
received osimertinib after progressing. What does heavy crossover do to a trial?`,
          options: [
            'It dilutes differences in overall survival, so the survival comparison understates the difference between the strategies the trial set out to compare.',
            'It inflates the apparent survival benefit of the experimental arm.',
            'It invalidates the progression-free survival result as well.',
            'It has no effect, because patients are analysed in their randomised arms.',
          ],
          correct: 0,
          solution: `Intention-to-treat analysis keeps patients in their original arms, which is correct and is exactly
why crossover dilutes: control-arm patients who received the study drug carry its benefit into the control arm's
survival. Progression-free survival is measured before crossover happens, so it is unaffected.`,
        }
      },
    },
    {
      id: 'why-cml-special',
      make() {
        return {
          kind: 'choice',
          prompt: `Why did the imatinib result in chronic myeloid leukaemia prove so hard to repeat in solid tumours?`,
          options: [
            'CML has a single initiating lesion present in essentially every malignant cell, a target absent from healthy cells, a long indolent phase, and cells in the blood where the drug reaches them; most solid tumours have several drivers, normal-protein targets and heterogeneity between regions.',
            'Imatinib is a uniquely potent inhibitor, and no equally potent drug has been made since.',
            'Solid tumours do not depend on kinases.',
            'Solid tumours do not accumulate resistance mutations, so targeted therapy has nothing to act on.',
          ],
          correct: 0,
          solution: `The difficulty is biological structure, not chemistry. Where a solid tumour does have a single
dominant driver and a selective drug, as in EGFR-mutant lung cancer, the result looks much more like CML, including
the long remissions and the predictable resistance.`,
        }
      },
    },
    {
      id: 'endpoint-strength-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these oncology endpoints from the weakest claim about patient benefit to the strongest.',
          items: [
            'Objective response rate in a single-arm trial of selected patients',
            'Progression-free survival in a randomised trial',
            'Overall survival in a randomised trial diluted by crossover of the control arm',
            'Overall survival in a randomised trial with no crossover',
          ],
          solution: `A response rate has no comparison group; progression-free survival is randomised but measures an
intermediate, assessed by imaging that must be read blind; overall survival is the outcome, and crossover makes the
measured difference an underestimate of the strategy difference, so an uncrossed-over survival result is the
strongest of the four.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Hochhaus et al. (2017), "Long-term outcomes of imatinib treatment for chronic myeloid leukemia" (IRIS), NEJM 376:917',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/5901965/',
      detail:
        '1,106 patients randomised, 553 per arm; estimated overall survival at 10 years 83.3% (95% CI 80.1-86.6); cumulative complete cytogenetic response 82.8% and major cytogenetic response 89.0%; progression to accelerated phase or blast crisis in 38/553 (6.9%), estimated freedom from progression at 10 years 92.1%; 363/553 (65.6%) crossed over from interferon alfa plus cytarabine; serious drug-related adverse events in 51/551 (9.3%), most frequent in the first year.',
    },
    {
      title: 'Midha, Dearden & McCormack (2015), "EGFR mutation incidence in non-small-cell lung cancer of adenocarcinoma histology: a systematic review and global map", Am J Cancer Res 5:2892',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4633915',
      detail:
        'EGFR mutation frequency in lung adenocarcinoma: 47% in Asia-Pacific (5,958 of 12,819 patients across 87 studies), 15% in Europe (1,527 of 10,464 across 39 studies), 22% in North America.',
    },
    {
      title: 'Ramalingam et al. (2020), "Overall survival with osimertinib in untreated, EGFR-mutated advanced NSCLC" (FLAURA final analysis), NEJM 382:41',
      url: 'https://air.unipr.it/bitstream/11381/2872427/3/Flaura.pdf',
      detail:
        '556 randomised (279 osimertinib, 277 gefitinib or erlotinib); median overall survival 38.6 months (95% CI 34.5-41.8) vs 31.8 (26.6-36.0), HR 0.799 (95.05% CI 0.641-0.997), P = 0.046; alive at 36 months 54% vs 44%; 85 of 277 controls (31%) received osimertinib as first subsequent therapy; grade 3 or higher adverse events 42% vs 47%; median exposure 20.7 vs 11.5 months; primary analysis median progression-free survival 18.9 vs 10.2 months, HR 0.46.',
    },
    {
      title: 'Cheng et al. (2021), "Osimertinib versus comparator EGFR TKI as first-line treatment for EGFR-mutated advanced NSCLC: FLAURA China", Targeted Oncology 16:165',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7935816',
      detail:
        'T790M described as one of the commonest resistance mechanisms after initial response to first-generation EGFR inhibitors, reported in 36-56% of Chinese patients; global FLAURA overall survival quoted as 38.6 vs 31.8 months, HR 0.80 (95.05% CI 0.64-1.00), P = 0.046.',
    },
    {
      title: 'Wikipedia, "Osimertinib"',
      url: 'https://en.wikipedia.org/wiki/Osimertinib',
      detail:
        'Third-generation EGFR tyrosine kinase inhibitor binding irreversibly to mutated EGFR (exon 19 deletion and L858R), developed for selectivity towards T790M; resistance usually develops within about ten months, with an exon 20 C797S mutation accounting for most cases; US accelerated approval November 2015, full approval March 2017, first-line April 2018, adjuvant December 2020.',
    },
    {
      title: 'National Cancer Institute summary of KEYNOTE-024 (Reck et al., NEJM 2016;375:1823)',
      url: 'https://www.cancer.gov/types/lung/research/pembrolizumab-nsclc-keynote-024',
      detail:
        '305 patients with previously untreated advanced NSCLC with PD-L1 on at least 50% of tumour cells; median progression-free survival 10.3 months with pembrolizumab vs 6.0 with chemotherapy; survival at 6 months 80.2% vs 72.4%; grade 3-5 adverse events 26.6% vs 53.3%; any-grade 73.4% vs 90.0%; immune-mediated adverse events 29.2% vs 4.7%, with grade 3-4 severe skin reactions 3.9%, pneumonitis 2.6% and colitis 1.3%.',
    },
    {
      title: 'Wikipedia, "Pembrolizumab"',
      url: 'https://en.wikipedia.org/wiki/Pembrolizumab',
      detail:
        'IgG4 antibody binding PD-1 and blocking PD-L1 and PD-L2; tumour-agnostic accelerated approval for MSI-H/dMMR cancers in May 2017 based on 149 participants across five single-arm trials, objective response rate 39.6% with 11 complete responses and 78% of responses lasting at least six months; immune-related adverse events include pneumonitis, hypophysitis, thyroid disease, colitis, hepatitis and nephritis; US launch price $150,000 a year in 2014.',
    },
    {
      title: 'Haslam & Prasad (2019), "Estimation of the percentage of US patients with cancer who are eligible for and respond to checkpoint inhibitor immunotherapy drugs", JAMA Network Open 2:e192535',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6503493',
      detail:
        'In 2018, 43.63% (95% CI 43.51-43.75) of US patients with cancer estimated eligible for a checkpoint inhibitor and 12.46% (12.37-12.54) expected to respond; in 2011, 1.54% and 0.14%; eligibility rose about 28-fold and expected response about 89-fold; method applies the highest label response rate to each eligible group and assumes universal access, so the figures are upper bounds.',
    },
  ],
}
