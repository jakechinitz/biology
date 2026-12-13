import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** ProteinMPNN native sequence recovery on 402 native monomer backbones (Dauparas et al. 2022). */
const MPNN_RECOVERY = 0.524
/** Rosetta's recovery on the same backbones. */
const ROSETTA_RECOVERY = 0.329
/** Seconds to design a sequence for a 100-residue backbone: ProteinMPNN on a GPU, Rosetta on one CPU. */
const MPNN_SECONDS_PER_100 = 1.2
const ROSETTA_SECONDS_PER_100 = 259
/** RFdiffusion's experimental binder success rate: 95 designs per target across five targets (Watson et al. 2023). */
const BINDER_SUCCESS = 0.19
/** Best designed serine hydrolase, momi120-103, on 4MU-PhAc (Lauko et al. 2025): kcat/KM in M⁻¹s⁻¹, kcat in s⁻¹. */
const DESIGN_KCAT_KM = 2.2e5
const DESIGN_KCAT = 0.057
/** Acetylcholinesterase with its own substrate, for scale (same paper): above this, in M⁻¹s⁻¹. */
const ACHE_KCAT_KM = 1e8

/** Designs needed for at least one experimental success with probability `confidence`, at per-design rate `p`. */
function designsNeeded(p: number, confidence: number): number {
  return Math.ceil(Math.log(1 - confidence) / Math.log(1 - p))
}

export const proteinDesign: Topic = {
  id: 'l8-protein-design',
  level: 8,
  unit: 'ai',
  title: 'Designing new proteins',
  summary:
    'Run structure prediction backwards: draw a shape, find a sequence that folds into it, and check the sequence by predicting its structure. The step that changed was generating the shape, and the honest measure of the field is designs ordered per design that works.',
  prereqs: ['l8-alphafold'],
  minutes: 28,
  why: `A picture of a successful protein tells you remarkably little about how often a prediction works. To read
a design paper, keep track of which candidates appear in each count and what the authors mean by success.`,
  body: [
    {
      kind: 'text',
      md: `AlphaFold answers a question: given this sequence, what shape? Design asks the inverse: given this shape,
which sequence? The inverse is harder in an interesting way. A shape has many sequences that fold into it, so there is
no unique answer, and you only find out whether a candidate is right by making it.

**The landmark.** In 2003 Kuhlman, Dantas and colleagues in David Baker's laboratory designed **Top7**: a 93-residue
protein combining two α-helices with a five-stranded sheet, in a topology not seen in nature. (A **topology** is the
order and direction in which the chain threads through its helices and strands.) They alternated two steps
computationally, choosing a sequence for a target backbone and then predicting what that sequence would fold into,
until the two agreed. The protein expressed, folded, and was extremely stable. Its crystal structure was 1.2 Å from
the design model, inside the atom-width accuracy the previous topic described.

Top7 proved that an arbitrary new fold could be specified from scratch. It did not make design routine. The software
behind it, **Rosetta**, scored sequences with an energy function built from physics and statistics, and the hit rates
stayed low for the next fifteen years. Here is the measure of that: on 402 natural backbones, asked to recover the
sequence nature actually uses, Rosetta recovered ${fmt(ROSETTA_RECOVERY * 100)}% of residues.`,
    },
    {
      kind: 'text',
      md: `Modern design splits into three jobs, each with its own tool. Keeping them separate is the whole key to
reading a claim about the field.

| Job | Question | Tool |
|---|---|---|
| Backbone generation | What shape should it be? | RFdiffusion |
| Sequence design | Which sequence folds into that shape? | ProteinMPNN (LigandMPNN with a bound molecule) |
| Filtering | Would this sequence really fold into that shape? | AlphaFold2, or ESMFold (a structure predictor that needs no alignment of relatives, which the topic after next covers), run on the designed sequence |

The third job is why the previous topic matters here. Structure prediction became the design field's test bench: predict
the structure of your designed sequence, and if the prediction comes back matching the shape you asked for, with high
confidence, the design is worth ordering. That loop is called **self-consistency**, and it is a filter, not a proof.`,
    },
    {
      kind: 'text',
      md: `**Sequence design: ProteinMPNN, 2022.** Input: the coordinates of a backbone, specifically the distances
between the N, Cα, C and O atoms of each residue plus a virtual Cβ. Output: an amino-acid sequence. It is a
message-passing network, meaning each residue's representation is updated from its spatial neighbours, which is the
natural shape of the problem because what a residue can be depends on what it touches.

The numbers are unusually clean, because there is an obvious benchmark: hand it a natural backbone and see whether it
produces the natural sequence.

| | ProteinMPNN | Rosetta |
|---|---|---|
| Residues recovered on 402 native backbones | ${fmt(MPNN_RECOVERY * 100)}% | ${fmt(ROSETTA_RECOVERY * 100)}% |
| Time per 100-residue backbone | ${MPNN_SECONDS_PER_100} s | about ${ROSETTA_SECONDS_PER_100} s |

Sequence recovery is a proxy, though, and the experiments are the point. Taking 96 designs that had failed as Rosetta
sequences and redesigning them with ProteinMPNN: 73 of 96 were **soluble** (they stayed dissolved rather than
precipitating, which is the first thing a badly designed protein fails to do), and the median yield rose from 9 to
247 mg of protein per litre of bacterial culture. On a set of ring-shaped assemblies of five or six copies, Rosetta
sequences were 40% soluble and *none* formed the right number of copies; ProteinMPNN sequences were 88% soluble and
27.7% formed the right number.

Zero to 27.7% is the shape of the change. Not a refinement: a category of design that did not work starting to work.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The improvement in protein design since 2020 did not come from better physics. It came from replacing a
hand-built energy function with networks trained on the structures we already have, at both of the steps that used to
need it: picking a sequence, and deciding which designs are worth ordering.`,
    },
    {
      kind: 'text',
      md: `**Backbone generation: RFdiffusion, 2023.** A **diffusion model** is trained by taking real examples, adding
random noise in many small steps until nothing is left, and learning to undo one step of that. To generate, you start
from pure noise and run the undoing about 200 times. The denoiser here is RoseTTAFold, a structure-prediction network
of the same generation as AlphaFold2, fine-tuned for the job. So the generator of new protein shapes is a repurposed
predictor of existing ones.

What it does, and how well, with ProteinMPNN supplying eight candidate sequences per backbone:

| Task | Result |
|---|---|
| Single chains, shape unconstrained | generated up to about 600 residues; prediction reproduced them well up to about 400; of the 200- and 300-residue designs tested, 9 of 18 expressed solubly, and the folded ones stayed folded on strong heating |
| A requested fold | success by prediction alone 42.5% for TIM barrels and 54.1% for the NTF2 fold, two common natural fold types; of 11 TIM-barrel designs actually made, at least 8 were soluble, heat-stable and matched the design |
| Symmetric assemblies | 608 designs run through size-exclusion chromatography, which separates molecules by size and so reports how many copies stuck together: at least 87 matched the design model. Cyclic, dihedral and icosahedral assemblies were confirmed by electron microscopy, including a 15 nm icosahedron |
| Scaffolding a given motif | 23 of 25 benchmark problems solved, against 19 and 15 for the two earlier methods tried (inpainting and hallucination), at 100 designs per problem |

A **motif** here is a handful of residues you insist on, in a fixed arrangement, with the rest of the protein to be
invented around them: the binding residues of a natural interaction, or the catalytic residues of an enzyme.`,
    },
    {
      kind: 'media',
      id: 'rfdiffusion-seminar-watson',
      caption:
        'A research seminar from the group that built RFdiffusion, so the framing is theirs. Worth it for the pipeline diagram: noise to backbone to sequence to predicted structure, with a filter at the end.',
    },
    {
      kind: 'text',
      md: `**Binders, which is the commercially interesting case.** A **binder** is a protein designed to stick to a
chosen target. Natural binders are antibodies, the immune system's purpose-made sticky proteins, found by immunising an
animal or screening enormous libraries. A designed binder would instead be specified.

Binding strength is quoted as a **dissociation constant**, $K_d$: the concentration of binder at which half the target
sites are occupied. Lower is tighter. A **nanomolar** $K_d$ is $10^{-9}$ mol per litre; antibodies used as medicines
are typically nanomolar or tighter.

RFdiffusion was tested on five unrelated targets: influenza haemagglutinin (the protein on the surface of a flu virus,
the one antibodies to flu mostly aim at), IL-7Rα (a receptor on T cells for a growth signal), PD-L1 (a protein tumours
display to switch off T cells that come to kill them), the insulin receptor and TrkA (a nerve-growth-factor receptor).
Ninety-five designs were made and tested per target. **Nineteen per cent** counted as successes, and the definition is
the thing to hold on to: a design succeeded if, screened at 10 µM, it produced a binding signal **at or above 50% of
the maximal response of a positive control**, a known binder to the same target. That is a signal threshold in one
assay, not an affinity, and it counts weak binders.

Several designs reached about 30 nM with no experimental optimisation at all; the best flu binder was 28 nM, and a
cryo-electron-microscopy structure of it (imaging the frozen complex directly instead of crystallising it) at 2.9 Å
resolution matched the design model to 0.63 Å. In a separate problem, scaffolding the stretch of the human p53 protein
that binds the protein MDM2, 55 of 96 designs showed detectable binding at 10 µM, the best two at 0.5 and 0.7 nM
against 600 nM for the natural p53 peptide.

Two things the paper does and does not give. It calls the 19% conservative, but for a specific reason: some designs
could not be screened at all because too little protein was made, and they count in the denominator. And it does not
state the success rate target by target in its text; the figure that does appear per target is the rate their *earlier*
method reached on the same five, with the same AlphaFold2 filter: 0% for haemagglutinin, 2.2% for IL-7Rα, 5.5% for the
insulin receptor, 3.7% for PD-L1 and 1.5% for TrkA. Those are the comparators for the 19%, and they are also the reason
to ask for the breakdown: on one of the five, the older method had yielded nothing at all.

The authors put the improvement at roughly two orders of magnitude in experimental success rate over their own earlier
Rosetta approach, which had needed tens of thousands of sequences tested per campaign. Keep the two comparisons apart.
Against those per-target rates of 0-5.5%, which already include an AlphaFold2 filter, 19% is a factor of about four to
twenty. The hundredfold is against the unfiltered Rosetta campaigns that screened tens of thousands of sequences to get
a binder at all. Both are the authors' own framing of their own prior work, which is the weakest kind of baseline there
is, and neither has been reproduced by anyone else.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Ninety-five designs tested per target, 19% of them above half the positive control's signal, with no
optimisation, several at tens of nanomolar.** Against 0-5.5% per target for the same group's previous filtered method,
and tens of thousands of designs per hit for the unfiltered Rosetta era. The right way to state progress in this field
is designs ordered per design that works, and on the authors' own comparison it fell by about a hundredfold between
2020 and 2023.`,
    },
    {
      kind: 'check',
      prompt: `A headline reports a success rate among a short list chosen from a much larger set. Can you apply that
rate to the original set?`,
      explanation: `The short list has already passed a selection step. The untested candidates may differ systematically from
those selected. Report the fraction tested and the fraction successful among those tested separately.`,
    },
    {
      kind: 'text',
      md: `**The funnel, which is where claims go wrong.** Every number above sits at a different stage, and they get
quoted interchangeably.

| Stage | What it counts |
|---|---|
| Generated | backbones or sequences a laptop produced. Costs nothing, means nothing |
| In-silico success | designs whose predicted structure matches what was asked. This is a model agreeing with a model |
| Expressed and soluble | protein that actually came out of cells in one piece |
| Functional | binds, or catalyses, at some measurable level |
| Useful | tight enough, selective enough, stable enough to be worth developing |

"42.5% success" is the second row. "19% success" is the fourth, and it is defined as a binding signal at or above half
the positive control's maximum in one assay at 10 µM, which counts weak binders. When somebody quotes a success rate,
the question is which row.`,
    },
    {
      kind: 'text',
      md: `**Enzymes are much harder than binders, and the reason is instructive.** A binder needs a surface that
complements another surface. An enzyme needs several residues held in a precise geometry that stays right through a
reaction's changing intermediate states, and then it has to do that thousands of times. The pocket where the reaction
happens is the **active site**, and the molecule it acts on is the **substrate**.

Two numbers describe an enzyme's speed. $k_{cat}$ is turnovers per second once the enzyme is loaded: how many
substrate molecules one enzyme converts per second. $K_M$ is the substrate concentration at which it runs at half its
maximum rate, so a low $K_M$ means it works at low substrate concentrations. Their ratio $k_{cat}/K_M$, in units of
$\\mathrm{M^{-1}s^{-1}}$, is the standard measure of overall catalytic efficiency.

In 2025 the Baker laboratory designed **serine hydrolases**, enzymes that cut ester bonds (the link joining an acid
to an alcohol) using a trio of residues
(a serine, a histidine and an acidic residue) plus a pocket that stabilises the charged intermediate. The pipeline was
RFdiffusion for backbones around the catalytic trio, LigandMPNN for sequences, and a new network, PLACER, to score
whether the active site stays correctly arranged across the reaction's several states.

| Round | Active designs |
|---|---|
| First | 2 of 129 (1.6%) |
| Second | 10 of 192 (5.2%) |
| Third | 20 of 132 hydrolysed the test ester (15%), but only 2 of 132 (1.5%) kept turning substrate over |
| Fourth: designs filtered on four reaction states with PLACER | 8 of 11 (73%) |

The third round is the row to read twice. Scaling up the same pipeline did not raise the rate of designs that work
properly: 1.5% against round one's 1.6%. (The paper quotes that 20 as 18%, which is 20 out of the 111 designs that had
passed an earlier chemical-labelling check, not out of the 132 made; both numbers are in the paper and they use
different denominators.) What changed the rate was the fourth round's filter.

The best design reached a $k_{cat}/K_M$ of ${num(DESIGN_KCAT_KM)} $\\mathrm{M^{-1}s^{-1}}$, from a $k_{cat}$ of
${fmt(DESIGN_KCAT)} s⁻¹ and a $K_M$ of 0.26 µM. Place that honestly, in both directions.

A natural acetylcholinesterase on its own substrate exceeds $10^{8}\\ \\mathrm{M^{-1}s^{-1}}$, so the design is still
about 450-fold short of a good natural enzyme working on the substrate it evolved for. But on an activated ester the
design is *faster* than natural **proteases**, enzymes that cut proteins: α-chymotrypsin manages 3,530 and subtilisin
610 on one such substrate, so the design is about 60 and 360 times quicker. And it beats an earlier designed hydrolase
of this kind by about 60,000-fold.

The caveat on all three comparisons is that the substrates differ, which is why the paper gives several rather than
one.

That 1.6% to 73% jump is the most useful result in the paper, and it is not about generating better shapes. It is about
having a filter that models the catalytic geometry in every reaction state rather than one.`,
    },
    {
      kind: 'text',
      md: `**Designed proteins in the clinic, as of December 2026.** Three honest data points, none of them an approved
designed medicine. **De novo**, used throughout this topic, is Latin for "from scratch": a de novo protein is one whose
sequence was invented rather than copied or mutated from something natural.

**Skycovione (GBP510)**, a COVID-19 vaccine from SK bioscience and the Institute for Protein Design, was approved in
South Korea on 29 June 2022 and given a World Health Organization emergency use listing on 16 June 2023. The designed
part is the scaffold: a self-assembling two-component protein nanoparticle that displays many copies of a natural
piece of the virus, the part of its spike that grips human cells. In a 4,037-participant phase 3 trial (a phase 3 trial
is the large comparison that supports approval) it raised about three times more antibodies than the
Oxford-AstraZeneca vaccine. Note what that endpoint is: an immune response compared against another vaccine, not a
count of infections prevented, so it supports approval by bridging to a vaccine already known to work rather than by
measuring efficacy itself.

Then demand collapsed. Production was suspended indefinitely in November 2022 with 3,787 doses administered out of
10 million purchased, and the WHO delisted it on 16 May 2024. The European application was withdrawn on 1 September
2023, and the European Medicines Agency's own account of that withdrawal is worth reading rather than paraphrasing:
the company gave commercial reasons, but the regulator had outstanding concerns about the product's quality and about
the validation of the tests measuring the immune response, and its provisional opinion was that the vaccine could not
have been authorised as the application stood. One approval in one country is the whole of the designed-protein
regulatory record, and it is thinner than "approved" suggests.

**NL-201**, from Neoleukin Therapeutics, was a de novo designed mimic of two immune-signalling proteins, built to
stimulate the useful receptors and not the ones that cause toxicity. It entered a first-in-human phase 1 cancer trial
(phase 1 is the first test in people, aimed at safety and dose) on 5 May 2021 (NCT04659629) and a combination trial with an antibody drug in January 2022. Neoleukin announced on
14 November 2022 that it was discontinuing development, two days after its board approved a restructuring.

**A designed PD-L1 binder as an imaging agent.** A 79-residue de novo miniprotein against the contact between the
immune-checkpoint proteins PD-1 and PD-L1 was reported in 2025 at a $K_d$ of 1.15 pM, that is
$1.15 \\times 10^{-12}$ mol per litre, with a 1.77 Å crystal structure matching the design model to 0.564 Å. Labelled
with gallium-68, a radioactive isotope, it was given to three cancer patients and imaged by positron emission
tomography, which maps where the radioactive label goes in the body (NCT06383598, enrolled April-May 2024). Tumour
signal was visible and no related adverse events were reported. This is a
preprint and three patients: a demonstration that a designed protein can be put into people, not evidence that it
works as a product.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Nothing above is a de novo designed protein approved as a therapeutic. The approved product used a designed
scaffold carrying a natural piece of a virus, and is commercially dead; the designed therapeutic that reached phase 1 was
discontinued; the pM binder has been in three people as a tracer. The design results are genuinely strong; the clinical
track record is almost empty, and a company's pipeline chart is not evidence either way.`,
    },
    {
      kind: 'text',
      md: `The frontier as of late 2026 is antibodies, because that is where the money is. RFantibody, published in
*Nature* in November 2025, extends RFdiffusion to design the variable binding regions of antibodies directly; the
reported binders to a toxin from the gut bacterium *Clostridioides difficile* were mid-nanomolar and kept their
potency when converted to the full antibody format, with four of five designs confirmed by electron microscopy. Its authors co-founded a company that
licensed the technology, which is worth knowing when reading the write-up. The success rates are in the paper rather
than the press release, and they are the number to look up.

The next topic drops the structure step entirely: models trained on sequences alone, which turn out to learn much of
this without ever being shown a coordinate.`,
    },
  ],
  worked: {
    problem: `You want one designed binder to a new target. Your pipeline generates 1,000 backbones with RFdiffusion,
designs 8 sequences for each with ProteinMPNN, keeps the 3% whose predicted structure matches the design closely
enough, and you can afford to make and test 95 of them. At RFdiffusion's reported 19% experimental success rate, how
many binders should you expect, and what does the arithmetic say about the pipeline?`,
    steps: [
      'Sequences designed: $1000 \\times 8 = 8000$.',
      'Passing the in-silico filter at 3%: $8000 \\times 0.03 = 240$.',
      'You test 95 of those 240, so the filter is not the constraint; the experiment is.',
      'Expected binders: $95 \\times 0.19 = 18$.',
      'Probability that none of the 95 binds: $(1 - 0.19)^{95} = 10^{-8.7}$, which is negligible. One success is close to certain; the question is how good the best of 18 is.',
    ],
    answer: `About 18 binders from 95 tested. The useful reading is that generation and filtering are free and
overproduce, so the pipeline's throughput is set by how many designs you can express and assay. That is why the
reported improvement is stated as designs tested per hit, and why the next bottleneck in this field is assays, not
models.`,
  },
  problems: [
    {
      id: 'expected-hits',
      make(rng) {
        const cases = [
          { p: BINDER_SUCCESS, what: 'RFdiffusion binders bound their target in 19% of designs tested' },
          { p: 55 / 96, what: '55 of 96 designs scaffolding the p53 motif bound MDM2' },
          { p: 2 / 129, what: '2 of 129 first-round designed serine hydrolases were active' },
          { p: 10 / 192, what: '10 of 192 second-round designed serine hydrolases were active' },
          { p: 87 / 608, what: 'at least 87 of 608 designed symmetric assemblies matched the design model' },
        ] as const
        const chosen = rng.pick(cases)
        const n = rng.pick([40, 95, 180, 300, 500])
        const answer = n * chosen.p
        return {
          kind: 'numeric',
          prompt: `In a published campaign, ${chosen.what}. Taking that as the per-design probability of success, how
many successes would you expect from ${n} designs made and tested?`,
          answer,
          unit: 'designs',
          solution: `Per-design success rate ${num(chosen.p)}. Expected successes: ${n} $\\times$ ${fmt(chosen.p)} $=$
${num(answer)}.`,
          hint: 'Rate times number tested.',
        }
      },
    },
    {
      id: 'designs-needed',
      make(rng) {
        const p = rng.pick([0.19, 0.016, 0.052, 0.277, 0.73])
        const confidence = rng.pick([0.9, 0.95, 0.99])
        const answer = designsNeeded(p, confidence)
        return {
          kind: 'numeric',
          prompt: `Designs succeed independently with probability ${fmt(p)}. How many must you make and test to have a
${fmt(confidence * 100)}% chance of getting at least one success?`,
          answer,
          unit: 'designs',
          tolerance: 0.02,
          solution: `The chance that all $n$ fail is $(1 - ${fmt(p)})^n$, and you want that below
${fmt(1 - confidence)}. So $n > \\ln(${fmt(1 - confidence)}) / \\ln(${fmt(1 - p)}) =
${fmt(Math.log(1 - confidence) / Math.log(1 - p))}$, giving ${answer} designs. This is the calculation that decides
whether a design campaign is a week or a year: it scales roughly as $1/p$, so the hundredfold fall in designs-per-hit
between Rosetta and RFdiffusion is a hundredfold fall in assay work.`,
          hint: 'Work with the probability that every design fails.',
        }
      },
    },
    {
      id: 'sequence-recovery',
      make(rng) {
        const residues = rng.pick([80, 110, 150, 230, 320])
        const mpnn = residues * MPNN_RECOVERY
        const rosetta = residues * ROSETTA_RECOVERY
        const answer = mpnn - rosetta
        return {
          kind: 'numeric',
          prompt: `Hand a ${residues}-residue natural backbone to each sequence designer and ask it to produce a
sequence. ProteinMPNN recovers ${fmt(MPNN_RECOVERY * 100)}% of the natural residues and Rosetta ${fmt(ROSETTA_RECOVERY * 100)}%.
How many more residues does ProteinMPNN get right?`,
          answer,
          unit: 'residues',
          solution: `${residues} $\\times$ ${fmt(MPNN_RECOVERY)} $=$ ${num(mpnn)} against ${residues} $\\times$
${fmt(ROSETTA_RECOVERY)} $=$ ${num(rosetta)}, a difference of ${num(answer)} residues. Recovery is only a proxy: the
natural sequence is one valid answer out of many, so neither tool should reach 100%. The reason the gap matters is that
it tracked the experimental results, where redesigning failed Rosetta designs took 96 proteins from mostly insoluble to
73 soluble.`,
          hint: 'Two fractions of the same length.',
        }
      },
    },
    {
      id: 'design-funnel',
      make(rng) {
        const backbones = rng.pick([200, 500, 1000, 2000])
        const perBackbone = rng.pick([4, 8, 16])
        const filterPass = rng.pick([0.01, 0.03, 0.08, 0.15])
        const sequences = backbones * perBackbone
        const passed = sequences * filterPass
        const answer = passed * BINDER_SUCCESS
        return {
          kind: 'numeric',
          prompt: `A design run makes ${backbones} backbones, ${perBackbone} sequences for each, keeps the
${fmt(filterPass * 100)}% whose predicted structure matches the design, and then tests every survivor experimentally. At a
${fmt(BINDER_SUCCESS * 100)}% experimental success rate, how many working designs would you expect?`,
          answer,
          unit: 'designs',
          solution: `Sequences: ${backbones} $\\times$ ${perBackbone} $=$ ${num(sequences)}. Past the filter:
${fmt(sequences)} $\\times$ ${fmt(filterPass)} $=$ ${num(passed)}. Working: ${fmt(passed)} $\\times$
${fmt(BINDER_SUCCESS)} $=$ ${num(answer)}. Note which factor you could change cheaply and which you could not: the
first two cost compute, the last costs a laboratory.`,
          hint: 'Multiply through the funnel one stage at a time.',
        }
      },
    },
    {
      id: 'mpnn-speed',
      make(rng) {
        const backbones = rng.pick([100, 500, 1000, 5000])
        const residues = rng.pick([100, 150, 250, 400])
        const units = (backbones * residues) / 100
        const mpnnSeconds = units * MPNN_SECONDS_PER_100
        const rosettaSeconds = units * ROSETTA_SECONDS_PER_100
        const answer = (rosettaSeconds - mpnnSeconds) / 3600
        return {
          kind: 'numeric',
          prompt: `You need one designed sequence for each of ${backbones} backbones of ${residues} residues.
ProteinMPNN takes ${MPNN_SECONDS_PER_100} s per 100 residues and Rosetta about ${ROSETTA_SECONDS_PER_100} s per 100
residues on one processor. Assuming the time scales with length, how many hours does using ProteinMPNN instead of
Rosetta save?`,
          answer,
          unit: 'hours',
          solution: `Work to do: ${backbones} $\\times$ ${residues}$/100 =$ ${num(units)} hundred-residue units.
ProteinMPNN: ${fmt(units)} $\\times$ ${fmt(MPNN_SECONDS_PER_100)} $=$ ${num(mpnnSeconds)} s. Rosetta: ${fmt(units)}
$\\times$ ${ROSETTA_SECONDS_PER_100} $=$ ${num(rosettaSeconds)} s. The difference, divided by the 3,600 s in an
hour, is ${num(answer)} hours. Rosetta runs are parallelised across many processors in practice,
so read this as a cost ratio of about ${fmt(ROSETTA_SECONDS_PER_100 / MPNN_SECONDS_PER_100, 2)} to 1 rather than as
wall-clock time.`,
          hint: 'Count hundred-residue units first.',
        }
      },
    },
    {
      id: 'catalytic-efficiency',
      make(rng) {
        const mode = rng.pick(['compute', 'compare'] as const)
        if (mode === 'compute') {
          const kcat = rng.pick([0.012, 0.057, 0.1, 0.4])
          const kmMicromolar = rng.pick([0.26, 1.4, 8, 45])
          const answer = kcat / (kmMicromolar * 1e-6)
          return {
            kind: 'numeric',
            prompt: `A designed enzyme turns over ${fmt(kcat)} molecules per second once loaded ($k_{cat} =
${fmt(kcat)}$ s⁻¹) and runs at half its maximum rate when the substrate is at ${fmt(kmMicromolar)} µM ($K_M$). What is
its catalytic efficiency $k_{cat}/K_M$, in $\\mathrm{M^{-1}s^{-1}}$?`,
            answer,
            unit: 'M⁻¹s⁻¹',
            solution: `Convert $K_M$ to molar: ${fmt(kmMicromolar)} µM $=$ ${num(kmMicromolar * 1e-6)} M. Then
$k_{cat}/K_M = ${fmt(kcat)} / (${fmt(kmMicromolar * 1e-6)}) =$ ${num(answer)} $\\mathrm{M^{-1}s^{-1}}$. For scale, the
best designed serine hydrolase reached ${num(DESIGN_KCAT_KM)} and a natural acetylcholinesterase on its own substrate
exceeds ${num(ACHE_KCAT_KM)}.`,
            hint: 'Watch the units: µM is $10^{-6}$ M.',
          }
        }
        const natural = rng.pick([
          { name: 'acetylcholinesterase on acetylcholine', value: ACHE_KCAT_KM },
          { name: 'α-chymotrypsin on p-nitrophenyl acetate', value: 3530 },
          { name: 'subtilisin on p-nitrophenyl acetate', value: 610 },
          { name: 'the designed esterase OE1 before directed evolution', value: 210 },
          { name: 'an earlier cysteine-based de novo design', value: 3.7 },
        ] as const)
        const answer = DESIGN_KCAT_KM / natural.value
        return {
          kind: 'numeric',
          prompt: `The best designed serine hydrolase reached a catalytic efficiency of ${num(DESIGN_KCAT_KM)}
$\\mathrm{M^{-1}s^{-1}}$. For ${natural.name} the figure is ${num(natural.value)} $\\mathrm{M^{-1}s^{-1}}$. By what
factor is the design faster (a factor below 1 meaning slower)?`,
          answer,
          unit: '×',
          solution: `${num(DESIGN_KCAT_KM)} divided by ${num(natural.value)} is ${num(answer)}. Both comparisons are fair and
they say different things, which is why the paper gives several: against a natural enzyme working on its own substrate
the design is about 450-fold slower, while against natural proteases on an activated ester it is 60 to 360 times
faster. The substrates differ in every pairing, so each ratio answers a different question.`,
          hint: 'A ratio of two efficiencies.',
        }
      },
    },
    {
      id: 'occupancy-from-kd',
      make(rng) {
        const binder = rng.pick([
          { name: 'The designed flu binder HA_20', kd: 28e-9 },
          { name: 'A designed p53 mimic binding MDM2', kd: 0.5e-9 },
          { name: 'The designed PD-L1 miniprotein PD-L1-3', kd: 1.15e-12 },
          { name: 'A designed binder before optimisation', kd: 275e-9 },
        ] as const)
        const concentration = rng.pick([1e-12, 1e-10, 1e-9, 1e-8, 1e-7])
        const answer = (concentration / (concentration + binder.kd)) * 100
        return {
          kind: 'numeric',
          prompt: `${binder.name} has a dissociation constant $K_d$ of ${num(binder.kd)} M. At a free binder
concentration of ${num(concentration)} M, what percentage of target sites is occupied? Use
$\\text{occupancy} = C/(C + K_d)$.`,
          answer,
          unit: '%',
          solution: `$C/(C + K_d) = ${fmt(concentration)} / (${fmt(concentration)} + ${fmt(binder.kd)})$, which is
${num(answer / 100, 4)}, i.e. ${num(answer, 4)}%. Occupancy depends only on the ratio $C/K_d$, so the span from 275 nM
to 1 pM, a factor of 240,000, is what decides whether a fixed dose saturates the target or barely touches it.`,
          hint: 'Compare the concentration with $K_d$: equal means half occupied.',
        }
      },
    },
    {
      id: 'success-rate-meaning',
      make() {
        return {
          kind: 'choice',
          prompt:
            'RFdiffusion\'s binder paper reports a 19% experimental success rate. Which statement is a correct reading of that figure?',
          options: [
            'Of 95 designs made and tested per target, about 19% gave a binding signal at or above half the positive control\'s maximum when screened at 10 µM, a threshold that counts weak binders as successes and says nothing about affinity or selectivity.',
            'About 19% of the backbones RFdiffusion generates fold into the shape requested.',
            '19% of designed binders are tight enough and selective enough to develop as drugs.',
            'The model is right about 19% of the time, so its predictions are wrong four times out of five.',
          ],
          correct: 0,
          solution: `Each wrong option moves the number to a different row of the funnel. In-silico fold success was
reported separately (42.5% for TIM barrels, 54.1% for NTF2). Nothing in the paper speaks to developability or
proteome-wide selectivity, which the authors list as unfinished. And a success rate over a batch of designs is not an
accuracy for the model. The paper itself calls the 19% conservative, for the narrow reason that designs which yielded
too little protein to screen still count in the denominator.`,
        }
      },
    },
    {
      id: 'which-tool',
      make(rng) {
        const cases = [
          {
            prompt: 'You have a backbone you are happy with and need a sequence that will fold into it. Which tool, and what does it take as input?',
            options: [
              'ProteinMPNN, which reads the backbone atoms\' coordinates and outputs an amino-acid sequence.',
              'RFdiffusion, which reads the backbone and outputs a sequence by denoising.',
              'AlphaFold2, which reads the backbone and inverts its own prediction to give the sequence.',
              'Rosetta only, since sequence design still requires a physics-based energy function.',
            ],
            correct: 0,
            solution: `RFdiffusion makes backbones, not sequences; AlphaFold2 goes sequence to structure and is used
here only as a filter on designed sequences; and Rosetta can design sequences but recovers ${fmt(ROSETTA_RECOVERY * 100)}%
of native residues against ProteinMPNN's ${fmt(MPNN_RECOVERY * 100)}%.`,
          },
          {
            prompt: 'In a modern design pipeline, what is AlphaFold2 used for?',
            options: [
              'As a filter: predict the structure of each designed sequence and keep only the designs whose prediction matches the shape that was asked for, confidently.',
              'To generate the backbone, since it can sample structures from noise.',
              'To predict how tightly the designed protein will bind its target.',
              'To choose which amino acid goes at each position of the designed backbone.',
            ],
            correct: 0,
            solution: `This is the self-consistency loop, and its limits are worth remembering: it is one model
checking another model's work. A design that passes has not been shown to fold, only to be predicted to fold. Very
large designs fail here because single-sequence prediction becomes unreliable, which is itself a stated limitation of
the RFdiffusion work.`,
          },
        ] as const
        const chosen = rng.pick(cases)
        return { kind: 'choice', prompt: chosen.prompt, options: [...chosen.options], correct: chosen.correct, solution: chosen.solution }
      },
    },
    {
      id: 'pipeline-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put a de novo binder design campaign in order, starting from a target protein structure.',
          items: [
            'Choose a patch on the target surface to bind, and specify any residues the design must present to it',
            'RFdiffusion denoises random residue frames into candidate backbones around that specification',
            'ProteinMPNN designs several sequences for each backbone',
            'Predict each designed sequence\'s structure and keep those that match the requested design confidently',
            'Order genes for the survivors, express them, and measure binding',
            'Solve a structure of one of the binders bound to the target, to check it binds the way it was designed to',
          ],
          solution: `The last step is the one that distinguishes a working design from a lucky one. The flu binder HA_20
was confirmed by a 2.9 Å cryo-EM structure matching the design model to 0.63 Å; without that, a design that binds
somewhere else for some other reason looks identical in an assay.`,
        }
      },
    },
    {
      id: 'platform-claim',
      make() {
        return {
          kind: 'explain',
          prompt: `A company says its generative model designs a high-affinity binder to any protein target, cites a
published 19% success rate, and shows a pipeline chart with four programmes heading for the clinic. Using the numbers
in this topic, say what is genuinely strong about the state of the art, what the 19% does and does not cover, and what
you would ask for.`,
          modelAnswer: `What is strong is real and should not be hedged away. RFdiffusion plus ProteinMPNN produced
binders to five unrelated targets from 95 designs each, 19% of which bound, several at about 30 nM with no experimental
optimisation, and one confirmed by a 2.9 Å cryo-EM structure matching the design to 0.63 Å. A separate campaign got
55 of 96 designs binding MDM2, the best at 0.5 nM. That is roughly two orders of magnitude better, per design tested,
than the Rosetta-era approach that needed tens of thousands of sequences. Sequence design improved on the same scale:
ProteinMPNN recovers 52.4% of native residues against Rosetta's 32.9%, and took a set of 96 failed designs to 73
soluble. Designed enzymes went from 2 of 129 active to 8 of 11 once the filter modelled the catalytic geometry in every
reaction state.

What 19% does not cover: it is a binding signal at or above half the positive control's maximum at 10 µM, so it counts
weak binders and is not an affinity. (The authors call the figure conservative, but for a different reason: designs
that yielded too little protein to screen stay in the denominator.) It says nothing about selectivity across the proteome, which the authors list as
uncharacterised. The targets were chosen, with nonpolar binding sites, and the paper says polar sites and sites with no
known natural partner need further work. It is a rate per design tested, not a rate per target attempted, so "any
target" is not what was shown.

The clinical claim is where the gap is widest. As of December 2026 no de novo designed protein is an approved
therapeutic. The one approved product using designed protein, Skycovione, used a designed nanoparticle scaffold
carrying a natural antigen, was approved in one country, had its production suspended in November 2022 after 3,787 of
10 million doses were used, and was delisted by the WHO in May 2024; its European application was withdrawn with the
regulator's quality and assay-validation concerns unresolved. The designed therapeutic that reached phase 1, NL-201, was discontinued on 14 November 2022. A designed PD-L1
miniprotein with a 1.15 pM $K_d$ has been given to three patients as an imaging tracer, reported in a preprint.

What to ask for: per-target success rates, not a pooled figure, and for targets the company did not choose; measured
affinities and selectivity panels rather than predicted ones; an experimental structure of at least one designed
complex; expression yield, stability and immunogenicity data, since a designed sequence has never passed through an
immune system; and for the pipeline chart, which stage each programme is really at and what the failure of NL-201
implies about the step from a good binder to a drug.`,
          rubric: [
            'States the strong results concretely: 19% of 95 designs across five targets, about 30 nM unoptimised, cryo-EM confirmation, 55 of 96 for p53/MDM2, and the roughly hundredfold fall in designs tested per hit',
            'Pins down what the 19% measures (a binding signal at half the positive control\'s maximum at 10 µM, not an affinity) and what it omits (selectivity, unchosen and polar targets, per-target variation)',
            'Separates the design results from the clinical record, naming Skycovione, NL-201 and the three-patient PD-L1 tracer, and concludes that no de novo designed protein is an approved therapeutic',
            'Asks for specific evidence: per-target rates on targets the company did not pick, measured affinity and selectivity, a structure of a designed complex, and developability data',
          ],
          solution: `The design numbers are strong enough that overclaiming is unnecessary. The weak link is not the
models; it is everything between a protein that binds in a plate and a protein that works in a person, and the field
has almost no data there yet.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Kuhlman, Dantas, Ireton, Varani, Stoddard & Baker (2003), "Design of a novel globular protein fold with atomic-level accuracy", Science 302:1364-1368',
      url: 'https://www.bakerlab.org/2015/11/25/design-of-a-novel-globular-protein-fold-with-atomic-level-accuracy/',
      detail:
        'Top7: 93 residues, an α/β protein with a sequence and topology not found in nature, produced by a general computational strategy alternating sequence design and structure prediction; experimentally folded and extremely stable; X-ray crystal structure 1.2 Å r.m.s.d. from the design model. Abstract read via the Baker lab publication page, 12 December 2026.',
    },
    {
      title: 'Wikipedia, "Top7"',
      url: 'https://en.wikipedia.org/wiki/Top7',
      detail:
        'Designed by Brian Kuhlman and Gautam Dantas in David Baker\'s laboratory; 93 residues; two α-helices packed against a five-stranded antiparallel β-sheet; PDB entry 1QYS, 1.2 Å r.m.s.d. from the design model.',
    },
    {
      title: 'Dauparas, Anishchenko, Bennett, Bai, Ragotte, Milles et al. (2022), "Robust deep learning-based protein sequence design using ProteinMPNN", Science 378:49-56',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9997061/',
      detail:
        'Input is backbone geometry (distances between N, Cα, C, O and a virtual Cβ) processed by a message-passing network; output an amino-acid sequence, with multi-chain and tied-position support. Native sequence recovery on 402 native monomer backbones: 52.4% against Rosetta\'s 32.9%. Speed about 1.2 s per 100-residue protein against about 4.3 min (roughly 259 s on one CPU) for Rosetta. Of 150 original hallucinated-backbone sequences most were insoluble (median soluble yield 9 mg/L); of 96 ProteinMPNN designs expressed in E. coli, 73 were soluble (median 247 mg/L) and 50 had the target oligomeric state. C5/C6 cyclic oligomers: Rosetta 40% soluble with none in the correct oligomeric state; ProteinMPNN 88% soluble with 27.7% correct. Structures solved include a monomer (PDB 8CYK) at 2.35 Å r.m.s.d. over 130 residues and a tetrahedral nanoparticle at 1.2 Å Cα r.m.s.d. over two subunits.',
    },
    {
      title: 'Watson, Juergens, Bennett, Trippe, Yim, Eisenach et al. (2023), "De novo design of protein structure and function with RFdiffusion", Nature 620:1089-1100',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10468394/',
      detail:
        'RoseTTAFold fine-tuned as the denoiser of a diffusion model; generation starts from random residue frames and typically runs 200 denoising steps; sequences then designed with ProteinMPNN, usually eight per backbone; in-silico success judged by AlphaFold2 (predicted aligned error below 5, backbone r.m.s.d. below 2 Å to the design, below 1 Å on any scaffolded site). Unconditional monomers up to about 600 residues generated, reproduced well in silico up to about 400; of the 200- and 300-residue designs tested, 9 of 18 expressed solubly and the folded designs were highly thermostable. Fold-conditioned in-silico success 42.5% (TIM barrel) and 54.1% (NTF2); of 11 TIM-barrel designs tested at least 8 were soluble, thermostable and matched the design by circular dichroism. Symmetric oligomers: 608 designs characterised by size-exclusion chromatography, at least 87 matching the design models at 95% confidence; cyclic, dihedral and icosahedral assemblies confirmed by electron microscopy, including a 15 nm icosahedron. Motif scaffolding: 23 of 25 benchmark problems solved, against 19 for RFjoint inpainting and 15 for hallucination, at 100 designs per problem. Binders: five targets (influenza HA, IL-7Rα, PD-L1, insulin receptor, TrkA), "95 were selected for each target for experimental characterization", 19% overall experimental success, defined as "binding at or above 50% of the maximal response for the positive control" when screened at 10 µM and called "a conservative estimate" because some designs yielded too little material to be screened at all. Full text read 12 December 2026: the article text gives no per-target RFdiffusion success rates (they appear only in Fig. 6b, which the text does not state); the per-target figures the Fig. 6b caption does give are the estimated success rates of the group\'s earlier Rosetta-plus-AF2-filter method on the same five targets, HA 0%, IL-7Rα 2.2%, InsR 5.5%, PD-L1 3.7%, TrkA 1.5%. Several binders at about 30 nM without optimisation, HA_20 at 28 nM with a 2.9 Å cryo-EM structure matching the design to 0.63 Å (binder alone 0.6 Å); p53 motif scaffolding gave "out of the 96 designs, 55 showed some detectable binding at 10 µM", of which 32 monomeric, best binders p53_design_89 and p53_design_53 at 0.7 and 0.5 nM against 600 nM for the native p53 peptide; 18 of 36 Ni²⁺-binding C4 designs bound nickel. Authors state roughly two orders of magnitude higher experimental success than their earlier Rosetta approach, which needed tens of thousands of sequences tested. Stated limitations: bound small molecules cannot yet be modelled explicitly; binder results are for nonpolar sites, with polar sites and sites lacking a known native partner unresolved; very large designs exceed single-sequence prediction and are hard to validate in silico; enzyme active-site success required fine-tuning; proteome-wide specificity not characterised.',
    },
    {
      title: 'Lauko, Pellock, Sumida, Anishchenko, Juergens, Ahern et al. (2025), "Computational design of serine hydrolases", Science 388:eadu2454',
      url: 'https://www.bakerlab.org/wp-content/uploads/2025/02/science.adu2454.pdf',
      detail:
        'De novo serine hydrolases hydrolysing 4-methylumbelliferone esters with a Ser-His-Asp/Glu triad and an oxyanion hole. Pipeline: RFdiffusion builds backbones around the catalytic motif, LigandMPNN designs sequences, Rosetta FastRelax refines, AlphaFold2 filters, and PLACER (a network developed by the authors) generates structural ensembles for each reaction state to score catalytic preorganisation. Screening (PDF read 12 December 2026, resolving the round-3 denominators): round 1, 2 of 129 active, "two round 1 designs (1.6%)"; round 2, "10 round 2 designs (5.2%)"; round 3, "Of 132 round 3 designs, 111 (84%) displayed FP probe labeling, 20 hydrolyzed 4MU substrates (18%)" and "two designs (1.5%) displayed multiple turnover activity" - so both the 2 and the 20 are out of the 132 designs made, and the paper\'s own "18%" is 20/111, the FP-labelled subset, not 20/132 (15%); fourth round, "Of the 11 four-state filtered designs tested, 10 (91%) labeled with FP-probe" and "8 (73%) displayed activity". Best design momi120-103 on 4MU-PhAc: kcat/KM 2.2 × 10⁵ M⁻¹s⁻¹, kcat 0.057 s⁻¹, KM 0.26 µM. Comparisons given: native acetylcholinesterase with acetylcholine above 10⁸ M⁻¹s⁻¹; α-chymotrypsin with p-nitrophenyl acetate 3,530 M⁻¹s⁻¹ and subtilisin 610 M⁻¹s⁻¹; the earlier designed esterase OE1 210 M⁻¹s⁻¹ before and 3,190 after directed evolution; a cysteine-based de novo design 3.7 M⁻¹s⁻¹, which momi120-103 exceeds by about 60,000-fold.',
    },
    {
      title: 'Baker lab, "Computational design of serine hydrolases" (13 February 2025)',
      url: 'https://www.bakerlab.org/2025/02/13/ai-enzymes-with-complex-active-sites/',
      detail:
        'Over 300 computer-generated proteins tested; crystal structures of the designs deviate by less than 1 Å from their computational models; activity far exceeding prior computationally designed esterases, with the lab noting room for improvement.',
    },
    {
      title: 'Wikipedia, "Skycovione"',
      url: 'https://en.wikipedia.org/wiki/Skycovione',
      detail:
        'GBP510, a protein subunit COVID-19 vaccine from SK bioscience and the Institute for Protein Design at the University of Washington, using University of Washington nanoparticle technology and GSK\'s AS03 adjuvant; approved in South Korea 29 June 2022; WHO Emergency Use Listing June 2023. Phase 3 with 4,037 participants produced about three times more antibodies than the Oxford-AstraZeneca vaccine; adverse events 13.3% versus about 14.6% in controls, serious adverse events 0.5% in each arm. Production suspended indefinitely November 2022 with 3,787 doses administered of 10 million purchased; EU marketing authorisation application withdrawn September 2023; WHO delisting May 2024.',
    },
    {
      title: 'Neoleukin Therapeutics, "Neoleukin Therapeutics announces third quarter 2022 financial results and corporate update" (press release filed as Exhibit 99.1 to Form 8-K, 14 November 2022)',
      url: 'https://www.sec.gov/Archives/edgar/data/1404644/000162828022029828/ex-991xpressreleaseofneole.htm',
      detail:
        'The company states it "is discontinuing development of NL-201"; the board approved the restructuring on 12 November 2022; the release refers to the cost and timing of discontinuing the NL-201 clinical trial and thanks the patients in the phase 1 trial. Primary source for the discontinuation date, read 12 December 2026.',
    },
    {
      title: 'WHO, "Summary status of COVID-19 vaccines within WHO EUL/PQ evaluation process" (13 May 2025)',
      url: 'https://extranet.who.int/prequal/sites/default/files/document_files/Summary%20Status%20of%20COVID-19%20Vaccines%20within%20WHO%20EUL-PQ%20evaluation%20process%20-13May2025.pdf',
      detail:
        'Row for SK Bioscience SKYCovione (GBP510), recombinant protein subunit: EUL date 16/06/2023, status DELISTED 16/05/2024. Primary source for both dates, read 12 December 2026.',
    },
    {
      title: 'European Medicines Agency, "Skycovion: withdrawal of the marketing authorisation application"',
      url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/skycovion',
      detail:
        'SK Chemicals GmbH withdrew the application on 1 September 2023, published 15 September 2023, page last updated 22 January 2025; the company cited commercial reasons. At withdrawal the EMA had unresolved concerns about the quality of the medicine and about the validation of the tests used to measure the immune response, considered a conditional marketing authorisation inappropriate, and its provisional opinion was that the vaccine could not have been authorised. The vaccine was never authorised in the EU. Read 12 December 2026.',
    },
    {
      title: 'Wikipedia, "NL-201"',
      url: 'https://en.wikipedia.org/wiki/NL-201',
      detail:
        'A de novo designed immunotherapy candidate first designed at the Institute for Protein Design, descended from neoleukin-2/15 (Nature, January 2019), developed by Neoleukin Therapeutics. Phase 1 first-in-human trial in relapsed or refractory cancer began 5 May 2021 (NCT04659629); combination trial with pembrolizumab announced January 2022; Neoleukin announced discontinuation of NL-201 in November 2022.',
    },
    {
      title:
        'Preprint: "De Novo Design of Ultrahigh-Affinity Miniproteins Targeting PD-L1 for Non-Invasive Imaging: Preclinical Validation and First-in-Human Study", medRxiv 2025.08.08.25333138',
      url: 'https://www.medrxiv.org/content/10.1101/2025.08.08.25333138v1',
      detail:
        'De novo miniprotein PD-L1-3, about 79 amino acids (roughly 9.43 kDa), designed against the PD-1/PD-L1 interface with PatchDock, RIFdock, Rosetta FastDesign and motif grafting; Kd 1.15 pM by biolayer interferometry, confirmed by surface plasmon resonance, with no experimental affinity optimisation; X-ray structure at 1.77 Å matching the design model to 0.564 Å Cα r.m.s.d.; other designs at 817 pM, 29.9 nM and 275 nM. First-in-human PET/CT study of [⁶⁸Ga]Ga-THP-PD-L1-3 (NCT06383598) in three patients with lung adenocarcinoma or cutaneous squamous cell carcinoma, enrolled 1 April to 31 May 2024; tumour signal visible from 300 s and sustained to 3 h, SUVmax at 3 h of 8.8, 6.8 and 1.4-1.8; no related adverse events reported. Not peer reviewed; the "highest-affinity protein binder achieved directly by computational design" claim is the authors\' own.',
    },
    {
      title: 'Institute for Protein Design, "Teaching AI to build antibodies from scratch" (5 November 2025)',
      url: 'https://www.ipd.uw.edu/2025/11/rfantibody-in-nature',
      detail:
        'RFantibody, a version of RFdiffusion trained to design antibody variable regions including both heavy and light chains, published as Bennett et al., "Atomically accurate de novo design of antibodies with RFdiffusion", Nature. Designed binders to a Clostridioides difficile toxin had mid-nanomolar affinity and retained potency as full IgG; four of five designs examined by electron microscopy matched the predicted structure and binding site. The page gives no overall success rate or number of designs tested. Baker, Watson and Bennett co-founded Xaira Therapeutics, which has licensed the technology.',
    },
    {
      title: 'The Nobel Prize in Chemistry 2024',
      url: 'https://www.nobelprize.org/prizes/chemistry/2024/summary/',
      detail: 'One half to David Baker "for computational protein design".',
    },
  ],
  media: ['rfdiffusion-seminar-watson'],
}
