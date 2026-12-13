import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Delivery: AAV, lentivirus, lipid nanoparticles and GalNAc conjugates.
 *
 * Local constants, each with its source (full citations in `sources`):
 * - AAV capsid ~26 nm, single-stranded DNA genome ~4.7 kb, vectors optimally under 5.0 kb (Wang, Tai & Gao 2019).
 * - Zolgensma (onasemnogene abeparvovec) high dose 2.0e14 vector genomes per kg (Mendell 2017); list price $2.125M (2019).
 * - Luxturna (voretigene neparvovec) subretinal AAV2, $425,000 per eye (2017).
 * - LNP molar ratio ionisable:helper:cholesterol:PEG-lipid = 50:10:38.5:1.5 (Kulkarni/Cullis-lab paper, 2023).
 * - Endosomal escape of lipid-formulated siRNA 1-2% (Gilleron 2013); fewer than 2000 cytosolic copies suffice (Wittrup 2015).
 * - ASGPR up to 500,000 sites per hepatocyte, recycling about every 15 minutes (GalNAc conjugate review, 2024).
 */
const AAV_PAYLOAD_KB = 4.7
const SPCAS9_MASS_KDA = 160 // Cas9 is a 160 kDa protein (Wikipedia, "Cas9")
const RESIDUE_MASS_DA = 110 // average amino-acid residue mass, from Level 1
const ZOLGENSMA_VG_PER_KG = 2.0e14

/** Carrier facts used in the comparison problems. */
const CARRIERS = [
  {
    name: 'AAV (adeno-associated virus)',
    cargo: 'DNA, up to about 4.7 kb',
    job: 'one-time injection into a vein or an organ, to give a non-dividing tissue a working gene for years',
  },
  {
    name: 'Lentivirus',
    cargo: 'RNA copied to DNA and integrated, roughly twice AAV\'s capacity',
    job: 'engineering cells in a dish, outside the body, where permanent integration is wanted in every daughter cell',
  },
  {
    name: 'Lipid nanoparticle',
    cargo: 'mRNA or short interfering RNA, no size limit in practice',
    job: 'a transient dose, repeatable, reaching liver after a vein injection or muscle and lymph node after a shot in the arm',
  },
  {
    name: 'GalNAc conjugate',
    cargo: 'one short interfering RNA with a sugar handle, no particle at all',
    job: 'silencing a liver gene with a small injection under the skin every few months',
  },
]

export const geneDelivery: Topic = {
  id: 'l8-gene-delivery',
  level: 8,
  unit: 'writing',
  title: 'Delivery: getting the cargo in',
  summary:
    'Editing is solved on the bench; delivery is not. AAV carries 4.7 kb and goes to the liver, lipid nanoparticles leak a percent or two of their cargo out of the endosome, and a sugar handle gets a single RNA into a hepatocyte.',
  prereqs: ['l8-crispr', 'l1-bilayer'],
  minutes: 20,
  why: `Imagine a parcel tracked as far as the right city. You still do not know whether it reached the right
doorstep. A measurement of where a medicine went has the same problem of scale.`,
  body: [
    {
      kind: 'text',
      md: `Three real injections, as of 2026.

A six-kilogram infant with spinal muscular atrophy gets a one-hour drip into a vein. It contains a crippled virus
carrying one working copy of the missing gene. Price, when it launched in 2019: **US\\$2.125 million**, one dose, once.

A patient with an inherited blindness gets a surgeon to lift the retina and inject a few tens of microlitres
underneath. Same kind of virus, different coat, different gene. **US\\$425,000 per eye**.

Someone gets a shot in the arm. A fatty bubble under a tenth of a micrometre across carries an mRNA (a working copy of
a gene, the message a ribosome reads) into muscle and lymph-node cells, which make a viral protein for a few days and
then stop.

In all three the hard part is not designing the cargo. It is the journey.`,
    },
    {
      kind: 'text',
      md: `**What the journey is.** A nucleic acid is a long chain of negatively charged phosphate groups. From
Level 1 you know what that means for a membrane: an ion pays tens of $k_BT$ to leave water (relative permittivity
about 80) for the oily core of a bilayer (about 2). A molecule with thousands of charges does not cross a membrane at
all. It has to be carried.

So a carrier has to do five things in order.

1. **Survive the blood.** Enzymes called nucleases chop loose RNA and DNA quickly.
2. **Reach the right tissue.** Blood vessels in liver and spleen are leaky; most other tissues are not.
3. **Get taken into the cell.** Cells constantly swallow small patches of their own membrane, pinching off a bubble
   called an **endosome**: a membrane sac inside the cell holding whatever was outside.
4. **Escape the endosome.** This is the quiet killer. Material that stays in the endosome is digested when the sac
   fuses with a lysosome, the cell's acid-filled recycling compartment.
5. **Get to where it works.** mRNA only needs the cytosol, where ribosomes are. DNA and an editing enzyme need the
   nucleus.`,
    },
    {
      kind: 'media',
      id: 'coated-vesicles-tem-cil39768',
      caption:
        'Step 3, photographed. A real transmission electron micrograph of a thin slice of mouse heart tissue (scale bar 500 nm), not a drawing. The small dark-rimmed bubbles at the cell membrane are patches of membrane being pinched off with whatever was stuck to them. That is how almost every carrier in this topic gets inside a cell, and the compartment it then has to escape from.',
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Cutting DNA is a solved problem; getting the scissors into a particular cell in a particular organ is not.
Essentially every number below is about step 2 (which organ) and step 4 (what fraction escapes).`,
    },
    {
      kind: 'check',
      prompt: `A measurement finds much of a treatment in the intended organ. Can it establish that the intended cells
received it?`,
      explanation: `An organ contains many kinds of cells and spaces between them. A total for the whole organ can be high
even if most of the material is outside the cells of interest. Match the scale of the evidence to
the claim.`,
    },
    {
      kind: 'text',
      md: `## AAV: a tiny virus with a tiny hold

**Adeno-associated virus (AAV)** is a small, common human virus that causes no known disease. Its shell, the
**capsid** (the protein box a virus packs its genes into), is about **26 nm** across and holds a single-stranded DNA
genome of about **4.7 kb** (kilobases: thousands of DNA letters). To make a vector, you throw away all the viral
genes and keep only the two short end sequences the packaging machinery recognises, then fill the space with your own
gene. Vectors work best when the whole insert stays **under about 5.0 kb**.

That is the whole budget, and it is small. A gene needs a promoter (the sequence a polymerase binds to start
transcription) and a stop signal as well as its coding sequence.

Work out whether the standard CRISPR nuclease fits. Cas9 from *Streptococcus pyogenes* is a **160 kDa** protein
(a dalton is roughly the mass of a hydrogen atom). At the average residue mass of 110 Da from Level 1 that is about
1,450 amino acids, and three DNA letters code for each one:

$$\\frac{160{,}000\\ \\text{Da}}{110\\ \\text{Da/residue}} \\times 3 \\approx 4.4\\ \\text{kb}$$

The protein alone takes 4.4 of the 4.7 kb. That figure is an estimate from the protein's mass rather than a count of
its codons, and the real coding sequence is a little shorter, but not by enough to change the answer: there is no room
for a decent promoter, let alone the guide RNA. This one piece of arithmetic is why so much effort goes into smaller
nucleases, split constructs and non-viral carriers.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**AAV: ~26 nm capsid, ~4.7 kb of DNA, practical insert limit ~5.0 kb. SpCas9's coding sequence alone is
about 4.4 kb.**`,
    },
    {
      kind: 'text',
      md: `**Where AAV goes (tropism).** *Tropism* means which cell types a carrier naturally enters. Almost all
natural AAV capsids transduce liver efficiently when injected into a vein; AAV8 and AAV9 also reach muscle
throughout the body, and AAV9 and AAVrh.10 cross from blood into the brain well enough to reach neurons and glia.
The eye is treated differently: it is small and closed, so the dose is injected locally, which is why an eye
treatment uses a few tens of microlitres rather than a whole-body dose.

**How long it lasts.** AAV does not normally insert itself into the chromosome; its DNA sits in the nucleus as a
separate loop (*episomal*). In cells that never divide, such as neurons and muscle fibres, those loops can last for
the life of the cell, which is why one dose can work for years. In cells that keep dividing, the loops are diluted
away.

**Dose, in units of genomes.** AAV doses are counted in **vector genomes (vg)**, copies of the delivered DNA. The
high dose in the trial that led to the spinal muscular atrophy product was $2.0 \\times 10^{14}$ vg per kg of body
weight. For a 6 kg infant that is $1.2 \\times 10^{15}$ copies, about **40 copies for every cell in the body**
(a body has roughly $3 \\times 10^{13}$ cells). Most of them never reach a nucleus.

**Why you usually get one shot.** AAV is a common human virus, so people already have antibodies to it. **40-80% of
people are seropositive**, meaning a blood test finds antibodies against AAV, and for the AAV8 capsid specifically the
share carrying **neutralising** antibodies, the kind that stick to a particle and stop it infecting anything, runs
**10-40%** depending on where the sampling was done. A first dose also raises antibodies, so a second
dose of the same capsid is typically neutralised. One dose, for life, is both the promise and the constraint.`,
    },
    {
      kind: 'text',
      md: `## Lipid nanoparticles: a fatty bubble with a pH trick

A **lipid nanoparticle (LNP)** is a droplet typically **60-100 nm** across, made of four kinds of lipid in a standard
ratio of about **50 : 10 : 38.5 : 1.5** by moles, with over 95% of the RNA inside the particle. The diameter you are
quoted depends on how it was measured: electron microscopy of one recent series of mRNA formulations gave
number-average diameters of about 50-70 nm, while light scattering, which sees the hydrated particle and weights the
large ones, puts the same sort of particle nearer 80-100 nm.

| Component | Share | Job |
|---|---|---|
| Ionisable lipid | 50% | binds the RNA and breaks the endosome |
| Helper phospholipid (e.g. DSPC) | 10% | structure, as in any bilayer |
| Cholesterol | 38.5% | packing and stability |
| PEG-lipid | 1.5% | a water-loving coat that stops the particles clumping |

The clever part is the **ionisable lipid**. It carries a nitrogen whose charge depends on pH: positive in acid,
neutral at blood pH. At the acidic pH used in manufacturing it is positive, so it grabs the negatively charged RNA
and wraps it. At blood pH (7.4) it is neutral, so the particle is not a toxic cationic lump. Inside the endosome,
which the cell acidifies, it becomes positive again, pairs with the endosome's own negatively charged lipids, and
destabilises that membrane enough to leak the cargo into the cytosol.

**Liver by default.** In the blood the particle picks up **apolipoprotein E**, a protein that normally labels
fat-carrying particles for collection, and liver cells take those up through the **low-density lipoprotein
receptor**. The four-component formulations in the clinic therefore accumulate mainly in the liver after an
intravenous dose. Nothing is targeted; the liver simply wins, and getting LNPs reliably anywhere else is an open
engineering problem that much of the current chemistry is aimed at.`,
    },
    {
      kind: 'text',
      md: `**How much escapes: a percent or two.** Imaging experiments that followed labelled short interfering RNA
(siRNA: a short double-stranded RNA that makes a cell destroy a chosen mRNA) through this journey found escape into
the cytosol happened only in a narrow time window, as the endosome matured, with an efficiency of **1-2%**. The
other 98-99% is digested.

That sounds fatal and is not, because the cargo is catalytic. A second study, which watched release events directly,
found release 5-15 minutes after uptake and that **fewer than 2,000 cytosolic siRNA copies** were enough to knock
down a target gene in a cell. A few molecules in the right compartment beat a million in the wrong one.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Two easy mistakes. First, a dose counted in vector genomes or micrograms is not a dose delivered: for LNPs
only a percent or two of what enters a cell reaches the cytosol, and for AAV most genomes never reach a nucleus.
Second, "the carrier goes to the liver" is not a design choice anyone made; it is what happens by default, and every
other organ costs years of engineering.`,
    },
    {
      kind: 'text',
      md: `## Lentivirus: for cells you can take out of the body

A **lentivirus** vector is built from HIV with its disease genes removed. It copies its RNA into DNA and
**integrates** that DNA into the cell's chromosome, so every daughter cell keeps it. Its hold is larger than AAV's;
a 9.2 kb coding sequence has been packaged, although vector yield falls as the insert grows.

Permanent integration in a random place is a real risk in a living person, so lentivirus is mostly used **ex vivo**:
cells are taken out, infected in a dish, checked, and given back. That is how CAR-T cells are made, two topics from
here.`,
    },
    {
      kind: 'text',
      md: `## No carrier at all: the GalNAc handle

The cheapest delivery is chemistry. Liver cells carry a receptor, the **asialoglycoprotein receptor (ASGPR)**, whose
job is to pull sugar-bearing proteins out of the blood. There are up to **500,000 binding sites per liver cell**, and
each one is swallowed and returned to the surface about **every 15 minutes**: a conveyor belt running
$500{,}000 \\times 4 = 2 \\times 10^6$ pick-ups per cell per hour.

Hang three copies of the sugar **GalNAc** (N-acetylgalactosamine) off one end of an siRNA and it rides that belt.
Valency matters enormously: three-armed sugars bind in the nanomolar range where one-armed sugars bind in the
millimolar range.

The result is a drug with no particle at all: a chemically modified RNA with a sugar tag, injected under the skin.
Inclisiran, which silences the liver gene *PCSK9* to lower cholesterol, is given as 284 mg on day 1, at three
months, and **every six months** after that, and lowered LDL cholesterol by 40-51% across its trials. Five
GalNAc-siRNA drugs had been approved by mid-2024, and the route keeps being used: plozasiran, approved in 2025, is
another GalNAc conjugate.`,
    },
    {
      kind: 'text',
      md: `## The comparison that matters

| Carrier | Cargo and size | Where it lands | How long | Repeat dosing |
|---|---|---|---|---|
| AAV | DNA, ≤ ~4.7 kb | liver by vein; muscle and brain with AAV8/AAV9; eye locally | years in non-dividing cells | usually no: antibodies |
| Lentivirus | integrating DNA, ~9 kb | whatever you infect in the dish | permanent, through divisions | not applicable (ex vivo) |
| Lipid nanoparticle | mRNA or siRNA, any length | liver by vein; muscle and lymph node by injection | days | yes |
| GalNAc-siRNA | one siRNA | liver only | months per dose | yes |

Read the table as an engineer. **Durability** is set by whether the cargo integrates (permanent), sits as an
episome in a cell that does not divide (years), or is simply translated and degraded (days). **Reach** is set by
which receptor or leaky vessel the carrier happens to use. **Cost** follows the format: a chemically synthesised
GalNAc-siRNA is a small-scale chemical process, an LNP is a mixing step on top of an enzymatic RNA reaction, and an
AAV dose of $10^{15}$ genomes must be grown in cells, which is why those products are priced in hundreds of
thousands to millions per dose.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Every modality in Levels 8 and 9 is a choice among these constraints: payload size, which organ, how long
it lasts, and whether you can dose again. When a paper claims a new therapy, the delivery line is usually the one
that decides whether it is a medicine.`,
    },
  ],
  worked: {
    problem: `An AAV vector has 4.7 kb of usable space. You want to deliver a therapeutic gene whose coding sequence is
2.3 kb, and it needs a 0.8 kb promoter and a 0.3 kb stop-and-tail sequence. (a) Does it fit, and with how much to
spare? (b) The same construct is tried for a 160 kDa nuclease instead of the 2.3 kb gene. Using 110 Da per amino
acid and 3 DNA letters per amino acid, does that fit?`,
    steps: [
      '(a) Total needed: $2.3 + 0.8 + 0.3 = 3.4$ kb. The budget is 4.7 kb, so it fits with 1.3 kb to spare.',
      '(b) Residues: $160{,}000 / 110 \\approx 1450$ amino acids.',
      'Coding DNA: $1450 \\times 3 \\approx 4.4$ kb.',
      'With the same regulatory sequences: $4.4 + 0.8 + 0.3 = 5.5$ kb, which is 0.8 kb over the limit.',
    ],
    answer: `(a) Yes, 3.4 kb of 4.7 kb used. (b) No: the nuclease alone takes 4.4 kb, and the finished construct needs
about 5.5 kb. A big protein and AAV are close to incompatible, which is why the field splits such constructs across
two particles, hunts for smaller nucleases, or delivers the protein's mRNA in a lipid nanoparticle instead.`,
  },
  problems: [
    {
      id: 'vg-total-dose',
      make(rng) {
        const weight = rng.pick([3, 6, 8, 10, 12])
        const total = ZOLGENSMA_VG_PER_KG * weight
        return {
          kind: 'numeric',
          prompt: `An AAV gene therapy is dosed at $2.0 \\times 10^{14}$ vector genomes (vg) per kilogram of body weight.
How many vector genomes does a ${weight} kg child receive in total?`,
          answer: total,
          unit: 'vector genomes',
          tolerance: 0.02,
          solution: `$2.0 \\times 10^{14} \\times ${weight} = ${fmt(total)}$ vector genomes.`,
        }
      },
    },
    {
      id: 'vg-per-cell',
      make(rng) {
        const weight = rng.pick([6, 10, 20])
        const cells = rng.pick([1e13, 3e13, 5e13])
        const perCell = (ZOLGENSMA_VG_PER_KG * weight) / cells
        return {
          kind: 'numeric',
          prompt: `A ${weight} kg patient is given $2.0 \\times 10^{14}$ vector genomes per kg, and has about ${num(cells)} cells
in the body. On average, how many vector genomes are injected per cell of the body?`,
          answer: perCell,
          unit: 'vg per cell',
          tolerance: 0.02,
          hint: 'Total dose divided by the number of cells. This is an average over the whole body, not a delivered copy number.',
          solution: `Total dose $= 2.0 \\times 10^{14} \\times ${weight} = ${fmt(ZOLGENSMA_VG_PER_KG * weight)}$ vg.
Per cell: $${fmt(ZOLGENSMA_VG_PER_KG * weight)} / ${fmt(cells)} = ${fmt(perCell)}$. Most of these never reach a
nucleus, which is why the delivered copy number per transduced cell is far lower than the dose suggests.`,
        }
      },
    },
    {
      id: 'aav-budget',
      make(rng) {
        const promoter = rng.pick([0.4, 0.6, 0.8, 1.2])
        const tail = rng.pick([0.2, 0.3, 0.5])
        const left = Math.round((AAV_PAYLOAD_KB - promoter - tail) * 100) / 100
        return {
          kind: 'numeric',
          prompt: `An AAV vector takes an insert of at most ${AAV_PAYLOAD_KB} kb. Your construct needs a ${promoter} kb promoter
and a ${tail} kb stop-and-tail sequence. How many kilobases are left for the coding sequence of the protein?`,
          answer: left,
          unit: 'kb',
          tolerance: 0.02,
          solution: `$${AAV_PAYLOAD_KB} - ${promoter} - ${tail} = ${fmt(left)}$ kb.`,
        }
      },
    },
    {
      id: 'protein-to-kb',
      make(rng) {
        const mass = rng.pick([40, 60, 110, SPCAS9_MASS_KDA, 190])
        const kb = ((mass * 1000) / RESIDUE_MASS_DA) * 3 / 1000
        return {
          kind: 'numeric',
          prompt: `A protein has a mass of ${mass} kDa. Using an average amino-acid residue mass of ${RESIDUE_MASS_DA} Da and three
DNA letters per amino acid, how many kilobases of coding sequence does it need?`,
          answer: kb,
          unit: 'kb',
          tolerance: 0.05,
          hint: 'Residues first, then multiply by 3 letters, then convert to kb.',
          solution: `Residues: $${mass}{,}000 / ${RESIDUE_MASS_DA} = ${fmt((mass * 1000) / RESIDUE_MASS_DA)}$.
Letters: $${fmt((mass * 1000) / RESIDUE_MASS_DA)} \\times 3 = ${fmt(((mass * 1000) / RESIDUE_MASS_DA) * 3)}$, i.e. ${num(kb)} kb.
${kb > AAV_PAYLOAD_KB ? 'That alone exceeds AAV\'s 4.7 kb limit.' : 'That leaves ' + num(AAV_PAYLOAD_KB - kb) + ' kb of the 4.7 kb AAV budget for regulatory sequences.'}`,
        }
      },
    },
    {
      id: 'endosomal-escape',
      make(rng) {
        const delivered = rng.pick([1e6, 5e6, 2e7, 1e8])
        const percent = rng.pick([1, 1.5, 2])
        const escaped = delivered * (percent / 100)
        return {
          kind: 'numeric',
          prompt: `A cell takes up ${num(delivered)} siRNA molecules inside lipid nanoparticles. Escape from the endosome into
the cytosol is ${percent}% efficient. How many molecules reach the cytosol, where they can work?`,
          answer: escaped,
          unit: 'molecules',
          tolerance: 0.02,
          solution: `$${fmt(delivered)} \\times ${percent / 100} = ${fmt(escaped)}$ molecules in the cytosol.
Since fewer than about 2,000 cytosolic copies are enough to silence a gene, ${escaped > 2000 ? 'this is comfortably enough' : 'this is marginal'}.`,
        }
      },
    },
    {
      id: 'escape-inverse',
      make(rng) {
        const needed = rng.pick([500, 1000, 2000])
        const percent = rng.pick([1, 2])
        const required = needed / (percent / 100)
        return {
          kind: 'numeric',
          prompt: `Knocking down the target needs ${needed} siRNA copies in the cytosol of a cell. Endosomal escape is ${percent}%.
How many molecules must be taken into the cell to get there?`,
          answer: required,
          unit: 'molecules',
          tolerance: 0.02,
          hint: 'Invert the escape fraction.',
          solution: `$${needed} / ${percent / 100} = ${fmt(required)}$ molecules must enter the cell for ${needed} to reach the cytosol.`,
        }
      },
    },
    {
      id: 'asgpr-conveyor',
      make(rng) {
        const sites = rng.pick([100000, 250000, 500000])
        const minutes = rng.pick([10, 15, 20])
        const perHour = sites * (60 / minutes)
        return {
          kind: 'numeric',
          prompt: `A liver cell carries ${num(sites)} asialoglycoprotein receptors on its surface, and each one is taken in and
returned every ${minutes} minutes. How many molecules could this receptor bring in per cell per hour, if every
receptor carried one on every trip?`,
          answer: perHour,
          unit: 'molecules per hour',
          tolerance: 0.02,
          solution: `Trips per hour per receptor: $60/${minutes} = ${60 / minutes}$.
Total: $${fmt(sites)} \\times ${60 / minutes} = ${fmt(perHour)}$ per hour.`,
        }
      },
    },
    {
      id: 'pick-carrier',
      make(rng) {
        const index = rng.int(0, CARRIERS.length - 1)
        const target = CARRIERS[index]
        const others = rng.shuffle(CARRIERS.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `Which carrier fits this job best: ${target.job}?`,
          options: options.map((option) => `${option.name} — carries ${option.cargo}`),
          correct: options.indexOf(target),
          solution: `${target.name}: it carries ${target.cargo}, which is what that job needs.`,
        }
      },
    },
    {
      id: 'journey-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of delivery in order, for an mRNA given in a lipid nanoparticle.',
          items: [
            'The particle survives nucleases in the blood and reaches a tissue',
            'The cell swallows the particle into an endosome',
            'The endosome is acidified and the ionisable lipid becomes positively charged',
            'The endosome membrane is destabilised and a small fraction of the RNA leaks into the cytosol',
            'A ribosome translates the mRNA into protein',
          ],
          solution:
            'Blood, uptake, acidification, escape, translation. The step that loses 98-99% of the cargo is escape, and it is the one most of the engineering is aimed at.',
        }
      },
    },
    {
      id: 'why-delivery-hard',
      make() {
        return {
          kind: 'explain',
          prompt:
            'A colleague says that because CRISPR can cut any sequence, curing a genetic disease is now an engineering detail. Explain, with numbers, why delivery is the limiting step instead.',
          modelAnswer: `Cutting is easy in a tube; reaching the right cells is not. Three constraints bite. Payload:
AAV holds about 4.7 kb and SpCas9's coding sequence alone is about 4.4 kb, so the editor barely fits even before a
promoter or guide. Tissue: nearly every carrier lands in the liver by default (AAV by vein, lipid nanoparticles via
apolipoprotein E uptake, GalNAc conjugates by the asialoglycoprotein receptor), so diseases of muscle, brain or
immune cells need capsid or targeting engineering that mostly does not exist yet. Efficiency: only 1-2% of
lipid-formulated RNA escapes the endosome, and most AAV genomes never reach a nucleus, so a dose of $10^{15}$ vector
genomes is needed to treat an infant. On top of that, 40-80% of people already carry antibodies against AAV, which
makes a second dose of the same capsid ineffective.`,
          rubric: [
            'Names the payload limit with a number (AAV ~4.7 kb against Cas9 ~4.4 kb)',
            'Says carriers go to the liver by default and that other tissues are the hard part',
            'Gives an efficiency number such as 1-2% endosomal escape or most genomes never reaching the nucleus',
            'Mentions pre-existing or induced immunity limiting re-dosing of AAV',
          ],
          solution: `The three numbers to hold on to: 4.7 kb of payload, liver by default, 1-2% escape. Add pre-existing
AAV antibodies in 40-80% of people, and the reason delivery dominates the field is clear.`,
        }
      },
    },
  ],
  media: ['crispr-cas9-mcgovern'],
  sources: [
    {
      title: 'Wang, Tai & Gao (2019), "Adeno-associated virus vector as a platform for gene therapy delivery", Nature Reviews Drug Discovery 18:358',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6927556/',
      detail:
        'AAV capsid ~26 nm; single-stranded genome ~4.7 kb; recombinant AAV optimally accommodates genomes under 5.0 kb; 40-80% of people seropositive for anti-AAV antibodies, AAV8 neutralising antibodies 10-40%; liver transduced efficiently by almost all natural capsids after systemic dosing; AAV8/AAV9 reach muscle; AAV9 and AAVrh.10 cross the blood-brain barrier; episomal persistence in postmitotic cells, lost in dividing cells.',
    },
    {
      title: 'Wikipedia, "Adeno-associated virus"',
      url: 'https://en.wikipedia.org/wiki/Adeno-associated_virus',
      detail: 'Capsid about 26 nm; genome about 4.7 kb; 4.7-5.0 kb loading capacity cited as a limitation; non-integrated extrachromosomal persistence.',
    },
    {
      title: 'Mendell et al. (2017), "Single-dose gene-replacement therapy for spinal muscular atrophy", NEJM 377:1713',
      url: 'https://doi.org/10.1056/NEJMoa1706198',
      detail:
        'Intravenous AAV9 carrying SMN1 cDNA; low dose 6.7 × 10^13 vg/kg (3 patients), high dose 2.0 × 10^14 vg/kg (12 patients); all 15 alive and event-free at 20 months versus 8% survival in a historical cohort.',
    },
    {
      title: 'Wikipedia, "Onasemnogene abeparvovec"',
      url: 'https://en.wikipedia.org/wiki/Onasemnogene_abeparvovec',
      detail: 'AAV9 capsid delivering SMN1; FDA approval May 2019 for children under two; list price US$2.125 million per treatment (2019).',
    },
    {
      title: 'Wikipedia, "Voretigene neparvovec"',
      url: 'https://en.wikipedia.org/wiki/Voretigene_neparvovec',
      detail: 'AAV2 carrying human RPE65 cDNA, given by subretinal injection; US approval December 2017; price announced as $425,000 per eye.',
    },
    {
      title: 'Wikipedia, "Cas9"',
      url: 'https://en.wikipedia.org/wiki/Cas9',
      detail: 'Native Cas9 is a 160 kDa endonuclease; NGG PAM; 20-nucleotide guide spacer. (The 4.4 kb coding-sequence estimate in the text is computed from 160 kDa at 110 Da per residue.)',
    },
    {
      title: 'Chander, Basha, Cheng, Witzigmann & Cullis (2023), "Lipid nanoparticle mRNA systems containing high levels of sphingomyelin engender higher protein expression in hepatic and extra-hepatic tissues", Mol. Ther. Methods Clin. Dev. 30:235',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10410000/',
      detail: 'LNPs for mRNA delivery usually contain ionisable lipid / helper lipid / cholesterol / PEG-lipid in molar ratios of 50:10:38.5:1.5; number-mean diameters by cryo-TEM about 50 nm (68 nm for the 55 mol% sphingomyelin formulation); encapsulation efficiency above 95%.',
    },
    {
      title: 'Hou, Zaks, Langer & Dong (2021), "Lipid nanoparticles for mRNA delivery", Nature Reviews Materials 6:1078',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8353930/',
      detail:
        'Ionisable lipids protonated at low pH and neutral at physiological pH; DLin-MC3-DMA in Onpattro, SM-102 in mRNA-1273, ALC-0315 in BNT162b2, DSPC in both vaccines; only a small fraction of LNPs escape the endosome.',
    },
    {
      title: 'Teng et al. (2025), "Computationally aided design of ionizable cholesteryl lipids for lipid nanoparticles to modulate hepatic mRNA accumulation", J. Am. Chem. Soc. 147:38865',
      url: 'https://doi.org/10.1021/jacs.5c14870',
      detail: 'FDA-approved four-component LNP formulations accumulate primarily in the liver because of apolipoprotein E / low-density lipoprotein receptor-mediated uptake by hepatic cells after systemic administration, which limits extrahepatic delivery.',
    },
    {
      title: 'Gilleron et al. (2013), "Image-based analysis of lipid nanoparticle-mediated siRNA delivery, intracellular trafficking and endosomal escape", Nature Biotechnology 31:638',
      url: 'https://doi.org/10.1038/nbt.2612',
      detail: 'Escape of siRNA from endosomes into the cytosol occurs with 1-2% efficiency, only during a limited window when the compartment has both early and late endosomal features.',
    },
    {
      title: 'Wittrup et al. (2015), "Visualizing lipid-formulated siRNA release from endosomes and target gene knockdown", Nature Biotechnology 33:870',
      url: 'https://doi.org/10.1038/nbt.3298',
      detail: 'Release from maturing endosomes 5-15 minutes after endocytosis; knockdown within hours of release and required fewer than 2,000 cytosolic siRNA copies.',
    },
    {
      title: 'Ramírez-Cortés & Ménová (2025), "Hepatocyte targeting via the asialoglycoprotein receptor", RSC Medicinal Chemistry 16:525',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11609720/',
      detail:
        'Up to 500,000 ASGPR surface binding sites per hepatocyte, endocytosed and recycled about every 15 minutes; triantennary ligands bind in the nanomolar range versus millimolar for monoantennary; approved GalNAc-siRNA drugs givosiran (2019), lumasiran (2020), inclisiran (2020/2021), vutrisiran (2022), nedosiran (2023); inclisiran given at 3 months then every 6 months.',
    },
    {
      title: 'Alasmari et al. (2026), "Analytical characterization and stability assessment of RNA-based vaccines", Pharmaceutics 18:790',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13414977/',
      detail:
        'RNA-LNPs described as typically 60-100 nm in diameter, with 80-100 nm particles noted for better long-term lipid stability; the review also contrasts diameters read by dynamic light scattering with smaller values from other methods on the same material (91 nm versus 60-80 nm).',
    },
    {
      title: 'Le & Shim (2026), "Evolution of siRNA therapeutics: from mechanistic foundations to clinical expansion", Pharmaceutics 18:593',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13210848/',
      detail:
        'Givlaari (2019), Oxlumo, Leqvio and Amvuttra all use GalNAc-mediated delivery, extending dosing intervals from monthly to as long as every six months; plozasiran, approved in 2025 for familial chylomicronaemia syndrome, uses a GalNAc-based platform; Onpattro is the one approved siRNA given in a lipid nanoparticle rather than as a conjugate.',
    },
    {
      title: 'Wikipedia, "Inclisiran"',
      url: 'https://en.wikipedia.org/wiki/Inclisiran',
      detail: 'siRNA against PCSK9; 284 mg subcutaneously on day 1, day 90, day 270, day 450; LDL cholesterol down 51%, 46% and 40% versus placebo at day 510 in three trials; EU approval December 2020, US December 2021.',
    },
    {
      title: 'Hirch et al. (2023), "Expression of a large coding sequence: gene therapy vectors for Ataxia Telangiectasia", Scientific Reports 13:19386',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10632516/',
      detail: 'The 9.2 kb ATM cDNA was packaged into lentiviral and gammaretroviral particles despite the described packaging limit; vector titres dropped with increasing transgene size.',
    },
    {
      title: 'Sender, Fuchs & Milo (2016), "Revised estimates for the number of human and bacterial cells in the body", PLoS Biology 14:e1002533',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4991899/',
      detail: 'Reference 70 kg adult male: about 3.0 × 10^13 human cells (and about 3.8 × 10^13 bacteria), used here for the vector-genomes-per-cell comparison.',
    },
  ],
}
