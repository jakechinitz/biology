import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Per glucose (the Watch animation's accounting, src/watch/glucose/model.ts). */
const NADH = 10
const FADH2 = 2
const DIRECT_ATP = 4 // 2 net from glycolysis + 2 from the Krebs cycle (as GTP or ATP)
const H_NADH = 10
const H_FADH2 = 6
const PROTONS = NADH * H_NADH + FADH2 * H_FADH2 // 112
/** Mammalian c8 ring: 8/3 at the synthase + 1 for phosphate and ATP/ADP transport (Watt et al. 2010). */
const H_PER_ATP_C8 = 8 / 3 + 1
/** Free energy of complete glucose oxidation, kJ/mol (Wikipedia, "Cellular respiration"). */
const GLUCOSE_DG = 2880

/** ATP per glucose for a given cost per ATP and shuttle. Glycerol-phosphate shuttle: the 2 cytosolic NADH enter at ubiquinone (6 H⁺ each). */
function yieldPerGlucose(hPerAtp: number, shuttle: 'malate' | 'glycerol'): number {
  const h = shuttle === 'malate' ? PROTONS : PROTONS - 2 * (H_NADH - H_FADH2)
  return h / hPerAtp + DIRECT_ATP
}

export const atpYield: Topic = {
  id: 'l3-yield',
  level: 3,
  unit: 'chemiosmosis',
  title: 'Counting the ATP: about 32 per glucose',
  summary: '112 protons at about 4 per ATP gives 28 ATP from the synthase plus 4 made directly: about 32 per glucose, honestly 30-34, not the 36-38 of older books.',
  prereqs: ['l3-atp-synthase', 'l3-krebs'],
  minutes: 20,
  why: `"How much ATP from one glucose?" sounds like a fact to memorise, but it is a calculation with every step
visible: electrons, protons, rotor size, transport. Doing it yourself shows why the answer is not a whole number, why
the old textbook figure of 36-38 was too high, and how much of food's energy a cell actually captures.`,
  body: [
    {
      kind: 'text',
      md: `**Step 1: the inventory.** From the previous topics, one glucose oxidised completely gives:

| Stage | ATP made directly | NADH | FADH₂ |
|---|---|---|---|
| Glycolysis (cytosol) | 2 (net) | 2 | 0 |
| Pyruvate → acetyl-CoA | 0 | 2 | 0 |
| Krebs cycle, two turns | 2 (as GTP or ATP) | 6 | 2 |
| **Total** | **4** | **10** | **2** |

**Step 2: protons.** Each NADH drives 10 protons out, each FADH₂ (which never leaves complex II) 6:

$$10 \\times 10 + 2 \\times 6 = 112\\ \\text{protons}.$$`,
    },
    {
      kind: 'text',
      md: `**Step 3: protons per ATP.** The mammalian c-ring has 8 subunits, so the synthase uses $8/3 \\approx 2.67$
protons per ATP. But the ATP is made in the matrix and used outside, so two carriers in the inner membrane must also be
paid:

- The **ADP/ATP translocase** swaps ATP⁴⁻ out for ADP³⁻ in. Each swap moves one net negative charge out of the
  negative matrix, so the membrane potential drives it; it spends the gradient exactly as one proton's charge flowing
  in would.
- The **phosphate carrier** brings phosphate in together with a proton (or in exchange for hydroxide, which is
  equivalent).

Together about one more proton per ATP: $2.67 + 1 \\approx 3.7$, which rounds to **about 4**.`,
    },
    {
      kind: 'text',
      md: `**Step 4: add it up.**

$$\\frac{112}{4} + 4 = 28 + 4 = 32\\ \\text{ATP}.$$

That is the figure the glucose animation in the **Watch** tab uses: only 4 ATP come straight from glycolysis and the
Krebs cycle; **28 come from the proton gradient**. Without oxygen, the cell keeps only the 2 from glycolysis.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**About 32 ATP per glucose; honestly 30-34.** Using 3.7 protons per ATP instead of 4 gives
$112/3.67 + 4 \\approx 34.5$, an absolute ceiling. If the two cytosolic NADH enter through the glycerol-phosphate shuttle (below) they are worth
6 protons each instead of 10, giving $104/4 + 4 = 30$.`,
    },
    {
      kind: 'text',
      md: `**The shuttles.** The 2 NADH made in glycolysis are in the cytosol, and the inner membrane has no NADH
transporter. Their electrons are ferried in by one of two routes:

| Shuttle | Where the electrons enter | Protons per cytosolic NADH |
|---|---|---|
| Malate-aspartate | Matrix NADH → complex I | 10 |
| Glycerol-phosphate | Directly to ubiquinone, like FADH₂ | 6 |

The second route bypasses complex I and forfeits its four protons per NADH. Which shuttle a cell uses moves the yield
by 2 ATP.`,
    },
    {
      kind: 'text',
      md: `**P/O ratios.** Biochemists measure efficiency as the **P/O ratio**: ATP made per pair of electrons that reach
oxygen (per oxygen atom reduced). From the counts above:

$$\\text{NADH:}\\ \\frac{10}{4} = 2.5, \\qquad \\text{succinate (FADH}_2\\text{):}\\ \\frac{6}{4} = 1.5.$$

With the exact 3.7 protons per ATP these become 2.7 and 1.6; measured values are close to 2.5 and 1.5.

**Why older books say 36 or 38.** Before the proton counts and the size of the c-ring were known, P/O ratios were
taken to be whole numbers, 3 for NADH and 2 for FADH₂: $10 \\times 3 + 2 \\times 2 + 4 = 38$ (or 36 with the
glycerol-phosphate shuttle). Nothing in the mechanism requires whole numbers. The rotor turns 8 notches per 3 ATP, and
the ratio comes out fractional.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `32 assumes a **sealed membrane**, so it is not what a cell actually gets. The inner membrane leaks: in cells only about 70-90% of
respiration is coupled to ATP synthesis, and proton leak takes roughly a fifth of a resting rat's oxygen use. Some NADH
is also spent on other jobs. A living cell's real yield per glucose is somewhat lower, and it varies with tissue and
state.`,
    },
    {
      kind: 'text',
      md: `**How efficient is it?** Burning one mole of glucose completely releases about 2880 kJ of free energy. What is
32 ATP worth? That depends on conditions:

| ATP valued at | 32 ATP store | Efficiency |
|---|---|---|
| Standard conditions, about 30 kJ/mol | about 960 kJ | about 33% |
| Cellular conditions, about 50-55 kJ/mol | about 1600-1760 kJ | about 56-61% |

Inside a cell ATP is held far from equilibrium, so each one is worth more than the standard value, and the cellular
figure is the better measure of what is captured. Either way the rest leaves as heat, which is part of why you are
warm. Glycolysis alone, 2 ATP, captures only about a sixteenth as much.`,
    },
    {
      kind: 'text',
      md: `A human exchanges roughly their own body mass of ATP each day, almost all of it made this way, and the ADP/ATP
translocase that exports it is the most abundant protein in the inner membrane. The next topic asks what sets the rate.`,
    },
    { kind: 'media', id: 'hhmi-atp-synthesis' },
  ],
  worked: {
    problem: `Count the ATP from one glucose in a mammalian cell using the exact rotor size: 8 c subunits, 3 ATP per turn,
plus 1 proton per ATP for transport. Assume the malate-aspartate shuttle. Then find the P/O ratio for NADH.`,
    steps: [
      'Protons: $10 \\times 10 + 2 \\times 6 = 112$.',
      `Protons per ATP: $8/3 + 1 = ${fmt(H_PER_ATP_C8)}$.`,
      `ATP from the synthase: $112 / ${fmt(H_PER_ATP_C8)} \\approx ${fmt(PROTONS / H_PER_ATP_C8)}$.`,
      `Add the 4 made directly: $${fmt(PROTONS / H_PER_ATP_C8)} + 4 \\approx ${fmt(yieldPerGlucose(H_PER_ATP_C8, 'malate'))}$.`,
      `P/O for NADH: $10 / ${fmt(H_PER_ATP_C8)} \\approx ${fmt(10 / H_PER_ATP_C8, 2)}$.`,
    ],
    answer: `About 34.5 ATP per glucose as an upper bound with these assumptions (32 with the rounder 4 protons per ATP), and a
P/O ratio of about 2.7 for NADH. Leaks and other uses of NADH bring the real figure down.`,
  },
  problems: [
    {
      id: 'total-yield',
      make(rng) {
        const h = rng.pick([3.67, 4, 4.33])
        const y = yieldPerGlucose(h, 'malate')
        return {
          kind: 'numeric',
          prompt: `One glucose gives 10 NADH (10 H⁺ each), 2 FADH₂ (6 H⁺ each) and 4 ATP made directly. If each ATP from the
synthase costs ${h} protons in all, how many ATP per glucose? (Do not round to a whole number.)`,
          answer: y,
          unit: 'ATP',
          solution: `Protons: $10 \\times 10 + 2 \\times 6 = 112$. $112 / ${h} = ${fmt(PROTONS / h)}$, plus 4 $\\approx$ ${num(y)} ATP.`,
        }
      },
    },
    {
      id: 'po-ratio',
      make(rng) {
        const donor = rng.pick([
          { name: 'NADH', H: H_NADH },
          { name: 'succinate', H: H_FADH2 },
        ])
        const h = rng.pick([3.67, 4, 4.33])
        const po = donor.H / h
        return {
          kind: 'numeric',
          prompt: `Electrons from ${donor.name} move ${donor.H} protons out per pair. If ATP costs ${h} protons, what is the P/O
ratio (ATP per pair of electrons reaching oxygen)?`,
          answer: po,
          unit: 'ATP/O',
          solution: `$${donor.H} / ${h} \\approx$ ${num(po)}.`,
        }
      },
    },
    {
      id: 'glycerol-shuttle',
      make(rng) {
        const h = rng.pick([3.67, 4])
        const y = yieldPerGlucose(h, 'glycerol')
        return {
          kind: 'numeric',
          prompt: `In a cell using the glycerol-phosphate shuttle, the 2 NADH from glycolysis hand their electrons straight to
ubiquinone, so each is worth 6 protons instead of 10. The other 8 NADH give 10 protons each, the 2 FADH₂ give 6 each, and
4 ATP are made directly. At ${h} protons per ATP, how many ATP per glucose?`,
          answer: y,
          unit: 'ATP',
          solution: `Protons: $8 \\times 10 + 2 \\times 6 + 2 \\times 6 = 104$. $104 / ${h} = ${fmt(104 / h)}$, plus 4 $\\approx$ ${num(y)}.`,
        }
      },
    },
    {
      id: 'old-textbook',
      make(rng) {
        const shuttle = rng.pick(['malate', 'glycerol'] as const)
        const nadhAt3 = shuttle === 'malate' ? 10 : 8
        const at2 = shuttle === 'malate' ? 2 : 4
        const y = nadhAt3 * 3 + at2 * 2 + DIRECT_ATP
        return {
          kind: 'numeric',
          prompt: `Older textbooks assumed whole-number P/O ratios: 3 ATP per NADH entering at complex I and 2 per FADH₂ (or
cytosolic NADH entering at ubiquinone). With the ${shuttle === 'malate' ? 'malate-aspartate shuttle (all 10 NADH at complex I)' : 'glycerol-phosphate shuttle (8 NADH at complex I; the 2 cytosolic NADH enter at ubiquinone)'},
2 FADH₂ and 4 ATP made directly, what total did they get?`,
          answer: y,
          unit: 'ATP',
          solution: `$${nadhAt3} \\times 3 + ${at2} \\times 2 + 4 = ${y}$. Modern counts with 2.5 and 1.5 give ${fmt(nadhAt3 * 2.5 + at2 * 1.5 + 4)}.`,
          // A whole number: 36 and 38 differ by only 5.3%, so the default tolerance barely separates them.
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'efficiency',
      make(rng) {
        const atp = rng.pick([30, 32, 34])
        const G = rng.pick([30, 45, 50, 55])
        const eff = (100 * atp * G) / GLUCOSE_DG
        return {
          kind: 'numeric',
          prompt: `Oxidising a mole of glucose releases ${GLUCOSE_DG} kJ. If a cell makes ${atp} ATP per glucose and each ATP is
worth ${G} kJ/mol under its conditions, what percentage of the energy is captured?`,
          answer: eff,
          unit: '%',
          solution: `$${atp} \\times ${G} = ${atp * G}$ kJ; $${atp * G} / ${GLUCOSE_DG} \\approx$ ${num(eff)}%.`,
        }
      },
    },
    {
      id: 'leak',
      make(rng) {
        const coupling = rng.pick([70, 80, 90])
        const h = 4
        const y = (PROTONS * coupling) / 100 / h + DIRECT_ATP
        return {
          kind: 'numeric',
          prompt: `Suppose only ${coupling}% of the 112 protons pumped per glucose return through ATP synthase; the rest leak
back. At 4 protons per ATP, plus the 4 ATP made directly, how many ATP does the cell get per glucose?`,
          answer: y,
          unit: 'ATP',
          solution: `$112 \\times ${coupling / 100} = ${fmt((PROTONS * coupling) / 100)}$ protons used; $/4 = ${fmt((PROTONS * coupling) / 100 / 4)}$; plus 4 $\\approx$ ${num(y)} ATP. The leak costs only the synthase's share: the 4 ATP made directly are untouched.`,
          // 1%: at 80-90% coupling, wrongly applying the leak to all 32 ATP is only 1.4-3% off.
          tolerance: 0.01,
        }
      },
    },
    {
      id: 'rotor-yield',
      make(rng) {
        const c = rng.pick([8, 10, 12])
        const h = c / 3 + 1
        const y = PROTONS / h + DIRECT_ATP
        return {
          kind: 'numeric',
          prompt: `Imagine a mitochondrion whose ATP synthase has a c-ring of ${c} subunits (3 ATP per turn) and which pays 1
extra proton per ATP for transport. With 112 protons and 4 ATP made directly per glucose, what is the yield?`,
          answer: y,
          unit: 'ATP',
          solution: `Protons per ATP: $${c}/3 + 1 = ${fmt(h)}$. $112 / ${fmt(h)} = ${fmt(PROTONS / h)}$, plus 4 $\\approx$ ${num(y)}. A bigger rotor costs more protons per ATP.`,
        }
      },
    },
    {
      id: 'why-fractional',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is the modern ATP yield per glucose not a whole number, unlike the old 36-38?',
          options: [
            'Proton pumping and the 8-subunit rotor fix the cost per ATP at about 3.7 protons, so the ratio is fractional.',
            'Some ATP molecules are only partly made, leaving fractions of a phosphate bond.',
            'Glucose is not always fully oxidised, so some carbons give half an ATP.',
            'The modern figure is an average over cell types, while 38 is exact for each cell.',
          ],
          correct: 0,
          solution: 'Nothing couples electrons directly to ATP. Protons link them: 10 per NADH out, about 3.7 per ATP back, so 10/3.7 ≈ 2.7 ATP per NADH. Whole numbers were an assumption.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Watt, Montgomery, Runswick, Leslie & Walker (2010), "Bioenergetic cost of making an adenosine triphosphate molecule in animal mitochondria", PNAS 107',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2947889',
      detail: 'c8 ring: 2.7 H⁺ per ATP at the synthase, 3.7 including transport; 10 and 6 H⁺ per pair of electrons from NADH and succinate; P/O = 10/3.7 = 2.7 and 6/3.7 = 1.6, close to experimental 2.5 and 1.5.',
    },
    {
      title: 'Wikipedia, "Cellular respiration"',
      url: 'https://en.wikipedia.org/wiki/Cellular_respiration',
      detail: 'Older figure 36-38 ATP per glucose versus modern ≈ 30-32; yield table with 2.5 ATP per NADH and 1.5 per FADH₂; cytosolic NADH worth 1.5 with the glycerol-phosphate shuttle, 2.5 with malate-aspartate; ΔG = −2880 kJ per mol of glucose.',
    },
    {
      title: 'Wikipedia, "Oxidative phosphorylation"',
      url: 'https://en.wikipedia.org/wiki/Oxidative_phosphorylation',
      detail: 'Between 30 and 32 ATP from the 10 NADH and 2 succinate of one glucose; estimates of 3-4 protons per ATP.',
    },
    {
      title: 'Wikipedia, "ADP/ATP translocase"',
      url: 'https://en.wikipedia.org/wiki/ADP/ATP_translocase',
      detail: 'Exchanges ATP⁴⁻ (matrix) for ADP³⁻ (cytoplasm) 1:1, direction set by the membrane potential; most abundant inner-membrane protein (> 10% of its protein); a human exchanges about their own mass of ATP daily.',
    },
    {
      title: 'Wikipedia, "SLC25A3" (mitochondrial phosphate carrier)',
      url: 'https://en.wikipedia.org/wiki/SLC25A3',
      detail: 'Imports phosphate into the matrix by proton cotransport or in exchange for hydroxide.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'Standard ΔG of ATP hydrolysis −28 to −34 kJ/mol; in cells ≈ −47 (E. coli) to ≈ −70 kJ/mol (human muscle).',
    },
    {
      title: 'Kinosita, Yasuda, Noji & Adachi (2000), Phil. Trans. R. Soc. B 355:473',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1692765',
      detail: 'Free energy of ATP hydrolysis in cells ≈ 90 pN·nm ≈ 54 kJ/mol.',
    },
    {
      title: 'Brand & Nicholls (2011), "Assessing mitochondrial dysfunction in cells", Biochem. J. 435',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3076726',
      detail: 'Coupling efficiency ≈ 70% in hepatocytes, up to 90% in other cells.',
    },
    {
      title: 'BioNumbers BNID 103266: fraction of mitochondrial oxygen consumption coupled to ATP production',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=103266',
      detail: '80%; proton leak ≈ 20% of standard metabolic rate in rats (Rolfe & Brown 1997).',
    },
  ],
}
