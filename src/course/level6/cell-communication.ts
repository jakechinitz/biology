import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Measured effective diffusion coefficients (µm²/s) and clearance rate constants (1/s).
 * Nodal (Squint, Cyclops) and Lefty in zebrafish embryos: Müller et al. (2012), Science 336:721.
 * Dpp in the fly wing disc: Kicheva et al. (2007), Science 315:521.
 */
const SIGNALS = [
  { name: 'Squint (a zebrafish Nodal)', D: 3.2, k: 1.0e-4 },
  { name: 'Cyclops (a zebrafish Nodal)', D: 0.7, k: 1.22e-4 },
  { name: 'Lefty1', D: 11.1, k: 0.53e-4 },
  { name: 'Lefty2', D: 18.9, k: 0.69e-4 },
  { name: 'Dpp (fly wing)', D: 0.1, k: 2.52e-4 },
] as const

export const cellCommunication: Topic = {
  id: 'l6-cell-communication',
  level: 6,
  unit: 'together',
  title: 'Cells talking to cells',
  summary:
    'Cells signal by touch, through shared channels, by local secreted molecules and by hormones in the blood. A secreted signal reaches about √(D/k): it diffuses for one lifetime and is gone.',
  prereqs: ['l4-signalling', 'l6-adhesion'],
  minutes: 22,
  why: `Level 4 followed a signal from a receptor into one cell. A tissue is many cells deciding together, so the question
becomes who hears whom. The answer is mostly physics: how far a molecule gets before it is destroyed, and how fast blood
moves. One formula, the range $\\lambda = \\sqrt{D/k}$, organises local signalling, and contact signalling between
neighbours turns into a switch that makes fine patterns. Both are used again for morphogens, Turing patterns,
bioelectricity and the immune system.`,
  body: [
    {
      kind: 'text',
      md: `**Four ways to reach another cell**, ordered by range:

| Mode | How | Range | Example |
|---|---|---|---|
| Gap junction | Small molecules and ions pass through channels joining two cells | Touching neighbours | Calcium and IP₃ spreading through a sheet of cells |
| Juxtacrine (contact) | A ligand fixed in one cell's membrane binds a receptor on the touching cell | One cell diameter | Delta activating Notch |
| Paracrine (local) | A secreted molecule diffuses through the fluid between cells | Tens to hundreds of µm | Growth factors in an embryo |
| Endocrine (hormonal) | A hormone is released into the blood | The whole body | Insulin from the pancreas |

Two variations: **autocrine** signalling, where a cell responds to its own secreted signal (quorum sensing is a
population-wide version), and **synaptic** signalling, where a neuron releases transmitter across a 20 nm gap onto one
target (Level 7). A **ligand** is any molecule that binds a receptor.`,
    },
    {
      kind: 'text',
      md: `**What sets the range of a secreted signal?** A molecule released between cells does two things at once: it
diffuses, with diffusion coefficient $D$, and it is removed, by breaking down, by being swallowed by cells (taken in by
**endocytosis**, the cell pinching off a patch of membrane with whatever is bound to it) or by binding something that holds
it. If removal happens at rate $k$ per second, a molecule's average lifetime is $\\tau = 1/k$. In that time it wanders a
typical distance $\\sqrt{D\\tau}$, so the signal's reach is

$$\\lambda = \\sqrt{\\frac{D}{k}}.$$

At steady state the concentration falls off from a source as $e^{-x/\\lambda}$; the morphogens topic derives this. To
widen the reach, a cell can make the signal diffuse faster or last longer; to narrow it, neighbours can soak it up with
receptors, acting as **sinks**.`,
    },
    {
      kind: 'check',
      prompt: `In the range formula, suppose molecules diffuse twice as fast but are also removed twice as fast. Does the
signal reach twice as far?`,
      explanation: `The ratio of diffusion coefficient to removal rate stays fixed, so the decay length stays fixed too.
Molecules spread faster but have less time to travel. The concentration at the source could still change.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Measured ranges.** Müller and colleagues (2012) measured, in zebrafish embryos, the signalling protein Nodal
(which helps pattern the early embryo) and its inhibitor Lefty. Effective $D$ came from **FRAP** (fluorescence recovery
after photobleaching: bleach a fluorescent patch and time how fast fluorescence wanders back in); $k$ from following a
labelled batch of protein as it disappears.

| Signal | $D$ (µm²/s) | $k$ (per s) | $\\lambda = \\sqrt{D/k}$ |
|---|---|---|---|
| Squint (a Nodal) | 3.2 | $1.0 \\times 10^{-4}$ | about 180 µm |
| Lefty2 | 18.9 | $0.69 \\times 10^{-4}$ | about 520 µm |
| Dpp, a secreted signal that patterns the fly wing (Kicheva 2007) | 0.10 | $2.52 \\times 10^{-4}$ | about 20 µm (measured 20.2) |

In a fly embryo neighbouring nuclei sit about 8 µm apart (Gregor and colleagues, 2007), so ranges like these span from a
couple of cells to several dozen.`,
    },
    {
      kind: 'text',
      md: `The lifetimes here are long: $k = 10^{-4}$ per second is a half-life of $\\ln 2 / k \\approx 2$ hours, and
Müller and colleagues found half-lives of 95 to 218 minutes. Setting up a gradient takes roughly that long, so local
signals work on the timescale of hours, which suits embryos. Francis and Palsson (1997), modelling a single cell secreting
a **cytokine** (a small signalling protein of the immune system), estimated that one cell can communicate effectively
over a region about 250 µm across, within 10 to 30 minutes.

How "free" the diffusion is varies. Yu and colleagues (2009) watched single molecules of the growth factor Fgf8 in
zebrafish embryos and found they diffuse freely through the space between cells, while receiving cells take them up by
endocytosis; changing the uptake changed the shape of the gradient. That is the source-sink picture above.`,
    },
    {
      kind: 'text',
      md: `**Endocrine: let the blood carry it.** Diffusion over a metre would take centuries (Level 0), so hormones ride the
circulation. An adult has about 5 L of blood and the heart pumps about 5 L per minute at rest, so the blood passes through
the heart about once a minute: a hormone released anywhere reaches every tissue within roughly a minute. The range is the
whole body, so timing and amount are controlled by secretion and clearance instead. **Insulin**, a 51-amino-acid protein
hormone made by the beta cells of the pancreas, circulates between meals at 57-79 pmol/L and has a plasma half-life of
only 4-6 minutes. A short half-life means the level follows the rate of secretion closely, minute by minute.`,
    },
    {
      kind: 'text',
      md: `**Juxtacrine: Notch and Delta.** **Notch** is a receptor in the membrane; its ligands, **Delta** and its relatives,
are also membrane proteins, so the two cells must touch. When Delta on one cell binds Notch on the neighbour, Notch is cut
by proteases (protein-cutting enzymes), and the freed inner piece travels to the nucleus, where with a DNA-binding partner
(CSL) it switches genes on. Mammals have four Notch receptors.

This contact signal makes fine-grained patterns by **lateral inhibition**: a cell that becomes, say, a nerve cell precursor
tells its immediate neighbours not to. In the model of Collier and colleagues (1996), Notch activation in a cell lowers
its own Delta. So a cell with slightly more Delta activates its neighbours' Notch, which lowers their Delta, which
reduces the Notch signal coming back, which lets its own Delta rise further. Two touching cells form a loop of two
inhibitions, which is positive feedback: a **toggle switch** between cells (Level 4), and small differences grow into a
salt-and-pepper pattern of high-Delta and low-Delta cells.`,
    },
    {
      kind: 'text',
      md: `**A sharper switch from cis-inhibition.** Sprinzak and colleagues (2010) measured Notch responses in single
mammalian cells while controlling Delta on the neighbours (**trans**-Delta) and in the same cell (**cis**-Delta). The
response to trans-Delta was graded, but the response to cis-Delta was sharp, switching off at a fixed threshold. The
reason: Notch and Delta in the same cell inactivate each other, so a cell is either a **sender** (high Delta, low Notch)
or a **receiver** (high Notch, low Delta), rarely both. This mutual inactivation amplifies small differences between
neighbours even without any change in gene expression.

**Gap-junction coupling** is the most intimate mode: coupled cells share small molecules and their membrane voltage
directly, so a sheet of cells can behave as one electrical unit. The bioelectricity topic builds on this.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Range is physics.** A secreted signal reaches $\\lambda = \\sqrt{D/k}$ (tens to hundreds of µm), blood
reaches everywhere in about a minute, contact signals reach one cell. Contact signalling with mutual inhibition between
neighbours is a toggle switch, which turns a uniform sheet into alternating cell fates.`,
    },
  ],
  worked: {
    problem: `Squint, a zebrafish Nodal, has effective diffusion coefficient 3.2 µm²/s and clearance rate $1.0 \\times
10^{-4}$ per second. Its inhibitor Lefty2 has 18.9 µm²/s and $0.69 \\times 10^{-4}$ per second. Find each one's range
$\\lambda$, and say which property mainly makes Lefty2 reach further.`,
    steps: [
      'Squint: $\\lambda = \\sqrt{3.2 / 1.0 \\times 10^{-4}} = \\sqrt{3.2 \\times 10^{4}}$ µm $\\approx 179$ µm.',
      'Lefty2: $\\lambda = \\sqrt{18.9 / 0.69 \\times 10^{-4}} = \\sqrt{2.74 \\times 10^{5}}$ µm $\\approx 523$ µm.',
      'Ratio of ranges: $523/179 \\approx 2.9$. The diffusion coefficients differ by $18.9/3.2 \\approx 5.9$-fold, which alone gives $\\sqrt{5.9} \\approx 2.4$; the clearance rates differ by only $1.0/0.69 \\approx 1.45$-fold, giving $\\sqrt{1.45} \\approx 1.2$.',
    ],
    answer: `About 180 µm for Squint and 520 µm for Lefty2. The difference comes mainly from diffusion, not lifetime, which
is what Müller and colleagues concluded: an inhibitor that spreads faster than its activator, the key ingredient of the
Turing patterns later in this unit.`,
  },
  problems: [
    {
      id: 'range',
      make(rng) {
        const s = rng.pick([...SIGNALS])
        const lambda = Math.sqrt(s.D / s.k)
        return {
          kind: 'numeric',
          prompt: `${s.name} has an effective diffusion coefficient of ${s.D} µm²/s and is cleared at $k = ${fmt(s.k)}$ per second. What is its
signalling range $\\lambda = \\sqrt{D/k}$, in µm?`,
          answer: lambda,
          unit: 'µm',
          solution: `$\\lambda = \\sqrt{${s.D} / ${fmt(s.k)}} = \\sqrt{${fmt(s.D / s.k)}} \\approx$ ${num(lambda)} µm.`,
        }
      },
    },
    {
      id: 'lifetime-for-range',
      make(rng) {
        const D = rng.pick([1, 2, 5, 10, 20])
        const lambda = rng.pick([20, 50, 100, 200])
        const k = D / (lambda * lambda)
        const halfLifeMin = Math.log(2) / k / 60
        return {
          kind: 'numeric',
          prompt: `A secreted protein diffuses through tissue with $D = ${D}$ µm²/s. For it to reach about ${lambda} µm ($\\lambda = \\sqrt{D/k}$),
what half-life must it have, in minutes? (Half-life $= \\ln 2 / k$.)`,
          answer: halfLifeMin,
          unit: 'min',
          hint: `Square the range first to isolate the removal rate. Check whether the resulting half-life is in seconds or minutes.`,
          solution: `$k = D/\\lambda^2 = ${D}/${lambda * lambda} = ${fmt(k)}$ per s. Half-life $= 0.693/${fmt(k)} = ${fmt(Math.log(2) / k)}$ s $\\approx$ ${num(halfLifeMin)} min.`,
        }
      },
    },
    {
      id: 'range-ratio',
      make(rng) {
        const [a, b] = rng.shuffle([...SIGNALS])
        const ratio = Math.sqrt((a.D * b.k) / (b.D * a.k))
        return {
          kind: 'numeric',
          prompt: `${a.name}: $D = ${a.D}$ µm²/s, $k = ${fmt(a.k)}$ /s. ${b.name}: $D = ${b.D}$ µm²/s, $k = ${fmt(b.k)}$ /s. How many times
further does the first reach than the second (ratio of their $\\lambda$)? (Below 1 means the first reaches less far.)`,
          answer: ratio,
          solution: `$\\lambda_1/\\lambda_2 = \\sqrt{(D_1/D_2)(k_2/k_1)} = \\sqrt{(${a.D}/${b.D}) \\times (${fmt(b.k)}/${fmt(a.k)})} \\approx$ ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'insulin-decay',
      make(rng) {
        const half = rng.pick([4, 5, 6])
        const t = rng.pick([5, 10, 15, 20, 30])
        const left = 100 * 2 ** (-t / half)
        return {
          kind: 'numeric',
          prompt: `The pancreas stops secreting insulin. Taking a plasma half-life of ${half} minutes, what percentage of the circulating insulin is
left after ${t} minutes?`,
          answer: left,
          unit: '%',
          solution: `$100\\% \\times 2^{-${t}/${half}} \\approx$ ${num(left)}%. A short half-life lets blood insulin follow secretion within minutes.`,
        }
      },
    },
    {
      id: 'circulation',
      make(rng) {
        const V = rng.pick([4.5, 5, 5.5])
        const Q = rng.pick([4, 5, 6, 8, 15])
        const t = V / Q
        return {
          kind: 'numeric',
          prompt: `A person has ${V} L of blood and the heart pumps ${Q} L per minute${Q > 8 ? ' (during exercise)' : ''}. On average, how many minutes does it take
the whole blood volume to pass through the heart once, a rough time for a hormone to reach every tissue?`,
          answer: t,
          unit: 'min',
          solution: `$t = V/Q = ${V}/${Q} \\approx$ ${num(t)} min.`,
        }
      },
    },
    {
      id: 'notch-toggle',
      make(rng) {
        const a = rng.pick([3, 4, 5, 8, 10])
        const high = (a + Math.sqrt(a * a - 4)) / 2
        const low = (a - Math.sqrt(a * a - 4)) / 2
        return {
          kind: 'numeric',
          prompt: `Model lateral inhibition between two touching cells as a symmetric toggle: each cell's Delta level obeys $dD_1/dt = a/(1 + D_2^2) - D_1$
and $dD_2/dt = a/(1 + D_1^2) - D_2$, with $a = ${a}$. The decided states satisfy $D_1 D_2 = 1$ and $D_1 + D_2 = a$. In the decided
state, how many times more Delta does the sender cell have than the receiver?`,
          answer: high / low,
          solution: `$D_1, D_2$ are the roots of $z^2 - ${a}z + 1 = 0$: ${num(high)} and ${num(low)}. Ratio $\\approx$ ${num(high / low)}. Since
$D_1 D_2 = 1$, the ratio is just $D_{high}^2$.`,
        }
      },
    },
    {
      id: 'mode',
      make(rng) {
        const cases = [
          { q: 'Insulin released by the pancreas lowers blood sugar by acting on muscle and fat cells.', a: 3 },
          { q: 'Delta on a nerve cell precursor stops its touching neighbours from becoming nerve cells.', a: 1 },
          { q: 'IP₃ made in one cell of an epithelial sheet passes straight into the cells next to it.', a: 0 },
          { q: 'A stripe of cells in the developing fly wing secretes Dpp, which spreads about 20 µm into the tissue on either side.', a: 2 },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: `Which mode of signalling is this? ${c.q}`,
          options: ['Gap-junction coupling', 'Juxtacrine (contact)', 'Paracrine (local secreted)', 'Endocrine (hormonal)'],
          correct: c.a,
          solution: 'Classify by how the signal travels: through channels joining cells, by membrane-bound contact, by diffusion between cells, or in the blood.',
        }
      },
    },
    {
      id: 'cis-inhibition',
      make() {
        return {
          kind: 'choice',
          prompt: 'Sprinzak and colleagues found that Notch and Delta in the same cell inactivate each other. What does this do to cells in a tissue?',
          options: [
            'Each cell becomes either a sender (high Delta, low Notch) or a receiver (high Notch, low Delta), and small differences between neighbours are amplified.',
            'Each cell signals to itself, so neighbours no longer affect one another.',
            'Cells become both strong senders and strong receivers at once, which smooths out differences.',
            'Delta is secreted instead of staying in the membrane, turning contact signalling into paracrine signalling.',
          ],
          correct: 0,
          solution: 'Mutual inactivation makes the response to cis-Delta sharp, an ultrasensitive switch between mutually exclusive states, which helps lateral inhibition and sharp boundaries.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Müller et al. (2012), "Differential diffusivity of Nodal and Lefty underlies a reaction-diffusion patterning system", Science 336:721 (PMC3525670)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3525670/',
      detail: 'FRAP D: Cyclops-GFP 0.7, Squint-GFP 3.2, Lefty1-GFP 11.1, Lefty2-GFP 18.9 µm²/s; clearance: Cyclops 1.22, Squint 1.00, Lefty1 0.53, Lefty2 0.69 × 10⁻⁴ /s; half-lives 95-218 min.',
    },
    {
      title: 'Kicheva et al. (2007), "Kinetics of morphogen gradient formation", Science 315:521',
      url: 'https://publications.mpi-cbg.de/Kicheva_2007_915.pdf',
      detail: 'Dpp in the wing disc: λ = 20.2 ± 5.7 µm, D = 0.10 ± 0.05 µm²/s, k = 2.52 × 10⁻⁴ /s.',
    },
    {
      title: 'Francis & Palsson (1997), "Effective intercellular communication distances are determined by the relative time constants for cyto/chemokine secretion and diffusion", PNAS 94:12258 (PMID 9356436)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/9356436/',
      detail: 'A single cell can effectively communicate over a domain about 250 µm in size, within 10-30 minutes.',
    },
    {
      title: 'Yu et al. (2009), "Fgf8 morphogen gradient forms by a source-sink mechanism with freely diffusing molecules", Nature 461:533 (PMID 19741606)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19741606/',
      detail: 'Free diffusion of single Fgf8 molecules through extracellular space plus receptor-mediated endocytosis as a sink; altering uptake changes the gradient shape.',
    },
    {
      title: 'Wikipedia: Cardiac output',
      url: 'https://en.wikipedia.org/wiki/Cardiac_output',
      detail: 'About 5 L/min at rest for a healthy 70 kg individual.',
    },
    {
      title: 'Wikipedia: Blood volume',
      url: 'https://en.wikipedia.org/wiki/Blood_volume',
      detail: 'A typical adult has about 5 litres of blood.',
    },
    {
      title: 'Wikipedia: Insulin',
      url: 'https://en.wikipedia.org/wiki/Insulin',
      detail: '51 amino acids, 5808 Da; made in beta cells of pancreatic islets; between meals 57-79 pmol/L; plasma half-life about 4-6 minutes.',
    },
    {
      title: 'Wikipedia: Notch signaling pathway',
      url: 'https://en.wikipedia.org/wiki/Notch_signaling_pathway',
      detail: 'Ligand-expressing cells must be adjacent; ligand binding induces proteolytic cleavage releasing the intracellular domain, which acts with CSL in the nucleus; four Notch receptors in mammals; lateral inhibition.',
    },
    {
      title: 'Collier, Monk, Maini & Lewis (1996), "Pattern formation by lateral inhibition with feedback: a mathematical model of delta-notch intercellular signalling", J. Theor. Biol. 183:429 (PMID 9015458)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/9015458/',
      detail: 'Notch activation reduces the ability to produce active Delta; feedback amplifies differences between adjacent cells into fine-grained patterns.',
    },
    {
      title: 'Sprinzak et al. (2010), "Cis-interactions between Notch and Delta generate mutually exclusive signalling states", Nature 465:86 (PMID 20418862)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20418862/',
      detail: 'Response to trans-Delta graded, to cis-Delta sharp at a fixed threshold; mutual inactivation gives sending and receiving states; amplifies differences without transcriptional feedback.',
    },
    {
      title: 'BioNumbers BNID 100721: typical synaptic cleft distance',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100721',
      detail: 'About 20 nm at central synapses (as cited in the Level 0 diffusion topic).',
    },
    {
      title: 'Gregor, Tank, Wieschaus & Bialek (2007), "Probing the limits to positional information", Cell 130:153 (PMC2253670)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2253670/',
      detail: 'Neighbouring nuclei in the fly embryo at cycle 14 are about 8 µm apart.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell, 6th ed.', detail: 'Ch. 15, Cell Signaling (modes of intercellular signalling)' },
  ],
}
