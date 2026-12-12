import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Age of the Earth, Ga (Wikipedia, "Abiogenesis"). */
const EARTH_AGE = 4.54
/** Moon-forming impact used as the maximum bound, Ga (Moody et al. 2024). */
const MOON_IMPACT = 4.51
/** LUCA's age and 95% interval, Ga (Moody et al. 2024, ILN clock). */
const LUCA = { mid: 4.2, low: 4.09, high: 4.33 }
/** LUCA genome estimate (Moody et al. 2024): 2.75 Mb encoding 2,657 proteins. */
const LUCA_GENOME_BP = 2.75e6
const LUCA_PROTEINS = 2657
/** E. coli K-12: 4.6 Mb, 4,225 genes (Cell Biology by the Numbers). */
const ECOLI_BP = 4.6e6
const ECOLI_GENES = 4225
/** Weiss et al. 2016: 355 of 286,514 protein clusters trace to LUCA. */
const WEISS_LUCA = 355
const WEISS_CLUSTERS = 286514

export const luca: Topic = {
  id: 'l3-luca',
  level: 3,
  unit: 'origins',
  title: 'LUCA and the two great domains',
  summary:
    'All life descends from one population that lived about 4.2 billion years ago: a prokaryote-grade cell with a ribosome, the genetic code and an ATP synthase, living on H₂ and CO₂. Its two descendant lines, bacteria and archaea, built their membranes in unrelated ways.',
  prereqs: ['l3-origin-life'],
  minutes: 20,
  confidence: 'mainstream',
  why: `Every living cell shares the same genetic code, the same ribosome core and a related rotary ATP synthase. They must come
from one ancestral population, the last universal common ancestor, LUCA. Reconstructing it is the closest we can get
to the origin of life with real data rather than chemistry experiments, and its oddities (why do bacteria and archaea
have completely different membranes?) are clues to how cells began. It also sets up the next topic: the complex cells
we are made of came from a merger between these two domains.`,
  body: [
    {
      kind: 'text',
      md: `**What LUCA is, and is not.** LUCA is not the first living thing. It is the most recent population from which
every living cell descends. Earlier lineages may have existed and died out, and LUCA itself had relatives that left no
descendants. What makes it real is shared inheritance: all cells use the same genetic code, the same machinery for
making proteins, the same set of 20 amino acids with the same handedness, and ATP as their energy currency. The odds of
all that arising twice independently are negligible.`,
    },
    {
      kind: 'text',
      md: `**How to reconstruct an ancestor.** Life's deepest split is between **bacteria** and **archaea**, single cells
without a nucleus that look alike under a microscope but differ deeply in their molecules. A gene that both domains
carry, and whose family tree splits cleanly along the bacteria-archaea line, was probably inherited from LUCA rather
than passed sideways later. The difficulty is that bacteria and archaea swap genes constantly (*lateral gene
transfer*), which blurs the signal.

Different filters give very different answers:

| Study | Approach | Result |
|---|---|---|
| Earlier conservative estimates | Strict criteria for universal genes | As few as 80 proteins (other studies up to 1,529 families) |
| Weiss et al. 2016 | 6.1 million genes in 286,514 clusters, kept only those with clean bacteria-archaea trees | 355 families (about 0.1%) |
| Moody et al. 2024 | Probabilistic model of gene gain, loss and transfer on a tree of 700 genomes | 399 families with high confidence; a whole genome estimated |`,
    },
    {
      kind: 'text',
      md: `**When did LUCA live?** Dating uses a **molecular clock**: the number of sequence changes that have built up
since two lineages split, calibrated against events of known date such as fossils or chemical traces in rocks.
Moody and colleagues dated it with genes that had **duplicated before LUCA**, such as the
catalytic and non-catalytic subunits of ATP synthase. Because LUCA carried both copies, each copy's tree contains the
LUCA split, and the two trees can be calibrated against each other. They bounded the date by the Moon-forming impact,
**4.51 billion years ago**, which would have sterilised the planet, and by chemical traces of oxygen-making
photosynthesis at least 2.95 billion years old.

Their estimate: **about 4.2 billion years ago** (95% interval 4.09-4.33). That is only some 300 million years after the
impact. Molecular clocks stretched over four billion years carry wide uncertainty, and earlier work that assumed life
could not survive a "Late Heavy Bombardment" of impacts 3.7-3.9 billion years ago placed LUCA later; the reality of
that bombardment is itself now questioned.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Moody et al.'s estimate of LUCA's genome: **about 2.75 Mb** (megabases, million base pairs; 2.49-2.99) encoding **about 2,600 proteins**. For
scale, *E. coli* has 4.6 Mb and 4,225 genes. LUCA was not a primitive "progenote" but a cell of ordinary prokaryotic
complexity, already about 1,000 base pairs per protein.`,
    },
    {
      kind: 'text',
      md: `**How LUCA lived.** The two big reconstructions agree on more than they disagree:

- **Energy and carbon from H₂ and CO₂.** Almost the whole Wood-Ljungdahl (acetyl-CoA) pathway traces to LUCA, with
  nickel-iron hydrogenases that use H₂. Moody et al. describe an anaerobic **acetogen**, a cell that makes acetate
  from H₂ and CO₂. Weiss et al. added nitrogen fixation and a biochemistry full of iron-sulfur clusters and
  transition metals.
- **An ATP synthase in a membrane.** Core subunits of the rotary ATP synthase trace to LUCA with high probability,
  along with the protein-export machinery that puts proteins into membranes.
- **Heat, or not.** Moody et al. found reverse gyrase, a hallmark enzyme of hyperthermophiles (microbes that
  thrive in very hot water), and Weiss et al. placed LUCA in a hydrothermal setting rich in H₂, CO₂ and iron. But Moody
  et al. also found an enzyme that repairs ultraviolet damage to DNA, a hint of the sunlit surface, and left both
  habitats open.
- **Viruses and neighbours.** Moody et al. found parts of a CRISPR-Cas antiviral system, implying LUCA already had
  viruses to fight, and argued it lived in an ecosystem with other microbes whose waste it could use and that could
  use its own.`,
    },
    {
      kind: 'text',
      md: `**The two great domains.** In 1977 Carl Woese and George Fox, comparing ribosomal RNA sequences, found that the
organisms then lumped together as bacteria were two deeply different groups, and defined the second, first called
archaebacteria and now the **archaea**.
In 1990 Woese and colleagues proposed three **domains**: Bacteria, Archaea and Eucarya (eukaryotes). Bacteria and archaea share the deep core of life but
differ in startling places:

| | Bacteria | Archaea |
|---|---|---|
| Ribosome, genetic code, transcription core, ATP synthase | Shared | Shared |
| Membrane lipid tails | Fatty acids | Isoprenoids (branched chains) |
| Link to glycerol | Ester bonds | Ether bonds |
| Glycerol phosphate backbone | sn-glycerol-3-phosphate | sn-glycerol-1-phosphate, the mirror image |
| Enzyme making the backbone | G3P dehydrogenase | G1P dehydrogenase, unrelated |
| DNA replication machinery | One set | A largely different set |
| Ion pumps, heme and quinone synthesis | Largely different | Largely different |

An *ester* bond joins a tail to glycerol through a C(=O)-O group, an *ether* bond through a plain C-O-C;
*sn*-glycerol-1-phosphate and *sn*-glycerol-3-phosphate are the two mirror-image forms of the same three-carbon
backbone.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `This is the **lipid divide**, and it is a paradox. If LUCA had a modern membrane, why did its two daughter lines
build theirs from mirror-image backbones with unrelated enzymes? Sojo, Pomiankowski and Lane's answer (previous topic)
is that LUCA lived on a natural proton gradient with a leaky membrane and an ATP synthase, and that tight membranes and
ion pumps evolved later, independently, in each lineage. That is one hypothesis, not a consensus: Moody et al. found
genes for cell-wall synthesis, membrane ATP synthase and protein export in LUCA, which points to a more fully modern cell.`,
    },
    {
      kind: 'text',
      md: `**From three domains to two.** Where do eukaryotes fit? Woese's ribosomal tree drew them as a third, separate
branch. Since 2015, metagenomic sequencing (reading genomes straight from environmental DNA, without growing the
organisms) has found a group of archaea, the **Asgard archaea**, whose genomes carry many genes once thought unique to
eukaryotes. The first, **Lokiarchaeota**, was described in 2015. Trees built from more than 3,000 gene families now place
eukaryotes **inside** the archaea (Williams et al. 2020), and in 2023 Eme and colleagues placed them as the sister group
of one Asgard order, the Hodarchaeales.

So the tree of life has **two primary domains**, Bacteria and Archaea. Eukaryotes are a branch of the archaea that took
in a bacterium, the subject of the next topic.`,
    },
  ],
  worked: {
    problem: `Moody et al. date LUCA to about 4.2 billion years ago (95% interval 4.09-4.33) and use the Moon-forming
impact, 4.51 billion years ago, as the earliest possible date. How long after the impact did LUCA live, at the central
estimate and at each end of the interval? And if the Earth's 4.54 billion years were squeezed into one 24-hour day,
at what time would LUCA appear?`,
    steps: [
      `Central: $4.51 - 4.2 = ${fmt(MOON_IMPACT - LUCA.mid)}$ billion years, about 310 million.`,
      `Interval: $4.51 - 4.33 = ${fmt(MOON_IMPACT - LUCA.high)}$ and $4.51 - 4.09 = ${fmt(MOON_IMPACT - LUCA.low)}$ billion years: 180 to 420 million years.`,
      `On a 24-hour clock: $(4.54 - 4.2)/4.54 \\times 24 = ${fmt(((EARTH_AGE - LUCA.mid) / EARTH_AGE) * 24)}$ hours, about 1:48 am.`,
    ],
    answer: `Within a few hundred million years of the impact, before 2 am on the Earth's day. Everything that came before
LUCA, the origin of life included, had to fit into that window, which is part of why the chemistry of the previous topic
is expected to be fast and driven by a strong energy flux.`,
  },
  problems: [
    {
      id: 'window',
      make(rng) {
        const date = rng.pick([LUCA.low, LUCA.mid, LUCA.high])
        const myr = (MOON_IMPACT - date) * 1000
        return {
          kind: 'numeric',
          prompt: `The Moon-forming impact, about ${MOON_IMPACT} billion years ago, would have sterilised the Earth. If LUCA lived ${date} billion
years ago, how many million years separate the two?`,
          answer: myr,
          unit: 'Myr',
          solution: `${MOON_IMPACT} − ${date} = ${fmt(MOON_IMPACT - date)} billion years = ${num(myr)} million years.`,
        }
      },
    },
    {
      id: 'earth-day',
      make(rng) {
        const event = rng.pick([
          { name: 'LUCA (about 4.2 billion years ago)', ga: 4.2 },
          { name: 'the first evidence of liquid water (about 4.4 billion years ago)', ga: 4.4 },
          { name: 'the start of the Great Oxidation Event (about 2.45 billion years ago)', ga: 2.45 },
          { name: 'the last common ancestor of eukaryotes (about 2 billion years ago)', ga: 2 },
        ])
        const hours = ((EARTH_AGE - event.ga) / EARTH_AGE) * 24
        return {
          kind: 'numeric',
          prompt: `Squeeze the Earth's ${EARTH_AGE} billion years into one 24-hour day, starting at midnight. How many hours after midnight
does ${event.name} appear?`,
          answer: hours,
          unit: 'h',
          solution: `$(${EARTH_AGE} - ${event.ga}) / ${EARTH_AGE} \\times 24 =$ ${num(hours)} hours.`,
        }
      },
    },
    {
      id: 'genome-density',
      make(rng) {
        const which = rng.pick(['luca', 'ecoli'] as const)
        const bp = which === 'luca' ? LUCA_GENOME_BP : ECOLI_BP
        const genes = which === 'luca' ? LUCA_PROTEINS : ECOLI_GENES
        const per = bp / genes
        return {
          kind: 'numeric',
          prompt: which === 'luca'
            ? `Moody et al. estimate LUCA's genome at ${fmt(LUCA_GENOME_BP / 1e6)} Mb encoding ${LUCA_PROTEINS.toLocaleString('en-US')} proteins. How many base pairs is that per protein?`
            : `*E. coli* K-12 has a ${fmt(ECOLI_BP / 1e6)} Mb genome and ${ECOLI_GENES.toLocaleString('en-US')} genes. How many base pairs per gene?`,
          answer: per,
          unit: 'bp',
          solution: `${num(bp)} / ${genes.toLocaleString('en-US')} ≈ ${num(per)} bp: about 1,000 bp per gene, the signature of a compact prokaryotic genome (a 300-amino-acid protein needs 900 bp).`,
        }
      },
    },
    {
      id: 'weiss-filter',
      make(rng) {
        const ask = rng.pick(['percent', 'ratio'] as const)
        const pct = (100 * WEISS_LUCA) / WEISS_CLUSTERS
        const answer = ask === 'percent' ? pct : WEISS_CLUSTERS / WEISS_LUCA
        return {
          kind: 'numeric',
          prompt: ask === 'percent'
            ? `Weiss et al. sorted prokaryotic genes into ${WEISS_CLUSTERS.toLocaleString('en-US')} protein clusters and found ${WEISS_LUCA} whose trees trace to LUCA. What percentage is that?`
            : `Weiss et al. found ${WEISS_LUCA} protein families tracing to LUCA among ${WEISS_CLUSTERS.toLocaleString('en-US')} clusters. One cluster in how many passed?`,
          answer,
          unit: ask === 'percent' ? '%' : 'clusters',
          solution: ask === 'percent'
            ? `${WEISS_LUCA} / ${WEISS_CLUSTERS.toLocaleString('en-US')} × 100 = ${num(pct)}%. Strict filters keep only the clearest signal and so give a minimum, not a full genome.`
            : `${WEISS_CLUSTERS.toLocaleString('en-US')} / ${WEISS_LUCA} ≈ ${num(answer)}: about one in 800.`,
        }
      },
    },
    {
      id: 'lipid-divide',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which statement about the membranes of bacteria and archaea is correct?',
          options: [
            'Archaea link isoprenoid chains by ether bonds to glycerol-1-phosphate; bacteria link fatty acids by ester bonds to glycerol-3-phosphate, made by an unrelated enzyme.',
            'Both link fatty acids by ester bonds to glycerol-3-phosphate; archaeal membranes simply contain more cholesterol.',
            'Archaea have no lipid bilayer at all and enclose their contents in a rigid protein shell made by a unique enzyme.',
            'Bacteria use ether-linked isoprenoids and archaea use ester-linked fatty acids, made by the same enzyme.',
          ],
          correct: 0,
          solution: 'The two domains differ in tails (isoprenoid vs fatty acid), linkage (ether vs ester) and backbone handedness (G1P vs G3P), and the enzymes making the backbones are unrelated: the lipid divide.',
        }
      },
    },
    {
      id: 'two-domains',
      make() {
        return {
          kind: 'choice',
          prompt: 'What changed the textbook "three domains" tree into a "two domains" tree?',
          options: [
            'Genomes of Asgard archaea, read from environmental DNA from 2015, placed eukaryotes inside the archaea in trees of thousands of genes.',
            'Ribosomal RNA showed that archaea are a kind of bacteria, so the two were merged.',
            'Fossils showed that eukaryotes are older than archaea, so archaea were moved inside eukaryotes.',
            'LUCA turned out to be a eukaryote, so bacteria and archaea are both branches of eukaryotes.',
          ],
          correct: 0,
          solution: 'Woese\'s 1990 three domains rested on ribosomal RNA. Asgard genomes (Lokiarchaeota, 2015, and later relatives) and analyses of over 3,000 gene families put eukaryotes within the archaea, sister to the Hodarchaeales (Eme et al. 2023).',
        }
      },
    },
    {
      id: 'why-paralogues',
      make() {
        return {
          kind: 'choice',
          prompt: 'Moody et al. dated LUCA using genes that had duplicated before LUCA, such as two ATP synthase subunits. Why use duplicated genes?',
          options: [
            'Each copy\'s tree contains the LUCA split, so the two can be rooted against each other and calibrated with fossils on both sides.',
            'Duplicated genes mutate at exactly the same rate, so no calibration is needed.',
            'Only duplicated genes survive lateral gene transfer, so they are the only genes LUCA had.',
            'Duplicated genes are found only in eukaryotes, so they date the origin of complex cells.',
          ],
          correct: 0,
          solution: 'A tree of one gene has no outside reference to place its root. With an ancient duplication, one copy roots the other, and the LUCA node appears twice, which constrains its age.',
        }
      },
    },
    {
      id: 'timeline',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these in order, oldest first.',
          items: [
            'Moon-forming impact',
            'Earliest zircon evidence of liquid water',
            'LUCA',
            'Chemical traces of oxygen-making photosynthesis',
            'Great Oxidation Event begins',
            'Last common ancestor of eukaryotes',
          ],
          solution: 'Impact 4.51 → water 4.4 → LUCA ≈ 4.2 → oxygenic photosynthesis traces ≈ 2.95 → Great Oxidation Event ≈ 2.46-2.43 → LECA ≈ 2 billion years ago (all with wide uncertainties).',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Moody et al. (2024), "The nature of the last universal common ancestor and its impact on the early Earth system", Nature Ecology & Evolution 8:1654',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11383801',
      detail: 'LUCA ≈ 4.2 Ga (4.09-4.33 ILN; 4.18-4.33 GBM); pre-LUCA paralogues (ATP synthase subunits, EF-Tu/G, SRP, tRNA synthetases); max bound Moon-forming impact 4,510 Ma, min 2,954 Ma (Pongola Mn isotopes, oxygenic photosynthesis); LHB 3.7-3.9 Ga questioned; earlier estimates 80 to 1,529 families; 700 genomes; 399 KOs; genome 2.75 Mb (2.49-2.99) encoding 2,657 proteins; Wood-Ljungdahl, NiFe hydrogenase, ATP synthase, Sec, peptidoglycan genes, 19 class 1 CRISPR-Cas effectors, reverse gyrase; acetogen in an ecosystem; prokaryote grade, not progenote.',
    },
    {
      title: 'Weiss et al. (2016), "The physiology and habitat of the last universal common ancestor", Nature Microbiology 1:16116',
      url: 'https://doi.org/10.1038/nmicrobiol.2016.116',
      detail: '6.1 million genes, 286,514 clusters, 355 families (≈ 0.1%) trace to LUCA; anaerobic, CO₂-fixing, H₂-dependent, Wood-Ljungdahl, N₂-fixing, thermophilic; FeS clusters, transition metals; hydrothermal setting rich in H₂, CO₂ and iron (abstract).',
    },
    {
      title: 'Sojo, Pomiankowski & Lane (2014), "A bioenergetic basis for membrane divergence in archaea and bacteria", PLoS Biology 12:e1001926',
      url: 'https://doi.org/10.1371/journal.pbio.1001926',
      detail: 'Archaea: isoprenoid ethers on sn-glycerol-1-phosphate; bacteria: fatty acid esters on sn-glycerol-3-phosphate; G1PDH and G3PDH unrelated; ATP synthase universally conserved with the same deep split as the ribosome; DNA replication, heme and quinone synthesis differ; leaky-membrane LUCA hypothesis.',
    },
    {
      title: 'Woese, Kandler & Wheelis (1990), "Towards a natural system of organisms: proposal for the domains Archaea, Bacteria, and Eucarya", PNAS 87:4576',
      url: 'https://doi.org/10.1073/pnas.87.12.4576',
      detail: 'Three domains from molecular sequence comparisons.',
    },
    {
      title: 'Wikipedia, "Carl Woese"',
      url: 'https://en.wikipedia.org/wiki/Carl_Woese',
      detail: 'Woese and Fox defined the Archaea in 1977 through 16S ribosomal RNA phylogeny; three domains Bacteria, Archaea, Eucarya.',
    },
    {
      title: 'Spang et al. (2015), "Complex archaea that bridge the gap between prokaryotes and eukaryotes", Nature 521:173',
      url: 'https://doi.org/10.1038/nature14447',
      detail: 'Lokiarchaeota: monophyletic with eukaryotes; expanded set of eukaryotic signature proteins.',
    },
    {
      title: 'Williams et al. (2020), "Phylogenomics provides robust support for a two-domains tree of life", Nature Ecology & Evolution 4:138',
      url: 'https://doi.org/10.1038/s41559-019-1040-x',
      detail: '> 3,000 gene families; eukaryotes originate within archaea; Asgard (Heimdallarchaeota) closest relatives.',
    },
    {
      title: 'Eme et al. (2023), "Inference and reconstruction of the heimdallarchaeial ancestry of eukaryotes", Nature 618:992',
      url: 'https://doi.org/10.1038/s41586-023-06186-2',
      detail: 'Eukaryotes nested within Asgard archaea as sister to Hodarchaeales (Heimdallarchaeia).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many genes are in a genome?"',
      url: 'https://book.bionumbers.org/how-many-genes-are-in-a-genome/',
      detail: 'E. coli K-12: 4.6 × 10⁶ bp, 4,225 genes; ≈ 1,000 bp per gene in compact genomes.',
    },
    {
      title: 'Wikipedia, "Abiogenesis"',
      url: 'https://en.wikipedia.org/wiki/Abiogenesis',
      detail: 'Earth 4.54 Gya; 4.404 Gya zircons indicating liquid water.',
    },
    {
      title: 'Wikipedia, "Great Oxidation Event" and "Eukaryogenesis"',
      url: 'https://en.wikipedia.org/wiki/Eukaryogenesis',
      detail: 'GOE began ≈ 2.46-2.426 Ga; LECA around 2 billion years ago.',
    },
  ],
  media: ['nick-lane-why-is-life-ri'],
}
