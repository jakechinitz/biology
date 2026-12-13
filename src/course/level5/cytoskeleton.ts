import { fmt, num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** Actin subunits per µm of filament (≈ 370, BNID 110645; 2.7 nm per subunit). */
const ACTIN_PER_UM = 370
/** Tubulin dimers per µm of microtubule (BNID 104837): 13 protofilaments × 1000 nm / 8 nm. */
const TUBULIN_PER_UM = 1625

/** Molecules in a volume (µm³) at a concentration (µM). 1 µm³ = 1e-15 L. */
const molecules = (uM: number, um3: number) => uM * 1e-6 * um3 * 1e-15 * AVOGADRO

export const cytoskeleton: Topic = {
  id: 'l5-cytoskeleton',
  level: 5,
  unit: 'filaments',
  title: 'The cytoskeleton',
  summary: 'Three filament systems built from small subunits: actin (7 nm), microtubules (25 nm hollow tubes of 13 protofilaments) and intermediate filaments (10 nm ropes). Two are polar tracks for motors; actin alone can reach 100 µM, enough for half a metre of filament in one cell.',
  prereqs: ['l5-polymer-mechanics', 'l1-protein-structure'],
  minutes: 18,
  why: `A parcel moving down a nerve cell can pass another heading back towards the cell body. How can a motor
tell which way to go? Start with the shape of the pieces that build its track.`,
  body: [
    {
      kind: 'text',
      md: `Look at a cell of your body under a fluorescence microscope (one that makes dye-labelled molecules glow) with its proteins stained, and its interior is
crisscrossed by fibres: a dense web under the outer membrane, long straight cables radiating from near the nucleus, and
tough ropes wrapped around the nucleus. These are the **cytoskeleton**. The word (Paul Wintrebert's "cytosquelette", 1931)
suggests bones, but the fibres behave more like scaffolding that is put up and taken down continuously. Each is a
**polymer** of one kind of globular protein, and the cell keeps a pool of free subunits it can draw on.

The painting below, by David Goodsell, is a drawing of a crowded patch of cytoplasm, not a photograph: the thick tube is a microtubule,
the thinner twisted strands are actin filaments, and the rope is an intermediate filament, among ribosomes and other
proteins.`,
    },
    { kind: 'media', id: 'goodsell-biosites-cytoplasm' },
    {
      kind: 'text',
      md: `Two terms used below. **ATP** is the small molecule that carries energy around the cell (Level 3); **GTP** is its
chemical cousin. A **kDa** (kilodalton) is a thousand daltons, where one dalton is about the mass of a hydrogen atom; a
typical protein is about 30 kDa. **Motor proteins** are enzymes that walk along filaments carrying loads (later in this
level). There are three filament systems:

| | Actin filaments | Microtubules | Intermediate filaments |
|---|---|---|---|
| Subunit | actin, about 42 kDa, binds ATP | αβ-tubulin dimer, about 2 × 50 kDa, binds GTP | many proteins (about 70 human genes) |
| Diameter | about 7 nm, two twisted strands | about 25 nm, a hollow tube of usually 13 protofilaments | about 10 nm, a rope |
| Length per subunit | about 2.7 nm (370 per µm) | 8 nm per dimer per protofilament (1,625 dimers per µm) | |
| Persistence length | about 10-18 µm | about 1-10 mm | |
| Polarity | barbed (+) and pointed (−) ends | plus and minus ends | none |
| Motors | myosins | kinesins and dyneins | none |`,
    },
    {
      kind: 'text',
      md: `**Actin.** One of the most abundant proteins in eukaryotic cells (cells with a nucleus, like ours and yeast's): 1-5% of all protein in most cells, about 10% in
muscle, at concentrations that can exceed 100 µM. Animal and amoeba actins are about 80% identical despite roughly a
billion years of separate evolution, a sign of how many partners each surface has to fit. The filament is two strands
of subunits wound around each other. Bundled, it makes the stiff cores of microvilli, the finger-like projections on gut cells; branched into a mesh, it pushes the
front of a crawling cell; crosslinked under the membrane, it forms the **cortex** that sets a cell's shape and tension.`,
    },
    {
      kind: 'text',
      md: `**Microtubules.** Tubulin dimers stack head to tail into **protofilaments**, and usually 13 protofilaments close
into a tube about 25 nm wide with a hollow centre about 15 nm across. Thirteen protofilaments of 8 nm dimers make
$13 \\times 1000/8 = 1{,}625$ dimers per micron. Because a tube is stiff for its mass (Level 5's previous topic: stiffness
grows as radius to the fourth), microtubules act as struts and long-distance roads, and they form the **mitotic spindle** (the machine that pulls
duplicated chromosomes apart when a cell divides), **cilia** (beating hairs on cell surfaces) and the core of axons (the long
cables of nerve cells). Most have their minus ends anchored at the **centrosome**, a small protein structure near the nucleus that
starts new microtubules, and their plus
ends pointing out toward the cell edge (in many animal cells; neurons and plant cells organise them differently).`,
    },
    {
      kind: 'text',
      md: `**Intermediate filaments** are named for their diameter, about 10 nm, between the other two. They are a family
rather than one protein: keratins in skin and hair, vimentin in fibroblasts (the cells of connective tissue), desmin in muscle, neurofilaments in axons,
and the **lamins** that line the inside of the nucleus. Their building blocks pair up antiparallel, so the filament has no
polarity, binds no nucleotide and serves as no motor track. They are ropes: they can stretch to several times their
length before breaking, unfolding helices as they go, so they protect cells from being torn.`,
    },
    {
      kind: 'check',
      prompt: `Imagine cutting a microtubule across the middle. Would the two freshly exposed ends have the same
polarity? Trace the orientation of the building blocks on either side.`,
      explanation: `The cut exposes opposite faces of the same repeating arrangement. One fragment gains a new plus end and
the other a new minus end. The orientation of the track survives the cut.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Polarity is what makes a track.** Every actin subunit points the same way in its filament, and so does every
tubulin dimer. The two ends are chemically different, grow at different rates (next topic), and a motor walking on the
lattice can tell forward from back. Actin's ends were named from electron micrographs of filaments decorated with myosin
heads, which look like arrowheads: the **pointed** (−) end and the **barbed** (+) end. A microtubule's plus end exposes
β-tubulin.`,
    },
    {
      kind: 'text',
      md: `**How much is there?** Take a typical mammalian cell of about 3,000 µm³ (a sphere about 18 µm across) with 100 µM actin and about 10 µM tubulin in
microtubules:

- Actin: $100 \\times 10^{-6} \\times 3 \\times 10^{-12}\\ \\text{L} \\times 6.02 \\times 10^{23} \\approx 1.8 \\times 10^8$
  molecules. (Counted directly, a fibroblast from a chicken embryo has about $1.5 \\times 10^8$.) Polymerised end to end at 370 per µm,
  that would be about **0.5 m of filament** in one cell.
- Tubulin: about $1.8 \\times 10^7$ dimers, or about **11 mm** of microtubule at 1,625 per µm.

Not all of it is polymerised. Cells hold a large pool of unpolymerised actin bound to small proteins such as
thymosin-β4 (about 200 µM in some estimates) and profilin (about 10 µM), a reserve that can be released for fast growth.
In fission yeast (*Schizosaccharomyces pombe*, a single-celled fungus), where proteins have been counted, actin is just over a million molecules, about 1% of the proteome (all the cell's protein molecules).`,
    },
    { kind: 'media', id: 'inner-life-of-the-cell' },
    {
      kind: 'text',
      md: `**Bacteria have them too.** The cytoskeleton was long thought to be a eukaryotic invention, but bacteria carry
relatives of all three: **FtsZ**, a tubulin relative, forms the ring that pinches a dividing cell in two; **MreB**, an actin
relative, runs under the membrane and keeps rod-shaped cells rod-shaped; **crescentin** is an intermediate-filament-like
protein that bends the bacterium *Caulobacter crescentus* into its crescent; and **ParM**, built like actin, pushes apart the
copies of plasmids (small extra rings of DNA).
Polymers made from small subunits are an old solution to building at the micron scale.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Animations such as the one above show a few long, tidy filaments in empty space. Real actin filaments are mostly
short: one estimate puts filament ends at about 2 µM against 100 µM actin, which makes the average filament only about
50 subunits long, and they sit in a cytoplasm packed with protein (*The crowded cell*). The filaments
are also constantly turning over: an individual microtubule typically lasts 5-10 minutes, and in a dividing cell some last
less than one. The animation above is a drawing, not footage, and makes exactly this simplification.`,
    },
    {
      kind: 'text',
      md: `The next two topics explain how the filaments grow and shrink and how growing can push. After that come the motors
that walk on them: myosin on actin, kinesin and dynein on microtubules.`,
    },
  ],
  worked: {
    problem: `A mammalian cell of 3,000 µm³ contains actin at 100 µM. If it were all polymerised, how long would the
filaments be laid end to end? Each actin subunit adds about 2.7 nm (370 per µm). What is the mass of a 1 µm filament
(actin about 42 kDa)?`,
    steps: [
      'Volume: $3{,}000$ µm³ $= 3{,}000 \\times 10^{-15}$ L $= 3 \\times 10^{-12}$ L.',
      'Molecules: $100 \\times 10^{-6}\\ \\text{M} \\times 3 \\times 10^{-12}\\ \\text{L} \\times 6.02 \\times 10^{23} \\approx 1.8 \\times 10^8$.',
      'Length: $1.8 \\times 10^8 / 370\\ \\text{per µm} \\approx 4.9 \\times 10^5$ µm $\\approx 0.49$ m.',
      'A 1 µm filament has 370 subunits of 42 kDa: $370 \\times 42 \\approx 15{,}500$ kDa, about 16 MDa, six times an *E. coli* ribosome.',
    ],
    answer: `About half a metre of actin filament inside a cell 18 µm across, if all were polymerised; in reality a
large fraction is held as a monomer reserve. Each micron of filament is a 16 MDa structure assembled from interchangeable
parts.`,
  },
  problems: [
    {
      id: 'subunits-in-filament',
      make(rng) {
        const kind = rng.pick(['actin', 'microtubule'] as const)
        const L = rng.pick([0.5, 1, 2, 5, 10, 20])
        const n = kind === 'actin' ? (L * 1000) / 2.7 : (L * 1000 * 13) / 8
        return {
          kind: 'numeric',
          prompt:
            kind === 'actin'
              ? `How many actin subunits are in an actin filament ${L} µm long? Each subunit adds 2.7 nm to the length.`
              : `How many tubulin dimers are in a microtubule ${L} µm long, with 13 protofilaments of 8 nm dimers?`,
          answer: n,
          unit: kind === 'actin' ? 'subunits' : 'dimers',
          solution:
            kind === 'actin'
              ? `$${fmt(L * 1000)}\\ \\text{nm} / 2.7\\ \\text{nm} \\approx$ ${num(n)} subunits.`
              : `Each protofilament holds $${fmt(L * 1000)}/8 = ${fmt((L * 1000) / 8)}$ dimers; times 13 gives ${num(n, 4)} dimers.`,
        }
      },
    },
    {
      id: 'copy-number',
      make(rng) {
        const protein = rng.pick([
          { name: 'actin', c: rng.pick([20, 50, 100, 200]) },
          { name: 'tubulin', c: rng.pick([5, 10, 20]) },
        ])
        const V = rng.pick([500, 1000, 3000, 5000])
        const n = molecules(protein.c, V)
        return {
          kind: 'numeric',
          prompt: `A cell of volume ${fmt(V)} µm³ contains ${protein.name} at ${protein.c} µM. How many molecules is that?
(1 µm³ $= 10^{-15}$ L, Avogadro's number $6.02 \\times 10^{23}$.)`,
          answer: n,
          unit: 'molecules',
          solution: `$${protein.c} \\times 10^{-6} \\times ${fmt(V)} \\times 10^{-15} \\times 6.02 \\times 10^{23} \\approx$ ${num(n)} molecules.`,
          hint: 'A handy rule: 1 nM in 1 µm³ is about 0.6 molecules.',
        }
      },
    },
    {
      id: 'total-length',
      make(rng) {
        const kind = rng.pick(['actin', 'tubulin'] as const)
        const c = kind === 'actin' ? rng.pick([25, 50, 100]) : rng.pick([5, 10, 20])
        const V = rng.pick([1000, 3000])
        const per = kind === 'actin' ? ACTIN_PER_UM : TUBULIN_PER_UM
        const n = molecules(c, V)
        const mm = n / per / 1000
        return {
          kind: 'numeric',
          prompt: `A ${fmt(V)} µm³ cell has ${c} µM ${kind === 'actin' ? 'actin, all polymerised (370 subunits per µm of filament)' : 'tubulin dimers, all in microtubules (1,625 dimers per µm)'}.
What total length of ${kind === 'actin' ? 'actin filament' : 'microtubule'} is that, in millimetres?`,
          answer: mm,
          unit: 'mm',
          solution: `Molecules: $${c} \\times 10^{-6} \\times ${fmt(V)} \\times 10^{-15} \\times 6.02 \\times 10^{23} = ${fmt(n)}$. Length: $${fmt(n)} / ${fmt(per, 4)} = ${fmt(n / per)}$ µm
$=$ ${num(mm)} mm.`,
        }
      },
    },
    {
      id: 'filament-mass',
      make(rng) {
        const kind = rng.pick(['actin', 'microtubule'] as const)
        const L = rng.pick([1, 2, 5, 10])
        const mda = kind === 'actin' ? (L * ACTIN_PER_UM * 42) / 1000 : (L * TUBULIN_PER_UM * 100) / 1000
        return {
          kind: 'numeric',
          prompt:
            kind === 'actin'
              ? `What is the mass, in MDa, of an actin filament ${L} µm long (370 subunits per µm, 42 kDa each)?`
              : `What is the mass, in MDa, of a microtubule ${L} µm long (1,625 dimers per µm, 100 kDa per αβ dimer)?`,
          answer: mda,
          unit: 'MDa',
          solution:
            kind === 'actin'
              ? `$${L} \\times 370 \\times 42$ kDa $= ${fmt(L * ACTIN_PER_UM * 42)}$ kDa $=$ ${num(mda)} MDa.`
              : `$${L} \\times 1{,}625 \\times 100$ kDa $= ${fmt(L * TUBULIN_PER_UM * 100)}$ kDa $=$ ${num(mda)} MDa.`,
        }
      },
    },
    {
      id: 'no-track',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why are there motor proteins that walk on actin and on microtubules, but none that walk along intermediate filaments?',
          options: [
            'Intermediate filaments are built from antiparallel pairs, so they have no polarity: a motor could not tell forward from back.',
            'Intermediate filaments are too thin for a motor head to bind.',
            'Intermediate filaments are too floppy, so a motor walking on them would fall off at every bend.',
            'Intermediate filaments are found only in the nucleus, where there are no motors.',
          ],
          correct: 0,
          solution: `Directed walking needs a lattice whose subunits all point one way. Actin and microtubules have that (barbed/pointed,
plus/minus); intermediate filaments assemble from antiparallel building blocks and bind no nucleotide. Their job is to
bear tension. (They are 10 nm wide, thicker than actin, and lamins are only one family among many.)`,
        }
      },
    },
    {
      id: 'diameters',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these from thinnest to thickest.',
          items: [
            'DNA double helix',
            'Actin filament (about 7 nm)',
            'Intermediate filament (about 10 nm)',
            'Microtubule (about 25 nm)',
            'Myofibril of a muscle cell (1-2 µm)',
          ],
          solution: 'DNA is thinner than actin; then actin (7 nm) < intermediate filament (10 nm) < microtubule (25 nm) ≪ a myofibril, a bundle of thousands of filaments.',
        }
      },
    },
    {
      id: 'bacterial-relatives',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which pairing of a bacterial protein with its eukaryotic relative and job is correct?',
          options: [
            'FtsZ: a tubulin relative that forms the ring constricting a dividing cell.',
            'FtsZ: an actin relative that keeps rod-shaped cells straight.',
            'MreB: a tubulin relative that forms the bacterial flagellum.',
            'Crescentin: an actin relative that pushes plasmids apart.',
          ],
          correct: 0,
          solution: 'FtsZ is tubulin-like and forms the Z ring; MreB is actin-like and maintains rod shape; crescentin is intermediate-filament-like and curves Caulobacter; ParM is actin-like and segregates plasmids.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Cytoskeleton',
      url: 'https://en.wikipedia.org/wiki/Cytoskeleton',
      detail: 'Microfilaments ≈ 7 nm; intermediate filaments 8-12 nm (≈ 10); microtubules ≈ 23-25 nm, lumen ≈ 15 nm, usually 13 protofilaments; Wintrebert coined "cytosquelette" in 1931.',
    },
    {
      title: 'Wikipedia: Actin',
      url: 'https://en.wikipedia.org/wiki/Actin',
      detail: '≈ 42 kDa; 1-5% of protein in most cells, ≈ 10% in muscle; can exceed 100 µM; barbed and pointed ends named from myosin S1 arrowhead decoration; animal and amoeba actin ≈ 80% identical across ≈ a billion years.',
    },
    {
      title: 'Wikipedia: Microfilament',
      url: 'https://en.wikipedia.org/wiki/Microfilament',
      detail: 'Actin filaments ≈ 7 nm, two strands.',
    },
    {
      title: 'Wikipedia: Microtubule',
      url: 'https://en.wikipedia.org/wiki/Microtubule',
      detail: 'Usually 13 protofilaments; α and β tubulin ≈ 50 kDa each; β-subunits exposed at the plus end; half-life 5-10 min, interpolar spindle microtubules < 1 min.',
    },
    {
      title: 'Wikipedia: Intermediate filament',
      url: 'https://en.wikipedia.org/wiki/Intermediate_filament',
      detail: '≈ 10 nm; ≈ 70 human genes; keratins, vimentin, desmin, neurofilaments, lamins; antiparallel tetramers so no polarity, no nucleotide binding, not motor tracks; stretch several times their length.',
    },
    {
      title: 'Wikipedia: Prokaryotic cytoskeleton',
      url: 'https://en.wikipedia.org/wiki/Prokaryotic_cytoskeleton',
      detail: 'FtsZ (tubulin homologue, Z ring), MreB (actin homologue, rod shape), crescentin (intermediate-filament analogue, Caulobacter crescent), ParM (actin-like, plasmid segregation).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the cell’s filaments?"',
      url: 'https://book.bionumbers.org/what-are-the-sizes-of-the-cells-filaments/',
      detail: 'Microtubule ≈ 25 nm, usually 13 protofilaments, 8 nm tubulin periodicity; actin ≈ 10 µm and microtubule 1-10 mm persistence lengths.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the concentrations of cytoskeletal molecules?"',
      url: 'https://book.bionumbers.org/what-are-the-concentrations-of-cytoskeletal-molecules/',
      detail: 'Fission yeast: just over 10⁶ actin monomers per cell, ≈ 1% of the proteome; actin patches of filaments with 10-100 monomers.',
    },
    {
      title: 'BioNumbers BNID 109293: total cellular actin concentration',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109293',
      detail: '100 µM (Bernstein & Bamburg, J. Neurosci. 2003); with filament ends at 2 µM the average filament has only ≈ 50 subunits.',
    },
    {
      title: 'BioNumbers BNID 110645: average actin filament length in neuron',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110645',
      detail: '0.55 µm = 204 subunits, ≈ 370 subunits per µm.',
    },
    {
      title: 'BioNumbers BNID 104837: tubulin dimers per µm of microtubule',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104837',
      detail: '1,625.',
    },
    {
      title: 'BioNumbers BNID 116360: natural abundance of microtubules',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=116360',
      detail: '≈ 10 µM (Theillet et al., Chem. Rev. 2014).',
    },
    {
      title: 'BioNumbers search "actin concentration" (BNIDs 110230 and 112134)',
      url: 'https://bionumbers.hms.harvard.edu/search.aspx?trm=actin+concentration',
      detail: 'Chicken embryo fibroblast ≈ 1.5 × 10⁸ actin molecules per cell (110230); G-actin 100 µM, profilin 10 µM, thymosin-β4 200 µM (112134).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the power consumption of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-power-consumption-of-a-cell/',
      detail: 'A mammalian cell of ≈ 3,000 µm³ used as the reference volume.',
    },
    {
      title: 'Wikipedia: Myofibril',
      url: 'https://en.wikipedia.org/wiki/Myofibril',
      detail: 'Myofibril diameter 1-2 µm.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the molecular machines of the central dogma?"',
      url: 'https://book.bionumbers.org/how-big-are-the-molecular-machines-of-the-central-dogma/',
      detail: 'E. coli ribosome ≈ 2.5 MDa.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell, 6th ed.', detail: 'Ch. 16, The cytoskeleton.' },
    { title: 'Howard, Mechanics of Motor Proteins and the Cytoskeleton (Sinauer, 2001)', detail: 'Ch. 7-8, structures and mechanics of cytoskeletal filaments.' },
  ],
}
