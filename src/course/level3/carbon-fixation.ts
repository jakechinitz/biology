import { fmt, num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** RuBisCO subunit masses, Da (Wikipedia, "RuBisCO"): large ≈ 55,000, small ≈ 13,000; one active site per large subunit. */
const MASS_PER_SITE = 55000 + 13000
/** Spinach RuBisCO: kcat ≈ 3 /s; in ambient air carboxylation ≈ 1.2 /s and oxygenation ≈ 0.4 /s per site (Flamholz et al. 2019). */
const SPINACH_KCAT = 3
const SPINACH_RC = 1.2
const SPINACH_RO = 0.4
const SECONDS_PER_YEAR = 365.25 * 86400

export const carbonFixation: Topic = {
  id: 'l3-carbon-fixation',
  level: 3,
  unit: 'light-energy',
  title: 'Fixing carbon: RuBisCO and the Calvin cycle',
  summary:
    'One slow, confusable enzyme turns CO₂ into sugar for the whole biosphere: about 3 reactions per second, one O₂ grabbed by mistake for every three or four CO₂, and so much of it that it is a few percent of all leaf mass.',
  prereqs: ['l3-photosynthesis'],
  minutes: 20,
  why: `The light reactions make ATP and NADPH; this topic spends them. Almost every carbon atom in your body was pulled
out of the air by one enzyme, RuBisCO, in a cycle of reactions worked out with radioactive carbon in 1950. RuBisCO is
slow and it confuses CO₂ with O₂, and the ways plants work around those two flaws explain why maize and sugarcane grow
so fast, why cacti breathe at night, and how much carbon the planet turns over each year.`,
  body: [
    {
      kind: 'text',
      md: `**The Calvin-Benson-Bassham cycle.** Melvin Calvin, Andrew Benson and James Bassham worked it out in 1950 by
following carbon-14 (a radioactive form of carbon, so its path can be traced) from labelled CO₂ through the cell's molecules. It runs in the stroma in three phases:

1. **Carboxylation.** RuBisCO (ribulose-1,5-bisphosphate carboxylase/oxygenase) adds CO₂ to a five-carbon sugar,
   ribulose-1,5-bisphosphate (RuBP). The six-carbon product splits at once into two molecules of
   3-phosphoglycerate, a three-carbon acid.
2. **Reduction.** ATP and NADPH from the light reactions turn each 3-phosphoglycerate into glyceraldehyde-3-phosphate
   (G3P), a three-carbon sugar: the reverse of a stretch of glycolysis.
3. **Regeneration.** Five of every six G3P are reshuffled into three RuBP, which costs more ATP.

The books balance on three turns: $3\\,\\text{CO}_2 + 9\\,\\text{ATP} + 6\\,\\text{NADPH} \\rightarrow 1\\ \\text{G3P}$.
Per CO₂ that is **3 ATP and 2 NADPH**; a glucose takes six turns, 18 ATP and 12 NADPH.`,
    },
    {
      kind: 'text',
      md: `The cycle only runs in the light. Light reduces ferredoxin, which through the protein thioredoxin switches on
several of the cycle's enzymes, and RuBisCO itself needs a CO₂ molecule bound to one of its lysines plus a magnesium ion
before it can work. A cycle that burns ATP and NADPH would otherwise drain the cell at night.`,
    },
    {
      kind: 'text',
      md: `**Flaw one: slowness.** RuBisCO is a big complex of eight large and eight small subunits, about 540,000 Da,
with one **active site** (the pocket where the reaction happens) per large subunit. Spinach RuBisCO turns over about **3 CO₂ per second** per site. Across about
300 organisms, more than 95% of measured rates lie between 1 and 10 per second and none exceeds 15. For comparison, the
median enzyme manages about 10 per second, and the enzymes of central carbon metabolism about 30.

A plant compensates with quantity. RuBisCO makes up **25-60% of the soluble protein** in leaves of C₃ plants such as
wheat, potato and tobacco. In 2019 Bar-On and Milo estimated the world total at **0.7 Gt** (gigatonnes; 1 Gt is 10⁹ tonnes), more than an order of
magnitude above the long-quoted estimate of 0.04 Gt, and about 3% of the dry mass of all leaves. On that count it
outweighs collagen (about 0.05 Gt, livestock included) as the most abundant protein on Earth.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `In the wild RuBisCO is even slower than in the test tube. Dividing global fixation by the number of active
sites gives about **0.03 reactions per second** on land, about 1% of its laboratory maximum, and about 0.6 per second
in the ocean. Night and cool water explain most of the gap in the ocean; on land, after allowing for those, RuBisCO
still works more than ten times below its maximum, for reasons (light, water, nutrients, low CO₂, photorespiration)
not yet pinned down.`,
    },
    {
      kind: 'text',
      md: `**Flaw two: oxygen.** RuBisCO first turns RuBP into a reactive form (an enediolate), and then either CO₂ or
O₂ can add to it, irreversibly. CO₂ gives two useful 3-phosphoglycerates. **O₂** gives one 3-phosphoglycerate and one
2-phosphoglycolate, which is useless to the cycle and must be salvaged by **photorespiration**, a costly pathway that
releases one CO₂ for every two oxygenations.

How often does it go wrong? The enzyme's preference is its **specificity** $S_{C/O}$, about **80-120** for C₃ plants:
at equal concentrations it picks CO₂ that many times more often. The ratio of the two reactions is

$$\\frac{v_c}{v_o} = S_{C/O}\\,\\frac{[\\text{CO}_2]}{[\\text{O}_2]}.$$

Water in contact with air holds about **10 µM CO₂** but **100-300 µM O₂**: air has about 500 times more O₂ than CO₂,
and O₂ is about 26 times less soluble (Henry's-law constants at 25 °C: 1.3 × 10⁻³ against 3.4 × 10⁻² M per atm), so
dissolved O₂ outnumbers CO₂ about twentyfold. With $S = 100$, 10 µM CO₂ and 250 µM O₂, $v_c/v_o = 4$: **one reaction in five
is a mistake**. For spinach RuBisCO in ambient air the rates are about 1.2 carboxylations and 0.4 oxygenations per
second per site, so the net fixation is $1.2 - 0.4/2 = 1.0$ per second, a third of its maximum.`,
    },
    {
      kind: 'text',
      md: `Heat makes it worse: CO₂'s solubility falls faster with temperature than O₂'s, so hot leaves oxygenate more.
In C₃ plants photorespiration can consume **20-50%** of photosynthetic energy. Engineered shortcuts for
photorespiration gave tobacco plants up to 40% more biomass.`,
    },
    {
      kind: 'text',
      md: `**Why hasn't evolution fixed it?** RuBisCO arose about **4 billion years ago**, when there was almost no O₂ in
the air; oxygen only accumulated after cyanobacteria filled the atmosphere from about 2.4 billion years ago. So it
evolved in a world where confusing the two gases cost almost nothing. But billions of years of oxygen have not fixed it
either. Across hundreds of species, the top rate varies by only about 50% and the specificity by about 30% among the
main form of the enzyme, and enzymes that capture CO₂ more efficiently capture O₂ more efficiently too. Flamholz and
colleagues read this as a physical limit: CO₂ and
O₂ are small, similar, featureless molecules, and telling them apart at the moment of capture may be close to as good
as chemistry allows. That interpretation is still debated, and enzyme engineers keep testing it.`,
    },
    {
      kind: 'text',
      md: `**Workarounds: concentrate the CO₂.** If you cannot improve the enzyme, change its surroundings. Leaves take in CO₂
through **stomata**, pores in the leaf surface that also let water vapour out, so every gain in CO₂ costs water.

| Strategy | How | Cost and benefit | Examples |
|---|---|---|---|
| **C₃** | RuBisCO takes CO₂ straight from the air spaces of the leaf | Cheapest (3 ATP per CO₂); most photorespiration | Wheat, potato, tobacco; over 90% of plant species |
| **C₄** | The enzyme PEP carboxylase fixes CO₂ into a four-carbon acid in outer cells; the acid is pumped into inner *bundle-sheath* cells and releases CO₂ around RuBisCO | About 2 extra ATP per CO₂; little photorespiration; less water lost | Maize, sugarcane, sorghum |
| **CAM** | Stomata open at night; CO₂ stored as malic acid in the vacuole; released inside the closed leaf by day | Separation in time; saves water | Cacti, agaves, many bromeliads |
| **Cyanobacteria** | Bicarbonate pumped in; RuBisCO packed into protein shells (*carboxysomes*) with carbonic anhydrase, which makes CO₂ inside | Pump costs energy | Ocean phytoplankton |

C₄ plants are only about 3% of species (about 8,100) but account for about **23% of carbon fixation on land**. The trick
evolved independently at least **62 times** in 19 families, starting about 35 million years ago. A C₃ grass loses about
833 water molecules per CO₂ fixed, a C₄ grass about 277. CAM occurs in about 16,000 species in some 40 families,
including over 99% of the 1,700 cactus species.`,
    },
    {
      kind: 'text',
      md: `The C₄ advantage depends on the air. The calculated maximum solar-to-biomass efficiency is 6% for C₄ against
4.6% for C₃ at 380 ppm CO₂, but the advantage disappears as CO₂ approaches 700 ppm, when RuBisCO in an ordinary leaf
stops making so many mistakes.`,
    },
    {
      kind: 'text',
      md: `**The planetary ledger.** Photosynthesis fixes about **100-115 Gt of carbon a year** into biomass, roughly half
on land and half in the ocean, where microscopic phytoplankton fix about 50 Gt (of order $10^{39}$ CO₂ molecules). Most
of the ocean's share is soon returned to the air by grazers, viruses and respiration. Gross fixation on land, before the
plants' own respiration, is about 120 Gt C a year. Each carbon costs about 10 photons, so a 1 µm³ cyanobacterium, with
about $10^{10}$ carbon atoms, is built from about $10^{11}$ absorbed photons.`,
    },
  ],
  worked: {
    problem: `Estimate how much RuBisCO a leaf needs. Full sun delivers about 2000 µmol of usable photons per m² per
second; leaves can use about 30% of that before saturating; fixing one carbon takes about 10 photons. In ambient air a
RuBisCO site carboxylates about 1.2 times per second, and each site carries about 68 kDa of protein (one large and one
small subunit). How many grams of RuBisCO per m² of leaf?`,
    steps: [
      'Photons used: $2000 \\times 0.3 = 600$ µmol per m² per s.',
      'Carbon fixed: $600 / 10 = 60$ µmol C per m² per s.',
      `Active sites needed: $60 / 1.2 = 50$ µmol per m².`,
      `Mass: $50 \\times 10^{-6}\\ \\text{mol} \\times 68{,}000$ g/mol $= ${fmt(50e-6 * MASS_PER_SITE)}$ g per m².`,
    ],
    answer: `About 3 g of RuBisCO per square metre of leaf. Cell Biology by the Numbers makes the same estimate and
concludes that about a third of a leaf's soluble protein must be RuBisCO, in line with the measured 25-60%: the
enzyme's slowness is paid for in protein, and so in nitrogen.`,
  },
  problems: [
    {
      id: 'rubisco-per-leaf',
      make(rng) {
        const flux = rng.pick([1000, 1500, 2000])
        const used = rng.pick([0.2, 0.3, 0.4])
        const photons = rng.pick([8, 10])
        const rate = rng.pick([1, 1.2, 2])
        const grams = ((flux * used) / photons / rate) * 1e-6 * MASS_PER_SITE
        return {
          kind: 'numeric',
          prompt: `Usable light arrives at ${flux} µmol photons per m² per s and a leaf uses ${used * 100}% of it. Fixing one CO₂
takes ${photons} photons. Each RuBisCO active site fixes ${rate} CO₂ per second and weighs 68 kDa (68,000 g/mol). How many
grams of RuBisCO per m² of leaf are needed?`,
          answer: grams,
          unit: 'g/m²',
          solution: `Carbon fixed: ${flux} × ${used} / ${photons} = ${fmt((flux * used) / photons)} µmol per m² per s. Sites: ÷ ${rate} = ${fmt((flux * used) / photons / rate)} µmol per m². Mass: × 68,000 g/mol × 10⁻⁶ = ${num(grams)} g/m².`,
        }
      },
    },
    {
      id: 'oxygenation-fraction',
      make(rng) {
        const S = rng.pick([80, 90, 100, 110])
        const co2 = rng.pick([5, 8, 10, 12])
        const o2 = rng.pick([200, 250, 300])
        const ratio = (S * co2) / o2
        const pct = 100 / (1 + ratio)
        return {
          kind: 'numeric',
          prompt: `A RuBisCO with specificity $S_{C/O} = ${S}$ works where CO₂ is ${co2} µM and O₂ is ${o2} µM. Using
$v_c/v_o = S\\,[\\text{CO}_2]/[\\text{O}_2]$, what percentage of its reactions are oxygenations?`,
          answer: pct,
          unit: '%',
          solution: `$v_c/v_o = ${S} \\times ${co2}/${o2} = ${fmt(ratio)}$. Fraction oxygenation $= 1/(1 + ${fmt(ratio)}) =$ ${num(pct)}%.`,
          hint: 'If there are r carboxylations per oxygenation, oxygenations are 1 out of every r + 1 reactions.',
        }
      },
    },
    {
      id: 'net-fixation',
      make(rng) {
        const rc = rng.pick([0.7, SPINACH_RC, 2, 8.9])
        const ro = rng.pick([0.14, 0.3, SPINACH_RO, 0.6])
        const net = rc - ro / 2
        return {
          kind: 'numeric',
          prompt: `A RuBisCO site carboxylates ${rc} times and oxygenates ${ro} times per second. Photorespiration releases
one CO₂ for every two oxygenations. What is the net CO₂ fixation per site per second?`,
          answer: net,
          unit: 'per s',
          solution: `Net $= ${rc} - ${ro}/2 =$ ${num(net)} CO₂ per second.${rc === 8.9 && ro === 0.14 ? ' (These are the numbers for a cyanobacterial enzyme with CO₂ enriched 30-fold, as in a carboxysome.)' : rc === SPINACH_RC && ro === SPINACH_RO ? ' (These are the numbers for spinach RuBisCO in ambient air.)' : ''}`,
        }
      },
    },
    {
      id: 'calvin-budget',
      make(rng) {
        const product = rng.pick([
          { name: 'one glucose (6 carbons)', c: 6 },
          { name: 'one sucrose (12 carbons)', c: 12 },
          { name: 'one G3P (3 carbons)', c: 3 },
        ])
        const path = rng.pick(['C3', 'C4'] as const)
        const atpPerC = path === 'C3' ? 3 : 5
        const atp = product.c * atpPerC
        return {
          kind: 'numeric',
          prompt: `The Calvin cycle uses 3 ATP and 2 NADPH per CO₂; the C₄ pump adds about 2 more ATP per CO₂. How many ATP does a
${path === 'C3' ? 'C₃' : 'C₄'} plant spend to make ${product.name}?`,
          answer: atp,
          unit: 'ATP',
          solution: `${product.c} CO₂ × ${atpPerC} ATP = ${atp} ATP${path === 'C4' ? ' (3 for the Calvin cycle plus 2 for the pump, per carbon)' : ''}, plus ${2 * product.c} NADPH.`,
        }
      },
    },
    {
      id: 'wild-rate',
      make(rng) {
        const gpp = rng.pick([100, 120])
        const massGt = rng.pick([0.5, 0.7, 1])
        const molC = (gpp * 1e15) / 12 / SECONDS_PER_YEAR
        const sites = (massGt * 1e15) / MASS_PER_SITE
        const rate = molC / sites
        return {
          kind: 'numeric',
          prompt: `Land plants fix about ${gpp} Gt of carbon a year (1 Gt = 10¹⁵ g; carbon is 12 g/mol). If there are ${massGt} Gt of
RuBisCO on land, at 68,000 g per active site, what is the average rate per site, in reactions per second?`,
          answer: rate,
          unit: 'per s',
          solution: `Carbon: ${gpp} × 10¹⁵ / 12 / (3.16 × 10⁷ s) = ${num(molC)} mol/s. Sites: ${massGt} × 10¹⁵ / 68,000 = ${num(sites)} mol. Rate: ${num(rate)} per s, roughly 1% of the laboratory maximum of about ${SPINACH_KCAT} per s.`,
        }
      },
    },
    {
      id: 'ocean-molecules',
      make(rng) {
        const gt = rng.pick([45, 50, 55])
        const molecules = ((gt * 1e15) / 12) * AVOGADRO
        return {
          kind: 'numeric',
          prompt: `Ocean phytoplankton fix about ${gt} Gt of carbon a year. How many CO₂ molecules is that? (1 Gt = 10¹⁵ g; 12 g/mol.)`,
          answer: molecules,
          unit: 'molecules',
          solution: `${gt} × 10¹⁵ g / 12 g/mol = ${num((gt * 1e15) / 12)} mol, × $6.02 \\times 10^{23}$ = ${num(molecules)} molecules.`,
        }
      },
    },
    {
      id: 'calvin-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the fate of a carbon atom from the air in order, for a C₃ plant.',
          items: [
            'CO₂ diffuses into the leaf through a stoma',
            'RuBisCO adds it to ribulose-1,5-bisphosphate',
            'The product splits into two 3-phosphoglycerates',
            'ATP and NADPH reduce 3-phosphoglycerate to G3P',
            'G3P leaves the cycle to make sucrose or starch',
          ],
          solution: 'Entry, carboxylation, splitting, reduction (spending the light reactions\' ATP and NADPH), then export; five of every six G3P stay behind to regenerate RuBP.',
        }
      },
    },
    {
      id: 'why-c4',
      make(rng) {
        const q = rng.pick([
          {
            prompt: 'Why do C₄ plants such as maize outgrow C₃ plants in hot, bright places, despite spending more ATP per CO₂?',
            options: [
              'They pump CO₂ to RuBisCO, so it rarely oxygenates; heat lowers CO₂ solubility more than O₂, which hurts C₃ plants most.',
              'Their RuBisCO has evolved a much higher turnover rate, about 100 per second.',
              'They do not need RuBisCO at all; PEP carboxylase makes sugar directly.',
              'They photosynthesise at night, when it is cooler, and store the energy for the day.',
            ],
            solution: 'PEP carboxylase does the first capture in the outer cells, and the bundle-sheath cells concentrate CO₂ around an ordinary RuBisCO, kept away from the oxygen made by the light reactions. The extra 2 ATP per CO₂ costs less than the photorespiration it avoids when leaves are hot.',
          },
          {
            prompt: 'RuBisCO is a few percent of all leaf mass on Earth. What is the main reason?',
            options: [
              'It is slow (a few reactions per second at best) and loses time to oxygenation, so leaves need a lot of it to keep up with the light reactions.',
              'It doubles as a storage protein and is rarely used for catalysis.',
              'It is unstable and breaks down within minutes, so leaves keep a large reserve.',
              'Each molecule can be used only once, so a new one is needed per CO₂.',
            ],
            solution: 'At a few CO₂ per second per site, and much less in real leaves, matching the flux from the light reactions takes grams of RuBisCO per square metre.',
          },
        ])
        return { kind: 'choice', prompt: q.prompt, options: q.options, correct: 0, solution: q.solution }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Calvin cycle"',
      url: 'https://en.wikipedia.org/wiki/Calvin_cycle',
      detail: '3 CO₂ + 6 NADPH + 9 ATP → G3P; three phases; five of six G3P regenerate RuBP; thioredoxin/ferredoxin light activation; carbamylated lysine and Mg²⁺; discovered in 1950 by Calvin, Bassham and Benson using carbon-14.',
    },
    {
      title: 'Wikipedia, "RuBisCO"',
      url: 'https://en.wikipedia.org/wiki/RuBisCO',
      detail: 'Large chain ≈ 55,000 Da, small ≈ 13,000 Da, L₈S₈ ≈ 540,000 Da; 3-10 CO₂ per second; ≈ 50% of soluble leaf protein in C₃ plants; emerged ≈ 4 billion years ago, before oxygen.',
    },
    {
      title: 'Flamholz et al. (2019), "Revisiting trade-offs between Rubisco kinetic parameters", Biochemistry 58:3365',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6686151',
      detail: 'Data from ≈ 300 organisms; > 95% of kcat,C between 1 and 10 s⁻¹, none above 15; kcat varies ≈ 50%, S_C/O ≈ 30% among Form I; C₃ plants S_C/O ≈ 80-120; spinach kcat ≈ 3 s⁻¹, K_C ≈ 12 µM, ambient R_C ≈ 1.2 s⁻¹, R_O ≈ 0.4 s⁻¹, net f = R_C − R_O/2 ≈ 1 s⁻¹; cyanobacterial enzyme at 30× CO₂: R_C 8.9, R_O 0.14 s⁻¹.',
    },
    {
      title: 'Bar-On & Milo (2019), "The global mass and average rate of rubisco", PNAS 116:4738',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6410859',
      detail: 'Global RuBisCO ≈ 0.7 Gt (Ellis earlier ≈ 0.04 Gt); ≈ 3% of leaf mass; collagen ≈ 0.05 Gt; effective rate ≈ 0.03 s⁻¹ on land, ≈ 0.6 s⁻¹ in the ocean; day/night and temperature explain most of the marine gap, while on land rubisco is still more than an order of magnitude below kcat; active site ≈ 70 kDa (one large and one small subunit); terrestrial GPP ≈ 120 Gt C per year.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the most abundant proteins in a cell?"',
      url: 'https://book.bionumbers.org/what-are-the-most-abundant-proteins-in-a-cell/',
      detail: 'Usable photon flux ≈ 2000 µE per m² per s in full sun, ≈ 30% used before saturation; ≈ 10 photons per carbon; RuBisCO 1-3 per second per site; ≈ 3 g per m² of leaf; 25-60% of soluble leaf protein in C₃ plants (BNID 101762).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many reactions do enzymes carry out each second?"',
      url: 'https://book.bionumbers.org/how-many-reactions-do-enzymes-carry-out-each-second/',
      detail: 'Median kcat ≈ 10 s⁻¹; central carbon metabolism median ≈ 30 s⁻¹.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are environmental O₂ and CO₂ concentrations?"',
      url: 'https://book.bionumbers.org/what-are-environmental-o2-and-co2-concentrations/',
      detail: 'Dissolved CO₂ ≈ 10 µM (BNID 108697); O₂ ≈ 100-300 µM (BNID 109182); O₂ 500× more abundant in air; CO₂ solubility falls faster with temperature. (Its "≈ 50× less soluble" disagrees with Henry\'s law, ≈ 26×; see next source.)',
    },
    {
      title: 'Wikipedia, "Henry\'s law" (table of solubility constants)',
      url: 'https://en.wikipedia.org/wiki/Henry%27s_law',
      detail: 'Hcp at 298.15 K: O₂ 1.3 × 10⁻³ M/atm; CO₂ 3.4 × 10⁻² M/atm (ratio ≈ 26).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many photons does it take to make a cyanobacterium?"',
      url: 'https://book.bionumbers.org/how-many-photons-does-it-take-to-make-a-cyanobacterium/',
      detail: 'Ocean fixation ≈ 50 Gt C per year (BNID 102936), ≈ 10³⁹ CO₂, about half of global primary production, mostly returned quickly; ≈ 10 photons per carbon; ≈ 10¹⁰ carbons per 1 µm³ cell so ≈ 10¹¹ photons; carboxysomes.',
    },
    {
      title: 'Wikipedia, "Photosynthesis"',
      url: 'https://en.wikipedia.org/wiki/Photosynthesis',
      detail: 'About 100-115 billion tons of carbon converted into biomass per year; over 90% of plants C₃, 3% C₄; carbonic anhydrase and bicarbonate pumping in cyanobacteria.',
    },
    {
      title: 'Wikipedia, "Photosynthetic efficiency"',
      url: 'https://en.wikipedia.org/wiki/Photosynthetic_efficiency',
      detail: 'C₃ 18 ATP + 12 NADPH per glucose; C₄ 30 ATP; maize, sugarcane, sorghum C₄; photorespiration 20-50% of photosynthetic energy in C₃; engineered tobacco up to 40% more biomass.',
    },
    {
      title: 'Wikipedia, "C4 carbon fixation"',
      url: 'https://en.wikipedia.org/wiki/C4_carbon_fixation',
      detail: '≈ 8,100 species (≈ 3%); ≈ 23% of terrestrial carbon fixation; ≥ 62 independent origins in 19 families; ≈ 2 extra ATP; ≈ 35 million years ago; 833 vs 277 water molecules per CO₂.',
    },
    {
      title: 'Wikipedia, "Crassulacean acid metabolism"',
      url: 'https://en.wikipedia.org/wiki/Crassulacean_acid_metabolism',
      detail: '≈ 16,000 species, > 300 genera, ≈ 40 families; > 99% of 1,700 Cactaceae; stomata open at night; malic acid stored in vacuoles.',
    },
    {
      title: 'Zhu, Long & Ort (2008), Curr. Opin. Biotechnol. 19:153',
      url: 'https://doi.org/10.1016/j.copbio.2008.02.004',
      detail: 'Maximum solar-to-biomass 4.6% (C₃) and 6% (C₄) at 380 ppm; the C₄ advantage disappears near 700 ppm.',
    },
    {
      title: 'Wikipedia, "Great Oxidation Event"',
      url: 'https://en.wikipedia.org/wiki/Great_Oxidation_Event',
      detail: 'Began ≈ 2.46-2.43 billion years ago, caused by cyanobacteria.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell, 6th ed.', detail: 'Ch. 14, Energy conversion: mitochondria and chloroplasts (carbon fixation)' },
  ],
}
