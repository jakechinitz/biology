import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Lynch & Marinov 2015: ATP needed to build a cell, C_G = 26.92 V^0.97 (×10⁹ ATP, V in µm³), across bacteria and eukaryotes. */
const growthCost = (volume: number) => 26.92 * volume ** 0.97
/** Lane 2014: mean protist volume ≈ 15,000 × mean bacterial volume; protists have ≈ 5,000-fold more energy per gene. */
const VOLUME_RATIO = 15000
const PER_GENE_ENERGY = 5000
/** Lane 2014, Table 1: savings from 5% gene loss across 100 endosymbionts. */
const LANE_TABLE = { proteins: 200, copies: 2000, aa: 250, atpPerBond: 5, endosymbionts: 100 }
/** Imachi et al. 2020: MK-D1 doubling time ≈ 14-25 days. */
const ASGARD_DOUBLING_DAYS = [14, 25]

export const eukaryogenesis: Topic = {
  id: 'l3-eukaryogenesis',
  level: 3,
  unit: 'origins',
  title: 'Why complex life needed mitochondria',
  summary:
    'Every complex cell descends from one merger: an Asgard archaeon that took in a bacterium. Lane and Martin argue the merger was the key, because internal mitochondria gave each gene thousands of times more energy; Lynch and others argue the numbers show no such barrier.',
  prereqs: ['l3-luca', 'l3-yield'],
  minutes: 30,
  confidence: 'contested',
  why: `Bacteria and archaea have had four billion years and every niche on Earth, yet only once did one of them become
a complex cell with a nucleus, internal membranes and a cytoskeleton. Every plant, fungus, animal and amoeba descends
from that single event. Why once, and why then? The answer most tied to this course's theme, Nick Lane and Bill
Martin's, is energy: mitochondria. It is a quantitative argument, which means it can be checked, and it has been
challenged on the numbers.`,
  body: [
    {
      kind: 'text',
      md: `**One origin.** All eukaryotes share a last eukaryotic common ancestor (**LECA**), dated to around **2 billion
years ago**. Fossils that may be eukaryotes appear from about 1.8 and 1.63 billion years ago, and fossils confidently
assigned to living groups from about 1.0 billion. LECA was already complex: it had a nucleus, internal membranes and
mitochondria. Every eukaryote studied has mitochondria or shrunken remnants of them. The one known exception, the
single-celled *Monocercomonoides* (described in 2016), lost them secondarily: it replaced the mitochondrial pathway that
builds iron-sulfur clusters, conserved in virtually all other eukaryotes, with bacterial genes.`,
    },
    {
      kind: 'text',
      md: `**The partners.** The mitochondrion came from an **alphaproteobacterium** (the mitochondria topic). The host was
an **archaeon**. Since 2015, Asgard archaea have been found carrying genes for membrane remodelling, cytoskeleton and
other "eukaryotic signature proteins", and in 2023 Eme and colleagues placed eukaryotes within the Asgard archaea, as
sister to the Hodarchaeales.

In 2020 Imachi and colleagues grew one, after a **12-year** effort: *Prometheoarchaeum syntrophicum*, from deep-sea
sediment. It is tiny (about **550 nm** across), grows extremely slowly (doubling every **14-25 days**), has no internal
organelles, lives by breaking down amino acids while trading hydrogen and formate with partner microbes, and sprouts long,
branching protrusions. The authors proposed that such protrusions could entangle a partner bacterium, then engulf it.`,
    },
    {
      kind: 'text',
      md: `That fits an older idea, the **hydrogen hypothesis** of Martin and Müller (1998): the host was an archaeon that
depended on H₂, the symbiont a bacterium that released H₂ as waste, and their metabolic dependence bound them together
before either was inside the other. In this picture the mitochondrion came **first**, and the nucleus, internal membranes
and other complexity followed. The rival "mitochondria late" view holds that the host had already become complex,
perhaps able to engulf prey, before it acquired the bacterium.`,
    },
    {
      kind: 'text',
      md: `**The energy-per-gene argument.** Lane and Martin (2010) started from the fact that bacteria and archaea make ATP
across their **outer membrane**. That has a geometric cost. Make a cell bigger by a factor $k$ in each direction and its
volume grows as $k^3$ but its membrane only as $k^2$. A large prokaryote has too little membrane for its volume.

Their numbers (as summarised by Lane in 2014):

- Per gram, bacteria respire about **3 times faster** than single-celled eukaryotes (protists).
- Per cell, protists respire about **5,000 times faster**, simply because they are about **15,000 times larger**.
- About 75-80% of a microbe's ATP goes on making protein, so energy per gene is roughly energy per protein made.
- Normalised to genome size, protists have about **5,000-fold more energy per gene**.`,
    },
    {
      kind: 'text',
      md: `Then the thought experiment. Scale a bacterium up 15,000-fold in volume to eukaryotic size. Its linear size rises
about 25-fold, its membrane about 625-fold. ATP synthesis could rise 625-fold at most, but only if each patch of
membrane has genes nearby to make and maintain its proteins, so the cell needs hundreds of genome copies. Filling the
whole volume needs about 15,000 copies, and energy per gene then falls about 25-fold. Compared with a real eukaryote, a
eukaryote-sized bacterium would have about $5{,}000 \\times 25 = 125{,}000$ times less energy per gene: **five orders of
magnitude**.

Giant bacteria seem to behave this way. *Epulopiscium* carries tens of thousands of copies of its genome and
*Thiomargarita* about 15,000, placed next to the membrane, with the cell's interior largely inert.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Why mitochondria break the limit (Lane and Martin).** A eukaryote moves the energy-making membranes inside, in
hundreds of mitochondria, and each keeps a tiny genome of its own (the mitochondria topic) for local control of its
respiratory chain, an idea called co-location for redox regulation (CoRR). The rest of the bacterium's genes were lost or moved to the nucleus. So the host gets bacterial-scale power from
internal membranes without paying for thousands of copies of a full bacterial genome, and its single large nuclear
genome can spend that energy on new genes and regulation. Lane (2020): eukaryotes have "thousands of fold more energy
availability per gene".`,
    },
    {
      kind: 'text',
      md: `Gene loss from the endosymbionts is itself a large saving. Lane's example: if each of 100 endosymbionts loses 5% of
a 4 Mb genome (about 200 genes) whose proteins are present at 2,000 copies of 250 amino acids each, at about 5 ATP per
peptide bond, the host saves about $5 \\times 10^{10}$ ATP per 24-hour life cycle, without losing any ATP-making
capacity.`,
    },
    { kind: 'media', id: 'nick-lane-why-is-life-ri' },
    {
      kind: 'text',
      md: `**The critiques.** Michael Lynch and Georgi Marinov (2015, 2017) went back to the energy data with a different
yardstick: the total ATP a cell needs to build a copy of itself. Across bacteria and eukaryotes alike, that cost rises
almost exactly in proportion to volume,

$$C_G \\approx 26.9\\,V^{0.97} \\times 10^9\\ \\text{ATP} \\qquad (V\\ \\text{in µm}^3,\\ r^2 = 0.96),$$

with no jump at the prokaryote-eukaryote boundary. On their analysis eukaryotic cells are not more bioenergetically
efficient per unit volume than prokaryotes, and the cost of a gene, as a fraction of a cell's total budget, falls with
cell size in both groups. They argue that genome expansion in eukaryotes is better explained by weak selection in their
smaller populations (random genetic drift) than by a mitochondrial energy boost, and conclude that "the origin of the
mitochondrion was not a prerequisite for genome-size expansion".

In 2020 Chiyomaru and Takemoto rebuilt the comparison with a larger dataset and controlled for cell size and shared
ancestry. They found the energetic differences smaller than first reported and power per gene contributing little to
the prokaryote-eukaryote divide, while noting this does not fully rule the hypothesis out.`,
    },
    {
      kind: 'text',
      md: `**Where the disagreement lies.** It is not about the data points so much as the normalisation:

| Question | Lane and Martin | Lynch and Marinov |
|---|---|---|
| The right yardstick | Energy per gene (power ÷ number of genes) | Cost of a gene relative to the cell's total lifetime budget |
| Large size | Requires mitochondria to be affordable | Comes with proportionally more ATP in any cell |
| Why genomes grew | Energy allowed more and larger genes, more regulation | Drift in small populations let extra DNA accumulate |
| The role of mitochondria | Necessary condition for complexity | Important event, but not the causal bottleneck |

Lane and Martin replied in 2016 that their argument concerns energy *supply* per gene, which a demand-side cost
budget does not measure, and that a giant bacterium's interior is not complex but inert; Lynch and Marinov answered
that mitochondria do not raise a cell's bioenergetic capacity. The exchange continues. What both sides accept is that every known eukaryote
descends from a cell that had mitochondria, and that no prokaryote has independently become complex.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Agreed: an Asgard-related archaeal host, an alphaproteobacterial endosymbiont, a single origin, and a LECA that
already had mitochondria. Disputed: whether the mitochondrion came first, and whether energy per gene was the barrier
that kept prokaryotes simple. Asgard archaea weakened the "the host was already complex" view, since cultured ones have
no organelles, but they did not settle the energetic question.`,
    },
    {
      kind: 'text',
      md: `**Why only once?** On Lane's view, endosymbiosis is common among eukaryotes that can engulf food but extremely
rare among prokaryotes, which cannot (a single free-living example is known), and the merged cell then had to resolve
intimate conflicts between host and endosymbiont. A single success was enough to found every eukaryote. An alternative reading is that several lineages arose but the LECA lineage
out-competed or absorbed the others. What would sharpen the answer: an Asgard archaeon caught in a stable partnership
with a bacterium; a prokaryote with internal energy membranes that expanded its genome; and energy budgets for many more
species, compared with proper control for shared ancestry. Later levels lean on this event: multicellularity, sex and
ageing all happen in cells that carry mitochondria.`,
    },
  ],
  worked: {
    problem: `Reproduce Lane's scaling argument. A bacterium is scaled up 15,000-fold in volume. By what factor do its linear
size and its membrane area grow? If, as protists show, a real eukaryote has about 5,000 times more energy per gene than a
bacterium, and the giant bacterium must carry one genome copy per bacterial volume so that its energy per gene falls by
the ratio of volume to area, how far behind the eukaryote does it end up?`,
    steps: [
      `Linear factor: $15{,}000^{1/3} = ${fmt(VOLUME_RATIO ** (1 / 3))}$, about 25.`,
      `Area factor: $${fmt(VOLUME_RATIO ** (1 / 3))}^2 = ${fmt(VOLUME_RATIO ** (2 / 3))}$ (Lane rounds to $25^2 = 625$). Respiration can grow by this much at most.`,
      `Genome copies grow with volume (15,000), energy with area (about 625), so energy per gene falls by $15{,}000/625 \\approx 25$.`,
      `Combined gap: $${PER_GENE_ENERGY.toLocaleString('en-US').replace(',', '{,}')} \\times 25 = ${(PER_GENE_ENERGY * 25).toLocaleString('en-US').replace(',', '{,}')}$-fold.`,
    ],
    answer: `About 125,000-fold, roughly five orders of magnitude less energy per gene than a eukaryote of the same size.
This is Lane and Martin's central number. Lynch and Marinov's reply is that comparing energy per gene is the wrong
yardstick: what matters is the cost of a gene relative to the whole cell's budget, which does not show this gap.`,
  },
  problems: [
    {
      id: 'surface-volume',
      make(rng) {
        const factor = rng.pick([1000, 8000, 15000, 27000, 64000])
        const ask = rng.pick(['linear', 'area'] as const)
        const linear = factor ** (1 / 3)
        const answer = ask === 'linear' ? linear : linear * linear
        return {
          kind: 'numeric',
          prompt: `A cell keeps its shape but grows ${factor.toLocaleString('en-US')}-fold in volume. By what factor does its ${ask === 'linear' ? 'diameter' : 'surface area'} grow?`,
          answer,
          unit: '×',
          solution: `Linear factor $= ${factor.toLocaleString('en-US')}^{1/3} = ${fmt(linear)}$.${ask === 'area' ? ` Area grows as its square: ${num(answer)}.` : ''} A cell that makes ATP across its surface gains energy only as the area grows, while its volume (and protein to make) grows as the cube.`,
        }
      },
    },
    {
      id: 'energy-per-gene',
      make(rng) {
        const power = rng.pick([1000, 5000, 10000])
        const genes = rng.pick([2, 5, 10])
        const ratio = power / genes
        return {
          kind: 'numeric',
          prompt: `A protist respires ${power.toLocaleString('en-US')} times faster per cell than a bacterium and has ${genes} times as many genes in its
genome. How many times more energy per gene does it have?`,
          answer: ratio,
          unit: '×',
          solution: `Energy per gene = power ÷ genes: ${power.toLocaleString('en-US')} / ${genes} = ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'growth-cost',
      make(rng) {
        const v = rng.pick([1, 10, 100, 1000, 3000])
        const cost = growthCost(v)
        return {
          kind: 'numeric',
          prompt: `Lynch and Marinov found that building a new cell of volume $V$ (µm³) costs about $C_G = 26.92\\,V^{0.97} \\times 10^9$ ATP, in
bacteria and eukaryotes alike. What is $C_G$ for a cell of ${v.toLocaleString('en-US')} µm³, in units of $10^9$ ATP?`,
          answer: cost,
          unit: '×10⁹ ATP',
          solution: `$26.92 \\times ${v}^{0.97} = 26.92 \\times ${fmt(v ** 0.97)} \\approx$ ${num(cost)} × 10⁹ ATP, i.e. ${num(cost * 1e9)} ATP. Per µm³ that is ${fmt(cost / v)} × 10⁹: nearly constant with size, which is their point.`,
        }
      },
    },
    {
      id: 'gene-loss',
      make(rng) {
        const proteins = rng.pick([100, 200, 400])
        const copies = rng.pick([1000, 2000])
        const endos = rng.pick([50, 100, 200])
        const saving = proteins * copies * LANE_TABLE.aa * LANE_TABLE.atpPerBond * endos
        return {
          kind: 'numeric',
          prompt: `Each of ${endos} endosymbionts stops making ${proteins} kinds of protein, each present at ${copies.toLocaleString('en-US')} copies of
${LANE_TABLE.aa} amino acids, and each peptide bond costs about ${LANE_TABLE.atpPerBond} ATP. How many ATP does the host cell save per life cycle (one round of
making these proteins)?`,
          answer: saving,
          unit: 'ATP',
          solution: `${proteins} × ${copies.toLocaleString('en-US')} × ${LANE_TABLE.aa} × ${LANE_TABLE.atpPerBond} × ${endos} = ${num(saving)} ATP. Lane's version (${LANE_TABLE.proteins} proteins, ${LANE_TABLE.copies.toLocaleString('en-US')} copies, ${LANE_TABLE.endosymbionts} endosymbionts) gives $5 \\times 10^{10}$.`,
        }
      },
    },
    {
      id: 'asgard-doublings',
      make(rng) {
        const days = rng.pick(ASGARD_DOUBLING_DAYS)
        const perYear = 365 / days
        return {
          kind: 'numeric',
          prompt: `*Prometheoarchaeum syntrophicum* doubles about every ${days} days. How many doublings can a culture manage in a year?`,
          answer: perYear,
          unit: 'doublings',
          solution: `365 / ${days} ≈ ${num(perYear)} doublings a year, about $2^{${Math.round(perYear)}}$-fold growth at best. Isolating it took 12 years.`,
        }
      },
    },
    {
      id: 'crux',
      make() {
        return {
          kind: 'choice',
          prompt: 'What is the core of Lynch and Marinov\'s objection to the energy-per-gene argument?',
          options: [
            'The ATP needed to build a cell scales almost linearly with volume across bacteria and eukaryotes, with no jump between them, so relative to its budget a gene is not cheaper because of mitochondria.',
            'Mitochondria make little ATP in most eukaryotes, which rely on glycolysis for nearly all of their energy, so mitochondria cannot explain anything.',
            'Bacteria actually carry more genes than eukaryotes once plasmids are counted, so there is no difference in complexity to explain.',
            'The endosymbiont was an archaeon rather than a bacterium, so a bacterial surface-area limit never applied to the merger at all.',
          ],
          correct: 0,
          solution: 'Lynch and Marinov fitted C_G ≈ 26.9 V^0.97 × 10⁹ ATP across both groups and argued eukaryotes are no more bioenergetically efficient per volume; the dispute is over the yardstick (energy per gene vs cost relative to the total budget).',
        }
      },
    },
    {
      id: 'agreed',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which of these is broadly agreed, rather than contested?',
          options: [
            'All living eukaryotes descend from one ancestor that already had mitochondria, and the host was related to Asgard archaea.',
            'The mitochondrion was acquired before the nucleus and internal membranes had formed in the host.',
            'Energy per gene is the barrier that kept bacteria and archaea from becoming complex.',
            'Cultured Asgard archaea contain small mitochondria-like organelles and a primitive nucleus.',
          ],
          correct: 0,
          solution: 'The single origin, mitochondria in LECA and an Asgard-related host are well supported. The order of events and the energetic explanation are debated, and the cultured Asgard archaeon has no organelles.',
        }
      },
    },
    {
      id: 'argue-both',
      make() {
        return {
          kind: 'explain',
          prompt: 'In a few sentences, state Lane and Martin\'s energy-per-gene argument for why complex cells needed mitochondria, and the main counter-argument.',
          modelAnswer: `Prokaryotes make ATP across their outer membrane, so as a cell grows its energy supply scales with area while its
volume and protein needs scale faster; to power a large membrane it also needs many genome copies, so energy per gene
collapses. Mitochondria moved many small energy-making membranes inside, each with a tiny local genome, and the
endosymbionts lost most of their genes, so a eukaryote gets far more energy per gene (estimated thousands to 10⁵-fold),
which could pay for a large genome and complex regulation. Lynch and Marinov counter that the total ATP cost of building a
cell scales almost linearly with volume in both groups, that eukaryotes are not more efficient per volume, and that
relative to the cell's budget genes are not cheaper; they attribute genome expansion to drift in small populations.`,
          rubric: [
            'Explains the surface-area constraint of respiring across the outer membrane',
            'Explains how internal mitochondria with reduced genomes raise energy per gene',
            'States the counter-argument: continuous scaling of energy cost with cell volume, or drift explaining genome growth',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Lane & Martin (2010), "The energetics of genome complexity", Nature 467:929',
      url: 'https://doi.org/10.1038/nature09486',
      detail: 'Eukaryotes arose once in four billion years; prokaryotic genome size constrained by bioenergetics; mitochondria permitted a ≈ 200,000-fold expansion in the number of genes expressed (abstract).',
    },
    {
      title: 'Lane (2014), "Bioenergetic constraints on the evolution of complex life", Cold Spring Harb. Perspect. Biol. 6:a015982',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3996473',
      detail: 'Endosymbiosis extremely rare in prokaryotes (one free-living example); host-endosymbiont conflicts; CoRR and local mitochondrial transcription; bacteria respire ≈ 3× faster per gram; protists ≈ 5,000× per cell and ≈ 15,000× larger; ≈ 75-80% of microbial ATP on protein synthesis; ≈ 5,000-fold more energy per gene; 25× linear, 625× area, 15,000× volume; 5,000 × 25 = 125,000-fold; Epulopiscium tens of thousands of genome copies, Thiomargarita ≈ 15,000; Table 1: 5% of 4 Mb genome (200 proteins × 2,000 copies × 250 aa × 5 ATP) × 100 endosymbionts ≈ 5 × 10¹⁰ ATP per 24-h cycle; three to five orders of magnitude more energy per gene.',
    },
    {
      title: 'Lane (2020), "How energy flow shapes cell evolution", Current Biology 30:R471',
      url: 'https://doi.org/10.1016/j.cub.2020.03.055',
      detail: 'Cultured Asgard archaea prokaryotic in size and morphology with protrusions; mitochondria internalised bioenergetic membranes and the genes for local control; "thousands of fold more energy availability per gene" (abstract).',
    },
    {
      title: 'Lynch & Marinov (2015), "The bioenergetic costs of a gene", PNAS 112:15690',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4697398',
      detail: 'C_G = 26.92 V^0.97 (10⁹ ATP, V in µm³), r² = 0.96, across bacteria and eukaryotes; costs of a gene relative to lifetime ATP decline with cell volume; drift; "the origin of the mitochondrion was not a prerequisite for genome-size expansion".',
    },
    {
      title: 'Lynch & Marinov (2017), "Membranes, energetics, and evolution across the prokaryote-eukaryote divide", eLife 6:e20437',
      url: 'https://doi.org/10.7554/eLife.20437',
      detail: 'Eukaryotes no more bioenergetically efficient than prokaryotes; no reason to think membrane bioenergetics played a direct causal role (abstract).',
    },
    {
      title: 'Lane & Martin (2016), "Mitochondria, complexity, and evolutionary deficit spending", PNAS 113:E666',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4760804',
      detail: 'Reply to Lynch & Marinov (2015): "We considered energy availability per gene: supply, not demand"; "In giant prokaryotes, the cell interior is not complex, it is inert"; ribosome and polyploidy costs omitted.',
    },
    {
      title: 'Lynch & Marinov (2016), "Reply to Lane and Martin: Mitochondria do not boost the bioenergetic capacity of eukaryotic cells", PNAS 113:E667',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4760791',
      detail: 'Energy per gene as metabolic rate ÷ gene number is "ecologically and evolutionarily meaningless"; eukaryotes gain no net energetic capacity from mitochondria.',
    },
    {
      title: 'Chiyomaru & Takemoto (2020), "Revisiting the hypothesis of an energetic barrier to genome complexity between eukaryotes and prokaryotes", R. Soc. Open Sci. 7:191859',
      url: 'https://doi.org/10.1098/rsos.191859',
      detail: 'Larger dataset controlling for cell size and phylogeny: differences smaller than reported; limited contribution of power per gene or genome; does not entirely discount the hypothesis.',
    },
    {
      title: 'Imachi et al. (2020), "Isolation of an archaeon at the prokaryote-eukaryote interface", Nature 577:519',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7015854',
      detail: 'Prometheoarchaeum syntrophicum MK-D1; 12-year isolation; cocci 300-750 nm (mean 550 nm); doubling ≈ 14-25 days; syntrophic amino-acid degradation with H₂/formate transfer; no organelle-like structures; long branching protrusions; entangle-engulf-endogenize model.',
    },
    {
      title: 'Eme et al. (2023), "Inference and reconstruction of the heimdallarchaeial ancestry of eukaryotes", Nature 618:992',
      url: 'https://doi.org/10.1038/s41586-023-06186-2',
      detail: 'Eukaryotes nested within Asgard archaea, sister to Hodarchaeales.',
    },
    {
      title: 'Spang et al. (2015), "Complex archaea that bridge the gap between prokaryotes and eukaryotes", Nature 521:173',
      url: 'https://doi.org/10.1038/nature14447',
      detail: 'Lokiarchaeota with expanded eukaryotic signature proteins for membrane remodelling.',
    },
    {
      title: 'Martin & Müller (1998), "The hydrogen hypothesis for the first eukaryote", Nature 392:37',
      url: 'https://doi.org/10.1038/32096',
      detail: 'H₂-dependent archaeal host and H₂-producing bacterial symbiont (abstract).',
    },
    {
      title: 'Karnkowska et al. (2016), "A eukaryote without a mitochondrial organelle", Current Biology 26:1274',
      url: 'https://doi.org/10.1016/j.cub.2016.03.053',
      detail: 'Monocercomonoides lacks all hallmark mitochondrial proteins; Fe-S assembly replaced by bacterial SUF system via lateral transfer; loss is secondary.',
    },
    {
      title: 'Wikipedia, "Eukaryogenesis"',
      url: 'https://en.wikipedia.org/wiki/Eukaryogenesis',
      detail: 'LECA around 2 billion years ago; acritarchs Shuiyousphaeridium 1.8 Ga and Tappania 1.63 Ga; crown eukaryote fossils ≈ 1.0 Ga; mitochondria-early (syntrophic) vs phagotrophic models; LECA lineage out-competed or merged with others.',
    },
  ],
}
