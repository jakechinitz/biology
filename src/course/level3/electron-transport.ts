import { fmt, num } from '../answers'
import { FARADAY } from '../constants'
import type { Topic } from '../types'

/** Midpoint redox potentials at pH 7, volts (Wikipedia, "Oxidative phosphorylation", eukaryotic table). */
const E = {
  nadh: -0.32,
  fad: -0.2,
  q: 0.06,
  cytb: 0.12,
  cytc: 0.22,
  cyta: 0.29,
  o2: 0.82,
}

/** Real electron transfers in the chain: [from, to] with midpoint potentials. */
const HOPS: { from: string; to: string; a: number; b: number }[] = [
  { from: 'NADH', to: 'ubiquinone (across complex I)', a: E.nadh, b: E.q },
  { from: 'FADH₂ in complex II', to: 'ubiquinone', a: E.fad, b: E.q },
  { from: 'ubiquinol', to: 'cytochrome c (across complex III)', a: E.q, b: E.cytc },
  { from: 'cytochrome c', to: 'cytochrome a (inside complex IV)', a: E.cytc, b: E.cyta },
  { from: 'cytochrome c', to: 'O₂ (across complex IV)', a: E.cytc, b: E.o2 },
  { from: 'NADH', to: 'O₂ (the whole chain)', a: E.nadh, b: E.o2 },
  { from: 'ubiquinol', to: 'O₂', a: E.q, b: E.o2 },
]

/** Protons appearing outside per pair of electrons (Watt et al. 2010; Wikipedia, "Electron transport chain"). */
const H_PER_NADH = 10
const H_PER_FADH2 = 6

/** Free energy released per mole of electron pairs moving from potential a to b, kJ/mol (positive = released). */
const released = (a: number, b: number) => (2 * FARADAY * (b - a)) / 1000

/** Tunnelling: rate falls by 0.6 decades per Å of distance (Moser, Page & Dutton, ruler equation). */
const DECADES_PER_ANGSTROM = 0.6

export const electronTransport: Topic = {
  id: 'l3-electron-transport',
  level: 3,
  unit: 'chemiosmosis',
  title: 'The electron transport chain',
  summary: 'Electrons from NADH tunnel down a chain of metal centres to oxygen; three of the four complexes spend each drop in energy pushing protons out, ten per NADH.',
  prereqs: ['l3-carriers', 'l3-mitochondria', 'l1-membrane-proteins'],
  minutes: 25,
  why: `The electrons stripped from food are worth about 220 kJ/mol per pair on their way from NADH to oxygen. The
electron transport chain is how that energy is converted, step by step and without a flame, into protons pushed across
the inner membrane. Seeing it as physics (electrons tunnelling between metal atoms a nanometre apart, each hop paying
for a proton) is the key to how all respiration works, and to why cyanide is a poison.`,
  body: [
    {
      kind: 'text',
      md: `**A staircase of potentials.** Recall from the redox topic that a carrier's **redox potential** $E$ measures
how strongly it holds electrons: the more positive, the greater the pull. Electrons flow spontaneously from low to high
$E$, releasing $\\Delta G = -nF\\Delta E$ per mole ($n$ electrons, $F$ the Faraday constant). The respiratory carriers
form a staircase:

| Carrier | Midpoint $E$ at pH 7 |
|---|---|
| NAD⁺/NADH | −0.32 V |
| FAD/FADH₂ (inside complex II) | −0.20 V |
| Ubiquinone (Q) | +0.06 V |
| Cytochrome b | +0.12 V |
| Cytochrome c | +0.22 V |
| Cytochrome a | +0.29 V |
| O₂/H₂O | +0.82 V |

From top to bottom is 1.14 V. For a pair of electrons that is
$2 \\times 96{,}485 \\times 1.14 \\approx 220$ kJ/mol, released in a dozen small steps instead of one explosion.
(Tables differ by a few tens of millivolts for the middle carriers: the *Redox* topic's table gives ubiquinone
+0.045 V and cytochrome c +0.25 V. The ends, and so the 1.14 V, agree.)`,
    },
    {
      kind: 'text',
      md: `**The four complexes.** The staircase is built into four large protein complexes in the inner membrane, linked
by two small mobile carriers.

- **Complex I** (NADH:ubiquinone oxidoreductase) takes two electrons from NADH and hands them to ubiquinone. It is
  enormous: about 1 MDa and 45 subunits in mammals, L-shaped, with a peripheral arm in the matrix carrying a flavin and
  eight iron-sulfur clusters, most of them lined up as a wire, and a membrane arm of 78 transmembrane helices. It pumps **4 protons** per
  NADH.
- **Complex II** is **succinate dehydrogenase**, the one Krebs cycle enzyme built into the membrane. The FADH₂ it makes
  never leaves it: the electrons go straight on to ubiquinone. It pumps **no** protons.
- **Ubiquinone (Q)** is a small oily molecule that diffuses within the membrane, carrying two electrons (and two
  protons) as ubiquinol, QH₂.
- **Complex III** (cytochrome bc₁) passes electrons from QH₂ to cytochrome c through a two-step loop called the
  **Q cycle**: per pair of electrons, 4 protons are released on the outside and 2 taken up from the matrix.
- **Cytochrome c** is a small soluble protein (about 100 amino acids, 12 kDa) in the intermembrane space, carrying one
  electron at a time on its haem iron.
- **Complex IV** (cytochrome c oxidase) collects four electrons, one by one, through copper and haem centres (CuA,
  haem a, haem a₃, CuB) and puts them on one O₂, which takes four protons from the matrix to become two waters. It
  also pumps four more protons across: per pair of electrons, **2 pumped** and 2 used chemically.`,
    },
    { kind: 'media', id: 'wehi-electron-transport-chain' },
    {
      kind: 'text',
      md: `**Counting the protons.** Per pair of electrons:

| Entry point | Complex I | Complex III | Complex IV | Total outside |
|---|---|---|---|---|
| NADH | 4 | 4 | 2 | **10** |
| FADH₂ (succinate, complex II) | 0 | 4 | 2 | **6** |

One glucose yields 10 NADH and 2 FADH₂, so $10 \\times 10 + 2 \\times 6 = 112$ protons, the number the glucose
animation in the **Watch** tab counts.

Is ten protons a sensible price? Each proton crossing against a proton-motive force of about 0.2 V (the next topic)
stores $F \\times 0.2 \\approx 19$ kJ/mol. Ten of them store about 193 kJ/mol out of the 220 available, close to 90%.
At the lower end of measured forces, about 0.17 V, it is about 75%.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Some books split the ten as 4 + 2 + 4 instead of 4 + 4 + 2. They are counting **charges moved across the
membrane** rather than protons released outside: complex III moves 2 net charges (the other 2 protons were carried out
by ubiquinol), and complex IV moves 4 (2 pumped protons plus 2 electrons arriving from the outside to meet matrix
protons). The total, ten, is the same either way, and it is the charge count that sets the energy stored.`,
    },
    {
      kind: 'text',
      md: `**How an electron crosses a protein: tunnelling.** Electrons in the chain do not ride on moving parts. They
jump between fixed metal centres (iron-sulfur clusters, haems, copper atoms) by **quantum tunnelling**: the electron's
wavefunction leaks through the protein between them. Tunnelling falls off exponentially with distance. Moser, Page and
Dutton's survey of protein structures found the rate drops by about 0.6 powers of ten per ångström, a factor of ten
for every 1.7 Å.

That sets a design rule. Every protein they surveyed spaces its redox centres **14 Å or closer**, where tunnelling
still runs at about $10^4$-$10^5$ per second, faster than the chemistry it serves. Longer distances are always bridged
by a **chain** of cofactors. In complex I the iron-sulfur clusters form exactly such a wire, and an electron
travels from NADH to the last cluster in about 100 µs.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Electrons travel by **tunnelling between cofactors at most about 14 Å apart**; the protein's job is to hold
those stepping stones at the right spacing and to couple each energy drop to moving protons. In complex I the
coupling is long-range: the electron wire runs in the matrix arm, while the proton channels lie along the membrane
arm, driven by shape changes passed along the protein.`,
    },
    {
      kind: 'text',
      md: `**Supercomplexes.** In the membrane, complexes I, III and IV often associate: one complex I, a dimer of III and
one IV form the **respirasome**, about 1.7 MDa in bovine heart. An attractive idea was that ubiquinone is passed
directly inside it ("channelling"). Experiments by Fedor and Hirst (2018) argue against this: an added foreign quinol
oxidase competed freely for the ubiquinol, so ubiquinone behaves as one shared pool in the membrane, with the binding
sites of complexes I and III about 100 Å apart. What supercomplexes are for (stability of complex I, organisation,
limiting stray electrons) is still debated.`,
    },
    {
      kind: 'text',
      md: `**A series circuit.** Because the complexes are in series, blocking any one stops the whole flow, as poisons show. Rotenone
binds the ubiquinone site of complex I, antimycin A blocks complex III, and cyanide and carbon monoxide block complex
IV. With complex IV blocked, electrons pile up on every carrier upstream, NADH cannot be unloaded, the pumping stops and
so does almost all ATP production. That is why cyanide is lethal. Electrons that do escape the chain early,
straight onto oxygen, make the reactive superoxide that a later topic deals with.`,
    },
  ],
  worked: {
    problem: `Electrons pass from NADH ($E = -0.32$ V) to O₂ ($E = +0.82$ V). How much free energy is released per mole
of NADH? If the chain moves 10 protons out per NADH against a proton-motive force of 0.20 V, what fraction is stored?`,
    steps: [
      '$\\Delta E = 0.82 - (-0.32) = 1.14$ V; two electrons per NADH.',
      `$\\Delta G = -nF\\Delta E = -2 \\times 96{,}485 \\times 1.14 \\approx ${fmt(-released(E.nadh, E.o2))}$ kJ/mol.`,
      `Stored per proton: $F \\times 0.20 = ${fmt((FARADAY * 0.2) / 1000)}$ kJ/mol; ten protons store ${fmt((10 * FARADAY * 0.2) / 1000)} kJ/mol.`,
      `Fraction: $${fmt((10 * FARADAY * 0.2) / 1000)} / ${fmt(released(E.nadh, E.o2))} \\approx ${fmt((10 * 0.2) / (2 * 1.14), 2)}$.`,
    ],
    answer: `About 220 kJ/mol is released and about 88% of it is stored in the proton gradient; the rest is lost as heat.
(Midpoint potentials are a simplification: the real potentials depend on the ratio of oxidised to reduced forms.)`,
  },
  problems: [
    {
      id: 'step-energy',
      make(rng) {
        const hop = rng.pick(HOPS)
        const G = released(hop.a, hop.b)
        return {
          kind: 'numeric',
          prompt: `A pair of electrons moves from ${hop.from} ($E = ${hop.a}$ V) to ${hop.to} ($E = ${hop.b}$ V). How much
free energy is released per mole of electron pairs, in kJ/mol? Use $\\Delta G = -nF\\Delta E$ with $F = 96{,}485$ C/mol and
give the amount released as a positive number.`,
          answer: G,
          unit: 'kJ/mol',
          solution: `$\\Delta E = ${hop.b} - (${hop.a}) = ${fmt(hop.b - hop.a)}$ V. Released $= 2 \\times 96{,}485 \\times ${fmt(hop.b - hop.a)} \\approx$ ${num(G)} kJ/mol.`,
        }
      },
    },
    {
      id: 'protons-from-carriers',
      make(rng) {
        const nadh = rng.pick([2, 4, 8, 10])
        const fadh2 = rng.pick([1, 2, 3])
        const H = nadh * H_PER_NADH + fadh2 * H_PER_FADH2
        return {
          kind: 'numeric',
          prompt: `The chain pumps 10 protons per NADH and 6 per FADH₂. A fuel yields ${nadh} NADH and ${fadh2} FADH₂. How many
protons are moved out of the matrix?`,
          answer: H,
          unit: 'H⁺',
          solution: `$${nadh} \\times 10 + ${fadh2} \\times 6 = ${H}$ protons. (Glucose gives 10 NADH and 2 FADH₂: 112.)`,
        }
      },
    },
    {
      id: 'tunnelling-distance',
      make(rng) {
        const extra = rng.pick([1, 2, 3, 5, 7])
        const factor = 10 ** (DECADES_PER_ANGSTROM * extra)
        return {
          kind: 'numeric',
          prompt: `Electron tunnelling between two cofactors slows by about 0.6 powers of ten per ångström of separation. If a
mutation moved two cofactors ${extra} Å further apart, by what factor would the tunnelling rate fall?`,
          answer: factor,
          unit: '×',
          tolerance: 0.1,
          solution: `$10^{0.6 \\times ${extra}} = 10^{${fmt(DECADES_PER_ANGSTROM * extra)}} \\approx$ ${num(factor)}. This steep fall is why
proteins keep cofactors within about 14 Å and bridge longer gaps with chains of them.`,
        }
      },
    },
    {
      id: 'fraction-stored',
      make(rng) {
        const pmf = rng.pick([0.15, 0.17, 0.18, 0.2])
        const entry = rng.pick([
          { name: 'NADH', H: H_PER_NADH, from: E.nadh },
          { name: 'ubiquinol (from complex II)', H: H_PER_FADH2, from: E.q },
        ])
        const available = released(entry.from, E.o2)
        const stored = (entry.H * FARADAY * pmf) / 1000
        const frac = (100 * stored) / available
        return {
          kind: 'numeric',
          prompt: `Electrons enter the chain from ${entry.name} ($E = ${entry.from}$ V) and end on O₂ ($E = +0.82$ V), moving
${entry.H} protons out per pair against a proton-motive force of ${pmf} V. What percentage of the released free energy is
stored in the gradient? Use $F = 96{,}485$ C/mol.`,
          answer: frac,
          unit: '%',
          solution: `Released: $2F \\times ${fmt(E.o2 - entry.from)} = ${fmt(available)}$ kJ/mol. Stored: $${entry.H} \\times F \\times ${pmf} = ${fmt(stored)}$ kJ/mol.
Ratio ≈ ${num(frac)}%.`,
        }
      },
    },
    {
      id: 'oxygen-count',
      make(rng) {
        const nadh = rng.pick([4, 6, 10, 14])
        const fadh2 = rng.pick([0, 2, 4])
        const pairs = nadh + fadh2
        const o2 = pairs / 2
        return {
          kind: 'numeric',
          prompt: `Complex IV puts four electrons on each O₂. A fuel delivers ${nadh} NADH and ${fadh2 === 0 ? 'no' : fadh2} FADH₂ to
the chain, each carrying two electrons. How many O₂ molecules are consumed?`,
          answer: o2,
          unit: 'O₂',
          solution: `Electron pairs: ${nadh} + ${fadh2} = ${pairs}, i.e. ${2 * pairs} electrons. At 4 per O₂: ${fmt(o2)} O₂. (Glucose: 12 pairs, 6 O₂.)`,
        }
      },
    },
    {
      id: 'order-chain',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the carriers in the order an electron from NADH meets them.',
          items: ['NADH', 'Complex I', 'Ubiquinone', 'Complex III', 'Cytochrome c', 'Complex IV', 'O₂'],
          solution: 'NADH → complex I (flavin, iron-sulfur wire) → ubiquinone in the membrane → complex III (Q cycle) → cytochrome c in the intermembrane space → complex IV → O₂, which becomes water.',
        }
      },
    },
    {
      id: 'which-complex',
      make(rng) {
        const q = rng.pick([
          {
            prompt: 'Electrons from succinate yield fewer protons than electrons from NADH. Why?',
            options: [
              'They enter through complex II, which pumps no protons, and so bypass complex I.',
              'Complex II pumps protons the wrong way, cancelling part of complex III.',
              'FADH₂ carries only one electron, half as many as NADH.',
              'Succinate electrons skip complex IV and go straight to oxygen.',
            ],
            solution: 'Complex II (succinate dehydrogenase) passes electrons to ubiquinone without pumping, so complex I\'s four protons are missed: 6 instead of 10.',
          },
          {
            prompt: 'Cyanide blocks complex IV. What happens to the electron carriers upstream of it, such as cytochrome c and ubiquinone?',
            options: [
              'They become fully reduced, because electrons arrive but cannot leave, and all pumping stops.',
              'They become fully oxidised, because complex IV pulls electrons off them faster.',
              'Nothing changes upstream; only the last step stops.',
              'Complexes I and III speed up to make up for complex IV.',
            ],
            solution: 'In a series chain, a block at the end backs electrons up all the way to NADH. With nowhere to go, no complex can turn over, so proton pumping and ATP synthesis stop.',
          },
          {
            prompt: 'Why are the redox centres in respiratory proteins never much more than 14 Å apart?',
            options: [
              'Tunnelling slows about tenfold per 1.7 Å, so longer gaps would be too slow; long distances use chains of centres.',
              'Electrons are carried physically by moving protein loops that are at most 14 Å long.',
              'The membrane is 14 Å thick, so no larger spacing would fit.',
              'Beyond 14 Å electrons tunnel so fast that they would overshoot oxygen.',
            ],
            solution: 'Tunnelling rate falls exponentially with distance. At 14 Å it is still faster than the chemistry; much beyond it would be rate-limiting, so nature uses relays.',
          },
        ])
        return { kind: 'choice', prompt: q.prompt, options: q.options, correct: 0, solution: q.solution }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Oxidative phosphorylation"',
      url: 'https://en.wikipedia.org/wiki/Oxidative_phosphorylation',
      detail: 'Midpoint potentials at pH 7: NAD⁺/NADH −0.32 V, FAD (succinate dehydrogenase) −0.20 V, CoQ +0.06 V, cytochrome b +0.12 V, cytochrome c +0.22 V, cytochrome a +0.29 V, O₂ +0.82 V; tunnelling fast below 1.4 nm; complex I ≈ 1000 kDa; complex IV 13 subunits; DNP used against obesity in the 1930s.',
    },
    {
      title: 'Wikipedia, "Electron transport chain"',
      url: 'https://en.wikipedia.org/wiki/Electron_transport_chain',
      detail: 'Complex I translocates 4 H⁺ per 2 e⁻; complex II none; complex III 4 H⁺ in total; complex IV removes 8 H⁺ from the matrix per O₂, 4 translocated.',
    },
    {
      title: 'Wikipedia, "Respiratory complex I"',
      url: 'https://en.wikipedia.org/wiki/Respiratory_complex_I',
      detail: 'All 45 bovine subunits sequenced; 14 core subunits; L shape; mammals 8 Fe-S clusters; 4 H⁺ per NADH; coupling proposed to be long-range conformational; NADH to cluster N2 ≈ 100 µs; rotenone at the ubiquinone site.',
    },
    {
      title: 'Kühlbrandt (2015), "Structure and function of mitochondrial membrane protein complexes", BMC Biology 13:89',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4625866',
      detail: 'Complex I ≈ 1 MDa, membrane arm of 78 transmembrane helices with three proton-pumping modules, pumps 4 H⁺; respirasome = I + III₂ + IV, ≈ 1.7 MDa (bovine heart).',
    },
    {
      title: 'Wikipedia, "Coenzyme Q – cytochrome c reductase"',
      url: 'https://en.wikipedia.org/wiki/Coenzyme_Q_%E2%80%93_cytochrome_c_reductase',
      detail: 'Q cycle: 4 H⁺ released to the intermembrane space and 2 taken from the matrix per 2 e⁻ passed to cytochrome c; antimycin A blocks the Qi site.',
    },
    {
      title: 'Wikipedia, "Cytochrome c oxidase"',
      url: 'https://en.wikipedia.org/wiki/Cytochrome_c_oxidase',
      detail: 'CuA, CuB, haems a and a₃; four protons pumped in addition to four taken for water per O₂; cyanide, azide and CO inhibit it.',
    },
    {
      title: 'Wikipedia, "Cytochrome c"',
      url: 'https://en.wikipedia.org/wiki/Cytochrome_c',
      detail: 'About 100 amino acids (104 in many species), ≈ 12,000 Da; loosely associated with the inner membrane in the intermembrane space.',
    },
    {
      title: 'Watt, Montgomery, Runswick, Leslie & Walker (2010), "Bioenergetic cost of making an adenosine triphosphate molecule in animal mitochondria", PNAS 107',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2947889',
      detail: 'Ten or six protons pumped out of the matrix per two electrons from NADH or succinate.',
    },
    {
      title: 'Page, Moser, Chen & Dutton (1999), "Natural engineering principles of electron tunnelling in biological oxidation-reduction", Nature 402:47',
      url: 'https://ideas.repec.org/a/nat/nature/v402y1999i6757d10.1038_46972.html',
      detail: 'Electrons tunnel up to 14 Å between redox centres through protein; longer transfers always use chains of cofactors.',
    },
    {
      title: 'Moser, Page & Dutton (2006), "Darwin at the molecular scale: selection and variance in electron tunnelling proteins including cytochrome c oxidase", Phil. Trans. R. Soc. B 361:1295',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1647310',
      detail: 'Tunnelling rate expression with a slope of 0.6 log units per Å; redox centres with few exceptions under 14 Å apart; at 14 Å with modest driving force ≈ 10⁴-10⁵ s⁻¹.',
    },
    {
      title: 'Letts, Fiedorczuk & Sazanov (2016), "The architecture of respiratory supercomplexes", Nature 537',
      url: 'https://ideas.repec.org/a/nat/nature/v537y2016i7622d10.1038_nature19774.html',
      detail: 'Cryo-EM of the ovine respirasome CI·CIII₂·CIV and CI·CIII₂.',
    },
    {
      title: 'Fedor & Hirst (2018), "Mitochondrial supercomplexes do not enhance catalysis by quinone channeling", Cell Metabolism',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6125145',
      detail: 'Quinone and quinol diffuse freely in and out of supercomplexes; no channelling; complex I H⁺/2e⁻ ≈ 3.96 ± 0.24; complex I and III substrate sites ≈ 100 Å apart.',
    },
  ],
  media: ['hhmi-electron-transport-chain', 'wehi-mitochondria-cristae', 'nick-lane-electrical-origins'],
}
