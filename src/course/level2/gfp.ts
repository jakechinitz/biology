import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')

/** GFP: 238 amino acids, 27 kDa (Wikipedia, "Green fluorescent protein"). */
const GFP_AA = 238
const GFP_KDA = 27

/** Maturation half-times from FPbase (time to half-maximal fluorescence). */
const MATURATION = [
  { name: 'EGFP', half: 25 },
  { name: 'mCherry', half: 15 },
  { name: 'EYFP', half: 9 },
]

/** GCaMP6s in vitro: Kd 144 nM and Hill n = 3.5 without Mg²⁺; Kd 227 nM with 1 mM Mg²⁺ (Subach et al. 2020, Table 1). */
const GCAMP = { kd0: 144, n: 3.5, kdMg: 227 }
const hill = (c: number, kd: number, n: number) => c ** n / (kd ** n + c ** n)

export const gfp: Topic = {
  id: 'l2-gfp',
  level: 2,
  unit: 'fluorescence',
  title: 'GFP and fluorescent proteins',
  summary: 'A jellyfish protein folds into a barrel that builds its own fluorophore from three amino acids; fused to any gene, it makes that protein glow in a living cell.',
  prereqs: ['l2-fluorescence', 'l1-protein-folding'],
  minutes: 16,
  why: `Dyes must be added from outside and mostly cannot reach a chosen protein inside a living cell. Green fluorescent
protein is encoded by a gene, so a cell can be made to attach a glowing tag to any of its own proteins, in any cell type,
in a whole animal. That turned fluorescence from a staining technique into a way of watching molecules live, and its
engineered relatives now report calcium, voltage and more.`,
  body: [
    {
      kind: 'text',
      md: `The crystal jelly *Aequorea victoria*, found off the west coast of North America, is bioluminescent: it makes its own light. In 1962 Osamu Shimomura and Frank Johnson, working on
jellyfish collected at Friday Harbor in Washington State, isolated two proteins responsible. **Aequorin** gives off blue
light when it binds calcium ions; part of that energy passes to a second protein, which emits green instead. That second
protein is **green fluorescent protein**, GFP.`,
    },
    {
      kind: 'text',
      md: `GFP is 238 amino acids long, about 27 kDa. It folds into a **β-barrel**: eleven β-strands forming a nearly
perfect cylinder 4.2 nm long and 2.4 nm across, with a helix running down the middle. On that helix, three consecutive
residues, **serine 65, tyrosine 66 and glycine 67** (numbered from the chain's start), react with each other once the
protein has folded: the chain closes into a ring (cyclisation), loses water, and is **oxidised** by molecular oxygen
(the $\\text{O}_2$ dissolved in the cell strips off two hydrogen atoms). The product is the **chromophore**, the part
that absorbs and emits light.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `GFP makes its own fluorophore. It needs no enzyme, no **cofactor** (a helper molecule some proteins must bind
to work) and no raw material other than oxygen, so its gene alone,
put into almost any organism, yields a glowing protein. The barrel is essential: it positions the three residues for the
reaction and shields the finished chromophore from water. Unfolded GFP, or the chromophore on its own, does not
fluoresce: protein folding (Level 1) doing chemistry.`,
    },
    {
      kind: 'text',
      md: `Self-assembly takes time. Fluorescence appears only after folding, cyclisation and oxidation, a process called
**maturation**, with half-times of minutes to hours. Listed half-times are 25 min for EGFP, 15 min for mCherry and 9 min
for EYFP; they depend on conditions and the kinetics are not always a simple exponential. A tagged protein made a few
minutes ago is still dark, which matters when you follow fast events such as a gene switching on.`,
    },
    {
      kind: 'text',
      md: `For thirty years GFP was a curiosity. Then:

- **1992:** Douglas Prasher **cloned** the GFP gene (isolated a copy of it that can be grown in bacteria) and
  **sequenced** it (read its DNA letters).
- **1994:** Martin Chalfie's lab put the gene into *E. coli* and into *C. elegans*, a transparent worm 1 mm long that
  is a standard lab animal, and the cells **expressed** it (made the protein from the gene). In the worm it lit up six
  touch-sensing neurons (nerve cells). It folded and glowed with no jellyfish factors.
- **1996:** The first crystal structures (atom-by-atom maps, made by X-ray crystallography later in this level) showed
  the barrel and the buried chromophore.
- **Roger Tsien** worked out how the chromophore forms and fluoresces, and extended the palette beyond green.
- **2008:** Shimomura, Chalfie and Tsien shared the Nobel Prize in Chemistry "for the discovery and development of the
  green fluorescent protein, GFP".`,
    },
    {
      kind: 'text',
      md: `**Wild-type** GFP (the natural form, as the jellyfish makes it) has drawbacks for imaging: it absorbs best in the
near-ultraviolet (395 nm, with a minor peak at 475 nm), is sensitive to pH, bleaches readily and folds poorly at 37 °C.
Single amino-acid changes (mutations) near the chromophore fix this or shift its colour, because they change the
chromophore's chemistry or its electrical surroundings.

Mutations are written as old letter, position, new letter in the one-letter amino-acid code: **S65T** means serine 65
became threonine, **Y66H** tyrosine 66 became histidine. In the table, the **laser line** is the colour of a standard
laser (a lamp that makes an intense beam of one pure colour), and a **monomer** works as a single chain rather than
sticking to copies of itself:

| Protein | Key change | Excitation | Emission | Notes |
|---|---|---|---|---|
| avGFP (wild type) | none | 395 nm | 509 nm | $\\Phi$ 0.79, $\\varepsilon$ 25,000 |
| EGFP | F64L, S65T | 488 nm | 507 nm | Matches the 488 nm laser line; $\\Phi$ 0.60, $\\varepsilon$ 55,900 |
| Blue (BFP family) | Y66H | about 380 nm | 448 nm | Histidine replaces the tyrosine ring |
| Cyan (ECFP) | Y66W and others | 434 nm | 477 nm | Tryptophan's indole replaces the phenol |
| Yellow (EYFP) | T203Y and others | 513 nm | 527 nm | Tyrosine 203 stacks against the chromophore |
| mCherry | from a *Discosoma* coral protein | 587 nm | 610 nm | Monomer; $\\Phi$ 0.22 |

Tyrosine, tryptophan and histidine all carry flat rings of atoms in their side chains (phenol and indole are the
names of the tyrosine and tryptophan rings), and swapping one ring for another changes the colour the chromophore
absorbs. Red proteins came from corals, not jellyfish: GFP-like proteins turn out to be widespread in corals, sea anemones and
other animals.`,
    },
    {
      kind: 'text',
      md: `To **tag** a protein, you join the GFP **coding sequence** (the stretch of DNA that spells out its amino acids)
to the gene of interest, usually with a short flexible **linker** (a few extra amino acids that act as a hinge). The
DNA code is read three letters at a time, each three-letter word (a **codon**) naming one amino acid, and a **stop
codon** marking the end. So the join must keep the count in step, **in frame**, or everything after it is read as
nonsense.

The cell then makes one chain, a **fusion protein**: your protein with a GFP barrel on one end. DNA length is
counted in **base pairs** (bp), one per DNA letter; the commercial GFP gene is about 730 bp. The tag adds 27 kDa, which is a large fraction of a small protein, and can change where the protein goes or
how it works, so tagged proteins have to be checked against untagged ones.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A fluorescent protein shows where the *tag* is. If the fusion misfolds, is clipped off, or crowds a binding
site, the glow can sit in the wrong place. **Controls** are what make a GFP image evidence: a tag on the other end of
the protein; an **antibody** (an immune-system protein that sticks tightly to one target, here used carrying a dye to
find the untagged protein); or **rescue** of a mutant, showing that the tagged protein can stand in for the
missing natural one in a cell that lacks it.`,
    },
    {
      kind: 'text',
      md: `The barrel can also be made into a **sensor**. Cells use calcium ions ($\\text{Ca}^{2+}$) as a signal: when a
nerve cell fires, channels (gated pores) in its membrane open and calcium floods in. **GCaMP** (first made in 2001) is a
**calcium indicator**, a protein that glows brighter when calcium is around. It joins a circularly permuted GFP, its
original ends fused and new ends opened elsewhere, to calmodulin, a calcium-binding protein, and to M13, a short peptide
(a short chain of amino acids) that calmodulin grips when it holds calcium. Calcium binding pulls the pieces together, changes the chromophore's surroundings,
and the protein becomes much brighter (excitation about 480 nm, emission 510 nm).`,
    },
    {
      kind: 'text',
      md: `Why does that report neural activity? Free calcium in the **cytoplasm** (the cell's interior fluid, outside
the nucleus) rests near **100 nM** and rises about tenfold, to around 1 µM, when a neuron fires and calcium channels
open.

How tightly a sensor grabs calcium is summed up by its **dissociation constant** $K_d$: the calcium concentration at
which half the sensor molecules hold calcium. Its **Hill coefficient** $n$ measures how steep the switch is: with
$n = 1$ the bound fraction creeps up gradually, and with larger $n$ (several calcium ions binding together, each
helping the next) it flips from mostly empty to mostly full over a narrow range. GCaMP6s binds calcium with
$K_d \\approx 144$ nM and a Hill coefficient of 3.5 (measured **in vitro**, in a test tube, without magnesium; with
1 mM magnesium, $\\text{Mg}^{2+}$, present as it is in cells, the $K_d$ rises to about 227 nM). Its fraction bound,
$\\theta = c^n / (K_d^n + c^n)$, therefore swings steeply across exactly the range calcium moves through.

Level 1's binding
topics explain why a steep Hill curve makes a sharp switch, and Level 7 uses these sensors to watch thousands of neurons at
once.`,
    },
    {
      kind: 'media',
      id: 'hydra-neural-activity-yuste',
      caption: 'Real footage of calcium imaging: a living Hydra (a tiny freshwater animal) whose neurons make a GCaMP-type sensor. Each flash is a neuron firing, its calcium rising and the sensor brightening.',
    },
  ],
  worked: {
    problem: `Using the in-vitro GCaMP6s values $K_d = 144$ nM and $n = 3.5$, what fraction of sensor molecules has calcium bound
at a resting 100 nM and after a rise to 1 µM? Repeat the resting case with $K_d = 227$ nM (1 mM Mg²⁺), assuming the same
Hill coefficient (the source reports none with magnesium).`,
    steps: [
      'Rest: $(100/144)^{3.5} = 0.694^{3.5} \\approx 0.279$, so $\\theta = 0.279/(1 + 0.279) \\approx 0.22$.',
      'Active: $(1000/144)^{3.5} \\approx 885$, so $\\theta = 885/886 \\approx 0.999$.',
      'With magnesium at rest: $(100/227)^{3.5} \\approx 0.057$, so $\\theta \\approx 0.054$.',
      'A tenfold rise in calcium moves the sensor from about a fifth (or a twentieth) bound to essentially fully bound. A steep curve centred near the resting level is what makes a sensitive indicator.',
    ],
    answer: `About 22% bound at rest (5% with magnesium) and over 99% at 1 µM. The brightness change between the two states
is what a calcium image records.`,
  },
  problems: [
    {
      id: 'fusion-mass',
      make(rng) {
        const { name, kda } = rng.pick([
          { name: 'a 15 kDa signalling protein (one that passes on a message inside the cell)', kda: 15 },
          { name: 'a 30 kDa enzyme', kda: 30 },
          { name: 'a 55 kDa tubulin subunit (one building block of the cell\'s tube-shaped girders)', kda: 55 },
          { name: 'a 120 kDa motor protein (one that walks along tracks carrying cargo)', kda: 120 },
        ])
        const answer = (GFP_KDA / (kda + GFP_KDA)) * 100
        return {
          kind: 'numeric',
          prompt: `GFP (${GFP_KDA} kDa) is fused to ${name}. What percentage of the fusion protein's mass is GFP?`,
          answer,
          unit: '%',
          solution: `$${GFP_KDA} / (${kda} + ${GFP_KDA}) \\approx$ ${num(answer)}%. ${
            answer > 40 ? 'The tag is nearly as big as the protein, a real risk of changing its behaviour.' : 'A smaller fraction, though still a bulky addition.'
          }`,
        }
      },
    },
    {
      id: 'fusion-gene',
      make(rng) {
        const aa = rng.pick([150, 300, 450, 800])
        const linker = rng.pick([5, 10, 15])
        const answer = 3 * (aa + linker + GFP_AA) + 3
        return {
          kind: 'numeric',
          prompt: `You build a gene for a ${aa}-amino-acid protein, a ${linker}-residue linker and GFP (${GFP_AA} amino acids), with
one stop codon at the end. Each amino acid takes one three-base codon. How many base pairs long is the coding sequence?`,
          answer,
          unit: 'bp',
          // Exact count: 0.05% rejects a missing stop codon (3 bp) for every case (largest answer 3162 bp).
          tolerance: 0.0005,
          solution: `Three bases per amino acid: $3 \\times (${aa} + ${linker} + ${GFP_AA}) = ${3 * (aa + linker + GFP_AA)}$, plus 3 for the stop codon:
${answer} bp.`,
        }
      },
    },
    {
      id: 'maturation',
      make(rng) {
        const fp = rng.pick(MATURATION)
        const t = rng.pick([5, 10, 30, 60, 120])
        const answer = (1 - 2 ** (-t / fp.half)) * 100
        return {
          kind: 'numeric',
          prompt: `${fp.name} has a maturation half-time of ${fp.half} min. Treating maturation as a simple exponential, what percentage of
molecules made at one instant are fluorescent ${t} min later?`,
          answer,
          unit: '%',
          solution: `Fraction still dark $= 2^{-t/t_{1/2}} = 2^{-${t}/${fp.half}} \\approx ${fmt(2 ** (-t / fp.half))}$, so
${num(answer)}% are fluorescent.`,
          hint: 'After each half-time, half of the remaining dark molecules mature.',
        }
      },
    },
    {
      id: 'gcamp-occupancy',
      make(rng) {
        const c = rng.pick([50, 100, 150, 200, 300, 500])
        const withMg = rng.next() < 0.5
        const kd = withMg ? GCAMP.kdMg : GCAMP.kd0
        const answer = hill(c, kd, GCAMP.n) * 100
        return {
          kind: 'numeric',
          prompt: `GCaMP6s binds calcium with $K_d = ${kd}$ nM and Hill coefficient $n = ${GCAMP.n}$${
            withMg ? ' (with 1 mM Mg²⁺)' : ' (without Mg²⁺)'
          }. What percentage of sensor molecules is calcium-bound at ${c} nM free calcium?`,
          answer,
          unit: '%',
          solution: `$\\theta = c^n/(K_d^n + c^n)$. $(${c}/${kd})^{${GCAMP.n}} \\approx ${fmt((c / kd) ** GCAMP.n)}$, so
$\\theta \\approx ${fmt((c / kd) ** GCAMP.n)}/(1 + ${fmt((c / kd) ** GCAMP.n)}) \\approx$ ${num(answer)}%.`,
          hint: 'Divide both terms by $K_d^n$: $\\theta = x/(1+x)$ with $x = (c/K_d)^n$.',
        }
      },
    },
    {
      id: 'chromophore-needs',
      make() {
        return {
          kind: 'choice',
          prompt: 'GFP\'s gene, expressed in a bacterium, a worm or a human cell, gives a fluorescent protein. What does chromophore formation require besides the folded protein?',
          options: [
            'Only molecular oxygen: the folded barrel catalyses cyclisation of residues 65 to 67 itself.',
            'A jellyfish enzyme that attaches a separate dye molecule inside the barrel.',
            'Calcium ions bound to the barrel, as in the jellyfish.',
            'ATP, to power the cyclisation of the three residues.',
          ],
          correct: 0,
          solution: `No enzymes or cofactors: the barrel positions Ser65, Tyr66 and Gly67 so they cyclise and dehydrate, and oxygen
completes the chromophore by oxidation. That self-sufficiency is why GFP works in nearly every organism (cells living
without oxygen are the exception).`,
        }
      },
    },
    {
      id: 'mutation-colour',
      make(rng) {
        const cases = [
          { change: 'Y66H (tyrosine 66 to histidine)', answer: 0 },
          { change: 'Y66W (tyrosine 66 to tryptophan, with compensating mutations)', answer: 1 },
          { change: 'T203Y (threonine 203 to tyrosine, with other mutations)', answer: 3 },
          { change: 'S65T together with F64L', answer: 2 },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: `Which variant results from the change ${c.change} in Aequorea GFP?`,
          options: [
            'A blue fluorescent protein (emission near 448 nm)',
            'A cyan fluorescent protein (emission near 477 nm)',
            'Enhanced GFP, excited efficiently at 488 nm (emission 507 nm)',
            'A yellow fluorescent protein (emission near 527 nm)',
          ],
          correct: c.answer,
          solution: `Y66H gives the blue family, Y66W the cyan, T203Y (a tyrosine stacked against the chromophore) the yellow, and
S65T with F64L gives EGFP, which absorbs at 488 nm instead of 395 nm and folds better at 37 °C.`,
        }
      },
    },
    {
      id: 'history',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these steps in the story of GFP in order, earliest first.',
          items: [
            'GFP is isolated from the jellyfish *Aequorea victoria* (1962)',
            'The GFP gene is cloned and sequenced (1992)',
            'GFP is expressed and glows in *E. coli* and *C. elegans* (1994)',
            'The first crystal structures of GFP are published (1996)',
            'Shimomura, Chalfie and Tsien share the Nobel Prize in Chemistry (2008)',
          ],
          solution: '1962, 1992, 1994, 1996, 2008. Three decades passed between the discovery and the use that made GFP famous.',
        }
      },
    },
    {
      id: 'maturation-lag',
      make() {
        return {
          kind: 'choice',
          prompt:
            'A gene fused to EGFP is switched on at time zero. The protein chain is made quickly, yet green fluorescence keeps rising for the next hour. Why?',
          options: [
            'The chromophore must form after folding (cyclisation and oxidation), with a maturation half-time of about 25 minutes.',
            'Fluorescent proteins only glow once enough copies cluster together to be seen.',
            'The protein must first be transported to the nucleus before it can fluoresce.',
            'EGFP fluoresces only after it has been illuminated for several minutes.',
          ],
          correct: 0,
          solution: `Newly made EGFP is dark until its chromophore matures. For fast processes, the lag between synthesis and
fluorescence must be modelled or a faster-maturing protein chosen.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'The Nobel Prize in Chemistry 2008, press release (nobelprize.org)',
      url: 'https://www.nobelprize.org/prizes/chemistry/2008/press-release/',
      detail: 'GFP first observed in Aequorea victoria in 1962; Shimomura isolated it; Chalfie coloured six cells in C. elegans; Tsien explained how GFP fluoresces and extended the palette; motivation "for the discovery and development of the green fluorescent protein, GFP".',
    },
    {
      title: 'Wikipedia, "Caenorhabditis elegans"',
      url: 'https://en.wikipedia.org/wiki/Caenorhabditis_elegans',
      detail: 'A free-living transparent nematode about 1 mm in length.',
    },
    {
      title: 'Wikipedia, "Aequorea victoria"',
      url: 'https://en.wikipedia.org/wiki/Aequorea_victoria',
      detail: 'Bioluminescent hydrozoan jellyfish ("crystal jelly") off the west coast of North America; source of aequorin and GFP.',
    },
    {
      title: 'Wikipedia, "Osamu Shimomura"',
      url: 'https://en.wikipedia.org/wiki/Osamu_Shimomura',
      detail: 'Worked with Frank Johnson on Aequorea collected at Friday Harbor Laboratories; 1962 discovery of aequorin and GFP.',
    },
    {
      title: 'Wikipedia, "Green fluorescent protein"',
      url: 'https://en.wikipedia.org/wiki/Green_fluorescent_protein',
      detail: '238 amino acids, 27 kDa; genes around 730 bp; eleven-strand β-barrel 42 Å × 24 Å; chromophore from Ser65–Tyr66–Gly67, nonfluorescent without the folded scaffold; no cofactor except O₂; excitation 395 nm (minor 475 nm), emission 509 nm, QY 0.79; Prasher cloned 1992; Chalfie lab 1994 in E. coli and C. elegans; crystal structures 1996; BFP Y66H (≈380/448 nm); cyan Y66W; YFP red shift from T203Y π-stacking with the chromophore; wild type pH-sensitive, poorly photostable, folds poorly at 37 °C; fusion can alter function or location; GFP-like proteins in corals and anemones.',
    },
    {
      title: 'FPbase, "avGFP"',
      url: 'https://www.fpbase.org/protein/avgfp/',
      detail: 'Ex 395 nm, em 509 nm, ε 25,000 M⁻¹ cm⁻¹, QY 0.79.',
    },
    {
      title: 'FPbase, "EGFP"',
      url: 'https://www.fpbase.org/protein/egfp/',
      detail: 'Mutations F64L/S65T (with M1_S2insV, H231L); ex 488, em 507 nm; ε 55,900; QY 0.60; maturation 25 min.',
    },
    {
      title: 'FPbase, "EYFP"',
      url: 'https://www.fpbase.org/protein/eyfp/',
      detail: 'Includes T203Y; ex 513, em 527 nm; maturation 9 min.',
    },
    {
      title: 'FPbase, "ECFP"',
      url: 'https://www.fpbase.org/protein/ecfp/',
      detail: 'Ex 434, em 477 nm.',
    },
    {
      title: 'FPbase, "mCherry"',
      url: 'https://www.fpbase.org/protein/mcherry/',
      detail: 'Parent organism Discosoma sp.; monomer; ex 587, em 610 nm; QY 0.22; maturation 15 min.',
    },
    {
      title: 'FPbase glossary',
      url: 'https://help.fpbase.org/glossary',
      detail: 'Maturation time = time to reach half-maximal fluorescence; maturation not always mono-exponential.',
    },
    {
      title: 'Wikipedia, "GCaMP"',
      url: 'https://en.wikipedia.org/wiki/GCaMP',
      detail: 'Developed 2001 (Nakai); fusion of circularly permuted GFP, calmodulin and M13; Ca²⁺-bound excitation 480 nm, emission 510 nm.',
    },
    {
      title: 'Subach et al., "Novel Genetically Encoded Bright Positive Calcium Indicator NCaMP7 Based on the mNeonGreen Fluorescent Protein", Int. J. Mol. Sci. 21, 1644 (2020), Table 1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7084697/',
      detail: 'GCaMP6s Kd 144 ± 3 nM with Hill n = 3.5 ± 0.2 (0 mM Mg²⁺); Kd 227 nM at 1 mM Mg²⁺ (no Hill coefficient listed).',
    },
    {
      title: 'Wikipedia, "Calcium signaling"',
      url: 'https://en.wikipedia.org/wiki/Calcium_signaling',
      detail: 'Resting cytoplasmic Ca²⁺ around 100 nM; neuronal activation raises it about tenfold, from 100 nM to 1 µM.',
    },
  ],
}
