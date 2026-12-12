import { fmt, num } from '../answers'
import { FARADAY, thermalVoltage_mV } from '../constants'
import type { Topic } from '../types'

const VT = thermalVoltage_mV() // kT/e at 37 °C, about 26.7 mV
/** mV per tenfold change in [ox]/[red] for a two-electron couple at 37 °C, about 30.8 mV. */
const DECADE_2E = (VT * Math.LN10) / 2

/** Free energy, kJ/mol, for moving n moles of electrons from a couple at eDonor to one at eAcceptor (volts). */
const dG = (n: number, eDonor: number, eAcceptor: number) => (-n * FARADAY * (eAcceptor - eDonor)) / 1000

interface Couple {
  ox: string
  red: string
  e: number // E°' in volts, pH 7
}

/** Standard reduction potentials at pH 7 (see sources). */
const COUPLES: Couple[] = [
  { ox: 'H⁺', red: 'H₂', e: -0.42 },
  { ox: 'NAD⁺', red: 'NADH', e: -0.32 },
  { ox: 'pyruvate', red: 'lactate', e: -0.19 },
  { ox: 'fumarate', red: 'succinate', e: 0.03 },
  { ox: 'ubiquinone', red: 'ubiquinol', e: 0.045 },
  { ox: 'cytochrome c (Fe³⁺)', red: 'cytochrome c (Fe²⁺)', e: 0.25 },
  { ox: 'nitrate', red: 'nitrite', e: 0.4 },
  { ox: 'O₂', red: 'H₂O', e: 0.82 },
]

export const redox: Topic = {
  id: 'l3-redox',
  level: 3,
  unit: 'energy-currency',
  title: 'Redox: electrons falling downhill',
  summary: 'Every couple has a reduction potential; electrons flow toward the more positive one, releasing ΔG = −nFΔE. From NADH (−0.32 V) to oxygen (+0.82 V) is a 1.14 V drop worth about 220 kJ/mol.',
  prereqs: ['l0-electrochemical', 'l0-free-energy'],
  minutes: 22,
  why: `Food is a store of electrons, and respiration is those electrons falling from molecules that hold them loosely
to oxygen, which holds them tightly. Redox potentials turn that fall into volts, and one equation turns the volts into
free energy. Every later topic in this level, from glycolysis to ATP synthase, is a stage of this one descent.`,
  body: [
    {
      kind: 'text',
      md: `**Oxidation** is losing electrons; **reduction** is gaining them. They always happen together: an electron that
leaves one molecule must land on another. The pair of forms of one molecule, such as NAD⁺ and NADH, is a **redox
couple** (NAD⁺, nicotinamide adenine dinucleotide, is a small molecule every cell uses to carry electrons; the next
topic is about it): the *oxidised* form (fewer electrons) and the *reduced* form (more).

In biochemistry electrons usually travel with protons, as hydrogen atoms or as a **hydride ion** (H⁻, a proton with
two electrons). So removing hydrogen from a molecule is oxidising it, and the enzymes that do it are called
**dehydrogenases**.`,
    },
    {
      kind: 'text',
      md: `**Counting electrons in food.** Chemists track electrons with *oxidation states*: shared electrons are assigned to
the more electronegative atom, so H counts as +1 and O as −2. In glucose, C₆H₁₂O₆, the hydrogens contribute +12 and the
oxygens −12, so the six carbons average zero. In CO₂ each carbon is at +4. Burning glucose therefore removes
$6 \\times 4 = 24$ electrons. Each O₂ accepts four electrons (becoming two waters), so six O₂ are needed:

$$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2 \\rightarrow 6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O}$$

For any fuel C$_x$H$_y$O$_z$ the count is $4x + y - 2z$ electrons. Those 24 electrons are the whole story of this level:
glycolysis and the Krebs cycle move them onto carriers, and the respiratory chain delivers them to oxygen.`,
    },
    {
      kind: 'text',
      md: `**The redox potential.** How tightly a couple holds electrons is measured as a voltage. Pair the couple with a
reference electrode (hydrogen gas over acid) in a circuit and read the voltmeter; biochemists quote the value at
pH 7 with everything else at 1 M, written $E^{\\circ\\prime}$. A **negative** $E^{\\circ\\prime}$ means the reduced form
gives electrons away easily (a good donor). A **positive** one means the oxidised form pulls electrons in (a good
acceptor). Electrons flow spontaneously from the more negative couple to the more positive one, just as electrons in
a wire run toward the positive terminal.`,
    },
    {
      kind: 'text',
      md: `**From volts to free energy.** Level 0 showed that moving charge $q$ through a voltage $V$ changes its energy by
$qV$, and per mole an ion of valence $z$ gains $zFV$, where $F = 96{,}485$ C/mol is Faraday's constant (the charge of
a mole of electrons). Electrons have $z = -1$. Moving $n$ moles of them from a donor at $E_{\\text{donor}}$ to an
acceptor at $E_{\\text{acceptor}}$ changes the free energy by $(-nF)(E_{\\text{acceptor}} - E_{\\text{donor}})$:

$$\\Delta G = -nF\\,\\Delta E, \\qquad \\Delta E = E_{\\text{acceptor}} - E_{\\text{donor}}.$$

A positive $\\Delta E$ (downhill for electrons) gives a negative $\\Delta G$. One volt across one mole of electrons is
96.5 kJ; for a single electron it is 1 eV, about $37\\,kT$ at body temperature.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**$\\Delta G = -nF\\Delta E$.** Electrons fall from negative to positive potential. The energy is in the
*difference* between donor and acceptor, never in the electron itself: there are no "high-energy electrons", only
electrons sitting on loose donors next to a strong acceptor.`,
    },
    {
      kind: 'text',
      md: `**The electron tower.** Standard potentials at pH 7 for couples that appear in this level, from the most
generous donors at the top to the greediest acceptor at the bottom:

| Couple (oxidised / reduced) | $E^{\\circ\\prime}$ (V) |
|---|---|
| CO₂ / glucose (from the combustion energy, below) | about −0.42 |
| H⁺ / H₂ | −0.42 |
| NAD⁺ / NADH | −0.32 |
| NADP⁺ / NADPH | −0.32 |
| FAD / FADH₂ (free in solution) | −0.22 |
| sulfate / sulfide | −0.22 |
| pyruvate / lactate | −0.19 |
| fumarate / succinate | +0.03 |
| ubiquinone / ubiquinol | +0.045 |
| cytochrome c, Fe³⁺ / Fe²⁺ | +0.25 |
| nitrate / nitrite | +0.40 |
| O₂ / H₂O | +0.82 |

Most of these names return later in this level. FADH₂ is a second electron carrier. Ubiquinone and cytochrome c are
carriers in the **respiratory chain**, the set of membrane proteins that hands electrons to oxygen. Pyruvate, lactate,
fumarate and succinate are small acids made as sugar is broken down; nitrate and sulfate are salts that some microbes
breathe instead of oxygen.

Respiration walks electrons down this table: NADH at the top, then ubiquinone, cytochrome c, and finally oxygen.`,
    },
    {
      kind: 'text',
      md: `**NADH to oxygen.** The drop is $\\Delta E = 0.82 - (-0.32) = 1.14$ V, with two electrons per NADH:

$$\\Delta G = -2 \\times 96{,}485 \\times 1.14 \\approx -220\\ \\text{kJ/mol}.$$

That is about $85\\,kT$ per pair, and roughly four times what one ATP is worth inside a cell (about 50 kJ/mol). Released
in a single step it would simply heat the cell. The respiratory chain instead lets the electrons down in stages
through three proton pumps, which is the subject of *The electron transport chain*.`,
    },
    {
      kind: 'text',
      md: `**Where glucose sits.** Burning a mole of glucose releases about 2,880 kJ of free energy and moves 24 moles of
electrons to oxygen. The average drop is therefore

$$\\Delta E = \\frac{2{,}880{,}000}{24 \\times 96{,}485} \\approx 1.24\\ \\text{V},$$

so glucose's electrons start near $0.82 - 1.24 \\approx -0.42$ V, a little more negative than NADH. That is why the
cell can load them onto NAD⁺ at all. Per glucose it loads 10 NADH and 2 FADH₂: twelve pairs, exactly the 24 electrons
counted above. (The estimate uses standard conditions; inside cells the numbers shift by tens of millivolts.)`,
    },
    {
      kind: 'text',
      md: `**Real concentrations shift the potential.** Like the Nernst equation for ions, a couple's actual potential
depends on the ratio of its two forms:

$$E = E^{\\circ\\prime} + \\frac{RT}{nF}\\ln\\frac{[\\text{ox}]}{[\\text{red}]}.$$

For a two-electron couple at 37 °C that is about 30.8 mV per tenfold change in the ratio. In the mitochondrial matrix
(the interior of mitochondria, the double-membraned compartments where cells burn fuel with oxygen; a later topic)
NAD⁺ outnumbers NADH roughly tenfold, which moves the couple from −0.32 to about −0.29 V. The next topic uses this to
show how the cell runs two electron pools at very different voltages in the same compartment.`,
    },
    {
      kind: 'text',
      md: `**Why oxygen?** Many microbes respire without it, handing electrons to nitrate, fumarate, sulfate or CO₂ instead.
The tower shows the cost. Per NADH:

| Final acceptor | $E^{\\circ\\prime}$ (V) | $\\Delta G$ per NADH (kJ/mol) |
|---|---|---|
| O₂ → H₂O | +0.82 | −220 |
| nitrate → nitrite | +0.40 | −139 |
| fumarate → succinate | +0.03 | −68 |
| sulfate → sulfide | −0.22 | −19 |
| CO₂ → methane | −0.25 | −14 |

Oxygen sits at the bottom of the tower, so it releases the most. It also has a property that matters as much: its
ground state has two unpaired electrons with parallel spins (a *triplet*), and conserving spin makes direct reaction
with ordinary organic molecules slow at body temperature. So oxygen can fill the air and the blood without burning
everything it touches, and reacts quickly only where an enzyme such as cytochrome c oxidase (the last protein of the respiratory chain) catalyses it. A strong
acceptor that is also kinetically patient, and whose product is water, is a rare combination.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Sign conventions trip everyone. $E^{\\circ\\prime}$ is a *reduction* potential: it describes the couple
accepting electrons. To find which way electrons go, compare the two numbers; the more positive couple is
reduced. And $E^{\\circ\\prime}$ is for 1 M of each form at pH 7; inside a cell, use the actual ratio.`,
    },
    {
      kind: 'text',
      md: `Light does the opposite job in photosynthesis: it lifts electrons from water (+0.82 V) back to the top of the
tower, which is why plants can make the sugar that animals burn.`,
    },
  ],
  worked: {
    problem: `Without oxygen, *E. coli* can still respire by passing electrons from NADH to fumarate, which becomes
succinate. How much free energy does one mole of NADH release this way, compared with handing its electrons to
oxygen? Use standard potentials at pH 7.`,
    steps: [
      'Donor: NAD⁺/NADH at −0.32 V. Acceptors: fumarate/succinate at +0.03 V and O₂/H₂O at +0.82 V. NADH carries two electrons, so $n = 2$.',
      'Fumarate: $\\Delta E = 0.03 - (-0.32) = 0.35$ V. $\\Delta G = -2 \\times 96{,}485 \\times 0.35 \\approx -67.5$ kJ/mol.',
      'Oxygen: $\\Delta E = 0.82 - (-0.32) = 1.14$ V. $\\Delta G = -2 \\times 96{,}485 \\times 1.14 \\approx -220$ kJ/mol.',
      'Ratio: $67.5 / 220 \\approx 0.31$.',
    ],
    answer: `About −68 kJ/mol with fumarate, against about −220 kJ/mol with oxygen: the same NADH is worth roughly a third
as much. That is why bacteria switch to oxygen whenever it is available, and why oxygen-breathing cells can afford
so much more.`,
  },
  problems: [
    {
      id: 'dg-from-potentials',
      make(rng) {
        let a: Couple, b: Couple
        do {
          a = rng.pick(COUPLES)
          b = rng.pick(COUPLES)
        } while (Math.abs(a.e - b.e) < 0.05)
        const g = dG(2, a.e, b.e)
        return {
          kind: 'numeric',
          prompt: `Two electrons pass from ${a.red} to ${b.ox}. The couples are ${a.ox}/${a.red} at
$E^{\\circ\\prime} = ${a.e}$ V and ${b.ox}/${b.red} at $E^{\\circ\\prime} = ${b.e}$ V. What is $\\Delta G$ per mole, in
kJ/mol? Use $\\Delta G = -nF\\Delta E$ with $F = 96{,}485$ C/mol, and give the sign.`,
          answer: g,
          unit: 'kJ/mol',
          solution: `$\\Delta E = E_{\\text{acceptor}} - E_{\\text{donor}} = ${b.e} - (${a.e}) = ${fmt(b.e - a.e)}$ V.
$\\Delta G = -2 \\times 96{,}485 \\times (${fmt(b.e - a.e)}) \\approx$ ${num(g)} kJ/mol. ${g < 0 ? 'Negative: the electrons fall downhill and this runs on its own.' : 'Positive: this pushes electrons uphill, so it needs an energy input.'}`,
          hint: 'The acceptor is the couple that receives the electrons, whatever its potential.',
        }
      },
    },
    {
      id: 'de-from-dg',
      make(rng) {
        const g = rng.pick([-20, -30, -50, -70, -100, -150])
        const n = rng.pick([1, 2])
        const de = (-g * 1000) / (n * FARADAY) * 1000
        return {
          kind: 'numeric',
          prompt: `A redox reaction transferring ${n} electron${n === 2 ? 's' : ''} per molecule releases ${-g} kJ/mol
($\\Delta G = ${g}$ kJ/mol). How large a potential difference $\\Delta E$, in mV, does that correspond to? Use
$F = 96{,}485$ C/mol.`,
          answer: de,
          unit: 'mV',
          solution: `$\\Delta E = -\\Delta G / nF = ${-g * 1000} / (${n} \\times 96{,}485) \\approx ${fmt(de / 1000)}$ V $=$ ${num(de)} mV.`,
          hint: 'Rearrange $\\Delta G = -nF\\Delta E$ and convert kJ to J.',
        }
      },
    },
    {
      id: 'couple-potential',
      make(rng) {
        const couple = rng.pick([
          { name: 'NAD⁺/NADH', e0: -320 },
          { name: 'pyruvate/lactate', e0: -190 },
          { name: 'fumarate/succinate', e0: 30 },
          { name: 'ubiquinone/ubiquinol', e0: 45 },
        ])
        let ratio: number, e: number
        do {
          ratio = rng.pick([0.01, 0.1, 0.5, 3, 10, 30, 100, 700])
          e = couple.e0 + DECADE_2E * Math.log10(ratio)
        } while (Math.abs(e) < 10)
        return {
          kind: 'numeric',
          prompt: `The ${couple.name} couple ($n = 2$) has $E^{\\circ\\prime} = ${couple.e0}$ mV. In a compartment where
[oxidised]/[reduced] $= ${fmt(ratio)}$, what is its actual potential at 37 °C, in mV? Use
$E = E^{\\circ\\prime} + (${fmt(DECADE_2E)}\\ \\text{mV}) \\log_{10}([\\text{ox}]/[\\text{red}])$.`,
          answer: e,
          unit: 'mV',
          solution: `$\\log_{10}(${fmt(ratio)}) = ${fmt(Math.log10(ratio))}$. $E = ${couple.e0} + ${fmt(DECADE_2E)} \\times (${fmt(Math.log10(ratio))}) \\approx$ ${num(e)} mV.
${ratio > 1 ? 'More oxidised form than reduced pushes the potential positive: the pool is hungrier for electrons.' : 'More reduced form than oxidised pushes the potential negative: the pool is a better donor.'}`,
          // About ±2 mV: a relative 5% of −320 mV (16 mV) would accept E°' itself, ignoring the ratio.
          tolerance: Math.min(0.05, 2 / Math.abs(e)),
        }
      },
    },
    {
      id: 'electrons-in-fuel',
      make(rng) {
        const fuel = rng.pick([
          { name: 'glucose', x: 6, y: 12, z: 6 },
          { name: 'palmitic acid', x: 16, y: 32, z: 2 },
          { name: 'ethanol', x: 2, y: 6, z: 1 },
          { name: 'lactic acid', x: 3, y: 6, z: 3 },
          { name: 'glycerol', x: 3, y: 8, z: 3 },
          { name: 'acetic acid', x: 2, y: 4, z: 2 },
        ])
        const electrons = 4 * fuel.x + fuel.y - 2 * fuel.z
        const o2 = electrons / 4
        const askO2 = rng.next() < 0.5
        const formula = `C$_{${fuel.x}}$H$_{${fuel.y}}$O$_{${fuel.z}}$`
        return {
          kind: 'numeric',
          prompt: askO2
            ? `${fuel.name[0].toUpperCase() + fuel.name.slice(1)} is ${formula}. How many O₂ molecules are needed to burn one molecule completely to CO₂ and H₂O? (Count the electrons removed, $4x + y - 2z$, and use four per O₂.)`
            : `${fuel.name[0].toUpperCase() + fuel.name.slice(1)} is ${formula}. How many electrons are removed when one molecule is oxidised completely to CO₂ and H₂O? Use oxidation states (H = +1, O = −2, C ends at +4).`,
          answer: askO2 ? o2 : electrons,
          unit: askO2 ? 'O₂' : 'electrons',
          solution: `Electrons removed $= 4x + y - 2z = 4 \\times ${fuel.x} + ${fuel.y} - 2 \\times ${fuel.z} = ${electrons}$.${askO2 ? ` Each O₂ takes four, so $${electrons}/4 = ${fmt(o2)}$ O₂.` : ''} Per carbon that is ${fmt(electrons / fuel.x)} electrons${fuel.name === 'palmitic acid' ? ', far more than glucose\'s 4: fat carbons are more reduced.' : '.'}`,
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'tower-order',
      make(rng) {
        const all = [
          'NADH (NAD⁺/NADH, −0.32 V)',
          'FADH₂ free in solution (−0.22 V)',
          'succinate (fumarate/succinate, +0.03 V)',
          'ubiquinol (ubiquinone/ubiquinol, +0.045 V)',
          'reduced cytochrome c (+0.25 V)',
          'water (O₂/H₂O, +0.82 V)',
        ]
        const drop = rng.int(1, all.length - 2)
        const items = all.filter((_, i) => i !== drop)
        return {
          kind: 'order',
          prompt: 'Order these reduced forms from the strongest electron donor (most negative potential) to the weakest.',
          items,
          solution: 'Electrons flow down this list, from negative to positive potential. The respiratory chain follows the same order: NADH, then ubiquinone, then cytochrome c, then oxygen.',
        }
      },
    },
    {
      id: 'kt-per-electron',
      make(rng) {
        const de = rng.pick([100, 150, 250, 400, 570, 1140])
        const kts = de / VT
        return {
          kind: 'numeric',
          prompt: `An electron drops through a potential difference of ${de} mV between two carriers. How much free energy is
that per electron, in units of $kT$ at 37 °C? ($kT/e = ${fmt(VT)}$ mV.)`,
          answer: kts,
          unit: 'kT',
          solution: `Energy per electron $= e\\Delta E$, so in units of $kT$ it is $\\Delta E/(kT/e) = ${de} / ${fmt(VT)} \\approx$ ${num(kts)} $kT$.${de === 1140 ? ' That is the whole NADH-to-oxygen drop, per electron.' : ''}`,
        }
      },
    },
    {
      id: 'why-oxygen',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which statement best explains why oxygen is such a good final electron acceptor for respiration?',
          options: [
            'Its couple with water has the most positive potential in the tower (+0.82 V), and its triplet ground state makes it slow to react without an enzyme, so it can accumulate safely.',
            'Oxygen molecules carry high-energy electrons, which they donate to the respiratory chain to power the proton pumps.',
            'Oxygen has the most negative redox potential of any common molecule, so it gives away its electrons most easily.',
            'Oxygen is needed because it is the source of the oxygen atoms in the CO₂ that cells breathe out.',
          ],
          correct: 0,
          solution: `Oxygen accepts electrons (it is reduced to water); its high potential makes the drop from NADH 1.14 V, worth
about 220 kJ/mol. Its spin-forbidden reactions keep it from burning organic matter spontaneously. The oxygen atoms in
exhaled CO₂ come from the fuel and from water, not from O₂.`,
        }
      },
    },
    {
      id: 'no-high-energy-electrons',
      make() {
        return {
          kind: 'explain',
          prompt: `In two or three sentences, explain why electrons flow from NADH to oxygen and not the reverse, and why it is
misleading to say that NADH carries "high-energy electrons".`,
          modelAnswer: `Each couple has a reduction potential that measures how strongly it holds electrons; NAD⁺/NADH is at
−0.32 V and O₂/H₂O at +0.82 V, so electrons fall from NADH to oxygen and ΔG = −nFΔE is about −220 kJ/mol per NADH.
The energy belongs to the pair, the difference between a loose donor and a strong acceptor: the same electrons on NADH
would release much less with fumarate as the acceptor, and nothing at all with another NAD⁺.`,
          rubric: [
            'States that electrons flow from the more negative to the more positive reduction potential',
            'Gives or uses ΔG = −nFΔE (or the 1.14 V drop) for the energy',
            'Explains that the energy depends on the donor-acceptor difference, not on the electron alone',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the redox potential of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-redox-potential-of-a-cell/',
      detail: 'NAD⁺/NADH −0.32 V; O₂/H₂O +0.82 V; ΔG = nFΔE; NADH oxidation by O₂, n = 2, ΔE = 1.14 V, ≈ 230 kJ/mol with F ≈ 100 kJ/mol/V; ATP ≈ 50 kJ/mol in cells, so at most ≈ 4.5 ATP per NADH; matrix NAD⁺ ≈ 10× NADH (BNID 100779) shifts the couple to ≈ −0.29 V.',
    },
    {
      title: 'Wikipedia: Table of standard reduction potentials for half-reactions important in biochemistry',
      url: 'https://en.wikipedia.org/wiki/Table_of_standard_reduction_potentials_for_half-reactions_important_in_biochemistry',
      detail: "E°' at pH 7: 2H⁺/H₂ −0.41; NADP⁺/NADPH −0.320; NAD⁺/NADH −0.320; FAD/FADH₂ −0.22; pyruvate/lactate −0.19; oxaloacetate/malate −0.17; fumarate/succinate +0.03; O₂/H₂O +0.82 V.",
    },
    {
      title: 'HyperPhysics (Georgia State University), "Oxidation-Reduction Potentials" (after Karp, Table 5.1)',
      url: 'https://hyperphysics.gsu.edu/hbase/Chemical/redoxp.html',
      detail: "E'₀ at pH 7: H⁺/H₂ −0.421; NAD⁺/NADH −0.320; ubiquinone/ubiquinol +0.045; cytochrome c +0.254; cytochrome a₃ +0.385; O₂/H₂O +0.816 V.",
    },
    {
      title: 'Wikipedia: Anaerobic respiration',
      url: 'https://en.wikipedia.org/wiki/Anaerobic_respiration',
      detail: "Acceptor E°' (V): O₂ +0.82; nitrate +0.40; fumarate +0.03; sulfate −0.22; CO₂ → CH₄ −0.25; acceptors other than O₂ release less energy per molecule oxidised.",
    },
    {
      title: 'Wikipedia: Cellular respiration',
      url: 'https://en.wikipedia.org/wiki/Cellular_respiration',
      detail: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O, ΔG = −2880 kJ per mol of glucose.',
    },
    {
      title: 'Wikipedia: Triplet oxygen',
      url: 'https://en.wikipedia.org/wiki/Triplet_oxygen',
      detail: 'The triplet ground state prevents direct reaction with many molecules; spin conservation would require a triplet transition state, and the extra energy prevents reaction at ambient temperature without catalysts.',
    },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 11, Machines in membranes (mitochondria and the free energy of electron transfer)' },
    { title: 'Berg, Tymoczko, Gatto & Stryer, Biochemistry', detail: 'Ch. 18, Oxidative phosphorylation (redox potentials and ΔG = −nFΔE)' },
  ],
}
