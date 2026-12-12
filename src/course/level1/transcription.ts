import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Typical mRNA lifetimes (Cell Biology by the Numbers, "How fast do RNAs and proteins degrade?"), in minutes. */
const MRNA_LIFETIMES = [
  { cell: 'an *E. coli* cell', lifetime: 5, waits: [2, 5, 10, 15] },
  { cell: 'a budding yeast cell', lifetime: 20, waits: [10, 20, 40, 60] },
  { cell: 'a human cell', lifetime: 600, waits: [60, 120, 300, 600] },
]

export const transcription: Topic = {
  id: 'l1-transcription',
  level: 1,
  unit: 'nucleic-acids',
  title: 'Transcription: DNA to RNA',
  summary:
    'RNA polymerase starts at promoters picked out by sigma factors, reads at tens of bases a second, and its messages last minutes in bacteria and hours in human cells.',
  prereqs: ['l1-nucleotides', 'l1-binding'],
  minutes: 20,
  why: `DNA is the archive; RNA is the working copy. Transcription decides which genes are copied, how often, and how
long each copy survives, so it is where most of the control over what a cell makes is exerted. The numbers here (speeds,
lifetimes, copies per cell) are the inputs for every gene circuit in Level 4.`,
  body: [
    {
      kind: 'text',
      md: `A library keeps its rare manuscripts in a vault and hands readers photocopies, which can be marked, lost and
replaced. A cell treats its genes the same way: the DNA stays put, and the cell makes disposable RNA copies of the
genes it needs right now. Making that copy is **transcription**.

**RNA polymerase**, a large enzyme, copies one strand of a gene, the *template strand* (the strand that is read), into
RNA. The chemistry is the chain-building of the polymers topic: nucleotide triphosphates (here ATP, CTP, GTP and UTP,
with uracil in place of thymine) are added to the 3′ end of the growing chain, and pyrophosphate is released. The
enzymes that copy DNA itself, the **DNA polymerases** (a later topic), work the same way. Two differences matter.

- **No primer.** A DNA polymerase can only lengthen an existing chain, so it needs a short starter piece, a
  **primer**. RNA polymerase can start a chain from scratch, so it needs only a signal telling it where to begin.
- **Far lower accuracy.** RNA polymerase has only limited error correction, and no **mismatch repair** (a second system
  that checks newly copied DNA and fixes wrong letters) follows it, so
  transcription makes about one error per $10^4$ to $10^5$ bases, against one per $10^{10}$ for replication. A wrong letter in one RNA copy spoils one short-lived message; the gene itself is untouched.`,
    },
    {
      kind: 'text',
      md: `**Where to start: promoters.** A *promoter* is the stretch of DNA just **upstream** of a gene (just before its
start, reading in the 5′-to-3′ direction) where the polymerase binds and opens the helix. In bacteria the key parts are two short sequences, centred about 10 and 35 bases before the
start site, with best-matching ("consensus") versions TATAAT and TTGACA, separated by about 17 bp.

The polymerase **core** (the enzyme's permanent set of protein chains) does not read these on its own. A detachable
**subunit** (an extra protein chain that joins the complex), the **sigma factor**, recognises the two
boxes and positions the enzyme. Natural promoters rarely match the consensus exactly, and how closely they match helps
set how often transcription starts: changing only the spacer between the boxes can alter promoter strength up to 600-fold.`,
    },
    {
      kind: 'text',
      md: `Swapping the sigma factor reprograms the cell. *E. coli* has seven, named σ (sigma) with their mass in kDa. A
gene is **expressed** when the cell is making its RNA and protein.

| Sigma factor | Turns on |
|---|---|
| σ70 | Housekeeping genes (the everyday genes any growing cell needs), most of what a growing cell expresses |
| σ32 | Heat-shock genes: **chaperones** (proteins that help others fold), **proteases** (protein-cutting enzymes), repair enzymes |
| σ38 | Genes for starvation and **stationary phase** (when a culture stops growing because the food has run out) |
| σ28 | **Flagella** (the whip-like propellers bacteria swim with) and **chemotaxis** (steering towards food) |
| σ24, σ54, σ19 | Envelope stress (damage to the cell's outer layers), nitrogen limitation, iron uptake |

Each sigma competes for the same pool of core polymerases (about 1500 to 11,000 per cell, depending on growth
rate), so making more of one sigma shifts polymerase toward its genes. Binding a promoter is a binding problem
of exactly the kind in the previous unit: occupancy depends on the sigma–polymerase concentration and the affinity of
the site.`,
    },
    {
      kind: 'text',
      md: `Eukaryotes use a different set-up. They have several RNA polymerases; **RNA polymerase II** is the one that
makes messenger RNA, and it needs at least seven **general transcription factors** (proteins needed at every such
promoter, not just some) to assemble at a promoter. Many promoters carry a **TATA box** (consensus TATAAA) within
30-40 bp of the start site, recognised by TATA-binding protein; others lack it. Level 4 adds the activators and repressors
(proteins that turn particular genes up or down) and the distant **enhancers** (switch sequences that can sit far from
the gene) that decide which promoters are used.`,
    },
    {
      kind: 'text',
      md: `**Elongation speed.** Once under way, the polymerase moves along the gene, adding nucleotides (nt). HeLa is the
standard human cell line, grown in labs since 1951.

| Organism | Elongation rate |
|---|---|
| *E. coli* | 40-80 nt/s at full speed |
| Fruit-fly embryo (22 °C) | about 25 nt/s |
| Mammalian cells | 50-100 nt/s when moving; HeLa median about 60 nt/s (30-100) |
| Mammalian, averaged over pauses | as low as about 6 nt/s in some measurements |

A 1 kb bacterial gene is read in about 12-25 seconds. In bacteria this is closely matched to **translation**, the
ribosome building a protein from the message. Each amino acid is spelled by three letters of message, a **codon** (the
translation topic), and a ribosome makes about 20 amino acids per second, which is 60 nucleotides of message per second,
so ribosomes can follow right behind the polymerase. At the other extreme, the human gene for dystrophin (a muscle
protein whose loss causes Duchenne muscular dystrophy) spans 2.2 million bases, and one **transcript** (one RNA copy)
takes about **16 hours** to make.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Transcription rate" means two different things. The **elongation speed** (nt/s) sets how long one transcript
takes to finish. The **initiation rate** (transcripts per minute) sets how many are made. A stronger promoter raises the
second and leaves the first unchanged.`,
    },
    {
      kind: 'text',
      md: `**How long a message lasts.** RNA is **degraded** (cut up by RNA-destroying enzymes) continuously, and
lifetimes differ hugely. The **cell cycle** is the time from a cell's birth to its own division.

| Cell | Typical mRNA lifetime | Cell cycle (fast growth) |
|---|---|---|
| *E. coli* | about 5 min (most 3-8 min) | about 30 min |
| Budding yeast | about 20 min | about 90 min |
| Human cell | about 600 min (10 h) | a day or more (3000 min in the source's estimate) |

As a rule of thumb, a message lives about a fifth of a cell cycle (a bit more in human cell lines that divide daily). The steady number of copies of an mRNA is production
times lifetime. Think of a bath with the plug out: the water level settles where inflow times the time each litre
stays equals the amount in the bath (stock equals flow times residence time). a gene initiated once a minute whose messages last
5 minutes keeps about 5 copies around. Short lifetimes let bacteria change their mRNA within minutes; the price is
constant resynthesis.`,
    },
    {
      kind: 'text',
      md: `With so few copies, counting matters. An *E. coli* cell holds about 3000-8000 mRNAs in all, roughly one per gene,
so for most genes a given cell has zero or one copy at a time. A mammalian cell holds of order 200,000.

**Bursting.** Genes are not read at a steady trickle. Golding and colleagues (2005) watched single mRNAs appear in living
*E. coli* and saw a gene flip between an active state, lasting about 6 minutes on average, and an inactive state lasting
about 37 minutes. While active it made a transcript roughly every 2.5 minutes, so each burst gave about 2 transcripts.
Bursting has since been seen in yeast and mammalian cells too, and it is a main reason why genetically identical cells
carry different numbers of a given message (Level 4).`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Elongation: **about 40-80 nt/s** in bacteria, **about 60 nt/s** in human cells. Error rate: **about $10^{-4}$-$10^{-5}$
per base**. mRNA lifetime: **about 5 min** in *E. coli*, **about 10 h** in human cells.`,
    },
  ],
  worked: {
    problem: `An *E. coli* promoter starts a transcript every 2 minutes on average. The gene is 1.5 kb long, the polymerase
moves at 50 nt/s, and the mRNA lasts 5 minutes on average. How long does one transcript take to make, how many polymerases
are on the gene at a typical moment, and how many copies of the mRNA does the cell hold at steady state?`,
    steps: [
      'Time to make one transcript: $1500 / 50 = 30$ s.',
      'Polymerases on the gene: one starts every 120 s and each stays 30 s, so on average $30/120 = 0.25$ polymerases are on the gene: usually none, sometimes one.',
      'Steady-state mRNA: production × lifetime $= 0.5$ per min $\\times$ 5 min $= 2.5$ copies.',
    ],
    answer: `30 seconds per transcript, a quarter of a polymerase on the gene on average, and about 2-3 copies of the message
per cell. Both averages come from the same rule, number present = rate in × time spent.`,
  },
  problems: [
    {
      id: 'gene-time',
      make(rng) {
        const kb = rng.pick([1, 3, 10, 50, 200, 2000])
        const v = rng.pick([20, 40, 60, 80])
        const minutes = (kb * 1000) / v / 60
        return {
          kind: 'numeric',
          prompt: `RNA polymerase moves at ${v} nt/s without pausing. How many minutes does it take to transcribe a gene ${fmt(kb)} kb
long?`,
          answer: minutes,
          unit: 'min',
          solution: `${num(kb * 1000)} nt ÷ ${v} nt/s = ${num((kb * 1000) / v)} s ≈ ${num(minutes)} min.`,
        }
      },
    },
    {
      id: 'steady-mrna',
      make(rng) {
        const cell = rng.pick(MRNA_LIFETIMES)
        const perHour = rng.pick([1, 2, 6, 12, 30])
        const copies = (perHour / 60) * cell.lifetime
        return {
          kind: 'numeric',
          prompt: `In ${cell.cell}, a gene is transcribed ${perHour === 1 ? 'once' : `${perHour} times`} per hour and its mRNA lasts ${cell.lifetime} minutes on
average. About how many copies of this mRNA does the cell hold at steady state?`,
          answer: copies,
          unit: 'copies',
          solution: `Copies = production rate × lifetime = (${perHour}/60 per min) × ${cell.lifetime} min ≈ ${num(copies)}.`,
          hint: 'Stock equals flow times residence time; put both in the same time unit.',
        }
      },
    },
    {
      id: 'burst-average',
      make(rng) {
        const on = rng.pick([4, 6, 10])
        const off = rng.pick([20, 37, 60, 90])
        const burst = rng.pick([1.5, 2, 2.2, 4])
        const perHour = (burst * 60) / (on + off)
        return {
          kind: 'numeric',
          prompt: `A gene switches between an active period averaging ${on} min and an inactive period averaging ${off} min. Each
active period produces on average ${burst} transcripts. What is the long-run average number of transcripts per hour?`,
          answer: perHour,
          unit: 'transcripts/h',
          solution: `One on-off cycle lasts ${on} + ${off} = ${on + off} min and yields ${burst} transcripts, so the average is
${burst} × 60/${on + off} ≈ ${num(perHour)} per hour.`,
        }
      },
    },
    {
      id: 'polymerases-on-gene',
      make(rng) {
        const kb = rng.pick([2, 5, 20, 100])
        const v = rng.pick([30, 50, 60])
        const interval = rng.pick([5, 10, 30, 60])
        const transit = (kb * 1000) / v
        const loaded = transit / interval
        return {
          kind: 'numeric',
          prompt: `A strongly expressed gene is ${kb} kb long. A new polymerase starts on it every ${interval} s and moves at ${v} nt/s.
On average, how many polymerases are transcribing the gene at once?`,
          answer: loaded,
          unit: 'polymerases',
          solution: `Each polymerase spends ${num(kb * 1000)} nt ÷ ${v} nt/s = ${num(transit)} s on the gene. One starts every ${interval} s,
so the average number on the gene is ${num(transit)}/${interval} ≈ ${num(loaded)}.`,
        }
      },
    },
    {
      id: 'switch-off',
      make(rng) {
        const cell = rng.pick(MRNA_LIFETIMES)
        const minutes = rng.pick(cell.waits)
        const remaining = 100 * Math.exp(-minutes / cell.lifetime)
        return {
          kind: 'numeric',
          prompt: `In ${cell.cell}, mRNA lifetimes average ${cell.lifetime} min (exponential decay). A gene is switched off
completely. What percentage of its mRNA is still present ${minutes} min later?`,
          answer: remaining,
          unit: '%',
          // 2%: reading the lifetime as a half-life gives 93% instead of 90% for a human cell after 60 min.
          tolerance: 0.02,
          solution: `Remaining fraction $= e^{-t/\\tau} = e^{-${minutes}/${cell.lifetime}} \\approx$ ${num(remaining / 100)}, that is
${num(remaining)}%.`,
          hint: 'Lifetime here is the mean lifetime τ, not the half-life.',
        }
      },
    },
    {
      id: 'stronger-promoter',
      make() {
        return {
          kind: 'choice',
          prompt: 'A mutation makes a bacterial promoter match the consensus more closely, so transcription starts three times as often. What changes?',
          options: [
            'The steady-state number of that mRNA roughly triples; the time to make each transcript stays the same.',
            'Each transcript is finished three times faster, because the polymerase starts with more momentum.',
            'The mRNA becomes three times more stable, so it accumulates to a higher level.',
            'Nothing measurable changes, because the elongation speed limits how many transcripts are made.',
          ],
          correct: 0,
          solution: `A promoter sets the initiation rate. Copies at steady state = initiation rate × lifetime, so they triple; the
elongation speed and the lifetime are unchanged.`,
        }
      },
    },
    {
      id: 'heat-shock',
      make() {
        return {
          kind: 'choice',
          prompt: '*E. coli* is suddenly shifted to a high temperature. Which change at the level of transcription lets it switch on chaperones and proteases quickly?',
          options: [
            'More of the heat-shock sigma factor σ32, which directs core RNA polymerase to the promoters of heat-shock genes.',
            'A faster elongation speed for all RNA polymerases, so every gene is transcribed more.',
            'Longer-lived mRNAs throughout the cell, so existing messages accumulate.',
            'Loss of all sigma factors, so polymerase binds every promoter equally.',
          ],
          correct: 0,
          solution: 'Sigma factors pick the promoter sets. Raising σ32 shifts part of the shared pool of core polymerase to heat-shock genes.',
        }
      },
    },
    {
      id: 'sloppy-copy',
      make() {
        return {
          kind: 'choice',
          prompt: 'Transcription makes about one error per 10⁴-10⁵ bases, a hundred thousand to a million times worse than replication. Why can cells tolerate this?',
          options: [
            'An RNA error affects one short-lived copy among many and is not inherited; a DNA error is permanent and passed to every descendant.',
            'RNA errors are always corrected later by mismatch repair acting on the mRNA.',
            'The ribosome detects and skips any codon that contains a transcription error.',
            'RNA polymerase errors only ever change the third letter of a codon, which is always silent.',
          ],
          correct: 0,
          solution: 'Messages are temporary and numerous, so a rare faulty one makes a few faulty proteins and is soon degraded. The genome has only one or two copies and lasts for generations.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is faster, transcription or translation?"',
      url: 'https://book.bionumbers.org/what-is-faster-transcription-or-translation/',
      detail:
        'E. coli RNAP 40-80 nt/s; E. coli ribosome ≈ 20 aa/s; mammalian 50-100 nt/s, ≈ 6 nt/s averaged with pauses, HeLa median 60 nt/s (30-100); fly embryo 25 nt/s at 22 °C; transcription and translation nearly matched.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the error rate in transcription and translation?"',
      url: 'https://book.bionumbers.org/what-is-the-error-rate-in-transcription-and-translation/',
      detail: 'Transcription ≈ 10⁻⁴ per base (BNID 103453) to ≈ 10⁻⁵ (BNID 105212).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do RNAs and proteins degrade?"',
      url: 'https://book.bionumbers.org/how-fast-do-rnas-and-proteins-degrade/',
      detail: 'mRNA lifetime: E. coli ≈ 5 min (3-8), yeast ≈ 20 min, human ≈ 600 min (BNID 106869); ≈ 1/5 of cell cycle (30, 90, 3000 min).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many mRNAs are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-mrnas-are-in-a-cell/',
      detail: 'E. coli ≈ 8000 (LB) and ≈ 3000 (minimal medium) mRNAs per cell, about one per gene; mammalian ≈ 200,000 (BNID 109916).',
    },
    {
      title: 'BioNumbers BNID 101440: RNA polymerase molecules per E. coli cell',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101440',
      detail: '1500-11,400 per cell from slow (100 min) to fast (24 min) growth (Bremer & Dennis 1996).',
    },
    {
      title: 'Wikipedia: HeLa',
      url: 'https://en.wikipedia.org/wiki/HeLa',
      detail: 'Immortal cell line derived from cervical cancer cells taken from Henrietta Lacks on 8 February 1951.',
    },
    {
      title: 'Wikipedia: Dystrophin',
      url: 'https://en.wikipedia.org/wiki/Dystrophin',
      detail: 'Muscle protein; gene covers 2.24 megabases, the third largest known human gene; its absence causes Duchenne muscular dystrophy.',
    },
    {
      title: 'Wikipedia, "Sigma factor"',
      url: 'https://en.wikipedia.org/wiki/Sigma_factor',
      detail: 'Seven E. coli sigma factors and their roles (σ70 housekeeping, σ32 heat shock, σ38 stationary phase, σ28 flagella, σ24, σ54, σ19); −10 and −35 elements.',
    },
    {
      title: 'Wikipedia, "Promoter (genetics)"',
      url: 'https://en.wikipedia.org/wiki/Promoter_(genetics)',
      detail: '−35 TTGACA, −10 TATAAT, optimal spacing ≈ 17 bp, spacer changes alter strength up to 600-fold; eukaryotic TATA box (TATAAA) within 30-40 bp of the start; Pol II needs at least seven factors.',
    },
    {
      title: 'Wikipedia, "Dystrophin"',
      url: 'https://en.wikipedia.org/wiki/Dystrophin',
      detail: 'DMD gene 2.24 Mb; primary transcript ≈ 2100 kb, takes 16 hours to transcribe.',
    },
    {
      title: 'Golding, Paulsson, Zawilski & Cox (2005), "Real-time kinetics of gene activity in individual bacteria", Cell 123:1025-1036',
      url: 'https://www.rpgroup.caltech.edu/mpi-pboc/2024/papers/Golding2005.pdf',
      detail: 'Active periods ≈ 6 min, inactive ≈ 37 min (Fig. 3B); ≈ 2.2 transcripts per burst (Fig. 3C); one transcript per ≈ 2.5 min while active.',
    },
    {
      title: 'Wikipedia, "Transcriptional bursting"',
      url: 'https://en.wikipedia.org/wiki/Transcriptional_bursting',
      detail: 'Bursting observed in bacteria, yeast and mammals; single-cell methods (MS2 tagging, smFISH).',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell', detail: 'Ch. 6, How Cells Read the Genome: From DNA to Protein' },
  ],
}
