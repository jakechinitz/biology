import { fmt, num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** ΔG°' of ATP → ADP + Pi, kJ/mol (Wikipedia: Adenosine triphosphate). */
const ATP_DG0 = -30.5
/** Molar mass of ATP, g/mol (Wikipedia: Adenosine triphosphate). */
const ATP_MOLAR_MASS = 507.18

export const atpCurrency: Topic = {
  id: 'l3-atp-currency',
  level: 3,
  unit: 'energy-currency',
  title: "ATP: the cell's currency",
  summary: 'ATP hydrolysis is worth about −30 kJ/mol on paper and about −50 in cells, because the pool is held far from equilibrium; a cell spends and remakes its whole ATP pool within seconds, and a human turns over roughly a body weight of ATP a day.',
  prereqs: ['l0-free-energy', 'l1-enzymes'],
  minutes: 20,
  why: `Burning food and doing work happen in different places at different times. ATP is the go-between: hundreds of
reactions charge it and thousands spend it. Understanding why it is worth what it is worth, and why the cell keeps it
so far from equilibrium, explains how uphill chemistry gets paid for, and sets the price list for everything later,
from motor proteins to ATP synthase.`,
  body: [
    {
      kind: 'text',
      md: `**What ATP is.** Adenosine triphosphate is adenine and the sugar ribose (together, adenosine) carrying a chain of
three phosphate groups. In the cell it is mostly bound to a magnesium ion. It was isolated from muscle in 1929, and in
1941 Fritz Lipmann proposed the idea this topic is about: that ATP is the intermediary between the reactions that
release energy and the reactions that need it.`,
    },
    {
      kind: 'text',
      md: `**Where the energy comes from.** Removing the end phosphate, ATP + H₂O → ADP + Pᵢ (Pᵢ is free phosphate),
releases about **30.5 kJ/mol** under standard conditions; the value runs from about −28 to −36 kJ/mol depending on
magnesium. The phosphate bonds are often called "high-energy bonds", which misleads: breaking any bond *costs*
energy. The free energy is released because the products are more stable than the reactant. Four negative charges
crowded on one chain are pulled apart, and the freed phosphate and ADP are better stabilised by water and by spreading
their charge.`,
    },
    {
      kind: 'text',
      md: `**Why the cell keeps ATP far from equilibrium.** Level 0 showed that the actual $\\Delta G$ depends on
concentrations, $\\Delta G = \\Delta G^{\\circ\\prime} + RT\\ln([\\text{ADP}][\\text{P}_i]/[\\text{ATP}])$, and that
cells hold ATP high and ADP and phosphate low. Measured values are about −47 kJ/mol in growing *E. coli* and up to
about −70 kJ/mol in recovering human muscle. Call it **about −50 kJ/mol, or 20 kT**. Three reasons this matters:

1. **A charged battery.** At equilibrium $\\Delta G = 0$ and ATP would be worthless. The ratio
   [ATP]/([ADP][Pᵢ]) plays the role a voltage plays in a battery: it is the same everywhere in the cytosol, so any
   enzyme anywhere can draw on it.
2. **A bigger budget per coin.** The extra 20 kJ/mol beyond the standard value comes purely from holding the
   concentrations away from equilibrium, and it lets a single ATP pay for steps that are uphill by up to about
   50 kJ/mol.
3. **A currency that does not spend itself.** ATP is stable in water near neutral pH unless an enzyme acts on it. Its
   energy is released only where a protein couples hydrolysis to something useful.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**ATP → ADP + Pᵢ: −30.5 kJ/mol standard, about −50 kJ/mol in cells (−47 to −70; about 20 kT).**`,
    },
    {
      kind: 'text',
      md: `**How coupling works.** Free energies of linked reactions add, but only if the reactions really are linked: an
enzyme must make them share an intermediate. Take the first step of glycolysis. Attaching phosphate to glucose
directly is uphill:

$$\\text{glucose} + \\text{P}_i \\rightarrow \\text{glucose-6-phosphate} \\qquad \\Delta G^{\\circ\\prime} = +13.8\\ \\text{kJ/mol}$$

The enzyme hexokinase never does that reaction. It moves the end phosphate straight from ATP onto glucose, so the
overall reaction is the sum:

$$\\text{glucose} + \\text{ATP} \\rightarrow \\text{glucose-6-phosphate} + \\text{ADP} \\qquad \\Delta G^{\\circ\\prime} = +13.8 - 30.5 = -16.7\\ \\text{kJ/mol}$$

Nothing is "hydrolysed first and used later"; the energy is never loose. The same logic runs ion pumps (membrane proteins that push ions
against their gradient), where ATP phosphorylates the pump itself, and motor proteins, where ATP binding and release change the protein's shape.`,
    },
    {
      kind: 'text',
      md: `**ATP sits in the middle of a ladder.** Rank phosphorylated molecules by how much free energy their phosphate
releases when hydrolysed (their *phosphoryl transfer potential*):

| Compound | $\\Delta G^{\\circ\\prime}$ of hydrolysis (kJ/mol) |
|---|---|
| phosphoenolpyruvate (PEP) | about −62 |
| 1,3-bisphosphoglycerate | about −49 |
| ATP → ADP | −30.5 |
| glucose-6-phosphate | about −14 |

A phosphate flows downhill from a higher rung to a lower one. ATP is high enough to phosphorylate sugars and proteins,
and low enough to be recharged by PEP and 1,3-bisphosphoglycerate, two molecules that glycolysis (the pathway that
splits sugar, two topics on) makes on purpose. The
first two rows are not looked up separately: each is the glycolysis step that hands its phosphate to ADP plus the ATP
value (for example, $-31.7 - 30.5 = -62.2$ kJ/mol for PEP).`,
    },
    {
      kind: 'text',
      md: `**Two phosphates at once.** Some reactions cut ATP to AMP and pyrophosphate (PPᵢ, two phosphates joined),
$\\Delta G^{\\circ\\prime} \\approx -45.6$ kJ/mol, and a second enzyme then splits the pyrophosphate. Removing that
product makes the step effectively irreversible. Cells use this trick when there must be no going back, for example
when activating fatty acids for burning (*Burning fat and protein*), where it is counted as two ATP.`,
    },
    {
      kind: 'text',
      md: `**The budget.** ATP is a currency, not a savings account: the pool is small and turns over fast.

| | Number |
|---|---|
| ATP in growing *E. coli* | 9.6 mM, about $6 \\times 10^6$ molecules in a 1 µm³ cell |
| ATP spent by *E. coli* | about $10^7$ per second; $10^{10}$-$10^{11}$ to build one new cell |
| ATP spent by a mammalian cell (3,000 µm³) | about $10^9$ per second |
| ATP turned over by an adult human | roughly a body weight per day |

The *E. coli* pool would last about $6 \\times 10^6 / 10^7 \\approx 0.6$ s if regeneration stopped. The human figure
checks out from heat output: an adult makes heat at about 100 W, or 8.6 MJ a day. At 50 kJ per mole of ATP that is
about 170 mol of ATP, and at 507 g/mol about 90 kg.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `ATP stores almost nothing. A cell's pool covers seconds of spending at most: about 0.6 s in *E. coli*, and
a few seconds in a 3,000 µm³ mammalian cell holding a few mM. Long-term stores are glycogen and
fat, which the following topics burn to keep ATP topped up, minute by minute.`,
    },
    {
      kind: 'text',
      md: `Most ATP is made by **ATP synthase**, a rotary motor driven by a proton gradient (later in this level); a little
is made directly by enzymes of glycolysis and the Krebs cycle. Level 5 prices molecular motors in ATP, one
molecule per mechanical step.`,
    },
  ],
  worked: {
    problem: `Growing *E. coli* holds ATP at about 9.6 mM in a cell of about 1 µm³ and spends about $10^7$ ATP per second.
How many ATP molecules are in the pool, how long would they last, and how many times is the pool replaced during a
one-hour cell cycle?`,
    steps: [
      '1 µm³ is $10^{-15}$ L. Moles of ATP: $9.6 \\times 10^{-3}\\ \\text{M} \\times 10^{-15}\\ \\text{L} = 9.6 \\times 10^{-18}$ mol.',
      'Molecules: $9.6 \\times 10^{-18} \\times 6.02 \\times 10^{23} \\approx 5.8 \\times 10^6$.',
      'Lifetime of the pool: $5.8 \\times 10^6 / 10^7\\ \\text{s}^{-1} \\approx 0.6$ s.',
      'In one hour (3,600 s): $3{,}600 / 0.58 \\approx 6{,}200$ replacements; total spent $\\approx 3.6 \\times 10^{10}$ ATP.',
    ],
    answer: `About six million ATP, enough for about 0.6 seconds. Over an hour-long cell cycle the pool is remade some six
thousand times, about $4 \\times 10^{10}$ ATP in all, inside the $10^{10}$-$10^{11}$ estimated to build one cell.`,
  },
  problems: [
    {
      id: 'coupled-dg',
      make(rng) {
        const uphill = rng.pick([5, 9, 14, 18, 24, 28])
        const inCell = rng.next() < 0.5
        const atp = inCell ? rng.pick([-47, -50, -55, -60]) : ATP_DG0
        const total = uphill + atp
        return {
          kind: 'numeric',
          prompt: `A reaction is uphill by $\\Delta G = +${uphill}$ kJ/mol on its own. An enzyme couples it to ATP hydrolysis,
which is worth ${atp} kJ/mol ${inCell ? 'under the conditions in this cell' : 'under standard conditions'}. What is
$\\Delta G$ for the coupled reaction, in kJ/mol?`,
          answer: total,
          unit: 'kJ/mol',
          solution: `Free energies of coupled reactions add: $${uphill} + (${atp}) = ${total}$ kJ/mol. Negative, so the pair runs forward.`,
        }
      },
    },
    {
      id: 'how-many-atp',
      make(rng) {
        const cost = rng.pick([40, 75, 90, 120, 160, 210])
        const atp = rng.pick([45, 50, 55, 60])
        const n = Math.ceil(cost / atp)
        return {
          kind: 'numeric',
          prompt: `A process needs ${cost} kJ per mole to go forward. In this cell each ATP hydrolysed releases ${atp} kJ/mol.
What is the smallest whole number of ATP the process must be coupled to?`,
          answer: n,
          unit: 'ATP',
          solution: `$${cost} / ${atp} = ${fmt(cost / atp)}$, so at least ${n} ATP (round up: a fraction of an ATP cannot be spent).`,
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'pool-lifetime',
      make(rng) {
        const cMM = rng.pick([1, 3, 5, 9.6])
        const vol = rng.pick([1, 3, 1000, 3000])
        const rate = vol >= 1000 ? rng.pick([5e8, 1e9, 2e9]) : rng.pick([3e6, 1e7, 3e7])
        const molecules = cMM * 1e-3 * vol * 1e-15 * AVOGADRO
        const t = molecules / rate
        return {
          kind: 'numeric',
          prompt: `A cell of ${fmt(vol)} µm³ holds ATP at ${cMM} mM and spends ${num(rate)} ATP per second. If ATP synthesis
stopped, how many seconds would the pool last? (1 µm³ = $10^{-15}$ L.)`,
          answer: t,
          unit: 's',
          solution: `Molecules $= ${cMM} \\times 10^{-3} \\times ${fmt(vol)} \\times 10^{-15} \\times 6.02 \\times 10^{23} \\approx ${fmt(molecules)}$.
Time $= (${fmt(molecules)}) / (${fmt(rate)}) \\approx$ ${num(t)} s.`,
        }
      },
    },
    {
      id: 'human-turnover',
      make(rng) {
        const watts = rng.pick([80, 100, 120, 150])
        const perMol = rng.pick([45, 50, 55])
        const mol = (watts * 86400) / (perMol * 1000)
        const kg = (mol * ATP_MOLAR_MASS) / 1000
        return {
          kind: 'numeric',
          prompt: `A person's metabolism runs at ${watts} W. Suppose all of it passes through ATP worth ${perMol} kJ/mol. How many
kilograms of ATP (507 g/mol) are made and spent per day?`,
          answer: kg,
          unit: 'kg',
          solution: `Energy per day $= ${watts} \\times 86{,}400 = ${fmt(watts * 86400)}$ J. Moles of ATP $= ${fmt(watts * 86400)} / ${perMol * 1000} \\approx ${fmt(mol)}$.
Mass $= ${fmt(mol)} \\times 507 \\approx ${fmt(mol * ATP_MOLAR_MASS)}$ g $\\approx$ ${num(kg)} kg: about a body weight a day.`,
        }
      },
    },
    {
      id: 'transfer-potential',
      make(rng) {
        const step = rng.pick([
          { donor: 'phosphoenolpyruvate (PEP)', enzyme: 'pyruvate kinase', product: 'pyruvate', dg: -31.7 },
          { donor: '1,3-bisphosphoglycerate', enzyme: 'phosphoglycerate kinase', product: '3-phosphoglycerate', dg: -18.9 },
        ])
        const hyd = step.dg + ATP_DG0
        return {
          kind: 'numeric',
          prompt: `In glycolysis, ${step.enzyme} moves a phosphate from ${step.donor} to ADP, making ${step.product} and ATP,
with $\\Delta G^{\\circ\\prime} = ${step.dg}$ kJ/mol. ATP hydrolysis has $\\Delta G^{\\circ\\prime} = ${ATP_DG0}$ kJ/mol.
What is $\\Delta G^{\\circ\\prime}$ for hydrolysing ${step.donor}'s phosphate directly, in kJ/mol?`,
          answer: hyd,
          unit: 'kJ/mol',
          solution: `Donor + ADP → product + ATP is (donor hydrolysis) minus (ATP hydrolysis). So donor hydrolysis $= ${step.dg} + (${ATP_DG0}) = ${fmt(hyd)}$ kJ/mol,
well above ATP on the ladder: that is why it can make ATP.`,
          hint: 'Add the step and ATP hydrolysis: the ATP cancels.',
        }
      },
    },
    {
      id: 'which-can-charge',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which of these could transfer its phosphate to ADP to make ATP under standard conditions?',
          options: [
            'Phosphoenolpyruvate, whose phosphate releases about 62 kJ/mol on hydrolysis.',
            'Glucose-6-phosphate, whose phosphate releases about 14 kJ/mol on hydrolysis.',
            'Inorganic phosphate on its own, because it is already free.',
            'AMP, because adding phosphate to ADP always runs forward.',
          ],
          correct: 0,
          solution: 'A phosphate moves downhill on the transfer-potential ladder. PEP (−62) is above ATP (−30.5); glucose-6-phosphate (−14) is below it, so ATP phosphorylates glucose, not the other way round.',
        }
      },
    },
    {
      id: 'far-from-equilibrium',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does it matter that cells hold ATP hydrolysis far from equilibrium (about −50 kJ/mol rather than 0)?',
          options: [
            'At equilibrium ATP hydrolysis would release no free energy, so ATP could pay for nothing; the distance from equilibrium is what makes it worth spending.',
            'Far from equilibrium, the bond between the second and third phosphates becomes stronger and stores more energy.',
            'Holding it far from equilibrium is what lets enzymes lower the activation barrier for ATP hydrolysis.',
            'It keeps ATP from hydrolysing spontaneously in water, which it would otherwise do within milliseconds.',
          ],
          correct: 0,
          solution: `ΔG measures how far a reaction is from equilibrium. The cell keeps [ATP] high and [ADP][Pᵢ] low by remaking ATP
constantly, so each ATP spent releases about 50 kJ/mol. ATP is kinetically stable in water anyway; enzymes set the
speed, not the ΔG.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'Standard ΔG −28 to −34 kJ/mol (BNID 101989); −47 kJ/mol in E. coli on glucose (BNID 101964); ≈ −70 kJ/mol in recovering muscle (BNID 101944); ATP, ADP and Pᵢ in the mM range.',
    },
    {
      title: 'Wikipedia: Adenosine triphosphate',
      url: 'https://en.wikipedia.org/wiki/Adenosine_triphosphate',
      detail: "ΔG°' = −30.5 kJ/mol (ADP + Pᵢ), −45.6 kJ/mol (AMP + PPᵢ); −35.7 kJ/mol at zero Mg²⁺; mostly Mg²⁺-bound in cells; stable in water at pH 6.8-7.4 without catalysts; humans use about their body weight of ATP per day; discovered 1929 (Lohmann; Fiske and Subbarow); Lipmann 1941; molar mass 507.18 g/mol.",
    },
    {
      title: 'Wikipedia: High-energy phosphate',
      url: 'https://en.wikipedia.org/wiki/High-energy_phosphate',
      detail: 'The free energy released is not due to breaking the bonds themselves but to products of lower energy.',
    },
    {
      title: 'BioNumbers BNID 104673: ATP concentration in glucose-fed, exponentially growing E. coli',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104673',
      detail: '9.6 mM (Bennett et al., Nat. Chem. Biol. 2009).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the power consumption of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-power-consumption-of-a-cell/',
      detail: '10¹⁰-10¹¹ ATP to make one 1 µm³ bacterial cell in a ~1 h cycle; ~10⁷ ATP/s per bacterium; ~10⁹ ATP/s per 3000 µm³ mammalian cell (BNID 111476); adult human heat output ≈ 100 W.',
    },
    {
      title: 'BioNumbers BNID 100178: number of ATP to make one E. coli cell',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100178',
      detail: 'Comments cite 5.9 × 10⁹ (theoretical, BNID 101984) and 12 × 10⁹ (experimental, BNID 101981) ATP per cell on glucose-mineral salts medium.',
    },
    {
      title: 'Wikipedia: Glycolysis (table of ΔG°′ per step)',
      url: 'https://en.wikipedia.org/wiki/Glycolysis',
      detail: "Hexokinase −16.7; phosphoglycerate kinase −18.9; pyruvate kinase −31.7 kJ/mol (ΔG°').",
    },
    {
      title: 'A. Crofts, University of Illinois: "Free energy changes in glycolysis"',
      url: 'https://s10.lite.msu.edu/res/msu/botonl/b_online/library/crofts/bioph354/glycol_dg.html',
      detail: "G-6-P + H₂O → glucose + Pᵢ: −3.3 kcal/mol (−13.8 kJ/mol), so glucose + Pᵢ → G-6-P is +13.8 kJ/mol.",
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the energy in transfer of a phosphate group?"',
      url: 'https://book.bionumbers.org/what-is-the-energetic-transfer-potential-of-a-phosphate-group/',
      detail: 'PEP ≈ 60 kJ/mol; glucose-6-phosphate ≈ 13 kJ/mol (BNID 105564).',
    },
    { title: 'Berg, Tymoczko, Gatto & Stryer, Biochemistry', detail: 'Ch. 15, Metabolism: basic concepts and design (ATP, coupling, phosphoryl transfer potential)' },
  ],
}
