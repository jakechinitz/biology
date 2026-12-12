import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** B-DNA rise per base pair, nm (Wikipedia, "Nucleic acid double helix": 3.32 Å; 0.34 nm as in Level 1). */
const RISE_NM = 0.34

/** Measured single-molecule extrusion speeds, kb/s: condensin up to 1.5 (Ganji 2018), human cohesin up to 2.1 (Davidson 2019). */
const EXTRUDERS = [
  { name: 'yeast condensin', kbPerS: 1.5 },
  { name: 'human cohesin', kbPerS: 2.1 },
  { name: 'loop-extruding', kbPerS: 1 },
]

export const genome3d: Topic = {
  id: 'l4-genome-3d',
  level: 4,
  unit: 'fate',
  title: 'The genome in 3D: loops, domains and metadomains',
  summary:
    'Two metres of DNA folds into loops pulled out by cohesin and stopped at CTCF, into domains and compartments, and, as recent work on T cells shows, into contacts that span tens of megabases and even join chromosomes.',
  prereqs: ['l4-epigenetics'],
  minutes: 25,
  why: `An enhancer can switch on a gene hundreds of kilobases away, which only works if the two touch in space. How the
genome folds decides which regulatory elements can reach which genes, so folding is part of how a cell decides what to
be. This topic covers the methods that map folding, the motor that makes most loops, and new findings on folding at
scales and stages where the standard picture says little.`,
  body: [
    {
      kind: 'text',
      md: `**The problem.** A diploid human cell holds about 6.2 billion base pairs. At 0.34 nm per base pair that is about
2 m of DNA, packed into a nucleus about 10 µm across, 200,000 times shorter. Nucleosomes (the previous topic) shorten
it several-fold. What remains is a long, floppy fibre that must stay untangled, keep the right pieces in reach of each
other, and still let any gene be opened and read.

Folding is not packing for its own sake. A typical **enhancer**, a stretch of DNA bound by activators, works by
contacting a promoter, often tens to hundreds of kilobases away along the chain. Two sites 9 Mb apart on the same
chromosome are 3 mm apart if the DNA were stretched out, yet both sit inside the same 10 µm nucleus. Which of them
actually meet is the question.`,
    },
    {
      kind: 'text',
      md: `**How contacts are measured.** No microscope can follow a whole genome's folding, so the main methods read it out
by sequencing instead. Hi-C (Lieberman-Aiden, van Berkum and colleagues, 2009) turns proximity into sequence:

1. Fix cells with formaldehyde, freezing pieces of DNA that touch.
2. Cut the DNA with a **restriction enzyme**, a bacterial enzyme that cuts DNA wherever it finds one short sequence
   (a six-base site turns up about every $4^6 \approx 4$ kb).
3. Join the cut ends that are held together, marking each junction.
4. Sequence the junctions. Each read pair says "these two places were close in this cell".
5. Map the pairs to the genome and count them in bins, giving a matrix of contact frequency.

The first map used 8.4 million read pairs and had 1 Mb resolution. By 2014 Rao and colleagues had 4.9 billion contacts
and 1 kb resolution in one human cell line (a line of cells grown indefinitely in the lab). **Micro-C** replaces the
restriction enzyme with micrococcal nuclease (MNase), an enzyme that chews up DNA not protected by protein and so cuts between
nucleosomes, so the map can resolve features down to single nucleosomes.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Contact probability falls with distance along the chain $s$ roughly as $P(s) \\propto s^{-1}$ between about 500 kb
and 7 Mb (measured slope about $-1.08$ in the first Hi-C map). A random coil at equilibrium would give $s^{-3/2}$. Either
way, far contacts are rare: at $s^{-1}$, two sites 30 Mb apart touch about 160 times less often than two sites 185 kb apart.`,
    },
    {
      kind: 'text',
      md: `**What the maps show**, from large to small:

| Feature | Size | What it is |
|---|---|---|
| Chromosome territories | whole chromosomes | each chromosome occupies its own region of the nucleus |
| Compartments A and B | megabases | active, gene-rich chromatin (A) contacts other A regions; inactive, dense chromatin (B) contacts B |
| Topologically associating domains (TADs) | about 10 kb to over 1 Mb | stretches that contact themselves more than their neighbours |
| Loops | dots linking two points | about 10,000 in the 2014 human map, mostly with CTCF at both ends |

**CTCF** is a DNA-binding protein whose binding site (its **motif**) is not palindromic, so each site points one way
along the chain. Rao and colleagues found that more than 90% of loops anchored by CTCF had these motifs
pointing *towards* each other (convergent). A static glue would not care about orientation. That clue pointed to a
moving machine.`,
    },
    {
      kind: 'text',
      md: `**Loop extrusion.** **Cohesin** is a ring-shaped protein complex that can encircle DNA and
uses ATP; it was first known for holding the two copies of each chromosome together after DNA replication. The loop-extrusion model
(Sanborn and colleagues 2015; Fudenberg, Mirny and colleagues 2016) proposes that cohesin lands on DNA and reels it in
from both sides, so a loop grows from its base, until cohesin meets CTCF bound in the right orientation, which stops it.
Polymer simulations of this process reproduce TADs, finer features of Hi-C maps and the convergent-CTCF rule, and they predict that a
TAD is many transient loops, not one fixed loop.

Single-molecule experiments then watched it happen: a single DNA molecule was stretched over a glass surface and
stained, and loops were seen growing in real time. Yeast condensin, a relative of cohesin, extruded loops at up to
1500 bp per second (Ganji and colleagues 2018); single human cohesin complexes extruded symmetrically at up to 2.1 kb
per second (Davidson and colleagues 2019). At about 1-2 kb/s a 1 Mb loop takes roughly 8-17 minutes.`,
    },
    {
      kind: 'text',
      md: `The decisive test used targeted degradation: the cells were engineered so that a plant hormone, auxin, marks a
tagged cohesin subunit for rapid destruction (the topic on destroying proteins explains the machinery). When
Rao and colleagues (2017) destroyed cohesin
in human cells, every loop domain vanished, but compartments and histone marks stayed. Losing the loops did not cause
widespread misexpression, but it did affect a significant minority of active genes. And something new appeared: **superenhancers**, unusually large clusters of
enhancers, came together in hundreds of contacts within and between chromosomes. When cohesin returned, many
megabase-sized loops re-formed in under an hour, as fast extrusion predicts. So there are at least two folding systems:
extrusion makes loops and TADs, and a separate tendency of like chromatin to gather makes compartments.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Two processes fold the genome. **Extrusion** (cohesin stopped by convergent CTCF) makes loops and domains up to
about 1-2 Mb. **Compartmentalisation** (like attracts like, by chromatin state) sorts active from inactive chromatin over
much larger distances. Enhancer-promoter contacts live inside this structure, and some of them escape it.`,
    },
    {
      kind: 'text',
      md: `**Beyond the domain: metadomains and metaloops.** Most analyses stop at about 2 Mb, the scale where extrusion
works. Gabriel Dolsten, working in Yuri Pritykin's lab at the Lewis-Sigler Institute in Princeton, is first author of a
study, with Alexander Rudensky's lab at Memorial Sloan Kettering and others, that asked what happens beyond it (Dolsten and
colleagues, *Cell Reports* 2026). **T cells** are white blood cells of the immune system; the study used two kinds of
mouse CD4 T cells (CD4 is a surface protein that marks one family of them): conventional T cells, which drive immune
responses, and regulatory T cells, which restrain them. The team generated Hi-C maps of both and developed a new
algorithm, InterDomain (the paper credits Dolsten with its conceptualization, software and analysis, shared with colleagues), to find specific contacts at multi-megabase and interchromosomal scales.

They found thousands of them. Whole TAD-sized regions contacted other regions many megabases away (**metadomains**;
from 2 to 180 Mb apart, median 30 Mb), and within them, focal contacts between 5 kb elements
(**metaloops**). These linked promoters and enhancers of genes central to T cells, such as *Ctla4*, *Ikzf2*, *Il2ra*,
*Ets1* and *Foxo1*. One example: *Ikzf2* touched the locus holding *Cd28*, *Ctla4* and *Icos*, 9 Mb away on the same
chromosome, specifically in regulatory T cells. Some metaloops were shared between T cell types; others were specific
to one.`,
    },
    {
      kind: 'text',
      md: `To get the resolution, the team pooled 51 published T cell Hi-C datasets with new data into a compendium of 19
billion contacts, and called 26,037 metaloops within the metadomains. Reanalysis of independent mouse and human data
reproduced the contacts, and published Hi-C from T cells lacking one superenhancer (at the *Ets1* gene) showed that contact
between that locus and the T cell hub described next depended on it. Clustering the interchromosomal metadomains
gave three hubs: one active hub of broadly expressed genes, one repressive hub marked by H3K27me3, and an active hub rich
in superenhancers and T cell-specific genes.

The anchors of these long-range contacts were enriched for active marks and for binding of the signalling transcription
factor Stat5 (which the authors suggest may be involved), and depleted of CTCF and cohesin, consistent with cohesin
travelling only about 1-2 Mb. Which factors build metaloops, and
whether metaloops create metadomains or the reverse, the authors leave open. The picture that emerges is a layer of
regulatory contacts above TADs, tied to cell identity and distinct from CTCF- and cohesin-made loops.`,
    },
    {
      kind: 'text',
      md: `**When does structure appear?** The fruit fly *Drosophila melanogaster* is the insect geneticists have studied for
over a century; the clip below this section is a time-lapse film (real footage, not animation) of one embryo developing. A fly embryo begins as a single cell whose nuclei divide without dividing the cell,
in rapid cycles (about 8 minutes from cycle 10 to 11), running on RNA supplied by the mother. It switches on its own genes, *zygotic genome activation* (ZGA), with
a large wave at nuclear cycle 14. Earlier Hi-C studies suggested chromatin was essentially disordered up to cycle 8,
with structure emerging gradually from cycle 9 and changing rapidly at cycle 14.

Dolsten, Evan Cofer and Xin Yang Bing (joint first authors), with Olga Troyanskaya, Michael Levine, Yuri Pritykin and
colleagues, revisited this with
Micro-C at 100 bp resolution across the first half of fly embryogenesis (*Cell Genomics* 2025). They mapped 3,673 domain
boundaries and 1,029 loops, and found that boundaries and loops are already present in cycles 1-8, before ZGA, then
strengthen. Comparing the maps with 149 published ChIP-seq datasets (each a genome-wide map of where one protein binds DNA) sorted the structural elements into four classes;
one, bound by GAGA factor (GAF) and Zelda, a *pioneer factor* (a transcription factor able to bind DNA even when it is wrapped in nucleosomes), sits near developmental genes. Micro-C of embryos caught in
mitosis (nuclear division, when chromosomes condense) showed a surprising amount of fine structure surviving division, and GAF, which stays on mitotic chromosomes, marks
boundaries that persist. Structure comes first and transcription later; the authors propose that this early folding helps the embryo deploy its
developmental genes.`,
    },
    { kind: 'media', id: 'drosophila-embryogenesis-keller' },
    {
      kind: 'text',
      md: `**Flies use other glue.** Mammals rely on CTCF for most loops; flies use several insulator and looping proteins.
An earlier Micro-C study from Levine's lab, with Dolsten consulting on the analyses (Li and colleagues, *Molecular Cell*
2023), found evidence that GAF helps form long-range loops, especially between promoters of related (paralogous) genes.
Degrading GAF in early embryos removed 12 of 186 long-range focal contacts. In larval wing tissue, deleting GAF's
self-associating POZ domain weakened 14 of 209 focal contacts, disproportionately those linking paralogs, and lowered
expression of some of the linked genes.

What sequence makes a boundary? Brendan Wang, Gabriel Dolsten (second author) and colleagues in Pritykin's lab (bioRxiv
preprint, 2026, not yet peer reviewed) built **Domino**,
a deep-learning model that predicts insulation from DNA sequence using single-nucleosome-resolution Micro-C. Across 7,311
embryonic boundaries it finds a grammar of just 24 primary motifs that account for 59% of them, with on average two motifs per boundary that
has any;
it identifies three zinc-finger proteins (Trem, CG4854 and CG17385) as previously unreported insulation factors; it
finds that motif pairs act together in a way that depends on spacing and orientation (the factor M1BP has a strict
orientation preference); and it tracks shifts in the grammar from embryo to larval and adult brain. The authors tested
predictions by altering insulator sequences experimentally.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A Hi-C map is an average over millions of cells. A strong dot can mean a contact present in a small fraction of
cells at any moment; extrusion models predict that any given loop is transient. "Contact" also means "close enough
to be crosslinked", not "bound". The metaloop and pre-ZGA results are recent (2025-2026), and how much each contact
changes gene expression is still being tested.`,
    },
  ],
  worked: {
    problem: `In regulatory T cells, *Ikzf2* contacts the *Cd28/Ctla4/Icos* locus 9 Mb away. (a) How far apart are the two
along stretched DNA? (b) If contact probability falls as $s^{-1}$, how much rarer is this contact than one across a
typical 185 kb domain? (c) Could a cohesin complex extruding at 2 kb/s with a reach of about 2 Mb bridge it?`,
    steps: [
      'Contour length: $9 \\times 10^6$ bp × 0.34 nm = $3.06 \\times 10^6$ nm ≈ 3.1 mm, about 300 times the nucleus width.',
      'Scaling: $P(9\\ \\text{Mb})/P(185\\ \\text{kb}) = 185/9000 \\approx 0.021$, so about 49 times rarer for an average pair at that distance.',
      'Extrusion: even at 2 kb/s, reeling in 9 Mb would take $9000/2 = 4500$ s, 75 min, and cohesin typically travels only 1-2 Mb before it falls off or is stopped.',
    ],
    answer: `About 3 mm of DNA apart, and roughly 50 times rarer than a within-domain contact by distance alone, yet seen
reproducibly. Extrusion is unlikely to bridge it; the anchors are depleted of cohesin and CTCF and enriched for active
marks, pointing to another mechanism.`,
  },
  problems: [
    {
      id: 'contour-length',
      make(rng) {
        const mb = rng.pick([0.2, 1, 9, 30, 100])
        const mm = (mb * 1e6 * RISE_NM) / 1e6
        const ratio = (mm * 1000) / 10
        return {
          kind: 'numeric',
          prompt: `Two sites lie ${mb} Mb apart along a chromosome. Using 0.34 nm per base pair, how many times longer is the
stretched DNA between them than the width of a 10 µm nucleus?`,
          answer: ratio,
          unit: '×',
          solution: `Length = ${num(mb * 1e6)} bp × 0.34 nm = ${num(mm * 1e6)} nm = ${num(mm * 1000)} µm. Divided by 10 µm: ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'extrusion-time',
      make(rng) {
        const e = rng.pick(EXTRUDERS)
        const kb = rng.pick([100, 185, 500, 1000])
        const minutes = kb / e.kbPerS / 60
        return {
          kind: 'numeric',
          prompt: `A single ${e.name} complex enlarges a DNA loop at ${e.kbPerS} kb/s, within the range measured in single-molecule experiments.
How many minutes does it take to extrude a loop of ${kb} kb, if nothing stops it?`,
          answer: minutes,
          unit: 'min',
          solution: `${kb} kb ÷ ${e.kbPerS} kb/s = ${num(kb / e.kbPerS)} s ≈ ${num(minutes)} min.`,
        }
      },
    },
    {
      id: 'contact-scaling',
      make(rng) {
        const near = rng.pick([0.1, 0.185, 0.5])
        const far = rng.pick([2, 9, 30, 100])
        const exponent = rng.pick([1, 1.5])
        const ratio = Math.pow(far / near, exponent)
        return {
          kind: 'numeric',
          prompt: `Suppose contact probability falls with genomic distance as $P(s) \\propto s^{-${exponent}}$. How many times less
often do two sites ${far} Mb apart touch than two sites ${near} Mb apart?`,
          answer: ratio,
          unit: '×',
          solution: `$(${far}/${near})^{${exponent}} = ${fmt(far / near)}${exponent === 1 ? '' : `^{${exponent}}`} \\approx$ ${num(ratio)}.${exponent === 1.5 ? ' The steeper equilibrium-coil exponent makes far contacts much rarer.' : ''}`,
        }
      },
    },
    {
      id: 'hic-bins',
      make(rng) {
        const binKb = rng.pick([1, 5, 25, 250, 1000])
        const contacts = rng.pick([8.4e6, 4.9e9, 1.9e10])
        const bins = 3.1e9 / (binKb * 1000)
        const pairs = (bins * bins) / 2
        const perPair = contacts / pairs
        return {
          kind: 'numeric',
          prompt: `A Hi-C map of a 3.1 Gb genome is binned at ${binKb} kb. Counting bin pairs as $n^2/2$ for $n$ bins, how many contacts
fall in an average bin pair if the map holds ${num(contacts)} contacts in total?`,
          answer: perPair,
          unit: 'contacts per pair',
          solution: `Bins: $3.1 \\times 10^9 / ${fmt(binKb * 1000)} \\approx$ ${num(bins)}. Pairs ≈ ${num(pairs)}. Contacts per pair ≈ ${num(contacts)} / ${num(pairs)} ≈ ${num(perPair)}.
Because contacts pile up near the diagonal, far bin pairs get far fewer than this average, which is why long-range maps need coarse bins or huge datasets.`,
        }
      },
    },
    {
      id: 'cohesin-loss',
      make() {
        return {
          kind: 'choice',
          prompt: 'Rao and colleagues (2017) destroyed cohesin in human cells. What happened to the Hi-C map?',
          options: [
            'Loop domains vanished, compartments and histone marks stayed, and superenhancers clustered together across chromosomes.',
            'Compartments vanished but loops stayed, because CTCF alone holds loops together.',
            'All structure vanished and the genome became a uniform random coil.',
            'Nothing changed, because condensin took over cohesin\'s role in interphase.',
          ],
          correct: 0,
          solution: 'Extrusion makes loops and domains; compartments come from a separate process. With cohesin gone, superenhancers formed hundreds of new links within and between chromosomes.',
        }
      },
    },
    {
      id: 'ctcf-flip',
      make() {
        return {
          kind: 'choice',
          prompt: 'A loop is anchored by two CTCF sites whose motifs face each other. One site is flipped to the opposite orientation. What does loop extrusion predict?',
          options: [
            'The loop weakens or disappears, because cohesin is stopped mainly by CTCF facing towards it.',
            'Nothing changes, because CTCF binds equally well in either orientation.',
            'The loop becomes stronger, because CTCF now faces outwards and blocks neighbouring loops.',
            'The two sites now fuse into one TAD boundary with no loop at all on either side.',
          ],
          correct: 0,
          solution: 'More than 90% of CTCF-anchored loops have convergent motifs; extrusion explains this because CTCF blocks cohesin arriving from one side. Inverting a site removes the stop.',
        }
      },
    },
    {
      id: 'metaloop-anchors',
      make() {
        return {
          kind: 'choice',
          prompt: 'In Dolsten and colleagues\' T cell maps, what distinguished the anchors of multi-megabase metaloops from the anchors of ordinary short-range loops?',
          options: [
            'Metaloop anchors were enriched for active marks and Stat5 and depleted of CTCF and cohesin.',
            'Metaloop anchors were enriched for CTCF and cohesin, showing that extrusion simply runs further in T cells.',
            'Metaloop anchors were enriched for Foxp3, the factor that defines regulatory T cells, which builds their contacts.',
            'Metaloop anchors were in inactive B-compartment chromatin marked by H3K9me3.',
          ],
          correct: 0,
          solution: 'Short-range loop anchors carried CTCF and cohesin; long-range anchors carried H3K27ac, H3K4me3 and Stat5 binding. Binding of Foxp3, the transcription factor that defines regulatory T cells, was not associated with Treg-specific looping. Cohesin\'s reach of 1-2 Mb fits this split.',
        }
      },
    },
    {
      id: 'pre-zga',
      make() {
        return {
          kind: 'choice',
          prompt: 'Dolsten, Cofer, Bing and colleagues found loops and domain boundaries in fly embryos at nuclear cycles 1-8. Why is that informative?',
          options: [
            'It is before zygotic genome activation, so these structures can form before the embryo\'s own genes are transcribed.',
            'It shows that folding is created by the mother\'s mRNA being translated on the chromosomes.',
            'It proves that structures seen at later stages are unrelated to those in early embryos.',
            'It shows that chromosomes in flies never change shape during development.',
          ],
          correct: 0,
          solution: 'Cycles 1-8 precede ZGA. Structure present then cannot be a by-product of the embryo transcribing its genes; most of it persists and strengthens later.',
        }
      },
    },
    {
      id: 'hic-steps',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of a Hi-C experiment in order.',
          items: [
            'Crosslink cells with formaldehyde',
            'Cut the DNA with a restriction enzyme',
            'Ligate the ends of fragments held together',
            'Sequence the junctions as read pairs',
            'Map each read pair to the genome and count contacts per bin pair',
          ],
          solution: 'Freeze proximity, cut, join what is close, read the joins, then count.',
        }
      },
    },
    {
      id: 'why-convergent',
      make() {
        return {
          kind: 'explain',
          prompt: 'More than 90% of CTCF-anchored loops have their CTCF motifs pointing towards each other. In two or three sentences, explain why loop extrusion predicts this and why a model in which two CTCF proteins simply stick together does not.',
          modelAnswer: `In extrusion, cohesin reels DNA into a growing loop from both sides and is stopped by CTCF only when CTCF faces
the incoming cohesin, so a stable loop forms between two sites that each face into the loop, which is the convergent
arrangement. A model in which CTCF proteins simply bind each other would form loops between any two sites regardless of
which way their motifs point, so it predicts no orientation bias.`,
          rubric: [
            'Describes cohesin growing loops and being stopped at CTCF',
            'States that the stop depends on CTCF facing the incoming cohesin',
            'Explains that simple pairing would not depend on orientation',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "DNA"',
      url: 'https://en.wikipedia.org/wiki/DNA',
      detail: 'Diploid nuclear genome 6.27-6.37 Gbp, 205-208 cm long.',
    },
    {
      title: 'Wikipedia, "Nucleic acid double helix"',
      url: 'https://en.wikipedia.org/wiki/Nucleic_acid_double_helix',
      detail: 'B-DNA rise 3.32 Å per base pair, 10.5 bp per turn.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are nuclei?"',
      url: 'https://book.bionumbers.org/how-big-are-nuclei/',
      detail: 'Typical nuclei 2-10 µm; human fibroblast nucleus roughly 10 µm.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How long do the different stages of the cell cycle take?"',
      url: 'https://book.bionumbers.org/how-long-do-the-different-stages-of-the-cell-cycle-take/',
      detail: 'Fly embryo replication cycle between cycles 10 and 11 takes about 8 minutes.',
    },
    {
      title: 'Wikipedia, "Chromosome conformation capture"',
      url: 'https://en.wikipedia.org/wiki/Chromosome_conformation_capture',
      detail: 'Formaldehyde crosslinking, restriction digestion (six-base cutters ≈ every 4 kb), proximity ligation; Hi-C invented in 2009 by Lieberman Aiden and Dekker.',
    },
    {
      title: 'Lieberman-Aiden, van Berkum et al. (2009), "Comprehensive mapping of long-range interactions reveals folding principles of the human genome", Science 326',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2858594/',
      detail: '1 Mb resolution; 8.4 million uniquely aligned read pairs; HindIII; two compartments (A open/gene-rich, B dense); P(s) ∝ s⁻¹ between ≈ 500 kb and ≈ 7 Mb (fitted slope −1.08); equilibrium globule predicts s^(−3/2).',
    },
    {
      title: 'Rao et al. (2014), "A 3D map of the human genome at kilobase resolution reveals principles of chromatin looping", Cell 159',
      url: 'https://doi.org/10.1016/j.cell.2014.11.021',
      detail: '4.9 billion contacts, 1 kb resolution; contact domains median 185 kb; six subcompartments; ≈ 10,000 loops; > 90% of loop-anchor CTCF motifs convergent.',
    },
    {
      title: 'Wikipedia, "Topologically associating domain"',
      url: 'https://en.wikipedia.org/wiki/Topologically_associating_domain',
      detail: 'Average TAD ≈ 1000 kb in human, 880 kb in mouse, 140 kb in flies; boundaries enriched for CTCF and cohesin.',
    },
    {
      title: 'Fudenberg, Imakaev, Lu, Goloborodko, Abdennur & Mirny (2016), "Formation of chromosomal domains by loop extrusion", Cell Reports 15',
      url: 'https://doi.org/10.1016/j.celrep.2016.04.085',
      detail: 'Cohesin extrudes loops and stalls at CTCF; simulations reproduce TADs; each TAD is many dynamic loops; explains CTCF orientation preference.',
    },
    {
      title: 'Wikipedia, "Loop extrusion"',
      url: 'https://en.wikipedia.org/wiki/Loop_extrusion',
      detail: 'Sanborn 2015 and Fudenberg 2016 models; Ganji 2018, Davidson 2019, Kim 2019 single-molecule observations; CTCF stalls cohesin directionally.',
    },
    {
      title: 'Ganji et al. (2018), "Real-time imaging of DNA loop extrusion by condensin", Science 360',
      url: 'https://doi.org/10.1126/science.aar7831',
      detail: 'Single yeast condensin extrudes tens of kb at up to 1500 bp/s, ATP-dependent, asymmetric.',
    },
    {
      title: 'Davidson et al. (2019), "DNA loop extrusion by human cohesin", Science 366',
      url: 'https://doi.org/10.1126/science.aaz3418',
      detail: 'Single human cohesin complexes form loops symmetrically at up to 2.1 kb/s; requires ATPase activity and NIPBL-MAU2.',
    },
    {
      title: 'Rao et al. (2017), "Cohesin loss eliminates all loop domains", Cell 171',
      url: 'https://doi.org/10.1016/j.cell.2017.09.026',
      detail: 'Auxin-inducible degradation of the cohesin subunit RAD21 in human HCT-116 cells; cohesin degradation removes all loop domains, not compartment domains or histone marks; superenhancers co-localise, forming hundreds of links within and across chromosomes; many megabase loops re-form in under an hour.',
    },
    {
      title: 'Hsieh et al. (2020), "Resolving the 3D landscape of transcription-linked mammalian chromatin folding", Molecular Cell 78',
      url: 'https://doi.org/10.1016/j.molcel.2020.03.002',
      detail: 'Micro-C in mouse stem cells: fine-scale stripes, dots, E-P and P-P links, often without CTCF and cohesin.',
    },
    {
      title: 'Dolsten et al. (2026), "Metadomain and metaloop genome interactions in mammalian T cells", Cell Reports (DOI 10.1016/j.celrep.2026.117341)',
      url: 'https://europepmc.org/article/PMC/PMC13278674',
      detail: 'Authors Dolsten (first), Wang, Huang, ... Levine, Viny, Rudensky, Pritykin (corresponding); Dolsten at Lewis-Sigler Institute, Princeton; Rudensky lab at MSKCC. Published full text (Europe PMC PMC13278674, PMID 42105235): InterDomain finds 26,375 metadomains between 250 kb bins, 2-180 Mb apart (median 30 Mb); Ikzf2 to Cd28/Ctla4/Icos 9 Mb; compendium of 51 published datasets plus new data, 19 billion contacts; 26,037 focal metaloops at 5 kb; long-range anchors enriched for Stat5, Tet2, H3K4me3, H3K27ac, short-range for H3K27me3, CTCF and cohesin; reanalysis of a partial Ets1 superenhancer knockout (Chandra et al. 2023) affected the active dynamic hub. Abstract: multi-megabase and interchromosomal metaloops organised into metadomains in T cells; link Ctla4, Ikzf2, Il2ra, Ets1, Foxo1; reproducible in mouse and human; depend on superenhancers; three interchromosomal hubs including a superenhancer-enriched T cell hub; factors distinguish short- vs long-range interactions.',
    },
    {
      title: 'Dolsten et al. (2025), same study, bioRxiv preprint 10.1101/2025.09.19.677419 (full text, Pritykin lab; figures as in the published version)',
      url: 'https://pritykinlab.github.io/files/2025-Treg-metaloops.pdf',
      detail: 'Preprint figures: InterDomain algorithm; metadomains 2-180 Mb (median 30 Mb); Ikzf2 to Cd28/Ctla4/Icos 9 Mb, Treg-specific; 51 published datasets + new data, 19 billion contacts; 26,037 focal metaloops at 5 kb; hubs Active Constitutive, Active Dynamic (T cell SEs), Repressive (H3K27me3); long-range anchors enriched for Stat5, Tet2, H3K4me3, H3K27ac, short-range for CTCF and cohesin; cohesin processivity 1-2 Mb; Foxp3 binding not associated with Treg-specific looping. Author contributions: G.D. conceptualization, methodology, investigation, analysis, software, writing.',
    },
    {
      title: 'Dolsten, Cofer, Bing et al. (2025), "3D chromatin structures precede genome activation in Drosophila embryogenesis", Cell Genomics 5:101002',
      url: 'https://doi.org/10.1016/j.xgen.2025.101002',
      detail: 'Authors Dolsten, Cofer, Bing, Brack, Curlin, Theesfeld, Troyanskaya, Levine, Pritykin (Europe PMC PMC12648115); G.A.D., E.M.C. and X.Y.B. contributed equally; supervision Y.P., M.S.L., O.G.T., C.L.T. Micro-C at 100 bp resolution; nc1-8 (pre-ZGA), nc14 (ZGA), stages 10-12; 3,673 boundaries and 1,029 loops; structures as early as nc1-8, persisting; 149 ChIP-seq datasets define four classes of elements, one enriched for GAF and Zelda near developmental genes; mitotic nc12 Micro-C; GAF as mitotic bookmark; conserved in D. virilis; prior view of disorder up to nc8 and major ZGA at nc14. Micro-C uses MNase.',
    },
    {
      title: 'Li, Tang, Bing, Catalano, Li, Dolsten, Wu & Levine (2023), "GAGA-associated factor fosters loop formation in the Drosophila genome", Molecular Cell 83',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10396332/',
      detail: 'GAF mediates long-range promoter-promoter loops, especially between paralogs; POZ domain required; GAF depletion (deGradFP) in 2-2.5 h embryos removed 12 of 186 long-range focal contacts; in ΔPOZ wing imaginal discs 14 of 209 focal contacts significantly reduced, 6 of them linking paralogs; ΔPOZ reduced expression of some linked genes. Author contributions: "Analyses consulting: T.L. and G.D."',
    },
    {
      title: 'Wang, Dolsten et al. (2026), "Sequence-to-function modeling uncovers the context-specific grammar of Drosophila chromatin insulation", bioRxiv 10.64898/2026.06.15.732488',
      url: 'https://sciety.org/articles/activity/10.64898/2026.06.15.732488',
      detail: 'Authors Brendan Wang, Gabriel Dolsten, Wenfan Ke, ... Levine, Schedl, Pritykin (abstract and author list on Sciety; full text not opened). Domino deep-learning model maps sequence to insulation scores from single-nucleosome-resolution Micro-C; 7,311 embryonic boundaries; 24 primary motifs account for 59%, ≈ 2 motifs per motif-containing boundary; Trem, CG4854, CG17385 new insulation factors; distance- and orientation-dependent synergy, strict orientation preference of M1BP; embryo to larval and adult brain shifts; validated by perturbing insulator sequences.',
    },
  ],
}
