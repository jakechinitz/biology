import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Seconds in a year (365.25 days), for converting long copy times. */
const SECONDS_PER_YEAR = 365.25 * 24 * 3600

/** Haploid human genome, about 3.1 × 10⁹ bp (Wikipedia, Human genome); a diploid cell copies twice that. */
const HUMAN_DIPLOID_BP = 6.2e9

/** Each stage of the three-step fidelity scheme in BNID 112655 (Fijalkowska et al. 2012). */
const SELECTION_ERROR = 1e-5
const PROOFREADING_FACTOR = 100
const MISMATCH_REPAIR_FACTOR = 1000

export const dnaReplication: Topic = {
  id: 'l1-dna-replication',
  level: 1,
  unit: 'nucleic-acids',
  title: 'Copying DNA',
  summary:
    'Replication forks run at hundreds of bases a second in bacteria and a few dozen in human cells, and three checks in series bring errors down to about one in ten billion.',
  prereqs: ['l1-nucleotides', 'l1-enzymes'],
  minutes: 20,
  why: `Every cell division starts with a complete copy of the genome, made fast enough to keep up with growth and
accurately enough that the copy still works. Both requirements are severe: a human cell copies six billion base pairs
in about ten hours and makes less than one mistake doing it. How the cell manages both explains the odd geometry of the
replication fork and why accuracy is built in layers, and Level 8 reuses the same copying enzyme in a test tube for
PCR (the polymerase chain reaction, which copies a chosen stretch of DNA over and over).`,
  body: [
    {
      kind: 'text',
      md: `Before a cell splits in two it must hand each daughter a full set of DNA, so every chromosome is copied once,
completely. Watson and Crick saw the trick in the structure itself. The double helix (the nucleotides topic) carries
its own copying instructions: each strand fixes the sequence of
its partner through base pairing. So replication separates the strands and builds a new partner on each old one. Every
daughter molecule ends up with one old strand and one new strand.

The enzyme that builds the new strand is **DNA polymerase** ("polymerase": an enzyme that makes a polymer). It reads the template and adds the matching nucleotide to
the end of the growing strand. The incoming building block is a nucleotide *triphosphate* (dATP, dCTP, dGTP or dTTP):
two of its three phosphates are cut off as pyrophosphate, and that release pays for the new bond.`,
    },
    {
      kind: 'text',
      md: `Two rules of the chemistry shape everything that follows.

- **Polymerases only extend.** They add nucleotides to the free 3′ end of an existing strand, so a new strand always
  grows in the 5′ → 3′ direction, and a polymerase cannot start from nothing. It needs a short **primer** to extend,
  which an enzyme called **primase** lays down as a stretch of RNA.
- **The strands run in opposite directions.** The two strands of the helix are antiparallel, so at a fork where the
  helix is being opened, one template can be copied in the direction the fork moves and the other cannot.`,
    },
    {
      kind: 'text',
      md: `The result is the **replication fork**, the Y-shaped point where the parent helix splits into two template
strands. A ring-shaped **helicase**, built of six protein chains, walks along the DNA and prises the strands apart. On one side, the **leading strand** is made continuously, following the helicase. On the
other, the **lagging strand** is made backwards in short pieces called **Okazaki fragments** (after Reiji and Tsuneko
Okazaki, who found them), each started from its own RNA primer: about 2000 nucleotides long in *E. coli* and only 100-200 in eukaryotes.

The primers are then removed and filled in with DNA, and **DNA ligase** seals the remaining **nicks** (breaks in one
strand's backbone) into a continuous strand. In a human cell that means tens of millions of fragments to start, fill and join every time the genome is
copied. The whole machine at the fork, the **replisome**, usually carries three polymerases in *E. coli*, not two.`,
    },
    {
      kind: 'media',
      id: 'wehi-dna-replication-2010',
      caption: 'An animation, not footage, at the replication fork. Notice the helix being unzipped and the two new strands being made in different ways: one smoothly, one in pieces. It is not to time scale.',
    },
    {
      kind: 'text',
      md: `**Speed.** In *E. coli* a fork moves at roughly 600 base pairs per second inside the cell, and the purified
polymerase III holoenzyme (*E. coli*'s main copying polymerase, with all its helper parts attached) runs at about 750
nucleotides per second. The circular genome of 4.6 million base pairs is copied from a single starting point, the
**origin**, by two forks running in opposite directions, so at 600-1000 bp/s per fork replication takes
about 40-65 minutes.

Human forks are far slower, about 25-30 bp/s (1.5-1.7 kb per minute), with reported values from about 4 to 40 bp/s.
At that speed a single fork would need about **seven years** to copy a diploid genome of 6.2 billion base pairs. The
cell solves this in parallel: 30,000 to 50,000 **origins of replication** fire in each S phase (the part of the **cell
cycle**, the round of growth and division, when DNA is copied), which lasts about 10 hours in many human cells.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Replication time is genome length divided by total copying speed:

$$t = \\frac{G}{n_{\\text{forks}} \\times v}$$

Bacteria have one origin and fast forks. Eukaryotes have slow forks and tens of thousands of origins, so the copy time
of a large genome is set by how origins are scheduled, not by how fast one polymerase runs.`,
    },
    {
      kind: 'text',
      md: `The two strategies produce two puzzles.

*E. coli* can divide every 20 minutes, yet it needs about 40 minutes to copy its chromosome. It does so by starting new
rounds of replication before the previous round has finished, so a fast-growing cell can hold more than six origins and
over ten forks at once. A daughter cell is born already partway through copying its genome.

In human cells, 40,000 origins with two forks each at 28 bp/s would finish the genome in about 46 minutes, yet S phase
takes about ten hours. The origins do not all fire at the start; initiation is spread through S phase, so at any moment
only part of the genome is being copied.`,
    },
    {
      kind: 'text',
      md: `**Accuracy.** Choosing the right base by shape and pairing energy alone has a limit. If the only thing
separating a right from a wrong nucleotide were a free-energy difference $\\Delta\\Delta G$, the wrong one would be chosen
a fraction of about $e^{-\\Delta\\Delta G/kT}$ of the time (the Boltzmann factor from Level 0). An error rate of
$10^{-5}$ would need $\\Delta\\Delta G = \\ln(10^5)\\,kT \\approx 11.5\\,kT$, and $10^{-10}$ would need 23 kT.

Cells reach $10^{-10}$ by checking three times in series, and the error fractions multiply:

| Stage | What happens | Errors that get through |
|---|---|---|
| Base selection | The polymerase's active site favours the correctly paired nucleotide | about $10^{-5}$ (roughly $10^{-4}$ to $10^{-6}$ by enzyme) |
| Proofreading | An **exonuclease** (a part that chews nucleotides off a strand's end, working backwards, 3′ → 5′) built into the polymerase removes a just-added **mismatch** (a wrongly paired base) | about $10^{-2}$ of those remain (measured gains 10- to 100-fold) |
| Mismatch repair | After the fork passes, proteins find mismatches and fix the new strand | about $10^{-3}$ remain (100- to 1000-fold) |
| **Overall** | | **about $10^{-10}$ per base per copy** |`,
    },
    {
      kind: 'text',
      md: `Mismatch repair has a problem to solve: a mismatch is just two bases that do not pair, and the repair system
must know which one is the new, wrong one. In *E. coli* it reads a chemical tag. The old strand carries a **methyl group** (–CH₃) on the A of every
GATC sequence, and the new strand briefly does not, so the repair proteins cut out the stretch on the unmethylated strand.

What does $10^{-10}$ buy? *E. coli* copies 4.6 million base pairs, so it makes an error in about one replication in two
thousand. A human cell copying 6.2 billion base pairs makes about 0.6 errors per division, which matches measured
estimates of 0.1 to 1 **mutation** (a permanent change in the DNA sequence) per genome per replication. With base selection alone it would be about 60,000.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Fork speed: about **600-1000 bp/s** in *E. coli*, about **25-30 bp/s** in human cells. Origins: **one** in
*E. coli*, **30,000-50,000** per human S phase. Error rate after all checks: about **$10^{-10}$ per base per copy**,
built from roughly $10^{-5} \\times 10^{-2} \\times 10^{-3}$.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Do not confuse errors per **replication** with mutations per **generation**. The human **germline** (the line of
cells that leads to sperm and eggs) goes through of order a hundred cell divisions between fertilisation and a sperm or
egg, so the per-generation rate (about $10^{-8}$ per
base, or 10-100 new mutations per child) is about a hundred times the per-copy rate. Level 6 builds on these rates in
cancer, where losing mismatch repair raises the mutation rate a hundredfold or more.`,
    },
  ],
  worked: {
    problem: `A human cell copies 6.2 × 10⁹ base pairs in an S phase of about 9.5 hours, with forks moving at 28 bp/s. If
every origin fired at the very start of S phase and each sent out two forks, what is the smallest number of origins that
could finish in time? Compare it with the 30,000-50,000 that actually fire.`,
    steps: [
      'Each origin sends out two forks, so it copies at $2 \\times 28 = 56$ bp/s.',
      'S phase lasts $9.5 \\times 3600 = 34{,}200$ s, so one origin can copy at most $56 \\times 34{,}200 \\approx 1.9 \\times 10^6$ bp.',
      'Origins needed: $6.2 \\times 10^9 / 1.9 \\times 10^6 \\approx 3200$.',
      'The real count is about ten times larger, which fits the picture of origins firing at different times through S phase rather than all at once.',
    ],
    answer: `At least about 3200 origins. Cells use 30,000-50,000, so each stretch of DNA is copied quickly once its origin fires,
and the ten-hour S phase reflects scheduling, not polymerase speed.`,
  },
  problems: [
    {
      id: 'bacterial-copy-time',
      make(rng) {
        const mb = rng.pick([2, 3, 4.6, 6, 9])
        const v = rng.pick([600, 750, 1000])
        const minutes = (mb * 1e6) / (2 * v) / 60
        return {
          kind: 'numeric',
          prompt: `A bacterium has a single circular chromosome of ${mb} million base pairs, copied from one origin by two forks
moving in opposite directions at ${v} bp/s each. How many minutes does one round of replication take?`,
          answer: minutes,
          unit: 'min',
          solution: `Two forks share the work: $t = G / (2v) = ${fmt(mb * 1e6)} / (2 \\times ${v}) =$ ${num(minutes * 60)} s $\\approx$
${num(minutes)} min.`,
          hint: 'Each fork copies half the circle.',
        }
      },
    },
    {
      id: 'origins-needed',
      make(rng) {
        const v = rng.pick([15, 20, 28, 40])
        const hours = rng.pick([6, 8, 10])
        const genome = rng.pick([HUMAN_DIPLOID_BP, 2.4e9, 1.2e10])
        const origins = genome / (2 * v * hours * 3600)
        return {
          kind: 'numeric',
          prompt: `A eukaryotic cell must copy ${num(genome)} base pairs in an S phase of ${hours} hours. Its forks move at ${v} bp/s,
and each origin sends out two forks. If every origin fired at the start of S phase, what is the minimum number of origins
needed?`,
          answer: origins,
          unit: 'origins',
          tolerance: 0.05,
          solution: `One origin copies $2 \\times ${v} \\times ${hours} \\times 3600 =$ ${num(2 * v * hours * 3600)} bp in S phase. Origins needed:
${num(genome)} ÷ ${num(2 * v * hours * 3600)} $\\approx$ ${num(origins)}.`,
        }
      },
    },
    {
      id: 'single-fork',
      make(rng) {
        const v = rng.pick([20, 25, 28, 40])
        const years = HUMAN_DIPLOID_BP / v / SECONDS_PER_YEAR
        return {
          kind: 'numeric',
          prompt: `Suppose a human cell had to copy its whole diploid genome (6.2 × 10⁹ bp) with a single replication fork moving
at ${v} bp/s. How many years would it take? (Use 1 year ≈ 3.16 × 10⁷ s.)`,
          answer: years,
          unit: 'years',
          solution: `$t = 6.2 \\times 10^9 / ${v} =$ ${num(HUMAN_DIPLOID_BP / v)} s, and dividing by $3.16 \\times 10^7$ s per year gives
about ${num(years)} years. Hence tens of thousands of origins.`,
        }
      },
    },
    {
      id: 'errors-per-copy',
      make(rng) {
        const selection = rng.pick([1e-4, 1e-5])
        const proof = rng.pick([10, 100])
        const mmr = rng.pick([100, 1000])
        const cell = rng.pick([
          { name: 'an *E. coli* cell (4.6 × 10⁶ bp)', bp: 4.6e6 },
          { name: 'a human cell (6.2 × 10⁹ bp, diploid)', bp: HUMAN_DIPLOID_BP },
        ])
        const rate = selection / (proof * mmr)
        const errors = cell.bp * rate
        return {
          kind: 'numeric',
          prompt: `A polymerase picks the wrong base with probability ${num(selection)}. Proofreading removes all but 1 in ${proof} of
those errors, and mismatch repair fixes all but 1 in ${mmr} of what is left. How many errors are expected each time
${cell.name} copies its genome?`,
          answer: errors,
          unit: 'errors per copy',
          solution: `The stages multiply: ${num(selection)} $\\times$ 1/${proof} $\\times$ 1/${mmr} = ${num(rate)} per base. Times
${num(cell.bp)} bp: ${num(errors)} errors per copy.`,
          hint: 'Each check passes on only a fraction of the errors that reach it.',
        }
      },
    },
    {
      id: 'repair-knockout',
      make(rng) {
        const lost = rng.pick([
          { name: 'mismatch repair', factor: MISMATCH_REPAIR_FACTOR },
          { name: 'proofreading', factor: PROOFREADING_FACTOR },
        ])
        const normalPerDivision = HUMAN_DIPLOID_BP * (SELECTION_ERROR / (PROOFREADING_FACTOR * MISMATCH_REPAIR_FACTOR))
        const mutant = normalPerDivision * lost.factor
        return {
          kind: 'numeric',
          prompt: `Use the three-stage scheme: base selection lets through ${num(SELECTION_ERROR)}, proofreading lets through 1 in
${PROOFREADING_FACTOR} of those, and mismatch repair 1 in ${MISMATCH_REPAIR_FACTOR} of what remains. A human cell line
(6.2 × 10⁹ bp per genome copy) loses ${lost.name} completely. How many new errors does it now expect per division?`,
          answer: mutant,
          unit: 'errors per division',
          solution: `Normally: $6.2 \\times 10^9 \\times 10^{-10} \\approx$ ${num(normalPerDivision)} per division. Removing ${lost.name}
removes its factor of ${lost.factor}: ${num(normalPerDivision)} $\\times$ ${lost.factor} $\\approx$ ${num(mutant)}.`,
        }
      },
    },
    {
      id: 'lagging-strand',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is one strand at a replication fork made in short Okazaki fragments rather than continuously?',
          options: [
            'Polymerases can only extend a 3′ end, and the strands are antiparallel, so one new strand must be built backwards in pieces as the fork opens.',
            'The lagging-strand template is damaged by the helicase and has to be repaired in short stretches.',
            'There is not enough polymerase in the cell to copy both strands continuously at the same time.',
            'Short fragments let the cell check each piece for errors before it joins them together.',
          ],
          correct: 0,
          solution: `New DNA always grows 5′ → 3′. On one template that direction follows the fork (the leading strand); on the
other it points away from it, so synthesis restarts from a fresh primer every 100-2000 nucleotides.`,
        }
      },
    },
    {
      id: 'fork-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of making one Okazaki fragment on the lagging strand in order.',
          items: [
            'Helicase unwinds the double helix ahead of the fork',
            'Primase lays down a short RNA primer on the exposed template',
            'DNA polymerase extends the primer with DNA',
            'The RNA primer is removed and the gap filled with DNA',
            'DNA ligase seals the nick, joining the fragment to its neighbour',
          ],
          solution: 'Unwind, prime, extend, replace the primer, seal.',
        }
      },
    },
    {
      id: 'faster-than-copying',
      make() {
        return {
          kind: 'choice',
          prompt: '*E. coli* can divide every 20 minutes, but copying its chromosome takes about 40 minutes. How is that possible?',
          options: [
            'It starts new rounds of replication before earlier rounds finish, so several forks run at once and daughters inherit partly copied chromosomes.',
            'Under fast growth its polymerases speed up to twice their normal rate.',
            'It divides before replication is complete, so daughters receive incomplete genomes that they finish later.',
            'It fires dozens of extra origins scattered around the chromosome, as human cells do.',
          ],
          correct: 0,
          solution: `Overlapping rounds: a fast-growing cell can hold more than six origins and over ten forks. Fork speed stays
about the same; the copying is pipelined.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How long does it take cells to copy their genomes?"',
      url: 'https://book.bionumbers.org/how-long-does-it-take-cells-to-copy-their-genomes/',
      detail:
        'E. coli ≈ 5 Mbp copied by two forks in ≈ 40 min; minimal division ≈ 20 min; > 6 origins and > 10 forks at fast growth; replisome usually with 3 polymerases; eukaryotic forks 4-40 bp/s; human S phase ≈ 10 h; keratinocyte fork velocity 1.5 kb/min.',
    },
    {
      title: 'BioNumbers BNID 109251: DNA replication speed in vivo, E. coli',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109251',
      detail: '≈ 600 bp/s, from ≈ 180 kb per fork in 5 min (Reyes-Lamothe et al. 2008, Cell).',
    },
    {
      title: 'BioNumbers BNID 104120: DNA synthesis rate of DNA polymerase III holoenzyme',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104120',
      detail: '750 nucleotides/s (Kelman & O’Donnell 1995).',
    },
    {
      title: 'BioNumbers BNID 108756: number of replication origins activated per cell cycle',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=108756',
      detail: '30,000-50,000 origins per cell cycle in mammals (Symeonidou et al. 2012).',
    },
    {
      title: 'Löb et al. (2016), "3D replicon distributions arise from stochastic initiation and domino-like DNA replication progression", Nature Communications 7:11207',
      url: 'https://www.nature.com/articles/ncomms11207',
      detail: 'HeLa fork speed 28 bp/s; S phase ≈ 9.5 h; 30,000-50,000 active origins per genome.',
    },
    {
      title: 'BioNumbers BNID 112655: three serial fidelity steps during chromosomal replication',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112655',
      detail:
        'Insertion ≈ 10⁻⁵, proofreading ≈ 10⁻², mismatch repair ≈ 10⁻³, overall ≈ 10⁻¹⁰ per base per round; E. coli MMR uses transient GATC undermethylation (Fijalkowska et al. 2012).',
    },
    {
      title: 'Kunkel (2009), "Evolving views of DNA replication (in)fidelity", Cold Spring Harb Symp Quant Biol 74:91-101',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3628614',
      detail: 'Replicative polymerases ≈ 10⁻⁶ or lower; pol α (no proofreading) ≈ 10⁻⁴; proofreading 10-100-fold; loss of MMR raises mutation rates 100-1000-fold.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the mutation rate during genome replication?"',
      url: 'https://book.bionumbers.org/what-is-the-mutation-rate-during-genome-replication/',
      detail: 'E. coli ≈ 10⁻¹⁰ per bp per replication; human ≈ 10⁻⁸ per bp per generation, 10-100 per genome per generation, ≈ 100 replications per generation, 0.1-1 per genome per replication.',
    },
    {
      title: 'Wikipedia, "Okazaki fragments"',
      url: 'https://en.wikipedia.org/wiki/Okazaki_fragments',
      detail: 'Eukaryotic fragments ≈ 100-200 nt; E. coli up to ≈ 2000 nt; primer removal, FEN1, DNA ligase.',
    },
    {
      title: 'Wikipedia, "DNA replication"',
      url: 'https://en.wikipedia.org/wiki/DNA_replication',
      detail: 'Helicase as a six-subunit ring; leading and lagging strands; RNA primers; ligase.',
    },
    {
      title: 'Wikipedia, "Escherichia coli"',
      url: 'https://en.wikipedia.org/wiki/Escherichia_coli',
      detail: 'K-12 MG1655 genome: circular, 4.6 million bp; doubling time as short as 20 min.',
    },
    {
      title: 'Wikipedia, "Human genome"',
      url: 'https://en.wikipedia.org/wiki/Human_genome',
      detail: 'Haploid reference ≈ 3.1 billion bp (diploid ≈ 6.2 billion).',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell', detail: 'Ch. 5, DNA Replication, Repair, and Recombination' },
  ],
}
