import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Codons per amino acid in the standard genetic code (61 sense codons in all). */
const CODONS: Record<string, number> = {
  Leu: 6, Ser: 6, Arg: 6,
  Val: 4, Pro: 4, Thr: 4, Ala: 4, Gly: 4,
  Ile: 3,
  Phe: 2, Tyr: 2, His: 2, Gln: 2, Asn: 2, Lys: 2, Asp: 2, Glu: 2, Cys: 2,
  Met: 1, Trp: 1,
}

/** Elongation rates (Cell Biology by the Numbers, "What is faster, transcription or translation?"), aa/s. */
const RIBOSOME_RATES = [
  { cell: 'a fast-growing *E. coli* cell', rate: 20 },
  { cell: 'a budding yeast cell', rate: 5 },
  { cell: 'a mouse embryonic stem cell', rate: 6 },
]

/** High-energy phosphate bonds spent per amino acid added (BNID 101442). */
const PHOSPHATES_PER_AA = 4

export const translation: Topic = {
  id: 'l1-translation',
  level: 1,
  unit: 'nucleic-acids',
  title: 'Translation: the ribosome and the code',
  summary:
    'Ribosomes read three-letter codons at about 20 amino acids a second in bacteria, spend four high-energy phosphates per residue, and err about once in a thousand to ten thousand.',
  prereqs: ['l1-transcription', 'l1-amino-acids'],
  minutes: 20,
  why: `A message written in four nucleotides has to become a chain of twenty kinds of amino acid. The cell does this
with a fixed dictionary, a set of adaptor molecules, and the ribosome, a machine so central that a fast-growing bacterium
puts over a third of its dry mass into it. Its speed, cost and error rate set how fast a cell can grow, and Level 8 hijacks it to
make proteins from injected mRNA, as mRNA vaccines do.`,
  body: [
    {
      kind: 'text',
      md: `Every protein in your body was built by a **ribosome**, a machine of RNA and protein, reading a messenger RNA
(mRNA) three letters at a time and linking amino acids in the order it spells. Watch one at work first; the rest of
the topic explains each part of the clip.`,
    },
    {
      kind: 'media',
      id: 'wehi-ribosome',
      caption: 'An animation, not footage. Notice the thread of messenger RNA running through the ribosome, the transfer RNAs bringing in amino acids, and the protein chain growing. Real ribosomes are far more crowded and jostled than any animation shows.',
    },
    {
      kind: 'text',
      md: `**Why triplets.** Four letters read one at a time give 4 words; read in pairs, $4^2 = 16$, still short of the
twenty amino acids. Triplets give $4^3 = 64$, more than enough. Each triplet is a **codon**: 61 of them, the **sense codons**, specify
amino acids and three (UAA, UAG, UGA) mean *stop*. AUG, which codes for methionine, is the usual *start*.

The surplus means most amino acids have several codons, which is called **degeneracy**. Methionine and tryptophan have
one codon each; leucine, serine and arginine have six. The redundancy is concentrated in the third letter, where many
changes leave the amino acid the same. The code was first cracked in 1961, when Nirenberg and Matthaei found that a
synthetic RNA of pure U made a chain of pure phenylalanine.`,
    },
    {
      kind: 'text',
      md: `The code is nearly universal, which is strong evidence that all life shares one ancestor. It is not completely
fixed: human mitochondria read a few codons differently (found in 1979), and some yeasts read CUG as serine instead of
leucine.

| Feature | Number |
|---|---|
| Codons | 64 |
| Sense codons | 61 |
| Stop codons | 3 |
| Amino acids | 20 (plus two rare extras, selenocysteine and pyrrolysine, in some organisms) |
| Amino acids with a single codon | 2 (Met, Trp) |
| Amino acids with six codons | 3 (Leu, Ser, Arg) |`,
    },
    {
      kind: 'text',
      md: `**The adaptors.** Nothing about the shape of a codon resembles its amino acid, so the link has to be made by a
molecule that recognises both. That molecule is **transfer RNA (tRNA)**: 76-90 nucleotides that fold into an L shape with
a three-base **anticodon** at one end and the amino acid attached at the other. Because the third codon position can pair
loosely ("wobble"), 31 kinds of tRNA would be enough to read all 61 sense codons; the human genome has 497 tRNA genes and
*E. coli* 86.

**Charging** each tRNA (attaching the right amino acid to it) is the job of the **aminoacyl-tRNA synthetases**, one for each of the
twenty amino acids. A synthetase first activates the amino acid with ATP, releasing pyrophosphate, then transfers it onto
the tRNA's end. Some synthetases also edit out wrongly charged tRNAs carrying a similar amino acid.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The genetic code is enforced by the **synthetases**, not by the ribosome. The ribosome checks only that anticodon
pairs with codon. Load a tRNA with the wrong amino acid and the ribosome will build it into the protein without
complaint.`,
    },
    {
      kind: 'text',
      md: `**The ribosome.** A bacterial ribosome weighs about 2.5 MDa and a mammalian one about 4.2 MDa; both are 20-30 nm
across. It has two **subunits**, a large and a small half, built in bacteria from three RNA chains and 56 proteins (four RNAs and 78-79 proteins in
eukaryotes). RNA
is about two-thirds of its mass: the *E. coli* ribosome has about 4600 nucleotides of RNA and 7500 amino acids of
protein.

Each elongation cycle adds one amino acid, helped by two **elongation factors** (helper proteins that come and go). A
charged tRNA is delivered to the ribosome by **EF-Tu**, which hydrolyses a GTP once the anticodon matches. The ribosome
joins the growing chain to the new amino acid, then **EF-G** hydrolyses a second GTP to move the message along by one
codon (**translocation**).`,
    },
    {
      kind: 'text',
      md: `**Speed and cost.**

| Cell | Elongation rate |
|---|---|
| *E. coli*, fast growth | about 20 aa/s (falling toward 10 aa/s in slow growth) |
| Budding yeast (30 °C) | 3-10 aa/s |
| Mouse embryonic stem cells (lab-grown cells from an early embryo, able to become any cell type) | about 6 aa/s |

A typical bacterial protein of 300 amino acids takes about 15 seconds. Each residue costs **four high-energy phosphate
bonds**: two to charge the tRNA (ATP is cut to AMP, spending two bonds), one GTP at EF-Tu and one at EF-G. Making the
roughly three million proteins of an *E. coli* cell, at about 300 residues each, therefore costs about
$3 \\times 10^6 \\times 300 \\times 4 \\approx 4 \\times 10^9$ phosphate bonds. Level 3 sets this against the rest of the
cell's energy budget.`,
    },
    {
      kind: 'text',
      md: `**Errors.** Translation is the sloppiest step of the **central dogma**, the flow of information from DNA to
RNA to protein: about one wrong amino acid per $10^3$ to
$10^4$ residues. If each residue is wrong with probability $\\varepsilon$, the chance that a chain of $L$ residues is
perfect is

$$P_{\\text{perfect}} = (1 - \\varepsilon)^L \\approx e^{-\\varepsilon L}$$

At about 1 error per 3000 residues, one 300-residue protein in ten carries a mistake. A protein of 3000 residues would be
perfect only about a third of the time. Most single substitutions are harmless, but this sets a practical ceiling on how
long proteins can be made reliably.`,
    },
    {
      kind: 'text',
      md: `**How many ribosomes.** A cell's growth rate is tied to its ribosome count. *E. coli* has about 6800 ribosomes
when it divides every 100 minutes and about 72,000 when it divides every 24 minutes, when ribosomes make up over a third of
its dry mass and about 85% of its RNA. A HeLa cell holds roughly ten million ribosomes and builds new ones at about
3750 per minute.

One ribosome contains 7500 amino acids of protein. At 20 aa/s a ribosome needs about 6 minutes to make that much protein,
so even a cell that did nothing but make ribosomes could not double its ribosomes much faster than that.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Ribosome speed: **about 20 aa/s** in fast-growing bacteria, **3-10 aa/s** in eukaryotic cells. Cost: **4 high-energy
phosphates per amino acid**. Error rate: **about $10^{-3}$-$10^{-4}$ per residue**. Ribosomes: **6800-72,000** per
*E. coli* (slow to fast growth), **about $10^7$** per HeLa cell.`,
    },
  ],
  worked: {
    problem: `A fast-growing *E. coli* cell makes a protein of 400 amino acids. How long does one ribosome take, how many
high-energy phosphate bonds does it spend, and what fraction of the finished proteins are free of errors if the error
rate is $5 \\times 10^{-4}$ per residue?`,
    steps: [
      'Time: $400 / 20 = 20$ s at about 20 aa/s.',
      'Energy: $4 \\times 400 = 1600$ high-energy phosphate bonds (two for charging each tRNA, two GTPs on the ribosome).',
      'Error-free fraction: $e^{-\\varepsilon L} = e^{-5 \\times 10^{-4} \\times 400} = e^{-0.2} \\approx 0.82$.',
    ],
    answer: `About 20 seconds and 1600 phosphate bonds, and about 82% of the copies are perfect. Nearly one in five carries at
least one wrong amino acid, which cells tolerate because most substitutions do not destroy function and every protein is
eventually replaced.`,
  },
  problems: [
    {
      id: 'protein-time',
      make(rng) {
        const cell = rng.pick(RIBOSOME_RATES)
        const length = rng.pick([150, 300, 450, 1000, 2500])
        const seconds = length / cell.rate
        return {
          kind: 'numeric',
          prompt: `In ${cell.cell}, ribosomes add about ${cell.rate} amino acids per second. How many seconds does one ribosome need
to make a protein of ${length} amino acids?`,
          answer: seconds,
          unit: 's',
          solution: `${length} ÷ ${cell.rate} ≈ ${num(seconds)} s.`,
        }
      },
    },
    {
      id: 'error-free',
      make(rng) {
        const epsilon = rng.pick([1e-4, 3e-4, 1e-3, 2e-3])
        const length = rng.pick([100, 300, 500, 1000, 3000])
        const percent = 100 * Math.pow(1 - epsilon, length)
        return {
          kind: 'numeric',
          prompt: `Each amino acid is misincorporated (built in wrongly) with probability ${num(epsilon)}, independently. What percentage of
${length}-residue proteins come out with no errors at all?`,
          answer: percent,
          unit: '%',
          solution: `$(1 - \\varepsilon)^L \\approx e^{-\\varepsilon L} = e^{-${fmt(epsilon * length)}} \\approx$ ${num(percent / 100)},
or ${num(percent)}%.`,
          hint: 'Every residue must be right; multiply the probabilities.',
        }
      },
    },
    {
      id: 'proteome-cost',
      make(rng) {
        const proteins = rng.pick([1e6, 3e6, 1e8, 1e10])
        const length = rng.pick([300, 400])
        const bonds = proteins * length * PHOSPHATES_PER_AA
        return {
          kind: 'numeric',
          prompt: `A cell contains ${num(proteins)} protein molecules of ${length} amino acids each, on average. Translation costs
${PHOSPHATES_PER_AA} high-energy phosphate bonds per amino acid. How many such bonds did it spend making them?`,
          answer: bonds,
          unit: 'bonds',
          solution: `${num(proteins)} × ${length} × ${PHOSPHATES_PER_AA} = ${num(bonds)} phosphate bonds.`,
        }
      },
    },
    {
      id: 'encodings',
      make(rng) {
        const names = Object.keys(CODONS)
        const peptide = Array.from({ length: rng.pick([3, 4, 5]) }, () => rng.pick(names))
        const count = peptide.reduce((product, aa) => product * CODONS[aa], 1)
        const listing = peptide.map((aa) => `${aa} (${CODONS[aa]})`).join(', ')
        return {
          kind: 'numeric',
          prompt: `How many different mRNA sequences could encode the peptide (short chain) ${peptide.join('-')}, not counting the stop codon?
The number of codons for each amino acid in the standard code is in brackets: ${listing}.`,
          answer: count,
          unit: 'sequences',
          tolerance: 0.001,
          solution: `Each position is chosen independently, so multiply: ${peptide.map((aa) => CODONS[aa]).join(' × ')} = ${fmt(count, 6)}.`,
        }
      },
    },
    {
      id: 'ribosome-throughput',
      make(rng) {
        const ribosomes = rng.pick([7e3, 2e4, 7.2e4])
        const rate = rng.pick([10, 15, 20])
        const length = rng.pick([300, 400])
        const perMinute = (ribosomes * rate * 60) / length
        return {
          kind: 'numeric',
          prompt: `A bacterium has ${fmt(ribosomes)} ribosomes, all translating at ${rate} amino acids per second. How many proteins of
${length} amino acids can it finish per minute?`,
          answer: perMinute,
          unit: 'proteins/min',
          solution: `Amino acids per minute: ${fmt(ribosomes)} × ${rate} × 60 = ${num(ribosomes * rate * 60)}. Divide by ${length}:
${num(perMinute)} proteins per minute.`,
        }
      },
    },
    {
      id: 'why-triplets',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why must the genetic code use codons of at least three nucleotides?',
          options: [
            'Pairs of four bases give only 16 combinations, fewer than the 20 amino acids; triplets give 64.',
            'A ribosome is exactly three nucleotides wide, so it can only read three at a time.',
            'Three nucleotides are needed to form a stable double helix with the anticodon.',
            'Each amino acid contains three chemical groups, each matched by one base.',
          ],
          correct: 0,
          solution: '$4^2 = 16 < 20$ but $4^3 = 64 \\ge 20$. The 44 extra codons give degeneracy and three stop signals.',
        }
      },
    },
    {
      id: 'mischarged',
      make() {
        return {
          kind: 'choice',
          prompt: 'A tRNA whose anticodon reads a cysteine codon is chemically loaded with alanine instead of cysteine. What happens when it reaches a ribosome translating a cysteine codon?',
          options: [
            'The ribosome inserts alanine, because it checks only the codon-anticodon match and not the amino acid.',
            'The ribosome rejects the tRNA, because it checks that the amino acid fits the codon.',
            'The ribosome stalls permanently at that codon until the message is degraded.',
            'The alanine is converted to cysteine on the ribosome before the bond forms.',
          ],
          correct: 0,
          solution: 'The dictionary lives in the aminoacyl-tRNA synthetases. Once a tRNA is charged, the ribosome trusts it.',
        }
      },
    },
    {
      id: 'phosphate-accounting',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which accounting gives the four high-energy phosphate bonds spent per amino acid in translation?',
          options: [
            'Two when the synthetase activates the amino acid (ATP to AMP), one GTP at EF-Tu delivery, one GTP at EF-G translocation.',
            'One ATP each for charging, delivery, peptide-bond formation and release from the ribosome.',
            'Four ATP for the ribosome to form each peptide bond, with tRNA charging free.',
            'Two GTP for the peptide bond itself and two ATP for unwinding the mRNA.',
          ],
          correct: 0,
          solution: 'Charging cuts ATP to AMP plus pyrophosphate (two bonds); EF-Tu and EF-G each hydrolyse one GTP. The peptide bond itself is paid for by the energy stored in the charged tRNA.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Genetic code"',
      url: 'https://en.wikipedia.org/wiki/Genetic_code',
      detail: '64 codons, stop codons UAA/UAG/UGA, AUG start; Met and Trp one codon, Leu and Ser six; Nirenberg & Matthaei 1961 poly-U → Phe; variant codes (human mitochondria 1979, CUG → Ser in some yeasts); codon table.',
    },
    {
      title: 'Wikipedia, "Transfer RNA"',
      url: 'https://en.wikipedia.org/wiki/Transfer_RNA',
      detail: '76-90 nt; L-shaped fold; 31 tRNAs suffice for 61 codons with wobble; 497 human nuclear tRNA genes.',
    },
    {
      title: 'Wikipedia, "Escherichia coli"',
      url: 'https://en.wikipedia.org/wiki/Escherichia_coli',
      detail: '86 tRNA genes; 4288 protein-coding genes.',
    },
    {
      title: 'Wikipedia, "Aminoacyl tRNA synthetase"',
      url: 'https://en.wikipedia.org/wiki/Aminoacyl_tRNA_synthetase',
      detail: 'Two-step reaction via aminoacyl-adenylate with release of pyrophosphate; one synthetase per amino acid; editing of mischarged tRNAs.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the molecular machines of the central dogma?"',
      url: 'https://book.bionumbers.org/how-big-are-the-molecular-machines-of-the-central-dogma/',
      detail: 'Ribosome ≈ 2.5 MDa (bacteria), 4.2 MDa (mammals); 20-30 nm; 56 proteins in bacteria, 78-79 in eukaryotes; E. coli ≈ 7500 aa and ≈ 4600 nt; RNA ≈ 2/3 of mass.',
    },
    {
      title: 'Wikipedia, "Non-coding RNA"',
      url: 'https://en.wikipedia.org/wiki/Non-coding_RNA',
      detail: 'Ribosome more than 60% rRNA, built from 3 ncRNAs in prokaryotes and 4 in eukaryotes.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is faster, transcription or translation?"',
      url: 'https://book.bionumbers.org/what-is-faster-transcription-or-translation/',
      detail: 'E. coli ≈ 20 aa/s; budding yeast 3-10 aa/s (30 °C); mouse ES cells ≈ 6 aa/s.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many ribosomes are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-ribosomes-are-in-a-cell/',
      detail: 'E. coli ≈ 72,000 ribosomes at 24-min doubling, > 1/3 of dry mass; ≈ 85% of RNA in ribosomes; ≈ 20 aa/s at fast growth falling toward ≈ 10 aa/s at slow growth.',
    },
    {
      title: 'BioNumbers BNID 101441: ribosomes per E. coli cell',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101441',
      detail: '6800 (≈ 100-min doubling) to 72,000 (≈ 24-min doubling) (Bremer & Dennis 1996).',
    },
    {
      title: 'BioNumbers BNID 107347: number of ribosomes in HeLa cells',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=107347',
      detail: '9.5 × 10⁶ ribosomes per cell (Wolf & Schlessinger 1977).',
    },
    {
      title: 'BioNumbers BNID 103187: rate of ribosome synthesis in HeLa cells',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=103187',
      detail: '7500 subunits/min = 3750 ribosomes/min (Lewis & Tollervey 2000).',
    },
    {
      title: 'BioNumbers BNID 101442: phosphate bonds used per amino acid in translation',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101442',
      detail: '4 ~P: two for amino acid activation (ATP → AMP), one GTP at EF-Tu, one GTP at EF-G.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the error rate in transcription and translation?"',
      url: 'https://book.bionumbers.org/what-is-the-error-rate-in-transcription-and-translation/',
      detail: 'Translation ≈ 10⁻⁴-10⁻³ per codon; for a 300-aa protein about one error per 10 proteins.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many proteins are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-proteins-are-in-a-cell/',
      detail: 'E. coli ≈ 3 × 10⁶ proteins per µm³; median length ≈ 300 aa in bacteria.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell', detail: 'Ch. 6, From RNA to Protein' },
  ],
}
