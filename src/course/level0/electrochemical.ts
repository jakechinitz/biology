import { fmt, num } from '../answers'
import { FARADAY, thermalVoltage_mV } from '../constants'
import type { Topic } from '../types'

const VT = thermalVoltage_mV() // kT/e at 37 °C, mV
const DECADE = VT * Math.LN10 // ≈ 61.5 mV

/** Goldman-Hodgkin-Katz voltage for K⁺ and Na⁺ only, with b = P_Na/P_K. mV, inside relative to outside. */
function ghk(kIn: number, kOut: number, naIn: number, naOut: number, b: number): number {
  return DECADE * Math.log10((kOut + b * naOut) / (kIn + b * naIn))
}

export const electrochemical: Topic = {
  id: 'l0-electrochemical',
  level: 0,
  unit: 'electricity',
  title: 'The electrochemical gradient',
  summary: 'An ion feels concentration and voltage together; the driving force V_m − E sets its direction and its free energy, and the same idea gives the proton-motive force.',
  prereqs: ['l0-nernst', 'l0-free-energy', 'l0-ph'],
  minutes: 20,
  why: `An ion crossing a membrane is pushed by two things at once: the difference in its concentration and the voltage.
Combining them into one free energy tells you which way every ion will flow, how much energy each carries, and what
voltage a cell settles at when several ions leak at once. Applied to protons, the same sum is the proton-motive force,
the currency mitochondria use to make ATP.`,
  body: [
    {
      kind: 'text',
      md: `Move one ion of valence $z$ from outside to inside. Two things change:

- its **concentration** term, $kT\\ln(c_{\\text{in}}/c_{\\text{out}})$, the free-energy change from going to a more
  or less crowded place (negative if inside is more dilute);
- its **electrical** energy, $zeV_m$, with $V_m = V_{\\text{in}} - V_{\\text{out}}$.

Their sum is the change in the ion's free energy, often called its **electrochemical potential** difference:

$$\\Delta\\mu = kT\\ln\\frac{c_{\\text{in}}}{c_{\\text{out}}} + zeV_m.$$

The Nernst equation says $kT\\ln(c_{\\text{in}}/c_{\\text{out}}) = -zeE_{\\text{ion}}$, so the sum collapses to

$$\\Delta\\mu = ze\\,(V_m - E_{\\text{ion}}), \\qquad \\Delta G = zF\\,(V_m - E_{\\text{ion}})\\ \\text{per mole}.$$`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Driving force** $= V_m - E_{\\text{ion}}$. It is how far the membrane is from that ion's equilibrium.
Zero means no net flow. For a cation, a negative driving force means it flows **in** (its free energy falls on
entering); a positive one means it flows **out**. For an anion the directions swap. Either way, a positive driving
force gives an **outward current** (positive charge leaving or negative charge entering).`,
    },
    {
      kind: 'text',
      md: `For a mammalian cell at $V_m = -70$ mV, with the Nernst potentials of the previous topic:

| Ion | $E_{\\text{ion}}$ | Driving force $V_m - E$ | Net flow |
|---|---|---|---|
| K⁺ | −90 mV | +20 mV | out, gently |
| Na⁺ | +60 mV | −130 mV | in, strongly |
| Cl⁻ | −75 mV | +5 mV | in, barely |
| Ca²⁺ | +123 mV | −193 mV | in, very strongly (and $z = 2$ doubles the energy) |

Sodium entering releases $F \\times 0.130$ V $\\approx 12.5$ kJ/mol, about $4.9\\,kT$ per ion. That stored energy is
used: many **transporters** (membrane proteins that carry molecules across) let Na⁺ in only if it brings a sugar or
amino acid along.`,
    },
    {
      kind: 'text',
      md: `**What the pump pays.** The sodium-potassium pump moves 3 Na⁺ out and 2 K⁺ in for each ATP. Pushing Na⁺ out
costs $+12.5$ kJ/mol per ion; pushing K⁺ in costs $F \\times 0.020$ V $\\approx +1.9$ kJ/mol per ion. One cycle costs
about $3 \\times 12.5 + 2 \\times 1.9 \\approx 41$ kJ/mol. Inside living cells ATP hydrolysis releases roughly
47-70 kJ/mol (about 47 in growing *E. coli*, up to about 70 in recovering human muscle), so one ATP covers it with some
to spare. The pump also moves one net positive charge out per cycle, so it adds slightly to the negative voltage.`,
    },
    {
      kind: 'text',
      md: `**The Goldman equation.** A resting cell leaks K⁺ and Na⁺ (and often Cl⁻) at once, so it cannot sit at
every ion's Nernst potential. It settles where the currents cancel: K⁺ leaking out balances Na⁺ leaking in. Assuming
each ion crosses independently through a uniform field, Goldman, Hodgkin and Katz derived

$$V_m = \\frac{kT}{e}\\,\\ln\\frac{P_K[\\text{K}]_{\\text{out}} + P_{Na}[\\text{Na}]_{\\text{out}} + P_{Cl}[\\text{Cl}]_{\\text{in}}}{P_K[\\text{K}]_{\\text{in}} + P_{Na}[\\text{Na}]_{\\text{in}} + P_{Cl}[\\text{Cl}]_{\\text{out}}}.$$

$P$ is each ion's **permeability** (how easily it crosses). Cl⁻ appears upside down because its charge is negative.
With only one permeant ion it reduces to the Nernst equation; with several it is a weighted compromise in which the
most permeable ion dominates.

With the mammalian concentrations above and Na⁺ only 3% as permeable as K⁺ ($P_{Na}/P_K = 0.03$), ignoring Cl⁻:

$$V_m = 61.5\\,\\log_{10}\\frac{4.5 + 0.03 \\times 140}{130 + 0.03 \\times 15} \\approx -72\\ \\text{mV}.$$

| $P_{Na}/P_K$ | $V_m$ |
|---|---|
| 0.01 | −83 mV |
| 0.03 | −72 mV |
| 0.05 | −65 mV |
| 1 | 0 mV |
| 20 | +50 mV |

The last row is the idea of the nerve impulse: open enough sodium channels and the voltage swings toward $E_{Na}$. In
their classic work on the squid giant axon, a nerve fibre so thick that wires could be pushed inside it, Hodgkin and
Katz used $P_K : P_{Na} : P_{Cl} = 1 : 0.04 : 0.45$ at rest.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The resting potential is a **steady state, not an equilibrium**. Neither K⁺ nor Na⁺ is at its Nernst
potential, so both leak all the time; the voltage holds only because the pump keeps putting them back, at a steady
cost in ATP. Stop the pump and the gradients, and with them the voltage, slowly run down.`,
    },
    {
      kind: 'media',
      id: 'mitochondria-tem-howard',
      caption: 'A real electron micrograph of two mitochondria in a thin slice of lung tissue. The folded inner membrane encloses the matrix; protons are pumped out across it and flow back in through ATP synthase. That flow is what the proton-motive force measures.',
    },
    {
      kind: 'text',
      md: `**The proton-motive force.** Apply the same sum to protons ($z = +1$). Since
$\\text{pH} = -\\log_{10}[\\text{H}^+]$, the concentration term is
$kT\\ln([\\text{H}^+]_{\\text{in}}/[\\text{H}^+]_{\\text{out}}) = -2.303\\,kT\\,\\Delta\\text{pH}$ with
$\\Delta\\text{pH} = \\text{pH}_{\\text{in}} - \\text{pH}_{\\text{out}}$. Dividing the free energy by $e$ gives a
voltage, the **proton-motive force**:

$$\\Delta p = \\Delta\\psi - 2.303\\,\\frac{kT}{e}\\,\\Delta\\text{pH} \\approx \\Delta\\psi - 61.5\\ \\text{mV} \\times \\Delta\\text{pH}\\quad(37\\ ^\\circ\\text{C}).$$

Here $\\Delta\\psi$ is the membrane voltage (inside minus outside) and a negative $\\Delta p$ means protons release
energy by flowing in. Each pH unit is worth about 60 mV.

For a mitochondrion, "inside" is the matrix, the innermost space, enclosed by the folded inner membrane. Its
voltage is about −160 mV. In one set of measurements on human cells
the matrix was at pH 7.78 and the space just outside the inner membrane at 6.88, a $\\Delta\\text{pH}$ of about 0.9.
Then $\\Delta p \\approx -160 - 61.5 \\times 0.9 \\approx -215$ mV. Both terms push protons in. Estimates vary with
tissue and state; a measurement on rat liver mitochondria gave a total of about 172 mV in magnitude, so think of
150-220 mV. At −215 mV each proton entering releases about $8\\,kT$, and with roughly 4 protons used per ATP that is
about 83 kJ/mol available for each ATP made, comfortably more than the 47-70 kJ/mol ATP is worth. Level 3 follows
the protons through ATP synthase, the rotary machine in the inner membrane that makes ATP.`,
    },
  ],
  worked: {
    problem: `A cell sits at $V_m = -70$ mV (inside relative to outside), with Na⁺ at 15 mM inside and 140 mM outside, at
37 °C. Find the driving force on Na⁺, the free energy released per mole of Na⁺ entering, and the same in $kT$ per ion.`,
    steps: [
      '$E_{Na} = 61.5 \\log_{10}(140/15) = 61.5 \\times 0.970 \\approx +59.7$ mV.',
      'Driving force: $V_m - E_{Na} = -70 - 59.7 = -129.7$ mV. Negative for a cation: Na⁺ flows in.',
      'Per mole: $\\Delta G = zF(V_m - E) = 1 \\times 96{,}485 \\times (-0.1297) \\approx -12{,}500$ J/mol $= -12.5$ kJ/mol.',
      'Check by parts: concentration term $RT\\ln(15/140) = 2{,}579 \\times (-2.234) \\approx -5.76$ kJ/mol; electrical term $zFV_m = -6.75$ kJ/mol; sum $-12.5$ kJ/mol.',
      'Per ion in $kT$: $-129.7\\ \\text{mV} / 26.7\\ \\text{mV} \\approx -4.9\\,kT$.',
    ],
    answer: `The driving force is about −130 mV. Each mole of Na⁺ entering releases about 12.5 kJ, roughly $5\\,kT$ per
ion, a little over half of it from the voltage and the rest from the concentration difference.`,
  },
  problems: [
    {
      id: 'driving-force',
      make(rng) {
        const Vm = rng.pick([-90, -80, -70, -60, -50, -30])
        const ion = rng.pick([
          { name: 'K⁺', E: -90 },
          { name: 'Na⁺', E: 60 },
          { name: 'Ca²⁺', E: 123 },
          { name: 'Cl⁻', E: -75 },
        ])
        const df = Vm - ion.E
        const safeVm = df === 0 ? Vm + 5 : Vm
        const answer = safeVm - ion.E
        return {
          kind: 'numeric',
          prompt: `The membrane potential is ${safeVm} mV (inside relative to outside) and the Nernst potential of
${ion.name} is ${ion.E} mV. What is the driving force $V_m - E$ on ${ion.name}, in mV? Give the sign.`,
          answer,
          unit: 'mV',
          solution: `$V_m - E = ${safeVm} - (${ion.E}) = ${answer}$ mV. ${answer > 0 ? 'Positive: outward current' : 'Negative: inward current'}${ion.name === 'Cl⁻' ? ` (for Cl⁻, ${answer > 0 ? 'outward current means Cl⁻ moving in' : 'inward current means Cl⁻ moving out'})` : ''}.`,
        }
      },
    },
    {
      id: 'free-energy-per-mole',
      make(rng) {
        const z = rng.pick([1, 2])
        const Vm = rng.pick([-90, -70, -60])
        const E = z === 2 ? rng.pick([110, 123, 130]) : rng.pick([-95, -85, 55, 65])
        const G = (z * FARADAY * (Vm - E) * 1e-3) / 1000
        return {
          kind: 'numeric',
          prompt: `An ion of valence $z = ${z}$ has a Nernst potential of ${E} mV; the membrane potential is ${Vm} mV
(both inside relative to outside). What is the free-energy change, in kJ/mol, for moving one mole of it from outside
to inside? Use $F = 96{,}485$ C/mol and give the sign (negative means it flows in spontaneously).`,
          answer: G,
          unit: 'kJ/mol',
          solution: `$V_m - E = ${Vm} - (${E}) = ${Vm - E}$ mV $= ${fmt((Vm - E) / 1000)}$ V. $\\Delta G = zF(V_m - E) = ${z} \\times 96{,}485 \\times (${fmt((Vm - E) / 1000)})$ J/mol $\\approx$ ${num(G)} kJ/mol.`,
        }
      },
    },
    {
      id: 'goldman',
      make(rng) {
        const kIn = rng.pick([120, 130, 140])
        const kOut = rng.pick([4, 5])
        const naIn = rng.pick([10, 15])
        const naOut = rng.pick([140, 145])
        const b = rng.pick([0.01, 0.02, 0.04, 0.05, 0.1])
        const V = ghk(kIn, kOut, naIn, naOut, b)
        return {
          kind: 'numeric',
          prompt: `A membrane is permeable to K⁺ and Na⁺ only, with $P_{Na}/P_K = ${b}$. Concentrations: K⁺ ${kIn} mM in,
${kOut} mM out; Na⁺ ${naIn} mM in, ${naOut} mM out. Use the Goldman equation at 37 °C (${fmt(DECADE)} mV per tenfold
ratio) to find the resting potential, inside relative to outside, in mV.`,
          answer: V,
          unit: 'mV',
          solution: `Divide top and bottom by $P_K$: $V = ${fmt(DECADE)}\\log_{10}\\dfrac{${kOut} + ${b} \\times ${naOut}}{${kIn} + ${b} \\times ${naIn}}
= ${fmt(DECADE)}\\log_{10}\\dfrac{${fmt(kOut + b * naOut)}}{${fmt(kIn + b * naIn)}} \\approx$ ${num(V)} mV.`,
          hint: 'Only the ratio of permeabilities matters.',
        }
      },
    },
    {
      id: 'pmf',
      make(rng) {
        const psi = rng.pick([-120, -140, -150, -160, -180])
        const pHin = rng.pick([7.6, 7.8, 8.0])
        const pHout = rng.pick([6.9, 7.0, 7.2])
        const dpH = pHin - pHout
        const dp = psi - DECADE * dpH
        return {
          kind: 'numeric',
          prompt: `Across a membrane at 37 °C, the voltage is $\\Delta\\psi = ${psi}$ mV (inside relative to outside), the
inside is at pH ${pHin} and the outside at pH ${pHout}. What is the proton-motive force
$\\Delta p = \\Delta\\psi - ${fmt(DECADE)}\\ \\text{mV} \\times (\\text{pH}_{\\text{in}} - \\text{pH}_{\\text{out}})$, in mV?`,
          answer: dp,
          unit: 'mV',
          solution: `$\\Delta\\text{pH} = ${pHin} - ${pHout} = ${fmt(dpH)}$. $\\Delta p = ${psi} - ${fmt(DECADE)} \\times ${fmt(dpH)} \\approx$ ${num(dp)} mV.
Both terms are negative: the voltage and the pH difference both drive protons inward.`,
        }
      },
    },
    {
      id: 'pump-budget',
      make(rng) {
        const Vm = rng.pick([-80, -70, -60])
        const ENa = rng.pick([55, 60, 65])
        const EK = rng.pick([-95, -90, -85])
        const costNa = -1 * FARADAY * (Vm - ENa) * 1e-3 / 1000 // moving Na⁺ out reverses the inward ΔG
        const costK = FARADAY * (Vm - EK) * 1e-3 / 1000
        const total = 3 * costNa + 2 * costK
        return {
          kind: 'numeric',
          prompt: `The sodium-potassium pump moves 3 Na⁺ out and 2 K⁺ in per cycle. With $V_m = ${Vm}$ mV, $E_{Na} = ${ENa}$ mV
and $E_K = ${EK}$ mV (all inside relative to outside), what is the free energy it must supply per mole of cycles, in kJ/mol?
Use $F = 96{,}485$ C/mol.`,
          answer: total,
          unit: 'kJ/mol',
          solution: `Na⁺ in would release $F(V_m - E_{Na}) = ${fmt(-costNa)}$ kJ/mol, so pushing it out costs ${num(costNa)} each.
K⁺ in costs $F(V_m - E_K) = ${fmt(costK)}$ kJ/mol each. Total $= 3 \\times ${fmt(costNa)} + 2 \\times ${fmt(costK)} \\approx$ ${num(total)} kJ/mol,
within what one ATP (about 47-70 kJ/mol in cells) can pay.`,
        }
      },
    },
    {
      id: 'why-in-between',
      make() {
        return {
          kind: 'choice',
          prompt: 'A neuron rests at −70 mV, with $E_K = -90$ mV and $E_{Na} = +60$ mV. Why does it sit between them, much closer to $E_K$?',
          options: [
            'At rest the membrane is far more permeable to K⁺ than to Na⁺, so the zero-current voltage is weighted toward E_K.',
            'There are more K⁺ ions than Na⁺ ions in total, so K⁺ sets the voltage by sheer numbers.',
            'The voltage is the simple average of the Nernst potentials, shifted by the pump.',
            'K⁺ is at equilibrium at rest, and Na⁺ is excluded from the cell entirely.',
          ],
          correct: 0,
          solution: `The Goldman equation weights each ion by its permeability. With $P_{Na}/P_K$ of a few percent, the voltage
lands near $E_K$ but is pulled some way toward $E_{Na}$ by the small Na⁺ leak. Neither ion is at equilibrium.`,
        }
      },
    },
    {
      id: 'steady-not-equilibrium',
      make() {
        return {
          kind: 'explain',
          prompt: `In two or three sentences, explain why a cell's resting potential is a steady state rather than an
equilibrium, and what this costs the cell.`,
          modelAnswer: `At rest the voltage is not at the Nernst potential of K⁺ or Na⁺, so both have a nonzero driving force
and keep leaking (K⁺ out, Na⁺ in); the voltage is steady only because these currents cancel. The leaks would slowly run
down the gradients, so the sodium-potassium pump must keep moving the ions back, spending ATP continuously.`,
          rubric: [
            'Notes that K⁺ and Na⁺ are not at their Nernst potentials, so they have nonzero driving forces',
            'Says the voltage is constant because the leak currents cancel, not because flows stop',
            'Identifies the continuous ATP cost of pumping to maintain the gradients',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Byrne et al., Neuroscience Online (UTHealth / Stony Brook), "Membrane Transport", Table 2',
      url: 'https://neurotext.library.stonybrook.edu/C1/C1_5/C1_5.html',
      detail: 'Typical mammal: Na⁺ 15 in / 140 out; K⁺ 130 / 4.5; Ca²⁺ 0.0001 / 1; Cl⁻ 7 / 116 mM.',
    },
    {
      title: 'Byrne et al., Neuroscience Online (UTHealth / Stony Brook), "The Goldman Equation"',
      url: 'https://neurotext.library.stonybrook.edu/C3/C3_6/C3_6.html',
      detail: 'P_Na/P_K ≈ 0.03 gives −72 mV with these concentrations at 37 °C (61.5 mV factor).',
    },
    {
      title: 'J. Gen. Physiol. 149(10):911 (2017), "The enduring legacy of the constant-field equation"',
      url: 'https://rupress.org/jgp/article/149/10/911/43579/The-enduring-legacy-of-the-constant-field-equation',
      detail: 'Hodgkin & Katz (1949) used P_K : P_Na : P_Cl = 1 : 0.04 : 0.45 for the resting squid axon.',
    },
    {
      title: 'Wikipedia: Sodium–potassium pump',
      url: 'https://en.wikipedia.org/wiki/Sodium%E2%80%93potassium_pump',
      detail: '3 Na⁺ out and 2 K⁺ in per ATP.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'In vivo ΔG of ATP hydrolysis ≈ −47 kJ/mol in E. coli on glucose (BNID 101964), up to ≈ −70 kJ/mol in recovering human muscle (BNID 101944).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the electric potential difference across membranes?"',
      url: 'https://book.bionumbers.org/what-is-the-electric-potential-difference-across-membranes/',
      detail: 'Mitochondrial membrane potential ≈ 160 mV; each pH unit adds ≈ 60 mV to the proton-motive force; ≈ 4 protons per ATP.',
    },
    {
      title: 'BioNumbers BNID 107272 and 107271: pH in the mitochondrial matrix and intermembrane space (human ECV304 cells)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=107272',
      detail: 'Matrix 7.78 ± 0.17; intermembrane space 6.88 ± 0.09 (BNID 107271); cytosol 7.59 (Porcelli et al. 2005).',
    },
    {
      title: 'BioNumbers BNID 101103: total proton-motive force across the membrane of respiring mitochondria',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101103',
      detail: '172 ± 12 mV (perfused rat liver; Mollica et al. 1998), calculated as Δψ + 61·ΔpH.',
    },
  ],
}
