import { fmt, num } from '../answers'
import { ROOM_TEMPERATURE, kT_pNnm } from '../constants'
import type { Topic } from '../types'

/** kT at room temperature in pN·nm (≈4.1); the bending measurements were made near room temperature. */
const KT = kT_pNnm(ROOM_TEMPERATURE)
/** kT at room temperature in joules. */
const KT_J = KT * 1e-21
/** Free energy of one ATP in kT, the round value used in Level 3 and by Sowa & Berry (≈20 kT). */
const ATP_KT = 20

export const membraneMechanics: Topic = {
  id: 'l5-membrane-mechanics',
  level: 5,
  unit: 'cells-move',
  title: 'Bending membranes: vesicles and endocytosis',
  summary:
    'A lipid bilayer resists bending with a stiffness of about 20 kT, and closing any sphere costs 8πκ, about 500 kT, whatever its size. Clathrin, curved proteins and dynamin pay that bill to pinch off a vesicle every few seconds.',
  prereqs: ['l1-bilayer', 'l5-polymer-mechanics'],
  minutes: 22,
  why: `Cells constantly cut pieces off their own membranes and fuse pieces back on: to take in food and signals, to send out
hormones and neurotransmitters, to recycle receptors. Every one of these events bends a membrane into a small sphere, and
bending costs energy. One beautiful result, that a sphere's bending energy does not depend on its size, tells you why this
needs dedicated machines and how much work they must do.`,
  body: [
    {
      kind: 'text',
      md: `**What gets bent.** A **vesicle** is a small sphere of membrane, typically about 100 nm across, that carries cargo
inside a cell. **Endocytosis** is the cell making vesicles from its outer membrane, swallowing a sip of the outside;
**exocytosis** is the reverse, a vesicle fusing with the outer membrane and emptying outward. The animation below (a
drawing, with far fewer molecules than a real cell) shows vesicles budding and moving inside a white blood cell.`,
    },
    { kind: 'media', id: 'inner-life-of-the-cell' },
    {
      kind: 'text',
      md: `**Bending stiffness.** The previous topic gave filaments a bending stiffness: bending costs energy that grows with the
square of the curvature. A membrane is the same idea in two dimensions. **Curvature** is one over the radius of the circle
that fits the surface, $1/R$; a surface curves in two directions at once, with curvatures $c_1$ and $c_2$. In 1973 Wolfgang
Helfrich wrote the energy per unit area of a bent fluid membrane as

$$\\frac{E}{A} = \\frac{\\kappa}{2}\\,(c_1 + c_2)^2,$$

ignoring two extra terms (a preferred curvature, and a "Gaussian" term that does not change when a closed shape changes
size or shape; it changes only when the membrane's topology changes, as at the moment a vesicle pinches off, and its value is
poorly known, so the numbers below are the bending part alone). $\\kappa$ (kappa) is the **bending modulus**, an energy.

**The sphere.** For a sphere of radius $R$, $c_1 = c_2 = 1/R$, so the energy per area is $\\tfrac{\\kappa}{2}(2/R)^2 = 2\\kappa/R^2$.
Multiply by the area $4\\pi R^2$:

$$E_{\\text{sphere}} = \\frac{2\\kappa}{R^2} \\times 4\\pi R^2 = 8\\pi\\kappa.$$

$R$ cancels. A big sphere is gently curved but has a lot of area; a small one is sharply curved but has little area; the two
effects cancel exactly. Every closed vesicle, 50 nm or 50 µm, costs the same bending energy.`,
    },
    {
      kind: 'text',
      md: `**How stiff is a bilayer?** Rawicz and colleagues (2000) measured $\\kappa$ by sucking giant vesicles, tens of microns
across, into a fine glass pipette and watching how the membrane's thermal wrinkles smoothed out as tension rose. For
phosphatidylcholines (the commonest membrane lipids) with saturated or one-double-bond tails, $\\kappa$ ran from about
$0.56$ to $1.2 \\times 10^{-19}$ J, rising with tail length; with two or more double bonds it fell to about
$0.4 \\times 10^{-19}$ J. Divided by $kT \\approx 4.1 \\times 10^{-21}$ J at room temperature:

| Lipid tails | $\\kappa$ (J) | $\\kappa$ in $kT$ |
|---|---|---|
| Short, saturated | $0.56 \\times 10^{-19}$ | about ${fmt(0.56e-19 / KT_J, 2)} |
| Long, one double bond | $1.2 \\times 10^{-19}$ | about ${fmt(1.2e-19 / KT_J, 2)} |
| Several double bonds | $0.4 \\times 10^{-19}$ | about ${fmt(0.4e-19 / KT_J, 2)} |

So **$\\kappa \\approx 10$-$30\\,kT$**, and 20 kT is a common working value (it is what MacKinnon's group used to model the
Piezo channel in *Cells that feel force*). Then

$$8\\pi\\kappa \\approx 8\\pi \\times 20\\,kT \\approx 500\\,kT,$$

about 25 ATPs' worth at $20\\,kT$ each. That is far beyond thermal fluctuations: a flat membrane will never round off a
vesicle by chance.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Closing a membrane sphere costs $8\\pi\\kappa \\approx 500\\,kT$, independent of its radius. The size of a vesicle is
therefore set not by bending but by the protein coat that shapes it, and by membrane tension, whose cost grows with area.`,
    },
    {
      kind: 'text',
      md: `**Tension adds a size-dependent cost.** If the membrane is under tension $\\sigma$ (energy per area, in mN/m; 1 mN/m is
the same as 1 pN/nm), taking an area $A$ out of it into a vesicle costs about $\\sigma A$. In fast-moving fish skin cells,
membrane tension has been estimated at about 100 pN/µm, which is 0.1 pN/nm. For a 100 nm vesicle, $A = 4\\pi (50)^2 \\approx
31{,}000$ nm², so $\\sigma A \\approx 3100$ pN·nm $\\approx 760\\,kT$, comparable to the bending cost, and ten times larger
vesicles would pay a hundred times more. Tension favours small vesicles and makes endocytosis harder when the membrane is
taut.`,
    },
    {
      kind: 'check',
      prompt: `Compare two spherical buds. One has twice the radius of the other. In this model, which part of the energy
bill rises fourfold?`,
      explanation: `The tension cost follows area, so it quadruples. In the bending term the extra area cancels the smaller
squared curvature. This comparison leaves out the final pinching off of the bud.`,
    },
    {
      kind: 'text',
      md: `**The machine: clathrin-mediated endocytosis.** The best-studied route into the cell uses **clathrin**, a protein shaped
like a three-legged star (a *triskelion*: three heavy chains of about 190 kDa, each with a light chain of about 25 kDa).
Triskelia link into a cage of hexagons and pentagons. A flat sheet of hexagons cannot close; to enclose a sphere the cage
needs **exactly 12 pentagons**, the same rule that holds for a football, whatever the number of hexagons.

Live imaging of mammalian cells, tracking 34 endocytic proteins over about a thousand events each, gives the timeline:

1. **Adaptor proteins** bind cargo receptors (membrane proteins that grab specific molecules to be taken in) and lipids in
   the membrane and recruit clathrin; a **coated pit** forms.
2. The pit deepens into a bud with a maximum size of about **100 nm**. Productive pits took about 93 s on average from
   first appearance to pinching off (minimum 20 s); many short-lived pits are abandoned.
3. Actin polymerisation starts about 20 s before the end, helping pull the bud inward.
4. **Dynamin**, a 96 kDa GTPase (an enzyme that splits GTP, a cousin of ATP), assembles a helical collar around the neck. A
   burst of dynamin peaks 2-4 s before the vesicle separates; GTP splitting tightens the collar until the neck breaks.
5. The coat is removed within seconds (an uncoating helper peaks about 8 s after scission), and the bare vesicle heads for
   an endosome (a sorting compartment).`,
    },
    {
      kind: 'text',
      md: `**Other ways to curve a membrane.** Clathrin is a scaffold, but other proteins bend membranes directly:

- **BAR domains**, banana-shaped protein dimers that bind the membrane with their concave face and impose their curve
  on it (amphiphysin and endophilin are examples).
- **Amphipathic helices**, protein helices with one oily face that dig into one leaflet of the bilayer like a wedge and
  make that side bigger.
- **Crowding**: proteins packed onto one side of a membrane push against each other and bulge it.`,
    },
    {
      kind: 'text',
      md: `**How fast.** Steinman, Brodie and Cohn measured by electron microscopy how fast cultured cells take in membrane.
A macrophage (a white blood cell that eats debris) forms at least **125 vesicles a minute** and internalises an area equal to
its entire surface every **33 minutes**; a mouse fibroblast line (L cells) does so every **125 minutes**. Since the cells do
not shrink, nearly all that membrane must be returned to the surface: membrane is recycled continuously. The next topic
follows it.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Bending modulus **10-30 kT** (about $10^{-19}$ J); any closed vesicle **$8\\pi\\kappa \\approx 500\\,kT$**; clathrin
vesicles about **100 nm**, made in about **a minute and a half**; a macrophage swallows its whole surface area in about
**half an hour**.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Smaller vesicles are not cheaper to bend. The curvature is higher, but the area is smaller, and the two cancel exactly
for a sphere. What does depend on size is tension and the amount of coat protein needed.`,
    },
  ],
  worked: {
    problem: `A membrane has a bending modulus $\\kappa = 20\\,kT$. How much bending energy does it take to close a vesicle of radius
50 nm, and one of radius 5 µm? Express the answers in $kT$, in joules at room temperature ($kT = ${fmt(KT_J / 1e-21, 3)} \\times 10^{-21}$ J),
and in ATPs at $20\\,kT$ each.`,
    steps: [
      'For a sphere the energy per area is $\\tfrac{\\kappa}{2}(2/R)^2 = 2\\kappa/R^2$; the area is $4\\pi R^2$; the product is $8\\pi\\kappa$.',
      `$8\\pi \\times 20 = ${fmt(8 * Math.PI * 20)}\\,kT$, for both radii.`,
      `In joules: $${fmt(8 * Math.PI * 20)} \\times ${fmt(KT_J / 1e-21, 3)} \\times 10^{-21} \\approx ${fmt(8 * Math.PI * 20 * KT_J)}$ J.`,
      `In ATPs: $${fmt(8 * Math.PI * 20)} / 20 \\approx ${fmt((8 * Math.PI * 20) / ATP_KT)}$.`,
    ],
    answer: `About 500 kT, or $2 \\times 10^{-18}$ J, for both: the 5 µm vesicle costs exactly the same to bend as the 50 nm one.
About 25 ATPs' worth, paid by coat assembly, curved proteins and dynamin's GTP splitting.`,
  },
  problems: [
    {
      id: 'vesicle-energy',
      make(rng) {
        const kappa = rng.pick([10, 15, 20, 25, 30])
        const R = rng.pick([20, 50, 100, 500])
        const E = 8 * Math.PI * kappa
        return {
          kind: 'numeric',
          prompt: `A membrane has bending modulus $\\kappa = ${kappa}\\,kT$. How much bending energy, in $kT$, does it take to form a
closed spherical vesicle of radius ${R} nm?`,
          answer: E,
          unit: 'kT',
          solution: `$E = 8\\pi\\kappa = 8\\pi \\times ${kappa} \\approx$ ${num(E)} $kT$. The radius does not enter.`,
          hint: 'Work out the energy per area for a sphere and multiply by its area.',
        }
      },
    },
    {
      id: 'kappa-in-kT',
      make(rng) {
        const kappa = rng.pick([0.4, 0.56, 0.8, 0.9, 1.2])
        const inKT = (kappa * 1e-19) / KT_J
        return {
          kind: 'numeric',
          prompt: `A lipid bilayer's bending modulus is measured as $${kappa} \\times 10^{-19}$ J. How many $kT$ is that at room
temperature ($kT = ${fmt(KT_J / 1e-21, 3)} \\times 10^{-21}$ J)?`,
          answer: inKT,
          unit: 'kT',
          solution: `$${kappa} \\times 10^{-19} / ${fmt(KT_J / 1e-21, 3)} \\times 10^{-21} \\approx$ ${num(inKT)} $kT$.`,
        }
      },
    },
    {
      id: 'tension-cost',
      make(rng) {
        const sigma = rng.pick([0.01, 0.05, 0.1, 0.3])
        const R = rng.pick([25, 50, 100])
        const A = 4 * Math.PI * R * R
        const E = (sigma * A) / KT
        return {
          kind: 'numeric',
          prompt: `A membrane is under tension $\\sigma = ${sigma}$ mN/m (which equals ${sigma} pN/nm). Roughly how much work, in $kT$,
does it take to pull enough membrane out of it to make a vesicle of radius ${R} nm? Use $\\sigma \\times 4\\pi R^2$ and
$kT = ${fmt(KT)}$ pN·nm.`,
          answer: E,
          unit: 'kT',
          solution: `Area $4\\pi \\times ${R}^2 = ${fmt(A)}$ nm². Work $= ${sigma} \\times ${fmt(A)} = ${fmt(sigma * A)}$ pN·nm $=$ ${num(E)} $kT$.
Unlike the bending cost, this grows with $R^2$.`,
        }
      },
    },
    {
      id: 'atp-equivalent',
      make(rng) {
        const kappa = rng.pick([12, 20, 25])
        const atp = rng.pick([18, 20, 25])
        const n = (8 * Math.PI * kappa) / atp
        return {
          kind: 'numeric',
          prompt: `Closing a vesicle in a membrane with $\\kappa = ${kappa}\\,kT$ costs $8\\pi\\kappa$. If one ATP supplies ${atp} $kT$, how
many ATPs' worth of energy is that?`,
          answer: n,
          unit: 'ATP',
          solution: `$8\\pi \\times ${kappa} = ${fmt(8 * Math.PI * kappa)}\\,kT$; divided by ${atp}: ${num(n)} ATPs.`,
        }
      },
    },
    {
      id: 'vesicles-per-surface',
      make(rng) {
        const area = rng.pick([500, 1000, 2000])
        const d = rng.pick([80, 100, 120])
        const perVesicle = Math.PI * (d / 1000) ** 2
        const n = area / perVesicle
        return {
          kind: 'numeric',
          prompt: `Suppose a cell has ${area} µm² of surface membrane. How many spherical vesicles ${d} nm in diameter would it take
to internalise an area equal to the whole surface? (Area of a sphere $= \\pi d^2$.)`,
          answer: n,
          unit: 'vesicles',
          solution: `One vesicle: $\\pi \\times (${d / 1000}\\ \\text{µm})^2 = ${fmt(perVesicle)}$ µm². $${area} / ${fmt(perVesicle)} \\approx$ ${num(n)} vesicles.`,
        }
      },
    },
    {
      id: 'turnover-rate',
      make(rng) {
        const minutes = rng.pick([33, 60, 125])
        const pct = (100 * 60) / minutes
        return {
          kind: 'numeric',
          prompt: `A cell internalises membrane equal to its whole surface area every ${minutes} minutes. What percentage of its surface
area does it take in per hour?`,
          answer: pct,
          unit: '%',
          solution: `$60 / ${minutes} \\times 100\\% \\approx$ ${num(pct)}% per hour. The surface does not shrink, so the membrane must be recycled back.`,
        }
      },
    },
    {
      id: 'size-independence',
      make() {
        return {
          kind: 'choice',
          prompt: 'A vesicle\'s radius is doubled. What happens to the bending energy needed to close it (ignoring tension)?',
          options: [
            'Nothing: the curvature energy per area falls fourfold while the area rises fourfold.',
            'It halves, because the membrane is bent half as sharply.',
            'It quadruples, because there is four times as much membrane.',
            'It falls fourfold, because energy scales with curvature squared.',
          ],
          correct: 0,
          solution: 'Energy per area $\\propto 1/R^2$, area $\\propto R^2$: the product $8\\pi\\kappa$ has no $R$ in it.',
        }
      },
    },
    {
      id: 'twelve-pentagons',
      make() {
        return {
          kind: 'choice',
          prompt: 'A clathrin cage can be built from any number of hexagons. What must every closed cage contain?',
          options: [
            'Exactly 12 pentagons, whatever its size.',
            'A number of pentagons proportional to its surface area.',
            'Equal numbers of pentagons and hexagons.',
            'No pentagons at all, only hexagons arranged in a sphere.',
          ],
          correct: 0,
          solution: 'Hexagons alone tile a flat sheet. Closing a surface into a sphere requires exactly 12 pentagons, as on a football.',
        }
      },
    },
    {
      id: 'endocytosis-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of clathrin-mediated endocytosis in order.',
          items: [
            'Adaptors bind cargo and recruit clathrin to the membrane',
            'The clathrin-coated pit deepens into a bud',
            'Dynamin assembles a collar around the bud\'s neck',
            'GTP hydrolysis by dynamin pinches off the vesicle',
            'The clathrin coat is removed',
            'The vesicle fuses with an endosome',
          ],
          solution: 'Coat assembly and budding take about a minute; dynamin acts in the last seconds; uncoating follows within seconds of scission.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Rawicz, Olbrich, McIntosh, Needham & Evans, "Effect of chain length and unsaturation on elasticity of lipid bilayers", Biophys. J. (2000)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1300937',
      detail: 'Micropipette aspiration of giant vesicles; bending modulus from smoothing of thermal undulations: 0.56 × 10⁻¹⁹ J (diC13:0) to 1.2 × 10⁻¹⁹ J (diC22:1); ≈0.4 × 10⁻¹⁹ J with two or more cis double bonds; area stretch modulus ≈243 mN/m.',
    },
    {
      title: 'Haselwandter & MacKinnon, "Piezo\'s membrane footprint and its contribution to mechanosensitivity", eLife 7:e41968 (2018)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6317911',
      detail: 'Bending modulus used in membrane calculations: 20 kBT.',
    },
    {
      title: 'Keren et al., "Mechanism of shape determination in motile cells", Nature (2008)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2877812',
      detail: 'Membrane tension in motile fish keratocytes on the order of 100 pN/µm.',
    },
    {
      title: 'Wikipedia, "Clathrin"',
      url: 'https://en.wikipedia.org/wiki/Clathrin',
      detail: 'Triskelion of three ≈190 kDa heavy chains, each with a ≈25 kDa light chain; to enclose a vesicle exactly 12 pentagons must be present.',
    },
    {
      title: 'Taylor, Perrais & Merrifield, "A high precision survey of the molecular dynamics of mammalian clathrin-mediated endocytosis", PLoS Biol. 9:e1000604 (2011)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3062526',
      detail: '34 proteins, ≈1000 scission events each; invaginations up to ≈100 nm; scission on average 93 s after inception (minimum 20 s); dynamin burst peaks 2-4 s before scission; final dynamin burst lags actin onset by ≈20 s; GAK peaks ≈8 s after scission.',
    },
    {
      title: 'Wikipedia, "Dynamin"',
      url: 'https://en.wikipedia.org/wiki/Dynamin',
      detail: '96 kDa GTPase; helical polymer around the vesicle neck; constriction on GTP hydrolysis leads to hemifission and scission.',
    },
    {
      title: 'Wikipedia, "BAR domain"',
      url: 'https://en.wikipedia.org/wiki/BAR_domain',
      detail: 'Banana-shaped dimerisation domain binding membranes via its concave face; N-terminal amphipathic helix in N-BAR proteins such as amphiphysin and endophilin.',
    },
    {
      title: 'Steinman, Brodie & Cohn, "Membrane flow during pinocytosis. A stereologic analysis", J. Cell Biol. 68:665 (1976)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2109655',
      detail: 'Macrophages form at least 125 pinocytic vesicles per minute; macrophages and L cells interiorise the equivalent of their surface area every 33 and 125 min; membrane recycled to the surface.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 11, Biological Membranes: Life in Two Dimensions (Helfrich bending energy, 8πκ for a sphere; the Gaussian-curvature term is fixed by topology, by the Gauss-Bonnet theorem)' },
  ],
  media: ['inner-life-of-the-cell'],
}
