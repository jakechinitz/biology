import { fmt, num } from '../answers'
import { AVOGADRO, ELEMENTARY_CHARGE, VACUUM_PERMITTIVITY } from '../constants'
import type { Topic } from '../types'

/** Specific membrane capacitance, 1 µF/cm² = 0.01 F/m² (BNID 110759). */
const C_SP = 1e-2 // F/m²

export const membraneCapacitor: Topic = {
  id: 'l0-membrane-capacitor',
  level: 0,
  unit: 'electricity',
  title: 'The membrane as a capacitor',
  summary: 'About 1 µF/cm²: a few thousand ions per square micron set a membrane at 100 mV, a negligible share of the ions in the cell.',
  prereqs: ['l0-charge-voltage', 'l0-counting'],
  minutes: 15,
  why: `A membrane voltage is made of charge, so it is natural to ask how much. The answer is astonishingly little:
moving about one part in 10⁴ to 10⁵ of a cell's ions across its membrane sets its voltage. That is why a neuron can fire
thousands of times without running down its ion gradients, and why voltage and concentration can be treated as
separate dials in every later topic.`,
  body: [
    {
      kind: 'text',
      md: `A **capacitor** is two conductors (materials that let charge flow) separated by an insulator (one that does
not). Put a voltage across it and equal and opposite charges gather on the two sides; the amount of charge per volt
is its **capacitance** $C$, measured in farads (F, coulombs per volt). Cells deal in microfarads (µF, $10^{-6}$ F),
picofarads (pF, $10^{-12}$ F) and femtofarads (fF, $10^{-15}$ F):

$$Q = C\\,V.$$

A cell membrane is exactly this. The salty water inside and outside conducts. The membrane itself is a **lipid
bilayer**: a sheet two lipid molecules thick, with their oily tails pointing inward, and that oily core insulates. When the inside is at −70 mV, a thin film of extra negative ions hugs the inner face of the membrane, and a
matching film of extra positive ions hugs the outer face. The bulk of the cytoplasm (the fluid inside the cell)
stays neutral.`,
    },
    {
      kind: 'text',
      md: `For two flat plates of area $A$ a distance $d$ apart, filled with a material of relative permittivity
$\\varepsilon_r$ (how many times the material weakens electric forces compared with empty space), the capacitance
per area is

$$\\frac{C}{A} = \\frac{\\varepsilon_r\\,\\varepsilon_0}{d},$$

where $\\varepsilon_0 = 8.85 \\times 10^{-12}$ F/m is the permittivity of empty space. The hydrocarbon core of a
membrane has $\\varepsilon_r \\approx 2$ and the bilayer is about 4 nm thick, so the estimate is
$2 \\times 8.85 \\times 10^{-12} / 4 \\times 10^{-9} \\approx 4.4 \\times 10^{-3}$ F/m², or 0.44 µF/cm².

Measured membranes come out at about **1 µF/cm²**, so the crude estimate is right to within a factor of about two
(the truly insulating layer is thinner than the whole bilayer, which raises $C$). From here on, use the measured value.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Specific membrane capacitance ≈ 1 µF/cm²** $= 0.01$ F/m² $= 10$ fF per µm². It is nearly the same for
every cell membrane, because every membrane is the same thin film of lipid.`,
    },
    {
      kind: 'text',
      md: `**How many ions?** At 100 mV, each square metre carries $Q/A = 0.01 \\times 0.1 = 10^{-3}$ C. One µm² is
$10^{-12}$ m², so it carries $10^{-15}$ C, which is

$$\\frac{10^{-15}\\ \\text{C}}{1.6 \\times 10^{-19}\\ \\text{C per ion}} \\approx 6{,}200\\ \\text{monovalent ions per µm}^2.$$

Compare that with what is in the cell. One cubic micron of a 1 mM solution holds about $6 \\times 10^{5}$ molecules,
so 130 mM of K⁺ is about $8 \\times 10^{7}$ ions per µm³. A single cubic micron of cytoplasm holds over ten
thousand times more potassium than it takes to charge a square micron of membrane to 100 mV.

For a spherical cell 20 µm across, roughly the size of a human cell grown in a dish:

| Quantity | Value |
|---|---|
| Membrane area, $4\\pi r^2$ | 1,257 µm² |
| Capacitance (× 1 µF/cm²) | 12.6 pF |
| Ions to charge it to 100 mV | $7.8 \\times 10^{6}$ |
| Volume, $\\tfrac43\\pi r^3$ | 4,189 µm³ |
| K⁺ ions inside at 130 mM | $3.3 \\times 10^{11}$ |
| Fraction of the K⁺ needed | $2.4 \\times 10^{-5}$ |

The fraction has a tidy formula. Dividing charge on the surface by ions in the volume gives
$3\\,C_{\\text{sp}} V / (F\\,c\\,r)$, where $F$ is the Faraday constant, $c$ the concentration and $r$ the radius. Bigger
cells need an even smaller share. Estimates for real cells agree: about $10^{-5}$ of the charge in a muscle cell 50 µm
across, and about one part in $10^{4}$ in a bacterium.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Changing the membrane voltage by 100 mV moves only about one part in 10⁴ to 10⁵ of the cell's ions. So **voltage changes
leave concentrations essentially unchanged**, and the two can be treated as independent: the ion gradients set the
equilibrium voltages (next topic), while a handful of ions crossing sets the actual voltage.`,
    },
    {
      kind: 'text',
      md: `The flip side is that the capacitor holds very little energy, and it charges and discharges fast. An open
channel passes about $10^{7}$ ions per second, so a thousand open channels move the $7.8 \\times 10^{6}$ ions of the
table in under a millisecond: that is the time scale of a nerve impulse, the brief voltage spike a neuron fires
(Level 7). In *E. coli*, whose membrane
voltage drives much of its ATP production, the charge on the membrane is enough for fewer than $10^{4}$ ATP and would
be spent in about a millisecond if the cell stopped pumping. A membrane voltage is a flow kept topped up, not a store.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Electroneutrality" (positive and negative charges balance) holds for the bulk of the cytoplasm and the
outside fluid. It fails only in the thin layers right at the membrane, and that tiny imbalance is the whole membrane
voltage. Both statements are true at once.`,
    },
  ],
  worked: {
    problem: `A spherical cell 20 µm in diameter starts with no membrane voltage. How many K⁺ ions must leave it to
bring it to −70 mV, and what fraction of its K⁺ is that if the inside holds 130 mM?`,
    steps: [
      'Area: $4\\pi r^2 = 4\\pi \\times 10^2 \\approx 1{,}257$ µm² $= 1.257 \\times 10^{-9}$ m².',
      'Capacitance: $C = 0.01$ F/m² $\\times 1.257 \\times 10^{-9}$ m² $\\approx 1.26 \\times 10^{-11}$ F $= 12.6$ pF.',
      'Charge: $Q = CV = 1.26 \\times 10^{-11} \\times 0.070 \\approx 8.8 \\times 10^{-13}$ C.',
      'Ions: $8.8 \\times 10^{-13} / 1.602 \\times 10^{-19} \\approx 5.5 \\times 10^{6}$ K⁺ ions.',
      'K⁺ inside: volume $\\tfrac43\\pi r^3 \\approx 4{,}189$ µm³; at 130 mM ($1.3 \\times 10^{-1}$ mol/L $\\approx 7.8 \\times 10^{7}$ per µm³) that is about $3.3 \\times 10^{11}$ ions.',
      'Fraction: $5.5 \\times 10^{6} / 3.3 \\times 10^{11} \\approx 1.7 \\times 10^{-5}$.',
    ],
    answer: `About 5.5 million K⁺ ions, less than two parts in a hundred thousand of the cell's potassium. The
concentration inside does not measurably change.`,
  },
  problems: [
    {
      id: 'ions-per-area',
      make(rng) {
        const V = rng.pick([20, 50, 70, 100, 150])
        const n = (C_SP * 1e-12 * V * 1e-3) / ELEMENTARY_CHARGE
        return {
          kind: 'numeric',
          prompt: `A membrane with specific capacitance 1 µF/cm² holds ${V} mV. How many monovalent ions per µm² make up
the charge on each face? ($e = 1.602 \\times 10^{-19}$ C; 1 µF/cm² $= 10^{-14}$ F/µm².)`,
          answer: n,
          unit: 'ions/µm²',
          solution: `$Q/A = 10^{-14} \\times ${V} \\times 10^{-3} = ${fmt(1e-14 * V * 1e-3)}$ C per µm². Divide by $e$: ${num(n)} ions/µm².`,
        }
      },
    },
    {
      id: 'cell-capacitance',
      make(rng) {
        const d = rng.pick([5, 10, 20, 30, 50])
        const r = d / 2
        const CpF = C_SP * 4 * Math.PI * (r * 1e-6) ** 2 * 1e12
        return {
          kind: 'numeric',
          prompt: `What is the membrane capacitance, in picofarads, of a spherical cell ${d} µm in diameter? Take the
specific capacitance as 1 µF/cm² (0.01 F/m²).`,
          answer: CpF,
          unit: 'pF',
          solution: `Area $= 4\\pi (${r}\\ \\text{µm})^2 = ${fmt(4 * Math.PI * r * r)}$ µm² $= ${fmt(4 * Math.PI * (r * 1e-6) ** 2)}$ m².
$C = 0.01 \\times$ area $=$ ${num(CpF)} pF.`,
        }
      },
    },
    {
      id: 'fraction-of-ions',
      make(rng) {
        const d = rng.pick([2, 10, 20, 50])
        const V = rng.pick([70, 100])
        const c = rng.pick([100, 130, 150])
        const r = (d / 2) * 1e-6
        const fraction = (3 * C_SP * V * 1e-3) / (ELEMENTARY_CHARGE * AVOGADRO * c * r)
        return {
          kind: 'numeric',
          prompt: `A spherical cell ${d} µm in diameter (specific capacitance 1 µF/cm²) is charged to ${V} mV by moving
K⁺ out of it. The cell holds ${c} mM K⁺. What fraction of its K⁺ ions had to move? Use the formula
$3\\,C_{\\text{sp}}V/(F c r)$ with $F = 96{,}485$ C/mol, and remember 1 mM = 1 mol/m³.`,
          answer: fraction,
          solution: `$r = ${fmt(r)}$ m, $c = ${c}$ mol/m³. Fraction $= 3 \\times 0.01 \\times ${V / 1000} / (96{,}485 \\times ${c} \\times ${fmt(r)})
\\approx$ ${num(fraction)}.`,
          hint: 'Charge on the surface divided by ions in the volume: $C_{sp} V \\cdot 4\\pi r^2$ over $c F \\cdot \\tfrac43\\pi r^3$.',
        }
      },
    },
    {
      id: 'current-changes-voltage',
      make(rng) {
        const I = rng.pick([10, 50, 100, 200])
        const t = rng.pick([0.1, 0.5, 1, 2])
        const C = rng.pick([5, 10, 20, 50])
        const dV = ((I * 1e-12 * t * 1e-3) / (C * 1e-12)) * 1e3
        return {
          kind: 'numeric',
          prompt: `A neuron's membrane capacitance is ${C} pF. A current of ${I} pA flows into it for ${t} ms, and none
leaks out. By how many millivolts does its membrane voltage change?`,
          answer: dV,
          unit: 'mV',
          solution: `Charge delivered: $Q = It = ${I} \\times 10^{-12} \\times ${t} \\times 10^{-3} = ${fmt(I * 1e-12 * t * 1e-3)}$ C.
$\\Delta V = Q/C = ${fmt(I * 1e-12 * t * 1e-3)} / (${C} \\times 10^{-12}) =$ ${num(dV)} mV.`,
        }
      },
    },
    {
      id: 'voltage-from-ions',
      make(rng) {
        const n = rng.pick([1000, 2000, 3000, 5000, 8000])
        const V = ((n * ELEMENTARY_CHARGE) / (C_SP * 1e-12)) * 1e3
        return {
          kind: 'numeric',
          prompt: `A patch of membrane (1 µF/cm², i.e. $10^{-14}$ F per µm²) carries an imbalance of ${n.toLocaleString('en-US')}
monovalent ions per µm². What voltage, in mV, is across it? ($e = 1.602 \\times 10^{-19}$ C.)`,
          answer: V,
          unit: 'mV',
          solution: `$Q = ${n} \\times 1.602 \\times 10^{-19} = ${fmt(n * ELEMENTARY_CHARGE)}$ C per µm². $V = Q/C = ${fmt(n * ELEMENTARY_CHARGE)} / 10^{-14}$
V $=$ ${num(V)} mV.`,
        }
      },
    },
    {
      id: 'parallel-plate',
      make(rng) {
        const er = rng.pick([2, 2.5, 3])
        const d = rng.pick([3, 4, 5])
        const c = ((er * VACUUM_PERMITTIVITY) / (d * 1e-9)) * 100 // µF/cm²
        return {
          kind: 'numeric',
          prompt: `Model a membrane as a parallel-plate capacitor with an insulating layer ${d} nm thick and relative
permittivity ${er}. What specific capacitance does that give, in µF/cm²? ($\\varepsilon_0 = 8.85 \\times 10^{-12}$ F/m;
1 F/m² = 100 µF/cm².)`,
          answer: c,
          unit: 'µF/cm²',
          solution: `$C/A = \\varepsilon_r \\varepsilon_0 / d = ${er} \\times 8.85 \\times 10^{-12} / (${d} \\times 10^{-9}) = ${fmt(c / 100)}$ F/m²
$=$ ${num(c)} µF/cm². Real membranes measure about 1 µF/cm².`,
        }
      },
    },
    {
      id: 'why-concentrations-stay',
      make() {
        return {
          kind: 'choice',
          prompt: 'During a nerve impulse the membrane voltage swings by about 100 mV. Why do the ion concentrations inside the neuron barely change?',
          options: [
            'The membrane is a capacitor of about 1 µF/cm², so 100 mV needs only a few thousand ions per µm², a tiny share of the ions in the cell.',
            'The ions that cross are immediately pumped back, within microseconds, by the sodium-potassium pump.',
            'Voltage changes are carried by electrons in the membrane, not by ions.',
            'Only the ions inside the membrane itself move, so the cytoplasm is unaffected by definition.',
          ],
          correct: 0,
          solution: `$Q = CV$ with $C \\approx 1$ µF/cm² gives about 6,000 ions per µm² for 100 mV, against tens of millions of
ions in each µm³ of cytoplasm. The pump does restore gradients, but over far longer times than an impulse.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'BioNumbers BNID 110759: specific membrane capacitance',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110759',
      detail: '~1 µF/cm² (Andersen 2013).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the electric potential difference across membranes?"',
      url: 'https://book.bionumbers.org/what-is-the-electric-potential-difference-across-membranes/',
      detail: 'Membrane width ≈ 4 nm, εr ≈ 2 (BNID 104080); in E. coli the charges needed are ≈ 1/10,000 of the cell\'s ion charge; stored membrane charge would supply < 10⁴ ATP, depleted in ≈ 1 ms.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the concentrations of different ions in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-concentrations-of-different-ions-in-cells/',
      detail: 'Depolarisation of a ~50 µm muscle cell changes about 10⁻⁵ of its charge (BNID 111449).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'HeLa cell ≈ 20 µm across.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many ions pass through an ion channel per second?"',
      url: 'https://book.bionumbers.org/how-many-ions-pass-through-an-ion-channel-per-second/',
      detail: 'Open channel ≈ 10⁷ ions/s (BNID 103163).',
    },
    {
      title: 'Byrne et al., Neuroscience Online (UTHealth / Stony Brook), "Membrane Transport", Table 2',
      url: 'https://neurotext.library.stonybrook.edu/C1/C1_5/C1_5.html',
      detail: 'Mammalian intracellular K⁺ ≈ 130 mM.',
    },
  ],
}
