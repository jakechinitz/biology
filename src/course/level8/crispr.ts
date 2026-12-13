import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Diploid human genome, base pairs; both strands are searchable, so positions = 2 × this. */
const HUMAN_DIPLOID_BP = 6.2e9
/** Probability that a given position carries an NGG PAM: 1/4 for each of the two fixed G's. */
const PAM_PROBABILITY = 1 / 16
/** Guide spacer length for SpCas9, nucleotides (Wikipedia, Cas9). */
const GUIDE_NT = 20

/** A whole number with thousands separators, for counts that must be shown exactly. */
function exact(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

/** Expected number of places in a genome matching `matched` guide nucleotides plus an NGG PAM, searching both strands. */
function expectedSites(genomeBp: number, matched: number): number {
  return 2 * genomeBp * 0.25 ** matched * PAM_PROBABILITY
}

/** Expected number of sites with exactly k mismatches in a 20-nt guide, plus an NGG PAM. */
function expectedMismatchSites(genomeBp: number, k: number): number {
  let ways = 1
  for (let i = 1; i <= k; i++) ways = (ways * (GUIDE_NT - k + i)) / i
  return 2 * genomeBp * Math.round(ways) * 3 ** k * 0.25 ** GUIDE_NT * PAM_PROBABILITY
}

export const crispr: Topic = {
  id: 'l8-crispr',
  level: 8,
  unit: 'writing',
  title: 'CRISPR: a programmable cutter',
  summary:
    'Bacteria keep a file of virus sequences and use RNA copies of it to aim a nuclease; swap the RNA and the nuclease cuts whatever 20-letter address you choose, after which the cell\'s own repair of the break does the editing.',
  prereqs: ['l1-binding', 'l8-pcr-cloning'],
  minutes: 25,
  why: `Finding a misprint in a long book and correcting it are different achievements. The distinction explains
why a discovery about bacterial immunity became so useful, and why the word *editing* can make the outcome
sound more certain than it is.`,
  body: [
    {
      kind: 'text',
      md: `Bacteria are preyed on by viruses, and a bacterium that survives an infection would do well to remember it.
Many of them do, in writing.

In the 1980s and 1990s microbiologists noticed an odd feature in the genomes of bacteria and archaea (a second great
group of single-celled organisms without a nucleus): a run of short
identical repeats, 20 to 40 letters each, with a unique sequence of similar length between every pair. The structure
was named **CRISPR**, for clustered regularly interspaced short palindromic repeats, which is a description of its
appearance and says nothing about what it does. Next to it sat a group of genes, the **cas** genes, for
CRISPR-associated.

The unique sequences between the repeats, the **spacers**, turned out to match the genomes of viruses that infect that
species. In 2007 Horvath and colleagues showed the system is genuinely an immune memory: a bacterium that survives an
infection adds a piece of the virus's DNA to its CRISPR array as a new spacer, and that bacterium and its descendants
then resist that virus.`,
    },
    {
      kind: 'media',
      id: 'crispr-immunity-igi',
      caption:
        'An animation, not footage, of the bacterial system: a virus injects its DNA, a piece of it is filed into the CRISPR array, and RNA copies of the array later guide a protein to cut the same sequence if it returns.',
    },
    {
      kind: 'text',
      md: `So the system runs in three stages.

1. **Acquisition.** A fragment of invading DNA is captured and inserted into the array as a new spacer, between two
   repeats.
2. **Expression.** The array is transcribed and cut up into short RNAs, one per spacer: the **crRNA** (CRISPR RNA).
   Each is a portable copy of one remembered sequence.
3. **Interference.** A Cas protein, guided by a crRNA, finds DNA matching that spacer and cuts it.

Stage 3 is the one that was turned into a tool, and the reason it could be is that the specificity lives entirely in a
short piece of RNA. The protein is a general-purpose cutter that does whatever its RNA tells it. Changing the target
means changing an RNA sequence, which is a thing you can order from a supplier for a few pounds.`,
    },
    {
      kind: 'text',
      md: `**The protein.** The system that became the tool is the simplest kind: a single protein, **Cas9**, from
*Streptococcus pyogenes*, about 160 kilodaltons, carrying two **nuclease** domains, meaning two parts that cut a
nucleic acid chain. HNH cuts the strand that the guide RNA is paired with; RuvC cuts the other.

In 2012 Jinek, Chylinski, Fonfara, Hauer, Doudna and Charpentier worked out what Cas9 needs. The mature crRNA alone
did nothing: a second RNA, **tracrRNA** (trans-activating crRNA), is required both for cutting and even for binding the
target. They then showed that the two could be fused into one molecule, a **single guide RNA** (sgRNA), which works
just as well. That fusion is the invention. Charpentier and Doudna received the 2020 Nobel Prize in Chemistry "for the
development of a method for genome editing".

The guide RNA has two parts: a constant scaffold that Cas9 grips, and a 20-nucleotide **spacer** at one end that pairs
with the target DNA. Write the spacer to match whatever 20 letters you want cut.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Cas9 does not recognise a sequence. It recognises a *shape* (the guide RNA scaffold) and then tests DNA for
pairing with whatever 20 letters the guide carries. The targeting information is in the RNA, not in the protein, which
is why one protein serves every target.`,
    },
    {
      kind: 'check',
      prompt: `A newspaper calls a molecular recognition system an editor. What extra evidence would you need before
saying that a particular spelling error had been corrected?`,
      explanation: `Recognising a location establishes where a molecule can act. To claim a correction you need evidence of
the final text at that location. Reaching the right address and leaving the intended result are separate
claims.`,
    },
    {
      kind: 'text',
      md: `**The PAM, and why one is needed.** Pairing with the guide is not sufficient. Immediately after the 20-letter
target, on the strand the guide does *not* pair with, Cas9 requires a short fixed sequence: the **protospacer-adjacent
motif** or PAM. For *S. pyogenes* Cas9 it is **NGG**, three letters where N is anything and both G's are needed;
mutating either G cripples both cutting and binding. Cas9 cuts 3 base pairs upstream of the PAM, leaving a blunt
double-strand break about 85% of the time and a single-nucleotide overhang the rest.

The PAM exists for the bacterium's benefit: the bacterium's own CRISPR array contains the spacer sequences too, and the
PAM is absent there, so the cell does not cut its own memory. For us it is a constraint. A target must have an NGG
immediately after it, which is why a guide cannot be placed at an arbitrary position, and why other Cas proteins with
different PAM requirements are useful.

How restrictive is that? In DNA with equal base frequencies, the chance that a given position is followed by GG is
$1/4 \\times 1/4 = 1/16$. Both strands can be targeted, so PAMs occur at about $2/16 = 1/8$ of positions: **one every
8 base pairs on average**. Reported figures for the human genome are one every 8 to 12 base pairs, slightly sparser
because the genome is not 50% GC. Either way, in a typical gene there are hundreds of places to cut.`,
    },
    {
      kind: 'text',
      md: `**Is 20 letters enough?** This is a counting question of the kind Level 0 set up, and it has a satisfying
answer in two parts.

A specific 20-letter sequence occurs by chance once in $4^{20} = 1.1 \\times 10^{12}$ positions. A diploid human
genome offers $2 \\times 6.2 \\times 10^{9} = 1.24 \\times 10^{10}$ positions to search, counting both strands.
Requiring an NGG as well multiplies the chance by $1/16$. So the expected number of perfect off-target matches is

$$1.24 \\times 10^{10} \\times \\left(\\tfrac{1}{4}\\right)^{20} \\times \\tfrac{1}{16} = 7 \\times 10^{-4}$$

Less than one in a thousand. A 20-letter address, in a genome this size, is essentially unique. The margin is about a
hundredfold even before the PAM is counted: there are $4^{20} = 1.1 \\times 10^{12}$ possible addresses for
$1.24 \\times 10^{10}$ places to put one, which is 89 addresses per place.

And yet off-target cutting is a real, measured problem. The reason is that **Cas9 does not require a perfect match**.
Jinek and colleagues found that efficient cleavage needs a contiguous stretch of at least 13 paired bases next to the
PAM, and that up to six mismatches at the far end of the guide were tolerated. Repeat the calculation with 13 letters
of effective specificity instead of 20:

$$1.24 \\times 10^{10} \\times \\left(\\tfrac{1}{4}\\right)^{13} \\times \\tfrac{1}{16} \\approx 12$$

About a dozen sites in the genome. Counted the other way, as sites differing from the target at exactly $k$ of the 20
positions, the numbers tell the same story: ${fmt(expectedMismatchSites(HUMAN_DIPLOID_BP, 1), 2)} sites with one
mismatch, ${fmt(expectedMismatchSites(HUMAN_DIPLOID_BP, 2), 2)} with two,
${fmt(expectedMismatchSites(HUMAN_DIPLOID_BP, 3), 2)} with three.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The specificity of CRISPR is not set by the length of the guide but by **how much of the guide has to match**.
Twenty letters would be unique a hundred times over; thirteen letters is not unique at all. Every improvement in
specificity since 2012, engineered Cas9 variants, shortened guides, and pairs of **nickases** (Cas9 versions that cut
only one strand, so two of them must find neighbouring sites before a break occurs), has been an attempt to make the
enzyme's demand closer to its promise.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `These counts are order-of-magnitude estimates from a random-sequence model. Real genomes are not random:
repeats, gene families and sequence composition all shift the number of near-matches, and whether a near-match is
actually cut also depends on whether it is wrapped up in **chromatin**, the packaging of protein and DNA that keeps
most of a genome compacted and out of reach, and on how long Cas9 dwells there. Off-target sites are
therefore measured experimentally for any guide intended for use in a person, not predicted from arithmetic alone.`,
    },
    {
      kind: 'text',
      md: `**What happens after the cut, which is where the editing happens.** A double-strand break in chromosomal DNA
is one of the most dangerous things that can happen to a cell, and it triggers an immediate repair response. Two
pathways compete, and they give completely different results.

**Non-homologous end joining (NHEJ)** simply pushes the two ends back together and ligates them. It is fast and works
at any point in the cell cycle. The ligation step itself is usually faithful; what makes the outcome sloppy is the
trimming and filling of the two ends before they are joined, and a competing pathway that lines the ends up on a few
matching bases and deletes what lies between. Either way a few bases are often lost or gained at the join, an
insertion or deletion that is together called an **indel**. For a coding sequence
that is exactly what you want if you want the gene *off*. The cell reads a gene three letters at a time, each triplet
specifying one building block of the protein, so an insertion or deletion whose length is not a multiple of three shifts
every triplet after it. Everything downstream is then read in the wrong groupings, and the garbled sequence usually
reaches one of the triplets that mean "stop" long before the protein is finished. Of indel lengths taken at random,
two out of three are not multiples of three, so two out of three shift the frame. Treat that 2/3 as a rule of thumb
rather than a measurement: real indels are not drawn uniformly from all lengths, short ones dominate, and the
observed frameshift share for a given guide has to be sequenced rather than predicted. This is how a **knockout** is
made, and it is by far the easiest thing CRISPR does.

**Homology-directed repair (HDR)** uses an intact copy as a template. Supply a DNA molecule carrying the sequence you
want, flanked by arms matching the regions either side of the cut (extending 40-90 base pairs beyond it), and the cell
may copy your version in. This gives a precise, chosen edit. But HDR is largely restricted to the part of the cell
cycle when a sister copy exists, it is much less efficient than NHEJ in most cell types, and it competes with it.
Blocking NHEJ chemically has been reported to raise HDR as high as 93%, which is a measure of how much of the problem
is competition rather than the chemistry of HDR itself.`,
    },
    {
      kind: 'media',
      id: 'crispr-cas9-mcgovern',
      caption:
        'An animation, not footage. Watch for the three steps in order: the guide RNA finds the matching DNA next to a PAM, the two strands are cut, and the cell repairs the break. The repair is the part that changes the sequence.',
    },
    {
      kind: 'text',
      md: `| | NHEJ | HDR |
|---|---|---|
| Needs a template | no | yes, with homology arms 40-90 bp beyond the cut |
| Result | small insertions or deletions at the cut | the sequence you supplied |
| Use | knock a gene out | correct or insert a chosen sequence |
| Efficiency | high | much lower, and confined to part of the cell cycle |
| Where it fails | cannot make a chosen change | too inefficient for most therapeutic uses |

This table is the honest summary of CRISPR's first decade: breaking genes became easy, fixing them did not. The next
topic is about the editors built to get round it, which avoid the double-strand break altogether.`,
    },
    {
      kind: 'text',
      md: `**The first approved medicine.** Casgevy (exagamglogene autotemcel), from Vertex and CRISPR Therapeutics, was
approved in the United Kingdom in November 2023 and by the US FDA on 8 December 2023 for sickle cell disease, and in
January 2024 for transfusion-dependent beta thalassaemia. It is the first approved medicine that uses CRISPR.

It is a knockout, not a repair, and that is the elegant part. Rather than correct the mutated adult haemoglobin gene,
it disrupts the red-cell **enhancer** (a switch sequence that turns a gene on from a distance) of **BCL11A**, a gene
whose product switches off the **fetal** haemoglobin genes after birth. Haemoglobin is the protein that carries oxygen
in red blood cells, and in sickle cell disease one wrong letter in the adult version makes it stick to itself and
deform the cell into a stiff crescent. Humans make a different, fetal haemoglobin before birth, and it does not sickle;
knock out the switch that silences it and it comes back.

The patient's own blood **stem cells** (the cells in the bone marrow that keep making new blood) are taken out, edited
in a dish, and returned after chemotherapy has destroyed the marrow to make room for them.
In the single-arm trial behind the US approval, 44 patients were treated; of the 31 with enough follow-up to be
evaluable, 29 (93.5%) were free of severe pain crises for at least 12 consecutive months within a 24-month follow-up.
Reported fetal haemoglobin exceeded 20% of total haemoglobin by month 3 and reached about 40% by month 4.

The limits are as instructive as the result. The process requires chemotherapy that destroys the bone marrow, weeks in
hospital, and a list price of about 2.2 million US dollars. Level 9 takes the case apart properly.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Guide spacer **20 nt**; PAM **NGG**, present at about **1 in 8** positions counting both strands; cut **3 bp**
upstream of the PAM. Expected perfect off-target matches in a diploid human genome: **$7 \\times 10^{-4}$**. Expected
near-matches on a 13-nt seed: **about 12**. Frameshift fraction of random indels: **2/3**. Nobel Prize **2020**; first
approved CRISPR medicine **December 2023**.`,
    },
  ],
  worked: {
    problem: `You want to knock out a gene whose coding sequence is 1800 base pairs long. Roughly how many places can
Cas9 cut inside it? A human cell has two copies of the gene, one from each parent, and each copy is called an
**allele**. If your chosen guide edits 60% of alleles in a cell population, and two thirds of the resulting
indels shift the reading frame, what fraction of cells end up with both copies of the gene knocked out?`,
    steps: [
      'PAMs occur at about 1 in 8 positions counting both strands, so a 1800 bp coding sequence offers roughly $1800/8 = 225$ targetable sites.',
      'Per allele, the chance of an edit that knocks the gene out is $0.60 \\times 2/3 = 0.40$.',
      'The two alleles are edited independently, so both are knocked out with probability $0.40^2 = 0.16$.',
      'For completeness: one allele only, $2 \\times 0.40 \\times 0.60 = 0.48$; neither, $0.60^2 = 0.36$.',
    ],
    answer: `About 225 possible cut sites, and about 16% of cells fully knocked out. That last number is why pooled
screens read out populations rather than individual cells, and why making a clean knockout cell line means isolating
single clones and sequencing them.`,
  },
  problems: [
    {
      id: 'pam-sites',
      make(rng) {
        const length = rng.pick([500, 1200, 1800, 3000, 20000])
        const answer = (length * 2) / 16
        return {
          kind: 'numeric',
          prompt: `Cas9 can only cut next to an NGG sequence. In DNA with equal base frequencies, how many such target sites
would you expect in a stretch ${num(length)} base pairs long, counting both strands?`,
          answer,
          unit: 'sites',
          solution: `The chance a given position is followed by GG is $1/4 \\times 1/4 = 1/16$, and both strands can be
targeted: $2/16 = 1/8$ of positions. ${num(length)} $\\times$ 1/8 $=$ ${num(answer)} sites.`,
          hint: 'Two fixed letters, two strands.',
        }
      },
    },
    {
      id: 'perfect-match-uniqueness',
      make(rng) {
        const guide = rng.pick([16, 18, 20, 22])
        const genome = rng.pick([
          { name: 'a diploid human genome ($6.2 \\times 10^{9}$ bp)', bp: HUMAN_DIPLOID_BP },
          { name: 'the *E. coli* genome ($4.6 \\times 10^{6}$ bp)', bp: 4.6e6 },
          { name: 'a maize genome ($2.3 \\times 10^{9}$ bp)', bp: 2.3e9 },
        ])
        const answer = expectedSites(genome.bp, guide)
        return {
          kind: 'numeric',
          prompt: `A guide RNA specifies ${guide} letters of DNA and requires an NGG immediately after them. Searching both
strands of ${genome.name}, how many perfectly matching sites would you expect by chance?`,
          answer,
          unit: 'sites',
          tolerance: 0.06,
          solution: `Positions: $2 \\times$ ${num(genome.bp)} $=$ ${num(2 * genome.bp)}. Probability per position:
$(1/4)^{${guide}} \\times 1/16 =$ ${num(0.25 ** guide * PAM_PROBABILITY)}. Product: ${num(answer)}.`,
          hint: 'Multiply the number of positions by the probability that one matches.',
        }
      },
    },
    {
      id: 'seed-off-targets',
      make(rng) {
        const seed = rng.pick([11, 12, 13, 14, 15])
        const answer = expectedSites(HUMAN_DIPLOID_BP, seed)
        return {
          kind: 'numeric',
          prompt: `Suppose Cas9 cuts whenever the ${seed} guide nucleotides nearest the PAM pair perfectly, regardless of the
rest. How many such sites would you expect in a diploid human genome ($6.2 \\times 10^{9}$ bp, both strands searched, NGG
required)?`,
          answer,
          unit: 'sites',
          tolerance: 0.06,
          solution: `$2 \\times 6.2 \\times 10^{9} \\times (1/4)^{${seed}} \\times 1/16 =$ ${num(answer)}. Every letter that
the enzyme stops insisting on costs a factor of four in specificity, which is why the measured off-target rate is so much worse
than the 20-letter calculation suggests.`,
          hint: 'The same calculation as for a perfect match, with a shorter match length.',
        }
      },
    },
    {
      id: 'mismatch-count',
      make(rng) {
        const k = rng.pick([1, 2, 3, 4])
        const answer = expectedMismatchSites(HUMAN_DIPLOID_BP, k)
        let ways = 1
        for (let i = 1; i <= k; i++) ways = (ways * (GUIDE_NT - k + i)) / i
        return {
          kind: 'numeric',
          prompt: `How many sites in a diploid human genome ($6.2 \\times 10^{9}$ bp, both strands, NGG required) would you
expect to differ from a given 20-letter target at exactly ${k} ${k === 1 ? 'position' : 'positions'}? (There are
$\\binom{20}{${k}}$ ways to choose which positions differ and 3 wrong letters at each.)`,
          answer,
          unit: 'sites',
          tolerance: 0.06,
          solution: `Sequences with exactly ${k} mismatches: $\\binom{20}{${k}} \\times 3^{${k}} = ${exact(ways)} \\times ${3 ** k} = ${exact(ways * 3 ** k)}$.
Each has probability $(1/4)^{20} \\times 1/16$, and there are $1.24 \\times 10^{10}$ positions to search, giving
${num(answer)} sites.`,
          hint: 'Count the sequences at that distance, then use the same per-position probability.',
        }
      },
    },
    {
      id: 'biallelic-knockout',
      make(rng) {
        const edit = rng.pick([0.3, 0.5, 0.6, 0.8, 0.9])
        const frameshift = rng.pick([2 / 3, 1])
        const share =
          frameshift === 1
            ? 'every one of the resulting indels shifts the reading frame and so disables'
            : 'two thirds of the resulting indels shift the reading frame and so disable'
        const perAllele = edit * frameshift
        const answer = perAllele ** 2 * 100
        return {
          kind: 'numeric',
          prompt: `A guide edits ${edit * 100}% of alleles in a population of diploid cells, and ${share} the gene. In what
percentage of cells are both copies disabled?`,
          answer,
          unit: '%',
          solution: `Per allele: $${edit} \\times ${fmt(frameshift)} =$ ${num(perAllele)}. Both alleles independently:
$${fmt(perAllele)}^2 =$ ${num(perAllele ** 2)}, i.e. ${num(answer)}%.`,
          hint: 'Each allele is edited independently.',
        }
      },
    },
    {
      id: 'frameshift-fraction',
      make(rng) {
        const maxIndel = rng.pick([3, 4, 5, 7, 8, 10, 12])
        // Indel lengths 1..maxIndel, each equally likely; those divisible by 3 keep the frame.
        const inFrame = Math.floor(maxIndel / 3)
        const answer = ((maxIndel - inFrame) / maxIndel) * 100
        return {
          kind: 'numeric',
          prompt: `Repair of a Cas9 cut leaves an insertion or deletion whose length is equally likely to be any whole number
from 1 to ${maxIndel} bases. What percentage of these shift the reading frame?`,
          answer,
          unit: '%',
          tolerance: 0.02,
          solution: `Lengths divisible by 3 keep the frame: there are ${inFrame} of them out of ${maxIndel}. So
$(${maxIndel} - ${inFrame})/${maxIndel} =$ ${num((maxIndel - inFrame) / maxIndel)}, i.e. ${num(answer)}%.`,
          hint: 'The code reads in triplets.',
        }
      },
    },
    {
      id: 'repair-choice',
      make() {
        return {
          kind: 'choice',
          prompt:
            'You cut a gene with Cas9 and supply no repair template. What should you expect, and why?',
          options: [
            'Mostly small insertions or deletions at the cut site from non-homologous end joining, two thirds of which shift the reading frame and knock the gene out.',
            'The two ends rejoin exactly as they were, because end joining restores the original sequence.',
            'A precise deletion of the 20 base pairs the guide matched, because that is the sequence Cas9 recognised.',
            'Nothing, because a double-strand break cannot be repaired without a template and the cell dies.',
          ],
          correct: 0,
          solution: `End joining is fast and sloppy: it ligates the ends and often loses or gains a few bases doing it. That is
why a knockout is the default outcome, and why getting a *chosen* sequence needs either a template (HDR) or an editor that does
not cut both strands at all.`,
        }
      },
    },
    {
      id: 'pam-purpose',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does Cas9 require a PAM next to its target, from the bacterium\'s point of view?',
          options: [
            'The bacterium\'s own CRISPR array contains the same spacer sequences, but without an adjacent PAM, so requiring the PAM stops the cell from cutting its own immune memory.',
            'The PAM is where the guide RNA pairs with the DNA, so without it there is nothing for the guide to bind.',
            'The PAM marks the boundary between the repeats and the spacers in the CRISPR array.',
            'The PAM is the sequence the bacterium adds to viral DNA to tag it as foreign.',
          ],
          correct: 0,
          solution: `Self versus non-self, solved by sequence context rather than by sequence. The PAM is read on the strand the
guide does not pair with, and is a requirement for binding as well as for cutting.`,
        }
      },
    },
    {
      id: 'editing-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of a Cas9 knockout in order, starting from the sequence you want to disrupt.',
          items: [
            'Find a 20-base stretch in the gene that is followed immediately by an NGG',
            'Order a guide RNA whose spacer matches those 20 bases',
            'Get the guide and the Cas9 protein (or genes for them) into the cell',
            'Cas9 finds a PAM, unwinds the DNA and tests it against the guide, then cuts both strands 3 bp from the PAM',
            'End joining repairs the break, usually inserting or deleting a few bases',
            'Sequence the region to see which cells carry a frameshift',
          ],
          solution:
            'Choosing the site is constrained by the PAM; everything after the cut is the cell\'s own repair, which is why the outcome is a distribution of indels rather than a single defined product.',
        }
      },
    },
    {
      id: 'specificity-explain',
      make() {
        return {
          kind: 'explain',
          prompt: `A colleague argues that CRISPR must be safe because a 20-letter address can only occur once in a genome of
six billion letters. Using the numbers in this topic, say where the argument is right, where it breaks down, and what follows
for how a therapeutic guide RNA should be chosen.`,
          modelAnswer: `The counting is right. A specific 20-mer occurs once in $4^{20} = 1.1 \\times 10^{12}$ positions, and a
diploid genome searched on both strands offers only $1.24 \\times 10^{10}$ positions; requiring an NGG as well gives an expected
number of perfect off-target matches of about $7 \\times 10^{-4}$. So a perfectly discriminating 20-letter reader would be
unique with about a hundredfold margin.

The argument breaks down because Cas9 is not a perfectly discriminating reader. Efficient cutting needs only around 13
contiguous paired bases next to the PAM, and up to six mismatches at the PAM-distal end are tolerated. Repeating the
calculation with 13 effective letters gives about 12 expected sites, and counting sites with three mismatches anywhere in the
20 gives a similar figure of roughly 20. The specificity is set by how much of the guide must match, not by how long it is.

Two further corrections cut the other way and have to be measured rather than calculated: real genomes are not random
sequence, so repeats and gene families change the number of near-matches; and chromatin and dwell time decide whether a
near-match is actually cut.

What follows is that a therapeutic guide is chosen by screening candidate guides for near-matches in the actual genome,
measuring where cutting happens experimentally, and preferring guides whose near-matches lie in harmless places, with
engineered higher-specificity Cas9 variants or paired nickases where more margin is needed.`,
          rubric: [
            'Does the $4^{20}$ versus genome-size calculation and concludes a perfect 20-letter match is essentially unique',
            'Identifies the real limit as partial matching (a seed of about 13 bases near the PAM; tolerated PAM-distal mismatches) and redoes the estimate to get roughly ten to twenty sites',
            'Notes that random-sequence arithmetic is only an estimate, because genomes contain repeats and because chromatin affects access',
            'Concludes that off-targets must be measured experimentally and that guide choice and enzyme engineering are the levers',
          ],
          solution: `The gap between $7 \\times 10^{-4}$ and about 12 expected sites is the whole off-target problem, and it comes
from the enzyme's tolerance rather than from the information content of the guide.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Jinek, Chylinski, Fonfara, Hauer, Doudna & Charpentier (2012), "A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity", Science 337:816-821',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6286148/',
      detail:
        'Mature crRNA alone did not direct cleavage; tracrRNA was required for both cleavage and target binding; HNH cuts the complementary strand and RuvC-like domain the non-complementary strand; cleavage 3 bp upstream of the PAM; PAM is NGG and both G\'s are needed for efficient cleavage and for binding; a single chimeric RNA fusing crRNA to tracrRNA guided correct cleavage; efficient cleavage required at least 13 contiguous base pairs proximal to the PAM, and up to six contiguous mismatches at the 5′ (PAM-distal) end of the protospacer were tolerated.',
    },
    {
      title: 'Wikipedia, "Cas9"',
      url: 'https://en.wikipedia.org/wiki/Cas9',
      detail:
        'SpCas9 PAM NGG, three nucleotides on the non-target strand, cleavage three nucleotides downstream of the PAM; NAG and NGA tolerated with lower activity; 20 nt spacer; crRNA + tracrRNA fused into sgRNA in 2012; about 160 kDa; HNH cuts the target strand between protospacer positions 18 and 17, RuvC the non-target strand; a 2024 study found about 85% of on-target cuts blunt and about 15% with a 1-nt 5′ overhang; cleavage fast (k ≥ 700 s⁻¹) but product release slow (t½ ≈ 43-91 h).',
    },
    {
      title: 'Wikipedia, "CRISPR gene editing"',
      url: 'https://en.wikipedia.org/wiki/CRISPR_gene_editing',
      detail:
        'Bolotin 2005 found a CRISPR locus with the large protein Cas9; Koonin 2006 proposed the immune function; Horvath 2007 showed experimentally that CRISPR is adaptive immunity by integrating new phage DNA into the array; Doudna and Charpentier\'s teams first showed RNA-programmed editing of genomic DNA in 2012; HDR repair template should extend 40 to 90 bp beyond the cut; transient inhibition of NHEJ and TMEJ can raise HDR efficiency to as high as 93%; SpCas9\'s NGG PAM occurs roughly every 8 to 12 bp in the human genome; Casgevy approved in the UK November 2023, Bahrain 2 December 2023, US FDA 8 December 2023.',
    },
    {
      title: 'FDA press release, "FDA Approves First Gene Therapies to Treat Patients with Sickle Cell Disease" (8 December 2023)',
      url: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease',
      detail:
        'Casgevy and Lyfgenia approved 8 December 2023 for sickle cell disease in patients 12 and older; Casgevy is the first FDA-approved therapy using CRISPR/Cas9. Single-arm trial: primary outcome freedom from severe vaso-occlusive crises for at least 12 consecutive months during 24 months of follow-up; 44 patients treated, and of the 31 evaluable, 29 (93.5%) met it, with no graft failure or rejection. Page read 12 December 2026.',
    },
    {
      title: 'The Nobel Prize in Chemistry 2020',
      url: 'https://www.nobelprize.org/prizes/chemistry/2020/summary/',
      detail: 'Awarded jointly to Emmanuelle Charpentier and Jennifer A. Doudna "for the development of a method for genome editing".',
    },
    {
      title: 'Wikipedia, "Exagamglogene autotemcel" (Casgevy)',
      url: 'https://en.wikipedia.org/wiki/Exagamglogene_autotemcel',
      detail:
        'First cell-based gene therapy using CRISPR/Cas9 approved by the FDA; modified stem cells increase fetal haemoglobin; myeloablative conditioning then a single infusion of the patient\'s own edited cells; UK November 2023, US FDA December 2023 (sickle cell) and January 2024 (beta thalassaemia), EU February 2024; of 31 evaluable patients in a 44-patient single-arm trial, 29 (93.5%) were free of severe vaso-occlusive crises for at least 12 consecutive months; list price US$2.2 million.',
    },
    {
      title: 'de la Fuente, Locatelli, Frangoul, Grupp et al. (2023), exagamglogene autotemcel efficacy and safety, HemaSphere abstract',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10112499',
      detail:
        'Non-viral ex vivo CRISPR/Cas9 editing at the erythroid enhancer region of BCL11A in autologous CD34+ cells; in sickle cell disease mean HbF exceeded 20% of total haemoglobin by month 3 and reached about 40% by month 4, then remained stable; 42 of 44 thalassaemia patients became transfusion-free; all 31 sickle cell patients were free of severe vaso-occlusive crises after infusion.',
    },
  ],
}
