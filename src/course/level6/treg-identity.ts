import { num } from '../answers'
import type { Topic } from '../types'

/** Half-life implied by a fractional loss `frac` of protein in `hours`, for first-order decay. */
function halfLifeFromLoss(frac: number, hours: number): number {
  return (hours * Math.LN2) / -Math.log(1 - frac)
}

export const tregIdentity: Topic = {
  id: 'l6-treg-identity',
  level: 6,
  unit: 'breakdown',
  title: 'Making a cell type versus keeping it: Foxp3 and regulatory T cells',
  summary:
    'Foxp3 defines the immune system\'s brake cells, and losing the gene is fatal. Destroying the protein on command in adult mice changed almost nothing at rest, broke newly made cells completely, and shrank tumours: establishing an identity and maintaining it are different jobs.',
  prereqs: ['l6-immune', 'l4-cell-fate', 'l4-protein-degradation'],
  minutes: 25,
  why: `Think of the difference between starting a swing and keeping it moving. A protein helps an immune cell
develop the ability to restrain its neighbours. Must the protein stay present for the cell to keep doing that job?`,
  body: [
    {
      kind: 'text',
      md: `**The brake cells.** The previous topic left a gap. Screening in the thymus throws away most self-reactive
T cells, but not all, and nothing in it explains how a body tolerates food, pollen or its own gut bacteria. The gap is
filled by **regulatory T cells** (Tregs). T cells come in classes named after surface proteins they carry: **CD4**
cells direct and help other immune cells, **CD8** cells kill infected cells directly. Tregs are CD4 cells whose job
is not to attack anything but to damp down other immune cells: they soak up interleukin-2, a growth factor that
effector T cells need in order to divide, they carry the surface protein CTLA-4 which removes the second "go" signal
other T cells require before they activate, and they secrete suppressive molecules.

They are a small, permanent fraction of the population: about 5-10% of mature CD4 T cells in mice and humans. Inside
tumours they are enriched to 20-30% of the CD4 cells present, which is one reason tumours are hard for the immune
system to clear.`,
    },
    {
      kind: 'text',
      md: `**One factor defines them.** A Treg is defined by expressing **Foxp3**, a transcription factor of the
forkhead family (a DNA-binding shape; the gene sits on the X chromosome, about 20 kb with 11 coding exons). Foxp3 is
the textbook example of a **lineage-specifying** factor: switch it on in an ordinary CD4 T cell and the cell acquires
suppressive behaviour.

Losing it is catastrophic. The *scurfy* mouse carries a frameshift that removes the forkhead domain; hemizygous males
die 16 to 25 days after birth of multi-organ autoimmunity. In humans the same gene broken gives **IPEX**
(immunodysregulation, polyendocrinopathy, enteropathy, X-linked): severe autoimmunity beginning in the first months of
life, with watery diarrhoea, eczema and endocrine disease, most often insulin-dependent diabetes. Untreated it is often
fatal by the age of two or three; with immune suppression and bone-marrow transplantation, about 65% of boys with a
confirmed *FOXP3* mutation are alive at ten years.

So Foxp3 is necessary. Necessary for **what**, though? A mouse without the gene never had a proper Treg in the first
place. The fatal disease could mean the protein is needed every day of the cell's life, or only during the week it was
made. A knockout cannot tell the two apart.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Deleting a gene tests whether a factor is needed **somewhere in the history** of a cell. To ask whether it
is needed **now**, you need to remove the protein that already exists, in an animal that is already healthy. That is
what the degron tools of Level 4 are for.`,
    },
    {
      kind: 'check',
      prompt: `An immune cell never acquires its usual identity when a protein is absent from the start. What question
about that protein is still unanswered?`,
      explanation: `The protein could be needed to establish the identity, to maintain it, or both. To distinguish these
possibilities you need evidence from cells that had already acquired their identity before losing the
protein.`,
    },
    {
      kind: 'text',
      md: `**An off switch for one protein in a living mouse.** Wei Hu, Gabriel Dolsten and colleagues built one, in work
supervised jointly by Hu (Yale), Yuri Pritykin (Princeton) and Alexander Rudensky (Memorial Sloan Kettering)
(*Nature Immunology*, October 2025). The design is exactly the auxin-inducible degron of the protein-degradation topic,
moved into a mouse:

- The Foxp3 protein carries a small **AID** tag at its front end, joined by a seven-amino-acid linker. On its own the
  tag does nothing.
- The mouse also expresses **TIR1(F74G)**, an engineered version of a plant E3 ubiquitin ligase adaptor, from a
  standard genomic site (*Rosa26*). The mutant was needed because the original plant protein worked poorly in mice.
- A daily injection of **5-ph-IAA**, a synthetic relative of the plant hormone auxin, glues the two together. The
  ligase ubiquitinates Foxp3, the proteasome destroys it.

The kinetics are what make the experiment possible: near-complete loss of Foxp3 protein **within 6 hours**, held for
at least 24 hours by daily dosing. The cell is still a Treg by every other measure; it simply has no Foxp3 protein in
it since this morning.

Gabriel Dolsten, a PhD student in the Pritykin lab, is one of the paper's four joint first authors; the lab describes
him as having performed all of the computational data analysis for the study, and the paper lists him among the three
authors who carried out the computational analyses.`,
    },
    {
      kind: 'text',
      md: `**Result 1: mature cells barely notice.** Adult mice were kept without Foxp3 protein for up to four weeks.
They developed no clinical autoimmunity and no liver damage, only mild immune activation, and their Tregs still
suppressed, in culture and in animals, if not quite as completely. **Single-cell RNA
sequencing**, which counts the messenger RNA of every gene in each cell one cell at a time, sorted the cells into 18
groups, and the groups were present in much the same proportions with and without the protein. Sequencing the RNA of a
whole population at once found about 32 genes up and 38 genes down, of order 70 genes in total, against the
hundreds that differ in a cell that never had Foxp3 at all.

For contrast, consider **killing** Tregs outright. Mouse cells have no receptor for diphtheria toxin, so engineering
that receptor onto Treg cells turns the toxin into a switch that destroys only them. Mice treated that way die within
two to three weeks. Removing the cells is lethal; removing the protein that defines them, at steady state, is close
to silent.`,
    },
    {
      kind: 'text',
      md: `**Result 2: new cells need it completely.** The same treatment given to newborn mice, daily from day 1 for
two weeks, produced severe autoimmunity resembling a Foxp3-deficient animal, with loss of suppression and hundreds of
genes changed. Among adult populations, the cells most affected were the ones in the thymus, newly made: their
profile looked like the newborns'.

The complementary experiment runs the other way. Switching Foxp3 **on** in cells that carry the other features of a
would-be Treg but lack the protein (the paper calls them "wannabe" Tregs) took about two weeks to build a mature Treg
pattern of gene expression, with sampling at days 3, 7, 14 and 28. Setting up the state is slow and needs the factor
throughout; holding the finished state does not.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Four weeks** without Foxp3 protein in adult mice: no disease, ~70 genes changed.
**Two weeks** without it from birth: autoimmunity like a knockout, hundreds of genes changed.
**Two weeks** is also how long switching the factor on takes to build the programme.`,
    },
    {
      kind: 'text',
      md: `**Result 3: context decides.** "Not needed" held only while nothing was happening.

- **Severe inflammation.** Foxp3-degraded and control Tregs were mixed and transferred into mice whose own Tregs had
  been destroyed, which triggers violent whole-body inflammation. The degraded cells were strongly outcompeted. In
  mice with milder inflammation they were outcompeted only slightly.
- **Division.** Cells that were proliferating were more sensitive than resting ones, consistent with the idea that
  copying a cell state through division is where the enforcement is needed.
- **Tumours.** Mice carrying B16-OVA melanoma, a transplantable mouse skin-cancer line, were given the drug daily
  from day 5. Control tumours grew; in treated mice tumour growth stopped and the tumours shrank. The killing cells
  inside the tumour, CD8 T cells and natural killer cells (an innate cell type that kills damaged cells without
  needing a built receptor), made more interferon-γ, the signalling protein that marks an active attack. The mice
  lost no weight and showed no tissue inflammation. Tumour Tregs drifted away from their identity, towards a
  Gata3-high, helper-like state.`,
    },
    {
      kind: 'text',
      md: `**An independent check.** A separate group reached a similar shape of answer in the same year. Jäger and
colleagues, in Joris van der Veeken's lab (*Science Immunology*, June 2025), tagged Foxp3 with the related AID2
degron and reported 90-95% loss of the protein 10 hours after a dose, recovering over about 48 hours. Tregs in spleen
and tissues survived at least 10 days without Foxp3 and still suppressed, though they carried less CD25 (the
interleukin-2 receptor subunit through which Tregs soak up that growth factor). But Tregs responding to
toxin-induced autoimmunity, to a virus infection, or to a tumour were lost, with the loss concentrated in one
activated subset. In the MC38 colon-cancer model, degrading Foxp3 slowed tumour growth about as much as destroying
Tregs altogether, without the enlarged spleen and systemic T cell expansion that destroying them causes.

Two labs, two degron systems, two sets of models: mature Tregs at rest tolerate the loss, activated and
tumour-infiltrating Tregs do not.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**The general lesson.** The factor that **establishes** a cell identity is not always the factor that
**maintains** it. Once the network and the chromatin have settled into the valley, the push can be removed and the
cell stays put. The memory is held elsewhere: in a control region of the *Foxp3* gene itself that is stripped of its
methyl marks only in Treg cells (the Treg-specific demethylated region), in other enhancers left open, and in
feedback among the remaining transcription factors. This is the Waddington landscape of Level 4, measured in a live
animal.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Three things this does **not** show. It is not "Foxp3 does nothing in adult Tregs": ~70 genes changed, and
every stress tested brought the requirement back. It is not "identity is permanent": the valley is shallower when the
cell divides fast or the landscape is tilted by inflammation. And it is mouse work, with a tagged protein and a
residual trace of it; the authors cross-checked with a clean genetic deletion and got the same answer.`,
    },
    {
      kind: 'text',
      md: `**Why anyone outside immunology should care.** First, as a method: an inducible degron turns a question
about *importance* into a question about *timing*, and the same trick applies to any protein you can tag. Second, as
a therapeutic idea: if tumour Tregs depend on Foxp3 and resting Tregs in your gut do not, a drug that lowered Foxp3
briefly might lift the brakes inside a tumour without starting an autoimmune disease. As of 2026 that is a result in
mice, not a therapy; Level 8 returns to cancer immunotherapy.`,
    },
  ],
  worked: {
    problem: `(a) In the *Science Immunology* study, 95% of Foxp3 protein was gone 10 hours after one dose. Treating
destruction as first-order decay with no new synthesis, what half-life does that imply? (b) The *Nature Immunology*
system reports near-complete loss within 6 hours; if "near-complete" means 99% gone, what half-life is that?
(c) Suppose instead you delete the gene, and Foxp3 protein has its ordinary half-life of order 10 hours in a cell
dividing once a day. Roughly how long before 95% of it is gone, and why does that make the gene route useless here?`,
    steps: [
      '(a) $0.05 = e^{-\\lambda t}$ with $t = 10$ h gives $\\lambda = \\ln(20)/10 = 0.300$ per h, so $t_{1/2} = \\ln 2/\\lambda \\approx 2.3$ h.',
      '(b) $0.01 = e^{-\\lambda t}$ with $t = 6$ h gives $\\lambda = \\ln(100)/6 = 0.768$ per h, so $t_{1/2} \\approx 0.90$ h.',
      '(c) Degradation and dilution add, as in the protein-degradation topic: $1/t_{1/2} = 1/10 + 1/24$ per hour, so the effective $t_{1/2} \\approx 7$ h. Falling to 5% needs $\\log_2(20) \\approx 4.3$ half-lives, about 30 hours.',
    ],
    answer: `About 2.3 hours and about 0.9 hours with the degron, against roughly 30 hours by deleting the gene. That
difference is the whole experiment. A Treg deprived of Foxp3 over a day and a half has time to change state, divide,
and be selected against, so you could not tell a direct requirement from a slow consequence. Removing the protein
within hours separates the two, which is why the degron tools of Level 4 are worth the trouble of building a mouse
for.`,
  },
  problems: [
    {
      id: 'degron-half-life',
      make(rng) {
        const frac = rng.pick([0.9, 0.95, 0.99])
        const hours = rng.pick([6, 8, 10, 12])
        const half = halfLifeFromLoss(frac, hours)
        return {
          kind: 'numeric',
          prompt: `A degron tag plus drug removes ${frac * 100}% of a protein in ${hours} hours. Treating this as
first-order decay with no new synthesis, what is the protein's half-life while the drug is acting, in hours?`,
          answer: half,
          unit: 'h',
          solution: `$${fmt3(1 - frac)} = e^{-\\lambda t}$ gives $\\lambda = \\ln(${fmt3(1 / (1 - frac))})/${hours} =$
${num(-Math.log(1 - frac) / hours)} per h, so $t_{1/2} = \\ln 2/\\lambda \\approx$ ${num(half)} h.`,
          hint: 'Find the decay rate first, then convert it to a half-life.',
        }
      },
    },
    {
      id: 'genes-changed',
      make(rng) {
        const up = rng.pick([32, 38, 45])
        const down = rng.pick([38, 52, 60])
        const expressed = rng.pick([8000, 10000, 12000])
        const pct = ((up + down) / expressed) * 100
        return {
          kind: 'numeric',
          prompt: `After a week without Foxp3 protein, a mature Treg changes the expression of ${up} genes upward and
${down} downward, out of ${expressed.toLocaleString('en-US')} genes the cell expresses. What percentage of its
expressed genes changed?`,
          answer: pct,
          unit: '%',
          solution: `$(${up} + ${down})/${expressed} \\times 100 =$ ${num(pct)}%. A cell that never had Foxp3 differs
in hundreds of genes, so this is a small residual requirement, not none.`,
        }
      },
    },
    {
      id: 'treg-enrichment',
      make(rng) {
        const blood = rng.pick([5, 6, 8, 10])
        const tumour = rng.pick([20, 25, 30])
        const fold = tumour / blood
        return {
          kind: 'numeric',
          prompt: `Regulatory T cells are ${blood}% of the CD4 T cells in blood and ${tumour}% of the CD4 T cells
inside a tumour. By what factor are they enriched in the tumour?`,
          answer: fold,
          unit: '×',
          solution: `${tumour}/${blood} = ${num(fold)}. Enrichment of the brake cells is one way a tumour holds off
the immune response, and it is why a drug that weakens tumour Tregs preferentially is attractive.`,
        }
      },
    },
    {
      id: 'establish-time',
      make(rng) {
        const days = rng.pick([14, 18, 21])
        const divisionDays = rng.pick([1, 2, 3])
        const divisions = days / divisionDays
        const cadence = divisionDays === 1 ? 'once a day' : `once every ${divisionDays} days`
        return {
          kind: 'numeric',
          prompt: `Building the mature Treg programme after Foxp3 is switched on takes about ${days} days. If the cell
divides ${cadence} during that time, how many divisions does the programme take to establish?`,
          answer: divisions,
          unit: 'divisions',
          solution: `${days}/${divisionDays} = ${num(divisions)} divisions. Chromatin states are copied, imperfectly,
at every division, which is one reason establishing an identity takes many cell cycles rather than hours.`,
        }
      },
    },
    {
      id: 'why-degron',
      make() {
        return {
          kind: 'choice',
          prompt: 'What does destroying the Foxp3 protein in an adult mouse tell you that deleting the Foxp3 gene in an embryo cannot?',
          options: [
            'Whether the protein is needed to maintain a cell identity that has already been built, as opposed to needed to build it.',
            'Whether Foxp3 binds DNA directly.',
            'Whether regulatory T cells exist in healthy mice.',
            'Whether Foxp3 mutations cause autoimmune disease in humans.',
          ],
          correct: 0,
          solution:
            'A gene deletion removes the factor from the start, so the animal never has a normal mature cell. Removing the protein on command separates establishment from maintenance in time.',
        }
      },
    },
    {
      id: 'interpretation',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which conclusion do the two 2025 degradation studies support?',
          options: [
            'Mature Treg cells at steady state keep most of their programme and function without Foxp3 protein, but the requirement returns during proliferation, severe inflammation and inside tumours.',
            'Foxp3 is unnecessary in adult mice, so IPEX and scurfy must be caused by something else.',
            'Foxp3 is required continuously in every Treg, and the degradation experiments failed to remove enough protein.',
            'Treg identity is held entirely by Foxp3 and is lost within hours of losing it.',
          ],
          correct: 0,
          solution:
            'Both labs found mature cells resilient at rest and dependent under stress. The knockout phenotypes are explained by the establishment requirement in newly made cells, which degradation in newborns reproduced.',
        }
      },
    },
    {
      id: 'experiment-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the logic of the Foxp3 degradation experiment in order.',
          items: [
            'Fuse a degron tag to Foxp3 and express an engineered plant ligase adaptor in the same mouse, checking the mice are healthy and their Tregs normal',
            'Give the drug and confirm by protein measurement that Foxp3 is nearly gone within hours',
            'Treat healthy adults for weeks and ask what changes in disease, suppression and gene expression',
            'Treat newborns, whose Tregs are still being made, and compare the outcome with adults',
            'Add a stress (transfer into an inflamed host, or a growing tumour) and ask whether the requirement returns',
          ],
          solution:
            'Each step rules out an alternative reading of the next: that the tag itself is harmful, that the protein was not really removed, that nothing was happening at rest, and that the result is the same at all ages and in all contexts.',
        }
      },
    },
    {
      id: 'establish-vs-maintain',
      make() {
        return {
          kind: 'explain',
          prompt:
            'In three or four sentences, use the landscape picture from Level 4 to explain how Foxp3 can be indispensable for making a regulatory T cell and almost dispensable for keeping one, and say what holds the identity in its absence.',
          modelAnswer: `Foxp3 is the push that moves a CD4 T cell across the ridge into the regulatory valley: while the
state is being built, the factor has to be there, and the experiments show the building takes about two weeks. Once
the cell is in the valley, the valley itself holds it: lineage-specific regulatory DNA has been demethylated, the
enhancers the programme needs are open, and the other transcription factors reinforce each other, so expression
survives the loss of the original push with only a small residue of genes changing. The valley is not infinitely
deep, though. Fast division and severe inflammation tilt the landscape and raise the error rate of copying the
chromatin state, and then the maintaining factor is needed again, which is why degraded Tregs are outcompeted in
inflamed animals and lose their identity inside tumours.`,
          rubric: [
            'Describes Foxp3 as the factor that drives the cell across the barrier into the Treg attractor',
            'Says the established state is held by chromatin (demethylated lineage-specific DNA, open enhancers) and network feedback',
            'Notes that the residual requirement is small but real at steady state',
            'Explains that division or inflammation restores the dependence on Foxp3',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Pritykin lab news, "Treg Foxp3 degradation paper is published in Nature Immunology!" (8 October 2025)',
      url: 'https://pritykinlab.github.io/post/2025-10-08-treg-foxp3-degrade',
      detail: '"Congratulations to all authors, including our own Gabe Dolsten who performed all computational data analysis for this study!"; names the collaborating labs as Alexander Rudensky (Memorial Sloan Kettering) and Wei Hu (Yale School of Medicine).',
    },
    {
      title:
        'Hu, Dolsten, Wang, Beroshvili et al. (2025), "Temporal and context-dependent requirements for the transcription factor Foxp3 expression in regulatory T cells", Nature Immunology 26:2059-2073',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12571910/',
      detail:
        'Published 8 October 2025 (preprint bioRxiv, May 2025). AID degron fused to the Foxp3 N-terminus via a 7-amino-acid linker, with TIR1(F74G) from Rosa26 and daily 5-ph-IAA: near-complete degradation of Foxp3 protein within 6 h, held ≥24 h; cross-checked with a tamoxifen-inducible Foxp3 deletion. Four weeks of degradation in adults: no clinical autoimmunity, suppression retained, 18 scRNA-seq clusters similarly represented, 32 genes up and 38 down in bulk RNA-seq (far fewer than Foxp3-GFPKO). Degradation in neonates from day 1 for two weeks: severe autoimmunity resembling Foxp3-deficient mice, hundreds of DEGs; thymic Tregs most affected among adult populations; inducing Foxp3 built a mature transcriptome over ~2 weeks (sampling days 3, 7, 14, 28). Co-transfer into Treg-depleted (Foxp3-DTR + diphtheria toxin) hosts: degraded cells strongly outcompeted; mild in T cell-deficient hosts. B16-OVA melanoma, dosing from day 5: growth arrest and tumour shrinkage, more IFN-γ from CD8 and NK cells, no weight loss or tissue inflammation; tumour Tregs shifted to a Gata3-high TH2-like state. Treg ablation by diphtheria toxin kills mice in 2-3 weeks. Authors contributed equally: Wei Hu, Gabriel A. Dolsten, Eric Y. Wang, Giorgi Beroshvili; jointly supervised by Wei Hu, Yuri Pritykin and Alexander Y. Rudensky; author contributions state that Y.P., G.A.D. and E.Y.W. did the computational analyses.',
    },
    {
      title: 'Pritykin lab (Princeton), publication page for the Foxp3 degradation study',
      url: 'https://pritykinlab.github.io/publication/2025-treg-foxp3-degrade',
      detail: 'Lists Gabriel Dolsten as a PhD student in the lab and the paper as Nature Immunology, October 2025; abstract describes "a chemogenetic system of inducible Foxp3 protein degradation in vivo".',
    },
    {
      title:
        'Jäger et al. (2025), "Inducible protein degradation reveals inflammation-dependent function of the Treg cell lineage-defining transcription factor Foxp3", Science Immunology 10:eadr7057',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7617780/',
      detail:
        'Published 6 June 2025 (van der Veeken lab). AID2 degron with Tir1-F74G and 5-Ph-IAA: 90-95% of Foxp3 degraded 10 h after a dose, recovery to pre-treatment levels in about 48 h. Splenic and non-lymphoid Tregs persisted ≥10 days without Foxp3 and still suppressed T cell expansion, with reduced CD25; mild activation of conventional T cells, far less than Treg ablation. Tregs responding to diphtheria-toxin-induced autoimmunity, LCMV infection or tumours were lost, concentrated in the T-bet+CXCR3+ subset (~70% of Tregs in the autoimmunity model). MC38 tumour growth inhibited comparably to Treg ablation, without splenomegaly or systemic T cell expansion.',
    },
    {
      title: 'Ludwig Cancer Research, "Foxp3-less Tregs resist identity crisis" (Ludwig Link, April 2026)',
      url: 'https://www.ludwigcancerresearch.org/ludwig-link/april-2026/foxp3-less-tregs-resist-identity-crisis/',
      detail:
        'Plain-language account of the Nature Immunology paper (8 October 2025): Foxp3 needed to establish identity and function of young Tregs; steady-state loss in mature Tregs left suppression intact with minimal expression changes; requirement returns in intense inflammation; in mouse tumour models, loss destabilised intratumoral Tregs and shrank tumours without adverse effects.',
    },
    {
      title: 'Wikipedia, "Regulatory T cell"',
      url: 'https://en.wikipedia.org/wiki/Regulatory_T_cell',
      detail:
        'Tregs ≈5-10% of mature CD4 T cells in mice and humans; 20-30% of the CD4 population in tumour microenvironments; defined by CD4, FOXP3, CD25; suppression by avid IL-2 uptake and by CTLA-4 blocking CD28 co-stimulation; thymic versus peripherally induced Tregs; demethylated TSDR region unique to Tregs; adult Treg levels reached about three weeks after birth; high tumour Treg numbers predict worse prognosis in several cancers.',
    },
    {
      title: 'Wikipedia, "FOXP3"',
      url: 'https://en.wikipedia.org/wiki/FOXP3',
      detail:
        'Forkhead/winged-helix family; human gene at Xp11.23, about 20 kb, 11 coding exons; scurfy mouse frameshift removes the forkhead domain, hemizygous males die 16-25 days after birth with CD4 T cell overproliferation and multi-organ infiltration; IPEX (immunodysregulation, polyendocrinopathy, enteropathy, X-linked) from FOXP3 mutations, many in the forkhead DNA-binding domain; described as the master regulator of the Treg lineage; can convert naive T cells into suppressive Treg-like cells.',
    },
    {
      title: 'Wikipedia, "IPEX syndrome"',
      url: 'https://en.wikipedia.org/wiki/IPEX_syndrome',
      detail:
        'Onset usually in infancy, first symptoms sometimes in the first days of life; classical triad of intractable diarrhoea, type 1 diabetes and eczema; often fatal by age 2 or 3 if untreated; 10- and 30-year survival with a confirmed FOXP3 mutation 65% and 52%.',
    },
    {
      title: 'Nishimura et al. (2009), "An auxin-based degron system for the rapid depletion of proteins in nonplant cells", Nature Methods 6',
      url: 'https://doi.org/10.1038/nmeth.1401',
      detail: 'The original auxin-inducible degron: a plant SCF E3 transplanted into non-plant cells gives rapid, reversible degradation of a tagged protein on addition of auxin.',
    },
  ],
}

/** Three significant figures, plain text (for use inside LaTeX, where `num` would nest math). */
function fmt3(value: number): string {
  return String(Number(value.toPrecision(3)))
}
