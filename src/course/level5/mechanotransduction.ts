import { fmt, num } from '../answers'
import { ROOM_TEMPERATURE, kT_pNnm } from '../constants'
import type { Topic } from '../types'

/** kT at room temperature, pN·nm (most single-molecule and patch measurements are made near 22-25 °C). */
const KT = kT_pNnm(ROOM_TEMPERATURE)
/** Stress under a focal adhesion, kPa (Balaban et al. 2001: 5.5 nN/µm²). */
const ADHESION_KPA = 5.5

export const mechanotransduction: Topic = {
  id: 'l5-mechanotransduction',
  level: 5,
  unit: 'cells-move',
  title: 'Cells that feel force',
  summary:
    'Cells turn force into chemistry: Piezo channels open when the membrane is stretched by a few mN/m, talin unfolds at about 5 pN to expose binding sites, and stem cells choose nerve, muscle or bone depending on whether their surface is as soft as brain or as stiff as bone.',
  prereqs: ['l5-cell-crawling', 'l4-signalling'],
  minutes: 24,
  why: `Touch, hearing, the stretch of a filling bladder, blood pressure, and the firmness of the tissue around a cell are all
mechanical signals. Cells read them with molecules that change shape under piconewton forces. The discovery of the Piezo
channels won the 2021 Nobel Prize, and the finding that stiffness alone can steer what a stem cell becomes changed how
people think about tissues, scar and tumours.`,
  body: [
    {
      kind: 'text',
      md: `**Poke a cell.** Press a fine glass pipette gently against a single cell grown in a dish, while recording the electric
current across its membrane, and in many cell types a current flows: ions rush in through channels
that open when the membrane is deformed. That simple experiment, poke and listen, is where the molecular story of touch
began.

**Mechanotransduction** means converting a mechanical stimulus, a push, pull, stretch or stiffness, into a chemical or
electrical signal the cell can act on. The scale of force that matters is set by thermal energy: $kT \\approx 4$ pN·nm, so a
force of a few piconewtons acting over a nanometre or so of shape change is comparable to $kT$ and can tip a protein from one
shape to another.`,
    },
    {
      kind: 'text',
      md: `**Piezo channels.** Ardem Patapoutian's group took a mouse nerve-derived cell line that gave a clear current when poked,
and silenced **72** candidate genes one at a time (switching each off with short RNA molecules that block its message). Silencing one of them abolished the response. They named its protein
**Piezo1**, found a relative, **Piezo2**, by similarity, and reported both in 2010.

The proteins are enormous. Cryo-EM structures (images of frozen molecules from an electron microscope) show three identical
subunits forming a **three-bladed propeller**, each subunit with **38 transmembrane helices**. The blades curve, bending the
surrounding membrane into a dome with a radius of curvature of about 10 nm. When the membrane is stretched, the blades
flatten, a 90 Å (9 nm) internal beam acts as a lever, and the central pore opens to cations (positive ions: Na⁺, K⁺ and
Ca²⁺).`,
    },
    {
      kind: 'text',
      md: `**How much stretch?** Membrane **tension** is force per unit length of membrane edge, in mN/m; usefully, $1$ mN/m $= 1$ pN/nm.
Applying suction or pressure to small patches of cell membrane held in a glass pipette, and imaging how much each patch
curved to work out its tension, Lewis and Grandl found Piezo1 half-open at tensions of about
**1.4-4.7 mN/m**, depending on how the patch was prepared and how much tension it already carried. Bacterial
stretch-activated channels, MscS and MscL, need about 5 and 10 mN/m, and a membrane patch tears at around 10 mN/m. Piezo1
responds to tension far more sensitively than other mechanically activated channels.

The physics of why: if opening increases the channel's area in the membrane plane by $\\Delta A$, tension does work
$\\sigma\\,\\Delta A$ on it. At 2.7 mN/m, an area change of 10 nm² is worth $2.7 \\times 10 = 27$ pN·nm, about $7\\,kT$, enough to
shift the balance between closed and open strongly. Piezo's curved dome bends the surrounding membrane too, a "footprint"
that MacKinnon's group calculated magnifies the effective area change and so the sensitivity.`,
    },
    {
      kind: 'check',
      prompt: `Suppose opening a channel makes its footprint in the membrane smaller. Would stretching the membrane
favour opening this channel?`,
      explanation: `Stretch favours the shape that occupies more area. For this imaginary channel that is the closed shape.
The sign of the area change decides which way the tension biases the switch.`,
    },
    {
      kind: 'text',
      md: `**What Piezos do in the body.**

- **Piezo2** is the main sensor of light touch and of **proprioception**, the sense of where your limbs are. People born
  without working Piezo2 lose much of their sense of touch and vibration and of limb position, and have trouble with
  breathing at birth and with movement. Piezo2 also senses bladder filling at low pressure and stretch in the airways.
- **Piezo1** works in cells that feel flow and stretch: it helps blood vessels develop and red blood cells control their
  volume. Mutations that make it too active cause hereditary xerocytosis, a red blood cell disorder; others cause a
  lymphatic malformation.

David Julius and Ardem Patapoutian shared the **2021 Nobel Prize in Physiology or Medicine** "for their discoveries of
receptors for temperature and touch": Julius for the heat-and-chilli receptor TRPV1, Patapoutian for the Piezo channels.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Piezo1 opens at about **1.4-4.7 mN/m** of tension (1 mN/m = 1 pN/nm); bacterial MscL needs about **10 mN/m**, near
where membranes tear. Each Piezo subunit has **38** transmembrane helices; the dome's radius of curvature is about **10 nm**.`,
    },
    {
      kind: 'text',
      md: `**Grip points that measure force: focal adhesions.** A crawling or spreading cell holds the surface at **focal adhesions**
(*How a cell crawls*): clusters of **integrins**, membrane proteins that bind the extracellular matrix outside, linked inside to
actin by adaptor proteins. Myosin pulls on the actin, so every adhesion is a force-bearing joint, carrying a stress of about
**5.5 nN/µm²**.

The key adaptor is **talin**, a long protein whose tail (the "rod") is a chain of **13 bundles** of helices. Hidden inside
the bundles are **11 binding sites for vinculin**, a protein that adds extra links to actin. Pull on talin and the bundles
unfold one by one, each adding tens of nanometres of length:

- the weakest bundle, R3, unfolds at about **5 pN**;
- others need about 8, 15 or more than 21 pN;
- an unfolded bundle exposes its vinculin sites, vinculin binds and adds more actin links, and the adhesion **reinforces**
  itself where it is pulled hardest.

Del Rio and colleagues showed the exposure directly in 2009 by stretching single talin rods with magnetic tweezers (a magnet pulling on a tiny bead attached to one end of the molecule). Because
bundles unfold and refold as force fluctuates, Yao and colleagues found that talin also acts as a **force buffer**, keeping
the tension on each molecule within a few piconewtons.`,
    },
    {
      kind: 'text',
      md: `**Feeling stiffness.** Stiffness is measured by the **elastic modulus** $E$, the stress (force per area, in pascals) needed
to stretch a material by a given fraction. Brain tissue is around 0.1-1 kPa, muscle around 10 kPa, bone a million kPa. A cell cannot measure $E$ directly. It
pulls on its surroundings with myosin through its adhesions and, in effect, feels how much the matrix gives: on a soft
surface a given pull produces a large deformation and little built-up force; on a stiff one, the force builds quickly and
the adhesions and talin are loaded.

A **stem cell** is an unspecialised cell that can divide and give rise to specialised cell types. In 2006 Adam Engler, Dennis
Discher and colleagues grew **mesenchymal stem cells** (adult stem cells that can become several connective-tissue types) on
gels of controlled stiffness:

| Gel stiffness | Mimics | Cells became |
|---|---|---|
| 0.1-1 kPa | brain | nerve-like (neurogenic): branched, with neuronal markers |
| 8-17 kPa | muscle | muscle-like (myogenic) |
| 25-40 kPa | newly made bone matrix (osteoid, measured at about 27 kPa) | bone-like (osteogenic) |

For comparison, mineralised bone is about $10^6$ kPa. Blocking non-muscle myosin II with the drug blebbistatin abolished all
of this: a cell that cannot pull cannot feel. Over the first week chemical signals could still override the choice, but
after several weeks the cells were committed to the lineage the stiffness had chosen.`,
    },
    {
      kind: 'text',
      md: `**From the adhesion to the nucleus: YAP and TAZ.** How does stiffness reach the genes? In 2011 Sirio Piccolo's group
identified two transcriptional co-activators, **YAP** and **TAZ** (proteins that help switch genes on when they are in the
nucleus), as relays. On stiff matrix, or when a cell is allowed to spread wide, they move into the nucleus and are active; on
soft matrix, or when the cell is confined to a small area, they stay out. This requires the small signalling protein Rho and
tension in the actin-myosin cytoskeleton, and works independently of the Hippo pathway that otherwise controls YAP. YAP/TAZ
were needed for stiffness-driven differentiation of mesenchymal stem cells.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Mechanotransduction works by force changing protein shape. **Channels** (Piezo) open when membrane tension does work on
them; **adhesion proteins** (talin) unfold and expose binding sites; **contractility** (myosin) lets the cell probe stiffness;
and **YAP/TAZ** carry the verdict to the nucleus.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Cells sense stiffness" does not mean they have a stiffness meter. They sense the consequences of pulling: forces on
molecules, how fast they build, and how far things move. Exactly which of these matters most, and how much the gels'
other properties contributed in the classic experiments, is still argued over.`,
    },
  ],
  worked: {
    problem: `A talin rod domain unfolds at 5 pN and lengthens by 35 nm. (a) How much work does the pulling force do as it unfolds, in
pN·nm and in $kT$ ($kT = ${fmt(KT)}$ pN·nm at room temperature)? (b) A channel's in-plane area grows by 10 nm² when it opens in a
membrane at 2.7 mN/m. How much work does tension do on it?`,
    steps: [
      'Work by a constant force over a distance: $W = F\\,\\Delta x = 5 \\times 35 = 175$ pN·nm.',
      `In $kT$: $175 / ${fmt(KT)} \\approx ${fmt(175 / KT)}\\,kT$.`,
      'Tension times area: 2.7 mN/m $= 2.7$ pN/nm, so $W = \\sigma\\,\\Delta A = 2.7 \\times 10 = 27$ pN·nm.',
      `In $kT$: $27 / ${fmt(KT)} \\approx ${fmt(27 / KT)}\\,kT$.`,
    ],
    answer: `About 175 pN·nm (roughly $40\\,kT$) for talin, and 27 pN·nm (roughly $7\\,kT$) for the channel. Both are many times $kT$,
which is why piconewton forces and millinewton-per-metre tensions can reliably switch proteins, while being small enough for the
cell's own motors to generate.`,
  },
  problems: [
    {
      id: 'tension-work',
      make(rng) {
        const sigma = rng.pick([1.4, 2.7, 4.7, 10])
        const dA = rng.pick([5, 10, 20, 40])
        const W = sigma * dA
        return {
          kind: 'numeric',
          prompt: `A mechanosensitive channel's in-plane area grows by ${dA} nm² when it opens, in a membrane under tension ${sigma} mN/m.
How much work does tension do on it, in $kT$? (1 mN/m = 1 pN/nm; $kT = ${fmt(KT)}$ pN·nm.)`,
          answer: W / KT,
          unit: 'kT',
          solution: `$W = \\sigma\\Delta A = ${sigma} \\times ${dA} = ${fmt(W)}$ pN·nm $=$ ${num(W / KT)} $kT$.`,
          hint: 'Convert mN/m to pN/nm first: they are equal.',
        }
      },
    },
    {
      id: 'unfolding-work',
      make(rng) {
        const F = rng.pick([5, 8, 15, 21])
        const dx = rng.pick([30, 35, 40])
        const W = F * dx
        return {
          kind: 'numeric',
          prompt: `A talin bundle unfolds at ${F} pN and adds ${dx} nm to the molecule's length. How much work does the force do, in $kT$
($kT = ${fmt(KT)}$ pN·nm)?`,
          answer: W / KT,
          unit: 'kT',
          solution: `$W = F\\Delta x = ${F} \\times ${dx} = ${W}$ pN·nm $=$ ${num(W / KT)} $kT$.`,
        }
      },
    },
    {
      id: 'force-scale',
      make(rng) {
        const d = rng.pick([0.5, 1, 2, 5])
        const F = KT / d
        return {
          kind: 'numeric',
          prompt: `A protein changes shape by moving part of itself ${d} nm. What force acting over that distance does work equal to $kT$
($kT = ${fmt(KT)}$ pN·nm)? Answer in pN.`,
          answer: F,
          unit: 'pN',
          solution: `$F = kT/d = ${fmt(KT)} / ${d} \\approx$ ${num(F)} pN. Forces of a few pN are enough to bias molecular shapes, which is why molecular motors and adhesions work in this range.`,
        }
      },
    },
    {
      id: 'adhesion-strain',
      make(rng) {
        const E = rng.pick([1, 11, 34])
        const strain = ADHESION_KPA / E
        return {
          kind: 'numeric',
          prompt: `An adhesion pulls on a gel with a stress of about ${ADHESION_KPA} kPa. Treating the gel as linearly elastic, the strain
(fractional stretch) is stress divided by elastic modulus. What strain would result on a gel of ${E} kPa?`,
          answer: strain,
          solution: `$${ADHESION_KPA} / ${E} \\approx$ ${num(strain)}.${strain > 1 ? ' A strain above 1 means the linear picture breaks down: a gel this soft simply cannot sustain the stress, so the cell cannot build up force against it.' : ' A modest strain: the matrix resists, and force builds on the adhesion.'}`,
        }
      },
    },
    {
      id: 'piezo-vs-mscl',
      make(rng) {
        const piezo = rng.pick([1.4, 2.2, 2.7, 4.7])
        const mscl = 10
        const ratio = mscl / piezo
        return {
          kind: 'numeric',
          prompt: `Piezo1 is half-activated at ${piezo} mN/m in one patch configuration; the bacterial channel MscL needs about ${mscl} mN/m.
How many times more tension does MscL need?`,
          answer: ratio,
          unit: '×',
          solution: `$${mscl} / ${piezo} \\approx$ ${num(ratio)}. MscL opens only near the tension at which membranes tear; Piezo1 responds to much gentler stretch.`,
        }
      },
    },
    {
      id: 'engler',
      make(rng) {
        const cases = [
          { E: '0.5 kPa', right: 'Nerve-like (neurogenic)' },
          { E: '11 kPa', right: 'Muscle-like (myogenic)' },
          { E: '34 kPa', right: 'Bone-like (osteogenic)' },
        ] as const
        const c = rng.pick(cases)
        const options = ['Nerve-like (neurogenic)', 'Muscle-like (myogenic)', 'Bone-like (osteogenic)', 'No change: stiffness does not affect lineage']
        return {
          kind: 'choice',
          prompt: `In Engler and colleagues' experiment, mesenchymal stem cells were grown on a gel of ${c.E} with no added chemical signals.
Which lineage did they tend toward?`,
          options,
          correct: options.indexOf(c.right),
          solution: 'Brain-like 0.1-1 kPa gave neurogenic cells, muscle-like 8-17 kPa myogenic, osteoid-like 25-40 kPa osteogenic. Blocking myosin II with blebbistatin abolished the effect.',
        }
      },
    },
    {
      id: 'blebbistatin',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why did blocking non-muscle myosin II stop stem cells from responding to substrate stiffness?',
          options: [
            'Cells sense stiffness by pulling on the matrix; without myosin they cannot pull, so soft and stiff feel the same.',
            'Myosin II is the receptor that binds the gel and measures its modulus directly.',
            'Blebbistatin dissolves the gels, so all cells end up on the same surface.',
            'Myosin II carries YAP into the nucleus along actin filaments.',
          ],
          correct: 0,
          solution: 'Stiffness is felt through the force a cell can build when it pulls. Remove the pulling and the signal is gone.',
        }
      },
    },
    {
      id: 'talin-mechanism',
      make() {
        return {
          kind: 'choice',
          prompt: 'How does pulling on talin strengthen a focal adhesion?',
          options: [
            'Force unfolds talin\'s helix bundles, exposing hidden vinculin binding sites; vinculin binds and adds more links to actin.',
            'Force opens an ion channel in talin, letting calcium in to activate myosin.',
            'Force breaks talin, and the fragments recruit new integrins.',
            'Force pushes talin into the nucleus, where it switches on adhesion genes.',
          ],
          correct: 0,
          solution: 'Del Rio and colleagues stretched single talin rods and saw vinculin bind to the exposed sites: force turned directly into a new binding event.',
        }
      },
    },
    {
      id: 'explain-piezo',
      make() {
        return {
          kind: 'explain',
          prompt: 'In three or four sentences, explain how membrane tension can open an ion channel such as Piezo1.',
          modelAnswer: `Membrane tension is a force per unit length acting in the plane of the membrane. If the open state of a channel takes up more
area in that plane than the closed state, tension does work equal to tension times the area change when the channel opens, which
lowers the energy of the open state. With a few mN/m (a few pN/nm) and an area change of several nm², that work is several kT, enough to
shift the channel strongly toward open. Piezo's curved blades flatten under tension, and the curved membrane footprint around it
increases the effective area change and so its sensitivity.`,
          rubric: [
            'Tension does work equal to tension × in-plane area change',
            'The open state has larger area, so tension favours opening',
            'The work is several kT at physiological tensions (or mentions Piezo\'s flattening dome)',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Nobel Prize in Physiology or Medicine 2021: summary and press release',
      url: 'https://www.nobelprize.org/prizes/medicine/2021/press-release/',
      detail: 'Julius and Patapoutian "for their discoveries of receptors for temperature and touch"; Patapoutian poked cells with a micropipette, silenced 72 candidate genes one by one and identified Piezo1, then Piezo2; Piezo2 essential for touch and proprioception; Julius found TRPV1 using capsaicin.',
    },
    {
      title: 'Coste et al., "Piezo1 and Piezo2 are essential components of distinct mechanically activated cation channels", Science (2010)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3062430',
      detail: 'Rapidly adapting mechanically activated current in a mouse neuroblastoma line; RNAi knockdown identified Piezo1; Piezo2 related; both multipass membrane proteins.',
    },
    {
      title: 'Zhao et al., "Structure and mechanogating mechanism of the Piezo1 channel", Nature (2018)',
      url: 'https://doi.org/10.1038/nature25743',
      detail: 'Three-bladed propeller; 38 transmembrane helices per subunit; 90 Å intracellular beam with lever-like motion connecting blades to the pore.',
    },
    {
      title: 'Lewis & Grandl, "Mechanical sensitivity of Piezo1 ion channels can be tuned by cellular membrane tension", eLife 4:e12088 (2015)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4718726',
      detail: 'Pressure applied to membrane patches in a pipette, patch curvature imaged by DIC and tension from Laplace’s law; T50 2.7 mN/m (cell-attached), 4.7 (inside-out), 1.4-2.2 with prepulse protocols; MscS ≈5 and MscL ≈10 mN/m; lytic tension ≈10 mN/m.',
    },
    {
      title: 'Haselwandter & MacKinnon, "Piezo\'s membrane footprint and its contribution to mechanosensitivity", eLife 7:e41968 (2018)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6317911',
      detail: 'Dome radius of curvature ≈10.2 nm; membrane footprint amplifies tension sensitivity; bending modulus 20 kBT.',
    },
    {
      title: 'Wikipedia, "PIEZO1" and "PIEZO2"',
      url: 'https://en.wikipedia.org/wiki/PIEZO2',
      detail: 'Piezo1: homotrimeric propeller; non-selective cation channel (Na⁺, K⁺, Ca²⁺); vascular development, red cell volume; xerocytosis and lymphatic malformation. Piezo2: light touch, proprioception, bladder filling at low pressure, airway stretch; loss of function causes loss of proprioception, touch and vibration sense, perinatal respiratory distress.',
    },
    {
      title: 'Balaban et al., "Force and focal adhesion assembly", Nat. Cell Biol. (2001)',
      url: 'https://doi.org/10.1038/35074532',
      detail: 'Constant stress of 5.5 ± 2 nN/µm² at focal adhesions.',
    },
    {
      title: 'Yao et al., "The mechanical response of talin", Nat. Commun. 7:11966 (2016)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4941051',
      detail: '13 helical bundles in the rod; 11 vinculin binding sites; R3 unfolds at ≈5 pN; unfolding force groups bounded near 8, 15 and 21 pN; steps of ≈30-40 nm; talin acts as a force buffer keeping force within a few pN.',
    },
    {
      title: 'del Rio et al., "Stretching single talin rod molecules activates vinculin binding", Science (2009)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9339221',
      detail: 'Magnetic tweezers, TIRF and AFM: physiological forces stretch talin rods and expose cryptic vinculin binding sites.',
    },
    {
      title: 'Engler, Sen, Sweeney & Discher, "Matrix elasticity directs stem cell lineage specification", Cell (2006)',
      url: 'https://cmgm-new.stanford.edu/biochem/biosci214/papers/Engler.pdf',
      detail: 'Brain 0.1-1 kPa neurogenic; muscle 8-17 kPa myogenic; crosslinked collagen 25-40 kPa osteogenic; osteoid 27 ± 10 kPa; rigid bone ≈10⁶ kPa; gels of 0.1, 1, 11 and 34 kPa; blebbistatin blocks all elasticity-directed specification; reprogramming possible in the first week, commitment after several weeks.',
    },
    {
      title: 'Dupont et al., "Role of YAP/TAZ in mechanotransduction", Nature (2011)',
      url: 'https://doi.org/10.1038/nature10137',
      detail: 'YAP and TAZ are nuclear relays of ECM rigidity and cell shape; requires Rho and actomyosin tension, independent of Hippo/LATS; required for stiffness-induced MSC differentiation.',
    },
  ],
}
