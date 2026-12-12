import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Lac repressor parameters (Razo-Mejia et al., Cell Systems 2018, building on Garcia & Phillips, PNAS 2011):
 * N_NS = 4.6e6 non-specific sites (genome length in bp); operator binding energies in kT; MWC induction constants.
 * R counts repressor dimers per cell.
 */
const N_NS = 4.6e6
const OPERATORS = [
  { name: 'O1', energy: -15.3 },
  { name: 'O2', energy: -13.9 },
  { name: 'O3', energy: -9.7 },
]
const K_A = 139 // µM, IPTG dissociation constant of the active repressor
const K_I = 0.53 // µM, of the inactive repressor
const D_EPS_AI = 4.5 // kT, energy of the inactive state above the active one

const foldChange = (R: number, energy: number, pAct = 1) => 1 / (1 + pAct * (R / N_NS) * Math.exp(-energy))
const pActive = (c: number) => {
  const a = (1 + c / K_A) ** 2
  const i = Math.exp(-D_EPS_AI) * (1 + c / K_I) ** 2
  return a / (a + i)
}

export const lacOperon: Topic = {
  id: 'l4-lac-operon',
  level: 4,
  unit: 'genes',
  title: 'The lac operon: a cell that does logic',
  summary:
    'E. coli makes its lactose enzymes only when lactose is present and glucose is not; a model that counts where about ten repressors sit predicts the measured repression over nearly four orders of magnitude.',
  prereqs: ['l4-gene-regulation'],
  minutes: 22,
  why: `The lac operon is where gene regulation was discovered, and it is still the place where theory and measurement
meet most closely. It shows a bacterium combining two signals into one decision, and it shows that the binding physics of
Level 1, applied to about ten repressor molecules and one genome, predicts how strongly a gene is switched off. The same
operon, through its own positive feedback, becomes the first natural example of the memory topics later in this unit.`,
  body: [
    {
      kind: 'text',
      md: `**The problem.** *E. coli* prefers glucose. Given glucose and lactose together it eats the glucose first, pauses,
then switches to lactose; Jacques Monod called this two-phase growth *diauxie*. Making the enzymes for lactose costs
protein, so the cell should make them only when they pay: when lactose is there **and** glucose is not.

**The parts.** Three genes sit next to each other and are transcribed as one mRNA, a unit Jacob and Monod called an
**operon**:

| Gene | Product | Job |
|---|---|---|
| *lacZ* | β-galactosidase | splits lactose into glucose and galactose (and makes allolactose, the inducer) |
| *lacY* | lactose permease | pumps lactose into the cell |
| *lacA* | transacetylase | not needed to use lactose |

A separate gene, *lacI*, makes the **lac repressor**, a tetramer (two DNA-binding dimers) that binds operator sites at the
start of the operon.`,
    },
    {
      kind: 'text',
      md: `**Two inputs.**

- **Lactose, through the repressor.** With no lactose, the repressor sits on the main operator, O1, and blocks the
  promoter. When lactose arrives, some is converted to **allolactose**, which binds the repressor and shifts it to a shape
  that lets go of DNA. Lab work usually uses **IPTG**, an inducer the cell cannot break down, so its concentration stays fixed.
- **Glucose, through CAP.** The activator **CAP** (also called CRP) binds about 60 bp upstream of the start only when it
  carries the small molecule **cAMP**, and then helps RNA polymerase bind. cAMP is high when glucose uptake is low.

| Lactose | Glucose | Repressor | CAP-cAMP | Output |
|---|---|---|---|---|
| absent | either | on operator | either | very low |
| present | present | off | little | low |
| present | absent | off | bound | high |

Read as logic: **lactose AND NOT glucose**.`,
    },
    {
      kind: 'text',
      md: `Jacob and Monod deduced this arrangement from mutants, before anyone could purify a repressor, and published it in
1961. In 1965 they shared the Nobel Prize in Physiology or Medicine with André Lwoff for discoveries about the genetic
control of enzyme and virus synthesis.`,
    },
    { kind: 'media', id: 'lac-operon-ndsu' },
    {
      kind: 'text',
      md: `**Not quite a logic gate.** Setty, Mayo, Surette and Alon (2003) put a fluorescent reporter (the gene for green fluorescent protein, GFP, so that expression shows as glow)
behind the lac promoter
and measured it across about a hundred combinations of IPTG and cAMP. The surface had four plateaus, with heights in
roughly the ratio 1 : 2 : 4 : 14, rather than the two levels of an ideal AND gate. Their binding model
fitted a Hill coefficient of about 4 for IPTG binding the repressor (binding constant about 1.2 µM) and about 2 for cAMP
acting through CAP (about 1.8 mM of cAMP added to the medium). These are binding constants, not the IPTG level that gives
half the maximal expression, which is higher because nearly all the repressor must be freed (compare the 50 µM below). The
lac promoter is more intricate than a pure AND gate, lying between AND and OR; the next topic describes such input
functions in general.`,
    },
    {
      kind: 'text',
      md: `**Counting repressors.** A cell has only about ten lac repressor tetramers. Where are they? Most sit on the
rest of the chromosome, bound weakly and non-specifically. Garcia and Phillips (2011) turned this into a model with no
free parameters left after calibration, using exactly the counting from the lattice model of the Level 1 binding topic:

- Treat each of the $N_{NS} = 4.6 \\times 10^6$ base pairs of the genome as a possible non-specific binding spot, the
  equivalent of the lattice "boxes".
- Each of $R$ repressor dimers either sits on one of those spots or on the operator, where it is lower in energy by
  $\\Delta\\varepsilon$ (negative, in units of kT).

Comparing the weight of "operator occupied" with "operator empty" gives $(R/N_{NS})\\,e^{-\\Delta\\varepsilon/kT}$, and so
(when the polymerase binds the promoter only weakly):

$$\\text{fold-change} = \\frac{1}{1 + \\dfrac{R}{N_{NS}}\\, e^{-\\Delta\\varepsilon/kT}}.$$`,
    },
    {
      kind: 'text',
      md: `This is the simple-repression formula of the previous topic with $K_d$ replaced by an effective
$N_{NS}\\,e^{\\Delta\\varepsilon/kT}$ repressors per cell. The three natural operators differ in strength: fitted binding
energies are about −15.3 kT for O1, −13.9 kT for O2 and −9.7 kT for O3. Predicted fold-changes:

| Repressor dimers per cell | O1 | O2 | O3 |
|---|---|---|---|
| 22 | 0.045 | 0.16 | 0.93 |
| 260 | 0.0040 | 0.016 | 0.52 |
| 1740 | 0.00060 | 0.0024 | 0.14 |

Strains were built with repressor counts from 22 to 1740 dimers (Garcia and Phillips counted tetramers, 11 to 870;
Razo-Mejia and colleagues doubled them to dimers, since each dimer binds one operator) and every operator, and the measured fold-changes,
spanning nearly four orders of magnitude, fell on these curves. When repression is strong, each extra kT of binding
energy buys a factor of $e \\approx 2.7$ in repression.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Repression depends on two numbers: how many repressors there are, and how much they prefer their site over the
millions of other places on the genome. With about ten tetramers (about twenty dimers) and the main operator, *E. coli*
holds the lac genes about 20-fold down from this site alone; the extra operators, O2 and O3, which let one tetramer loop the
DNA, deepen it further.`,
    },
    {
      kind: 'text',
      md: `**Induction is allostery.** An inducer does not change the number of repressors; it changes how many are in the
DNA-binding shape. Razo-Mejia and colleagues (2018) described the repressor with the MWC model of allostery (named for Monod,
Wyman and Changeux): the protein flips between two shapes, and a bound inducer shifts the balance. Here there is an active
and an inactive state, the inactive one $\\Delta\\varepsilon_{AI} = 4.5$ kT higher in energy, two IPTG sites per dimer,
and IPTG binding the inactive state more tightly ($K_I = 0.53$ µM) than the active one ($K_A = 139$ µM). The active
fraction is

$$p_{act}(c) = \\frac{(1 + c/K_A)^2}{(1 + c/K_A)^2 + e^{-\\Delta\\varepsilon_{AI}/kT}(1 + c/K_I)^2},$$

and the fold-change becomes $1/[1 + p_{act}(c)\\,(R/N_{NS})\\,e^{-\\Delta\\varepsilon/kT}]$. With no IPTG about 99% of
repressors are active; with saturating IPTG about 0.13% are. For 260 dimers on O2 this predicts expression rising from
0.016 to about 0.93 of the unrepressed level, half-way at about 50 µM IPTG. Parameters fitted on one strain predicted the
induction curves of the others.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Fold-change" here is expression *with* repressor divided by expression *without* it, so small numbers mean strong
repression. Some papers report the inverse ("repression level" or "fold induction"); always check which.`,
    },
    {
      kind: 'text',
      md: `One more wire matters. LacY, the permease, is itself made from the operon, so an induced cell imports inducer
faster and stays induced. That positive feedback can make the operon remember its past, which is the subject of the
bistability topic.`,
    },
  ],
  worked: {
    problem: `A strain has 60 lac repressor dimers per cell and its only operator is O2 ($\\Delta\\varepsilon = -13.9$ kT).
Using $N_{NS} = 4.6 \\times 10^6$, what is the fold-change? How many dimers would be needed for the same repression on
the weak operator O3 ($-9.7$ kT)?`,
    steps: [
      '$e^{13.9} \\approx 1.08 \\times 10^6$, and $R/N_{NS} = 60/(4.6 \\times 10^6) = 1.30 \\times 10^{-5}$.',
      'Their product is $1.30 \\times 10^{-5} \\times 1.08 \\times 10^6 \\approx 14.1$, so fold-change $= 1/15.1 \\approx 0.066$.',
      'On O3 the same product needs $R = 14.1 \\times N_{NS}\\,e^{-9.7}$. $e^{9.7} \\approx 1.63 \\times 10^4$, so $R \\approx 14.1 \\times 4.6 \\times 10^6 / 1.63 \\times 10^4 \\approx 4000$ dimers.',
    ],
    answer: `Fold-change about 0.066 (15-fold repression). Matching it on O3 takes about 4000 dimers, $e^{4.2} \\approx 67$
times as many: 4.2 kT of binding energy is worth a 67-fold change in repressor number.`,
  },
  problems: [
    {
      id: 'fold-change',
      make(rng) {
        const R = rng.pick([22, 60, 124, 260, 1220, 1740])
        const op = rng.pick(OPERATORS)
        const fc = foldChange(R, op.energy)
        return {
          kind: 'numeric',
          prompt: `A strain has ${R} lac repressor dimers per cell and the operator ${op.name}, with binding energy
$\\Delta\\varepsilon = ${op.energy}$ kT. Using fold-change $= 1/(1 + (R/N_{NS})e^{-\\Delta\\varepsilon/kT})$ with
$N_{NS} = 4.6 \\times 10^6$, what is the fold-change?`,
          answer: fc,
          solution: `$e^{${-op.energy}} = ${fmt(Math.exp(-op.energy))}$; $R/N_{NS} = ${fmt(R / N_NS)}$. Product $= ${fmt((R / N_NS) * Math.exp(-op.energy))}$.
Fold-change $= 1/(1 + ${fmt((R / N_NS) * Math.exp(-op.energy))}) \\approx$ ${num(fc)}.`,
        }
      },
    },
    {
      id: 'repressors-needed',
      make(rng) {
        const op = rng.pick(OPERATORS)
        const target = rng.pick([0.5, 0.1, 0.05, 0.01])
        const R = (1 / target - 1) * N_NS * Math.exp(op.energy)
        return {
          kind: 'numeric',
          prompt: `How many repressor dimers per cell are needed to bring the fold-change of a promoter with operator ${op.name}
($\\Delta\\varepsilon = ${op.energy}$ kT) down to ${target}? Use $N_{NS} = 4.6 \\times 10^6$.`,
          answer: R,
          unit: 'dimers',
          solution: `Need $(R/N_{NS})e^{-\\Delta\\varepsilon/kT} = 1/${target} - 1 = ${fmt(1 / target - 1)}$.
$R = ${fmt(1 / target - 1)} \\times 4.6 \\times 10^6 \\times e^{${op.energy}} \\approx$ ${num(R)}.`,
        }
      },
    },
    {
      id: 'energy-from-data',
      make(rng) {
        const R = rng.pick([22, 60, 260, 1220])
        const op = rng.pick(OPERATORS)
        const fc = Number(foldChange(R, op.energy).toPrecision(2))
        const energy = -Math.log(((1 / fc - 1) * N_NS) / R)
        return {
          kind: 'numeric',
          prompt: `A strain with ${R} repressor dimers per cell shows a fold-change of ${fc} on an unknown operator. What binding energy
$\\Delta\\varepsilon$ (in kT, with its sign) does the model $1/(1 + (R/N_{NS})e^{-\\Delta\\varepsilon/kT})$ imply? Use
$N_{NS} = 4.6 \\times 10^6$.`,
          answer: energy,
          unit: 'kT',
          tolerance: 0.03,
          solution: `$e^{-\\Delta\\varepsilon/kT} = (1/${fc} - 1)\\,N_{NS}/R = ${fmt(1 / fc - 1)} \\times 4.6 \\times 10^6/${R} = ${fmt(((1 / fc - 1) * N_NS) / R)}$.
Taking logs, $\\Delta\\varepsilon \\approx$ ${num(energy)} kT (operator ${op.name} has ${op.energy} kT).`,
          hint: 'Rearrange for $e^{-\\Delta\\varepsilon/kT}$, then take the natural log.',
        }
      },
    },
    {
      id: 'induction',
      make(rng) {
        const c = rng.pick([1, 5, 10, 25, 50, 100, 250])
        const R = rng.pick([60, 260])
        const op = rng.pick(OPERATORS.slice(0, 2))
        const p = pActive(c)
        const fc = foldChange(R, op.energy, p)
        return {
          kind: 'numeric',
          prompt: `Model lac repressor induction with $p_{act}(c) = (1 + c/K_A)^2/[(1 + c/K_A)^2 + e^{-4.5}(1 + c/K_I)^2]$, where
$K_A = 139$ µM and $K_I = 0.53$ µM. A strain has ${R} dimers per cell and operator ${op.name} ($${op.energy}$ kT), and
fold-change $= 1/[1 + p_{act}(R/N_{NS})e^{-\\Delta\\varepsilon/kT}]$ with $N_{NS} = 4.6 \\times 10^6$. What is the fold-change at
${c} µM IPTG?`,
          answer: fc,
          solution: `$(1 + ${c}/139)^2 = ${fmt((1 + c / K_A) ** 2)}$; $e^{-4.5}(1 + ${c}/0.53)^2 = ${fmt(Math.exp(-D_EPS_AI) * (1 + c / K_I) ** 2)}$; so
$p_{act} = ${fmt(p)}$. Then $p_{act}(R/N_{NS})e^{${-op.energy}} = ${fmt(p * (R / N_NS) * Math.exp(-op.energy))}$ and fold-change $\\approx$ ${num(fc)}.`,
        }
      },
    },
    {
      id: 'logic',
      make() {
        return {
          kind: 'choice',
          prompt: 'Under which conditions does wild-type *E. coli* express the lac genes most strongly?',
          options: [
            'Lactose present and glucose absent: the repressor is released and CAP-cAMP activates the promoter.',
            'Lactose present and glucose present: both sugars signal that food is plentiful.',
            'Lactose absent and glucose absent: starvation releases every repressor in the cell.',
            'Glucose present and lactose absent: glucose is converted to allolactose, the inducer.',
          ],
          correct: 0,
          solution: `Full expression needs the repressor off (lactose → allolactose) and the activator on (low glucose → high cAMP
→ CAP-cAMP bound). With glucose present there is only a low, leaky level.`,
        }
      },
    },
    {
      id: 'induction-steps',
      make() {
        return {
          kind: 'order',
          prompt: 'A repressed cell with no glucose meets lactose. Put the events in order.',
          items: [
            'A few lactose molecules enter through the small number of permeases made by leaky expression.',
            'β-galactosidase converts some lactose into allolactose.',
            'Allolactose binds the repressor, shifting it to its inactive shape.',
            'The repressor falls off the operator and RNA polymerase, helped by CAP-cAMP, transcribes the operon.',
            'More permease is made, so lactose enters faster.',
          ],
          solution: `The inducer is made by the operon's own enzyme, and the permease it makes imports more lactose: a positive
feedback loop that the bistability topic returns to.`,
        }
      },
    },
    {
      id: 'why-iptg',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why do experiments on the lac operon usually induce it with IPTG rather than lactose?',
          options: [
            'IPTG binds the repressor like allolactose but is not broken down by β-galactosidase, so its concentration stays fixed.',
            'IPTG binds the operator DNA directly and pushes the repressor off.',
            'IPTG activates CAP, so it bypasses the need to remove glucose.',
            'Lactose cannot enter E. coli without IPTG present.',
          ],
          correct: 0,
          solution: 'IPTG is a gratuitous inducer: it acts on the repressor but is not consumed, so the input is a constant that the experimenter sets.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Nobel Prize in Physiology or Medicine 1965 (nobelprize.org)',
      url: 'https://www.nobelprize.org/prizes/medicine/1965/summary/',
      detail: 'François Jacob, André Lwoff and Jacques Monod, "for their discoveries concerning genetic control of enzyme and virus synthesis".',
    },
    {
      title: 'Wikipedia: Lac operon',
      url: 'https://en.wikipedia.org/wiki/Lac_operon',
      detail: 'lacZ, lacY, lacA and their products; LacI tetramer; allolactose inducer; IPTG not a substrate of β-galactosidase; CAP-cAMP site ≈ 60 bp upstream; cAMP inversely related to glucose transport; operators O1, O2 (+410), O3 (−90) and looping; Jacob & Monod, J. Mol. Biol. 1961; diauxie named by Monod.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the copy numbers of transcription factors?"',
      url: 'https://book.bionumbers.org/what-are-the-copy-numbers-of-transcription-factors/',
      detail: 'LacI ≈ 10 tetrameric copies per cell (≈ 10 nM).',
    },
    {
      title: 'Setty, Mayo, Surette & Alon (2003), "Detailed map of a cis-regulatory input function", PNAS 100:7702 (PMC164651)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC164651',
      detail: 'Lac promoter response to IPTG × cAMP: four plateaus, ratio ≈ 1:2:4:14 (GFP); fitted Hill coefficients ≈ 4 (IPTG) and ≈ 2 (cAMP); K_IPTG = 1.2 ± 0.2 µM (close to the measured IPTG-LacI dissociation constant, 1.3 µM) and K_cAMP = 1.8 mM are binding constants in the model, with the free-repressor fraction 1/(1 + (IPTG/K_IPTG)^m); 8 IPTG × 12 cAMP concentrations; more elaborate than a simple AND gate, and a few mutations could make it purer AND or OR.',
    },
    {
      title: 'Garcia & Phillips (2011), "Quantitative dissection of the simple repression input-output function", PNAS 108:12173 (PMC3141941)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3141941',
      detail: 'Thermodynamic model with N_NS ≈ 5 × 10⁶ non-specific sites (genome length); measured fold-change over nearly four orders of magnitude.',
    },
    {
      title: 'Razo-Mejia et al. (2018), "Tuning transcriptional regulation through signaling: a predictive theory of allosteric induction", Cell Systems 6:456 (arXiv 1702.07460)',
      url: 'https://ar5iv.labs.arxiv.org/html/1702.07460',
      detail: 'N_NS = 4.6 × 10⁶; R = 22, 60, 124, 260, 1220, 1740 dimers per cell ("R refers to the number of repressor dimers, twice the number of tetramers reported by Garcia and Phillips"); Δε: O1 −15.3, O2 −13.9, O3 −9.7 kT; MWC induction with n = 2 sites, Δε_AI = 4.5 kT, K_A = 139 µM, K_I = 0.53 µM; IPTG 0-5 mM.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 19, The Logic of Biological Switches (lac repressor and thermodynamic models)' },
  ],
}
