import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Membrane resistance per µm of leading edge, pN/µm (Mogilner & Edelstein-Keshet 2002, Table 1). */
const EDGE_FORCE = 100
/** Pushing barbed ends per µm of edge in keratocytes (Abraham et al. 1999, via Mogilner & Edelstein-Keshet 2002). */
const BARBED_ENDS = 240
/** Stress under a focal adhesion, nN/µm² (Balaban et al. 2001: 5.5 ± 2). */
const ADHESION_STRESS = 5.5

export const cellCrawling: Topic = {
  id: 'l5-cell-crawling',
  level: 5,
  unit: 'cells-move',
  title: 'How a cell crawls',
  summary:
    'A crawling cell pushes its front forward by growing actin, grips the surface, and pulls its body after it with myosin: protrude, adhere, contract. Fish skin cells do it at 10-20 µm per minute, white blood cells at about 10, fibroblasts at well under 1.',
  prereqs: ['l5-polymerization-force', 'l5-myosin'],
  minutes: 22,
  why: `Bacteria swim, but most of our own cells that move do it by crawling over surfaces: white blood cells hunting
microbes, skin cells closing a wound, nerve tips finding their targets, cancer cells spreading. Crawling has no propeller.
It is built from the pieces of the last few topics, growing filaments that push, motors that pull, and adhesions that grip,
and it shows how those parts add up to a whole cell that goes somewhere.`,
  body: [
    {
      kind: 'text',
      md: `**Watch one first.** The clip below is real footage, filmed on 16 mm film by David Rogers at Vanderbilt in the 1950s:
a **neutrophil**, a white blood cell that hunts bacteria, crawling among red blood cells in a drop of blood, chasing a bacterium
and finally engulfing it. Notice that it has no fixed shape: the front spreads out, the back follows, and it turns whenever
the bacterium does.`,
    },
    { kind: 'media', id: 'neutrophil-chasing-bacterium-rogers' },
    {
      kind: 'text',
      md: `**Three steps, repeated.** Crawling breaks down into a cycle:

1. **Protrude.** The front of the cell pushes out a thin sheet, the **lamellipodium** ("thin foot"), by growing actin
   filaments against the membrane.
2. **Adhere.** Proteins in the membrane, **integrins**, grip the surface (in the body, the extracellular matrix of
   protein fibres around cells) at the front, so the new sheet is anchored.
3. **Contract.** Myosin II motors pull on the actin network behind the front, dragging the cell body forward, while
   adhesions at the rear let go.

Each step is a machine from earlier in this level: the Brownian ratchet pushes, myosin pulls, and the cell regulates where
each one acts.`,
    },
    {
      kind: 'text',
      md: `**The pushing front.** The best-studied crawler is the **fish keratocyte**, a skin cell of fish that crawls to close
wounds. It is shaped like a half moon and glides with almost constant shape, speed and direction. Its lamellipodium
is about 10 µm deep from front to back and only 0.1-0.2 µm thick, and it is packed with actin, around 250 µM in total.

The network is **branched**. A protein complex called **Arp2/3** binds the side of an existing filament and starts a new one
at an angle of about **70°**, so the network becomes a dense, brush-like mesh whose filaments meet the membrane at angles,
their growing (barbed) ends pointing forward. Each filament adds actin subunits at its tip and pushes the membrane by the
Brownian ratchet (*Pushing by growing*).

In 1991 Julie Theriot and Tim Mitchison marked a stripe of actin in a moving keratocyte with a light-activated dye and
watched it. The stripe **stayed still relative to the ground** while the cell moved over it. The network is not dragged
along; it grows at the front, stays put, and is taken apart at the back, a whole sheet of treadmilling actin.`,
    },
    {
      kind: 'text',
      md: `**Is there enough force?** The membrane resists being pushed out: about **100 pN per µm** of leading edge. In
keratocytes there are about **240** filament ends pushing on each µm of edge. So each filament bears about

$$\\frac{100\\ \\text{pN/µm}}{240\\ \\text{per µm}} \\approx 0.4\\ \\text{pN},$$

well below the few piconewtons a single growing filament can produce before it stalls. The front is not short of force; its
speed is limited by how fast actin can be supplied and recycled.`,
    },
    {
      kind: 'text',
      md: `**Gripping and pulling.** Integrins are linked to the actin inside by adaptor proteins such as talin and vinculin,
forming **focal adhesions** in many cells (the next topic opens them up). Measured on patterned elastic surfaces, focal
adhesions carry a nearly constant stress of about **5.5 nN per µm²** (5.5 kPa): the more force an adhesion bears, the
bigger it grows.

Myosin's role differs between cells. Keratocytes keep moving after myosin II is blocked, more slowly and with ragged
shapes, but a stationary keratocyte without myosin cannot break symmetry and start. Adhesion also shapes the cell. In keratocytes, discrete
strong adhesions play only a minor role; in **fibroblasts** (the cells that make connective tissue) they matter much more and
break up the smooth advance of the actin sheet. Mogilner and Keren suggest this is the main reason the two cells look so
different, a hypothesis rather than a settled fact.`,
    },
    {
      kind: 'check',
      prompt: `Imagine a crawling cell on a surface too slippery for its grip proteins to catch. It still builds actin at
the front. What would you see if you marked a spot on that actin?`,
      explanation: `The mark can slide back relative to the surface while the leading edge barely advances. Growth adds length
at the tip. A grip on the ground determines how much of that length turns into forward motion.`,
    },
    {
      kind: 'text',
      md: `**How fast.** Speeds of crawling cells, from cell-biology measurements:

| Cell | Speed |
|---|---|
| Fish keratocytes at their habitat temperatures | 10.8-13.8 µm/min |
| A fast cichlid-fish keratocyte | 0.37 µm/s, about 22 µm/min |
| *Dictyostelium* (a soil amoeba) and neutrophils | about 10 µm/min, roughly one body length per minute |
| Winner of the "World Cell Race" (a human embryonic mesenchymal stem cell) | 5.2 µm/min |
| Mouse 3T3 fibroblasts, fastest conditions | about 40 µm/h (0.67 µm/min) |
| Mouse L929 fibroblasts | 0.49 µm/min |
| Human skin fibroblasts | 0.23 µm/min |

Compare *E. coli* swimming at about 30 µm/s, 1800 µm/min: a bacterium covers about 15 of its body lengths per **second**, a
neutrophil about one of its own per **minute**.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Keratocyte **10-20 µm/min**; neutrophil about **10 µm/min**; fibroblast **0.2-0.7 µm/min**. Lamellipodium about
**10 µm** deep and **0.1-0.2 µm** thick; Arp2/3 branches at about **70°**; about **0.4 pN** per pushing filament; adhesion
stress about **5.5 nN/µm²**.`,
    },
    {
      kind: 'text',
      md: `**Steering by comparing ends.** A neutrophil chasing a bacterium is doing chemotaxis, like *E. coli*, but differently.
Being ten or more microns across and slow, it can compare how strongly receptors (membrane proteins that bind the
attractant) at its front and back are activated and
grow its lamellipodium on the side facing more attractant. *E. coli*, 2 µm long and fast, must compare in time instead
(*Chemotaxis*). The same physics of sensing, at a different size, gives the opposite strategy.

The second clip, also real microscopy, shows a human neutrophil engulfing MRSA bacteria (an antibiotic-resistant strain of
*Staphylococcus aureus*).`,
    },
    { kind: 'media', id: 'neutrophil-phagocytosis-mrsa-niaid' },
    {
      kind: 'callout',
      tone: 'key',
      md: `Crawling = **protrude** (actin polymerisation, branched by Arp2/3) + **adhere** (integrins to the surface) +
**contract** (myosin II pulls, rear adhesions let go). The actin network stays fixed relative to the ground while the cell
moves over it.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The front is not pushed forward by the cell body squeezing cytoplasm into it, and the actin is not carried along
like a tank tread. Filaments grow at the edge and are dismantled behind it, so the network stays still while the cell's
outline advances.`,
    },
  ],
  worked: {
    problem: `A keratocyte's leading edge is 30 µm wide. The membrane resists with about ${EDGE_FORCE} pN per µm of edge, and there are
about ${BARBED_ENDS} growing filament ends per µm. What total force does the edge push with, and how much does each filament carry?
The cell then moves at 12 µm/min: how long does it take to advance its own lamellipodium depth of 10 µm?`,
    steps: [
      `Total force: $${EDGE_FORCE} \\times 30 = ${EDGE_FORCE * 30}$ pN, or ${fmt((EDGE_FORCE * 30) / 1000)} nN.`,
      `Filaments: $${BARBED_ENDS} \\times 30 = ${BARBED_ENDS * 30}$. Force each: $${EDGE_FORCE * 30} / ${BARBED_ENDS * 30} \\approx ${fmt(EDGE_FORCE / BARBED_ENDS)}$ pN.`,
      'Time to advance 10 µm at 12 µm/min: $10/12 \\approx 0.83$ min, about 50 s.',
    ],
    answer: `About 3 nN in total, roughly 0.4 pN per filament, comfortably below a filament's stall force of a few pN. The cell
moves forward by its own lamellipodium depth in under a minute, so the whole actin network is rebuilt about once a minute.`,
  },
  problems: [
    {
      id: 'force-per-filament',
      make(rng) {
        const force = rng.pick([50, 100, 150, 200])
        const ends = rng.pick([100, 150, 240, 300])
        const each = force / ends
        return {
          kind: 'numeric',
          prompt: `The membrane at a cell's leading edge resists with ${force} pN per µm of edge, and ${ends} growing actin filaments push
on each µm. What force, in pN, does each filament carry?`,
          answer: each,
          unit: 'pN',
          solution: `$${force} / ${ends} \\approx$ ${num(each)} pN per filament. A single growing filament can push a few pN before stalling.`,
        }
      },
    },
    {
      id: 'crawl-time',
      make(rng) {
        const speed = rng.pick([0.25, 0.5, 1, 10, 12])
        const dist = rng.pick([50, 100, 500, 1000])
        const hours = dist / speed / 60
        return {
          kind: 'numeric',
          prompt: `A cell crawls steadily at ${speed} µm/min. How many hours does it take to cover ${dist} µm?`,
          answer: hours,
          unit: 'h',
          solution: `$${dist} / ${speed} = ${fmt(dist / speed)}$ min $=$ ${num(hours)} h.`,
        }
      },
    },
    {
      id: 'unit-conversion',
      make(rng) {
        const umPerS = rng.pick([0.1, 0.2, 0.37])
        const perMin = umPerS * 60
        return {
          kind: 'numeric',
          prompt: `A keratocyte moves at ${umPerS} µm/s. What is that in µm per minute?`,
          answer: perMin,
          unit: 'µm/min',
          solution: `$${umPerS} \\times 60 =$ ${num(perMin)} µm/min.`,
        }
      },
    },
    {
      id: 'swim-vs-crawl',
      make(rng) {
        const swim = rng.pick([20, 25, 30])
        const crawl = rng.pick([0.5, 1, 10, 12])
        const ratio = (swim * 60) / crawl
        return {
          kind: 'numeric',
          prompt: `A bacterium swims at ${swim} µm/s; a crawling cell moves at ${crawl} µm/min. How many times faster is the bacterium?`,
          answer: ratio,
          unit: '×',
          hint: `Put both speeds on a one-minute clock before dividing. Which speed must you multiply by 60?`,
          solution: `Put both in µm/min: $${swim} \\times 60 = ${swim * 60}$ µm/min. Ratio $${swim * 60} / ${crawl} =$ ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'adhesion-force',
      make(rng) {
        const area = rng.pick([0.5, 1, 2, 4])
        const F = ADHESION_STRESS * area
        return {
          kind: 'numeric',
          prompt: `Focal adhesions carry a roughly constant stress of about ${ADHESION_STRESS} nN per µm². What force, in nN, does an adhesion
of area ${area} µm² transmit?`,
          answer: F,
          unit: 'nN',
          solution: `$${ADHESION_STRESS} \\times ${area} =$ ${num(F)} nN, thousands of times the force of one motor protein.`,
        }
      },
    },
    {
      id: 'theriot-mitchison',
      make() {
        return {
          kind: 'choice',
          prompt: 'Theriot and Mitchison marked a stripe of actin in the lamellipodium of a moving keratocyte. What did the stripe do?',
          options: [
            'It stayed fixed relative to the substrate while the cell moved forward over it.',
            'It moved forward with the cell at the same speed, like a tank tread.',
            'It moved backward relative to the substrate as fast as the cell moved forward.',
            'It spread out evenly through the cell within a second by diffusion.',
          ],
          correct: 0,
          solution: 'Filaments are built at the front and dismantled at the back, so the network stays still relative to the ground: the cell moves through its own actin.',
        }
      },
    },
    {
      id: 'arp23',
      make() {
        return {
          kind: 'choice',
          prompt: 'What does the Arp2/3 complex do at the front of a crawling cell?',
          options: [
            'It starts new actin filaments as branches at about 70° from existing ones, building a dense pushing mesh.',
            'It caps the growing ends of filaments so they stop pushing on the membrane.',
            'It binds integrins to the surface so the cell can grip.',
            'It is a motor that walks along actin and pulls the rear of the cell forward.',
          ],
          correct: 0,
          solution: 'Arp2/3 nucleates branches on the sides of filaments; capping proteins and myosin are separate players.',
        }
      },
    },
    {
      id: 'crawl-cycle',
      make() {
        return {
          kind: 'order',
          prompt: 'Put one cycle of crawling in order.',
          items: [
            'Actin polymerisation pushes the leading edge forward',
            'New adhesions form under the front and grip the surface',
            'Myosin II contracts the actin network behind the front',
            'Adhesions at the rear release and the cell body moves forward',
          ],
          solution: 'Protrude, adhere, contract, release. In a smoothly gliding keratocyte the steps run continuously at once in different parts of the cell.',
        }
      },
    },
    {
      id: 'explain-sensing',
      make() {
        return {
          kind: 'explain',
          prompt: 'In three or four sentences, explain why a neutrophil can steer by comparing its front with its back, while E. coli has to compare concentrations over time.',
          modelAnswer: `A neutrophil is ten or more microns across and crawls only about one body length a minute, so the concentration
difference between its two ends is larger than what it would see by moving for a few seconds. It can therefore compare receptor
activation at front and back and extend its front toward more attractant. E. coli is only about 2 µm long but swims ten or more
body lengths per second, so the difference across its body is tiny and noisy, while the change over a second of swimming is much
bigger. Size and speed decide which comparison carries more signal.`,
          rubric: [
            'The neutrophil is large and slow, so front-back differences are usable',
            'E. coli is small and fast, so the difference across its body is too small compared with the change over a run',
            'Concludes that the better comparison depends on size relative to distance travelled',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Mogilner & Edelstein-Keshet, "Regulation of actin dynamics in rapidly moving cells: a quantitative analysis", Biophys. J. 83:1237 (2002)',
      url: 'https://personal.math.ubc.ca/~keshet/pubs/ProtrLeah.pdf',
      detail: 'Keratocyte lamellipod length ≈10 µm, thickness 0.1-0.2 µm; Arp2/3 branches at ≈70° (Mullins et al. 1998); membrane resistance ≈100 pN per µm of edge; total lamellipodial actin ≈250 µM; ≈240 barbed ends per µm of edge (Abraham et al. 1999); extension rates of tenths of a micron per second.',
    },
    {
      title: 'Mogilner & Keren, "The shape of motile cells", Current Biology 19:R762 (2009)',
      url: 'https://www.icts.res.in/sites/default/files/The%20Shape%20of%20Motile%20Cells.pdf',
      detail: 'Keratocytes keep nearly constant shape, speed and direction; continue moving after myosin inhibition, more slowly and with less regular shapes; without myosin stationary keratocytes cannot polarise; differences in adhesion underlie keratocyte vs fibroblast shape.',
    },
    {
      title: 'Theriot & Mitchison, "Actin microfilament dynamics in locomoting cells", Nature 352:126 (1991)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=111058',
      detail: 'Photoactivation in goldfish keratocytes: lamellipodial actin stays approximately fixed relative to the substrate as the cell moves over it; rapid turnover (abstract via Europe PMC; BNID 111058).',
    },
    {
      title: 'Balaban et al., "Force and focal adhesion assembly: a close relationship studied using elastic micropatterned substrates", Nat. Cell Biol. (2001)',
      url: 'https://doi.org/10.1038/35074532',
      detail: 'Constant stress of 5.5 ± 2 nN/µm² at focal adhesions; force-dependent modulation on a time scale of seconds.',
    },
    {
      title: 'BioNumbers BNID 106817: speed of fish keratocytes at habitat temperatures (Ream, Theriot & Somero 2003)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=106817',
      detail: 'Mean speeds 11.4, 13.8 and 10.8 µm/min for three fish species.',
    },
    {
      title: 'BioNumbers BNID 110910: speed of keratocyte (Lieber et al. 2013)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110910',
      detail: '0.37 ± 0.02 µm/s, cichlid fish.',
    },
    {
      title: 'BioNumbers BNID 112237, 106808 and 108382: fibroblast speeds',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112237',
      detail: 'Normal human dermal fibroblasts 0.234 µm/min (Liu et al. 2015); mouse L929 0.488 µm/min (BNID 106808); mouse 3T3 maximum ≈40 µm/h (BNID 108382).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do cells move?"',
      url: 'https://book.bionumbers.org/how-fast-do-cells-move/',
      detail: 'Dictyostelium ≈10 µm/min, about one body length per minute, neutrophils very similar; World Cell Race winner 5.2 µm/min; E. coli ≈30 µm/s, ≈15 body lengths per second.',
    },
    {
      title: 'Wikipedia, "Chemotaxis"',
      url: 'https://en.wikipedia.org/wiki/Chemotaxis',
      detail: 'Eukaryotic chemotaxis detects a gradient spatially by comparing receptor activation at the two ends of the cell; E. coli uses temporal sensing.',
    },
  ],
  media: ['neutrophil-chasing-bacterium-rogers', 'neutrophil-phagocytosis-mrsa-niaid'],
}
