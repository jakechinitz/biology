import { fmt, num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** Lipids per µm² of one leaflet, the rule of thumb in Phillips, "Membranes by the Numbers" (eq. 2). */
const LIPIDS_PER_UM2_LEAFLET = 1e6

/** Molecules per µm³ in a 1 mM solution: 1e-3 mol/L × 1e-15 L/µm³ × N_A. */
const PER_UM3_PER_MM = 1e-3 * 1e-15 * AVOGADRO

/** Permeability coefficients of pure lipid bilayers for two solutes, cm/s (sources in the topic). */
const PERMEANTS = [
  { name: 'glycerol', P: 3e-6 },
  { name: 'glucose', P: 2.4e-10 },
] as const

export const bilayer: Topic = {
  id: 'l1-bilayer',
  level: 1,
  unit: 'membranes',
  title: 'The bilayer: a two-dimensional fluid',
  summary: 'A 4 nm oily film: lipids race sideways at about 1 µm²/s, flip between leaflets only every few hours, and let water through about a billion times faster than ions.',
  prereqs: ['l1-lipids', 'l0-membrane-capacitor'],
  minutes: 18,
  why: `Every cell, and every compartment inside a eukaryotic cell, is bounded by the same structure: two sheets of
lipid tails facing each other. Its properties decide what a cell can keep in and what it must work to bring in or
throw out. The bilayer is fluid in its plane, nearly frozen across it, and so selective that the cell needs dedicated
proteins, the subject of the next topic, for almost everything it actually wants to move.`,
  body: [
    {
      kind: 'text',
      md: `A soap bubble's skin swirls with colour as the film flows, yet the bubble holds its air. A cell membrane is a
far thinner film with a similar character: liquid within its own surface, but a tight barrier across it.

The previous topic showed why phospholipids in water assemble into a **bilayer**: two layers (each called a
**leaflet**) with the oily tails tucked inside and the charged or polar heads facing water on both sides. Here we ask
what that sheet is like to live in.

Start with its size. The whole bilayer is about **4 nm** thick, of which about 3 nm is the hydrocarbon core; head
groups make up the rest. Estimates run to about 5 nm depending on lipid type and on what is counted. A bacterium
2 µm across is wrapped in a film about 500 times thinner than the cell itself.`,
    },
    {
      kind: 'text',
      md: `The sheet is crowded with lipids. A useful rule of thumb is **about $10^6$ lipids per µm² of each leaflet**,
so a square micron of membrane holds two million. An *E. coli* cell, with roughly 6 µm² of inner membrane, needs about
$2 \\times 10^6 \\times 6 \\approx 10^7$ lipids for that membrane alone.`,
    },
    {
      kind: 'text',
      md: `**A two-dimensional fluid.** The tails are not crystalline. At body temperature they are disordered and
constantly writhing, so each lipid swaps places with its neighbours millions of times a second. On longer scales the
lipid performs a **random walk** in the plane of the membrane: each jostle sends it a short way in a random direction,
and the steps add up the way a drunkard's wanderings do. Its distance from the start grows only as the square root of
time. This spreading is **diffusion**, and its speed is summed up by the **diffusion coefficient** $D$ (in µm²/s). In
two dimensions the mean-square displacement grows as

$$\\langle r^2 \\rangle = 4Dt$$

($6Dt$ in three dimensions, where there is one more direction to wander in; Level 0's diffusion topic derives both).
Measured lateral (sideways) diffusion coefficients for lipids are
**about 1 µm²/s**, so in one second a lipid wanders about $\\sqrt{4 \\times 1 \\times 1} = 2$ µm: the length of a
bacterium.`,
    },
    {
      kind: 'text',
      md: `Membrane proteins diffuse more slowly, because they are bigger and because the cell tethers many of them.

| Molecule | Lateral $D$ (µm²/s) | Time to go 20 µm, $L^2/4D$ |
|---|---|---|
| Lipid | about 1 | about 100 s |
| Rhodopsin (the light detector of the eye, a freely mobile protein) | 0.4 | about 4 min |
| Typical protein in a native (real cell) membrane | 0.01-0.1 | about 15 min to 3 h |
| Fibronectin receptor (which grips the material outside the cell), anchored to the cytoskeleton (the cell's internal scaffold of protein fibres) | below $10^{-4}$ | effectively fixed |

The table shows a recurring theme: the cell decides where a protein sits by anchoring it, not by the membrane being
solid. Proteins in a pure lipid bilayer, free of anchors and crowding, diffuse at 1-10 µm²/s, ten to a thousand
times faster than in a real cell membrane.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Bilayer: about 4 nm thick (3 nm oily core). Lipids diffuse sideways at about 1 µm²/s, about 2 µm in a
second.** Proteins in real membranes: about 0.01-0.1 µm²/s.`,
    },
    {
      kind: 'text',
      md: `**Flip-flop is glacial.** Moving a lipid from one leaflet to the other, called **flip-flop**, means dragging its
polar head group through 3 nm of hydrocarbon. That costs many kT, and by the Boltzmann factor a barrier of many kT is
crossed exponentially rarely. A phospholipid in a pure bilayer flips about once in several hours, roughly a billion
times slower than it moves sideways by the same distance.

Because flipping is so slow, the two leaflets can differ, and cells exploit this. Enzymes called **flippases** spend
ATP to keep certain lipids (such as phosphatidylserine) on the inner leaflet; seeing them on the outside is a signal,
for example that a cell is dying.`,
    },
    {
      kind: 'text',
      md: `**Permeability: a filter by solubility in oil.** For a molecule that crosses by dissolving into the membrane
and diffusing through it, the flux (molecules per area per time) is proportional to the concentration difference:

$$J = P\\,\\Delta c$$

$P$ is the **permeability coefficient**, with units of a speed (cm/s). It is large for small molecules that dissolve
easily in oil and tiny for anything charged. Measured values for pure lipid bilayers span ten orders of magnitude or
more:

| Molecule | $P$ (cm/s) | Time to equalise inside a cell of radius 1 µm |
|---|---|---|
| CO₂ | 0.01-1 (uncertain) | a few milliseconds or less |
| Water | $2 \\times 10^{-3}$ | about 17 ms |
| Glycerol | $3 \\times 10^{-6}$ | about 10 s |
| Glucose | $2.4 \\times 10^{-10}$ | about 1.6 days |
| Na⁺ | about $10^{-12}$ | about a year |`,
    },
    {
      kind: 'text',
      md: `The last column comes from a short derivation. For a spherical cell of radius $r$, volume $V$ and area $A$,
the inside concentration changes as $V\\,dc_{in}/dt = P A\\,(c_{out} - c_{in})$. The gap closes exponentially with time
constant

$$\\tau = \\frac{V}{PA} = \\frac{r}{3P}.$$

For glycerol, $\\tau = 10^{-4}$ cm $/ (3 \\times 3 \\times 10^{-6}$ cm/s$) \\approx 11$ s. For glucose the same
formula gives about 39 hours, while *E. coli* can divide in about half an hour. A bare bilayer is useless for feeding a
cell sugar, which is why cells make **transporters**, membrane proteins that carry particular molecules across: in human red
blood cells, which carry them, glucose crosses about a
million times faster than through a pure bilayer.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Small and uncharged crosses; charged does not.** An ion would have to leave water (dielectric constant, the
relative permittivity of the capacitor topic, 80) for oil (about 2). A charge's electric field stores energy in its
surroundings, and a low-permittivity medium makes that energy far larger; this **Born energy** costs the ion tens of
kT. That single fact is
why a cell can hold ion gradients and a voltage at all, and why the insulating core that gives membranes their
capacitance of 1 µF/cm² is the same core that blocks ions.`,
    },
    {
      kind: 'text',
      md: `**Easy to bend, hard to stretch.** Bending a bilayer costs energy measured by its **bending modulus**
$\\kappa$, about **10-25 kT** for typical lipid bilayers (higher with cholesterol). That is only ten or so times
the thermal energy, so membranes visibly flicker under a microscope and proteins can curve them into vesicles.
Stretching is different: a bilayer ruptures once its area grows by only a few percent (estimates near 2.5%), because
stretching pulls water into contact with the oily core. Level 5 uses the bending energy to explain vesicles and
**endocytosis** (a cell swallowing material by pinching in a pocket of its membrane).`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Fluid" does not mean "freely mixing at all scales". A lipid does cover 2 µm in a second, but the proteins
the cell cares about are often 10 to 100 times slower, or anchored on purpose. And the fluidity is sideways only:
across the membrane, lipids barely move without help.`,
    },
  ],
  worked: {
    problem: `Suppose a bacterium of radius 1 µm had no glucose transporter. Using the bare-bilayer permeability of
glucose, $P = 2.4 \\times 10^{-10}$ cm/s, how long would it take for the glucose concentration inside to close most of
the gap to the outside? Compare with a division time of about 2000 s.`,
    steps: [
      'For a sphere, $V/A = r/3$, so the time constant is $\\tau = r/3P$.',
      'Put $r$ in cm: 1 µm $= 10^{-4}$ cm.',
      '$\\tau = 10^{-4} / (3 \\times 2.4 \\times 10^{-10}) = 10^{-4} / (7.2 \\times 10^{-10}) \\approx 1.4 \\times 10^{5}$ s.',
      'In hours: $1.4 \\times 10^5 / 3600 \\approx 39$ h, about 70 times the division time.',
    ],
    answer: `About $1.4 \\times 10^5$ s, or some 39 hours. The cell would divide dozens of times before sugar leaking
through the bilayer caught up. Every sugar a cell uses arrives through a protein.`,
  },
  problems: [
    {
      id: 'lateral-spread',
      make(rng) {
        const mol = rng.pick([
          { name: 'a phospholipid', D: 1 },
          { name: 'rhodopsin', D: 0.4 },
          { name: 'a membrane protein', D: 0.05 },
        ])
        const t = rng.pick([0.1, 1, 10, 60])
        const r = Math.sqrt(4 * mol.D * t)
        return {
          kind: 'numeric',
          prompt: `In a cell membrane, ${mol.name} diffuses sideways with $D = ${mol.D}$ µm²/s. What is its root-mean-square
displacement in the plane of the membrane after ${t} s? Use the two-dimensional result $\\langle r^2 \\rangle = 4Dt$.`,
          answer: r,
          unit: 'µm',
          solution: `$r_{rms} = \\sqrt{4Dt} = \\sqrt{4 \\times ${mol.D} \\times ${t}} \\approx$ ${num(r)} µm.`,
          hint: 'In a plane there are two directions, so $2Dt$ per direction adds up to $4Dt$.',
        }
      },
    },
    {
      id: 'cross-cell',
      make(rng) {
        const L = rng.pick([2, 5, 10, 20])
        const D = rng.pick([1, 0.1, 0.05, 0.01])
        const t = (L * L) / (4 * D)
        return {
          kind: 'numeric',
          prompt: `A membrane molecule with lateral diffusion coefficient $D = ${D}$ µm²/s must reach a spot ${L} µm away
along the membrane. Taking ${L} µm as the root-mean-square distance in two dimensions ($\\langle r^2 \\rangle = 4Dt$),
about how many seconds does that take?`,
          answer: t,
          unit: 's',
          solution: `$t = L^2/4D = ${L * L} / (4 \\times ${D}) \\approx$ ${num(t)} s.`,
        }
      },
    },
    {
      id: 'equilibration',
      make(rng) {
        const m = rng.pick(PERMEANTS)
        const rUm = rng.pick([0.5, 1, 2, 5, 10])
        const rCm = rUm * 1e-4
        const tau = rCm / (3 * m.P)
        return {
          kind: 'numeric',
          prompt: `A spherical cell of radius ${rUm} µm has no transporters, only bare bilayer, whose permeability to
${m.name} is $P = ${fmt(m.P)}$ cm/s. What is the time constant $\\tau = r/3P$ for the inside concentration of
${m.name} to approach the outside one, in seconds?`,
          answer: tau,
          unit: 's',
          solution: `$r = ${rUm}$ µm $= ${fmt(rCm)}$ cm. $\\tau = ${fmt(rCm)} / (3 \\times ${fmt(m.P)}) \\approx$ ${num(tau)} s.`,
          hint: 'Convert the radius to cm so the units cancel: 1 µm = $10^{-4}$ cm.',
        }
      },
    },
    {
      id: 'flux-count',
      make(rng) {
        const m = rng.pick([
          { name: 'glycerol', P: 3e-6 },
          { name: 'glucose', P: 2.4e-10 },
        ])
        const dc = rng.pick([1, 5, 10, 20])
        const A = rng.pick([1, 6, 100])
        const PumPerS = m.P * 1e4
        const perUm3 = dc * PER_UM3_PER_MM
        const flux = PumPerS * perUm3 * A
        return {
          kind: 'numeric',
          prompt: `${m.name[0].toUpperCase() + m.name.slice(1)} crosses a pure lipid bilayer with $P = ${fmt(m.P)}$ cm/s. Across
${A} µm² of membrane, with a concentration difference of ${dc} mM, how many molecules cross per second? (1 mM is about
$6.02 \\times 10^{5}$ molecules per µm³.)`,
          answer: flux,
          unit: 'molecules/s',
          solution: `Work in µm: $P = ${fmt(m.P)}$ cm/s $= ${fmt(PumPerS)}$ µm/s. $\\Delta c = ${dc}$ mM $= ${fmt(perUm3)}$ per µm³.
$J A = P\\,\\Delta c\\,A = ${fmt(PumPerS)} \\times ${fmt(perUm3)} \\times ${A} \\approx$ ${num(flux)} molecules/s.`,
          hint: '1 cm = $10^4$ µm.',
        }
      },
    },
    {
      id: 'lipid-count',
      make(rng) {
        const r = rng.pick([1, 3, 5, 10])
        const area = 4 * Math.PI * r * r
        const n = 2 * LIPIDS_PER_UM2_LEAFLET * area
        return {
          kind: 'numeric',
          prompt: `About how many lipid molecules make up the plasma membrane of a spherical cell of radius ${r} µm? Use
about $10^6$ lipids per µm² in each of the two leaflets, and ignore the proteins.`,
          answer: n,
          unit: 'lipids',
          solution: `Area $= 4\\pi r^2 = 4\\pi \\times ${r * r} \\approx ${fmt(area)}$ µm². Two leaflets: $2 \\times 10^6 \\times ${fmt(area)} \\approx$ ${num(n)} lipids.`,
        }
      },
    },
    {
      id: 'permeability-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these molecules from the fastest to the slowest at crossing a pure lipid bilayer (highest permeability coefficient first).',
          items: ['CO₂', 'Water', 'Glycerol', 'Glucose', 'Na⁺'],
          solution: `About 0.01-1, $2 \\times 10^{-3}$, $3 \\times 10^{-6}$, $2.4 \\times 10^{-10}$ and $10^{-12}$ cm/s. Small and
uncharged crosses fastest; a bigger polar molecule is slower; an ion is slowest because leaving water for oil costs it
tens of kT.`,
        }
      },
    },
    {
      id: 'flip-flop',
      make() {
        return {
          kind: 'choice',
          prompt: 'A lipid moves about 2 µm sideways in a second, yet flips to the other leaflet only about once in several hours. Why?',
          options: [
            'Flipping drags the polar head group through the oily core, an energy barrier of many kT that is crossed exponentially rarely.',
            'Lipids are bonded covalently to their neighbours in the same leaflet and must break those bonds to flip.',
            'The two leaflets are separated by a layer of water that lipids cannot cross.',
            'Lateral motion is driven by ATP, while flipping relies on thermal motion alone.',
          ],
          correct: 0,
          solution: `Both motions are thermal. Sideways, the head stays in water and the tails in oil, so there is no barrier.
Flipping puts the polar head in the hydrocarbon for a moment, which costs many kT; the Boltzmann factor makes that
roughly a billion times rarer. Lipids in a bilayer are held by the hydrophobic effect, not covalent bonds.`,
        }
      },
    },
    {
      id: 'bend-stretch',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which statement best describes the mechanics of a lipid bilayer?',
          options: [
            'Easy to bend (bending modulus of 10-25 kT) but it ruptures if stretched by only a few percent.',
            'Easy to stretch by 50% or more, but bending it costs thousands of kT.',
            'Rigid in every direction, like a thin crystal, until heated above body temperature.',
            'Equally easy to bend and to stretch, since both just rearrange the lipids.',
          ],
          correct: 0,
          solution: `Bending only tilts and splays the lipids, costing about 10-25 kT, so membranes flicker and curve. Stretching
opens gaps that expose the oily core to water; bilayers rupture at a few percent area strain.`,
        }
      },
    },
    {
      id: 'why-ions-blocked',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain why a pure lipid bilayer lets water through about a billion times faster than Na⁺, even though a sodium ion is smaller than a water molecule with its hydrogens.',
          modelAnswer: `Crossing a bare bilayer means dissolving in its oily core. Water is small and uncharged, so that costs
little. An ion carries a full charge, and moving a charge from water (dielectric constant about 80) into hydrocarbon
(about 2) costs tens of kT of electrostatic energy, so by the Boltzmann factor it almost never happens. Size matters
far less than charge.`,
          rubric: [
            'Says molecules cross by dissolving into the oily core',
            'Identifies the charge, and the electrostatic (Born) cost of moving it into a low-dielectric medium, as the barrier',
            'Connects a barrier of many kT to an exponentially small rate (Boltzmann)',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the thickness of the cell membrane?"',
      url: 'https://book.bionumbers.org/what-is-the-thickness-of-the-cell-membrane/',
      detail: 'Overall bilayer ≈ 4 nm, of which ≈ 3 nm strongly hydrophobic (BNID 107247); aspect ratio ≈ 1:500 for a 2 µm cell.',
    },
    {
      title: 'Phillips, "Membranes by the Numbers" (arXiv 1703.02066)',
      url: 'https://arxiv.org/pdf/1703.02066',
      detail: 'Thickness ≈ 5 nm; ≈ 10⁶ lipids per µm² per leaflet; bending modulus 10-25 kT (≈ 100 kT with sterols); rupture strain ≈ 2.5%; lipid D ≈ 1 µm²/s; membrane proteins 0.01-0.1 µm²/s in native membranes, 1-10 µm²/s in giant vesicles; water permeability 10-50 µm/s.',
    },
    {
      title: 'Berg, Tymoczko, Gatto & Stryer, Biochemistry 8th ed., §12.6 "Lipids and many membrane proteins diffuse rapidly in the plane of the membrane"',
      url: 'https://digfir-published.macmillanusa.com/berg8e/berg8e_ch12_6.html',
      detail: 'Lipid D ≈ 1 µm²/s, ≈ 2 µm in 1 s; rhodopsin D = 0.4 µm²/s; fibronectin D < 10⁻⁴ µm²/s when anchored; flip-flop about once in several hours, ≈ 10⁹ times slower than lateral motion over 50 Å.',
    },
    {
      title: 'BioNumbers BNID 107244: diffusion coefficient of lipid in a liquid-disordered membrane',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=107244',
      detail: '≈ 1 µm²/s (van Meer, Voelker & Feigenson 2008).',
    },
    {
      title: 'Wikipedia: Lipid bilayer',
      url: 'https://en.wikipedia.org/wiki/Lipid_bilayer',
      detail: 'Hydrophobic core 3-4 nm; in fluid bilayers a lipid exchanges places with its neighbours millions of times a second; most bilayers cannot stretch more than a few percent before rupturing.',
    },
    {
      title: 'Wikipedia: Flippase',
      url: 'https://en.wikipedia.org/wiki/Flippase',
      detail: 'Flippases move lipids to the cytosolic leaflet, powered by ATP hydrolysis; phosphatidylserine appearing on the outer face is an early indicator of apoptosis.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the permeability of the cell membrane?"',
      url: 'https://book.bionumbers.org/what-is-the-permeability-of-the-cell-membrane/',
      detail: 'CO₂ 0.01-1 cm/s (highly uncertain); glycerol ≈ 3 × 10⁻⁶ cm/s, giving ≈ 10 s to equilibrate a 1 µm cell; nearly 10¹⁰-fold range of permeabilities.',
    },
    {
      title: 'Stillwell, An Introduction to Biological Membranes (2016), ch. 19 "Membrane Transport" (PMC7182109)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7182109',
      detail: 'Bilayer permeability: Na⁺ ≈ 10⁻¹² cm/s; water ≈ 0.2 × 10⁻² cm/s; almost 10 orders of magnitude between them.',
    },
    {
      title: 'Jakubowski, Biochemistry course table: permeability coefficients of glucose and mannitol',
      url: 'https://employees.csbsju.edu/hjakubowski/classes/ch331/transkinetics/tablepermeabilityglc.htm',
      detail: 'D-glucose at 25 °C: synthetic lipid bilayer 2.4 × 10⁻¹⁰ cm/s; intact human erythrocyte 2.0 × 10⁻⁴ cm/s.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the rates of membrane transporters?"',
      url: 'https://book.bionumbers.org/what-are-the-rates-of-membrane-transporters/',
      detail: 'E. coli membrane area ≈ 6 µm²; cell cycle ≈ 2000 s.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 11, Biological membranes: life in two dimensions' },
  ],
}
