import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Spherocylinder (a cylinder capped by two hemispheres): volume in µm³ from diameter and total length in µm. */
function capsuleVolume(diameter: number, length: number): number {
  const r = diameter / 2
  return Math.PI * r * r * (length - diameter) + (4 / 3) * Math.PI * r ** 3
}

/** Surface area of the same shape, µm². */
function capsuleArea(diameter: number, length: number): number {
  const r = diameter / 2
  return 2 * Math.PI * r * (length - diameter) + 4 * Math.PI * r * r
}

/** MitoCarta3.0 inventory of human mitochondrial proteins (Rath et al. 2021). */
const MITOCARTA_HUMAN = 1136
/** Proteins encoded by human mtDNA (Wikipedia, Mitochondrion). */
const MTDNA_PROTEINS = 13

export const mitochondria: Topic = {
  id: 'l3-mitochondria',
  level: 3,
  unit: 'chemiosmosis',
  title: 'Mitochondria',
  summary: 'Two membranes, four compartments: a leaky outer coat, a sealed and folded inner membrane that carries the machinery, and a matrix with its own small genome.',
  prereqs: ['l1-cell-tour', 'l1-bilayer'],
  minutes: 20,
  why: `Nearly all the ATP in your body is made on one membrane, the inner membrane of the mitochondria. To follow
electrons and protons through that membrane in the next topics you need its geography: which side is which, how
much membrane there is, and why it is folded. Mitochondria are also former bacteria that kept a scrap of their own
genome, which shapes inheritance, disease and the story of how complex cells began.`,
  body: [
    { kind: 'media', id: 'mitochondria-tem-howard' },
    {
      kind: 'text',
      md: `The picture is a real transmission electron micrograph (an image made with electrons through a thin slice of
tissue, here mammalian lung) of two mitochondria; the stripes inside each are folds of the inner membrane.

A **mitochondrion** (plural mitochondria) is an organelle wrapped in **two membranes**. Between and inside
them are four distinct places, and the whole of energy conversion depends on keeping them apart.

| Part | What it is | What matters about it |
|---|---|---|
| **Outer membrane** | Smooth outer coat | Leaky: porin channels let through anything up to about 5000 Da (ions, sugars, ATP) |
| **Intermembrane space** | The gap, about 20 nm wide | Chemically close to the cytosol; receives the pumped protons |
| **Inner membrane** | Folded into **cristae** | Sealed to ions, protons included; carries the electron transport chain and ATP synthase |
| **Matrix** | The innermost space | Krebs cycle enzymes, mtDNA, ribosomes; protein up to 500 mg/mL |

The outer membrane is a sieve; the **inner membrane is the wall**. Every proton that crosses it does so through a
protein built for the purpose.`,
    },
    {
      kind: 'text',
      md: `**An unusual membrane.** The outer membrane, like the plasma membrane, is about half protein by weight. The inner membrane is
more than three parts protein to one part lipid, about one protein for every 15 phospholipids. It is less a lipid sheet
with proteins in it than a sheet of protein held together by lipid.

Its signature lipid is **cardiolipin**, a double phospholipid with four fatty-acid tails instead of two, found only in
the inner mitochondrial membrane and in bacterial membranes. That is the first hint of where mitochondria came from.`,
    },
    {
      kind: 'text',
      md: `**Why fold?** The machinery that makes ATP sits in the inner membrane, so the amount of membrane sets the
capacity. In a liver mitochondrion the inner membrane has about **five times** the area of the outer membrane, folded
into cristae (Latin for crests). Each crista connects to the rest of the inner membrane through a narrow neck, the
**crista junction**, about 25 nm across in heart and liver.

The folds are not passive. ATP synthase pairs up into dimers that sit in rows along the sharpest ridges of every
crista, and simulations and knockouts show it is **the dimers that bend the membrane**: cells lacking the dimer-forming
subunits make only monomers and form no normal cristae. The inside of a crista is a partly enclosed pocket, so protons
pumped into it do not escape at once, and the ATP synthases on the ridges act as their sink.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**About 1 µm wide and 2 µm long** when separate; networks can spread over tens of µm. Mammalian cells have of
order **10³-10⁴** mitochondria; a liver cell about 1000-2000. A mature red blood cell has **none**. By volume: about
**25-30%** of a human heart muscle cell, about **20%** of a liver cell, **2-6%** of untrained skeletal muscle and about
**11%** in trained athletes.`,
    },
    {
      kind: 'text',
      md: `**A genome of its own.** The matrix holds circular **mitochondrial DNA (mtDNA)**. In humans it is 16,569 base
pairs long and carries 37 genes: **13 proteins** (all subunits of the respiratory complexes and ATP synthase), 22
transfer RNAs and 2 ribosomal RNAs. A mitochondrion holds 2-10 copies, so a cell's total follows its mitochondria:
hundreds in many cells, thousands in a liver cell with 1000-2000 mitochondria, and about 200,000 in a human egg.
mtDNA is inherited from the mother only.

Thirteen proteins is a tiny fraction of the job. The MitoCarta3.0 inventory lists **1136** human proteins that live in
mitochondria, so about 99% are encoded in the nucleus, made on cytosolic ribosomes and imported. The ancestral
bacterium moved almost all its genes to the host's nucleus and kept a handful, most of them core membrane subunits of
the energy machinery.`,
    },
    {
      kind: 'text',
      md: `**Networks, not beans.** In living cells mitochondria constantly **fuse and divide**. Outer membranes fuse
through the mitofusins (MFN1 and MFN2), inner membranes through OPA1; division uses the protein Drp1. Mitofusins and OPA1 are GTPases,
enzymes driven by GTP. The balance sets the shape: more fusion gives long connected networks, more fission gives
many small units (yeast on glucose have about 3 large branched mitochondria, on ethanol 20-30 small ones).

Fusion mixes contents. Two mitochondria with different damaged genes can each supply what the other lacks, and a
fluorescent marker can spread through a cell's whole population within about an hour. Mutations in MFN2 cause a
nerve disease, Charcot-Marie-Tooth type 2A, a disorder of the long nerve fibres.`,
    },
    {
      kind: 'text',
      md: `**Former bacteria.** Mitochondria descend from an **alphaproteobacterium** (a member of one large group of bacteria) that came to live inside another
cell, probably 1.7-2 billion years ago (an estimate with wide uncertainty). The idea was argued by Mereschkowski and
Wallin early in the twentieth century and established with microbiological evidence by Lynn Margulis in 1967. The
evidence:

- their own **circular** chromosome, like a bacterium's;
- ribosomes (the protein-making machines) that resemble bacterial ribosomes more than the cell's own;
- new mitochondria arise only by **division** of existing ones;
- porins in the outer membrane and **cardiolipin** in the inner, both shared with bacteria.

Why the merger happened and why it seems to have happened only once is the subject of a later topic on complex life.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The textbook bean with a wiggly line inside is one snapshot. Real mitochondria are tubes and networks that
fuse and divide all the time, and the cristae are not random wrinkles: their shape is built by protein (ATP synthase
dimers at the ridges, a complex called MICOS at the junctions). In ageing mitochondria the dimer rows disperse and the
dimers fall apart into monomers.`,
    },
    {
      kind: 'text',
      md: `The next topic puts electrons into the inner membrane: the electron transport chain moves protons from the
matrix outward into the intermembrane space and crista pockets, and ATP synthase lets them back. The glucose animation
in the **Watch** tab shows the whole route on one drawing.`,
    },
  ],
  worked: {
    problem: `Treat a mitochondrion as a cylinder with hemispherical ends, 1 µm in diameter and 2 µm long overall. Find its
volume and its outer surface area. If the inner membrane has five times the outer membrane's area, how much inner
membrane does one mitochondrion carry?`,
    steps: [
      'Radius $r = 0.5$ µm. The straight part is $2 - 1 = 1$ µm long; the two ends together make one sphere.',
      `Volume: $\\pi r^2 \\times 1 + \\tfrac{4}{3}\\pi r^3 = 0.785 + 0.524 \\approx ${fmt(capsuleVolume(1, 2))}$ µm³.`,
      `Area: $2\\pi r \\times 1 + 4\\pi r^2 = 3.14 + 3.14 \\approx ${fmt(capsuleArea(1, 2))}$ µm².`,
      `Inner membrane: $5 \\times ${fmt(capsuleArea(1, 2))} \\approx ${fmt(5 * capsuleArea(1, 2))}$ µm².`,
    ],
    answer: `About ${fmt(capsuleVolume(1, 2))} µm³ of volume wrapped in ${fmt(capsuleArea(1, 2))} µm² of outer membrane, with about
${fmt(5 * capsuleArea(1, 2), 2)} µm² of inner membrane folded inside: roughly 24 µm² of energy-converting membrane per µm³,
several times the surface-to-volume ratio of the organelle itself.`,
  },
  problems: [
    {
      id: 'capsule-volume',
      make(rng) {
        const d = rng.pick([0.5, 0.7, 0.8, 1])
        const L = rng.pick([1.5, 2, 3, 4])
        const V = capsuleVolume(d, L)
        return {
          kind: 'numeric',
          prompt: `A mitochondrion is a cylinder with hemispherical ends, ${d} µm in diameter and ${L} µm long overall.
What is its volume, in µm³?`,
          answer: V,
          unit: 'µm³',
          solution: `$r = ${d / 2}$ µm; straight part $${L} - ${d} = ${fmt(L - d)}$ µm. $V = \\pi r^2 (${fmt(L - d)}) + \\tfrac43 \\pi r^3
= ${fmt(Math.PI * (d / 2) ** 2 * (L - d))} + ${fmt((4 / 3) * Math.PI * (d / 2) ** 3)} \\approx$ ${num(V)} µm³.`,
          hint: 'The two hemispherical caps together make one sphere of the same radius.',
        }
      },
    },
    {
      id: 'count-mitochondria',
      make(rng) {
        const cell = rng.pick([
          { name: 'a heart muscle cell', fraction: rng.pick([25, 30]), volume: rng.pick([15000, 20000, 30000]) },
          { name: 'a liver cell', fraction: 20, volume: rng.pick([3000, 5000, 8000]) },
          { name: 'an untrained skeletal muscle fibre segment', fraction: rng.pick([3, 5]), volume: rng.pick([10000, 20000]) },
        ])
        const each = rng.pick([0.5, 1, 1.3])
        const n = (cell.volume * cell.fraction) / 100 / each
        return {
          kind: 'numeric',
          prompt: `Mitochondria fill ${cell.fraction}% of ${cell.name} of volume ${fmt(cell.volume)} µm³. If each discrete
mitochondrion has a volume of ${each} µm³, about how many mitochondria is that?`,
          answer: n,
          unit: 'mitochondria',
          solution: `Mitochondrial volume: $${fmt(cell.volume)} \\times ${cell.fraction / 100} = ${fmt((cell.volume * cell.fraction) / 100)}$ µm³.
Divided by ${each} µm³ each: ${num(n)}. (In a real cell many are joined into networks, so "how many" depends on the moment.)`,
        }
      },
    },
    {
      id: 'inner-membrane-area',
      make(rng) {
        const d = rng.pick([0.8, 1])
        const L = rng.pick([2, 3])
        const fold = rng.pick([3, 4, 5])
        const inner = fold * capsuleArea(d, L)
        return {
          kind: 'numeric',
          prompt: `A mitochondrion is a capsule ${d} µm in diameter and ${L} µm long. Its cristae give the inner membrane
${fold} times the area of the outer membrane. How much inner membrane does it have, in µm²?`,
          answer: inner,
          unit: 'µm²',
          solution: `Outer area $= 2\\pi r(L - d) + 4\\pi r^2 = ${fmt(capsuleArea(d, L))}$ µm² with $r = ${d / 2}$ µm. Inner $= ${fold} \\times ${fmt(capsuleArea(d, L))} \\approx$ ${num(inner)} µm².`,
        }
      },
    },
    {
      id: 'nuclear-encoded',
      make(rng) {
        const ask = rng.pick(['mt', 'nuclear'] as const)
        const pctMt = (100 * MTDNA_PROTEINS) / MITOCARTA_HUMAN
        const answer = ask === 'mt' ? pctMt : 100 - pctMt
        return {
          kind: 'numeric',
          prompt: `Human mtDNA encodes ${MTDNA_PROTEINS} proteins, and the MitoCarta3.0 inventory lists ${MITOCARTA_HUMAN} proteins
that work in human mitochondria. What percentage of mitochondrial proteins are encoded ${ask === 'mt' ? 'by mtDNA' : 'in the nucleus'}?`,
          answer,
          unit: '%',
          solution: `$${MTDNA_PROTEINS} / ${MITOCARTA_HUMAN} = ${fmt(pctMt / 100)}$, i.e. ${fmt(pctMt)}% from mtDNA${ask === 'nuclear' ? `, so ${fmt(100 - pctMt)}% from the nucleus` : ''}. The rest are made in the cytosol and imported.`,
          // For the nuclear share (98.9%) a relative 5% would accept 100% ("all nuclear") and 95%; allow ±0.2 points.
          tolerance: ask === 'nuclear' ? 0.002 : 0.05,
        }
      },
    },
    {
      id: 'outside-in',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these in order, travelling from the cytosol into the heart of a mitochondrion.',
          items: ['Cytosol', 'Outer membrane', 'Intermembrane space', 'Inner membrane', 'Matrix'],
          solution: 'Cytosol → outer membrane (leaky porins) → intermembrane space (about 20 nm) → inner membrane (sealed; the machinery) → matrix (Krebs cycle, mtDNA).',
        }
      },
    },
    {
      id: 'which-membrane',
      make(rng) {
        const q = rng.pick([
          {
            prompt: 'Which barrier actually separates the pumped protons from the matrix, so that a gradient can build up?',
            options: [
              'The inner membrane, which is sealed to ions and folded into cristae.',
              'The outer membrane, which is sealed to ions and holds the gradient against the cytosol.',
              'Both membranes equally; protons are pumped across both of them.',
              'Neither; protons are held in place by binding to the cristae.',
            ],
            solution: 'The outer membrane has porins that pass anything up to about 5000 Da, so it cannot hold an ion gradient. The inner membrane is the sealed one.',
          },
          {
            prompt: 'ATP synthase dimers sit in rows along the ridges of the cristae. What do knockouts of the dimer-forming subunits show?',
            options: [
              'Only monomeric ATP synthase forms and normal cristae do not form: the dimers bend the membrane.',
              'The dimers form anyway, because the curved membrane pulls monomers together.',
              'Cristae form normally but ATP synthase moves to the outer membrane.',
              'The cristae become more numerous, because monomers pack more tightly.',
            ],
            solution: 'Without the dimer-forming subunits only monomers are found and the usual cristae do not form. The dimers shape the membrane, not the other way round.',
          },
        ])
        return { kind: 'choice', prompt: q.prompt, options: q.options, correct: 0, solution: q.solution }
      },
    },
    {
      id: 'endosymbiont-evidence',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which observation is evidence that mitochondria descend from bacteria?',
          options: [
            'They have circular DNA and bacterial-like ribosomes, and form only by dividing existing mitochondria.',
            'They make ATP, which only bacteria could do before eukaryotes existed.',
            'They are about the size of a eukaryotic nucleus and contain chromatin.',
            'They are made fresh from the endoplasmic reticulum whenever a cell needs more.',
          ],
          correct: 0,
          solution: `Circular genomes, bacteria-like ribosomes, division only from existing mitochondria, porins and cardiolipin are all
bacterial traits. ATP is made by every cell, and mitochondria are never assembled from scratch.`,
        }
      },
    },
    {
      id: 'why-fuse',
      make() {
        return {
          kind: 'choice',
          prompt: 'Two mitochondria in a cell carry different mtDNA mutations, each disabling a different gene. What does fusing them achieve?',
          options: [
            'Their contents mix, so each supplies the working gene product the other lacks.',
            'The mutations cancel out by recombination, restoring a normal genome in both.',
            'Fusion marks both for destruction, removing the mutations from the cell.',
            'Nothing; mitochondria share no contents when they fuse, only membrane.',
          ],
          correct: 0,
          solution: 'Fusion mixes matrix contents, so the products of two defective genomes can complement each other. Defects in fusion, such as MFN2 mutations in Charcot-Marie-Tooth 2A, cause disease.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Mitochondrion"',
      url: 'https://en.wikipedia.org/wiki/Mitochondrion',
      detail: 'Liver cells 1000-2000 mitochondria, about 1/5 of cell volume; mature red blood cells none; inner membrane protein:phospholipid > 3:1 by weight (≈ 1 protein per 15 phospholipids); cardiolipin with four fatty acids; liver inner membrane ≈ 5× outer area; 2-10 mtDNA copies per mitochondrion; 37 genes (13 proteins, 22 tRNA, 2 rRNA); origin ≈ 1.7-2 billion years ago from an alphaproteobacterial relative.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are mitochondria?"',
      url: 'https://book.bionumbers.org/how-big-are-mitochondria/',
      detail: '≈ 1 µm diameter, ≈ 2 µm long; reticular networks over tens of µm; order 10¹ per yeast cell and 10³-10⁴ per mammalian cell; yeast ≈ 3 large mitochondria on glucose, 20-30 on ethanol.',
    },
    {
      title: 'Kühlbrandt (2015), "Structure and function of mitochondrial membrane protein complexes", BMC Biology 13:89',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4625866',
      detail: 'Intermembrane gap ≈ 20 nm; crista junctions ≈ 25 nm in heart and liver; matrix protein up to 500 mg/mL; ATP synthase dimer rows along crista ridges bend the membrane; without dimers cristae do not form; MICOS; cristae slow proton escape; 13 mtDNA-encoded proteins, up to 99% of genes transferred to the nucleus.',
    },
    {
      title: 'BioNumbers BNID 103110: molecular mass of molecules that pass mitochondrial outer membrane porins',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=103110',
      detail: '≤ 5000 Da (Lodish et al., Molecular Cell Biology, 5th ed., p. 308).',
    },
    {
      title: 'Wikipedia, "Human mitochondrial genetics"',
      url: 'https://en.wikipedia.org/wiki/Human_mitochondrial_genetics',
      detail: 'Human mtDNA 16,569 bp; 2-10 (on average about 5) mtDNA molecules per mitochondrion; maternal inheritance. Its "about 500 per cell" assumes about 100 mitochondria per cell, which does not fit the 10³-10⁴ used here.',
    },
    {
      title: 'Wikipedia, "Mitochondrial DNA"',
      url: 'https://en.wikipedia.org/wiki/Mitochondrial_DNA',
      detail: 'Somatic cells can have hundreds of copies of mtDNA; an egg contains on average 200,000 mtDNA molecules.',
    },
    {
      title: 'Rath et al. (2021), "MitoCarta3.0: an updated mitochondrial proteome now with sub-organelle localization and pathway annotations", Nucleic Acids Res. 49:D1541',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7778944',
      detail: 'Inventory of 1136 human genes encoding mitochondrial proteins.',
    },
    {
      title: '"Mitochondrial density in skeletal and cardiac muscle" (review), PubMed 38158151',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38158151/',
      detail: 'Human mitochondrial volume density: cardiomyocytes 25-30%, untrained skeletal muscle 2-6%, trained athletes ≈ 11% (mostly TEM).',
    },
    {
      title: 'Wikipedia, "Mitochondrial fusion"',
      url: 'https://en.wikipedia.org/wiki/Mitochondrial_fusion',
      detail: 'Mfn1/Mfn2 outer-membrane fusion, OPA1 inner-membrane fusion, Drp1/Dnm1 fission; content mixing and complementation; GFP redistribution within about an hour; MFN2 mutations cause Charcot-Marie-Tooth 2A.',
    },
    {
      title: 'Wikipedia, "Symbiogenesis"',
      url: 'https://en.wikipedia.org/wiki/Symbiogenesis',
      detail: 'Mereschkowski 1905/1910, Wallin 1920s, Margulis 1967; circular DNA, 70S-like ribosomes, binary fission only, porins, cardiolipin; alphaproteobacteria as closest free-living relatives.',
    },
  ],
  media: ['wehi-mitochondria-cristae'],
}
