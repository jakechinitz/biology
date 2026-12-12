import { num } from '../answers'
import type { Topic } from '../types'

/** Reprogramming efficiencies within the 0.01-0.1% range for the original method (Wikipedia, "Induced pluripotent stem cell"). */
const EFFICIENCIES = [0.0001, 0.0005, 0.001]

/** Binomial coefficient, for counting factor combinations. */
function choose(n: number, k: number): number {
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}

export const cellFate: Topic = {
  id: 'l4-cell-fate',
  level: 4,
  unit: 'fate',
  title: 'Cell fate: the epigenetic landscape',
  summary:
    'Hundreds of cell types share one genome; each is a stable attractor of the gene network, a valley in Waddington\'s landscape. A few transcription factors can push a cell over the ridges: four make skin cells pluripotent, rarely, and a pulse of them may make old cells act younger.',
  prereqs: ['l4-epigenetics', 'l4-bistability'],
  minutes: 20,
  why: `How can one genome make a neuron, a liver cell and a T cell, each stable for decades? This topic puts together
the pieces of this unit: networks of transcription factors with feedback have several stable states, chromatin stores
which one a cell is in, and the right push can move a cell from one to another. It underpins stem cells, regeneration and
some of the most ambitious ideas in ageing research.`,
  body: [
    {
      kind: 'text',
      md: `**How many kinds of cell?** There is no agreed definition of a cell type, so there is no exact count. One survey
listed 411 human cell types, 145 of them neurons; a 2023 census of the body's roughly 36 trillion cells used about 400.
Single-cell sequencing keeps splitting types into subtypes. Either way, a few hundred stable identities arise from one
genome.

The genome is not edited along the way. John Gurdon showed this in frogs: a nucleus from a tadpole's intestinal cell,
put into an egg, could direct the development of a new tadpole (1962). Whatever makes an intestinal cell an intestinal
cell is reversible and lies outside the DNA sequence.`,
    },
    {
      kind: 'text',
      md: `**Waddington's landscape.** The embryologist Conrad Waddington drew development as a ball rolling down a
landscape of branching valleys. Each valley is a fate; the ridges between them keep a cell from drifting into another;
each branch point is a decision. He called the tendency to settle into a valley despite disturbances *canalisation*.

The modern reading is mathematical. A cell's state is a point in a space with one axis per gene. The gene regulatory
network defines how that point moves, and stable cell types are **attractors**: states the system returns to after a
push. Valleys are basins of attraction; ridges are the boundaries between them. This is the bistability of the bistability topic,
in many dimensions.`,
    },
    {
      kind: 'text',
      md: `**Evidence that cell types are attractors.** Huang, Ingber and colleagues (2005) induced precursor cells to become neutrophils (the commonest white blood
cells) with two different treatments. Measured across 2773 genes, the two populations started off in different
directions in expression space and converged to the same final state: the behaviour of an attractor, not of a fixed
pathway.

At a branch point the circuit is often small. In blood progenitors (cells that can still become several kinds of blood cell), GATA1 (driving red-cell fate) and
PU.1 (driving myeloid fate, the white cells that engulf microbes) each activate themselves and repress each other. Huang, Enver and colleagues (2007) modelled this as a toggle
with two attractors and an uncommitted middle state where both are expressed together, as real progenitors do
("multilineage priming"). Commitment happened in two stages: the progenitor state became unstable, then the cell fell
into one of the two valleys.`,
    },
    { kind: 'sim', sim: 'gene-circuit', caption: 'Choose "Toggle switch" and think of the two proteins as GATA1 and PU.1. Each stable state is a cell fate; a strong enough transient push moves the cell into the other valley, where it stays.' },
    {
      kind: 'text',
      md: `**Where the memory lives.** The attractor is held by two layers. The transcription-factor network keeps itself
going by feedback, and chromatin (previous topics) records which enhancers are open. In blood formation, Lara-Astiaso and
colleagues (2014) mapped 48,415 enhancers across 16 stages and found that committing to a lineage involved opening
17,035 lineage-specific enhancers anew. The landscape's ridges are partly made of chromatin.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A cell type is a self-sustaining state of the gene network, reinforced by chromatin. Changing fate means pushing
the state across a ridge, by forcing in the transcription factors that define another valley.`,
    },
    {
      kind: 'text',
      md: `**Pushing cells uphill: reprogramming.** Takahashi and Yamanaka (2006) started from 24 genes known to matter in
embryonic stem cells and found that four, **Oct3/4, Sox2, Klf4 and c-Myc**, were enough to turn mouse fibroblasts (connective-tissue cells, easy to grow from skin) into
induced pluripotent stem (iPS) cells: **pluripotent** cells, able to become any cell type of the body, like the embryonic
stem cells taken from an early embryo. These grew like embryonic stem cells, formed tumours containing tissues of all three
germ layers (the three tissue sheets of the early embryo, from which every organ derives), and contributed to mouse embryos. Human iPS cells followed in 2007. Gurdon and Yamanaka shared the 2012 Nobel
Prize in Physiology or Medicine "for the discovery that mature cells can be reprogrammed to become pluripotent".

It is slow and rare. The original method converted about 0.01-0.1% of cells, over 1-2 weeks for mouse cells and 3-4 weeks
for human ones. Leaving out c-Myc, which raises the cancer risk, still works but at up to 100-fold lower efficiency. In
landscape terms, most cells never make it over the ridge.`,
    },
    {
      kind: 'text',
      md: `**Sideways moves: transdifferentiation.** A cell can also be pushed directly from one valley to a neighbouring one.
Davis, Weintraub and Lassar (1987) found that a single gene, later named MyoD, converted mouse fibroblasts into muscle
precursors. Vierbuchen, Wernig and colleagues (2010) screened 19 candidates and found three, Ascl1, Brn2 and Myt1l, that
turn mouse fibroblasts into neurons that fire action potentials (the nerve cell's electrical impulse) and form synapses
(working connections with other neurons). These factors are "master regulators":
each sits at the top of a network that maintains a fate.`,
    },
    {
      kind: 'text',
      md: `**Reprogramming in the clinic.** In 2026 Japan conditionally approved Amchepry (Sumitomo Pharma, with Kyoto
University), reported as the first iPS cell therapy to reach the market. It is made of nerve cells that produce dopamine,
grown from iPS cells and implanted into the brains of people with Parkinson's disease, in which the brain's own
dopamine-making neurons die. The approval rests on a trial in seven patients, four of whom improved, with further studies
required.`,
    },
    {
      kind: 'text',
      md: `**Partial reprogramming (open questions).** What if the four factors are switched on only briefly, enough to
reset some features of age without erasing identity? Ocampo, Izpisua Belmonte and colleagues (2016) gave mice with a
premature-ageing disease short, repeated pulses of the four factors; hallmarks of ageing improved and the mice lived
longer. Lu, Sinclair and colleagues (2020) expressed three factors (Oct4, Sox2, Klf4, no c-Myc) in the retinal nerve cells of
mice, the cells whose long fibres (axons) carry signals from eye to brain; DNA methylation patterns and gene expression
shifted toward younger ones, damaged axons regrew, and vision recovered in a model of glaucoma (an eye disease that kills
these cells) and in old mice. The effect needed TET1 and TET2, enzymes that remove methyl marks from DNA.

These are striking results in mice. Whether the same holds in humans, what exactly is being restored, and how to avoid
pushing cells too far (tumours made of mixed tissues were a known risk of full reprogramming) are all unsettled. Level 6
returns to this under ageing.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The factor that **sets up** a fate is not always needed to **keep** it. Once the network and chromatin have
settled into a valley, the original push can sometimes be removed. Level 6 tests this directly: Wei Hu, Gabriel Dolsten and
colleagues (2025) destroyed the transcription factor Foxp3 in mature regulatory T cells (immune cells that restrain
immune responses) and found that, at steady state, much of
their identity survived without it.`,
    },
  ],
  worked: {
    problem: `A lab wants 50 iPS colonies from human fibroblasts using the original four-factor method, with an efficiency
of 0.05%. (a) How many fibroblasts must it start with? (b) If it leaves out c-Myc and the efficiency falls 100-fold, how
many then? (c) In a simple landscape model, the time to escape a valley grows as $e^{\\Delta U / q}$ where $\\Delta U$ is
the barrier and $q$ the noise. If a factor cocktail lowers the barrier from $8q$ to $5q$, how much faster is escape?`,
    steps: [
      '(a) Colonies = cells × efficiency, so cells = $50 / 0.0005 = 100{,}000$.',
      '(b) Efficiency $0.0005/100 = 5 \\times 10^{-6}$, so cells = $50 / (5 \\times 10^{-6}) = 10^7$.',
      '(c) The ratio of escape times is $e^{8}/e^{5} = e^{3} \\approx 20$: lowering the barrier by $3q$ speeds escape about 20-fold.',
    ],
    answer: `About 100,000 fibroblasts with c-Myc, ten million without. Because escape depends exponentially on the barrier,
modest changes in the landscape make large changes in efficiency, which is why removing one obstacle can change it a lot.`,
  },
  problems: [
    {
      id: 'colonies',
      make(rng) {
        const cells = rng.pick([1e4, 5e4, 1e5, 1e6])
        const eff = rng.pick(EFFICIENCIES)
        const colonies = cells * eff
        return {
          kind: 'numeric',
          prompt: `Four reprogramming factors are introduced into ${num(cells)} fibroblasts, and the conversion efficiency is ${num(eff * 100)}%.
About how many iPS colonies form?`,
          answer: colonies,
          unit: 'colonies',
          solution: `${num(cells)} × ${num(eff)} = ${num(colonies)} colonies.`,
        }
      },
    },
    {
      id: 'cells-needed',
      make(rng) {
        const target = rng.pick([10, 20, 50])
        const eff = rng.pick(EFFICIENCIES)
        const fold = rng.pick([1, 10, 100])
        const effective = eff / fold
        const cells = target / effective
        return {
          kind: 'numeric',
          prompt: `A reprogramming method has an efficiency of ${num(eff * 100)}%${fold > 1 ? `, but leaving out c-Myc lowers it ${fold}-fold` : ''}. How many starting
cells are needed to expect ${target} colonies${fold > 1 ? ' without c-Myc' : ''}?`,
          answer: cells,
          unit: 'cells',
          solution: `Efficiency used: ${num(effective)}. Cells = ${target} / ${num(effective)} ≈ ${num(cells)}.`,
        }
      },
    },
    {
      id: 'screen-size',
      make(rng) {
        const screen = rng.pick([
          { n: 24, k: 4, what: 'pluripotent cells (Takahashi and Yamanaka started from 24 candidates)' },
          { n: 19, k: 3, what: 'neurons (Vierbuchen and colleagues started from 19 candidates)' },
        ])
        const combos = choose(screen.n, screen.k)
        return {
          kind: 'numeric',
          prompt: `A screen for factors that convert fibroblasts into ${screen.what} must find the right set of ${screen.k} among ${screen.n}. How many
different ${screen.k}-factor combinations would testing them all one by one require?`,
          answer: combos,
          unit: 'combinations',
          solution: `$\\binom{${screen.n}}{${screen.k}}$ = ${combos.toLocaleString('en-US')}. Starting from all ${screen.n} and removing one factor at a time takes only ${screen.n} experiments to see which ones are needed.`,
        }
      },
    },
    {
      id: 'barrier',
      make(rng) {
        const high = rng.pick([6, 8, 10])
        const drop = rng.pick([1, 2, 3, 4])
        const ratio = Math.exp(drop)
        return {
          kind: 'numeric',
          prompt: `In a landscape model, the mean time for a cell to escape its valley is proportional to $e^{\\Delta U / q}$, with barrier
$\\Delta U$ and noise strength $q$. A treatment lowers the barrier from ${high}q to ${high - drop}q. By what factor does the mean escape
time fall?`,
          answer: ratio,
          unit: '×',
          solution: `Ratio $= e^{${high}}/e^{${high - drop}} = e^{${drop}} \\approx$ ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'gurdon',
      make() {
        return {
          kind: 'choice',
          prompt: 'A nucleus from a tadpole intestinal cell, put into a frog egg, directed the development of a new tadpole. What does this show?',
          options: [
            'A specialised cell keeps a complete, usable genome; its identity is set by reversible regulation, not by losing DNA.',
            'Intestinal cells are really stem cells that never specialised.',
            'The egg cytoplasm replaces the intestinal genome with a fresh copy.',
            'Specialised cells have extra genes that eggs can switch off.',
          ],
          correct: 0,
          solution: 'If the nucleus can still make a whole animal, the DNA needed for every cell type is still there. Fate is a regulatory state, which can be reset.',
        }
      },
    },
    {
      id: 'attractor',
      make() {
        return {
          kind: 'choice',
          prompt: 'Precursor cells were driven to become neutrophils by two different treatments. Their gene expression started changing in different directions but ended in the same state. Why does that support the attractor picture?',
          options: [
            'An attractor is reached from many starting directions; a single fixed programme would trace one path.',
            'It shows that both chemicals act on the same receptor.',
            'It proves the cells had already committed before treatment.',
            'It shows that gene expression is random and averages out over a population.',
          ],
          correct: 0,
          solution: 'Convergence from different directions to one stable state is what defines an attractor of a dynamical system (Huang and colleagues 2005, 2773 genes).',
        }
      },
    },
    {
      id: 'master-regulator',
      make() {
        return {
          kind: 'choice',
          prompt: 'Expressing MyoD alone in fibroblasts turns them into muscle precursors. What is the best interpretation?',
          options: [
            'MyoD activates a self-sustaining muscle network, pushing the cell into the muscle attractor.',
            'MyoD is a structural muscle protein, and making enough of it is all a muscle cell needs.',
            'MyoD mutates the fibroblast genome into a muscle genome.',
            'MyoD kills fibroblasts, and the muscle cells were contaminants that grew instead.',
          ],
          correct: 0,
          solution: 'A master regulator sits at the top of a network with feedback. Switching it on moves the cell across a ridge into a valley the network then maintains.',
        }
      },
    },
    {
      id: 'partial-status',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which statement about partial reprogramming is best supported, as of 2026?',
          options: [
            'Brief expression of reprogramming factors improved some age-related features and restored vision in mouse models; whether it is safe and works in humans is unknown.',
            'Partial reprogramming has been shown to extend human lifespan in clinical trials.',
            'Partial reprogramming erases cell identity and turns old tissue into embryonic stem cells.',
            'Partial reprogramming has no measurable effect in mice and has been abandoned.',
          ],
          correct: 0,
          solution: 'Ocampo 2016 and Lu 2020 show effects in mice; human use, safety (tumour risk) and the mechanism remain open.',
        }
      },
    },
    {
      id: 'why-rare',
      make() {
        return {
          kind: 'explain',
          prompt: 'Using the landscape picture, explain in two or three sentences why reprogramming fibroblasts to pluripotency is slow and inefficient.',
          modelAnswer: `A fibroblast sits in a deep valley held by its own transcription-factor network and by chromatin that keeps the
fibroblast enhancers open and the pluripotency genes closed. The four factors push the cell uphill, but crossing the ridge
requires many chromatin changes that happen by chance and slowly, so most cells stay in or fall back into the fibroblast
valley. Only the rare cell that crosses reaches the pluripotent valley, where its own network then holds it.`,
          rubric: [
            'Describes the fibroblast state as a stable attractor (valley) maintained by network and chromatin',
            'Explains that the factors must overcome a barrier, which is crossed rarely or stochastically',
            'Notes that once across, the new state is self-maintaining',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "List of distinct cell types in the adult human body"',
      url: 'https://en.wikipedia.org/wiki/List_of_distinct_cell_types_in_the_adult_human_body',
      detail: 'No agreed definition of cell type; Vickaryous & Hall (2006) 411 types including 145 neuron types; Hatton et al. (2023) about 400 types.',
    },
    {
      title: 'Hatton et al. (2023), "The human cell count and size distribution", PNAS 120',
      url: 'https://doi.org/10.1073/pnas.2303077120',
      detail: '≈ 36 trillion cells in a reference 70 kg male.',
    },
    {
      title: 'Wikipedia, "John Gurdon"',
      url: 'https://en.wikipedia.org/wiki/John_Gurdon',
      detail: '1962 paper "The developmental capacity of nuclei taken from intestinal epithelium cells of feeding tadpoles" (Xenopus nuclear transfer).',
    },
    {
      title: 'NobelPrize.org, The Nobel Prize in Physiology or Medicine 2012',
      url: 'https://www.nobelprize.org/prizes/medicine/2012/summary/',
      detail: 'Gurdon and Yamanaka, "for the discovery that mature cells can be reprogrammed to become pluripotent".',
    },
    {
      title: 'Wikipedia, "Epigenetic landscape"',
      url: 'https://en.wikipedia.org/wiki/Epigenetic_landscape',
      detail: 'Waddington\'s metaphor, canalisation, marble rolling to lowest local elevation; formalised as attractors of cell-fate dynamics.',
    },
    {
      title: 'Huang, Eichler, Bar-Yam & Ingber (2005), "Cell fates as high-dimensional attractor states of a complex gene regulatory network", Physical Review Letters 94',
      url: 'https://doi.org/10.1103/PhysRevLett.94.128701',
      detail: 'Neutrophil differentiation trajectories converge from different directions in a 2773-dimensional expression space.',
    },
    {
      title: 'Huang, Guo, May & Enver (2007), "Bifurcation dynamics in lineage-commitment in bipotent progenitor cells", Developmental Biology 305',
      url: 'https://doi.org/10.1016/j.ydbio.2007.02.036',
      detail: 'GATA1-PU.1 auto-stimulation and cross-inhibition: two attractors plus a metastable co-expressing progenitor state (multilineage priming); two-stage commitment.',
    },
    {
      title: 'Lara-Astiaso et al. (2014), "Chromatin state dynamics during blood formation", Science 345',
      url: 'https://doi.org/10.1126/science.1256271',
      detail: '16 haematopoietic stages; 48,415 enhancers; lineage commitment involves de novo establishment of 17,035 lineage-specific enhancers.',
    },
    {
      title: 'Takahashi & Yamanaka (2006), "Induction of pluripotent stem cells from mouse embryonic and adult fibroblast cultures by defined factors", Cell 126',
      url: 'https://doi.org/10.1016/j.cell.2006.07.024',
      detail: 'Oct3/4, Sox2, c-Myc, Klf4; Nanog dispensable; teratomas with all three germ layers; contribution to mouse embryos.',
    },
    {
      title: 'Wikipedia, "Induced pluripotent stem cell"',
      url: 'https://en.wikipedia.org/wiki/Induced_pluripotent_stem_cell',
      detail: 'Started from 24 ESC genes; efficiency ≈ 0.01-0.1%; 1-2 weeks mouse, 3-4 weeks human; human iPSCs November 2007 (two groups); without c-Myc efficiency drops up to 100-fold; c-Myc teratoma risk.',
    },
    {
      title: 'Davis, Weintraub & Lassar (1987), "Expression of a single transfected cDNA converts fibroblasts to myoblasts", Cell 51',
      url: 'https://doi.org/10.1016/0092-8674(87)90585-x',
      detail: 'One cDNA (MyoD) converts C3H10T1/2 fibroblasts to stable myoblasts.',
    },
    {
      title: 'Vierbuchen et al. (2010), "Direct conversion of fibroblasts to functional neurons by defined factors", Nature 463',
      url: 'https://doi.org/10.1038/nature08797',
      detail: '19 candidates; Ascl1, Brn2 (Pou3f2), Myt1l convert mouse fibroblasts into functional neurons with action potentials and synapses.',
    },
    {
      title: 'Parkinson\'s NSW, "Japan approves first stem-cell therapy for Parkinson\'s disease" (14 April 2026)',
      url: 'https://www.parkinsonsnsw.org.au/japan-approves-first-stem-cell-therapy-for-parkinsons-disease/',
      detail: 'Amchepry (Sumitomo Pharma, with Kyoto University), iPS-derived dopamine-producing cells; conditional, time-limited approval; trial of seven patients aged 50-69, four improved; "the first commercially available iPS cell therapy".',
    },
    {
      title: 'Ocampo et al. (2016), "In vivo amelioration of age-associated hallmarks by partial reprogramming", Cell 167',
      url: 'https://doi.org/10.1016/j.cell.2016.11.052',
      detail: 'Short-term cyclic OSKM expression ameliorates ageing hallmarks and prolongs lifespan in progeroid mice.',
    },
    {
      title: 'Lu et al. (2020), "Reprogramming to recover youthful epigenetic information and restore vision", Nature 588',
      url: 'https://doi.org/10.1038/s41586-020-2975-4',
      detail: 'OSK in mouse retinal ganglion cells restores youthful DNA methylation and transcriptomes, axon regeneration, vision in glaucoma model and aged mice; requires TET1 and TET2.',
    },
    {
      title: 'Hu, Dolsten et al. (2025), "Temporal and context-dependent requirements for the transcription factor Foxp3 expression in regulatory T cells", Nature Immunology',
      url: 'https://pritykinlab.github.io/publication/2025-treg-foxp3-degrade',
      detail: 'Authors Wei Hu (first), Gabriel Dolsten (second), ..., Pritykin, Rudensky (last). Foxp3 indispensable for establishing the Treg programs of newly generated Tregs; its loss in mature Tregs gave minimal functional and transcriptional changes at steady state (discussed in Level 6).',
    },
    { title: 'Waddington, C. H. (1957), The Strategy of the Genes', detail: 'The epigenetic landscape drawings (general reference).' },
  ],
}
