import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** pKa of lactic acid (Wikipedia: Lactic acid). */
const LACTIC_PKA = 3.86

export const fermentation: Topic = {
  id: 'l3-fermentation',
  level: 3,
  unit: 'burning-sugar',
  title: 'Fermentation: life without oxygen',
  summary: 'Without an outside electron acceptor, cells dump glycolysis\'s electrons back onto pyruvate to free NAD⁺, making lactate or ethanol: 2 ATP per glucose instead of about 32, but fast. Lactate is then burned elsewhere.',
  prereqs: ['l3-glycolysis'],
  minutes: 20,
  why: `Glycolysis makes ATP without oxygen, but it also makes NADH, and the small NAD⁺ pool runs out within seconds unless
the electrons go somewhere. Fermentation is the oldest answer: give them back to the sugar's own fragments. Seeing why
it is wasteful yet often chosen anyway explains sprinting muscle, beer and bread, red blood cells, and the odd
metabolism of many cancers.`,
  body: [
    {
      kind: 'text',
      md: `**The NAD⁺ problem.** Step 6 of glycolysis (GAPDH) needs NAD⁺ every time. Per glucose, glycolysis turns two NAD⁺
into NADH, and the cell's pool is small: in growing *E. coli* NAD⁺ is about 2.6 mM, while the cell processes something
like a million glucose a second. If the NADH is not re-oxidised, the pool fills with NADH and glycolysis stops.

With oxygen, NADH's electrons go down the respiratory chain. Without it (or without mitochondria), the cell needs an
acceptor it can make itself. **Fermentation** is metabolism that balances its own books: the electrons taken from
sugar in step 6 are put back onto a product made from that sugar, and that product is thrown away.`,
    },
    {
      kind: 'text',
      md: `**Lactate.** Animals and lactic acid bacteria use **lactate dehydrogenase** (LDH):

$$\\text{pyruvate} + \\text{NADH} + \\text{H}^+ \\rightarrow \\text{lactate} + \\text{NAD}^+$$

On the tower from *Redox*, pyruvate/lactate sits at −0.19 V, above NAD⁺/NADH at −0.32 V, so NADH can reduce
pyruvate: $\\Delta G^{\\circ\\prime} = -2 \\times 96.5 \\times 0.13 \\approx -25$ kJ/mol. Overall,
glucose → 2 lactate gives 2 ATP, with no net NADH and no CO₂. Lactic acid has a pKa of 3.86, so at pH 7 it is almost
entirely the ion, lactate.`,
    },
    {
      kind: 'text',
      md: `**Ethanol.** Yeasts do it in two steps. **Pyruvate decarboxylase** cuts off CO₂, leaving acetaldehyde; **alcohol
dehydrogenase** then reduces the acetaldehyde with NADH:

$$\\text{pyruvate} \\rightarrow \\text{acetaldehyde} + \\text{CO}_2, \\qquad \\text{acetaldehyde} + \\text{NADH} + \\text{H}^+ \\rightarrow \\text{ethanol} + \\text{NAD}^+$$

Overall, glucose → 2 ethanol + 2 CO₂, again 2 ATP. The CO₂ raises bread; the ethanol is the drink. Baker's yeast
ferments even when oxygen is plentiful, while some other yeasts switch to respiration as soon as oxygen appears (the
Pasteur effect).`,
    },
    {
      kind: 'text',
      md: `**How much is left on the table.** Burning glucose completely releases about 2,880 kJ/mol. Converting it to two
lactates releases only about 197 kJ/mol, under 7%. The lactate still holds nearly all of glucose's electrons: count
them with $4x + y - 2z$ and lactic acid (C₃H₆O₃) carries 12, so two lactates carry all 24. Nothing has been oxidised
overall; the carbon has only been rearranged.

| | ATP per glucose | Free energy released (kJ/mol) | Products |
|---|---|---|---|
| Fermentation to lactate | 2 | about 197 | 2 lactate |
| Fermentation to ethanol | 2 | (similar; not computed here) | 2 ethanol + 2 CO₂ |
| Full respiration | about 32 | about 2,880 | 6 CO₂ + 6 H₂O |`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Fermentation is about NAD⁺, not ATP.** The lactate or ethanol step makes no ATP at all. It exists to return
NAD⁺ to glycolysis, whose two ATP per glucose are the whole profit.`,
    },
    {
      kind: 'text',
      md: `**Why do it at all? Rate versus yield.** Respiration gets about sixteen times more ATP per glucose, but it needs
oxygen, mitochondria and a lot of membrane protein. Glycolysis alone is short and can run very fast. Heterotrophs in
general face a trade-off between the *rate* and the *yield* of ATP production, and a cell that is short of time or
oxygen, rather than short of sugar, often does better with the fast, wasteful route. The classic example is a
sprinting muscle: blood lactate is usually 1-2 mM at rest but can rise above 20 mM during intense exertion and reach
about 25 mM afterwards.`,
    },
    {
      kind: 'text',
      md: `**Lactate is not waste.** Lactate leaves the cell and travels in the blood, and other tissues use it.

- **Fuel.** Well-oxygenated muscle, heart and brain cells turn lactate back into pyruvate and burn it in their
  mitochondria. A 2017 isotope-tracing study in mice (Hui and colleagues, Rabinowitz lab), which fed molecules labelled with a
  heavy, detectable form of carbon and followed the label, found that circulating lactate is often the main carbon
  source feeding the Krebs cycle (the mitochondrial pathway that finishes burning fuel; the next topic), in normal tissues and in tumours: much glucose
  reaches the mitochondria of other organs *as lactate*.
- **Back to glucose.** The liver can rebuild glucose from lactate and send it back to the muscle, the **Cori cycle**.
  Remaking a glucose costs 6 ATP; fermenting it earned 2. Each round costs the body a net 4 ATP, the price of letting
  the muscle work fast now.
- **No choice.** Red blood cells, 20-30 trillion of them in an adult, have no mitochondria and always end glycolysis
  with lactate.`,
    },
    {
      kind: 'text',
      md: `**The Warburg effect.** In the 1920s Otto Warburg found that tumours make lactate even when oxygen is
plentiful, now called *aerobic glycolysis*. He proposed that cancer cells have damaged mitochondria and that this
causes cancer. That part has not held up: in most cancer cells mitochondria still work and some oxidative
phosphorylation continues, and normal proliferating cells also show the effect. A leading explanation is that a
dividing cell needs building blocks more than it needs ATP: carbon skeletons and NADPH, which glycolysis and its side
branches supply, while a fast glycolytic flux keeps them coming. In cultured glioblastoma cells (from an aggressive brain tumour) as much as 90% of the
glucose taken up leaves as lactate or alanine. Why the effect is so widespread, and how much it matters for tumour
growth, is still debated. A firm clinical use: PET scans (positron emission tomography, which images where an injected, radioactively
labelled glucose look-alike collects) find tumours by the extra amount they take up.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Lactic acid makes muscles burn" is an oversimplification. Lactate production is a symptom of a high glycolytic
rate, not a toxin, and much of it is burned as fuel. The causes of fatigue and soreness are more complicated and still
studied.`,
    },
    {
      kind: 'text',
      md: `In the **Watch** tab, run the animation, then switch the oxygen off: the chain stalls, NADH piles up, and lactate
dehydrogenase frees the NAD⁺ so that glycolysis can keep going at 2 ATP per glucose.`,
    },
  ],
  worked: {
    problem: `A mammalian cell spends about $10^9$ ATP per second. How many glucose molecules per second would it need if it
made all its ATP by fermentation to lactate (2 ATP per glucose), and how many by full respiration (about 32)? How much
lactate would it export per second in the first case?`,
    steps: [
      'Fermentation: $10^9 / 2 = 5 \\times 10^8$ glucose per second.',
      'Respiration: $10^9 / 32 \\approx 3.1 \\times 10^7$ glucose per second.',
      'Ratio: $32 / 2 = 16$.',
      'Lactate: 2 per glucose, so $2 \\times 5 \\times 10^8 = 10^9$ lactate per second, one for every ATP made.',
    ],
    answer: `About $5 \\times 10^8$ glucose per second fermenting, against about $3 \\times 10^7$ respiring: sixteen times as
much sugar, and a billion lactates a second to get rid of. That is why fermentation is a sprint strategy, and why
fermenting tumours light up in glucose-uptake PET scans.`,
  },
  problems: [
    {
      id: 'glucose-for-demand',
      make(rng) {
        const demand = rng.pick([1e7, 3e8, 1e9, 2e9])
        const mode = rng.pick([
          { name: 'fermentation to lactate', atp: 2 },
          { name: 'full respiration', atp: 32 },
        ])
        const g = demand / mode.atp
        return {
          kind: 'numeric',
          prompt: `A cell spends ${num(demand)} ATP per second and makes all of it by ${mode.name} (${mode.atp} ATP per glucose).
How many glucose molecules per second must it consume?`,
          answer: g,
          unit: 'glucose/s',
          solution: `$${fmt(demand)} / ${mode.atp} \\approx$ ${num(g)} glucose per second.`,
        }
      },
    },
    {
      id: 'fraction-of-energy',
      make(rng) {
        const atpFerm = 2
        const atpResp = rng.pick([30, 32, 34])
        const pct = (atpFerm / atpResp) * 100
        return {
          kind: 'numeric',
          prompt: `Fermentation gives 2 ATP per glucose; full respiration gives about ${atpResp}. What percentage of the
respiratory ATP yield does fermentation achieve?`,
          answer: pct,
          unit: '%',
          solution: `$2/${atpResp} \\times 100 \\approx$ ${num(pct)}%. Compare the free energy: about 197 of 2,880 kJ/mol, or about 7%.`,
        }
      },
    },
    {
      id: 'cori-cost',
      make(rng) {
        const lactateMol = rng.pick([0.5, 1, 2, 5])
        const net = lactateMol * 2
        return {
          kind: 'numeric',
          prompt: `During exercise, muscle ferments glucose and exports ${lactateMol} mol of lactate, which the liver turns back
into glucose (6 ATP per glucose made). Fermentation earned the muscle 2 ATP per glucose. What is the net ATP cost of
this round of the Cori cycle, in moles?`,
          answer: net,
          unit: 'mol ATP',
          solution: `${lactateMol} mol lactate came from ${fmt(lactateMol / 2)} mol glucose. Muscle gained $2 \\times ${fmt(lactateMol / 2)} = ${fmt(lactateMol)}$ mol ATP;
the liver spent $6 \\times ${fmt(lactateMol / 2)} = ${fmt(3 * lactateMol)}$ mol. Net cost $= ${fmt(3 * lactateMol)} - ${fmt(lactateMol)} = ${fmt(net)}$ mol ATP (4 per glucose).`,
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'lactate-ion',
      make(rng) {
        const pH = rng.pick([6.4, 6.8, 7.0, 7.2, 7.4])
        const ratio = 10 ** (pH - LACTIC_PKA)
        return {
          kind: 'numeric',
          prompt: `Lactic acid has a pKa of ${LACTIC_PKA}. At pH ${pH}, what is the ratio of lactate ion to un-ionised lactic acid?
(Use $\\text{pH} = \\text{p}K_a + \\log_{10}([\\text{A}^-]/[\\text{HA}])$.)`,
          answer: ratio,
          solution: `$[\\text{A}^-]/[\\text{HA}] = 10^{\\text{pH} - \\text{p}K_a} = 10^{${fmt(pH - LACTIC_PKA)}} \\approx$ ${num(ratio)}. Essentially all of it is lactate. The acidity of hard exercise comes from protons released elsewhere: glycolysis itself releases two H⁺ per glucose.`,
        }
      },
    },
    {
      id: 'ldh-energy',
      make(rng) {
        const acceptor = rng.pick([
          { name: 'pyruvate → lactate', e: -0.19 },
          { name: 'acetaldehyde → ethanol', e: -0.197 },
          { name: 'oxaloacetate → malate', e: -0.166 },
        ])
        const dg = (-2 * 96485 * (acceptor.e - -0.32)) / 1000
        return {
          kind: 'numeric',
          prompt: `NADH (couple at −0.32 V) passes its two electrons to an organic acceptor, ${acceptor.name}
($E^{\\circ\\prime} = ${acceptor.e}$ V). What is $\\Delta G^{\\circ\\prime}$, in kJ/mol? Use $F = 96{,}485$ C/mol.`,
          answer: dg,
          unit: 'kJ/mol',
          solution: `$\\Delta E = ${acceptor.e} - (-0.32) = ${fmt(acceptor.e + 0.32)}$ V. $\\Delta G = -2 \\times 96{,}485 \\times ${fmt(acceptor.e + 0.32)} \\approx$ ${num(dg)} kJ/mol:
downhill, but small next to the −220 kJ/mol the same NADH would release with oxygen.`,
        }
      },
    },
    {
      id: 'ethanol-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the events of alcoholic fermentation in yeast in order, starting from glucose.',
          items: [
            'Glycolysis splits glucose into two pyruvates, reducing two NAD⁺ to NADH at the GAPDH step',
            'Pyruvate decarboxylase removes CO₂ from each pyruvate, leaving acetaldehyde',
            'Alcohol dehydrogenase reduces acetaldehyde to ethanol, oxidising NADH back to NAD⁺',
            'The regenerated NAD⁺ returns to GAPDH, so glycolysis can continue',
          ],
          solution: 'The electrons removed at GAPDH are handed back to acetaldehyde. No net NADH, 2 ATP per glucose, and two CO₂ (the bubbles in beer and bread).',
        }
      },
    },
    {
      id: 'why-ferment',
      make() {
        return {
          kind: 'choice',
          prompt: 'Without oxygen, why must a muscle cell convert pyruvate to lactate rather than simply accumulate pyruvate?',
          options: [
            'Making lactate reoxidises NADH to NAD⁺, which GAPDH needs for glycolysis to continue.',
            'Converting pyruvate to lactate makes two more ATP per glucose.',
            'Pyruvate is toxic, while lactate is inert and never used again.',
            'Lactate dehydrogenase pumps protons, which drives ATP synthase without oxygen.',
          ],
          correct: 0,
          solution: 'The lactate step makes no ATP; it frees NAD⁺. Lactate is far from inert: the heart, brain, oxygenated muscle and the liver all take it up.',
        }
      },
    },
    {
      id: 'warburg',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which statement about the Warburg effect is best supported by current evidence?',
          options: [
            'Many cancer cells make lactate even with oxygen present while their mitochondria still work; a leading explanation is that dividing cells need building blocks and fast flux more than maximum ATP yield.',
            'Cancer cells ferment because their mitochondria are destroyed, which Warburg showed is the cause of all cancers.',
            'Cancer cells ferment because tumours are always completely without oxygen.',
            'The Warburg effect is unique to cancer: no normal cell makes lactate when oxygen is present.',
          ],
          correct: 0,
          solution: 'Warburg\'s damaged-mitochondria idea has not held up; mitochondria remain functional in most cancer cells, and normal proliferating cells show aerobic glycolysis too. The explanation is still debated.',
        }
      },
    },
    {
      id: 'lactate-shuttle',
      make() {
        return {
          kind: 'explain',
          prompt: `In two or three sentences, explain why calling lactate a "waste product" is misleading, using what happens to
it after it leaves a working muscle.`,
          modelAnswer: `Lactate still carries almost all of glucose's electrons and energy (fermentation releases only about 7% of
it). It travels in the blood to tissues such as the heart, brain and well-oxygenated muscle, which convert it back to
pyruvate and burn it in their mitochondria; tracer studies in mice show circulating lactate is often the main carbon
source for the Krebs cycle. The liver can also rebuild it into glucose (the Cori cycle), at a net cost of 4 ATP per
glucose.`,
          rubric: [
            'Notes that lactate retains most of the energy or electrons of glucose',
            'Describes other tissues oxidising lactate as fuel',
            'Mentions the liver remaking glucose from it (Cori cycle) or the tracer evidence',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'A. Crofts, University of Illinois: "Free energy changes in glycolysis"',
      url: 'https://s10.lite.msu.edu/res/msu/botonl/b_online/library/crofts/bioph354/glycol_dg.html',
      detail: "Glucose → 2 lactate: −47 kcal/mol (−197 kJ/mol); pyruvate + NADH → lactate + NAD⁺: −6.0 kcal/mol (−25 kJ/mol).",
    },
    {
      title: 'Wikipedia: Cellular respiration',
      url: 'https://en.wikipedia.org/wiki/Cellular_respiration',
      detail: 'Glucose combustion ΔG = −2880 kJ/mol; fermentation yields only the 2 ATP from glycolysis.',
    },
    {
      title: 'HyperPhysics, "Oxidation-Reduction Potentials" (after Karp)',
      url: 'https://hyperphysics.gsu.edu/hbase/Chemical/redoxp.html',
      detail: "E'₀: NAD⁺/NADH −0.320; acetaldehyde/ethanol −0.197; pyruvate/lactate −0.185; oxaloacetate/malate −0.166 V.",
    },
    {
      title: 'Wikipedia: Lactic acid fermentation',
      url: 'https://en.wikipedia.org/wiki/Lactic_acid_fermentation',
      detail: 'Homolactic: glucose + 2 ADP + 2 Pᵢ → 2 lactate + 2 ATP; LDH interconverts pyruvate and lactate with NADH/NAD⁺; less efficient than respiration but high instantaneous output, used by some muscle cells.',
    },
    {
      title: 'Wikipedia: Ethanol fermentation',
      url: 'https://en.wikipedia.org/wiki/Ethanol_fermentation',
      detail: 'Glucose → 2 ethanol + 2 CO₂ + 2 ATP; pyruvate decarboxylase then alcohol dehydrogenase (regenerates NAD⁺); S. cerevisiae ferments even with oxygen; Pasteur effect in Kluyveromyces lactis.',
    },
    {
      title: 'Wikipedia: Lactic acid',
      url: 'https://en.wikipedia.org/wiki/Lactic_acid',
      detail: 'pKa 3.86; blood lactate usually 1-2 mM at rest, over 20 mM during intense exertion, up to 25 mM afterwards; oxidised as fuel by well-oxygenated muscle, heart and brain cells.',
    },
    {
      title: 'Wikipedia: Cori cycle',
      url: 'https://en.wikipedia.org/wiki/Cori_cycle',
      detail: 'Lactate taken up by the liver; 2 ATP produced at a cost of 6 ATP in gluconeogenesis; net 4 ATP per cycle.',
    },
    {
      title: 'Hui S, et al., "Glucose feeds the TCA cycle via circulating lactate", Nature 551:115-118 (2017)',
      url: 'https://ideas.repec.org/a/nat/nature/v551y2017i7678d10.1038_nature24057.html',
      detail: 'Metabolic flux analysis in mice: lactate is often the primary carbon source for the TCA cycle, in normal tissues and tumours.',
    },
    {
      title: 'Pfeiffer T, Schuster S, Bonhoeffer S, "Cooperation and competition in the evolution of ATP-producing pathways", Science (2001), doi:10.1126/science.1058079',
      url: 'https://www.citedrive.com/en/discovery/cooperation-and-competition-in-the-evolution-of-atp-producing-pathways',
      detail: 'Heterotrophic organisms generally face a trade-off between rate and yield of ATP production.',
    },
    {
      title: 'Vander Heiden MG, Cantley LC, Thompson CB, "Understanding the Warburg effect: the metabolic requirements of cell proliferation", Science 324:1029 (2009)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/2849637',
      detail: 'Lactate production gives 2 ATP per glucose vs up to 36; mitochondria remain functional and some oxidative phosphorylation continues in cancer and normal proliferating cells; Warburg\'s mitochondrial-defect hypothesis not supported; up to 90% of glucose (and 60% of glutamine) to lactate or alanine in cultured glioblastoma cells; proliferating cells need NADPH and carbon for biomass.',
    },
    {
      title: 'Wikipedia: Warburg effect (oncology)',
      url: 'https://en.wikipedia.org/wiki/Warburg_effect_(oncology)',
      detail: 'Warburg, 1920s; Nobel Prize 1931 for the respiratory enzyme; aerobic glycolysis; glucose-analogue uptake for tumour imaging; precise nature still unclear.',
    },
    {
      title: 'Wikipedia: Red blood cell',
      url: 'https://en.wikipedia.org/wiki/Red_blood_cell',
      detail: 'No mitochondria; ATP from glycolysis and lactic acid fermentation; roughly 20-30 trillion in an adult.',
    },
    {
      title: 'BioNumbers BNID 104681: NAD⁺ concentration in glucose-fed E. coli',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104681',
      detail: '2.6 mM (Bennett et al. 2009).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the power consumption of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-power-consumption-of-a-cell/',
      detail: '≈ 10⁹ ATP/s per mammalian cell (BNID 111476).',
    },
  ],
}
