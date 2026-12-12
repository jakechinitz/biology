import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** RT at 37 °C as the problems state it, kJ/mol (exact value 2.5787). */
const RT_SHOWN = 2.58

/** The ten steps, with ΔG°' and ΔG in erythrocytes (kJ/mol), from Wikipedia: Glycolysis. */
const STEPS = [
  { n: 1, enzyme: 'Hexokinase', reaction: 'glucose + ATP → glucose-6-phosphate + ADP', dg0: -16.7, dg: -34 },
  { n: 2, enzyme: 'Phosphoglucose isomerase', reaction: 'glucose-6-phosphate → fructose-6-phosphate', dg0: 1.67, dg: -2.9 },
  { n: 3, enzyme: 'Phosphofructokinase-1 (PFK-1)', reaction: 'fructose-6-phosphate + ATP → fructose-1,6-bisphosphate + ADP', dg0: -14.2, dg: -19 },
  { n: 4, enzyme: 'Aldolase', reaction: 'fructose-1,6-bisphosphate → DHAP + glyceraldehyde-3-phosphate', dg0: 23.9, dg: -0.23 },
  { n: 5, enzyme: 'Triose phosphate isomerase', reaction: 'DHAP → glyceraldehyde-3-phosphate', dg0: 7.56, dg: 2.4 },
  { n: 6, enzyme: 'Glyceraldehyde-3-phosphate dehydrogenase', reaction: 'glyceraldehyde-3-phosphate + Pᵢ + NAD⁺ → 1,3-bisphosphoglycerate + NADH', dg0: 6.3, dg: -1.29 },
  { n: 7, enzyme: 'Phosphoglycerate kinase', reaction: '1,3-bisphosphoglycerate + ADP → 3-phosphoglycerate + ATP', dg0: -18.9, dg: 0.09 },
  { n: 8, enzyme: 'Phosphoglycerate mutase', reaction: '3-phosphoglycerate → 2-phosphoglycerate', dg0: 4.4, dg: 0.83 },
  { n: 9, enzyme: 'Enolase', reaction: '2-phosphoglycerate → phosphoenolpyruvate + H₂O', dg0: 1.8, dg: 1.1 },
  { n: 10, enzyme: 'Pyruvate kinase', reaction: 'phosphoenolpyruvate + ADP → pyruvate + ATP', dg0: -31.7, dg: -23 },
]

export const glycolysis: Topic = {
  id: 'l3-glycolysis',
  level: 3,
  unit: 'burning-sugar',
  title: 'Glycolysis',
  summary: 'Ten enzymes in the cytosol split glucose into two pyruvates: invest 2 ATP, then harvest 4 ATP and 2 NADH. Three steps are far from equilibrium and PFK-1 is the main valve.',
  prereqs: ['l3-atp-currency', 'l3-carriers'],
  minutes: 25,
  why: `Glycolysis is the one energy pathway nearly every cell on Earth runs, with or without oxygen and with or without
mitochondria. It is where a sugar's electrons first move onto NAD⁺, and where the cell makes ATP the oldest way, by
handing a phosphate directly from one molecule to another. Everything else in this unit starts from its product,
pyruvate.`,
  body: [
    {
      kind: 'text',
      md: `**Where and what.** Glycolysis happens in the **cytosol**, the watery interior outside the organelles (the membrane-wrapped compartments
of a cell, such as the nucleus). It takes
one glucose (six carbons) to two **pyruvate** (three carbons each), with ten enzymes in a row:

$$\\text{glucose} + 2\\,\\text{NAD}^+ + 2\\,\\text{ADP} + 2\\,\\text{P}_i \\rightarrow 2\\,\\text{pyruvate} + 2\\,\\text{NADH} + 2\\,\\text{H}^+ + 2\\,\\text{ATP} + 2\\,\\text{H}_2\\text{O}$$

No oxygen appears. That is why it works in a sprinting muscle, a yeast in a vat, or a red blood cell, which has no
mitochondria at all (the double-membraned compartments where cells burn fuel completely with oxygen; *Mitochondria*
comes later in this level) and lives on glycolysis alone. Its pieces were worked out from the 1890s onward, starting with
fermentation in cell-free yeast juice; the standard route is named after Embden, Meyerhof and Parnas.`,
    },
    {
      kind: 'text',
      md: `**Getting in and staying in.** Glucose enters through a GLUT transporter (a protein in the cell
membrane with a passage shaped for glucose), passively, down its concentration
gradient. The first enzyme, hexokinase, immediately puts a phosphate on it. The charged glucose-6-phosphate cannot
leave through the transporter, and free glucose inside stays low, so more keeps flowing in.`,
    },
    {
      kind: 'text',
      md: `**The ten steps.** $\\Delta G^{\\circ\\prime}$ is the standard value; $\\Delta G$ is measured under the conditions
inside red blood cells (kJ/mol). Steps 6-10 run twice per glucose.

| # | Enzyme | What happens | $\\Delta G^{\\circ\\prime}$ | $\\Delta G$ in cells |
|---|---|---|---|---|
| 1 | Hexokinase | glucose → glucose-6-P, **spends ATP** | −16.7 | **−34** |
| 2 | Phosphoglucose isomerase | rearranged to fructose-6-P | +1.7 | −2.9 |
| 3 | PFK-1 | fructose-1,6-bisphosphate, **spends ATP** | −14.2 | **−19** |
| 4 | Aldolase | split into two 3-carbon halves | +23.9 | −0.2 |
| 5 | Triose phosphate isomerase | DHAP → glyceraldehyde-3-P | +7.6 | +2.4 |
| 6 | GAPDH | oxidised; **NAD⁺ → NADH**; phosphate added | +6.3 | −1.3 |
| 7 | Phosphoglycerate kinase | **makes ATP** | −18.9 | +0.1 |
| 8 | Phosphoglycerate mutase | phosphate moved | +4.4 | +0.8 |
| 9 | Enolase | water removed → phosphoenolpyruvate (PEP) | +1.8 | +1.1 |
| 10 | Pyruvate kinase | **makes ATP**, pyruvate | −31.7 | **−23** |

(The small positive values in the last column are within the uncertainty of the measurements; a step with a truly
positive $\\Delta G$ could not run forward.)`,
    },
    {
      kind: 'text',
      md: `**Phase 1, investment (steps 1-5).** Two ATP are spent, at steps 1 and 3, to put a phosphate on each end of the
sugar. Then aldolase cuts the six-carbon bisphosphate in the middle, and triose phosphate isomerase converts one
half into the other, so the cell ends with **two identical glyceraldehyde-3-phosphates**, each with a phosphate
handle. One pathway can now process both halves.`,
    },
    {
      kind: 'text',
      md: `**Phase 2, payoff (steps 6-10, twice).** This is where oxidation pays.

- **Step 6 is the heart of it.** Glyceraldehyde-3-phosphate dehydrogenase (GAPDH) oxidises the sugar's aldehyde group
  to an acid, a strongly downhill oxidation. Mechanism: an active-site cysteine grabs the
  aldehyde, a hydride goes to a bound NAD⁺, and the substrate is left as a *thioester* (joined to the enzyme through a sulfur atom, an energy-rich link). Inorganic
  phosphate then attacks the thioester, releasing **1,3-bisphosphoglycerate**. The energy of the oxidation has not been
  lost as heat; it is held in a new phosphate bond with a high transfer potential. Glucose's electrons have made their first
  move onto a carrier.
- **Step 7** hands that phosphate to ADP: the first ATP.
- **Steps 8-9** move the remaining phosphate and pull out a water, making **phosphoenolpyruvate**, whose phosphate
  releases about 62 kJ/mol, the highest on the ladder.
- **Step 10** passes it to ADP: the second ATP. The product snaps from its *enol* form (a C=C double bond carrying an OH group) to
ordinary pyruvate (a C=O group instead), which is
  much more stable, and that is where much of PEP's energy comes from.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Per glucose: 2 ATP spent, 4 made, net 2 ATP and 2 NADH, and 2 pyruvate.** The ATP is made by
**substrate-level phosphorylation**: an enzyme moves a phosphate directly from a high-energy substrate to ADP. The
other way, oxidative phosphorylation by ATP synthase, will make about 28 more ATP if oxygen is there to accept the
electrons.`,
    },
    { kind: 'media', id: 'wehi-glycolysis' },
    {
      kind: 'text',
      md: `**Where the free energy goes.** In red blood cells, steps 1, 3 and 10 have large negative $\\Delta G$; the other
seven run within a few kJ/mol of equilibrium. Aldolase is the clearest case of mass action: $+23.9$ kJ/mol under
standard conditions, yet about zero in the cell, because its products are kept scarce and the reaction makes two
molecules from one. The near-equilibrium steps can run either way, and the liver runs most of them backwards to make
glucose. The three far-from-equilibrium steps cannot simply reverse, so they are where control is exerted and where
the reverse pathway needs different enzymes.`,
    },
    {
      kind: 'text',
      md: `**The valve: PFK-1.** Phosphofructokinase-1 (step 3) is the most important control point of glycolysis in
mammals: before it, glucose-6-phosphate can still go elsewhere; after it, the carbon is committed.

- **ATP inhibits it.** ATP is PFK-1's substrate, but at high levels it also binds a separate, allosteric site and
  shuts the enzyme down: when the cell is charged, glycolysis slows.
- **AMP and ADP reverse that.** They compete for the same site. AMP rises when energy runs low, so a falling
  energy supply opens the valve.
- **Fructose-2,6-bisphosphate** is its most potent activator; its level is set by a separate enzyme under hormonal
  control.
- **Citrate and low pH** strengthen the ATP inhibition (citrate signals that the Krebs cycle is well supplied).

PFK-1's activity rises along an S-shaped curve with fructose-6-phosphate, the cooperative behaviour of an allosteric
enzyme from Level 1. Supply follows demand.`,
    },
    {
      kind: 'text',
      md: `**How fast.** An *E. coli* cell that divides every half hour or so must take in roughly $2 \\times 10^9$ sugar
molecules per cycle of about 2,000 s, about a million glucose per second. With each saturated sugar transporter moving
about 100 molecules per second, that needs of order $10^4$ transporters. Measured uptake in *E. coli* on glucose is
about 12 mmol per gram of dry mass per hour. A human on 2,000 kcal a day burns the equivalent of about 3 mol (500 g) of
glucose, though much of that energy comes from fat.`,
    },
    {
      kind: 'text',
      md: `Watch it in the **Watch** tab: the animation follows the six carbons in through the transporter, through the
investment and the split, to two pyruvates, two NADH and a net two ATP. Where pyruvate goes next depends on oxygen:
into the mitochondrion (*The Krebs cycle*) or onto lactate or ethanol (*Fermentation*).`,
    },
  ],
  worked: {
    problem: `Using the $\\Delta G$ values measured in red blood cells (steps 1-5 once; steps 6-10 twice per glucose), what
is the total free energy released by glycolysis per glucose in the cell, and what share of it comes from the three
irreversible steps?`,
    steps: [
      'Steps 1-5: $-34 - 2.9 - 19 - 0.23 + 2.4 = -53.7$ kJ/mol.',
      'Steps 6-10, once: $-1.29 + 0.09 + 0.83 + 1.1 - 23.0 = -22.3$ kJ/mol; twice: $-44.5$ kJ/mol.',
      'Total: $-53.7 - 44.5 \\approx -98$ kJ/mol.',
      'Irreversible steps: hexokinase $-34$, PFK-1 $-19$, pyruvate kinase $2 \\times (-23) = -46$; sum $-99$ kJ/mol.',
    ],
    answer: `About −98 kJ/mol in total, and essentially all of it, about −99 kJ/mol, is dissipated at the three irreversible
steps; the other seven together come to about zero. That is the design: most steps run near equilibrium, and a few
large drops make the whole pathway go one way and give the cell its control points.`,
  },
  problems: [
    {
      id: 'order-steps',
      make(rng) {
        const start = rng.int(0, STEPS.length - 5)
        const items = STEPS.slice(start, start + 5).map((s) => `${s.enzyme}: ${s.reaction}`)
        return {
          kind: 'order',
          prompt: 'Put these consecutive steps of glycolysis in order.',
          items,
          solution: `In order: ${STEPS.slice(start, start + 5).map((s) => `step ${s.n}, ${s.enzyme.toLowerCase()}`).join('; ')}.`,
        }
      },
    },
    {
      id: 'aldolase-mass-action',
      make(rng) {
        let fbp: number, dhap: number, g3p: number, dg: number
        do {
          fbp = rng.pick([5, 10, 30, 100])
          dhap = rng.pick([20, 50, 140])
          g3p = rng.pick([2, 5, 20])
          dg = 23.9 + RT_SHOWN * Math.log((dhap * 1e-6 * g3p * 1e-6) / (fbp * 1e-6))
        } while (Math.abs(dg) < 1)
        return {
          kind: 'numeric',
          prompt: `Aldolase splits fructose-1,6-bisphosphate (FBP) into DHAP and glyceraldehyde-3-phosphate (G3P), with
$\\Delta G^{\\circ\\prime} = +23.9$ kJ/mol. In a cell, FBP is ${fbp} µM, DHAP ${dhap} µM and G3P ${g3p} µM. What is $\\Delta G$
at 37 °C, in kJ/mol? Use $RT = 2.58$ kJ/mol and concentrations in M.`,
          answer: dg,
          unit: 'kJ/mol',
          solution: `$Q = [\\text{DHAP}][\\text{G3P}]/[\\text{FBP}] = (${fmt(dhap * 1e-6)})(${fmt(g3p * 1e-6)})/(${fmt(fbp * 1e-6)}) = ${fmt((dhap * g3p * 1e-6) / fbp)}$ M.
$\\Delta G = 23.9 + 2.58 \\ln(${fmt((dhap * g3p * 1e-6) / fbp)}) \\approx$ ${num(dg)} kJ/mol. ${dg < 0 ? 'Negative: at micromolar concentrations, splitting one molecule into two is favoured, despite the positive standard value.' : 'Still positive at these concentrations: the products would have to be kept even lower for the step to run forward.'}`,
          hint: 'One molecule becomes two, so $Q$ has units of M and shrinks fast at low concentrations.',
          tolerance: 0.1,
        }
      },
    },
    {
      id: 'count-products',
      make(rng) {
        const n = rng.pick([1, 5, 12, 100, 1000])
        const what = rng.pick([
          { q: 'ATP made by substrate-level phosphorylation (gross, before subtracting the investment)', per: 4 },
          { q: 'ATP gained net', per: 2 },
          { q: 'NADH made', per: 2 },
          { q: 'pyruvate molecules made', per: 2 },
          { q: 'ATP invested in phase 1', per: 2 },
        ])
        return {
          kind: 'numeric',
          prompt: `${n} glucose molecule${n === 1 ? '' : 's'} pass${n === 1 ? 'es' : ''} through glycolysis to pyruvate. How many ${what.q}?`,
          answer: n * what.per,
          solution: `Per glucose: 2 ATP invested, 4 ATP made, net 2 ATP, 2 NADH, 2 pyruvate. So ${what.per} × ${n} = ${n * what.per}.`,
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'transporters-needed',
      make(rng) {
        const flux = rng.pick([3e5, 1e6, 2e6])
        const turnover = rng.pick([30, 100, 300])
        const count = flux / turnover
        return {
          kind: 'numeric',
          prompt: `A bacterium takes up ${num(flux)} glucose molecules per second. Each glucose transporter, working flat out,
moves ${turnover} molecules per second. How many transporters must the membrane hold?`,
          answer: count,
          unit: 'transporters',
          solution: `$${fmt(flux)} / ${turnover} \\approx$ ${num(count)} transporters.`,
        }
      },
    },
    {
      id: 'pfk-valve',
      make() {
        return {
          kind: 'choice',
          prompt: 'ATP is a substrate of phosphofructokinase-1, yet a high ATP level slows the enzyme down. How?',
          options: [
            'ATP also binds a separate allosteric site that stabilises an inactive form; AMP competes for that site and reverses the inhibition.',
            'High ATP drives the reaction backwards by mass action, turning fructose-1,6-bisphosphate back into fructose-6-phosphate.',
            'ATP is broken down to AMP at high concentration, and AMP is what inhibits the enzyme.',
            'High ATP lowers the standard free energy of the PFK-1 reaction until it becomes positive.',
          ],
          correct: 0,
          solution: 'PFK-1 is an allosteric enzyme. ATP at a regulatory site signals "energy is plentiful"; AMP, which rises when ATP runs low, displaces it. PFK-1 runs far from equilibrium, so mass action does not reverse it.',
        }
      },
    },
    {
      id: 'irreversible-steps',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which three steps of glycolysis run far from equilibrium in cells, and so are the natural control points?',
          options: [
            'Hexokinase (step 1), phosphofructokinase-1 (step 3) and pyruvate kinase (step 10).',
            'Aldolase (step 4), triose phosphate isomerase (step 5) and enolase (step 9).',
            'GAPDH (step 6), phosphoglycerate kinase (step 7) and phosphoglycerate mutase (step 8).',
            'Phosphoglucose isomerase (step 2), aldolase (step 4) and phosphoglycerate kinase (step 7).',
          ],
          correct: 0,
          solution: 'In red blood cells their ΔG values are about −34, −19 and −23 kJ/mol; every other step is within a few kJ/mol of zero. Aldolase has the largest positive standard value, +23.9, but runs near equilibrium in cells.',
        }
      },
    },
    {
      id: 'why-invest',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does glycolysis spend two ATP before it makes any?',
          options: [
            'Phosphorylating glucose traps it in the cell and, with a phosphate on each end, lets it split into two identical phosphorylated halves that the payoff steps can use.',
            'The two ATP are needed to reduce NAD⁺ to NADH in the investment phase.',
            'The ATP is hydrolysed to heat the sugar above its activation energy.',
            'The investment ATP are later recovered unchanged at the end of the pathway, so it costs nothing.',
          ],
          correct: 0,
          solution: 'Glucose-6-phosphate cannot leave through the transporter; fructose-1,6-bisphosphate splits into two triose phosphates. The invested phosphates end up on PEP, which hands them to ADP at step 10; GAPDH adds a fresh phosphate from inorganic phosphate, which step 7 hands on. Four ATP come back, two net.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Glycolysis',
      url: 'https://en.wikipedia.org/wiki/Glycolysis',
      detail: "Ten steps and enzymes; ΔG°' and ΔG (erythrocytes) per step: −16.7/−34; 1.67/−2.9; −14.2/−19; 23.9/−0.23; 7.56/2.4; 6.30/−1.29; −18.9/0.09; 4.4/0.83; 1.8/1.1; −31.7/−23.0 kJ/mol; overall equation and net 2 ATP, 2 NADH; cytosol; ATP inhibits PFK-1, AMP competes, F2,6BP potent activator, citrate enhances ATP inhibition; substrate-level phosphorylation; Embden-Meyerhof-Parnas; cell-free fermentation in the 1890s; Harden and Young 1905-1911.",
    },
    {
      title: 'Wikipedia: Phosphofructokinase 1',
      url: 'https://en.wikipedia.org/wiki/Phosphofructokinase_1',
      detail: 'Most important control site of mammalian glycolysis; allosterically inhibited by high ATP, reversed by AMP; activated by AMP, ADP and (most potently) fructose 2,6-bisphosphate; inhibited by PEP, citrate and low pH; sigmoidal activity versus F6P.',
    },
    {
      title: 'Wikipedia: Glyceraldehyde 3-phosphate dehydrogenase',
      url: 'https://en.wikipedia.org/wiki/Glyceraldehyde_3-phosphate_dehydrogenase',
      detail: 'Active-site cysteine forms a hemithioacetal; hydride to bound NAD⁺; thioester; phosphate attack releases 1,3-bisphosphoglycerate; phosphorylation coupled to oxidation.',
    },
    {
      title: 'Wikipedia: Red blood cell',
      url: 'https://en.wikipedia.org/wiki/Red_blood_cell',
      detail: 'Mature mammalian red cells lack mitochondria, use none of the oxygen they carry, and make ATP by glycolysis and lactic acid fermentation.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the rates of membrane transporters?"',
      url: 'https://book.bionumbers.org/what-are-the-rates-of-membrane-transporters/',
      detail: 'E. coli needs ≈ 2 × 10⁹ sugar molecules per ≈ 2000 s cell cycle; saturated sugar transporters ≈ 100 s⁻¹ (30-300 s⁻¹).',
    },
    {
      title: 'BioNumbers BNID 109686: glucose uptake rate of E. coli C-3000 in M9 minimal medium',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109686',
      detail: '12 ± 0.5 mmol/gDW/h (Jain & Srivastava, BMC Syst Biol 2009).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the free energy released upon combustion of sugar?"',
      url: 'https://book.bionumbers.org/what-is-the-free-energy-released-upon-combustion-of-sugar/',
      detail: '2000 kcal/day ≈ 3 mol glucose ≈ 500 g; roughly 30 ATP per glucose from glycolysis, TCA cycle and electron transport (BNID 101778).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the energy in transfer of a phosphate group?"',
      url: 'https://book.bionumbers.org/what-is-the-energetic-transfer-potential-of-a-phosphate-group/',
      detail: 'PEP phosphate hydrolysis ≈ 60 kJ/mol.',
    },
    { title: 'Berg, Tymoczko, Gatto & Stryer, Biochemistry', detail: 'Ch. 16, Glycolysis and gluconeogenesis' },
  ],
  media: ['wehi-glycolysis', 'hhmi-glycolysis'],
}
