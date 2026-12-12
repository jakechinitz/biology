import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Molar mass of urea, g/mol (Wikipedia: Urea). */
const UREA_MOLAR_MASS = 60.056

/** ATP from complete oxidation of an even-chain saturated fatty acid with n carbons (2.5 per NADH, 1.5 per FADH₂, 10 per acetyl-CoA, −2 activation). */
const fattyAcidAtp = (n: number) => 10 * (n / 2) + 4 * (n / 2 - 1) - 2

const BETA_STEPS = [
  'Acyl-CoA synthetase attaches CoA to the fatty acid in the cytosol, spending ATP → AMP + PPᵢ',
  'CPT1 on the outer membrane swaps the CoA for carnitine',
  'A translocase carries acyl-carnitine across the inner membrane',
  'CPT2 in the matrix swaps carnitine back for CoA',
  'Acyl-CoA dehydrogenase makes a C=C double bond, reducing FAD to FADH₂',
  'Enoyl-CoA hydratase adds water across the double bond',
  '3-Hydroxyacyl-CoA dehydrogenase oxidises the new OH group, reducing NAD⁺ to NADH',
  'Thiolase cuts off acetyl-CoA, leaving an acyl-CoA two carbons shorter',
]

export const fatProtein: Topic = {
  id: 'l3-fat-protein',
  level: 3,
  unit: 'burning-sugar',
  title: 'Burning fat and protein',
  summary: 'Beta-oxidation cuts fatty acids into acetyl-CoA two carbons at a time, making FADH₂ and NADH: about 106 ATP per palmitate. Fat stores 37 kJ/g against 17 for sugar; amino acids feed the Krebs cycle once their nitrogen is shipped out as urea.',
  prereqs: ['l3-krebs'],
  minutes: 22,
  why: `Most of the energy an animal carries is fat, not sugar, and a fasting body runs largely
on it. Fat feeds the same machinery as glucose, the Krebs cycle and the respiratory chain, after a short chemical loop
that echoes the cycle itself. Seeing why fat is so energy-dense, why it cannot become glucose, and what the body does
with protein's nitrogen completes the picture of how fuel becomes electrons.`,
  body: [
    {
      kind: 'text',
      md: `**Why fat is the better store.** Food tables give fat **37 kJ/g** and carbohydrate and protein **17 kJ/g**.
The reason is electrons. Palmitic acid, C₁₆H₃₂O₂, a common **fatty acid** (a long chain of carbons ending in an acid group; fats are built
from them), has almost no oxygen; its carbons are mostly
CH₂ groups. Count the electrons that complete oxidation removes ($4x + y - 2z$ from *Redox*): $64 + 32 - 4 = 92$, which
is 5.75 per carbon against glucose's 4. Glucose is already partly oxidised (one oxygen per carbon); fat is not.`,
    },
    {
      kind: 'text',
      md: `Storage widens the gap. Glycogen, the animal starch, is kept hydrated, with three to four grams of water per gram,
so a gram of stored glycogen holds only about 3.4-4.3 kJ. Human fat tissue is 61-94% lipid and holds about 23-35 kJ
per gram: roughly five to ten times more. A 70 kg adult keeps about 100-120 g of glycogen in the liver and 400 g in
muscle, about 8.5 MJ, close to one day's energy at 100 W. That is why glycogen is the short-term buffer, used up
within about a day of fasting, and fat the long-term reserve.`,
    },
    {
      kind: 'text',
      md: `**Getting a fatty acid into the matrix.** Fats are stored as triglycerides (glycerol with three fatty acids),
which are split and the fatty acids carried in the blood to tissues that burn them.

1. **Activation** (cytosol): acyl-CoA synthetase attaches coenzyme A, using ATP → AMP + PPᵢ. Splitting the
   pyrophosphate makes this irreversible, and it costs **two ATP equivalents**.
2. **The carnitine shuttle**: long acyl-CoAs cannot cross the inner membrane. CPT1 on the outer membrane swaps CoA for
   carnitine, a translocase carries acyl-carnitine across, and CPT2 swaps it back in the matrix.
3. **The guard**: malonyl-CoA, the first intermediate of fat *synthesis*, inhibits CPT1, so a cell does not make and
   burn fatty acids at the same time. (Very long chains, over 22 carbons, are first shortened in peroxisomes, small organelles that also oxidise fats.)`,
    },
    {
      kind: 'text',
      md: `**Beta-oxidation: four steps per round.** In the matrix the chain is cut two carbons at a time from the carboxyl
end. Each round:

| Step | Enzyme | What happens | Made |
|---|---|---|---|
| 1 | Acyl-CoA dehydrogenase | oxidation makes a C=C double bond | **FADH₂** |
| 2 | Enoyl-CoA hydratase | water added across it | |
| 3 | 3-Hydroxyacyl-CoA dehydrogenase | the new OH oxidised to a ketone | **NADH** |
| 4 | Thiolase | CoA cuts off two carbons | **acetyl-CoA** |

The name comes from the *beta* carbon (the third, counting the carboxyl carbon as first), which is the one oxidised.
Notice the pattern: oxidise with FAD, add water, oxidise with NAD⁺. It is the same chemistry as the Krebs cycle's
succinate → fumarate → malate → oxaloacetate. Acyl-CoA dehydrogenase's FADH₂, like succinate dehydrogenase's, stays on
a flavoprotein; it passes its electrons through a second flavoprotein (the electron-transferring flavoprotein) to
ubiquinone, so it too skips complex I.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Palmitate (C16): 7 rounds → 8 acetyl-CoA, 7 FADH₂, 7 NADH → about 106 ATP**, against about 32 for
glucose. Per carbon, 6.6 ATP against 5.3; per gram, about 2.3 times as much.`,
    },
    {
      kind: 'text',
      md: `**What your breath says.** The ratio of CO₂ breathed out to O₂ taken in, the **respiratory quotient**, reveals the
fuel. Glucose: 6 CO₂ for 6 O₂, RQ = 1.0. Palmitate needs 23 O₂ (92 electrons ÷ 4) for 16 CO₂: RQ ≈ 0.70. Protein gives
about 0.8, as does a mixed diet. Fat gives more ATP per gram but fewer per O₂: about 106/23 ≈ 4.6 against 32/6 ≈ 5.3
for glucose, partly because so many of its electrons enter the chain through FADH₂.`,
    },
    {
      kind: 'text',
      md: `**Fat cannot become sugar.** Acetyl-CoA can be burned or made into fat, but an animal cannot make net glucose from
it: in the Krebs cycle both of its carbons are paid out as CO₂, so nothing is left over to build oxaloacetate. (Plants
and many microbes have an extra shortcut, the glyoxylate cycle, that animals lack.) Only the small pieces of fat that
are not acetyl-CoA can: glycerol, and the propionyl-CoA from the last round of an odd-numbered chain, which becomes
succinyl-CoA.`,
    },
    {
      kind: 'text',
      md: `**Ketone bodies: fat in a form the brain can use.** During fasting the liver uses oxaloacetate to make glucose,
so acetyl-CoA from beta-oxidation piles up faster than the cycle can take it. The liver converts the excess into
**ketone bodies**: acetoacetate and β-hydroxybutyrate (acetone forms from acetoacetate spontaneously). They are small, water-soluble fuel molecules that travel in the blood; other tissues turn them back
into acetyl-CoA. The liver itself cannot burn them, because it lacks thiophorase, the enzyme that starts that conversion.

| State | Blood ketones |
|---|---|
| normal | around 1 mg/dL (about 0.1 mM) |
| nutritional ketosis (fasting, very low carbohydrate) | 0.5-5 mM |
| diabetic ketoacidosis | 15-25 mM |

After three days without food the brain gets about a quarter of its energy from ketones; after about 24 days, up
to two thirds. That spares protein that would otherwise be broken down to make glucose.`,
    },
    {
      kind: 'text',
      md: `**Burning protein.** Amino acids, the 20 building blocks of proteins, each carry a nitrogen-containing amino group.
They are mainly building blocks, but surplus or fasting-mobilised ones are burned. The
nitrogen comes off first, usually by passing the amino group to α-ketoglutarate to make glutamate. The carbon skeletons
then enter central metabolism as pyruvate, acetyl-CoA or Krebs-cycle intermediates. **Glucogenic** amino acids
(those that yield pyruvate or cycle intermediates) can become glucose; **ketogenic** ones yield only acetyl-CoA or
ketone bodies. In humans leucine and lysine are purely ketogenic, and five more (phenylalanine, isoleucine, threonine,
tryptophan, tyrosine) are both.`,
    },
    {
      kind: 'text',
      md: `**The urea cycle.** Free ammonia is toxic, so the liver packs nitrogen into **urea**, CO(NH₂)₂, neutral and very
soluble. Five enzymes do it, the first two in the mitochondrial matrix and the rest in the cytosol, at a cost of
**three ATP (four high-energy phosphate bonds) per urea**, which carries two nitrogens. One by-product is fumarate,
which returns to the Krebs cycle. Hans Krebs and Kurt Henseleit found this cycle in 1932, five years before the
citric acid cycle; it was the first metabolic cycle discovered. Fish simply release ammonia into the water, and birds
make uric acid instead.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Protein's 17 kJ/g is the energy the body actually gets after the nitrogen is removed and excreted. Its carbon
skeletons, not its nitrogen, are the fuel, and the urea cycle charges ATP for disposal.`,
    },
    {
      kind: 'text',
      md: `All three fuels converge on acetyl-CoA, the Krebs cycle and the respiratory chain; the ATP counts here use the
values per NADH and FADH₂ derived in *Counting the ATP*. How the body decides which fuel to burn, and when, is the
subject of *Who controls the flux?*`,
    },
  ],
  worked: {
    problem: `Count the ATP from complete oxidation of one palmitate (C16), using 2.5 ATP per NADH, 1.5 per FADH₂ and 10 per
acetyl-CoA through the Krebs cycle. Then compare per gram with glucose (about 32 ATP; molar masses 256.4 and 180.2 g/mol).`,
    steps: [
      'Activation: −2 ATP equivalents (ATP → AMP + PPᵢ).',
      'Rounds of beta-oxidation: a 16-carbon chain is cut 7 times, giving 8 acetyl-CoA, 7 FADH₂ and 7 NADH.',
      'FADH₂: $7 \\times 1.5 = 10.5$. NADH: $7 \\times 2.5 = 17.5$. Acetyl-CoA: $8 \\times 10 = 80$.',
      'Total: $80 + 17.5 + 10.5 - 2 = 106$ ATP.',
      'Per gram: palmitate $106/256.4 = 0.413$ mmol ATP/g; glucose $32/180.2 = 0.178$ mmol/g. Ratio $\\approx 2.3$.',
      'Electron check: $7 + 7 + 8 \\times 4 = 46$ pairs, or 92 electrons, the count from $4x + y - 2z$.',
    ],
    answer: `About 106 ATP per palmitate, about 2.3 times glucose per gram, in line with the food-label ratio 37/17 ≈ 2.2.
Every one of palmitate's 92 electrons ends up on a carrier.`,
  },
  problems: [
    {
      id: 'fatty-acid-atp',
      make(rng) {
        const n = rng.pick([12, 14, 16, 18, 20])
        const atp = fattyAcidAtp(n)
        return {
          kind: 'numeric',
          prompt: `A saturated fatty acid with ${n} carbons is oxidised completely. Using 2.5 ATP per NADH, 1.5 per FADH₂,
10 per acetyl-CoA and 2 ATP equivalents for activation, how many ATP does it yield?`,
          answer: atp,
          unit: 'ATP',
          solution: `${n} carbons give ${n / 2} acetyl-CoA after ${n / 2 - 1} rounds; each round makes 1 FADH₂ and 1 NADH.
ATP $= ${n / 2} \\times 10 + ${n / 2 - 1} \\times (1.5 + 2.5) - 2 = ${n * 5} + ${4 * (n / 2 - 1)} - 2 = ${atp}$.`,
          hint: 'A chain of $n$ carbons needs $n/2 - 1$ cuts to become $n/2$ acetyl-CoA.',
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'respiratory-quotient',
      make(rng) {
        const fuel = rng.pick([
          { name: 'glucose', x: 6, y: 12, z: 6 },
          { name: 'palmitic acid', x: 16, y: 32, z: 2 },
          { name: 'stearic acid', x: 18, y: 36, z: 2 },
          { name: 'oleic acid', x: 18, y: 34, z: 2 },
          { name: 'glycerol', x: 3, y: 8, z: 3 },
          { name: 'ethanol', x: 2, y: 6, z: 1 },
        ])
        const o2 = (4 * fuel.x + fuel.y - 2 * fuel.z) / 4
        const rq = fuel.x / o2
        return {
          kind: 'numeric',
          prompt: `What is the respiratory quotient (CO₂ produced / O₂ consumed) for complete oxidation of ${fuel.name},
C$_{${fuel.x}}$H$_{${fuel.y}}$O$_{${fuel.z}}$? (O₂ needed $= (4x + y - 2z)/4$.)`,
          answer: rq,
          solution: `O₂ $= (4 \\times ${fuel.x} + ${fuel.y} - 2 \\times ${fuel.z})/4 = ${fmt(o2)}$; CO₂ $= ${fuel.x}$. RQ $= ${fuel.x}/${fmt(o2)} \\approx$ ${num(rq)}.`,
          tolerance: 0.02,
        }
      },
    },
    {
      id: 'storage-mass',
      make(rng) {
        const water = rng.pick([3, 4])
        const fatKg = rng.pick([1, 5, 10])
        const glycogenKg = (fatKg * 37 * (1 + water)) / 17
        return {
          kind: 'numeric',
          prompt: `Fat stores 37 kJ/g; glycogen 17 kJ/g, but it is stored with ${water} g of water per gram. How many kilograms of
hydrated glycogen would hold the same energy as ${fatKg} kg of pure fat?`,
          answer: glycogenKg,
          unit: 'kg',
          solution: `Energy in the fat: $${fatKg} \\times 37 = ${fmt(fatKg * 37)}$ MJ. Hydrated glycogen holds $17/(1 + ${water}) = ${fmt(17 / (1 + water))}$ kJ/g.
Mass $= ${fmt(fatKg * 37)} / ${fmt(17 / (1 + water))} \\approx$ ${num(glycogenKg)} kg.`,
        }
      },
    },
    {
      id: 'urea-atp',
      make(rng) {
        const grams = rng.pick([15, 20, 25, 30, 35])
        const mol = grams / UREA_MOLAR_MASS
        const atp = 3 * mol
        return {
          kind: 'numeric',
          prompt: `Suppose a person excretes ${grams} g of urea (60.06 g/mol) in a day. The urea cycle spends 3 ATP per urea.
How many moles of ATP did making it cost?`,
          answer: atp,
          unit: 'mol ATP',
          solution: `Urea $= ${grams}/60.06 = ${fmt(mol, 4)}$ mol. ATP $= 3 \\times ${fmt(mol, 4)} \\approx$ ${num(atp)} mol, and the urea carries $2 \\times ${fmt(mol, 4)} \\approx ${fmt(2 * mol)}$ mol of nitrogen.`,
        }
      },
    },
    {
      id: 'atp-per-oxygen',
      make(rng) {
        const fuel = rng.pick([
          { name: 'glucose', atp: 32, o2: 6 },
          { name: 'palmitate', atp: 106, o2: 23 },
          { name: 'stearate (C18)', atp: 120, o2: 26 },
        ])
        const ratio = fuel.atp / fuel.o2
        return {
          kind: 'numeric',
          prompt: `Complete oxidation of one ${fuel.name} yields about ${fuel.atp} ATP and consumes ${fuel.o2} O₂. How many ATP are
made per O₂ consumed?`,
          answer: ratio,
          unit: 'ATP per O₂',
          solution: `$${fuel.atp}/${fuel.o2} \\approx$ ${num(ratio)}. Glucose gives about 5.3 per O₂, fats about 4.6: fat wins per gram, sugar per breath.`,
        }
      },
    },
    {
      id: 'beta-order',
      make(rng) {
        const start = rng.int(0, BETA_STEPS.length - 5)
        return {
          kind: 'order',
          prompt: 'Put these steps in the order a long-chain fatty acid meets them on its way to its first acetyl-CoA.',
          items: BETA_STEPS.slice(start, start + 5),
          solution: 'Activation in the cytosol (2 ATP equivalents), the carnitine shuttle (CPT1, translocase, CPT2), then one round of beta-oxidation: FAD oxidation, hydration, NAD⁺ oxidation, thiolysis.',
        }
      },
    },
    {
      id: 'ketones-why',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does the liver make ketone bodies during a prolonged fast?',
          options: [
            'Its oxaloacetate is diverted to making glucose, so acetyl-CoA from fat accumulates and is exported as ketone bodies that the brain and other tissues can burn.',
            'Ketone bodies are a waste product of protein breakdown that the liver must excrete.',
            'The liver burns ketone bodies itself, because they yield more ATP than fatty acids.',
            'Ketone bodies are converted back into glucose by the brain.',
          ],
          correct: 0,
          solution: 'With oxaloacetate low, the Krebs cycle cannot absorb all the acetyl-CoA. The liver lacks thiophorase and cannot use ketones; the brain gets up to two thirds of its energy from them after weeks of fasting. Ketones cannot become glucose.',
        }
      },
    },
    {
      id: 'no-net-glucose',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which of these can an animal NOT use to make net glucose?',
          options: [
            'Acetyl-CoA from an even-chain fatty acid such as palmitate.',
            'The glycerol backbone of a triglyceride.',
            'Lactate exported by a working muscle.',
            'Alanine from protein breakdown.',
          ],
          correct: 0,
          solution: 'Both carbons of acetyl-CoA are released as CO₂ in each turn of the Krebs cycle, leaving no net oxaloacetate. Glycerol, lactate and glucogenic amino acids such as alanine are the main precursors for gluconeogenesis.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Beta oxidation',
      url: 'https://en.wikipedia.org/wiki/Beta_oxidation',
      detail: 'Four steps per round (acyl-CoA dehydrogenase/FAD, enoyl-CoA hydratase, 3-hydroxyacyl-CoA dehydrogenase/NAD⁺, thiolase); activation loses two ATP equivalents; carnitine shuttle with CPT1 and CPT2; matrix; chains over C22 first in peroxisomes; malonyl-CoA inhibits CPT1; palmitate: 7 FADH₂ × 1.5 + 7 NADH × 2.5 + 8 acetyl-CoA × 10 − 2 = 106 ATP; odd chains give propionyl-CoA → succinyl-CoA.',
    },
    {
      title: 'Wikipedia: Food energy',
      url: 'https://en.wikipedia.org/wiki/Food_energy',
      detail: 'Fat 37 kJ/g (9 kcal/g); proteins 17 kJ/g; carbohydrates 17 kJ/g; ethanol 29 kJ/g.',
    },
    {
      title: 'Wikipedia: Glycogen',
      url: 'https://en.wikipedia.org/wiki/Glycogen',
      detail: 'Liver 100-120 g; skeletal muscle of a 70 kg adult ≈ 400 g; stored with three or four parts water per part glycogen.',
    },
    {
      title: 'Wikipedia: Adipose tissue',
      url: 'https://en.wikipedia.org/wiki/Adipose_tissue',
      detail: 'Human fat tissue contains 61-94% lipids.',
    },
    {
      title: 'Wikipedia: Palmitic acid',
      url: 'https://en.wikipedia.org/wiki/Palmitic_acid',
      detail: 'C₁₆H₃₂O₂, 256.430 g/mol.',
    },
    {
      title: 'Wikipedia: Glucose',
      url: 'https://en.wikipedia.org/wiki/Glucose',
      detail: 'C₆H₁₂O₆, 180.156 g/mol.',
    },
    {
      title: 'Wikipedia: Respiratory quotient',
      url: 'https://en.wikipedia.org/wiki/Respiratory_quotient',
      detail: 'RQ = CO₂ eliminated / O₂ consumed; carbohydrate 1.0; fat ≈ 0.7 (tripalmitin 0.7); protein ≈ 0.8; mixed diet ≈ 0.8.',
    },
    {
      title: 'Wikipedia: Ketone bodies',
      url: 'https://en.wikipedia.org/wiki/Ketone_bodies',
      detail: 'Acetoacetate, β-hydroxybutyrate, acetone; made in the liver when oxaloacetate goes to gluconeogenesis; liver lacks thiophorase; blood ≈ 1 mg/dL normally; nutritional ketosis 0.5-5 mM; ketoacidosis 15-25 mM; brain 25% from ketones after 3 days, up to two thirds after ≈ 24 days; glycogen typically depleted within the first 24 h of fasting.',
    },
    {
      title: 'Wikipedia: Gluconeogenesis',
      url: 'https://en.wikipedia.org/wiki/Gluconeogenesis',
      detail: 'Main precursors lactate, glycerol, alanine, glutamine; propionate from odd-chain fatty acids; even-chain fatty acids give only acetyl-CoA, which gives no net glucose because two carbons leave as CO₂.',
    },
    {
      title: 'Wikipedia: Ketogenic amino acid',
      url: 'https://en.wikipedia.org/wiki/Ketogenic_amino_acid',
      detail: 'In humans leucine and lysine are exclusively ketogenic; phenylalanine, isoleucine, threonine, tryptophan and tyrosine are both.',
    },
    {
      title: 'Wikipedia: Urea cycle',
      url: 'https://en.wikipedia.org/wiki/Urea_cycle',
      detail: 'Cost of four high-energy phosphate bonds (3 ATP → 2 ADP + AMP) per urea; CPS1 and OTC in mitochondria, ASS, ASL and ARG1 in the cytosol; fumarate returns to the citric acid cycle; Krebs and Henseleit 1932, five years before the TCA cycle.',
    },
    {
      title: 'Wikipedia: Urea',
      url: 'https://en.wikipedia.org/wiki/Urea',
      detail: 'CO(NH₂)₂, 60.056 g/mol; neutral, highly soluble carrier for nitrogen; fish excrete ammonia, birds uric acid, mammals urea.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the power consumption of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-power-consumption-of-a-cell/',
      detail: 'Adult human heat output ≈ 100 W.',
    },
    { title: 'Berg, Tymoczko, Gatto & Stryer, Biochemistry', detail: 'Ch. 17, The citric acid cycle (glyoxylate cycle); Ch. 22, Fatty acid metabolism; Ch. 23, Protein turnover and amino acid catabolism' },
  ],
}
