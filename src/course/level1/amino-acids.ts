import { fmt, num } from '../answers'
import { GAS_CONSTANT, ROOM_TEMPERATURE } from '../constants'
import type { Topic } from '../types'

/** RT at 25 °C in kJ/mol (about 2.48). */
const RT25 = (GAS_CONSTANT * ROOM_TEMPERATURE) / 1000

/** Side-chain pKa values of free amino acids (Wikipedia, Proteinogenic amino acid). */
const SIDE = {
  Asp: 3.67,
  Glu: 4.25,
  His: 6.54,
  Cys: 8.55,
  Tyr: 9.84,
  Lys: 10.4,
  Arg: 12.3,
}

/** Free amino acids without an ionisable side chain: α-carboxyl pK1 and α-amino pK2 (same source). */
const TERMINI = [
  { name: 'Glycine', pK1: 2.35, pK2: 9.78 },
  { name: 'Alanine', pK1: 2.35, pK2: 9.87 },
  { name: 'Valine', pK1: 2.39, pK2: 9.74 },
  { name: 'Leucine', pK1: 2.33, pK2: 9.74 },
  { name: 'Serine', pK1: 2.19, pK2: 9.21 },
  { name: 'Phenylalanine', pK1: 2.2, pK2: 9.31 },
  { name: 'Proline', pK1: 1.95, pK2: 10.64 },
]

/** Charged fraction of an acidic side chain (negative when deprotonated). */
const acidCharged = (pKa: number, pH: number) => 1 / (1 + 10 ** (pKa - pH))
/** Charged fraction of a basic side chain (positive when protonated). */
const baseCharged = (pKa: number, pH: number) => 1 / (1 + 10 ** (pH - pKa))

export const aminoAcids: Topic = {
  id: 'l1-amino-acids',
  level: 1,
  unit: 'proteins',
  title: 'Amino acids and the peptide bond',
  summary: 'Twenty side chains on one backbone: their charges follow pKa and pH, the peptide link is flat and stiff, and the chain bends at only two angles per residue.',
  prereqs: ['l1-polymers', 'l0-ph'],
  minutes: 18,
  why: `Every protein is a chain of the same twenty parts, and everything a protein does comes from which side chains sit
where. Their chemistry (oily or polar, charged or not, and how the charge depends on pH) decides how a chain folds and what
it binds. The link between them, the peptide bond, is flat and rigid, which leaves the chain only two hinges per residue:
that restriction is what makes regular shapes like helices possible.`,
  body: [
    {
      kind: 'text',
      md: `Egg white, hair, muscle and the enzymes in your saliva are all protein, and every protein in them is a chain
built from the same twenty small molecules, the amino acids. This topic looks at the beads; the next ones at the
necklace.

An **amino acid** has a central carbon, the **α-carbon** (alpha-carbon, written Cα), carrying four things: an **amino
group** (–NH₂, a nitrogen with two hydrogens, which tends to pick up a proton), a **carboxyl group** (–COOH, the acid
group of vinegar, which tends to give one up), a hydrogen, and a **side chain** (written R) that differs between the
twenty kinds. Drawn flat it looks like this:

$$\\begin{array}{c} \\text{R (side chain)} \\\\ | \\\\ \\text{H}_2\\text{N} - \\text{C}_\\alpha - \\text{COOH} \\\\ | \\\\ \\text{H} \\end{array}$$

The amino group, the α-carbon with its hydrogen, and the carboxyl group are the same in all twenty and become the
protein's **backbone**; the side chains hang off it.

Free in water at pH 7, the carboxyl group (pKa about 2) has lost its proton and the amino group (pKa about 9 to 10) has
gained one. The molecule carries a + and a − charge at once and is called a **zwitterion** (German *Zwitter*, hybrid).`,
    },
    {
      kind: 'text',
      md: `The twenty side chains sort into a few chemical groups. Each amino acid has a three-letter short name, used
from here on, and a one-letter code (in brackets) for writing long sequences. **Aliphatic** means built of carbon and hydrogen in straight or branched chains, like a scrap of candle
wax; **aromatic** means containing a flat six-sided ring of carbons, like benzene. The pKa values below are for free
amino acids.

| Group | Members | What the side chain does |
|---|---|---|
| Nonpolar, aliphatic | Ala (A, alanine), Val (V, valine), Leu (L, leucine), Ile (I, isoleucine), Met (M, methionine) | oily; buried inside proteins and membranes |
| Aromatic | Phe (F, phenylalanine), Trp (W, tryptophan), Tyr (Y, tyrosine) | flat rings; mostly oily, Tyr has an –OH (pKa 9.84) |
| Polar, uncharged | Ser (S, serine), Thr (T, threonine), Asn (N, asparagine), Gln (Q, glutamine) | hydrogen-bond with water and with each other |
| Acidic | Asp (D, aspartate, pKa 3.67), Glu (E, glutamate, 4.25) | negative at pH 7 |
| Basic | Lys (K, lysine, 10.40), Arg (R, arginine, 12.3), His (H, histidine, 6.54) | Lys and Arg positive at pH 7; His only partly |
| Special | Gly (G, glycine), Pro (P, proline), Cys (C, cysteine) | Gly: just H, very flexible. Pro: side chain bonds back to the backbone N, rigid. Cys: –SH (pKa 8.55), two can form a disulfide bond, a covalent S–S bridge |

In human proteins the commonest residue is leucine, about 10% of all residues, and the rarest is tryptophan, about 1.2%.`,
    },
    {
      kind: 'text',
      md: `**Charge follows pH.** From the pH topic, the fraction of an acid group that has given up its proton is set by
how far the pH sits from its pKa. For an acidic side chain (charged when deprotonated) and a basic one (charged when
protonated):

$$f_{\\text{acid}}^{-} = \\frac{1}{1 + 10^{\\,\\text{pKa} - \\text{pH}}}, \\qquad f_{\\text{base}}^{+} = \\frac{1}{1 + 10^{\\,\\text{pH} - \\text{pKa}}}$$

At pH 7, Asp is negative in all but about 1 molecule in 2,000, and Lys is positive in all but about 1 in 2,500.
Histidine, with pKa 6.54, is positive only about a quarter of the time, and a small shift in local pH flips it. That
is why histidine so often shuttles protons in enzyme active sites.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `pKa tables differ by a few tenths (the pH topic used 6.0 for histidine; this table gives 6.54), and inside a
folded protein a side chain's neighbours can shift its pKa further: a buried charge is costly, so the group may stay
neutral. Treat the free-amino-acid values as the starting guess.`,
    },
    {
      kind: 'text',
      md: `The **isoelectric point** (pI) is the pH at which a molecule's charges cancel. For an amino acid with no ionisable
side chain it lies halfway between its two backbone pKa values: glycine's is $(2.35 + 9.78)/2 \\approx 6.1$. A protein has
a pI too, set by its count of acidic and basic side chains; at that pH it carries no net charge and is least soluble.`,
    },
    {
      kind: 'text',
      md: `**The peptide bond is flat.** A peptide bond joins the carboxyl carbon of one amino acid to the amino nitrogen
of the next (with loss of water). The chain therefore has a direction, from a free amino end (the **N-terminus**) to a
free carboxyl end (the **C-terminus**), and sequences are written in that order.

The nitrogen's lone pair of electrons is partly shared with the neighbouring C=O, which gives the C–N link partial
double-bond character. A double bond shares two pairs of electrons instead of one, and double bonds do not twist, so six atoms (the two α-carbons and the C, O, N and H between them)
lie in one plane. Rotating about the bond has a barrier of about 80 kJ/mol, about 32 $k_BT$ at 25 °C, and takes 10 to
100 s.`,
    },
    {
      kind: 'text',
      md: `The plane can sit in two ways: **trans** (the two α-carbons on opposite sides) or **cis**. Trans is far less
crowded, and most peptide bonds are about 1000:1 trans. For the bond just before a proline (written X–Pro, X being
any residue) the crowding is nearly equal either way and the
ratio is only about 30:1 to 10:1 (3-10% cis), with up to 40% cis after an aromatic residue. A ratio $r$ means a
free-energy difference of $k_BT \\ln r$: 6.9 $k_BT$ for ordinary bonds and 3.4 $k_BT$ for a 30:1 bond before proline.

Because switching takes tens of seconds, a proline bond stuck in the wrong form (the wrong **isomer**: same atoms,
different arrangement) can hold up folding.`,
    },
    {
      kind: 'text',
      md: `**Two hinges per residue.** With the peptide planes rigid, the backbone can turn only at each α-carbon, about
the N–Cα bond (angle **φ**, phi) and the Cα–C bond (angle **ψ**, psi). A protein's backbone is a chain of flat plates
hinged at the α-carbons, and its whole shape is a list of φ, ψ pairs.

Most pairs make atoms collide. The Indian physicist G. N. Ramachandran and colleagues mapped the allowed combinations
in 1963, as a chart with φ on one axis and ψ on the other, now the **Ramachandran plot**. The two big allowed regions
are near φ ≈ −60°, ψ ≈ −45° (the **α-helix**, a regular coil) and near φ ≈ −135°, ψ ≈ +135° (the **β-sheet**, stretched
strands lying side by side); the next topic builds both. Glycine, with no side chain to bump into, reaches much more of the plot; proline, tied back to
its own nitrogen, much less.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A protein is a flat-plated, two-hinge-per-residue chain decorated with twenty kinds of side chain. The backbone
sets *which shapes are possible*; the side chains (oily, polar, charged, special) decide *which one the chain adopts*.`,
    },
    {
      kind: 'text',
      md: `**Sizes.** An average residue weighs about 110 Da (109 Da in *E. coli* protein; weighting the twenty residue
masses by their frequency in human proteins gives 111 Da). So a protein's mass in kDa is roughly its length divided by
nine. Level 0 and Cell Biology by the Numbers round the residue to 100 Da for quick estimates; the 10% difference
rarely matters, but use 110 Da when it does.

Median protein lengths are about 280 residues in *E. coli*, 380 in yeast and 375 in human; across many genomes
the medians are 361 for eukaryotes, 267 for bacteria and 247 for archaea. The distribution has a long tail: titin, a giant
spring-like protein that gives muscle its elasticity, has 33,423 residues, about 100 times the average.

The next topic folds this chain into helices, sheets and compact shapes; Level 2 shows how mass spectrometry (an instrument
that turns molecules into ions and weighs them by how they fly) weighs proteins and their pieces to identify them.`,
    },
  ],
  worked: {
    problem: `A patch on a protein's surface carries 6 Lys, 2 Arg, 5 Glu, 4 Asp and 4 His side chains. Using the free
amino-acid pKa values (Lys 10.40, Arg 12.3, Glu 4.25, Asp 3.67, His 6.54), estimate the patch's net charge at pH 7.0.`,
    steps: [
      'Lys: $f^+ = 1/(1 + 10^{7.0 - 10.40}) = 0.9996$, so 6 Lys give $+6.00$. Arg (pKa 12.3) is fully protonated: $+2.00$.',
      'Glu: $f^- = 1/(1 + 10^{4.25 - 7.0}) = 0.998$, so 5 Glu give $-4.99$. Asp: $f^- = 0.9995$, so 4 Asp give $-4.00$.',
      'His: $f^+ = 1/(1 + 10^{7.0 - 6.54}) = 1/(1 + 2.88) = 0.257$, so 4 His give $+1.03$.',
      'Sum: $6.00 + 2.00 - 4.99 - 4.00 + 1.03 \\approx +0.04$.',
    ],
    answer: `Close to zero: the basic and acidic groups cancel. The histidines decide the sign, so a drop in pH to 6.0 would add about two positive charges, since each His then sits about 78% protonated.`,
  },
  problems: [
    {
      id: 'fraction-charged',
      make(rng) {
        const cases = [
          { name: 'aspartate (Asp)', pKa: SIDE.Asp, acid: true, pHs: [2.5, 3, 3.5, 4, 4.5, 5] },
          { name: 'glutamate (Glu)', pKa: SIDE.Glu, acid: true, pHs: [3, 3.5, 4, 4.5, 5, 5.5] },
          { name: 'histidine (His)', pKa: SIDE.His, acid: false, pHs: [5.5, 6, 6.5, 7, 7.4, 8] },
          { name: 'cysteine (Cys)', pKa: SIDE.Cys, acid: true, pHs: [7.4, 8, 8.5, 9, 9.5] },
          { name: 'tyrosine (Tyr)', pKa: SIDE.Tyr, acid: true, pHs: [8.5, 9, 9.5, 10, 10.5] },
          { name: 'lysine (Lys)', pKa: SIDE.Lys, acid: false, pHs: [9, 9.5, 10, 10.5, 11, 11.5] },
        ]
        const c = rng.pick(cases)
        const pH = rng.pick(c.pHs)
        const f = c.acid ? acidCharged(c.pKa, pH) : baseCharged(c.pKa, pH)
        const answer = 100 * f
        const exponent = c.acid ? `${c.pKa} - ${pH}` : `${pH} - ${c.pKa}`
        return {
          kind: 'numeric',
          prompt: `The ${c.name} side chain has pKa ${c.pKa}. What percentage of these side chains carry a charge at pH ${pH}?`,
          answer,
          unit: '%',
          solution: `This group is charged when ${c.acid ? 'deprotonated (negative)' : 'protonated (positive)'}:
$f = 1/(1 + 10^{${exponent}}) = 1/(1 + ${fmt(10 ** (c.acid ? c.pKa - pH : pH - c.pKa))}) \\approx$ ${num(answer)}%.`,
          hint: 'At pH = pKa it is 50%. An acid is charged above its pKa, a base below it.',
        }
      },
    },
    {
      id: 'isoelectric-point',
      make(rng) {
        const aa = rng.pick(TERMINI)
        const answer = (aa.pK1 + aa.pK2) / 2
        return {
          kind: 'numeric',
          prompt: `${aa.name} has no ionisable side chain. Its carboxyl group has pKa ${aa.pK1} and its amino group pKa ${aa.pK2}.
What is its isoelectric point?`,
          answer,
          tolerance: 0.02,
          solution: `With one + and one − group, the charges cancel halfway between the two pKa values: $(${aa.pK1} + ${aa.pK2})/2 =$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'mass-length',
      make(rng) {
        if (rng.next() < 0.5) {
          const n = rng.pick([100, 238, 300, 375, 500, 1000])
          const answer = (n * 110) / 1000
          return {
            kind: 'numeric',
            prompt: `About how much does a protein of ${n} residues weigh, in kDa? Use 110 Da per residue.`,
            answer,
            unit: 'kDa',
            solution: `${n} × 110 Da $=$ ${num(n * 110)} Da ≈ ${num(answer)} kDa. (The one extra water at the chain ends adds only 18 Da.)`,
          }
        }
        const kDa = rng.pick([15, 30, 55, 64, 150, 500])
        const answer = (kDa * 1000) / 110
        return {
          kind: 'numeric',
          prompt: `A protein (or complex) has a mass of ${kDa} kDa. About how many residues does it contain in total? Use 110 Da per residue.`,
          answer,
          unit: 'residues',
          solution: `${kDa * 1000} / 110 ≈ ${num(answer)} residues. A handy rule: residues ≈ 9 × mass in kDa.`,
        }
      },
    },
    {
      id: 'all-trans',
      make(rng) {
        const nPro = rng.pick([3, 5, 8, 10, 15, 20])
        const answer = 100 * (30 / 31) ** nPro
        return {
          kind: 'numeric',
          prompt: `In an unfolded chain each peptide bond before a proline is trans about 30 times for every 1 time it is cis.
A protein whose folded form needs all ${nPro} of its X–Pro bonds (the bonds just before each proline) trans is unfolded and left to settle. What percentage of
the chains start with every one of those bonds trans? (Treat the bonds as independent.)`,
          answer,
          unit: '%',
          solution: `Each bond is trans with probability $30/31$. All ${nPro}: $(30/31)^{${nPro}} \\approx$ ${num(answer)}%. The rest must wait
tens of seconds for a slow cis-trans switch before they can finish folding.`,
          hint: 'Probability of trans for one bond is 30/(30 + 1).',
        }
      },
    },
    {
      id: 'cis-energy',
      make(rng) {
        const ratio = rng.pick([1000, 30, 100, 300])
        const answer = RT25 * Math.log(ratio)
        return {
          kind: 'numeric',
          prompt: `A peptide bond is found trans ${ratio} times as often as cis at 25 °C. How much lower in free energy is the trans
form, in kJ/mol? ($RT = ${RT25.toFixed(2)}$ kJ/mol at 25 °C.)`,
          answer,
          unit: 'kJ/mol',
          solution: `Boltzmann: ratio $= e^{\\Delta G/RT}$, so $\\Delta G = RT \\ln ${ratio} = ${RT25.toFixed(2)} \\times ${fmt(Math.log(ratio))} \\approx$ ${num(answer)} kJ/mol.`,
        }
      },
    },
    {
      id: 'net-charge',
      make(rng) {
        const pH = rng.pick([6, 6.5, 7, 7.4, 8])
        let nK = 0
        let nR = 0
        let nD = 0
        let nE = 0
        let nH = 0
        let net = 0
        do {
          nK = rng.int(2, 10)
          nR = rng.int(0, 5)
          nD = rng.int(2, 8)
          nE = rng.int(2, 10)
          nH = rng.int(1, 6)
          net =
            (nK * baseCharged(SIDE.Lys, pH) + nR * baseCharged(SIDE.Arg, pH) + nH * baseCharged(SIDE.His, pH)) -
            (nD * acidCharged(SIDE.Asp, pH) + nE * acidCharged(SIDE.Glu, pH))
        } while (Math.abs(net) < 0.8)
        const fH = baseCharged(SIDE.His, pH)
        const pos = nK * baseCharged(SIDE.Lys, pH) + nR * baseCharged(SIDE.Arg, pH)
        const neg = nD * acidCharged(SIDE.Asp, pH) + nE * acidCharged(SIDE.Glu, pH)
        return {
          kind: 'numeric',
          prompt: `A small protein has ${nK} Lys, ${nR} Arg, ${nH} His, ${nD} Asp and ${nE} Glu side chains. Ignoring the chain ends
and taking free-amino-acid pKa values (Lys 10.40, Arg 12.3, His 6.54, Asp 3.67, Glu 4.25), what is its net side-chain charge
at pH ${pH}? Give the sign.`,
          answer: net,
          unit: 'charges',
          // About ±0.1 charge: tight enough that ignoring a partly charged histidine is marked wrong.
          tolerance: 0.1 / Math.abs(net),
          solution: `Lys, Arg, Asp and Glu are nearly fully charged at pH ${pH}: Lys and Arg give $+${fmt(pos, 4)}$ (out of ${nK + nR}),
Asp and Glu $-${fmt(neg, 4)}$ (out of ${nD + nE}).
Histidine is the one that matters: $f^+ = 1/(1 + 10^{${pH} - 6.54}) = ${fmt(fH)}$, adding ${nH} × ${fmt(fH)} = ${fmt(nH * fH)}.
Net ≈ ${num(net)}.`,
          hint: 'Only histidine is partly charged in this pH range.',
        }
      },
    },
    {
      id: 'why-planar',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why can a protein backbone not rotate freely about its peptide (C–N) bonds?',
          options: [
            'The nitrogen\'s lone pair is shared with the C=O, giving the C–N bond partial double-bond character, so it stays flat.',
            'The side chains on either side of the bond are too bulky to let it turn.',
            'Each peptide bond is held in place by a hydrogen bond to the next residue.',
            'The peptide bond is a full double bond, so it cannot rotate at all.',
          ],
          correct: 0,
          solution: `Resonance makes the C–N link partly double. Twisting it costs about 80 kJ/mol, so the six atoms around it stay
in a plane and the chain bends only at φ and ψ. It is partly double, not fully: cis-trans switching does happen, slowly.`,
        }
      },
    },
    {
      id: 'special-residue',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which residue covers the smallest region of the Ramachandran plot, and why?',
          options: [
            'Proline, because its side chain is bonded back to its own backbone nitrogen, locking φ.',
            'Glycine, because with only a hydrogen for a side chain it has nothing to hold it in place.',
            'Tryptophan, because it has the largest side chain of the twenty.',
            'Lysine, because its positive charge repels the backbone carbonyl groups.',
          ],
          correct: 0,
          solution: `Proline's ring closes onto its own nitrogen, which locks φ and leaves few φ, ψ combinations. Glycine is
the opposite: no side chain, so it reaches the largest region. Big side chains such as tryptophan's restrict less than the
ring does.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Proteinogenic amino acid"',
      url: 'https://en.wikipedia.org/wiki/Proteinogenic_amino_acid',
      detail: 'Side-chain pKa: Asp 3.67, Glu 4.25, His 6.54, Cys 8.55, Tyr 9.84, Lys 10.40, Arg 12.3; backbone pK1/pK2 e.g. Gly 2.35/9.78, Ala 2.35/9.87, Pro 1.95/10.64; residue masses and occurrence in human proteins (Leu 9.97%, Trp 1.22%).',
    },
    {
      title: 'Wikipedia, "Peptide bond"',
      url: 'https://en.wikipedia.org/wiki/Peptide_bond',
      detail: 'trans:cis ≈ 1000:1 for most bonds, ≈ 30:1 for X-Pro; cis-trans barrier ≈ 80 kJ/mol; isomerisation takes 10-100 s at room temperature.',
    },
    {
      title: 'Wikipedia, "Proline"',
      url: 'https://en.wikipedia.org/wiki/Proline',
      detail: 'X-Pro bonds typically 3-10% cis in unstrained conditions, up to 40% when an aromatic residue precedes the proline; proline isomerisation slows folding.',
    },
    {
      title: 'Wikipedia, "Amide"',
      url: 'https://en.wikipedia.org/wiki/Amide',
      detail: 'Delocalised nitrogen lone pair gives a partial C–N double bond; the amide core is planar and resists rotation.',
    },
    {
      title: 'Wikipedia, "Ramachandran plot"',
      url: 'https://en.wikipedia.org/wiki/Ramachandran_plot',
      detail: 'Developed 1963 by Ramachandran, Ramakrishnan and Sasisekharan; ω normally 180°; glycine least restricted, proline limited.',
    },
    {
      title: 'Wikipedia, "Alpha helix" and "Beta sheet"',
      url: 'https://en.wikipedia.org/wiki/Alpha_helix',
      detail: 'Helix φ, ψ around (−60°, −45°); β-sheet preferred region near (−135°, 135°) (Beta sheet article).',
    },
    {
      title: 'BioNumbers BNID 104877: average mass of an amino acid in E. coli protein',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104877',
      detail: '109 Da.',
    },
    {
      title: 'Brocchieri & Karlin 2005, "Protein length in eukaryotic and prokaryotic proteomes", Nucleic Acids Research 33:3390',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1150220/',
      detail: 'Table 2 medians: Eukarya 361, Bacteria 267, Archaea 247 aa; human 375, yeast 379, E. coli 278.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is the average protein?"',
      url: 'https://book.bionumbers.org/how-big-is-the-average-protein/',
      detail: 'Titin 33,423 aa, about 100 times the average protein (BNID 101653).',
    },
    {
      title: 'Wikipedia, "Histidine"',
      url: 'https://en.wikipedia.org/wiki/Histidine',
      detail: 'Imidazole side chain pKa ≈ 6.0; histidine abstracts protons in catalytic triads and shuttles protons in carbonic anhydrase.',
    },
  ],
}
