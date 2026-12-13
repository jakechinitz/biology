import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** GDT_TS averages the percentage of Cα atoms within these four cutoffs, in Å (Zemla's GDT, as used by CASP). */
const GDT_CUTOFFS = [1, 2, 4, 8] as const
/** AlphaFold's calibration of its own confidence: lDDT-Cα ≈ 0.997 × pLDDT − 1.17 (Jumper et al. 2021, Fig. 2b). */
const PLDDT_SLOPE = 0.997
const PLDDT_INTERCEPT = -1.17
/** Fraction of human-proteome residues AlphaFold predicted with pLDDT > 70 (Tunyasuvunakool et al. 2021). */
const CONFIDENT_FRACTION = 0.58
/** Fraction of residues in human protein sequences covered by experimental structures before AlphaFold (same paper). */
const EXPERIMENTAL_FRACTION = 0.17
/** AlphaFold 3's PoseBusters protein-ligand success rate: share of ligands within 2 Å pocket-aligned r.m.s.d. */
const POSEBUSTERS_SUCCESS = 0.76

/** A whole number with thousands separators, for counts shown exactly outside math. */
function exact(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

/** GDT_TS from the four percentages of Cα atoms within 1, 2, 4 and 8 Å. */
function gdtTs(percentages: readonly number[]): number {
  return percentages.reduce((sum, p) => sum + p, 0) / percentages.length
}

export const alphafold: Topic = {
  id: 'l8-alphafold',
  level: 8,
  unit: 'ai',
  title: 'AlphaFold: structure from sequence',
  summary:
    'Evolution has already run the experiment: a family of related sequences records which residue pairs must stay in contact, and a network trained to read that record plus the structures we have measured now predicts most single proteins to about the width of an atom.',
  prereqs: ['l1-protein-folding', 'l2-crystallography'],
  minutes: 28,
  why: `A protein prediction and a laboratory measurement can look almost identical when drawn on top of each
other. Where could a consequential error still hide? Start with how the comparison is scored.`,
  body: [
    {
      kind: 'text',
      md: `Two topics set this one up. **Protein folding** said that a chain's sequence determines its shape, because the
native fold is the sequence's free-energy minimum. **X-ray crystallography** said how a shape gets measured: grow a
crystal, shine X-rays through it, solve the phase problem, and deposit coordinates in the **Protein Data Bank** (the
PDB, the public archive of experimentally determined structures).

Those two facts together describe a gap. The sequence of a protein is cheap: you read it off DNA. The structure is
expensive, months to years of work per protein, and many proteins never crystallise at all.

Count it. As of 12 December 2026 the PDB holds ${exact(264460)} experimentally determined structures, while the
AlphaFold database, built by prediction, holds ${exact(241070489)} predicted ones. The ratio is about 900 to 1.

Put the gap in one protein's worth of terms. Before AlphaFold, experimental structures covered about
**${fmt(EXPERIMENTAL_FRACTION * 100)}% of the residues** in human protein sequences. Not 17% of proteins, 17% of residues:
most human proteins had a fragment solved and the rest unknown.`,
    },
    {
      kind: 'text',
      md: `**The blind test.** There is a standing competition for this, **CASP**, the Critical Assessment of Structure
Prediction. Every two years the organisers collect protein structures that experimentalists have solved but not yet
published, release only the sequences, and collect predictions before the answers appear. Nobody can tune to the
answer, because nobody outside the experimental group has it.

CASP14, the fourteenth round, ran in 2020: 68 target structures, cut into 96 separately scored **evaluation units** (a unit is usually one
compact domain of a protein), with 97 research groups submitting more than 67,000 predictions.

The score is **GDT_TS**, the global distance test, total score. Superimpose your model on the experimental structure,
then ask four questions: what percentage of the α-carbons (one per residue, the backbone's reference atom) sit within
1 Å of where the experiment put them, within 2 Å, within 4 Å, within 8 Å? GDT_TS is the average of those four
percentages, so it runs from 0 to 100. The Ångström, $10^{-10}$ m, is the unit the crystallography topic used for
resolution.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `GDT_TS is not "percent correct". It is an average over four tolerances, which is why a model can score 70 while
being wrong in detail everywhere: most residues within 8 Å, few within 1 Å. Always ask which tolerance a claimed
accuracy refers to.`,
    },
    {
      kind: 'text',
      md: `**What CASP14 returned.** AlphaFold2, entered by DeepMind, had a median GDT_TS of **92.4** across all targets,
and **87.0** on the hardest category, the free-modelling targets with no useful template in the PDB. John Moult, who
founded CASP, has used a GDT_TS of about 90 as the informal line at which a model is competitive with an experimental
structure; about two thirds of the 96 CASP14 evaluation units cleared it.

CASP ranks groups by summed **z-score**, which is how many standard deviations above the field a group scored, added
over targets. AlphaFold2 summed 244.0 over the targets counted, an average of 2.65. The next group, BAKER, summed 90.8,
an average of 0.99. On only four targets did any other group beat AlphaFold2.

In the paper's own metrics, measured on 87 CASP14 domains:

| | AlphaFold2 | Next best method |
|---|---|---|
| Backbone error (r.m.s.d.95, median) | 0.96 Å | 2.8 Å |
| All-atom error (r.m.s.d.95, median) | 1.5 Å | 3.5 Å |

**r.m.s.d.** is root-mean-square deviation, the typical distance between an atom in the model and the same atom in the
experiment. The **95** means the paper threw away the worst-fitting 5% of α-carbons before measuring, iteratively, so
that a few badly placed residues or a crystal artefact do not dominate the number. DeepMind described the average
error of about 1.6 Å as comparable to the width of an atom; a median backbone error of 0.96 Å is inside that. The
assessors' summary was blunt: for single, ordered proteins, they wrote that the
problem of computing atomic-accuracy structures from sequence is solved.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**CASP14, 2020: median GDT_TS 92.4; median backbone r.m.s.d.95 0.96 Å against 2.8 Å for the next best
method.** This is not an incremental result. It is a threefold cut in error over a field that had been grinding out a
few points a round for twenty-five years.`,
    },
    {
      kind: 'check',
      prompt: `A predicted protein matches almost all of a measured structure, but a small loop sits in the wrong place.
Could the overall score look excellent even if that loop is the part you care about?`,
      explanation: `Yes. A score that summarises agreement across the whole chain gives a small region little weight. A
question about the loop needs evidence about the loop itself. That is one reason to look for local
confidence later in the lesson.`,
    },
    {
      kind: 'media',
      id: 'alphafold-making-of-deepmind',
      caption:
        'A documentary made by the team that built it, so treat the framing as theirs. Watch for the CASP14 scoreboard: the gap between the top bar and the second is the result this topic is about.',
    },
    {
      kind: 'text',
      md: `**Where the information comes from, and it is not physics.** AlphaFold does not simulate folding. It never
computes a free energy or a trajectory. Its first input is a **multiple sequence alignment** (MSA): you take the target
sequence, search large sequence databases for related proteins from other organisms, and stack them up so that
corresponding positions line up in columns.

An MSA is a record of an experiment evolution already ran. Mutations happen at random; the ones that survive are the
ones that left the protein working. So if two residues touch in the folded structure, a mutation at one of them
tends to be tolerated only when a compensating mutation appears at the other. Across thousands of species, the two
columns **co-vary**.

Marks and colleagues showed in 2011 that this signal is strong enough to fold a protein on its own. The catch is
**transitivity**: if column B co-varies with both A and C, then A and C look correlated even when they are far apart.
Scoring pairs one at a time with mutual information therefore produces a cloud of false contacts. Fitting one global
maximum-entropy model to all columns at once separates direct couplings from inherited ones. With that correction and
alignments of at least about 1,000 sequences, they blindly folded 15 proteins of 48 to 258 residues; for 12 of them the
top model was 2.7 to 4.8 Å from the experimental structure over at least three quarters of the chain. A **contact**
there means two residues whose nearest atoms come within 5 Å, ignoring pairs within five positions along the chain.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The headline is often read as "AI learned to fold proteins". What the system mainly learned is to read
co-evolution. The constraint information was already in the sequence databases; the network is a very good reader of
it, trained against the PDB to turn constraints into coordinates.`,
    },
    {
      kind: 'text',
      md: `**The machine, in outline.** AlphaFold2 has two stacked parts.

1. The **Evoformer**, 48 blocks of it, holds two things at once: the alignment and a *pair representation*, a table
   with an entry for every pair of residues. Information passes back and forth, so a co-variation in the alignment
   updates a pair's entry and a geometric constraint on a pair updates how the alignment is read.
2. The **structure module** then outputs coordinates directly: a position and orientation for every residue, refined
   rather than assembled from fragments.

The whole network is then run again on its own output, for four passes in all. That is called **recycling**, and it
is why the system can correct a bad first guess: the paper traces 192 intermediate structures through a prediction,
which is 4 passes $\\times$ 48 blocks.

Training used PDB structures released up to 30 April 2018, plus a trick worth knowing: the trained model predicted
structures for about 350,000 sequences with no experimental structure, the high-confidence ones were kept, and the
model was retrained on its own predictions. That is **self-distillation**, and it mattered, because the PDB alone was
not enough data.`,
    },
    {
      kind: 'text',
      md: `**The confidence score is the most useful output.** For every residue AlphaFold reports **pLDDT**, a 0-to-100
prediction of how well that residue would agree with an experiment, in units of lDDT-Cα (a measure of whether local
inter-residue distances are right, computed without superimposing anything).

| pLDDT | Read it as |
|---|---|
| above 90 | backbone and side chains both likely right |
| 70 to 90 | backbone likely right, some side chains misplaced |
| 50 to 70 | low confidence; treat with caution |
| below 50 | not a structure prediction; often a prediction of disorder |

The calibration is published, and it is close to a straight line: lDDT-Cα $\\approx$ ${fmt(PLDDT_SLOPE)} $\\times$
pLDDT $-$ ${fmt(Math.abs(PLDDT_INTERCEPT))}, with a **Pearson correlation** of 0.76 over 10,795 chains. A Pearson
correlation measures how close two quantities are to a straight-line relationship: 1 is a perfect line sloping up, 0 is
no linear relationship at all, and $-1$ is a perfect line sloping down. It is the statistic quoted for every model in
this unit, so it is worth fixing the scale now. A correlation of 0.76 is useful, not airtight: pLDDT tells you which
parts of a model to trust, and it is sometimes wrong.

A long stretch below 50 is a real result, not a failure. It usually means the region has no single structure on its
own, which is what **intrinsic disorder** is. Some such regions do fold, but only when bound to a partner, and those
can score high.`,
    },
    {
      kind: 'text',
      md: `**The database.** The method was published on 15 July 2021, and a database of predictions launched a week
later with over 350,000 structures. By 28 July 2022 it held over 200 million. Release 4, described in 2024, held
214,683,829 predictions; release 6, synchronised with UniProt in October 2025, holds ${exact(241070489)} and added
protein isoforms for the first time.

Those are the figures the release notes give, and they are worth checking against the advertising. The database's front
page in December 2026 says "over 260 million" in one place and "over 200 million" in another, and reconciles them
nowhere: the sourceable number is 241 million. Note too that the count moves both ways, because entries follow UniProt,
which retires records as well as adding them, and release 6 added 65.7 million while removing 39.3 million. DeepMind
reports over 3 million users in more than 190 countries.

For the human **proteome**, meaning all the proteins a genome encodes, the numbers are a fair summary of what
prediction bought:

| | Share of residues |
|---|---|
| Covered by an experimental structure, before AlphaFold | about ${fmt(EXPERIMENTAL_FRACTION * 100)}% |
| Predicted with pLDDT above 70 (confident) | ${fmt(CONFIDENT_FRACTION * 100)}% |
| Predicted with pLDDT above 90 (very high) | 35.7% |

Above pLDDT 90, about 80% of side-chain χ₁ rotamers (the first rotation of a side chain away from the backbone, which
decides where the chemistry points) were correct on a recent-PDB test. So the very-high band roughly doubled
atom-level coverage of the human proteome, and the confident band more than tripled backbone coverage. That is the
honest size of the win, and it is large.

In October 2024 the Nobel Prize in Chemistry was divided: half to David Baker "for computational protein design", the
other half jointly to Demis Hassabis and John Jumper "for protein structure prediction".`,
    },
    {
      kind: 'text',
      md: `**AlphaFold 3, May 2024.** A protein alone is rarely the object of interest. A drug target is a protein with
a small molecule sitting in it; a protein that switches a gene on is a protein sitting on DNA; an **antibody**, the
immune system's purpose-made sticky protein, is a protein sitting on another protein. AlphaFold 3 widened the inputs to
complexes of proteins, nucleic acids (DNA and RNA), small molecules, ions and chemically modified residues.

The architecture changed with the scope. The Evoformer gives way to a **pairformer** that works mainly on the pair and
single representations, with the alignment processing much reduced, and the structure module gives way to a **diffusion
module**: it starts from a cloud of randomly placed atoms and denoises it into a structure, predicting raw atom
coordinates with no notion of residues built in. That is what lets it place a sugar or a zinc ion, which have no
backbone.

What it achieves, and does not. A **ligand** is any small molecule bound to a protein; **glycans** are the chains of
sugar units that cells attach to many proteins; an **antigen** is whatever an antibody binds; and **chirality** is
handedness, the fact that most biological molecules exist in only one of two mirror-image forms, so a model that
outputs the wrong one has output a molecule that does not exist.

**PoseBusters** is the benchmark the ligand claim rests on: a set of recent protein-ligand crystal structures, scored
by whether the predicted ligand lands within 2 Å root-mean-square deviation of the experimental one after the pocket is
aligned. Every row below uses a stated criterion; none is a general "accuracy".

| | Result | Measured how |
|---|---|---|
| Protein-ligand placement, PoseBusters | about ${fmt(POSEBUSTERS_SUCCESS * 100)}% | share of ligands within 2 Å pocket-aligned r.m.s.d. The paper reports AlphaFold 3 greatly outperforming classical docking (AutoDock Vina, $P = 2.3\\times10^{-13}$) and the nearest blind-docking model (RoseTTAFold All-Atom, $P = 4.5\\times10^{-25}$), without giving their percentages in the text; another model, Chai-1, scores about the same, 77% |
| Single-residue glycans | 46.1% (n = 167) | same 2 Å criterion, applied to the attached sugar |
| Multi-residue glycans | 42.1% (n = 131 clusters) | same |
| Antibody-antigen interfaces | best of the models tested on FoldBench, but failing more than half the time, and accuracy keeps improving up to 1,000 random seeds | interface quality against the experimental complex; the antibody figures use 1,000 seeds against five for everything else |
| Chirality violations on PoseBusters | 4.4%, even with a penalty against them | share of outputs with the wrong handedness |

A **seed** is one random starting point for the model; run more seeds and you get more candidate answers. That last row
and the antibody row are the ones to carry away. A system that needs 1,000 seeds to find its best answer is not giving
you an answer; it is giving you a search, and you still need an experiment to tell you which of its outputs is right.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A generative model can invent structure. The AlphaFold 3 authors list this explicitly: the diffusion module
sometimes produces confident-looking ordered structure where the real protein is disordered. A picture of an ordered
loop is therefore not evidence that the loop is ordered.`,
    },
    {
      kind: 'text',
      md: `**What AlphaFold does not give you.** This list is not a complaint. It is the boundary of the product, and
every item on it is where somebody's claim usually overreaches.

**Dynamics.** The output is one static set of coordinates. Folding is a descent through a funnel; AlphaFold predicts
the bottom and says nothing about the path, the rates, or the breathing of the folded state. The AlphaFold 3 authors
state plainly that their predictions do not capture solution dynamics.

**Alternative states.** Many proteins work by moving between two shapes, and a predictor trained on the PDB tends to
return the one the PDB is full of. AlphaFold 3 returned only the closed state of cereblon, one of the proteins its
authors examined, even for the form with nothing bound, and shows a persistent bias toward the active conformation of G-protein-coupled receptors (the largest
family of drug targets) whether the bound molecule is an activator or a blocker.

**The effect of a mutation.** This is the biggest gap relative to what people want. Pak and colleagues took 1,154
single-residue mutations across 73 proteins with measured stability changes and asked whether the change in pLDDT at
the mutated site predicted them: the correlation was $-0.17$. Averaged over the whole protein it was 0.02, which is
nothing. On 796 mutants of green fluorescent protein the correlation with measured brightness was about 0.17. A
structure predictor was never built to answer this question, and it does not.

**Binding strength.** Placing a ligand within 2 Å of where it sits is not the same as predicting how tightly it binds.
One study found AlphaFold 3 put ATP (the molecule cells use to carry energy) and haem (the iron-bearing group that
carries oxygen in blood) in their natural sites even after the binding residues had been mutated away, which suggests it is recognising the protein family rather than computing an interaction.

**Proteins without relatives.** The information is evolutionary, so it runs out when the alignment does. AlphaFold2's
accuracy falls off sharply once the median alignment depth drops below about 30 sequences, and gains little above about
100. A genuinely novel designed protein, or a protein from a lineage nobody has sequenced, is the hard case, not the
easy one.`,
    },
    {
      kind: 'text',
      md: `Two topics follow directly. **Designing new proteins** runs this machinery backwards: if you can predict the
structure a sequence folds into, you can search for a sequence that folds into a structure you drew. **Protein language
models** ask whether the alignment step is needed at all, or whether a model trained on raw sequences learns the same
constraints and more.`,
    },
  ],
  worked: {
    problem: `You have predicted the structure of a 150-residue protein and the experimental structure has now been
published. Superimposed, 42 α-carbons are within 1 Å of their experimental positions, 96 within 2 Å, 138 within 4 Å and
149 within 8 Å. What is the GDT_TS, and how does it compare with CASP14?`,
    steps: [
      'Convert each count to a percentage of the 150 residues: $42/150 = 28\\%$, $96/150 = 64\\%$, $138/150 = 92\\%$, $149/150 = 99.3\\%$.',
      'GDT_TS is the average of the four: $(28 + 64 + 92 + 99.3)/4 = 283.3/4 = 70.8$.',
      'Compare with AlphaFold2 at CASP14: median 92.4 across all targets, 87.0 on the hardest category.',
      'Note where the model is losing points: at the 8 Å tolerance it is nearly perfect, at 1 Å it places only 28% of residues. The fold is right; the detail is not.',
    ],
    answer: `GDT_TS $= 70.8$. That is a correct fold with wrong detail, the kind of model the field produced routinely
before 2020 and the reason the 90 threshold matters: at 70 you can say what the protein looks like, and at 90 you can
start asking where an atom is.`,
  },
  problems: [
    {
      id: 'gdt-from-counts',
      make(rng) {
        const residues = rng.pick([80, 120, 150, 200, 260, 320])
        const within8 = rng.int(85, 100)
        const within4 = rng.int(70, within8)
        const within2 = rng.int(45, within4)
        const within1 = rng.int(15, within2)
        const counts = [within1, within2, within4, within8].map((pct) => Math.round((pct / 100) * residues))
        const percentages = counts.map((count) => (count / residues) * 100)
        const answer = gdtTs(percentages)
        return {
          kind: 'numeric',
          prompt: `A predicted model of a ${residues}-residue protein is superimposed on the experimental structure. The
number of α-carbons within each cutoff of their experimental position is ${counts[0]} within 1 Å, ${counts[1]} within
2 Å, ${counts[2]} within 4 Å and ${counts[3]} within 8 Å. What is the GDT_TS, on the 0-to-100 scale?`,
          answer,
          tolerance: 0.02,
          solution: `Each count becomes a percentage of ${residues} residues: ${percentages
            .map((p) => `${fmt(p, 3)}%`)
            .join(', ')}. GDT_TS is their average over the four cutoffs ${GDT_CUTOFFS.join(', ')} Å:
${num(answer)}.`,
          hint: 'Four percentages, one average. The cutoffs are 1, 2, 4 and 8 Å.',
        }
      },
    },
    {
      id: 'gdt-invert',
      make(rng) {
        const within8 = rng.int(92, 100)
        const within4 = rng.int(80, within8)
        const within2 = rng.int(50, within4)
        const answer = rng.int(12, within2)
        const target = (answer + within2 + within4 + within8) / 4
        return {
          kind: 'numeric',
          prompt: `A model scores GDT_TS ${fmt(target, 4)}. Of its α-carbons, ${within2}% are within 2 Å of the
experimental position, ${within4}% within 4 Å and ${within8}% within 8 Å. What percentage must be within 1 Å?`,
          answer,
          unit: '%',
          tolerance: 0.03,
          solution: `GDT_TS is the mean of the four percentages, so the four must sum to $4 \\times ${fmt(target, 4)} =
${fmt(4 * target, 4)}$. The 1 Å figure is ${fmt(4 * target, 4)} $-$ (${within2} $+$ ${within4} $+$ ${within8}) $=$
${num(answer)}%. Working the score backwards like this is worth doing whenever someone quotes a GDT: the 1 Å term is
the only one that reports atomic accuracy, and a high total can hide a low one.`,
          hint: 'The total score is the average of four numbers, so you know their sum.',
        }
      },
    },
    {
      id: 'plddt-to-lddt',
      make(rng) {
        const plddt = rng.pick([52, 61, 68, 74, 83, 88, 95])
        const answer = PLDDT_SLOPE * plddt + PLDDT_INTERCEPT
        return {
          kind: 'numeric',
          prompt: `AlphaFold reports pLDDT ${plddt} for a residue. Its published calibration is lDDT-Cα $=
${fmt(PLDDT_SLOPE)} \\times$ pLDDT $- ${fmt(Math.abs(PLDDT_INTERCEPT))}$. What lDDT-Cα does that predict, on the
same 0-to-100 scale?`,
          answer,
          tolerance: 0.03,
          solution: `${fmt(PLDDT_SLOPE)} $\\times ${plddt} - ${fmt(Math.abs(PLDDT_INTERCEPT))} =$ ${num(answer)}. The
line is almost the identity, so pLDDT can be read directly as an accuracy estimate. The Pearson correlation behind it
is 0.76, which means the estimate is informative for a population of residues and can be wrong for any one of them.`,
          hint: 'Substitute into the straight line.',
        }
      },
    },
    {
      id: 'proteome-coverage',
      make(rng) {
        const millions = rng.pick([8, 11, 14, 20, 26])
        const residues = millions * 1e6
        const answer = residues * (CONFIDENT_FRACTION - EXPERIMENTAL_FRACTION)
        return {
          kind: 'numeric',
          prompt: `A proteome contains ${millions} million amino-acid residues in total. Before AlphaFold,
${fmt(EXPERIMENTAL_FRACTION * 100)}% of residues were covered by an experimental structure; afterwards
${fmt(CONFIDENT_FRACTION * 100)}% were covered by a prediction with pLDDT above 70. How many residues gained coverage?`,
          answer,
          unit: 'residues',
          solution: `The gain in share is ${fmt(CONFIDENT_FRACTION * 100)}% $-$ ${fmt(EXPERIMENTAL_FRACTION * 100)}% $=$
${fmt((CONFIDENT_FRACTION - EXPERIMENTAL_FRACTION) * 100)}%, so ${num(residues)} $\\times$
${fmt(CONFIDENT_FRACTION - EXPERIMENTAL_FRACTION)} $=$ ${num(answer)} residues. Those two percentages are the measured
human-proteome figures, and the point of expressing coverage per residue rather than per protein is that most human
proteins had a fragment solved and the rest unknown.`,
          hint: 'The difference of two shares, times the total.',
        }
      },
    },
    {
      id: 'contact-sparsity',
      make(rng) {
        const residues = rng.pick([60, 100, 150, 220, 300])
        const perResidue = rng.pick([1.5, 2, 2.5, 3])
        const pairs = (residues * (residues - 1)) / 2
        const contacts = Math.round(residues * perResidue)
        const answer = (contacts / pairs) * 100
        return {
          kind: 'numeric',
          prompt: `Co-evolution has to pick the contacting residue pairs out of all possible pairs. In a chain of
${residues} residues, suppose ${contacts} pairs are genuinely in contact (about ${perResidue} per residue, counting
only pairs far apart along the chain). What percentage of all distinct residue pairs is that?`,
          answer,
          unit: '%',
          tolerance: 0.03,
          solution: `Distinct pairs: ${residues} × ${residues - 1} / 2 = ${exact(pairs)}. Contacts as a share:
${contacts} / ${exact(pairs)} = ${num(answer)}%. The signal is this sparse, which is why scoring pairs one at a time
drowns in false positives and why a global statistical model, separating direct from inherited correlation, was the
step that made contact prediction work.`,
          hint: 'Count pairs with $n(n-1)/2$.',
        }
      },
    },
    {
      id: 'posebusters-count',
      make(rng) {
        const ligands = rng.pick([120, 200, 308, 450, 600])
        const successes = ligands * POSEBUSTERS_SUCCESS
        const answer = ligands - successes
        return {
          kind: 'numeric',
          prompt: `AlphaFold 3 places a small molecule within 2 Å of its experimental position for about
${fmt(POSEBUSTERS_SUCCESS * 100)}% of cases on the PoseBusters set. On ${ligands} protein-ligand complexes, how many would
you expect it to get wrong by that criterion?`,
          answer,
          unit: 'complexes',
          solution: `Successes: ${ligands} $\\times$ ${fmt(POSEBUSTERS_SUCCESS)} $=$ ${num(successes)}. Failures:
${ligands} $-$ ${fmt(successes)} $=$ ${num(answer)}. About one in four is placed wrongly, which is why a predicted
pose is a hypothesis to test by crystallography rather than a result to build a programme on.`,
          hint: 'The complement of the success rate.',
        }
      },
    },
    {
      id: 'low-plddt-meaning',
      make() {
        return {
          kind: 'choice',
          prompt:
            'An AlphaFold model of a protein you are interested in has a 70-residue stretch with pLDDT around 40, drawn as a long loose ribbon trailing away from the rest. What is the best reading?',
          options: [
            'The prediction is telling you that stretch probably has no single fixed structure on its own; the ribbon drawn on screen is not a structural claim, and the region may still fold when bound to a partner.',
            'The prediction failed there, so the region should be ignored and the rest of the model used as if complete.',
            'The region is an extended loop in the real protein, since that is what the model drew.',
            'The whole model is unreliable, because confidence is a property of a prediction as a whole.',
          ],
          correct: 0,
          solution: `A long run below pLDDT 50 is usually a prediction of intrinsic disorder, which is information, not
failure. The drawn coordinates for such a region mean little; confidence is per residue, so the rest of the model can
be excellent; and some disordered regions do acquire structure on binding, so "no structure alone" is not "no structure
ever".`,
        }
      },
    },
    {
      id: 'why-msa',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does feeding AlphaFold an alignment of homologous sequences help so much?',
          options: [
            'Positions that touch in the folded structure tend to mutate in compensating pairs across species, so the pattern of co-variation between alignment columns carries information about which residues are close in 3D.',
            'More sequences give the network more training examples of the same protein, so it memorises the fold.',
            'The alignment supplies an experimental structure for a close relative, which the network copies and adjusts.',
            'Averaging many related sequences cancels out sequencing errors, so the input sequence is more accurate.',
          ],
          correct: 0,
          solution: `Co-evolution is the mechanism, and it is why accuracy collapses when the alignment is shallow:
below about 30 sequences there is not enough co-variation to read. Option three describes template-based modelling,
which is a different and much older idea that only works when a relative has already been solved.`,
        }
      },
    },
    {
      id: 'what-it-cannot-do',
      make(rng) {
        const cases = [
          {
            prompt:
              'Which of these questions is AlphaFold least able to answer, on the published evidence?',
            options: [
              'By how much will changing residue 212 from leucine to proline destabilise this protein?',
              'What is the fold of this 300-residue bacterial protein, which has thousands of homologues in sequence databases?',
              'Which parts of this human protein are likely to be intrinsically disordered?',
              'Roughly where does the backbone of each domain of this protein sit?',
            ],
            correct: 0,
            solution: `Mutation effects are the clearest failure: across 1,154 measured single mutations the change in
pLDDT at the mutated site correlated with the measured stability change at $-0.17$, and whole-protein pLDDT at 0.02.
The other three are things it does well, including flagging disorder through low confidence.`,
          },
          {
            prompt:
              'A receptor switches between an active and an inactive shape. You run AlphaFold 3 on it with a blocker bound. What should you expect?',
            options: [
              'A strong chance of getting the active shape anyway, because the model is biased toward the conformations that fill its training archive.',
              'The inactive shape, because the model accounts for the bound molecule\'s effect on the conformation.',
              'Both shapes, since the diffusion module samples the conformational ensemble.',
              'A low-confidence model, because the model detects that two states are possible.',
            ],
            correct: 0,
            solution: `A persistent bias toward the active conformation of G-protein-coupled receptors has been
reported regardless of whether the bound molecule activates or blocks, and AlphaFold 3 returned only the closed state
of cereblon even for the unbound form. Sampling many seeds gives you many samples of the same bias, not an ensemble.`,
          },
        ] as const
        const chosen = rng.pick(cases)
        return { kind: 'choice', prompt: chosen.prompt, options: [...chosen.options], correct: chosen.correct, solution: chosen.solution }
      },
    },
    {
      id: 'pipeline-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of an AlphaFold2 prediction in order, starting from a bare amino-acid sequence.',
          items: [
            'Search sequence databases for homologues and stack them into a multiple sequence alignment',
            'The Evoformer passes information between the alignment and a table of residue pairs, 48 blocks deep',
            'The structure module turns the pair and single representations into a position and orientation for every residue',
            'The whole network runs again on its own output until four passes have been made (recycling)',
            'A per-residue pLDDT confidence is reported alongside the coordinates',
            'You decide which regions of the model to trust, and design an experiment to test the rest',
          ],
          solution: `The last step is the one most often skipped. A prediction with coordinates and a confidence score
is a hypothesis with an error bar, and the error bar is the part that tells you what to do next.`,
        }
      },
    },
    {
      id: 'claim-assessment',
      make() {
        return {
          kind: 'explain',
          prompt: `A company tells you that because AlphaFold has "solved protein structure", it no longer needs
structural biology: it will predict the structure of its target, predict where its molecule binds, and predict which
mutations in the target will cause resistance. Using the numbers in this topic, say which of those three claims is
well supported, which are not, and what evidence you would ask for.`,
          modelAnswer: `The first claim is largely right for the right kind of target. At CASP14 AlphaFold2's median
GDT_TS was 92.4 with a median backbone r.m.s.d.95 of 0.96 Å against 2.8 Å for the next best method, and the assessors
concluded that for single, ordered proteins the problem is solved. For the human proteome, 58% of residues are
predicted with pLDDT above 70 and 35.7% above 90, against about 17% of residues previously covered experimentally. The
qualifications are that this holds where the alignment is deep (accuracy falls off below about 30 sequences), and that
confidence is per residue, so the useful question is which parts of this target are above 90, not whether the protein
is "solved".

The second claim is much weaker. AlphaFold 3 places a ligand within 2 Å about 76% of the time on PoseBusters, so one
in four poses is wrong, and 4.4% of its outputs violate chirality. It is biased toward the conformational state its
training archive is full of: only the closed state of cereblon, and the active state of G-protein-coupled receptors
whether the bound molecule activates or blocks. One study found it placing ATP and haem in their natural sites even
after the binding residues were mutated away, which suggests family recognition rather than computed interaction. And
placing a molecule is not scoring it: nothing here predicts binding affinity.

The third claim is the one with direct evidence against it. Across 1,154 single mutations in 73 proteins, the change in
pLDDT at the mutated residue correlated with measured stability change at $-0.17$, and whole-protein pLDDT at 0.02;
on 796 GFP mutants the correlation with brightness was about 0.17. A structure predictor is not a mutation-effect
predictor.

What to ask for: the pLDDT distribution over the actual target, and specifically over the binding site rather than the
whole chain; whether the target has a deep alignment; a crystal or cryo-EM structure of at least the lead compound
bound, since a pose is testable and should have been tested; measured affinities rather than predicted ones; and for
resistance, a deep mutational scan or a panel of measured mutants, not a model.`,
          rubric: [
            'Accepts the structure claim with the CASP14 and human-proteome numbers, while qualifying it by alignment depth and by per-residue confidence rather than per protein',
            'Challenges the ligand-pose claim with the roughly 76% PoseBusters success rate, the conformational-state bias, and the distinction between placing a ligand and predicting affinity',
            'Rejects the resistance-mutation claim using the measured correlations of about $-0.17$ (site pLDDT versus stability) and 0.02 (whole-protein pLDDT)',
            'Asks for specific evidence: site-level pLDDT, alignment depth, an experimental structure of the bound complex, measured affinities and measured mutant panels',
          ],
          solution: `The useful split is between what the system interpolates well, the fold of an ordered protein with
many relatives, and what it was never given information about: energies, motion and the consequences of changing one
letter.`,
        }
      },
    },
  ],
  sources: [
    {
      title:
        'Jumper, Evans, Pritzel, Green, Figurnov, Ronneberger et al. (2021), "Highly accurate protein structure prediction with AlphaFold", Nature 596:583-589',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8371605/',
      detail:
        'CASP14: median backbone accuracy 0.96 Å r.m.s.d.95 (95% CI 0.85-1.16) against 2.8 Å (2.7-4.0) for the next best method, and all-atom 1.5 Å (1.2-1.6) against 3.5 Å (3.1-4.2), over 87 CASP14 domains. Architecture: 48 Evoformer blocks then a structure module; 4 recycling iterations; five models trained with different seeds. Training on PDB structures released up to 30 April 2018 (PDB copy of 28 August 2019) plus a self-distillation set of about 350,000 (355,993) Uniclust30 sequences predicted and filtered by confidence. Confidence calibration lDDT-Cα ≈ 0.997 × pLDDT − 1.17, Pearson r = 0.76, n = 10,795 chains; pTM calibration TM ≈ 0.98 × pTM + 0.07, r = 0.85. Median full-chain r.m.s.d. 1.46 Å on a recent-PDB set (n = 3,144). Accuracy drops substantially below median MSA depth of about 30 sequences and gains little above about 100. r.m.s.d.95 defined in Methods as Cα r.m.s.d. at 95% coverage, by five rounds of least-squares alignment keeping the best-fitting 95% of Cα atoms. lDDT compares predicted and true inter-atom distances without superposition; lDDT-Cα uses Cα atoms only. Page read 12 December 2026.',
    },
    {
      title:
        'Kryshtafovych, Schwede, Topf, Fidelis & Moult (2021), "Critical assessment of methods of protein structure prediction (CASP) - Round XIV", Proteins 89:1607-1617',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8726744/',
      detail:
        'CASP14 had 68 tertiary-structure targets divided into 96 evaluation units, 22 quaternary targets in 29 units, and 97 research groups submitting over 67,000 predictions. About two thirds of the 96 evaluation units reached GDT_TS above 90. For only four targets did another group obtain a higher GDT_TS than AlphaFold2. In the free-modelling category about 30% of targets exceeded GDT_TS 90 and 75% exceeded 80. The assessors state that for single, ordered proteins the problem of computing atomic-accuracy structures from amino acid sequence is solved, and that AlphaFold2 models were competitive with experimental accuracy for at least two thirds of targets.',
    },
    {
      title: 'CASP14 final group rankings by z-score, Protein Structure Prediction Center',
      url: 'https://predictioncenter.org/casp14/zscores_final.cgi',
      detail:
        'Sum of z-scores (> −2.0): AlphaFold2 (group 427) 244.0217, average 2.6524; BAKER (473) 90.8241, average 0.9872; BAKER-experimental (403) 88.9672, average 0.9670; FEIG-R2 (480) 72.5351, average 0.7884; Zhang (129) 67.9065, average 0.7381.',
    },
    {
      title: 'DeepMind, "AlphaFold: a solution to a 50-year-old grand challenge in biology" (30 November 2020)',
      url: 'https://deepmind.google/discover/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology/',
      detail:
        'Median GDT across all CASP14 targets 92.4; median GDT 87.0 in the hardest free-modelling category; Moult cited for about 90 GDT as the informal threshold for competitiveness with experiment; average error about 1.6 Å, comparable to the width of an atom.',
    },
    {
      title: 'Wikipedia, "Global distance test"',
      url: 'https://en.wikipedia.org/wiki/Global_distance_test',
      detail:
        'GDT is computed on α-carbons after iterative superposition; for each distance cutoff the score is the percentage of α-carbons within that cutoff. GDT_TS, the CASP total score, is the average of the scores at cutoffs of 1, 2, 4 and 8 Å, and runs from 0 to 100. GDT_HA uses cutoffs half those sizes.',
    },
    {
      title:
        'Marks, Colwell, Sheridan, Hopf, Pagnani, Zecchina & Sander (2011), "Protein 3D structure computed from evolutionary sequence variation", PLoS ONE 6:e28766',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3233603/',
      detail:
        'Residues in contact co-vary across a protein family; local scores such as mutual information suffer from transitivity (A appears correlated with C because both co-vary with B), so a global maximum-entropy model is fitted to all pairwise frequencies to give direct-information scores. Alignments of at least about 1,000 sequences were used, with 12-40% effectively used after down-weighting sequences above 70% identity. Fifteen blind test proteins of 48-258 residues; for 12 of the 15 the top-ranked model was 2.7-4.8 Å Cα r.m.s.d. over at least 75% of residues. A contact is a residue pair whose minimum atom-to-atom distance is 5 Å or less, excluding pairs within five positions along the chain.',
    },
    {
      title:
        'Tunyasuvunakool, Adler, Wu, Green, Zielinski, Žídek et al. (2021), "Highly accurate protein structure prediction for the human proteome", Nature 596:590-596',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8387240/',
      detail:
        '58.0% of human-proteome residues predicted with confident pLDDT above 70; 35.7% in the very high band above 90, against about 17% of residues in human protein sequences covered by experimental structures and only 35% of human proteins mapping to any PDB entry. Above pLDDT 90 about 80% of side-chain χ1 rotamers were correct on a recent-PDB test set. Long regions with pLDDT below 50 should be read as predicted disorder rather than structure (an earlier estimate puts 37-50% of human-proteome residues as disordered). Limitations: low-confidence regions may be structured only in complexes; accuracy drops where cross-chain contacts dominate; inter-domain packing is less accurate than within-domain; sequences over 2,700 residues excluded; predictions are structural hypotheses needing experimental confirmation and do not capture alternative or cellular-state conformations.',
    },
    {
      title: 'EMBL-EBI, AlphaFold training course, "pLDDT: understanding local confidence"',
      url: 'https://www.ebi.ac.uk/training/online/courses/alphafold/inputs-and-outputs/evaluating-alphafolds-predicted-structures-using-confidence-scores/plddt-understanding-local-confidence/',
      detail:
        'Confidence bands: very high above 90 (backbone and side chains usually accurate), confident 70-90 (backbone usually correct, some side chains misplaced), low 50-70, very low below 50. pLDDT estimates agreement with an experimental structure in lDDT-Cα units and says nothing about the relative positions of domains (that is PAE). Regions below 50 may be flexible or intrinsically disordered, or simply unpredictable from the information available; some disordered regions that fold on binding score highly.',
    },
    {
      title:
        'Abramson, Adler, Dunger, Evans, Green, Pritzel et al. (2024), "Accurate structure prediction of biomolecular interactions with AlphaFold 3", Nature 630:493-500',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11168924/',
      detail:
        'Predicts complexes of proteins, nucleic acids, small molecules, ions and modified residues. The Evoformer is replaced by a pairformer acting on pair and single representations with MSA processing greatly reduced, and the structure module by a diffusion module predicting raw atom coordinates. Glycan success 46.1% for single-residue glycans (n = 167) and 42.1% for multi-residue (n = 131). Chirality violation rate 4.4% on PoseBusters despite a penalty; the generative approach can hallucinate ordered structure in disordered regions; predictions are static and do not capture solution dynamics; only the closed state of cereblon was predicted even for the apo form; antibody-protein accuracy keeps improving up to 1,000 model seeds. PoseBusters scores are the share of pocket-aligned ligands within 2 Å r.m.s.d.; protein-antibody figures in Fig. 1c use 1,000 model seeds against five for everything else. Significance against AutoDock Vina P = 2.27 × 10⁻¹³ and against RoseTTAFold All-Atom P = 4.45 × 10⁻²⁵.',
    },
    {
      title: 'EMBL-EBI, AlphaFold training course, "How have AlphaFold 3\'s predictions been validated?"',
      url: 'https://www.ebi.ac.uk/training/online/courses/alphafold/alphafold-3-and-alphafold-server/introducing-alphafold-3/how-have-alphafold-3s-predictions-been-validated',
      detail:
        'AlphaFold 3 scores about 76% on PoseBusters protein-ligand r.m.s.d. success (Chai-1 77%, 81% when prompted with the apo structure). On FoldBench antibody-antigen it was the best model tested but its failure rate still exceeded 50%. Ligand accuracy drops as ligand similarity to the training set falls; a persistent bias toward active GPCR conformations was seen regardless of whether an agonist or antagonist was bound; in one study AlphaFold 3 placed ATP and haem in their natural sites even after binding-site residues were mutated, suggesting it does not rely on molecular interactions. Page read 12 December 2026.',
    },
    {
      title: 'Pak, Markhieva, Novikova, Petrov, Gushchin, Karandasheva et al. (2023), "Using AlphaFold to predict the impact of single mutations on protein stability and function", PLOS ONE 18:e0282689',
      url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0282689',
      detail:
        '1,154 single-point mutations across 73 proteins drawn from ThermoMutDB: the change in per-residue pLDDT at the mutated site correlated with measured ΔΔG at r = −0.17, and the change in whole-protein average pLDDT at r = 0.02 (not significant). On 796 single mutants of GFP, both pLDDT measures correlated with fluorescence at about r = 0.16-0.17. The authors conclude that AlphaFold pLDDT metrics cannot reliably estimate mutation effects on stability or function, and note that structure-based ΔΔG predictors themselves reach only about 0.59 correlation.',
    },
    {
      title: 'The Nobel Prize in Chemistry 2024',
      url: 'https://www.nobelprize.org/prizes/chemistry/2024/summary/',
      detail:
        'Divided: one half to David Baker "for computational protein design"; the other half jointly to Demis Hassabis and John Jumper "for protein structure prediction".',
    },
    {
      title: 'Google DeepMind, AlphaFold',
      url: 'https://deepmind.google/science/alphafold/',
      detail:
        'AlphaFold Protein Structure Database launched 22 July 2021 with over 350,000 structures; over 200 million structures announced 28 July 2022; over 3 million users in more than 190 countries (November 2025 timeline entry), of whom over 1 million in low- and middle-income countries. AlphaFold 3 introduced 8 May 2024 alongside AlphaFold Server for free non-commercial use. Page read 12 December 2026; note the page also carries a conflicting "over 2 million" researchers figure in a video caption.',
    },
    {
      title: 'Varadi, Bertoni, Magana, Paramval, Pidruchna, Radhakrishnan et al. (2024), "AlphaFold Protein Structure Database in 2024: providing structure coverage for over 214 million protein sequences", Nucleic Acids Research 52:D368-D375',
      url: 'https://academic.oup.com/nar/article/52/D1/D368/7337620',
      detail:
        'Over 214 million UniProt entries have AlphaFold predictions; AFDB50, a clustered version, has 52 million cluster representatives.',
    },
    {
      title: 'AlphaFold Protein Structure Database, EMBL-EBI',
      url: 'https://alphafold.ebi.ac.uk/',
      detail:
        'Read 12 December 2026. The site gives two different figures without reconciling them: "over 260 million protein structure predictions" in the introduction and "over 200 million entries" in the background section.',
    },
    {
      title: 'AlphaFold Database release notes, PDBe (EMBL-EBI)',
      url: 'https://www.ebi.ac.uk/pdbe/news/alphafold-database-release-notes',
      detail:
        'Read 12 December 2026. Release v4: 214,683,829 predicted structures. Release v6 (page dated 21 October 2025, synchronised with UniProt release 2025_03): 241,070,489 structures including 40,054 isoforms; 65,711,653 added, 39,324,993 removed, 276,539 changed and 175,082,297 unchanged relative to v4, the additions and removals following UniProt. No release of about 260 million is listed, so the front page\'s "over 260 million" is not reconciled anywhere EMBL-EBI publishes; the accompanying EMBL-EBI/DeepMind partnership announcement of 7 October 2025 says only "over 200 million proteins".',
    },
    {
      title: 'RCSB PDB holdings API (data.rcsb.org/rest/v1/holdings/current/entry_ids), queried 12 December 2026',
      url: 'https://data.rcsb.org/rest/v1/holdings/current/entry_ids',
      detail: '264,460 released PDB entries.',
    },
  ],
  media: ['alphafold-making-of-deepmind', 'protein-folding-explained-deepmind'],
}
