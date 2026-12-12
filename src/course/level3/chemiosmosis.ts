import { fmt, num } from '../answers'
import { AVOGADRO, ELEMENTARY_CHARGE, FARADAY, thermalVoltage_mV } from '../constants'
import type { Topic } from '../types'

const VT = thermalVoltage_mV() // kT/e at 37 °C, mV
const DECADE = VT * Math.LN10 // ≈ 61.5 mV per pH unit

/** Specific capacitance of a lipid membrane, F/m² (1 µF/cm²; BNID 110759 via Cell Biology by the Numbers). */
const CAPACITANCE = 1e-2
/** Hydrophobic thickness of a membrane, nm (≈ 4 nm; Cell Biology by the Numbers). */
const THICKNESS_NM = 4
/** Dielectric strength of air, MV/m (Wikipedia, "Dielectric strength"). */
const AIR_BREAKDOWN = 3

/** Free H⁺ ions in a volume (µm³) at a pH. */
const freeProtons = (pH: number, volume: number) => 10 ** -pH * volume * 1e-15 * AVOGADRO

export const chemiosmosis: Topic = {
  id: 'l3-chemiosmosis',
  level: 3,
  unit: 'chemiosmosis',
  title: 'Chemiosmosis: the proton-motive force',
  summary: 'Respiration charges the inner membrane like a battery, about 200 mV across 4 nm; each proton flowing back is worth about 20 kJ/mol, and that is the currency ATP synthase spends.',
  prereqs: ['l3-electron-transport', 'l0-electrochemical'],
  minutes: 25,
  why: `How does a chain of redox reactions in a membrane make ATP in a separate enzyme? Peter Mitchell's answer, that
the energy is stored as a gradient of protons across the membrane, was dismissed for years and is now the foundation of
bioenergetics. The proton-motive force is the common currency of mitochondria, chloroplasts and bacteria: it drives ATP
synthase, it spins the bacterial flagellum, and some think it was there at the origin of life.`,
  body: [
    {
      kind: 'text',
      md: `**The puzzle.** By the 1950s it was clear that respiration makes ATP, but not how. The prevailing view was that
the energy of electron transfer was caught in some high-energy chemical intermediate, which then handed it to ADP,
much as glycolysis makes ATP. Many laboratories searched for that intermediate. **None was ever found.**

In 1961 Peter Mitchell proposed something radically different: there is no intermediate. The respiratory chain moves
protons across the inner membrane, the membrane stores the result as an electrochemical gradient, and a separate
enzyme lets the protons back and uses their energy to make ATP. The membrane itself is part of the mechanism. He called
this **chemiosmosis**.`,
    },
    {
      kind: 'text',
      md: `The idea was not well received, and Mitchell, who had left Edinburgh, pursued it in a private laboratory he set
up in a restored house in Cornwall. Evidence piled up. In 1966 André Jagendorf and E. Uribe soaked membranes from
chloroplasts (the green compartments of plant cells where photosynthesis happens, which make ATP the same way) in an acid buffer at pH 4 for 15 seconds, then moved them **in the dark** into a pH 8 buffer containing ADP
and phosphate. With no light and no electron transport, a burst of ATP appeared as the imposed pH difference
collapsed. A gradient alone was enough. Mitchell received the Nobel Prize in Chemistry in 1978.`,
    },
    {
      kind: 'text',
      md: `**The proton-motive force.** From Level 0, a proton crossing a membrane feels two pushes: the voltage and the
concentration difference. Take the matrix as "inside" and write

$$\\Delta p = \\Delta\\psi - 2.303\\,\\frac{RT}{F}\\,\\Delta\\text{pH} \\approx \\Delta\\psi - 61.5\\ \\text{mV} \\times \\Delta\\text{pH}\\quad (37\\ ^\\circ\\text{C}),$$

with $\\Delta\\psi = \\psi_{\\text{matrix}} - \\psi_{\\text{outside}}$ and $\\Delta\\text{pH} = \\text{pH}_{\\text{matrix}} - \\text{pH}_{\\text{outside}}$.
$\\Delta p$ is a free energy per unit charge, so it is measured in volts. A negative value means a proton entering the
matrix releases energy $e|\\Delta p|$. Biochemists usually quote the magnitude.

For a mitochondrion: the matrix sits at about $-160$ mV, and in one set of measurements at pH 7.78 against 6.88 just
outside, $\\Delta\\text{pH} \\approx +0.9$:

$$\\Delta p \\approx -160 - 61.5 \\times 0.9 \\approx -215\\ \\text{mV}.$$

Both terms push protons **in**: the matrix is negative and alkaline. Direct measurements vary with tissue and state
(rat liver gave about 172 mV in magnitude; membrane potentials of 150-180 mV are typical in cells), so take
**150-220 mV** as the working range, as in Level 0.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**About 200 mV; about 19 kJ/mol per proton; about 7.5 kT per proton.** At 0.2 V a mole of protons entering
releases $F \\times 0.2 \\approx 19.3$ kJ. Making ATP in a cell costs about 47-70 kJ/mol, so thermodynamics demands
roughly 2.5-3.5 protons per ATP; the real machine uses about four, counting transport (next two topics).`,
    },
    {
      kind: 'text',
      md: `**Mitochondria and chloroplasts split it differently.** In mitochondria most of $\\Delta p$ is voltage: about
160 mV of potential against about 55 mV from pH. In chloroplasts, chloride and other ions move to neutralise the charge,
so the force is carried mostly by the pH difference. The energy per proton is the same either way, which is why the
Jagendorf experiment could make ATP from pH alone.`,
    },
    {
      kind: 'text',
      md: `**A tremendous field.** The 160 mV sits across the membrane's oily core, about 4 nm thick:

$$\\mathcal{E} = \\frac{0.16\\ \\text{V}}{4 \\times 10^{-9}\\ \\text{m}} = 4 \\times 10^{7}\\ \\text{V/m} = 40\\ \\text{MV/m}.$$

Dry air breaks down and sparks at about 3 MV/m. The inner membrane holds more than ten times that, continuously, over a
distance of a few atoms. Every protein embedded in it lives in that field, which is why voltage can push charged parts
of proteins around and why the membrane must be nearly perfect: a leak of protons through a defect is a short circuit.`,
    },
    {
      kind: 'text',
      md: `**How few charges.** A membrane is a capacitor of about 1 µF/cm². Charging 1 µm² of it to 160 mV takes

$$Q = CV = (10^{-14}\\ \\text{F}) \\times 0.16\\ \\text{V} = 1.6 \\times 10^{-15}\\ \\text{C} \\approx 10^{4}\\ \\text{charges}.$$

Compare the free protons in the matrix: at pH 7.78, $[\\text{H}^+] = 10^{-7.78}$ M, about **10 free protons per µm³**.
So the voltage is built by moving thousands of protons per µm² of membrane, far more than are ever free in solution. They
come from, and go back to, the buffers: phosphate, proteins and metabolites that hold and release protons. The
gradient is a thin sheet of separated charge plus a small pH shift, not a tank of free protons.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Chemiosmosis splits energy conversion into two machines joined by a **membrane circuit**: the respiratory
chain is the battery charger, ATP synthase is the motor, and the current is protons. Anything else that lets protons
back across, whether a leak, a drug or a purpose-built channel, competes with the motor and turns the energy into heat.`,
    },
    {
      kind: 'text',
      md: `**Leaks and uncouplers.** The inner membrane is not perfect. In a resting rat about 20% of the whole body's oxygen use
goes on pumping protons that simply leak back (an estimated 15% in human liver and muscle). Measured in cells, the fraction of
respiration that actually makes ATP, the **coupling efficiency**, is about 70% in liver cells and up to 90% in others.

An **uncoupler** makes the leak enormous. 2,4-dinitrophenol (DNP) is a weak acid that dissolves in membranes: it picks
up a proton outside, diffuses across, releases it in the matrix, and returns. Respiration races to restore the
gradient, but the energy becomes heat instead of ATP. In the 1930s DNP was sold in the United States as a slimming drug;
in its first year at least 100,000 people took it, and it raised metabolic rate by up to 50%. Deaths from overheating
(body temperature up to 44 °C) followed, and it was banned for human use by the end of the decade. Bought illegally,
it still kills: at least 50 overdose deaths were reported worldwide between 2010 and 2020.`,
    },
    {
      kind: 'text',
      md: `Mammals also uncouple on purpose. **Brown fat** carries uncoupling protein 1 (UCP1, thermogenin, discovered by
David Nicholls in 1976), a channel that lets protons return to the matrix without making ATP. It is activated by fatty
acids and makes heat, which matters most for newborn babies, small mammals and animals waking from hibernation.

The same proton-motive force will turn up repeatedly: driving the ATP synthase rotor (next topic), spinning the
bacterial flagellar motor (Level 5), powering photosynthesis, and in the hypothesis that life began at natural proton
gradients in hydrothermal vents.`,
    },
    { kind: 'media', id: 'nick-lane-why-is-life-ri' },
  ],
  worked: {
    problem: `A mitochondrion at 37 °C has $\\Delta\\psi = -160$ mV (matrix relative to outside), matrix pH 7.78 and pH 6.88
just outside. Find $\\Delta p$, the free energy released per mole of protons entering, the same in $kT$ per proton, and
the minimum number of protons needed to make one ATP if ATP synthesis costs 54 kJ/mol.`,
    steps: [
      `$\\Delta\\text{pH} = 7.78 - 6.88 = 0.90$. $\\Delta p = -160 - ${fmt(DECADE)} \\times 0.90 \\approx ${fmt(-160 - DECADE * 0.9)}$ mV.`,
      `Per mole: $F|\\Delta p| = 96{,}485 \\times ${fmt((160 + DECADE * 0.9) / 1000)} \\approx ${fmt((FARADAY * (160 + DECADE * 0.9)) / 1e6)}$ kJ/mol.`,
      `Per proton in $kT$: $|\\Delta p| / (kT/e) = ${fmt(160 + DECADE * 0.9)} / ${fmt(VT)} \\approx ${fmt((160 + DECADE * 0.9) / VT, 2)}\\,kT$.`,
      `Minimum protons: $54 / ${fmt((FARADAY * (160 + DECADE * 0.9)) / 1e6)} \\approx ${fmt(54 / ((FARADAY * (160 + DECADE * 0.9)) / 1e6), 2)}$, so at least 3.`,
    ],
    answer: `$\\Delta p \\approx -215$ mV, about 21 kJ/mol or $8\\,kT$ per proton. Thermodynamics demands at least 3 protons per
ATP at this force; mammalian mitochondria use about 3.7, counting the cost of moving ATP, ADP and phosphate, which
leaves a margin to drive synthesis forward at speed.`,
  },
  problems: [
    {
      id: 'delta-ph-from-pmf',
      make(rng) {
        const psi = rng.pick([-140, -150, -160, -170])
        const extra = rng.pick([30, 40, 50, 60])
        const dp = psi - extra
        const dpH = (psi - dp) / DECADE
        return {
          kind: 'numeric',
          prompt: `A mitochondrion at 37 °C has a proton-motive force $\\Delta p = ${dp}$ mV and a membrane potential
$\\Delta\\psi = ${psi}$ mV (matrix relative to outside). Using $\\Delta p = \\Delta\\psi - ${fmt(DECADE)}\\ \\text{mV} \\times \\Delta\\text{pH}$,
what is $\\Delta\\text{pH} = \\text{pH}_{\\text{matrix}} - \\text{pH}_{\\text{outside}}$?`,
          answer: dpH,
          unit: 'pH units',
          solution: `$\\Delta\\text{pH} = (\\Delta\\psi - \\Delta p) / ${fmt(DECADE)} = (${psi} - (${dp})) / ${fmt(DECADE)} \\approx$ ${num(dpH)}. Positive: the matrix is more alkaline.`,
        }
      },
    },
    {
      id: 'energy-per-proton',
      make(rng) {
        const mV = rng.pick([150, 170, 180, 200, 220])
        const unit = rng.pick(['kJ/mol', 'kT'] as const)
        const answer = unit === 'kJ/mol' ? (FARADAY * mV) / 1e6 : mV / VT
        return {
          kind: 'numeric',
          prompt: unit === 'kJ/mol'
            ? `The proton-motive force across an inner membrane is ${mV} mV in magnitude. How much free energy is released
per mole of protons flowing back into the matrix, in kJ/mol? ($F = 96{,}485$ C/mol.)`
            : `The proton-motive force is ${mV} mV in magnitude at 37 °C, where $kT/e = ${fmt(VT)}$ mV. How many $kT$ does
one proton release flowing back into the matrix?`,
          answer,
          unit,
          solution: unit === 'kJ/mol'
            ? `$F|\\Delta p| = 96{,}485 \\times ${mV / 1000} \\approx$ ${num(answer)} kJ/mol.`
            : `$${mV} / ${fmt(VT)} \\approx$ ${num(answer)} $kT$ per proton.`,
        }
      },
    },
    {
      id: 'min-protons-per-atp',
      make(rng) {
        const G = rng.pick([47, 50, 54, 60, 70])
        const mV = rng.pick([150, 170, 190, 210])
        const n = G / ((FARADAY * mV) / 1e6)
        return {
          kind: 'numeric',
          prompt: `Making ATP in a cell costs ${G} kJ/mol. With a proton-motive force of ${mV} mV, what is the minimum
(thermodynamic) number of protons that must flow back per ATP? Give the exact ratio, not rounded up.`,
          answer: n,
          unit: 'H⁺/ATP',
          solution: `Each mole of protons releases $96{,}485 \\times ${mV / 1000} = ${fmt((FARADAY * mV) / 1e6)}$ kJ. $${G} / ${fmt((FARADAY * mV) / 1e6)} \\approx$ ${num(n)}.
A real machine needs a whole number of steps and some margin, so it uses more.`,
        }
      },
    },
    {
      id: 'field',
      make(rng) {
        const mV = rng.pick([100, 140, 160, 180, 200])
        const d = rng.pick([3, THICKNESS_NM, 5])
        const E = mV / 1000 / (d * 1e-9) / 1e6
        return {
          kind: 'numeric',
          prompt: `A voltage of ${mV} mV sits across a membrane core ${d} nm thick. What is the electric field, in MV/m?
How does it compare with the 3 MV/m at which air breaks down?`,
          answer: E,
          unit: 'MV/m',
          solution: `$\\mathcal{E} = V/d = ${mV / 1000} / (${d} \\times 10^{-9}) = ${fmt(E * 1e6)}$ V/m $=$ ${num(E)} MV/m, about ${fmt(E / AIR_BREAKDOWN, 2)} times the breakdown field of air.`,
        }
      },
    },
    {
      id: 'charges-to-charge',
      make(rng) {
        const mV = rng.pick([120, 150, 160, 180])
        const area = rng.pick([1, 5, 20, 30])
        const n = (CAPACITANCE * area * 1e-12 * (mV / 1000)) / ELEMENTARY_CHARGE
        return {
          kind: 'numeric',
          prompt: `A membrane has a capacitance of 1 µF/cm² ($10^{-2}$ F/m²). How many singly charged ions must be moved
across ${area} µm² of it to set up ${mV} mV? ($e = 1.6 \\times 10^{-19}$ C.)`,
          answer: n,
          unit: 'ions',
          solution: `$C = 10^{-2} \\times ${area} \\times 10^{-12} = ${fmt(CAPACITANCE * area * 1e-12)}$ F. $Q = CV = ${fmt(CAPACITANCE * area * 1e-12 * mV / 1000)}$ C.
Divide by $1.6 \\times 10^{-19}$: ${num(n)} ions.`,
        }
      },
    },
    {
      id: 'free-protons',
      make(rng) {
        const pH = rng.pick([7.0, 7.5, 7.8, 8.0])
        const V = rng.pick([0.5, 1, 1.3, 2])
        const n = freeProtons(pH, V)
        return {
          kind: 'numeric',
          prompt: `How many free hydrogen ions are there in ${V} µm³ of matrix at pH ${pH}? (1 µm³ = $10^{-15}$ L;
$N_A = 6.02 \\times 10^{23}$/mol.)`,
          answer: n,
          unit: 'H⁺',
          tolerance: 0.1,
          solution: `$[\\text{H}^+] = 10^{-${pH}}$ M $= ${fmt(10 ** -pH)}$ M. Number $= ${fmt(10 ** -pH)} \\times ${V} \\times 10^{-15} \\times 6.02 \\times 10^{23} \\approx$ ${num(n)}.
Thousands of protons per µm² must cross to charge the membrane, so nearly all of them come from buffers, not from free solution.`,
        }
      },
    },
    {
      id: 'jagendorf',
      make() {
        return {
          kind: 'choice',
          prompt: 'Chloroplast membranes soaked at pH 4 and then moved, in the dark, to pH 8 with ADP and phosphate made a burst of ATP. What did this show?',
          options: [
            'A proton gradient alone, with no light or electron transport, can drive ATP synthesis.',
            'Light energy is stored in a chemical intermediate that survives into the dark.',
            'ATP synthase needs an acidic matrix to work, whatever the gradient.',
            'Electron transport continues in the dark if the pH is low enough.',
          ],
          correct: 0,
          solution: 'The only energy source was the imposed pH difference across the membrane. Its collapse through ATP synthase made ATP: Mitchell\'s prediction.',
        }
      },
    },
    {
      id: 'uncoupler-effects',
      make() {
        return {
          kind: 'choice',
          prompt: 'A low dose of the uncoupler DNP is added to respiring mitochondria. What happens?',
          options: [
            'The gradient falls, oxygen use rises, ATP synthesis falls and more heat is released.',
            'The gradient rises, oxygen use falls and ATP synthesis stops.',
            'Electron transport stops, because DNP blocks complex IV like cyanide.',
            'ATP synthesis rises, because protons now cross the membrane faster.',
          ],
          correct: 0,
          solution: 'DNP ferries protons back across the membrane, bypassing ATP synthase. The chain runs faster trying to restore the gradient, burning more fuel and oxygen, and the energy ends as heat.',
        }
      },
    },
    {
      id: 'why-resisted',
      make() {
        return {
          kind: 'explain',
          prompt: `In three or four sentences, explain what Mitchell's chemiosmotic hypothesis replaced, why an uncoupler such as
DNP fits it naturally, and what the Jagendorf acid-bath experiment added.`,
          modelAnswer: `The older view held that electron transport made a high-energy chemical intermediate that passed its energy
to ADP, but no such intermediate was ever found. Mitchell proposed instead that the chain pumps protons across a sealed
membrane, and ATP synthase uses the resulting proton-motive force. An uncoupler is a molecule that carries protons
across the membrane; on Mitchell's view it simply short-circuits the gradient, so respiration continues without ATP,
which is hard to explain with a chemical intermediate. Jagendorf showed that an artificial pH gradient alone, in the
dark, drives ATP synthesis.`,
          rubric: [
            'Names the high-energy chemical intermediate as the alternative and notes it was never found',
            'States that energy is stored as a proton gradient across a sealed membrane',
            'Explains uncouplers as proton carriers that short-circuit the gradient',
            'Says an imposed pH gradient alone made ATP in the Jagendorf experiment',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Chemiosmosis"',
      url: 'https://en.wikipedia.org/wiki/Chemiosmosis',
      detail: 'Mitchell proposed the hypothesis in 1961; prevailing view of a high-energy intermediate, never found; Nobel Prize 1978; mitochondrial pmf mostly electrical, chloroplast pmf mostly ΔpH because Cl⁻ and other anions neutralise the charge.',
    },
    {
      title: 'Wikipedia, "Peter D. Mitchell"',
      url: 'https://en.wikipedia.org/wiki/Peter_D._Mitchell',
      detail: 'Nature 1961 paper; resigned from Edinburgh in 1963; restored a house near Bodmin, Cornwall (1963-65) and founded Glynn Research with Jennifer Moyle; Nobel citation 1978.',
    },
    {
      title: 'Wikipedia, "André Jagendorf"',
      url: 'https://en.wikipedia.org/wiki/Andr%C3%A9_Jagendorf',
      detail: 'Jagendorf & Uribe (1966): thylakoids 15 s at pH 4, then pH 8 with ADP and Pi in the dark; immediate ATP synthesis as the gradient dissipated.',
    },
    {
      title: 'Jagendorf & Uribe (1966), "ATP formation caused by acid-base transition of spinach chloroplasts", PNAS 55:170',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC285771',
      detail: 'The original acid-bath paper.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the electric potential difference across membranes?"',
      url: 'https://book.bionumbers.org/what-is-the-electric-potential-difference-across-membranes/',
      detail: 'Mitochondrial membrane potential ≈ 160 mV; ≈ 60 mV per pH unit; membrane width ≈ 4 nm; specific capacitance 1 µF/cm² (BNID 110759); ≈ 4 protons per ATP.',
    },
    {
      title: 'BioNumbers BNID 107272 and 107271: pH in the mitochondrial matrix and intermembrane space (human ECV304 cells)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=107272',
      detail: 'Matrix 7.78 ± 0.17; intermembrane space 6.88 ± 0.09 (Porcelli et al. 2005).',
    },
    {
      title: 'BioNumbers BNID 101103: total proton-motive force of respiring mitochondria',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101103',
      detail: '172 ± 12 mV (perfused rat liver; Mollica et al. 1998).',
    },
    {
      title: 'Brand & Nicholls (2011), "Assessing mitochondrial dysfunction in cells", Biochem. J. 435',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3076726',
      detail: 'Typical Δψm 150-180 mV; coupling efficiency ≈ 70% in hepatocytes and up to 90% in other cells; FCCP as protonophoric uncoupler.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'In vivo ΔG of ATP hydrolysis ≈ −47 kJ/mol (E. coli) to ≈ −70 kJ/mol (human muscle).',
    },
    {
      title: 'Kinosita, Yasuda, Noji & Adachi (2000), "A rotary molecular motor that can work at near 100% efficiency", Phil. Trans. R. Soc. B 355:473',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1692765',
      detail: 'Free energy of ATP hydrolysis in cells ≈ 90 pN·nm per molecule (≈ 54 kJ/mol), used in the worked example.',
    },
    {
      title: 'Watt et al. (2010), "Bioenergetic cost of making an adenosine triphosphate molecule in animal mitochondria", PNAS 107',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2947889',
      detail: 'Cost to the vertebrate mitochondrion 3.7 protons per ATP (2.7 at the synthase plus 1 for transport).',
    },
    {
      title: 'BioNumbers BNID 103266: fraction of mitochondrial oxygen consumption coupled to ATP production',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=103266',
      detail: '80% (Rolfe & Brown 1997); proton leak ≈ 20% of standard metabolic rate in rats, ≈ 15% estimated for human liver and skeletal muscle.',
    },
    {
      title: 'Wikipedia, "2,4-Dinitrophenol"',
      url: 'https://en.wikipedia.org/wiki/2,4-Dinitrophenol',
      detail: 'Protonophore; ≥ 100,000 people treated in the US in its first year (Tainter 1934); metabolic rate up to +50%; banned for human use by the end of the 1930s; fatal hyperthermia up to 44 °C; at least 50 overdose deaths worldwide 2010-2020.',
    },
    {
      title: 'Wikipedia, "Thermogenin"',
      url: 'https://en.wikipedia.org/wiki/Thermogenin',
      detail: 'UCP1 lets pumped protons return to the matrix, producing heat in brown fat; activated by fatty acids, inhibited by purine nucleotides; important in babies, small and hibernating mammals; discovered 1976 by David Nicholls.',
    },
    {
      title: 'Wikipedia, "Dielectric strength"',
      url: 'https://en.wikipedia.org/wiki/Dielectric_strength',
      detail: 'Air ≈ 3 MV/m.',
    },
  ],
  media: ['hhmi-atp-synthesis'],
}
