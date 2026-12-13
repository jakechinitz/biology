import { num } from '../answers'
import type { Topic } from '../types'

/** Haploid human reference genome, base pairs (Wikipedia, Human genome: GRCh38.p14 ≈ 3.1 × 10⁹ bp). */
const HUMAN_HAPLOID_BP = 3.1e9

/** Phred quality score Q to error probability per base: p = 10^(−Q/10). */
function phredToError(q: number): number {
  return 10 ** (-q / 10)
}

export const sequencing: Topic = {
  id: 'l8-sequencing',
  level: 8,
  unit: 'reading',
  title: 'Sequencing DNA',
  summary:
    'Three generations of machines read DNA: chain termination gives 600 accurate bases, sequencing by synthesis gives billions of short reads for a few hundred dollars a genome, and nanopores and circular consensus give reads tens of kilobases long.',
  prereqs: ['l8-pcr-cloning'],
  minutes: 22,
  why: `Nothing else in this level exists without cheap sequencing. Reading a genome, counting the RNA in one cell,
mapping where in a tissue a gene is on, scoring a million CRISPR edits: all of them end as a pile of short DNA
sequences and a counting problem. The cost of reading a genome fell by about six orders of magnitude in twenty years,
which is the single fact that reshaped biology into a data science, and the error modes of each machine decide what you
are allowed to conclude.`,
  body: [
    {
      kind: 'text',
      md: `To **sequence** DNA is to determine the order of its letters. Every method ever used does it the same way in
outline: make the invisible difference between A, C, G and T into something a machine can measure, then read the
measurements in order.

**Chain termination (Sanger, 1977).** Copy the template with a polymerase, as in PCR, but include a small amount of a
**dideoxynucleotide** (ddNTP), a building block that lacks the 3′-OH group the next phosphodiester bond needs. Whenever
one is added the chain stops dead. Since stopping is random, the tube fills with copies of every possible length. Sort
them by size and the length at which each letter appears tells you where that letter sits.

In the modern version each of the four ddNTPs carries a different fluorescent dye, all four run in one tube, and the
products are separated in a thin **capillary** (a fine glass tube in which DNA migrates through a gel under an electric
field, small molecules travelling fastest) with a detector at the end. The output is a trace of four coloured peaks.

The numbers: one reaction reads about 300-1000 bases directly, in practice 500-600 with a maximum near 800, at an
accuracy of about 99.99%. The first 15-40 bases and anything past 700-900 are unreliable. A 96-capillary machine makes
about 0.17 megabases an hour. The Human Genome Project was done this way, which is why it took 13 years.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Sequencing accuracy is quoted as a **Phred quality score**:

$$Q = -10 \\log_{10} p$$

where $p$ is the probability that the base is wrong. So Q20 is 1 error in 100, Q30 is 1 in 1000, Q40 is 1 in 10,000.
Errors on independent reads of the same base multiply rather than add, so two reads that agree are far more
trustworthy than either alone. That is the basis of the consensus methods further down this page.`,
    },
    {
      kind: 'text',
      md: `**Sequencing by synthesis (Illumina).** The trick that broke the cost curve was to stop sorting molecules by
length and instead watch millions of copying reactions at once, on a glass slide, one letter per round.

1. Break the DNA into fragments and attach known **adapter** sequences (short synthetic ends that let every fragment be
   gripped, primed and indexed the same way).
2. Let each fragment attach to the slide and copy itself in place until it is a **cluster** of roughly a thousand
   identical molecules, so its signal is a thousand times brighter than one molecule's.
3. Add polymerase and all four nucleotides, each with a fluorescent dye and a **reversible terminator**: a blocking
   group that lets exactly one base be added, then is chemically removed.
4. Photograph the whole slide. Every cluster shows the colour of the base just added. Unblock, and repeat.

After $n$ rounds you have read $n$ bases from every cluster on the slide at once. Read both ends of each fragment
(**paired-end** sequencing, written $2 \\times 150$ for 150 bases from each end) and you also learn roughly how far
apart the two reads are in the original molecule.

The trade-off is built into step 3: the chemistry drifts out of step, so accuracy falls with read length. As of 2026
Illumina's largest **flow cell** (the glass slide the clusters grow on, held in a cartridge) yields 26-35 billion
fragments; read from both ends that is 52-70 billion reads, or 8-10.5 terabases ($10^{12}$ bases) in about 48
hours, with at least 85% of bases at Q30 or better. The longest read length offered is $2 \\times 300$, where the
guarantee falls to 75% of bases at Q30 and which is sold only on the smallest flow cell: the trade-off between
length and accuracy, made visible in a price list.`,
    },
    {
      kind: 'text',
      md: `**Long reads.** Both long-read methods read single molecules, with no amplification and no synchronisation.

*Nanopore* (Oxford Nanopore Technologies) threads a DNA strand through a protein pore set in a membrane, with a voltage
across it. Ions flowing through the pore make a tiny current; the bases sitting in the constriction block it by an
amount that depends on which they are, so the current trace over time is a signal that software translates into
letters. The strand passes at roughly 450 bases per second. Because nothing is being copied, there is no limit in
principle on read length: the telomere-to-telomere human assembly below used reads over 100 kilobases. Single-read
accuracy is the weak point and the thing that has improved most: above 99% with the R10.4.1 pore, and 99.75% (Q26)
quoted with the current basecalling models.

*Circular consensus (PacBio HiFi)* takes the opposite approach to accuracy. Circularise the molecule, then let a
polymerase go round it many times, watching the light flashes as each base is added. Each pass is error-prone, but the
errors are independent, so the consensus of many passes over the same molecule is accurate: PacBio quotes 99.9%
(99.95%, Q33, in their comparison table) for reads of 1-25 kb.`,
    },
    {
      kind: 'text',
      md: `| | Read length | Single-read accuracy | Scale | Where it wins |
|---|---|---|---|---|
| Sanger | 500-800 b | about 99.99% | one read at a time | checking one plasmid or one PCR product |
| Illumina | 50-300 b each end | ≥85% of bases at Q30 ($2 \\times 150$) | tens of billions of reads per run | counting (expression, variants at known sites), cheapest per base |
| Nanopore | kilobases to >100 kb | >99% (R10.4.1), 99.75% quoted with current models | portable to large | repeats, structural variants, long-range phasing, field work |
| PacBio HiFi | 1-25 kb | about 99.9% | large | assembling genomes from scratch |`,
    },
    {
      kind: 'text',
      md: `**Coverage, and why you need more reads than bases.** A sequencer does not read a genome; it reads random
fragments of it. With $N$ reads of length $L$ from a genome of length $G$, the average number of reads covering any
given base is the **depth** or **coverage**:

$$d = \\frac{N L}{G}$$

Reads land at random, so the number covering a particular base is roughly Poisson with mean $d$ (the counting
statistics of Level 0), and the fraction of the genome covered by no read at all is $e^{-d}$. This is why nobody
sequences at $1\\times$: at $d = 1$ about 37% of the genome is missing. At $30\\times$, the standard for human
whole-genome sequencing, $e^{-30} = 10^{-13}$, so the expected number of uncovered bases in 3.1 billion is well under
one, and you also have about 30 independent observations of every base, which is what lets you tell a real
heterozygous site (half the reads disagree) from a sequencing error (one read in a thousand disagrees).`,
    },
    {
      kind: 'check',
      prompt: `A book has been copied in overlapping fragments. The average page appears many times. Does that guarantee
that every page is present?`,
      explanation: `An average hides gaps. Extra copies of one page can compensate numerically for a missing page without
telling us anything about the missing text. This is the distinction between average depth and the fraction
covered.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Coverage protects against *random* gaps, not systematic ones. A stretch that cannot be amplified, cannot be
read through, or is identical to a thousand other places in the genome stays unreadable at any depth. Those are exactly
the regions that were missing from the human reference for twenty years, and they are where long reads earn their
keep.`,
    },
    {
      kind: 'text',
      md: `**The cost curve.** The figures below come from the US National Human Genome Research Institute's own
accounting and from the manufacturer's current list price, so they are not quite like for like: an early figure is a
research programme's budget, a late one is a consumables price for one sample on a full machine. Even allowing for
that, the fall is the steepest in the history of any measurement technique.

| When | Cost of one human genome, in US dollars | What it was |
|---|---|---|
| 1990-2003 | about 2.7 billion (US funding) | the whole Human Genome Project, including mapping, tools and biology |
| 2003 | about 500 million to 1 billion | NHGRI's estimate for producing the first reference sequence itself |
| 2003 | about 50 million | what a second genome would have cost with the same technology |
| 2006 | about 14 million | a draft genome, late Sanger era |
| mid-2015 | just above 4,000 | short-read draft genome |
| late 2015 | below 1,500 | short-read draft genome |
| as of 2026 | 200 claimed | Illumina's list-price figure for a genome on its largest flow cell |

From tens of millions of dollars per genome to a few hundred is a factor of several hundred thousand in about twenty
years, and the drop came from parallelism rather than from any one clever chemistry: millions of reactions on one
slide, read by one camera.`,
    },
    {
      kind: 'text',
      md: `**The genome that was finally finished.** The reference genome published in 2001-2003 was never complete. In
May 2020 it still had 79 unresolved gaps, which could have accounted for as much as 5% of the genome: centromeres,
the short arms of some chromosomes, long tandem repeats, regions where short reads simply cannot be placed.

In 2022 the Telomere-to-Telomere consortium (Nurk and colleagues) published the first gapless human genome,
**T2T-CHM13**: 3,054,815,472 base pairs of nuclear DNA plus the 16,569-base mitochondrial genome. It added or corrected
238 megabases of sequence relative to the previous reference, 182 Mb of which has no counterpart there at all, and
raised the count of assembled bases from 2.92 to 3.05 gigabases. Its annotation holds 19,969 protein-coding genes
against 19,890 before.

Two choices made it possible. The DNA came from CHM13, a cell line derived from a **hydatidiform mole** (a
non-viable conception that carries two copies of one parental genome), so it is almost perfectly homozygous and there
are no two versions of each chromosome to disentangle. And it was sequenced with everything at once: PacBio HiFi at
$30\\times$ for accuracy, nanopore ultra-long reads at $120\\times$ to span the repeats, plus short reads and
chromosome-contact data to check the result.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `$Q = -10\\log_{10} p$, so Q30 = 1 error in 1000. Depth $d = NL/G$; uncovered fraction $e^{-d}$; human
whole-genome standard is $30\\times$, which is 93 gigabases of sequence. A finished human genome:
$3.055 \\times 10^{9}$ bp (T2T-CHM13, 2022). Cost per genome: hundreds of millions of dollars in 2003, a few hundred
dollars as of 2026.`,
    },
  ],
  worked: {
    problem: `You want $30\\times$ coverage of the 3.1 Gb human haploid genome with $2 \\times 150$ paired-end reads.
How many read pairs is that, what fraction of a flow cell holding 35 billion fragments (one read pair each) does it
use, and how many bases of the genome would you expect to be covered by no read at all?`,
    steps: [
      'Total sequence needed: $d \\times G = 30 \\times 3.1 \\times 10^{9} = 9.3 \\times 10^{10}$ bases, i.e. 93 Gb.',
      'Each read pair gives $2 \\times 150 = 300$ bases, so pairs needed $= 9.3 \\times 10^{10} / 300 = 3.1 \\times 10^{8}$, about 310 million pairs.',
      'The flow cell gives 35 billion read pairs, so one genome uses $3.1 \\times 10^{8} / 3.5 \\times 10^{10} = 0.89\\%$ of it: about 110 genomes per flow cell, matching the 10.5 Tb output divided by 93 Gb. Illumina itself quotes about 64 genomes per flow cell, because a real run pays for more sequence per genome than the bare $30\\times$ calculation: duplicate fragments, uneven coverage and reads that fail to map.',
      'Uncovered fraction $= e^{-30} = 9.4 \\times 10^{-14}$. Times $3.1 \\times 10^{9}$ bases gives $2.9 \\times 10^{-4}$ bases.',
    ],
    answer: `About 310 million read pairs, under 1% of one large flow cell, and an expected 0.0003 bases missed by
chance. Any region actually missing from the result is missing for a systematic reason, not a statistical one.`,
  },
  problems: [
    {
      id: 'depth-from-reads',
      make(rng) {
        const millions = rng.pick([50, 100, 200, 400, 800])
        const readLen = rng.pick([100, 150, 250])
        const genome = rng.pick([
          { name: 'the 4.6 Mb *E. coli* genome', bp: 4.6e6 },
          { name: 'the 3.1 Gb human haploid genome', bp: HUMAN_HAPLOID_BP },
          { name: 'the 12.2 Mb budding-yeast genome', bp: 1.22e7 },
        ])
        const answer = (millions * 1e6 * readLen) / genome.bp
        return {
          kind: 'numeric',
          prompt: `${millions} million single reads of ${readLen} bases each are mapped to ${genome.name}. What is the average
depth of coverage?`,
          answer,
          unit: '×',
          solution: `$d = NL/G$, so $d =$ ${num(millions * 1e6)} $\\times ${readLen}$, divided by ${num(genome.bp)}, which is
${num(answer)}.`,
          hint: 'Total bases read, divided by the length of the genome.',
        }
      },
    },
    {
      id: 'reads-for-depth',
      make(rng) {
        const depth = rng.pick([10, 15, 30, 60, 100])
        const pairLen = rng.pick([
          { label: '$2 \\times 100$', bases: 200 },
          { label: '$2 \\times 150$', bases: 300 },
          { label: '$2 \\times 250$', bases: 500 },
        ])
        const answer = (depth * HUMAN_HAPLOID_BP) / pairLen.bases
        return {
          kind: 'numeric',
          prompt: `How many read pairs of ${pairLen.label} bases are needed for ${depth}× coverage of the 3.1 Gb human haploid
genome?`,
          answer,
          unit: 'read pairs',
          solution: `Bases needed: $${depth} \\times 3.1 \\times 10^{9} =$ ${num(depth * HUMAN_HAPLOID_BP)}. Divided by
${pairLen.bases} bases per pair: ${num(answer)} pairs.`,
          hint: 'Depth times genome size gives the bases of sequence required.',
        }
      },
    },
    {
      id: 'poisson-gaps',
      make(rng) {
        const depth = rng.pick([1, 2, 3, 5, 8, 10])
        const genome = rng.pick([
          { name: 'the 3.1 Gb human haploid genome', bp: HUMAN_HAPLOID_BP },
          { name: 'the 4.6 Mb *E. coli* genome', bp: 4.6e6 },
        ])
        const answer = genome.bp * Math.exp(-depth)
        return {
          kind: 'numeric',
          prompt: `Reads land at random positions, so the number covering a given base is Poisson with mean equal to the depth.
At ${depth}× coverage of ${genome.name}, how many bases are expected to be covered by no read at all?`,
          answer,
          unit: 'bases',
          tolerance: 0.06,
          solution: `$P(0) = e^{-d} = e^{-${depth}} =$ ${num(Math.exp(-depth))}. Times ${num(genome.bp)} bases:
${num(answer)}.`,
          hint: 'The Poisson probability of zero events with mean $d$ is $e^{-d}$.',
        }
      },
    },
    {
      id: 'phred-errors',
      make(rng) {
        const q = rng.pick([20, 25, 30, 33, 40])
        const len = rng.pick([150, 300, 1000, 10000])
        const answer = len * phredToError(q)
        return {
          kind: 'numeric',
          prompt: `A read of ${num(len)} bases has an average quality score of Q${q}. How many wrong bases does it contain on
average?`,
          answer,
          unit: 'errors',
          tolerance: 0.06,
          solution: `$p = 10^{-Q/10} = 10^{-${q}/10} =$ ${num(phredToError(q))} per base. Times ${num(len)} bases:
${num(answer)} errors.`,
          hint: 'Convert the quality score to an error probability per base first.',
        }
      },
    },
    {
      id: 'genomes-per-run',
      make(rng) {
        const terabases = rng.pick([1, 3, 8, 10.5])
        const depth = rng.pick([30, 15, 60])
        const answer = (terabases * 1e12) / (depth * HUMAN_HAPLOID_BP)
        return {
          kind: 'numeric',
          prompt: `A sequencing run produces ${terabases} terabases (${num(terabases * 1e12)} bases) of data. How many human
genomes can it cover at ${depth}×, taking the haploid genome as 3.1 Gb?`,
          answer,
          unit: 'genomes',
          solution: `One genome at ${depth}× needs $${depth} \\times 3.1 \\times 10^{9} =$ ${num(depth * HUMAN_HAPLOID_BP)} bases.
${num(terabases * 1e12)} / ${num(depth * HUMAN_HAPLOID_BP)} $\\approx$ ${num(answer)} genomes.`,
        }
      },
    },
    {
      id: 'cost-drop',
      make(rng) {
        const then = rng.pick([
          { label: 'about 14 million dollars in 2006', dollars: 14e6 },
          { label: 'about 50 million dollars (a second genome in 2003)', dollars: 50e6 },
          { label: 'just above 4,000 dollars in mid-2015', dollars: 4000 },
        ])
        const now = rng.pick([200, 600, 1000])
        const answer = then.dollars / now
        return {
          kind: 'numeric',
          prompt: `A human genome cost ${then.label}. At ${now} dollars per genome, by what factor has the cost fallen?`,
          answer,
          unit: 'fold',
          solution: `${num(then.dollars)} / ${num(now)} $\\approx$ ${num(answer)}-fold.`,
        }
      },
    },
    {
      id: 'which-technology',
      make(rng) {
        const task = rng.pick([
          {
            q: 'determine whether a patient carries a 15-kilobase deletion that removes most of a gene, in a region full of repeated sequence',
            right:
              'Long reads (nanopore or HiFi), because a single read can span the whole deletion and its repetitive flanks, so the breakpoints can be placed unambiguously.',
            wrong: [
              'Short paired-end reads at very high depth, because depth is what determines whether a variant is detected.',
              'Sanger sequencing of a PCR product, because its per-base accuracy is the highest of any method.',
              'Short reads with a longer read length of $2 \\times 300$, because 600 bases is enough to cross most repeats.',
            ],
          },
          {
            q: 'count how many molecules of each of 20,000 genes are present in a sample, as cheaply as possible',
            right:
              'Short-read sequencing by synthesis, because counting needs many cheap reads rather than long ones, and it gives the lowest cost per read by orders of magnitude.',
            wrong: [
              'Nanopore sequencing, because reading each molecule end to end is the only way to count it once.',
              'Sanger sequencing, because its 99.99% accuracy prevents miscounting.',
              'PacBio HiFi, because circular consensus removes the counting errors caused by amplification.',
            ],
          },
          {
            q: 'check that a 900-base-pair insert in a plasmid you just built is correct, for one sample, today',
            right:
              'Sanger sequencing, because one capillary reaction reads 500-800 bases at about 99.99% accuracy and needs no library preparation or batching.',
            wrong: [
              'A full short-read run, because its cost per base is the lowest available.',
              'Nanopore sequencing, because only single-molecule reading can confirm a construct.',
              'PacBio HiFi, because 99.9% accuracy is required for plasmid validation.',
            ],
          },
          {
            q: 'assemble the genome of a newly collected insect species from scratch, with no reference to align to',
            right:
              'Long accurate reads (PacBio HiFi), because assembly without a reference depends on reads long enough to span repeats and accurate enough to overlap unambiguously.',
            wrong: [
              'Short reads at 100× depth, because depth compensates for read length when assembling.',
              'Sanger sequencing of thousands of clones, because this is how the human genome was assembled.',
              'Short reads of $2 \\times 300$, because paired ends already give long-range information.',
            ],
          },
        ])
        return {
          kind: 'choice',
          prompt: `Which sequencing approach fits this job best: ${task.q}?`,
          options: [task.right, ...task.wrong],
          correct: 0,
          solution: `Match the machine to what limits the answer: read length for spanning things, read count for counting
things, turnaround and simplicity for checking one small thing.`,
        }
      },
    },
    {
      id: 'sbs-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of one Illumina sequencing run in order.',
          items: [
            'Fragment the DNA and attach adapters to both ends of every fragment',
            'Let each fragment bind the flow cell and copy itself in place into a cluster of about a thousand identical molecules',
            'Add polymerase and the four dye-labelled, reversibly terminated nucleotides, so exactly one base is added per cluster',
            'Photograph the whole flow cell: each cluster shows the colour of the base just added',
            'Chemically remove the blocking group and the dye, then repeat for the next cycle',
          ],
          solution:
            'Prepare, cluster, extend by one base, image, unblock. The number of cycles is the read length, and the number of clusters is the number of reads.',
        }
      },
    },
    {
      id: 't2t-added',
      make(rng) {
        const added = rng.pick([238e6, 182e6])
        const answer = (added / 3.055e9) * 100
        return {
          kind: 'numeric',
          prompt: `The 2022 telomere-to-telomere human assembly is 3.055 Gb and added ${num(added)} base pairs relative to the
previous reference. What percentage of the finished genome is that added sequence?`,
          answer,
          unit: '%',
          solution: `${num(added)} / $3.055 \\times 10^{9}$ $=$ ${num(added / 3.055e9)}, i.e. ${num(answer)}%.`,
          hint: 'A small percentage, concentrated in centromeres and long repeats.',
        }
      },
    },
  ],
  media: ['wehi-dna-replication-2010'],
  sources: [
    {
      title: 'Wikipedia, "Sanger sequencing"',
      url: 'https://en.wikipedia.org/wiki/Sanger_sequencing',
      detail:
        'ddNTPs lack the 3′-OH needed for the next bond; dNTP:ddNTP about 100:1; dye-terminator version runs all four in one tube; capillary electrophoresis, up to 384 samples per batch; reads about 300-1000 nt, max about 800 bp, typically 500-600; accuracy about 99.99%; poor quality in the first 15-40 bases and after 700-900; 96-lane capillary array 0.166 Mb/h; 1977 Sanger, 1986 fluorescence detection (Smith), March 1987 first automated instrument.',
    },
    {
      title: 'Wikipedia, "Illumina dye sequencing"',
      url: 'https://en.wikipedia.org/wiki/Illumina_dye_sequencing',
      detail:
        'Bridge amplification builds clusters of roughly 1000 identical copies per fragment; reversible fluorescent blockers allow one base per cycle; the flow cell is imaged each cycle; paired-end reads read both ends; substitution errors from the polymerase, commonest at the 3′ end of reads.',
    },
    {
      title: 'Illumina, NovaSeq X Series specifications (accessed 2026)',
      url: 'https://www.illumina.com/systems/sequencing-platforms/novaseq-x-plus/specifications.html',
      detail:
        '25B flow cell: 26-35 billion single reads and 52-70 billion paired-end reads, about 8-10.5 Tb at 2 × 150 in roughly 48 h, about 64 human genomes and 436 exomes per flow cell; ≥85% of bases at Q30 for 2 × 100 and 2 × 150, ≥90% at 2 × 50; 2 × 300 is listed only for the 1.5B flow cell (about 1-1.4 Tb, ≥75% of bases at Q30). Page read 12 December 2026.',
    },
    {
      title: 'Illumina, "Transition to high-throughput with the NovaSeq X Series" (accessed 2026)',
      url: 'https://www.illumina.com/systems/sequencing-platforms/novaseq-x-plus/applications/transition.html',
      detail: '"$200 genome on NovaSeq X Series is delivered at list price on the 25B flow cell."',
    },
    {
      title: 'Oxford Nanopore Technologies, "Accuracy" (accessed 2026)',
      url: 'https://nanoporetech.com/platform/accuracy',
      detail:
        '>99% single-read accuracy with R10.4.1 flow cells (Q20 chemistry; Kim et al., PLOS Biology 2024); 99.75% (Q26) raw-read accuracy with Dorado v5 basecalling models; human HG002 assembly N50 > 144 Mb.',
    },
    {
      title: 'Wikipedia, "Nanopore sequencing"',
      url: 'https://en.wikipedia.org/wiki/Nanopore_sequencing',
      detail:
        'A bias voltage drives ions through the pore; a strand in the pore partly blocks the current, and the drop depends on which bases occupy the constriction; strand passage about 450 nt/s.',
    },
    {
      title: 'PacBio, "HiFi sequencing" (accessed 2026)',
      url: 'https://www.pacb.com/technology/hifi-sequencing/',
      detail: 'HiFi reads: accuracy 99.9% in the text, 99.95% (Q33) in the comparison table; read lengths 1-25 kb.',
    },
    {
      title: 'Nurk et al. (2022), "The complete sequence of a human genome", Science 376:44-53',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9186530/',
      detail:
        'T2T-CHM13: 3,054,815,472 bp nuclear plus 16,569 bp mitochondrial; adds or corrects 238 Mbp of non-syntenic sequence, 182 Mbp with no primary alignment to GRCh38; assembled bases 2.92 → 3.05 Gbp (+4.5%); 63,494 genes of which 19,969 protein-coding (GRCh38: 60,090 and 19,890); PacBio HiFi 30× (about 20 kbp reads, roughly 0.1% error), ONT ultra-long 120× (reads >100 kbp), Illumina PCR-free 100×, Hi-C 70×, BioNano, Strand-seq; CHM13hTERT cell line from a complete hydatidiform mole (46,XX).',
    },
    {
      title: 'National Human Genome Research Institute, "The Cost of Sequencing a Human Genome" (updated 1 November 2021)',
      url: 'https://www.genome.gov/about-genomics/fact-sheets/Sequencing-Human-Genome-cost',
      detail:
        'First reference genome: at least $500 million, possibly up to $1 billion; a second reference genome in 2003 about $50 million; 2006 draft genome about $14 million; mid-2015 draft whole genome just above $4,000; late 2015 below $1,500; whole project about $2.7 billion in US funding against a $3 billion projection.',
    },
    {
      title: 'Wikipedia, "Human Genome Project"',
      url: 'https://en.wikipedia.org/wiki/Human_Genome_Project',
      detail:
        'Launched 1990, draft announced June 2000 and published February 2001, declared complete 14 April 2003; covered about 92% of the genome; GRC reported 79 unresolved gaps in May 2020, possibly up to 5% of the genome.',
    },
    {
      title: 'Wikipedia, "Human genome"',
      url: 'https://en.wikipedia.org/wiki/Human_genome',
      detail: 'Haploid reference GRCh38.p14 (July 2023) about 3.1 billion bp.',
    },
  ],
}
