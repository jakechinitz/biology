import { AVOGADRO } from '../constants'
import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Average mass of one base pair of double-stranded DNA without counter-ions, in daltons (NEB, Nucleic Acid Data: 617.96 g/mol). */
const BP_DA = 618
/** One dalton in grams: 1 g/mol divided by Avogadro's number. */
const DALTON_G = 1 / AVOGADRO

/** A whole number with thousands separators, for counts that must be shown exactly. */
function exact(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

/** Mass in grams of `copies` double-stranded molecules of `bp` base pairs. */
function dnaMassGrams(copies: number, bp: number): number {
  return copies * bp * BP_DA * DALTON_G
}

export const pcrCloning: Topic = {
  id: 'l8-pcr-cloning',
  level: 8,
  unit: 'reading',
  title: 'PCR and cloning',
  summary:
    'Two short primers and a heat-proof polymerase double a chosen stretch of DNA every cycle, so 30 cycles turn one molecule into a billion; restriction enzymes and plasmids put a chosen gene into a bacterium that will make its protein.',
  prereqs: ['l1-dna-replication', 'l1-enzymes'],
  minutes: 20,
  why: `A tiny trace of DNA can become easy to detect. But what exactly does a large pile of identical copies tell
you about the original sample? The distinction will matter again when the course counts messages in single
cells.`,
  body: [
    {
      kind: 'text',
      md: `A single hair left at a crime scene holds, in the few cells at its root, a few picograms of DNA (a
picogram is $10^{-12}$ g): one human cell carries two copies of a 3.1-billion-base-pair genome, which at the 618
daltons per base pair used below weighs about 6 pg. So the sample holds only a couple of copies of any one gene. No
chemical test can read two molecules, and that is why the first thing a laboratory does with almost any sample is
make more of exactly the part it cares about.

The **polymerase chain reaction** (PCR) does that in a plastic tube. Kary Mullis thought of it at Cetus Corporation in
1983, and shared the 1993 Nobel Prize in Chemistry for it with Michael Smith. The reaction contains:

- the **template**: the sample DNA, however little;
- two **primers**: short single strands of DNA, made to order, that match the two ends of the stretch you want;
- the four nucleotide triphosphates (dATP, dCTP, dGTP, dTTP), the building blocks;
- a **DNA polymerase**, the enzyme from the replication topic that extends a primer by copying a template;
- salts, including the magnesium the polymerase needs.`,
    },
    {
      kind: 'media',
      id: 'wehi-dna-replication-2010',
      caption:
        'An animation, not footage, of the cell copying DNA. PCR is this chemistry stripped down: a polymerase extending a primer along a template strand. In the tube there is no helicase, because heat does the unzipping, and no ligase, because nothing has to be joined up afterwards.',
    },
    {
      kind: 'text',
      md: `The tube then goes through the same three temperatures, 20 to 40 times over.

| Step | Temperature | Time | What happens |
|---|---|---|---|
| **Denature** | 94-98 °C | 20-30 s | The two strands of every double helix come apart. Hydrogen bonds and stacking cannot hold at that temperature |
| **Anneal** | 50-65 °C | 20-40 s | The primers find their matching sequences and pair with them. The temperature is set a few degrees below the primers' melting point, so a primer sticks where it matches well and not where it matches poorly |
| **Extend** | about 72 °C | seconds to minutes | The polymerase extends each primer along its template, at roughly 1000 bases per minute |

The temperatures are what makes this work in a tube rather than in a cell. Heat replaces the helicase. But heat also
destroys most enzymes, which is why early attempts needed fresh polymerase every cycle. The fix was to borrow the
enzyme from an organism that lives hot: **Taq polymerase**, from *Thermus aquaticus*, a bacterium of hot springs that
grows at 50-80 °C. Taq survives the 95 °C step, so you add it once and walk away.`,
    },
    {
      kind: 'text',
      md: `**Why only the chosen stretch grows.** Each primer is extended in the 5′ → 3′ direction, which for the two
primers means *towards each other*. A strand made in cycle 1 runs from one primer off into the distance; but in cycle 2
it serves as a template whose copy stops where the other primer sat. From cycle 3 on, the tube is dominated by
molecules that begin at one primer and end at the other.

Everything else in the sample, the other 3 billion base pairs of a human genome included, is copied at most once per
cycle, which is to say linearly. The target is copied twice as often each cycle. After 30 cycles linear growth has
given 30 copies and exponential growth has given a billion, and the difference is the entire method.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Every cycle doubles the number of target molecules:

$$N = N_0 \\, 2^{n}$$

for $n$ cycles. Doubling is the whole reason PCR works from almost nothing: $2^{10} \\approx 10^3$, so ten cycles is a
factor of a thousand, twenty cycles a million, thirty cycles $2^{30} \\approx 1.07 \\times 10^{9}$.`,
    },
    {
      kind: 'text',
      md: `Put a mass on that. A base pair of double-stranded DNA weighs about 618 daltons (a **dalton** is roughly the
mass of one hydrogen atom). A 1000-base-pair target is therefore $6.18 \\times 10^{5}$ Da, or
${num(dnaMassGrams(1, 1000))} g per molecule. Multiply by $2^{30}$ copies and one starting molecule has become about
**1.1 nanograms** (a nanogram is $10^{-9}$ g), which is enough to see as a visible band on a gel, the slab of jelly
through which DNA is pulled by an electric field to sort it by length, or to load into a sequencer.

Real reactions do not quite double. Write the per-cycle multiplier as $1 + E$, where the **efficiency** $E$ is 1 for
perfect doubling. A well-designed reaction runs at $E \\approx 0.9$, and $1.9^{30} = 2.3 \\times 10^{8}$, nearly five times
fewer copies than ideal doubling. Reactions also **plateau**: once the product reaches tens of nanograms per microlitre
the primers and nucleotides run short, and the curve flattens. Exponential growth is a phase, not a permanent state.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Exponential amplification is also exponentially unforgiving. A single stray molecule of yesterday's product
floating into today's tube is amplified exactly as faithfully as the sample, so it appears as a real result. This is why
PCR laboratories keep pre- and post-amplification work in separate rooms, and why the first question about any
surprising PCR positive is whether it is contamination.`,
    },
    {
      kind: 'check',
      prompt: `A final sample contains many copies of one DNA fragment. Is that strong evidence that many independent
original molecules carried it?`,
      explanation: `Copies share ancestry. A large family of identical copies could descend from one original. The number of
observations can grow without a corresponding gain in independent evidence.`,
    },
    {
      kind: 'text',
      md: `**Measuring with the exponent: qPCR.** If you add a dye that gives off light under a lamp only when it is
bound to double-stranded DNA, you can watch the product accumulate cycle by cycle. This is **quantitative** or **real-time PCR**
(qPCR). The number reported is the cycle at which the light from the dye crosses a chosen threshold, written $C_t$
and called the threshold cycle.

Because the amount doubles each cycle, a sample with twice as much starting material crosses the threshold one cycle
earlier. So the arithmetic runs backwards through the exponent:

$$\\frac{N_0^{A}}{N_0^{B}} = 2^{\\,C_t^{B} - C_t^{A}}$$

A difference of 1 cycle is a factor of 2; a difference of $\\log_2 10 = 3.32$ cycles is a factor of 10. Reading
concentrations off an exponent is remarkably sensitive and correspondingly brutal: a reaction whose efficiency is 0.9
rather than 1.0 will misstate a tenfold difference unless the efficiency is measured and corrected for. To measure RNA
instead of DNA, an enzyme called **reverse transcriptase** (from retroviruses, which copy their RNA genomes into DNA)
first copies the RNA into DNA; that is RT-qPCR, and it is how the first COVID tests worked.`,
    },
    {
      kind: 'text',
      md: `**Cloning: putting a gene somewhere it will be read.** PCR makes copies of DNA in a tube. Often you want a
living cell to hold the sequence, copy it as it grows, and make the protein it specifies. That is **molecular cloning**,
and it predates PCR: Cohen, Boyer and colleagues built the first functional recombinant bacterial plasmids in 1973.

Three tools do the work.

**Restriction enzymes** are bacterial enzymes that cut DNA at a specific short sequence. *Eco*RI, from *E. coli* strain
RY13, cuts the six-letter sequence GAATTC between the G and the A on both strands. The sequence is a palindrome
(its complement, read 5′ → 3′, is also GAATTC), and because the two cuts are offset, each end is left with a
single-stranded four-letter overhang, AATT. Any two ends cut by *Eco*RI therefore have complementary overhangs and
will pair: **sticky ends**.

**DNA ligase**, the enzyme that sealed nicks at the replication fork, seals the joins.

**A plasmid** is a small circular DNA molecule that bacteria carry alongside their chromosome and copy independently.
A cloning plasmid is engineered to carry an **origin of replication** (so the cell copies it), a **selectable marker**
(usually a gene for resistance to an antibiotic such as ampicillin) and a site where the restriction enzyme cuts so
your insert can go in.`,
    },
    {
      kind: 'text',
      md: `The procedure follows from the tools. Cut the plasmid and the insert with the same enzyme, mix them, add
ligase, and push the result into *E. coli* (**transformation**, which is inefficient: only a small fraction of cells
take up any DNA). Then spread the cells on agar, a nutrient jelly bacteria grow on, containing ampicillin. Cells with no plasmid die. Each surviving colony
grew from one cell, so it is a **clone**: millions of bacteria all carrying the same molecule. Pick a colony, grow it
overnight, and you have milligrams of your sequence.

How often does a six-letter site occur? In DNA with equal base frequencies, a given six-letter sequence appears once in
$4^6 = 4096$ base pairs, so a 3.1-billion-base-pair human genome holds roughly 760,000 *Eco*RI sites. That is the
limitation of restriction cloning: the enzyme cuts wherever its sequence happens to be, and you cannot choose where.
Modern work mostly uses PCR to make an insert with whatever ends it needs, or chemically synthesised DNA. The
programmable cutting in the CRISPR topic is the eventual answer to the same complaint, applied to a genome inside a
living cell rather than a plasmid in a tube.`,
    },
    {
      kind: 'text',
      md: `**What cloning was first used for.** Insulin, the hormone that lets cells take up glucose, had been purified
from pig and cow pancreases since the 1920s. In 1978 Genentech assembled the human insulin gene and had *E. coli* make
the protein; Eli Lilly licensed it, and the recombinant product was approved in 1982 and sold as Humulin. It was the
first medicine made by a genetically engineered organism, and the template for the whole business of recombinant
proteins: antibodies, clotting factors, growth hormone, enzymes.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**PCR:** $N = N_0 2^n$; 30 cycles $\\approx 10^9$-fold; 1 molecule of a 1 kb target $\\to$ about 1 ng.
**qPCR:** 1 cycle of $C_t$ = twofold; 3.32 cycles = tenfold. **Restriction sites:** a six-letter site every
$4^6 = 4096$ bp on average. **Taq:** from a bacterium that grows at 50-80 °C, so it survives the 95 °C step.`,
    },
  ],
  worked: {
    problem: `A forensic sample holds 6 pg of human DNA, about one cell's worth, so roughly 2 copies of the target
region, which is 500 bp long. You run 28 cycles at an efficiency of $E = 0.85$. How many copies of the target are
there at the end, and what do they weigh?`,
    steps: [
      'Per-cycle multiplier is $1 + E = 1.85$, so after 28 cycles the fold-amplification is $1.85^{28}$.',
      `$\\ln(1.85) = 0.615$, so $1.85^{28} = e^{28 \\times 0.615} = e^{17.2} \\approx ${fmt(1.85 ** 28, 3)}$.`,
      `Copies: $2 \\times ${fmt(1.85 ** 28, 3)} \\approx ${fmt(2 * 1.85 ** 28, 3)}$.`,
      `Mass: each 500 bp molecule is $500 \\times 618 = 3.09 \\times 10^{5}$ Da, and one dalton is ${num(DALTON_G)} g, so one molecule weighs ${num(dnaMassGrams(1, 500))} g.`,
      `Total: ${num(2 * 1.85 ** 28, 3)} $\\times$ ${num(dnaMassGrams(1, 500))} g $\\approx$ ${num(dnaMassGrams(2 * 1.85 ** 28, 500))} g, about ${fmt(dnaMassGrams(2 * 1.85 ** 28, 500) * 1e9, 2)} ng.`,
    ],
    answer: `About $6 \\times 10^{7}$ copies, weighing roughly 0.03 ng. That is enough to work with, and it is why a
few cells are enough; a real forensic protocol would run a few more cycles, because most downstream methods want
around a nanogram and a visible band on a gel needs more still.`,
  },
  problems: [
    {
      id: 'copies-after-cycles',
      make(rng) {
        const start = rng.pick([1, 2, 10, 100, 1000])
        const cycles = rng.pick([15, 20, 25, 30, 35])
        const answer = start * 2 ** cycles
        return {
          kind: 'numeric',
          prompt: `A PCR starts with ${start} ${start === 1 ? 'molecule' : 'molecules'} of the target and runs ${cycles} cycles.
Assuming perfect doubling every cycle, how many copies of the target are there at the end?`,
          answer,
          unit: 'copies',
          solution: `$N = N_0 2^n = ${start} \\times 2^{${cycles}} = ${start} \\times ${exact(2 ** cycles)} =$ ${num(answer)}.`,
          hint: 'Each cycle multiplies the number by two.',
        }
      },
    },
    {
      id: 'cycles-needed',
      make(rng) {
        const start = rng.pick([1, 5, 20, 50])
        const target = rng.pick([1e9, 1e10, 1e11, 1e12])
        const exactCycles = Math.log2(target / start)
        const answer = Math.ceil(exactCycles)
        return {
          kind: 'numeric',
          prompt: `Starting from ${start} ${start === 1 ? 'copy' : 'copies'} of a target and assuming perfect doubling, how many
whole cycles of PCR are needed before the number of copies first exceeds ${num(target)}?`,
          answer,
          unit: 'cycles',
          tolerance: 0.01,
          solution: `Solve $N_0 2^n > N$: $n > \\log_2(${fmt(target)} / ${start}) = ${fmt(exactCycles)}$, so the first whole cycle
past that is ${answer}.`,
          hint: 'Invert $N = N_0 2^n$ with a base-2 logarithm, then round up.',
        }
      },
    },
    {
      id: 'efficiency-shortfall',
      make(rng) {
        const cycles = rng.pick([25, 30, 35, 40])
        const eff = rng.pick([0.7, 0.8, 0.85, 0.9])
        const real = (1 + eff) ** cycles
        const ideal = 2 ** cycles
        const answer = ideal / real
        return {
          kind: 'numeric',
          prompt: `A PCR runs ${cycles} cycles at an efficiency of $E = ${eff}$, so each cycle multiplies the target by
$1 + E = ${1 + eff}$ rather than 2. By what factor does this reaction fall short of ideal doubling over the whole run?`,
          answer,
          unit: 'fold',
          solution: `Ideal: $2^{${cycles}} =$ ${num(ideal)}. Real: $${1 + eff}^{${cycles}} =$ ${num(real)}. Ratio:
${num(ideal)} / ${num(real)} $\\approx$ ${num(answer)}.`,
          hint: 'Compute both powers and divide. A small per-cycle difference compounds.',
        }
      },
    },
    {
      id: 'qpcr-fold',
      make(rng) {
        const dct = rng.pick([1, 2, 3.32, 4, 5, 6.64, 8])
        const answer = 2 ** dct
        return {
          kind: 'numeric',
          prompt: `Two qPCR samples are run side by side. Sample A crosses the fluorescence threshold ${dct} cycles earlier than
sample B. Assuming the reaction doubles the product every cycle, how many times more starting template did sample A have?`,
          answer,
          unit: 'fold',
          solution: `Each cycle earlier is one extra doubling: fold difference $= 2^{\\Delta C_t} = 2^{${dct}} \\approx$ ${num(answer)}.`,
          hint: 'The sample that crosses earlier started with more.',
        }
      },
    },
    {
      id: 'restriction-sites',
      make(rng) {
        const site = rng.pick([
          { name: '*Eco*RI (GAATTC)', len: 6 },
          { name: '*Bam*HI (GGATCC)', len: 6 },
          { name: '*Hin*dIII (AAGCTT)', len: 6 },
          { name: '*Not*I (GCGGCCGC)', len: 8 },
          { name: '*Alu*I (AGCT)', len: 4 },
        ])
        const genome = rng.pick([
          { name: 'the 4.6 Mb *E. coli* genome', bp: 4.6e6 },
          { name: 'the 3.1 Gb human haploid genome', bp: 3.1e9 },
          { name: 'a 48.5 kb bacteriophage genome', bp: 48502 },
        ])
        const answer = genome.bp / 4 ** site.len
        return {
          kind: 'numeric',
          prompt: `${site.name} cuts a specific ${site.len}-letter sequence. Assuming the four bases occur equally often and
independently, how many times would you expect that sequence to appear in ${genome.name}?`,
          answer,
          unit: 'sites',
          solution: `The chance that any given position starts the right ${site.len}-letter word is $(1/4)^{${site.len}} = 1/${exact(4 ** site.len)}$.
Expected sites: ${num(genome.bp)} / ${exact(4 ** site.len)} $\\approx$ ${num(answer)}.`,
          hint: 'One chance per starting position, each with probability $4^{-k}$.',
        }
      },
    },
    {
      id: 'product-mass',
      make(rng) {
        const bp = rng.pick([200, 500, 1000, 2000, 5000])
        const cycles = rng.pick([25, 30, 32])
        const copies = 2 ** cycles
        const grams = dnaMassGrams(copies, bp)
        const answer = grams * 1e9
        return {
          kind: 'numeric',
          prompt: `One molecule of a ${bp} bp target is amplified through ${cycles} cycles of perfect doubling. Using 618 Da per
base pair and $6.02 \\times 10^{23}$ daltons per gram, what is the mass of product in nanograms?`,
          answer,
          unit: 'ng',
          tolerance: 0.06,
          solution: `Copies: $2^{${cycles}} =$ ${num(copies)}. Each molecule: $${bp} \\times 618 =$ ${num(bp * BP_DA)} Da, which is
${num(dnaMassGrams(1, bp))} g. Total ${num(grams)} g $=$ ${num(answer)} ng.`,
          hint: 'Copies times base pairs times 618 Da, then convert daltons to grams.',
        }
      },
    },
    {
      id: 'why-taq',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does PCR use a polymerase from a hot-spring bacterium rather than the one from *E. coli*?',
          options: [
            'Every cycle heats the tube to about 95 °C to separate the strands, and an ordinary polymerase would be destroyed, so it would have to be replaced each cycle.',
            'It copies DNA much more accurately than other polymerases, which matters because errors are amplified.',
            'It does not need a primer to start a new strand, so no primers have to be added.',
            'It works without magnesium, which would otherwise have to be removed before sequencing.',
          ],
          correct: 0,
          solution: `Heat does the job of the helicase in PCR, and Taq polymerase, from *Thermus aquaticus* (which grows at
50-80 °C), survives it. Taq is in fact *less* accurate than a proofreading polymerase; high-fidelity enzymes are used when
accuracy matters.`,
        }
      },
    },
    {
      id: 'only-the-target',
      make() {
        return {
          kind: 'choice',
          prompt:
            'A PCR on human genomic DNA amplifies a 600 bp region a billionfold while the rest of the genome barely changes in amount. Why?',
          options: [
            'Only molecules that begin at one primer and end at the other can be copied from both directions, so only they double every cycle; everything else is copied at most once per cycle.',
            'The polymerase recognises the target sequence and will not copy anything else.',
            'The denaturation step destroys genomic DNA but leaves the short target intact.',
            'The primers physically cut the target out of the genome before copying begins.',
          ],
          correct: 0,
          solution: `Doubling needs both primers. A strand extended from one primer runs off into the distance; its copy stops
where the other primer binds. From the third cycle on, molecules bounded by both primers dominate, growing as $2^n$ while the
rest of the genome grows as $n$.`,
        }
      },
    },
    {
      id: 'cloning-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of cloning a gene into a plasmid in order.',
          items: [
            'Cut the plasmid and the insert with the same restriction enzyme, leaving matching sticky ends',
            'Mix the two and add DNA ligase to seal the joins',
            'Transform the mixture into E. coli',
            'Spread the cells on agar containing the antibiotic the plasmid resists',
            'Pick a single colony and grow it overnight to get many copies of one molecule',
          ],
          solution:
            'Cut, join, get it into a cell, select for the cells that took it, then grow one of them up. Selection is what turns a very inefficient step (transformation) into a usable one.',
        }
      },
    },
    {
      id: 'contamination-explain',
      make() {
        return {
          kind: 'explain',
          prompt: `A laboratory reports that a patient sample is positive for a viral sequence by PCR, at a $C_t$ of 36 out of
40 cycles. The negative control (water instead of sample) is also faintly positive, at $C_t$ 39. Why is this a problem, and
what does the exponential nature of PCR imply about how few molecules can cause it?`,
          modelAnswer: `A positive negative-control means target molecules are present in the reagents, the pipettes or the air of
the room, so the patient's faint positive may be the same contamination rather than virus from the patient. Because the signal
grows as $2^n$, the number of starting molecules implied by a late $C_t$ is tiny: each cycle of $C_t$ is one doubling, so a
$C_t$ of 39 against a 36 is only about $2^3 = 8$ times less template, and both correspond to a handful of molecules. A single
stray molecule of a previous reaction's product, which is present at perhaps $10^{12}$ copies per microlitre, is amplified
exactly as faithfully as the sample. The practical consequences are separate rooms and equipment for setting up and for
handling product, and treating any result at a late $C_t$ with a contaminated control as uninterpretable rather than positive.`,
          rubric: [
            'Says a positive negative-control means the reagents or environment carry the target, so the sample result cannot be attributed to the patient',
            'Uses the doubling relation to argue that a late $C_t$ corresponds to very few starting molecules (one cycle = twofold)',
            'Notes that amplified product is present at enormous concentration, so one stray droplet or aerosol suffices',
            'Draws a practical conclusion: physical separation of pre- and post-PCR work, and not calling a result positive when the control is contaminated',
          ],
          solution: `The point of the question is that exponential amplification has no sense of proportion: it treats one
contaminating molecule exactly as it treats one real one.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Polymerase chain reaction"',
      url: 'https://en.wikipedia.org/wiki/Polymerase_chain_reaction',
      detail:
        'Denaturation 94-98 °C for 20-30 s; annealing 50-65 °C for 20-40 s, 3-5 °C below primer Tm; extension about 72 °C at roughly 1000 bases/min; 20-40 cycles; 30 cycles = 2^30 = 1,073,741,824 copies; Taq from Thermus aquaticus (grows at 50-80 °C), discovered 1976; Mullis invented PCR in 1983 at Cetus and shared the 1993 Nobel Prize in Chemistry with Michael Smith; amplicons usually 0.1-10 kb; qPCR with SYBR Green or TaqMan probes; RT-qPCR for RNA; one hair with its follicle suffices.',
    },
    {
      title: 'Wikipedia, "Molecular cloning"',
      url: 'https://en.wikipedia.org/wiki/Molecular_cloning',
      detail:
        'Restriction endonucleases cut at specific sequences; ligase joins fragments into recombinant DNA; vectors carry an origin of replication, unique restriction sites and a selectable marker (usually ampicillin resistance); transformation is a low-efficiency process; Cohen et al. 1973, "Construction of biologically functional bacterial plasmids in vitro".',
    },
    {
      title: 'Wikipedia, "EcoRI"',
      url: 'https://en.wikipedia.org/wiki/EcoRI',
      detail: 'Recognises G↓AATTC, palindromic, cuts after the G leaving a 5′ AATT overhang; from E. coli strain RY13.',
    },
    {
      title: 'Wikipedia, "Insulin (medication)"',
      url: 'https://en.wikipedia.org/wiki/Insulin_(medication)',
      detail:
        'Animal insulin from 1922-1923 (Banting, Best, Collip; Eli Lilly, Hoechst); Genentech produced biosynthetic human insulin in E. coli by recombinant DNA in 1978 and licensed it to Eli Lilly; FDA approved the synthetic human insulin in 1982, marketed as Humulin (the page\'s timeline gives 1983 for Lilly\'s production, an internal inconsistency).',
    },
    {
      title: 'New England Biolabs, Nucleic Acid Data',
      url: 'https://www.neb.com/tools-and-resources/usage-guidelines/nucleic-acid-data',
      detail: 'Average molecular weight of a base pair of double-stranded DNA: 617.96 g/mol (used here as 618 Da).',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell', detail: 'Ch. 8, Analyzing Cells, Molecules, and Systems (PCR, cloning, plasmid vectors)' },
  ],
}
