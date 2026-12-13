import { AVOGADRO } from '../constants'
import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * mRNA medicines.
 *
 * Local constants with sources (full citations in `sources`):
 * - BNT162b2 mRNA is 4,284 nucleotides long, uridine replaced by N1-methylpseudouridine (Wikipedia, "Tozinameran").
 * - ssRNA molecular weight = nt x 320.5 + 159 (Thermo Fisher nucleic-acid conversions).
 * - Dose 30 µg, two doses 21 days apart, 95.0% efficacy, 8 vs 162 cases in 21,720/21,728 (Polack 2020).
 * - Expression up to 10 days at an intramuscular/subcutaneous/intradermal site; 1-4 days in liver after IV (Pardi 2015).
 */
const RNA_MW_PER_NT = 320.5
const RNA_MW_OFFSET = 159
const BNT_NUCLEOTIDES = 4284
const BNT_DOSE_UG = 30

const mRnaMass = (nucleotides: number) => nucleotides * RNA_MW_PER_NT + RNA_MW_OFFSET
const moleculesInDose = (micrograms: number, nucleotides: number) => ((micrograms * 1e-6) / mRnaMass(nucleotides)) * AVOGADRO

export const mrna: Topic = {
  id: 'l8-mrna',
  level: 8,
  unit: 'drugs',
  title: 'mRNA medicines',
  summary:
    'Inject the message, not the protein: a chemically modified mRNA that the innate immune system ignores, wrapped in a lipid nanoparticle, makes protein for a few days and leaves no trace in the genome.',
  prereqs: ['l1-translation', 'l8-gene-delivery', 'l6-immune'],
  minutes: 22,
  why: `A temporary message can leave a longer-lasting trace. To understand how, compare the lifetime of a message
with those of the protein it produces and the immune response that follows.`,
  body: [
    {
      kind: 'text',
      md: `Start with what is actually in the syringe. A dose of the Pfizer-BioNTech COVID vaccine is **30 micrograms**
of one RNA molecule, **4,284 nucleotides** long, wrapped in the lipid nanoparticles of the previous topic. (Moderna's
uses the same idea at 100 µg, so take 30 µg as this product's number rather than the platform's.) Nothing in it is a
protein. The dose is a set of instructions.

Within hours, muscle cells and immune cells near the injection site take up particles, a percent or two of the RNA
escapes the endosome, and ribosomes do what they always do: read the message and build the protein it specifies.
Here is that machine at work, in an animation:`,
    },
    {
      kind: 'media',
      id: 'wehi-ribosome',
      caption:
        'An animation (not footage: no microscope can film this) of a ribosome reading messenger RNA and threading out a protein chain. An mRNA drug supplies the strip of message; everything else in the picture is the patient\'s own.',
    },
    {
      kind: 'text',
      md: `## The molecule, part by part

An mRNA drug is made in a tube by an enzyme (an RNA polymerase copying a DNA template), and it carries the same
five parts as a natural human mRNA, because the cell's machinery checks for them.

| Part | What it is | Why it is there |
|---|---|---|
| 5′ cap | a modified nucleotide stuck on the front end | the mark a ribosome needs to start, and a mark of "self" |
| 5′ UTR | untranslated region: sequence read before the start codon | sets how efficiently translation starts |
| Open reading frame | the codons for the protein you want | the actual payload |
| 3′ UTR | untranslated sequence after the stop codon | sets how long the message survives |
| Poly(A) tail | a run of adenines on the back end | stability; a bare end is a signal to destroy the RNA |

Those are the same parts as in Level 1's transcription and translation, assembled by choice rather than by a cell.`,
    },
    {
      kind: 'text',
      md: `## The problem that took 20 years: your cells hunt RNA

From Level 6 you know the innate immune system detects classes of molecule that should not be there. Several of its
sensors, the **Toll-like receptors** TLR3, TLR7 and TLR8, are tuned to RNA, because RNA in the wrong place means a
virus or a dying cell. Inject plain laboratory-made mRNA and you get inflammation, and a protein response far
smaller than you expected: an enzyme called PKR, another RNA sensor, shuts translation down.

Katalin Karikó and Drew Weissman asked why the cell's own RNA does not trigger this. The answer: human RNA is
chemically decorated. Natural RNA carries modified nucleosides, methylated or otherwise altered bases, and bacterial
or synthetic RNA mostly does not.

In 2005 they showed that building modified nucleosides into an mRNA (they tested m5C, m6A, m5U, s2U and
**pseudouridine**) **abolishes** its ability to activate TLR3, TLR7 and TLR8, and that dendritic cells exposed to
such RNA make far less cytokine. Later papers showed the same modification also raises protein output, by activating
PKR less. Both vaccine mRNAs use a version of that trick: in BNT162b2 every uridine is replaced by
**N1-methylpseudouridine**. The 2023 Nobel Prize in Physiology or Medicine went to Karikó and Weissman for this.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The breakthrough was not "RNA can encode a protein" (that was never in doubt). It was that a small chemical
change to one of the four bases, repeated along the molecule, turns an inflammatory danger signal into something the
innate immune system reads as self, and raises protein output at the same time.`,
    },
    {
      kind: 'text',
      md: `## How many molecules is a dose?

The arithmetic is worth doing once, because it puts the whole platform in perspective. For single-stranded RNA,
molecular weight is about (number of nucleotides $\\times$ 320.5) + 159 daltons, so the 4,284-nucleotide vaccine
mRNA weighs

$$4284 \\times 320.5 + 159 \\approx 1.37 \\times 10^6\\ \\text{Da}$$

A 30 µg dose is therefore

$$\\frac{30 \\times 10^{-6}\\ \\text{g}}{1.37 \\times 10^{6}\\ \\text{g/mol}} \\times 6.02 \\times 10^{23} \\approx 1.3 \\times 10^{13}\\ \\text{molecules}$$

About $10^{13}$ molecules, for a body of roughly $3 \\times 10^{13}$ cells: less than one molecule per cell if it
were spread evenly, and only a percent or two of what enters a cell escapes to the cytosol. It works because the
cells that do get a message are at the injection site and in the draining lymph node, exactly where an immune
response is organised, and because each mRNA can be read many times.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**A 30 µg dose of a 4.3 kb mRNA is about $1.3 \\times 10^{13}$ molecules, roughly 0.4 per cell in the body.**
Expression lasts **days**: up to about 10 days at an intramuscular, subcutaneous or intradermal injection site, and
1-4 days in the liver after an intravenous dose.`,
    },
    {
      kind: 'text',
      md: `**Each message is read many times.** From Level 1, a human ribosome adds 3-10 amino acids per second, and
a message can hold several ribosomes at once. A 1,000-residue protein therefore takes one ribosome about three
minutes ($1000 / 5 = 200$ s), so a single mRNA surviving a day could in principle be read hundreds of times. That
amplification, from message to many proteins, is why $10^{13}$ molecules is enough and why the dose is micrograms
rather than grams.`,
    },
    {
      kind: 'check',
      prompt: `A graph of messenger RNA falls while a graph of the protein it encodes is still rising. Is one of the
graphs necessarily wrong?`,
      explanation: `Some messages remain and can still be read. As long as new protein appears faster than existing protein
disappears, the total protein rises. The two curves need not peak together.`,
    },
    {
      kind: 'text',
      md: `## What the COVID trial actually showed

The phase 3 trial of BNT162b2 randomised **43,548** people to two 30 µg doses **21 days apart** or placebo. Counting
symptomatic infections starting at least 7 days after the second dose, there were **8 cases among 21,720 vaccinated**
people and **162 among 21,728** placebo recipients.

Efficacy is one division:

$$\\text{VE} = 1 - \\frac{8/21{,}720}{162/21{,}728} = 95.0\\%$$

Those are the numbers as of the 2020 readout, against the virus circulating then; later variants and waning immunity
changed them, which is a lesson about reading any single trial as a permanent property of a drug.`,
    },
    {
      kind: 'text',
      md: `## Why the platform is interesting beyond vaccines

**Manufacturing is sequence-agnostic.** The same enzymatic reaction makes any mRNA; change the DNA template and the
process does not change. Published accounts of the Pfizer-BioNTech vaccine put actual production at about **22 days**
(roughly two weeks of plasmid DNA work, four days of transcription and purification, four days of particle
formulation and filling). Compare that with building a new cell line and a purification train for a protein drug,
which takes years. The constraints that remain are the cold chain (BNT162b2 is distributed at −80 to −60 °C) and the
delivery particle, not the RNA.

**It is transient and repeatable.** mRNA never enters the nucleus and is not copied into DNA, so there is no
integration risk and nothing permanent. The flip side: anything you want to keep must be re-dosed.

**Personalised cancer vaccines.** Sequence a patient's tumour, find mutations that make peptides their immune system
could recognise, and encode those in one bespoke mRNA. In a randomised phase 2b trial in resected high-risk
melanoma (157 patients), the individualised mRNA therapy mRNA-4157 plus pembrolizumab (an antibody that releases a
brake on T cells, so they attack a tumour they were ignoring; Level 9 takes up this class of drug) gave
18-month recurrence-free survival of **79%** against **62%** for pembrolizumab alone. The hazard ratio, the rate at
which cancers came back among the treated divided by the rate among the controls, was 0.561, but its 95% confidence
interval ran from 0.309 to 1.017, so it does not exclude 1, which would be no effect at all; the two-sided p value was
0.053. Promising, not conclusive, and a phase 3 is what settles it.

**Making the cell do the engineering.** Because mRNA is just an instruction, it can encode an editing enzyme for a
one-off edit, or a receptor. In mice, lipid nanoparticles aimed at T cells delivered mRNA for a chimeric antigen
receptor and produced working CAR-T cells **inside the animal**, which reduced cardiac fibrosis; early clinical
studies of in-body CAR-T were reported at the 2025 American Society of Hematology meeting. If that works, the
three-week manufacturing process of the next topic turns into an injection.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Three things people get wrong. mRNA does not reach the nucleus or change DNA. "95% effective" is a ratio of
infection rates in one trial at one time, not a property of the molecule. And the platform's speed applies to the
RNA only: the lipid nanoparticle, the clinical trial and the regulatory file are the slow parts.`,
    },
  ],
  worked: {
    problem: `An mRNA drug encodes a 450-amino-acid protein. Its coding sequence is therefore 1,350 nucleotides, and the
cap, untranslated regions and poly(A) tail add 650 more, giving 2,000 nucleotides in total. (a) What is the molecular
weight of this mRNA? (b) How many molecules are in a 50 µg dose? (c) If 1.5% of the molecules taken up by a cell
reach the cytosol, and a cell takes up 10,000 molecules, how many are available to ribosomes?`,
    steps: [
      '(a) $2000 \\times 320.5 + 159 = 641{,}159$ Da, about $6.4 \\times 10^5$ g/mol.',
      '(b) Moles: $50 \\times 10^{-6}\\,\\text{g} / 6.41 \\times 10^{5}\\,\\text{g/mol} = 7.8 \\times 10^{-11}$ mol.',
      'Molecules: $7.8 \\times 10^{-11} \\times 6.02 \\times 10^{23} = 4.7 \\times 10^{13}$.',
      '(c) $10{,}000 \\times 0.015 = 150$ molecules in the cytosol.',
    ],
    answer: `About $6.4 \\times 10^5$ Da; about $4.7 \\times 10^{13}$ molecules in the dose; and 150 usable copies in a
cell that took up 10,000. The gap between (b) and (c) is the whole delivery problem: the dose is astronomically
large in molecules and tiny in molecules that land where they work.`,
  },
  problems: [
    {
      id: 'mrna-mass',
      make(rng) {
        const nt = rng.pick([1000, 1500, 2000, 3000, BNT_NUCLEOTIDES])
        const mass = mRnaMass(nt)
        return {
          kind: 'numeric',
          prompt: `An mRNA is ${nt.toLocaleString('en-US')} nucleotides long. Using the approximation (nucleotides $\\times$ 320.5) + 159, what is its
molecular weight in daltons?`,
          answer: mass,
          unit: 'Da',
          tolerance: 0.02,
          solution: `$${nt} \\times 320.5 + 159 = ${fmt(mass)}$ Da.`,
        }
      },
    },
    {
      id: 'molecules-in-dose',
      make(rng) {
        const dose = rng.pick([10, BNT_DOSE_UG, 50, 100])
        const nt = rng.pick([2000, 3000, BNT_NUCLEOTIDES])
        const molecules = moleculesInDose(dose, nt)
        return {
          kind: 'numeric',
          prompt: `A vaccine dose contains ${dose} µg of an mRNA that is ${nt.toLocaleString('en-US')} nucleotides long. Taking the molecular weight as
(nucleotides $\\times$ 320.5) + 159 daltons, how many mRNA molecules are in the dose?`,
          answer: molecules,
          unit: 'molecules',
          tolerance: 0.05,
          hint: 'Mass in grams divided by grams per mole, then times Avogadro\'s number.',
          solution: `MW $= ${nt} \\times 320.5 + 159 = ${fmt(mRnaMass(nt))}$ g/mol.
Moles $= ${dose} \\times 10^{-6} / ${fmt(mRnaMass(nt))} = ${fmt((dose * 1e-6) / mRnaMass(nt))}$.
Molecules $= ${fmt((dose * 1e-6) / mRnaMass(nt))} \\times 6.02 \\times 10^{23} = ${fmt(molecules)}$.`,
        }
      },
    },
    {
      id: 'vaccine-efficacy',
      make(rng) {
        const placebo = rng.pick([80, 120, 162, 200])
        const vaccine = rng.pick([4, 8, 15, 30])
        const n = 21720
        const efficacy = (1 - vaccine / placebo) * 100
        return {
          kind: 'numeric',
          prompt: `In a trial with ${n.toLocaleString('en-US')} people in each arm, ${vaccine} vaccinated people and ${placebo} placebo recipients
developed the disease. What is the vaccine efficacy, as a percentage? (Efficacy $= 1 - $ the ratio of attack rates.)`,
          answer: efficacy,
          unit: '%',
          tolerance: 0.02,
          solution: `Equal group sizes, so the rates' ratio is just $${vaccine}/${placebo} = ${fmt(vaccine / placebo)}$.
Efficacy $= (1 - ${fmt(vaccine / placebo)}) \\times 100 = ${fmt(efficacy)}\\%$.`,
        }
      },
    },
    {
      id: 'translation-time',
      make(rng) {
        const residues = rng.pick([300, 450, 700, 1270])
        const rate = rng.pick([3, 5, 10])
        const seconds = residues / rate
        return {
          kind: 'numeric',
          prompt: `An mRNA drug encodes a protein of ${residues} amino acids. A human ribosome adds about ${rate} amino acids per
second. How many seconds does one ribosome take to make one copy of the protein?`,
          answer: seconds,
          unit: 's',
          tolerance: 0.02,
          solution: `$${residues} / ${rate} = ${fmt(seconds)}$ s. Several ribosomes read the same message at once, and the
message survives for hours to days, so one molecule yields many proteins.`,
        }
      },
    },
    {
      id: 'cytosolic-copies',
      make(rng) {
        const taken = rng.pick([5000, 20000, 100000, 500000])
        const percent = rng.pick([1, 1.5, 2])
        const copies = taken * (percent / 100)
        return {
          kind: 'numeric',
          prompt: `A cell takes up ${num(taken)} mRNA molecules in lipid nanoparticles, and ${percent}% of them escape the endosome.
How many mRNA molecules reach the cytosol, where ribosomes can read them?`,
          answer: copies,
          unit: 'molecules',
          tolerance: 0.02,
          solution: `$${fmt(taken)} \\times ${percent / 100} = ${fmt(copies)}$ molecules in the cytosol.`,
        }
      },
    },
    {
      id: 'why-modified',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is uridine replaced with a modified nucleoside such as N1-methylpseudouridine in mRNA drugs?',
          options: [
            'Unmodified RNA activates innate RNA sensors (TLR3, TLR7, TLR8 and PKR), causing inflammation and shutting down translation; the modification makes the RNA look like the cell\'s own and raises protein output.',
            'The modification lets the mRNA enter the nucleus so it can be copied into DNA.',
            'Uridine cannot pair with adenine, so a modified base is needed for the ribosome to read the message.',
            'It makes the mRNA heavier, so more of it stays in the lipid nanoparticle.',
          ],
          correct: 0,
          solution:
            'Karikó and Weissman (2005) showed modified nucleosides abolish activation of TLR3/7/8; later work showed reduced PKR activation and higher protein yield. mRNA never enters the nucleus and base pairing is unchanged.',
        }
      },
    },
    {
      id: 'mrna-parts-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the parts of a therapeutic mRNA in order from the 5′ end to the 3′ end.',
          items: ['5′ cap', '5′ untranslated region', 'open reading frame for the protein', '3′ untranslated region', 'poly(A) tail'],
          solution: 'Cap, 5′ UTR, open reading frame, 3′ UTR, poly(A) tail. The cap and tail are what mark the molecule as a legitimate message.',
        }
      },
    },
    {
      id: 'durability-choice',
      make(rng) {
        const options = [
          {
            text: 'A few days: the mRNA is degraded and the protein stops being made, so the dose must be repeated for a lasting effect.',
            correct: true,
          },
          { text: 'Permanently: the sequence is integrated into the patient\'s chromosomes by reverse transcription.', correct: false },
          { text: 'For years, as an episomal DNA loop in the nucleus, as with AAV.', correct: false },
          { text: 'Until the patient\'s immune system makes antibodies against the mRNA itself, usually several months.', correct: false },
        ]
        const shuffled = rng.shuffle(options)
        return {
          kind: 'choice',
          prompt: 'How long does the protein made from an mRNA drug last, and why?',
          options: shuffled.map((option) => option.text),
          correct: shuffled.findIndex((option) => option.correct),
          solution:
            'Expression lasts days (up to about 10 days at an intramuscular or subcutaneous site, 1-4 days in liver after an intravenous dose). mRNA stays in the cytosol, is never copied into DNA, and is degraded like any other message.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Karikó, Buckstein, Ni & Weissman (2005), "Suppression of RNA recognition by Toll-like receptors: the impact of nucleoside modification and the evolutionary origin of RNA", Immunity 23:165',
      url: 'https://doi.org/10.1016/j.immuni.2005.06.008',
      detail:
        'RNA signals through human TLR3, TLR7 and TLR8; incorporation of m5C, m6A, m5U, s2U or pseudouridine ablates that activity; dendritic cells exposed to modified RNA express far less cytokine; mammalian RNA, rich in modified nucleosides, does not activate these receptors.',
    },
    {
      title: 'Nobel Prize in Physiology or Medicine 2023, press release (Karikó and Weissman)',
      url: 'https://www.nobelprize.org/prizes/medicine/2023/press-release/',
      detail:
        'Prize for discoveries concerning nucleoside base modifications that enabled effective mRNA vaccines; the 2005 Immunity paper (inflammatory response almost abolished with base modifications), the 2008 and 2010 papers showing markedly increased protein production through reduced PKR activation.',
    },
    {
      title: 'Wikipedia, "Tozinameran" (BNT162b2)',
      url: 'https://en.wikipedia.org/wiki/Tozinameran',
      detail:
        'mRNA 4,284 nucleotides long; uridine replaced by 1-methyl-3′-pseudouridylyl; lipid nanoparticle of ALC-0315, ALC-0159, DSPC and cholesterol; 95.0% efficacy (CI 90.0-97.9); distribution at −80 to −60 °C.',
    },
    {
      title: 'Polack et al. (2020), "Safety and efficacy of the BNT162b2 mRNA Covid-19 vaccine", NEJM 383:2603',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7745181/',
      detail:
        '30 µg per dose, two doses 21 days apart; 43,548 randomised (21,720 vaccine, 21,728 placebo); 8 vs 162 cases with onset ≥7 days after dose 2; efficacy 95.0% (credible interval 90.3-97.6).',
    },
    {
      title: 'Pardi et al. (2015), "Expression kinetics of nucleoside-modified mRNA delivered in lipid nanoparticles to mice by various routes", Journal of Controlled Release 217:345',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4624045/',
      detail:
        '1-methylpseudouridine-containing luciferase mRNA in LNPs, doses 0.005-0.250 mg/kg; subcutaneous, intramuscular and intradermal injection gave local translation for up to 10 days; intravenous and intraperitoneal dosing gave liver translation for 1-4 days.',
    },
    {
      title: 'Thermo Fisher Scientific, "DNA and RNA molecular weights and conversions"',
      url: 'https://www.thermofisher.com/us/en/home/references/ambion-tech-support/rna-tools-and-calculators/dna-and-rna-molecular-weights-and-conversions.html',
      detail: 'Single-stranded RNA molecular weight ≈ (number of nucleotides × 320.5) + 159.0 g/mol.',
    },
    {
      title: 'Wikipedia, "RNA vaccine"',
      url: 'https://en.wikipedia.org/wiki/RNA_vaccine',
      detail:
        'mRNA construct parts: 5′ cap, 5′ UTR, open reading frame, 3′ UTR, poly(A) tail; N1-methylpseudouridine replacing uridine in non-amplifying vaccines; actual production about 22 days (two weeks plasmid work, four days transcription and purification, four days encapsulation and fill-finish); BNT162b2 stored at −80 to −60 °C.',
    },
    {
      title: 'Weber et al. (2024), "Individualised neoantigen therapy mRNA-4157 (V940) plus pembrolizumab versus pembrolizumab monotherapy in resected melanoma (KEYNOTE-942)", Lancet 403:632',
      url: 'https://doi.org/10.1016/S0140-6736(23)02268-7',
      detail:
        '157 patients randomised 2:1; recurrence or death in 24/107 (22%) vs 20/50 (40%); 18-month recurrence-free survival 79% vs 62%; HR 0.561 (95% CI 0.309-1.017), two-sided p = 0.053; grade ≥3 treatment-related events 25% vs 18%.',
    },
    {
      title: 'Rurik et al. (2022), "CAR T cells produced in vivo to treat cardiac injury", Science 375:91',
      url: 'https://doi.org/10.1126/science.abm0594',
      detail: 'CD5-targeted lipid nanoparticles carrying modified mRNA generated transient antifibrotic CAR T cells in vivo in a mouse heart-failure model, reducing fibrosis and restoring function.',
    },
    {
      title: 'Wang, Kong, Zhong, Yang & Zhou (2026), "In vivo CAR-T therapy: latest updates from the 2025 ASH annual meeting", Biomarker Research 14:51',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13198039/',
      detail: 'Review of preclinical approaches and early clinical studies of in vivo CAR-T (viral vector, RNA/lipid nanoparticle, non-viral DNA and gene-writing platforms) presented at ASH 2025.',
    },
    {
      title: 'Sender, Fuchs & Milo (2016), "Revised estimates for the number of human and bacterial cells in the body", PLoS Biology 14:e1002533',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4991899/',
      detail: 'Reference 70 kg adult male: about 3.0 × 10^13 human cells, used for the molecules-per-cell comparison.',
    },
    {
      title: 'Pardi, Hogan, Porter & Weissman (2018), "mRNA vaccines — a new era in vaccinology", Nature Reviews Drug Discovery 17:261',
      url: 'https://doi.org/10.1038/nrd.2017.243',
      detail: 'General reference for the platform: high potency, rapid development and low-cost manufacture, previously limited by instability and inefficient in vivo delivery.',
    },
  ],
}
