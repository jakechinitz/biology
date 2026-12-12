import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** RT at 37 °C as the problems state it, kJ/mol (exact value 2.5787). */
const RT_SHOWN = 2.58
/** ΔG°' of malate + NAD⁺ → oxaloacetate + NADH, kJ/mol (Wikipedia: Malate dehydrogenase). */
const MDH_DG0 = 29.7

const CYCLE = [
  'Citrate synthase: acetyl-CoA + oxaloacetate → citrate (6 carbons)',
  'Aconitase: citrate → isocitrate',
  'Isocitrate dehydrogenase: isocitrate → α-ketoglutarate + CO₂, making NADH',
  'α-Ketoglutarate dehydrogenase: α-ketoglutarate → succinyl-CoA + CO₂, making NADH',
  'Succinyl-CoA synthetase: succinyl-CoA → succinate, making GTP or ATP',
  'Succinate dehydrogenase: succinate → fumarate, making FADH₂',
  'Fumarase: fumarate + H₂O → malate',
  'Malate dehydrogenase: malate → oxaloacetate, making NADH',
]

export const krebs: Topic = {
  id: 'l3-krebs',
  level: 3,
  unit: 'burning-sugar',
  title: 'The Krebs cycle',
  summary: 'Pyruvate dehydrogenase turns pyruvate into acetyl-CoA and CO₂; each turn of the cycle then strips an acetyl group of its eight electrons: 3 NADH, 1 FADH₂, 1 GTP or ATP and 2 CO₂. It is also the hub that supplies building blocks.',
  prereqs: ['l3-glycolysis'],
  minutes: 25,
  why: `Glycolysis takes only a small part of glucose's electrons. The rest are pulled off in the mitochondrial matrix, by a
giant enzyme complex and then a ring of eight reactions that regenerates its own starting material. Here the last
carbons leave as CO₂ and the carriers fill up for the respiratory chain. The same ring is also the cell's main junction
for building amino acids, fats and haem, which makes it the centre of metabolism rather than a mere furnace.`,
  body: [
    {
      kind: 'text',
      md: `**Into the matrix.** In a eukaryote (a cell with a nucleus, like ours), pyruvate made in the cytosol enters a
**mitochondrion**, a compartment wrapped in two membranes where fuel is burned with oxygen, and crosses both membranes
into its **matrix**, the innermost compartment. (Bacteria do all of this in their cytosol.) There it meets **pyruvate
dehydrogenase** (PDH), a giant complex of 4-10 million daltons, about 50 nm across in mammals,
built on a core of 60 subunits arranged as an icosahedron (a 20-faced shape), with dozens of copies of two other enzymes bound around it.
It does three jobs in one:

$$\\text{pyruvate} + \\text{CoA} + \\text{NAD}^+ \\rightarrow \\text{acetyl-CoA} + \\text{CO}_2 + \\text{NADH}$$

One carbon leaves as CO₂, a pair of electrons goes to NADH, and the remaining two-carbon **acetyl** group is attached
to **coenzyme A** (CoA), a carrier with a reactive sulfur. The reaction needs several cofactors, including thiamine
pyrophosphate (from vitamin B1), lipoate and FAD.`,
    },
    {
      kind: 'text',
      md: `PDH is a one-way gate: once carbon is acetyl-CoA it cannot go back to pyruvate, and animals cannot turn it into
glucose. So the gate is guarded. Kinases (enzymes that attach phosphate groups) phosphorylate PDH to switch it off, and phosphatases (which remove
them) switch it back on, and
high ATP/ADP, NADH/NAD⁺ or acetyl-CoA/CoA ratios all slow it. Per glucose (two pyruvates): **2 CO₂ and 2 NADH**.`,
    },
    {
      kind: 'text',
      md: `**The cycle.** Each acetyl group joins a four-carbon carrier, **oxaloacetate**, to make six-carbon citrate. Eight
enzymes then remove two carbons as CO₂ and every electron the acetyl group brought, and hand back oxaloacetate ready
for the next acetyl:

| # | Enzyme | Change | Made |
|---|---|---|---|
| 1 | Citrate synthase | acetyl (2C) + oxaloacetate (4C) → citrate (6C) | |
| 2 | Aconitase | citrate → isocitrate | |
| 3 | Isocitrate dehydrogenase | → α-ketoglutarate (5C) | **NADH, CO₂** |
| 4 | α-Ketoglutarate dehydrogenase | → succinyl-CoA (4C) | **NADH, CO₂** |
| 5 | Succinyl-CoA synthetase | → succinate | **GTP or ATP** |
| 6 | Succinate dehydrogenase | → fumarate | **FADH₂** |
| 7 | Fumarase | + water → malate | |
| 8 | Malate dehydrogenase | → oxaloacetate | **NADH** |

Overall, per turn:

$$\\text{acetyl-CoA} + 3\\,\\text{NAD}^+ + \\text{FAD} + \\text{GDP} + \\text{P}_i + 2\\,\\text{H}_2\\text{O} \\rightarrow 2\\,\\text{CO}_2 + 3\\,\\text{NADH} + \\text{FADH}_2 + \\text{GTP} + \\text{CoA} + 3\\,\\text{H}^+$$`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Per turn: 3 NADH, 1 FADH₂, 1 GTP (or ATP), 2 CO₂. Two turns per glucose.** Animal mitochondria have two
versions of succinyl-CoA synthetase, one making GTP and one ATP, used in different proportions in different tissues.
Succinate dehydrogenase is built into the inner membrane: it is also complex II of the respiratory
chain (the membrane proteins that hand electrons to oxygen, later in this level), and its FADH₂ passes electrons straight to ubiquinone.`,
    },
    { kind: 'media', id: 'wehi-citric-acid-cycle' },
    {
      kind: 'text',
      md: `**Counting electrons.** An acetyl group, as acetic acid C₂H₄O₂, carries $4 \\times 2 + 4 - 2 \\times 2 = 8$
electrons to be removed: four pairs, exactly 3 NADH and 1 FADH₂. A pyruvate (C₃H₄O₃) carries 10: one pair to NADH at
PDH, four pairs in the cycle. With glycolysis's two NADH, a glucose's 24 electrons are all accounted for: 10 NADH and
2 FADH₂. The GTP is not an electron carrier; it is made from the energy of succinyl-CoA's thioester bond, another
case of substrate-level phosphorylation.`,
    },
    {
      kind: 'text',
      md: `**Where the oxygen atoms come from.** Look at the overall equation again: the cycle consumes water, not O₂. The
oxygen atoms in the CO₂ you exhale come from the fuel and from water. The O₂ you breathe in is used only at the very
end of the respiratory chain, where it accepts electrons and becomes water. And the carbons released as CO₂ in a
given turn are not the two that just arrived; they come from the oxaloacetate part, and the new acetyl carbons are
lost only in later turns. The totals are the same (the Watch animation notes this too).`,
    },
    {
      kind: 'text',
      md: `**A cycle that pulls itself along.** The last step, malate → oxaloacetate, is uphill under standard conditions
($\\Delta G^{\\circ\\prime} = +29.7$ kJ/mol) yet runs at about $\\Delta G = 0$ in the cell. The trick is mass action:
citrate synthase removes oxaloacetate as fast as it forms, keeping it at a very low concentration. The decarboxylation
steps, by contrast, are effectively irreversible and are where the cycle is controlled. NADH inhibits PDH, isocitrate
dehydrogenase, α-ketoglutarate dehydrogenase and citrate synthase; calcium, which rises when muscle contracts,
activates PDH's phosphatase, isocitrate dehydrogenase and α-ketoglutarate dehydrogenase. Electrons are pulled off as
fast as the respiratory chain can take them.`,
    },
    {
      kind: 'text',
      md: `**The hub.** The intermediates are not only fuel; they are raw materials. The cycle is *amphibolic*: it runs
breakdown and building at once.

| Drained out (cataplerosis) | Used to make |
|---|---|
| citrate (exported to the cytosol) | fatty acids and cholesterol |
| α-ketoglutarate | glutamate, glutamine, proline, arginine |
| oxaloacetate | aspartate, asparagine (and glucose, in the liver) |
| succinyl-CoA | the porphyrin ring of haem |

Every molecule drained must be replaced, or oxaloacetate runs out and the cycle stops. Refilling is **anaplerosis**
("filling up"): pyruvate carboxylase makes oxaloacetate from pyruvate and CO₂; glutamine and glutamate feed
α-ketoglutarate; odd-chain fatty acids feed succinyl-CoA. In animals acetyl-CoA cannot refill anything, because both
its carbons are paid out as CO₂ (plants and many microbes have a bypass, the glyoxylate cycle; see *Burning fat and
protein*).`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The Krebs cycle makes very little ATP directly: one GTP or ATP per turn. Its product is electrons on NADH and
FADH₂. Without oxygen to take them away, NAD⁺ runs out and the cycle stops, even though no step in it uses oxygen.`,
    },
    {
      kind: 'text',
      md: `**History and an older direction.** Hans Krebs and William Johnson pieced the cycle together in Sheffield in 1937
(Albert Szent-Györgyi's work on fumarate won that year's Nobel Prize; Krebs's came in 1953). Some bacteria run the
cycle *backwards*, fixing CO₂ into carbon compounds. Going uphill against the tower needs stronger donors than NADH:
the step from succinate to α-ketoglutarate uses reduced ferredoxin (a small iron-sulfur protein that is a stronger
electron donor than NADH), because the succinate + CO₂/α-ketoglutarate couple
sits near −0.67 V. The reverse cycle is thought to be one of the most ancient ways to fix carbon, which is why it
features in ideas about the origin of life (*The origin of life: energy first?*).`,
    },
    {
      kind: 'text',
      md: `In the **Watch** tab the two acetyl groups go round the cycle and the counters reach 10 NADH, 2 FADH₂, 4 ATP and
6 CO₂. Next, the electron transport chain unloads the carriers.`,
    },
  ],
  worked: {
    problem: `Two pyruvates from one glucose enter a mitochondrion and are oxidised completely. Count the NADH, FADH₂, GTP
and CO₂ produced, and check the electron total against what the two pyruvates carried.`,
    steps: [
      'PDH, once per pyruvate: 1 NADH and 1 CO₂ each, so 2 NADH and 2 CO₂.',
      'Krebs cycle, once per acetyl-CoA: 3 NADH, 1 FADH₂, 1 GTP and 2 CO₂ each, so 6 NADH, 2 FADH₂, 2 GTP, 4 CO₂.',
      'Totals: 8 NADH, 2 FADH₂, 2 GTP, 6 CO₂.',
      'Electrons on carriers: $(8 + 2) \\times 2 = 20$. Each pyruvate, C₃H₄O₃, carries $4 \\times 3 + 4 - 2 \\times 3 = 10$, so two carry 20.',
    ],
    answer: `8 NADH, 2 FADH₂, 2 GTP and 6 CO₂. All 20 electrons of the two pyruvates are now on carriers, and all six carbons
have left as CO₂. With glycolysis's 2 NADH, that is the 10 NADH and 2 FADH₂ of the Watch animation.`,
  },
  problems: [
    {
      id: 'order-cycle',
      make(rng) {
        const start = rng.int(0, CYCLE.length - 1)
        const items = Array.from({ length: 5 }, (_, i) => CYCLE[(start + i) % CYCLE.length])
        return {
          kind: 'order',
          prompt: `Put these consecutive steps of the Krebs cycle in order, starting from: ${CYCLE[start].split(':')[0]}.`,
          items,
          solution: 'The full cycle: citrate synthase, aconitase, isocitrate dehydrogenase, α-ketoglutarate dehydrogenase, succinyl-CoA synthetase, succinate dehydrogenase, fumarase, malate dehydrogenase, and back to citrate synthase.',
        }
      },
    },
    {
      id: 'count-products',
      make(rng) {
        const start = rng.pick([
          { name: 'acetyl-CoA', nadh: 3, fadh2: 1, co2: 2, gtp: 1 },
          { name: 'pyruvate', nadh: 4, fadh2: 1, co2: 3, gtp: 1 },
        ])
        const n = rng.pick([1, 2, 3, 10, 50])
        const what = rng.pick(['NADH', 'FADH₂', 'CO₂', 'GTP or ATP'] as const)
        const per = what === 'NADH' ? start.nadh : what === 'FADH₂' ? start.fadh2 : what === 'CO₂' ? start.co2 : start.gtp
        return {
          kind: 'numeric',
          prompt: `${n} molecule${n === 1 ? '' : 's'} of ${start.name} ${n === 1 ? 'is' : 'are'} oxidised completely in the
mitochondrial matrix${start.name === 'pyruvate' ? ' (pyruvate dehydrogenase, then the Krebs cycle)' : ' by the Krebs cycle'}. How many ${what} are made?`,
          answer: n * per,
          solution: `Per ${start.name}: ${start.nadh} NADH, ${start.fadh2} FADH₂, ${start.gtp} GTP or ATP, ${start.co2} CO₂${start.name === 'pyruvate' ? ' (PDH adds 1 NADH and 1 CO₂ to one turn of the cycle)' : ''}. So ${per} × ${n} = ${n * per}.`,
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'oaa-ceiling',
      make(rng) {
        const malateMM = rng.pick([0.2, 0.5, 1, 2])
        const ratio = rng.pick([5, 10, 20])
        const oaaM = malateMM * 1e-3 * ratio * Math.exp(-MDH_DG0 / RT_SHOWN)
        const oaaNM = oaaM * 1e9
        return {
          kind: 'numeric',
          prompt: `Malate dehydrogenase (malate + NAD⁺ → oxaloacetate + NADH) has $\\Delta G^{\\circ\\prime} = +${MDH_DG0}$ kJ/mol. In
the matrix, malate is ${malateMM} mM and NAD⁺/NADH $= ${ratio}$. Above what oxaloacetate concentration, in nM, would the
reaction stop running forward ($\\Delta G > 0$)? Use $RT = 2.58$ kJ/mol.`,
          answer: oaaNM,
          unit: 'nM',
          solution: `At the threshold $\\Delta G = 0$, so $\\dfrac{[\\text{OAA}][\\text{NADH}]}{[\\text{malate}][\\text{NAD}^+]} = e^{-${MDH_DG0}/2.58} = ${fmt(Math.exp(-MDH_DG0 / RT_SHOWN))}$.
$[\\text{OAA}] = ${malateMM} \\times 10^{-3} \\times ${ratio} \\times ${fmt(Math.exp(-MDH_DG0 / RT_SHOWN))} = ${fmt(oaaM)}$ M $\\approx$ ${num(oaaNM)} nM.
Citrate synthase must keep oxaloacetate this scarce for the cycle to turn.`,
          tolerance: 0.1,
        }
      },
    },
    {
      id: 'atp-per-acetyl',
      make(rng) {
        const perNadh = rng.pick([2.5, 2.7, 3])
        const perFadh2 = perNadh === 3 ? 2 : rng.pick([1.5, 1.6])
        const total = 3 * perNadh + perFadh2 + 1
        return {
          kind: 'numeric',
          prompt: `Suppose each NADH is worth ${perNadh} ATP and each FADH₂ ${perFadh2} ATP once the respiratory chain and ATP
synthase have processed them. How many ATP does one turn of the Krebs cycle yield in total, counting its GTP as one ATP?`,
          answer: total,
          unit: 'ATP',
          solution: `$3 \\times ${perNadh} + 1 \\times ${perFadh2} + 1 = ${fmt(total)}$ ATP per acetyl-CoA.${perNadh === 3 ? ' (3 and 2 are the older textbook values; *Counting the ATP* explains the modern 2.5 and 1.5.)' : ''}`,
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'co2-oxygen',
      make() {
        return {
          kind: 'choice',
          prompt: 'Where do the oxygen atoms in the CO₂ released by the Krebs cycle come from?',
          options: [
            'From the fuel molecules and from water added during the cycle; O₂ is used only at the end of the respiratory chain, where it becomes water.',
            'From the O₂ you breathe, which the cycle attaches to carbon atoms to make CO₂.',
            'From the phosphate groups of the GTP made in the cycle.',
            'From NAD⁺, which donates an oxygen atom each time it is reduced.',
          ],
          correct: 0,
          solution: 'The overall equation uses 2 H₂O per turn and no O₂. Breathing in oxygen and breathing out CO₂ are linked through the electrons, not through the oxygen atoms.',
        }
      },
    },
    {
      id: 'anaplerosis',
      make() {
        return {
          kind: 'choice',
          prompt: 'A liver cell keeps drawing α-ketoglutarate out of the cycle to make glutamate. What keeps the cycle from running out of oxaloacetate?',
          options: [
            'Anaplerotic reactions, such as pyruvate carboxylase making oxaloacetate from pyruvate and CO₂.',
            'Extra acetyl-CoA, which the cycle converts into new oxaloacetate.',
            'Nothing is needed: a cycle always regenerates all of its intermediates, whatever is removed.',
            'The respiratory chain, which turns NADH back into oxaloacetate.',
          ],
          correct: 0,
          solution: 'The cycle regenerates oxaloacetate only if nothing is taken out. Acetyl-CoA cannot help: both of its carbons are paid out as CO₂ in each turn, so it adds no net carbon to the intermediates.',
        }
      },
    },
    {
      id: 'pdh-gate',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is pyruvate dehydrogenase such a tightly regulated step?',
          options: [
            'It is irreversible: carbon that becomes acetyl-CoA can be burned or made into fat but cannot be turned back into pyruvate or glucose.',
            'It is the step that uses oxygen, so it must stop when oxygen runs out.',
            'It makes most of the cell\'s ATP directly, so its rate sets the ATP supply.',
            'It is near equilibrium, so small changes in concentration would make it run backwards.',
          ],
          correct: 0,
          solution: 'PDH commits carbon. The cell controls it by phosphorylation (switched off by a kinase, on by a phosphatase) and by the ATP/ADP, NADH/NAD⁺ and acetyl-CoA/CoA ratios.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Citric acid cycle',
      url: 'https://en.wikipedia.org/wiki/Citric_acid_cycle',
      detail: 'Steps and enzymes; per turn 3 NADH, 1 FADH₂, 1 GTP or ATP, 2 CO₂ (two turns per glucose); GTP- and ATP-forming succinyl-CoA synthetases, tissue-dependent; matrix in eukaryotes, cytosol in prokaryotes; CO₂ carbons come from oxaloacetate, not the newly added acetyl; anaplerosis (pyruvate carboxylase, glutamine/glutamate, propionyl-CoA) and cataplerosis (citrate → fatty acids and cholesterol; oxaloacetate → aspartate, asparagine; α-KG → glutamine, proline, arginine; succinyl-CoA → porphyrins); inhibition by NADH, activation by Ca²⁺; Krebs and Johnson 1937, Nobel 1953; Szent-Györgyi Nobel 1937.',
    },
    {
      title: 'Wikipedia: Pyruvate dehydrogenase complex',
      url: 'https://en.wikipedia.org/wiki/Pyruvate_dehydrogenase_complex',
      detail: 'Eukaryotic subunits E1 30, E2 60 (icosahedral core), E3 12, plus 12 E3BP; cofactors TPP (vitamin B1), lipoate, FAD; NAD⁺ and CoA as substrates; mitochondrial matrix; irreversible; PDK phosphorylation inactivates, PDP reactivates; inhibited by high ATP/ADP, NADH/NAD⁺, acetyl-CoA/CoA.',
    },
    {
      title: 'Chen M, et al., "Molecular architecture of mammalian pyruvate dehydrogenase complex", Protein & Cell (2024)',
      url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11700594/',
      detail: 'Mᵣ 4-10 million Da; 60-mer icosahedral core of E2p and E3BP; particle diameter 48-55 nm.',
    },
    {
      title: 'Wikipedia: Malate dehydrogenase',
      url: 'https://en.wikipedia.org/wiki/Malate_dehydrogenase',
      detail: "ΔG'° = +29.7 kJ/mol; ΔG in the cell ≈ 0 kJ/mol.",
    },
    {
      title: 'Wikipedia: Gluconeogenesis',
      url: 'https://en.wikipedia.org/wiki/Gluconeogenesis',
      detail: 'Acetyl-CoA cannot give a net yield of glucose via the citric acid cycle, since two carbons are released as CO₂.',
    },
    {
      title: 'Wikipedia: Reverse Krebs cycle',
      url: 'https://en.wikipedia.org/wiki/Reverse_Krebs_cycle',
      detail: 'Some bacteria (e.g. Aquificota, Chlorobaculum tepidum) run the cycle in reverse to fix CO₂; succinate → 2-oxoglutarate needs reduced low-potential ferredoxin because NADH lacks the reducing power; one of the most ancient carbon-fixation pathways.',
    },
    {
      title: 'HyperPhysics, "Oxidation-Reduction Potentials" (after Karp)',
      url: 'https://hyperphysics.gsu.edu/hbase/Chemical/redoxp.html',
      detail: "Succinate + CO₂ / α-ketoglutarate: −0.670 V (E'₀, pH 7).",
    },
    { title: 'Berg, Tymoczko, Gatto & Stryer, Biochemistry', detail: 'Ch. 17, The citric acid cycle' },
  ],
  media: ['hhmi-citric-acid-cycle', 'nick-lane-krebs-cycle-ri'],
}
