import { num } from '../answers'
import type { Topic } from '../types'

/**
 * Virtual cells: Arc's State and Stack.
 *
 * Local constants, all with sources in `sources`:
 * - State (Adduri et al., Cell 2026; bioRxiv 2025.06.26.661135): State Embedding 600M parameters, 16 layers,
 *   16 heads, hidden 2048, trained on 167 million cells from scBaseCount, CZ CELLxGENE and Tahoe-100M across
 *   14,420 files for 4 epochs; State Transition trained on over 100 million perturbed cells. Arc's announcement
 *   rounds these to "nearly 170 million" and "over 100 million across 70 cell lines".
 * - Training sets: Tahoe-100M (50 cancer cell lines, 1,138 conditions, 380 drugs), Parse-PBMC (90 cytokine
 *   perturbations, 12 donors, 18 cell types, about 10 million cells), Replogle-Nadig (2,024 genetic perturbations
 *   in four cell lines).
 * - Stack (Arc, 9 January 2026; bioRxiv 10.64898/2026.01.09.698608): 149 million cells pretraining from
 *   scBaseCount, 55 million post-training from CELLxGENE and Parse PBMC; Perturb Sapiens about 20,000 predicted
 *   cell-type/tissue/perturbation combinations.
 * - Virtual Cell Challenge 2025: H1 human embryonic stem cells, about 300,000 single-cell profiles, 300 CRISPRi
 *   perturbations, 10x Flex, >50,000 UMIs per cell, about 1,000 cells per perturbation; 5,000+ registrants from
 *   114 countries, 1,200+ teams submitting, 300+ final submissions.
 * - Independent comparisons: Ahlmann-Eltze, Huber & Anders, Nat Methods 22:1657-1661 (2025); Denvis,
 *   Research Square preprint (2026): State +26% over cell mean, linear +19%, GEARS +22%; VCBench, bioRxiv preprint
 *   (2026): on Norman, additive baseline PRR 0.890, mean baseline 0.579, State 0.402.
 * - The 31.1% detectable-phenotype figure is from the Perturb-seq topic (Replogle 2022).
 */
const DETECTABLE_FRACTION = 0.311
const CHALLENGE_PERTURBATIONS = 300
const CHALLENGE_CELLS_PER_PERTURBATION = 1000
const GENES_MEASURED = 20000
const PERTURB_SAPIENS_COMBINATIONS = 20000

export const virtualCell: Topic = {
  id: 'l8-virtual-cell',
  level: 8,
  unit: 'ai',
  title: "Virtual cells: Arc's State and Stack",
  summary:
    'Predict what a cell does when you perturb it, without doing the experiment. Arc trained State on 167 million observational and 100 million perturbed cells, and the honest finding across independent benchmarks is that predicting the average response is still very hard to beat.',
  prereqs: ['l8-perturb-seq', 'l8-dna-models'],
  minutes: 26,
  confidence: 'contested',
  why: `Imagine a model that ignores every question and always replies with the average cell. How could it earn an
impressive score? Understanding that puzzle gives you a way to judge claims about virtual cells.`,
  body: [
    {
      kind: 'text',
      md: `The goal has a precise form, and it helps to write it down before meeting any model.

You want a function. Give it a starting cell, described by how much of each of about 20,000 genes' messenger RNA it
holds, and a perturbation, say "knock down gene *X*". It returns the cell's expression profile afterwards.

$$(\\text{basal profile}, \\text{perturbation}) \\longrightarrow \\text{predicted profile}$$

The Perturb-seq topic supplied the training data for exactly this: millions of cells, each with a known perturbation and
a measured transcriptome. So the shape of the problem is clear and the data exists. What makes this topic worth a careful
read is that the obvious way to score such a model is wrong, and almost every public claim in the field has been stated
in the wrong way at least once.`,
    },
    {
      kind: 'media',
      id: 'hela-actin-microtubules-nih',
      caption:
        'This is what the models in this topic are standing in for: a real multiphoton fluorescence micrograph of HeLa cells, a human cell line grown in laboratories since 1951, with the cell\'s internal scaffolding stained red and cyan and the nuclei blue. The models never see anything like it. What they receive per cell is a list of about 20,000 counts, one per gene, and nothing about shape, position, protein levels or where in the cell anything is. Keep the picture in mind when a prediction is called a virtual cell.',
    },
    {
      kind: 'text',
      md: `## Start with the baselines, not the models

Before any model, write down what you could do with no model at all. There are four such baselines, and every honest
paper in this field reports against them.

| Baseline | What it predicts | Why it is strong |
|---|---|---|
| **No change** | The unperturbed control profile | Most perturbations change little |
| **Cell mean** (or **context mean**) | The average profile of cells in that context | Removes context differences for free |
| **Perturbation mean** | The average profile across all perturbed cells in training | Captures the generic stress response |
| **Additive** | For a double perturbation, the sum of the two single effects, minus the control | Genetic interactions are rare |
| **Linear / ridge** | A linear map from perturbation identity to expression change, lightly penalised for large coefficients (ridge regression) | Fits the dominant directions with few parameters |

Why is "no change" so hard to beat? Carry forward the number from the Perturb-seq topic: in the genome-scale screen,
only **31.1%** of knockdowns produced a statistically detectable change in the transcriptome. So for about two thirds of
perturbations, "nothing much happens" is the correct answer. A model that predicts nothing much is right most of the
time, and the error it accumulates is small.

The additive baseline is strong for the same kind of reason. In the one dataset where the genetic interactions were
counted carefully, 5,035 interactions were detected out of roughly 124,000 pairs tested at a 5% **false-discovery
rate**, meaning the procedure was tuned so that about 5% of the findings it reports are expected to be false: about
4% of the pairs tested. Interactions are the interesting part and they are rare, so adding two single effects is usually right.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A virtual-cell result is meaningless without the baseline it beat and the metric it beat it on. "90%
correlation with the measured profile" can be worse than predicting no change at all.`,
    },
    {
      kind: 'check',
      prompt: `A forecaster always predicts yesterday’s weather. It looks excellent in a place where the weather rarely
changes. What is the equivalent trap when scoring a virtual cell?`,
      explanation: `Predicting the starting profile can look impressive if most genes barely change. Compare the predicted
changes with the observed changes and ask how much the model gains over a simple prediction on the same
cases.`,
    },
    {
      kind: 'text',
      md: `## State: Arc's first virtual-cell model

Arc Institute released **State** in June 2025 and published it in *Cell* in 2026. It has two parts, which can be used
separately.

**State Embedding (SE).** A 600-million-parameter encoder-decoder, a network that compresses a profile into a vector
and reconstructs it from that vector, 16 transformer layers deep, trained on **167 million**
human cells drawn from Arc's scBaseCount collection, the CZ CELLxGENE atlas and Tahoe-100M, over 14,420 data files for
four passes. Its job is to turn a noisy expression profile into a compact vector in which cells of the same type sit near
one another, so that downstream work is less at the mercy of which laboratory produced the data.

**State Transition (ST).** Trained on **over 100 million** chemically or genetically perturbed cells. It is a
bidirectional transformer that attends over a *set* of cells at once rather than one cell at a time. That design choice
is the interesting one: a perturbation does not produce one response, it produces a distribution of responses across a
heterogeneous population, and attending over a set lets the model carry that spread without being told in advance what
shape the spread should have.

The perturbation training sets are worth naming, because the whole field trains on the same few:

| Dataset | What is in it |
|---|---|
| Tahoe-100M | 100 million cells, 50 cancer cell lines, 1,138 conditions built from 380 drugs |
| Parse-PBMC | About 10 million cells; 90 cytokine perturbations (a cytokine is a signalling protein cells use to instruct the immune system), 12 donors, 18 cell types. PBMC stands for peripheral blood mononuclear cells: the white blood cells separated out of a blood draw |
| Replogle-Nadig | 2,024 CRISPRi genetic perturbations across four cell lines |`,
    },
    {
      kind: 'text',
      md: `## What State reported, and what it reported against

The gains in Arc's paper are stated relative to the best previous method on each dataset, and they are large:
perturbation discrimination up **54%** on Tahoe-100M and **29%** on the immune-cell data; correlation of predicted with
measured expression *changes* up **63%** and **47%**; area under the precision-recall curve for picking the
**differentially expressed** genes, those whose level changed more than noise can explain, up **184%** over the next
best method on the genetic dataset.

Now read the same paper's own negative results, which is where the useful information is. On the genetic dataset, State
only **matched** the perturbation-mean baseline on some metrics. The plain linear model beat it on the overlap of
predicted and true differentially expressed genes by **20%**. The context-mean baseline beat it on predicted fold change
by **10%**. And the authors note that zero-shot gains were inconsistent on noisy datasets, so they excluded datasets
where even the baseline performed below a threshold.

Arc's announcement also claims State is, to the authors' knowledge, the first model to consistently beat simple linear
baselines, citing the independent benchmark described further down, which had found that nothing did. That is a claim
about a real gap, and it is self-reported.`,
    },
    {
      kind: 'text',
      md: `## Stack: prompting instead of retraining

Arc's second model, **Stack**, was announced on 9 January 2026 with a preprint. The idea is different enough to be worth
understanding on its own.

Stack is trained on **149 million** cells from scBaseCount, with a further **55 million** from CELLxGENE and Parse PBMC
afterwards. It treats the data as a two-dimensional table of cells by genes and passes information both within a cell,
relating its genes, and across cells, relating cells with similar patterns. Instead of modelling each of 20,000 genes
separately it learns **gene module tokens**, groups of genes that move together.

The capability Arc highlights is **in-context learning**: one set of cells acts as a *prompt* that defines the condition,
and the model predicts the response of a different set of cells. Their example is giving it drug-treated immune cells and
asking what epithelial cells (the sheet-forming cells that line surfaces) would do under the same drug, a task they say
was never explicitly trained. The language-model analogy is exact: no gradient update, no retraining, the demonstration
is just input.

From it Arc built **Perturb Sapiens**, an atlas of about **20,000** predicted combinations of cell type, tissue and
perturbation. A subset, epithelial responses to cytokines, was tested experimentally and the predictions were described
as capturing biologically meaningful, cell-type-specific effects.

Two caveats are load-bearing. Arc's announcement publishes **no metric values** for Stack, only the statement that it
consistently outperformed other foundation models, principal-component analysis (the standard way of summarising a
cell's 20,000 numbers by the few directions along which cells differ most) and scVI, a widely used statistical
model for single-cell data, on perturbation prediction, disease classification and integration. And the authors say plainly that the predictions are less accurate than real
experiments and should be a starting point when experiments are not feasible.`,
    },
    {
      kind: 'text',
      md: `## The Virtual Cell Challenge: an actual controlled test

This is the most informative thing in the topic, because the answers were held back and thousands of people tried.

**The 2025 task.** Arc generated a fresh Perturb-seq dataset in **H1 human embryonic stem cells**, a cell line grown from an
early human embryo, and a deliberate shift away from the cancer cell lines the field trains on, which Arc names as
K562, A375 and the lines in Tahoe-100M. About **300,000** single-cell profiles, **300** CRISPRi knockdown targets chosen to span strong to
subtle effects, more than 50,000 unique messenger-RNA molecules counted per cell. Entrants got some perturbations and had
to predict held-out ones. **Over 5,000** people registered from 114 countries, **over 1,200** teams submitted something
and **over 300** made a final submission.

**The three metrics.** Each measures a different thing, which is the point.

| Metric | Question it asks |
|---|---|
| Perturbation discrimination score (PDS) | Is each predicted profile closest to its own true profile rather than to some other perturbation's? |
| Differential expression score (DES) | Did you name the right genes as going up and down? |
| Mean absolute error (MAE) | How far off is the predicted level of each gene, averaged over the transcriptome? |

**The result.** Arc's own wrap-up states that perturbation prediction models are **not yet consistently outperforming
naive baselines across all metrics**. Almost every entry did *worse* than baseline on MAE, which effectively removed MAE
from competition, and Arc's note on why is the sentence to remember: MAE may be very difficult to lower beyond simply
predicting the average cell state. The winning team, BioMap's xTrimoSCPerturb, reported that purely AI-based approaches
did not consistently beat statistical baselines on DES and MAE; the approaches that won combined deep learning with
classical statistical features.

One entry makes the point even more sharply. A team from Turbine, calling itself Mean Predictors, used a simple
regression model, led the leaderboard for a while and finished **15th** overall, and also scored well on the generalist
ranking. Their accounting of the challenge's effective size is the part to keep: about **150** training points, 50 more
for the leaderboard and 100 for the final evaluation, **300** effective data points in all, in a space of 20,000
genes. Most of their predictive power, they say, came from feeding in other people's published Perturb-seq datasets as
extra input features.`,
      },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Over 300 final submissions, and no model consistently beat naive baselines on all three metrics. A simple
regression model finished 15th.** That is the honest state of perturbation prediction at the end of 2025.`,
    },
    {
      kind: 'text',
      md: `## Three independent evaluations, which do not agree

None of these was run by a group with a model to sell, which is what makes them worth more than their page count. Only
the first is peer reviewed.

**Ahlmann-Eltze, Huber and Anders**, *Nature Methods* 2025. They compared five single-cell **foundation models**
(scGPT, scFoundation, scBERT, Geneformer and UCE: large models pretrained on millions of unlabelled cells and then
adapted, exactly as the language models of the previous topics were), plus two purpose-built perturbation predictors,
GEARS, which puts the genes on a graph of known relationships so that an unseen perturbation can borrow from its
neighbours, and CPA, which learns a separate vector for each perturbation and adds it to the cell, against the simple
baselines on four public datasets, with 62 held-out double perturbations in the main test.
Conclusion, in their words: none outperformed the baselines. Three findings underneath it matter more than the headline.
Several models' predictions barely varied from one perturbation to the next. Pretraining on a large single-cell atlas
gave only a small benefit over random embeddings, while pretraining on perturbation data helped. And they suggest the
comparisons in the original model papers may have been easy ones, giving a concrete example where a competitor's "linear
baseline" collapsed to predicting no change on unseen perturbations and so was easy to beat.

**Denvis**, a 2026 preprint, not peer reviewed. Eleven methods, five families, nine datasets, with splits,
preprocessing and metrics held fixed. On unseen single-gene perturbations, measured as improvement over a cell-mean
baseline:

| Method | Improvement over cell mean |
|---|---|
| State | 26% |
| GEARS | 22% |
| Linear baseline | 19% |

Read those three rows carefully. State beats the linear baseline, so on this test the deep model is doing something.
But the margin over the best simple method is about six percent, not 26%. Several foundation-model predictors scored
*below* the linear baseline. The same preprint reports an all-genes Pearson correlation that is **maximised by a model
predicting no change**, which disqualifies that metric entirely, and it finds reproducible gains for deep models in
three specific places: non-additive combinations of perturbations, transfer to unseen cell types, and representation
tasks such as annotating and integrating datasets, where learned embeddings clearly beat linear ones. Its summary is
that the field has built a useful virtual microscope rather than a virtual simulator.

**VCBench**, also a 2026 preprint, also not peer reviewed, and from a single company. It re-ran five foundation models
on fixed splits. One of its datasets is Norman, a screen of CRISPR *activation* in a leukaemia cell line: activation is
the mirror image of the knockdown the Perturb-seq topic described, the same guide-RNA targeting wired to turn a gene up
instead of down.

Its metric is the average per-perturbation correlation between predicted and measured changes. On that dataset it
reports the additive baseline at **0.890**, ahead of every model tested; the mean baseline at **0.579**; and State at
**0.402**, *below* the mean baseline. Its summary is that simple baselines match or exceed the best foundation model on
four of the five dimensions it scores.

Hold the last two side by side rather than picking one. Different datasets, different splits, different metrics: one
finds State about six percent ahead of a linear baseline, the other finds it behind a mean baseline. The State figure
is also VCBench's own fine-tuning of the model rather than Arc's, and VCBench reports that an earlier configuration of
its own gave State a flattering 0.949 until a pre-submission audit found a train-test leak in it. That is a point in
the authors' favour and a warning about how easily these numbers move.

So state the conclusion narrowly. As of late 2026 no independent evaluation has established a reproducible advantage
for a deep virtual-cell model over a well-tuned simple baseline on single-gene perturbation response, and the two that
tried disagree about the sign. What is *not* in dispute is where the deep models do win: representation, transfer to
unseen cell types, and non-additive combinations.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The arithmetic of lift. If a model is 26% better than the cell-mean baseline and a ridge regression is 19%
better than the same baseline, the model's advantage over the regression is $1.26/1.19 - 1 = 5.9\\%$, not 7 percentage
points and certainly not 26%. Press releases quote the first number and leave out the second.`,
    },
    {
      kind: 'text',
      md: `## The 2026 challenge, and why the rules changed

Arc's 2026 round, announced in August 2026, changed the task in two ways that follow directly from the problems above.

It is **zero-shot**: there is no challenge-specific training set, and models must predict CRISPRi responses in cell lines
they have never seen perturbed. The inputs per cell line are the profiles of cells carrying non-targeting guides, which
define the basal state, and the identity of the genes to knock down. Arc ran Perturb-seq across **six** cell lines from
different tissues, three for the live leaderboard and three held back for final scoring.

And the score is now an aggregate of **six** metrics rather than a narrow function, because, as Arc puts it, in 2025 no
single metric captured model quality and a narrow scoring function invited optimising against the metric rather than the
biology. That is the second lesson of the topic, and it generalises: when a benchmark becomes a prize, it stops being a
measurement.

The results are not in. The test set was released on 22 October 2026 and final submissions closed on 5 November, with
winners expected in mid-to-late November; as of 12 December 2026 Arc had published no winners, scores or leaderboard
for the 2026 round. When they appear, the question to take to them is the one the 2025 round answered honestly: on how
many of the six metrics did the best entry beat the naive baselines.`,
    },
    {
      kind: 'text',
      md: `## What a virtual cell is not, yet

- **It is messenger RNA only.** The Perturb-seq caution applies in full: protein level, activity, localisation and
  metabolism are invisible, and a gene can matter enormously without changing mRNA.
- **It is cell lines.** H1 stem cells were a deliberate stretch, and they are still a line in a dish, not a tissue.
- **It is knockdown, not knockout.** CRISPRi leaves residual message, so the measured response is partial by construction
  and the model learns the partial version.
- **Its training data is narrow where it counts.** Most perturbation data is a few dozen cell lines and a few thousand
  perturbations; the space is 20,000 genes by tens of thousands of drugs by hundreds of cell types.
- **Representation works better than simulation.** The one place deep models clearly win is describing cells, not
  predicting what they will do.

The next topic moves from models of cells to systems that are supposed to do the research: hypothesis generation,
literature work, protocol design and analysis. The habit built here, find the baseline before reading the claim, is the
only equipment that topic needs.`,
    },
  ],
  worked: {
    problem: `An independent benchmark reports that a deep virtual-cell model improves on a cell-mean baseline by 26%,
while a ridge-regularised linear model improves on the same baseline by 19%. A press release quotes the 26%.
(a) By what percentage does the deep model beat the linear model? (b) The same benchmark reports that an all-genes
Pearson correlation is maximised by a model that predicts no change at all. What does that tell you about using that
correlation to rank models?`,
    steps: [
      '(a) Both numbers are improvements over the same reference, so take their ratio.',
      'Deep model: $1 + 0.26 = 1.26$ times baseline performance. Linear: $1.19$.',
      'Ratio: $1.26 / 1.19 = 1.0588$.',
      'So the advantage over the linear model is $5.9\\%$.',
      '(b) A metric whose maximum is achieved by the trivial predictor cannot order non-trivial predictors by quality.',
    ],
    answer: `About **5.9%**, not 26%. The 26% measures the distance from the weakest sensible reference, and the useful
question is always the distance from the strongest one. On (b): if predicting no change wins a metric, that metric is
measuring how little a model moves, not how well it predicts. This is why the Virtual Cell Challenge scores three
quantities and now six, and why its 2025 wrap-up had to report that almost every entry lost to baseline on one of them.`,
  },
  problems: [
    {
      id: 'baseline-lift',
      make(rng) {
        const model = rng.pick([26, 29, 54, 63])
        const baseline = rng.pick([19, 22])
        const advantage = ((1 + model / 100) / (1 + baseline / 100) - 1) * 100
        return {
          kind: 'numeric',
          prompt: `A virtual-cell model improves on a cell-mean baseline by ${model}%. A ridge-regularised linear model improves on the
same baseline by ${baseline}%. By what percentage does the model beat the linear model?`,
          answer: advantage,
          unit: '%',
          tolerance: 0.03,
          hint: 'Both are measured against the same reference, so compare their ratios, not their difference.',
          solution: `The model reaches ${num(1 + model / 100)} times baseline performance and the linear model ${num(1 + baseline / 100)} times.
Ratio: ${num((1 + model / 100) / (1 + baseline / 100), 4)}, i.e. an advantage of ${num(advantage)}%. The headline number measures
the distance from the weakest reference; the useful number is the distance from the strongest one.`,
        }
      },
    },
    {
      id: 'challenge-dataset-size',
      make(rng) {
        const perturbations = rng.pick([CHALLENGE_PERTURBATIONS, 150, 500])
        const cells = rng.pick([CHALLENGE_CELLS_PER_PERTURBATION, 500, 2000])
        const total = perturbations * cells
        return {
          kind: 'numeric',
          prompt: `A perturbation-prediction benchmark profiles ${perturbations} CRISPRi knockdown targets with about ${cells.toLocaleString('en-US')} cells each.
How many single-cell profiles is that in total?`,
          answer: total,
          unit: 'cells',
          tolerance: 0.02,
          solution: `${perturbations} × ${cells.toLocaleString('en-US')} = ${total.toLocaleString('en-US')} cells. The 2025 Virtual Cell Challenge dataset was
300 perturbations at about 1,000 cells each, roughly 300,000 profiles: a large experiment that is still a very small
training set, because the unit of training signal is the perturbation, not the cell.`,
        }
      },
    },
    {
      id: 'genes-per-training-point',
      make(rng) {
        const points = rng.pick([150, 300, 1138, 2024])
        const ratio = GENES_MEASURED / points
        return {
          kind: 'numeric',
          prompt: `A model must predict the level of ${GENES_MEASURED.toLocaleString('en-US')} genes for each perturbation, and it has ${points.toLocaleString('en-US')} distinct
perturbations to learn from. How many gene values must it get right per training example?`,
          answer: ratio,
          unit: 'gene values per training example',
          tolerance: 0.03,
          solution: `${GENES_MEASURED.toLocaleString('en-US')} ÷ ${points.toLocaleString('en-US')} = ${num(ratio)} gene values per example. The fewer
distinct perturbations, the more badly underdetermined the problem, and that is the regime where a well-chosen simple
model is hard to beat. It is also why the number of distinct perturbations matters far more than the number of cells:
adding cells to a perturbation you already have sharpens its mean, it does not teach the model a new response.`,
        }
      },
    },
    {
      id: 'no-change-right',
      make(rng) {
        const detectable = rng.pick([DETECTABLE_FRACTION, 0.2, 0.45])
        const percent = (1 - detectable) * 100
        return {
          kind: 'numeric',
          prompt: `In a genome-scale screen, ${(detectable * 100).toFixed(1)}% of knockdowns produced a detectable change in the transcriptome. For what
percentage of perturbations is "nothing much changes" the qualitatively correct prediction?`,
          answer: percent,
          unit: '%',
          tolerance: 0.02,
          solution: `1 − ${detectable} = ${num(1 - detectable)}, i.e. ${num(percent)}%. This is the arithmetic behind the whole
baseline problem: a predictor that outputs the control profile is qualitatively right most of the time and accumulates
little error, so any model must be scored against it rather than against zero.`,
        }
      },
    },
    {
      id: 'interaction-rate',
      make(rng) {
        const found = rng.pick([5035, 2000, 8000])
        const possible = rng.pick([124000, 62000])
        const percent = (found / possible) * 100
        return {
          kind: 'numeric',
          prompt: `A double-perturbation dataset is tested for genetic interactions: ${found.toLocaleString('en-US')} are detected out of
${possible.toLocaleString('en-US')} gene-pair-by-gene tests at a 5% false-discovery rate. What percentage of the tests found an interaction?`,
          answer: percent,
          unit: '%',
          tolerance: 0.03,
          solution: `${found.toLocaleString('en-US')} ÷ ${possible.toLocaleString('en-US')} = ${num(found / possible)}, i.e. ${num(percent)}%. Interactions are
rare, which is why the additive baseline (the sum of the two single effects, minus the control) is so hard to beat, and
why beating it is the only interesting result on double perturbations.`,
        }
      },
    },
    {
      id: 'cost-of-measuring-instead',
      make(rng) {
        const centsPerCell = rng.pick([1, 5, 20])
        const cellsPer = rng.pick([500, CHALLENGE_CELLS_PER_PERTURBATION])
        const cost = (PERTURB_SAPIENS_COMBINATIONS * cellsPer * centsPerCell) / 100
        return {
          kind: 'numeric',
          prompt: `A model publishes predictions for ${PERTURB_SAPIENS_COMBINATIONS.toLocaleString('en-US')} combinations of cell type, tissue and perturbation.
Measuring one combination properly needs ${cellsPer.toLocaleString('en-US')} cells, and single-cell processing and sequencing costs ${centsPerCell} cents per cell.
What would it cost, in dollars, to measure them all?`,
          answer: cost,
          unit: 'dollars',
          tolerance: 0.02,
          solution: `${PERTURB_SAPIENS_COMBINATIONS.toLocaleString('en-US')} × ${cellsPer.toLocaleString('en-US')} × ${centsPerCell / 100} dollars
= ${cost.toLocaleString('en-US')} dollars. This is the real argument for a virtual cell: not that predictions are as good as
measurements, which their authors deny, but that the measurement is not going to be made.`,
        }
      },
    },
    {
      id: 'which-baseline-for-doubles',
      make() {
        return {
          kind: 'choice',
          prompt:
            'You are benchmarking a model that predicts the effect of knocking down two genes at once. Which baseline must it beat for the result to mean anything?',
          options: [
            'The additive baseline: the effect of gene A plus the effect of gene B, minus the control, since real genetic interactions are rare.',
            'A random profile drawn from the training distribution, since that is the least informed possible prediction.',
            'The unperturbed control profile, since that is what the cell looked like before.',
            'Another deep learning model, since simple baselines are not competitive on double perturbations.',
          ],
          correct: 0,
          solution:
            'Interactions were found in only about 4% of tested gene pairs, so adding the two single effects is usually right and is the baseline to beat. A random profile and the control profile are both weaker references, and comparing only against other deep models is how a whole field can drift above a baseline none of it beats.',
        }
      },
    },
    {
      id: 'pearson-trap',
      make() {
        return {
          kind: 'choice',
          prompt:
            'An independent benchmark finds that an all-genes Pearson correlation between predicted and measured expression is maximised by a model that predicts no change at all. What follows?',
          options: [
            'That correlation cannot be used to rank models, because its maximum is reached by the trivial predictor; metrics that focus on differentially expressed genes or on discriminating perturbations are needed instead.',
            'Pearson correlation is being computed incorrectly and should be replaced by Spearman correlation.',
            'It shows that the perturbations in the dataset had no real effect and the dataset should be discarded.',
            'It means every model in the comparison is overfitted to its training perturbations.',
          ],
          correct: 0,
          solution:
            'Most genes barely move, so a prediction of "no change" tracks the measured profile almost perfectly across all genes, and the metric rewards that. The signal lives in the few hundred genes that do move, which is why differential-expression and discrimination scores exist. The dataset is fine; the metric is the problem.',
        }
      },
    },
    {
      id: 'in-context-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'What does it mean that Stack can do in-context learning on cells?',
          options: [
            'A set of cells supplied at inference time acts as a prompt defining the condition, and the model predicts the response of a different set of cells without any retraining or weight update.',
            'The model is fine-tuned on each new dataset before it is used, which is why it generalises to new cell types.',
            'It reads the surrounding genomic context of each gene to decide how that gene will respond.',
            'It learns from the experimenter\'s written description of the experiment rather than from expression data.',
          ],
          correct: 0,
          solution:
            'In-context learning here is the language-model sense: the demonstration is input, not training. Arc\'s example is prompting with drug-treated immune cells and asking for the epithelial response. No gradients are computed. Option two describes the ordinary fine-tuning it is being contrasted with.',
        }
      },
    },
    {
      id: 'challenge-design-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of a held-out perturbation-prediction challenge in order.',
          items: [
            'Run Perturb-seq in a cell line the published models were not trained on, and keep the measured profiles private',
            'Release the basal profiles and the list of genes to be knocked down, with some perturbations as training examples',
            'Take submissions of predicted post-perturbation profiles',
            'Score each submission on several metrics against the withheld measurements, alongside naive baselines',
            'Report where the entries beat the baselines and where they did not',
          ],
          solution:
            'The private ground truth has to exist before anything is released, and the baselines have to be scored on the same held-out data as the entries, otherwise the leaderboard measures nothing. Arc\'s 2026 round removed the challenge-specific training examples entirely and made the task zero-shot.',
        }
      },
    },
    {
      id: 'read-a-virtual-cell-claim',
      make() {
        return {
          kind: 'explain',
          prompt: `A company announces a virtual-cell model and reports "a 50% improvement over the previous state of the
art in predicting cellular responses". What do you ask before concluding anything, and what would change your mind in
either direction?`,
          modelAnswer: `Ask five things. **Which metric:** discrimination, differential expression and mean absolute error
behave so differently that models improve on one while losing to baseline on another; the 2025 Virtual Cell Challenge
found almost every entry worse than baseline on error. **Which baseline:** "previous state of the art" is usually another
deep model, so ask for the comparison against cell mean, perturbation mean, additive and a ridge regression, and then
convert the two improvements into a ratio, since 26% over baseline against 19% over baseline is a 6% advantage. **Which
split:** held-out perturbations in a seen cell line is a far easier task than an unseen cell line, which is why the 2026
challenge went zero-shot. **Who measured it:** every headline figure for State and Stack is self-reported, and
the two independent evaluations are both less flattering and disagree with each other about whether State beats a
simple baseline at all. **How many distinct perturbations:** the training
signal is perturbations, not cells, and a few hundred perturbations in a 20,000-gene space is badly underdetermined.
What would raise my confidence: gains on a zero-shot split in an unseen cell line, reported on several metrics against
simple baselines by someone with nothing to sell, plus wet-lab confirmation of a prediction nobody had made before. What
would lower it: a single metric, a deep-model-only comparison, or an improvement quoted against the weakest reference.`,
          rubric: [
            'Asks which metric, knowing that models can win on one and lose to baseline on another',
            'Asks which baseline, and converts improvements over a common reference into a ratio',
            'Distinguishes held-out perturbations from an unseen cell line (zero-shot) split',
            'Notes that the headline figures are self-reported and asks for independent evaluation',
          ],
          solution: `The discipline is the same as in the previous topic, with one addition: here the trivial predictor is
unusually strong, so the baseline question is not a formality but the whole substance of the result. Deep models do have
reproducible wins, on non-additive combinations, on transfer to unseen cell types and on representing cells, and those
are worth more than any headline percentage.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Adduri, Gautam, Bevilacqua et al., "Predicting cellular responses to perturbation across diverse contexts with State", Cell 189:5914-5931.e20 (online 31 August 2026); bioRxiv 2025.06.26.661135',
      url: 'https://www.biorxiv.org/content/10.1101/2025.06.26.661135v1.full',
      detail:
        'Published as Cell 189(19):5914-5931.e20, DOI 10.1016/j.cell.2026.07.052, PMID 42673963, online 31 August 2026 (record confirmed via Europe PMC, 12 December 2026); the figures below are from the bioRxiv preprint text, which is what was readable. State Embedding: 600M-parameter encoder-decoder, 16 transformer layers, 16 attention heads, hidden dimension 2048, trained on 167 million human cells from scBaseCount, CZ CELLxGENE and Tahoe-100M across 14,420 AnnData files for 4 epochs, Tahoe cell lines held out. State Transition: over 100 million chemically or genetically perturbed cells; bidirectional transformer attending over sets of cells. Training sets: Tahoe-100M (50 cancer cell lines, 1,138 conditions, 380 drugs), Parse-PBMC (90 cytokine perturbations, 12 donors, 18 cell types, about 10 million cells), Replogle-Nadig (2,024 genetic perturbations, four cell lines). Reported gains: perturbation discrimination +54% (Tahoe) and +29% (PBMC); Pearson of expression changes +63% and +47%; effect-size Spearman +70%, +53%, +22%; differential-expression AUPRC +184% over next best on the genetic dataset; zero-shot SE gains over 17% on Parse-PBMC and Replogle-Nadig. Reported failures: on the genetic dataset State only matched the perturbation mean on some metrics, the linear model beat it on DE overlap by 20% and the context mean beat it on fold change by 10%; zero-shot gains inconsistent on noisy datasets, which were excluded below a baseline threshold; not tested on entirely held-out datasets with no seen cell contexts. Baselines named: context mean, perturbation mean, linear, scVI, CPA, scGPT.',
    },
    {
      title: 'Arc Institute, "Arc Institute\'s first virtual cell model: State" (23 June 2025)',
      url: 'https://arcinstitute.org/news/virtual-cell-model-state',
      detail:
        'Observational data from nearly 170 million cells; perturbational data from over 100 million cells across 70 cell lines; State Embedding and State Transition modules as described; self-reported about 50% improvement in distinguishing perturbation effects and about twice the accuracy in identifying true differentially expressed genes versus existing models on Tahoe-100M; the authors state that to the best of their knowledge State is the first model to consistently beat simple linear baselines, citing bioRxiv 2024.09.16.613342; noncommercial use only; no independent verification of the benchmark numbers on the page.',
    },
    {
      title: 'Arc Institute, "Stack: simulating cellular conditions via prompt engineering, without the need for fine-tuning" (9 January 2026)',
      url: 'https://arcinstitute.org/news/foundation-model-stack',
      detail:
        'Pretraining on 149 million cells from scBaseCount; post-training on 55 million cells from CellxGene and Parse PBMC; tabular transformer over a cells-by-genes table with trainable gene module tokens; in-context learning where one set of cells prompts prediction for another (drug-treated immune cells to epithelial response, a task not explicitly trained); evaluated with cell-eval on perturbation prediction, disease classification and cell-type integration against other foundation models, scVI and PCA, with no metric values given; Perturb Sapiens atlas of about 20,000 predicted cell-type/tissue/perturbation combinations, with a subset of epithelial cytokine responses tested experimentally; authors state predictions are less accurate than real experiments; no model size published; preprint DOI 10.64898/2026.01.09.698608; State 2 in development.',
    },
    {
      title: 'Arc Institute, "Virtual Cell Challenge 2025 wrap-up: winners and reflections"',
      url: 'https://arcinstitute.org/news/virtual-cell-challenge-2025-wrap-up',
      detail:
        'H1 human embryonic stem cells, about 300,000 single-cell profiles, 300 CRISPRi perturbations spanning strong to subtle effects, 10x Genomics Flex chemistry, more than 50,000 UMIs per cell, about 1,000 cells per perturbation; H1 a distribution shift from K562, A375 and Tahoe-100M lines. Over 5,000 registrants from 114 countries, over 1,200 teams submitting, over 300 final submissions. Metrics: perturbation discrimination score (L1-based nearest-prediction test), differential expression score, mean absolute error. Winners: BM_xTVC (BioMap, xTrimoSCPerturb) $100,000; XLearning Lab $50,000; Outlier (TransPert) $25,000; Altos Labs (go-with-the-flow) Generalist Prize $100,000 on highest average rank across seven metrics. Arc states that perturbation prediction models are not yet consistently outperforming naive baselines across all metrics; almost all models performed worse than baseline on MAE, which may be very difficult to lower beyond predicting the average cell state; BM_xTVC reported that purely AI-based approaches did not consistently outperform statistical baselines on DES and MAE; winning approaches combined deep learning with classical statistical features. Winners\' numeric scores and the exact aggregate formula are not published on the page.',
    },
    {
      title: 'Arc Institute, "The 2026 Virtual Cell Challenge: predicting perturbation responses in cell contexts a model has never seen" (20 August 2026)',
      url: 'https://arcinstitute.org/news/virtual-cell-challenge-2026',
      detail:
        'Zero-shot task with no challenge-specific training set; inputs are non-targeting-guide expression profiles defining the basal state plus the knockdown target gene identifiers; Perturb-seq across six cell lines from different tissues (CRISPRi, 10x Flex, Ultima UG100), three for validation and the live leaderboard and three held back for final testing; final ranking on an aggregate of six metrics scored with a new version of cell-eval built with NVIDIA, because in 2025 no single metric captured model quality and a narrow scoring function invited optimising against the metric; prizes $100,000 / $50,000 / $25,000; test set released 22 October 2026, final submissions 5 November 2026. The number of perturbations profiled is not stated.',
    },
    {
      title: 'Ahlmann-Eltze, Huber & Anders (2025), "Deep-learning-based gene perturbation effect prediction does not yet outperform simple linear baselines", Nature Methods 22:1657-1661',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12328236/',
      detail:
        'DOI 10.1038/s41592-025-02772-6, PMID 40759747. Compared scGPT, scFoundation, scBERT, Geneformer and UCE (the last three with a linear decoder), plus GEARS and CPA, against baselines; none outperformed the baselines. Datasets: Norman (K562 CRISPR activation, 100 single and 124 paired perturbations, 62 held-out doubles), Replogle K562 and RPE1, Adamson K562; restricted common test sets of 73, 398 and 629 perturbations. Baselines: "no change" and "additive" for doubles, "mean" and a ridge-regularised linear model (lambda 0.1, K = 10) for singles. Error measured as L2 distance over the 1,000 most highly expressed genes; all models substantially worse than the additive baseline. Interaction analysis: 5,035 genetic interactions detected out of potentially 124,000 at 5% FDR; 2.3% buffering, 0.6% synergistic. Several models\' predictions barely varied across perturbations; pretraining on the single-cell atlas gave only a small benefit over random embeddings while pretraining on perturbation data performed best; the authors suggest original papers\' comparisons may have been easy, e.g. scGPT\'s linear baseline reverting to no change on unseen perturbations. Limitation: four datasets, all cancer cell lines.',
    },
    {
      title: 'Denvis (2026), "An empirical comparison of virtual cell models: perturbation prediction, representation, and the baseline gap", Research Square preprint 10.21203/rs.3.rs-10434123/v1',
      url: 'https://sciety.org/articles/activity/10.21203/rs.3.rs-10434123/v1',
      detail:
        'Preprint, not peer reviewed, dated 22 July 2026. Eleven methods from five families (GEARS, CPA, chemCPA, scGen; Geneformer, scGPT, scFoundation, UCE embeddings; State), six task families, nine public datasets, with splits, preprocessing and metrics held fixed. On unseen single-gene perturbations no method clearly beats a well-tuned additive/linear baseline: State improves over a cell-mean baseline by 26%, versus 19% for the linear baseline and 22% for GEARS, and several foundation-model predictors score below the linear baseline. An all-genes Pearson correlation is maximised by a model predicting no change. Reproducible deep-model gains on combinatorial non-additive perturbations, transfer to unseen cell types, and representation tasks such as annotation and integration. The authors conclude the field is closer to a virtual microscope than a virtual simulator.',
    },
    {
      title:
        'Weidener, Brkić, Jovanović, Ulgac & Meduri (2026), "VCBench: a multi-dimensional benchmark for single-cell foundation models", bioRxiv 10.64898/2026.06.18.733146',
      url: 'https://www.biorxiv.org/content/10.64898/2026.06.18.733146v1.full.pdf',
      detail:
        'Preprint, posted 2026 (DOI dated 18 June 2026), no peer-review status stated; the only affiliation listed is Applied Scientific Intelligence, Inc. Evaluates Geneformer V2-316M, scGPT, UCE, TranscriptFormer and Arc State across five dimensions against baselines including the Ahlmann-Eltze additive baseline, a mean-prediction baseline, PCA+kNN, PCA+DPT, PCA+ridge and no-change. Metric PRR (Perturbation Response Recovery), the mean per-perturbation Pearson correlation between predicted and observed log-fold-change vectors relative to control, bounded -1 to 1. On the Norman CRISPRa (K562) GEARS test split: "On the additive-evaluable subset, the additive baseline achieved PRR 0.890, exceeding the best foundation model" (71-perturbation subset); Geneformer 0.627, mean baseline 0.579, scGPT 0.545, TranscriptFormer -0.165; "Arc State, retrained under the correct GEARS split, produced PRR 0.402, falling below the mean baseline (0.579)", reported on the full 107-perturbation set. The authors fine-tuned State themselves and report that an earlier configuration of their own "produced an inflated PRR of 0.949 via a train-test leak" found "during pre-submission audit". Conclusion: "simple baselines match or exceed the best foundation model on four of five dimensions"; foundation models add value mainly on novel perturbations the additive baseline cannot handle. Read 12 December 2026.',
    },
    {
      title: 'Turbine, "How did we get a regression model to the top of the Virtual Cell Challenge"',
      url: 'https://turbine.ai/?p=2537',
      detail:
        'Team "Mean Predictors" used a simple regression model with no pretraining, led the Virtual Cell Challenge leaderboard for a period and finished 15th overall, also scoring well on Arc\'s generalist criteria; predicted pseudobulk (cluster-level) rather than single-cell behaviour; quotes "150 training points", "50 for the leaderboard" and "100 for the final evaluation", "which means 300 effective data points", against a 20,000-gene space, and estimates Tahoe-100M at about 55,000 effective points (50 cell lines multiplexed with about 1,100 perturbations, so these are perturbation-by-cell-line combinations, not distinct perturbations); page read 12 December 2026; external Perturb-seq datasets (Replogle, Nadig) added as input features contributed most of the predictive power; reports an artefact in the AUPRC metric generous to pseudobulk predictions.',
    },
    {
      title: 'Vevo Therapeutics press release, "Vevo Therapeutics to open source milestone Tahoe-100M dataset" (13 January 2025)',
      url: 'https://prnewswire.com/news-releases/vevo-therapeutics-to-open-source-milestone-tahoe-100m-dataset-302348631.html',
      detail:
        '100 million single-cell transcriptomes, 1,200 drug treatments across 50 tumour models, about 60,000 experiments, generated on Vevo\'s Mosaic platform; to be open sourced, with no licence named. The State paper\'s own description of the same dataset is 50 cancer cell lines, 1,138 conditions and 380 drugs.',
    },
    {
      title: 'Replogle et al. (2022), "Mapping information-rich genotype-phenotype landscapes with genome-scale Perturb-seq", Cell 185:2559',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9380471/',
      detail:
        'Source of the 31.1% figure carried forward from the Perturb-seq topic: 2,987 of 9,608 perturbations produced a statistically significant transcriptome change, against 11 of 585 non-targeting controls (1.9%); more than 2.5 million cells at a median of over 100 cells per perturbation.',
    },
  ],
}
