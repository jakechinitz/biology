import { num } from '../answers'
import type { Topic } from '../types'

/**
 * Genome language models: Evo 2 and AlphaGenome.
 *
 * Local constants, all with sources in `sources`:
 * - Evo 2 (Nature, 4 March 2026; bioRxiv 2025.02.18.638918): 7B and 40B parameter models, trained on 2.4T and 9.3T
 *   tokens from OpenGenome2 (about 8.8 trillion nucleotides; Arc's announcement says over 9.3 trillion nucleotides
 *   from over 128,000 whole genomes plus metagenomic data). Pretraining context 8,192 tokens, midtraining to 1M.
 *   BRCA1 supervised ridge regression on Evo 2 embeddings: published Nature figures AUROC 0.95 / AUPRC 0.88 on a
 *   789-variant test split; the preprint reported 0.95 / 0.86 (all SNVs) and 0.94 / 0.84 (coding SNVs).
 *   BRCA1 labels: 823 loss-of-function, 3,070 functional-or-intermediate SNVs. BRCA2: 1,156 and 5,681.
 *   ClinVar coding SNVs: 40B ranked fourth, 7B fifth, behind AlphaMissense, ESM-1b and GPN-MSA.
 * - AlphaGenome (Nature 649:1206-1218, online 28 January 2026): 1 Mb (2^20 nt) input, 5,930 human and 1,128 mouse
 *   tracks, single-base-pair resolution, 25 of 26 variant-effect evaluations matched or exceeded.
 * - Evo-designed phages (King & Hie, Arc, 17 September 2025): PhiX174 template 5,386 nt / 11 genes, 285 designs
 *   tested, 16 functional, 67-392 novel mutations each.
 * - Human genome: about 3.1 billion bp; a typical genome differs from the reference at 4.1-5.0 million sites, of
 *   which 10,000-12,000 alter a peptide sequence (1000 Genomes Project, 2015).
 */
const GENOME_BP = 3.1e9
const BRCA1_LOF = 823
const BRCA1_OTHER = 3070
const PHAGE_TESTED = 285
const PHAGE_FUNCTIONAL = 16

export const dnaModels: Topic = {
  id: 'l8-dna-models',
  level: 8,
  unit: 'ai',
  title: 'Genome language models: Evo 2 and AlphaGenome',
  summary:
    'Two ways to read DNA with a model: Evo 2 learns to predict the next nucleotide across 9 trillion of them, AlphaGenome is trained on measured molecular activity across 1 Mb windows. What each one measured, and where a simpler method still wins.',
  prereqs: ['l8-protein-language-models'],
  minutes: 24,
  confidence: 'mainstream',
  why: `Two people can make identical copies of a protein yet make different amounts of it. How could a change
outside the protein’s instructions matter? Follow what each model predicts and what evidence would count
as a correct prediction.`,
  body: [
    {
      kind: 'text',
      md: `Start with a number that frames the whole topic.

A human genome is about 3.1 billion base pairs. Yours differs from the reference genome at **4.1 to 5.0 million
sites**. Of those, **10,000 to 12,000** change the amino-acid sequence of a protein. That is roughly a quarter of one
percent.

So a model that scores amino-acid substitutions, which is what the protein language models of the previous topic do,
has an opinion about 0.25% of your variation and nothing to say about the rest.

The rest sits in DNA that does not specify a protein but controls one. **Promoters** are the stretches where
transcription starts; **enhancers** are stretches that can raise a gene's output from a distance; **introns** are the
pieces cut out of a message before it is translated, and **splice sites** are where the cuts are made; **untranslated
regions** are the ends of a message that are read but not translated. And a great deal of the genome has no annotation
at all.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**About 4.5 million variants per human genome; about 11,000 of them change a protein.** The interpretation
problem is overwhelmingly a problem about non-protein-coding DNA.`,
    },
    {
      kind: 'text',
      md: `## Two ways to build a model of DNA

**Self-supervised: learn the sequence itself.** Train on genomes with one job, predict the next nucleotide. No labels,
no experiments, just sequence. The model ends up assigning a probability to every possible sequence, and that
probability is a statement about how evolutionarily plausible the sequence looks. This is **Evo 2** from the Arc
Institute.

**Supervised: learn what the sequence does.** Take experiments that measured molecular activity along the genome, how
much RNA is made at each position, which positions are accessible to proteins, where splicing happens, and train a
model to predict those measurements from sequence alone. This is **AlphaGenome** from Google DeepMind.

The difference matters for what each one can tell you. A likelihood says "this sequence looks unusual for a genome". A
predicted activity track says "this change should raise expression of this gene in this tissue". The first is cheap to
train on anything that has been sequenced; the second is limited to the cell types somebody has measured.`,
    },
    {
      kind: 'text',
      md: `## Evo 2: what went in

Evo 2 was published in *Nature* on 4 March 2026, a year after it appeared as a preprint (a paper posted publicly
before peer review). Two sizes were released, with **7 billion** and **40 billion** parameters. A parameter is one adjustable number
inside the model, and a **token** is one unit of what the model reads, here a single nucleotide.

The training corpus, called OpenGenome2, holds about **8.8 trillion nucleotides**; Arc's own announcement describes the
training set as **over 9.3 trillion nucleotides from more than 128,000 whole genomes** plus metagenomic data, which is
sequence collected straight from environmental samples without culturing the organisms. The 40-billion-parameter model
was trained on **9.3 trillion tokens**, one token per nucleotide, so roughly 230 tokens for every parameter. Bacteria,
archaea, phages (viruses that infect bacteria) and eukaryotes are all in there, humans included.

Two numbers about the corpus deserve attention. Eukaryotic genomes are about 7.0 trillion of the 8.8 trillion
nucleotides, so the model is mostly trained on large genomes. And pathogens that infect humans and other complex
organisms were deliberately **excluded**, a safety decision with a measurable consequence that shows up below.

**Context length.** Pretraining used a window of 8,192 nucleotides. A later stage, which the authors call midtraining,
extended the window to **1 million nucleotides**. Put that against the genome before being impressed: one million out
of 3.1 billion is about **three hundredths of one percent**, one part in 3,100. It is enough to hold a typical human
gene together with the regulatory DNA around it, and nothing like enough to hold a chromosome. The architecture used to make a window that
long affordable is called StripedHyena 2: it alternates convolution-like operations, which mix nearby positions
cheaply, with attention, which can relate any two positions but costs far more as the window grows.`,
    },
    {
      kind: 'text',
      md: `## How a probability becomes a prediction

Here is the trick that makes a sequence model useful for genetics, and it is the same one the protein language models
used.

Take a stretch of DNA. Ask the model for the probability it assigns to the reference version, then for the probability
it assigns to the mutated version. Subtract the logarithms. If the mutated version is much less likely, the model is
saying that evolution does not tolerate this change, which is a guess that the change is harmful.

No labels were used. Nothing about disease entered the training. This is called a **zero-shot** prediction, and it is
the headline capability of a genome language model.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A sequence likelihood is a measure of evolutionary plausibility, not of medical harm. The two correlate
because natural selection removes damaging variants, which is why the method works at all, and why it fails exactly
where selection is weak or where the sequence is unusual for reasons that have nothing to do with function.`,
    },
    {
      kind: 'check',
      prompt: `A model rates a DNA spelling as unusual. Does that tell you which tissue, if any, will behave differently?`,
      explanation: `A rarity score describes patterns in the sequences the model has seen. It gives no tissue measurement by
itself. A claim about a particular tissue needs a link to an observable change there.`,
    },
    {
      kind: 'text',
      md: `## Evo 2: what was actually measured

The number you will see quoted is **over 90% accuracy on BRCA1**. BRCA1 is a human gene whose broken versions sharply
raise the risk of breast and ovarian cancer; it has been studied by a **deep mutational scan**, an experiment that
makes thousands of single-letter changes to a gene and measures, for each one, whether the cell still works. That gives
labels: in the set used here, **823** single-nucleotide variants were loss-of-function and **3,070** were functional or
intermediate.

Read the paper and the 90% claim resolves into something more specific. The published figures, **AUROC 0.95** and
**AUPRC 0.88**, come from a *ridge regression* - a penalised linear fit, the same kind of simple model the next topic
treats as a baseline - that was **trained on these labels**, taking Evo 2's embeddings as its input features and
scored on a held-out test split of 789 variants. The paper says so, and says that this supervised classifier beat
Evo 2's own zero-shot score on that test set. So the headline number for the single most quoted task is not the
genome model's unaided prediction: it is a linear model reading the genome model's internals.

Two metrics you need, because almost every claim in this field is stated in them:

| Metric | What it means | Value with no skill |
|---|---|---|
| AUROC | The chance the model scores a randomly chosen harmful variant above a randomly chosen harmless one | 0.5 |
| AUPRC | Area under the precision-recall curve: rewards finding the harmful ones without flooding the list with false alarms | The fraction of the set that is harmful |

AUPRC has no fixed floor. In the labelled BRCA1 set, 823 of 3,893 variants are harmful, so a model that ranks at
random scores about 0.21. Against that floor, 0.88 is roughly four times no-skill performance, which is a real result.
Against a floor of 0.5 it would be unremarkable. **An AUPRC quoted without its base rate is not a number.**

One caveat on that arithmetic, which is the kind you have to make yourself: the published AUPRC is measured on the
789-variant test split, and the paper does not give that split's mix of harmful and harmless. The 0.21 floor is the
whole labelled set's base rate, so the lift is right if the split kept the same proportions and approximate if it did
not. Asking for the base rate of the exact set a number was measured on is the question; here the paper answers it
only for the full set.`,
    },
    {
      kind: 'text',
      md: `## Where Evo 2 leads, and where it does not

This is the honest ledger from the paper itself.

**Leads:** non-coding and splice-site variants; coding variants that are not single-letter substitutions (insertions
and deletions); and the combined coding-plus-non-coding BRCA1 and BRCA2 sets. These are precisely the categories where
protein-based methods have nothing to say, so the gain is where it is most needed.

**Does not lead:** on **ClinVar** coding single-nucleotide variants, ClinVar being the public database where
laboratories deposit their clinical interpretations of human variants, the 40-billion model ranked **fourth** and the
7-billion model **fifth**, behind AlphaMissense (the fine-tuned AlphaFold from the previous topic), ESM-1b (an earlier
protein language model of the ESM family) and GPN-MSA (a DNA model that, like AlphaFold, is given an alignment of
related genomes rather than sequence alone) - three methods narrower in scope than a model of every genome. On protein fitness measured by deep mutational scans, Evo 2 is described as
*competitive* with dedicated protein models, not better. On predicting which genes a bacterium cannot live without, it
matched Evo 1 rather than improving on it. And on human viral proteins it showed no correlation at all, and its
generation was essentially random, which is the designed consequence of excluding human pathogens from training.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A genome-scale model does not dominate every task it touches. For the single most commercially quoted task,
classifying coding substitutions in human disease genes, narrower purpose-built methods still won. When someone claims a
foundation model has replaced the specialised tools, ask which task, and ask for the ranking rather than the score.`,
    },
    {
      kind: 'text',
      md: `## AlphaGenome: the supervised alternative

AlphaGenome appeared as a preview in June 2025 and in *Nature* on 28 January 2026. Its shape is completely different.

**In:** up to **1,048,576 base pairs** of DNA, which is $2^{20}$, plus a flag saying human or mouse.

**Out:** **5,930** human tracks or **1,128** mouse tracks, predicted simultaneously, at up to single-base-pair
resolution. A track is one measurement along the genome in one cell type or tissue: how much RNA is made; which bases are
accessible rather than packed away; which chemical marks sit on the **histones**, the spool proteins that DNA is wound
around; where a **transcription factor**, a protein that binds DNA and turns genes up or down, is attached; which pairs
of positions touch each other in three dimensions; and where the splice junctions are and how strongly each is used. Splice junctions, their location and
their usage level, were modelled explicitly for the first time here.

The training data come from the large public projects that measured these quantities systematically across many cell
types: ENCODE, GTEx, 4D Nucleome and FANTOM5, covering hundreds of human and mouse cell types and tissues between
them.

**Scoring a variant** is then mechanical. Run the reference sequence, run the mutated sequence, subtract the two sets of
tracks. That takes about a second, which matters: a second per variant is 52 days of compute for one person's 4.5
million variants on one machine, and far less than that in parallel.`,
    },
    {
      kind: 'text',
      md: `## AlphaGenome: what was actually measured

The published version reports that AlphaGenome **matched or exceeded the strongest external models on 25 of 26
variant-effect evaluations**. The June 2025 preview announcement gave the figure as 24 of 26 for variant effects, plus
22 of 24 for predicting the activity tracks themselves, with margins ranging from **+3.1%** on histone modifications to
**+17.4%** on RNA expression, and from **+6.0%** to **+25.5%** on the variant-effect side. It was the only model
evaluated that predicted all the assessed measurement types jointly.

The worked mechanistic example is TAL1, an oncogene (a gene whose overactivity drives cancer). In T-cell acute
lymphoblastic leukaemia, certain mutations upstream of TAL1 create a new binding site for a transcription factor called
MYB; AlphaGenome predicted the resulting activation of TAL1 from sequence alone, which matches the mechanism worked out
experimentally.

**Stated limits.** Regulatory elements more than about 100,000 base pairs from their target are still poorly captured,
even though the window is ten times that long. Cell-type and tissue specificity needs work. The model covers human and
mouse only. And DeepMind states plainly that it was **not designed or validated for personal genome prediction** and is
not for clinical use: it predicts molecular activity, not disease. The weights are released for non-commercial research
use only.`,
    },
    {
      kind: 'text',
      md: `## The two designs side by side

| | Evo 2 | AlphaGenome |
|---|---|---|
| Training signal | Next nucleotide, no labels | Measured activity tracks |
| Training data | ~8.8-9.3 trillion nucleotides, all domains of life | ENCODE, GTEx, 4D Nucleome, FANTOM5; human and mouse |
| Window | 8,192 pretraining, up to 1,000,000 after midtraining | 1,048,576 |
| Native output | One probability per sequence | 5,930 human tracks at base resolution |
| Natural strength | Any organism; splice and non-coding variants; generation | Tissue-specific regulatory effect of a variant |
| Weakness shown in its own paper | Beaten on ClinVar coding substitutions | Distal elements beyond ~100 kb; two species |
| Weights | Fully open | Non-commercial research licence |

Neither is a substitute for the other, and a claim that one "understands the genome" should be read as a claim about
one of these columns.`,
    },
    {
      kind: 'text',
      md: `## Generation: the part that was tested at the bench

A sequence model can also be run forwards: sample from it and you get new DNA. Evo 2's paper reports several
genome-scale generations, and it is worth separating what was checked computationally from what was built.

**Checked in software only.** 250 distinct sequences of about 16,000 nucleotides resembling human mitochondrial
genomes, with roughly the right counts of protein-coding genes and of the genes for the small RNAs that the ribosome and
translation need, according to an annotation tool. Ten genomes at the scale of *Mycoplasma genitalium*, a bacterium with one of the smallest known
genomes at about 580,000 base pairs, generated from a 10,500-nucleotide prompt, with about **70%** of the predicted
genes matching a known protein family in Pfam, a library of protein-family signatures. And 330,000 base pairs continuing
yeast chromosome III, which came out with a lower density of genes and of those small-RNA features than the real
chromosome.
None of these genomes was synthesised, and the paper says plainly that testing genome-scale designs will require
large-scale, iterative effort.

**Built and tested, in the same paper, but not a genome.** Evo 2 was also used generatively on a much smaller target
with a measurable readout: DNA designed so that, once inside a cell, it would be unpacked and accessible in a chosen
pattern along its length. The designs spelled out shapes in those accessibility peaks, including the letters "EVO2".
They were synthesised, inserted at a chosen site in the genome of mouse embryonic stem cells, and the accessibility
actually achieved was measured by ATAC-seq, an assay that sequences whichever DNA an enzyme can reach. The patterns came
out as asked: for the three letter designs the measured accessibility matched the intended pattern with AUROCs of
0.92-0.95, the AUROC here running over positions, the chance that a position the design asked to be open really is more
open than one it asked to be closed. Five designs were also tested in a human kidney cell line and thirty-one in a
human leukaemia line.

Two qualifications, and they cut in both directions. Evo 2 did not do this alone: as the paper's own abstract puts it,
the patterns are generated "when guided by predictive models and inference-time search", which means candidates were
scored by separate regulatory predictors and the good ones kept, so the credit is shared between the generator and the
scorer. And the target is regulatory DNA a few thousand bases long, not an organism. But it is a real wet-lab
validation of a generative result, in the paper itself, and anyone who reads only the genome-scale section will miss
it.

**Built and tested elsewhere.** A separate Arc result, from September 2025, fine-tuned Evo on **14,466** sequences from the
Microviridae, a family of tiny DNA viruses, and generated variants of bacteriophage ΦX174, a well-studied virus with
**5,386** nucleotides and 11 genes that infects *E. coli*. Of **285** designs assembled and tested for their ability to
kill bacteria, **16** worked. Each working genome carried between 67 and 392 mutations not present in its nearest
natural relative, and 13 of them carried mutations found in no known natural sequence. Cocktails of the designed phages
defeated three ΦX174-resistant bacterial strains within one to five passages, where ΦX174 alone failed.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**16 functional phages out of 285 designs tested: a 5.6% hit rate**, on a 5,386-nucleotide template, using a
model fine-tuned on its own viral family. That is the measured success rate of genome-scale generative design as of
late 2025, and the honest reference point for every larger claim about designing organisms.`,
    },
    {
      kind: 'text',
      md: `## An independent check

Benchmarks run by the people who built a model are not worthless, but they are not audits. One independent evaluation,
presented at a 2026 workshop on failure modes of AI in biology, built controlled test sets from well-characterised
sequence features and reported two blind spots in Evo 2's variant scoring: it is insensitive to codon usage bias, a
short-range pattern in which organisms prefer particular codons among those that specify the same amino acid, and it
can flip pathogenic variants in transfer-RNA genes, which encode the small RNAs that deliver amino acids to the
ribosome, to benign when only the surrounding and biologically neutral sequence is changed. The authors' reading is that
sequence regularity is driving the score more than the biological constraint is.

That is one workshop paper, not a settled refutation, and it does not touch the splice and non-coding results. It is
the right kind of evidence to go looking for before believing that a zero-shot score is clinically ready, and so far
there is very little of it.`,
    },
    {
      kind: 'text',
      md: `## What neither can do yet

- Tell you what a variant does to a person. Both predict molecular quantities; the path from a changed expression
  level to a disease runs through development, environment and the rest of the genome.
- Work in a cell type nobody has measured. AlphaGenome's tissue specificity comes from training tracks; Evo 2 has no
  notion of cell type at all.
- Reach the far-away regulatory elements. Beyond about 100 kb the predictions degrade, which is awkward because many
  disease-associated variants sit there.
- Beat a dedicated model on coding substitutions, which remains the best-served and least interesting corner of the
  problem.

The next topic takes the same question one level up: instead of predicting what a piece of DNA does, predicting what a
whole cell does when you perturb it. The baseline problem there is sharper still.`,
    },
  ],
  worked: {
    problem: `Evo 2's BRCA1 result is quoted as "AUPRC 0.88". The labelled set contains 823 loss-of-function variants and
3,070 functional or intermediate variants. (a) What AUPRC would a model that ranked the variants at random achieve?
(b) How many times better than random is 0.88? (c) Does this figure show that Evo 2 predicts BRCA1 variant effects
without being trained on labels?`,
    steps: [
      '(a) The no-skill AUPRC is the fraction of the set that is positive (loss-of-function).',
      'Total variants: $823 + 3070 = 3893$.',
      'Positive fraction: $823 / 3893 = 0.211$.',
      '(b) Lift over random: $0.88 / 0.211 = 4.16$.',
      '(c) No. That figure comes from a ridge regression trained on these labels, taking Evo 2 embeddings as its input features.',
    ],
    answer: `Random ranking scores about **0.21**, so 0.88 is about **four times** no-skill performance: a genuine
result, and much less impressive-sounding than 0.88 out of 1.00 looks if you assume the floor is 0.5. And it is a
supervised result. Evo 2's zero-shot scores are reported separately, and on ClinVar coding substitutions they place
fourth behind three smaller models; the paper itself says the supervised classifier beat the zero-shot score on this
test set. Three questions get you through most claims in this field: what was the baseline, was the model trained on
labels, and which task exactly.`,
  },
  problems: [
    {
      id: 'context-fraction',
      make(rng) {
        const window = rng.pick([8192, 131072, 1e6])
        const percent = (window / GENOME_BP) * 100
        return {
          kind: 'numeric',
          prompt: `A genome model reads a window of ${window.toLocaleString('en-US')} nucleotides at a time. A human genome is about
3.1 billion base pairs. What percentage of the genome fits in one window?`,
          answer: percent,
          unit: '%',
          tolerance: 0.03,
          solution: `${window.toLocaleString('en-US')} ÷ 3,100,000,000 = ${num(window / GENOME_BP)}, i.e. ${num(percent)}%.
Even the million-nucleotide window holds only about three hundredths of one percent of the genome, which is why "long
context" here means long enough for a gene and its neighbourhood, not long enough for a chromosome.`,
        }
      },
    },
    {
      id: 'coding-share-of-variants',
      make(rng) {
        const sites = rng.pick([4.1e6, 4.5e6, 5.0e6])
        const peptideAltering = rng.pick([10000, 11000, 12000])
        const percent = (peptideAltering / sites) * 100
        return {
          kind: 'numeric',
          prompt: `A typical human genome differs from the reference at ${sites.toLocaleString('en-US')} sites, of which
${peptideAltering.toLocaleString('en-US')} alter the amino-acid sequence of a protein. What percentage of the person's variants alter a protein?`,
          answer: percent,
          unit: '%',
          tolerance: 0.03,
          hint: 'Divide and multiply by 100.',
          solution: `${peptideAltering.toLocaleString('en-US')} ÷ ${sites.toLocaleString('en-US')} = ${num(peptideAltering / sites)},
i.e. ${num(percent)}%. A method that only scores protein changes is silent about more than 99% of a person's variation,
which is the whole reason to model DNA rather than protein.`,
        }
      },
    },
    {
      id: 'auprc-lift',
      make(rng) {
        const [positives, negatives] = rng.pick([
          [BRCA1_LOF, BRCA1_OTHER],
          [1156, 5681],
        ])
        const auprc = rng.pick([0.84, 0.88])
        const baseRate = positives / (positives + negatives)
        const lift = auprc / baseRate
        return {
          kind: 'numeric',
          prompt: `A classifier is scored on a set of ${positives.toLocaleString('en-US')} loss-of-function variants and
${negatives.toLocaleString('en-US')} functional variants, and reports an AUPRC of ${auprc}. AUPRC for random ranking equals the fraction of the set
that is loss-of-function. How many times the random value is the reported AUPRC?`,
          answer: lift,
          unit: 'times',
          tolerance: 0.03,
          solution: `Base rate: ${positives.toLocaleString('en-US')} ÷ ${(positives + negatives).toLocaleString('en-US')} = ${num(baseRate)}.
Lift: ${auprc} ÷ ${num(baseRate)} = ${num(lift)}. AUPRC has no fixed floor, so it must always be read against the base
rate of the set it was measured on.`,
        }
      },
    },
    {
      id: 'phage-hit-rate',
      make(rng) {
        const tested = rng.pick([PHAGE_TESTED, 120, 400])
        const functional = rng.pick([PHAGE_FUNCTIONAL, 8, 25])
        const rate = (functional / tested) * 100
        return {
          kind: 'numeric',
          prompt: `A generative DNA model designs variants of a 5,386-nucleotide bacteriophage genome. ${tested} designs are assembled
and tested for killing bacteria, and ${functional} of them work. What is the hit rate, as a percentage?`,
          answer: rate,
          unit: '%',
          tolerance: 0.03,
          solution: `${functional} ÷ ${tested} = ${num(functional / tested)}, i.e. ${num(rate)}%. The published
experiment was 16 of 285, about 5.6%, which is the measured state of genome-scale generative design and the number any
larger design claim should be compared with.`,
        }
      },
    },
    {
      id: 'designs-needed',
      make(rng) {
        const wanted = rng.pick([5, 20, 50, 100])
        const needed = (wanted * PHAGE_TESTED) / PHAGE_FUNCTIONAL
        return {
          kind: 'numeric',
          prompt: `At the published hit rate of 16 functional phages per 285 designs tested, how many designs must you assemble and test
to expect ${wanted} functional ones?`,
          answer: needed,
          unit: 'designs',
          tolerance: 0.03,
          hint: 'Invert the hit rate, then scale.',
          solution: `The hit rate is 16 ÷ 285 = ${num(PHAGE_FUNCTIONAL / PHAGE_TESTED)}, so each success costs
285 ÷ 16 = ${num(PHAGE_TESTED / PHAGE_FUNCTIONAL)} assemblies. For ${wanted} successes: ${wanted} × ${num(PHAGE_TESTED / PHAGE_FUNCTIONAL)}
= ${num(needed)} designs. Generative design does not remove the experiment; it changes how many you have to run.`,
        }
      },
    },
    {
      id: 'variant-scoring-time',
      make(rng) {
        const variants = rng.pick([4.1e6, 4.5e6, 5.0e6])
        const seconds = rng.pick([0.5, 1, 2])
        const days = (variants * seconds) / 86400
        return {
          kind: 'numeric',
          prompt: `A variant-effect model scores one variant in ${seconds} s by running the reference and mutated sequences and subtracting the
predictions. On one machine, how many days would it take to score all ${variants.toLocaleString('en-US')} variants in one person's genome?`,
          answer: days,
          unit: 'days',
          tolerance: 0.03,
          solution: `Total time: ${variants.toLocaleString('en-US')} × ${seconds} = ${num(variants * seconds)} s. A day is
86,400 s, so the answer is ${num(days)} days. Scoring is parallel across variants, so this is a compute-budget number
rather than a wall-clock limit, but it is the reason whole-genome scoring is a batch job rather than an interactive one.`,
        }
      },
    },
    {
      id: 'tokens-per-parameter',
      make(rng) {
        const choice = rng.pick([
          { params: 7e9, tokens: 2.4e12, paramLabel: '7 billion', tokenLabel: '2.4 trillion' },
          { params: 40e9, tokens: 9.3e12, paramLabel: '40 billion', tokenLabel: '9.3 trillion' },
          { params: 1e9, tokens: 1e12, paramLabel: '1 billion', tokenLabel: '1 trillion' },
        ])
        const ratio = choice.tokens / choice.params
        return {
          kind: 'numeric',
          prompt: `A genome model has ${choice.paramLabel} parameters and was trained on ${choice.tokenLabel} tokens, one token per
nucleotide. How many training nucleotides is that per parameter?`,
          answer: ratio,
          unit: 'nucleotides per parameter',
          tolerance: 0.03,
          solution: `${choice.tokenLabel} ÷ ${choice.paramLabel} = ${num(ratio)} nucleotides per parameter. Published
genomes are a finite resource, so this ratio, not money, is what eventually limits a DNA model: there is no more DNA to
read until somebody sequences it.`,
        }
      },
    },
    {
      id: 'what-the-brca1-number-measures',
      make() {
        return {
          kind: 'choice',
          prompt:
            'Evo 2 is reported with AUROC 0.95 on BRCA1 single-nucleotide variants. What does that number actually measure?',
          options: [
            'A ridge regression trained on labelled BRCA1 variants, using Evo 2\'s embeddings as its input features, so labels were required.',
            'Evo 2\'s zero-shot likelihood score, with no labels used anywhere in the pipeline.',
            'The fraction of BRCA1 variants Evo 2 assigns to the correct clinical category.',
            'How often Evo 2 reproduces the BRCA1 sequence when asked to generate it.',
          ],
          correct: 0,
          solution:
            'The 0.95 figure comes from a supervised classifier - a ridge regression - built on Evo 2 embeddings and trained on the deep mutational scan labels, and scored on a held-out split of 789 variants. The paper says it beat Evo 2\'s own zero-shot score there, and the zero-shot scores rank lower than purpose-built methods on coding substitutions. AUROC is also not an accuracy: it is the chance a harmful variant outranks a harmless one.',
        }
      },
    },
    {
      id: 'clinvar-ranking-meaning',
      make() {
        return {
          kind: 'choice',
          prompt:
            'On ClinVar coding single-nucleotide variants, the 40-billion-parameter Evo 2 ranked fourth and the 7-billion model fifth, behind AlphaMissense, ESM-1b and GPN-MSA. What is the right reading?',
          options: [
            'Scale does not automatically win a task: for coding substitutions, three narrower purpose-built methods still rank higher, so the DNA model\'s advantage lies elsewhere.',
            'Evo 2 is a failed model, since ClinVar is the only benchmark that matters.',
            'The ranking is an artefact of AUROC and would reverse under any other metric.',
            'The three methods ahead of it must have been trained on more data than Evo 2.',
          ],
          correct: 0,
          solution:
            'The paper reports the ranking itself. Coding substitutions are the one part of the problem that existing variant-scoring methods already handle well, and Evo 2\'s reported gains are on non-coding variants, splice variants and insertions or deletions. The three methods ahead of it are all narrower in scope than a model of every genome, which is the point: breadth of training does not buy depth on a task somebody has already specialised for.',
        }
      },
    },
    {
      id: 'two-designs',
      make() {
        return {
          kind: 'choice',
          prompt: 'What is the fundamental difference between how Evo 2 and AlphaGenome were trained?',
          options: [
            'Evo 2 learns to predict the next nucleotide from raw sequence with no labels; AlphaGenome is trained to predict measured molecular activity tracks, so it is limited to cell types somebody measured.',
            'Evo 2 reads a longer window, and that is the only substantive difference between them.',
            'AlphaGenome is self-supervised on sequence and Evo 2 is supervised on clinical variant labels.',
            'Both are trained on the same functional-genomics consortia data; they differ only in architecture.',
          ],
          correct: 0,
          solution:
            'The training signal is the real difference. Evo 2 can be trained on any sequenced organism and outputs a likelihood; AlphaGenome needs experiments and outputs thousands of tissue-specific activity tracks, with its coverage bounded by the human and mouse data in ENCODE, GTEx, 4D Nucleome and FANTOM5. Window length follows from that choice rather than driving it.',
        }
      },
    },
    {
      id: 'read-the-claim',
      make() {
        return {
          kind: 'explain',
          prompt: `A company announces that its new genome model "predicts the effects of genetic variants with over 90%
accuracy, outperforming all previous methods." What would you need to know before you believed anything useful followed
from that sentence?`,
          modelAnswer: `Four things. **Which variants:** coding substitutions, splice variants and non-coding variants are
three different problems with three different difficulty levels, and a method can lead on one while ranking fourth on
another. **What metric, against what floor:** "accuracy" on an unbalanced set is nearly meaningless, AUROC's no-skill
value is 0.5, and AUPRC's no-skill value is the fraction of the set that is positive, so 0.88 can be four times random
or barely above it depending on the set, and you need the base rate of the exact split it was measured on. **Zero-shot or supervised:** a classifier trained on the benchmark's own
labels, using the model's embeddings, measures something quite different from the model's unaided score, and the two get
quoted interchangeably. **Who measured it, and against which competitors:** self-reported comparisons choose their
baselines, so ask for the ranking against named alternatives, and for an independent evaluation if one exists. Then ask
what the model cannot do: predict in an unmeasured cell type, reach regulatory elements beyond about 100 kb, or say
anything about whether a person gets ill.`,
          rubric: [
            'Asks which class of variant the claim covers',
            'Asks for the metric and its no-skill baseline, not just the headline number',
            'Distinguishes a zero-shot score from a supervised classifier built on the model',
            'Asks who ran the comparison and against which named alternatives',
          ],
          solution: `The pattern worth keeping: a claim about a model is a claim about a task, a metric, a baseline and a
measurer. Strip any one of those out and the number stops meaning anything. Both models in this topic have real,
checkable results, and both are quoted in public with the baseline removed.`,
        }
      },
    },
  ],
  sources: [
    {
      title:
        'Brixi, Durrant, Ku et al. (2026), "Genome modelling and design across all domains of life with Evo 2", Nature 652:1349-1361 (published online 4 March 2026)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13128491/',
      detail:
        'DOI 10.1038/s41586-026-10176-5, PMID 41781614, Nature 652(8112):1349-1361, online 4 March 2026 (preprint February 2025); record and dates confirmed via Europe PMC, full text read on PMC 12 December 2026. Abstract: trained on 9 trillion DNA base pairs across all domains of life, 1 million token context at single-nucleotide resolution; predicts functional impacts of genetic variation "without task-specific fine-tuning"; interpretability features for exon-intron boundaries, transcription-factor binding sites, protein structural elements and prophage regions; generation at genome scale for mitochondrial, prokaryotic and eukaryotic sequences; "generates experimentally validated chromatin accessibility patterns when guided by predictive models and inference-time search". BRCA1 in the published version: Fig. 3f uses n = 3,893 loss-of-function versus functional/intermediate variants; the supervised classifier is "a simple ridge regression model trained with Evo 2 embeddings exclusively on BRCA1 variants", reaching AUROC 0.95 and AUPRC 0.88 on a test set of n = 789 and "outperforming zero-shot prediction by Evo 2 40B on the test set"; the test split\'s class balance is not given. Chromatin-accessibility design was validated experimentally: designed sequences were synthesised, assembled and site-specifically integrated into mouse embryonic stem cell genomes, accessibility measured by ATAC-seq, with experimental AUROCs of 0.92-0.95 for the three "Morse code" letter patterns (LO, ARC, EVO2) and success (AUROC > 0.89) for simpler peak patterns; five designs tested in HEK293T and 31 in K562. No bacteriophage or genome-synthesis experiments: the paper states that experimentally testing genome-scale designs will require large-scale, iterative effort. The nature.com article page returned a client error; the EurekAlert release (https://www.eurekalert.org/news-releases/1118060, read 12 December 2026) confirms the date, the DOI, over 9.3 trillion nucleotides from over 128,000 whole genomes, 1 million nucleotides of context, over 90% accuracy on benign versus potentially pathogenic BRCA1 variants, and that its "Method of Research" is computational modelling, with the designed-phage work linked as a separate Arc item rather than described in the paper.',
    },
    {
      title:
        'Brixi et al. (2025), "Genome modeling and design across all domains of life with Evo 2", bioRxiv 2025.02.18.638918 (preprint of the Nature paper)',
      url: 'https://www.biorxiv.org/content/10.1101/2025.02.18.638918v1.full',
      detail:
        '7B and 40B parameter models (plus a 1B base model on 1T tokens); 7B trained on 2.4T tokens, 40B on 9.3T tokens at single-nucleotide resolution; OpenGenome2 about 8.8 trillion nucleotides (eukaryotic 6.98T, prokaryotic 357B, metagenomic 854B, organelle 2.82B, eukaryotic gene windows 602B); pretraining context 8,192 tokens, midtraining to 1M tokens (40B: 6.6T tokens at 1024, 1.1T at 8192, about 600B in midtraining); StripedHyena 2. BRCA1 supervised classifier on Evo 2 embeddings: coding SNVs AUROC 0.94 / AUPRC 0.84, all SNVs AUROC 0.95 / AUPRC 0.86 (best embedding block 20 reached AUROC 0.92; the 128-nt window model reached 0.95) - the published Nature version gives AUROC 0.95 / AUPRC 0.88 on a 789-variant test split, so the topic uses the published pair. BRCA1 labels 823 loss-of-function and 3,070 functional/intermediate SNVs; BRCA2 1,156 and 5,681. Leads on non-coding and splice variants, non-SNV coding variants and combined BRCA1/BRCA2 sets; on ClinVar coding SNVs (release 2024.02.28) the 40B and 7B ranked fourth and fifth behind AlphaMissense, ESM-1b and GPN-MSA; competitive but not superior on protein DMS fitness; matched Evo 1 on prokaryotic gene essentiality; no correlation with human viral protein fitness and essentially random generation there. Generation: 250 unique ~16 kb human mitochondrial-like genomes with roughly correct CDS/tRNA/rRNA counts; ten M. genitalium-scale (~580 kb) genomes from a 10.5 kb prompt with about 70% of genes giving Pfam hits; 330 kb continuing S. cerevisiae chromosome III, with lower tRNA and gene density than the native chromosome; checks were computational (BLAST, HHpred, AlphaFold, ESMFold) with no synthesis reported. Sparse autoencoder with 32,768 features. Chromatin design scored in silico with Enformer and Borzoi only in this preprint; the published Nature version adds the ATAC-seq validation in mouse embryonic stem cells.',
    },
    {
      title: 'Arc Institute, "AI can now model and design the genetic code for all domains of life with Evo 2" (announcement)',
      url: 'https://www.arcinstitute.org/news/evo2',
      detail:
        'Over 9.3 trillion nucleotides from over 128,000 whole genomes; 30 times Evo 1\'s data and 8 times its context; up to 1 million nucleotides of context; StripedHyena 2; trained over several months on more than 2,000 NVIDIA H100 GPUs; over 90% accuracy on BRCA1 benign versus potentially pathogenic; weights, code and training data released openly; interpretability visualiser built with Goodfire; human-infecting pathogens excluded. No parameter count on the page.',
    },
    {
      title:
        'Avsec, Latysheva, Cheng et al. (2026), "Advancing regulatory variant effect prediction with AlphaGenome", Nature 649:1206-1218',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41606153/',
      detail:
        'DOI 10.1038/s41586-025-10014-0, published online 28 January 2026. Takes 1 Mb of input DNA and predicts thousands of functional genomic tracks at up to single-base-pair resolution; matches or exceeds the strongest external models in 25 of 26 variant-effect prediction evaluations; recapitulates the mechanism of clinically relevant variants near the TAL1 oncogene.',
    },
    {
      title: 'Nature press release, "Genomics: AlphaGenome predicts the effects of DNA variants" (29 January 2026)',
      url: 'https://www.natureasia.com/en/info/press-releases/detail/9222',
      detail:
        'Up to one million base pairs of input; predicts 5,930 human or 1,128 mouse genomic signals simultaneously, including gene expression, splicing and protein modification; matches or beats state of the art in 25 of 26 variant-effect evaluations; Nature 649:1206-1218 (2026), open access; trained on human and mouse genomes only, and the authors note more species and a wider range of non-coding sequence as improvements.',
    },
    {
      title: 'Google DeepMind, "AlphaGenome: AI for better understanding the genome" (25 June 2025 preview announcement)',
      url: 'https://deepmind.google/discover/blog/alphagenome-ai-for-better-understanding-the-genome/',
      detail:
        'Up to 1 million base pairs of input, predictions at single-base resolution, variant scored in about a second by comparing mutated and unmutated sequences; trained on ENCODE, GTEx, 4D Nucleome and FANTOM5 across hundreds of human and mouse cell types; builds on Enformer, a single undistilled model trained in four hours on half the compute of the original Enformer; outperformed the best external models on 22 of 24 sequence-track evaluations (+3.1% histone modifications to +17.4% RNA expression) and matched or exceeded them on 24 of 26 variant-effect evaluations (+6.0% transcription-factor binding causality to +25.5% RNA expression direction); only model predicting all assessed modalities jointly; TAL1 activation through an introduced MYB motif in T-ALL. Limitations as stated: elements beyond about 100,000 base pairs remain a challenge, cell- and tissue-specific patterns need improvement, not designed or validated for personal genome prediction, does not explain complex traits or disease, research use only.',
    },
    {
      title: 'Hugging Face model card, google/alphagenome-all-folds',
      url: 'https://huggingface.co/google/alphagenome-all-folds',
      detail:
        'Input up to 1 Mb (2^20) one-hot encoded DNA plus an organism index (human or mouse); eleven output modalities (RNA-seq, CAGE-seq, PRO-cap, DNase-seq, ATAC-seq, histone modifications, transcription-factor binding, chromatin contact maps, splice sites, splice usage, splice junctions) at benchmark resolutions of 1, 32, 128 and 4,000 bp and gene level; pre-training on 256 TPUv3, distillation on 64 NVIDIA H100; code Apache 2.0, parameters under a non-commercial Model Terms of Use; released dataset omits GTEx tissue data for licensing reasons; no parameter count stated.',
    },
    {
      title: 'King & Hie, Arc Institute, "How we built the first AI-generated genomes" (17 September 2025)',
      url: 'https://arcinstitute.org/news/hie-king-first-synthetic-phage',
      detail:
        'Evo base models trained on over two million phage genomes, fine-tuned on 14,466 Microviridae sequences clustered at 99% identity; template bacteriophage ΦX174, 5,386 nucleotides and 11 genes, host E. coli C (non-pathogenic); 285 designs tested by Gibson assembly and a growth-inhibition assay, 16 functional phages sequence-verified; 67-392 novel mutations relative to the nearest natural genome, 13 genomes with mutations in no known natural sequence; Evo-Φ2147 had 392 mutations and 93.0% average nucleotide identity to phage NC51; designed cocktails overcame three ΦX174-resistant E. coli strains in 1-5 passages where ΦX174 alone failed; functional phages also infected E. coli W but none of six other strains; standard tools annotated at most 7 of 11 genes.',
    },
    {
      title:
        'Mathur & Sachidanandam (2026), "Benchmarking DNA foundation models: biological blind spots in Evo 2 variant-effect predictions", NeurIPS 2026 workshop "I Can\'t Believe It\'s Not Better: Failure Modes of AI in Biology"',
      url: 'https://neurips.cc/virtual/2026/169439',
      detail:
        'Controlled benchmarks from characterised nuclear and mitochondrial sequence features: Evo 2 shows blind spots for short-range signals such as codon usage bias, and misclassifies pathogenic transfer-RNA variants as benign when only the flanking sequence is changed; the authors read this as sequence regularity driving predictions more than biological constraint, and question claims of zero-shot pathogenicity prediction and clinical readiness. Workshop poster; the abstract page gives no numeric results and the full paper was not opened.',
    },
    {
      title: '1000 Genomes Project Consortium (2015), "A global reference for human genetic variation", Nature 526:68-74',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4750478/',
      detail:
        'Over 88 million variants (84.7 million SNPs, 3.6 million short indels, 60,000 structural variants); a typical genome differs from the reference at 4.1-5.0 million sites, of which 10,000-12,000 alter a peptide sequence and 149-182 are protein-truncating.',
    },
    {
      title: 'Wikipedia, "Human genome"',
      url: 'https://en.wikipedia.org/wiki/Human_genome',
      detail: 'About 3.1 billion base pairs haploid (GRCh38.p14); 19,000-20,000 protein-coding genes; coding exons about 1-2% of the genome.',
    },
  ],
}
