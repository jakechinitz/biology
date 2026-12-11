/**
 * The pathway the glucose animation follows: one molecule of glucose, its six carbon atoms, the
 * electron carriers it loads, and the ATP the cell gets back. Everything is data here so the counts
 * can be tested and the drawing stays simple.
 *
 * Accounting (per glucose, standard textbook values):
 * - Glycolysis (cytosol): 2 ATP spent, 4 made (net 2), 2 NADH.
 * - Pyruvate → acetyl-CoA (mitochondrion): 2 CO2, 2 NADH.
 * - Krebs cycle, two turns: 4 CO2, 6 NADH, 2 FADH2, 2 ATP (made directly or as GTP). The FADH2 stays bound
 *   inside succinate dehydrogenase, which is complex II, so its tokens are drawn at complex II.
 * - Electron transport: about 10 H+ pumped per NADH, 6 per FADH2 → 112 H+ (the 2 NADH from glycolysis
 *   assumed delivered by the malate–aspartate shuttle). 6 O2 consumed.
 * - ATP synthase: about 4 H+ per ATP, counting the cost of importing phosphate and exporting ATP → 28 ATP.
 * Total about 32. Mammalian ATP synthase's 8-subunit rotor makes it slightly cheaper per ATP, and the
 * glycerol-phosphate shuttle makes it dearer, so honest totals range roughly 30–34.
 */

export type Point = { x: number; y: number }

export interface Counters {
  atp: number
  nadh: number
  fadh2: number
  protons: number
  co2: number
  o2: number
  lactate: number
}

export interface Step {
  id: string
  title: string
  /** Where in the cell this happens. */
  place: string
  /** Narration, markdown. */
  text: string
  /** Seconds the transition takes at 1× speed. */
  seconds: number
  /** Counters once the step is complete. */
  counters: Counters
  /** Position of every entity at the end of the step; null = not present. */
  positions: Record<string, Point | null>
  /** Labels for carbon groups shown at this step, e.g. "glucose", "2 × pyruvate". */
  labels: { text: string; at: Point }[]
  /** Highlights a structure in the drawing. */
  focus?: 'glut' | 'glycolysis' | 'mito-entry' | 'krebs' | 'etc' | 'synthase' | 'ldh'
}

const ZERO: Counters = { atp: 0, nadh: 0, fadh2: 0, protons: 0, co2: 0, o2: 0, lactate: 0 }

// Landmarks in the 980 × 460 drawing (the strip right of the cell is where CO2 collects).
export const LAYOUT = {
  width: 980,
  height: 460,
  cell: { x: 80, y: 20, w: 800, h: 420 },
  glut: { x: 80, y: 120 },
  mitoOuter: { x: 500, y: 90, w: 370, h: 330 },
  mitoInner: { x: 520, y: 130, w: 330, h: 270 },
  /** Complexes and ATP synthase sit on the top edge of the inner membrane. */
  complexes: { I: 585, II: 645, III: 705, IV: 765, synthase: 825, y: 130 },
  krebs: { x: 690, y: 290, r: 52 },
  /** Where CO2 collects once it has left the cell. */
  co2Exit: { x: 922, y: 70 },
  lactateExit: { x: 40, y: 330 },
}

const ring = (center: Point, radius: number, count: number, phase = -Math.PI / 2): Point[] =>
  Array.from({ length: count }, (_, i) => ({
    x: center.x + radius * Math.cos(phase + (2 * Math.PI * i) / count),
    y: center.y + radius * Math.sin(phase + (2 * Math.PI * i) / count),
  }))

const CARBONS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'] as const
const NADH = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8', 'n9', 'n10'] as const
const FADH2 = ['f1', 'f2'] as const
export const ENTITIES = [...CARBONS, ...NADH, ...FADH2]
export const entityKind = (id: string): 'carbon' | 'nadh' | 'fadh2' => (id.startsWith('c') ? 'carbon' : id.startsWith('n') ? 'nadh' : 'fadh2')

function place(carbons: Point[], nadh: (Point | null)[] = [], fadh2: (Point | null)[] = []): Record<string, Point | null> {
  const positions: Record<string, Point | null> = {}
  CARBONS.forEach((id, i) => (positions[id] = carbons[i] ?? null))
  NADH.forEach((id, i) => (positions[id] = nadh[i] ?? null))
  FADH2.forEach((id, i) => (positions[id] = fadh2[i] ?? null))
  return positions
}

const exit = (i: number): Point => ({ x: LAYOUT.co2Exit.x, y: LAYOUT.co2Exit.y + i * 24 })
const pack = (start: Point, count: number, dx = 16): Point[] => Array.from({ length: count }, (_, i) => ({ x: start.x + i * dx, y: start.y }))

// Carbon positions for the stages.
const outside = ring({ x: 40, y: 120 }, 14, 6)
const inside = ring({ x: 140, y: 120 }, 14, 6)
const primed = ring({ x: 215, y: 160 }, 14, 6)
const halfA = ring({ x: 255, y: 105 }, 10, 3)
const halfB = ring({ x: 255, y: 215 }, 10, 3)
const pyruvateA = ring({ x: 385, y: 115 }, 10, 3)
const pyruvateB = ring({ x: 385, y: 225 }, 10, 3)
const matrixA = ring({ x: 575, y: 215 }, 10, 3)
const matrixB = ring({ x: 575, y: 300 }, 10, 3)
const acetylA = [{ x: 628, y: 262 }, { x: 642, y: 262 }]
const acetylB = [{ x: 628, y: 318 }, { x: 642, y: 318 }]

// NADH and FADH2 tokens: where they appear, and where they go to unload (complex I or II).
const glycolysisNadh = pack({ x: 330, y: 168 }, 2, 18)
const pdhNadh = pack({ x: 560, y: 360 }, 2, 18)
const krebsNadh = ring(LAYOUT.krebs, LAYOUT.krebs.r + 26, 6, -Math.PI / 3)
const atComplexI = { x: LAYOUT.complexes.I, y: LAYOUT.complexes.y + 22 }
const atComplexII = { x: LAYOUT.complexes.II, y: LAYOUT.complexes.y + 22 }
// FADH2 is made inside complex II (succinate dehydrogenase) and never leaves it.
const krebsFadh2 = [
  { x: LAYOUT.complexes.II - 8, y: LAYOUT.complexes.y + 24 },
  { x: LAYOUT.complexes.II + 8, y: LAYOUT.complexes.y + 24 },
]

const allNadh = [...glycolysisNadh, ...pdhNadh, ...krebsNadh]

export const AEROBIC: Step[] = [
  {
    id: 'start',
    title: 'One glucose molecule',
    place: 'Outside the cell',
    text: `Glucose has **six carbon atoms** (the dots): five form a ring with an oxygen and the sixth hangs off it,
with hydrogens and oxygens attached. Its chemical
energy is stored in the arrangement of its electrons. Over the next steps the cell will strip those electrons
off, use them to pump protons, and let the protons drive a rotary motor that makes ATP. The carbons leave as CO₂.`,
    seconds: 1,
    counters: ZERO,
    positions: place(outside),
    labels: [{ text: 'glucose', at: { x: 40, y: 92 } }],
  },
  {
    id: 'transport',
    title: 'In through a transporter',
    place: 'Cell membrane',
    text: `Glucose is too polar to slip through the fatty membrane, so it enters through a **GLUT transporter**, a
protein that flips between facing out and facing in. No energy is spent: glucose simply flows down its
concentration gradient, because the cell uses it up as fast as it arrives.`,
    seconds: 1.6,
    counters: ZERO,
    positions: place(inside),
    labels: [{ text: 'glucose', at: { x: 140, y: 92 } }],
    focus: 'glut',
  },
  {
    id: 'invest',
    title: 'Glycolysis, part 1: invest two ATP',
    place: 'Cytosol',
    text: `The first steps of **glycolysis** cost energy. Two ATP each hand a phosphate group to the sugar. This traps
it in the cell (the transporter does not take phosphorylated sugar) and destabilises it, ready to break.
An investment: −2 ATP.`,
    seconds: 1.8,
    counters: { ...ZERO, atp: -2 },
    positions: place(primed),
    labels: [{ text: 'fructose-1,6-bisphosphate', at: { x: 215, y: 132 } }],
    focus: 'glycolysis',
  },
  {
    id: 'split',
    title: 'Glycolysis, part 2: split in two',
    place: 'Cytosol',
    text: `The six-carbon sugar is cut into **two three-carbon halves**, each carrying one of the phosphates.
From here on, everything happens twice per glucose.`,
    seconds: 1.6,
    counters: { ...ZERO, atp: -2 },
    positions: place([...halfA, ...halfB]),
    labels: [
      { text: '3-carbon', at: { x: 255, y: 85 } },
      { text: '3-carbon', at: { x: 255, y: 245 } },
    ],
    focus: 'glycolysis',
  },
  {
    id: 'payoff',
    title: 'Glycolysis, part 3: the payoff',
    place: 'Cytosol',
    text: `Each half is oxidised: electrons are pulled off and loaded onto a carrier, **NAD⁺ → NADH** (the glowing
packets). The energy released, together with a later rearrangement, makes high-energy phosphate groups that
are handed straight to ADP, making ATP.
Four ATP made, two spent: **net +2 ATP and 2 NADH**, and two molecules of **pyruvate**.`,
    seconds: 2,
    counters: { ...ZERO, atp: 2, nadh: 2 },
    positions: place([...pyruvateA, ...pyruvateB], glycolysisNadh),
    labels: [
      { text: 'pyruvate', at: { x: 385, y: 92 } },
      { text: 'pyruvate', at: { x: 385, y: 255 } },
    ],
    focus: 'glycolysis',
  },
  {
    id: 'into-mito',
    title: 'Into the mitochondrion',
    place: 'Both mitochondrial membranes',
    text: `Pyruvate crosses the mitochondrion's two membranes into the **matrix**, its innermost space. (The two NADH
from glycolysis cannot cross the inner membrane; a shuttle passes their electrons in instead.)`,
    seconds: 1.8,
    counters: { ...ZERO, atp: 2, nadh: 2 },
    positions: place([...matrixA, ...matrixB], glycolysisNadh),
    labels: [{ text: '2 × pyruvate', at: { x: 575, y: 190 } }],
    focus: 'mito-entry',
  },
  {
    id: 'pdh',
    title: 'The first carbons leave',
    place: 'Matrix',
    text: `A huge enzyme complex, **pyruvate dehydrogenase**, cuts one carbon off each pyruvate. It leaves as **CO₂**
(two of the six carbons are gone already), more electrons are loaded onto NADH, and the remaining two-carbon
pieces are handed on as **acetyl-CoA**.`,
    seconds: 2.2,
    counters: { ...ZERO, atp: 2, nadh: 4, co2: 2 },
    positions: place([exit(0), ...acetylA, exit(1), ...acetylB], [...glycolysisNadh, ...pdhNadh]),
    labels: [{ text: '2 × acetyl', at: { x: 635, y: 240 } }],
    focus: 'krebs',
  },
  {
    id: 'krebs',
    title: 'The Krebs cycle',
    place: 'Matrix',
    text: `Each acetyl group joins a four-carbon carrier and goes round the **Krebs cycle**, which strips off its
remaining electrons: per turn, 3 NADH, 1 FADH₂ (another carrier) and 1 ATP (made directly, or as GTP), and
2 more CO₂. The FADH₂ is made inside **succinate dehydrogenase**, a Krebs enzyme built into the inner membrane.
Two turns per glucose. All six carbons have now left as CO₂; **the energy now sits in the 10 NADH and 2 FADH₂.**
(Strictly, the carbons released in a given turn came from an earlier acetyl group; the cycle's carrier swaps
atoms around. The total is the same.)`,
    seconds: 3,
    counters: { ...ZERO, atp: 4, nadh: 10, fadh2: 2, co2: 6 },
    positions: place([0, 2, 3, 1, 4, 5].map(exit), allNadh, krebsFadh2),
    labels: [{ text: 'Krebs cycle', at: { x: LAYOUT.krebs.x, y: LAYOUT.krebs.y + 4 } }],
    focus: 'krebs',
  },
  {
    id: 'etc',
    title: 'The electron transport chain pumps protons',
    place: 'Inner membrane',
    text: `NADH carries its electrons to **complex I**. The FADH₂ never travels: succinate dehydrogenase *is*
**complex II** and passes its electrons straight on. They go down the chain (I or II → ubiquinone → III →
cytochrome c → IV), each step a drop in energy, and complexes I, III and IV use those drops to **move protons (H⁺)
out of the matrix** into the narrow space between the membranes. At the end, complex IV hands the electrons to
**oxygen**, which picks up protons and becomes water. That is why you breathe: oxygen is the final electron
acceptor. About 10 protons per NADH and 6 per FADH₂: **112 protons**.`,
    seconds: 6,
    counters: { ...ZERO, atp: 4, co2: 6, protons: 112, o2: 6 },
    positions: place(
      [0, 2, 3, 1, 4, 5].map(exit),
      NADH.map(() => atComplexI),
      FADH2.map(() => atComplexII),
    ),
    labels: [],
    focus: 'etc',
  },
  {
    id: 'synthase',
    title: 'ATP synthase: a proton turbine',
    place: 'Inner membrane',
    text: `The pumped protons are now concentrated outside the inner membrane, and the matrix side is negatively
charged: a battery of about 200 mV. The only way back is through **ATP synthase**. Each proton passing through
turns its rotor a notch; the spinning shaft squeezes ADP and phosphate together into ATP, three per turn.
Counting the cost of bringing phosphate in and shipping ATP out, about 4 protons per ATP: **112 protons → about
28 ATP.**`,
    seconds: 7,
    counters: { ...ZERO, atp: 32, co2: 6, protons: 0, o2: 6 },
    positions: place([0, 2, 3, 1, 4, 5].map(exit)),
    labels: [],
    focus: 'synthase',
  },
  {
    id: 'total',
    title: 'The score: about 32 ATP',
    place: 'Whole cell',
    text: `**Glucose + 6 O₂ → 6 CO₂ + 6 H₂O**, and about **32 ATP** (estimates run 30–34 depending on the shuttle and
the motor). Only 4 came directly from glycolysis and the Krebs cycle; **28 came from the proton gradient**.
Pumping ions across a membrane and letting them flow back is how nearly all life makes its energy, an idea
(Peter Mitchell's chemiosmosis) that Level 3 builds from the ground up. Now switch the oxygen off.`,
    seconds: 1,
    counters: { ...ZERO, atp: 32, co2: 6, o2: 6 },
    positions: place([0, 2, 3, 1, 4, 5].map(exit)),
    labels: [],
  },
]

const lactateOut = [...ring({ x: 40, y: 300 }, 10, 3), ...ring({ x: 40, y: 370 }, 10, 3)]

/** Without oxygen: glycolysis only, with pyruvate turned into lactate to free NAD⁺ again. */
export const ANAEROBIC: Step[] = [
  ...AEROBIC.slice(0, 5),
  {
    id: 'stall',
    title: 'No oxygen: the chain backs up',
    place: 'Mitochondrion',
    text: `Without oxygen at the end of the chain, electrons have nowhere to go. The chain jams, NADH cannot be
unloaded, and the Krebs cycle stops because it has no empty NAD⁺ to fill. The mitochondrion is idle.
Glycolysis would stop too, because it also needs NAD⁺.`,
    seconds: 2,
    counters: { ...ZERO, atp: 2, nadh: 2 },
    positions: place([...pyruvateA, ...pyruvateB], glycolysisNadh),
    labels: [
      { text: 'pyruvate', at: { x: 385, y: 92 } },
      { text: 'pyruvate', at: { x: 385, y: 255 } },
    ],
    focus: 'etc',
  },
  {
    id: 'lactate',
    title: 'Plan B: make lactate',
    place: 'Cytosol',
    text: `The cell's emergency fix: **lactate dehydrogenase** dumps NADH's electrons back onto pyruvate, making
**lactate**. That frees NAD⁺ so glycolysis can keep going, and the lactate is exported. All six carbons leave
as lactate, none as CO₂, and almost all of glucose's energy leaves with them.`,
    seconds: 2.4,
    counters: { ...ZERO, atp: 2, lactate: 2 },
    positions: place(lactateOut),
    labels: [{ text: '2 × lactate', at: { x: 40, y: 280 } }],
    focus: 'ldh',
  },
  {
    id: 'anaerobic-total',
    title: 'The score: 2 ATP',
    place: 'Whole cell',
    text: `**2 ATP instead of about 32.** A sprinting muscle leans on this path, even with oxygen present, when it
needs ATP faster than its mitochondria can supply it, and it can keep that up only for seconds to a minute or two;
the lactate is not waste, other tissues burn it. Many cancer cells also make lactate with oxygen present while
still respiring (the Warburg effect); a leading explanation is that it trades efficiency for speed and building
blocks.`,
    seconds: 1,
    counters: { ...ZERO, atp: 2, lactate: 2 },
    positions: place(lactateOut),
    labels: [],
  },
]
