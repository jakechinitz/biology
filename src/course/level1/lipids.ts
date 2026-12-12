import { fmt, num } from '../answers'
import { kT_pNnm } from '../constants'
import type { Topic } from '../types'

/** Tanford: volume of a saturated hydrocarbon chain with n carbons, nm³ (Colloids, ch. 17, Aalborg University notes). */
const chainVolume = (n: number) => (27.4 + 26.9 * n) / 1000
/** Tanford: maximum (fully extended) length of the same chain, nm. */
const chainLength = (n: number) => 0.154 + 0.1265 * n
/** Water's molar concentration, mol/L: 1000 g/L ÷ 18.015 g/mol. */
const WATER_M = 1000 / 18.015

/** Critical micelle concentrations, mol/L (Avanti Polar Lipids table). */
const CMCS = [
  { name: 'dihexanoyl-PC (two 6-carbon tails)', cmc: 15e-3 },
  { name: 'diheptanoyl-PC (two 7-carbon tails)', cmc: 1.4e-3 },
  { name: 'dioctanoyl-PC (two 8-carbon tails)', cmc: 0.27e-3 },
  { name: 'stearoyl lyso-PC (one 18-carbon tail)', cmc: 0.4e-6 },
  { name: 'DPPC (two 16-carbon tails)', cmc: 0.46e-9 },
]
const SHORT_PC = [
  { n: 6, cmc: 15 },
  { n: 7, cmc: 1.4 },
  { n: 8, cmc: 0.27 },
]

const SHAPES = ['Spherical micelles', 'Cylindrical (rod-like) micelles', 'Bilayers and vesicles', 'Inverted structures (water channels inside, tails outside)']
const shapeIndex = (p: number) => (p < 1 / 3 ? 0 : p < 0.5 ? 1 : p <= 1 ? 2 : 3)

export const lipids: Topic = {
  id: 'l1-lipids',
  level: 1,
  unit: 'membranes',
  title: 'Lipids and self-assembly',
  summary: 'Amphiphiles assemble by shape: one tail makes micelles, two tails make bilayers, about a million lipids per µm² per leaflet, and a sheet closes into a vesicle to hide its edge.',
  prereqs: ['l0-hydrophobic', 'l1-polymers'],
  minutes: 18,
  why: `Every cell is wrapped in a film of lipid two molecules thick, and nobody builds it: lipids put into water assemble
themselves. Whether they make tiny spheres, flat sheets or closed bags depends on a single number, the shape of the
molecule. That shape rule, plus the hydrophobic effect from Level 0, explains why membranes exist, why they seal
themselves, and how the lipid nanoparticles of mRNA vaccines (tiny fatty particles that carry the vaccine's
message into cells) are designed.`,
  body: [
    {
      kind: 'text',
      md: `Put a drop of washing-up liquid in water and its molecules gather, unseen, into tiny balls with their greasy
ends hidden inside; that is how soap lifts grease. Every cell is wrapped in a film made the same way, by molecules of a
slightly different shape. Here is where those films sit in a bacterium:`,
    },
    {
      kind: 'media',
      id: 'goodsell-ecoli-2021',
      caption: 'A painting, not a photograph, drawn to scale by David Goodsell. Look at the layered band around the edge: two membranes, each a lipid film two molecules thick, with the cell wall between them. Everything else in the cell is inside that film.',
    },
    {
      kind: 'text',
      md: `An **amphiphile** ("loves both") has a water-loving head and a water-avoiding tail. In a membrane
**phospholipid** the head is a phosphate carrying a small polar group, and the tails are two **hydrocarbon** chains
(made of carbon and hydrogen only; these are the fatty acids) attached to **glycerol**, a small three-carbon molecule
(the glycerine of soap-making). A typical lipid weighs 500-1000 Da and is about 2 nm long. A tail is **saturated** when
every carbon-carbon bond is single, and **unsaturated** when it has a double bond, as in olive oil compared with butter.
A *cis* double bond (the chain continuing on the same side) puts a permanent kink in the tail, which makes it bulkier
and the membrane more fluid.

In a membrane the lipids stand in two layers, tails inward, heads facing the water on each side: a **bilayer**. Each
of the two layers is called a **leaflet**.`,
    },
    {
      kind: 'text',
      md: `The common types differ in the head group, and most are named after it (choline, ethanolamine, serine and
glycerol are small polar molecules):

| Lipid | Head | Notes |
|---|---|---|
| Phosphatidylcholine (PC) | large, neutral overall | a major lipid of animal membranes; roughly cylindrical |
| Phosphatidylethanolamine (PE) | small, neutral overall | cone-shaped; the main lipid of *E. coli* |
| Phosphatidylserine (PS), phosphatidylglycerol (PG) | negatively charged | PG is common in bacteria |
| Cardiolipin | two phosphates, four tails | bacteria and the inner membrane of mitochondria |
| Sphingomyelin | choline head on a sphingosine backbone | a sphingolipid |
| Cholesterol | a small –OH on a rigid ring system | a **sterol** (a flat, rigid four-ring molecule); stiffens membranes |

In mammalian cells phospholipids are about 60% of lipid molecules and sphingolipids about 10%; sterols range from 0.1% to
40% depending on the membrane. An *E. coli* cell has about $2 \\times 10^7$ lipids, roughly 70% PE, 10-20% PG and 7%
cardiolipin.`,
    },
    {
      kind: 'text',
      md: `**Assembly starts at a threshold.** Dissolve amphiphiles in water and, at low concentration, they stay as single
molecules. Above the **critical micelle concentration** (CMC), anything added goes into aggregates, where the tails hide
from water. As the Level 0 topic showed, each extra CH₂ in a tail lowers the CMC by a constant factor, because it adds a
fixed amount of exposed oily surface.

Two tails instead of one change things enormously. Lab names for lipids code the tails: in DPPC, DMPC, DOPC and DLPE
the second letter means palmitoyl (16 carbons), myristoyl (14), oleoyl (18, with one kink) or lauroyl (12), and "di"
means two of them. A phosphatidylcholine with one 16-carbon tail (a lyso-PC) has a CMC of about 4-8 µM; DPPC, with two
16-carbon tails, has a CMC of **0.46 nM**, nine to eighteen thousand times lower. Short-tailed PCs
show the per-carbon effect directly: 15 mM with two 6-carbon tails, 1.4 mM with two 7-carbon tails, 0.27 mM with two
8-carbon tails.`,
    },
    {
      kind: 'text',
      md: `The CMC measures how much a lipid prefers the assembly. Measuring concentration as a mole fraction (dividing by
water's 55.5 M), the free energy to pull one lipid out into water is about

$$\\Delta G \\approx k_BT \\ln\\frac{55.5\\ \\text{M}}{\\text{CMC}}.$$

For DPPC this is $\\ln(55.5/4.6 \\times 10^{-10}) \\approx 25.5\\ k_BT$. So in a cell essentially every phospholipid is in a
membrane, and free phospholipid in water is negligible.`,
    },
    {
      kind: 'text',
      md: `**Shape decides the structure.** Three kinds of aggregate are possible: a **micelle** (a solid ball of tails with
the heads on its surface), a flat bilayer, and a **vesicle** (a bilayer closed into a hollow ball with water inside).
Which one forms depends on the molecule's shape, captured by the **packing parameter**

$$P = \\frac{v}{a_0\\, l_c},$$

where $v$ is the volume of the tail(s), $l_c$ their length, and $a_0$ the area each head group takes up at the surface.
The tails must fill the inside of the aggregate without leaving holes, and they can reach no further than $l_c$. For a
sphere of radius $R$, each molecule's share of volume over surface is $R/3$, so $v/a_0 = R/3 \\le l_c/3$, which needs
$P \\le 1/3$. A cylinder has volume/area $R/2$, so $P \\le 1/2$; a flat layer has $l_c$, so $P \\le 1$.

| Packing parameter | Shape of the molecule | What forms |
|---|---|---|
| below 1/3 | cone, big head | spherical micelles |
| 1/3 to 1/2 | truncated cone | rod-like micelles |
| 1/2 to 1 | near-cylinder | bilayers and vesicles |
| above 1 | inverted cone, small head | inverted structures, heads inward around water channels |`,
    },
    {
      kind: 'text',
      md: `The physical chemist Charles Tanford's formulas give the tail size from the number of carbons $n$ in a saturated chain:
$v \\approx (27.4 + 26.9n) \\times 10^{-3}$ nm³ and $l_c \\approx 0.154 + 0.1265n$ nm (fully stretched). For DMPC, with two
14-carbon tails and a measured area of 0.61 nm² per lipid:

$$v = 2 \\times 0.404 = 0.808\\ \\text{nm}^3,\\quad l_c = 1.93\\ \\text{nm},\\quad P = \\frac{0.808}{0.61 \\times 1.93} \\approx 0.69.$$

A bilayer, as observed. Remove one tail and $P$ halves to about 0.34: single-tailed lysolipids and detergents make
micelles. PE, with a smaller head (about 0.51 nm² for DLPE), pushes $P$ toward 1, and PE with unsaturated tails goes above
it and forms inverted tubes. Mixing cone-shaped and cylindrical lipids changes how readily a membrane curves.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `One tail: a cone, so micelles. Two tails: a cylinder, so bilayers. The second tail doubles the oily volume without
changing the head, which is why every membrane lipid has two (cardiolipin has four) and why detergents, with one tail,
dissolve membranes into micelles.`,
    },
    {
      kind: 'text',
      md: `**How many lipids?** Measured areas per lipid in bilayers run from about 0.5 to 0.7 nm² (0.51 nm² for DLPE,
0.61 for DMPC, 0.72 for DOPC). At about 0.6 nm², one leaflet holds about $10^6/0.6 \\approx 1.7 \\times 10^6$ lipids
per µm², so a bilayer holds a few million per µm². About a quarter of a typical membrane's area is taken up by proteins.

An *E. coli* cell makes its $2 \\times 10^7$ lipids in one **cell cycle** (one round of growth and division) of about
2,000 s: about 10,000 lipids per second.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**About $10^6$ lipids per µm² per leaflet**, each taking 0.5-0.7 nm²; a bilayer is 4-5 nm thick. A free DPPC molecule
is about 25 $k_BT$ less stable than one in a membrane.`,
    },
    {
      kind: 'text',
      md: `**Why sheets close into vesicles.** A flat patch of bilayer has an edge where tails would face water. That edge
costs energy in proportion to its length: the **edge tension**, measured at about 28 pN for DOPC bilayers (36 pN with
cholesterol). At 37 °C, with $k_BT = 4.3$ pN·nm, 28 pN is about 6.5 $k_BT$ for every nanometre of edge, so a disc of radius
$R$ pays $2\\pi R \\times 6.5 \\approx 41R$ $k_BT$.

Curling the sheet into a closed sphere removes the edge but bends the membrane. The bending cost of a sphere is $8\\pi\\kappa$,
where $\\kappa$, the bending stiffness, is 10-25 $k_BT$ for lipid bilayers: about 250-630 $k_BT$, and remarkably the same
for any size of sphere. Above a disc radius of roughly 6-15 nm (depending on $\\kappa$) the edge costs more than the bending,
and the sheet closes.
Real membranes are far larger, so open edges do not survive, a torn membrane reseals, and every bilayer ends up enclosing
something.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Micelles and vesicles are different objects. A micelle is a ball filled with (liquid-like) tails, with no watery inside; a vesicle (a
liposome, when made in the lab) is a hollow bilayer shell holding water. Only bilayers can make compartments. The next
topic, on the bilayer, gives its thickness, its fluidity and which molecules can cross it; Level 8 shows how lipid
nanoparticles carry mRNA into cells.`,
    },
  ],
  worked: {
    problem: `Compare DMPC (two 14-carbon tails, head area 0.61 nm²) with its single-tailed lyso form, assuming the head area
stays the same. Use Tanford's $v = (27.4 + 26.9n) \\times 10^{-3}$ nm³ per chain and $l_c = 0.154 + 0.1265n$ nm. What does
each form?`,
    steps: [
      'One 14-carbon chain: $v = (27.4 + 26.9 \\times 14) \\times 10^{-3} = 0.404$ nm³; $l_c = 0.154 + 0.1265 \\times 14 = 1.925$ nm.',
      'DMPC, two chains: $P = 0.808 / (0.61 \\times 1.925) \\approx 0.69$, between 1/2 and 1.',
      'Lyso form, one chain: $P = 0.404 / (0.61 \\times 1.925) \\approx 0.34$, at the micelle end.',
      'DMPC therefore forms bilayers and vesicles; the lyso form forms micelles.',
    ],
    answer: `$P \\approx 0.69$ (bilayer) for DMPC and $P \\approx 0.34$ (micelle) for one tail. Halving the oily volume at the same
head size moves the molecule from cylinder to cone, which is why membrane lipids need two tails.`,
  },
  problems: [
    {
      id: 'packing-parameter',
      make(rng) {
        const n = rng.pick([12, 14, 16, 18])
        const tails = rng.pick([1, 2])
        const a0 = rng.pick([0.5, 0.55, 0.6, 0.65, 0.7])
        const v = tails * chainVolume(n)
        const l = chainLength(n)
        const answer = v / (a0 * l)
        return {
          kind: 'numeric',
          prompt: `An amphiphile has ${tails === 1 ? 'one saturated tail' : 'two saturated tails'} of ${n} carbons and a head area of
${a0} nm². Using $v = (27.4 + 26.9n) \\times 10^{-3}$ nm³ per tail and $l_c = 0.154 + 0.1265n$ nm, what is its packing parameter
$P = v/(a_0 l_c)$?`,
          answer,
          tolerance: 0.03,
          solution: `Per tail $v = ${fmt(chainVolume(n))}$ nm³, so total $v = ${fmt(v)}$ nm³; $l_c = ${fmt(l)}$ nm.
$P = ${fmt(v)} / (${a0} \\times ${fmt(l)}) \\approx$ ${num(answer)}: ${SHAPES[shapeIndex(answer)].toLowerCase()}.`,
        }
      },
    },
    {
      id: 'shape-from-p',
      make(rng) {
        const p = rng.pick([0.2, 0.28, 0.4, 0.45, 0.6, 0.75, 0.9, 1.2, 1.4])
        return {
          kind: 'choice',
          prompt: `An amphiphile has a packing parameter $P = v/(a_0 l_c) = ${p}$. What does it assemble into in water?`,
          options: SHAPES,
          correct: shapeIndex(p),
          solution: 'Below 1/3: spheres; 1/3 to 1/2: rods; 1/2 to 1: bilayers and vesicles; above 1: inverted structures. The limits come from requiring the tails to fill the aggregate without stretching beyond their length.',
        }
      },
    },
    {
      id: 'lipids-per-area',
      make(rng) {
        const area = rng.pick([0.5, 0.6, 0.65, 0.7])
        const membrane = rng.pick([1, 6, 100, 1000])
        const answer = (2 * membrane * 1e6) / area
        return {
          kind: 'numeric',
          prompt: `How many lipid molecules are in ${membrane} µm² of pure bilayer, if each lipid takes up ${area} nm² in its leaflet?
(1 µm² = $10^6$ nm²; a bilayer has two leaflets.)`,
          answer,
          unit: 'lipids',
          solution: `Per leaflet: $${membrane} \\times 10^6 / ${area} =$ ${num((membrane * 1e6) / area)}. Two leaflets: ${num(answer)}.`,
        }
      },
    },
    {
      id: 'cmc-free-energy',
      make(rng) {
        const lipid = rng.pick(CMCS)
        const answer = Math.log(WATER_M / lipid.cmc)
        return {
          kind: 'numeric',
          prompt: `${lipid.name[0].toUpperCase()}${lipid.name.slice(1)} has a critical micelle concentration of ${num(lipid.cmc)} M. Using
$\\Delta G \\approx k_BT \\ln(55.5\\ \\text{M}/\\text{CMC})$, how much more stable is a molecule in an aggregate than free in water, in $k_BT$?`,
          answer,
          unit: 'kT',
          tolerance: 0.03,
          solution: `$\\ln[55.5 / (${fmt(lipid.cmc)})] = \\ln(${fmt(WATER_M / lipid.cmc)}) \\approx$ ${num(answer)} $k_BT$.`,
        }
      },
    },
    {
      id: 'cmc-per-carbon',
      make(rng) {
        const [a, b] = rng.pick([
          [SHORT_PC[0], SHORT_PC[1]],
          [SHORT_PC[1], SHORT_PC[2]],
          [SHORT_PC[0], SHORT_PC[2]],
        ])
        const addedCH2 = 2 * (b.n - a.n)
        const answer = Math.log(a.cmc / b.cmc) / addedCH2
        return {
          kind: 'numeric',
          prompt: `A phosphatidylcholine with two ${a.n}-carbon tails has a CMC of ${a.cmc} mM; with two ${b.n}-carbon tails, ${b.cmc} mM.
If each added CH₂ group multiplies the CMC by $e^{-\\varepsilon/k_BT}$, what is $\\varepsilon$ in $k_BT$? (Count the CH₂ groups added to *both* tails.)`,
          answer,
          unit: 'kT',
          solution: `Added CH₂ groups: $2 \\times ${b.n - a.n} = ${addedCH2}$. $\\varepsilon = \\ln(${a.cmc}/${b.cmc}) / ${addedCH2} = ${fmt(Math.log(a.cmc / b.cmc))}/${addedCH2} \\approx$ ${num(answer)} $k_BT$,
comparable to the 1.1 $k_BT$ per CH₂ of uncharged detergents in Level 0.`,
          hint: 'Take the log of the CMC ratio and divide by the number of extra carbons.',
        }
      },
    },
    {
      id: 'vesicle-radius',
      make(rng) {
        const kappa = rng.pick([10, 15, 20, 25])
        const gamma = rng.pick([16, 28, 36])
        const kT = kT_pNnm()
        const answer = (4 * kappa * kT) / gamma
        return {
          kind: 'numeric',
          prompt: `A flat disc of bilayer of radius $R$ pays an edge energy $2\\pi R\\gamma$; closing it into a sphere costs $8\\pi\\kappa$
instead. With edge tension $\\gamma = ${gamma}$ pN and bending stiffness $\\kappa = ${kappa}\\ k_BT$ ($k_BT = ${kT.toFixed(2)}$ pN·nm at 37 °C),
above what disc radius does closing win, in nm?`,
          answer,
          unit: 'nm',
          solution: `Set $2\\pi R\\gamma = 8\\pi\\kappa$: $R = 4\\kappa/\\gamma = 4 \\times ${kappa} \\times ${kT.toFixed(2)} / ${gamma} \\approx$ ${num(answer)} nm.
Any larger patch closes up, so membranes do not keep open edges.`,
          hint: 'Convert κ to pN·nm first.',
        }
      },
    },
    {
      id: 'synthesis-rate',
      make(rng) {
        const minutes = rng.pick([20, 30, 40, 60, 90])
        const answer = 2e7 / (minutes * 60)
        return {
          kind: 'numeric',
          prompt: `An *E. coli* cell contains about $2 \\times 10^7$ lipids and must make a full new set every division. If it divides
every ${minutes} minutes, how many lipids per second must it make?`,
          answer,
          unit: 'lipids/s',
          solution: `$2 \\times 10^7 / (${minutes} \\times 60\\ \\text{s}) \\approx$ ${num(answer)} lipids per second.`,
        }
      },
    },
    {
      id: 'two-tails',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why do membrane phospholipids have two hydrocarbon tails rather than one?',
          options: [
            'Two tails give a roughly cylindrical shape (packing parameter 1/2 to 1), which packs into flat bilayers; one tail gives a cone, which packs into micelles.',
            'One tail would be too short to reach across both leaflets of the bilayer.',
            'Two tails let the lipid form covalent bonds with its neighbours in the membrane.',
            'The second tail carries the negative charge that holds the head group at the surface.',
          ],
          correct: 0,
          solution: 'Doubling the oily volume at the same head area doubles the packing parameter, from about 1/3 (micelle) to about 2/3 (bilayer). It also lowers the CMC about ten-thousand-fold, so the lipid essentially never leaves the membrane.',
        }
      },
    },
    {
      id: 'why-vesicles',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain why a patch of lipid bilayer in water closes up into a vesicle instead of staying a flat sheet.',
          modelAnswer: `The edge of a flat patch exposes hydrocarbon tails to water, which costs energy in proportion to the length
of the edge (an edge tension of about 28 pN, several kT per nanometre). Closing into a sphere removes the edge but bends the
membrane, at a cost of 8πκ, a few hundred kT that does not depend on size. For any patch bigger than roughly 6-15 nm in
radius the edge costs more, so the sheet closes.`,
          rubric: [
            'An open edge exposes tails to water and costs energy in proportion to its length',
            'Closing into a sphere costs bending energy that does not grow with size',
            'Above a modest size the edge cost wins, so closing is favoured',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What lipids are most abundant in membranes?"',
      url: 'https://book.bionumbers.org/what-lipids-are-most-abundant-in-membranes/',
      detail: 'Lipid mass 500-1000 Da (BNID 101838); length ≈ 2 nm (BNID 105298); bilayer 4-5 nm; area per lipid ≈ ¼-½ nm² (BNID 106993); a few million lipids per µm²; mammalian phospholipids ≈ 60% and sphingolipids ≈ 10% of lipids by number, sterols 0.1-40%.',
    },
    {
      title: 'Phillips, "Membranes by the Numbers" (arXiv 1703.02066)',
      url: 'https://arxiv.org/pdf/1703.02066',
      detail: 'Area per lipid ≈ 0.25-0.75 nm²; Table 1 (from Nagle & Tristram-Nagle 2000): DLPE 0.51, DMPC 0.61, DLPC 0.63, POPC 0.68, DOPC 0.72 nm²; ≈ 10⁶ lipids/µm² per leaflet; ≈ 2×10⁷ lipids per E. coli; ≈ 10⁴ lipids/s over a 2000 s cycle; ≈ ¼ of membrane area is protein; bending modulus 10-25 kT; vesicle 8πκ ≈ 250-500 kT, size independent.',
    },
    {
      title: 'E. coli Metabolome Database, "Escherichia coli statistics"',
      url: 'https://ecmdb.ca/e_coli_stats',
      detail: 'Lipids 2.0-2.2×10⁷ per cell: phosphatidylethanolamine 1.40-1.54×10⁷, phosphatidylglycerol 2.2-4.0×10⁶, cardiolipin 1.4×10⁶.',
    },
    {
      title: 'Avanti Polar Lipids, "Critical Micelle Concentrations (CMCs)"',
      url: 'https://avantiresearch.com/tech-support/physical-properties/cmcs',
      detail: '6:0 PC 15 mM; 7:0 PC 1.4 mM; 8:0 PC 0.27 mM; 16:0 PC (DPPC) 0.46 nM; 16:0 lyso-PC 4-8.3 µM; 18:0 lyso-PC 0.4 µM.',
    },
    {
      title: 'Colloids, ch. 17, "Aggregation of amphiphilic molecules into micelles, bilayers, vesicles and biological membranes" (Aalborg University course notes)',
      url: 'https://homes.nano.aau.dk/lg/Surface2008_files/ch17_aggregationof%20amphiphilic%20molecules.pdf',
      detail: 'Tanford: l_max ≈ 0.154 + 0.1265n nm, v ≈ (27.4 + 26.9n)×10⁻³ nm³; packing parameter v/(a₀l_c): <1/3 spherical micelles, 1/3-1/2 non-spherical micelles, 1/2-1 bilayers/vesicles, >1 inverted; two chains double v at about the same a₀ and l_c; bilayer lipids CMC 10⁻⁶-10⁻¹⁰ M.',
    },
    {
      title: 'Tokmakoff, Concepts in Biophysical Chemistry (LibreTexts), 19.4 "Shape of Self-Assembled Amphiphiles"',
      url: 'https://chem.libretexts.org/Bookshelves/Biological_Chemistry/Concepts_in_Biophysical_Chemistry_(Tokmakoff)/05%3A_Cooperativity/19%3A_Self-Assembly/19.04%3A_Shape_of_Self-Assembled_Amphiphiles',
      detail: 'p = V₀/(a_e ℓ₀); sphere V/A = R/3 with R ≤ ℓ₀ gives p ≤ 1/3; cylinders ≈ 1/2; bilayers ≈ 1.',
    },
    {
      title: 'Wikipedia, "Lipid polymorphism"',
      url: 'https://en.wikipedia.org/wiki/Lipid_polymorphism',
      detail: 'Inverted hexagonal (HII) phase has packing ratio above one (inverse cone); formed by phosphatidylethanolamine with unsaturated chains.',
    },
    {
      title: 'Portet & Dimova 2010, "A new method for measuring edge tensions and stability of lipid bilayers: effect of membrane composition", Biophysical Journal 99 (arXiv 1102.2034)',
      url: 'https://pdf.arxiv.org/pdf/1102.2034',
      detail: 'Edge tension: DOPC 27.7 ± 2.5 pN; DOPC with cholesterol (5:1) 36.4 ± 1.9 pN; with DOPE 15.6 ± 1.3 pN.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 11, Biological Membranes: Life in Two Dimensions' },
  ],
}
