import { fmt, num } from '../answers'
import { BODY_TEMPERATURE, GAS_CONSTANT } from '../constants'
import type { Topic } from '../types'

/** One kcal/mol expressed in units of kT at 37 °C (about 1.6). */
const KCAL_IN_KT = 4184 / (GAS_CONSTANT * BODY_TEMPERATURE)

export const rnaWorlds: Topic = {
  id: 'l1-rna-worlds',
  level: 1,
  unit: 'nucleic-acids',
  title: 'RNA that does things',
  summary:
    'RNA folds into shapes that bind and catalyse: the heart of the ribosome is RNA, riboswitches sense metabolites, and that versatility is the case for an early RNA world.',
  prereqs: ['l1-translation'],
  minutes: 20,
  confidence: 'mainstream',
  why: `The previous three topics cast RNA as a messenger between DNA and protein. That undersells it: RNA can fold into
precise shapes, grip small molecules and catalyse reactions (speed them up, as enzymes do), which makes it the only molecule known to do both of life's
jobs, storing information and doing chemistry. That double role is why many researchers think life began with RNA, an
idea Level 3 sets against the rival view that energy-harvesting chemistry came first.`,
  body: [
    {
      kind: 'text',
      md: `In 1982 a lab studying a single-celled pond creature found a piece of RNA that cut itself out of a longer RNA
and stitched the ends back together, with no protein present. Until then every enzyme known was a protein. This topic
is about what RNA can do besides carry messages, starting with how it takes a shape at all.

**RNA folds.** DNA lives as a double helix of two partner strands. Most RNA is a single strand, so it pairs with
itself: wherever a stretch is complementary to another stretch further along, the chain doubles back into a **hairpin**,
a short helix capped by a loop. Besides the usual A-U and G-C pairs, RNA readily forms G-U "wobble" pairs, and its extra
2′-hydroxyl group on each sugar gives it more ways to make hydrogen bonds than DNA has.

These hairpins and short helices are the RNA's **secondary structure**. Helices then pack against each other into a
three-dimensional **tertiary structure**, the overall folded shape, much as a protein's helices and sheets do. Transfer RNA, folded into its L shape, is the classic example.`,
    },
    {
      kind: 'text',
      md: `Folding is driven mostly by base stacking. Each extra stacked base pair in a helix contributes roughly
$-1$ to $-3.6$ kcal/mol, which is 1.6 to 5.8 kT at body temperature, so a helix of ten pairs is held together by tens of
kT. The steps happen on very different clocks:

| Step | Time |
|---|---|
| Add one base pair to an existing helix | about 1 µs |
| Close a hairpin with a short loop | 10-100 µs |
| Fold tRNA or a small ribozyme (an RNA enzyme, below) into its final 3D shape | about 10 ms |
| Fold a large RNA with complex topology (helices threaded through and around each other) | 1-1000 s |

Because each helix is stable on its own, RNA folds hierarchically: secondary structure first, then tertiary.`,
    },
    {
      kind: 'text',
      md: `The backbone carries one negative charge per nucleotide, and packing helices together means pushing those
charges close. Magnesium ions (Mg²⁺, about 1-2 mM free inside cells) neutralise the phosphates and let the RNA compact.
Large RNAs also get stuck. An **intron** is a stretch of a gene's RNA that is cut out before the RNA is used, and one
such intron, from the single-celled *Tetrahymena*, folds by itself into a catalyst. In the test tube at least 90% of its
molecules fold into misfolded **intermediates** (half-way shapes), which must partly unfold before trying again, while
the rest fold correctly at about once per second. Proteins fold by sliding down a funnel-shaped energy landscape (the
folding topic); RNA's landscape is a funnel with deeper traps.`,
    },
    {
      kind: 'text',
      md: `**RNA catalyses.** Until the 1980s every known enzyme was a protein. Then Thomas Cech's lab (1982) found that the RNA
intron of *Tetrahymena*, a ciliate (a pond-dwelling single cell covered in beating hairs), cut itself out of a larger
RNA with no protein present. Sidney Altman's lab showed that the RNA part of ribonuclease P (RNase P), which trims the
extra ends off newly made tRNAs, does the cutting. RNA enzymes were
named **ribozymes**, and Cech and Altman shared the 1989 Nobel Prize in Chemistry.

Natural ribozymes include **self-splicing** introns (ones that cut themselves out and join the flanking RNA back
together), RNase P, and small self-cutting motifs such as the **hammerhead**, found in plant **viroids** (bare
infectious RNA circles, smaller than any virus, that cause plant diseases) and in many genomes including ours. A minimal
hammerhead has a core of about 13-15 **conserved** nucleotides (the same in every hammerhead, because the chemistry
needs them) and cuts its own backbone about once a minute (0.1-10 per minute depending on conditions), roughly $10^4$
times faster than the uncatalysed reaction.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Ribozymes are real but mostly slow. A minimal hammerhead manages about one reaction a minute, while the median
protein enzyme converts about ten substrate molecules a second, some 600 times faster. Twenty amino acid side chains offer far
more chemical variety than four similar bases, which is the usual explanation for why proteins took over most catalysis.`,
    },
    {
      kind: 'text',
      md: `**The ribosome is a ribozyme.** The most important ribozyme sits at the centre of translation. When atomic
structures of the large ribosomal subunit (maps of every atom, from X-ray crystallography) appeared in 2000, they showed
proteins spread over its surface but absent from the site where peptide bonds form, the **peptidyl transferase
centre**: the nearest amino acid residue is about 18 Å (1.8 nm) away. Peptide bonds are made by **rRNA** (ribosomal
RNA). The ribosome is about two-thirds RNA by mass, and its structure earned the 2009 Nobel Prize in Chemistry
(Ramakrishnan, Steitz and Yonath).

So every protein in every cell is assembled by an RNA catalyst, with proteins arranged around it.`,
    },
    {
      kind: 'text',
      md: `**RNA senses.** A **riboswitch** is a folded region in an mRNA, usually just upstream of the **coding sequence**
(the part that spells out the protein),
with two parts: an **aptamer** that binds a specific small molecule and an **expression platform** that changes shape
when the aptamer is occupied. The shape change typically ends transcription early or hides the site where ribosomes bind,
so the metabolite switches off the genes that make or import it, with no protein involved.

The first classes were proven in 2002, and more than 55 classes are now experimentally validated. Most are in bacteria,
and many sense **cofactors** (small helper molecules that enzymes need) or nucleotide-derived molecules, such as
thiamine pyrophosphate (TPP, the working form of vitamin B1) and adenosylcobalamin (a form of vitamin B12). TPP
riboswitches also occur in fungi and plants, where they act through **splicing** (cutting introns out and joining the
pieces). A compound that binds the TPP
riboswitch, pyrithiamine pyrophosphate, kills bacteria by tricking them into shutting down vitamin B1 supply.`,
    },
    {
      kind: 'text',
      md: `**Many RNAs never become protein.** Noncoding RNAs do much of the cell's machinery:

| RNA | Job |
|---|---|
| rRNA | Catalytic core and framework of the ribosome |
| tRNA | Adaptor between codon and amino acid (497 genes in human) |
| snRNA, small nuclear RNA (U1, U2, U4, U5, U6) | Core of the spliceosome, the machine that removes introns from pre-mRNA (the first, unedited copy of a gene) |
| snoRNA, small nucleolar RNA | Guides chemical modification of rRNA |
| microRNA | Represses target mRNAs (about 2300 human genes; Level 4) |
| Long noncoding RNA | Varied; Xist shuts down one of the two X chromosomes in female cells, so the dose of X genes matches males |

Thousands of other noncoding transcripts have been found, and how many have real functions rather than being
transcriptional noise (accidental copying of DNA that happens to lie near active genes) is still argued.`,
    },
    {
      kind: 'text',
      md: `**The RNA world hypothesis.** Modern cells have a chicken-and-egg loop: DNA needs proteins to be copied, and
proteins need DNA (via RNA) to be made. RNA can in principle do both jobs, so perhaps it came first. The idea was floated
in the 1960s by Alexander Rich, Carl Woese, Francis Crick and Leslie Orgel, and Walter Gilbert named it the "RNA world"
in 1986.

The evidence is circumstantial but broad. Ribozymes exist; the ribosome's core is RNA; many cofactors (ATP, and the
helper molecules NAD, coenzyme A and FAD met in Level 3) are built from nucleotides, as if left over from RNA catalysts; and many riboswitches sense
nucleotide-derived molecules.`,
    },
    {
      kind: 'text',
      md: `The key test is an RNA that copies RNA, a **polymerase ribozyme**. Laboratory evolution (making many random
variants, keeping the best, and repeating) has pushed polymerase ribozymes from 6 added
nucleotides (1996) to strands of 95 nucleotides at an error rate of 0.0083 per nucleotide, and over 200 nucleotides in
partly frozen solutions. In February 2026, Philipp Holliger's group reported **QT45**, a 45-nucleotide ribozyme that can make both its
complementary strand and a copy of itself from three-nucleotide building blocks, in ice at about −7 °C. Copying its
complement from a random pool of triplets it reached 94.1% **fidelity** (the fraction of letters copied correctly) per
nucleotide, and both syntheses gave a yield of
only about 0.2% over 72 days.

The problems are just as real. RNA's 2′-hydroxyl makes its backbone easy to cut, cytosine decays with a half-life of
about 19 days at 100 °C, and making nucleotides without enzymes, from the chemistry of the early Earth (**prebiotic** synthesis), was long a
mystery (a 2009 route by Powner, Gerland and
Sutherland solved part of it). Nobody has shown an RNA replicator that sustains and improves itself without help.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Copying fidelity limits how much information a replicator can keep. If each nucleotide is copied correctly with
probability $f$, a sequence of length $L$ comes out perfect with probability $f^L \\approx e^{-(1-f)L}$. Long genomes
need accurate copying, but accurate copying seems to need the machinery that a long genome encodes. The RNA world has to
climb out of that loop gradually.`,
    },
  ],
  worked: {
    problem: `QT45 copies its 45-nucleotide complementary strand with a per-nucleotide fidelity of 0.941. If errors were
independent, what fraction of those 45-nucleotide copies would be perfect? A better polymerase ribozyme makes 0.0083
errors per nucleotide: what fraction of 95-nucleotide products are perfect?`,
    steps: [
      'Perfect copy of 45 nt: $0.941^{45} = e^{45 \\ln 0.941} = e^{45 \\times (-0.0608)} = e^{-2.74} \\approx 0.065$. (Sequencing found 10.9% perfect, close to this estimate.)',
      'Perfect copy of 95 nt at 0.0083 errors per nt: $(1 - 0.0083)^{95} = e^{95 \\times (-0.00833)} = e^{-0.79} \\approx 0.45$.',
      'Error-free products fall exponentially with length, with a scale of about $1/\\varepsilon$: 17 nt for QT45 and 120 nt for the better enzyme.',
    ],
    answer: `About 6.5% and 45%. A replicator whose copies are mostly wrong loses its sequence, so these ribozymes can only
keep sequences of order $1/\\varepsilon$ long, far short of the roughly 900 nucleotides that encode a typical
300-residue protein.`,
  },
  problems: [
    {
      id: 'perfect-copies',
      make(rng) {
        const [fidelity, length] = rng.pick([
          [0.9, 20], [0.941, 20], [0.941, 45], [0.97, 45], [0.97, 100], [0.99, 100], [0.99, 200], [0.999, 1000],
        ])
        const percent = 100 * Math.pow(fidelity, length)
        return {
          kind: 'numeric',
          prompt: `A polymerase ribozyme copies each nucleotide correctly with probability ${fidelity}. What percentage of its
copies of a ${length}-nucleotide RNA are completely error-free?`,
          answer: percent,
          unit: '%',
          solution: `$${fidelity}^{${length}} = e^{${length} \\ln ${fidelity}} \\approx$ ${num(percent / 100)}, or ${num(percent)}%.`,
          hint: 'Every one of the nucleotides must be right.',
        }
      },
    },
    {
      id: 'max-length',
      make(rng) {
        const epsilon = rng.pick([0.06, 0.01, 0.0083, 0.001, 1e-4])
        const target = rng.pick([0.5, 0.1])
        const length = Math.log(target) / Math.log(1 - epsilon)
        return {
          kind: 'numeric',
          prompt: `A replicator makes ${num(epsilon)} errors per nucleotide. What is the longest sequence for which at least
${Math.round(target * 100)}% of copies are still perfect?`,
          answer: length,
          unit: 'nt',
          tolerance: 0.05,
          solution: `Solve $(1 - ${fmt(epsilon)})^L = ${target}$: $L = \\ln ${target} / \\ln(1 - ${fmt(epsilon)}) \\approx$ ${num(length)} nt.`,
        }
      },
    },
    {
      id: 'helix-energy',
      make(rng) {
        const pairs = rng.pick([4, 6, 8, 10, 12])
        const perStack = rng.pick([1.5, 2, 2.5, 3])
        const stacks = pairs - 1
        const kT = stacks * perStack * KCAL_IN_KT
        return {
          kind: 'numeric',
          prompt: `An RNA hairpin stem has ${pairs} base pairs, so ${stacks} stacking steps between neighbouring pairs, each worth
about ${perStack} kcal/mol. Ignoring the cost of closing the loop, how many kT of stabilisation is that at 37 °C?
(1 kcal/mol ≈ ${fmt(KCAL_IN_KT)} kT at 37 °C.)`,
          answer: kT,
          unit: 'kT',
          tolerance: 0.05,
          solution: `${stacks} × ${perStack} = ${fmt(stacks * perStack)} kcal/mol, times ${fmt(KCAL_IN_KT)} kT per kcal/mol ≈ ${num(kT)} kT.`,
        }
      },
    },
    {
      id: 'ribozyme-vs-enzyme',
      make(rng) {
        const ribozymePerMin = rng.pick([0.1, 1, 10])
        const enzymePerSec = rng.pick([1, 10, 30])
        const ratio = (enzymePerSec * 60) / ribozymePerMin
        return {
          kind: 'numeric',
          prompt: `A hammerhead ribozyme cuts its target ${ribozymePerMin === 1 ? 'once' : `${ribozymePerMin} times`} per minute. A protein enzyme turns over ${enzymePerSec}
substrate molecule${enzymePerSec === 1 ? '' : 's'} per second. How many times faster is the protein?`,
          answer: ratio,
          unit: '×',
          solution: `Put both per minute: ${enzymePerSec} × 60 = ${enzymePerSec * 60} per minute. Ratio: ${enzymePerSec * 60} / ${ribozymePerMin} = ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'fold-times',
      make(rng) {
        const hairpinUs = rng.pick([10, 30, 100])
        const largeS = rng.pick([1, 10, 100, 1000])
        const ratio = (largeS * 1e6) / hairpinUs
        return {
          kind: 'numeric',
          prompt: `A hairpin in an RNA closes in about ${hairpinUs} µs. The full tertiary fold of a large RNA takes about
${largeS} s. How many times longer is the full fold?`,
          answer: ratio,
          unit: '×',
          solution: `${largeS} s = ${num(largeS * 1e6)} µs, so the ratio is ${num(largeS * 1e6)} / ${hairpinUs} = ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'ribosome-evidence',
      make() {
        return {
          kind: 'choice',
          prompt: 'What observation shows most directly that the ribosome is a ribozyme?',
          options: [
            'Atomic structures show no protein near the site where peptide bonds form; the nearest amino acid is about 18 Å away.',
            'The ribosome contains more RNA than protein by mass, about two-thirds RNA.',
            'The ribosome reads an RNA message, so the reading must be done by RNA.',
            'Ribosomal proteins are among the most conserved proteins in all organisms.',
          ],
          correct: 0,
          solution: 'Mass and conservation are suggestive, and reading an RNA message says nothing about catalysis. What settles it is the structure: only rRNA lines the peptidyl transferase site.',
        }
      },
    },
    {
      id: 'riboswitch',
      make() {
        return {
          kind: 'choice',
          prompt: 'A bacterial mRNA for a thiamine-synthesis enzyme begins with a TPP riboswitch. What happens when TPP becomes abundant?',
          options: [
            'TPP binds the aptamer, the RNA refolds, and translation or transcription of the enzyme is shut off: feedback without a regulatory protein.',
            'TPP binds a repressor protein, which then binds the promoter and stops RNA polymerase.',
            'TPP is incorporated into the mRNA, making it a template for more TPP.',
            'TPP cuts the mRNA directly, because the riboswitch is a ribozyme that needs TPP as a cofactor.',
          ],
          correct: 0,
          solution: 'A riboswitch combines sensor (aptamer) and actuator (expression platform) in the RNA itself, so the end product of a pathway can switch off its own supply.',
        }
      },
    },
    {
      id: 'rna-world-case',
      make() {
        return {
          kind: 'explain',
          prompt: 'In a few sentences, give the strongest piece of evidence for the RNA world hypothesis and the most serious problem it faces.',
          modelAnswer: `The strongest evidence is that RNA can both carry information and catalyse reactions, and that the most
central catalyst in every cell, the peptidyl transferase of the ribosome, is made of RNA, with proteins only around it.
Nucleotide-based cofactors and riboswitches look like further relics. The most serious problem is that no RNA has been
shown to replicate itself well enough to sustain and evolve a sequence: the best polymerase ribozymes copy slowly, with
low yield and errors of a few percent, and RNA and its building blocks are chemically fragile and hard to make without
enzymes.`,
          rubric: [
            'Names RNA’s dual role as information carrier and catalyst',
            'Cites a concrete piece of evidence (the ribosome’s RNA active site, ribozymes, nucleotide cofactors or riboswitches)',
            'Names a concrete problem (no efficient self-replicator, fidelity, chemical instability, or prebiotic synthesis)',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Woodson (2010), "Compact intermediates in RNA folding", Annual Review of Biophysics 39:61-77',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6341483',
      detail: 'Hairpins with short loops close in ≈ 10-100 µs; adding a base pair ≈ 1 µs; tertiary search ≈ 10 ms for tRNA, 1-1000 s for large RNAs; nearest-neighbour stacking ≈ −1 to −3.6 kcal/mol; physiological Mg²⁺ ≈ 1-2 mM.',
    },
    {
      title: 'Woodson (2011), "Pathways of RNA folding and ribosome assembly from time-resolved footprinting", Accounts of Chemical Research 44:1312-1319',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4361232',
      detail: 'At least 90% of Tetrahymena ribozyme molecules become trapped in misfolded intermediates in vitro; the rest fold at ≈ 1 s⁻¹ at 37 °C.',
    },
    {
      title: 'Wikipedia, "Ribozyme"',
      url: 'https://en.wikipedia.org/wiki/Ribozyme',
      detail: 'Kruger et al. 1982 (Cech lab) self-splicing Tetrahymena intron; Altman RNase P RNA; 1989 Nobel Prize in Chemistry; natural ribozyme classes; polymerase ribozymes from 6 nt (1996) to tC19Z (95 nt, 0.0083 errors per nt) and tC9Y (206 nt in eutectic ice).',
    },
    {
      title: 'Wikipedia, "Hammerhead ribozyme"',
      url: 'https://en.wikipedia.org/wiki/Hammerhead_ribozyme',
      detail: 'Core of ≈ 13-15 conserved nucleotides; minimal hammerhead ≈ 1 cleavage per minute (0.1-10 min⁻¹); ≈ 10⁴-fold rate enhancement; found in viroids and many genomes including human.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many reactions do enzymes carry out each second?"',
      url: 'https://book.bionumbers.org/how-many-reactions-do-enzymes-carry-out-each-second/',
      detail: 'Median kcat ≈ 10 s⁻¹ (BNID 111411).',
    },
    {
      title: 'Ban, Nissen, Hansen, Moore & Steitz (2000), "The complete atomic structure of the large ribosomal subunit at 2.4 Å resolution", Science 289:905-920',
      url: 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:10937989%20AND%20SRC:MED&resultType=core&format=json',
      detail: 'Proteins abundant over the subunit surface except at the active site where peptide bonds form.',
    },
    {
      title: 'Wikipedia, "RNA world"',
      url: 'https://en.wikipedia.org/wiki/RNA_world',
      detail:
        'No amino acid residue within 18 Å of the peptidyl transferase site; Rich 1962, Woese 1967, Crick and Orgel 1968, Gilbert coined the term 1986; White 1976 cofactors as relics; cytosine half-life 19 days at 100 °C; Powner, Gerland & Sutherland 2009; 2′-OH instability.',
    },
    {
      title: 'Nobel Prize in Chemistry 2009',
      url: 'https://www.nobelprize.org/prizes/chemistry/2009/summary/',
      detail: 'Ramakrishnan, Steitz and Yonath, "for studies of the structure and function of the ribosome".',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the molecular machines of the central dogma?"',
      url: 'https://book.bionumbers.org/how-big-are-the-molecular-machines-of-the-central-dogma/',
      detail: 'Ribosome RNA ≈ two-thirds of mass.',
    },
    {
      title: 'Salvail & Breaker (2023), "Riboswitches", Current Biology',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11207198',
      detail: 'More than 55 experimentally validated classes; first validations 2002; ligands mostly ions and nucleotide-derived metabolites and cofactors (TPP, AdoCbl); TPP riboswitches in fungi and plants act via splicing; regulate transcription termination or ribosome binding site access.',
    },
    {
      title: 'Wikipedia, "Riboswitch"',
      url: 'https://en.wikipedia.org/wiki/Riboswitch',
      detail: 'Aptamer plus expression platform; pyrithiamine pyrophosphate binds the TPP riboswitch and kills bacteria.',
    },
    {
      title: 'Wikipedia, "Non-coding RNA"',
      url: 'https://en.wikipedia.org/wiki/Non-coding_RNA',
      detail: 'Classes (tRNA, rRNA, snRNA, snoRNA, miRNA, lncRNA such as Xist); spliceosome snRNAs U1, U2, U4, U5, U6; no consensus on how many ncRNAs are functional.',
    },
    {
      title: 'Wikipedia, "Human genome"',
      url: 'https://en.wikipedia.org/wiki/Human_genome',
      detail: 'About 2300 microRNA genes (as of 2018).',
    },
    {
      title: 'Wikipedia, "Transfer RNA"',
      url: 'https://en.wikipedia.org/wiki/Transfer_RNA',
      detail: '497 human nuclear tRNA genes; L-shaped tertiary structure.',
    },
    {
      title: 'Gianni et al. (2026), "A small polymerase ribozyme that can synthesize itself and its complementary strand", Science 391:1022-1028',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7618777',
      detail: 'QT45: 45 nt; triplet substrates in eutectic ice (≈ −7 °C); complementary (−) strand from a random triplet pool at 94.1% per-nucleotide fidelity, 10.9% perfect full-length; also a copy of itself (+ strand, 43.4% perfect with defined substrates and one hexamer); ≈ 0.2% yield over 72 days. Published 12 February 2026.',
    },
  ],
  media: ['wehi-ribosome'],
}
