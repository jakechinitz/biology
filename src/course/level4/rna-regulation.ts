import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Drosophila Dscam: four variable exon clusters with 12, 48, 33 and 2 alternatives (Wikipedia, DSCAM). */
const DSCAM_CLUSTERS = [12, 48, 33, 2]
/** Median mRNA half-life in mouse embryonic stem cells, hours (Sharova et al. 2009). */
const MOUSE_ES_MEDIAN_HALF_LIFE_H = 7.1

export const rnaRegulation: Topic = {
  id: 'l4-rna-regulation',
  level: 4,
  unit: 'fate',
  title: 'Control after transcription: splicing and small RNAs',
  summary:
    'A gene\'s output is edited after it is copied: about 95% of multi-exon human genes are spliced in more than one way, message lifetimes set both level and speed, and 22-nucleotide RNAs tune or destroy specific messages.',
  prereqs: ['l4-gene-regulation', 'l1-rna-worlds'],
  minutes: 22,
  why: `Turning a gene on is only the first decision. Which pieces of the message are kept, how long it survives and how
often it is translated are each regulated, and each gives a different kind of control: new protein variants, faster
responses, and fine tuning across hundreds of genes at once. The small RNAs involved have also become medicines, so this
topic sets up the RNA drugs of Level 9.`,
  body: [
    {
      kind: 'text',
      md: `In eukaryotes (cells with a nucleus, from yeast to humans) the first RNA copy of a gene, the **pre-mRNA**, is not the final message. Its coding pieces, **exons**,
are separated by **introns**, which the spliceosome (an RNA machine, Level 1) cuts out before the message leaves the nucleus.
The finished mRNA then has a lifetime and a translation rate of its own. Each step is a control point:

| Step | What it controls | Typical effect |
|---|---|---|
| Alternative splicing | Which exons are kept | Different proteins from one gene |
| mRNA decay | How long each message lasts | Level and speed of response |
| MicroRNAs | Decay and translation of target messages | Mild tuning of hundreds of genes |
| RNA interference | Cutting messages that match a double-stranded RNA | Strong silencing of one gene |`,
    },
    {
      kind: 'text',
      md: `**Alternative splicing.** The spliceosome need not join the exons in a fixed way. The most common choice in mammals is
**exon skipping**, where an exon is included in some messages and left out of others; others use alternative splice sites or
mutually exclusive exons. Keeping an intron in the message (intron retention) is the rarest mode in mammals but the most
common in plants.

Deep RNA sequencing in 2008 showed how widespread this is. Wang, Burge and colleagues estimated that **92-94% of human
genes** are alternatively spliced, with about 86% having a minor form that makes up at least 15% of the gene's messages, and
most events differ between tissues. Pan, Blencowe and colleagues found that about **95% of multi-exon genes** are spliced in
more than one way, with about 100,000 alternative events of moderate or high abundance in major human tissues.`,
    },
    {
      kind: 'text',
      md: `The combinatorics can be enormous. The fruit-fly gene *Dscam* has four clusters of mutually exclusive exons, with 12,
48, 33 and 2 alternatives. Choosing one from each gives

$$12 \\times 48 \\times 33 \\times 2 = 38{,}016$$

possible proteins from one gene. Neurons use the variety as identity tags: the branches of one neuron carry matching *Dscam*
forms, which recognise each other and trigger repulsion, so the branches spread out instead of tangling, a process called
self-avoidance.

Splicing also makes decisions. In flies the gene *doublesex* is spliced differently in the two sexes: males join exons 1, 2,
3, 5 and 6, females exons 1 to 4, and the two proteins direct male or female development.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"95% of genes are alternatively spliced" counts genes with any detectable second form. Many minor forms are rare, and
how many make functional proteins is still debated. Splicing matters medically all the same: a large share of disease-causing
mutations disturb it (estimates range from about a third of hereditary diseases to more than 60% of mutations).`,
    },
    {
      kind: 'text',
      md: `**Decay sets level and speed.** A message made at rate $k$ and destroyed at rate $\\delta$ follows the same equation as a
protein: $dm/dt = k - \\delta m$. Its steady level is $k/\\delta$, and its response time is the half-life $\\ln 2/\\delta$. So the
two knobs differ:

- Raising **transcription** raises the level but leaves the response time unchanged.
- Raising **decay** lowers the level *and* speeds up every change.

A gene whose output must change quickly therefore needs an unstable message, paid for with constant resynthesis.`,
    },
    {
      kind: 'text',
      md: `The data fit this logic. Typical mRNA lifetimes are about 5 minutes in *E. coli*, 20 minutes in budding yeast and 600
minutes (10 hours) in human cells. Sharova, Ko and colleagues measured half-lives for nearly 20,000 genes in mouse embryonic
stem cells (cells taken from a very early mouse embryo and grown in a dish, able to become any cell type): the **median was 7.1 hours**, but 54 genes, including the growth regulator *Myc*, had half-lives **under an hour**.
Short-lived messages were enriched among regulatory genes such as transcription factors; long-lived ones among genes for
metabolism and structure. Instability is written into the message itself, in its 3′ untranslated region (3′ UTR): AU-rich
elements and binding sites for PUF proteins went with short half-lives.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Steady level $= k/\\delta$; response time $= \\ln 2/\\delta$. Regulators that must change fast have short-lived
messages, because only faster decay makes a gene respond faster.`,
    },
    {
      kind: 'text',
      md: `**MicroRNAs.** In 1993 Victor Ambros's group found that the *C. elegans* gene *lin-4* (*C. elegans* is a small soil roundworm, a
favourite model animal because its body and development are simple and fixed), which times the worm's larval
stages, makes no protein. It makes a tiny RNA complementary to sites in the 3′ UTR of another timing gene, *lin-14*, and
represses it; Gary Ruvkun's group showed how in a companion paper. A second such RNA, *let-7*, followed in 2000, and these
**microRNAs** turned out to be everywhere in animals and plants. Ambros and Ruvkun received the 2024 Nobel Prize in Physiology
or Medicine.

A microRNA gene is transcribed as a hairpin. The enzyme Drosha trims it in the nucleus; Dicer cuts it in the cytoplasm into a
duplex about **22 nucleotides** long. One strand is loaded into an **Argonaute** protein (humans have eight), forming the
RNA-induced silencing complex. The microRNA's **seed**, roughly nucleotides 2-7, pairs with matching sites in target 3′ UTRs,
and the complex speeds the target's decay and reduces its translation.`,
    },
    {
      kind: 'text',
      md: `Because a seed is only six or seven bases, each microRNA has many targets. The human genome may encode more than 1900
microRNAs (about 500 pass the strictest curation), and about **60% of human genes** appear to be targeted. The repression is
usually **mild, often much less than twofold**. MicroRNAs mostly tune and buffer gene expression across many genes rather than
switching single genes off.`,
    },
    {
      kind: 'text',
      md: `**RNA interference.** In 1998 Andrew Fire and Craig Mello injected double-stranded RNA into *C. elegans* and found that it
silenced the matching gene far more potently than either single strand. They received the 2006 Nobel Prize in Physiology or
Medicine. The machinery overlaps with microRNAs: Dicer cuts long double-stranded RNA into **small interfering RNAs** (siRNAs)
of about 21-23 nucleotides with two-base overhangs; one strand guides an Argonaute complex to messages that match it
**perfectly**, and Argonaute cuts them.

| | microRNA | siRNA |
|---|---|---|
| Origin | The cell's own hairpin genes | Long double-stranded RNA (viral, experimental, or a drug) |
| Pairing | Seed only (6-8 bases) | Full length |
| Effect | Mild repression of many targets | Cleavage of one target |

Because each loaded complex can cut message after message, a few siRNA molecules go a long way: in single cancer cells, just
several copies can suppress a gene dramatically.`,
    },
    {
      kind: 'text',
      md: `That potency made RNAi a drug platform. **Patisiran**, approved in the US and EU in August 2018, was the first siRNA
medicine: carried to the liver in lipid nanoparticles (tiny droplets of fat-like molecules that shield the RNA), it lowers the
liver's production of transthyretin, a blood protein whose misfolding
damages nerves in hereditary transthyretin amyloidosis. Level 9 follows how later chemistry made such drugs last months per dose.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Alternative splicing: **92-95%** of human multi-exon genes. *Dscam*: **38,016** possible forms. mRNA half-life: median
**7.1 h** in mouse ES cells, under 1 h for fast regulators. MicroRNAs: **about 22 nt**, **about 60%** of human genes targeted,
repression usually **under twofold**. siRNAs: **21-23 nt**.`,
    },
  ],
  worked: {
    problem: `A transcription factor's gene is transcribed at 10 messages per hour, and its mRNA has a half-life of 30 minutes. A
signal then halves the half-life to 15 minutes without changing transcription. What are the steady mRNA levels before and
after, and how quickly does the cell approach the new level?`,
    steps: [
      'Decay rate before: $\\delta = \\ln 2/0.5\\text{ h} = 1.39$ per hour. Steady level $k/\\delta = 10/1.39 = 7.2$ messages.',
      'After: $\\delta = \\ln 2/0.25\\text{ h} = 2.77$ per hour. Steady level $10/2.77 = 3.6$ messages: halving the half-life halves the level.',
      'The approach to the new level runs at the new decay rate: the excess halves every 15 minutes.',
      'After 30 minutes, the excess of $7.2 - 3.6 = 3.6$ messages has fallen to a quarter: the level is about $3.6 + 0.9 = 4.5$.',
    ],
    answer: `About 7 messages before and 3.6 after, reached within roughly an hour. Doubling the decay rate cut the level in half and made
the gene respond twice as fast, something no change in transcription alone could do.`,
  },
  problems: [
    {
      id: 'isoforms',
      make(rng) {
        const kind = rng.pick(['cassette', 'clusters', 'dscam'] as const)
        if (kind === 'cassette') {
          const n = rng.pick([3, 4, 6, 8, 10])
          return {
            kind: 'numeric',
            prompt: `A gene has ${n} cassette exons, each of which can independently be included or skipped. How many different mRNAs could it make?`,
            answer: 2 ** n,
            unit: 'isoforms',
            solution: `Each exon is a yes/no choice: $2^{${n}} = ${(2 ** n).toLocaleString('en-US').replace(',', '{,}')}$. Most real genes use only a few of their possible combinations.`,
          }
        }
        if (kind === 'clusters') {
          const sizes = [rng.pick([2, 3, 4]), rng.pick([5, 6, 8]), rng.pick([2, 3])]
          const total = sizes.reduce((a, b) => a * b, 1)
          return {
            kind: 'numeric',
            prompt: `A gene has three clusters of mutually exclusive exons, with ${sizes.join(', ')} alternatives. Every mRNA contains exactly one exon from each cluster.
How many different mRNAs are possible?`,
            answer: total,
            unit: 'isoforms',
            solution: `Choices multiply: $${sizes.join(' \\times ')} = ${total}$.`,
          }
        }
        const drop = rng.pick([0, 1, 2, 3])
        const kept = DSCAM_CLUSTERS.filter((_, i) => i !== drop)
        const total = kept.reduce((a, b) => a * b, 1)
        return {
          kind: 'numeric',
          prompt: `*Dscam* has variable exon clusters with ${DSCAM_CLUSTERS.join(', ')} alternatives. If the cluster with ${DSCAM_CLUSTERS[drop]} alternatives were fixed to a
single exon, how many forms would remain possible?`,
          answer: total,
          unit: 'isoforms',
          solution: `$${kept.join(' \\times ')} = ${total.toLocaleString('en-US').replace(',', '{,}')}$, against $38{,}016$ with all four clusters free.`,
        }
      },
    },
    {
      id: 'steady-mrna',
      make(rng) {
        const k = rng.pick([2, 5, 10, 30, 60])
        const halfLife = rng.pick([0.25, 0.5, 1, 2, MOUSE_ES_MEDIAN_HALF_LIFE_H, 10])
        const delta = Math.LN2 / halfLife
        const m = k / delta
        return {
          kind: 'numeric',
          prompt: `A gene is transcribed at ${k} mRNAs per hour, and each message has a half-life of ${halfLife} h. What is the steady number of
messages per cell?`,
          answer: m,
          unit: 'mRNAs',
          solution: `$\\delta = \\ln 2/${halfLife} = ${fmt(delta)}$ per hour. Steady level $= k/\\delta = ${k}/${fmt(delta)} \\approx$ ${num(m)}.
Equivalently, production times average lifetime ($${fmt(1 / delta)}$ h).`,
        }
      },
    },
    {
      id: 'shutoff',
      make(rng) {
        const halfLife = rng.pick([0.5, 1, 2, MOUSE_ES_MEDIAN_HALF_LIFE_H, 10])
        const t = rng.pick([1, 2, 4, 8, 12])
        const left = 2 ** (-t / halfLife)
        return {
          kind: 'numeric',
          prompt: `Transcription of a gene stops completely. Its mRNA has a half-life of ${halfLife} h. What percentage of the messages remain ${t} h later?`,
          answer: 100 * left,
          unit: '%',
          tolerance: 0.06,
          solution: `$2^{-${t}/${halfLife}} = 2^{-${fmt(t / halfLife)}} \\approx$ ${num(100 * left)}%. ${halfLife <= 1 ? 'A short-lived message vanishes within hours: the gene can be turned off quickly.' : 'A long-lived message lingers: switching transcription off has a slow effect.'}`,
        }
      },
    },
    {
      id: 'half-life-change',
      make(rng) {
        const t1 = rng.pick([1, 2, 4, 8])
        const factor = rng.pick([2, 3, 4])
        const longer = rng.pick([true, false])
        const t2 = longer ? t1 * factor : t1 / factor
        const ratio = t2 / t1
        return {
          kind: 'numeric',
          prompt: `An RNA-binding protein changes a message's half-life from ${t1} h to ${fmt(t2)} h, with transcription unchanged. By what factor does the steady mRNA
level change? (Give a number below 1 for a fall.)`,
          answer: ratio,
          unit: '×',
          solution: `Steady level $= k/\\delta = k\\,t_{1/2}/\\ln 2$, proportional to half-life: $${fmt(t2)}/${t1} =$ ${num(ratio)}. The response time changes by the same factor${longer ? ', so the gene also becomes slower to respond' : ', so the gene also responds faster'}.`,
        }
      },
    },
    {
      id: 'seed-sites',
      make(rng) {
        const seedLength = rng.pick([6, 7, 8])
        const utr = rng.pick([500, 1000, 2000, 5000])
        const expected = utr / 4 ** seedLength
        return {
          kind: 'numeric',
          prompt: `A microRNA recognises targets through ${seedLength === 8 ? 'an' : 'a'} ${seedLength}-base seed match. In random sequence with all four bases equally likely, how many
matching sites would you expect by chance in a ${utr}-base 3′ UTR?`,
          answer: expected,
          unit: 'sites',
          solution: `Chance of a match at one position: $4^{-${seedLength}} = 1/${4 ** seedLength}$. Expected sites $\\approx ${utr}/${4 ** seedLength} \\approx$ ${num(expected)}.
Summed over the 3′ UTRs of thousands of genes, even a 7-base seed finds hundreds to thousands of chance sites, which is why each microRNA has many
targets and why real targets are picked out by conserved sites and their context.`,
        }
      },
    },
    {
      id: 'mirna-vs-sirna',
      make() {
        return {
          kind: 'choice',
          prompt: 'What mainly distinguishes how an siRNA and a microRNA act on their targets?',
          options: [
            'An siRNA pairs along its full length and Argonaute cuts the target; a microRNA pairs mainly through its seed and mildly represses many targets.',
            'An siRNA works in the nucleus by blocking transcription; a microRNA works in the cytoplasm by blocking translation.',
            'An siRNA is made by the spliceosome; a microRNA is made by RNA polymerase as a finished 22-nucleotide RNA.',
            'An siRNA raises the level of its target; a microRNA lowers it.',
          ],
          correct: 0,
          solution: 'Both are loaded into Argonaute. Perfect complementarity lets Argonaute slice the target (siRNA); seed-only pairing recruits decay and translational repression of many partly matching targets, usually by less than twofold (microRNA).',
        }
      },
    },
    {
      id: 'speed-knob',
      make() {
        return {
          kind: 'choice',
          prompt: 'A cell needs a regulatory protein whose mRNA level can rise and fall within an hour. Which design helps most?',
          options: [
            'A short-lived mRNA, with transcription set high enough to give the needed level.',
            'A very stable mRNA, so that each transcript makes as much protein as possible.',
            'A stronger promoter with the mRNA half-life unchanged.',
            'More copies of the gene, so that transcription can be shut off faster.',
          ],
          correct: 0,
          solution: 'Response time is the half-life, $\\ln 2/\\delta$, and depends only on decay. A stronger promoter or more gene copies raise the level but not the speed. This is why messages for transcription factors and growth regulators such as Myc tend to be short-lived.',
        }
      },
    },
    {
      id: 'mirna-biogenesis',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the life of a microRNA in order, from gene to effect.',
          items: [
            'The microRNA gene is transcribed into an RNA with a hairpin',
            'Drosha trims the hairpin in the nucleus',
            'Dicer cuts it in the cytoplasm into a duplex about 22 nucleotides long',
            'One strand is loaded into an Argonaute protein',
            'The seed pairs with sites in target 3′ UTRs, and the targets are degraded or translated less',
          ],
          solution: 'Transcription, nuclear processing by Drosha, cytoplasmic cutting by Dicer, loading into Argonaute, and seed-guided repression.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wang et al., "Alternative isoform regulation in human tissue transcriptomes", Nature 456:470 (2008)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2593745',
      detail: '92-94% of human genes undergo alternative splicing, ~86% with a minor isoform frequency of 15% or more; a majority of AS and APA events vary between tissues.',
    },
    {
      title: 'Pan, Shai, Lee, Frey & Blencowe, "Deep surveying of alternative splicing complexity in the human transcriptome by high-throughput sequencing", Nat. Genet. 40:1413 (2008)',
      url: 'https://link.springer.com/article/10.1038/ng.259',
      detail: 'Transcripts from ~95% of multiexon genes undergo alternative splicing; ~100,000 intermediate- to high-abundance alternative splicing events in major human tissues.',
    },
    {
      title: 'Wikipedia: Alternative splicing',
      url: 'https://en.wikipedia.org/wiki/Alternative_splicing',
      detail: 'Exon skipping the most common mode in mammals; intron retention rarest in mammals, most common in plants; doublesex: males join exons 1, 2, 3, 5, 6, females exons 1-4; >60% of disease-causing mutations affect splicing, another estimate one-third of hereditary diseases.',
    },
    {
      title: 'Wikipedia: DSCAM',
      url: 'https://en.wikipedia.org/wiki/DSCAM',
      detail: 'Drosophila Dscam1: 38,016 isoforms from four variable exon clusters with 12, 48, 33 and 2 alternatives; Dscam interactions drive neuronal self-avoidance.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do RNAs and proteins degrade?"',
      url: 'https://book.bionumbers.org/how-fast-do-rnas-and-proteins-degrade/',
      detail: 'mRNA lifetime ≈ 5 min (E. coli median), ≈ 20 min (yeast mean), ≈ 600 min (human, BNID 106869).',
    },
    {
      title: 'Sharova et al., "Database for mRNA half-life of 19 977 genes obtained by DNA microarray analysis of pluripotent and differentiating mouse embryonic stem cells", DNA Res. 16:45 (2009)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2644350',
      detail: 'Median half-life 7.1 h; 54 genes including Prdm1, Myc and Trib1 below 1 h; short-lived mRNAs enriched in regulatory genes such as transcription factors, long-lived in metabolism and structure; PUF-binding motifs and AU-rich elements in 3′ UTRs correlate with instability.',
    },
    {
      title: 'Wikipedia: MicroRNA',
      url: 'https://en.wikipedia.org/wiki/MicroRNA',
      detail: '21-23 nt (~22 nt duplex from Dicer); seed at the 5′ end (nucleotides 2-7); over 1900 human miRNAs, ~500 bona fide in MirGeneDB; target about 60% of human genes; repression often much less than 2-fold; lin-4 discovered 1993 (Ambros), let-7 in 2000; Drosha and Dicer processing; eight human Argonautes; 2024 Nobel Prize to Ambros and Ruvkun.',
    },
    {
      title: 'Wikipedia: Lin-4 microRNA precursor',
      url: 'https://en.wikipedia.org/wiki/Lin-4_microRNA_precursor',
      detail: 'First miRNA identified, from developmental timing in C. elegans (Lee, Feinbaum & Ambros 1993); complementary to sites in the lin-14 3′ UTR; represses LIN-14.',
    },
    {
      title: 'Nobel Prize in Physiology or Medicine 2006, press release',
      url: 'https://www.nobelprize.org/prizes/medicine/2006/press-release/',
      detail: 'Andrew Fire and Craig Mello, RNA interference, gene silencing by double-stranded RNA; Nature paper 19 February 1998; C. elegans; Dicer cleaves dsRNA, RISC uses one strand to find mRNAs.',
    },
    {
      title: 'Wikipedia: RNA interference',
      url: 'https://en.wikipedia.org/wiki/RNA_interference',
      detail: 'Dicer produces siRNAs of about 21-23 nt with 2-nt 3′ overhangs; Argonaute endonucleases in RISC; siRNA can suppress expression with just several copies in a single cancer cell; patisiran first siRNA drug, approved 2018.',
    },
    {
      title: 'Wikipedia: Patisiran',
      url: 'https://en.wikipedia.org/wiki/Patisiran',
      detail: 'Approved in the US and EU in August 2018 for polyneuropathy in hereditary transthyretin-mediated amyloidosis; lipid-nanoparticle siRNA reducing TTR production in the liver; first siRNA drug approved by the FDA.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell, 6th ed.', detail: 'Ch. 7, Control of Gene Expression (post-transcriptional controls)' },
  ],
}
