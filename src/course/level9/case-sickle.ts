import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * Case: sickle cell gene editing.
 *
 * Local constants with sources (full citations in `sources`):
 * - Sickle cell disease: single nucleotide change in HBB on chromosome 11 replacing glutamic acid with valine at
 *   position 6 of beta-globin; deoxygenated HbS exposes a hydrophobic patch and polymerises; sickled red cells last
 *   10-20 days against 90-120 for normal cells; about 7.7 million people affected worldwide (2021), about 80% in
 *   sub-Saharan Africa; 34,000 deaths directly and 376,000 contributed per year; US life expectancy 43 years
 *   (2010-2020), UK 67; fetal haemoglobin (HbF) dominates until about six weeks of age; hydroxyurea works partly by
 *   reactivating HbF.
 * - Frangoul 2021 (CTX001, two patients): sgRNA targets the erythroid-specific enhancer of BCL11A containing a
 *   GATA1 site; mean allelic editing 80 +- 6% across 10 healthy donors; drug product editing 68.9% (thalassaemia
 *   patient) and 78.7-82.6% (sickle cell patient); bone marrow editing 61.9-81.4% at 6 and 12 months; sickle cell
 *   patient HbF 9.1% at baseline, 37.2% at month 3, 43.2% at month 15; HbS 74.1% to 52.3%; total haemoglobin
 *   7.2 to 12 g/dL; F cells 99.9% at month 5 and nearly 100% through month 15; Table 1 reports two numbers per
 *   visit, nucleated peripheral-blood cells then bone marrow, so the sickle cell patient's bone-marrow editing was
 *   81.4% (month 6) and 80.4% (month 12) and her blood-cell editing 69.4% and 61.9%; about 7 severe crises per year
 *   before, none in 16.6 months after; neutrophil and platelet engraftment on day 30; one patient had grade 3
 *   veno-occlusive liver disease after busulfan.
 * - CLIMB SCD-121 final results: 44 patients treated, median follow-up 19.3 months; of 30 evaluable, 29 (96.7%)
 *   free of severe vaso-occlusive crises for at least 12 consecutive months; the US prescribing information, which
 *   evaluated 31 patients, gives 93.5%; all treated patients engrafted with no graft failure or rejection.
 * - Casgevy (exagamglogene autotemcel): US list price $2.2 million; approved UK November 2023, US December 2023 for
 *   sickle cell disease and January 2024 for beta thalassaemia, EU February 2024.
 */
const HBF_BASELINE = 9.1
const HBF_MONTH15 = 43.2
const HB_BASELINE = 7.2
const HB_MONTH15 = 12
const ALLELIC_EDITING = 0.8
const CASGEVY_PRICE_M = 2.2
const PATIENTS_WORLDWIDE_M = 7.7

/** Rungs of the sickle cell chain and the therapy that acts on each, for the matching problem. */
const RUNGS = [
  { therapy: 'Casgevy (exagamglogene autotemcel)', rung: 'the switch that silences fetal haemoglobin, leaving the sickle mutation untouched' },
  { therapy: 'prime editing or a gene correction approach', rung: 'the mutated base in the beta-globin gene itself' },
  { therapy: 'hydroxyurea', rung: 'fetal haemoglobin production, raised pharmacologically and reversibly' },
  { therapy: 'regular blood transfusion', rung: 'the circulating red cells, replaced from a donor' },
  { therapy: 'opioid analgesia during a crisis', rung: 'the pain, with every step of the chain left intact' },
]

export const caseSickle: Topic = {
  id: 'l9-case-sickle',
  level: 9,
  unit: 'cases',
  title: 'Case: sickle cell gene editing',
  summary:
    'One wrong letter in beta-globin, and a cure that does not touch it: disrupt the switch that silences fetal haemoglobin, and read what a single-arm trial of 44 patients can and cannot prove.',
  prereqs: ['l8-base-prime-editing', 'l9-fix'],
  minutes: 24,
  why: `A blood test gives a single percentage for a whole tube of blood. Sickle cell disease forces us to look
inside each red cell. The difference between those two scales helps explain a surprising route to
treatment.`,
  body: [
    {
      kind: 'text',
      md: `A 33-year-old woman has had about **seven severe pain crises a year** for most of her life. A crisis is hours
to days of pain in bones, chest or abdomen, usually needing hospital admission and opioids, caused by red blood cells
jamming in small vessels and starving tissue of oxygen. By her thirties she has accumulated organ damage from the
same process going on quietly between crises.

She has **sickle cell disease**, and the cause is one letter of her genome. In the gene *HBB* on chromosome 11,
which encodes the beta chain of haemoglobin, a single base change replaces **glutamic acid with valine at position 6**
of the protein.`,
    },
    {
      kind: 'text',
      md: `## From one letter to a crisis

Haemoglobin is the oxygen carrier that fills red blood cells: four globin chains, two alpha and two beta, each
holding a haem group with an iron atom. Swapping a charged glutamate for a greasy valine puts a small hydrophobic
patch on the surface of the beta chain.

When haemoglobin is carrying oxygen, nothing happens. When it gives up its oxygen, it changes shape (Level 1's
allostery, in its original example), and that change exposes a pocket on a neighbouring molecule into which the
valine patch fits. One sticks to the next, and the mutant haemoglobin, **HbS**, polymerises into long stiff fibres
inside the cell.

The consequences run down the chain:

| Level | What happens |
|---|---|
| Molecule | deoxygenated HbS polymerises; oxygenated HbS does not |
| Cell | the red cell stiffens and distorts into a crescent, and its membrane is damaged by repeated cycles |
| Blood | rigid cells jam in capillaries; cells survive **10-20 days** instead of **90-120** |
| Tissue | episodes of oxygen starvation: pain crises, stroke, damage to spleen, kidney, lung, bone |
| Patient | about **7.7 million** people worldwide, roughly **80% in sub-Saharan Africa**; US life expectancy about **43 years** in 2010-2020 |

Note the hydrophobic-patch mechanism. It explains why the disease is intermittent (it depends on how much of the
haemoglobin is deoxygenated at a given moment), why dehydration and infection provoke crises, and why the fraction of
mutant haemoglobin matters more than its presence: polymerisation is a concentration-dependent, cooperative process.`,
    },
    {
      kind: 'media',
      id: 'sickle-cell-sem-cdc',
      caption: 'This is the second row of the table, photographed. One red cell from a patient with sickle cell anaemia: stiff, pointed, nothing like a disc.',
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Carriers with one copy of the mutation are essentially well, because half their haemoglobin is normal and
polymerisation is steeply dependent on how much HbS is around. That single fact is the whole therapeutic opening:
you do not have to remove HbS, only dilute it.`,
    },
    {
      kind: 'text',
      md: `## The workaround nature already built

Human haemoglobin comes in versions. Before birth and for the first weeks of life, the beta chains are replaced by
**gamma** chains, giving **fetal haemoglobin (HbF)**. Babies with sickle cell disease do not have crises, because
their haemoglobin is mostly HbF, and HbF does not join an HbS polymer: it dilutes it and interrupts it.

Then a developmental switch turns gamma off and beta on, the HbF fraction falls to a few percent, and the disease
begins.

The switch has a known master regulator: the transcription factor **BCL11A**, which represses the gamma-globin genes
in red cell precursors. Hydroxyurea, the first drug approved for the disease, raises HbF pharmacologically and
reduces crises, which is the clinical proof of principle that raising HbF helps.

So there are two possible targets in this disease, and they are not equivalent:

1. **Correct the mutation** in *HBB*. The pathologically correct fix. Also the hard one: the sickle change is an
   A-to-T transversion, which the base editors of Level 8 cannot make, so it needs prime editing or a
   homology-directed repair strategy, with the efficiency problems those bring.
2. **Disable the switch** so the patient's own gamma-globin genes come back on. Technically easy with the Level 8
   toolkit, because all it requires is a cut that destroys a short regulatory sequence, and the cell's own sloppy
   repair does the rest.

Casgevy, approved in 2023, took the second route.`,
    },
    {
      kind: 'check',
      prompt: `Two samples contain the same total amount of fetal haemoglobin. In one it is spread among nearly all red
cells. In the other only some carry it. Why might the samples behave differently?`,
      explanation: `The fibres that distort a red cell form inside that cell. A cell with little fetal haemoglobin cannot
borrow protection from the cell next to it. The average hides which cells remain vulnerable.`,
    },
    {
      kind: 'text',
      md: `## What the therapy actually does

The guide RNA directs Cas9 to the **erythroid-specific enhancer** of *BCL11A*: a stretch of regulatory DNA,
containing a binding site for the transcription factor GATA1, that drives BCL11A expression **only** in red cell
precursors. Cutting there and letting the cell repair the break badly knocks BCL11A down in red cell precursors and
leaves it intact everywhere else, which matters because BCL11A has jobs in the brain and the immune system.

The process is **ex vivo**, in the sense of the cell therapy topic:

1. Mobilise the patient's blood stem cells out of the marrow into the bloodstream, and collect them by **apheresis**:
   blood is run through a machine that keeps the cells carrying **CD34**, a surface marker of blood stem cells, and
   returns the rest.
2. **Electroporate** them with Cas9 protein and the guide RNA: a brief electric pulse opens transient holes in the
   membrane, letting the protein and RNA in without a virus. Across healthy donors, mean allelic editing was
   **80 ± 6%**; the two drug products in the first published patients were edited at **68.9%** and **78.7-82.6%**.
3. Destroy the patient's existing marrow with high-dose **busulfan** (myeloablative conditioning), to make room for
   the edited cells and to ensure they, not the old stem cells, repopulate the blood.
4. Infuse the edited cells. In the first patients, neutrophils and platelets recovered on about day 30.

Step 3 is the one that is easy to skip over and impossible to skip in practice. The editing is clever; the
conditioning is brutal, and most of the therapy's risk lives there.`,
    },
    {
      kind: 'text',
      md: `## The results

In the first published report, the patient with sickle cell disease had:

| | Baseline | Month 15 |
|---|---|---|
| Fetal haemoglobin (HbF) | ${HBF_BASELINE}% | ${HBF_MONTH15}% |
| Sickle haemoglobin (HbS) | 74.1% | 52.3% |
| Total haemoglobin | ${HB_BASELINE} g/dL | ${HB_MONTH15} g/dL |
| Severe crises | about 7 per year | none in 16.6 months |

There are two different denominators here. The **${HBF_MONTH15}%** describes the share of total haemoglobin that was fetal
at month 15. The **99.9%** describes the share of red cells with detectable fetal haemoglobin at month 5.
Nearly all still had some at month 15.

Why look at both? Imagine equal amounts of total haemoglobin in each cell. Half the cells at ${2 * HBF_MONTH15}% HbF and
half at zero would also give a ${HBF_MONTH15}% average. That imaginary distribution leaves half the cells without HbF.
The cell count rules it out for this patient, although it cannot tell us how much protection each cell had.

Editing in her bone-marrow cells was still **81.4%** at month 6 and **80.4%** at month 12 (in nucleated
peripheral-blood cells, 69.4% and 61.9%), which is the evidence that the edit is in genuine long-lived stem cells
rather than in short-lived progenitors.

The pivotal trial, **CLIMB SCD-121**, counted **severe vaso-occlusive crises**, the clinical name for the pain
episodes this topic opened with. It treated **44** patients, with a median follow-up of **19.3 months**. Of the 30
patients with enough follow-up to assess, **29 (96.7%)** were free of severe vaso-occlusive crises for at least 12
consecutive months. The US prescribing information, assessing 31 patients, reports **93.5%**. All treated patients
engrafted, with no graft failure or rejection.`,
    },
    {
      kind: 'media',
      id: 'sickle-hpfh-sem-cdc',
      caption: `Nature ran the experiment first. These cells carry the sickle mutation, but their owner also inherited a
condition that leaves the fetal programme switched on for life, and they are ordinary discs. That is the result the
therapy is trying to copy.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `96.7% and 93.5% are the same trial. One divides 29 by 30 and the other divides 29 by 31, because the
regulator required one more patient to be counted. When a headline percentage comes from a denominator of about 30,
read the denominator before the percentage.`,
    },
    {
      kind: 'text',
      md: `## What a single-arm trial of 44 patients establishes

A great deal, and less than the number suggests.

**What it establishes well.** Crises are counted, the patients' own pre-treatment rate is documented, and a fall
from several severe crises a year to none for a year is far outside what spontaneous variation produces in adults
with severe disease. The mechanism is measured directly, in HbF percentage and editing fraction, and it is the
mechanism predicted in advance. Each patient is their own control on the clearest endpoint.

**What it does not establish.**

- **Mortality and organ damage.** The endpoint is crises, which are a clinical event but still an intermediate for
  survival, stroke and kidney failure. No trial has yet measured those.
- **Long-term safety.** The edit is permanent; so is anything else the procedure did. Concerns about clonal
  outgrowth or malignancy after myeloablation and stem cell manipulation can only be settled by years of follow-up,
  and the trials are designed for 15 years.
- **Who it fails.** With about 30 assessable patients, a complication affecting 1 patient in 50 is likely not to
  appear at all.
- **Comparison with alternatives.** There is no randomised comparison against transplant from a matched donor, or
  against the other approved gene therapy for the disease, or against modern medical management.`,
    },
    {
      kind: 'text',
      md: `## The arithmetic that decides who gets it

The US list price is **\\$2.2 million**, once. Compare that with chronic therapy: it is the kind of number that can
be defended against a lifetime of transfusions, admissions and lost work, and the health-economic case is argued on
exactly those grounds.

Then look at the denominator. Of **7.7 million** people with the disease, about **80%** live in sub-Saharan Africa.
Multiply:

$$7.7 \\times 10^{6} \\times \\\$2.2 \\times 10^{6} = \\\$1.7 \\times 10^{13}$$

Roughly seventeen trillion dollars, which is not a number that gets smaller with negotiation. And the binding
constraint is not even money: the therapy needs apheresis, cell manufacturing, myeloablative conditioning and weeks
of inpatient care with transfusion support, in places where most patients cannot reach a hospital that can do any of
it.

This is why the interesting frontier for this disease is the delivery problem rather than the editing. An **in vivo**
editor, given as an infusion that reaches blood stem cells where they live, would remove the apheresis, the
manufacturing and the conditioning at once. The next case shows what in vivo editing looks like when the target
organ happens to be the liver, which is the easy case; haematopoietic stem cells are a much harder one.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Three lessons generalise from this case. Intervene at the most tractable point on the causal chain, not
necessarily at the broken gene. A one-time therapy's cost is dominated by the procedure around it, not by the
molecule. And a single-arm trial with a mechanistic readout and each patient as their own control is strong evidence
for the mechanism, and no evidence at all about rare harms.`,
    },
  ],
  worked: {
    problem: `Editing disrupts a target allele in 80% of alleles in the drug product. Assuming the two alleles in a
cell are edited independently, what fraction of cells have both alleles edited, exactly one, and neither? Why does
this matter less here than it would for correcting a recessive mutation?`,
    steps: [
      `Both edited: $0.8 \\times 0.8 = ${fmt(ALLELIC_EDITING ** 2, 3)}$, i.e. ${fmt(ALLELIC_EDITING ** 2 * 100, 3)}%.`,
      `Exactly one: $2 \\times 0.8 \\times 0.2 = ${fmt(2 * ALLELIC_EDITING * (1 - ALLELIC_EDITING), 3)}$, i.e. ${fmt(2 * ALLELIC_EDITING * (1 - ALLELIC_EDITING) * 100, 3)}%.`,
      `Neither: $0.2 \\times 0.2 = ${fmt((1 - ALLELIC_EDITING) ** 2, 3)}$, i.e. ${fmt((1 - ALLELIC_EDITING) ** 2 * 100, 3)}%.`,
      `It matters less because the goal is to raise the HbF fraction, which is a graded, dose-like quantity: a cell with one enhancer allele disrupted still makes more HbF than an unedited one, and protection depends on the distribution of HbF across cells rather than on any one cell being perfectly repaired.`,
    ],
    answer: `About ${fmt(ALLELIC_EDITING ** 2 * 100, 2)}% of cells have both alleles edited, ${fmt(2 * ALLELIC_EDITING * (1 - ALLELIC_EDITING) * 100, 2)}% one, and ${fmt((1 - ALLELIC_EDITING) ** 2 * 100, 2)}% neither. For a graded output such as HbF this is enough; for a target where only a fully corrected cell works, 80% allelic editing would be a much weaker result.`,
  },
  problems: [
    {
      id: 'hbf-rise',
      make(rng) {
        const baseline = rng.pick([HBF_BASELINE, 5, 12])
        const after = rng.pick([HBF_MONTH15, 37.2, 30])
        const fold = after / baseline
        return {
          kind: 'numeric',
          prompt: `A patient's fetal haemoglobin is ${baseline}% of total haemoglobin before treatment and ${after}%
after. By what factor did it rise?`,
          answer: fold,
          unit: 'x',
          tolerance: 0.02,
          solution: `$${after}/${baseline} = ${fmt(fold, 3)}$.
What protects the patient is not only the average. The first published patient had fetal haemoglobin in 99.9% of her
red cells, and because polymerisation is a per-cell, concentration-dependent process, the same average spread
unevenly would leave some cells unprotected.`,
        }
      },
    },
    {
      id: 'biallelic-editing',
      make(rng) {
        const rate = rng.pick([0.6, 0.69, 0.8, 0.9])
        const both = rate ** 2 * 100
        return {
          kind: 'numeric',
          prompt: `A drug product has ${fmt(rate * 100)}% of the target alleles edited. Assuming the two alleles of a
cell are edited independently, what percentage of cells have both alleles edited?`,
          answer: both,
          unit: '%',
          tolerance: 0.02,
          solution: `$${fmt(rate, 2)}^2 = ${fmt(rate ** 2, 3)}$, i.e. ${fmt(both, 3)}%.
Allelic editing rates and cell-level rates are different numbers, and a press release that gives one is not giving
you the other.`,
        }
      },
    },
    {
      id: 'haemoglobin-gain',
      make(rng) {
        const before = rng.pick([HB_BASELINE, 8, 6.5])
        const after = rng.pick([HB_MONTH15, 11, 13])
        const percent = ((after - before) / before) * 100
        return {
          kind: 'numeric',
          prompt: `Total haemoglobin rises from ${before} g/dL before treatment to ${after} g/dL after, with no
transfusions. By what percentage has it increased?`,
          answer: percent,
          unit: '%',
          tolerance: 0.02,
          solution: `$(${after} - ${before})/${before} = ${fmt((after - before) / before, 3)}$, i.e. ${fmt(percent, 3)}%.
The rise comes from two things at once: red cells that no longer sickle survive longer, and the anaemia of a
10-20 day cell lifespan is relieved.`,
        }
      },
    },
    {
      id: 'denominator-effect',
      make(rng) {
        const responders = rng.pick([29, 27, 44])
        const denominator = rng.pick([30, 31, 35, 46])
        const safeDenominator = denominator <= responders ? responders + 1 : denominator
        const percent = (responders / safeDenominator) * 100
        return {
          kind: 'numeric',
          prompt: `${responders} of ${safeDenominator} evaluable patients met the trial's primary endpoint. What
percentage is that?`,
          answer: percent,
          unit: '%',
          tolerance: 0.02,
          hint: `The denominator includes everyone whose outcome could be evaluated, including those who did not respond.`,
          solution: `$${responders}/${safeDenominator} = ${fmt(responders / safeDenominator, 4)}$, i.e. ${fmt(percent, 3)}%.
The published report of CLIMB SCD-121 gives 29 of 30 (96.7%) and the US label gives 29 of 31 (93.5%): one extra
patient in the denominator moves the headline by three points.`,
        }
      },
    },
    {
      id: 'crises-avoided',
      make(rng) {
        const patients = rng.pick([30, 44, 100])
        const crisesPerYear = rng.pick([3, 4, 7])
        const total = patients * crisesPerYear
        return {
          kind: 'numeric',
          prompt: `Patients average ${crisesPerYear} severe crises a year before treatment and, in the trial, none
afterwards. If ${patients} patients are treated, how many crises a year does that avoid, assuming the trial's result
holds?`,
          answer: total,
          unit: 'crises per year',
          tolerance: 0.01,
          solution: `$${patients} \\times ${crisesPerYear} = ${fmt(total, 4)}$ crises a year.
The assumption is the load-bearing part: the trial enrolled patients with severe disease and followed them for a
median 19.3 months, so extrapolating to a different population or to a decade goes beyond what was measured.`,
        }
      },
    },
    {
      id: 'global-cost',
      make(rng) {
        const price = rng.pick([CASGEVY_PRICE_M, 1.5, 3])
        const millions = rng.pick([PATIENTS_WORLDWIDE_M, 0.1, 1])
        const total = price * millions * 1e12
        return {
          kind: 'numeric',
          prompt: `A one-time therapy is priced at \\$${price} million per patient. What would it cost, in dollars, to
treat ${millions} million patients?`,
          answer: total,
          unit: 'dollars',
          tolerance: 0.02,
          solution: `$${price} \\times 10^{6} \\times ${millions} \\times 10^{6} = ${fmt(total, 3)}$ dollars.
At the list price and the global patient count the figure is of order ten trillion dollars, which is why access to
this class of therapy is limited by manufacturing and delivery rather than by whether it works.`,
        }
      },
    },
    {
      id: 'cell-lifespan',
      make(rng) {
        const normal = rng.pick([90, 120, 100])
        const sickled = rng.pick([10, 15, 20])
        const ratio = normal / sickled
        return {
          kind: 'numeric',
          prompt: `Normal red cells survive about ${normal} days; sickled cells about ${sickled}. By what factor must
the marrow raise red cell production to keep the same number of cells in circulation?`,
          answer: ratio,
          unit: 'x',
          tolerance: 0.02,
          solution: `In steady state, production equals destruction, so the required rate scales as the inverse of
lifespan: $${normal}/${sickled} = ${fmt(ratio, 3)}$ times normal.
Marrow cannot sustain that, which is why these patients are anaemic as well as prone to crises.`,
        }
      },
    },
    {
      id: 'rung-match',
      make(rng) {
        const index = rng.int(0, RUNGS.length - 1)
        const target = RUNGS[index]
        const others = rng.shuffle(RUNGS.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `Which therapy acts on this link of the chain: ${target.rung}?`,
          options: options.map((option) => option.therapy),
          correct: options.indexOf(target),
          solution: `${target.therapy} acts on ${target.rung}.`,
        }
      },
    },
    {
      id: 'why-bcl11a',
      make() {
        return {
          kind: 'choice',
          prompt: `Why does Casgevy disrupt an enhancer of BCL11A instead of correcting the sickle mutation in HBB?`,
          options: [
            'Destroying a short regulatory sequence needs only a cut and sloppy repair, which CRISPR does efficiently, and it restores fetal haemoglobin, which dilutes HbS; correcting the mutation itself is an A-to-T change that needs prime editing or homology-directed repair.',
            'BCL11A is the gene that is mutated in sickle cell disease.',
            'Correcting HBB would also correct the gene in sperm and eggs, which is prohibited.',
            'Fetal haemoglobin carries more oxygen per molecule than adult haemoglobin, so patients end up better than healthy people.',
          ],
          correct: 0,
          solution: `The therapeutic target was chosen for tractability plus a known natural workaround: babies and
people who keep making fetal haemoglobin are protected. Using the erythroid-specific enhancer confines the knockdown
to red cell precursors, which matters because BCL11A is needed elsewhere.`,
        }
      },
    },
    {
      id: 'single-arm-limits-sickle',
      make() {
        return {
          kind: 'choice',
          prompt: `CLIMB SCD-121 treated 44 patients with no control group, and 29 of 30 evaluable patients were free
of severe crises for at least 12 months. Which conclusion is unsupported?`,
          options: [
            'That the therapy reduces mortality and prevents long-term organ damage.',
            'That the therapy abolishes severe crises in most treated patients over about a year.',
            'That the edited cells persist in the marrow, since bone-marrow editing was still about 80% at twelve months.',
            'That the mechanism works as designed, since fetal haemoglobin rose as predicted.',
          ],
          correct: 0,
          solution: `Crises are a clinical endpoint but still an intermediate for survival, stroke and renal failure,
and no trial has measured those. With about 30 assessable patients the trial also cannot see harms rarer than a few
percent, which is why follow-up is planned for 15 years.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Sickle cell disease"',
      url: 'https://en.wikipedia.org/wiki/Sickle_cell_disease',
      detail:
        'Single-nucleotide mutation in HBB on chromosome 11 replacing glutamic acid with valine at position 6 of beta-globin; deoxygenated HbS exposes a hydrophobic patch and forms long inflexible polymers; sickled cells last about 10-20 days against 90-120 for healthy cells; about 7.7 million people affected worldwide (2021), about 80% in sub-Saharan Africa; 34,000 direct deaths and 376,000 contributed per year; US life expectancy 43 years (2010-2020), UK 67; HbF dominates until about six weeks of age; hydroxyurea raises HbF and reduces crises (about 44% reduction cited); Casgevy edits BCL11A to raise HbF.',
    },
    {
      title: 'Frangoul et al. (2021), "CRISPR-Cas9 gene editing for sickle cell disease and beta-thalassemia", NEJM 384:252',
      url: 'https://moodle2.units.it/pluginfile.php/369413/mod_resource/content/0/nejmoa2031054.pdf',
      detail:
        'Two patients (CLIMB THAL-111 and CLIMB SCD-121); single guide RNA directed to the erythroid-specific enhancer of BCL11A containing a GATA1 binding site; mean allelic editing 80 +- 6% across 10 healthy donors; drug product editing 68.9% (patient 1) and 78.7-82.6% (patient 2, two lots); Table 1 gives allelic editing per visit as nucleated peripheral-blood cells then bone marrow, so patient 2 was 69.4% / 81.4% at month 6 and 61.9% / 80.4% at month 12 (patient 1: 60.0% / 78.1% and 64.3% / 76.1%); sickle cell patient HbF 9.1% at baseline, 37.2% at month 3, 43.2% at month 15, HbS 74.1% to 52.3%, total haemoglobin 7.2 to 12 g/dL, F cells 99.9% at month 5 and nearly 100% through month 15; about 7 severe crises per year in the two years before, none in 16.6 months after; pharmacokinetically adjusted single-agent busulfan myeloablation; neutrophil and platelet engraftment day 30; serious adverse events included grade 3 veno-occlusive liver disease in the thalassaemia patient and sepsis with neutropenia in the sickle cell patient.',
    },
    {
      title: 'Children\'s Hospital of Philadelphia news release (2026) on the final results of CLIMB SCD-121 (Frangoul et al., NEJM 2024;390:1649)',
      url: 'https://www.chop.edu/news/researchers-publish-final-results-key-clinical-trial-gene-therapy-sickle-cell-disease',
      detail:
        '44 patients treated with exagamglogene autotemcel, median follow-up 19.3 months; of 30 patients with sufficient follow-up, 29 (96.7%) free of vaso-occlusive crises for at least 12 consecutive months; the US prescribing information, evaluating 31 patients, gives 93.5%; all patients remained hospitalisation-free for at least a year; no malignancies reported.',
    },
    {
      title: 'Wikipedia, "Exagamglogene autotemcel"',
      url: 'https://en.wikipedia.org/wiki/Exagamglogene_autotemcel',
      detail:
        'Autologous blood stem cells modified and reinfused after myeloablative conditioning, increasing fetal haemoglobin; 44 participants treated, 29 of 31 evaluable (93.5%) free of severe vaso-occlusive crises for at least 12 consecutive months within 24 months of follow-up; all engrafted with no graft failure or rejection; US list price $2.2 million; approvals UK November 2023, US December 2023 (sickle cell disease) and January 2024 (transfusion-dependent beta thalassaemia), EU February 2024.',
    },
  ],
}
