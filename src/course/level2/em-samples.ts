import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Absorbed dose per unit electron exposure, MGy per e⁻/Å², for 300 keV electrons in water, from the stopping power
 * (Bwanika et al. 2025: 6.6, 4.5 and 3.8 MGy per e⁻/Å² at 100, 200 and 300 keV).
 */
const MGY_PER_E = 3.8

/** Dose above which acute radiation is almost always lethal to a human, Gy (Wikipedia, "Acute radiation syndrome"). */
const LETHAL_GY = 8

/** Atomic numbers (Wikipedia element pages). */
const ELEMENTS = [
  { name: 'uranium', Z: 92 },
  { name: 'lead', Z: 82 },
  { name: 'osmium', Z: 76 },
]
const LIGHT = [
  { name: 'carbon', Z: 6 },
  { name: 'nitrogen', Z: 7 },
  { name: 'oxygen', Z: 8 },
]

export const emSamples: Topic = {
  id: 'l2-em-samples',
  level: 2,
  unit: 'electrons',
  title: 'Getting a cell into a vacuum',
  summary: 'Electrons need a vacuum, thin samples and contrast, and they destroy what they hit: either fix, stain and slice the cell in plastic, or freeze it into glass faster than ice can form and image it with a few tens of electrons per Å².',
  prereqs: ['l2-electron-optics'],
  minutes: 20,
  why: `An electron microscope could in principle resolve atoms, but a living cell is wet, thick, made of light atoms, and
fragile. Every electron micrograph in biology is the result of a preparation that fought those four problems, and
every preparation leaves fingerprints, some of which were once mistaken for biology. Knowing them is how to read an EM image,
and the cryo route described here is what made single-particle cryo-EM and cryo-tomography possible.`,
  body: [
    {
      kind: 'text',
      md: `Take a drop of pond water with some living cells in it and put it into an electron microscope. The pumps suck
the air out of the column; the water boils away in the vacuum within seconds, the cells shrivel, and the beam then
cooks whatever is left. Getting a cell into an electron microscope without destroying what you want to see is a craft
of its own, and it shapes every electron picture in biology.

Four obstacles stand between a cell and a sharp electron image:

| Obstacle | Why | Consequence |
|---|---|---|
| Vacuum | Electrons scatter off gas molecules, so the column is pumped out | Liquid water evaporates; the cell must be dried or frozen |
| Thickness | Electrons interact strongly with matter | At 50 to 125 kV, biological material much thicker than 150 nm is opaque; sections are cut 30 to 100 nm thick |
| Contrast | Carbon, nitrogen, oxygen and hydrogen scatter electrons weakly | Unstained biology is nearly invisible |
| Damage | Each scattered electron can break bonds and make **radicals** (molecular fragments with an unpaired electron, which react with anything nearby) | Fine detail fades as the image is taken |

Two routes deal with them: the classical one, which replaces water with plastic and stains with heavy metals, and the cryo
route, which keeps the water and freezes it as a glass. (A **section** is a thin slice; a **micrograph** is a photograph
taken through a microscope.)`,
    },
    {
      kind: 'text',
      md: `**The classical route** gives the familiar black-and-white pictures of **organelles**, the membrane-wrapped
compartments inside our cells, such as the nucleus and mitochondria:

1. **Fix.** **Glutaraldehyde**, a small molecule with a reactive group (an aldehyde) at each end, grabs nitrogen-containing
   groups on proteins with each end and so **crosslinks** proteins to one another, like stitching. It kills the cell
   quickly and locks its proteins in place.
2. **Post-fix and stain membranes.** Osmium tetroxide, a compound of the heavy metal osmium, reacts with lipids (the
   oily molecules of membranes), fixing membranes and loading them with metal, so membranes appear black.
3. **Dehydrate and embed.** Water is replaced stepwise by alcohol (ethanol) or acetone, then by liquid epoxy resin, the
   same family as two-part epoxy glue, which is hardened into a plastic block.
4. **Section.** An **ultramicrotome**, a slicing machine with a diamond knife that advances the block a few tens of
   nanometres per stroke, cuts slices 50 to 100 nm thick (30 to 60 nm for the best resolution), like splitting a 0.1 mm
   hair into 2000 slices.
5. **Stain the sections** with uranyl acetate and lead citrate, salts of the heavy metals uranium and lead, which bind to
   proteins, **nucleic acids** (DNA and RNA) and membranes.`,
    },
    {
      kind: 'text',
      md: `Why heavy metals? Every atom has a tiny, positively charged **nucleus** at its centre (not to be confused with a
cell's nucleus), surrounded by a cloud of electrons. Its charge is $Z$ units, where $Z$, the **atomic number**, counts its
protons. An electron flying past a nucleus is pulled off course by that charge, like a comet swinging past the Sun.

Ernest
Rutherford worked out how often such near misses bend a charged particle through a large angle (**Rutherford
scattering**); checked by Geiger and Marsden in 1913, his law makes the rate of large-angle scattering grow as the
**square of the nuclear charge** $Z$.

An osmium
atom ($Z = 76$) therefore scatters roughly $(76/6)^2 \\approx 160$ times more strongly than a carbon atom ($Z = 6$) by this
estimate; the atom's own electrons screen the nucleus and soften the real dependence, but the gap stays large.

Electrons
deflected to high angles are blocked by an **aperture** (a small hole in a metal plate) below the specimen, so stained
regions look dark. What you see is where the metal went.`,
    },
    {
      kind: 'media',
      id: 'mitochondria-tem-howard',
      caption: 'A real transmission electron micrograph of a stained plastic section of lung tissue, showing two mitochondria. The dark lines are membranes loaded with osmium; what you are seeing is metal stain, not the molecules themselves.',
    },
    {
      kind: 'text',
      md: `For isolated particles such as viruses or **purified** proteins (one kind of protein separated from everything else
in the cell) there is a shortcut, **negative staining**: dry them in a 1 to 5% uranyl acetate solution. The stain fills the space around each particle and the particle appears as a light shape
on a dark background, ready to image within minutes, at the cost of flattening and of seeing only the stain's outline.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Chemical fixation can create structures. In the 1950s and 1960s, electron micrographs of bacteria showed folded
membrane pockets, named **mesosomes** in 1960 and credited with roles in **respiration** (burning food with oxygen) and
cell division. By the late 1970s they were found only in chemically fixed cells, and once **cryofixation** (fixing by
ultra-fast freezing, described next) arrived in the 1980s they were generally agreed to be **artefacts**, structures made by
the preparation rather than present in the living cell. Every EM structure should be checked by a second preparation method.`,
    },
    {
      kind: 'text',
      md: `**The cryo route** keeps the water. Freezing water slowly makes ice crystals, which push molecules aside and wreck
fine structure. But crystals take time to organise. Cool water fast enough and its molecules are trapped in the
disordered arrangement of the liquid: a glass, **vitreous ice** (window glass is likewise a liquid frozen before it could
crystallise). Turning water into this glass is **vitrification**.

Jacques Dubochet and colleagues at EMBL, the European
Molecular Biology Laboratory in Heidelberg, made this work in the early 1980s by plunging thin films of sample into liquid
ethane (the gas in camping stoves, liquefied by cold) cooled by liquid nitrogen, and showed vitrified viruses in 1984.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Vitrification needs cooling at roughly **$10^4$ to $10^6$ kelvin per second**. At $10^5$ K/s the 135 K drop from 0 °C
to the −135 °C below which vitreous ice stays glassy takes about 1.4 ms. Plunge freezing achieves this only for specimens a few micrometres thick (at
most tens); **high-pressure freezing**, which squeezes the sample to about two thousand atmospheres as it is cooled so that
ice crystals form less readily, vitrifies samples up to a few hundred micrometres.`,
    },
    {
      kind: 'text',
      md: `Why ethane and not simply liquid nitrogen? Liquid nitrogen sits at its boiling point, so a warm sample plunged into it
is wrapped in a film of nitrogen gas that insulates it (the Leidenfrost effect, as with water skittering on a hot pan).
Liquid ethane, held well below its boiling point, wets the sample and pulls the heat out. Frozen thin films (under about
500 nm) go straight into the microscope at liquid-nitrogen temperature; thicker vitrified samples are cut into 40 to 200 nm
sections below −135 °C, or thinned with an **ion beam** (a beam of charged atoms that sandblasts material away; the
cryo-tomography topic). Dubochet, Joachim Frank and Richard Henderson
shared the 2017 Nobel Prize in Chemistry "for developing cryo-electron microscopy for the high-resolution structure
determination of biomolecules in solution" (that is, molecules imaged in their own water rather than dried or
crystallised).`,
    },
    {
      kind: 'text',
      md: `**The dose budget.** The electron beam was long thought to make EM suitable only for dead matter, because it destroys
biological material. Damage is measured by the exposure, in **electrons per square ångström** (e⁻/Å²): $1$ e⁻/Å² is $10^8$
electrons on every square micrometre. In energy terms it is brutal. Absorbed radiation **dose** is measured in **grays**
(Gy): one gray is one joule of energy absorbed per kilogram of material. Each e⁻/Å² of 300 kV electrons deposits about
3.8 MGy (megagrays, millions of grays) in water, and slower electrons deposit more (6.6 MGy at 100 kV).

A whole-body dose above about 8 Gy is almost
always lethal to a person, so a single 40 e⁻/Å² cryo-EM exposure, about 150 MGy, deposits some twenty million lethal doses.`,
    },
    {
      kind: 'text',
      md: `Freezing does not stop the damage, but it slows its consequences: fragments stay in place instead of diffusing away.
Typical exposures in practice:

| Experiment | Total exposure |
|---|---|
| Single-particle cryo-EM image (2011 practice) | 15 to 25 e⁻/Å² |
| Recent single-particle examples, such as apoferritin | Up to about 40 e⁻/Å² and beyond |
| Cryo-tomography tilt series for subtomogram averaging | About 100 to 180 e⁻/Å², spread over all tilts |

(Cryo-tomography, later in this level, images one sample many times while tilting it, to build a 3D picture.) Modern
cameras record the exposure as a movie of many frames, so the first, least-damaged frames carry the finest detail
and later frames, already damaged, are down-weighted.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A dose limit is also a noise limit. At 20 e⁻/Å², a 1 Å² patch of image receives about 20 electrons. Electrons
arrive at random, like raindrops on paving stones, so the count in each patch scatters around its average; for random
arrivals averaging $N$ (**Poisson** counting), that scatter is $\\sqrt{N}$, so the noise is $1/\\sqrt{20} \\approx 22\\%$
of the signal. Light atoms barely change the beam, so their imprint is buried in that
noise. A single image of a single protein is far too noisy to show its atoms; the cure is to average thousands of copies, the
subject of single-particle cryo-EM.`,
    },
    {
      kind: 'text',
      md: `The two routes compared:

| | Classical (fixed, stained, plastic) | Cryo (vitrified) |
|---|---|---|
| What is imaged | Heavy-metal stain bound to structures | The molecules themselves, in their own water |
| Contrast | Strong | Weak, noisy |
| Artefacts | Shrinkage, extraction (molecules washed out), aggregation (molecules clumped) (mesosomes) | Ice crystals if cooled too slowly; thickness limits |
| Best for | Cell and tissue **ultrastructure** (detail finer than a light microscope shows), volume EM of brains | Molecular structures, molecules inside cells |

The next topic follows the classical route to whole-cell pictures and serial sections; the structures unit follows the cryo
route to atomic models.`,
    },
  ],
  worked: {
    problem: `A ribosome about 25 nm across lies in vitreous ice and is imaged with a total exposure of 40 e⁻/Å². How many electrons pass
through its projected area? Using about 3.8 MGy per e⁻/Å² (300 kV), what dose does it absorb, and how does that compare with 8 Gy?
If the exposure is split into 40 movie frames, how many electrons per Å² does each frame carry?`,
    steps: [
      'Projected area: a disk of radius 125 Å, $\\pi \\times 125^2 \\approx 4.9 \\times 10^4$ Å².',
      'Electrons: $4.9 \\times 10^4 \\times 40 \\approx 2.0 \\times 10^6$.',
      'Dose: $40 \\times 3.8 \\approx 150$ MGy, which is $152 \\times 10^6 / 8 \\approx 1.9 \\times 10^7$ times a lethal whole-body dose.',
      'Per frame: $40/40 = 1$ e⁻/Å². Each frame is extremely noisy; the frames are aligned to undo the jiggling the beam itself causes and summed, weighting early frames most.',
    ],
    answer: `About two million electrons and about 150 MGy, some twenty million lethal doses, delivered to a molecule we want to see
atom by atom. That paradox is why cryo-EM had to be built on averaging many molecules.`,
  },
  problems: [
    {
      id: 'electrons-through',
      make(rng) {
        const dNm = rng.pick([10, 15, 25, 30, 60])
        const dose = rng.pick([20, 40, 60])
        const rA = (dNm * 10) / 2
        const answer = Math.PI * rA * rA * dose
        return {
          kind: 'numeric',
          prompt: `A roughly spherical particle ${dNm} nm across is imaged with ${dose} e⁻/Å². About how many electrons pass through its
projected disk?`,
          answer,
          unit: 'electrons',
          solution: `Radius ${rA} Å; area $\\pi \\times ${rA}^2 \\approx ${fmt(Math.PI * rA * rA)}$ Å². Times ${dose} e⁻/Å² gives ${num(answer)} electrons.`,
          hint: '1 nm = 10 Å.',
        }
      },
    },
    {
      id: 'dose-in-gray',
      make(rng) {
        const dose = rng.pick([1, 5, 20, 40, 120])
        const MGy = dose * MGY_PER_E
        const answer = (MGy * 1e6) / LETHAL_GY
        return {
          kind: 'numeric',
          prompt: `Using about ${MGY_PER_E} MGy per e⁻/Å² (300 kV electrons in water), how many times a lethal human whole-body dose
(8 Gy) does an exposure of ${dose} e⁻/Å² deposit in the sample?`,
          answer,
          unit: '×',
          solution: `${dose} × ${MGY_PER_E} = ${fmt(MGy)} MGy $= ${fmt(MGy * 1e6)}$ Gy; divided by 8 Gy gives ${num(answer)}.`,
        }
      },
    },
    {
      id: 'cooling-time',
      make(rng) {
        const rate = rng.pick([1e4, 1e5, 1e6])
        const from = rng.pick([20, 25, 37])
        const to = -135
        const dT = from - to
        const answer = (dT / rate) * 1000
        return {
          kind: 'numeric',
          prompt: `A sample at ${from} °C is plunged into liquid ethane and cools at ${num(rate)} K/s. How many milliseconds does it take to
pass below −135 °C, assuming the rate is constant?`,
          answer,
          unit: 'ms',
          solution: `Drop: ${from} − (−135) = ${dT} K. Time: $${dT}/(${fmt(rate)})$ s = ${num(answer)} ms. Water molecules must not have time to
arrange themselves into crystals in that window.`,
        }
      },
    },
    {
      id: 'sections',
      make(rng) {
        const cellUm = rng.pick([2, 5, 10, 20])
        const t = rng.pick([40, 50, 70, 100])
        const answer = (cellUm * 1000) / t
        return {
          kind: 'numeric',
          prompt: `To reconstruct a cell ${cellUm} µm thick from serial sections ${t} nm thick, how many consecutive sections must be cut and
imaged without losing one?`,
          answer,
          unit: 'sections',
          solution: `${cellUm * 1000} nm / ${t} nm = ${num(answer)} sections. Losing or folding one leaves a gap, which is why volume EM later
images the block face instead.`,
        }
      },
    },
    {
      id: 'z-contrast',
      make(rng) {
        const heavy = rng.pick(ELEMENTS)
        const light = rng.pick(LIGHT)
        const answer = (heavy.Z / light.Z) ** 2
        return {
          kind: 'numeric',
          prompt: `Using Rutherford's rule that large-angle scattering grows as $Z^2$, how many times more strongly does an atom of ${heavy.name}
($Z = ${heavy.Z}$) scatter than one of ${light.name} ($Z = ${light.Z}$)? (An upper estimate: screening by the atom's electrons softens it.)`,
          answer,
          unit: '×',
          solution: `$(${heavy.Z}/${light.Z})^2 = ${fmt(heavy.Z / light.Z)}^2 \\approx$ ${num(answer)}. That is why a thin layer of stain outshines the
protein it is bound to.`,
        }
      },
    },
    {
      id: 'shot-noise',
      make(rng) {
        const dose = rng.pick([10, 20, 40, 60])
        const pixel = rng.pick([0.5, 1, 2])
        const counts = dose * pixel * pixel
        const answer = 100 / Math.sqrt(counts)
        return {
          kind: 'numeric',
          prompt: `An image is recorded with ${dose} e⁻/Å² and pixels ${pixel} Å across (in the specimen). What is the Poisson counting noise
in one pixel, as a percentage of its mean count?`,
          answer,
          unit: '%',
          solution: `Each pixel collects ${dose} × ${pixel}² = ${fmt(counts)} electrons on average. Relative noise $1/\\sqrt{${fmt(counts)}} \\approx$
${num(answer)}%. Bigger pixels average more electrons but blur away detail: the dose budget forces a trade.`,
        }
      },
    },
    {
      id: 'tilt-series',
      make(rng) {
        const { maxTilt, step } = rng.pick([
          { maxTilt: 60, step: 2 },
          { maxTilt: 60, step: 3 },
          { maxTilt: 60, step: 5 },
          { maxTilt: 50, step: 2 },
          { maxTilt: 50, step: 5 },
        ])
        const total = rng.pick([100, 120, 150])
        const n = (2 * maxTilt) / step + 1
        const answer = total / n
        return {
          kind: 'numeric',
          prompt: `A cryo-tomography tilt series runs from −${maxTilt}° to +${maxTilt}° in ${step}° steps, with a total exposure of ${total} e⁻/Å²
shared equally. What exposure does each tilt image get, in e⁻/Å² (to three significant figures)?`,
          answer,
          unit: 'e⁻/Å²',
          // Forgetting the end image changes the answer by 1.6-4%; 0.8% rejects that and still accepts three figures.
          tolerance: 0.008,
          solution: `Number of tilts: ${2 * maxTilt}/${step} + 1 = ${n}. Exposure per image: ${total}/${n} ≈ ${num(answer)} e⁻/Å², a few electrons per
square ångström per picture.`,
          hint: 'Count both ends of the range.',
        }
      },
    },
    {
      id: 'classical-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the classical preparation of a tissue for transmission EM in order.',
          items: [
            'Fix with glutaraldehyde to crosslink proteins',
            'Post-fix with osmium tetroxide to fix and stain membranes',
            'Dehydrate through ethanol or acetone',
            'Infiltrate with epoxy resin and harden',
            'Cut 50 to 100 nm sections with a diamond knife',
            'Stain sections with uranyl acetate and lead citrate',
          ],
          solution: `Proteins are locked first, then lipids; water must be gone before resin can enter; sections can only be cut once the
block is hard, and the final heavy-metal stain goes onto the cut surfaces.`,
        }
      },
    },
    {
      id: 'mesosome',
      make() {
        return {
          kind: 'choice',
          prompt: `Mesosomes, membrane folds seen in chemically fixed bacteria for two decades, were absent from cryofixed cells. What is
the general lesson?`,
          options: [
            'A preparation can create structures, so a feature should be confirmed with an independent method before it is believed.',
            'Cryofixation destroys membrane folds, so chemical fixation is the more faithful method.',
            'Bacteria lose their internal membranes when frozen and regain them when fixed.',
            'Electron microscopy cannot image bacterial membranes at all.',
          ],
          correct: 0,
          solution: `Mesosomes appeared only after chemical fixation damaged the membrane, and vanished with cryofixation and freeze
substitution: an artefact that had been given functions. The same caution applies to any single preparation.`,
        }
      },
    },
    {
      id: 'why-ethane',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why are cryo-EM grids (the small metal-mesh discs, a few millimetres across, that carry the thin film of sample) plunged into liquid ethane rather than straight into liquid nitrogen?',
          options: [
            'Nitrogen at its boiling point forms an insulating gas layer around the sample (Leidenfrost effect); ethane wets it and cools it far faster.',
            'Liquid nitrogen is not cold enough to freeze water.',
            'Ethane reacts with water to form a glass, while nitrogen does not.',
            'Liquid nitrogen would be drawn into the vacuum of the microscope.',
          ],
          correct: 0,
          solution: `Liquid nitrogen (77 K) is plenty cold, but the vapour film slows heat transfer below the rate needed to beat crystal
formation. Ethane, cooled by nitrogen and far from its own boiling point, stays in contact with the sample.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Weizmann Institute, Electron Microscopy Unit, "High Pressure Freezing (HPF)"',
      url: 'https://www.weizmann.ac.il/ChemicalResearchSupport/units/electron-microscopy/methods/high-pressure-freezing-hpf',
      detail: 'Samples frozen at 2,100 bar (about 2,000 atmospheres); the pressure slows ice crystallisation; samples must be thinner than about 200 µm.',
    },
    {
      title: 'Wikipedia, "Ultramicrotomy"',
      url: 'https://en.wikipedia.org/wiki/Ultramicrotomy',
      detail: '50–125 kV electrons cannot pass biological material much thicker than 150 nm; best 30–60 nm; ultrathin sections 50–100 nm; like splitting a 0.1 mm hair into 2000 slices; diamond knife; Epon embedding.',
    },
    {
      title: 'Wikipedia, "Glutaraldehyde"',
      url: 'https://en.wikipedia.org/wiki/Glutaraldehyde',
      detail: 'Five-carbon dialdehyde; amine-reactive crosslinker and fixative; reacts with lysine amines; first of two fixation steps.',
    },
    {
      title: 'Wikipedia, "Osmium tetroxide"',
      url: 'https://en.wikipedia.org/wiki/Osmium_tetroxide',
      detail: 'Widely used TEM stain; lipid stain embedding heavy metal into membranes; cells stained black in epoxy.',
    },
    {
      title: 'Wikipedia, "Uranyl acetate"',
      url: 'https://en.wikipedia.org/wiki/Uranyl_acetate',
      detail: 'Negative stain in 1–5% aqueous solution; samples examined within minutes.',
    },
    {
      title: 'Wikipedia, "Rutherford scattering experiments"',
      url: 'https://en.wikipedia.org/wiki/Rutherford_scattering_experiments',
      detail: 'Scattering proportional to the square of the nuclear charge, confirmed by Geiger and Marsden (1913).',
    },
    {
      title: 'Wikipedia element pages: "Osmium", "Uranium", "Lead", "Carbon"',
      url: 'https://en.wikipedia.org/wiki/Osmium',
      detail: 'Atomic numbers Os 76, U 92, Pb 82, C 6 (N 7 and O 8 likewise).',
    },
    {
      title: 'Wikipedia, "Mesosome"',
      url: 'https://en.wikipedia.org/wiki/Mesosome',
      detail: 'First seen 1953, named 1960; recognised as fixation artefacts by the late 1970s; concluded absent from living cells by the mid to late 1980s with cryofixation and freeze substitution.',
    },
    {
      title: 'Wikipedia, "Cryofixation"',
      url: 'https://en.wikipedia.org/wiki/Cryofixation',
      detail: 'Cooling at 10⁴ to 10⁶ K/s prevents ice crystals; liquid ethane or propane; Leidenfrost vapour film in boiling nitrogen; amorphous ice hard beyond a few micrometres.',
    },
    {
      title: 'Wikipedia, "Cryo-electron microscopy"',
      url: 'https://en.wikipedia.org/wiki/Cryo-electron_microscopy',
      detail: 'Plunge into liquid ethane; 1981 EMBL first vitreous ice; 1984 vitrified viruses; thin films < 500 nm; plunge up to tens of µm, high-pressure freezing up to hundreds of µm; vitreous sections 40–200 nm below −135 °C (devitrification); 2017 Nobel citation.',
    },
    {
      title: 'The Nobel Prize in Chemistry 2017, press release (nobelprize.org)',
      url: 'https://www.nobelprize.org/prizes/chemistry/2017/press-release/',
      detail: 'Dubochet, Frank, Henderson; electron beam destroys biological material; Dubochet vitrified water in the early 1980s.',
    },
    {
      title: 'Karuppasamy et al., "Radiation damage in single-particle cryo-electron microscopy: effects of dose and dose rate", J. Synchrotron Rad. 18, 398 (2011)',
      url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3083915/',
      detail: 'Single-particle exposures 15–25 e⁻/Å²; tomography and helical 40–100 e⁻/Å².',
    },
    {
      title: 'Bwanika, Zhao, Hofer, Sauer & Xu (2025), "Limiting the effects of radiation damage in MicroED through dose selection during data processing", Acta Cryst. D 81:693',
      url: 'https://journals.iucr.org/d/issues/2025/12/00/xh5060/',
      detail: 'Dose from fluence and stopping power; in water, 100, 200 and 300 keV electrons deposit 6.6, 4.5 and 3.8 MGy per e⁻/Å².',
    },
    {
      title: 'Xue et al., "Cryo-electron tomography related radiation-damage parameters for individual-molecule 3D structure determination", Front. Chem. 10, 889203 (2022)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9468540',
      detail: 'Single-particle examples 13–75 e⁻/Å² (apoferritin 40); subtomogram averaging 102–180 e⁻/Å²; only early movie frames used for highest resolution.',
    },
    {
      title: 'Wikipedia, "Acute radiation syndrome"',
      url: 'https://en.wikipedia.org/wiki/Acute_radiation_syndrome',
      detail: 'Anything above 8 Gy almost always lethal even with medical care.',
    },
    {
      title: 'Wikipedia, "Cryogenic electron tomography"',
      url: 'https://en.wikipedia.org/wiki/Cryogenic_electron_tomography',
      detail: 'Tilt series, e.g. −60° to +60° in 3° steps (41 tilts); radiation damage accumulates over the series.',
    },
    {
      title: 'Wikipedia, "Ribosome"',
      url: 'https://en.wikipedia.org/wiki/Ribosome',
      detail: 'Eukaryotic ribosomes 25 to 30 nm in diameter.',
    },
  ],
}
