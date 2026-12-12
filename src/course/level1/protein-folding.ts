import { fmt, num } from '../answers'
import { BODY_TEMPERATURE, GAS_CONSTANT } from '../constants'
import type { Topic } from '../types'

/** RT at 37 °C in kcal/mol (about 0.616); 1 kcal = 4.184 kJ exactly. */
const RT_KCAL = (GAS_CONSTANT * BODY_TEMPERATURE) / 4184
/** Age of the universe in seconds: 13.8 billion years (Wikipedia, Age of the universe) × 3.156e7 s per year. */
const UNIVERSE_S = 13.8e9 * 365.25 * 86400

export const proteinFolding: Topic = {
  id: 'l1-protein-folding',
  level: 1,
  unit: 'proteins',
  title: 'Folding: from chain to shape',
  summary: 'A chain finds one shape among about 10⁹⁵ by sliding down a funnelled landscape in microseconds to seconds; the result is stable by only 5-15 kcal/mol, a small difference of large terms.',
  prereqs: ['l1-protein-structure', 'l0-hydrophobic'],
  minutes: 20,
  why: `A newly made protein is a floppy chain, yet within milliseconds it usually settles into one precise shape. How it
finds that shape among astronomically many, and why the shape is only just stable, explains a great deal: why a single
**mutation** (a change in the gene that swaps one amino acid for another) can cause disease, why cells need helper
proteins called chaperones, and how misfolded proteins clump into the sticky fibres, called amyloid, of Alzheimer's
and Parkinson's disease.`,
  body: [
    {
      kind: 'text',
      md: `Boil an egg and the clear, runny white turns solid and opaque. Its proteins have unfolded in the heat and
tangled with each other, and no amount of cooling will untangle them. Inside a cell the opposite happens all the time:
freshly made chains fold into their working shapes and stay apart. This topic is about how.

**The sequence holds the instructions.** In the 1950s and 1960s Christian Anfinsen unfolded the enzyme
ribonuclease A (which cuts RNA) with chemicals and showed that it refolded into its active shape once they were removed,
with nothing else present. The conclusion, now called **Anfinsen's dogma**, is that the **native fold** (the working
shape) is the chain's free-energy minimum under cellular conditions, so the sequence alone specifies it. He shared the 1972 Nobel Prize in Chemistry for
this work.`,
    },
    {
      kind: 'text',
      md: `**Levinthal's paradox**, named after the molecular biologist Cyrus Levinthal who posed it. Count the shapes. A
100-residue chain has 200 backbone angles (a φ and a ψ per residue). If each angle has just three comfortable settings,
there are $3^{200} \\approx 3 \\times 10^{95}$ **conformations** (distinct shapes of the same chain). Sampling
one every $10^{-13}$ s, about the period of the fastest molecular vibrations, a blind search would take
$3 \\times 10^{82}$ s.

The universe is $4 \\times 10^{17}$ s old. Real proteins fold in microseconds to seconds.`,
    },
    {
      kind: 'text',
      md: `The way out is that the search is not blind. Each local choice that moves toward the native structure is
slightly favoured, by an energy of the order of a few $k_BT$, and Zwanzig, Szabo and Bagchi showed in 1992 that such a
bias shrinks the search time from astronomical to biological. Partial progress is kept instead of thrown away, the way
a ball rolls down a valley instead of trying every point on a map.

The picture is an **energy landscape shaped like a funnel**. The width of the funnel at a given height counts the
conformations with that free energy: many at the top, one at the bottom. Folding is a descent with many routes,
through local helices and turns forming, oily side chains collapsing together, and the final packing locking in.`,
    },
    {
      kind: 'media',
      id: 'protein-folding-funnel-stony-brook',
      caption: 'An animation, not footage: a schematic chain folds beside its funnel-shaped energy landscape. Notice that as the chain goes down the funnel, its energy drops and the number of shapes still open to it narrows.',
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A protein does not search its shapes; it slides downhill. A small bias at every step turns an impossible random
search into a funnel, so the folding time is set by the roughness of the slope, not by the number of shapes.`,
    },
    {
      kind: 'text',
      md: `**How fast?** The time-scales span more than ten powers of ten. In the table a **peptide** is a short chain of
amino acids; a **β-hairpin** is two strands joined by a tight U-turn; Trp-cage is a 20-residue mini-protein designed in
the lab; and the villin headpiece is a small, separately folding piece of villin, a protein from the lining
of the gut. A **mutant** is a version with one or more residues changed.

| Event | Time |
|---|---|
| A helix forms in a peptide | about 100 ns |
| A β-turn or hairpin forms | about 1 µs |
| Trp-cage (20 residues), among the fastest folders | about 4 µs |
| Villin headpiece (35 residues) | about 4 µs (a mutant 1.7 µs) |
| A typical small single-domain protein | about 10-100 ms |
| A wrong proline isomer must switch first | 10-100 s |
| The slowest folders, in the test tube | minutes to hours |

Kubelka, Hofrichter and Eaton estimated a "speed limit" of about $N/100$ µs for a chain of $N$ residues: 1 µs for a
100-residue protein. The fastest folders come within a factor of about 5 to 20 of it; typical proteins fold ten thousand
or more times more slowly, held up by barriers on their path.`,
    },
    {
      kind: 'text',
      md: `**Only just stable.** The free energy of unfolding of a typical folded protein lies between 5 and 15 kcal/mol
(21 to 63 kJ/mol). At 37 °C, where $k_BT = 0.62$ kcal/mol, that is only about **8 to 24 $k_BT$**: the equivalent of a
handful of hydrogen bonds, for a molecule held together by hundreds of contacts.`,
    },
    {
      kind: 'text',
      md: `It is small because it is a difference of two large terms. Folding costs a great deal of chain entropy: pinning a
residue's φ and ψ to one region of the Ramachandran plot costs about 1 kcal/mol, so a 100-residue chain pays about
100 kcal/mol to become ordered. Burying oily side chains (the hydrophobic effect, about 4 $k_BT$ per nm² hidden), forming
backbone hydrogen bonds and packing atoms closely pay that back, plus about 10 more. The net is roughly a tenth of the
gross.

The consequence is fragility. An oily side chain is built of CH₂ and CH₃ groups (a carbon carrying two or three
hydrogens). Across 138 measured mutations, each buried CH₂ or CH₃ group removed cost about
1.1 kcal/mol of stability on average, so shortening a buried leucine to alanine (three such groups) costs about
3 kcal/mol, nearly a third of the margin of a 10 kcal/mol protein. A few such mutations unfold it, and many disease
mutations act exactly this way.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Folding stability: about 5-15 kcal/mol, 8-24 $k_BT$.** Even a well-folded protein spends a fraction
$e^{-\\Delta G/k_BT}$ of its time unfolded: about $10^{-7}$ at 10 kcal/mol. Over the millions of molecules in a cell, some
are always partly open.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Which term dominates the favourable side is still argued. The classic view (the chemist Walter Kauzmann's) is the
hydrophobic effect; Rose and colleagues argue that backbone hydrogen bonding matters at least as much. Why proteins are
so marginally stable is also debated: one view is that evolution has no reason to push stability higher than function
needs, and flexibility and **turnover** (cells constantly destroy proteins and make new ones) may favour a small margin.`,
    },
    {
      kind: 'text',
      md: `**Chaperones.** The cytoplasm is crowded, and a chain that has not yet folded shows oily patches that can stick to
other half-folded chains, as the egg-white proteins did in the pan. **Chaperones** are proteins that bind exposed oily
segments and stop that clumping. The best studied is a **chaperonin**, a chaperone shaped like a barrel: GroEL of
*E. coli*, two stacked rings of seven subunits forming a chamber that a single chain can fold in, capped by a lid, the
smaller ring GroES.

About 250 of *E. coli*'s roughly 2,400 **cytosolic** proteins (those that live free in the cell's fluid, the cytosol,
rather than in a membrane) interact with GroEL, 85 of them
depend on it strictly, and cells cannot live without it.

Chaperones do not carry the information for the fold. They give a chain another chance, out of harm's way, and the
shape it reaches is still the one its sequence specifies, so Anfinsen's dogma survives.`,
    },
    {
      kind: 'text',
      md: `**Misfolding and amyloid.** Some chains have a second deep valley in their landscape. In **amyloid**, many copies
of a protein stack into long fibrils 7 to 13 nm across, made of β-strands that run across the fibril axis, 0.47 nm apart,
in sheets about 1 nm apart (the cross-β structure). Thirty-seven human proteins are known to form amyloid in disease,
among them amyloid-β (a fragment cut from a membrane protein that nerve cells make in quantity) in Alzheimer's disease, α-synuclein (a small protein
of nerve endings) in Parkinson's disease, transthyretin (TTR, a blood protein that carries thyroid hormone) in TTR
amyloidosis, and amylin (a hormone released with insulin) in type 2 diabetes. **Prions** are the extreme case: a
misfolded form that converts normal copies to its own shape, so the misfolding spreads like an infection (it causes
mad cow disease).

Amyloid is not always harmful. Bacteria use amyloid curli fibres to build **biofilms** (slimy mats of bacteria stuck to
a surface), and spider silk and some stored hormones are amyloid-like too.`,
    },
    {
      kind: 'text',
      md: `Later levels build on this: AlphaFold (Level 8), an AI system, predicts the bottom of the funnel from sequence but
not the path down; GFP (Level 2), a jellyfish protein that glows green and is used to light up other proteins, must fold
before it glows; and the TTR case (Level 9) compares four ways to stop a protein misfolding.`,
    },
  ],
  worked: {
    problem: `Repeat Levinthal's estimate for a 100-residue chain: two backbone angles per residue, three settings per angle,
one conformation tried every $10^{-13}$ s. How long would a blind search through all conformations take, compared with the
age of the universe (13.8 billion years)?`,
    steps: [
      'Angles: $2 \\times 100 = 200$. Conformations: $3^{200}$.',
      '$\\log_{10} 3^{200} = 200 \\times 0.477 = 95.4$, so $3^{200} \\approx 2.7 \\times 10^{95}$.',
      'Time: $2.7 \\times 10^{95} \\times 10^{-13}$ s $= 2.7 \\times 10^{82}$ s.',
      'Age of the universe: $13.8 \\times 10^9 \\times 3.16 \\times 10^7$ s $\\approx 4.4 \\times 10^{17}$ s.',
      'Ratio: $2.7 \\times 10^{82} / 4.4 \\times 10^{17} \\approx 6 \\times 10^{64}$.',
    ],
    answer: `About $3 \\times 10^{82}$ s, some $10^{65}$ times the age of the universe. Since real proteins fold in
microseconds to seconds, folding cannot be a blind search; it must be guided downhill.`,
  },
  problems: [
    {
      id: 'levinthal',
      make(rng) {
        const n = rng.pick([30, 50, 80, 100, 150])
        const states = rng.pick([2, 3])
        const rate = rng.pick([1e12, 1e13])
        const conformations = states ** (2 * n)
        const answer = conformations / rate
        return {
          kind: 'numeric',
          prompt: `A ${n}-residue chain has two backbone angles per residue, each with ${states} allowed settings. Trying one
conformation every ${num(1 / rate)} s, how many seconds would a blind search through all of them take?`,
          answer,
          unit: 's',
          solution: `Conformations: $${states}^{${2 * n}} \\approx$ ${num(conformations)}. Time: ${num(conformations)} × ${num(1 / rate)} ≈ ${num(answer)} s.
For comparison, the universe is about ${num(UNIVERSE_S, 2)} s old.`,
          hint: 'Count the angles (2 per residue), raise the settings to that power, then divide by the trial rate.',
        }
      },
    },
    {
      id: 'fraction-unfolded',
      make(rng) {
        const dG = rng.pick([4, 5, 7, 10, 12, 15])
        const answer = Math.exp(-dG / RT_KCAL)
        return {
          kind: 'numeric',
          prompt: `A protein's free energy of unfolding is ${dG} kcal/mol. At 37 °C ($RT = ${RT_KCAL.toFixed(3)}$ kcal/mol), what fraction of
the molecules are unfolded at equilibrium? (Treat folding as two-state; the fraction is small, so take $e^{-\\Delta G/RT}$.)`,
          answer,
          solution: `$\\Delta G/RT = ${dG}/${RT_KCAL.toFixed(3)} \\approx ${fmt(dG / RT_KCAL)}$. Fraction $\\approx e^{-${fmt(dG / RT_KCAL)}} \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'mutation-effect',
      make(rng) {
        const ddG = rng.pick([1, 1.5, 2, 2.5, 3, 4])
        const answer = Math.exp(ddG / RT_KCAL)
        return {
          kind: 'numeric',
          prompt: `A mutation removes a buried side-chain group and lowers a protein's folding stability by ${ddG} kcal/mol. By what
factor does the fraction of unfolded molecules rise at 37 °C ($RT = ${RT_KCAL.toFixed(3)}$ kcal/mol), while it stays small?`,
          answer,
          unit: '×',
          solution: `The unfolded fraction goes as $e^{-\\Delta G/RT}$, so it rises by $e^{${ddG}/${RT_KCAL.toFixed(3)}} \\approx$ ${num(answer)}-fold.
More unfolded molecules means more chances to aggregate or be destroyed.`,
        }
      },
    },
    {
      id: 'net-vs-gross',
      make(rng) {
        const n = rng.pick([60, 100, 150, 200])
        const net = rng.pick([5, 8, 10, 12, 15])
        const gross = n * 1 + net
        const answer = (100 * net) / gross
        return {
          kind: 'numeric',
          prompt: `Folding a ${n}-residue protein costs about 1 kcal/mol of chain entropy per residue. Its net stability is
${net} kcal/mol. How large must the favourable contributions (burial, hydrogen bonds, packing) be, and what percentage of
them is left over as net stability? Give the percentage.`,
          answer,
          unit: '%',
          solution: `Cost: ${n} × 1 = ${n} kcal/mol. Favourable terms: ${n} + ${net} = ${gross} kcal/mol. Net share: ${net}/${gross} ≈ ${num(answer)}%.
A change of a few per cent in either large term can unfold the protein.`,
        }
      },
    },
    {
      id: 'speed-limit',
      make(rng) {
        const n = rng.pick([35, 64, 80, 100, 120])
        const measuredMs = rng.pick([0.01, 1, 27, 100])
        const limitUs = n / 100
        const answer = (measuredMs * 1000) / limitUs
        return {
          kind: 'numeric',
          prompt: `The folding "speed limit" is about $N/100$ µs for $N$ residues. A ${n}-residue protein folds in ${measuredMs} ms.
How many times slower than the speed limit is it?`,
          answer,
          unit: '×',
          solution: `Limit: ${n}/100 = ${fmt(limitUs)} µs. Measured: ${measuredMs} ms $=$ ${num(measuredMs * 1000)} µs. Ratio ≈ ${num(answer)}.`,
          hint: '1 ms = 1000 µs.',
        }
      },
    },
    {
      id: 'levinthal-resolution',
      make() {
        return {
          kind: 'choice',
          prompt: 'What resolves Levinthal\'s paradox?',
          options: [
            'Folding is biased downhill: small energy preferences for native-like local structure keep partial progress, so the chain never searches blindly.',
            'Proteins are much shorter than Levinthal assumed, so the number of conformations is actually small.',
            'Chaperones hold the information for each fold and steer every protein straight to it.',
            'Each backbone angle has only one allowed setting, so there is just one conformation to find.',
          ],
          correct: 0,
          solution: 'The count of conformations really is astronomical. The search is fast because the landscape is funnelled: a bias of a few kT per local choice (Zwanzig, Szabo and Bagchi 1992) turns it into a descent. Chaperones help some proteins avoid clumping but do not encode the fold.',
        }
      },
    },
    {
      id: 'chaperone-role',
      make() {
        return {
          kind: 'choice',
          prompt: 'What does the chaperonin GroEL do for the proteins that need it?',
          options: [
            'It encloses a single chain so it can fold without sticking to other half-folded chains; the final shape is still set by the sequence.',
            'It reads the protein\'s sequence and bends the chain into the correct shape by force.',
            'It adds the hydrogen bonds that the chain cannot make on its own.',
            'It cuts misfolded chains apart so their amino acids can be reused.',
          ],
          correct: 0,
          solution: 'GroEL\'s double ring forms a chamber, capped by GroES, where one chain can fold in isolation. It prevents aggregation and gives repeated chances; it does not specify the fold. Destroying proteins is the job of proteases such as the proteasome.',
        }
      },
    },
    {
      id: 'amyloid',
      make() {
        return {
          kind: 'choice',
          prompt: 'What is the structure of an amyloid fibril?',
          options: [
            'β-strands from many copies of a protein stack across the fibril axis, about 0.47 nm apart, in sheets about 1 nm apart (cross-β).',
            'α-helices from many copies coil around each other into a rope, like a coiled coil.',
            'Unfolded chains tangle randomly into an amorphous clump with no regular structure.',
            'Correctly folded copies of the protein stick together side by side through their surfaces.',
          ],
          correct: 0,
          solution: 'Amyloid gives two X-ray signals, at 4.7 Å (strand spacing) and 10 Å (sheet spacing): a highly ordered cross-β fibril 7-13 nm wide, not a random clump.',
        }
      },
    },
    {
      id: 'why-fragile',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain why a single point mutation (one residue changed) can unfold a protein held together by hundreds of contacts.',
          modelAnswer: `A protein's stability is a small difference between large terms: about 1 kcal/mol of chain entropy per
residue is lost on folding, and burial, hydrogen bonds and packing pay it back with only 5-15 kcal/mol to spare. Truncating
one buried oily side chain (leucine to alanine, say) costs about 3 kcal/mol, a large share of that margin, and the fraction unfolded grows exponentially
as the margin shrinks. So one change can tip the balance even though most contacts are untouched.`,
          rubric: [
            'Net stability is small (5-15 kcal/mol, about 8-24 kT)',
            'It is the difference of large opposing terms (entropy cost vs burial, hydrogen bonds, packing)',
            'A single mutation can remove a few kcal/mol, a large fraction of the margin',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Anfinsen\'s dogma"',
      url: 'https://en.wikipedia.org/wiki/Anfinsen%27s_dogma',
      detail: 'From Anfinsen\'s ribonuclease A work (papers 1957, 1961, 1973; 1972 Nobel Prize in Chemistry); uniqueness, stability, kinetic accessibility; chaperones do not change the final state; prions as an exception.',
    },
    {
      title: 'Wikipedia, "Levinthal\'s paradox"',
      url: 'https://en.wikipedia.org/wiki/Levinthal%27s_paradox',
      detail: '100 residues, 200 φ/ψ angles, three stable settings each, 3²⁰⁰ conformations; longer than the age of the universe; small proteins fold in ms or µs; funnel-like landscape.',
    },
    {
      title: 'Zwanzig, Szabo & Bagchi 1992, "Levinthal\'s paradox", PNAS 89:20',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC48166/',
      detail: 'A small energy bias against locally unfavourable configurations, of the order of a few kT, reduces Levinthal\'s time to a biologically significant size.',
    },
    {
      title: 'Wikipedia, "Molecular vibration"',
      url: 'https://en.wikipedia.org/wiki/Molecular_vibration',
      detail: 'Vibrational frequencies from below 10¹³ Hz to about 10¹⁴ Hz.',
    },
    {
      title: 'Wikipedia, "Age of the universe"',
      url: 'https://en.wikipedia.org/wiki/Age_of_the_universe',
      detail: '13.8 billion years.',
    },
    {
      title: 'Wikipedia, "Protein folding"',
      url: 'https://en.wikipedia.org/wiki/Protein_folding',
      detail: 'Helices form in ≈ 100 ns, β-turns ≈ 1 µs; fastest folding within a few µs; ms typical; slowest folders minutes to hours in vitro; funnelled landscapes; amyloid in Alzheimer\'s, Parkinson\'s, Huntington\'s.',
    },
    {
      title: 'Kubelka, Hofrichter & Eaton 2004, "The protein folding \'speed limit\'", Current Opinion in Structural Biology 14:76',
      url: 'https://www.medschool.lsuhsc.edu/biochemistry/Courses/Biochemistry201/Chiu/cosb04-14-76-foldingspeed_jank.pdf',
      detail: 'Speed limit ≈ N/100 µs; Table 2: Trp-cage (20 residues) 4.1 µs; villin headpiece subdomain (35 residues) 4.3 µs, fast mutant 1.7 µs.',
    },
    {
      title: 'Wikipedia, "Peptide bond"',
      url: 'https://en.wikipedia.org/wiki/Peptide_bond',
      detail: 'Conformational folding typically 10-100 ms; cis-trans proline isomerisation 10-100 s.',
    },
    {
      title: 'Rose, Fleming, Banavar & Maritan 2006, "A backbone-based theory of protein folding", PNAS 103:16623',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1636505',
      detail: 'Folding ΔG for hundreds of proteins between −5 and −15 kcal/mol; restricting a residue\'s φ,ψ to the β region costs ≈ 1 kcal/mol; backbone hydrogen bonds 1-2 kcal/mol each; argues hydrogen bonding over Kauzmann\'s hydrophobic view.',
    },
    {
      title: 'Martin & Vila, "The Marginal Stability of Proteins: How Jiggling and Wiggling of Atoms are Connected to Neutral Evolution" (arXiv 1907.07524)',
      url: 'https://arxiv.org/pdf/1907.07524v4',
      detail: 'Average denaturation free energy of nine monomeric globular proteins ≈ 11 ± 3 kcal/mol; marginal stability discussed in an evolutionary context.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the energy scale associated with the hydrophobic effect?"',
      url: 'https://book.bionumbers.org/what-is-the-energy-scale-associated-with-the-hydrophobic-effect/',
      detail: '≈ 4 kT per nm² of nonpolar surface (as in the Level 0 topic).',
    },
    {
      title: 'Pace et al. (2011), "Contribution of hydrophobic interactions to protein stability", Journal of Molecular Biology 408:514-528',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3086625',
      detail: '138 hydrophobic deletion mutants in 11 proteins: burying a –CH₂– group contributes 1.1 ± 0.5 kcal/mol on average (Leu → Ala 1.1 ± 0.4 per –CH₂–).',
    },
    {
      title: 'Stan, Lorimer & Thirumalai, "Friends in need: how chaperonins recognize and remodel proteins that require folding assistance" (arXiv 2211.08623)',
      url: 'https://arxiv.org/pdf/2211.08623',
      detail: '252 of ≈ 2400 cytosolic E. coli proteins interact with GroEL; 85 stringent substrates; absence of chaperonin is fatal.',
    },
    {
      title: 'BioNumbers BNID 110579: proteins specifically associated with GroEL (Kerner et al. 2005, Cell)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110579',
      detail: '≈ 250 proteins reproducibly associated with GroEL at 30 °C and 37 °C.',
    },
    {
      title: 'Wikipedia, "GroEL"',
      url: 'https://en.wikipedia.org/wiki/GroEL',
      detail: 'Two stacked heptameric rings (14 subunits); ATP binds the equatorial domain.',
    },
    {
      title: 'Wikipedia, "Amyloid"',
      url: 'https://en.wikipedia.org/wiki/Amyloid',
      detail: 'Fibrils 7-13 nm in diameter; X-ray signals at 4.7 and 10 Å; 37 human proteins form amyloid in disease; Aβ, α-synuclein, transthyretin, IAPP; functional amyloids: curli, spider silk, PMEL, pituitary hormone granules.',
    },
  ],
  media: ['protein-folding-md-six-microseconds', 'protein-folding-explained-deepmind', 'lindquist-protein-folding-disease'],
}
