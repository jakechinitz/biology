import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Foty, Pfleger, Forgacs & Steinberg (1996): surface tensions of chick embryonic tissue aggregates, dyne/cm. */
const TISSUES = [
  { name: 'limb bud mesoderm', sigma: 20.1 },
  { name: 'pigmented epithelium', sigma: 12.6 },
  { name: 'heart', sigma: 8.5 },
  { name: 'liver', sigma: 4.6 },
  { name: 'neural retina', sigma: 1.6 },
] as const

export const adhesion: Topic = {
  id: 'l6-adhesion',
  level: 6,
  unit: 'together',
  title: 'Sticking together: adhesion and junctions',
  summary:
    'Cells hold on to each other with a handful of junction types, each a protein bridge tied to a different part of the skeleton. Because like sticks to like, mixed cells sort themselves out the way oil and water separate.',
  prereqs: ['l5-mechanotransduction', 'l1-membrane-proteins'],
  minutes: 22,
  why: `A multicellular body exists only because its cells hold on to each other and to the material around them. The
proteins that do this also seal tissues, carry force, open private channels between neighbours and tell cells where they
are. And a simple physical idea, that cells minimise their contact energy like a liquid, explains how scrambled embryonic
cells unscramble themselves into tissues.`,
  body: [
    {
      kind: 'text',
      md: `**An experiment that looks like magic.** In 1955 Townes and Holtfreter took amphibian embryos, put them in an
alkaline solution that loosened their cells apart, and mixed cells from the three embryonic tissue layers (the outer,
middle and inner sheets of cells an early embryo is built from, the subject of a later topic) together at random. The cells crawled around and re-formed the layers, each in its correct place: outer cells outside, inner cells
inside. Nothing told them where to go except whom they touched. To see how, we need the parts that make cells stick.`,
    },
    {
      kind: 'text',
      md: `**Junctions: protein bridges tied to the skeleton.** Each junction is a membrane protein whose outer part grips a
partner on the next cell (or the material outside cells), and whose inner part is anchored, through adaptor proteins, to a
filament of the **cytoskeleton** (the cell's internal scaffold from Level 5). Which filament it ties to decides what the
junction is for.

| Junction | Bridging protein | Tied inside to | Job |
|---|---|---|---|
| Tight junction | Claudins, occludin, JAM | Actin, via ZO-1 | Seals the gap between cells; fences membrane proteins to one face |
| Adherens junction | Classical cadherins | Actin, via catenins | Holds cells together and passes pulling forces between them |
| Desmosome | Desmogleins, desmocollins (cadherin family) | Keratin intermediate filaments | Spot welds for tissues under stress: skin, heart muscle |
| Gap junction | Connexins | (none) | Opens a channel from one cell's interior into the next |
| Focal adhesion, hemidesmosome | Integrins | Actin, or intermediate filaments | Grips the extracellular matrix |`,
    },
    {
      kind: 'text',
      md: `**Tight junctions** are strands of proteins that run around each cell near its top, like the plastic ring holding a
six-pack together. They stop molecules and ions leaking between cells, so that a sheet of cells, such as the lining of the
gut, controls what crosses it by passing it *through* the cells. They also stop membrane proteins drifting from the top
face of the cell to the sides. Mammals have more than 27 claudins; leaky tissues such as the kidney's proximal tubule
have only two or three strands.`,
    },
    {
      kind: 'text',
      md: `**Cadherins** (named for *calcium-dependent adhesion*) are the main glue between animal cells. The outer part of a
classical cadherin is five similar domains in a row, with calcium ions bound between them that hold the chain stiff; take
the calcium away and the chain goes floppy and lets go. Cadherins mostly bind the *same* kind of cadherin on the
neighbouring cell, so cells carrying one cadherin type cluster together, away from cells carrying another. Humans have
over 100 cadherin types. **E-cadherin** (E for epithelial) holds together **epithelia**, the sheets of tightly joined cells that line
the body's surfaces and cavities; losing it is one of the main
steps by which cancer cells break away and invade.

**Desmosomes** use cadherin relatives too, tied to tough keratin filaments. When they fail, tissues come apart under
load: in pemphigus, the immune system makes antibodies against desmogleins and the skin blisters; mutations in
desmoglein 2 cause a life-threatening disease of heart muscle (arrhythmogenic cardiomyopathy).`,
    },
    {
      kind: 'text',
      md: `**Gap junctions** are different in kind: they connect the insides of two cells directly. Six **connexin** proteins
form a ring with a pore (a *connexon*, or hemichannel) in one cell's membrane; it docks with a connexon on the neighbour,
bridging a gap of 2-4 nm, to make one continuous channel. Humans have 21 connexin genes; connexins are named by mass, so
Cx26 is 26 kDa (a dalton, Da, is about the mass of one hydrogen atom). The pore is roughly 0.8-2 nm wide, enough for ions
and small molecules such as the messengers calcium and IP₃ (generally below about 0.5 kDa in vertebrates, up to about
1.1 kDa in invertebrates) but not for proteins. Coupled cells share their small molecules and their voltage, a theme of
the next topic and of bioelectricity.`,
    },
    {
      kind: 'check',
      prompt: `A dye outside a sheet of cells cannot leak between them. Yet a small dye placed inside one cell reaches
its neighbour. Can both observations be right?`,
      explanation: `Trace each route. The first dye would have to pass the seal of a tight junction. The second can cross
through a gap junction, a channel linking the two interiors. A sheet can be sealed to the outside while
its cells share signals.`,
    },
    {
      kind: 'text',
      md: `**The extracellular matrix** (ECM) is the material cells build around themselves: fibres of collagen, the
adhesive proteins fibronectin and vitronectin, and laminin, which forms the thin *basement membrane* sheet under every
epithelium. Cells grip it with **integrins**, two-part receptors built from one α and one β chain. Mammals have 18 α and
8 β chains, which pair into 24 different integrins with different tastes in matrix. Many matrix proteins carry the
three-amino-acid motif Arg-Gly-Asp (RGD) that integrins recognise. As the mechanotransduction topic showed, integrins are
switched on from inside by talin ("inside-out" signalling) and send signals in when they bind ("outside-in"), so a grip on
the matrix is also a sensor of it.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Adhesion is never just glue. Each junction ties the outside of a cell to a particular filament inside, so tissues
can carry force across many cells (adherens junctions, desmosomes), seal compartments (tight junctions), sense their
surroundings (integrins) and share their contents (gap junctions).`,
    },
    {
      kind: 'text',
      md: `**Cell sorting as a liquid.** Malcolm Steinberg proposed the **differential adhesion hypothesis** in the 1960s:
a clump of mobile, sticky cells behaves like a drop of liquid, and mixed cells sort out the way oil separates from water,
by lowering the total energy of their contacts.

Put it in symbols. Let $W_{AA}$, $W_{BB}$ and $W_{AB}$ be the work needed to pull apart a unit area of contact between two
A cells, two B cells, or an A and a B cell. A liquid's **surface tension** $\\sigma$ (energy per area of exposed
surface) is half its work of cohesion, so $\\sigma_A = W_{AA}/2$ and $\\sigma_B = W_{BB}/2$. The tension of an A-B interface is

$$\\gamma_{AB} = \\frac{W_{AA} + W_{BB}}{2} - W_{AB}.$$

Take A to be the stickier type, $W_{AA} > W_{BB}$. Then:

- If $W_{AB}$ is larger than the average of $W_{AA}$ and $W_{BB}$, $\\gamma_{AB} < 0$: mixing lowers the energy and the cells
  intermix.
- If $W_{AB}$ lies between $W_{BB}$ and that average, B spreading over A lowers the energy (the spreading coefficient
  $\\sigma_A - \\sigma_B - \\gamma_{AB} = W_{AB} - W_{BB}$ is positive): **A ends up inside, wholly enveloped by B**.
- If $W_{AB} < W_{BB}$, B only partly covers A, and with very weak $W_{AB}$ the two form separate clumps.

The rule to keep: **the tissue with the lower surface tension envelops the one with the higher**.`,
    },
    {
      kind: 'text',
      md: `**Measuring it.** Foty, Pfleger, Forgacs and Steinberg (1996) squeezed round aggregates of chick embryo cells
between parallel plates. The aggregates behaved for a time as viscous liquids, and the force needed gave their surface
tension. (1 dyne/cm, the unit they used, equals 1 mN/m.)

| Tissue | Surface tension (dyne/cm) |
|---|---|
| Limb bud mesoderm (inner tissue of the early limb) | 20.1 |
| Pigmented epithelium | 12.6 |
| Heart | 8.5 |
| Liver | 4.6 |
| Neural retina | 1.6 |

In mixing experiments each tissue enveloped every tissue above it in the table, exactly the order the surface tensions
predict. Later, Foty and Steinberg (2005) gave L cells (a mouse cell line), which normally make no cadherin, controlled amounts of N-, P-
or E-cadherin, and found that aggregate surface tension rose linearly with the amount of cadherin.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Surface tension" of a tissue is not only adhesion. Maître and colleagues (2012), working on zebrafish embryo
cells, found that the tension of the actin cortex (the layer of actin under the membrane) mainly decides how far a contact
spreads, and that E-cadherin's main role is to couple the cortices of the two cells mechanically. The liquid picture
survives, but $W$ should be read as an effective energy that includes cortical tension, not just the binding energy of
adhesion proteins.`,
    },
  ],
  worked: {
    problem: `Steinberg measured tissue surface tension by compressing aggregates. A related way to see what the number
means is the **Laplace pressure**: a liquid drop of radius $R$ with surface tension $\\sigma$ has an internal pressure
$\\Delta P = 2\\sigma/R$ above its surroundings. What is $\\Delta P$ for a 200 µm-radius aggregate of limb bud mesoderm
($\\sigma = 20.1$ dyne/cm) and of neural retina ($\\sigma = 1.6$ dyne/cm)?`,
    steps: [
      'Convert: 1 dyne/cm = 1 mN/m = $10^{-3}$ N/m, so $\\sigma = 0.0201$ N/m and $0.0016$ N/m. $R = 200$ µm $= 2 \\times 10^{-4}$ m.',
      'Limb bud: $\\Delta P = 2 \\times 0.0201 / (2 \\times 10^{-4}) \\approx 201$ Pa.',
      'Neural retina: $\\Delta P = 2 \\times 0.0016 / (2 \\times 10^{-4}) = 16$ Pa.',
    ],
    answer: `About 200 Pa versus 16 Pa: a factor of 12.6, the ratio of the surface tensions. Both are tiny next to
atmospheric pressure (about $10^5$ Pa), but they are what drives the slow, liquid-like rounding up and spreading of
cell aggregates.`,
  },
  problems: [
    {
      id: 'envelopment-order',
      make(rng) {
        const chosen = rng.shuffle([...TISSUES]).slice(0, rng.pick([3, 4]))
        const ordered = [...chosen].sort((a, b) => b.sigma - a.sigma)
        return {
          kind: 'order',
          prompt: `Aggregates of these chick embryo tissues are mixed. Order them from the innermost tissue to the outermost, using their
surface tensions: ${chosen.map((t) => `${t.name} (${t.sigma} dyne/cm)`).join(', ')}.`,
          items: ordered.map((t) => `${t.name[0].toUpperCase()}${t.name.slice(1)}`),
          solution: 'The tissue with the lower surface tension spreads over the one with the higher, so the highest tension ends up in the middle.',
        }
      },
    },
    {
      id: 'who-envelops',
      make(rng) {
        const [x, y] = rng.shuffle([...TISSUES])
        const outer = x.sigma < y.sigma ? x : y
        const inner = outer === x ? y : x
        return {
          kind: 'choice',
          prompt: `An aggregate of chick ${x.name} (surface tension ${x.sigma} dyne/cm) is placed against one of ${y.name} (${y.sigma} dyne/cm). What happens, given time?`,
          options: [
            `The ${outer.name} spreads over and envelops the ${inner.name}.`,
            `The ${inner.name} spreads over and envelops the ${outer.name}.`,
            'The two tissues intermix into a uniform salt-and-pepper aggregate.',
            'The two aggregates repel each other and never touch.',
          ],
          correct: 0,
          solution: `Lower surface tension envelops higher: ${outer.name} (${outer.sigma}) covers ${inner.name} (${inner.sigma}), as Foty and colleagues observed.`,
        }
      },
    },
    {
      id: 'interfacial-tension',
      make(rng) {
        const waa = rng.pick([6, 8, 10, 12])
        const wbb = rng.pick([2, 3, 4])
        const wab = rng.pick([1, 2, 3, 4, 5, 6])
        const gamma = (waa + wbb) / 2 - wab
        const g = gamma === 0 ? null : gamma
        const wabUsed = g === null ? wab + 0.5 : wab
        const gammaUsed = (waa + wbb) / 2 - wabUsed
        return {
          kind: 'numeric',
          prompt: `Two cell types have works of adhesion (energy per area, arbitrary units) $W_{AA} = ${waa}$, $W_{BB} = ${wbb}$ and
$W_{AB} = ${wabUsed}$. What is the A-B interfacial tension $\\gamma_{AB} = (W_{AA} + W_{BB})/2 - W_{AB}$? (A negative value means mixing is favoured.)`,
          answer: gammaUsed,
          tolerance: 0.02,
          solution: `$\\gamma_{AB} = (${waa} + ${wbb})/2 - ${wabUsed} = ${fmt((waa + wbb) / 2)} - ${wabUsed} =$ ${num(gammaUsed)}.`,
        }
      },
    },
    {
      id: 'sorting-outcome',
      make(rng) {
        const waa = rng.pick([8, 10, 12])
        const wbb = rng.pick([2, 4])
        const avg = (waa + wbb) / 2
        const regime = rng.int(0, 2)
        const wab = regime === 0 ? avg + 1 : regime === 1 ? (wbb + avg) / 2 : wbb / 2
        return {
          kind: 'choice',
          prompt: `Cell types A and B have works of adhesion $W_{AA} = ${waa}$, $W_{BB} = ${wbb}$ and $W_{AB} = ${fmt(wab)}$ (same units). By the
differential adhesion hypothesis, how does a random mixture of A and B cells end up?`,
          options: [
            'The cells stay intermixed, because A-B contacts are favoured.',
            'A cells gather in the middle, completely surrounded by a layer of B cells.',
            'A and B form separate clumps, with B at most partly covering A.',
          ],
          correct: regime,
          solution: `The average of $W_{AA}$ and $W_{BB}$ is ${fmt(avg)}. ${regime === 0 ? `$W_{AB}$ exceeds it, so $\\gamma_{AB} < 0$ and mixing lowers the energy.` : regime === 1 ? `$W_{AB}$ lies between $W_{BB} = ${wbb}$ and ${fmt(avg)}, so B spreads over A: the spreading coefficient $W_{AB} - W_{BB} = ${fmt(wab - wbb)}$ is positive.` : `$W_{AB}$ is below $W_{BB}$, so B cannot spread over A (spreading coefficient $W_{AB} - W_{BB} = ${fmt(wab - wbb)}$).`}`,
        }
      },
    },
    {
      id: 'laplace',
      make(rng) {
        const t = rng.pick([...TISSUES])
        const R = rng.pick([100, 150, 200, 250, 300])
        const dP = (2 * t.sigma * 1e-3) / (R * 1e-6)
        return {
          kind: 'numeric',
          prompt: `An aggregate of chick ${t.name} (surface tension ${t.sigma} dyne/cm) is a sphere of radius ${R} µm. Using the Laplace pressure
$\\Delta P = 2\\sigma/R$, what is the pressure inside it above its surroundings, in pascals? (1 dyne/cm = $10^{-3}$ N/m.)`,
          answer: dP,
          unit: 'Pa',
          solution: `$\\Delta P = 2 \\times ${fmt(t.sigma * 1e-3)}\\ \\text{N/m} / ${fmt(R * 1e-6)}\\ \\text{m} \\approx$ ${num(dP)} Pa.`,
          hint: 'Put σ in N/m and R in metres.',
        }
      },
    },
    {
      id: 'junction-match',
      make(rng) {
        const cases = [
          { q: 'anchors keratin intermediate filaments and is attacked by antibodies in the blistering disease pemphigus', a: 0 },
          { q: 'lets ions and small messengers such as IP₃ pass directly from one cell\'s interior into its neighbour\'s', a: 1 },
          { q: 'seals the space between neighbouring epithelial cells so that molecules cannot leak between them', a: 2 },
          { q: 'grips fibronectin and collagen outside the cell through receptors made of an α and a β chain', a: 3 },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: `Which structure ${c.q}?`,
          options: ['Desmosome', 'Gap junction', 'Tight junction', 'Integrin-based focal adhesion'],
          correct: c.a,
          solution: 'Desmosomes: desmogleins and keratin. Gap junctions: connexin channels. Tight junctions: claudin and occludin seals. Focal adhesions: integrins on the matrix.',
        }
      },
    },
    {
      id: 'gap-junction-size',
      make() {
        return {
          kind: 'choice',
          prompt: 'Two heart muscle cells are coupled by gap junctions. Which of these can pass directly from one to the other through the junction?',
          options: [
            'Calcium ions and the small messenger IP₃.',
            'Insulin, a 5.8 kDa protein hormone.',
            'Messenger RNA molecules.',
            'Whole mitochondria.',
          ],
          correct: 0,
          solution: 'The pore is about 0.8-2 nm wide, passing ions and molecules up to roughly 0.5-1 kDa. Proteins, RNA and organelles are far too big.',
        }
      },
    },
    {
      id: 'calcium',
      make() {
        return {
          kind: 'choice',
          prompt: 'A dish of epithelial cells is rinsed with a solution that binds up all the calcium. Why do the cells round up and come apart?',
          options: [
            'Cadherins need bound calcium to hold their chain of domains stiff; without it they cannot grip their partners.',
            'Calcium is the glue itself: cells stick by calcium bridges between their lipid heads, without proteins.',
            'Without calcium, integrins stop binding collagen, and cell-cell contacts are made only by integrins.',
            'Calcium removal opens gap junctions so wide that the cells lose their contents.',
          ],
          correct: 0,
          solution: 'Cadherin means calcium-dependent adhesion: calcium ions bound between the extracellular domains rigidify them for binding.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Differential adhesion hypothesis',
      url: 'https://en.wikipedia.org/wiki/Differential_adhesion_hypothesis',
      detail: 'Townes and Holtfreter 1955: amphibian germ layers dissociated in alkaline solution reaggregated in their correct positions; Steinberg introduced the hypothesis (1964 on the page; first stated in Science 1963).',
    },
    {
      title: 'Steinberg (1963), "Reconstruction of tissues by dissociated cells", Science 141:401 (PMID 13983728)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/13983728/',
      detail: 'Morphogenetic tissue movements and cell sorting explained in common by differential adhesion.',
    },
    {
      title: 'Foty, Pfleger, Forgacs & Steinberg (1996), "Surface tensions of embryonic tissues predict their mutual envelopment behavior", Development 122:1611 (PMID 8625847)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/8625847/',
      detail: 'Parallel-plate compression; limb bud mesoderm 20.1, pigmented epithelium 12.6, heart 8.5, liver 4.6, neural retina 1.6 dyne/cm; each enveloped by the next; lower surface tension spreads over higher.',
    },
    {
      title: 'Foty & Steinberg (2005), "The differential adhesion hypothesis: a direct evaluation", Dev. Biol. 278:255 (PMID 15649477)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/15649477/',
      detail: 'L cell aggregates expressing N-, P- or E-cadherin: surface tension a direct, linear function of cadherin expression.',
    },
    {
      title: 'Maître et al. (2012), "Adhesion functions in cell sorting by mechanically coupling the cortices of adhering cells", Science 338:253 (PMID 22923438)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22923438/',
      detail: 'Zebrafish progenitors: cortex tension controls contact expansion; E-cadherin mechanically couples the cortices.',
    },
    {
      title: 'Wikipedia: Cadherin',
      url: 'https://en.wikipedia.org/wiki/Cadherin',
      detail: 'Calcium-dependent adhesion; five extracellular repeats binding Ca²⁺; over 100 human cadherins; linked to actin via catenins; cells with one subtype cluster together; E-cadherin suppression in invasion.',
    },
    {
      title: 'Wikipedia: Tight junction',
      url: 'https://en.wikipedia.org/wiki/Tight_junction',
      detail: 'Occludin, claudins, JAM; ZO-1 anchors to actin; barrier and fence functions; over 27 claudins in mammals; leaky proximal tubule has two to three strands.',
    },
    {
      title: 'Wikipedia: Desmosome',
      url: 'https://en.wikipedia.org/wiki/Desmosome',
      detail: 'Desmoglein and desmocollin; keratin intermediate filaments via desmoplakin; tissues under mechanical stress (cardiac muscle, epithelia); pemphigus autoantibodies to desmogleins; arrhythmogenic cardiomyopathy from desmoglein 2 mutations.',
    },
    {
      title: 'Wikipedia: Gap junction',
      url: 'https://en.wikipedia.org/wiki/Gap_junction',
      detail: 'Bridge a 2-4 nm gap; connexon pore about 8-20 Å; generally molecules smaller than 485 Da pass (1,100 Da through invertebrate gap junctions); pass IP₃ and calcium.',
    },
    {
      title: 'Wikipedia: Connexin',
      url: 'https://en.wikipedia.org/wiki/Connexin',
      detail: '21 human connexin genes; six connexins per hemichannel, two hemichannels per channel; named by mass (Cx26 is 26 kDa).',
    },
    {
      title: 'Wikipedia: Integrin',
      url: 'https://en.wikipedia.org/wiki/Integrin',
      detail: '18 α and 8 β subunits, 24 mammalian integrins; ligands fibronectin, vitronectin, collagen, laminin; RGD motif; talin; inside-out and outside-in signalling.',
    },
    {
      title: 'Wikipedia: Insulin',
      url: 'https://en.wikipedia.org/wiki/Insulin',
      detail: 'Molecular mass 5808 Da.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell, 6th ed.', detail: 'Ch. 19, Cell Junctions and the Extracellular Matrix' },
  ],
}
