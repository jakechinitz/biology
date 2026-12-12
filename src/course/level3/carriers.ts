import { fmt, num } from '../answers'
import { AVOGADRO, FARADAY, thermalVoltage_mV } from '../constants'
import type { Topic } from '../types'

const VT = thermalVoltage_mV() // about 26.7 mV at 37 °C
/** mV per tenfold change in [ox]/[red] for a two-electron couple at 37 °C (about 30.8). */
const DECADE_2E = (VT * Math.LN10) / 2
/** E°' of NAD⁺/NADH and NADP⁺/NADPH, mV (pH 7). */
const E0_NAD = -320
/** Molar absorption coefficient of NADH at 340 nm, M⁻¹ cm⁻¹ (Wikipedia: Nicotinamide adenine dinucleotide). */
const EPSILON_340 = 6220

const potential = (ratio: number) => E0_NAD + DECADE_2E * Math.log10(ratio)

export const carriers: Topic = {
  id: 'l3-carriers',
  level: 3,
  unit: 'energy-currency',
  title: 'Electron carriers: NADH and FADH₂',
  summary: 'NAD⁺ picks up electrons as a hydride and carries them through water; FAD stays bound to its enzyme. NAD is kept oxidised for burning and NADP kept reduced for building, so the two pools sit about 160 mV apart in the same cytosol.',
  prereqs: ['l3-redox'],
  minutes: 20,
  why: `Fuel molecules cannot walk their electrons to oxygen themselves. Small, recyclable carriers take them, a pair at a
time, from the enzymes that strip food to the membrane complexes that use them. How these carriers hold electrons,
and why the cell keeps two near-identical carriers at very different voltages, is the bridge between redox potentials
and every pathway that follows.`,
  body: [
    {
      kind: 'text',
      md: `**NAD⁺.** Nicotinamide adenine dinucleotide is two nucleotides joined through their phosphates: one carries
adenine, the other **nicotinamide**, made from vitamin B3 (niacin; too little of it causes the disease pellagra).
Arthur Harden and William Young found it in 1906 as a "co-ferment" that yeast extracts needed to ferment sugar. Only
the nicotinamide ring does chemistry. The rest is a handle that enzymes grip.`,
    },
    {
      kind: 'text',
      md: `**Hydride transfer.** A dehydrogenase takes two hydrogens from its substrate. One goes to NAD⁺ as a **hydride
ion** (H⁻: a proton with *two* electrons), landing on carbon 4 of the nicotinamide ring, opposite the ring nitrogen.
The other leaves as a bare proton into water. So both electrons travel together, in one step:

$$\\text{substrate-H}_2 + \\text{NAD}^+ \\rightarrow \\text{substrate} + \\text{NADH} + \\text{H}^+$$

NADH then diffuses through the cytosol (the fluid that fills the cell) or the mitochondrial matrix (the interior
of mitochondria, the compartments where fuel is burned with oxygen) to the next enzyme, which takes the hydride back. Its couple sits at
$E^{\\circ\\prime} = -0.32$ V, so NADH is a fairly strong donor, and the reaction is easily reversed.`,
    },
    {
      kind: 'text',
      md: `**You can see it.** Reduction changes the ring's electrons, and that changes its colour in the ultraviolet.
NADH absorbs light at 340 nm (molar absorption coefficient 6,220 M⁻¹cm⁻¹) and NAD⁺ does not, so enzyme assays
follow a reaction by watching absorbance at 340 nm rise or fall. NADH also **fluoresces**, re-emitting absorbed ultraviolet as blue light (emission about
445-460 nm, lifetime about 0.4 ns when free) while NAD⁺ is dark, which lets microscopes map the redox state of living
cells without any label.`,
    },
    {
      kind: 'text',
      md: `**FAD: the carrier that stays put.** Flavin adenine dinucleotide is built on riboflavin (vitamin B2). It
accepts two electrons and two protons to become FADH₂, but it can also stop halfway, holding a single electron as a
*semiquinone*. That makes flavins a natural adapter between two-electron chemistry (hydride from a substrate) and
one-electron carriers such as the iron in cytochromes (iron-containing proteins of the respiratory chain, the
membrane proteins that pass electrons to oxygen).

Unlike NAD⁺, FAD is mostly bound tightly to its enzyme (a **flavoprotein**), in some 5-10% of cases covalently. So
FADH₂ does not wander: the enzyme passes its electrons straight on. In succinate dehydrogenase, the Krebs enzyme that
*is* complex II of the respiratory chain, the covalently bound FADH₂ hands its electrons to ubiquinone, a small fatty carrier that moves within the membrane.
(The Krebs cycle and the numbered complexes of the respiratory chain come later in this level.) That is how the Watch
animation draws it.`,
    },
    {
      kind: 'text',
      md: `**Bound potentials move.** Free FAD sits at −0.22 V, but a flavin's potential depends on the protein around it;
tables list values near 0 V for the flavin in succinate dehydrogenase. Either way its electrons enter the chain at
ubiquinone, below complex I, so they pass fewer proton pumps: about 6 protons per FADH₂ against about 10 per NADH,
which is why FADH₂ is worth fewer ATP (*Counting the ATP*).`,
    },
    {
      kind: 'text',
      md: `**NADPH: same voltage, different job.** NADP⁺ is NAD⁺ with one extra phosphate, on the 2′ carbon of the adenine
ribose. That phosphate changes nothing about the chemistry ($E^{\\circ\\prime} = -0.32$ V for both) but it is a tag
enzymes read: a dehydrogenase is typically built to use one or the other. The cell exploits this to run two separate
electron pools.

- **NAD⁺/NADH, for burning.** Kept mostly *oxidised*, so NAD⁺ is ready to accept electrons stripped from fuel.
- **NADP⁺/NADPH, for building.** Kept mostly *reduced*, so NADPH is ready to donate electrons to biosynthesis, such as
  making fatty acids, and to the systems that repair oxidative damage.`,
    },
    {
      kind: 'text',
      md: `**How far apart.** In healthy mammalian cytosol the *free* NAD⁺/NADH ratio is about 700, while NADP⁺/NADPH is
about 0.005. With $E = E^{\\circ\\prime} + (RT/2F)\\ln([\\text{ox}]/[\\text{red}])$ at 30.8 mV per tenfold:

| Pool | [ox]/[red] | Actual potential |
|---|---|---|
| NAD⁺/NADH | 700 | about −232 mV |
| NADP⁺/NADPH | 0.005 | about −391 mV |

Two chemically almost identical couples, in the same compartment, about 160 mV apart. If the pools mixed, electrons
would run from NADPH to NAD⁺ and release about $2 \\times 96.5 \\times 0.159 \\approx 31$ kJ/mol, more than half an
ATP's worth. *E. coli* shows the same pattern in total amounts: NAD⁺ 2.6 mM against NADH 83 µM (about 31 to 1), but
NADPH 120 µM against NADP⁺ 2.1 µM (about 57 to 1 the other way).`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**The carrier ratios are steady states, like the ATP ratio and the membrane voltage.** Fuel-stripping
enzymes keep reducing NAD⁺; respiration (or fermentation) keeps re-oxidising NADH. If that second half stops, the
pool fills with NADH, the potential climbs toward the substrate's, and every NAD⁺-dependent step stalls, glycolysis
included.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Total and free ratios differ. Much of a cell's NADH is bound to proteins, so the *total* NAD⁺/NADH ratio in
mammalian tissue is only about 3-10, while the free ratio that sets the thermodynamics is about 700. Measure the
wrong one and the potential is off by tens of millivolts.`,
    },
    {
      kind: 'text',
      md: `**Small pools, fast cycles.** Cytosolic NAD⁺ in animal cells is around 0.3 mM, and mitochondria hold 40-70% of
the cell's NAD⁺. A glucose molecule loads 10 NADH and 2 FADH₂ (all 24 of its electrons, as *Redox* counted), so each
carrier molecule is reduced and re-oxidised over and over (a problem below puts a number on it). Membranes add a complication: NADH cannot cross
the inner mitochondrial membrane, so the two NADH made by glycolysis in the cytosol pass their electrons in through
shuttles, such as the malate-aspartate shuttle, rather than entering themselves.`,
    },
  ],
  worked: {
    problem: `In mammalian cytosol the free NAD⁺/NADH ratio is about 700 and the NADP⁺/NADPH ratio about 0.005. Both
couples have $E^{\\circ\\prime} = -320$ mV and carry two electrons. Find each pool's actual potential at 37 °C and the
free energy that would be released if a pair of electrons passed from NADPH to NAD⁺.`,
    steps: [
      'For $n = 2$ at 37 °C, $RT/nF \\times \\ln 10 = 26.7 \\times 2.303 / 2 \\approx 30.8$ mV per tenfold.',
      'NAD: $E = -320 + 30.8 \\log_{10}(700) = -320 + 30.8 \\times 2.85 \\approx -232$ mV.',
      'NADP: $E = -320 + 30.8 \\log_{10}(0.005) = -320 + 30.8 \\times (-2.30) \\approx -391$ mV.',
      'Electrons fall from NADPH ($-391$) to NAD⁺ ($-232$): $\\Delta E = -232 - (-391) = 159$ mV.',
      '$\\Delta G = -2 \\times 96{,}485 \\times 0.159 \\approx -30.7$ kJ/mol.',
    ],
    answer: `About −232 mV for NAD and −391 mV for NADP: the NADP pool is about 160 mV more reducing. Letting electrons leak
from one to the other would waste about 31 kJ/mol, so the cell keeps them apart with enzymes that recognise the extra
phosphate, and runs burning and building at two different voltages.`,
  },
  problems: [
    {
      id: 'pool-potential',
      make(rng) {
        const pool = rng.pick([
          { name: 'NAD⁺/NADH', ratio: rng.pick([3, 10, 30, 100, 300, 700, 1000]) },
          { name: 'NADP⁺/NADPH', ratio: rng.pick([0.002, 0.005, 0.01, 0.02, 0.05]) },
        ])
        const e = potential(pool.ratio)
        return {
          kind: 'numeric',
          prompt: `The ${pool.name} couple has $E^{\\circ\\prime} = -320$ mV ($n = 2$). In a compartment where the free ratio
[oxidised]/[reduced] is ${fmt(pool.ratio)}, what is the actual potential at 37 °C, in mV? Use ${fmt(DECADE_2E)} mV per tenfold.`,
          answer: e,
          unit: 'mV',
          solution: `$E = -320 + ${fmt(DECADE_2E)} \\times \\log_{10}(${fmt(pool.ratio)}) = -320 + ${fmt(DECADE_2E)} \\times (${fmt(Math.log10(pool.ratio))}) \\approx$ ${num(e)} mV.`,
          // About ±2 mV: a relative 5% would accept −320 mV itself (ignoring the ratio) when the ratio is 3.
          tolerance: 2 / Math.abs(e),
        }
      },
    },
    {
      id: 'ratio-from-potential',
      make(rng) {
        const e = rng.pick([-380, -350, -300, -290, -260, -240])
        const ratio = 10 ** ((e - E0_NAD) / DECADE_2E)
        return {
          kind: 'numeric',
          prompt: `A probe reports that the free NAD⁺/NADH couple in some compartment sits at ${e} mV at 37 °C. Given
$E^{\\circ\\prime} = -320$ mV and ${fmt(DECADE_2E)} mV per tenfold, what is the ratio [NAD⁺]/[NADH]?`,
          answer: ratio,
          solution: `$\\log_{10}(\\text{ratio}) = (E - E^{\\circ\\prime})/${fmt(DECADE_2E)} = (${e} + 320)/${fmt(DECADE_2E)} = ${fmt((e - E0_NAD) / DECADE_2E)}$, so the ratio is ${num(ratio)}.
${ratio > 1 ? 'More NAD⁺ than NADH: an oxidised pool, ready to accept electrons.' : 'More NADH than NAD⁺: a reduced pool, as when oxygen is short.'}`,
          hint: 'Invert $E = E^{\\circ\\prime} + 30.8 \\log_{10}(\\text{ratio})$.',
        }
      },
    },
    {
      id: 'pool-gap-energy',
      make(rng) {
        const nadRatio = rng.pick([100, 300, 700, 1000])
        const nadpRatio = rng.pick([0.005, 0.01, 0.02])
        const eNad = potential(nadRatio)
        const eNadp = potential(nadpRatio)
        const g = (-2 * FARADAY * (eNad - eNadp)) / 1e6
        return {
          kind: 'numeric',
          prompt: `In one cell, free NAD⁺/NADH $= ${nadRatio}$ and NADP⁺/NADPH $= ${fmt(nadpRatio)}$. Both couples have
$E^{\\circ\\prime} = -320$ mV ($n = 2$, ${fmt(DECADE_2E)} mV per tenfold at 37 °C). What would $\\Delta G$ be, in kJ/mol, for
moving a pair of electrons from NADPH to NAD⁺? Use $F = 96{,}485$ C/mol.`,
          answer: g,
          unit: 'kJ/mol',
          solution: `$E_{NAD} = -320 + ${fmt(DECADE_2E)}\\log_{10}(${nadRatio}) \\approx ${fmt(eNad)}$ mV; $E_{NADP} = -320 + ${fmt(DECADE_2E)}\\log_{10}(${fmt(nadpRatio)}) \\approx ${fmt(eNadp)}$ mV.
$\\Delta E = ${fmt(eNad)} - (${fmt(eNadp)}) = ${fmt(eNad - eNadp)}$ mV. $\\Delta G = -2 \\times 96{,}485 \\times ${fmt((eNad - eNadp) / 1000)} \\approx$ ${num(g)} kJ/mol.`,
        }
      },
    },
    {
      id: 'absorbance-340',
      make(rng) {
        const dA = rng.pick([0.05, 0.12, 0.25, 0.4, 0.62, 0.9])
        const path = rng.pick([1, 0.5])
        const cUM = (dA / (EPSILON_340 * path)) * 1e6
        return {
          kind: 'numeric',
          prompt: `In an enzyme assay the absorbance at 340 nm rises by ${dA} in a cuvette with a ${path} cm light path. Only
NADH absorbs there, with molar absorption coefficient 6,220 M⁻¹cm⁻¹. How much NADH was made, in µM? (Beer-Lambert: $A = \\varepsilon c l$.)`,
          answer: cUM,
          unit: 'µM',
          solution: `$c = A/(\\varepsilon l) = ${dA} / (6{,}220 \\times ${path}) = ${fmt(cUM / 1e6)}$ M $\\approx$ ${num(cUM)} µM.`,
        }
      },
    },
    {
      id: 'carrier-cycling',
      make(rng) {
        const totalMM = rng.pick([0.3, 1, 2.7])
        const vol = rng.pick([1, 2])
        const glucosePerS = rng.pick([1e4, 1e5, 3e5])
        const nadMolecules = totalMM * 1e-3 * vol * 1e-15 * AVOGADRO
        const nadhPerS = 10 * glucosePerS
        const turns = nadhPerS / nadMolecules
        return {
          kind: 'numeric',
          prompt: `A ${vol} µm³ bacterium holds ${totalMM} mM of NAD (NAD⁺ plus NADH together) and oxidises ${num(glucosePerS)}
glucose molecules per second completely, loading 10 NADH per glucose. On average, how many times per second is each
NAD molecule reduced? (1 µm³ = $10^{-15}$ L.)`,
          answer: turns,
          unit: 'per second',
          solution: `NAD molecules $= ${totalMM} \\times 10^{-3} \\times ${vol} \\times 10^{-15} \\times 6.02 \\times 10^{23} \\approx ${fmt(nadMolecules)}$.
NADH made per second $= 10 \\times ${fmt(glucosePerS)} = ${fmt(nadhPerS)}$. Each molecule is reduced $(${fmt(nadhPerS)}) / (${fmt(nadMolecules)}) \\approx$ ${num(turns)} times per second.`,
        }
      },
    },
    {
      id: 'nadph-role',
      make() {
        return {
          kind: 'choice',
          prompt: 'NAD⁺/NADH and NADP⁺/NADPH have the same standard potential, yet cells keep NAD mostly oxidised and NADP mostly reduced. What does that arrangement achieve?',
          options: [
            'NAD⁺ is always available to accept electrons stripped from fuel, while NADPH is always available to donate electrons for biosynthesis and repair.',
            'It stores energy: oxidised NAD⁺ is a high-energy molecule that the cell spends when it needs ATP.',
            'It keeps the two carriers from being confused by enzymes, which cannot tell NAD from NADP.',
            'It has no effect, because two couples with the same standard potential must have the same actual potential.',
          ],
          correct: 0,
          solution: `Different ratios give different actual potentials (about −232 vs −391 mV in mammalian cytosol). Enzymes do tell
them apart, by the extra 2′ phosphate on NADP, which is exactly what lets the cell hold them at different voltages.`,
        }
      },
    },
    {
      id: 'fadh2-fewer-atp',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is an FADH₂ made in the Krebs cycle worth fewer ATP than an NADH?',
          options: [
            'Its electrons enter the respiratory chain at ubiquinone, bypassing complex I, so they drive fewer protons across the membrane (about 6 versus 10).',
            'FADH₂ carries only one electron, while NADH carries two.',
            'FADH₂ must first diffuse out of the mitochondrion, which costs one ATP.',
            'FADH₂ is oxidised directly by oxygen without passing through any proton pump.',
          ],
          correct: 0,
          solution: 'FADH₂ carries two electrons, like NADH, but its bound flavin (in succinate dehydrogenase, complex II) hands them to ubiquinone. They skip complex I, the first proton pump.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Nicotinamide adenine dinucleotide',
      url: 'https://en.wikipedia.org/wiki/Nicotinamide_adenine_dinucleotide',
      detail: 'Hydride transfer to C4 of the nicotinamide ring; E = −0.32 V; NADH absorbs at 339-340 nm (ε = 6,220 M⁻¹cm⁻¹), NAD⁺ does not; NADH fluoresces at 445-460 nm, lifetime ≈ 0.4 ns; free cytoplasmic NAD⁺/NADH ≈ 700 in mammalian tissue, total 3-10; NADP⁺/NADPH ≈ 0.005; cytosolic NAD⁺ ≈ 0.3 mM in animal cells; mitochondria hold 40-70% of NAD⁺; NADP has a 2′ phosphate; niacin (vitamin B3), pellagra; Harden and Young 1906.',
    },
    {
      title: 'Wikipedia: Flavin adenine dinucleotide',
      url: 'https://en.wikipedia.org/wiki/Flavin_adenine_dinucleotide',
      detail: 'FAD + 2e⁻ + 2H⁺ → FADH₂; one-electron semiquinone; flavoproteins bind FAD tightly, ≈ 5-10% covalently; succinate dehydrogenase (complex II) has covalent FAD and passes electrons to ubiquinone; riboflavin (vitamin B2).',
    },
    {
      title: 'Wikipedia: Table of standard reduction potentials for half-reactions important in biochemistry',
      url: 'https://en.wikipedia.org/wiki/Table_of_standard_reduction_potentials_for_half-reactions_important_in_biochemistry',
      detail: "NAD⁺/NADH and NADP⁺/NADPH −0.320 V; FAD/FADH₂ −0.22 V (pH 7).",
    },
    {
      title: 'HyperPhysics, "Oxidation-Reduction Potentials" (after Karp, Table 5.1)',
      url: 'https://hyperphysics.gsu.edu/hbase/Chemical/redoxp.html',
      detail: "FAD/FADH₂ listed at +0.031 V alongside fumarate/succinate +0.031 V (the enzyme-bound flavin).",
    },
    {
      title: 'BioNumbers BNIDs 104681, 104682, 104689, 104692: NAD⁺, NADH, NADPH, NADP⁺ in glucose-fed E. coli',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104681',
      detail: 'NAD⁺ 2.6 mM; NADH 83 µM; NADPH 120 µM; NADP⁺ 2.1 µM (Bennett et al., Nat. Chem. Biol. 2009).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the redox potential of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-redox-potential-of-a-cell/',
      detail: 'NAD is kept relatively oxidised and NADP relatively reduced; 10 protons pumped per NADH oxidised (BNID 101773).',
    },
    {
      title: 'Wikipedia: Cellular respiration',
      url: 'https://en.wikipedia.org/wiki/Cellular_respiration',
      detail: '10 H⁺ per NADH and 6 H⁺ per FADH₂; about 2.5 and 1.5 ATP respectively.',
    },
    {
      title: 'Wikipedia: Malate dehydrogenase',
      url: 'https://en.wikipedia.org/wiki/Malate_dehydrogenase',
      detail: 'The cytoplasmic isozyme serves the malate-aspartate shuttle, exchanging reducing equivalents across the mitochondrial membrane.',
    },
    { title: 'Berg, Tymoczko, Gatto & Stryer, Biochemistry', detail: 'Ch. 15, Metabolism: basic concepts and design (activated carriers of electrons)' },
  ],
}
