import { fmt, num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** Organelle questions: function, answer, and the fixed list of options. */
const ORGANELLES = ['Nucleus', 'Rough endoplasmic reticulum', 'Golgi apparatus', 'Mitochondrion', 'Lysosome']
const FUNCTIONS = [
  { job: 'stores the chromosomes and is where RNA is made and processed', answer: 0 },
  { job: 'carries ribosomes that make secreted and membrane proteins, which are threaded into it as they are made', answer: 1 },
  { job: 'receives proteins in vesicles, modifies their sugar chains in a stack of flattened cisternae, and sorts them', answer: 2 },
  { job: 'makes most of the ATP of an animal cell using a membrane with folded inner surfaces', answer: 3 },
  { job: 'digests worn-out material with dozens of enzymes that work best around pH 4.5-5', answer: 4 },
]

export const cellTour: Topic = {
  id: 'l1-cell-tour',
  level: 1,
  unit: 'cell',
  title: 'A tour of the cell',
  summary:
    'Eukaryotic cells are a thousand or more times bigger than bacteria and divided into membrane-bound compartments, which take up nearly half the volume of a liver cell.',
  prereqs: ['l1-cell-crowding', 'l1-membrane-proteins'],
  minutes: 20,
  why: `A bacterium is one crowded room. A eukaryotic cell, such as yours, a yeast's or a plant's, is a building with
rooms: a nucleus for the genome, a folded factory for proteins, a sorting office, power stations and a recycling plant.
Knowing what each room is, how big it is and why it is walled off gives a map for everything that follows, starting with
the mitochondria in Level 3.`,
  body: [
    {
      kind: 'text',
      md: `**Two kinds of cell.** Every cell is a **prokaryote** (bacteria and archaea) or a **eukaryote** (animals,
plants, fungi and many single-celled organisms). The difference that gives them their names is the nucleus: eukaryotes
keep their DNA inside a membrane envelope; prokaryotes do not. A walled-off compartment inside a eukaryotic cell is
called an **organelle** ("little organ"). Here is the inside of a real one:`,
    },
    {
      kind: 'media',
      id: 'chlamydomonas-cryo-et-foerster',
      caption: 'Real data, not an animation: a 3D cryo-electron tomogram (many electron-microscope images of a frozen cell, combined in a computer; Level 2) of Chlamydomonas, a single-celled green alga. Look for the double membrane around the nucleus and the sheets of endoplasmic reticulum (both explained below), with ribosomes dotted along them.',
    },
    {
      kind: 'text',
      md: `The table compares three cells; HeLa is the standard human cell line, grown in labs since 1951. ER, Golgi and
vacuole are explained below.

| | *E. coli* (prokaryote) | Budding yeast | HeLa (human) |
|---|---|---|---|
| Volume | about 1 µm³ | about 42 µm³ (haploid) | about 2000 µm³ (500-4000) |
| Genome | one circular chromosome, 4.6 Mb | linear chromosomes in a nucleus | linear chromosomes in a nucleus |
| Internal membranes | essentially none | nucleus, ER, Golgi, vacuole, mitochondria | the full set |
| Ribosome | 2.5 MDa | 3.3 MDa | 4.2 MDa |

A HeLa cell has about 2000 times the volume of *E. coli*, and eukaryotic cells are typically $10^3$ to $10^4$ times
larger than prokaryotes. Eukaryotes also have a cytoskeleton of protein filaments (actin about 6-7 nm thick,
intermediate filaments about 10 nm, microtubules 25 nm) that shapes the cell and carries cargo, the subject of Level 5.`,
    },
    {
      kind: 'text',
      md: `**Why build walls?** A cell 20 µm across faces three problems that a bacterium does not.

- **Distance.** A protein takes about 10 s to diffuse across a HeLa cell, a thousand times longer than across a
  bacterium. Gathering the parts of one process into a small compartment keeps them close.
- **Incompatible chemistry.** Digestion needs acid and aggressive enzymes; the **cytosol** (the fluid part of the
  cell, outside all the organelles) must stay near neutral. A lysosome
  keeps pH 4.5-5 inside while the cytosol around it sits at about 7.2.
- **Membrane area.** Many jobs happen *on* membranes: making ATP, making lipids, inserting membrane proteins. Surface
  grows as the square of size and volume as the cube, so a cell 20 times wider than a bacterium has 20 times less outer
  membrane per unit volume. Internal membranes restore it.`,
    },
    {
      kind: 'text',
      md: `**The rooms.** Numbers vary with cell type, so each is given where it was measured.

| Compartment | What it does | Size and share |
|---|---|---|
| **Nucleus** | Holds the chromosomes; RNA is made and processed here | 2-10 µm across; 6-11% of a yeast cell; 5-10% of a liver cell |
| **Endoplasmic reticulum (ER)** | Makes secreted and membrane proteins (rough ER, studded with ribosomes) and lipids | Over 10% of a liver cell's volume; membrane 10-20 times the area of the plasma membrane; tubules 30-100 nm wide |
| **Golgi apparatus** | Modifies sugar chains on proteins and sorts them for delivery | Stacks of 4-8 **cisternae** (flattened membrane sacs, like a stack of pancakes); 40-100 stacks in a mammalian cell |
| **Mitochondria** | Make most of the ATP by oxidising (burning with oxygen) fuel | About 1 µm wide and 2 µm long when discrete, often joined into networks; 10% of HeLa cytoplasm, 22% of a liver cell |
| **Lysosomes** | Digest proteins, lipids and old organelles | 0.1-1.2 µm; several hundred per cell; more than 50 kinds of digestive enzyme |
| **Vacuole** (yeast, plants) | Storage and digestion; the yeast equivalent of lysosomes | 3-14% of a yeast cell |
| **Cytosol** | The crowded fluid of the previous topic, with free ribosomes, metabolism and the cytoskeleton | Roughly half of a liver cell; about 70% of a yeast cell (with unsegmented structures) |`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `In a liver cell the membrane-bound compartments together take up **nearly half the volume**, with mitochondria
alone about **22%**. In rat liver the ER membrane amounts to about **11 m² per millilitre of tissue**, two-thirds of it
studded with ribosomes.`,
    },
    {
      kind: 'text',
      md: `**The secretory route.** A protein destined for outside the cell or for its membrane is threaded into the ER as
the ribosome makes it, about 20-30% of all the cell's proteins. From there it travels in small vesicles to the Golgi,
whose cisternae have an entry (*cis*) face and an exit (*trans*) face, then on to the plasma membrane, a lysosome or a
**secretory granule** (a storage bubble that empties outside the cell on a signal). Each step along the route is more acidic than the last: about pH 7.5 in the ER of HeLa cells and 6.6 in the Golgi, against
7.3 in the cytosol and about 8.0 in the mitochondrial matrix.

The compartments are dynamic. Mitochondria fuse and divide; a yeast cell growing on glucose has about three large,
branched mitochondria, and the same cell on ethanol has 20-30 small ones. Counting "how many" is often a matter of
definition.`,
    },
    {
      kind: 'text',
      md: `**By protein mass, not volume.** A 2016 **proteomic** map of HeLa cells (one that measured every protein it
could detect, by mass spectrometry) weighed each compartment by the protein it contains. All membrane-bound organelles
except the nucleus come to about 16% of the protein mass: mitochondria 6.6%, ER 4.4%, plasma membrane 3.1%, and
endosomes (bubbles carrying material taken in from outside), lysosomes, peroxisomes (small compartments that break down
fatty acids and toxic peroxide) and Golgi much less. Ribosomes alone are about 6%. Most
of a cell's protein is in the cytosol and nucleus, even though the organelles take up much of its volume.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Textbook drawings show one tidy copy of each organelle. Real cells vary: a liver cell is packed with mitochondria
and ER, a resting lymphocyte (a white blood cell of the immune system) is mostly nucleus, and in a fat cell the nucleus is a small fraction. A HeLa cell is a cancer cell line grown
on glass, not a typical human cell. Ask which cell a number came from before using it.`,
    },
    {
      kind: 'text',
      md: `Mitochondria are the odd room out: they have their own DNA and ribosomes and divide on their own, because they
descend from bacteria taken in by an ancestral host cell. Level 3 takes up that story and the machinery in their inner
membrane; Level 5 follows the vesicles and motors that move cargo between the rooms.`,
    },
  ],
  worked: {
    problem: `A lysosome is a sphere 0.5 µm across with an internal pH of 4.7. How many free hydrogen ions does it hold? How
many would the same volume of cytosol at pH 7.2 hold?`,
    steps: [
      'Volume: $\\tfrac{4}{3}\\pi (0.25 \\,\\mu\\text{m})^3 = 0.065$ µm³ $= 6.5 \\times 10^{-17}$ L (1 µm³ = $10^{-15}$ L).',
      'Lysosome: $[\\text{H}^+] = 10^{-4.7} = 2.0 \\times 10^{-5}$ M, so $N = 2.0 \\times 10^{-5} \\times 6.5 \\times 10^{-17} \\times 6.022 \\times 10^{23} \\approx 790$.',
      'Cytosol: $10^{-7.2} = 6.3 \\times 10^{-8}$ M gives $N \\approx 2.5$ in the same volume.',
      'The ratio is $10^{7.2 - 4.7} = 10^{2.5} \\approx 320$.',
    ],
    answer: `About 800 free protons in the lysosome against two or three in the same volume of cytosol. Proton pumps in the
lysosome membrane hold this 300-fold gradient, and they move far more protons than these free ones, because most protons
that enter are soaked up by buffering molecules.`,
  },
  problems: [
    {
      id: 'organelle-volume',
      make(rng) {
        const scenario = rng.pick([
          { cell: 'a haploid yeast cell', volume: 42, part: 'nucleus', percent: rng.pick([6, 8, 11]) },
          { cell: 'a haploid yeast cell', volume: 42, part: 'vacuole', percent: rng.pick([3, 8, 14]) },
          { cell: 'a liver cell', volume: rng.pick([3000, 5000]), part: 'mitochondria', percent: 22 },
          { cell: 'a liver cell', volume: rng.pick([3000, 5000]), part: 'nucleus', percent: rng.pick([5, 8, 10]) },
        ])
        const answer = (scenario.volume * scenario.percent) / 100
        return {
          kind: 'numeric',
          prompt: `Suppose ${scenario.cell} has a volume of ${fmt(scenario.volume)} µm³, and ${scenario.percent}% of that volume is
${scenario.part}. What volume of ${scenario.part} is that, in µm³?`,
          answer,
          unit: 'µm³',
          solution: `${fmt(scenario.volume)} × ${scenario.percent}/100 = ${num(answer)} µm³.`,
        }
      },
    },
    {
      id: 'free-protons',
      make(rng) {
        const diameter = rng.pick([0.2, 0.5, 1])
        const pH = rng.pick([4.5, 4.7, 5, 6.6, 7.2])
        const litres = (4 / 3) * Math.PI * Math.pow(diameter / 2, 3) * 1e-15
        const protons = Math.pow(10, -pH) * litres * AVOGADRO
        return {
          kind: 'numeric',
          prompt: `A spherical compartment ${diameter} µm across has an internal pH of ${pH}. How many free hydrogen ions does it
contain? (1 µm³ = $10^{-15}$ L.)`,
          answer: protons,
          unit: 'ions',
          tolerance: 0.06,
          solution: `Volume: $\\tfrac{4}{3}\\pi(${diameter / 2})^3$ µm³ = ${num(litres)} L. $[\\text{H}^+] = 10^{-${pH}} =$ ${num(Math.pow(10, -pH))} M.
$N = c V N_A \\approx$ ${num(protons)}.`,
          hint: 'pH is minus the log of the molar H⁺ concentration.',
        }
      },
    },
    {
      id: 'ph-ratio',
      make(rng) {
        const pair = rng.pick([
          { high: 'a lysosome (pH 4.7)', low: 'the cytosol (pH 7.2)', a: 4.7, b: 7.2 },
          { high: 'the Golgi of a HeLa cell (pH 6.6)', low: 'its cytosol (pH 7.3)', a: 6.6, b: 7.3 },
          { high: 'the cytosol of a HeLa cell (pH 7.3)', low: 'its mitochondrial matrix (pH 8.0)', a: 7.3, b: 8.0 },
          { high: 'a yeast vacuole (pH 6.0)', low: 'the yeast cytosol (pH 7.0)', a: 6.0, b: 7.0 },
        ])
        const ratio = Math.pow(10, pair.b - pair.a)
        return {
          kind: 'numeric',
          prompt: `How many times higher is the free H⁺ concentration in ${pair.high} than in ${pair.low}?`,
          answer: ratio,
          unit: '×',
          solution: `Each pH unit is a factor of 10: $10^{${fmt(pair.b)} - ${fmt(pair.a)}} = 10^{${fmt(pair.b - pair.a)}} \\approx$ ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'surface-per-volume',
      make(rng) {
        const big = rng.pick([10, 20, 40])
        const small = rng.pick([1, 2])
        const volume = (4 / 3) * Math.PI * Math.pow(big / 2, 3)
        const needed = (volume * 6) / small
        const outer = 4 * Math.PI * Math.pow(big / 2, 2)
        const internal = needed - outer
        return {
          kind: 'numeric',
          prompt: `A spherical cell ${big} µm across wants the same membrane area per unit volume as a sphere ${small} µm across.
For a sphere of diameter $d$, area/volume $= 6/d$. How much internal membrane, in µm², must it add to its outer membrane?`,
          answer: internal,
          unit: 'µm²',
          solution: `Volume: $\\tfrac{4}{3}\\pi (${big / 2})^3 =$ ${num(volume)} µm³. Area needed: × 6/${small} = ${num(needed)} µm².
Outer membrane: $4\\pi(${big / 2})^2 =$ ${num(outer)} µm². Internal: ${num(needed)} − ${num(outer)} ≈ ${num(internal)} µm².`,
        }
      },
    },
    {
      id: 'er-area',
      make(rng) {
        const diameter = rng.pick([15, 20, 25])
        const multiple = rng.pick([10, 15, 20])
        const plasma = Math.PI * diameter * diameter
        const er = plasma * multiple
        return {
          kind: 'numeric',
          prompt: `Treat a cell as a sphere ${diameter} µm across. If its ER membrane has ${multiple} times the area of its plasma
membrane, what is the ER membrane area in µm²?`,
          answer: er,
          unit: 'µm²',
          solution: `Plasma membrane: $\\pi d^2 = \\pi \\times ${diameter}^2 \\approx$ ${num(plasma)} µm². ER: × ${multiple} ≈ ${num(er)} µm².`,
          hint: 'The area of a sphere is $4\\pi r^2 = \\pi d^2$.',
        }
      },
    },
    {
      id: 'which-organelle',
      make(rng) {
        const fn = rng.pick(FUNCTIONS)
        return {
          kind: 'choice',
          prompt: `Which compartment ${fn.job}?`,
          options: ORGANELLES,
          correct: fn.answer,
          solution: `The ${ORGANELLES[fn.answer].toLowerCase()}. Nucleus: genome and RNA. Rough ER: making secreted and membrane proteins.
Golgi: modifying and sorting. Mitochondria: ATP. Lysosomes: acid digestion.`,
        }
      },
    },
    {
      id: 'prokaryote-feature',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which feature is found in eukaryotic cells but not in prokaryotes such as *E. coli*?',
          options: [
            'A nucleus: the chromosomes are enclosed in a double membrane with pores.',
            'Ribosomes that translate mRNA into protein.',
            'A plasma membrane made of a lipid bilayer.',
            'DNA as the genetic material, copied before division.',
          ],
          correct: 0,
          solution: 'All cells have ribosomes, a bilayer membrane and a DNA genome. The membrane-bound nucleus, and the internal membranes that go with it, are what set eukaryotes apart.',
        }
      },
    },
    {
      id: 'why-compartments',
      make() {
        return {
          kind: 'explain',
          prompt: 'Give two distinct physical reasons why a large eukaryotic cell benefits from dividing its interior into membrane-bound compartments, with a number for at least one.',
          modelAnswer: `First, incompatible chemistry: a lysosome keeps its interior at pH 4.5-5, about 300 times more acidic than the
cytosol at 7.2, so its digestive enzymes can work without attacking the rest of the cell. Second, membrane area: surface
grows as size squared but volume as size cubed, so a cell 20 µm across has 20 times less outer membrane per unit volume
than a 1 µm bacterium, and membrane-based jobs such as making ATP, lipids and membrane proteins need the extra area
supplied by the ER (10-20 times the plasma membrane) and the mitochondrial inner membrane. A third reason is distance:
diffusion across 20 µm takes seconds, so concentrating the parts of a process in a small space speeds it up.`,
          rubric: [
            'Gives one reason: separating incompatible chemistry (pH, enzymes)',
            'Gives a second, different reason: membrane area, or keeping reactants close against slow diffusion',
            'Supports at least one reason with a number',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: HeLa',
      url: 'https://en.wikipedia.org/wiki/HeLa',
      detail: 'Immortal cell line derived from cervical cancer cells taken from Henrietta Lacks on 8 February 1951.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is a human cell?"',
      url: 'https://book.bionumbers.org/how-big-is-a-human-cell/',
      detail: 'HeLa ≈ 2000 µm³ (500-4000, BNID 100434).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is a budding yeast cell?"',
      url: 'https://book.bionumbers.org/how-big-is-a-budding-yeast-cell/',
      detail: 'Haploid median 42 µm³ (BNID 100427).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is an E. coli cell and what is its mass?"',
      url: 'https://book.bionumbers.org/how-big-is-an-e-coli-cell-and-what-is-its-mass/',
      detail: 'Volume ≈ 1 µm³.',
    },
    {
      title: 'Wikipedia, "Eukaryote"',
      url: 'https://en.wikipedia.org/wiki/Eukaryote',
      detail: 'Eukaryotic cells about 10,000 times larger than prokaryotic cells by volume; nucleus with pores, endomembrane system, mitochondria, cytoskeleton, linear chromosomes; endosymbiotic origin of mitochondria.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the molecular machines of the central dogma?"',
      url: 'https://book.bionumbers.org/how-big-are-the-molecular-machines-of-the-central-dogma/',
      detail: 'Ribosome ≈ 2.5 MDa (bacteria), 3.3 MDa (yeast), 4.2 MDa (mammals).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are nuclei?"',
      url: 'https://book.bionumbers.org/how-big-are-nuclei/',
      detail: 'Typical nuclei ≈ 2-10 µm across; nucleus nearly fills resting lymphocytes, much smaller fraction in macrophages and fat cells.',
    },
    {
      title: 'BioNumbers BNID 110469: fraction of organelles out of total cell volume (budding yeast)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110469',
      detail: 'Nucleus 6-11%, vacuoles 3-14%, mitochondria and lipid bodies 1-2%; remaining ≈ 70% cytosol and unsegmented structures (Uchida et al. 2011).',
    },
    {
      title: 'BioNumbers BNID 104262: nucleus fraction of hepatocyte volume',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104262',
      detail: '5-10% (rat).',
    },
    {
      title: 'BioNumbers BNID 105782: mitochondria fraction of hepatocyte volume',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105782',
      detail: '22% (rat; Weibel et al. 1969).',
    },
    {
      title: 'BioNumbers BNID 110373: relative volumes of compartments in a hepatocyte (Alberts, MBoC 5th ed., Table 12-1)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110373',
      detail: '"The membrane-enclosed compartments together occupy nearly half the volume of a cell."',
    },
    {
      title: 'Weibel, Stäubli, Gnägi & Hess (1969), "Correlated morphometric and biochemical studies on the liver cell", J. Cell Biol. 42:68-91',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2107575',
      detail: 'Per mL of rat liver: ER membrane ≈ 11 m², about two-thirds rough; ≈ 280 × 10⁹ mitochondria; ≈ 169 × 10⁶ hepatocyte nuclei.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is the endoplasmic reticulum of cells?"',
      url: 'https://book.bionumbers.org/how-big-is-the-endoplasmic-reticulum-of-cells/',
      detail: 'ER > 10% of hepatocyte volume; membrane area 10-20 times the plasma membrane, up to 60% of total membrane; 20-30% of proteins pass through the ER; tubules 30-100 nm.',
    },
    {
      title: 'Wikipedia, "Golgi apparatus"',
      url: 'https://en.wikipedia.org/wiki/Golgi_apparatus',
      detail: '4-8 cisternae per stack; 40-100 stacks per mammalian cell; cis and trans faces; budding yeast Golgi unstacked.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are mitochondria?"',
      url: 'https://book.bionumbers.org/how-big-are-mitochondria/',
      detail: '≈ 1 µm diameter, ≈ 2 µm long; reticular networks; yeast ≈ 3 branched mitochondria on glucose, 20-30 on ethanol.',
    },
    {
      title: 'BioNumbers BNID 109406: mitochondrial volume as a fraction of cytoplasm in HeLa cells',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109406',
      detail: '9.4-11% through the cell cycle (Posakony, England & Attardi 1977).',
    },
    {
      title: 'Wikipedia, "Lysosome"',
      url: 'https://en.wikipedia.org/wiki/Lysosome',
      detail: '0.1-1.2 µm; enzymes work best at pH 4.5-5.0 vs cytosol ≈ 7.2; more than 50 hydrolases; several hundred per cell.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the pH of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-ph-of-a-cell/',
      detail: 'HeLa cytoplasm ≈ 7.3, mitochondria ≈ 8.0, ER ≈ 7.5, Golgi ≈ 6.6; yeast cytoplasm ≈ 7 (exponential growth on glucose), vacuole 5.5-6.5; buffering capacity 10-100 mM per pH unit.',
    },
    {
      title: 'BioNumbers BNID 112703: quantitative anatomy of a HeLa cell (Itzhak et al. 2016, eLife)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112703',
      detail: 'Endomembrane organelles ≈ 16% of protein mass: mitochondria 6.6%, ER 4.4%, plasma membrane 3.1%; ribosomes 6%, proteasomes 1.3%.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'Protein crosses E. coli (≈ 1 µm) in ≈ 0.01 s and a HeLa cell (≈ 20 µm) in ≈ 10 s.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the cell’s filaments?"',
      url: 'https://book.bionumbers.org/what-are-the-sizes-of-the-cells-filaments/',
      detail: 'Actin filament ≈ 6 nm; microtubule ≈ 25 nm.',
    },
    {
      title: 'Wikipedia, "Intermediate filament"',
      url: 'https://en.wikipedia.org/wiki/Intermediate_filament',
      detail: 'About 10 nm; actin ≈ 7 nm, microtubules ≈ 25 nm.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell', detail: 'Ch. 12, Intracellular Compartments and Protein Sorting' },
  ],
  media: ['mitochondria-tem-howard', 'ecoli-sem-niaid', 'inner-life-of-the-cell', 'goodsell-biosites-cytoplasm'],
}
