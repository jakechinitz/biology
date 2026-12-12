import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')
/** An exact count with thousands separators, for plain text (outside math). */
const count = (value: number) => value.toLocaleString('en-US')

/** Proton mass in daltons (unified atomic mass units), CODATA 2022 via NIST: 1.007 276 466 5789 u. */
const PROTON_MASS_DA = 1.0072764665789
/** Proton mass as shown to learners, Da. */
const PROTON = 1.00728
/** Natural abundance of carbon-13, about 1.1% (Wikipedia "Carbon-13", CIAAW 1.07%). */
const C13_PERCENT = 1.1

export const massSpec: Topic = {
  id: 'l2-mass-spec',
  level: 2,
  unit: 'structures',
  title: 'Mass spectrometry: weighing molecules',
  summary:
    'Turn molecules into ions without breaking them, sort them by mass-to-charge ratio, then smash selected ions to read their sequence: one half-hour run now identifies about 10,000 human proteins, though abundances spanning seven or more orders of magnitude hide the rarest.',
  prereqs: ['l1-amino-acids'],
  minutes: 20,
  why: `Microscopes show where things are; a mass spectrometer tells you what they are and how much of each there is. It weighs
molecules to a few parts per million, reads protein sequences from fragment masses, and measures thousands of proteins or
metabolites at once. Nearly every protein copy number quoted in this course, and much of the work in Level 9 on
**biomarkers** (molecules in blood or tissue that signal a disease) and on how the body breaks down drugs, rests on it.`,
  body: [
    {
      kind: 'text',
      md: `No balance can weigh a single protein: it is about $10^{-19}$ of a gram. But you can tell heavy from light by how they
move. Give a ping-pong ball and a golf ball the same push and the ping-pong ball flies off faster; give them both the
same electric charge in an electric field and the same is true of molecules. A **mass spectrometer** weighs molecules this way, by charging them and timing or steering their flight.

It does three things in a vacuum (so the flying molecules do not bump into air):

1. **Ionise**: give each molecule an electric charge.
2. **Analyse**: separate the ions by how they move in electric or magnetic fields, which depends on their
   **mass-to-charge ratio**, $m/z$ (mass in daltons divided by the number of charges).
3. **Detect**: count the ions arriving at each $m/z$.

An **ion** is a molecule (or atom) carrying an electric charge, here usually because it has gained or lost protons.

The output is a **spectrum**: ion counts plotted against $m/z$. A dalton (Da) is one twelfth of the mass of a carbon-12
atom, close to the mass of a proton, so a protein of 300 residues weighs about 33 kDa (Level 1).`,
    },
    {
      kind: 'text',
      md: `**The hard part was the first step.** A protein is large and fragile, and the problem was to charge it and lift it into
the vacuum without breaking it. Two gentle ("soft") methods with very little fragmentation made biological mass
spectrometry possible, and John Fenn and Koichi Tanaka shared half of the
2002 Nobel Prize in Chemistry for them:

- **Electrospray ionisation (ESI)**: the sample solution is sprayed from a fine needle at high voltage into tiny charged
  droplets; as the **solvent** (the liquid the sample is dissolved in) evaporates, the charge is left on the molecules.
  Malcolm Dole first coupled electrospray to mass spectrometry in 1968; Yamashita and Fenn's 1984 work made it
  practical. It couples naturally to **liquid chromatography**, in which the sample is pumped through a thin column
  packed with fine beads: different molecules cling to the beads more or less strongly and so come out at different
  times, like runners of different speeds spreading out along a race, and the spray carries each into the machine as it
  emerges.
- **Matrix-assisted laser desorption/ionisation (MALDI)**: the sample is mixed into a **matrix**, a crystalline chemical
  that absorbs laser light (a laser makes an intense beam of one pure colour), and a laser pulse blasts matrix and sample
  into the gas phase as ions, mostly singly charged at reduced pressure. In
  1987 Tanaka's group used a related laser method to ionise a 34,472 Da protein intact.`,
    },
    {
      kind: 'text',
      md: `**Many charges, one mass.** Electrospray adds protons. A molecule of mass $M$ carrying $z$ extra protons appears at

$$\\frac{m}{z} = \\frac{M + z\\,m_p}{z}, \\qquad m_p = 1.00728 \\text{ Da}$$

A large protein picks up many protons, so it shows up as an *envelope* of peaks, one per charge state, all at modest
$m/z$. That is why ESI can weigh kilodalton-to-megadalton molecules on analysers with limited $m/z$ range. Two
neighbouring peaks are enough to solve for both unknowns: if $m_1$ (charge $z$) and $m_2$ (charge $z+1$) are adjacent,

$$z = \\frac{m_2 - m_p}{m_1 - m_2}, \\qquad M = z\\,(m_1 - m_p)$$`,
    },
    {
      kind: 'text',
      md: `**Sorting by m/z.** Two analysers show the physics:

- **Time of flight (TOF).** Ions accelerated through a voltage $U$ all gain kinetic energy $zeU = \\tfrac{1}{2}mv^2$, so
  lighter ions fly faster. Over a tube of length $L$ the flight time is
  $$t = L\\sqrt{\\frac{m}{2zeU}} \\;\\propto\\; \\sqrt{m/z}$$
  Four times the $m/z$ takes twice as long.
- **Orbitrap.** Ions orbit a spindle-shaped electrode and oscillate along it at a frequency that depends on $m/z$. As
  they swing to and fro they pull charge back and forth in nearby metal plates, a tiny alternating current (the
  **image current**). That signal is a mixture of many frequencies at once, and a **Fourier transform**, the mathematical
  step that splits a mixed signal into its separate frequencies, turns it into a spectrum, like an ear picking out
  the separate notes in a chord.
  Long recordings give very sharp frequency peaks, hence very precise masses.`,
    },
    {
      kind: 'text',
      md: `**Isotopes as a built-in ruler.** Atoms of one element can come in slightly different weights, called
**isotopes**: they have the same number of protons (so the same chemistry) but different numbers of neutrons, the
uncharged particles in the nucleus. Most carbon is carbon-12 (6 protons, 6 neutrons). About 1.1% of carbon atoms are
carbon-13, with one extra neutron, so one dalton heavier.

A peptide with $n$
carbons therefore has an "M+1" peak about $1.1\\% \\times n$ the height of its main peak (for modest $n$), followed by
smaller M+2, M+3 peaks. The isotope peaks of an ion with charge $z$ are spaced $1/z$ apart in $m/z$, so their spacing
reads off the charge directly. Separating them needs a **resolving power** $R = m/\\Delta m$ (how finely the instrument
can tell two close masses apart: an $R$ of 10,000 separates masses differing by one part in 10,000) larger than the
$m/z$ divided by the spacing.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A mass spectrometer measures $m/z$, never mass alone. Charge state, isotopes and **adducts** (extra ions, such as
sodium, that stick to a molecule) all shift where a molecule appears, and the first job in reading any spectrum is to work out which peaks belong together.`,
    },
    {
      kind: 'text',
      md: `**Reading sequence: tandem MS.** In *tandem* mass spectrometry (MS/MS) the instrument selects ions of one $m/z$,
breaks them by collisions with gas, and measures the fragments. Peptides tend to break at the peptide bonds, giving a
ladder of fragments; the mass differences between rungs are residue masses, so the ladder spells out the sequence.
Software matches each fragment spectrum against the peptides predicted from the **genome** (the organism's complete DNA,
which spells out every protein it can make).`,
    },
    {
      kind: 'text',
      md: `**Bottom-up proteomics.** Whole proteins are hard to fragment and identify, so cells are **lysed** (burst open) and
their proteins digested with **trypsin**, a protein-cutting enzyme from the gut (the pancreas makes it to digest food), which cuts after lysine (K) and arginine (R) unless the next residue is proline. Most of the
resulting peptides end in one of these basic residues (Level 1), which readily carries a proton. Liquid chromatography spreads hundreds of
thousands of peptides out over time, the mass spectrometer surveys them (MS1) and fragments as many as it can (MS/MS),
and software assembles the identified peptides back into proteins.

The depth this reaches has grown fast:

| Year | What was measured | Depth |
|---|---|---|
| 2011 | HeLa cells, many hours of measurement | 166,420 peptides identifying 10,255 proteins |
| 2017 | HeLa, extensive peptide fractionation | about 584,000 peptides, about 14,200 protein isoforms from about 12,200 genes |
| 2024 | human cells, one run with a fast Orbitrap Astral instrument | about 10,000 protein groups in 30 minutes, about 7,000 in 5 minutes; 48 proteomes per day |

**Fractionation** means splitting the sample into many portions and running each separately, to dig deeper. One gene can
give several slightly different versions of a protein, its **isoforms**. A **protein group** is a set of proteins that
the detected peptides cannot tell apart, counted as one. A **proteome** is the full set of proteins in a sample.`,
    },
    {
      kind: 'text',
      md: `**The dynamic range problem.** Abundances in a cell are wildly unequal. In a human cell line the quantified proteins
span seven orders of magnitude, up to about 20 million copies per cell; in **blood plasma** (the liquid part of blood,
with the cells removed), more than ten orders of magnitude separate **albumin**, the most abundant plasma protein, from
the rarest proteins measured clinically. In the classic mode the instrument chooses the most intense
peptides for fragmentation, so rare peptides are drowned out by common ones. Fractionating the sample,
removing the abundant proteins, or targeting known peptides are the usual remedies.`,
    },
    {
      kind: 'text',
      md: `**Counting copies.** Calibrated against known amounts, the summed peptide signal of a protein gives its copies per
cell. Such measurements (Beck et al. and Nagaraj et al., 2011) found at least 10,000 proteins **expressed** (actually
made from their genes) in a single human cell line, with more than 90% of them within a factor of 60 of the median abundance. These numbers carry real
uncertainty: totals for yeast (the single-celled fungus of baking and brewing) and mammalian cells from mass spectrometry
come out up to tenfold lower than estimates from cell volume and protein density, possibly from calibration issues.`,
    },
    {
      kind: 'text',
      md: `**Metabolomics** applies the same machines to small molecules: sugars, amino acids, lipids, drugs. It is harder in
one way, because there is no sequence ladder to read and different molecules (isomers) can have identical masses, so
identification leans on **retention time** (when the molecule comes out of the chromatography column), fragment patterns
and reference libraries of measured standards. The first draft of the human **metabolome** database (the catalogue of
all small molecules in the body, 2007) listed about 2,500 metabolites. Level 3's metabolite pools and Level 9's drug metabolism both
rest on such measurements.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Not detected" in a proteomics table does not mean "not present". It usually means below the depth the run reached,
or digested into peptides that ionise poorly. Absence claims need targeted measurements.`,
    },
  ],
  worked: {
    problem: `An electrospray spectrum of a protein shows two neighbouring peaks at $m/z$ 1417.67 and 1308.70. What are their
charge states and the protein's mass? (Proton mass 1.00728 Da.)`,
    steps: [
      'The peak at higher $m/z$ (1417.67) has one charge fewer: call it $z$, and the other $z+1$.',
      '$z = (m_2 - m_p)/(m_1 - m_2) = (1308.70 - 1.00728)/(1417.67 - 1308.70) = 1307.69/108.97 \\approx 12.0$.',
      'So the peaks are the 12+ and 13+ ions.',
      '$M = z(m_1 - m_p) = 12 \\times (1417.67 - 1.00728) = 12 \\times 1416.66 \\approx 17{,}000$ Da.',
    ],
    answer: `Charges 12+ and 13+, and a mass of about 17,000 Da (17 kDa, roughly 155 residues). A real spectrum shows a whole
envelope of such peaks, and software fits all of them together.`,
  },
  problems: [
    {
      id: 'mz',
      make(rng) {
        const M = rng.pick([1500, 2400, 8600, 17000, 25000, 66000])
        const z = M < 3000 ? rng.pick([1, 2, 3]) : rng.pick([8, 10, 15, 20, 30])
        const mz = (M + z * PROTON) / z
        return {
          kind: 'numeric',
          prompt: `A molecule of mass ${count(M)} Da picks up ${z} protons in electrospray. At what $m/z$ does it appear? (Proton
mass ${PROTON} Da.)`,
          answer: mz,
          unit: 'm/z',
          // Leaving out the protons (M/z) is 0.012-0.2% off, so the tolerance must be tighter than that: 0.005%.
          tolerance: 0.00005,
          solution: `$(M + z m_p)/z = (${fmt(M)} + ${z} \\times ${PROTON}) / ${z} =$ ${num(mz, 6)}.`,
        }
      },
    },
    {
      id: 'deconvolve',
      make(rng) {
        const M = rng.pick([12000, 17000, 24000, 35000, 50000])
        const z = rng.pick([9, 12, 15, 20])
        const m1 = Math.round(((M + z * PROTON_MASS_DA) / z) * 100) / 100
        const m2 = Math.round(((M + (z + 1) * PROTON_MASS_DA) / (z + 1)) * 100) / 100
        const zFound = Math.round((m2 - PROTON) / (m1 - m2))
        const mass = zFound * (m1 - PROTON)
        return {
          kind: 'numeric',
          prompt: `Two neighbouring electrospray peaks of one protein sit at $m/z$ ${m1.toFixed(2)} and ${m2.toFixed(2)}. What is the
protein's mass in Da? (Proton mass ${PROTON} Da.)`,
          answer: mass,
          unit: 'Da',
          // Ignoring the proton mass (M = z·m1) is at least 0.018% off; rounding the peaks to 0.01 costs under 0.001%.
          tolerance: 0.0001,
          solution: `$z = (m_2 - m_p)/(m_1 - m_2) = (${m2.toFixed(2)} - ${PROTON}) / (${m1.toFixed(2)} - ${m2.toFixed(2)}) \\approx ${zFound}$.
$M = z(m_1 - m_p) = ${zFound} \\times (${m1.toFixed(2)} - ${PROTON}) \\approx$ ${num(mass, 5)} Da.`,
          hint: 'The higher-m/z peak carries one charge fewer than its neighbour.',
        }
      },
    },
    {
      id: 'tof',
      make(rng) {
        const mz1 = rng.pick([500, 1000, 1500])
        const factor = rng.pick([2, 4, 9, 0.25])
        const mz2 = mz1 * factor
        const t1 = rng.pick([10, 20, 30])
        const t2 = t1 * Math.sqrt(mz2 / mz1)
        return {
          kind: 'numeric',
          prompt: `In a time-of-flight analyser, an ion of $m/z$ ${count(mz1)} takes ${t1} µs to reach the detector. How long, in µs,
does an ion of $m/z$ ${count(mz2)} take in the same instrument?`,
          answer: t2,
          unit: 'µs',
          solution: `Flight time grows as $\\sqrt{m/z}$: $${t1} \\times \\sqrt{${fmt(mz2)}/${fmt(mz1)}} =$ ${num(t2)} µs.`,
          hint: 'Equal kinetic energy $zeU$ for all ions, so $v \\propto \\sqrt{z/m}$.',
        }
      },
    },
    {
      id: 'isotope-spacing',
      make(rng) {
        const z = rng.pick([1, 2, 3, 4, 5, 10])
        const spacing = 1 / z
        return {
          kind: 'numeric',
          prompt: `The isotope peaks of one ion are spaced ${fmtPlain(spacing, 3)} apart in $m/z$. What is the ion's charge?`,
          answer: z,
          unit: 'charges',
          tolerance: 0.01,
          solution: `Neighbouring isotopes differ by about 1 Da, which appears as $1/z$ in $m/z$: $z = 1/${fmt(spacing, 3)} = ${z}$.`,
        }
      },
    },
    {
      id: 'm-plus-one',
      make(rng) {
        const n = rng.pick([10, 20, 30, 40, 50])
        const ratio = C13_PERCENT * n
        return {
          kind: 'numeric',
          prompt: `A peptide contains ${n} carbon atoms. Carbon-13 makes up about ${C13_PERCENT}% of natural carbon. Using the
approximation M+1/M ≈ ${C13_PERCENT}% × $n$, how tall is the M+1 peak as a percentage of the main peak?`,
          answer: ratio,
          unit: '%',
          solution: `${C13_PERCENT}% × ${n} = ${num(ratio)}%. (For large molecules the exact binomial calculation is needed, and the
M+1 peak can exceed the monoisotopic one.)`,
        }
      },
    },
    {
      id: 'resolving-power',
      make(rng) {
        const mz = rng.pick([500, 800, 1000, 1500])
        const z = rng.pick([1, 2, 5, 10, 20])
        const R = mz / (1 / z)
        return {
          kind: 'numeric',
          prompt: `To separate the isotope peaks of an ion at $m/z$ ${count(mz)} with charge ${z}+, what resolving power
$R = (m/z)/\\Delta(m/z)$ is needed at minimum?`,
          answer: R,
          solution: `Spacing: $1/${z} = ${fmt(1 / z, 3)}$. $R = ${fmt(mz)} / ${fmt(1 / z, 3)} =$ ${num(R)}. Higher charges need higher resolving power.`,
        }
      },
    },
    {
      id: 'tryptic-peptides',
      make(rng) {
        const k = rng.int(10, 40)
        const r = rng.int(8, 30)
        const kp = rng.int(0, 3)
        const peptides = k + r - kp + 1
        return {
          kind: 'numeric',
          prompt: `A protein contains ${k} lysines and ${r} arginines. ${kp === 0 ? 'None is' : kp === 1 ? 'One of them is' : `${kp} of them are`}
followed by proline, and none is the last residue. Assuming trypsin cuts completely, how many peptides does it produce?`,
          answer: peptides,
          unit: 'peptides',
          tolerance: 0.01,
          solution: `Cut sites: ${k} + ${r} − ${kp} (K or R before proline is not cut) = ${k + r - kp}. Each cut adds one piece:
${k + r - kp} + 1 = ${peptides} peptides.`,
          hint: 'n cuts in a chain give n + 1 pieces.',
        }
      },
    },
    {
      id: 'dynamic-range',
      make(rng) {
        const high = rng.pick([2e7, 1e7, 5e6])
        const low = rng.pick([1, 10, 50, 100])
        const orders = Math.log10(high / low)
        return {
          kind: 'numeric',
          prompt: `The most abundant protein in a cell line has ${num(high)} copies per cell and a rare signalling protein (one that relays messages inside the cell) has
${low}. How many orders of magnitude separate them?`,
          answer: orders,
          unit: 'orders',
          solution: `$\\log_{10}(${fmt(high)}/${low}) = \\log_{10}(${fmt(high / low)}) =$ ${num(orders)}.`,
        }
      },
    },
    {
      id: 'why-missed',
      make() {
        return {
          kind: 'choice',
          prompt: 'A transcription factor (a protein that switches genes on or off) known from genetics to be expressed is missing from a deep proteomics run of the same cells. What is the most likely explanation?',
          options: [
            'Its peptides were too rare to be selected among far more abundant peptides, or ionised poorly: absence of evidence, not evidence of absence.',
            'Mass spectrometers can only detect enzymes, not DNA-binding proteins.',
            'Trypsin does not cut transcription factors, so they leave no peptides.',
            'The protein must be absent, because 10,000 proteins covers the whole genome.',
          ],
          correct: 0,
          solution: `Abundances span seven or more orders of magnitude, and transcription factors are often low-copy. The instrument
fragments the most intense peptides first, so rare ones are easily missed.`,
        }
      },
    },
    {
      id: 'measures-what',
      make() {
        return {
          kind: 'choice',
          prompt: 'What does a mass spectrometer actually measure for each ion?',
          options: [
            'Its mass-to-charge ratio, from how it moves in electric or magnetic fields',
            'Its mass alone, independent of charge',
            'Its charge alone, from the voltage it produces at the detector',
            'Its size and shape, from how much it scatters light',
          ],
          correct: 0,
          solution: 'Every analyser sorts by m/z. Charge must be inferred, for example from isotope spacing or from neighbouring charge states.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Human serum albumin"',
      url: 'https://en.wikipedia.org/wiki/Human_serum_albumin',
      detail: 'The most abundant protein in human blood plasma; about half of serum protein.',
    },
    {
      title: 'Nobel Prize in Chemistry 2002, summary',
      url: 'https://www.nobelprize.org/prizes/chemistry/2002/summary/',
      detail: 'John B. Fenn and Koichi Tanaka, one quarter each, "for their development of soft desorption ionisation methods for mass spectrometric analyses of biological macromolecules"; Kurt Wüthrich one half for NMR.',
    },
    {
      title: 'Wikipedia, "Electrospray ionization"',
      url: 'https://en.wikipedia.org/wiki/Electrospray_ionization',
      detail: 'Multiply charged ions [M + nH]n+; charge-state envelope; extends the mass range to kDa-MDa; Dole 1968; Yamashita and Fenn 1984; soft ionisation with very little fragmentation.',
    },
    {
      title: 'NIST CODATA, "proton mass in u"',
      url: 'https://physics.nist.gov/cgi-bin/cuu/Value?mpu',
      detail: '1.007 276 466 5789(83) u.',
    },
    {
      title: 'Wikipedia, "Matrix-assisted laser desorption/ionization"',
      url: 'https://en.wikipedia.org/wiki/Matrix-assisted_laser_desorption/ionization',
      detail: 'Laser energy-absorbing matrix creates ions from large molecules with minimal fragmentation; mainly singly charged ions at reduced pressure; Tanaka (1987-88) ionised the 34,472 Da protein carboxypeptidase-A, one quarter of the 2002 Nobel Prize.',
    },
    {
      title: 'Wikipedia, "Time-of-flight mass spectrometry"',
      url: 'https://en.wikipedia.org/wiki/Time-of-flight_mass_spectrometry',
      detail: 'qU = ½mv²; t = d/√(2U) · √(m/q).',
    },
    {
      title: 'Wikipedia, "Orbitrap"',
      url: 'https://en.wikipedia.org/wiki/Orbitrap',
      detail: 'Ions orbit a spindle electrode; the image current is Fourier-transformed into a mass spectrum (Makarov 2000).',
    },
    {
      title: 'Wikipedia, "Carbon-13"',
      url: 'https://en.wikipedia.org/wiki/Carbon-13',
      detail: 'Natural abundance 1.07% (CIAAW); M+1 peak ≈ 1.1% per carbon atom.',
    },
    {
      title: 'Wikipedia, "Trypsin"',
      url: 'https://en.wikipedia.org/wiki/Trypsin',
      detail: 'Cleaves at the carboxyl side of lysine and arginine, except when followed by proline; a protease of the vertebrate digestive system, made in the pancreas and active in the small intestine.',
    },
    {
      title: 'Nagaraj et al. (2011), "Deep proteome and transcriptome mapping of a human cancer cell line", Mol. Syst. Biol. 7:548',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3261714/',
      detail: '166,420 unique peptides, 10,255 proteins from 9,207 genes in HeLa; > 90% of abundances within a factor of 60 of the median.',
    },
    {
      title: 'Beck et al. (2011), "The quantitative proteome of a human cell line", Mol. Syst. Biol. 7:549',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3261713/',
      detail: 'At least ≈ 10,000 proteins expressed; concentrations span seven orders of magnitude up to 20,000,000 copies per cell.',
    },
    {
      title: 'Bekker-Jensen et al. (2017), "An optimized shotgun strategy for the rapid generation of comprehensive human proteomes", Cell Systems 4:587',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5493283/',
      detail: 'HeLa: ≈ 584,000 unique peptides, ≈ 14,200 protein isoforms (≈ 12,200 protein-coding genes).',
    },
    {
      title: 'Guzman et al. (2024), "Ultra-fast label-free quantification and comprehensive proteome coverage with narrow-window data-independent acquisition", Nature Biotechnology 42:1855',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11631760/',
      detail: 'Orbitrap Astral: ≈ 10,000 human protein groups in half an hour, ≈ 7,000 in 5 min, 48 human proteomes per day.',
    },
    {
      title: 'Anderson & Anderson (2002), "The human plasma proteome: history, character, and diagnostic prospects", Mol. Cell. Proteomics 1:845',
      url: 'https://doi.org/10.1074/mcp.R200007-MCP200',
      detail: 'More than 10 orders of magnitude in concentration separate albumin and the rarest proteins measured clinically.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many proteins are in a cell?"',
      url: 'https://book.bionumbers.org/how-many-proteins-are-in-a-cell/',
      detail: 'Mass-spectrometry totals for yeast and mammalian cells up to ≈ 10-fold lower than predicted, possibly from calibration issues.',
    },
    {
      title: 'Wikipedia, "Metabolomics"',
      url: 'https://en.wikipedia.org/wiki/Metabolomics',
      detail: 'First draft of the human metabolome (2007): ≈ 2,500 metabolites, 1,200 drugs and 3,500 food components (HMDB).',
    },
  ],
}
