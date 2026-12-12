import { fmt, num } from '../answers'
import { ELEMENTARY_CHARGE } from '../constants'
import type { Topic } from '../types'

/** RT at 37 °C as the problems state it, kJ/mol. */
const RT_SHOWN = 2.58

/** Rise per residue along an alpha helix, nm (Wikipedia: Alpha helix). */
const HELIX_RISE_NM = 0.15

export const membraneProteins: Topic = {
  id: 'l1-membrane-proteins',
  level: 1,
  unit: 'membranes',
  title: 'Channels, carriers and pumps',
  summary: 'Channels pass about 10⁷ ions per second down their gradient, carriers about 10² molecules by changing shape, pumps about 10² by spending ATP to go uphill.',
  prereqs: ['l1-bilayer', 'l1-protein-structure', 'l0-electrochemical'],
  minutes: 20,
  why: `The bilayer blocks ions and sugars almost completely, so everything a cell exchanges with its surroundings
passes through proteins. Three designs do that job, and they differ in speed by a factor of about a hundred thousand
for physical reasons worth understanding. Nerve impulses, the proton-driven ATP factory of mitochondria and most of a
cell's energy budget are built from these three designs.`,
  body: [
    {
      kind: 'text',
      md: `Picture the membrane as the wall of a walled city. The wall keeps almost everything out; all trade goes through
gates, and the gates come in three designs: open archways, revolving doors, and doors with a paid porter who can carry
goods uphill. This topic is about those gates, which are proteins set into the membrane. Here is one, drawn from its
measured atomic structure:`,
    },
    {
      kind: 'media',
      id: 'pdb101-motm-atp-synthase-dimer',
      caption: 'An illustration (not a photograph) built from a real atomic structure: two copies of ATP synthase sitting in the membrane of a mitochondrion. Notice the band of the membrane and how the protein passes right through it, with large parts sticking out on each side. Level 3 explains this machine.',
    },
    {
      kind: 'text',
      md: `About a quarter of protein-coding genes encode **membrane proteins**: proteins that sit in a membrane rather
than floating in the cytoplasm. The ones that span it face an awkward problem. The middle of the membrane is oil, and a
protein chain is full of polar groups: every peptide bond has an N-H and a C=O that would like hydrogen-bond partners.`,
    },
    {
      kind: 'text',
      md: `The usual solution is the **transmembrane α-helix**. In a helix the backbone N-H and C=O groups bond to each
other inside the helix, so nothing polar is left exposed, and the side chains facing outward can be oily. How long
must the helix be? The hydrophobic core is about 3 nm thick and a helix rises 0.15 nm per residue, so

$$\\frac{3\\ \\text{nm}}{0.15\\ \\text{nm per residue}} = 20\\ \\text{residues}.$$

A stretch of about twenty mostly hydrophobic amino acids is the fingerprint used to predict membrane-spanning segments
from a gene sequence. Many proteins cross back and forth with several such helices; some, instead, roll β-strands into
a barrel.`,
    },
    {
      kind: 'text',
      md: `**Three designs.** Proteins that move things across a membrane come in three kinds:

- A **channel** is a pore. When open, ions stream through it, always down their electrochemical gradient (the
  combined push of concentration and voltage from Level 0).
- A **carrier** (or transporter) binds its cargo on one side, changes shape so the binding site faces the other side,
  and releases it. This is called **alternating access**. A carrier can couple two cargoes, using one ion running
  downhill to drag another molecule uphill.
- A **pump** is a carrier that pays with ATP, so it can push cargo up its gradient on its own.`,
    },
    {
      kind: 'text',
      md: `| Kind | Example | Rate per protein |
|---|---|---|
| Water channel | Aquaporin (per **monomer**, one chain of the four-chain protein) | about $10^9$ water molecules/s |
| Ion channel | K⁺ (potassium) channel | $10^7$-$10^8$ ions/s |
| Fast carrier | Cl⁻/HCO₃⁻ exchanger of red blood cells (swaps chloride for bicarbonate) | about $10^5$/s |
| Typical carrier | Sugar transporters | about 100/s (30-300) |
| Pump | Na⁺/K⁺-ATPase (an **ATPase** is an enzyme that splits ATP) | about 150 cycles/s at full speed |

The gap comes from what must happen per molecule. A channel does not move at all while ions pass, so its limit is
how fast ions can diffuse in single file. A carrier must change its whole shape once for every cargo, a motion that
takes milliseconds. A pump must also bind ATP, split it and release the products every cycle.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Channel about $10^7$ ions/s; carrier about $10^2$/s; pump about $10^2$/s.** An ampere is one coulomb of charge
per second, so one picoampere (pA, $10^{-12}$ A) of current is
$10^{-12} / 1.6 \\times 10^{-19} \\approx 6 \\times 10^6$ ions per second, so single open channels, which carry a few
pA, can be measured one molecule at a time.`,
    },
    {
      kind: 'text',
      md: `**How a channel chooses: the K⁺ selectivity filter.** Potassium channels let K⁺ through at $10^7$-$10^8$
ions per second, close to the rate at which K⁺ diffuses in water, while passing Na⁺ more than 1000 times less well.
That looks paradoxical: Na⁺ (radius 0.95 Å) is *smaller* than K⁺ (1.33 Å). A sieve would let the smaller ion through.

The structure solved by Roderick MacKinnon's group in 1998 (Nobel Prize 2003) explained it. The narrowest part, the
**selectivity filter**, is lined by backbone **carbonyl** oxygens (the O of each backbone C=O) from a five-residue
**motif**, a short recurring sequence, TVGYG (Thr-Val-Gly-Tyr-Gly), contributed by each of four subunits.

Water molecules normally surround a K⁺ ion; to enter the filter the ion must shed them. The carbonyl
oxygens sit exactly where those water oxygens were, so a K⁺ ion trades its water shell for an equally good one and pays
almost nothing. Na⁺ is too small to touch all the oxygens at once, so for Na⁺ shedding water is a net loss, and it
stays out.`,
    },
    {
      kind: 'text',
      md: `Selectivity is a free-energy difference. By the Boltzmann factor, a preference of 1000 to 1 corresponds to
$kT \\ln 1000 \\approx 7\\,kT$, about 18 kJ/mol at 37 °C, a few hydrogen bonds' worth. The filter has four K⁺ sites in a
row, about 3.3 Å apart, and holds two to two and a half ions on average, usually with a water molecule between
neighbours. Their mutual repulsion pushes the leading ion out as a new one enters, which is why tight binding and fast
flow coexist.`,
    },
    {
      kind: 'text',
      md: `**A carrier: the glucose transporter.** The human glucose transporters (GLUTs, for "glucose transporter") have
twelve membrane-spanning helices. Glucose binds in a pocket open to one side; the protein rocks so the pocket opens to the other side; glucose
leaves. With no energy input this only lets glucose run down its concentration gradient (**facilitated diffusion**),
but at a rate a bare bilayer could never match. Other carriers couple cargo to Na⁺ or H⁺ running downhill, which lets
the cell concentrate sugars and amino acids using an ion gradient that a pump built.`,
    },
    {
      kind: 'text',
      md: `**A pump: the sodium-potassium ATPase.** Discovered by Jens Skou in 1957 (Nobel Prize 1997), it moves
**3 Na⁺ out and 2 K⁺ in for each ATP**. One net positive charge leaves per cycle, so the pump is **electrogenic**:
it contributes a little to the negative inside voltage. The electrochemical topic showed that one cycle costs about
41 kJ/mol against typical gradients, which fits within the 47-70 kJ/mol that ATP hydrolysis delivers in cells.

The bill is large. Cells typically spend about 30% of their ATP on this one pump, and nerve cells up to 70%, because
every nerve impulse lets Na⁺ in and K⁺ out that must be pumped back.`,
    },
    {
      kind: 'text',
      md: `**Aquaporins.** Water crosses a bare bilayer reasonably well, but cells that move a lot of water, such as
those of the kidney, need much more. Aquaporins (discovered by Peter Agre, Nobel Prize 2003) are tetramers; each
monomer is a bundle of six helices around a narrow pore, lined in part by two **conserved** (the same in every
aquaporin) Asn-Pro-Ala (NPA) motifs,
that passes about a billion water molecules per second in single file. The pore blocks ions, **including protons**. That matters: a pore that leaked protons
would short-circuit the proton gradients that power mitochondria.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Channels are passive" does not mean channels are unimportant to energy. Channels never move ions uphill, but
every ion a channel lets run downhill is one a pump must later push back with ATP. In a neuron the channels spend the
gradient and the pump pays for it. Level 7 builds the action potential (the nerve impulse) from voltage-gated channels, which open when the membrane
voltage changes; Level 3 meets ATP
synthase, a pump running backwards that makes ATP from a proton gradient.`,
    },
  ],
  worked: {
    problem: `An *E. coli* cell takes up about $2 \\times 10^9$ sugar molecules over a cell cycle of about 2000 s. If each
sugar transporter moves about 100 molecules per second, how many transporters does the cell need? How many open K⁺
channels would carry the same number of ions per second?`,
    steps: [
      'Required rate: $2 \\times 10^9 / 2000 = 10^6$ sugars per second.',
      'Carriers: $10^6 / 100 = 10^4$ transporters.',
      'Channels at about $10^7$ ions/s each: $10^6 / 10^7 = 0.1$, a tenth of one open channel.',
    ],
    answer: `About ten thousand sugar transporters, against a tenth of a channel for the same flux. With each transporter
covering 10-20 nm², ten thousand take up only a few percent of the 6 µm² membrane, but the comparison shows why the
fastest transport is always through pores.`,
  },
  problems: [
    {
      id: 'current-to-ions',
      make(rng) {
        const pA = rng.pick([0.5, 1, 2, 3, 5, 10])
        const ions = (pA * 1e-12) / ELEMENTARY_CHARGE
        return {
          kind: 'numeric',
          prompt: `A single open channel carries a current of ${pA} pA of a monovalent ion. How many ions pass through it per
second? (One ion carries $1.6 \\times 10^{-19}$ C.)`,
          answer: ions,
          unit: 'ions/s',
          solution: `$${pA} \\times 10^{-12}$ C/s $\\div 1.6 \\times 10^{-19}$ C per ion $\\approx$ ${num(ions)} ions/s.`,
          hint: '1 A is 1 coulomb per second; 1 pA is $10^{-12}$ A.',
        }
      },
    },
    {
      id: 'transporters-needed',
      make(rng) {
        const sugars = rng.pick([1e9, 2e9, 5e9])
        const cycle = rng.pick([1200, 2000, 3600])
        const rate = rng.pick([30, 100, 300])
        const n = sugars / cycle / rate
        return {
          kind: 'numeric',
          prompt: `A bacterium must import ${num(sugars)} sugar molecules during a ${cycle} s cell cycle. Each sugar
transporter moves ${rate} molecules per second. About how many transporters does it need?`,
          answer: n,
          unit: 'transporters',
          solution: `Rate needed: ${num(sugars)} / ${cycle} = ${num(sugars / cycle)} per second. Divided by ${rate} per
transporter: ${num(n)} transporters.`,
        }
      },
    },
    {
      id: 'selectivity-energy',
      make(rng) {
        const ratio = rng.pick([10, 100, 1000, 10000])
        const dg = RT_SHOWN * Math.log(ratio)
        return {
          kind: 'numeric',
          prompt: `A channel passes ion A ${fmt(ratio)} times more readily than ion B. Treating this as a Boltzmann factor,
what free-energy difference, in kJ/mol, does the channel make between the two ions at 37 °C ($RT = 2.58$ kJ/mol)?`,
          answer: dg,
          unit: 'kJ/mol',
          solution: `$\\Delta\\Delta G = RT \\ln(${fmt(ratio)}) = 2.58 \\times ${fmt(Math.log(ratio))} \\approx$ ${num(dg)} kJ/mol.
Each factor of 10 costs about 5.9 kJ/mol.`,
        }
      },
    },
    {
      id: 'tm-helix',
      make(rng) {
        const d = rng.pick([2.4, 2.7, 3, 3.3, 3.6])
        const n = d / HELIX_RISE_NM
        return {
          kind: 'numeric',
          prompt: `A membrane's hydrophobic core is ${d} nm thick. An α-helix rises 0.15 nm per residue. About how many
residues must a helix have to span the core?`,
          answer: n,
          unit: 'residues',
          solution: `${d} nm / 0.15 nm per residue = ${num(n)} residues.`,
        }
      },
    },
    {
      id: 'pumps-needed',
      make(rng) {
        const leak = rng.pick([1e8, 3e8, 1e9, 3e9])
        const turnover = rng.pick([50, 100, 150])
        const pumps = leak / (3 * turnover)
        return {
          kind: 'numeric',
          prompt: `Na⁺ leaks into a cell at ${num(leak)} ions per second. Each Na⁺/K⁺ pump runs ${turnover} cycles per
second and exports 3 Na⁺ per cycle. How many pumps are needed to keep up?`,
          answer: pumps,
          unit: 'pumps',
          solution: `Each pump exports $3 \\times ${turnover} = ${3 * turnover}$ Na⁺/s. ${num(leak)} / ${3 * turnover} $\\approx$ ${num(pumps)}
pumps, spending ${num(pumps * turnover)} ATP per second between them.`,
          hint: 'Count Na⁺ per cycle, not cycles.',
        }
      },
    },
    {
      id: 'throughput-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these membrane proteins from the highest to the lowest number of molecules moved per second by one protein.',
          items: [
            'Aquaporin monomer (water)',
            'K⁺ channel (K⁺ ions)',
            'Red-cell Cl⁻/HCO₃⁻ exchanger',
            'Na⁺/K⁺ pump (Na⁺ ions)',
          ],
          solution: `About $10^9$, $10^7$-$10^8$, $10^5$ and a few hundred Na⁺ per second (about 150 cycles of 3 Na⁺). Pores beat carriers, and carriers that
must change shape and split ATP every cycle are slowest.`,
        }
      },
    },
    {
      id: 'why-na-excluded',
      make() {
        return {
          kind: 'choice',
          prompt: 'Na⁺ is smaller than K⁺, yet K⁺ channels pass K⁺ more than 1000 times better. Why?',
          options: [
            'The filter\'s carbonyl oxygens replace K⁺\'s water shell exactly; Na⁺ is too small to be held by them, so losing its water costs it energy.',
            'The pore is too narrow for Na⁺, which is larger than K⁺ once both have lost their water shells.',
            'Na⁺ carries a larger charge than K⁺ and is repelled by the positive charges lining the pore.',
            'The channel binds Na⁺ so tightly that it plugs the pore and never comes out the other side.',
          ],
          correct: 0,
          solution: `Selectivity is energetic, not a sieve. Bare Na⁺ (0.95 Å) is smaller than bare K⁺ (1.33 Å); both carry one
charge. The filter makes shedding water nearly free for K⁺ but costly for Na⁺.`,
        }
      },
    },
    {
      id: 'aquaporin-protons',
      make() {
        return {
          kind: 'choice',
          prompt: 'Aquaporins pass about a billion water molecules per second but block protons. Why does blocking protons matter to the cell?',
          options: [
            'A proton leak would dissipate the proton gradients that cells use to make ATP and drive transport.',
            'Protons would bind the water molecules and stop them moving through the pore.',
            'Protons are too large to fit through any channel, so blocking them has no effect.',
            'Letting protons in would raise the cell\'s pH and make it too alkaline.',
          ],
          correct: 0,
          solution: `Proton gradients across membranes store energy (the proton-motive force of Level 0). A water pore that also
conducted protons would short-circuit them. Protons flowing in would lower the pH, not raise it.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Phillips, "Membranes by the Numbers" (arXiv 1703.02066)',
      url: 'https://arxiv.org/pdf/1703.02066',
      detail: 'Roughly 1/4 of protein-coding genes correspond to membrane proteins.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the thickness of the cell membrane?"',
      url: 'https://book.bionumbers.org/what-is-the-thickness-of-the-cell-membrane/',
      detail: 'Hydrophobic core ≈ 3 nm; transmembrane helices ≈ 4 nm long.',
    },
    {
      title: 'Wikipedia: Alpha helix',
      url: 'https://en.wikipedia.org/wiki/Alpha_helix',
      detail: '3.6 residues per turn; rise of 1.5 Å (0.15 nm) per residue; the most common structure crossing membranes.',
    },
    {
      title: 'Wikipedia: Transmembrane domain',
      url: 'https://en.wikipedia.org/wiki/Transmembrane_domain',
      detail: 'Transmembrane domains consist of one or several α-helices or a β-barrel.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many ions pass through an ion channel per second?"',
      url: 'https://book.bionumbers.org/how-many-ions-pass-through-an-ion-channel-per-second/',
      detail: '≈ 10⁷ ions per second through an open channel; single-channel currents of a few pA; 1 pA ≈ 10⁷ ions/s.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the rates of membrane transporters?"',
      url: 'https://book.bionumbers.org/what-are-the-rates-of-membrane-transporters/',
      detail: 'Sugar transporters ≈ 100 s⁻¹ (30-300); red-cell chloride-bicarbonate exchanger ≈ 10⁵ s⁻¹; E. coli ≈ 2 × 10⁹ sugars per ≈ 2000 s cell cycle; transporter footprint ≈ 10-20 nm²; E. coli membrane ≈ 6 µm².',
    },
    {
      title: 'MacKinnon, Nobel Lecture 2003, "Potassium channels and the atomic basis of selective ion conduction"',
      url: 'https://nobelprize.org/uploads/2018/06/mackinnon-lecture.pdf',
      detail: 'K⁺ conducts at 10⁷-10⁸ ions/s; Pauling radii K⁺ 1.33 Å, Na⁺ 0.95 Å; filter carbonyls placed like the waters around hydrated K⁺; four equally spaced sites ≈ 3.3 Å apart, ≈ 2-2.5 ions in the filter at once, separated by water (1,3 and 2,4 configurations); structure Doyle et al. 1998.',
    },
    {
      title: 'BioNumbers BNID 112282: permeation of potassium (K⁺) channel',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112282',
      detail: '≈ 10⁷ K⁺/s per channel; P_K : P_Na > 1000 : 1 (Martinac, Saimi & Kung 2008).',
    },
    {
      title: 'Wikipedia: Potassium channel',
      url: 'https://en.wikipedia.org/wiki/Potassium_channel',
      detail: 'Selectivity filter TVGYG from each of four subunits; filter strips the hydration shell; 2003 Nobel Prize in Chemistry to Roderick MacKinnon.',
    },
    {
      title: 'Wikipedia: Glucose transporter',
      url: 'https://en.wikipedia.org/wiki/Glucose_transporter',
      detail: 'GLUTs have 12 membrane-spanning helices and alternate the binding site between the two sides; facilitated diffusion.',
    },
    {
      title: 'Wikipedia: Sodium–potassium pump',
      url: 'https://en.wikipedia.org/wiki/Sodium%E2%80%93potassium_pump',
      detail: '3 Na⁺ out and 2 K⁺ in per ATP; electrogenic; typically 30% of a cell\'s ATP, up to 70% in nerve cells; discovered by Jens Skou in 1957, Nobel Prize 1997.',
    },
    {
      title: 'BioNumbers BNID 104181: maximum rate of transport of beef brain Na⁺/K⁺ ATPase',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104181',
      detail: '150 s⁻¹ (Stein 1986, from Jorgensen 1974).',
    },
    {
      title: 'Wikipedia: Aquaporin',
      url: 'https://en.wikipedia.org/wiki/Aquaporin',
      detail: 'Tetramers; each monomer a bundle of six transmembrane helices with NPA motifs; ≈ 10⁹ water molecules per second per monomer; pores block ions including protons; Peter Agre, Nobel Prize 2003.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell, 6th ed.', detail: 'Ch. 11, Membrane transport of small molecules and the electrical properties of membranes' },
  ],
}
