import { num } from '../answers'
import type { Topic } from '../types'

/**
 * AI science models: what the new OpenAI and Google systems do.
 *
 * Local constants, all with sources in `sources`:
 * - LABBench2 (Edison Scientific / FutureHouse / Broad, May 2026): 1,912 tasks; LitQA3 168, PatentQA 121,
 *   TrialQA 120, SourceQuality 150, DbQA2 86, SuppQA2 125, ProtocolQA2 125, SeqQA2 400, CloningQA 14, FigQA2 303,
 *   TableQA2 300. Moving from LAB-Bench to LABBench2 drops model accuracy by 26% to 46% across subtasks.
 * - BixBench (FutureHouse, 2025): over 50 real analysis scenarios, nearly 300 open-answer questions; best
 *   accuracy about 17% open-answer; frontier models no better than random in multiple-choice mode.
 * - Protocol QA (Anthropic, October 2025): Claude Sonnet 4.5 0.83, human baseline 0.79, Sonnet 4 0.74,
 *   multiple choice with 10-shot prompting.
 * - GPT-Rosalind (OpenAI, 16 April 2026; out of research preview 11 September 2026): beats GPT-5.4 on 6 of 11
 *   LABBench2 tasks; Dyno Therapeutics evaluation, best of ten submissions above the 95th percentile on prediction
 *   and about the 84th on generation, against 57 historical human expert scores.
 * - AI co-scientist (Google, 19 February 2025): Gemini 2.0, Supervisor plus six agents; 15 expert-curated goals,
 *   11 rated for novelty and impact; KIRA6 in KG-1; liver fibrosis organoids p < 0.01; cf-PICI rediscovery.
 * - C2S-Scale 27B (Google + Yale, 15 October 2025): 27 billion parameters; over 4,000 drugs screened in two
 *   contexts; silmitasertib (CX-4945); about 50% increase in antigen presentation in combination with low-dose
 *   interferon; 10-30% of hits already in the literature.
 * - CellGemma (Google DeepMind, 1 December 2026): Gemma 4 E4B base, over 564 million cell states, about 20,000
 *   gene tokens, Apache 2.0; claims nearly 50% more true biological signal than a simple statistical average and
 *   the only model in its study to beat the population average on all 32 benchmark evaluations; GPNMB screen over
 *   about 20,000 genes and 15,000 drugs with over a million virtual simulations.
 * - Claude for Life Sciences (Anthropic, 20 October 2025): connectors and a single-cell QC skill.
 */
const LABBENCH2_TASKS = 1912
const CLONINGQA_TASKS = 14
const BIXBENCH_QUESTIONS = 296
const PROTOCOLQA_HUMAN = 0.79
const CELLGEMMA_GENES = 20000
const CELLGEMMA_DRUGS = 15000

/** Probability of at least `k` successes in `n` fair coin flips. */
function atLeast(k: number, n: number): number {
  let total = 0
  for (let i = k; i <= n; i++) total += choose(n, i)
  return total / 2 ** n
}
function choose(n: number, k: number): number {
  let result = 1
  for (let i = 1; i <= k; i++) result = (result * (n - k + i)) / i
  return result
}

export const aiScientists: Topic = {
  id: 'l8-ai-scientists',
  level: 8,
  unit: 'ai',
  title: 'AI science models: what the new OpenAI and Google systems do',
  summary:
    'GPT-Rosalind, the AI co-scientist, C2S-Scale and CellGemma: what each one takes in, what it puts out, what was measured against what baseline, and which of the headline numbers has ever been checked by anybody outside the company that published it.',
  prereqs: ['l8-virtual-cell'],
  minutes: 26,
  confidence: 'contested',
  why: `Suppose a computer wins a biology exam and a headline calls it a scientist. What evidence would persuade
you that it had discovered something? Read each result with an eye on who set the test and what counted as
success.`,
  body: [
    {
      kind: 'text',
      md: `Two completely different kinds of thing get announced under the same headline, and conflating them is the single
commonest error in reading this field.

**A model of biological data** takes measurements in and puts measurements out. Evo 2 takes DNA and returns a
probability. State takes a cell and a perturbation and returns an expression profile. These have ground truth: you can
hold out data and score them, which is what the previous two topics did.

**A research system** takes a question in natural language and puts out text, code, a plan or an analysis. There is no
held-out expression profile to compare against. Scoring it means either a question-answering benchmark, which measures
something adjacent to the real task, or an expert reading the output, which is a judgement, or an experiment, which is
slow and rare.

Both are useful. Only the first has a well-posed scoring problem, and almost all the money and the press attention is on
the second.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A model that predicts a measurement can be wrong in a way you can count. A system that writes a research plan
can only be wrong in a way somebody has to judge. Everything confusing about this topic follows from that difference.`,
    },
    {
      kind: 'text',
      md: `## The benchmarks, before the products

You cannot read a claim like "leading performance on BixBench" without knowing what BixBench is, so here are the three
benchmarks the announcements actually cite.

**LAB-Bench and LABBench2.** LAB-Bench, from the non-profit laboratory FutureHouse, asks a model the kinds of question a
biologist asks during a working day: find the paper, read the figure, troubleshoot the protocol, design the cloning. Its
2026 successor, LABBench2, holds **1,912** tasks in eleven families, by the counts in its own Table 1; its abstract
rounds that to "nearly 1,900". The family counts matter, and here is why:

| Family | Tasks | What it asks |
|---|---|---|
| SeqQA2 | 400 | Reasoning over DNA and protein sequences |
| FigQA2 | 303 | Reading figures: 101 figures, each asked three ways (retrieve it, read it from a PDF, read it as an image) |
| TableQA2 | 300 | Reading tables: 100 tables, each asked three ways |
| LitQA3 | 168 | Finding and understanding literature |
| SourceQuality | 150 | Judging how good a source is |
| ProtocolQA2, SuppQA2 | 125 each | Troubleshooting protocols; reading supplementary material |
| PatentQA, TrialQA | 121, 120 | Patents; clinical trials |
| DbQA2 | 86 | Querying databases |
| **CloningQA** | **14** | End-to-end design of a cloning experiment, checked in software |

Moving from LAB-Bench to LABBench2 costs accuracy across the board: the paper reports "model-specific differences in
accuracy ranging from **−26% to −46%**" across subtasks. It does not say whether those are percentage points or
relative reductions, which changes what they mean by a lot, so treat the direction as the finding and the size as
unresolved. Either way it tells you how much of the earlier benchmark's apparent progress came from the questions being
easy to retrieve rather than hard to do.

**BixBench**, also from FutureHouse. Over **50** real computational-biology analyses with nearly **300** open-ended
questions: the model gets data and a notebook and has to produce an answer. The reported result is the one to remember.
Best accuracy, open-answer: about **17%**. In multiple-choice mode, frontier models were **no better than random**.

**Protocol QA.** A multiple-choice test of whether a model understands laboratory protocols. In Anthropic's October 2025
reporting, Claude Sonnet 4.5 scored **0.83** against a **human baseline of 0.79**, up from 0.74 for the previous model,
with ten worked examples in the prompt. Note what is missing: a multiple-choice test has a chance floor, and neither
the number of options nor a random-guessing score is given, so 0.83 cannot be placed between chance and perfect the way
the AUROCs of the previous topics could.

Notice what these measure. Answering questions about research is not doing research. A system can pass Protocol QA above
the human level and still be useless in a laboratory, and the 17% on BixBench is the closest thing here to a measurement
of real work.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Best open-answer accuracy on BixBench: about 17%. Multiple-choice: no better than random.** When somebody
says a model does computational biology, this is the number the field has for it.`,
    },
    {
      kind: 'check',
      prompt: `One system wins a multiple-choice exam. Another suggests an explanation that makes a successful prediction
about new data. Which result bears more directly on discovery, and what might still be missing?`,
      explanation: `The prediction tests an idea against evidence beyond the question set. Check whether the data really were
unseen, whether a simpler explanation predicted the same thing, and how many other guesses failed.`,
    },
    {
      kind: 'text',
      md: `## OpenAI: GPT-Rosalind

Announced on **16 April 2026** and described by OpenAI as its frontier reasoning model built to support research across
biology, drug discovery and translational medicine. It left research preview on 11 September 2026 and is available to
eligible organisations through a trusted-access programme, with published pricing from 5 October 2026. The name is for
Rosalind Franklin, whose X-ray diffraction images of DNA gave the double helix its dimensions.

**What it does**, as OpenAI describes it: evidence synthesis, hypothesis generation, experimental planning, multi-step
research tasks, literature review, interpreting sequence to function, and data analysis. A free Life Sciences research
plugin for OpenAI's coding tool connects it to over 50 scientific tools and data sources.

**What was measured.** Three things, all reported by OpenAI, none independently published.

| Claim | What it says | What to notice |
|---|---|---|
| BixBench | Leading performance among models with published scores | No number is given |
| LABBench2 | Beats GPT-5.4 on **6 of 11** tasks, largest gain on CloningQA | 6 of 11 is what a coin does; CloningQA has 14 tasks |
| Dyno Therapeutics (the partner company that ran it) | On unpublished RNA sequences, **best of ten** submissions ranked above the **95th percentile** on prediction and about the **84th** on generation, against **57** historical human expert scores | Best-of-ten is not one attempt |

The 6-of-11 result is the one worth doing arithmetic on. If two models were exactly equally good and each task family
were a coin flip, one of them would win at least 6 of 11 half the time. That does not mean GPT-Rosalind is no better than
its predecessor; it means this particular statistic carries almost no information, and the accompanying detail, that the
largest gain was on a family with fourteen tasks, carries less.

The Dyno result is the most interesting of the three because the sequences were unpublished, so the model could not have
memorised them, and because it is scored against real human experts. It is also best-of-ten, which inflates a score by an
amount that depends entirely on the variance of the attempts, and that variance is not reported.`,
    },
    {
      kind: 'text',
      md: `## Google: the AI co-scientist

Announced **19 February 2025**. It is not a new model but a system built on Gemini 2.0, Google's general-purpose model
family, arranged as several **agents**, meaning copies of the model given tools and a loop to run in. A Supervisor turns
a research goal into a plan and allocates work to six specialists: Generation, Reflection, Ranking, Evolution, Proximity
and Meta-review. Ideas are generated, criticised, ranked against each other in tournaments, and recombined.

**In:** a research goal in plain language, optionally with the scientist's own seed ideas and feedback. **Out:**
hypotheses, a research overview, and experimental protocols.

**How it was scored, and the problem with that.** The headline internal metric is an **Elo** rating, the chess-style
number that rises when you beat a rated opponent. Here the opponents are the system's own other hypotheses, in its own
tournaments, judged by itself. Google states plainly that this is an automatic evaluation and not based on independent
ground truth. Higher Elo did correlate with higher accuracy on a general science question set, which is weak external
support.

The external evidence is an expert panel. Seven domain experts curated 15 open research goals; on 11 of them the
experts rated the system's output higher for novelty and impact than other models' and preferred it. The authors note
the sample was small.

**The three wet-lab case studies**, which are the real evidence:

- **Drug repurposing in acute myeloid leukaemia.** Three predicted drugs were tested; one, KIRA6, inhibited the
  viability of KG-1, an acute myeloid leukaemia cell line, at clinically relevant concentrations, and the result held
  across several leukaemia lines.
- **Liver fibrosis.** Suggested epigenetic targets showed anti-fibrotic activity in human liver organoids, small
  self-organising tissue-like cultures grown from stem cells, with all suggested treatments reaching a p-value below 0.01 against
  a fibrosis-inducing negative control and an inhibitor positive control. A p-value below 0.01 means an effect that
  large would turn up by chance in fewer than one of a hundred such experiments if the treatment did nothing.
- **Antimicrobial resistance.** Given a topic the collaborating group had worked on but not published, the system
  independently proposed that a class of mobile genetic elements extends its host range by interacting with diverse
  phage tails. This matched the group's findings. But the experiments had already been done before the system was run,
  and the literature it drew on was open access, so this is a **rediscovery**, not a prediction later confirmed.

That distinction is worth holding on to. A rediscovery demonstrates that the reasoning path was available in the
literature, which is genuinely informative about how much is sitting unread in the literature. It is much weaker
evidence than a prospective prediction, because the finding existed, in some form, in the inputs.`,
    },
    {
      kind: 'text',
      md: `## Google and Yale: C2S-Scale, and a cell written as a sentence

**Cell2Sentence** is a representation trick worth understanding on its own. Take a cell's expression profile and write it
as an ordered list of its most active genes, highest first. That list is a sequence of words, so a language model can
read it, and everything a language model knows about text, including how to follow an instruction, comes along for free.

**C2S-Scale 27B**, announced **15 October 2025**, is a 27-billion-parameter model built on Google's open Gemma family and
developed with Yale. Its demonstration was a deliberately constructed question rather than a benchmark, which makes it a
good example of what these systems are for.

The question: find a drug that acts only *in context*. Specifically, one that increases **antigen presentation**, the
process by which a cell displays fragments of its internal proteins on its surface so that immune cells can inspect them
and kill it if the fragments look wrong, but only where a low level of **interferon**, a signalling protein cells release
when they sense infection, is already present. A drug like that would make a tumour visible to the immune system where
the immune system was already paying some attention, and do nothing elsewhere.

The model screened over **4,000** drugs in two simulated contexts, one with the immune signal and one without, and
predicted that **silmitasertib**, an inhibitor of the enzyme CK2, would strongly raise antigen presentation in the
immune-positive context and barely act in the neutral one. What Google says had not been reported is the link itself:
that inhibiting CK2 with silmitasertib raises antigen presentation. The claim is about the drug and the effect, not
about the drug pairing, and it is Google's own literature search rather than an independent one.

**What the laboratory found.** In human neuroendocrine cell models, cells that release hormones in response to nerve
signals, which the model had not seen in training: silmitasertib alone did nothing, low-dose interferon alone had a
modest effect, and the combination produced a marked increase, about **50%**, in antigen presentation. Controls were the
two single agents and the immune-neutral context; smaller models could not resolve the context dependence.

Two honest details from Google's own write-up: **10-30%** of the screen's hits were already described in the literature,
which is the right way to report a screen, and the result is called an early first step needing further preclinical and
clinical validation.`,
    },
    {
      kind: 'text',
      md: `## Google DeepMind: CellGemma

Announced **1 December 2026**, and the most directly comparable thing to the previous topic's models. CellGemma is built
on Gemma 4 E4B, reads cells as Cell2Sentence lists using about **20,000** dedicated whole-gene tokens, and was trained on
over **564 million** cell states. For a drug it also reads the molecular structure; for a gene or cytokine target it
reads the local protein interaction network.

**In:** a baseline cell state, from a patient tumour, an immune cell or a cell line, plus a drug, an immune signal or a
genetic change, including combinations of genetic changes. **Out:** the predicted shift in gene activity relative to the
typical average response, as a compact list of genes moving up and down. It runs on a single workstation graphics card
and the weights are released under the Apache 2.0 licence, which permits commercial use.

**The claims, and why the phrasing matters.** Google reports that CellGemma captures nearly **50% more true biological
signal** than a simple statistical average, and that it is the only model in its study to beat the population average
across all **32** benchmark evaluations.

Read that against the previous topic and it is a striking piece of reporting, in both directions. On the good side, the
baseline named is the right one: the population average is the same trivial predictor that beat most of the Virtual
Cell Challenge on error, and claiming to beat it on all 32 evaluations is a claim about the thing that actually matters.
On the other side, "true biological signal" is not a standard metric with a definition you can look up, the figures come
from a preprint written by the model's authors, the announcement names no other baseline and gives no score for any one
of the 32 evaluations, it lists no limitations, and as of December 2026 no independent evaluation had appeared.

**The wet-lab demonstration** is the strongest part. The target was GPNMB, a protein found on the surface of some tumour
cells and the target of an experimental **CAR-T** therapy, in which a patient's own immune T cells are engineered to
carry a receptor that recognises a chosen surface protein and kill the cell displaying it. The problem with GPNMB is that
many tumours display too little of it for the therapy to grip. CellGemma was used to screen about **20,000** human genes
and **15,000** drugs, over a million simulated perturbations, for anything that would raise GPNMB.

Several prioritised drugs did raise GPNMB protein in thyroid cancer cell lines that had started with little or none,
and tumour cells pretreated with those drugs were then killed by GPNMB CAR-T cells where the CAR-T cells alone were
not, followed by live-cell microscopy over 48 hours. Google calls this a proof of concept, and does not name the drugs
or say how many of the prioritised candidates worked.`,
    },
    {
      kind: 'text',
      md: `## Anthropic and the plumbing case

**Claude for Life Sciences**, announced **20 October 2025**, is the clearest example of a different bet: not a biology
model at all, but a general model wired into the tools biologists already use. The connectors announced were Benchling
(electronic laboratory notebooks), BioRender (figures), PubMed (literature), Wiley's Scholar Gateway (peer-reviewed
content), Synapse.org (shared datasets) and 10x Genomics (single-cell and spatial analysis). The first scientific skill
shipped was quality control and filtering of single-cell RNA sequencing data following community best practice, which is
precisely the unglamorous step the single-cell topic described.

The benchmark offered is the Protocol QA figure above: 0.83 against a human baseline of 0.79.

It is worth separating the two bets explicitly, because they imply different things about where value accrues. One bet is
that biology needs new models trained on biological measurements. The other is that the models are already good enough
and the bottleneck is access to data, tools and context. Both bets are being funded, and the second one is much cheaper.`,
    },
    {
      kind: 'text',
      md: `## A table to read any of these announcements with

| Question | Why it decides the answer |
|---|---|
| Model of data, or research system? | Only the first has held-out ground truth |
| What goes in, what comes out? | "Accelerates discovery" describes no input and no output |
| Measured against what baseline? | Population average, simple statistics, previous model, or nothing |
| Who measured it? | Every headline figure in this topic is company-reported |
| What is the *n*? | 14 tasks, 11 task families, 15 research goals, 3 drugs tested |
| One attempt or best of several? | Best-of-ten inflates by an unreported amount |
| Prospective or retrospective? | A rediscovery had its answer in the inputs |
| Did anything happen at a bench? | And in what, a cell line, an organoid, an animal, a person |

Applied to this topic, the honest summary as of December 2026 is short. Real, measured, bench-confirmed results exist: silmitasertib with
low-dose interferon, the GPNMB drugs with CAR-T, KIRA6 in leukaemia lines. Every one is a cell line or an organoid, none
is a drug, and all were confirmed by the group that generated the prediction. Real benchmark progress exists too, and the
benchmark that most resembles research work sits at 17%.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The failure mode to watch for is not fraud, it is the missing comparator. Nothing in this topic is fabricated.
Almost everything in it is quoted without the baseline, the sample size, or the fact that the measurer sells the thing
measured. Level 9 asks what all of this changes about drug discovery, where the comparator is a clinical trial and the
sample size is a few hundred patients.`,
    },
  ],
  worked: {
    problem: `An announcement says a new research model "beats the previous generation on 6 of 11 benchmark task
families". Suppose the two models were in truth exactly equally capable, so that each family is decided by chance.
(a) What is the probability that one named model wins at least 6 of the 11? (b) The announcement adds that the largest
gain was on a family containing 14 tasks. What does that do to the claim?`,
    steps: [
      '(a) With 11 independent fair comparisons, the number of wins is binomial with $n = 11$, $p = 0.5$.',
      'Because 11 is odd, there are no ties, so the 2,048 equally likely outcomes split exactly in half.',
      '$P(\\text{at least } 6) = 1024/2048 = 0.5$.',
      '(b) One family of 14 tasks means a few questions decide the largest reported gain.',
      'A 14-task family moves by 7 percentage points when a single task flips.',
    ],
    answer: `**50%.** Winning 6 of 11 is exactly what a coin does half the time, so by itself the statistic distinguishes
nothing. This is not evidence the model failed to improve: the underlying scores may be much better, and the paired
comparison hides them. It is evidence that the sentence chosen for the announcement carries no information. And on (b),
a 14-task subtest is one where four or five correct answers constitute the headline, which is why the family sizes in
LABBench2 are worth looking up before reading any claim about it.`,
  },
  problems: [
    {
      id: 'coin-flip-tasks',
      make(rng) {
        const wins = rng.pick([6, 7, 8, 9])
        const total = 11
        const probability = atLeast(wins, total) * 100
        return {
          kind: 'numeric',
          prompt: `A model is reported to beat the previous generation on ${wins} of ${total} benchmark task families. If the two models were
exactly equally capable, so each family were decided by a coin flip, what is the probability that one named model wins at
least ${wins} of the ${total}? Give a percentage.`,
          answer: probability,
          unit: '%',
          tolerance: 0.03,
          hint: 'Binomial with n = 11 and p = 0.5: add the chances of exactly 6, 7, ... 11 wins.',
          solution: `Summing the binomial terms for ${wins} to ${total} successes out of ${total} at $p = 0.5$ gives
${num(probability / 100)}, i.e. ${num(probability)}%. For 6 of 11 the answer is exactly 50%, because 11 comparisons cannot
tie and the outcomes split evenly, which is why "wins on 6 of 11" is a sentence with no information in it.`,
        }
      },
    },
    {
      id: 'bixbench-correct',
      make(rng) {
        const accuracy = rng.pick([17, 25, 40])
        const questions = rng.pick([BIXBENCH_QUESTIONS, 300])
        const correct = Math.round((accuracy / 100) * questions)
        return {
          kind: 'numeric',
          prompt: `A computational-biology benchmark poses ${questions} open-answer questions drawn from real published analyses. A model
scores ${accuracy}%. How many questions did it answer correctly, to the nearest whole question?`,
          answer: correct,
          unit: 'questions',
          tolerance: 0.03,
          solution: `${accuracy}% of ${questions} = ${num(correct)} questions. The published best open-answer score on
BixBench is about 17%, roughly 50 of 296: the benchmark that most resembles doing the work is the one where models do
worst, and that gap is the single most useful fact for reading any claim about AI doing science.`,
        }
      },
    },
    {
      id: 'protocol-qa-margin',
      make(rng) {
        const model = rng.pick([0.83, 0.86, 0.9])
        const human = rng.pick([PROTOCOLQA_HUMAN, 0.74])
        const relative = ((model - human) / human) * 100
        return {
          kind: 'numeric',
          prompt: `On a multiple-choice test of laboratory protocol understanding, a model scores ${model} where the comparison baseline scores
${human}. By what percentage does the model exceed the baseline, relative to the baseline's own score?`,
          answer: relative,
          unit: '%',
          tolerance: 0.03,
          solution: `(${model} − ${human}) ÷ ${human} = ${num((model - human) / human)}, i.e. ${num(relative)}%. The
published pair is 0.83 against a human baseline of 0.79, about 5% relative: a real result, and a much smaller one than
"above human level" suggests. The test is also multiple choice with worked examples in the prompt, not a laboratory.`,
        }
      },
    },
    {
      id: 'cloningqa-share',
      make(rng) {
        const family = rng.pick([CLONINGQA_TASKS, 86, 400])
        const percent = (family / LABBENCH2_TASKS) * 100
        return {
          kind: 'numeric',
          prompt: `A research benchmark holds ${LABBENCH2_TASKS.toLocaleString('en-US')} tasks in eleven families. One family contains ${family} tasks. What
percentage of the whole benchmark is that family?`,
          answer: percent,
          unit: '%',
          tolerance: 0.03,
          solution: `${family} ÷ ${LABBENCH2_TASKS.toLocaleString('en-US')} = ${num(family / LABBENCH2_TASKS)}, i.e. ${num(percent)}%. In the real benchmark the
cloning-design family holds 14 tasks, under 1% of the benchmark, and it is the family named as carrying the largest reported gain in
one 2026 product announcement. A single task is 7% of that family.`,
        }
      },
    },
    {
      id: 'harder-benchmark-drop',
      make(rng) {
        const original = rng.pick([0.5, 0.6, 0.72])
        const drop = rng.pick([26, 36, 46])
        const newScore = original * (1 - drop / 100)
        return {
          kind: 'numeric',
          prompt: `A model scores ${original} on a research benchmark. A revised version of the same benchmark, with the same task types but
realistic inputs instead of clean ones, costs models ${drop}% of their accuracy. What does the model score on the revised version?`,
          answer: newScore,
          unit: 'accuracy',
          tolerance: 0.03,
          solution: `${original} × (1 − ${drop / 100}) = ${num(newScore)}. Read the prompt's convention carefully,
because it is the one the real benchmark leaves open: LABBench2 reports accuracy differences of −26% to −46% across
subtasks without saying whether they are percentage points or relative reductions. On the relative reading the prompt
specifies, ${original} becomes ${num(newScore)}; had the ${drop} meant percentage points it would have become
${num(original - drop / 100)} instead. Either way, a good part of the first benchmark's apparent progress came from the
inputs being tidy rather than the reasoning being right.`,
        }
      },
    },
    {
      id: 'screen-coverage',
      make(rng) {
        const simulations = rng.pick([1e6, 5e6])
        const grid = CELLGEMMA_GENES * CELLGEMMA_DRUGS
        const percent = (simulations / grid) * 100
        return {
          kind: 'numeric',
          prompt: `A virtual screen covers about ${CELLGEMMA_GENES.toLocaleString('en-US')} genes and ${CELLGEMMA_DRUGS.toLocaleString('en-US')} drugs, and reports
${simulations.toLocaleString('en-US')} simulated perturbations. What percentage of all gene-and-drug pairs does that cover?`,
          answer: percent,
          unit: '%',
          tolerance: 0.03,
          hint: 'The full grid is every gene paired with every drug.',
          solution: `The full grid is ${CELLGEMMA_GENES.toLocaleString('en-US')} × ${CELLGEMMA_DRUGS.toLocaleString('en-US')} = ${num(grid)} pairs.
${simulations.toLocaleString('en-US')} ÷ ${num(grid)} = ${num(percent)}%. "Over a million simulations" sounds exhaustive and is a
thin slice of the full grid. The announcement does not say whether the genes and the drugs were screened separately or
as combinations, and a million runs is far too few for the latter, so that is the first thing to ask.`,
        }
      },
    },
    {
      id: 'elo-against-itself',
      make() {
        return {
          kind: 'choice',
          prompt:
            'A multi-agent research system reports a rising Elo rating for its hypotheses as it is given more compute. What does that rating establish?',
          options: [
            'Only that the system\'s own ranking agent prefers its later hypotheses to its earlier ones; the comparison has no external ground truth, as its authors state.',
            'That the hypotheses are more likely to be correct, since Elo is a calibrated probability.',
            'That the system now outperforms human experts, since the human Elo is fixed at 1,500 by convention.',
            'Nothing at all, because Elo cannot be computed without a large number of games.',
          ],
          correct: 0,
          solution:
            'The tournaments are internal and the judge is the system. Google says plainly that this is an automatic evaluation not based on independent ground truth. It is not worthless: a rating that rises with compute shows the critique-and-refine loop is doing something consistent, and higher Elo did correlate with accuracy on an external question set. But it is self-assessment, and expert ratings on 15 research goals, 11 of them scored, are the external evidence, with a sample the authors themselves call small.',
        }
      },
    },
    {
      id: 'best-of-ten',
      make() {
        return {
          kind: 'choice',
          prompt:
            'An evaluation reports that the best of ten submissions from a model ranked above the 95th percentile of 57 human expert scores. What does "best of ten" change?',
          options: [
            'It raises the reported score by an amount that depends on how variable the ten attempts were, and that variability is not reported, so the single-attempt performance is unknown.',
            'Nothing, since taking the best of several attempts is how human experts work too.',
            'It makes the result stronger, because beating experts ten times running is harder than beating them once.',
            'It invalidates the result, because any model will eventually produce a good answer given enough attempts.',
          ],
          correct: 0,
          solution:
            'Best-of-n reporting measures the top of a distribution, not its centre, and the gap between them is the variance, which was not published. It is a legitimate way to use a model when you can tell good output from bad, which in sequence design you often can. It is not comparable to a single human attempt, and the right follow-up question is the single-attempt score.',
        }
      },
    },
    {
      id: 'rediscovery',
      make() {
        return {
          kind: 'choice',
          prompt:
            'A research system was given a topic a laboratory had worked on but not published, and independently proposed the mechanism the laboratory had already found experimentally. How should this be weighted?',
          options: [
            'As a rediscovery: it shows the reasoning path was reachable from the open literature, which is informative, but weaker than a prediction made before the experiment and confirmed after.',
            'As the strongest possible evidence, since the system had no access to the unpublished result.',
            'As worthless, since the answer was already known to someone.',
            'As a prospective prediction, because the finding was unpublished at the time the system was run.',
          ],
          correct: 0,
          solution:
            'The experiments were already complete when the system was run, and the literature it drew on was open access, so the finding was latent in its inputs. That is a real and interesting result about how much sits unread in the literature. It is not the same as a prediction that was then tested, which is the evidence that would settle the question, and it is the comparison the announcement does not draw.',
        }
      },
    },
    {
      id: 'evidence-strength-order',
      make() {
        return {
          kind: 'order',
          prompt:
            'Put these kinds of support for an AI-generated biological claim in order, weakest evidence first.',
          items: [
            'The claim is plausible and no comparison is given',
            'The system scores well on a question-answering benchmark',
            'A virtual screen ranks the prediction highly',
            'The prediction is confirmed in a cell type the model was not trained on, by the group that made it',
            'An independent group confirms the prediction in a living animal',
            'The prediction is confirmed prospectively in a human trial',
          ],
          solution:
            'Each step adds something the one before it lacks: a comparator, then a measurement of a different task, then a measurement in the model\'s own terms, then a measurement in biology, then independence, then a human. Everything bench-confirmed in this topic sits at the fourth rung: a cell line or an organoid, confirmed by the group that made the prediction.',
        }
      },
    },
    {
      id: 'read-the-announcement',
      make() {
        return {
          kind: 'explain',
          prompt: `A company announces a model that "predicts how cells respond to any drug, capturing 50% more biological
signal than existing approaches, and has already identified a new cancer therapy pathway". Work out what you would need
before taking a position on it, and say which parts of the sentence are checkable.`,
          modelAnswer: `Take the three clauses separately. **"Predicts how cells respond to any drug":** ask what goes in
and what comes out, and in which cell types, since a model trained on cancer cell lines has no standing in tissue.
**"50% more biological signal than existing approaches":** ask what the metric is, since "biological signal" has no
standard definition, and above all what the baseline is. If the comparison is against other deep models it says little;
if it is against the population average or the cell mean it is the right comparison and a real claim, because the
previous topic showed that trivial predictor beating most of a 300-team competition. Then ask how many evaluations, who
ran them, and whether anyone outside the company has reproduced it; in this field the answer to the last is usually no.
**"Identified a new cancer therapy pathway":** ask what was tested, in what, and by whom. A prioritised drug raising a
target protein in a cancer cell line, with cells then killed by an engineered immune cell, is a genuine proof of concept
and is several steps short of a therapy: no animal, no patient, no independent replication, and typically no statement of
how many prioritised candidates failed. The checkable parts are the metric, the baseline, the number of evaluations and
the experiment; the unfalsifiable parts are "any drug" and "biological signal".`,
          rubric: [
            'Separates what goes in and out from the performance claim',
            'Asks what baseline the improvement is measured against, and notes the population average is the right one',
            'Notes the figures are company-reported and asks for independent replication',
            'Distinguishes a cell-line proof of concept from a therapy, and asks how many candidates failed',
          ],
          solution: `All three clauses correspond to real published work, and all three are quoted in a form that removes
the comparator. The habit is the same one the last two topics built: find the baseline, find the sample size, find who
measured it, and find out whether anything happened at a bench.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'OpenAI, "Introducing GPT-Rosalind" (16 April 2026; update 11 September 2026)',
      url: 'https://openai.com/index/introducing-gpt-rosalind/',
      detail:
        'Described as OpenAI\'s frontier reasoning model built to support research across biology, drug discovery and translational medicine, named after Rosalind Franklin; announced 16 April 2026; left research preview 11 September 2026 and available globally to eligible organisations through trusted access, with published pricing from 5 October 2026. Tasks described: evidence synthesis, hypothesis generation, experimental planning, multi-step research tasks, literature review, sequence-to-function interpretation, data analysis. Reported results: leading performance on BixBench among models with published scores (no number given); beats GPT-5.4 on 6 of 11 LABBench2 tasks, largest gain on CloningQA; Dyno Therapeutics RNA sequence-to-function evaluation on unpublished sequences, best of ten submissions above the 95th percentile on prediction and about the 84th percentile on generation against 57 historical human expert scores. Free Life Sciences research plugin for Codex connecting to over 50 scientific tools and data sources. Named customers include Amgen, Novo Nordisk, Thermo Fisher, Moderna, NVIDIA, Allen Institute, Benchling and UCSF School of Pharmacy. All figures are OpenAI\'s own evaluations; the page links no independently published scores. Access gated with safeguards against biological misuse.',
    },
    {
      title: 'Edison Scientific, FutureHouse & Broad Institute (2026), "LABBench2: an improved benchmark for AI systems performing biology research", arXiv 2604.09554',
      url: 'https://arxiv.org/pdf/2604.09554',
      detail:
        'arXiv 2604.09554, submitted 4 February 2026, v2 of 5 May 2026; authors Laurent, Bou, Pieler, Igoe, Andonian, Narayanan, Braza, Sanchez Vassopoulos, Steenwyk, Lash, White and Rodriques. The abstract says "nearly 1,900 tasks" and the body "more than 1,900 total tasks"; Table 1 sums to 1,912. Five categories and eleven subtask families: LitQA3 168, PatentQA 121, TrialQA 120, SourceQuality 150, DbQA2 86, SuppQA2 125, ProtocolQA2 125, SeqQA2 400, CloningQA 14, FigQA2 303, TableQA2 300. CloningQA asks for end-to-end molecular cloning designs including reagents and protocol steps across restriction-ligation, Gibson assembly and Golden Gate, checked in silico. FigQA2\'s 303 is 101 figures in three presentation modes (retrieve, pdf, img) and TableQA2\'s 300 is 100 tables in the same three modes, so the distinct-item count is a third of the task count. On the move from LAB-Bench to LABBench2, section 3.1 says "Across all task families and models, we observe a consistent drop when moving from LAB-Bench to LABBench2, with model-specific differences in accuracy ranging from -26% to -46%"; the paper nowhere states whether these are percentage points or relative reductions, and the Figure 1 caption does not clarify.  tool access helps most on literature and patent/trial tasks; DbQA2 remains among the hardest; retrieval-based variants perform very poorly. No absolute per-model accuracies in the page text. On the original LAB-Bench CloningScenarios set the authors say performance has risen to match or surpass human level, with caveats about that human evaluation.',
    },
    {
      title: 'Mitchener et al. (2025), "BixBench: a comprehensive benchmark for LLM-based agents in computational biology", arXiv 2503.00096',
      url: 'https://arxiv.org/abs/2503.00096',
      detail:
        'Over 50 real-world scenarios of biological data analysis with nearly 300 associated open-answer questions; two evaluation modes, open-answer and multiple-choice; best accuracy about 17% in open-answer mode, and frontier models no better than random in multiple-choice mode; GPT-4o and Claude 3.5 Sonnet tested in an open-sourced custom agent framework. No numeric random/majority baseline given on the page.',
    },
    {
      title: 'Gottweis & Natarajan, Google Research, "Accelerating scientific breakthroughs with an AI co-scientist" (19 February 2025)',
      url: 'https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/',
      detail:
        'Multi-agent system on Gemini 2.0: a Supervisor agent plus Generation, Reflection, Ranking, Evolution, Proximity and Meta-review agents, with web search and specialised models for grounding; input a research goal in natural language with optional seed ideas and feedback, output hypotheses, a research overview and experimental protocols; self-play scientific debate, ranking tournaments, an evolution step and recursive self-critique, with performance rising with test-time compute. Elo ratings come from its own tournaments and are an auto-evaluation not based on independent ground truth; higher Elo correlated with higher accuracy on GPQA diamond questions. Seven domain experts curated 15 open research goals; on 11 goals experts rated its outputs higher for novelty and impact and preferred them, with the authors noting the small sample. Validations: three predicted AML drug repurposing candidates tested, KIRA6 inhibiting KG-1 viability at clinically relevant concentrations and holding across multiple AML lines; liver fibrosis epigenetic targets with anti-fibrotic activity in human hepatic organoids, all suggested treatments p < 0.01 against a fibrosis-inducer negative control and inhibitor positive control; cf-PICI host-range hypothesis independently proposed, matching experiments completed before the system was used, drawing on decades of open-access literature. Access via a Trusted Tester Program. Stated needs: better literature review, factuality checking, external cross-checks, better auto-evaluation and larger expert evaluation.',
    },
    {
      title: 'Google, "How a Gemma model helped discover a new potential cancer therapy pathway" (15 October 2025)',
      url: 'https://blog.google/technology/ai/google-gemma-ai-cancer-therapy-discovery/',
      detail:
        'C2S-Scale 27B, a 27-billion-parameter single-cell foundation model built on Gemma and developed with Yale. Dual-context virtual screen of over 4,000 drugs for a conditional amplifier of antigen presentation acting only where low-level interferon is present; predicted the CK2 inhibitor silmitasertib (CX-4945) would strongly increase antigen presentation in the immune-context-positive setting and have little effect in the neutral one, a link Google says had not been reported. 10-30% of the screen\'s hits were already known in the literature. Validation in human neuroendocrine cell models not seen in training: silmitasertib alone no effect on MHC-I, low-dose interferon alone a modest effect, the combination a marked synergistic increase of roughly 50% in antigen presentation; smaller models could not resolve the context-dependent effect. Called an early first step needing further preclinical and clinical validation; model on Hugging Face, code on GitHub, preprint on bioRxiv.',
    },
    {
      title: 'Google, "CellGemma: predicting cell responses to help accelerate cancer research" (1 December 2026)',
      url: 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/',
      detail:
        'Open foundation model built on Gemma 4 E4B, described as one-sixth the size of the previous year\'s 27B model (no exact parameter count published); trained on more than 564 million cell states; handles small-molecule drugs, cytokines, CRISPR genetic perturbations including combinations, and real-world treatments from patient tumour datasets. Input a baseline cell state plus an intervention, with cells represented as "cell sentences", ordered lists of active genes, using about 20,000 dedicated whole-gene tokens, drugs paired with molecular structure and gene/cytokine targets with local protein networks; output the predicted shift in gene activity relative to the typical average response. Claims nearly 50% more true biological signal than a simple statistical average, a baseline the page says existing models have struggled to beat, and that it is the only model in the study to beat the population average across all 32 benchmark evaluations; other baselines are not named and no individual scores are given. Runs on a single modern workstation GPU; Apache 2.0, weights on Hugging Face. Validation: genome-wide screen of nearly 20,000 human genes and 15,000 drugs with over a million virtual simulations to raise GPNMB expression; several prioritised drugs increased GPNMB protein in thyroid cancer cell lines with low or undetectable GPNMB, and drug-pretreated tumour cells were eliminated by GPNMB CAR T cells where CAR T cells alone were not, described as a lab proof of concept; drug names and success counts not given. Related preprint: "Predicting transcriptional responses to diverse perturbations with CellGemma". No limitations section on the page.',
    },
    {
      title: 'Google DeepMind, CellGemma model page',
      url: 'https://deepmind.google/models/gemma/cellgemma/',
      detail:
        'Confirms Gemma 4 E4B architecture, cell-sentence input with nearly 20,000 gene tokens, molecular structure for drugs and local protein networks for gene and cytokine targets; outputs differential gene expression and observed-versus-predicted responses; claims it beats the population average across all 32 benchmark evaluations in the study and is the only model to do so; no parameter count, no training cell count, no individual scores, no limitations listed, licence not stated on this page.',
    },
    {
      title: 'Anthropic, "Claude for Life Sciences" (20 October 2025)',
      url: 'https://www.anthropic.com/news/claude-for-life-sciences',
      detail:
        'Not a biology model: a general model with connectors and skills for life-science work. Claude Sonnet 4.5 scored 0.83 on Protocol QA against a human baseline of 0.79, with Sonnet 4 at 0.74; multiple choice with 10-shot prompting, detailed in the Sonnet 4.5 system card pages 132-133; similar improvement reported on BixBench with no numbers given; no LAB-Bench results. New connectors: Benchling, BioRender, PubMed, Wiley Scholar Gateway, Synapse.org, 10x Genomics, alongside existing Google Workspace, Microsoft, Databricks and Snowflake connectors. First scientific skill: single-cell-rna-qc, quality control and filtering of single-cell RNA-seq data following scverse best practice. Described tasks: literature review and hypothesis generation, drafting study protocols, SOPs and consent documents, bioinformatics analysis, and regulatory drafting. Available through Claude.com and AWS Marketplace.',
    },
  ],
}
