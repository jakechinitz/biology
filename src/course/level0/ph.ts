import { fmt, num } from '../answers'
import { AVOGADRO, BODY_TEMPERATURE, GAS_CONSTANT, thermalVoltage_mV } from '../constants'
import type { Topic } from '../types'

/** Thermal energy per mole at 37 °C, in kJ/mol (about 2.58). */
const RT_KJ = (GAS_CONSTANT * BODY_TEMPERATURE) / 1000

/** Acids with their pKa (Wikipedia: acetic acid, histidine, phosphoric acid). */
const ACIDS = [
  { name: 'acetic acid', pKa: 4.76 },
  { name: 'a histidine side chain', pKa: 6.0 },
  { name: 'dihydrogen phosphate (H₂PO₄⁻)', pKa: 7.2 },
]

/** Free H⁺ ions in a volume (µm³) at a given pH. */
const freeProtons = (pH: number, volumeUm3: number) => 10 ** -pH * volumeUm3 * 1e-15 * AVOGADRO

export const ph: Topic = {
  id: 'l0-ph',
  level: 0,
  unit: 'chemistry',
  title: 'pH: counting the protons',
  summary: 'pH is a logarithm of a tiny number: a bacterium at pH 7 holds about 60 free protons, a mitochondrion about two, while buffers hold millions in reserve.',
  prereqs: ['l0-water', 'l0-exponentials', 'l0-counting'],
  minutes: 18,
  why: `Protons (hydrogen ions: a hydrogen atom stripped of its one electron, leaving a bare nucleus with a positive
charge) switch the charge of proteins on and off, set which reactions run in which
compartment, and, pumped across a membrane, store the energy that makes most of a cell's ATP. pH is how biologists
count them. Counting them literally, in a real cell, gives a surprising answer that Level 3 builds on when it shows
how mitochondria use a proton gradient to make ATP (chemiosmosis).`,
  body: [
    {
      kind: 'text',
      md: `Lemon juice, coffee and blood differ in one chemical respect that matters enormously to cells: how many free
protons they hold. Where do free protons come from in the first place? From water itself.

Water splits very slightly into a proton and a hydroxide ion (OH⁻, an oxygen and a hydrogen carrying a spare
electron): $\\text{H}_2\\text{O} \\rightleftharpoons
\\text{H}^+ + \\text{OH}^-$. A bare proton never sits alone in water; it rides on a water molecule as
$\\text{H}_3\\text{O}^+$ and hops from one water to the next about once a picosecond. Biologists still write $\\text{H}^+$.

The product of the two concentrations is fixed: $[\\text{H}^+][\\text{OH}^-] \\approx 10^{-14}$ M² at 25 °C. In pure
water the two are equal, so each is $10^{-7}$ M (at 37 °C the product is larger and neutral water is pH 6.8).`,
    },
    {
      kind: 'text',
      md: `Because these concentrations are tiny and span many powers of ten, they are reported as a logarithm:

$$\\text{pH} = -\\log_{10} [\\text{H}^+] \\qquad (\\text{with } [\\text{H}^+] \\text{ in mol/L})$$

Pure water is pH 7. Lower pH means more protons (acidic); higher means fewer (basic). Each unit is a factor of ten.

Different parts of a cell are held at different pH. The table names four you have not met:

- the **cytoplasm**, the fluid that fills the cell around its compartments;
- the **Golgi**, a stack of membrane sacs that finishes and packages proteins for export;
- a **lysosome**, a small compartment that digests worn-out parts and swallowed material;
- a **vacuole**, a large storage compartment in plant cells and in **yeast**, the single-celled fungus of baking
  and brewing.

| Compartment | pH |
|---|---|
| *E. coli* cytoplasm | 7.2 to 7.8 |
| Human (HeLa) cytoplasm and nucleus | about 7.3 |
| HeLa mitochondria | about 8.0 |
| HeLa Golgi | about 6.6 |
| Yeast vacuole | 5.5 to 6.5 |
| Lysosome | 4.5 to 5.0 |

The lysosome, a cell's digestive compartment, holds about 200 to 600 times more free protons per litre than the
cytoplasm around it, maintained by a membrane pump that spends ATP.`,
    },
    {
      kind: 'text',
      md: `Now count. A bacterium has a volume of about 1 µm³ $= 10^{-15}$ L. At pH 7:

$$10^{-7}\\ \\tfrac{\\text{mol}}{\\text{L}} \\times 10^{-15}\\ \\text{L} \\times 6.02 \\times 10^{23} \\approx 60 \\text{ free protons}$$

The same cell holds over a million proteins. A HeLa mitochondrion is about 0.29 µm³ at pH 8, which gives
$10^{-8} \\times 0.29 \\times 10^{-15} \\times 6.02 \\times 10^{23} \\approx 1.7$: fewer than two free protons at any instant.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**About 60 free protons per µm³ at pH 7**, and ten times fewer for each pH unit higher. A mitochondrion at
pH 8 holds about **two**. "pH" in so small a space is an average over time, as protons constantly hop in and out of water.`,
    },
    {
      kind: 'text',
      md: `If so few protons are free, where are the rest? Bound to **weak acids**: molecules that hold a proton loosely
and give it up or take it back depending on how many are around. For an acid HA,

$$\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-, \\qquad K_a = \\frac{[\\text{H}^+][\\text{A}^-]}{[\\text{HA}]}, \\qquad \\text{p}K_a = -\\log_{10} K_a$$

Take the log of $K_a$ and rearrange to get the **Henderson–Hasselbalch equation**:

$$\\text{pH} = \\text{p}K_a + \\log_{10} \\frac{[\\text{A}^-]}{[\\text{HA}]}$$

When pH equals pKa, the acid is half protonated (half its molecules are carrying their proton). Each unit of pH away from the pKa shifts the ratio tenfold. The
fraction still holding its proton is

$$f_{\\text{protonated}} = \\frac{1}{1 + 10^{\\,\\text{pH} - \\text{p}K_a}}$$`,
    },
    {
      kind: 'text',
      md: `| Acid | pKa | Fraction protonated at pH 7.3 |
|---|---|---|
| Acetic acid (vinegar) | 4.76 | 0.3% |
| Histidine side chain | about 6.0 | 5% |
| Phosphate (H₂PO₄⁻ ⇌ HPO₄²⁻) | 7.20 | 44% |

Histidine's side chain sits close to its switching point at cellular pH, so a small local shift flips its charge. That is why it appears so often in the active sites of enzymes (the pocket where the chemistry happens), passing
protons back and forth.`,
    },
    {
      kind: 'text',
      md: `A **buffer** is a weak acid with a pKa near the working pH, present in large amounts. Add protons and the A⁻
form soaks them up; remove protons and HA releases them. The pH barely moves.

Cells are heavily buffered, by phosphates, by metabolites and by the side chains of proteins. Measured buffering
capacities are 10 to 100 mM per pH unit, meaning about 6 to 60 million protons must be added to a cubic micron to shift
its pH by one unit, against about 60 free ones at pH 7. For every free proton, a hundred thousand to a million are held
in reserve.
Without buffering, the acid a cell makes in glycolysis (the first stage of breaking down sugar) would drive its pH
toward 3.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A factor of ten in concentration is worth $k_BT \\ln 10 \\approx 2.3\\ k_BT$, about 6 kJ/mol. So a one-unit pH
difference across a membrane stores about 2.3 $k_BT$ per proton, the same as about 60 mV of voltage (the electricity
lessons explain this equivalence). Level 3 shows mitochondria using exactly this proton gradient, plus a voltage, to
drive ATP synthase, the rotary machine that makes ATP.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `pH is logarithmic, so differences are ratios. pH 5 is not "a bit more acidic" than pH 7; it has 100 times the
proton concentration. And averaging pH values is wrong: average the concentrations, then take the log.`,
    },
  ],
  worked: {
    problem: `Treat a HeLa mitochondrion as a 0.29 µm³ compartment at pH 8.0 (an overestimate of the matrix, the
mitochondrion's innermost space, which is only
part of the volume). (a) How many free protons does it hold? (b) With a buffering capacity of 10 mM per pH unit, how
many protons must be added to lower its pH by just 0.1?`,
    steps: [
      'Volume: $0.29\\ \\mu\\text{m}^3 = 0.29 \\times 10^{-15}$ L.',
      '(a) $[\\text{H}^+] = 10^{-8}$ M. Free protons $= 10^{-8} \\times 0.29 \\times 10^{-15} \\times 6.02 \\times 10^{23} \\approx 1.7$.',
      '(b) Protons to add $= 10$ mM/pH $\\times 0.1$ pH $= 1$ mM $= 10^{-3}$ mol/L.',
      '$10^{-3} \\times 0.29 \\times 10^{-15} \\times 6.02 \\times 10^{23} \\approx 1.7 \\times 10^{5}$ protons.',
    ],
    answer: `Fewer than two free protons, yet about 170,000 must be added to move the pH by a tenth of a unit. Proton
"traffic" in a mitochondrion is almost entirely bound protons changing hands, and free protons are a rounding error.`,
  },
  problems: [
    {
      id: 'count-free',
      make(rng) {
        const pH = rng.pick([4.5, 5, 6.5, 7, 7.4, 8])
        const V = rng.pick([0.3, 0.5, 1, 10, 1000])
        const answer = freeProtons(pH, V)
        return {
          kind: 'numeric',
          prompt: `A compartment of volume ${V} µm³ is at pH ${pH}. How many free protons does it contain on average?
($1\\ \\mu\\text{m}^3 = 10^{-15}$ L.)`,
          answer,
          unit: 'protons',
          solution: `$[\\text{H}^+] = 10^{-${pH}}$ M. Count $= 10^{-${pH}} \\times ${V} \\times 10^{-15} \\times 6.02 \\times 10^{23} \\approx$ ${num(answer)}.`,
          hint: 'Concentration × volume × Avogadro\'s number.',
        }
      },
    },
    {
      id: 'fraction-protonated',
      make(rng) {
        const acid = rng.pick(ACIDS)
        const pH = rng.pick([5, 6, 6.5, 7, 7.4, 8])
        const fraction = 1 / (1 + 10 ** (pH - acid.pKa))
        const answer = fraction * 100
        return {
          kind: 'numeric',
          prompt: `${acid.name[0].toUpperCase()}${acid.name.slice(1)} has pKa ${acid.pKa}. What percentage of it carries its
proton at pH ${pH}?`,
          answer,
          unit: '%',
          solution: `$f = 1/(1 + 10^{${pH} - ${acid.pKa}}) = 1/(1 + ${fmt(10 ** (pH - acid.pKa))}) \\approx$ ${num(answer)}%.`,
          hint: 'At pH = pKa it is 50%; each unit above the pKa cuts the protonated share about tenfold.',
        }
      },
    },
    {
      id: 'buffer-ph',
      make(rng) {
        const acid = rng.pick(ACIDS)
        const ratio = rng.pick([0.1, 0.25, 0.5, 2, 4, 10])
        const answer = acid.pKa + Math.log10(ratio)
        return {
          kind: 'numeric',
          prompt: `A solution of ${acid.name} (pKa ${acid.pKa}) has $[\\text{A}^-]/[\\text{HA}] = ${ratio}$. What is its pH?`,
          answer,
          unit: 'pH',
          tolerance: 0.01,
          solution: `$\\text{pH} = ${acid.pKa} + \\log_{10}(${ratio}) = ${acid.pKa} + (${fmt(Math.log10(ratio))}) \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'buffer-capacity',
      make(rng) {
        const beta = rng.pick([10, 20, 50, 100])
        const dpH = rng.pick([0.05, 0.1, 0.2, 0.5])
        const V = rng.pick([0.3, 1, 2])
        const answer = beta * 1e-3 * dpH * V * 1e-15 * AVOGADRO
        return {
          kind: 'numeric',
          prompt: `A ${V} µm³ compartment has a buffering capacity of ${beta} mM per pH unit. How many protons must be added
to lower its pH by ${dpH}?`,
          answer,
          unit: 'protons',
          solution: `${beta} mM/pH × ${dpH} = ${num(beta * dpH)} mM $= $ ${num(beta * dpH * 1e-3)} mol/L. Times
${V} × $10^{-15}$ L × $6.02 \\times 10^{23}$ ≈ ${num(answer)} protons.`,
        }
      },
    },
    {
      id: 'compartment-ratio',
      make(rng) {
        const [inside, outside] = rng.pick([
          [4.7, 7.2],
          [5.0, 7.3],
          [6.6, 7.3],
          [7.3, 8.0],
          [5.5, 7.0],
        ])
        const answer = 10 ** (outside - inside)
        return {
          kind: 'numeric',
          prompt: `One compartment is at pH ${inside} and its neighbour at pH ${outside}. How many times higher is the free
proton concentration in the first?`,
          answer,
          unit: '×',
          solution: `$10^{${outside} - ${inside}} = 10^{${(outside - inside).toFixed(1)}} \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'gradient-energy',
      make(rng) {
        const dpH = rng.pick([0.5, 0.8, 1, 1.5, 2])
        const asKJ = rng.next() < 0.5
        const kTs = dpH * Math.LN10
        const answer = asKJ ? kTs * RT_KJ : kTs
        return {
          kind: 'numeric',
          prompt: `A membrane separates two solutions whose pH differs by ${dpH} units. Ignoring any voltage, how much free energy (usable energy) is
released when one proton moves from the acidic side to the basic side? Answer in ${asKJ ? `kJ/mol at 37 °C ($RT = ${RT_KJ.toFixed(3)}$ kJ/mol)` : '$k_BT$'}.`,
          answer,
          unit: asKJ ? 'kJ/mol' : 'kT',
          solution: `Concentration ratio $10^{${dpH}}$; free energy $= k_BT \\ln(10^{${dpH}}) = ${dpH} \\times 2.303 = ${kTs.toFixed(2)}\\ k_BT$${
            asKJ ? `, times ${RT_KJ.toFixed(3)} ≈ ${num(answer)} kJ/mol` : ''
          }. In voltage terms that is ${num(dpH * Math.LN10 * thermalVoltage_mV())} mV.`,
        }
      },
    },
    {
      id: 'half-point',
      make() {
        return {
          kind: 'choice',
          prompt: 'A histidine side chain (pKa about 6.0) sits in a solution at pH 6.0. What is true?',
          options: [
            'About half the histidines carry the extra proton, so a small pH change flips many of them.',
            'All of them are protonated, because the pH is below 7.',
            'None of them are protonated, because pH and pKa cancel.',
            'Exactly one in ten is protonated, because each pH unit is a factor of ten.',
          ],
          correct: 0,
          solution: 'Henderson–Hasselbalch: pH − pKa = 0, so $[\\text{A}^-]/[\\text{HA}] = 1$. Half are protonated, and the fraction is most sensitive to pH right at this point.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the pH of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-ph-of-a-cell/',
      detail: 'E. coli cytoplasm 7.2–7.8 (BNID 106518); HeLa cytoplasm ≈ 7.3, mitochondria ≈ 8.0, Golgi ≈ 6.6; yeast vacuole 5.5–6.5; ≈ 100 H⁺ per 1 µm³ at pH 7 (rounded; exact count ≈ 60); over a million proteins per µm³; buffering 10–100 mM per pH unit (BNID 110750, 110775, 107126-107130); proton hops ≈ 1 ps; unbuffered glycolytic acid would drop pH to 3.',
    },
    {
      title: 'BioNumbers BNID 109399: mitochondrion volume in HeLa cells',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109399',
      detail: '0.29 µm³ (Posakony et al. 1977, J Cell Biol).',
    },
    {
      title: 'Wikipedia, "Lysosome"',
      url: 'https://en.wikipedia.org/wiki/Lysosome',
      detail: 'Lumen pH ≈ 4.5–5.0; cytosol pH 7.2; acidified by V-ATPase proton pumps.',
    },
    {
      title: 'Wikipedia, "Properties of water"',
      url: 'https://en.wikipedia.org/wiki/Properties_of_water',
      detail: 'Self-ionization constant Kw ≈ 10^-14 at 25 °C.',
    },
    { title: 'Wikipedia, "Acetic acid"', url: 'https://en.wikipedia.org/wiki/Acetic_acid', detail: 'pKa 4.76.' },
    { title: 'Wikipedia, "Histidine"', url: 'https://en.wikipedia.org/wiki/Histidine', detail: 'Imidazole side chain pKa ≈ 6.0; proton shuttle in enzyme active sites.' },
    { title: 'Wikipedia, "Phosphoric acid"', url: 'https://en.wikipedia.org/wiki/Phosphoric_acid', detail: 'pKa1 2.14, pKa2 7.20, pKa3 12.37.' },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the thermal energy scale and how is it relevant to biology?"',
      url: 'https://book.bionumbers.org/what-is-the-thermal-energy-scale-and-how-is-it-relevant-to-biology/',
      detail: 'kT ln(10) ≈ 6 kJ/mol, the energy of one pKa unit.',
    },
  ],
}
