import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** The 20 standard amino acids: the alphabet a sequence model has to choose from at each position. */
const ALPHABET = 20
/** ESM-2 held-out perplexity at 270K training steps: smallest (8M parameters) and largest (15B). */
const PERPLEXITY_8M = 10.45
const PERPLEXITY_15B = 6.37
/** Sequences folded for the ESM Metagenomic Atlas (Lin et al. 2023), from MGnify90. */
const ATLAS_SEQUENCES = 617e6
/** Possible missense variants in the human proteome, and AlphaMissense's verdicts on them. */
const MISSENSE_TOTAL = 71e6
const MISSENSE_PATHOGENIC = 0.32
const MISSENSE_BENIGN = 0.57
/** esmGFP: positions in the protein, and positions where it differs from the nearest known fluorescent protein. */
const ESMGFP_LENGTH = 229
const ESMGFP_DIFFERENCES = 96

export const proteinLanguageModels: Topic = {
  id: 'l8-protein-language-models',
  level: 8,
  unit: 'ai',
  title: 'Protein language models',
  summary:
    'Hide letters of a protein sequence and train a network to guess them. Do that over a hundred million sequences and contacts, folds and the fitness cost of a mutation fall out of a model that was never shown a structure or an experiment.',
  prereqs: ['l8-alphafold', 'l8-genomes'],
  minutes: 26,
  why: `Cover a word in a sentence and the surrounding words give you clues. Cover a letter in a protein sequence
and some of the best clues may be far away along the chain. What could those distant clues reveal about a
folded protein?`,
  body: [
    {
      kind: 'text',
      md: `Start with the object. A protein sequence is a string over an alphabet of ${ALPHABET} letters, one per amino
acid, typically a few hundred letters long. The public sequence archives hold a great many: UniRef90, a version of the
archive with near-identical sequences merged, held about 138 million when the models below were trained, almost all
with no structure and no experiment attached.

The training task is the simplest one available: **masked language modelling**. Take a sequence, hide some of its
letters at random, and ask the network to put them back from the letters it can still see. Nothing else. No alignment
is built, no structure is shown, no measurement of function is used.

Why should that teach anything? Because of what the training set is. Almost every sequence in the archive came from an
organism that lived, which means the protein folded and did its job. The archive is not a random sample of strings over
20 letters; it is what survived evolution's filtering. The constraints that made each sequence survivable are
therefore written into the statistics of the collection, and a model good at filling in blanks has to have learned
them.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `An alignment shows you co-variation within one protein family. A language model trained on the whole archive
sees every family at once, so it can bring what it learned from a well-sampled family to bear on a poorly sampled one.
That is the single structural advantage of this approach over the alignment-based one, and it is also why its failures
cluster on sequences unlike anything in the archive.`,
    },
    {
      kind: 'text',
      md: `**Measuring how well it fills in blanks: perplexity.** For each hidden position the model outputs a
probability for each of the ${ALPHABET} amino acids. **Perplexity** is the exponential of the average negative
logarithm of the probability it assigned to the letter that was really there. The useful way to read it is as an
effective number of options: a perplexity of 6 means the model is behaving as though it were choosing uniformly between
about six amino acids at each position.

The bounds anchor the scale. A model that knew only the alphabet and nothing else would have perplexity
${ALPHABET}. A perfect model would have perplexity 1.

ESM-2, from Lin and colleagues, was trained at sizes from 8 million to 15 billion **parameters** (the adjustable
numbers inside a network). Training data: about 65 million unique sequences seen over training, sampled evenly across
about 43 million clusters of related sequences drawn from about 138 million.

| Model size | Held-out perplexity |
|---|---|
| 8 million parameters | ${PERPLEXITY_8M} |
| 15 billion parameters | ${PERPLEXITY_15B} |

So nearly two thousandfold more parameters (8 million to 15 billion is a factor of 1,875) narrows ${ALPHABET}
effective options to ${PERPLEXITY_15B}. That looks unimpressive until you ask what else changed.`,
    },
    {
      kind: 'text',
      md: `**What falls out without being asked for.** The model was trained only to fill in letters. Nobody showed it a
coordinate. But these networks are **transformers**, which work by computing, for every position in the sequence, how
much weight to give each other position when updating it. That table of weights is called **attention**, and its
patterns turn out to encode which residues are in contact in the folded protein. The co-evolution
signal that the previous topic described, direct couplings between contacting residues, is exactly what a good
blank-filler has to pick up.

One more piece of vocabulary, because every claim in the rest of this unit uses it. On its way to a prediction the
model turns each position, and each whole sequence, into a list of a few thousand numbers. Those lists are
**embeddings**: the model's internal description of the thing, in a space where similar things sit close together.
Embeddings are worth naming separately from the model's output, because you can throw the output away, keep the
embeddings, and train some small ordinary model on top of them for a task the big model was never trained on. When a
paper says a result used "the model's embeddings", that is what happened, and it means labels were used somewhere.

And the two track each other almost perfectly across model sizes. Over the ESM-2 family, validation perplexity
correlates with structural accuracy at about $-0.99$ to $-1.00$, and contact precision read off the attention maps
correlates with structural accuracy at 0.96 to 0.99. Lower perplexity is not merely associated with better structure
prediction; over this range it is the same quantity measured twice.`,
    },
    {
      kind: 'check',
      prompt: `A model guesses missing letters well. Does its score tell you whether it learned the three-dimensional
shape of the chain?`,
      explanation: `Local sequence patterns can help a model guess letters too. To support a claim about shape, compare its
predictions about which parts lie close together with independently measured structures.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Perplexity falls from ${PERPLEXITY_8M} to ${PERPLEXITY_15B} as ESM-2 grows from 8 million to 15 billion
parameters, and structural accuracy rises with it at a correlation of about $-0.99$.** That near-perfect coupling
between a text-prediction loss and a physical quantity is the whole reason this field exists.`,
    },
    {
      kind: 'text',
      md: `**ESMFold: a structure predictor with no alignment.** Bolt a folding head onto ESM-2, feed it a single
sequence, and you get coordinates. Accuracy is measured as **TM-score**, which runs from 0 to 1 and says how well two
structures superimpose overall; the ESM authors treat a TM-score above 0.5 against a known structure as matching that
fold. Two benchmarks are used: CAMEO, a continuous stream of ordinary newly solved structures, and the CASP14 set from
the previous topic, which is hard by construction.

| | CAMEO | CASP14 |
|---|---|---|
| ESMFold (single sequence) | 0.83 | 0.68 |
| AlphaFold2 (with alignment and templates) | 0.88 | 0.85 |

Read both columns. On ordinary proteins ESMFold is close behind AlphaFold2 without doing a database search at all. On hard targets the gap is wide,
0.68 against 0.85, and that gap is the value of the alignment. Strip the alignment from AlphaFold2 and it falls well
below ESMFold, which is the other half of the comparison and the reason ESMFold exists.

The trade is speed. A 384-residue protein takes ESMFold 14.2 s on one graphics processor (a GPU, the kind of chip
these models run on), about 6 times faster than one AlphaFold2 model, rising to about 60 times on short sequences. The bigger saving is upstream: the sensitive database search
AlphaFold2 uses to build its alignment can take over ten minutes per protein on its own.`,
    },
    {
      kind: 'text',
      md: `**What that speed bought.** The ESM team folded about ${fmt(ATLAS_SEQUENCES / 1e6, 3)} million sequences
from MGnify, a database of proteins found by sequencing environmental samples (soil, seawater, gut contents) rather
than individual organisms, in about two weeks on roughly 2,000 GPUs. The result is the **ESM Metagenomic Atlas**.

| | Count | Share |
|---|---|---|
| Sequences folded | ${fmt(ATLAS_SEQUENCES / 1e6, 3)} million | |
| Good confidence | about 365 million | 59% |
| High confidence | about 225 million | 36% |
| Very high confidence | about 113 million | 18% |

Both columns are the paper's, and the shares are rounded down, so they do not multiply out exactly: 36% of 617 million
is 222 million, not 225. Take the counts as the figures and the shares as labels.

Of a random million high-confidence predictions, 76.8% had no sequence in UniRef90 above 90% identical, 3.4% had no
significant match there at all, 12.6% had no structure in the PDB with a TM-score above 0.5, and 10.4% had both no
close relative and no similar known structure. That last figure is the interesting one: roughly a tenth of these
confident predictions are of proteins we had neither a sequence family nor a fold for.`,
    },
    {
      kind: 'text',
      md: `**Mutation effects, with no training on mutations.** The previous topic showed that AlphaFold cannot predict
what a single mutation does. A language model can, straightforwardly, because the question is in its native format: it
already assigns a probability to every amino acid at every position, so compare the probability of the mutant letter
with that of the original. A mutation the model finds unlikely is one evolution has avoided.

This is called **zero-shot** prediction: no training on the task, no gradient updates, no examples. Just reading
probabilities off a model trained to fill in blanks.

Meier and colleagues tested this with ESM-1v (650 million parameters, trained on 98 million sequences) against 41
**deep mutational scanning** datasets, experiments in which thousands of single-residue variants of one protein are
made and their function measured in bulk. The score is **Spearman correlation**, which measures how well two rankings
agree: it runs from $-1$ to 1, with 0 meaning no relationship and 1 meaning identical ranking.

ESM-1v averaged **0.510** across the 41 datasets. It beat DeepSequence, the strongest alignment-based method of the
day, on 17 of the 41, and a paired test could not distinguish the two averages.

That result should be read carefully in both directions. It is strong: a model trained with no knowledge of these
proteins, these assays or mutations at all, matches a method purpose-built for the job and needing an alignment per
protein. It is also limited: 0.510 is a rank correlation, not an accuracy. It will order a set of variants usefully
and will be wrong about many individual ones, so it screens and does not decide.`,
    },
    {
      kind: 'text',
      md: `**AlphaMissense: the same idea aimed at a clinical problem.** Level 8's genome topic left a gap: sequencing
finds variants far faster than anyone can interpret them. A **missense** variant changes one amino acid in a protein.
There are about ${fmt(MISSENSE_TOTAL / 1e6, 2)} million possible missense variants in the human proteome; about 0.1%
have been classified by human experts. Of the more than 4 million missense variants actually seen in people, only 2%
carry an expert pathogenic or benign annotation. Everything else is a **variant of uncertain significance**: found in a
patient, meaning unknown.

AlphaMissense, from Cheng and colleagues in 2023, is a fine-tuned AlphaFold rather than a sequence-only language
model, and it is trained in the same spirit as the masked-letter task. The labels come from population frequency, not
from clinical records: variants common in humans and closely related primates are treated as benign, variants never
observed as pathogenic. No clinical or experimental pathogenicity data went in.

| Verdict | Share of ${fmt(MISSENSE_TOTAL / 1e6, 2)} million possible variants |
|---|---|
| Likely pathogenic | ${fmt(MISSENSE_PATHOGENIC * 100)}% |
| Likely benign | ${fmt(MISSENSE_BENIGN * 100)}% |
| Uncertain | 11% |

On ClinVar, the public archive of clinically classified variants, it reaches an **AUROC** above 0.9. AUROC, the area
under the receiver operating characteristic curve, is the chance that the model scores a randomly chosen pathogenic
variant above a randomly chosen benign one: 0.5 is no skill at all, 1.0 is perfect, so "above 0.9" sits about four
fifths of the way from chance to perfect. Across experimental assays on 25 proteins its mean Spearman correlation is
near 0.5. At a threshold matched to known disease variants it reports 90% **precision**, meaning that nine of ten
variants it flags at that threshold are ones the reference set calls pathogenic.

The authors are explicit that the predictions are not for direct clinical use, and the reason is worth stating plainly:
the training signal was "humans do not carry this", which is a good proxy for "this is bad" and not the same claim.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A prediction that 89% of possible missense variants can be classified is a statement about a model's
confidence, not about clinical certainty. The honest version is that it reorders a list of thousands of uncertain
variants so that the ones worth investigating come first. That is genuinely valuable and it is not a diagnosis.`,
    },
    {
      kind: 'text',
      md: `**Generating sequences, not just scoring them: ESM3.** A model that assigns probabilities to sequences can
also be sampled from. ESM3, from the company EvolutionaryScale, is trained on three tracks at once, sequence, structure
and function, all tokenised and partly masked, so any one can be predicted from the others; the largest version has 98
billion parameters and was trained with over $10^{24}$ floating-point operations. The figures in this section are the
company's own, from its announcement and from its authors' paper (Hayes et al., *Science*, 2025); no independent
replication of the esmGFP result has been published.

The demonstration was a new green fluorescent protein. Green fluorescent protein, from a jellyfish, folds into a
barrel that forms its own light-emitting chemical group and glows green; it is the standard tool for making other
proteins visible. ESM3 was prompted with a few of the residues known to be essential and asked for the rest. Of a
first batch of 96 candidates several fluoresced, one of them very dimly; a second batch of 96 generated from that one
included esmGFP, as bright as natural versions.

esmGFP differs from the closest known fluorescent protein at ${ESMGFP_DIFFERENCES} of ${ESMGFP_LENGTH} positions,
which makes it about ${fmt(((ESMGFP_LENGTH - ESMGFP_DIFFERENCES) / ESMGFP_LENGTH) * 100, 3)}% identical. The headline, "over 500
million years of evolution", comes from looking at pairs of natural fluorescent proteins that are about that similar
and noting how long ago they diverged. It is an analogy drawn from sequence identity, not a measured rate, and that is
worth remembering when it is quoted as a result.`,
    },
    {
      kind: 'media',
      id: 'pyramidal-neuron-gfp-lee-2006',
      caption:
        'A real fluorescence micrograph, not a drawing: a confocal image of mouse cerebral cortex in which one nerve cell has been filled with green fluorescent protein, its branches spreading upward, among red-stained neighbouring cells. The green is the protein itself glowing, which is why GFP is the standard way to make something in a cell visible, and why a generated version can be judged by eye in a day. This is the protein ESM3 was asked to reinvent from a handful of its residues.',
    },
    {
      kind: 'text',
      md: `**What these models do not give.** The limits all come from one fact: the information is the statistics of
sequences that exist.

**A sequence with no relatives is the hard case.** ESMFold's accuracy tracks its own perplexity: where the language
model finds a sequence surprising, the structure comes out badly. One CASP14 target had a perplexity of 16.6, close to
the no-knowledge value of ${ALPHABET}, and was predicted poorly. Designed proteins and proteins from unsampled
lineages are exactly the surprising cases.

**Mechanism.** A probability that a mutation is tolerated is not an account of what the mutation does. These models do
not say whether a variant destabilises the fold, blocks a binding site, or changes a rate, which is the information a
drug programme needs.

**Absolute quantities.** Zero-shot scores rank variants; they are not free energies, binding strengths or rates. A
Spearman of 0.5 on a laboratory assay does not convert into a number of joules per mole or a concentration.

**Complexes.** ESMFold was not trained on protein complexes, and matches the accuracy category of AlphaFold-Multimer
(AlphaFold's version for complexes) on 53.2% of chain pairs. A model of one chain is not a model of a machine.

**Confidence is calibrated, not guaranteed.** ESMFold reports the same pLDDT the previous topic described, but on a
0-to-1 scale rather than 0-to-100, and only its very-high band, pLDDT above 0.9 (that is, above 90 in AlphaFold's
spelling), approaches experimental accuracy.

The next topic applies the same recipe to DNA rather than protein, where the sequences are far longer and the thing to
be predicted, which parts of a genome are switched on where, is much less directly encoded.`,
    },
  ],
  worked: {
    problem: `ESM-2's largest model reaches a held-out perplexity of ${PERPLEXITY_15B}, against ${ALPHABET} for a model
that knows only the alphabet. What average probability does each assign to the amino acid that was really there, how
many bits of information per residue does each need, and how much information does the large model recover over a
300-residue protein?`,
    steps: [
      `Average probability is the reciprocal of perplexity: $1/${ALPHABET} = 0.05$ against $1/${PERPLEXITY_15B} = ${fmt(1 / PERPLEXITY_15B)}$.`,
      `Bits per residue is $\\log_2$ of the perplexity: $\\log_2 ${ALPHABET} = ${fmt(Math.log2(ALPHABET))}$ against $\\log_2 ${PERPLEXITY_15B} = ${fmt(Math.log2(PERPLEXITY_15B))}$.`,
      `The saving is ${fmt(Math.log2(ALPHABET) - Math.log2(PERPLEXITY_15B))} bits per residue.`,
      `Over 300 residues: $300 \\times ${fmt(Math.log2(ALPHABET) - Math.log2(PERPLEXITY_15B))} = ${fmt(300 * (Math.log2(ALPHABET) - Math.log2(PERPLEXITY_15B)))}$ bits.`,
    ],
    answer: `The large model assigns the true residue about ${fmt((100 / PERPLEXITY_15B), 3)}% probability against 5%,
needing ${fmt(Math.log2(PERPLEXITY_15B))} bits per residue against ${fmt(Math.log2(ALPHABET))}, so it has extracted
about ${fmt(Math.log2(ALPHABET) - Math.log2(PERPLEXITY_15B))} bits per residue, or
${fmt(300 * (Math.log2(ALPHABET) - Math.log2(PERPLEXITY_15B)))} bits over a 300-residue protein, from the statistics of
sequences alone. Framing it as information makes the result less mysterious: the constraints that keep a protein
working are worth a couple of bits per position, and that is what the model found.`,
  },
  problems: [
    {
      id: 'perplexity-to-probability',
      make(rng) {
        const perplexity = rng.pick([PERPLEXITY_8M, PERPLEXITY_15B, 7.8, 9.1, 16.6, 12.4])
        const answer = (1 / perplexity) * 100
        return {
          kind: 'numeric',
          prompt: `A protein language model reports a perplexity of ${fmt(perplexity)} on held-out sequences. On
average, what probability is it assigning to the amino acid that was actually at a masked position?`,
          answer,
          unit: '%',
          solution: `Perplexity is the exponential of the average negative log-probability, so the average probability
is its reciprocal: $1/${fmt(perplexity)} =$ ${num(1 / perplexity)}, i.e. ${num(answer)}%. A model that knew only the
${ALPHABET}-letter alphabet would manage $1/${ALPHABET} = 5$%.`,
          hint: 'Perplexity and average probability are reciprocals.',
        }
      },
    },
    {
      id: 'bits-per-residue',
      make(rng) {
        const perplexity = rng.pick([PERPLEXITY_8M, PERPLEXITY_15B, 7.8, 9.1, 16.6])
        const residues = rng.pick([120, 200, 300, 450])
        const saved = Math.log2(ALPHABET) - Math.log2(perplexity)
        const answer = residues * saved
        return {
          kind: 'numeric',
          prompt: `A model with perplexity ${fmt(perplexity)} needs $\\log_2$ of that many bits to specify each
residue. Compared with a model that knows only the ${ALPHABET}-letter alphabet, how many bits in total does it save
over a ${residues}-residue protein?`,
          answer,
          unit: 'bits',
          tolerance: 0.03,
          solution: `Alphabet only: $\\log_2 ${ALPHABET} = ${fmt(Math.log2(ALPHABET))}$ bits per residue. This model:
$\\log_2 ${fmt(perplexity)} = ${fmt(Math.log2(perplexity))}$ bits. Saving per residue
${fmt(saved)} bits, so over ${residues} residues, ${num(answer)} bits.`,
          hint: 'Bits per residue is the base-2 logarithm of the perplexity.',
        }
      },
    },
    {
      id: 'atlas-counts',
      make(rng) {
        const band = rng.pick([
          { name: 'good confidence', share: 0.59 },
          { name: 'high confidence', share: 0.36 },
          { name: 'very high confidence', share: 0.18 },
        ] as const)
        const answer = ATLAS_SEQUENCES * band.share
        return {
          kind: 'numeric',
          prompt: `The ESM Metagenomic Atlas folded about ${fmt(ATLAS_SEQUENCES / 1e6, 3)} million sequences, of which
${fmt(band.share * 100)}% reached ${band.name}. How many predictions is that?`,
          answer,
          unit: 'structures',
          solution: `${num(ATLAS_SEQUENCES)} $\\times$ ${fmt(band.share)} $=$ ${num(answer)}. For comparison, the PDB
holds about 264,000 experimentally determined structures in total.`,
          hint: 'A share of the total folded.',
        }
      },
    },
    {
      id: 'atlas-throughput',
      make(rng) {
        const days = rng.pick([14, 10, 21])
        const gpus = rng.pick([2000, 1000, 500])
        const answer = ATLAS_SEQUENCES / (gpus * days * 86400)
        return {
          kind: 'numeric',
          prompt: `Folding ${fmt(ATLAS_SEQUENCES / 1e6, 3)} million sequences took ${days} days on ${gpus} graphics
processors. How many proteins per second did each processor average?`,
          answer,
          unit: 'proteins/s',
          solution: `Processor-seconds: $${gpus} \\times ${days} \\times 86{,}400 = ${fmt(gpus * days * 86400)}$.
Dividing ${num(ATLAS_SEQUENCES)} by that gives ${num(answer)} proteins per second,
about ${fmt(1 / answer)} s each. That is the number that makes a database of this size possible at all; the
alignment-based alternative spends over ten minutes per protein on the database search alone.`,
          hint: 'Total processor-seconds first.',
        }
      },
    },
    {
      id: 'esmfold-speed',
      make(rng) {
        const proteins = rng.pick([100, 1000, 10000, 100000])
        const esmSeconds = 14.2
        const msaSeconds = rng.pick([60, 600])
        const afSeconds = esmSeconds * 6 + msaSeconds
        const answer = ((afSeconds - esmSeconds) * proteins) / 86400
        return {
          kind: 'numeric',
          prompt: `ESMFold folds a 384-residue protein in ${fmt(esmSeconds)} s. An AlphaFold2 model on the same protein
takes about 6 times as long, plus ${msaSeconds} s to build its alignment by database search. For ${proteins} proteins,
how many days of single-processor time does ESMFold save?`,
          answer,
          unit: 'days',
          solution: `AlphaFold2 per protein: $6 \\times ${fmt(esmSeconds)} + ${msaSeconds} =$ ${num(afSeconds)} s.
Saving per protein: ${fmt(afSeconds)} $-$ ${fmt(esmSeconds)} $=$ ${num(afSeconds - esmSeconds)} s. Over ${proteins}
proteins that is ${num((afSeconds - esmSeconds) * proteins)} s, or ${num(answer)} days. Most of the saving is the
database search, not the network, which is the practical reason to drop the alignment.`,
          hint: 'Find the per-protein difference, then scale and convert to days.',
        }
      },
    },
    {
      id: 'alphamissense-counts',
      make(rng) {
        const verdict = rng.pick([
          { name: 'likely pathogenic', share: MISSENSE_PATHOGENIC },
          { name: 'likely benign', share: MISSENSE_BENIGN },
          { name: 'uncertain', share: 0.11 },
        ] as const)
        const answer = MISSENSE_TOTAL * verdict.share
        return {
          kind: 'numeric',
          prompt: `AlphaMissense scored all ${fmt(MISSENSE_TOTAL / 1e6, 2)} million possible missense variants in the
human proteome and called ${fmt(verdict.share * 100)}% of them ${verdict.name}. How many variants is that?`,
          answer,
          unit: 'variants',
          solution: `${num(MISSENSE_TOTAL)} $\\times$ ${fmt(verdict.share)} $=$ ${num(answer)}. About 0.1% of the
${fmt(MISSENSE_TOTAL / 1e6, 2)} million have been classified by human experts, so the model is extending a verdict from
roughly ${num(MISSENSE_TOTAL * 0.001)} curated variants to tens of millions.`,
          hint: 'A share of the total.',
        }
      },
    },
    {
      id: 'uncertain-variants',
      make(rng) {
        const observed = rng.pick([4e6, 4.5e6, 5e6, 6e6])
        const annotated = 0.02
        const answer = observed * (1 - annotated)
        return {
          kind: 'numeric',
          prompt: `Of the ${fmt(observed / 1e6, 2)} million missense variants actually seen in people,
${fmt(annotated * 100)}% carry an expert pathogenic or benign annotation. How many do not?`,
          answer,
          unit: 'variants',
          solution: `${num(observed)} $\\times$ (1 $-$ ${fmt(annotated)}) $=$ ${num(answer)}. This backlog is the
problem these models address: not replacing expert classification, but ordering an unmanageable list so the variants
worth a closer look come first.`,
          hint: 'The complement of the annotated share.',
        }
      },
    },
    {
      id: 'esmgfp-identity',
      make(rng) {
        const length = rng.pick([ESMGFP_LENGTH, 238, 220])
        const differences = rng.pick([ESMGFP_DIFFERENCES, 60, 120, 150])
        const answer = ((length - differences) / length) * 100
        return {
          kind: 'numeric',
          prompt: `A generated protein of ${length} residues differs from the closest known natural protein of the same
family at ${differences} positions. What percentage of its sequence is identical to that natural protein?`,
          answer,
          unit: '%',
          solution: `Identical positions: ${length} $-$ ${differences} $=$ ${length - differences}. As a share:
${length - differences}$/$${length} $=$ ${num(answer)}%. esmGFP, the generated fluorescent protein, is the
${ESMGFP_LENGTH}-residue, ${ESMGFP_DIFFERENCES}-difference case:
${fmt(((ESMGFP_LENGTH - ESMGFP_DIFFERENCES) / ESMGFP_LENGTH) * 100, 3)}% identical to the nearest known fluorescent
protein.`,
          hint: 'Count the positions that match.',
        }
      },
    },
    {
      id: 'zero-shot-meaning',
      make() {
        return {
          kind: 'choice',
          prompt:
            'ESM-1v predicts the effect of mutations "zero-shot". What does that mean, concretely?',
          options: [
            'The model was trained only to fill in masked letters of sequences; a mutation is scored by comparing the probability it gives the mutant letter with the probability it gives the original, with no training on mutation data and no fine-tuning.',
            'The model was trained on a small number of labelled mutations and generalises from them to new ones.',
            'The model predicts the mutation\'s effect in a single forward pass rather than by simulation, which is why it is fast.',
            'The model was trained on deep mutational scanning data for other proteins and transfers that to a new protein.',
          ],
          correct: 0,
          solution: `Zero-shot means no examples of the task at all. The reason it works is that "which amino acid
belongs here" and "would changing this amino acid be tolerated" are the same question asked twice, and the first is
exactly the training objective. Options two and four describe few-shot and transfer learning, which are different
things.`,
        }
      },
    },
    {
      id: 'reading-spearman',
      make() {
        return {
          kind: 'choice',
          prompt:
            'A protein language model reports an average Spearman correlation of 0.51 against measured mutation effects across 41 experiments. What follows?',
          options: [
            'It ranks variants usefully but imprecisely: the ordering it produces is substantially better than chance, it will misplace many individual variants, and the number says nothing about absolute effect sizes.',
            'It gets about 51% of mutation effects right and 49% wrong.',
            'It explains 51% of the variation in measured effects.',
            'Its predictions are too weak to be useful, since a correlation below 0.7 is not actionable.',
          ],
          correct: 0,
          solution: `Spearman is a rank correlation, so it is neither an accuracy nor a share of variance explained,
and it carries no information about magnitude. The honest reading is also the useful one: this is a screening tool. For
context, the best alignment-based method of its day, DeepSequence, was beaten on 17 of the same 41 datasets and the two
averages could not be statistically distinguished, so 0.51 was state of the art without needing an alignment.`,
        }
      },
    },
    {
      id: 'limits-explain',
      make() {
        return {
          kind: 'explain',
          prompt: `A company says its protein language model "predicts function from sequence" and will be used to
design a new enzyme, interpret variants found in patients, and rank drug candidates by potency. Using the numbers in
this topic, say which of those three uses the evidence supports, which it does not, and what you would ask for.`,
          modelAnswer: `What is genuinely established is strong and narrow: these models rank sequences and variants by
how plausible they are as working proteins. ESM-1v, trained only to fill in masked letters, averaged a Spearman
correlation of 0.510 against 41 deep mutational scanning experiments, beating the best alignment-based method on 17 of
them with no statistically distinguishable difference in averages, and needing no alignment. Structure comes out of the
same models for free: ESMFold reaches TM-score 0.83 on CAMEO against AlphaFold2's 0.88, and perplexity correlates with
structural accuracy at about $-0.99$ across model sizes.

Variant interpretation is therefore the best supported of the three uses, with an important qualification. Of the
roughly 71 million possible human missense variants only about 0.1% are expert-classified, and of the more than
4 million seen in people only 2% are annotated, so a model that orders that backlog is valuable. AlphaMissense
classifies 89% of the 71 million and reaches an area under the curve above 0.9 on ClinVar, but its labels came from
population frequency rather than clinical data, and its authors say explicitly that it is not for direct clinical use.
So the claim should be "reprioritises variants of uncertain significance", not "interprets variants".

Enzyme design is partly supported. ESM3 generated esmGFP, differing from the nearest known fluorescent protein at 96 of
229 positions, so generation of a working novel protein is real; but it took two rounds of 96 candidates and the target
was a protein family with abundant training data. A genuinely new enzyme is the opposite case, and the models are
weakest exactly there: ESMFold's accuracy tracks its own perplexity, and a CASP14 target at perplexity 16.6, close to
the no-knowledge value of 20, was predicted badly. Novelty is where the signal runs out.

Ranking candidates by potency is not supported. Zero-shot scores are rankings, not energies, affinities or rates;
nothing in these results converts a model score into a dissociation constant or a turnover number. ESMFold was not
trained on complexes and matches AlphaFold-Multimer's accuracy category for only 53.2% of chain pairs, so a
protein-protein interface is also outside what it was shown.

What to ask for: the model's perplexity on the specific sequences in question, since that is the best available
indicator of whether they are in distribution; held-out performance on assays and protein families not in the training
data, rather than a benchmark average; for variants, prospective agreement with expert classification rather than
retrospective ClinVar performance; and for potency, measured values against predicted ones on compounds or variants
chosen after the model was frozen.`,
          rubric: [
            'Identifies ranking and prioritisation as what the evidence supports, citing ESM-1v\'s 0.510 average Spearman and its parity with the best alignment-based method',
            'Qualifies the clinical use with the uncertain-variant backlog numbers (0.1% of 71 million expert-classified, 2% of over 4 million observed) and with the population-frequency training signal and the authors\' own caveat',
            'Treats design as partly supported, citing esmGFP (96 of 229 positions different, two rounds of 96 candidates) while noting that accuracy tracks perplexity and collapses on unfamiliar sequences',
            'Rejects potency ranking because the outputs are rank scores rather than absolute quantities, and notes the weakness on complexes (53.2% of chain pairs)',
            'Asks for specific evidence: perplexity on the target sequences, held-out families and assays, prospective rather than retrospective validation, and measured versus predicted values',
          ],
          solution: `The whole topic reduces to one trade. Dropping the alignment buys speed, coverage and the ability
to carry knowledge between families; it does not buy anything about proteins unlike those in the archive, and it never
produces an absolute number.`,
        }
      },
    },
  ],
  sources: [
    {
      title:
        'Lin, Akin, Rao, Hie, Zhu, Lu et al. (2023), "Evolutionary-scale prediction of atomic-level protein structure with a language model", Science 379:1123-1130 (preprint text read)',
      url: 'https://www.biorxiv.org/content/10.1101/2022.07.20.500902v3.full',
      detail:
        'ESM-2 trained from 8 million to 15 billion parameters by masked language modelling on sequences alone, no MSA; UniRef sampling even across about 43 million UniRef50 clusters drawn from about 138 million UniRef90 sequences, with about 65 million unique sequences seen over training. Held-out perplexity at 270K steps falls from 10.45 (8M) to 6.37 (15B). Validation perplexity correlates with TM-score at about −0.99 (CASP14) and −1.00 (CAMEO); contact precision from attention maps correlates with atomic TM-score at 0.96 (CASP14) and 0.99 (CAMEO). ESMFold TM-score 0.83 (CAMEO) and 0.68 (CASP14), against AlphaFold2 with MSA and templates at 0.88 and 0.85, and RoseTTAFold 0.82 on CAMEO; AlphaFold and RoseTTAFold run without an MSA fall well below ESMFold. Speed: 14.2 s for a 384-residue protein on one V100, about 6× faster than one AlphaFold2 model and up to about 60× on short sequences; sensitive MSA search alone can exceed 10 minutes. ESM Metagenomic Atlas: about 617 million MGnify90 proteins (20-1024 residues) folded in about two weeks on roughly 2,000 GPUs; about 365 million (59%) at good confidence, about 225 million (36%) high, about 113 million very high. In a random million high-confidence structures, 76.8% have under 90% identity to any UniRef90 sequence, 3.4% no significant UniRef90 match, 12.6% no PDB structure with TM-score above 0.5, and 10.4% both. Limitations: within 0.05 lDDT of AlphaFold2 on just over half of proteins; accuracy tracks language-model perplexity (CASP14 target T1074 at perplexity 16.6 predicted poorly); single-sequence performance without the language model falls to 0.58 lDDT on CAMEO; not trained on complexes, matching AlphaFold-Multimer\'s DockQ category for 53.2% of chain pairs; only predictions above pLDDT 0.9 approach experimental accuracy. The TM-score figures were re-checked against preprint v3, the version matching the Science publication, which states them verbatim: "ESMFold achieves an average TM-score of 0.83 on CAMEO and 0.68 on CASP14" and "AlphaFold2 achieves 0.88 and 0.85 on CAMEO and CASP14 respectively", with ESMFold lDDT 0.83 against AlphaFold2 0.85 on CAMEO. The published Science abstract (Europe PMC, read 12 December 2026) confirms ">617 million metagenomic protein sequences, including >225 million that are predicted with high confidence" but gives no TM-scores, so the accuracy table rests on the preprint text.',
    },
    {
      title:
        'Meier, Rao, Verkuil, Liu, Sercu & Rives (2021), "Language models enable zero-shot prediction of the effects of mutations on protein function", NeurIPS 34 (preprint text read)',
      url: 'https://www.biorxiv.org/content/10.1101/2021.07.09.450648v1.full',
      detail:
        'ESM-1v: 650 million parameters, trained on 98 million UniRef90 sequences (2020-03 release) with no experimental function data; an ensemble of five seeds. Zero-shot scoring compares the probability of the mutant amino acid with the wild type using masked marginals, with no task-specific training or gradient updates. Tested on 41 deep mutational scanning datasets from Riesselman et al. (10 validation, 31 test): average absolute Spearman ρ of 0.510 zero-shot, rising to 0.537 with spiked unsupervised fine-tuning; it beats DeepSequence on 17 of 41 datasets and a paired t-test finds no statistically distinguishable difference between the averages; it is the best of the protein language models on 33 of 41. Limitations noted: methionine over-predicted at the first position, naive MSA fine-tuning overfits, and performance depends on pre-training data clustering.',
    },
    {
      title: 'DeepMind, "A catalogue of genetic mutations to help pinpoint the cause of diseases" (AlphaMissense, 19 September 2023)',
      url: 'https://deepmind.google/discover/blog/a-catalogue-of-genetic-mutations-to-help-pinpoint-the-cause-of-diseases/',
      detail:
        'AlphaMissense covers all 71 million possible missense variants, classifying 89% as likely pathogenic or likely benign: 57% likely benign, 32% likely pathogenic, 11% uncertain. About 0.1% of the 71 million have been confirmed by human experts; of the more than 4 million missense variants seen in humans, only 2% have expert pathogenic or benign annotations. It is a fine-tuned AlphaFold, with training labels drawn from variants seen in human and closely related primate populations (common treated as benign, never-seen as pathogenic), not from clinical or experimental pathogenicity data. On ClinVar it outperformed other computational methods with auROC above 0.9; across experimental assays on 25 proteins it had the highest mean Spearman correlation, near 0.5; a threshold matched to known disease variants gave 90% precision. The predictions are not designed for direct clinical use and should be read alongside other evidence. Published as Cheng et al., Science 381:eadg7492.',
    },
    {
      title: 'EvolutionaryScale, "ESM3: simulating 500 million years of evolution with a language model"',
      url: 'https://www.evolutionaryscale.ai/blog/esm3',
      detail:
        'ESM3 reasons jointly over sequence, structure and function: all three tracks are tokenised, partly masked and predicted, with hundreds of millions of synthetic data points (predicted structures and functions) supplementing sparse experimental annotation. 98 billion parameters, trained with over 1 × 10²⁴ floating-point operations. Larger models solve harder atomic-coordination design tasks and benefit more from alignment. esmGFP: a first batch of 96 generated candidates included several that fluoresced, among them a dim one (B8); a second batch of 96 generated from B8 included C10, esmGFP, with brightness similar to natural GFPs. esmGFP differs from the closest known fluorescent protein at 96 of 229 amino acids, about 58% identity. The "over 500 million years" figure comes from comparing that identity with pairs of natural GFPs of similar identity and their divergence times, so it is an analogy from sequence identity rather than a measurement. Published as Hayes et al., Science (2025).',
    },
    {
      title: 'ProteinGym benchmark leaderboard',
      url: 'https://proteingym.org/benchmarks',
      detail:
        'Attempted 12 December 2026 and blocked by this workspace (the fetch required a permission grant that was not given), so no current leaderboard figures are used in this topic. A reader with access should check whether the ESM-1v versus alignment-based comparison still holds on the larger current benchmark.',
    },
    {
      title: 'RCSB PDB holdings API (data.rcsb.org/rest/v1/holdings/current/entry_ids), queried 12 December 2026',
      url: 'https://data.rcsb.org/rest/v1/holdings/current/entry_ids',
      detail: '264,460 released PDB entries, used only for the comparison with the ESM Metagenomic Atlas.',
    },
  ],
}
