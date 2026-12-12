> Independent review of the "AI" unit of Level 8, 12 Dec 2026. I did not write these topics. Every finding marked
> **Changed** was applied directly in `src/course/level8/`. Findings marked **Unchanged** are reported for the author's
> judgement. Nothing outside the six files was edited.

# Independent review: Level 8, the AI unit

Scope: the six topics committed as `a4f9c08` — `alphafold.ts`, `protein-design.ts`, `protein-language-models.ts`,
`dna-models.ts`, `virtual-cell.ts`, `ai-scientists.ts` — checked against `CONTENT.md` (including "Assume nothing the
learner hasn't been shown") and each topic's `scope` in `src/course/plan.ts`.

Method. Every number in prose, tables, callouts, worked examples and problem solutions was recomputed in Python:
GDT_TS as the mean of four cutoff percentages, the pLDDT→lDDT line, residue-coverage shares and their ratios, the
PDB/AlphaFold-DB ratio, binder and enzyme hit rates and their inverses, $\lceil\ln(1-c)/\ln(1-p)\rceil$,
$k_{cat}/K_M$ from $k_{cat}$ and $K_M$ in µM, occupancy $C/(C+K_d)$, perplexity as a reciprocal probability and
$\log_2$ as bits per residue, Metagenomic-Atlas counts against their shares, esmGFP identity, window-as-a-fraction-of-
the-genome, tokens per parameter, AUPRC lift against a base rate, phage hit rates, lift-over-a-common-baseline ratios
$(1+a)/(1+b)-1$, interaction rates, cost grids, the binomial $P(\ge k$ of $11)$, and benchmark family shares. **Three
were wrong**: the 1 Mb context window as a share of the genome (out by a factor of ten, in two places), the serine-
hydrolase round table (a round missing, which made a flat result look like a rising one), and the Evo 2 BRCA1 AUPRC
(the preprint's 0.86 rather than the published 0.88).

Every generator was run at 400 seeds and the output read: answer range and distinctness, non-finite and zero answers,
duplicate options, correct-index validity, units, LaTeX leaking outside math spans (allowing for spans that cross a
newline, which the parser joins before parsing — this is what makes a naive scan produce dozens of false positives),
float artefacts, unbalanced `$`, and paragraph length. One real LaTeX leak was found (`3{,}600` rendered literally in
`mpnn-speed`), no float artefacts reached any rendered string, and seven paragraphs ran past `CONTENT.md`'s four-
sentence limit.

Primary sources opened: Watson et al. 2023 full text on PMC (the part the writers could not reach), Jumper et al. 2021
(recycling and self-distillation), Abramson et al. 2024, the Lauko 2025 PDF, the ESM-2 preprint v3 (the version
matching the Science paper) plus the published Science abstract via Europe PMC, the Evo 2 Nature full text on PMC
(PMC13128491) and its Europe PMC record, AlphaGenome's and State's and RFantibody's and Ahlmann-Eltze's Europe PMC
records, VCBench and AmbiModBench (newly found), the Arc State/Stack/VCC-2025/VCC-2026 pages, Turbine's write-up, the
OpenAI GPT-Rosalind page, Google's C2S-Scale and CellGemma pages, Anthropic's Claude for Life Sciences page, the
LABBench2 and BixBench arXiv pages and PDF, the EMBL-EBI AlphaFold release notes and partnership announcement, the WHO
EUL status table, the EMA Skycovion page, Neoleukin's SEC-filed press release, and the live RCSB holdings API. Two
pages refused: `nature.com` for the Evo 2 article (reached via PMC) and `link.springer.com` for a 2026 translational-
medicine review (left out; nothing rests on it). `proteingym.org` remains blocked, as the topic's own source note says.

Overall: this is the strongest unit in the level, and the honesty discipline is the best thing in it. The baseline-and-
floor habit (`dna-models`' AUPRC table with its "AUPRC quoted without its base rate is not a number", `virtual-cell`'s
lift arithmetic, `ai-scientists`' "every headline figure in this topic is company-reported") is exactly what the topics
were asked for, and it is applied consistently rather than decoratively. The substantive problems were the three
arithmetic errors above; a misreading of what the RFdiffusion paper means by "conservative"; a Skycovione paragraph
that reported the commercial collapse but not the regulator's view that the vaccine could not have been authorised; a
wet-lab validation inside Evo 2's own Nature paper that the topic omits while saying generation was checked in software
only; the Denvis comparison carrying more weight than one unreviewed preprint can bear, now balanced by a second
independent preprint that finds the opposite sign; the Turbine 300-data-point figure relabelled as "training signal"
when 150 of it is evaluation; and about a dozen metrics, methods and objects used before the learner had met them,
AUROC and Pearson and embeddings among them.

## Summary

| File | error | misleading | nit | assumes knowledge |
|---|---|---|---|---|
| alphafold.ts | 0 | 2 | 3 | 2 |
| protein-design.ts | 0 | 4 | 3 | 3 |
| protein-language-models.ts | 0 | 1 | 3 | 3 |
| dna-models.ts | 2 | 2 | 2 | 1 |
| virtual-cell.ts | 1 | 1 | 3 | 3 |
| ai-scientists.ts | 0 | 1 | 4 | 1 |
| **Total** | **3** | **11** | **18** | **13** |

---

## alphafold.ts

**1. Misleading — the AlphaFold DB size, and the flagged 200M/260M contradiction, resolved.** Body, opening block
(l. 50-52) and the database block (l. 191-198). The topic gave "more than 214 million" against the PDB and said the
site's "over 260 million" could not be sourced, so "take 200-214 million". There is a sourceable current figure: the
PDBe release notes (read 12 Dec 2026) give v4 = 214,683,829 and **v6 = 241,070,489** including 40,054 isoforms,
synchronised with UniProt release 2025_03 in October 2025. The 214 million is two releases old. **Changed:** the
opening now gives 241,070,489 against the PDB's 264,460 and a ratio of about 900 to 1 (recomputed: 911); the database
block gives v4 and v6 with dates, says the front page's "over 260 million" is reconciled nowhere EMBL-EBI publishes,
and adds the fact that makes the moving count intelligible — entries follow UniProt, so v6 *added* 65.7 million and
*removed* 39.3 million. The release-notes page was added as a source. The 260 million is still unexplained; see
"Could not verify".

**2. Misleading — recycling run "four times".** Body, l. 156. The paper's Fig. 4b caption says "Domain GDT trajectory
over 4 recycling iterations and 48 Evoformer blocks" and "48 Evoformer blocks comprise one recycling iteration", and
the text reports a trajectory of 192 intermediate structures, which is $4\times48$. So four is the number of *passes*,
not the number of repeats after the first. **Changed** to "run again on its own output, for four passes in all", with
the 192 = 4 × 48 arithmetic given as the evidence; the `pipeline-order` item was changed to match.

**3. Assumes knowledge — Pearson correlation, used as the unit's main statistic and never defined.** Body, l. 177-179.
"a Pearson correlation of 0.76" is the first correlation coefficient in the prerequisite chain: the only earlier gloss
in the course is in `level6/aging.ts`, which is not a prerequisite of anything here, and these six topics then quote
Pearson, Spearman and rank correlations constantly. **Changed:** one short paragraph defining it (1, 0, $-1$) at first
use, with a line saying why the scale is worth fixing now. Because every other topic in the unit descends from this one
through `prereqs`, the gloss covers the unit.

**4. Assumes knowledge, and a missing baseline — PoseBusters.** Body, AlphaFold 3 table (l. 229-239 before). The 76%
appeared in a table row with no statement of what PoseBusters is, what "within 2 Å" is measured relative to, or what it
beat; "single-residue glycans attached correctly" did not say by what criterion. **Changed:** a short paragraph says
what the set is and that success means the ligand within 2 Å pocket-aligned r.m.s.d.; the table gained a "Measured how"
column; the glycan rows now name the same 2 Å criterion (confirmed in the paper: "we report accuracy as the percentage
of successful predictions (pocket r.m.s.d. < 2 Å)"); the antibody row names FoldBench as the benchmark and says the
antibody figures use 1,000 seeds against five elsewhere; and the ligand row carries the comparators the paper actually
gives — AF3 greatly outperforming AutoDock Vina ($P = 2.3\times10^{-13}$) and RoseTTAFold All-Atom
($P = 4.5\times10^{-25}$) — plus Chai-1 at about 77% from the EMBL-EBI page. I did not invent percentages for Vina or
RFAA: the paper's text gives the significances, not the numbers (see "Could not verify").

**5. Nit — two generators left the scale ambiguous.** `gdt-from-counts` (l. 327) and `plddt-to-lddt` (l. 370) asked for
a GDT_TS and an lDDT-Cα with no unit, so 0.708 and 70.8 are both defensible answers and only one is graded right. This
matters more than usual here because `protein-language-models` uses the 0-to-1 spelling of the same score.
**Changed:** both prompts now say "on the 0-to-100 scale".

**6. Nit — paragraph length.** Two paragraphs ran to six sentences. **Changed:** split.

*Checked and right:* CASP14's 68 targets in 96 evaluation units, 97 groups, >67,000 predictions; median GDT_TS 92.4 and
87.0 free-modelling; two thirds of units above 90; z-score sums 244.0 (average 2.65, which implies 92 targets counted,
consistent) against BAKER's 90.8/0.99 and "only four targets"; r.m.s.d.95 0.96/2.8 Å and 1.5/3.5 Å over 87 domains, and
the definition of r.m.s.d.95 as five rounds of alignment keeping the best 95%; 1.6 Å as "the width of an atom"; the
pLDDT bands and the calibration line $0.997p-1.17$ with $r = 0.76$ over 10,795 chains; 350,000 (355,993) self-
distillation sequences and the 30 April 2018 training cutoff; 17% / 58% / 35.7% of human-proteome residues and the
"roughly doubled" (2.1×) and "more than tripled" (3.4×) readings; 80% of χ₁ rotamers above pLDDT 90; the 2024 Nobel
split; glycan 46.1% (n = 167) and 42.1% (n = 131 clusters); 4.4% chirality violations; the cereblon and GPCR
conformational biases; Pak 2023's $-0.17$, 0.02 and ~0.17; the ATP/haem family-recognition result; the MSA-depth 30/100
thresholds; Marks 2011's 15 proteins of 48-258 residues, 12 at 2.7-4.8 Å, ~1,000-sequence alignments, the transitivity
argument and the 5 Å contact definition excluding pairs within five positions; the live PDB count, which I re-queried
and which is exactly 264,460; the worked example's 70.8 and every generator's arithmetic.

## protein-design.ts

**7. Misleading — what the 19% is, and what the authors mean by "conservative".** Body, l. 139-152, the funnel table,
the `success-rate-meaning` option and solution, and the `platform-claim` model answer and rubric. Two problems. The
topic said designs "bound at or above half the strength of a known binder", which reads as half the affinity; the paper
(full text, read 12 Dec 2026) defines success as "binding at or above 50% of the maximal response for the positive
control", screened at 10 µM — a signal threshold in one assay, not an affinity. And the topic attributed the authors'
word "conservative" to the bar being low; the paper calls the estimate conservative for a different reason, that some
designs yielded too little protein to be screened and still count in the denominator. **Changed** in all five places:
the definition is now the paper's, with "that is a signal threshold in one assay, not an affinity, and it counts weak
binders" stated separately from the authors' own reason for calling the figure conservative.

**8. Misleading — the 19% had no baseline, and the paper does supply one.** Body, l. 153-162 (new). The writers flagged
the per-target breakdown as unverified. It is not in the article text at all — the text gives binders for all five
targets and the per-target rates appear only in Fig. 6b, which the text does not state. What Fig. 6b's caption *does*
give is the per-target success rate of the same group's **earlier** method with the same AlphaFold2 filter: HA 0%,
IL-7Rα 2.2%, InsR 5.5%, PD-L1 3.7%, TrkA 1.5%. That is the right comparator for 19% and the topic had none.
**Changed:** those five figures are now in the body and the number callout, with the point that one target had
previously yielded nothing. I also separated the two improvement claims that were sitting next to each other: 19%
against 0-5.5% is a factor of four to twenty, while the authors' "two orders of magnitude" is against the unfiltered
Rosetta campaigns that screened tens of thousands of sequences per hit. Both are the authors comparing their new work
with their own old work, which the topic now says.

**9. Misleading — the serine-hydrolase table skipped the round that did not improve.** Body, l. 211-220. The table ran
1.6% → 5.2% → 73%, which reads as a rising series. The paper has four rounds, and the third is the interesting one: "Of
132 round 3 designs, 111 (84%) displayed FP probe labeling, 20 hydrolyzed 4MU substrates (18%)" and "two designs (1.5%)
displayed multiple turnover activity". Scaling the pipeline up did *not* raise the rate of properly working designs:
1.5% against round one's 1.6%. **Changed:** round three is now a row, with both numerators, and a paragraph saying what
it means — that the fourth round's four-state PLACER filter, not more designs, is what changed the rate. This also
resolves the writers' flag about the two denominators: both the 2 and the 20 are out of the 132 designs made, and the
paper's own "18%" is 20/111, the FP-labelled subset, not 20/132 (which is 15%). The paper is internally inconsistent
here; the topic now says so.

**10. Misleading — "comparable to or better than natural proteases" hedged a strong result into mush.** Body, l. 224-
232, and the `catalytic-efficiency` solution. The design's $2.2\times10^5$ is 62× α-chymotrypsin's 3,530 and 361×
subtilisin's 610. "Comparable to or better than" understates that by a lot, while "500-fold short" of
acetylcholinesterase is 454-fold. **Changed:** the design is now stated as about 450-fold short of a natural enzyme on
its own substrate and about 60 and 360 times *faster* than those two proteases on an activated ester, with the caveat
that the substrates differ in every pairing — which is the honest version in both directions. The problem's solution
was corrected to match (it still said "competitive").

**11. Misleading — the Skycovione paragraph reported the commercial collapse and not the regulatory one.** Body,
l. 243-258. The topic said "the European application was withdrawn in September 2023" among a list of demand problems.
The EMA's own page (read 12 Dec 2026) says the company withdrew on 1 September 2023 citing commercial reasons, but that
the agency had unresolved concerns about the product's quality and about the validation of the immune-response assays,
judged a conditional authorisation inappropriate, and gave the provisional opinion that the vaccine could not have been
authorised. That is material to a topic whose point is how thin the designed-protein clinical record is. **Changed:**
the EMA's account is now given, with the one-country scope of the approval spelled out, and the EMA page added as a
source. In the same pass: the WHO dates are now primary (EUL 16 June 2023, delisted 16 May 2024, from the WHO EUL/PQ
status table rather than Wikipedia); the phase 3 result is labelled for what it is, an immune-response comparison
against another vaccine rather than a count of infections prevented; and NL-201's discontinuation is dated to
14 November 2022 from Neoleukin's own SEC-filed press release ("is discontinuing development of NL-201", board
restructuring approved 12 November), which replaces the Wikipedia month. The `platform-claim` model answer was updated
to match.

**12. Nit — a LaTeX leak outside a math span.** `mpnn-speed` solution, l. 427: "divided by 3{,}600 s in an hour" is not
inside `$...$`, so it renders literally as `3{,}600`. This is the only one in the unit. **Changed** to "the 3,600 s".

**13. Nit — `occupancy-from-kd` could print 100% and claimed more than occupancy delivers.** l. 497-500. At
$K_d = 1.15$ pM and $C = 10^{-7}$ M the answer is 99.9989%, which `num()` at three figures printed as "1" and "100%";
and the closing line said the 275 nM / 1 pM difference "matters so much more than the ratio suggests", which is not
true of a function of $C/K_d$. **Changed:** four significant figures, and the sentence now says occupancy depends only
on $C/K_d$ and that the 240,000-fold span is what decides saturation.

**14-16. Assumes knowledge.** "**de novo**", used from l. 202 onward and in the clinical section, was never glossed —
**changed**, one clause ("Latin for from scratch"). **ESMFold** appeared in the three-jobs table two topics before it is
introduced, and `protein-design`'s only prerequisite is `l8-alphafold` — **changed**, a parenthetical saying what it is
and where it is covered. **IL-7Rα, PD-L1 and TrkA** were listed bare while haemagglutinin got a gloss — **changed**,
one clause each.

**17. Nit — paragraph length.** The $k_{cat}/K_M$ paragraph ran to seven sentences. **Changed:** split into three.

*Checked and right:* Top7's 93 residues, two helices on a five-stranded sheet, 1.2 Å from the design model; ProteinMPNN
52.4% against Rosetta 32.9% on 402 native backbones and 1.2 s against ~259 s per 100 residues (ratio 216, rendered as
"about 220 to 1"); 73 of 96 soluble and 9 → 247 mg/L; 40%/none against 88%/27.7% on cyclic oligomers; the ~200
denoising steps and eight sequences per backbone; up to 600 residues generated and ~400 reproduced, 9 of 18 soluble;
42.5% TIM barrel and 54.1% NTF2 in silico with at least 8 of 11 TIM barrels made; 608 assemblies with at least 87
matching and a 15 nm icosahedron; 23 of 25 motif-scaffolding problems against 19 and 15; 95 designs per target ("95
were selected for each target for experimental characterization"); HA_20 at 28 nM with a 2.9 Å cryo-EM structure at
0.63 Å; 55 of 96 p53 designs with detectable binding at 10 µM and the best two at 0.5 and 0.7 nM (I added the paper's
600 nM for the natural p53 peptide, which is the comparator that makes 0.5 nM mean something); 2 of 129, 10 of 192 and
8 of 11; $k_{cat}/K_M = 0.057/0.26\,\mu\mathrm{M} = 2.2\times10^5$; 60,000× the earlier cysteine design; Skycovione's
4,037 participants, ~3× antibodies, 3,787 of 10 million doses; the PD-L1 miniprotein's 79 residues, 1.15 pM, 1.77 Å
structure at 0.564 Å, three patients, NCT06383598, April-May 2024; RFantibody in *Nature*, which I confirmed as Bennett
et al., Nature 649:183-193, online 5 November 2025, mid-nanomolar, four of five by electron microscopy, and the Xaira
conflict the topic already discloses; the worked example's 8000 → 240 → 18 and $(1-0.19)^{95} = 10^{-8.7}$; every
generator's arithmetic. **The clinical-record claim the task asked me to verify holds: as of 12 December 2026 no de
novo designed protein is approved as a therapeutic.** I searched for a 2026 approval and for new designed-protein
clinical entries and found none; the only approval remains the designed *scaffold* in Skycovione.

## protein-language-models.ts

**18. Assumes knowledge, and a missing floor — AUROC.** Body, l. 196-200. "an area under the receiver operating curve
above 0.9" was the first use of AUROC in the prerequisite chain (`dna-models`, which defines it properly with its
no-skill value, comes *after* this topic), it had no floor, and the metric's name was mangled: it is the receiver
operating *characteristic* curve. **Changed:** the name is corrected, AUROC is defined as the chance of ranking a
pathogenic variant above a benign one, 0.5 is named as no skill and 1.0 as perfect, and "90% precision" now says what
precision means.

**19. Assumes knowledge — "embeddings", which the plan's scope asks for by name.** The plan's scope for this topic is
"what embeddings capture (contacts, fitness)", and the word appeared nowhere in the topic; meanwhile `dna-models` and
`virtual-cell`, both downstream, use it freely, and the only other mention in the course is inside one solution in
`l8-single-cell`, which is not in `dna-models`' prerequisite chain. **Changed:** a paragraph at l. 92-98 defines an
embedding and makes the point that matters commercially — you can keep the embeddings, throw the output away, and train
a small model on top, which means labels were used somewhere. That paragraph is what `dna-models`' BRCA1 section and
`virtual-cell`'s representation results now rest on.

**20. Assumes knowledge — pLDDT on a 0-to-1 scale.** Body, l. 259-262. "Only the very high confidence band, above 0.9,
approaches experimental accuracy" never named the quantity and silently switched to ESMFold's 0-to-1 convention after
the previous topic spent a table on the 0-to-100 one. **Changed:** names pLDDT and both scales.

**21. Misleading — the ESM3 figures were not labelled as the company's own.** Body, l. 204-213. Every number in the
section (98 billion parameters, $10^{24}$ FLOPs, the two batches of 96, esmGFP's brightness) comes from
EvolutionaryScale's own announcement; the topic named the company only as "from EvolutionaryScale in 2025" and read
like a neutral report. The task's rule is that company-reported figures are labelled. **Changed:** "from the company
EvolutionaryScale", and a sentence saying the figures are the company's own, from its announcement and its authors'
*Science* paper, with no independent replication of esmGFP published.

**22. Nit — "a thousandfold more parameters".** l. 80. 8 million to 15 billion is 1,875-fold. **Changed** to "nearly
two thousandfold", with the factor given.

**23. Nit — the Atlas table's counts and shares do not multiply out.** l. 131-146. Both columns are the paper's, but
36% of 617 million is 222 million, not the 225 million in the next column, and the `atlas-counts` generator computes
the 222. A learner comparing the two would think one is wrong. **Changed:** one line saying the shares are rounded and
to take the counts as the figures.

**24. Assumes knowledge, and "show it" — a topic whose demonstration is a glowing protein, with no picture.** The
topic had no `media` at all, and `CONTENT.md` asks for a picture where the topic turns on something the learner has
never seen. **Changed:** embedded `pyramidal-neuron-gfp-lee-2006` before the esmGFP numbers, captioned as a real
confocal image of mouse cortex with one cell filled with GFP and red-stained neighbours, and making the point that
matters for the result — the glow is the protein itself, so a generated version can be judged by eye. (GFP itself does
not need a gloss here: `l1-protein-folding`, a prerequisite of `l8-alphafold` and so of this topic, introduces it.)

**25. Nit — the source now records which text the TM-scores came from.** The writers flagged "which values the
published Science version gives". Resolved: preprint **v3**, the version matching the Science publication, states them
verbatim — "ESMFold achieves an average TM-score of 0.83 on CAMEO and 0.68 on CASP14" and "AlphaFold2 achieves 0.88
and 0.85" — so the topic's table is right. The published Science abstract (Europe PMC, read 12 Dec 2026) confirms
">617 million" sequences and ">225 million ... high confidence" but gives no TM-scores. **Changed:** the source URL now
points at v3 and the detail records both, so the next reader does not have to redo this.

*Checked and right:* 20 letters, UniRef90's ~138 million and ~43 million clusters with ~65 million sequences seen;
perplexity 10.45 → 6.37 and the 20/1 bounds; the $-0.99$ to $-1.00$ and 0.96-0.99 correlations; TM-score 0.83/0.68
against 0.88/0.85 and the "strip the alignment from AlphaFold2 and it falls below ESMFold" reading, which is in the
source; 14.2 s, 6×, 60×, >10 min for the search; 617 million folded on ~2,000 GPUs in ~2 weeks and the 76.8% / 3.4% /
12.6% / 10.4% novelty figures; ESM-1v's 650M parameters, 98 million sequences, 0.510 mean Spearman over 41 datasets,
beating DeepSequence on 17 with no distinguishable average — reported in both directions, which is exactly right;
AlphaMissense's 71 million, 0.1%, >4 million at 2%, 32/57/11%, auROC >0.9, ~0.5 Spearman on 25 proteins, 90% precision,
the population-frequency training signal and the authors' own "not for clinical use"; esmGFP's 96 of 229 and 58.1%
identity, and the "500 million years" figure correctly demoted to an analogy from sequence identity; perplexity 16.6 on
T1074; AlphaFold-Multimer's category matched on 53.2% of chain pairs; the worked example's 15.7%, 2.67 bits, 1.65 bits
saved and 495 bits over 300 residues; every generator.

## dna-models.ts

**26. Error — the 1 Mb context window as a share of the genome, out by a factor of ten, in two places.** Body, l. 101-
105, and the `context-fraction` solution. "That is a third of one percent of the human genome" — $10^6/3.1\times10^9$
is 0.0323%, three hundredths of one percent, one part in 3,100. A third of one percent would be 10 Mb. The generator
computes the right value (0.0323%) while its own solution text repeated the wrong description, so the problem
contradicted itself. **Changed** in both places, with the "one part in 3,100" form added because it is the one that
sticks, and the conclusion sharpened ("nothing like enough to hold a chromosome").

**27. Error — the BRCA1 AUPRC is the preprint's, not the published paper's.** Body, l. 138-152, the worked example, the
`what-the-brca1-number-measures` solution, the `read-the-claim` model answer and the `auprc-lift` generator. The
published Nature version (PMC13128491, read 12 Dec 2026) reports **AUROC 0.95 and AUPRC 0.88** on a test set of
**n = 789**, from "a simple ridge regression model trained with Evo 2 embeddings exclusively on BRCA1 variants", and
says it "outperform[ed] zero-shot prediction by Evo 2 40B on the test set". The topic used the preprint's 0.86 and
described the classifier only as "a classifier". **Changed** everywhere to the published pair, with three gains in
honesty: the classifier is named as a ridge regression — "the same kind of simple model the next topic treats as a
baseline", which is a better sentence than the one it replaces, and true; the paper's own statement that supervised
beat zero-shot is quoted, which is stronger evidence for the topic's point than the topic was using; and the lift is
recomputed as 0.88/0.211 = 4.16, still "about four times".

**28. Misleading — the no-skill floor is for a different set than the number it is divided into.** Body, l. 154-164
(new). The 0.21 floor is the base rate of the whole 3,893-variant labelled set, while the published AUPRC is measured
on the 789-variant test split, whose class balance the paper does not give. The lift is right if the split preserved
the proportions and approximate if not. In a topic whose thesis is "an AUPRC quoted without its base rate is not a
number", that gap is worth owning. **Changed:** a paragraph states it, and the `read-the-claim` model answer now asks
for the base rate of the exact split.

**29. Misleading — "Checked in software only ... None of these was synthesised" omits the wet-lab result in the same
paper.** Body, l. 246-266. The Nature abstract says Evo 2 "generates experimentally validated chromatin accessibility
patterns when guided by predictive models and inference-time search", and the full text has it: designed sequences,
synthesised and site-specifically integrated into mouse embryonic stem cell genomes, accessibility measured by
ATAC-seq, experimental AUROCs of **0.92-0.95** for the three letter patterns, with five designs tested in HEK293T and
31 in K562. A reader of the topic as written would conclude that nothing in Evo 2's paper was built, which is wrong,
and the omission *understates* the paper. **Changed:** a block now reports it, with the two qualifications that
actually bound it — the credit is shared, because candidates were scored by separate regulatory predictors and the good
ones kept, and the target is a few kilobases of regulatory DNA rather than an organism — plus the paper's own line that
testing genome-scale designs will require large-scale iterative effort. The AUROC is glossed for this use (over
positions, not over variants). The source detail records the preprint/published difference, since the preprint scored
chromatin designs in silico only.

**30. Nit — ESM-1b and GPN-MSA named bare.** l. 164-170. The three methods that beat Evo 2 on ClinVar carry the
argument, and two of them were just initials. **Changed:** one clause each, with GPN-MSA identified as an
alignment-based DNA model, which is the detail that makes the ranking interesting.

**31. Nit — the Evo 2 citation was a press release.** The source was EurekAlert because `nature.com` refused. The
article is open access on PMC. **Changed:** the source is now Nature 652:1349-1361 (PMID 41781614, online 4 March
2026, record confirmed via Europe PMC) pointing at PMC13128491, with the abstract, the BRCA1 details, the ATAC-seq
validation and the absence of any phage or genome-synthesis experiment recorded in the detail; the EurekAlert release
is kept inside that detail for the figures it confirms.

*The writers' Evo 2 flag is resolved:* the March 2026 Nature version contains **no** bacteriophage work. Its generative
wet-lab result is the chromatin one above; the phage experiment is a separate Arc result and the topic's separate
citation to King & Hie is correct. The EurekAlert release links the phage work as a separate item rather than
describing it, and its own "Method of Research" field reads "Computational simulation/modeling".

*Checked and right:* 4.1-5.0 million variant sites and 10,000-12,000 peptide-altering, and "roughly a quarter of one
percent" (11,000/4.5 million = 0.244%); 7B/40B, 2.4T/9.3T tokens and the 232 tokens per parameter; OpenGenome2's
8.8 trillion with 6.98 trillion eukaryotic ("about 7.0 of 8.8"); the 8,192 → 1M window and StripedHyena 2; the
exclusion of human-infecting pathogens and its measurable consequence; the AUROC and AUPRC definitions and the "AUPRC
has no fixed floor" argument, which is the best piece of writing in the unit; 823/3,070 and 1,156/5,681;
$2^{20} = 1{,}048{,}576$; 5,930 and 1,128 tracks; the ENCODE/GTEx/4D Nucleome/FANTOM5 training set; 25 of 26 published
and 24 of 26 plus 22 of 24 in the preview, with the +3.1% to +17.4% and +6.0% to +25.5% margins on the right sides;
TAL1/MYB; the 100 kb limit, the two species, the non-commercial licence and DeepMind's "not designed or validated for
personal genome prediction"; one second per variant giving 52 days for 4.5 million; ΦX174's 5,386 nt and 11 genes,
14,466 Microviridae sequences, 285 tested and 16 functional (5.61%), 67-392 novel mutations, 13 with mutations in no
known natural sequence, and the resistant-strain cocktails; the Mathur & Sachidanandam workshop paper, correctly
weighted as one unreviewed poster that does not touch the splice results; AlphaGenome as Nature 649:1206-1218, online
28 January 2026, which I confirmed; every generator.

## virtual-cell.ts

**32. Error — the Turbine figure is relabelled.** Body, l. 199-205. "Their estimate of the effective size of the
challenge's **training signal**: roughly 300 usable data points." Turbine's post says "150 training points", "50 for
the leaderboard" and "100 for the final evaluation", "which means 300 effective data points" — so 300 is the whole
challenge and only 150 of it is training. The topic's own source detail had this right; the prose doubled it.
**Changed:** the body now gives 150 / 50 / 100 / 300 with the labels attached, and adds the finding from the same post
that most of their predictive power came from feeding in other people's published Perturb-seq data as features, which
is a sharper version of the topic's point about how little signal the challenge carried.

**33. Misleading — the Denvis comparison carried more weight than one unreviewed preprint can.** Body, l. 216-275. The
writers flagged this, correctly. The topic's reading was "State beats the linear baseline, so the deep model is doing
something", resting entirely on a single-author Research Square preprint. I found a second independent evaluation:
**VCBench** (bioRxiv 10.64898/2026.06.18.733146, 2026, no stated peer-review status, sole affiliation Applied
Scientific Intelligence, Inc.). On the Norman CRISPR-activation dataset, scored by mean per-perturbation correlation of
predicted with measured log-fold changes, it reports the additive baseline at **0.890** ahead of every model tested,
the mean baseline at **0.579**, and State at **0.402** — *below* the mean baseline — and concludes that "simple
baselines match or exceed the best foundation model on four of five dimensions". It also reports, to its credit, that
an earlier configuration of its own gave State 0.949 until a pre-submission audit found a train-test leak.
**Changed:** the heading is now "Three independent evaluations, which do not agree"; VCBench is reported with its
provenance, its metric and its caveats (including that the State run is VCBench's own fine-tuning, not Arc's); and the
conclusion is restated exactly as far as the evidence goes — as of late 2026 no independent evaluation has established
a reproducible advantage for a deep virtual-cell model over a well-tuned simple baseline on single-gene perturbation
response, and the two that tried disagree about the sign — while keeping, undiluted, the thing that is *not* in
dispute: deep models do win on representation, unseen cell types and non-additive combinations. VCBench was added as a
source. (A third preprint, AmbiModBench, arXiv 2609.32527, tests neither State nor GEARS but finds ridge and kernel
ridge giving small positive effects over a training-mean reference while its one neural model does not separate from it
at all. I left it out of the body: it adds nothing the other two do not say, and a fourth unreviewed preprint would
dilute rather than strengthen. It is worth knowing it exists.)

**34. Nit — the 2026 challenge had no stated outcome.** Body, l. 290-299. The topic described the 2026 rules without
saying where the round stood, in a unit whose dated facts matter. The Arc page (read 12 Dec 2026) still says winners
are expected "Mid-late November" and announces none; the test set went out on 22 October and submissions closed on
5 November. **Changed:** one short paragraph records that, as of 12 December 2026, no winners, scores or leaderboard had
been published, and names the question to take to them when they appear.

**35-37. Assumes knowledge.** **GEARS and CPA** carried the independent-benchmark paragraph and the Denvis table as
bare initials — **changed**, each now gets the one clause that makes the comparison legible (GEARS puts genes on a
graph of known relationships so an unseen perturbation can borrow from its neighbours; CPA learns a vector per
perturbation and adds it to the cell), and "foundation model" is defined on first use by reference to the language
models of the previous topics. **Principal-component analysis**, named in the Stack section, got a gloss. **CRISPR
activation**, which my VCBench addition introduced and which no earlier topic covers (`l8-perturb-seq` and `l8-crispr`
are knockdown and knockout only), is glossed where it appears.

**38. Nit — the opening image did not name what it shows.** Caption, l. 65. `CONTENT.md` asks for cell lines to be
named on first use ("HeLa, a human cell line grown in labs since 1951"), and the caption said only "cultured human
cells". **Changed:** names HeLa and the year, says it is a multiphoton fluorescence micrograph, and says which colours
are which, so the sentence that follows ("the models never see anything like it") lands on something specific.

**39. Nit — `genes-per-training-point` drew 55,000 as a count of "distinct perturbations".** l. 380. Turbine's 55,000
for Tahoe-100M is perturbation-by-cell-line combinations (50 lines × ~1,100 perturbations), not distinct perturbations,
and at 55,000 the answer was 0.36 "gene values per training example", which is not the regime the item teaches.
**Changed** to 1,138, Tahoe's own count of conditions, so every value in the grid is a genuine distinct-perturbation
count. The Turbine source detail now records what the 55,000 actually counts.

*Unchanged, reported:* `baseline-lift` draws its "improvement over a cell-mean baseline" from {26, 29, 54, 63}, but 29,
54 and 63 are State's reported gains over the *previous best method*, not over a cell mean. The prompt is self-
contained and hypothetical ("A virtual-cell model improves..."), so the arithmetic asked for is right and the item
teaches what it means to; but a reader who recognises 54% may think the topic attributes it to the wrong baseline.
Worth a look if the topic is revised.

*Checked and right:* 31.1% detectable and the "about two thirds" reading, carried correctly from `l8-perturb-seq`;
5,035 interactions of ~124,000 pairs at 5% FDR = 4.06%; the five baselines and why each is strong; State's 600M
parameters, 16 layers, 167 million cells, 14,420 files, four epochs, and ST's >100 million perturbed cells; Tahoe-100M
(50 lines, 1,138 conditions, 380 drugs), Parse-PBMC (90 cytokines, 12 donors, 18 cell types, ~10M cells),
Replogle-Nadig (2,024 perturbations, four lines); the +54%/+29%, +63%/+47% and +184% gains, correctly labelled as
relative to the best previous method on each dataset; the paper's own negative results (matched the perturbation mean
on some metrics, linear beat it by 20% on DE overlap, context mean by 10% on fold change, noisy datasets excluded) —
reporting those at all is the best decision in the topic; Stack's 149M + 55M, gene module tokens, in-context learning,
Perturb Sapiens at ~20,000 combinations, no published metric values, and the authors' own "less accurate than real
experiments"; the 2025 challenge's H1 cells, ~300,000 profiles, 300 perturbations, >50,000 UMIs per cell, ~1,000 cells
per perturbation, 5,000+ registrants from 114 countries, 1,200+ teams, 300+ final submissions, the three metrics, and
both verbatim Arc quotes ("not yet consistently outperforming naive baselines across all metrics"; "Almost all models
performed worse than baseline on MAE"); BioMap's own "purely AI-based approaches did not consistently outperform
statistical baselines" and the hybrid-wins finding; the 2026 round's six cell lines, six metrics and zero-shot design;
Ahlmann-Eltze as Nature Methods 22:1657-1661 (PMID 40759747), which I confirmed; the 1.26/1.19 lift arithmetic (5.88%)
in the callout, the worked example and `baseline-lift`, where the wrong method (the 7-point difference) is correctly
rejected at the stated tolerance; every generator.

## ai-scientists.ts

**40. Nit — the LABBench2 task total, and what the family counts hide.** Body, l. 93-108. The paper's abstract says
"nearly 1,900 tasks" and its body "more than 1,900 total tasks", while Table 1 sums to 1,912; the topic gave 1,912 flat.
**Changed** to say where 1,912 comes from and what the abstract says. More usefully, Table 1 shows FigQA2's 303 is 101
figures in three presentation modes and TableQA2's 300 is 100 tables in the same three modes, so the distinct-item
count in the two largest families is a third of the task count. In a topic built around "What is the *n*?", that
belonged in the table. **Changed:** both rows now say it.

**41. Misleading — "costs models between 26% and 46% of their accuracy".** Body, l. 109-114, and the
`harder-benchmark-drop` solution. The paper says only "model-specific differences in accuracy ranging from −26% to
−46%" and never says whether those are percentage points or relative reductions; the Figure 1 caption does not
clarify. The two readings differ by a lot (a model at 0.5 lands on 0.37 or on 0.24). **Changed:** the body now quotes
the paper and says the size is unresolved while the direction is the finding; the problem keeps its explicit
convention, which makes it self-contained and which the tolerance correctly enforces (the percentage-point answer is
rejected), and its solution now shows both readings from the drawn values rather than asserting one.

**42. Nit — Protocol QA had no chance floor.** Body, l. 116-123. 0.83 against a human 0.79 on a multiple-choice test
cannot be placed between chance and perfect without knowing the number of options, and Anthropic's page gives neither
that nor a random-guessing score. The topic's own standard, applied two topics earlier to AUROC, demands the floor.
**Changed:** one sentence says exactly what is missing.

**43. Nit — the C2S-Scale novelty claim was slightly wider than Google's.** l. 224-228. The topic said "Google states
this combination had not been reported"; what the page says is that inhibiting CK2 with silmitasertib had not been
reported as enhancing MHC-I expression or antigen presentation — the drug and the effect, not the pairing, and on
Google's own literature search. **Changed** to the narrower claim, with the provenance.

**44. Nit — the CellGemma claims could be pinned down further.** l. 255-262. The topic already says "true biological
signal" is not a standard metric and that the figures are the authors' own. **Changed:** added that the announcement
names no other baseline, gives no score for any one of the 32 evaluations, and lists no limitations — three absences
that are the answer to "what would you ask for".

**45. Assumes knowledge / nit — paragraph length.** Two paragraphs ran to six sentences. **Changed:** split, with the
CellGemma wet-lab result gaining the detail that the killing was shown by live-cell microscopy over 48 hours.

*Checked and right, and this topic needed the least:* the model-of-data versus research-system distinction, which is
the right organising idea and is carried through; LABBench2's eleven family counts, every one of which matches Table 1;
BixBench's >50 scenarios, ~300 open-answer questions, ~17% best open-answer and "no better than random" in multiple
choice; GPT-Rosalind's 16 April 2026 announcement, exit from research preview on 11 September 2026, pricing from
5 October 2026, "outperforms GPT-5.4 on 6 out of 11 tasks" with the largest gain on CloningQA, and the Dyno evaluation
(unpublished RNA sequences, best-of-ten above the 95th percentile on prediction and ~84th on generation against 57
historical human expert scores) — all confirmed on OpenAI's page, all correctly labelled as OpenAI's own; the binomial
analysis of 6-of-11, which is exactly 50% and is the single most useful paragraph in the unit; the AI co-scientist's
19 February 2025 date, Gemini 2.0, Supervisor plus six named agents, the Elo caveat in Google's own words, 15 goals
with 11 rated, KIRA6 in KG-1, the organoid p < 0.01, and the cf-PICI rediscovery correctly weighted as a rediscovery;
C2S-Scale's 15 October 2025, 27B on Gemma with Yale, >4,000 drugs, silmitasertib/CK2, the ~50% increase in human
neuroendocrine models not seen in training, the three arms, and the 10-30% already-known hits; CellGemma's
1 December 2026, Gemma 4 E4B, >564 million cell states, ~20,000 gene tokens, Apache 2.0, nearly 50% more "true
biological signal" than the population average, 32 evaluations, and the GPNMB screen over ~20,000 genes and 15,000
drugs with over a million simulations ending in thyroid lines and CAR-T killing; Claude for Life Sciences' 20 October
2025, the six connectors, the single-cell QC skill, and 0.83/0.79/0.74; 14/1,912 = 0.73%, 1/14 = 7.1%, 0.17 × 296 = 50,
$10^6/3\times10^8$ = 0.33%, and every generator.

## Cross-level: `l9-ai-drug-discovery`'s "From Level 8" table

I did not edit Level 9. Checked row by row against what the six topics now supply.

| Row | Supplied? |
|---|---|
| Protein structure prediction: "Transformed. Accurate structures from sequence in minutes" | Yes. `l8-alphafold` gives CASP14, the proteome coverage and the boundaries; `l8-protein-language-models` gives the runtime that makes "in minutes" concrete (14.2 s for ESMFold, about 6× that for one AlphaFold2 model, plus >10 min of database search) |
| Hit generation and optimisation | Partly, and the row is self-contained: the 60-200 molecules per project is Insilico's figure, introduced in Level 9 itself. Level 8 supplies the designed-protein half (RFdiffusion's 19% and the funnel), not the small-molecule half |
| **Synthesis planning, property prediction, patent-space navigation: "Routine, incremental, real."** | **No.** Nothing in the unit covers synthesis planning or molecular property prediction, and the only trace of patents is PatentQA's 121 tasks in `l8-ai-scientists`' benchmark table. The row is presented as coming "From Level 8" and does not. **Reported, not changed** (it is outside the files I may edit): either Level 9 should drop "From Level 8" for this row and source it itself, or the row should be narrowed to what Level 8 establishes |
| Target selection: "Helped at the margins. Models rank hypotheses from omics and literature" | Yes. `l8-ai-scientists` on the AI co-scientist (hypothesis generation, the internal Elo, 15 goals, the rediscovery) and on C2S-Scale's screen |
| Clinical development: "Barely touched" | Not from Level 8, and does not need to be; it is Level 9's own subject |

Two other cross-level claims check out. `l9-ai-drug-discovery`'s `why` ("Level 8 showed what the models can do: predict
structures, design proteins, read genomes, simulate cells") maps onto the four topics that do exactly that. Its later
reference to "genomics screens of the kind Level 8 described, single-cell maps that say which cell type expresses a
target" is supplied by `l8-perturb-seq` and `l8-single-cell`.

The prerequisite chain inside the unit is sound and I used it: `alphafold` → {`protein-design`,
`protein-language-models`} → `dna-models` → `virtual-cell` → `ai-scientists`, with `virtual-cell` also taking
`l8-perturb-seq`. That is why the Pearson gloss went into `alphafold` and the embedding and AUROC glosses into
`protein-language-models`: each then covers everything downstream. The one place the chain does not help is
`protein-design`, whose only prerequisite is `alphafold`, so it cannot lean on `protein-language-models` for ESMFold —
hence finding 15.

## Could not verify

- **The AlphaFold DB's "over 260 million".** The front page says it, in the same page as "over 200 million". No
  EMBL-EBI release note lists a release of that size; the newest is v6 at 241,070,489, and the 7 October 2025
  EMBL-EBI/DeepMind announcement says only "over 200 million proteins". The topic now uses 241 million and says the
  260 million is unreconciled. If it is a count of something other than database entries (isoform-expanded sequences,
  say), nothing EMBL-EBI publishes says so.
- **The per-target RFdiffusion binder success rates.** Not in the article text; they exist only in Fig. 6b, which a text
  fetch cannot read. What I could extract from the Fig. 6b caption is the *earlier* method's per-target rates, now in
  the topic. The per-target RFdiffusion breakdown needs the figure itself.
- **AutoDock Vina's and RoseTTAFold All-Atom's PoseBusters percentages.** The AlphaFold 3 paper's text gives only the
  significances; the percentages are in a figure. I did not state numbers for them.
- **Whether LABBench2's −26% to −46% are percentage points or relative.** The paper does not say, in the abstract, in
  section 3.1, or in the Figure 1 caption. Flagged in the topic rather than guessed.
- **Protocol QA's chance floor and option count.** Not on Anthropic's page; the detail is said to be in the Sonnet 4.5
  system card pages 132-133, which I did not open. Flagged in the topic.
- **The 2026 Virtual Cell Challenge results.** None published as of 12 December 2026, five weeks after submissions
  closed and about three weeks after Arc's own expected announcement window. Recorded with the date, so the next
  reviewer knows it was checked rather than missed.
- **VCBench's and Denvis's peer-review status.** Neither states one; VCBench refers to a "pre-submission" audit and a
  pre-registered protocol, which suggests it had not been accepted. Both are labelled preprints in the topic.
- **The CellGemma and C2S-Scale preprints themselves.** Both announcements name an accompanying preprint; I worked from
  the announcements, which is what the topic says it does. Nobody outside Google has evaluated either model, which is
  the topic's own point.
- **`contact-sparsity`'s "about 1.5-3 contacts per residue".** Framed as a supposition in the prompt rather than as a
  measurement, and the Marks source gives the contact *definition* but not a per-residue count. Left as a supposition;
  it would need a source to become a claim.
- **The Mathur & Sachidanandam workshop paper's numbers.** The abstract page gives none and the full paper was not
  opened, which the topic's source detail already says.

## Checks run

- `npm run gen:meta` — clean; `src/course/meta.gen.ts` unchanged, since no id, level, unit, title, summary, prereq or
  minutes value was touched.
- `npx tsc --noEmit` — clean, no errors anywhere in the repo.
- `npx vitest run` — 10 files, **2,139 tests passed, 0 failed**, including the graph validation, all generators at 200
  seeds, and the KaTeX render test over every topic in the course.
- `npx vite build` — succeeds; the only warning is the pre-existing chunk-size notice.
- A throwaway audit test (deleted) ran all 40 generators in the unit at 400 seeds checking answer ranges, non-finite and
  zero answers, duplicate and out-of-range options, units, unbalanced `$`, float artefacts, LaTeX outside math spans and
  paragraph length. After the fixes it reports nothing. A second throwaway test (deleted) dumped every numeric
  generator's prompt, answer and solution at two seeds for reading by eye; that is where findings 13, 39 and the
  "competitive" inconsistency in finding 10 came from.
- `git status` shows exactly the six topic files modified. `src/media/catalog.json` was not edited: every catalogue entry
  the unit uses was checked against the file and all four were correct, so the only change needed was a caption.
