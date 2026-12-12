import { fmt, num } from '../answers'
import { AVOGADRO, ELEMENTARY_CHARGE, FARADAY, GAS_CONSTANT, PLANCK, ROOM_TEMPERATURE, SPEED_OF_LIGHT } from '../constants'
import type { Topic } from '../types'

/** Photon energy in kJ per mole of photons, from wavelength in nm. */
const photonKJ = (nm: number) => ((PLANCK * SPEED_OF_LIGHT) / (nm * 1e-9)) * AVOGADRO / 1000
/** Photon energy in eV, from wavelength in nm. */
const photonEV = (nm: number) => (PLANCK * SPEED_OF_LIGHT) / (nm * 1e-9) / ELEMENTARY_CHARGE

/** Midpoint potentials at pH 7, volts: O₂/H₂O +0.82 and NADP⁺/NADPH −0.32 (Wikipedia table of standard reduction potentials in biochemistry). */
const E_WATER = 0.82
const E_NADPH = -0.32
/** mV per pH unit at 25 °C, 2.303 RT/F. */
const DECADE_25 = (Math.LN10 * GAS_CONSTANT * ROOM_TEMPERATURE * 1000) / FARADAY

const SPAN = E_WATER - E_NADPH // 1.14 V
const PER_O2_KJ = (4 * FARADAY * SPAN) / 1000 // ≈ 440 kJ/mol

export const photosynthesis: Topic = {
  id: 'l3-photosynthesis',
  level: 3,
  unit: 'light-energy',
  title: 'Photosynthesis: the light reactions',
  summary:
    'Light pushes electrons uphill from water to NADPH: 1.14 V per electron, more than one red photon can span with the losses needed to make it stick, so two photosystems work in series and at least 8 photons go into every O₂.',
  prereqs: ['l3-chemiosmosis', 'l0-light'],
  minutes: 25,
  why: `Respiration lets electrons fall from food to oxygen. Photosynthesis runs the same hill in reverse: it tears
electrons off water, the most stubborn donor there is, and lifts them high enough to make sugar. Nearly all the
chemical energy in the biosphere, including every ATP you make, passed through this step, and the machinery is a
direct cousin of the mitochondrial chain: electron carriers in a membrane, a proton gradient, an ATP synthase.`,
  body: [
    {
      kind: 'text',
      md: `**Where it happens.** In plants and algae, photosynthesis runs in **chloroplasts**, green compartments inside
the cell that descend from **cyanobacteria** (bacteria that photosynthesise on their own). Inside each chloroplast are
flattened membrane sacs, the **thylakoids**. Their membranes hold the light-absorbing pigment **chlorophyll** and the
proteins of this topic.`,
    },
    {
      kind: 'text',
      md: `**The job, in volts.** The redox topic put water at the top of the electron tower: the O₂/H₂O couple sits at
about **+0.82 V**, so water holds its electrons tightly. NADPH, the cell's carrier for building (the twin of NADH),
sits at about **−0.32 V**. Moving one electron from water to NADP⁺ means lifting it through

$$\\Delta E = 0.82 - (-0.32) = 1.14\\ \\text{V}.$$

Making one O₂ frees four electrons, so the minimum free energy per O₂ is $4F\\Delta E = 4 \\times 96{,}485 \\times 1.14
\\approx ${fmt(PER_O2_KJ)}$ kJ/mol. This is respiration run backwards, and it needs an energy source that can push.`,
    },
    {
      kind: 'text',
      md: `**What a photon brings.** A photon's energy is $E = hc/\\lambda$. Chlorophyll absorbs red light up to about
700 nm. At 680 nm that is ${fmt(photonEV(680))} eV per photon, or ${fmt(photonKJ(680))} kJ per mole of photons, about
70 kT: several times the energy of an ATP, delivered in a single packet.

On paper, then, one red photon (1.82 eV) carries more than enough to lift one electron through 1.14 V. Plants
nevertheless spend **two photons per electron**. The reason is the most instructive part of the whole topic.`,
    },
    {
      kind: 'text',
      md: `**Catching the photon: antennas.** In full sunlight a single chlorophyll is hit roughly **once per second**
(a photon flux of order $10^{21}$ per m² per second times an absorption cross-section of about $10^{-21}$ m²). A reaction
centre that waited for its own photons would sit idle most of the time. So each one is surrounded by an **antenna** of
**250-400 pigment molecules** that absorb light and pass the excitation inward.

The hand-off is **Förster resonance energy transfer** (FRET, the molecular ruler of Level 2): an excited pigment
transfers its energy to a neighbour without emitting light, and the antenna is tuned so that energy flows downhill
toward the centre. In cyanobacterial antennas energy reaches the reaction centre in under 100 ps with about **95%**
efficiency. Only 1-2% of absorbed light escapes as fluorescence.`,
    },
    {
      kind: 'text',
      md: `**Making the charge stick.** At the reaction centre sits a **special pair** of chlorophylls. Excited, it hands
an electron to a neighbouring acceptor within about 10 ps, leaving a positive hole behind. That is the conversion of
light into chemistry: separated charge.

The danger is the return trip. An electron and a hole a nanometre apart will recombine and waste the photon unless the
electron is quickly carried further away, down a short chain of carriers, each a little lower in energy. Each step that
makes the separation irreversible costs some of the photon's energy. So a photosystem cannot deliver the full 1.82 eV
as useful voltage; a large share is spent making the separation stick.`,
    },
    {
      kind: 'text',
      md: `**Two photosystems in series.** Look at the ends the chain must reach. To pull electrons off water the hole
must be an extraordinary oxidant: **P680⁺**, the oxidised special pair of photosystem II (PSII; the numbers 680 and 700 are the wavelengths in nm each
special pair absorbs best), is the strongest
oxidant known in biology, estimated at **+1.0 to +1.3 V**. To reduce ferredoxin (a small iron-sulfur protein that carries one electron) and then NADP⁺ the electron must be
pushed very high: the excited special pair of photosystem I (PSI), **P700***, sits at about **−1.2 V**. That is a span
of **2.2-2.5 V**, more than one 1.8 eV photon can provide.

The solution is two photosystems, each spending one photon per electron:

| Step | Carrier | What happens |
|---|---|---|
| 1 | Water, oxygen-evolving complex | Water oxidised, O₂ and H⁺ released into the lumen (the space inside the thylakoid) |
| 2 | **PSII** (P680) | Photon 1 lifts the electron |
| 3 | Plastoquinone | Mobile carrier inside the membrane |
| 4 | Cytochrome b₆f | Passes the electron on and releases H⁺ into the lumen |
| 5 | Plastocyanin | Small mobile protein in the lumen |
| 6 | **PSI** (P700) | Photon 2 lifts the electron again |
| 7 | Ferredoxin, FNR | Soluble carrier, then the enzyme ferredoxin-NADP⁺ reductase (FNR) makes NADPH |

Drawn on a potential axis, the path goes up, down, up, down: the **Z scheme**.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Two photons per electron and four electrons per O₂ give a minimum of **8 photons per O₂**, and the same
per CO₂ fixed. Measured requirements are closer to **10**. The second photosystem is not waste: no single photon can
both make an oxidant strong enough for water and a reductant strong enough for ferredoxin while paying for irreversible
charge separation.`,
    },
    {
      kind: 'text',
      md: `**Splitting water four charges at a time.** Each photon at PSII removes one electron, but making O₂ from two
water molecules releases four electrons and four protons at once. The **oxygen-evolving complex** solves this by storing
charge. It is a cluster of four manganese ions and one calcium, bridged by five oxygen atoms (Mn₄CaO₅), and it steps
through five states, S₀ to S₄, one per photon. At S₄ it oxidises water, releases O₂ and resets to S₀.

The classic proof is to flash dark-adapted chloroplasts with single brief pulses of light. O₂ comes out in a pattern
that repeats every four flashes, peaking on the **3rd and 7th** flashes, because the complex rests in S₁ in the dark.`,
    },
    {
      kind: 'text',
      md: `**A proton gradient, again.** The thylakoid is a sealed membrane sac inside the chloroplast; its interior is
the **lumen**, and the fluid around it is the **stroma**. Protons land in the lumen from two sources: water splitting,
and plastoquinol being oxidised at cytochrome b₆f. With the full Q cycle that is about **3 H⁺ per electron**.

Unlike mitochondria, where most of the proton-motive force is voltage (the chemiosmosis topic), the thylakoid holds it
mostly as a pH difference in steady light: about **pH 5.5** in the lumen against **pH 8.0** in the stroma under strong
light. Jagendorf's acid-bath experiment, also in the chemiosmosis topic, used exactly these membranes.`,
    },
    {
      kind: 'text',
      md: `**Not quite enough ATP.** The chloroplast ATP synthase has a rotor ring of **14 c subunits** in spinach, and
each full turn makes 3 ATP, so it costs $14/3 \\approx 4.67$ H⁺ per ATP (mammalian mitochondria, with a smaller ring, pay
less; see the ATP synthase topic). Two electrons make one NADPH and deposit about 6 H⁺, which buy $6 / 4.67 \\approx 1.29$ ATP.

The carbon-fixing cycle of the next topic needs 3 ATP and 2 NADPH per CO₂, **1.5 ATP per NADPH**. Linear electron flow
falls short. Plants close the gap with **cyclic electron flow**: PSI sends electrons back to plastoquinone, so they
cycle through b₆f and pump protons without making NADPH. Some of the 8-10 photons per CO₂ go to that top-up.`,
    },
    {
      kind: 'text',
      md: `**Efficiency.** Per O₂, the light reactions store at least ${fmt(PER_O2_KJ)} kJ/mol in NADPH-level electrons,
while 8 photons at 680 nm deliver ${fmt(8 * photonKJ(680), 4)} kJ/mol: about **31%** at the photochemical step. Losses
then stack up:

| Loss | Size |
|---|---|
| Sunlight outside 400-700 nm, unusable | about half the energy |
| Blue photons relaxed to the red-photon level before use | about a quarter of what is absorbed |
| Light saturation: leaves use only about a tenth of midday sun | large in full sun |
| The plant's own respiration | 35-45% of the sugar made |

The calculated ceiling for converting sunlight to biomass is **4.6%** for typical (C₃) plants at 30 °C and 380 ppm
CO₂, and **6%** for C₄ plants (next topic). Well-managed crops reach about **1%**.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Photosynthesis is only 1% efficient" does not mean the molecular machinery is sloppy. Antennas deliver
excitations with about 95% efficiency, and the big losses come from physics outside the reaction centre: half the
solar spectrum is the wrong colour, extra energy above red is thrown away, and in bright sun the leaf cannot use most
of the light it gets.`,
    },
    {
      kind: 'text',
      md: `Oxygen-releasing photosynthesis began in the ancestors of cyanobacteria, at least 2.45-2.32 billion years ago
and probably 2.7 or earlier, and its oxygen built up during the **Great Oxidation Event** from about 2.46-2.43 billion
years ago. Chloroplasts are former cyanobacteria (the next topic follows their carbon chemistry), and Level 6 returns to
them inside the cells of corals.`,
    },
  ],
  worked: {
    problem: `Photosystems in series need 8 photons of 680 nm light to make one O₂ and the matching 2 NADPH. How much
energy do the photons deliver per mole of O₂, how much is stored in moving 4 electrons from water (+0.82 V) to NADPH
(−0.32 V), and what is the efficiency of this step?`,
    steps: [
      `Photon energy: $E = hc/\\lambda = (6.626 \\times 10^{-34})(2.998 \\times 10^{8}) / (680 \\times 10^{-9}) = ${fmt((PLANCK * SPEED_OF_LIGHT) / 680e-9)}$ J, i.e. ${fmt(photonEV(680))} eV.`,
      `Per mole of photons: $\\times N_A$ gives ${fmt(photonKJ(680))} kJ/mol; 8 moles of photons deliver ${fmt(8 * photonKJ(680), 4)} kJ.`,
      `Stored: $\\Delta G = nF\\Delta E = 4 \\times 96{,}485 \\times 1.14 = ${fmt(PER_O2_KJ)}$ kJ per mole of O₂.`,
      `Efficiency: ${fmt(PER_O2_KJ)} / ${fmt(8 * photonKJ(680), 4)} = ${fmt(PER_O2_KJ / (8 * photonKJ(680)))}.`,
    ],
    answer: `About 31%, before the ATP made on the side is counted. With the measured 10 photons per O₂ it is about 25%.
Most of the rest pays for fast, irreversible charge separation at each photosystem.`,
  },
  problems: [
    {
      id: 'photon-energy',
      make(rng) {
        const nm = rng.pick([430, 450, 500, 550, 600, 650, 680, 700])
        const unit = rng.pick(['kJ/mol', 'eV'] as const)
        const answer = unit === 'eV' ? photonEV(nm) : photonKJ(nm)
        return {
          kind: 'numeric',
          prompt: `What is the energy of a ${nm} nm photon, in ${unit === 'eV' ? 'electronvolts' : 'kJ per mole of photons'}? (Use $E = hc/\\lambda$ with $h = 6.626 \\times 10^{-34}$ J·s and $c = 3.00 \\times 10^8$ m/s${unit === 'kJ/mol' ? ', and $N_A = 6.022 \\times 10^{23}$' : ', and 1 eV $= 1.602 \\times 10^{-19}$ J'}.)`,
          answer,
          unit,
          solution: `$E = hc/\\lambda = ${fmt((PLANCK * SPEED_OF_LIGHT) / (nm * 1e-9))}$ J per photon${unit === 'eV' ? `, divided by $1.602 \\times 10^{-19}$ J/eV gives ${num(answer)} eV` : `; times $N_A$ and divided by 1000 gives ${num(answer)} kJ/mol`}. (A shortcut: $E \\approx 1240/\\lambda$ eV with $\\lambda$ in nm.)`,
        }
      },
    },
    {
      id: 'step-efficiency',
      make(rng) {
        const nm = rng.pick([650, 680, 700])
        const photons = rng.pick([8, 9, 10, 12])
        const delivered = photons * photonKJ(nm)
        const eff = (100 * PER_O2_KJ) / delivered
        return {
          kind: 'numeric',
          prompt: `A leaf uses ${photons} photons of ${nm} nm light (${fmt(photonKJ(nm))} kJ per mole of photons) to make one O₂ and the matching
NADPH. Storing 4 electrons from water (+0.82 V) to NADPH (−0.32 V) requires $4F\\Delta E$. What percentage of the photon
energy is stored this way?`,
          answer: eff,
          unit: '%',
          solution: `Stored: $4 \\times 96{,}485 \\times 1.14 = ${fmt(PER_O2_KJ)}$ kJ/mol. Delivered: ${photons} × ${fmt(photonKJ(nm), 4)} = ${fmt(delivered, 4)} kJ/mol. Efficiency: ${num(eff)}%.`,
        }
      },
    },
    {
      id: 'thylakoid-pmf',
      make(rng) {
        const lumen = rng.pick([5.0, 5.5, 5.8, 6.0])
        const stroma = rng.pick([7.8, 8.0])
        const dpH = stroma - lumen
        const mv = dpH * DECADE_25
        return {
          kind: 'numeric',
          prompt: `In bright light the thylakoid lumen is at pH ${lumen} and the stroma at pH ${stroma}, with almost no voltage
across the membrane. How large a proton-motive force is that, in mV? Use $2.303\\,RT/F = ${fmt(DECADE_25)}$ mV per pH
unit at 25 °C.`,
          answer: mv,
          unit: 'mV',
          solution: `$\\Delta\\text{pH} = ${stroma} - ${lumen} = ${fmt(dpH)}$; ${fmt(dpH)} × ${fmt(DECADE_25)} ≈ ${num(mv)} mV, in the same range as the mitochondrial proton-motive force but stored as concentration rather than voltage.`,
        }
      },
    },
    {
      id: 'atp-per-nadph',
      make(rng) {
        const c = rng.pick([13, 14, 15])
        const hPerE = rng.pick([2, 3])
        const hPerAtp = c / 3
        const atp = (2 * hPerE) / hPerAtp
        return {
          kind: 'numeric',
          prompt: `A chloroplast ATP synthase has ${c} c subunits in its rotor and makes 3 ATP per full turn. Linear electron
flow deposits ${hPerE} H⁺ in the lumen per electron. How many ATP are made per NADPH (2 electrons)?`,
          answer: atp,
          unit: 'ATP',
          solution: `H⁺ per ATP $= ${c}/3 = ${fmt(hPerAtp)}$. Per NADPH: ${2 * hPerE} H⁺, so ${2 * hPerE} / ${fmt(hPerAtp)} ≈ ${num(atp)} ATP. The Calvin cycle needs 1.5 per NADPH${atp < 1.5 ? ', so cyclic electron flow must top up the ATP' : ''}.`,
        }
      },
    },
    {
      id: 'antenna',
      make(rng) {
        const flux = rng.pick([500, 1000, 2000]) // µmol photons per m² per s
        const sigma = rng.pick([1, 2]) // ×10⁻²¹ m²
        const antenna = rng.pick([100, 200, 300])
        const perChl = flux * 1e-6 * AVOGADRO * sigma * 1e-21
        const perRc = perChl * antenna
        return {
          kind: 'numeric',
          prompt: `Usable light falls on a leaf at ${flux} µmol photons per m² per second. Each chlorophyll has an absorption
cross-section of $${sigma} \\times 10^{-21}$ m². How many excitations per second does a reaction centre receive if its antenna
holds ${antenna} chlorophylls and passes on every excitation?`,
          answer: perRc,
          unit: 'per s',
          solution: `Photon flux: ${flux} × 10⁻⁶ × $6.02 \\times 10^{23}$ = ${num(flux * 1e-6 * AVOGADRO)} per m² per s. Per chlorophyll: × $${sigma} \\times 10^{-21}$ m² = ${num(perChl)} per s. Times ${antenna}: ${num(perRc)} per s. Without the antenna the centre would wait about ${fmt(1 / perChl, 2)} s between photons.`,
          hint: 'Rate = flux (photons per m² per s) × cross-section (m²).',
        }
      },
    },
    {
      id: 'z-scheme',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the carriers in the order an electron visits them, from water to NADP⁺.',
          items: ['Oxygen-evolving complex (Mn₄CaO₅)', 'P680 in photosystem II', 'Plastoquinone', 'Cytochrome b₆f', 'Plastocyanin', 'P700 in photosystem I', 'Ferredoxin'],
          solution: 'Water → Mn₄CaO₅ → P680 (photon 1) → plastoquinone → cytochrome b₆f → plastocyanin → P700 (photon 2) → ferredoxin → FNR → NADPH.',
        }
      },
    },
    {
      id: 'why-two',
      make() {
        return {
          kind: 'choice',
          prompt: 'One 680 nm photon carries 1.82 eV, more than the 1.14 V between water and NADPH. Why do plants still use two photons per electron?',
          options: [
            'The chain must span from an oxidant strong enough for water (P680⁺) to a reductant strong enough for ferredoxin (P700*), over 2 V, and making charge separation stick costs energy.',
            'A photon can only lift half an electron\'s charge, so two photons are always needed to move a whole electron.',
            'The first photon warms the membrane so that chlorophyll in the second photosystem can absorb red light.',
            'Photosystem I is a redundant backup that evolved later; plants would work just as well with PSII alone.',
          ],
          correct: 0,
          solution: 'The span from P680⁺ (+1.0 to +1.3 V) to P700* (−1.2 V) is 2.2-2.5 V, and a photosystem cannot turn its whole photon into voltage because fast, one-way charge separation spends part of it. Two photosystems in series cover the span.',
        }
      },
    },
    {
      id: 'flash-yield',
      make() {
        return {
          kind: 'choice',
          prompt: 'Dark-adapted chloroplasts are given single short flashes of light. On which flashes is O₂ release greatest, and why?',
          options: [
            'The 3rd and 7th: the Mn₄CaO₅ cluster rests in S₁ and must collect four oxidising equivalents before releasing O₂.',
            'Every flash equally: each photon releases one O₂ molecule.',
            'The 1st and 5th: the cluster is reset to S₄ in the dark and fires at once.',
            'The 2nd, 4th and 6th: two photons, one per photosystem, make each O₂.',
          ],
          correct: 0,
          solution: 'One flash advances the cluster one S-state. From S₁, three flashes reach S₄, which releases O₂ and resets to S₀; four more reach the next O₂ on flash 7.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is carried by photons used in photosynthesis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-carried-by-photons-used-in-photosynthesis/',
      detail: 'Chlorophyll performs > 99.9% of photochemistry; excitation for λ ≤ 700 nm; 1.8 eV ≈ 180 kJ/mol ≈ 70 kT at 700 nm; photon flux ≈ 10²¹ per m² per s; cross-section ≈ 10⁻²¹ m² (BNID 100339) so ≈ 1 excitation per chlorophyll per second; crop efficiency ≈ 1% (BNID 100761); saturation at about a tenth of full sun.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many photons does it take to make a cyanobacterium?"',
      url: 'https://book.bionumbers.org/how-many-photons-does-it-take-to-make-a-cyanobacterium/',
      detail: 'About 10 photons per carbon fixed; oxygenic photosynthesis about 3 billion years old.',
    },
    {
      title: 'Wikipedia, "Photosynthetic efficiency"',
      url: 'https://en.wikipedia.org/wiki/Photosynthetic_efficiency',
      detail: 'Eight (or perhaps ten or more) photons per CO₂; Hall & Rao loss breakdown: 47% outside 400-700 nm, 24% of absorbed energy lost relaxing to the 700 nm level, 35-45% respired; light saturation above ≈ 100 W/m², ≈ 10% of midday sun.',
    },
    {
      title: 'Zhu, Long & Ort (2008), "What is the maximum efficiency with which photosynthesis can convert solar energy into biomass?", Curr. Opin. Biotechnol. 19:153',
      url: 'https://doi.org/10.1016/j.copbio.2008.02.004',
      detail: 'Maximum solar-to-biomass 4.6% for C₃ at 30 °C and 380 ppm CO₂; 6% for C₄ (abstract).',
    },
    {
      title: 'Wikipedia, "P680"',
      url: 'https://en.wikipedia.org/wiki/P680',
      detail: 'Special pair; bleaching band at 680-685 nm; P680⁺ the strongest biological oxidant, ≈ +1.3 V.',
    },
    {
      title: 'Wikipedia, "Table of standard reduction potentials for half-reactions important in biochemistry"',
      url: 'https://en.wikipedia.org/wiki/Table_of_standard_reduction_potentials_for_half-reactions_important_in_biochemistry',
      detail: "E°′: O₂/H₂O +0.82 V; NADP⁺/NADPH −0.320 V; P680⁺/P680 ≈ +1.0 V.",
    },
    {
      title: 'Wikipedia, "Photosystem I"',
      url: 'https://en.wikipedia.org/wiki/Photosystem_I',
      detail: 'P700 absorbs best at 700 nm; P700*/P700⁺ ≈ −1.2 V; plastocyanin to ferredoxin; ferredoxin-NADP⁺ reductase.',
    },
    {
      title: 'Wikipedia, "Photosystem II"',
      url: 'https://en.wikipedia.org/wiki/Photosystem_II',
      detail: 'Mn₄CaO₅ cluster (four Mn, one Ca, five bridging O); five S-states; four electrons and four protons from two waters; flash O₂ yield with period four, maxima on the 3rd and 7th flashes.',
    },
    {
      title: 'Wikipedia, "Thylakoid"',
      url: 'https://en.wikipedia.org/wiki/Thylakoid',
      detail: 'Antenna complexes of 250-400 pigment molecules funnelling energy by resonance transfer; P680 and P700; plastoquinone, b₆f, plastocyanin.',
    },
    {
      title: 'Wikipedia, "Light-harvesting complex"',
      url: 'https://en.wikipedia.org/wiki/Light-harvesting_complex',
      detail: 'Förster resonance energy transfer to reaction centres; phycobilisome energy reaches the reaction centre in < 100 ps with ≈ 95% efficiency.',
    },
    {
      title: 'Wikipedia, "Photosynthetic reaction centre"',
      url: 'https://en.wikipedia.org/wiki/Photosynthetic_reaction_centre',
      detail: 'Primary charge separation in ≈ 10 ps; the Z-shaped redox diagram from H₂O to NADP⁺.',
    },
    {
      title: 'Wikipedia, "Photosynthesis"',
      url: 'https://en.wikipedia.org/wiki/Photosynthesis',
      detail: 'Typical efficiency 3-6%; 1-2% of absorbed light re-emitted as fluorescence.',
    },
    {
      title: '"Proton motive force partitioning links energy and redox balance to photoprotection and carbon gain" (2026), Frontiers in Plant Science, PMC12996068',
      url: 'https://doi.org/10.3389/fpls.2026.1779050',
      detail: '≈ 3 H⁺ per electron with the full Q cycle; plant c-ring ≈ 14 so ≈ 4.67 H⁺/ATP; linear flow ≈ 1.3 ATP per NADPH vs ≈ 1.5 demanded; cyclic electron flow; pmf mainly ΔpH in steady light; high light lumen pH ≈ 5.5, stroma ≈ 8.0.',
    },
    {
      title: 'Yang et al. (2020), "Structural basis of redox modulation on chloroplast ATP synthase", Communications Biology 3:482',
      url: 'https://doi.org/10.1038/s42003-020-01221-8',
      detail: 'Cryo-EM of spinach chloroplast ATP synthase resolves the 14 hairpins of the c₁₄ rotor ring.',
    },
    {
      title: 'Wikipedia, "Calvin cycle"',
      url: 'https://en.wikipedia.org/wiki/Calvin_cycle',
      detail: '9 ATP and 6 NADPH per 3 CO₂ (3 ATP and 2 NADPH per CO₂).',
    },
    {
      title: 'Wikipedia, "Great Oxidation Event"',
      url: 'https://en.wikipedia.org/wiki/Great_Oxidation_Event',
      detail: 'Began ≈ 2.46-2.426 billion years ago; caused by cyanobacteria; oxygenic photosynthesis at least 2.45-2.32 Ga, probably 2.7 Ga or earlier.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How large are chloroplasts?"',
      url: 'https://book.bionumbers.org/how-large-are-chloroplasts/',
      detail: 'Light reactions in the thylakoid; chloroplasts probably descend from engulfed cyanobacteria.',
    },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 11, Machines in membranes' },
    { title: 'Alberts et al., Molecular Biology of the Cell, 6th ed.', detail: 'Ch. 14, Energy conversion: mitochondria and chloroplasts (Z scheme, plastoquinone, plastocyanin, cyclic photophosphorylation)' },
  ],
}
