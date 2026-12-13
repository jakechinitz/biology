import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Which tool can make a given single-base change, as a correction.
 * Cytosine base editors make C→T (equivalently G→A on the other strand); adenine base editors
 * make A→G (equivalently T→C). Those four transitions are their whole range; everything else
 * needs prime editing.
 */
function editorFor(change: string): 'CBE' | 'ABE' | 'PE' {
  if (change === 'C→T' || change === 'G→A') return 'CBE'
  if (change === 'A→G' || change === 'T→C') return 'ABE'
  return 'PE'
}

export const basePrimeEditing: Topic = {
  id: 'l8-base-prime-editing',
  level: 8,
  unit: 'writing',
  title: 'Base and prime editing',
  summary:
    'Fuse a deaminase to a disabled Cas9 and it changes one letter chemically, no break required: C to T or A to G, which covers the four transitions. Fuse a reverse transcriptase instead and a guide that carries the new sequence writes any change in.',
  prereqs: ['l8-crispr'],
  minutes: 25,
  why: `A correction to a sentence can introduce a second typo. When researchers report that they corrected a DNA
letter, how do you tell what happened to the rest of the text? Start by distinguishing the intended change
from the complete outcome.`,
  body: [
    {
      kind: 'text',
      md: `Recall where the previous topic left off. Cas9 can be aimed anywhere with an NGG after it, and it cuts both
strands. The cell repairs the break by end joining, which inserts or deletes a few bases, so the easy outcome is a
broken gene. Getting a chosen sequence instead needs homology-directed repair, which is inefficient and restricted to
dividing cells.

Now put that beside the disease. A **point mutation** is a single base pair changed from the healthy sequence. There
are twelve possible single-base changes (each of four bases to each of the other three). To fix one you need to change
a letter and nothing else: no break, no deletion, no distribution of outcomes. Cas9 cannot do it.

So two families of editor were built on top of Cas9, both of which disable the cutting and keep the aiming.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Both families exploit the same side effect of Cas9's mechanism. When the guide RNA pairs with one DNA strand,
the other strand is displaced and left **single-stranded** in a small bubble. Enzymes that act only on single-stranded
DNA can therefore be aimed by bringing them to that bubble. The aiming is Cas9's; the chemistry is somebody else's.`,
    },
    {
      kind: 'text',
      md: `**Cytosine base editors: C•G to T•A.** Komor, Kim, Packer, Zuris and Liu (2016) fused a **cytidine
deaminase** (rAPOBEC1, from rat; a deaminase removes an amine group) to a Cas9 whose two nuclease domains were both
disabled, connected by a flexible linker. Aimed at a target, the deaminase converts a cytosine in the bubble into
**uracil**, which is the base RNA uses in place of thymine and which DNA polymerases read as T. So C becomes, in
effect, T, and the pair C•G becomes T•A at the next round of replication or repair.

Two refinements, and both are instructive about what the cell does to resist being edited.

- The cell has an enzyme, uracil DNA glycosylase, whose job is to cut uracil out of DNA, because uracil in DNA normally
  means damage. The second version of the editor therefore carries **uracil glycosylase inhibitor** (UGI) bolted on,
  which blocks that repair and raised efficiency from under 8% to about 20%.
- The third version restores one of Cas9's two nuclease domains so that it **nicks the unedited strand**. A nicked
  strand is the one the cell treats as needing repair, so the cell uses the edited strand as the template and copies
  the new letter across. That took editing up to 37%, at the cost of about 1.1% small insertions and deletions, since
  nicks occasionally become breaks.

The deaminase does not act on one base but on a short **window**: roughly five nucleotides, positions 4 to 8 of the
20-nucleotide target counting from the end furthest from the PAM. Any cytosine in that window may be edited.`,
    },
    {
      kind: 'text',
      md: `**Adenine base editors: A•T to G•C.** The reason this was the harder and more important half is a statistic.
About **half of all known pathogenic single-base variants are C•G to T•A changes** away from the healthy sequence.
Correcting them means going the other way: T•A back to C•G, which is the same thing as changing the A on the opposite
strand to G. No known enzyme deaminated adenine in DNA.

Gaudelli and colleagues (2017) made one. Starting from *E. coli* TadA, an enzyme that deaminates adenine in **transfer
RNA** (a small RNA that the cell uses as an adaptor when it builds proteins), they ran seven rounds of **directed evolution**: mutate the gene,
select bacteria in which the enzyme restores an antibiotic-resistance gene whose function requires exactly an A•T to
G•C reversion, repeat. Deaminated adenine becomes **inosine**, which polymerases read as G.

The resulting editor, ABE7.10, averaged about 53% editing across 17 sites in human cells (range 34-68%). Its **product
purity**, the share of edited sequences that carry the intended change and nothing else, was typically at least 99.9%,
and insertions or deletions ran at or below 0.1%, which is the level in untreated cells.
Its window is narrower than the cytosine editor's, about four to six nucleotides.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Between them the two base editors make all four **transitions**: changes within the two-ring bases, the **purines** A
and G, or within the one-ring bases, the **pyrimidines** C and T. They make none of the eight **transversions**, which
swap a purine for a pyrimidine or the reverse. That is four of the twelve
possible single-base changes, and those four happen to include about half of the known pathogenic variants. Base
editors cannot insert or delete anything.`,
    },
    {
      kind: 'text',
      md: `**Prime editing: write the sequence you want.** Anzalone and colleagues (2019) removed the restriction by
changing what the guide RNA carries. Their construct has two parts.

The protein is a Cas9 nickase (the H840A mutant, which cuts only the strand carrying the PAM) fused to a **reverse
transcriptase**, the enzyme that retroviruses use to copy their RNA genomes into DNA, and the same enzyme that turns an
RNA message into DNA before it can be amplified or sequenced.

The RNA is a **pegRNA** (prime editing guide RNA): an ordinary guide with an extension on its 3′ end holding two
segments. A **primer binding site** of about 13 nucleotides, and a **reverse transcription template** of about 10 to 16
nucleotides that spells out the sequence you want installed.

The sequence of events follows from those pieces:

1. The guide part finds the target and the nickase cuts one strand, creating a free 3′ end.
2. That free end pairs with the primer binding site on the pegRNA, which is right there, held by the same complex.
3. The reverse transcriptase extends the DNA end using the pegRNA's template, so the new sequence is written in DNA at
   the nick, as a flap hanging off the strand.
4. The cell resolves the two competing flaps, old and new, and finishes the job by repair.`,
    },
    {
      kind: 'text',
      md: `What this buys is generality. The original paper demonstrated all 12 single-base changes, 19 targeted
insertions of up to 44 base pairs, and 23 deletions of up to 80 base pairs: a search-and-replace on the genome rather
than a chemical modification of one letter.

The efficiencies and the trade-offs. PE3, the version that adds a second nick on the opposite strand to bias repair
towards the edit, typically gave 20-50% editing with 1-10% unwanted insertions and deletions, reaching 55% at best;
across 24 single substitutions at one site it averaged 33% editing with 7.5% indels. Without the second nick (PE2) the
indel rate was 0.86% but editing was lower. A variant called PE3b, which places the second nick so that it only happens
after the edit is installed, cut the average indel rate 13-fold to 0.74% without losing efficiency.

Two disease edits from the same paper, as a measure of reach. The sickle cell mutation sits in *HBB*, the gene for
one half of adult haemoglobin, and is a T•A to A•T transversion, which no base editor can touch; prime editing
installed it at 44% and corrected it back to the healthy sequence at 58% with 1.4% indels. Tay-Sachs disease, a fatal
inherited disease of infancy in which nerve cells cannot break down one of their own lipids, is often caused by a
four-base insertion; prime editing removed it at 33% with 0.32% indels using PE3b.`,
    },
    {
      kind: 'text',
      md: `| | Cas9 nuclease | Cytosine base editor | Adenine base editor | Prime editor |
|---|---|---|---|---|
| What it does | cuts both strands | C•G → T•A | A•T → G•C | any of the 12 substitutions, plus insertions to ~44 bp and deletions to ~80 bp |
| Double-strand break | yes | no | no | no |
| Needs a separate DNA template | only for HDR | no | no | no: the template is in the pegRNA |
| Typical efficiency in human cells | high | up to about 37% | about 50% | 20-50% |
| Unwanted indels | the intended outcome | about 1% | ≤0.1% | about 1-10% (PE3), under 1% (PE2, PE3b) |
| Main limitation | you get a knockout | only transitions, and bystander bases in the window | only transitions, same bystander problem | more parts to optimise, lower efficiency at many sites |`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The **bystander** problem is specific to base editors and worth understanding, because it is a direct
consequence of the window. The deaminase edits every suitable base in a five-nucleotide stretch, not the one you
intended. If a second cytosine sits in the window it will often be changed too, and whether that matters depends on
whether it alters an amino acid. In random sequence the chance that no other C falls in the other four positions of a
five-base window is $(3/4)^4 = 32\\%$, so bystanders are the normal case rather than the exception, and guide choice
is largely a matter of placing the window to make them harmless.

There are also off-target activities that are not about aiming at all: both deaminases can act on RNA as well as DNA,
and on single-stranded DNA exposed elsewhere in the genome. These are measured separately from Cas9-dependent
off-targets.`,
    },
    {
      kind: 'check',
      prompt: `A report says the intended letter changed in a large fraction of the DNA copies examined. Does that
fraction tell you how many copies had only the intended change?`,
      explanation: `It gives an upper bound. A copy with both the intended change and another change still counts towards the
headline figure. The stricter outcome counts only copies meeting both conditions.`,
    },
    {
      kind: 'text',
      md: `**A patient.** In February 2025 a base editor was used in one infant, known as KJ, who had severe deficiency
of **carbamoyl phosphate synthetase 1** (CPS1), the liver enzyme that starts the urea cycle, the pathway that converts
ammonia from protein breakdown into urea for excretion. Without it ammonia accumulates and damages the brain.

The editor was designed for his particular variant, which no other patient shares, and delivered in **lipid
nanoparticles**, droplets of fat 60 to 100 nanometres across that carry a cargo into cells and that go to the
liver by default (the delivery topic explains why). The team designed, made and tested
it in about six months. He had a first dose in late February 2025 at six to seven months of age and two further doses in
March and April. The reported outcome: no serious side effects, more dietary protein tolerated, less
nitrogen-scavenging medication needed, and recovery from a rhinovirus infection (a common cold) without the ammonia rise such illnesses
usually cause. The results were published in the *New England Journal of Medicine* on 15 May 2025 (Musunuru and
colleagues), with the authors noting that longer follow-up is needed.

What makes this a landmark is not the mechanism but the schedule. A medicine made for one person in six months is a
different kind of object from a medicine developed for a market, and the regulatory and manufacturing questions it
raises are now the live ones in the field. The editing chemistry had already been shown; what was new was doing it
once, for one genome.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Cytosine base editor: window about **5 nt** (positions 4-8), up to **37%** editing, about **1%** indels.
Adenine base editor: evolved over **7 rounds** of directed evolution, about **53%** editing (34-68% across 17 sites),
purity **≥99.9%**, indels **≤0.1%**. Base editors cover **4 of the 12** substitutions, including about **half** of
known pathogenic variants. Prime editing: all **12** substitutions, insertions to **44 bp**, deletions to **80 bp**,
**20-50%** editing with **1-10%** indels (PE3). First personalised in vivo base editing in a patient: **February
2025**.`,
    },
  ],
  worked: {
    problem: `A disease is caused by a G•C to A•T change in both copies of a gene, one copy having come from each
parent. People with one healthy copy, the **carriers**, are unaffected, which is what makes the disease **recessive**,
and restoring 20% of normal enzyme activity is enough to prevent symptoms. Which editor could
correct it? If an adenine base editor reaches 40% of the target alleles in the relevant cells, what fraction of cells
end up with at least one corrected copy, and is that likely to be enough?`,
    steps: [
      'The disease allele has A where the healthy sequence has G, so the correction needed is A→G: an adenine base editor, not a cytosine one. (A cytosine base editor would make the change in the wrong direction.)',
      'Per allele the chance of correction is 0.40, so the chance an allele is *not* corrected is 0.60.',
      'Both alleles uncorrected: $0.60^2 = 0.36$. So 64% of cells have at least one corrected copy.',
      'Split that 64%: both copies corrected in $0.40^2 = 16\\%$ of cells, exactly one in the remaining 48%.',
      'Weight each class by the enzyme it makes: $0.16 \\times 100\\% + 0.48 \\times 50\\% = 40\\%$ of normal activity, twice the 20% threshold. (Note the identity: with enzyme level proportional to corrected alleles, tissue activity always comes out equal to the per-allele correction rate, here 40%.)',
    ],
    answer: `An adenine base editor; about 64% of cells get at least one corrected copy, and the tissue makes about 40%
of normal activity, which clears the 20% threshold. This is the usual logic of editing therapies: the target is not a
perfect genome but enough corrected cells to cross a functional threshold, which is why recessive enzyme deficiencies
are the easiest first indications.`,
  },
  problems: [
    {
      id: 'which-editor',
      make(rng) {
        const substitution = (change: string) => {
          const [from, to] = change.split('→')
          const article = to === 'A' ? 'an' : 'a'
          return {
            text: `the healthy sequence can be restored by changing a single ${from} to ${article} ${to} at one position`,
            editor: editorFor(change),
            change,
          }
        }
        const byEditor = {
          CBE: ['C→T', 'G→A'].map(substitution),
          ABE: ['A→G', 'T→C'].map(substitution),
          PE: [
            ...['A→T', 'T→A', 'C→G', 'G→C', 'A→C', 'C→A', 'G→T', 'T→G'].map(substitution),
            { text: 'a 4-base insertion that causes the disease has to be removed', editor: 'PE' as const, change: 'a 4-bp deletion' },
            { text: 'a 12-base deletion has to be put back', editor: 'PE' as const, change: 'a 12-bp insertion' },
          ],
        }
        // Pick the family first, so each of the three answers comes up about equally often.
        const chosen = rng.pick(byEditor[rng.pick(['CBE', 'ABE', 'PE'] as const)])
        const options = [
          'A cytosine base editor, which makes C•G into T•A',
          'An adenine base editor, which makes A•T into G•C',
          'A prime editor, which writes an arbitrary new sequence at a nick',
          'Cas9 with no template, relying on end joining',
        ]
        const correct = chosen.editor === 'CBE' ? 0 : chosen.editor === 'ABE' ? 1 : 2
        return {
          kind: 'choice',
          prompt: `In one patient, ${chosen.text}. Which tool is the right first choice?`,
          options,
          correct,
          solution: `The required change is ${chosen.change}. Cytosine base editors make C into T (equivalently G into A on the
other strand); adenine base editors make A into G (equivalently T into C). Those four transitions are their whole range.
Everything else, including all eight transversions and any insertion or deletion, needs prime editing. Cas9 without a template
gives a knockout, which is not a correction.`,
        }
      },
    },
    {
      id: 'bystander-free',
      make(rng) {
        const windowSize = rng.pick([3, 4, 5, 6, 8])
        const answer = 0.75 ** (windowSize - 1) * 100
        return {
          kind: 'numeric',
          prompt: `A base editor changes any cytosine within a window ${windowSize} nucleotides wide. You have placed the window
so that your target cytosine is inside it. In random DNA, what is the percentage chance that none of the other
${windowSize - 1} positions in the window is also a cytosine?`,
          answer,
          unit: '%',
          solution: `Each other position is a cytosine with probability 1/4, so it is not one with probability 3/4:
$(3/4)^{${windowSize - 1}} =$ ${num(0.75 ** (windowSize - 1))}, i.e. ${num(answer)}%. A wider window makes aiming easier and
bystander editing more likely.`,
          hint: 'Each of the other positions must independently be something other than C.',
        }
      },
    },
    {
      id: 'edit-to-indel-ratio',
      make(rng) {
        const editor = rng.pick([
          { name: 'an adenine base editor (ABE7.10)', edit: 53, indel: 0.1 },
          { name: 'a cytosine base editor (BE3)', edit: 37, indel: 1.1 },
          { name: 'a prime editor (PE3) at one site', edit: 33, indel: 7.5 },
          { name: 'a prime editor (PE3b)', edit: 33, indel: 0.74 },
        ])
        const answer = editor.edit / editor.indel
        return {
          kind: 'numeric',
          prompt: `Using ${editor.name}, the intended edit appears in ${editor.edit}% of alleles and unwanted insertions or
deletions in ${editor.indel}%. How many intended edits are there per unwanted indel?`,
          answer,
          unit: 'edits per indel',
          solution: `${editor.edit} / ${editor.indel} $\\approx$ ${num(answer)}. This ratio, not the editing efficiency alone, is
what decides whether an editor is usable in a patient.`,
        }
      },
    },
    {
      id: 'allele-correction',
      make(rng) {
        const perAllele = rng.pick([0.2, 0.3, 0.4, 0.5, 0.7])
        const want = rng.pick([
          { label: 'at least one of the two copies corrected', value: 1 - (1 - perAllele) ** 2 },
          { label: 'both copies corrected', value: perAllele ** 2 },
        ])
        const answer = want.value * 100
        return {
          kind: 'numeric',
          prompt: `An editor corrects ${perAllele * 100}% of target alleles, independently. In a diploid cell, what percentage of
cells end up with ${want.label}?`,
          answer,
          unit: '%',
          solution:
            want.label === 'both copies corrected'
              ? `$${perAllele}^2 =$ ${num(perAllele ** 2)}, i.e. ${num(answer)}%.`
              : `The chance of correcting neither is $(1 - ${perAllele})^2 =$ ${num((1 - perAllele) ** 2)}, so at least one is
corrected in $1 - ${fmt((1 - perAllele) ** 2)} =$ ${num(want.value)}, i.e. ${num(answer)}%.`,
          hint: 'Treat the two alleles as independent trials.',
        }
      },
    },
    {
      id: 'tissue-activity',
      make(rng) {
        const perAllele = rng.pick([0.2, 0.3, 0.4, 0.6])
        const threshold = rng.pick([5, 10, 20, 30])
        const atLeastOne = 1 - (1 - perAllele) ** 2
        const both = perAllele ** 2
        const oneOnly = atLeastOne - both
        // A cell with one corrected allele makes half the normal amount; with two, the full amount.
        const activity = (oneOnly * 0.5 + both * 1) * 100
        return {
          kind: 'numeric',
          prompt: `An editor corrects ${perAllele * 100}% of alleles in the cells of a tissue, independently, in a patient whose
two copies of an enzyme gene are both broken. A cell with one corrected copy makes half the normal amount of enzyme and a cell
with two makes the full amount. What percentage of normal activity does the tissue end up with? (The threshold for benefit in
this disease is ${threshold}%.)`,
          answer: activity,
          unit: '% of normal',
          tolerance: 0.06,
          solution: `Both corrected: $${perAllele}^2 =$ ${num(both)}. Exactly one: $1 - (1-${perAllele})^2 - ${fmt(both)} =$
${num(oneOnly)}. Activity: ${num(oneOnly)} $\\times 0.5 +$ ${num(both)} $\\times 1 =$ ${num(activity / 100)}, i.e.
${num(activity)}% of normal, which is ${activity > threshold ? 'above' : 'below'} the ${threshold}% threshold.
The algebra collapses: $2p(1-p)\\times\\tfrac12 + p^2 = p$, so whenever enzyme output is proportional to the number of
corrected alleles, tissue activity simply equals the per-allele correction rate. The common mistake is to treat all
the cells with at least one corrected copy as half-expressing, which here would give ${num((1 - (1 - perAllele) ** 2) * 50)}% and
understates the result.`,
          hint: 'Weight each class of cell by how much enzyme it makes.',
        }
      },
    },
    {
      id: 'pegrna-length',
      make(rng) {
        const scaffold = rng.pick([76, 80])
        const spacer = 20
        const pbs = rng.pick([10, 13, 15])
        const rtTemplate = rng.pick([10, 16, 30, 50])
        const answer = scaffold + spacer + pbs + rtTemplate
        return {
          kind: 'numeric',
          prompt: `A pegRNA is built from a ${spacer}-nucleotide spacer, a ${scaffold}-nucleotide Cas9 scaffold, a ${pbs}-nucleotide
primer binding site and a ${rtTemplate}-nucleotide reverse transcription template. How long is the whole RNA?`,
          answer,
          unit: 'nucleotides',
          solution: `$${spacer} + ${scaffold} + ${pbs} + ${rtTemplate} =$ ${answer} nucleotides. Length matters in practice: longer
RNAs are harder to synthesise, less stable in cells and harder to package for delivery.`,
        }
      },
    },
    {
      id: 'transitions-count',
      make(rng) {
        const ask = rng.pick([
          { label: 'transitions (A↔G or C↔T)', answer: 4 },
          { label: 'transversions (a purine swapped for a pyrimidine, or the reverse)', answer: 8 },
          { label: 'possible single-base substitutions in total', answer: 12 },
        ])
        return {
          kind: 'numeric',
          prompt: `Counting directed changes from one base to a different one, how many ${ask.label} are there?`,
          answer: ask.answer,
          unit: 'changes',
          tolerance: 0.02,
          solution: `Four starting bases, each able to become one of three others, gives $4 \\times 3 = 12$ directed changes. Four
of them stay within a chemical class (A→G, G→A, C→T, T→C): the transitions. The other eight cross between the two-ring purines
(A, G) and the one-ring pyrimidines (C, T): the transversions. Base editors make the four transitions only.`,
          hint: 'Four bases, three destinations each.',
        }
      },
    },
    {
      id: 'why-ugi',
      make() {
        return {
          kind: 'choice',
          prompt:
            'A cytosine base editor works much better when a uracil glycosylase inhibitor is attached to it. What does that tell you about the cell?',
          options: [
            'The cell treats uracil in DNA as damage and cuts it out, so the intermediate the editor creates is actively reversed until that repair enzyme is blocked.',
            'The cell cannot replicate DNA that contains uracil, so replication stalls until the inhibitor is present.',
            'Uracil glycosylase would otherwise convert the uracil into a thymine, which is the wrong edit.',
            'The inhibitor is needed to let the deaminase reach the single-stranded bubble.',
          ],
          correct: 0,
          solution: `Deamination of cytosine to uracil is one of the commonest forms of spontaneous DNA damage, so cells have a
dedicated glycosylase that excises it. The editor's intermediate is indistinguishable from that damage, and is repaired away.
Blocking the glycosylase raised efficiency from under 8% to about 20%; nicking the unedited strand took it to 37%.`,
        }
      },
    },
    {
      id: 'why-nick-unedited',
      make() {
        return {
          kind: 'choice',
          prompt:
            'Both the third-generation cytosine base editor and the PE3 prime editor deliberately nick the strand that is *not* being edited. Why does that increase the yield of the intended edit?',
          options: [
            'A nicked strand is the one the cell treats as damaged and rebuilds, so it copies the edited strand rather than overwriting it; the price is a small rate of unintended insertions and deletions.',
            'The nick separates the two strands so the deaminase can reach the target base.',
            'The nick marks the site for homology-directed repair, which installs the edit from a supplied template.',
            'The nick stops the cell from replicating until the edit has been made permanent.',
          ],
          correct: 0,
          solution: `Repair is asymmetric: the cell uses the intact strand as the template and rebuilds the broken one. Nicking the
unedited strand therefore points that machinery the right way. Two nicks close together occasionally become a double-strand
break, which is where PE3's 1-10% indels come from, and why PE3b (which nicks only after the edit is in place) brings them down
to about 0.74%.`,
        }
      },
    },
    {
      id: 'prime-editing-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of prime editing in order.',
          items: [
            'The pegRNA\'s spacer pairs with the target and the Cas9 nickase cuts the PAM-containing strand, leaving a free 3′ DNA end',
            'That free end pairs with the primer binding site on the pegRNA\'s 3′ extension',
            'The fused reverse transcriptase extends the DNA end along the pegRNA\'s template, writing the new sequence as a flap',
            'The cell removes the competing original flap and ligates the new one in',
            'Repair or replication copies the edit onto the other strand, making it permanent',
          ],
          solution:
            'Nick, prime, reverse-transcribe, resolve the flaps, finish on the second strand. The new sequence travels into the cell inside the guide RNA, which is why no separate DNA template is needed.',
        }
      },
    },
  ],
  media: ['crispr-cas9-mcgovern'],
  sources: [
    {
      title: 'Komor, Kim, Packer, Zuris & Liu (2016), "Programmable editing of a target base in genomic DNA without double-stranded DNA cleavage", Nature 533:420-424',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4873371/',
      detail:
        'rAPOBEC1 cytidine deaminase fused through an XTEN linker to a catalytically impaired Cas9 (D10A, H840A) effects a C→T (or G→A) substitution; BE2 adds uracil glycosylase inhibitor (UGI), BE3 restores H840 so Cas9 nicks the non-edited strand; editing window about 5 nt, typically protospacer positions 4-8 counting from the PAM-distal end; editing efficiency BE1 0.8-7.7%, BE2 up to about 20%, BE3 up to 37%; indels ≤0.1% for BE1/BE2 and about 1.1% average for BE3.',
    },
    {
      title: 'Gaudelli et al. (2017), "Programmable base editing of A·T to G·C in genomic DNA without DNA cleavage", Nature 551:464-471',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5726555/',
      detail:
        'No known natural enzyme deaminates adenine in DNA, so E. coli TadA (a tRNA adenine deaminase) was evolved over seven rounds using bacterial antibiotic-resistance selections requiring an A•T to G•C reversion; ABE7.10 averaged about 53% editing across 17 sites in HEK293T cells (range 34-68%), product purity typically ≥99.9%, indels typically ≤0.1%; editing window about 4-6 nt (roughly protospacer positions 4-7); the paper states that approximately half of all known pathogenic SNPs are C•G to T•A changes.',
    },
    {
      title: 'Anzalone et al. (2019), "Search-and-replace genome editing without double-strand breaks or donor DNA", Nature 576:149-157',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6907074',
      detail:
        'Cas9 H840A nickase fused to an M-MLV reverse transcriptase; pegRNA carries a primer binding site (about 13 nt recommended) and a reverse transcription template (about 10-16 nt); all 12 point-mutation types, 19 insertions up to 44 bp and 23 deletions up to 80 bp; PE3 typically 20-50% editing with 1-10% indels, best case 55%, averaging 33% editing with 7.5% indels across 24 substitutions at HEK3; PE2 indels averaged 0.86%; PE3b cut average indels 13-fold to 0.74%; HBB E6V (sickle) installed at 44% with 4.8% indels and corrected at 58% with 1.4% indels; HEXA 1278+TATC corrected at 33% with 0.32% indels using PE3b.',
    },
    {
      title: 'Penn Medicine news release, "World\'s first patient treated with personalized CRISPR gene editing therapy" (2025)',
      url: 'https://www.pennmedicine.org/news/worlds-first-patient-treated-with-personalized-crispr-therapy',
      detail:
        'Infant KJ with severe carbamoyl phosphate synthetase 1 (CPS1) deficiency, a urea cycle disorder; a base-editing therapy customised to his variant, delivered in lipid nanoparticles to the liver; designed and manufactured in about six months; first dose late February 2025 at roughly 6-7 months of age, with follow-up doses in March and April 2025; no serious side effects reported, greater dietary protein tolerance, less nitrogen-scavenger medication, recovery from a rhinovirus infection without ammonia accumulation; published in the New England Journal of Medicine online 15 May 2025, "Patient-Specific In Vivo Gene Editing to Treat a Rare Genetic Disease" (Musunuru et al., doi 10.1056/NEJMoa2504747); longer follow-up needed.',
    },
  ],
}
