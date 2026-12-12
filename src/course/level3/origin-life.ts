import { fmt, num } from '../answers'
import { FARADAY, GAS_CONSTANT, ROOM_TEMPERATURE } from '../constants'
import type { Topic } from '../types'

/** mV per pH unit, 2.303 RT/F, at 25 °C (≈ 59.2 mV). */
const DECADE_25 = (Math.LN10 * GAS_CONSTANT * ROOM_TEMPERATURE * 1000) / FARADAY
/** mV per pH unit at a temperature in °C. */
const decadeAt = (celsius: number) => (Math.LN10 * GAS_CONSTANT * (celsius + 273.15) * 1000) / FARADAY
/** CO₂ + H₂ → formate at pH 7, 25 °C, 1 atm: ΔG°′ = +3.5 kJ/mol (Hudson et al. 2020). */
const DG_FORMATE = 3.5
/** Hudson et al. 2020: microfluidic pump rate 5 µL/min. */
const FLOW_UL_MIN = 5

/** ΔG (kJ/mol) for CO₂ + H₂ → formate when H₂ is oxidised on a side ΔpH units more alkaline than the pH 7 side. */
const formateDG = (dpH: number) => DG_FORMATE - (2 * FARADAY * dpH * DECADE_25) / 1e6

export const originLife: Topic = {
  id: 'l3-origin-life',
  level: 3,
  unit: 'origins',
  title: 'The origin of life: energy first?',
  summary:
    'Every cell runs on proton gradients. Lane and Martin argue that is because life began in alkaline vents, where natural pH gradients across thin mineral walls could drive H₂ to reduce CO₂. Gradient-driven CO₂ reduction works in the lab at micromolar yields; whether it happened is open.',
  prereqs: ['l3-chemiosmosis', 'l1-rna-worlds'],
  minutes: 30,
  confidence: 'contested',
  why: `The RNA-world topic asked how heredity could start. This one asks where the energy came from, and why every
living cell, bacterium, archaeon or human, makes its ATP the same strange way: by pumping protons across a membrane and
letting them back through a turbine. Nick Lane and Bill Martin's answer is that life was born inside a natural proton
gradient. It is one of the most physically specific origin-of-life hypotheses, which makes it testable, and it is
also contested.`,
  body: [
    {
      kind: 'text',
      md: `**The puzzle.** Harnessing ion gradients across membranes is as universal as the genetic code. That is odd. A
proton gradient needs a sealed membrane, pumps and an ATP synthase, three sophisticated things at once. Yet the ATP
synthase is shared by bacteria and archaea and splits between them exactly as the ribosome does, which implies both were
already present in their common ancestor. Either chemiosmosis was invented very early and replaced everything, or it was
there from the start.

The time available is short. Earth is **4.54 billion years** old; zircon crystals (tiny, nearly indestructible mineral grains that survive from the early Earth) suggest liquid water by about **4.4
billion years** ago; and the last universal common ancestor of living cells (LUCA, next topic) may date to about **4.2
billion years** ago.`,
    },
    {
      kind: 'text',
      md: `**The setting: alkaline hydrothermal vents.** When seawater seeps into rock rich in the mineral olivine it reacts
in a process called **serpentinisation**, producing warm, strongly alkaline fluid full of **hydrogen gas (H₂)**. Where
that fluid seeps out into the ocean, minerals precipitate into porous chimneys.

The modern example is **Lost City** on the Mid-Atlantic Ridge, found in 2000 at 750-900 m depth. Its fluids are
40-90 °C and above pH 9, its tallest chimney is about 60 m, and it has been active for more than 120,000 years. Michael
Russell proposed in the 1990s that such vents could be the cradle of life; Bill Martin and Nick Lane built that into
the hypothesis discussed here.`,
    },
    {
      kind: 'text',
      md: `**Why a gradient.** Four billion years ago the ocean is thought to have been rich in CO₂ and mildly acidic, perhaps
pH 5-7, while vent fluid was pH 9-11. In a microporous chimney the two meet across thin mineral walls laced with iron
and nickel sulfides (Fe(Ni)S). With smooth, unmixed flow, models show sharp gradients of several pH units holding across
1-2 µm. That is a natural proton-motive force of 3 or more pH units: the same kind of energy every cell now makes for
itself, supplied free by geology.`,
    },
    {
      kind: 'text',
      md: `**The chemistry it could solve.** In this picture life's carbon comes from CO₂, and its electrons from H₂. The first
step makes **formate** (HCOO⁻, the simplest carbon acid), and at pH 7 it is uphill:

$$\\text{CO}_2 + \\text{H}_2 \\rightarrow \\text{HCOO}^- + \\text{H}^+ \\qquad \\Delta G^{\\circ\\prime} = +3.5\\ \\text{kJ/mol}.$$

The key is that hydrogen's reducing power depends on pH. Oxidising H₂ releases protons ($\\text{H}_2 \\rightarrow 2\\text{H}^+ +
2e^-$), so it is easier where protons are scarce. The potential of the H⁺/H₂ couple at 1 atm and 25 °C is

$$E = -${fmt(DECADE_25)}\\ \\text{mV} \\times \\text{pH}:$$

${num(-7 * DECADE_25)} mV at pH 7 but ${num(-10 * DECADE_25)} mV at pH 10. Reducing CO₂, by contrast, consumes protons and is
easier in acid. Put each half-reaction on its own side of a wall that conducts electrons, H₂ on the alkaline side and
CO₂ on the acidic side, and each pH unit of difference adds about ${fmt(DECADE_25, 2)} mV of push. Three units give about
180 mV, enough to turn +3.5 kJ/mol into about ${num(formateDG(3))} kJ/mol.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Modern cells do the same thing with a membrane. Some bacteria and archaea that live on H₂ and CO₂ use the
proton gradient across their membrane to drive an **energy-converting hydrogenase** that makes reduced ferredoxin (a small iron-sulfur protein),
the strong electron donor that attacks CO₂. Lane and Martin's proposal is that the vent's natural gradient
played this role before any cell could pump.`,
    },
    {
      kind: 'text',
      md: `**The fit with biochemistry.** The oldest known route for fixing carbon, the **acetyl-CoA (Wood-Ljungdahl)
pathway**, reduces CO₂ with H₂ to formate and carbon monoxide and joins them into acetyl-CoA (a two-carbon acetyl group
carried on the sulfur of coenzyme A, the molecule at the hub of all metabolism; *The Krebs cycle*), using enzymes built
around iron-sulfur clusters and nickel. Reconstructions of LUCA's genes (next topic) describe an anaerobe that lived on
H₂ and CO₂ through this pathway, with iron-sulfur chemistry everywhere: the chemistry the vents supply. Supporters
argue that CO₂ fixation by H₂ on vent minerals came first and patterned the biological pathway that replaced it.`,
    },
    {
      kind: 'text',
      md: `**The membrane argument.** Sojo, Pomiankowski and Lane (2014) modelled cells living on a vent gradient. Leaky
membranes, like those of simple fatty-acid vesicles (proton permeability around $10^{-3}$ cm/s), let the natural gradient
drive ATP synthesis and CO₂ reduction, keeping close to **20 kJ/mol** per proton. Modern tight membranes (below
$10^{-5}$ cm/s) cut the cell off from the outside fluid that kept neutralising its protons, so the gradient across the
membrane collapses within seconds.

That creates a trap: a cell cannot evolve a tight membrane until it can pump, and pumping across a leaky membrane is
useless. Their model found a way out. A sodium-proton antiporter, which swaps H⁺ for Na⁺, raises the energy available
by about 60% and lets cells survive in 50-fold weaker gradients, and it makes every later improvement in membrane
tightness pay. If this is right, ion pumps and tight lipid membranes evolved **after** LUCA, separately in bacteria and
archaea, which would explain why their membranes are made so differently (next topic).`,
    },
    { kind: 'media', id: 'nick-lane-electrical-origins' },
    {
      kind: 'text',
      md: `**Evidence for: the experiments.**

- **Minerals do the chemistry.** Preiner and colleagues (2020) showed that three vent minerals, greigite (Fe₃S₄),
  magnetite (Fe₃O₄) and awaruite (Ni₃Fe), catalyse CO₂ + H₂ at 100 °C in alkaline water, giving formate up to 200 mM,
  acetate and methanol up to 100 µM, pyruvate (a three-carbon acid central to sugar metabolism) up to 10 µM, and methane: the start of the acetyl-CoA pathway's products.
- **A gradient drives it.** Hudson and colleagues (2020) built a microfluidic reactor (a chip whose fluid channels are a fraction of a
  millimetre wide) in which a 30-60 µm Fe(Ni)S
  precipitate separated vent-like fluid at pH 12.3 (pushed by H₂) from ocean-like fluid at pH 3.9 (pushed by CO₂), at
  room temperature and 1.5 bar. Formate appeared at about **1.5 µM**. With no H₂, no gradient, or no precipitate:
  nothing. Isotope labels (heavier, traceable forms of carbon and hydrogen) showed the formate's carbon and hydrogen came
  from the ocean side, so electrons from H₂ had
  crossed the mineral wall.
- **Pores can concentrate.** Simulations by Baaske and colleagues (2007) showed that a temperature gradient across millimetre
  pores can concentrate nucleotides more than $10^8$-fold, an answer to the worry that the ocean dilutes everything.`,
    },
    {
      kind: 'text',
      md: `**Evidence against: the critiques.**

- **No thin walls observed.** J. Baz Jackson (2016) pointed out that no thin inorganic membranes holding sharp pH
  gradients have been found at Lost City, whose chimneys are mostly carbonate and brucite (magnesium hydroxide) with
  only traces of silicate and no detected sulfide. Laboratory FeS membranes are 2-5 µm thick, over 200 times a lipid
  bilayer. A molecular machine a nanometre across, sitting in a 1 µm wall with a 4-unit gradient across it, would feel
  only about **0.004** pH units if the gradient fell evenly across the wall.
- **Dilution and water.** Building polymers means removing water, which is hard in the ocean, and molecules made at a
  vent are swept away and diluted. Damer and Deamer (2020) argue for hot-spring pools on land instead, where wet-dry
  cycles concentrate molecules and drive polymerisation.
- **Missing chemistry.** No experiment has yet made sugars, amino acids, nucleotides or membrane-forming fatty acids
  under plausible vent conditions, and researchers at the Earth-Life Science Institute in Tokyo have argued that
  energy-rich acetyl thioesters (acetyl groups held on a sulfur atom, as in acetyl-CoA) could not build up abiotically at Lost City in significant amounts.
- **Wrong era.** Lost City sits in today's oxygenated ocean at about pH 8; the pH and composition of the Hadean ocean (the Earth's first eon, before about 4 billion years ago) are
  estimates, and the vent hypothesis needs them to be acidic and CO₂-rich.`,
    },
    {
      kind: 'text',
      md: `Proponents have answers to some of these. The Hudson experiment was designed to meet Jackson's objection: if the
wall conducts electrons, no molecule has to span it, and H₂ can be oxidised on one face and CO₂ reduced on the other.
Thermal concentration in pores answers dilution in principle. But the yields so far are micromolar, far below what a
self-sustaining metabolism would need, and the reactor's gradient (pH 12.3 against 3.9, over 8 units) is wider than
the Hadean estimates above allow (an ocean at pH 5-7 against vent fluid at 9-11).`,
    },
    {
      kind: 'text',
      md: `**The rival picture.** Darwin, in an 1871 letter to Joseph Hooker, imagined life starting in a "warm little
pond". Its modern form puts the origin on land: prebiotic chemistry at the surface makes the building blocks (the
nucleotide routes met in the RNA-world topic), wet-dry cycles in hot-spring pools link them into chains inside lipid
vesicles, and energy metabolism comes later.

| | Alkaline vent (energy first) | Hot-spring pool (replicators first) |
|---|---|---|
| Energy source | Natural H⁺ gradient; H₂ + CO₂ | Chemical reagents, heat, wet-dry cycles |
| Concentrating molecules | Thermal gradients in pores | Evaporation |
| Making polymers | Hard in water | Drying drives it |
| Continuity with life's metabolism | Strong: acetyl-CoA pathway, Fe-S, chemiosmosis | Weak: metabolism must be invented later |
| Weakest point | Micromolar yields; no nucleotides; no thin walls observed | Where life's universal chemiosmosis came from |`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Neither picture is established, and they answer different questions. The vent hypothesis explains energy and
the shape of metabolism but not where heredity came from; the RNA world explains heredity but not why every cell runs
on proton gradients. Some researchers combine them. Treat strong statements either way ("life began at vents", "life
began in ponds") as advocacy.`,
    },
    {
      kind: 'text',
      md: `**What would settle it.** Concrete results that would move the field:

1. A gradient-driven reactor that goes beyond formate to the next steps (acetate, pyruvate) at concentrations that can
   feed further chemistry, in conditions a Hadean vent plausibly had.
2. Thin mineral barriers holding sharp pH gradients found in a natural vent, or shown to form and persist in realistic
   flow.
3. Nucleotides or amino acids made under vent conditions, or proof that they cannot be.
4. Sharper reconstructions of LUCA: whether it pumped ions across a tight membrane or lived on a gradient it did not
   make.

Level 3 continues with LUCA, then with the merger that made complex cells, where Lane's energy argument returns.`,
    },
  ],
  worked: {
    problem: `In a vent, H₂ is oxidised on the alkaline side of a conducting mineral wall at pH 10, and CO₂ is reduced to
formate on the ocean side at pH 7. At pH 7 on both sides, $\\Delta G^{\\circ\\prime} = +3.5$ kJ/mol. How much more
negative is the H⁺/H₂ potential at pH 10 than at pH 7, and what is ΔG for the split reaction? Use 25 °C and 1 atm H₂.`,
    steps: [
      `The H⁺/H₂ couple shifts by $2.303\\,RT/F = ${fmt(DECADE_25)}$ mV per pH unit: $E = ${fmt(-7 * DECADE_25)}$ mV at pH 7 and $${fmt(-10 * DECADE_25)}$ mV at pH 10.`,
      `Difference: $3 \\times ${fmt(DECADE_25)} = ${fmt(3 * DECADE_25)}$ mV more driving force for the electrons leaving H₂.`,
      `Two electrons per formate: $\\Delta(\\Delta G) = -2F\\Delta E = -2 \\times 96{,}485 \\times ${fmt(3 * DECADE_25 / 1000)} = ${fmt((-2 * FARADAY * 3 * DECADE_25) / 1e6)}$ kJ/mol.`,
      `$\\Delta G = +3.5 ${fmt((-2 * FARADAY * 3 * DECADE_25) / 1e6)} = ${fmt(formateDG(3))}$ kJ/mol.`,
    ],
    answer: `The gradient makes H₂ about 180 mV stronger as a reductant, turning a slightly uphill reaction into one that
runs downhill by about 31 kJ/mol. That is the core physical claim of the vent hypothesis; whether real vents arranged
it this way is the open question.`,
  },
  problems: [
    {
      id: 'hydrogen-potential',
      make(rng) {
        const pH = rng.pick([6, 7, 8, 9, 10, 11])
        const e = -pH * DECADE_25
        return {
          kind: 'numeric',
          prompt: `What is the potential of the H⁺/H₂ couple at pH ${pH}, 25 °C and 1 atm H₂, in mV? Use $E = -${fmt(DECADE_25)}\\ \\text{mV} \\times \\text{pH}$.`,
          answer: e,
          unit: 'mV',
          solution: `$E = -${fmt(DECADE_25)} \\times ${pH} =$ ${num(e)} mV. ${pH > 7 ? 'More negative than at pH 7: H₂ is a stronger reductant in alkaline fluid.' : pH < 7 ? 'Less negative than at pH 7: H₂ is a weaker reductant in acid.' : 'This is the textbook pH 7 value.'}`,
        }
      },
    },
    {
      id: 'formate-gradient',
      make(rng) {
        const dpH = rng.pick([2, 3, 4, 5])
        const dg = formateDG(dpH)
        return {
          kind: 'numeric',
          prompt: `CO₂ + H₂ → formate has $\\Delta G^{\\circ\\prime} = +3.5$ kJ/mol at pH 7. If H₂ is instead oxidised on the far side of
a conducting wall that is ${dpH} pH units more alkaline (CO₂ still reduced at pH 7), each pH unit adds ${fmt(DECADE_25)} mV for
the two electrons transferred. What is ΔG, in kJ/mol?`,
          answer: dg,
          unit: 'kJ/mol',
          solution: `$\\Delta E = ${dpH} \\times ${fmt(DECADE_25)} = ${fmt(dpH * DECADE_25)}$ mV. $-2F\\Delta E = -2 \\times 96{,}485 \\times ${fmt((dpH * DECADE_25) / 1000)} = ${fmt((-2 * FARADAY * dpH * DECADE_25) / 1e6)}$ kJ/mol. ΔG $= 3.5 ${fmt((-2 * FARADAY * dpH * DECADE_25) / 1e6)} =$ ${num(dg)} kJ/mol.`,
          hint: 'ΔG = ΔG°′ − nFΔE with n = 2.',
        }
      },
    },
    {
      id: 'gradient-energy',
      make(rng) {
        const dpH = rng.pick([3, 4, 5])
        const t = rng.pick([25, 40, 70])
        const kj = (dpH * decadeAt(t) * FARADAY) / 1e6
        return {
          kind: 'numeric',
          prompt: `A natural gradient of ${dpH} pH units at ${t} °C, with no voltage across the barrier: how much free energy is available
per mole of protons crossing it, in kJ/mol? (2.303 RT/F is ${fmt(decadeAt(t))} mV per pH unit at this temperature.)`,
          answer: kj,
          unit: 'kJ/mol',
          solution: `$\\Delta p = ${dpH} \\times ${fmt(decadeAt(t))} = ${fmt(dpH * decadeAt(t))}$ mV; $F\\Delta p = 96{,}485 \\times ${fmt((dpH * decadeAt(t)) / 1000)} \\approx$ ${num(kj)} kJ/mol, comparable to the ≈ 20 kJ/mol per proton across a mitochondrial membrane.`,
        }
      },
    },
    {
      id: 'thick-wall',
      make(rng) {
        const wallUm = rng.pick([0.1, 1, 2, 5])
        const machineNm = rng.pick([1, 2, 10])
        const dpH = rng.pick([3, 4])
        const felt = (dpH * machineNm) / (wallUm * 1000)
        return {
          kind: 'numeric',
          prompt: `A ${dpH}-unit pH gradient falls evenly across a mineral wall ${wallUm} µm thick. A catalyst ${machineNm} nm across sits
inside the wall. What pH difference does it experience across its own width?`,
          answer: felt,
          unit: 'pH units',
          solution: `The gradient is ${dpH} units per ${wallUm * 1000} nm. Across ${machineNm} nm: ${dpH} × ${machineNm} / ${wallUm * 1000} = ${num(felt)} units. This is Jackson's objection; the reply is that a conducting wall lets electrons cross so no catalyst needs to span it.`,
        }
      },
    },
    {
      id: 'reactor-yield',
      make(rng) {
        const conc = rng.pick([0.9, 1.5, 1.8])
        const hours = rng.pick([24, 72])
        const nmol = conc * 1e-6 * FLOW_UL_MIN * 1e-6 * 60 * hours * 1e9
        return {
          kind: 'numeric',
          prompt: `A gradient reactor pumps ocean-side fluid at ${FLOW_UL_MIN} µL per minute, and the effluent carries ${conc} µM formate.
How many nanomoles of formate does it make in ${hours} hours?`,
          answer: nmol,
          unit: 'nmol',
          solution: `Volume: ${FLOW_UL_MIN} µL/min × ${60 * hours} min = ${fmt(FLOW_UL_MIN * 60 * hours)} µL = ${fmt(FLOW_UL_MIN * 60 * hours * 1e-6)} L. Amount: ${conc} × 10⁻⁶ M × that = ${num(nmol)} nmol: a proof of principle, not a metabolism.`,
        }
      },
    },
    {
      id: 'labels',
      make() {
        return {
          kind: 'choice',
          prompt: 'In the 2020 microfluidic experiment, H₂ drove the alkaline side and CO₂ the acidic side. Replacing the ocean-side water with heavy water (D₂O) gave only deuterated formate (DCOO⁻). What does that show?',
          options: [
            'CO₂ was reduced on the ocean side, so the electrons from H₂ must have crossed the mineral wall.',
            'H₂ and CO₂ mixed in the channel and reacted in solution on the vent side.',
            'The formate came from contamination in the heavy water, not from CO₂.',
            'The pH gradient was unnecessary, because deuterium alone drives the reaction.',
          ],
          correct: 0,
          solution: 'Formate took its hydrogen from the ocean-side water, so it was made there; H₂ was on the other side. Removing H₂, the gradient or the precipitate gave no product. The electrons travelled through the Fe(Ni)S precipitate.',
        }
      },
    },
    {
      id: 'leaky-membranes',
      make() {
        return {
          kind: 'choice',
          prompt: 'In Sojo, Pomiankowski and Lane\'s model, why would a cell living on a natural vent gradient gain nothing from evolving a proton pump while its membrane is still leaky?',
          options: [
            'Pumped protons leak straight back across a leaky membrane, so pumping does not raise the free energy available.',
            'Proton pumps cannot be made from proteins until the genetic code is complete.',
            'A leaky membrane has no voltage, and pumps only work by moving sodium.',
            'Pumping would neutralise the alkaline vent fluid and stop the vent.',
          ],
          correct: 0,
          solution: 'Their model found no advantage to pumping H⁺ across membranes over a 1,000-fold range of permeability. A Na⁺/H⁺ antiporter was the step that made tightening the membrane pay.',
        }
      },
    },
    {
      id: 'case-and-test',
      make() {
        return {
          kind: 'explain',
          prompt: 'In a few sentences: give the strongest argument for an alkaline-vent origin of life, the strongest objection, and one result that would settle the question.',
          modelAnswer: `The strongest argument is continuity: every cell runs on chemiosmosis, and LUCA appears to have lived on H₂ and
CO₂ through the iron-sulfur-rich acetyl-CoA pathway, which is exactly what alkaline vents supply, together with a natural
proton gradient that can make H₂ reduce CO₂ (shown in the lab across an Fe(Ni)S precipitate). The strongest objection is
that the demonstrated chemistry is tiny (micromolar formate), that no thin walls holding sharp gradients have been seen in
real vents, and that making polymers in water and keeping products concentrated is hard. It would be settled in the
vents' favour by a gradient-driven system making the next intermediates (acetate, pyruvate) or nucleotides in realistic
conditions, and against it by showing that such chemistry cannot proceed beyond trace levels while land-based routes can.`,
          rubric: [
            'Gives a concrete argument for (universal chemiosmosis, LUCA\'s H₂/CO₂ metabolism, Fe-S catalysis, or gradient-driven CO₂ reduction)',
            'Gives a concrete objection (low yields, thick walls or no observed thin barriers, dilution, polymerisation in water)',
            'Names a specific, testable result that would discriminate',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Lane & Martin (2012), "The origin of membrane bioenergetics", Cell 151:1406',
      url: 'https://doi.org/10.1016/j.cell.2012.11.050',
      detail: 'Abstract: ion gradients as universal as the genetic code; natural proton gradients across thin FeS walls in alkaline vents could drive carbon assimilation; leaky protocell membranes; Na⁺/H⁺ promiscuity; bacteria-archaea divergence.',
    },
    {
      title: 'Sojo, Pomiankowski & Lane (2014), "A bioenergetic basis for membrane divergence in archaea and bacteria", PLoS Biology 12:e1001926',
      url: 'https://doi.org/10.1371/journal.pbio.1001926',
      detail: 'Gradients of several pH units across 1-2 µm with laminar flow; early ocean as low as pH 5, alkaline fluids up to pH 11; leaky membranes (≈ 10⁻³ cm/s) keep ≈ 20 kJ/mol, modern (< 10⁻⁵ cm/s) collapse within seconds; no benefit to pumping over 1,000-fold permeability; SPAP +≈ 60% free energy, survival in 50-fold lower gradients; Ech drives ferredoxin reduction; archaeal G1P vs bacterial G3P lipids.',
    },
    {
      title: 'Lane (2014), "Bioenergetic constraints on the evolution of complex life", Cold Spring Harb. Perspect. Biol. 6:a015982',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3996473',
      detail: 'Russell and colleagues have argued since 1993 (Russell et al. 1993; Russell & Hall 1997) that natural proton and redox gradients in alkaline vents drove the origin of life; serpentinisation of olivine gives warm alkaline H₂-rich fluids; methanogens use proton gradients to reduce ferredoxin via Ech.',
    },
    {
      title: 'Hudson et al. (2020), "CO₂ reduction driven by a pH gradient", PNAS 117:22873',
      url: 'https://doi.org/10.1073/pnas.2002659117',
      detail: 'ΔG°′ = +3.5 kJ/mol for CO₂ + H₂ → formate; > 3 pH units ≈ 180 mV; 30-60 µm Fe(Ni)S precipitate; vent pH 12.3, ocean pH 3.9; 1.5 bar; 5 µL/min; formate ≈ 1.5 µM (0.9-1.8 µM across conditions); none without H₂, gradient or precipitate; D₂O on ocean side gives DCOO⁻; electrons cross the micrometres- to centimetres-thick Fe(Ni)S.',
    },
    {
      title: 'Preiner et al. (2020), "A hydrogen-dependent geochemical analogue of primordial carbon and energy metabolism", Nature Ecology & Evolution 4:534',
      url: 'https://doi.org/10.1038/s41559-020-1125-6',
      detail: 'Greigite, magnetite and awaruite catalyse CO₂ + H₂ at 100 °C, alkaline: formate up to 200 mM, acetate up to 100 µM, pyruvate up to 10 µM, methanol up to 100 µM, methane (abstract).',
    },
    {
      title: 'Jackson (2016), "Natural pH gradients in hydrothermal alkali vents were unlikely to have played a role in the origin of life", J. Mol. Evol. 83:1',
      url: 'https://doi.org/10.1007/s00239-016-9756-6',
      detail: 'No evidence of thin membranes holding sharp gradients at Lost City; chimneys calcite, aragonite, brucite, trace silicate, no sulfide; FeS membranes 2-5 µm (taken as ≈ 1 µm), > 200× a 5 nm bilayer; 1 nm machine in 1 µm wall with ΔpH 4 sees ≈ 0.004 units; ΔpH 4 at 40 °C ≈ 0.25 V ≈ 24 kJ/mol.',
    },
    {
      title: 'Damer & Deamer (2020), "The hot spring hypothesis for an origin of life", Astrobiology 20:429',
      url: 'https://doi.org/10.1089/ast.2019.2045',
      detail: 'Wet-dry cycles in freshwater hot-spring pools concentrate and polymerise; dilution in the ocean; critique of the vent pH-gradient across membranes three orders of magnitude thicker than a bilayer.',
    },
    {
      title: 'Baaske et al. (2007), "Extreme accumulation of nucleotides in simulated hydrothermal pore systems", PNAS 104:9346',
      url: 'https://doi.org/10.1073/pnas.0609592104',
      detail: 'Thermal gradients across millimetre pores accumulate single nucleotides more than 10⁸-fold (simulation).',
    },
    {
      title: 'Wikipedia, "Lost City Hydrothermal Field"',
      url: 'https://en.wikipedia.org/wiki/Lost_City_Hydrothermal_Field',
      detail: 'Identified 4 December 2000; 750-900 m depth; fluids 40-90 °C, pH above 9; Poseidon ≈ 60 m tall; older than 120,000 years; brucite, aragonite, calcite; H₂ and methane from serpentinisation; ELSI researchers rejected abiotic accumulation of acetyl thioesters there.',
    },
    {
      title: 'Wikipedia, "Abiogenesis"',
      url: 'https://en.wikipedia.org/wiki/Abiogenesis',
      detail: 'Earth 4.54 Gya; 4.404 Gya zircons and water; Darwin\'s 1 February 1871 letter to Hooker ("warm little pond"); critiques of vents: dilution, condensation reactions disfavoured, no sugars, amino acids, nucleotides or fatty acids made under plausible vent conditions; wet-dry cycles in ponds.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are environmental O₂ and CO₂ concentrations?"',
      url: 'https://book.bionumbers.org/what-are-environmental-o2-and-co2-concentrations/',
      detail: 'pH 8 characteristic of ocean water today.',
    },
    {
      title: 'Wikipedia, "Wood-Ljungdahl pathway"',
      url: 'https://en.wikipedia.org/wiki/Wood%E2%80%93Ljungdahl_pathway',
      detail: 'CO₂ reduced to CO and formate, combined into acetyl-CoA by CO dehydrogenase/acetyl-CoA synthase; proposed alkaline-vent origin.',
    },
    {
      title: 'Weiss et al. (2016), "The physiology and habitat of the last universal common ancestor", Nature Microbiology 1:16116',
      url: 'https://doi.org/10.1038/nmicrobiol.2016.116',
      detail: 'LUCA anaerobic, CO₂-fixing, H₂-dependent with a Wood-Ljungdahl pathway, rich in FeS clusters; hydrothermal setting (abstract).',
    },
    {
      title: 'Moody et al. (2024), "The nature of the last universal common ancestor and its impact on the early Earth system", Nature Ecology & Evolution 8:1654',
      url: 'https://doi.org/10.1038/s41559-024-02461-1',
      detail: 'LUCA ≈ 4.2 Ga; acetogen with the Wood-Ljungdahl pathway.',
    },
  ],
  media: ['nick-lane-why-is-life-ri'],
}
