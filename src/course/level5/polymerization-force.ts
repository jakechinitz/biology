import { fmt, num } from '../answers'
import { ROOM_TEMPERATURE, kT_pNnm } from '../constants'
import type { Topic } from '../types'

/** kT at room temperature, rounded as shown in prompts: 4.1 pN·nm. */
const KT = Number(kT_pNnm(ROOM_TEMPERATURE).toFixed(1))
/** Length added per actin subunit (Footer et al. 2007: 2.7 nm). */
const ACTIN_STEP = 2.7
/** Tip advance per tubulin dimer for a 13-protofilament microtubule, nm (8 nm / 13), rounded as shown. */
const MT_STEP = 0.62

const FILAMENTS = [
  { name: 'an actin filament', step: ACTIN_STEP, cc: 0.12, cs: [1, 5, 10, 20, 50] },
  { name: 'a microtubule', step: MT_STEP, cc: 5, cs: [7, 10, 15, 20] },
]

export const polymerizationForce: Topic = {
  id: 'l5-polymerization-force',
  level: 5,
  unit: 'filaments',
  title: 'Pushing by growing: the Brownian ratchet',
  summary: 'A filament growing against a load can add a subunit only when thermal motion opens a gap; the load makes that exponentially rare, so growth stalls at F = (kT/δ) ln(c/cc), a few piconewtons per filament. This is how actin pushes the front of a cell and propels Listeria.',
  prereqs: ['l5-treadmilling', 'l0-boltzmann'],
  minutes: 20,
  why: `A filament has no legs and no lever, yet growing actin pushes the front edge of a crawling cell forward and
shoves bacteria through the cytoplasm of the cells they infect. The explanation is one of the cleanest pieces of
physics in biology: thermal motion opens gaps at random, and adding a subunit locks each gap in. The same
"rectified Brownian motion" reappears in molecular motors, protein translocation and the spindle.`,
  body: [
    {
      kind: 'text',
      md: `**The puzzle.** Picture an actin filament whose barbed end presses against a membrane. To grow, it must add a
subunit 2.7 nm long, but the membrane is in the way. Nothing pushes the membrane aside; the subunit cannot force its way
in. Yet filaments do grow against loads, and the growth pushes.`,
    },
    {
      kind: 'text',
      md: `**The answer: wait for a gap.** The membrane and the filament tip are both jiggling thermally (Level 0). Every so
often the gap between them happens to open wider than one subunit, $\\delta$. If a subunit slips in at that moment, the
membrane can no longer come back: the gap has been locked in. Random motion in both directions, plus a step that can
only be taken forward, gives net motion in one direction. Peskin, Odell and Oster called this the **Brownian ratchet**
(1993), after the ratchet-and-pawl thought experiment that Smoluchowski and Feynman used to ask whether heat alone could
do work.`,
    },
    {
      kind: 'text',
      md: `**How a load slows it.** If the membrane presses back with force $F$, opening a gap of size $\\delta$ costs work
$F\\delta$. By the Boltzmann distribution the fraction of time the gap is that wide is $e^{-F\\delta/kT}$, so only that
fraction of arriving subunits can insert. If the load jiggles fast compared with how often subunits arrive, the growth
speed becomes

$$v(F) = \\delta\\left(k_{on}c\\,e^{-F\\delta/kT} - k_{off}\\right).$$

The off-rate is unaffected, because leaving does not require opening a gap. The speed falls exponentially with load
and reaches zero at the **stall force**:

$$F_s = \\frac{kT}{\\delta}\\ln\\frac{k_{on}c}{k_{off}} = \\frac{kT}{\\delta}\\ln\\frac{c}{c_c}.$$`,
    },
    {
      kind: 'check',
      prompt: `A load presses a barrier harder against a growing tip. Does the model need the free subunits to arrive
more slowly to explain slower growth?`,
      explanation: `No. Just as many subunits can arrive, but fewer find a gap wide enough to fit. The load changes the
fraction of useful encounters.`,
    },
    { kind: 'sim', sim: 'boltzmann', caption: 'The gap that lets a subunit in is a higher-energy state: opening it against force F costs Fδ. Raise the energy gap and watch its population fall exponentially; that fraction is the factor by which the load slows growth.' },
    {
      kind: 'callout',
      tone: 'key',
      md: `The stall force is thermodynamics, not mechanism. Adding one subunit from a pool at concentration $c$ releases free
energy $kT\\ln(c/c_c)$ (previous topic). Pushing the load one step costs $F\\delta$. Growth stops exactly when the two are
equal. No second law is broken: the work comes from the chemical potential of the subunit pool, which the cell keeps high
by spending ATP, not from heat alone.`,
    },
    {
      kind: 'text',
      md: `**Numbers.** At room temperature $kT \\approx 4.1$ pN·nm.

- **Actin:** $\\delta = 2.7$ nm, so $kT/\\delta \\approx 1.5$ pN. At 10 µM ATP-actin with $c_c = 0.12$ µM, $\\ln(83) \\approx 4.4$ and
  $F_s \\approx 6.7$ pN. Published estimates using conditions in cells come out at about 8-9 pN per filament.
- **Microtubule:** thirteen protofilaments share each 8 nm dimer length, so the tip advances only about $8/13 \\approx 0.62$ nm
  per dimer and $kT/\\delta \\approx 6.6$ pN. At 10 µM tubulin with $c_c \\approx 5$ µM, $\\ln 2 \\approx 0.69$ and
  $F_s \\approx 4.6$ pN.

A few piconewtons per filament: the same scale as a single motor protein. For comparison, a whole mammalian cell weighs
about 10 pN.`,
    },
    {
      kind: 'text',
      md: `**Measured.** Marileen Dogterom and Bernard Yurke grew single microtubules against a barrier in 1997. Growth slowed
from 1.2 µm/min with no force to about 0.2 µm/min at 3-4 pN: an exponential drop, as the ratchet predicts, though steeper
than the simple formula. For actin, Footer and colleagues (2007) grew a bundle of about eight filaments against a bead held in an optical
trap (a focused laser that holds a bead like a spring and measures the force on it) and found it stalled at only about 1 pN, roughly what a *single* filament should withstand. One explanation is that the
filaments in a bundle do not share the load: whichever one is in front at a given moment holds it alone. Many filaments
growing together against a micro-cantilever (a microscopic flexible beam whose bending measures force), on the other hand, have pushed with tens of nanonewtons.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `$F_s = (kT/\\delta)\\ln(c/c_c)$ is an upper bound for one ideal filament. Real ends wobble, bend under load
(Level 5's first topic: a long actin filament buckles easily), and share force unevenly, so measured stall forces per
filament are often lower. The formula sets the scale and the logarithmic dependence on concentration, not the exact number.`,
    },
    {
      kind: 'text',
      md: `**Listeria's rocket.** The bacterium *Listeria monocytogenes*, a cause of food poisoning, invades human cells and then
hijacks their actin. A protein on one end of the bacterium, ActA, recruits the host's **Arp2/3 complex**, a cluster of
proteins that starts a new actin filament as a branch off the side of an old one.
The growing barbed ends push against the bacterium, and the filaments left behind form a **comet tail** up to 40 µm long.
Inside host cells *Listeria* moves at 0.12-1.46 µm/s, depending on the cell type, and Theriot and colleagues showed in
1992 that its speed equals the rate at which its tail polymerises. At 0.2 µm/s each pushing filament adds about 74 subunits
per second. When the bacterium reaches the edge of the cell, it pushes out a finger of membrane that a neighbouring cell
swallows, so it spreads from cell to cell without leaving the inside of cells.`,
    },
    {
      kind: 'text',
      md: `The front of a crawling cell works the same way. In the thin sheet at the leading edge of a keratocyte, a fast-crawling flat skin cell, actin
polymerises at about 0.25 µm/s, about 100 subunits per second per filament, against the tension of the membrane. *How a
cell crawls* builds on this; the spindle uses both growing and shrinking microtubules to push and pull chromosomes.`,
    },
  ],
  worked: {
    problem: `An actin filament grows in 10 µM ATP-actin at room temperature ($kT = 4.1$ pN·nm). Its barbed end has
$k_{on} = 11.6$ µM⁻¹ s⁻¹, $k_{off} = 1.4$ s⁻¹, and each subunit adds $\\delta = 2.7$ nm. What is its stall force? How fast does
it grow against a 2 pN load?`,
    steps: [
      'Critical concentration: $c_c = 1.4/11.6 \\approx 0.12$ µM, so $c/c_c \\approx 83$ and $\\ln 83 \\approx 4.42$.',
      'Stall force: $F_s = (4.1/2.7) \\times 4.42 \\approx 1.52 \\times 4.42 \\approx 6.7$ pN.',
      'At 2 pN the Boltzmann factor is $e^{-2 \\times 2.7/4.1} = e^{-1.32} \\approx 0.27$.',
      'Net addition: $11.6 \\times 10 \\times 0.27 - 1.4 \\approx 31 - 1.4 \\approx 29.7$ subunits/s.',
      'Speed: $29.7 \\times 2.7 \\approx 80$ nm/s, about 4.8 µm/min, compared with 310 nm/s unloaded.',
    ],
    answer: `The filament could push with up to about 7 pN. A 2 pN load already slows it to about a quarter of its free speed,
because the load enters through an exponential.`,
  },
  problems: [
    {
      id: 'stall-force',
      make(rng) {
        const f = rng.pick(FILAMENTS)
        const c = rng.pick(f.cs)
        const Fs = (KT / f.step) * Math.log(c / f.cc)
        return {
          kind: 'numeric',
          prompt: `${f.name === 'an actin filament' ? 'An actin filament' : 'A microtubule'} grows from a pool of subunits at ${c} µM; the critical
concentration is ${f.cc} µM and each subunit advances the tip by $\\delta = ${f.step}$ nm. Using $kT = ${KT}$ pN·nm, what is
its stall force, in pN?`,
          answer: Fs,
          unit: 'pN',
          solution: `$F_s = (kT/\\delta)\\ln(c/c_c) = (${KT}/${f.step}) \\times \\ln(${fmt(c / f.cc)}) = ${fmt(KT / f.step)} \\times ${fmt(Math.log(c / f.cc))} \\approx$ ${num(Fs)} pN.`,
          hint: 'Work per subunit at stall, Fδ, equals the free energy kT ln(c/cc).',
        }
      },
    },
    {
      id: 'loaded-speed',
      make(rng) {
        const c = rng.pick([2, 5, 10, 20])
        const F = rng.pick([0.5, 1, 2, 3])
        const boltz = Math.exp((-F * ACTIN_STEP) / KT)
        const rate = 11.6 * c * boltz - 1.4
        const v = rate * ACTIN_STEP
        return {
          kind: 'numeric',
          prompt: `An actin barbed end ($k_{on} = 11.6$ µM⁻¹ s⁻¹, $k_{off} = 1.4$ s⁻¹, $\\delta = 2.7$ nm) grows in ${c} µM actin against a
load of ${F} pN. Using $v = \\delta(k_{on}c\\,e^{-F\\delta/kT} - k_{off})$ and $kT = ${KT}$ pN·nm, what is its speed in nm/s?`,
          answer: v,
          unit: 'nm/s',
          solution: `$e^{-${F} \\times 2.7/${KT}} = ${fmt(boltz)}$. Net rate $= 11.6 \\times ${c} \\times ${fmt(boltz)} - 1.4 = ${fmt(rate)}$ subunits/s.
Speed $= ${fmt(rate)} \\times 2.7 \\approx$ ${num(v)} nm/s (unloaded: ${fmt((11.6 * c - 1.4) * ACTIN_STEP)} nm/s).`,
        }
      },
    },
    {
      id: 'gap-probability',
      make(rng) {
        const f = rng.pick([
          { name: 'an actin subunit (δ = 2.7 nm)', step: ACTIN_STEP },
          { name: 'a tubulin dimer at a microtubule tip (δ = 0.62 nm)', step: MT_STEP },
          { name: 'a full 8 nm tubulin dimer on a single protofilament (δ = 8 nm)', step: 8 },
        ])
        const F = rng.pick([1, 2, 4, 6])
        const p = Math.exp((-F * f.step) / KT)
        return {
          kind: 'numeric',
          prompt: `A load of ${F} pN presses on a growing tip. By what factor does the Boltzmann factor $e^{-F\\delta/kT}$ reduce the
insertion rate of ${f.name}? Use $kT = ${KT}$ pN·nm.`,
          answer: p,
          solution: `$F\\delta/kT = ${F} \\times ${f.step}/${KT} = ${fmt((F * f.step) / KT)}$, so the factor is $e^{-${fmt((F * f.step) / KT)}} \\approx$ ${num(p)}.
Smaller steps are slowed far less by the same force.`,
        }
      },
    },
    {
      id: 'ratio-to-stall',
      make(rng) {
        const F = rng.pick([2, 4, 6, 8])
        const ratio = Math.exp((F * ACTIN_STEP) / KT)
        return {
          kind: 'numeric',
          prompt: `How many times the critical concentration must free actin be for a single filament ($\\delta = 2.7$ nm) to be able
to push against ${F} pN? Use $kT = ${KT}$ pN·nm.`,
          answer: ratio,
          unit: '× cc',
          solution: `Invert the stall force: $c/c_c = e^{F\\delta/kT} = e^{${F} \\times 2.7/${KT}} = e^{${fmt((F * ACTIN_STEP) / KT)}} \\approx$ ${num(ratio)}.
Each extra piconewton multiplies the required concentration by $e^{2.7/4.1} \\approx 1.9$.`,
        }
      },
    },
    {
      id: 'filaments-needed',
      make(rng) {
        const load = rng.pick([20, 50, 100, 250])
        const Fs = rng.pick([1, 2, 5])
        const n = Math.ceil(load / Fs)
        return {
          kind: 'numeric',
          prompt: `A protruding patch of membrane resists with ${load} pN. If each pushing actin filament can bear at most ${Fs} pN and the
load is shared evenly, what is the smallest number of filaments needed to keep it moving?`,
          answer: n,
          unit: 'filaments',
          tolerance: 0.01,
          solution: `$${load}/${Fs} = ${fmt(load / Fs)}$, so at least ${n} filaments, and more in practice, since only those touching the membrane at that
moment carry load and they must stay below stall to keep growing.`,
        }
      },
    },
    {
      id: 'listeria-rate',
      make(rng) {
        const v = rng.pick([0.12, 0.2, 0.5, 1, 1.46])
        const n = (v * 1000) / ACTIN_STEP
        return {
          kind: 'numeric',
          prompt: `A *Listeria* bacterium moves through a host cell at ${v} µm/s, as fast as its actin tail polymerises. How many actin
subunits per second must each pushing filament add (2.7 nm per subunit)?`,
          answer: n,
          unit: 'subunits/s',
          solution: `$${fmt(v * 1000)}$ nm/s $/ 2.7$ nm $\\approx$ ${num(n)} subunits per second per filament.`,
        }
      },
    },
    {
      id: 'second-law',
      make() {
        return {
          kind: 'choice',
          prompt: 'A Brownian ratchet turns random thermal motion into directed pushing. Why does this not violate the second law of thermodynamics?',
          options: [
            'Each locked-in step is paid for by the free energy of adding a subunit from a pool held above its critical concentration, ultimately by ATP.',
            'Because the filament is so small, the second law does not apply to it.',
            'Because the pushing force is smaller than kT, it does not count as work.',
            'Because the membrane does the work, not the filament, so no energy is needed.',
          ],
          correct: 0,
          solution: `Heat alone cannot do net work, as Smoluchowski and Feynman argued for the ratchet and pawl. Here the step is driven by the
chemical potential $kT\\ln(c/c_c)$ of the monomer pool. At $c = c_c$ that free energy is zero and so is the stall force.`,
        }
      },
    },
    {
      id: 'step-size',
      make() {
        return {
          kind: 'choice',
          prompt: 'At the same ratio c/cc, why can a microtubule tip push against a larger load than an actin filament?',
          options: [
            'Its tip advances only about 0.6 nm per subunit, so each insertion costs less work against the load and kT/δ is larger.',
            'Tubulin binds GTP, which releases more energy per subunit than ATP at the same c/cc.',
            'A microtubule is stiffer, and stiffness raises the stall force directly.',
            'Microtubules grow faster, and faster growth means a higher stall force.',
          ],
          correct: 0,
          solution: `$F_s = (kT/\\delta)\\ln(c/c_c)$: the free energy per subunit is the same at the same ratio, but a smaller step $\\delta$ turns it into a
larger force. Thirteen protofilaments sharing an 8 nm dimer give $\\delta \\approx 0.62$ nm against actin's 2.7 nm. Stiffness matters only
in keeping the filament from buckling before it reaches stall.`,
        }
      },
    },
    {
      id: 'rectify',
      make() {
        return {
          kind: 'explain',
          prompt: 'In a few sentences, explain how a growing filament turns random thermal motion into a steady push, and why a load slows it exponentially.',
          modelAnswer: `The membrane and filament tip jiggle thermally, so the gap between them fluctuates. When the gap happens to exceed one
subunit's length, a subunit can bind and the membrane can no longer return: the forward fluctuation is locked in, so random
motion becomes directed growth. A load F makes opening a gap of size δ cost energy Fδ, and by the Boltzmann distribution
the chance of such a gap is e^(−Fδ/kT), so the insertion rate falls exponentially with force. Growth stops when Fδ equals
the free energy per subunit, kT ln(c/cc).`,
          rubric: [
            'Thermal fluctuations open a gap between tip and load',
            'Insertion of a subunit locks the gap in (rectification)',
            'Opening the gap against force costs Fδ, giving a Boltzmann factor e^(−Fδ/kT)',
            'Stall when Fδ equals kT ln(c/cc)',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Peskin, Odell & Oster, "Cellular motions and thermal fluctuations: the Brownian ratchet", Biophys. J. 65, 316 (1993)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1225726',
      detail: 'Model of protrusive force from rectified Brownian motion; applied to filopodia, Listeria propulsion and protein translocation.',
    },
    {
      title: 'Mogilner & Oster, "The physics of lamellipodial protrusion", Eur. Biophys. J. 25, 47 (1996)',
      url: 'https://courant.nyu.edu/~mogilner/ratch.pdf',
      detail: 'Free polymerisation velocity V = δ(kon·M − koff); δ = 2.7 nm, kon 11 µM⁻¹s⁻¹, koff 1 s⁻¹; single-filament stall force ≈ 5 pN.',
    },
    {
      title: 'Footer, Kerssemakers, Theriot & Dogterom, "Direct measurement of force generation by actin filament polymerization using an optical trap", PNAS 104, 2181 (2007)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1892916',
      detail: 'About eight parallel filaments stalled by ≈ 1 pN, consistent with the load needed to stall one filament; δ = 2.7 nm for actin; theoretical maximum in a living cell ≈ 9 pN.',
    },
    {
      title: 'BioNumbers BNID 100618: actin stall force',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100618',
      detail: '7.7 ± 1.3 pN per filament (Abraham et al. 1999, from the Hill and Peskin et al. formula; Peskin et al. give ≈ 7.8 pN).',
    },
    {
      title: 'Dogterom & Yurke, "Measurement of the force-velocity relation for growing microtubules", Science 278, 856 (1997)',
      url: 'https://experts.boisestate.edu/en/publications/measurement-of-the-force-velocity-relation-for-growing-microtubul/',
      detail: 'Growth fell from 1.2 µm/min at zero force to ≈ 0.2 µm/min at 3-4 pN; exponential, but decaying faster than predicted.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much force is applied by cytoskeletal filaments?"',
      url: 'https://book.bionumbers.org/how-much-force-is-applied-by-cytoskeletal-filaments/',
      detail: 'Single filaments: force scale of order 5 pN; arrays of filaments: tens of nN; a mammalian cell weighs ≈ 10 pN.',
    },
    {
      title: 'Pollard, J. Cell Biol. 103, 2747 (1986), Table I',
      url: 'https://scispace.com/pdf/rate-constants-for-the-reactions-of-atp-and-adp-actin-with-4fqgqzniwx.pdf',
      detail: 'ATP-actin barbed end kon 11.6 µM⁻¹s⁻¹, koff 1.4 s⁻¹, Cc 0.12 µM.',
    },
    {
      title: 'Walker et al., J. Cell Biol. 107, 1437 (1988)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2115242',
      detail: 'Microtubule plus-end association and dissociation balance at ≈ 5 µM tubulin.',
    },
    {
      title: 'BioNumbers BNID 106833: Listeria speed in host cells (Dabiri et al., PNAS 1990)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=106833',
      detail: '0.25-1.46 µm/s in J774 cells, 0.12-0.35 µm/s in PtK2 cells.',
    },
    {
      title: 'Dabiri, Sanger, Portnoy & Southwick, "Listeria monocytogenes moves rapidly through the host-cell cytoplasm by inducing directional actin assembly", PNAS 87, 6068 (1990)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC54473',
      detail: 'Speeds 0.12-1.46 µm/s; F-actin tails up to 40 µm.',
    },
    {
      title: 'Theriot, Mitchison, Tilney & Portnoy, "The rate of actin-based motility of intracellular Listeria monocytogenes equals the rate of actin polymerization", Nature 357, 257 (1992)',
      url: 'https://ouci.dntb.gov.ua/works/4Y3xQgP9',
      detail: 'Citation and title (the finding stated in the title).',
    },
    {
      title: 'Wikipedia: Listeria monocytogenes',
      url: 'https://en.wikipedia.org/wiki/Listeria_monocytogenes',
      detail: 'Food-borne pathogen (listeriosis); ActA recruits Arp2/3 to nucleate actin; comet tails; spread to neighbouring cells by protrusions engulfed by the neighbour.',
    },
    {
      title: 'Wikipedia: Brownian ratchet',
      url: 'https://en.wikipedia.org/wiki/Brownian_ratchet',
      detail: 'Smoluchowski (1912) and Feynman (1962) ratchet and pawl: no net motion at a single temperature; Brownian motors draw on chemical potentials.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the cell’s filaments?"',
      url: 'https://book.bionumbers.org/what-are-the-sizes-of-the-cells-filaments/',
      detail: 'Keratocyte ≈ 0.25 µm/s, ≈ 3 nm per monomer, ≈ 100 monomers per second per filament.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 15, Biological polymerization (force generation by polymerization, the ratchet).' },
  ],
}
