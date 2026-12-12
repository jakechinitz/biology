import { fmt, num } from '../answers'
import { BODY_TEMPERATURE, GAS_CONSTANT } from '../constants'
import type { Topic } from '../types'

/** RT at 37 °C in kcal/mol (about 0.616) and kJ/mol (about 2.58). */
const RT_KCAL = (GAS_CONSTANT * BODY_TEMPERATURE) / 4184
const RT_KJ = (GAS_CONSTANT * BODY_TEMPERATURE) / 1000

/** Fraction in the higher state of a two-state system separated by dG (same units as rt). */
const upper = (dG: number, rt: number) => 1 / (1 + Math.exp(dG / rt))

export const proteinDynamics: Topic = {
  id: 'l1-protein-dynamics',
  level: 1,
  unit: 'proteins',
  title: 'Proteins move: shapes, switches and disorder',
  summary: 'A folded protein is a population of shapes weighted by Boltzmann factors, moving on every timescale from femtoseconds to seconds; a third of eukaryotic proteins have long stretches with no fixed shape at all.',
  prereqs: ['l1-protein-folding', 'l0-boltzmann'],
  minutes: 18,
  why: `A structure in a database is a still photograph, but the protein in a cell is never still. Its shapes interconvert
constantly, and which shapes are populated, and how fast they swap, is what lets an enzyme open and close around its
**substrate** (the molecule it works on) or a receptor switch on when a **hormone** (a signal molecule carried in the
blood, such as adrenaline or insulin) binds. Some proteins carry this to the limit and have no single shape at
all. This topic sets up allostery, enzyme kinetics and much of signalling.`,
  body: [
    {
      kind: 'text',
      md: `Picture a crowd photographed from above every second. Any one photo is sharp, but the crowd never holds still,
and over a minute you could tally what fraction of the time each spot was occupied. A protein is like that crowd: the
structures of the last two topics are single photos.

**An ensemble, not a shape.** A folded protein sits in a deep free-energy valley, but the valley floor has
dips and side pockets: slightly different arrangements of loops, side chains or whole domains. At any moment the
molecules in a test tube are spread across these **conformations**, and the collection is called an **ensemble**.

The Boltzmann factor (Level 0) sets the shares. Two conformations whose free energies differ by $\\Delta G$ are
populated in the ratio

$$\\frac{p_{\\text{higher}}}{p_{\\text{lower}}} = e^{-\\Delta G / k_BT}.$$

A state 1 $k_BT$ up holds about a quarter of the molecules (27% when there are just two states); one 5 $k_BT$ up holds
under 1%.`,
    },
    { kind: 'sim', sim: 'boltzmann', caption: 'Treat the two levels as two shapes of one protein. A gap of 1-3 kT leaves the upper shape well populated; binding something that lowers the upper shape\'s energy shifts the whole population.' },
    {
      kind: 'text',
      md: `Real examples sit right in this range. Cyclophilin A is an enzyme that speeds up the slow cis-trans switch of
the bond before a proline (from the amino-acids topic). In it, NMR shows minor conformations of active-site side chains
only about 1-2 kcal/mol (about 1.6-3.2 $k_BT$) above the main one, so they hold roughly 4-16% of the molecules. A crystal
structure, which shows the most populated shape, can miss them entirely, yet such **excited states** (minor,
higher-energy shapes) are often the ones that do the chemistry.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A protein is a population of shapes with Boltzmann weights. Anything that changes the free energy of one shape,
such as a bound molecule, a mutation or an added phosphate (cells switch many proteins by bolting a phosphate group
onto a side chain, a later topic), shifts the populations. That is how proteins switch, and it
is the basis of allostery.`,
    },
    {
      kind: 'text',
      md: `**Every timescale at once.** Protein motions span about sixteen powers of ten in time, from femtoseconds
(fs, $10^{-15}$ s) and picoseconds (ps, $10^{-12}$ s) to minutes. Each range needs its own way of watching:

- **infrared spectroscopy** finds which infrared frequencies a molecule absorbs, which are its bond vibrations;
- **NMR relaxation** (and its variant, relaxation dispersion) measures how fast the magnetic signals of atomic nuclei
  fade or shift, which depends on how the atoms around them move;
- **single-molecule** experiments follow one molecule at a time instead of averaging millions (Level 2);
- **hydrogen-deuterium exchange** soaks the protein in heavy water (deuterium is hydrogen with an extra neutron) and
  times how long each backbone N–H takes to swap its hydrogen, which it can only do when that part unfolds.

| Motion | Typical time | How it is seen |
|---|---|---|
| Bond vibrations | 10-100 fs (frequencies $10^{13}$-$10^{14}$ Hz) | infrared spectroscopy |
| Flickers of side-chain and backbone angles | ps to ns | NMR relaxation, simulations |
| Loop and domain motions, exchange between conformations | µs to ms | NMR relaxation dispersion |
| Large gated rearrangements (for example opening the entry pore of a proteasome, the cell's protein shredder) | seconds | NMR exchange, single molecules |
| Local unfolding that exposes buried backbone hydrogens | seconds to minutes and longer | hydrogen-deuterium exchange |

Small, fast motions are cheap and happen everywhere; large, slow ones need many contacts to break at once.`,
    },
    {
      kind: 'text',
      md: `The reason for the spread is the Boltzmann factor again, now applied to barriers. A motion that must climb a
barrier $\\Delta G^\\ddagger$ is slowed by $e^{-\\Delta G^\\ddagger/k_BT}$: every 2.3 $k_BT$ costs a factor of ten, and a barrier
30 $k_BT$ high slows a motion by $e^{30} \\approx 10^{13}$. A few weak contacts make a low barrier and a fast motion; a whole
domain held by dozens of contacts makes a high one.

Enzymes often **turn over** (complete one round of chemistry, the **catalytic cycle**, and reset) at the speed of these
motions. In cyclophilin A, the active site interconverts about 1,100 to
2,300 times a second, matching the catalytic cycle, and in many enzymes millisecond loop motions are what limit the
rate. The enzymes topic returns to this.`,
    },
    {
      kind: 'text',
      md: `**Proteins with no fixed shape.** Some proteins, or long stretches of them, never settle into one fold at all.
These **intrinsically disordered** regions behave like a flexible, constantly reshaping chain, an ensemble so broad
that no single structure describes it. They are common in eukaryotes and rare in bacteria: predicted disordered
stretches longer than 30 residues occur in about **33% of eukaryotic proteins, 4.2% of bacterial and 2% of archaeal**
ones.

Their sequences give them away, written here in the one-letter codes of the amino-acids topic: few oily or bulky
residues (W, C, F, I, Y, V, L, that is Trp, Cys, Phe, Ile, Tyr, Val, Leu, are scarce) and many charged or small polar
ones (A, R, G, Q, S, P, E, K: Ala, Arg, Gly, Gln, Ser, Pro, Glu, Lys), often with a high net charge that pushes the chain apart. Without an oily core there is nothing
to fold around.`,
    },
    {
      kind: 'text',
      md: `Disorder is often a feature. Many disordered regions fold only when they bind a partner (**coupled folding and
binding**), and one region can fold differently onto different partners. Two proteins that guard against cancer both
work this way: p53, which halts cell division when DNA is damaged, and BRCA1, a DNA-repair protein whose inherited
defects raise the risk of breast cancer. Both carry large disordered regions through which they make many of their
contacts. Disorder also has a dark side: α-synuclein (a small protein of nerve endings) and tau (which normally binds the
internal fibres of nerve cells), both disordered, are the proteins that aggregate in Parkinson's and Alzheimer's
disease.`,
    },
    {
      kind: 'text',
      md: `**Condensates.** Cells also have compartments with no membrane: the **nucleolus**, a dense patch inside the
nucleus where ribosomes are assembled; **stress granules**, clumps of RNA and protein that appear when a cell is
stressed, for example by heat; and **P bodies**, clumps where messenger RNAs are stored or destroyed. In 2009 Brangwynne,
Hyman and colleagues showed that P granules in the embryos of *C. elegans* (a millimetre-long roundworm used as a
laboratory animal) behave like liquid droplets,
separating from the cytoplasm as oil does from water. The proposed mechanism is **phase separation**: molecules with
many weak sticky sites, often disordered regions or RNA, attract each other just enough to form a dense liquid phase,
as a few-$k_BT$ interaction repeated many times can do. Such droplets can grow to micrometres.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Condensates are real, but much about them is open. The usual tests are a round shape, droplets fusing,
**fluorescence recovery after photobleaching** (tag the protein with a glowing label, bleach a spot with a laser, and
time how fast unbleached molecules move back in; Level 2) and dissolving with the alcohol 1,6-hexanediol. They are often
taken as proof of phase separation, yet each can arise
in other ways: proteins that bind stably to clustered sites can show the same recovery, and hexanediol has side effects
of its own. Many studies relied on **over-expressed** proteins (cells engineered to make far more of the protein than normal),
and for most condensates, evidence that phase separation does a job at natural levels is still thin. Treat "this protein phase-separates in cells" as a hypothesis to test.`,
    },
    {
      kind: 'text',
      md: `Later topics build directly on the ensemble view: allostery (two states whose balance a ligand tips), enzymes
(motions that carry a catalytic cycle), Level 2's single-molecule and fluorescence methods that watch motion, and
Level 8, where AlphaFold predicts one structure but not the ensemble around it.`,
    },
  ],
  worked: {
    problem: `A receptor has a closed (inactive) and an open (active) shape. The open shape lies 2 kcal/mol above the closed
one. What fraction is open at 37 °C ($k_BT = 0.616$ kcal/mol)? A hormone binds only the open shape and lowers its free
energy by 3 kcal/mol. What fraction is open now?`,
    steps: [
      'Without hormone: $\\Delta G/k_BT = 2/0.616 = 3.25$. Ratio open/closed $= e^{-3.25} = 0.039$.',
      'Fraction open $= 0.039/(1 + 0.039) \\approx 0.037$, about 4%.',
      'With hormone bound, the open shape is $2 - 3 = -1$ kcal/mol relative to closed: ratio $= e^{+1/0.616} = e^{1.62} \\approx 5.1$.',
      'Fraction open $= 5.1/6.1 \\approx 0.84$.',
    ],
    answer: `About 4% open at rest, 84% with the hormone bound. The hormone did not build the active shape; it already
existed. Binding shifted the population toward it, which is the core idea of allostery.`,
  },
  problems: [
    {
      id: 'two-state-fraction',
      make(rng) {
        const useKcal = rng.next() < 0.5
        const dG = useKcal ? rng.pick([0.5, 1, 1.5, 2, 3]) : rng.pick([1, 2.5, 5, 7.5, 10])
        const rt = useKcal ? RT_KCAL : RT_KJ
        const unit = useKcal ? 'kcal/mol' : 'kJ/mol'
        const answer = 100 * upper(dG, rt)
        return {
          kind: 'numeric',
          prompt: `A protein switches between two conformations; the minor one lies ${dG} ${unit} above the major one. At 37 °C
($RT = ${rt.toFixed(3)}$ ${unit}), what percentage of the molecules are in the minor conformation?`,
          answer,
          unit: '%',
          solution: `Ratio minor/major $= e^{-${dG}/${rt.toFixed(3)}} = ${fmt(Math.exp(-dG / rt))}$. Fraction $= r/(1+r) \\approx$ ${num(answer)}%.`,
          hint: 'Convert the ratio into a fraction: r/(1 + r).',
        }
      },
    },
    {
      id: 'deltaG-from-population',
      make(rng) {
        const pct = rng.pick([1, 2, 5, 10, 20, 30])
        const p = pct / 100
        const answer = RT_KJ * Math.log((1 - p) / p)
        return {
          kind: 'numeric',
          prompt: `NMR shows that a minor conformation of an enzyme holds ${pct}% of the molecules at 37 °C. How far above the
major conformation is its free energy, in kJ/mol? ($RT = ${RT_KJ.toFixed(2)}$ kJ/mol.)`,
          answer,
          unit: 'kJ/mol',
          solution: `Ratio major/minor $= ${100 - pct}/${pct} = ${fmt((1 - p) / p)}$. $\\Delta G = RT \\ln(${fmt((1 - p) / p)}) \\approx$ ${num(answer)} kJ/mol
(${fmt(answer / RT_KJ)} $k_BT$).`,
        }
      },
    },
    {
      id: 'barrier-slowdown',
      make(rng) {
        const dkT = rng.pick([2.3, 5, 10, 20, 30])
        const answer = Math.exp(dkT)
        return {
          kind: 'numeric',
          prompt: `Two motions of a protein have the same attempt rate, but one must climb a barrier ${dkT} $k_BT$ higher than the
other. How many times slower is it?`,
          answer,
          unit: '×',
          solution: `Rates go as $e^{-\\Delta G^\\ddagger/k_BT}$, so the ratio is $e^{${dkT}} \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'lifetime-from-rate',
      make(rng) {
        const k = rng.pick([200, 1140, 2260, 6000, 50])
        const answer = 1000 / k
        return {
          kind: 'numeric',
          prompt: `NMR measures that two conformations of an enzyme interconvert with a rate constant of ${k} per second. What is
the average time between switches, in milliseconds?`,
          answer,
          unit: 'ms',
          solution: `Mean time $= 1/k = 1/${k}$ s ≈ ${num(answer)} ms.`,
        }
      },
    },
    {
      id: 'disorder-count',
      make(rng) {
        const cases = [
          { org: 'a eukaryote with 20,000 proteins (human-sized)', n: 20000, f: 0.33 },
          { org: 'a eukaryote with 6,000 proteins (yeast-sized)', n: 6000, f: 0.33 },
          { org: 'a bacterium with 4,300 proteins (E. coli-sized)', n: 4300, f: 0.042 },
          { org: 'an archaeon with 2,500 proteins', n: 2500, f: 0.02 },
        ]
        const c = rng.pick(cases)
        const answer = c.n * c.f
        return {
          kind: 'numeric',
          prompt: `Long disordered stretches (over 30 residues) are predicted in about 33% of eukaryotic, 4.2% of bacterial and 2% of
archaeal proteins. Using the right average, about how many proteins of ${c.org} have one?`,
          answer,
          unit: 'proteins',
          solution: `${c.n} × ${c.f} ≈ ${num(answer)}. (Domain averages; individual species vary.)`,
        }
      },
    },
    {
      id: 'order-timescales',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these protein motions from fastest to slowest.',
          items: [
            'A bond vibration',
            'A side-chain angle flicker',
            'A loop swinging over an enzyme\'s active site',
            'A proteasome gate opening',
          ],
          solution: 'Bond vibrations take 10-100 fs; side-chain flickers ps to ns; loop motions µs to ms; gated rearrangements such as the proteasome entry pore seconds.',
        }
      },
    },
    {
      id: 'disordered-sequence',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which stretch of sequence is most likely to be intrinsically disordered?',
          options: [
            'SEKPGSEEKRPSGQESKPE (rich in S, E, K, P, G; almost no large oily residues)',
            'LIVFWLAVYICLLFVIAWL (almost all large oily residues)',
            'AEELLKKLIEFAKKLWEEV (oily residues spaced every 3-4 positions)',
            'CVYWCFICNIYWVCLFTI (oily residues and several cysteines)',
          ],
          correct: 0,
          solution: 'Disorder goes with few oily residues and many charged or small polar ones (A, R, G, Q, S, P, E, K), often with a high net charge. The oily stretch looks like a membrane helix, and the spaced pattern like an amphipathic helix.',
        }
      },
    },
    {
      id: 'condensate-evidence',
      make() {
        return {
          kind: 'choice',
          prompt: 'A protein forms round fluorescent spots in cells that recover quickly after photobleaching. What can you conclude?',
          options: [
            'The spots are consistent with phase separation but do not prove it: stable binding to clustered sites can look the same.',
            'The spots must be liquid droplets formed by phase separation, since only liquids recover after bleaching.',
            'The spots must be solid aggregates, because liquids cannot hold a round shape inside a cell.',
            'The protein must be membrane-bound, since only membranes create compartments in cells.',
          ],
          correct: 0,
          solution: 'Roundness, fusion and fluorescence recovery are all consistent with liquid droplets but none is sufficient on its own; small spots look round in any microscope, and bound molecules exchanging with a pool also recover. Testing at natural expression levels, and by other means, is needed.',
        }
      },
    },
    {
      id: 'crystal-snapshot',
      make() {
        return {
          kind: 'choice',
          prompt: 'An enzyme\'s crystal structure shows its active-site loop closed. NMR in solution finds the loop open in 8% of molecules. Which statement is right?',
          options: [
            'Both are correct: the protein is an ensemble, and the crystal shows its most populated state, about 1.5 kcal/mol below the open one.',
            'The NMR must be wrong, because a protein has one structure, the one in the crystal.',
            'The crystal must be wrong, because proteins in solution are completely unstructured.',
            'The open state cannot matter for function because it holds less than 10% of the molecules.',
          ],
          correct: 0,
          solution: `Populations of 92:8 mean $\\Delta G = RT \\ln(92/8) \\approx 0.616 \\times 2.44 \\approx 1.5$ kcal/mol. Minor states like this are
often the ones that catalyse or bind.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Bhabha, Biel & Fraser 2015, "Keep on Moving: Discovering and Perturbing the Conformational Dynamics of Enzymes", Accounts of Chemical Research 48:423',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4334266/',
      detail: 'Fig. 1: ps-ns torsion-angle motions; µs loop motions (ubiquitin); ms loop motions often rate-limiting for catalysis; seconds for archaeal proteasome gate. Cyclophilin A: exchange rates 1140 and 2260 s⁻¹; minor states ≈ 1-2 kcal/mol higher; catalytic cycle governed by intrinsic dynamics.',
    },
    {
      title: 'Archives of Biochemistry and Biophysics 628:71 (2017), Table 1: NMR methods for protein dynamics',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5545153/table/T1',
      detail: 'Spin relaxation ps-ns; CPMG relaxation dispersion µs-ms (kex ≈ 200-6000 s⁻¹); EXSY ms-s; H/D exchange seconds-minutes.',
    },
    {
      title: 'Wikipedia, "Molecular vibration"',
      url: 'https://en.wikipedia.org/wiki/Molecular_vibration',
      detail: 'Vibrational frequencies from below 10¹³ Hz to about 10¹⁴ Hz.',
    },
    {
      title: 'Wikipedia, "Protein dynamics"',
      url: 'https://en.wikipedia.org/wiki/Protein_dynamics',
      detail: 'Proteins populate ensembles of conformations; populated states are deep wells and transition rates depend on barrier heights; domain hinge motions linked to catalysis.',
    },
    {
      title: 'Wikipedia, "Intrinsically disordered proteins"',
      url: 'https://en.wikipedia.org/wiki/Intrinsically_disordered_proteins',
      detail: 'Long (>30 residue) disordered segments in ≈ 2.0% of archaeal, 4.2% of bacterial and 33.0% of eukaryotic proteins (DISOPRED2); disorder-promoting A, R, G, Q, S, P, E, K and order-promoting W, C, F, I, Y, V, L, N; high net charge; coupled folding and binding; p53, BRCA1, α-synuclein, tau.',
    },
    {
      title: 'Wikipedia, "Biomolecular condensate"',
      url: 'https://en.wikipedia.org/wiki/Biomolecular_condensate',
      detail: 'Membraneless compartments (nucleoli, stress granules, P-bodies); P granules separate from cytoplasm like oil from water (Brangwynne et al. 2009); multivalent interactions of disordered proteins; droplets up to micrometres; liquid vs gel vs solid hard to distinguish in cells.',
    },
    {
      title: 'McSwiggen, Mir, Darzacq & Tjian 2019, "Evaluating phase separation in live cells: diagnosis, caveats, and functional consequences", Genes & Development 33:1619',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6942051',
      detail: 'Roundness and fusion are not sufficient evidence; FRAP recovery also occurs with stable binding; 1,6-hexanediol has side effects; most studies used over-expression; in vivo evidence for function at endogenous levels is lacking.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 7, Two-State Systems (conformational states and their Boltzmann populations)' },
  ],
  media: ['protein-folding-md-six-microseconds'],
}
