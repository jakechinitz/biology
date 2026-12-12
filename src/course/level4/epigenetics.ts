import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Genome sizes in bp (Wikipedia, "Human genome": ≈ 6.2 billion bp diploid; Cell Biology by the Numbers, "How big are nuclei?": haploid yeast 12 Mbp). */
const GENOMES = [
  { label: 'A diploid human cell', bp: 6.2e9 },
  { label: 'A haploid budding yeast cell', bp: 1.2e7 },
]

/** Nucleosome repeat lengths within the 150-230 bp range given by Wikipedia, "Nucleosome". */
const REPEATS = [165, 180, 200, 230]

export const epigenetics: Topic = {
  id: 'l4-epigenetics',
  level: 4,
  unit: 'fate',
  title: 'Chromatin and epigenetic memory',
  summary:
    'DNA is wound on 30 million nucleosomes per human cell; marks on histones and on DNA, copied by enzymes that read what they write, let a cell remember which genes to keep off through many divisions.',
  prereqs: ['l4-bistability', 'l1-nucleotides'],
  minutes: 20,
  why: `Every cell in your body carries the same genome, yet a liver cell's daughters are liver cells. Something other
than the DNA sequence is copied at each division and tells the daughters which genes to use. This topic shows what
that something is made of and why a feedback loop of "read a mark, write the same mark" turns chemistry into memory.`,
  body: [
    {
      kind: 'text',
      md: `**Epigenetic** here means a state of gene activity that is passed through cell division without any change
in the DNA sequence. The test is inheritance: a gene that is simply off because its activator is absent today is
regulated, not epigenetically silenced. A gene that stays off in the daughters after the original signal is gone
carries a memory, and the question is where that memory is stored.

The answer is in **chromatin**, DNA together with the proteins packaging it. Two kinds of carrier matter most:
chemical marks on histone proteins, and methyl groups on the DNA itself.`,
    },
    {
      kind: 'text',
      md: `**The nucleosome.** About 147 bp of DNA wraps about 1.7 times around a disc of eight histone proteins (two
each of H2A, H2B, H3 and H4), about 11 nm across. Neighbouring discs are joined by *linker DNA*, 10-80 bp depending on
species and cell type, so one nucleosome occurs every 150-230 bp (the *repeat length*). At about 200 bp per repeat a
diploid human genome of 6.2 billion bp carries about **30 million** nucleosomes, and roughly three quarters of all DNA
is wrapped.

Wrapped DNA is hard for proteins to read. Single-molecule measurements show the wrap is not static: the DNA stays fully
wrapped for about 250 ms, then peels partly off for 10-50 ms before rewrapping. A transcription factor whose site is
inside a nucleosome therefore gets brief windows, roughly 4-17% of the time on these numbers, instead of constant access.
Where nucleosomes sit, and how tightly they pack, is the first layer of control.`,
    },
    {
      kind: 'text',
      md: `**Histone marks.** Each histone has a floppy tail that sticks out of the disc. Enzymes add and remove small
chemical groups on these tails (acetyl, methyl, phosphate), and other proteins bind the marked tails. A few marks are
read so consistently that they serve as labels in genome maps:

| Mark | Usually found at |
|---|---|
| H3K4me3 (three methyl groups on lysine 4 of histone H3; lysine is one of the 20 amino acids) | active promoters |
| H3K27ac (acetyl on lysine 27) | active enhancers and promoters |
| H3K27me3 | genes held off by Polycomb proteins, a family of silencing complexes |
| H3K9me3 | heterochromatin (densely packed, mostly silent chromatin), bound by heterochromatin protein 1 (HP1) |

These are correlations with activity. Whether a given mark causes silencing or only follows it differs from mark to
mark and is an active research question.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Read-write feedback.** Many mark-writing enzymes are recruited by the very mark they make. A marked patch
therefore recruits a writer that marks its neighbours, which recruit more writer. This is positive feedback, and
positive feedback with enough nonlinearity is **bistable** (the bistability topic): a region can sit stably marked or
stably unmarked, and a transient signal can flip it from one to the other for good.`,
    },
    {
      kind: 'text',
      md: `**Why feedback is needed, not just copying.** When DNA replicates, the old histones are shared at random between
the two daughter strands and new, unmarked histones fill the gaps, so each daughter starts with about half the marks.
A mark copied only by direct templating would fade with every division. Dodd and colleagues (2007) modelled this and
found that read-write feedback can hold two states through both random noise and the halving at replication, but only if
modification is cooperative (several marked nucleosomes together recruit the writer) and acts beyond immediate
neighbours.

Hathaway and colleagues (2012) watched this happen. They used a small molecule to tether the heterochromatin protein
HP1 to one gene in living mouse cells (embryonic stem cells, which can still become any cell type, and fibroblasts,
connective-tissue cells). The H3K9me3 mark spread outward in both directions at about 0.18 nucleosomes per
hour and after 5 days covered a domain of about 10 kb, silencing the gene. In fibroblasts, the domain stayed through cell
divisions for at least 8 days after the tether was released: the cells remembered a signal that was gone.`,
    },
    { kind: 'sim', sim: 'gene-circuit', caption: 'Choose "Toggle switch". Two repressors that block each other have two stable states. Push the system into one state and stop pushing: it stays. A chromatin domain held by read-write feedback behaves the same way, with "marked" and "unmarked" as the two states.' },
    {
      kind: 'text',
      md: `**DNA methylation.** In mammals a methyl group can be added to cytosine where it is followed by guanine (a
CpG). About 75% of CpGs in somatic cells (the body's cells, as opposed to eggs and sperm) are methylated. CpG is a palindrome, so the two strands carry matching sites,
and after replication each site is half-methylated: the old strand marked, the new one not. The maintenance enzyme
**DNMT1** recognises that and methylates the new strand, copying the pattern; **DNMT3A** and **DNMT3B** put down new
methylation during development.

Maintenance is good but not perfect, about 95% per site per replication. On its own that would lose most of a pattern
within 20 divisions ($0.95^{20} \\approx 0.36$). Patterns last because lost sites are re-methylated: on the inactive
X chromosome, de novo methylation of up to 16% per replication has been measured at one gene. A site's long-run
level is a balance between the two, which is a steady-state calculation of the kind in Level 0.`,
    },
    {
      kind: 'text',
      md: `Methylation tends to silence. CpGs are depleted genome-wide (they occur at about 21% of the expected frequency,
because methylated C mutates to T), except in about 25,000 **CpG islands**, mostly at promoters. Roughly 60-70% of human
genes have one, and most stay unmethylated in normal tissues. Methylation is largely erased twice per generation, in
the germ line (the cells that become eggs and sperm) and in the early embryo, resetting the slate for the next generation.

The two systems reinforce each other. In Hathaway's experiment, embryonic stem cells with low DNA methylation lost the
memory much faster: half of them re-expressed the silenced gene within 4 days of release.`,
    },
    {
      kind: 'text',
      md: `**The clearest example: X inactivation.** Female mammals have two X chromosomes; males have one. To equalise
dosage, each female cell early in the embryo picks one X at random and shuts most of it down. Mary Lyon proposed this in
1961 from the mottled coats of female mice. A long non-coding RNA, *Xist*, coats the chosen X and recruits silencing
marks; the X compacts into a dense body at the edge of the nucleus.

The choice is made once and copied forever: every descendant of that cell silences the same X. A female is therefore
a mosaic of patches, which is why tortoiseshell cats, carrying different coat-colour versions on their two Xs, are
orange and black in patches. Silencing is not total: up to a quarter of genes on the human inactive X escape it.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Epigenetic" does not mean "the environment rewrites your genes", and it does not mean every mark is a memory.
Most marks are erased and rewritten constantly, and many follow transcription rather than direct it. The well-established
cases of epigenetic memory are within one body (cell types, X inactivation, imprinting). Claims of inheritance across
generations in mammals are far more limited and debated.`,
    },
    {
      kind: 'text',
      md: `The marks also change the physical shape of chromosomes: silenced and active regions separate in the nucleus,
which is the next topic. Cell fate builds on these memories, and in Level 6 epigenetic clocks read ageing from methylation.`,
    },
  ],
  worked: {
    problem: `Model one CpG site in a dividing cell. At each replication a methylated site is copied to the new strand with
probability $E_m = 0.95$; any site that ends up unmethylated is methylated afresh with probability $E_d = 0.16$. What
fraction of cells have the site methylated at steady state? How would the methylation of a fully methylated site decay
without the de novo step?`,
    steps: [
      'Let $m$ be the methylated fraction before replication. After: $m\' = m E_m + (1 - m E_m) E_d$ (copied, or else re-methylated from scratch).',
      'At steady state $m\' = m$: $m = m E_m + E_d - m E_m E_d$, so $m^* = E_d / (1 - E_m + E_m E_d)$.',
      '$m^* = 0.16 / (0.05 + 0.152) = 0.16/0.202 \\approx 0.79$.',
      'Without re-methylation ($E_d = 0$): $m_n = E_m^n$, so $0.95^{10} \\approx 0.60$ and $0.95^{20} \\approx 0.36$.',
    ],
    answer: `About 79% methylated at steady state. Copying alone would leave only about a third after 20 divisions, so stable
patterns need active re-methylation or feedback, not just faithful copying.`,
  },
  problems: [
    {
      id: 'nucleosome-count',
      make(rng) {
        const g = rng.pick(GENOMES)
        const repeat = rng.pick(REPEATS)
        const n = g.bp / repeat
        return {
          kind: 'numeric',
          prompt: `${g.label} holds ${num(g.bp)} bp of DNA. If nucleosomes repeat every ${repeat} bp along it, about how many nucleosomes does it carry?`,
          answer: n,
          unit: 'nucleosomes',
          solution: `${num(g.bp)} / ${repeat} ≈ ${num(n)} nucleosomes.`,
        }
      },
    },
    {
      id: 'wrapped-fraction',
      make(rng) {
        const repeat = rng.pick([160, 175, 190, 200, 215, 230])
        const pct = (100 * 147) / repeat
        return {
          kind: 'numeric',
          prompt: `Each nucleosome core wraps 147 bp. In a cell type whose nucleosome repeat length is ${repeat} bp, what percentage of
the DNA is wrapped in cores rather than in linkers?`,
          answer: pct,
          unit: '%',
          solution: `147 / ${repeat} ≈ ${num(pct / 100)}, so about ${num(pct)}% is wrapped and ${num(100 - pct)}% is linker.`,
        }
      },
    },
    {
      id: 'copy-decay',
      make(rng) {
        const em = rng.pick([0.9, 0.95, 0.98, 0.99])
        const n = rng.pick([10, 20, 30, 50])
        const pct = 100 * Math.pow(em, n)
        return {
          kind: 'numeric',
          prompt: `A methylated CpG is copied to the new strand at each replication with probability ${em}, and nothing re-methylates
a site once it is lost. In what percentage of descendant lineages is the site still methylated after ${n} divisions?`,
          answer: pct,
          unit: '%',
          solution: `Each division keeps it with probability ${em}: $${em}^{${n}} \\approx$ ${num(pct / 100)}, that is ${num(pct)}%.`,
        }
      },
    },
    {
      id: 'methylation-balance',
      make(rng) {
        const em = rng.pick([0.9, 0.95, 0.97])
        const ed = rng.pick([0.02, 0.05, 0.1, 0.16])
        const m = ed / (1 - em + em * ed)
        return {
          kind: 'numeric',
          prompt: `At each replication a methylated CpG is maintained with probability $E_m = ${em}$, and an unmethylated one is
methylated de novo with probability $E_d = ${ed}$. Using $m^* = E_d/(1 - E_m + E_m E_d)$, what percentage of cells
carry the methylated site at steady state?`,
          answer: 100 * m,
          unit: '%',
          solution: `$m^* = ${ed} / (${fmt(1 - em)} + ${fmt(em * ed)}) = ${ed}/${fmt(1 - em + em * ed)} \\approx$ ${num(m)}, about ${num(100 * m)}%.`,
          hint: 'Plug in; the formula comes from setting $m\' = m E_m + (1 - m E_m)E_d$ equal to $m$.',
        }
      },
    },
    {
      id: 'spreading-time',
      make(rng) {
        const kb = rng.pick([2, 5, 10])
        const repeat = rng.pick([180, 200])
        const rate = 0.18
        const perSide = (kb * 1000) / 2 / repeat
        const hours = perSide / rate
        return {
          kind: 'numeric',
          prompt: `In a tethering experiment a silencing mark spreads outward from the tether at about ${rate} nucleosomes per hour
on each side. With one nucleosome every ${repeat} bp, how many hours until the marked domain spans ${kb} kb in total?`,
          answer: hours,
          unit: 'h',
          solution: `${kb} kb is ${num((kb * 1000) / repeat)} nucleosomes, half on each side: ${num(perSide)} per side.
Time = ${num(perSide)} / ${rate} ≈ ${num(hours)} h (${num(hours / 24)} days). Hathaway and colleagues saw a 10 kb domain after 5 days.`,
        }
      },
    },
    {
      id: 'breathing',
      make(rng) {
        const wrapped = rng.pick([200, 250, 300])
        const open = rng.pick([10, 20, 30, 50])
        const pct = (100 * open) / (wrapped + open)
        return {
          kind: 'numeric',
          prompt: `DNA on a nucleosome stays fully wrapped for ${wrapped} ms on average, then partly unwraps for ${open} ms before
rewrapping. For what percentage of the time is a site near the edge exposed?`,
          answer: pct,
          unit: '%',
          solution: `Fraction exposed = open time / cycle time = ${open} / (${wrapped} + ${open}) ≈ ${num(pct)}%.`,
        }
      },
    },
    {
      id: 'what-is-epigenetic',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which observation is the best evidence that a gene is epigenetically silenced, not just switched off?',
          options: [
            'It stays silent in the daughters of a cell after the signal that silenced it has been removed, with no change in its DNA sequence.',
            'Its promoter carries the H3K27me3 mark at the moment it is silent.',
            'It is silent in liver cells but active in muscle cells of the same person.',
            'It turns off within minutes when its activator protein is degraded.',
          ],
          correct: 0,
          solution: 'Epigenetic means the state is inherited through division without a sequence change. A mark present today, or a difference between tissues, does not by itself show memory; fast loss when the activator goes shows the opposite.',
        }
      },
    },
    {
      id: 'tortoiseshell',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is a female tortoiseshell cat orange and black in patches rather than an even mix of both colours?',
          options: [
            'Early in development each cell silences one X at random, and all its descendants keep the same X silent, forming patches.',
            'Each hair cell switches between the two X chromosomes every few days, so the pattern changes over time.',
            'Orange and black versions of the gene are on different autosomes that are lost from some tissues.',
            'Both X chromosomes are active in every cell, and the colours compete during hair growth.',
          ],
          correct: 0,
          solution: 'X inactivation is random once, then clonally inherited. Each patch is the descendants of one early cell.',
        }
      },
    },
    {
      id: 'why-bistable',
      make() {
        return {
          kind: 'explain',
          prompt: 'Replication gives each daughter chromosome only about half the old histone marks. Explain in two or three sentences how read-write feedback lets a silenced domain survive this.',
          modelAnswer: `The marks that remain recruit enzymes that write the same mark, so the domain refills itself on the new histones
after each division. Because that feedback is positive and cooperative, the system has two stable states, marked and
unmarked; halving the marks moves the domain partway but not across the threshold, so it returns to the marked state.
Without feedback the marks would simply dilute away by half every division.`,
          rubric: [
            'States that remaining marks recruit writers of the same mark (read-write)',
            'Identifies this as positive feedback giving two stable states',
            'Explains that halving does not cross the threshold, so the domain recovers',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Nucleosome"',
      url: 'https://en.wikipedia.org/wiki/Nucleosome',
      detail: '≈ 146-147 bp in ≈ 1.67 left-handed turns; octamer of H2A, H2B, H3, H4; core ≈ 11 nm; linker 10-80 bp; repeat length ≈ 150-230 bp; ≈ 30 million nucleosomes per human cell; DNA fully wrapped ≈ 250 ms then unwrapped 10-50 ms.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are nuclei?"',
      url: 'https://book.bionumbers.org/how-big-are-nuclei/',
      detail: '147 bp wrapped roughly 1¾ times around a histone octamer, ≈ 10 nm disc; haploid yeast genome 12 Mbp.',
    },
    {
      title: 'Wikipedia, "Human genome"',
      url: 'https://en.wikipedia.org/wiki/Human_genome',
      detail: '≈ 3.1 billion bp haploid, ≈ 6.2 billion bp diploid.',
    },
    {
      title: 'Wikipedia, "DNA methylation"',
      url: 'https://en.wikipedia.org/wiki/DNA_methylation',
      detail: '≈ 75% of CpGs methylated in mammalian somatic cells; CpG at ≈ 21% of expected frequency; ≈ 25,000 CpG islands; 60-70% of genes have a promoter CpG island; ≈ 10% of islands methylated in somatic tissue; DNMT1 maintenance, DNMT3A/B de novo; erasure in gametogenesis and early embryo.',
    },
    {
      title: 'Riggs & Xiong (2004), "Methylation and epigenetic fidelity", PNAS 101 (commentary on Laird et al. 2004)',
      url: 'https://doi.org/10.1073/pnas.0307781100',
      detail: 'Maintenance efficiency Em ≈ 95%; de novo methylation on the inactive X up to 16% per replication at the FMR1 CpG island (hairpin-bisulfite).',
    },
    {
      title: 'Dodd, Micheelsen, Sneppen & Thon (2007), "Theoretical analysis of epigenetic cell memory by nucleosome modification", Cell 129',
      url: 'https://doi.org/10.1016/j.cell.2007.02.053',
      detail: 'Positive feedback by modified nucleosomes gives bistability robust to noise and to random partitioning at replication; requires cooperativity and beyond-neighbour action.',
    },
    {
      title: 'Hathaway et al. (2012), "Dynamics and memory of heterochromatin in living cells", Cell 149',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3422694/',
      detail: 'HP1α tethering: H3K9me3 spreads symmetrically at ≈ 0.18 nucleosomes/h, ≈ 10 kb domain after 5 days; maintained ≥ 8 days after washout in fibroblasts; ES cells with low DNA methylation: 50.7% reactivated 4 days after washout.',
    },
    {
      title: 'Dolsten et al. (2025), "Metadomain and metaloop genome interactions in mammalian T cells", bioRxiv 2025.09.19.677419',
      url: 'https://pritykinlab.github.io/files/2025-Treg-metaloops.pdf',
      detail: 'H3K4me3 as the active promoter mark; H3K27ac a mark of active enhancers and promoters; H3K27me3 a polycomb-associated repressive mark.',
    },
    {
      title: 'Wikipedia, "X-inactivation"',
      url: 'https://en.wikipedia.org/wiki/X-inactivation',
      detail: 'Lyon 1961 from mottled coats of heterozygous female mice; random choice; inactive X stays inactive in all descendants; Xist RNA coats the X; Barr body at the nuclear periphery; up to a quarter of human Xi genes escape; tortoiseshell cats.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell', detail: 'Ch. 4, Chromosomal DNA and its packaging in the chromatin fiber; Ch. 7, Molecular genetic mechanisms that create and maintain specialized cell types' },
  ],
}
