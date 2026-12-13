import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * Identify: selectivity and off-target effects.
 *
 * Local constants with sources (full citations in `sources`):
 * - Anastassiadis et al. 2011: 178 kinase inhibitors against 300 kinases in duplicate, over 100,000 functional
 *   assays; the panel covers the intended targets of 87.6% of the compounds; only 14 kinases in the panel were not
 *   inhibited by any compound; Gini score 0 (uniform) to 1 (single target); staurosporine and analogues the most
 *   promiscuous; glycyl-H-1152 Gini 0.738; the most uni-specific compound inhibited EGFR >94% and its next target
 *   22%; high affinity defined as Kd < 100 nM, low affinity > 1 µM.
 * - Davis et al. 2011: 72 inhibitors against 442 kinases, more than 80% of the human catalytic protein kinome;
 *   type II inhibitors more selective as a class than type I.
 * - hERG: KCNH2 encodes the Kv11.1 alpha subunit, four subunits form the pore, carrying the repolarising IKr
 *   current; block causes QT prolongation and torsades de pointes; a larger inner vestibule gives many drug classes
 *   room to bind; thioridazine withdrawn by its manufacturer for this reason.
 * - Terfenadine: marketed 1985 (Seldane); FDA report on arrhythmia risk with macrolides and ketoconazole June 1990;
 *   black box July 1992; FDA recommended market removal January 1997; withdrawn late 1997; prodrug almost completely
 *   metabolised by CYP3A4 to fexofenadine, which does not block hERG; protein binding 70%, half-life 3.5 h.
 * - EGFR inhibitors: papulopustular rash of upper trunk and face in 60-90% of patients; EGFR highly expressed in
 *   basal keratinocytes and hair follicles; keratinocyte-specific EGFR knockout mice show similar skin changes.
 * - FDA inhibitor classes: strong >= 5-fold AUC increase, moderate >= 2-fold, weak 1.25- to 2-fold.
 */
const KINASE_PANEL_COMPOUNDS = 178
const KINASE_PANEL_KINASES = 300
const UNTOUCHED_KINASES = 14
const EGFR_RASH_LOW = 60
const EGFR_RASH_HIGH = 90

/** Kinds of unwanted effect, for the classification problem. */
const TOXICITY_KINDS = [
  {
    story: 'a kinase inhibitor also blocks the hERG potassium channel, lengthening the heart\'s electrical recovery',
    kind: 'off-target: the drug binds a protein it was not designed for',
  },
  {
    story: 'an EGFR inhibitor causes an acne-like rash, because skin keratinocytes need EGFR signalling too',
    kind: 'on-target in the wrong tissue: the intended target does a second job elsewhere',
  },
  {
    story: 'an anti-cancer antibody against a surface protein also depletes the healthy cells that carry it',
    kind: 'on-target in the wrong tissue: the intended target does a second job elsewhere',
  },
  {
    story: 'a drug is harmless itself but its liver metabolite binds covalently to proteins in the liver',
    kind: 'metabolite toxicity: the problem is a molecule the body made, not the one you dosed',
  },
  {
    story: 'a drug is safe alone but toxic when a second drug blocks the enzyme that clears it',
    kind: 'an exposure problem: selectivity was adequate at the intended concentration and not at the one reached',
  },
]

export const identify: Topic = {
  id: 'l9-identify',
  level: 9,
  unit: 'pharmacology',
  title: 'Identify: selectivity and off-target effects',
  summary:
    'Selectivity is a ratio, it only bites through occupancy, and it is a statement about a concentration; change the exposure and a safe drug becomes a lethal one.',
  prereqs: ['l9-pharmacology'],
  minutes: 22,
  why: `Imagine two locks that accept the same key, one reluctantly. How much protection does that reluctance
offer when keys are everywhere? A binding curve turns this question into a comparison at a specific
concentration.`,
  body: [
    {
      kind: 'text',
      md: `In 1985 the first non-sedating antihistamine reached the American market: terfenadine, sold as Seldane, for
hay fever. It was a commercial success. By June 1990 the FDA was reporting that patients taking it together with
certain antibiotics or antifungals were developing dangerous heart rhythms; a black box warning followed in July
1992; in January 1997 the FDA recommended taking it off the market, and it was withdrawn later that year.

Nothing was wrong with terfenadine's selectivity for histamine receptors. What was wrong was an assumption about
concentration, and this topic is about how that happens.`,
    },
    {
      kind: 'text',
      md: `## Selectivity is a ratio, and a ratio does nothing by itself

Level 8 gave the arithmetic: a drug with $K_i = 2$ nM for its target and 500 nM for something else has a 250-fold
selectivity ratio, and at 20 nM free concentration occupies 91% of the target and 3.8% of the other.

The point to internalise is that the ratio is not the safety margin. **What matters is the pair of occupancies at
the exposure the patient actually gets**, and occupancy saturates on the target while it keeps climbing on the
off-target. For the example above, moving from 90% to 99% target occupancy takes free concentration
from 18 to 198 nM. The off-target occupancy rises from $18/(18+500)$ to $198/(198+500)$, about **3.5% to 28%**.
Its rise is less than elevenfold because the second protein also begins to saturate.

So a selectivity ratio should always be read with two further questions: what free concentration does the dose
reach, and how much occupancy of the off-target is tolerable? Some off-targets tolerate 50%; the hERG channel below
tolerates very little.`,
    },
    { kind: 'sim', sim: 'michaelis-menten', caption: 'Switch the competitive inhibitor on and off. The apparent IC50 of a competitive inhibitor shifts with substrate concentration, so a selectivity ratio measured at one substrate level is not the ratio inside a cell. Selectivity is a property of a measurement as much as of a molecule.' },
    {
      kind: 'check',
      prompt: `A drug binds its intended target much more tightly than a second protein. At very high free concentration,
can both proteins end up mostly occupied?`,
      explanation: `Yes. In the simple binding model, concentrations far above both binding constants bring both occupancies
close to full. The ratio of binding constants stays the same even as the difference in occupancy shrinks.`,
    },
    {
      kind: 'text',
      md: `## How promiscuous molecules really are

The honest answer comes from panels. In one study, **${KINASE_PANEL_COMPOUNDS} kinase inhibitors** were tested
against **${KINASE_PANEL_KINASES} recombinant protein kinases** in duplicate, over 100,000 separate activity
measurements, with a panel covering the intended targets of 87.6% of the compounds. The headline result is one
sentence: only **${UNTOUCHED_KINASES}** of the ${KINASE_PANEL_KINASES} kinases were not inhibited by *any* of the
compounds tested.

A second study profiled 72 inhibitors against **442 kinases**, more than 80% of the human catalytic protein kinome,
and found that type II inhibitors (which bind a kinase in its inactive shape) are as a class more selective than
type I (which bind the active shape), with exceptions.

Because a single ratio hides this, panels are summarised by a spread statistic. The **Gini score** runs from 0, when
a compound inhibits every kinase in the panel equally, to 1, when it hits one and nothing else. Staurosporine, a
natural product used as a laboratory kinase poison, and its analogues sit at the bottom. The most single-target
compound in the panel inhibited EGFR by over 94% and its next-best kinase by 22%.

The authors of that panel note that the Gini score is strongly influenced by the concentration the screen was run at,
which is the same point as the key callout below: raise the concentration and every compound looks less
selective.

That is the background reality. There are about 500 human protein kinases and they all bind ATP in a pocket of the
same shape (Level 1), so a molecule that fits one ATP pocket is a candidate for many. Selectivity is achieved, not
assumed.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Only ${UNTOUCHED_KINASES} of ${KINASE_PANEL_KINASES} kinases escaped every one of
${KINASE_PANEL_COMPOUNDS} inhibitors.** When a programme claims selectivity, the question is "against what panel,
at what concentration?", and the answer should be a table, not an adjective.`,
    },
    {
      kind: 'text',
      md: `## The antitarget: hERG

Some off-targets are so dangerous that the whole industry screens against them before anything else. The most famous
is **hERG**, a potassium channel: four copies of the Kv11.1 protein, encoded by the gene *KCNH2*, assemble into a
pore in heart muscle cells. Its job is to carry the current (called $I_{Kr}$) that resets the electrical state of
the cell after each beat.

Block it and the reset is delayed. On an electrocardiogram that shows up as a longer **QT interval**, and a
sufficiently long one can tip into **torsades de pointes**, a ventricular rhythm that can be fatal.

hERG is also unusually easy to hit by accident, because its inner vestibule, the chamber just below the pore, is
larger than in most channels and gives many chemical classes room to sit. It is therefore treated as an
**antitarget**: a protein a drug must be shown *not* to engage. Thioridazine, an antipsychotic, was withdrawn by its
manufacturer for exactly this.

This is also where terfenadine's story resolves. Terfenadine blocks hERG. Normally that does not matter, because
terfenadine is a **prodrug**: a molecule that only becomes the active drug after the body modifies it. CYP3A4
converts almost all of it on the first pass, so little parent compound ever circulates, and the active product,
fexofenadine, does not block hERG. Give a strong CYP3A4 inhibitor (erythromycin, an azole antifungal, grapefruit
juice) and the conversion stalls, the parent drug accumulates, and the hERG block becomes real. Fexofenadine was
then marketed in its own right and is still sold.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Selectivity is a statement about a concentration.** A compound with a 100-fold margin is selective at the
intended exposure and not selective at 100 times it. Everything that changes exposure, an enzyme inhibitor, kidney
failure, a drug-metabolising variant, a missed dose followed by two at once, is a selectivity problem in disguise.`,
    },
    {
      kind: 'text',
      md: `## On-target in the wrong place

Not every unwanted effect is an off-target. Often the drug does exactly what it was designed to do, to a cell that
needed the target.

The clean example is the **EGFR** inhibitors. EGFR, the epidermal growth factor receptor, drives the growth of
certain lung and colon cancers, which is the reason to block it. It is also expressed at high levels in basal
keratinocytes (the dividing cells at the bottom of the epidermis) and in hair follicles, which need it. Blocking it
produces an acne-like **papulopustular rash** on the face and upper trunk in **${EGFR_RASH_LOW} to
${EGFR_RASH_HIGH}%** of patients, with dry itchy skin in 12-16% and skin infections in 38-70%. Mice engineered to
lack EGFR only in keratinocytes develop similar skin changes, which is good evidence the rash is on-target.

The distinction matters because the two have different fixes. An off-target effect can be engineered away: find a
molecule with a better ratio. On-target toxicity in another tissue cannot, because the ratio is 1 by construction.
The only remedies are to deliver the drug where you want it (the previous topic), to exploit a difference between
the tissues (a mutant form of the target, as with the KRAS G12C cysteine in Level 8), or to accept the effect.

Two more categories worth naming. **Metabolite toxicity**: the molecule you dosed is fine and something the liver
made from it is not. And **exposure toxicity**, which is the terfenadine case: nothing is wrong with the molecule at
all.`,
    },
    {
      kind: 'text',
      md: `## Safety margins, and how they evaporate

A margin is a ratio of exposures: the exposure at which something unwanted appears, divided by the exposure needed
for the wanted effect. It can be expressed in doses, in plasma concentrations, or, most informatively, in
occupancies.

Now look at the previous topic's regulatory table again, in this light.

| What happened | Effect on exposure | A margin of 5 becomes |
|---|---|---|
| a weak CYP3A4 inhibitor | 1.25- to 2-fold | 2.5 to 4 |
| a moderate inhibitor | at least 2-fold | at most 2.5 |
| a strong inhibitor | at least 5-fold | **1 or less** |

A margin of 5 is comfortable on paper and is wiped out exactly by one strong enzyme inhibitor. This is why a safety
assessment is not finished when the panel comes back clean: it is finished when you know what the exposure can do.

**How selectivity is actually improved.** Four routes, in rough order of how much they buy:

- **Exploit a chemical difference the target has and others do not**, such as a cysteine present only in the mutant
  protein, which lets a covalent drug be selective by reactivity rather than by shape (Level 8's sotorasib).
- **Bind somewhere other than the conserved site.** Allosteric pockets are much less alike across a family than ATP
  pockets are.
- **Use structural biology to design against the differences**, now that a structure or a confident prediction is
  available for most human proteins (Level 8).
- **Screen broadly and early.** A panel run on a hundred compounds at the start costs almost nothing compared with
  discovering a liability in phase 2.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Three traps. $IC_{50}$ belongs to an assay: for a competitive inhibitor it rises with substrate as
$IC_{50} = K_i(1 + [S]/K_M)$, so a ratio measured biochemically need not survive in a cell. A clean panel is
evidence about the proteins on the panel and nothing else; the rest of the proteome was not tested. And
selectivity measured at a concentration nobody will ever reach is not a safety argument.`,
    },
  ],
  worked: {
    problem: `A kinase inhibitor has $K_d = 2$ nM for its target and 3,000 nM for hERG. The dose is set to give a free
concentration of 18 nM. (a) What are the two occupancies? (b) The patient starts a strong CYP3A4 inhibitor that
raises exposure fivefold. What are the occupancies now? (c) What free concentration would put hERG occupancy at 10%,
and how many times the intended exposure is that?`,
    steps: [
      '(a) Target: $18/(18+2) = 0.90$, so 90%. hERG: $18/(18+3000) = 0.0060$, so 0.60%.',
      '(b) At 90 nM: target $90/92 = 0.978$ (97.8%); hERG $90/3090 = 0.0291$ (2.9%).',
      '(c) 10% occupancy needs $c = K_d \\times 0.1/0.9 = 3000/9 = 333$ nM, which is $333/18 = 18.5$ times the intended exposure.',
    ],
    answer: `90% and 0.6% as designed; 97.8% and 2.9% with the interaction; and hERG reaches 10% at about 18 times
the intended exposure. Read the three answers together. The 1,500-fold selectivity ratio converts into an
exposure margin of only about 18, because the drug is already dosed nine times above its target $K_d$ to get 90%
block. **Dosing high above $K_d$ spends your selectivity.** That is the trade at the centre of this topic, and it
is why a programme that can achieve its effect at 50% occupancy is in a much stronger position than one that needs
99%.`,
  },
  problems: [
    {
      id: 'two-occupancies',
      make(rng) {
        const kd = rng.pick([0.5, 2, 5, 20])
        const off = rng.pick([200, 500, 3000, 10000])
        const c = rng.pick([2, 10, 18, 50, 200])
        const pOn = c / (c + kd)
        const pOff = c / (c + off)
        return {
          kind: 'numeric',
          prompt: `A drug has $K_d = ${kd}$ nM for its target and $${off}$ nM for an off-target. At a free
concentration of ${c} nM, what percentage of the **off-target** is occupied?`,
          answer: pOff * 100,
          unit: '%',
          solution: `$p = ${c}/(${c} + ${off}) = ${fmt(pOff)}$, i.e. ${fmt(pOff * 100)}%. Target occupancy at the same
concentration is ${fmt(pOn * 100)}%.`,
        }
      },
    },
    {
      id: 'exposure-margin',
      make(rng) {
        const kd = rng.pick([1, 2, 5])
        const off = rng.pick([500, 1000, 3000])
        const targetOcc = rng.pick([0.8, 0.9, 0.95])
        const tolerated = rng.pick([0.05, 0.1, 0.2])
        const cNeeded = (kd * targetOcc) / (1 - targetOcc)
        const cLimit = (off * tolerated) / (1 - tolerated)
        const margin = cLimit / cNeeded
        return {
          kind: 'numeric',
          prompt: `A drug has $K_d = ${kd}$ nM for its target and $${off}$ nM for an off-target. It must occupy
${Math.round(targetOcc * 100)}% of the target, and no more than ${Math.round(tolerated * 100)}% of the off-target is
tolerable. By what factor can the exposure rise above the therapeutic level before the off-target limit is reached?`,
          answer: margin,
          solution: `Needed: $c = K_d \\, p/(1-p) = ${fmt(cNeeded)}$ nM. Limit:
$c = ${off} \\times ${fmt(tolerated / (1 - tolerated))} = ${fmt(cLimit)}$ nM. Margin
$= ${fmt(cLimit)}/${fmt(cNeeded)} = ${fmt(margin)}$. Note how much smaller this is than the raw selectivity ratio
$${off}/${kd} = ${fmt(off / kd)}$: dosing above $K_d$ spends selectivity.`,
          hint: 'Turn each occupancy into a concentration with $c = K_d \\, p/(1-p)$, then divide.',
        }
      },
    },
    {
      id: 'ratio-needed',
      make(rng) {
        const targetOcc = rng.pick([0.9, 0.95, 0.99])
        const tolerated = rng.pick([0.01, 0.05, 0.1])
        const ratio = (targetOcc / (1 - targetOcc)) * ((1 - tolerated) / tolerated)
        return {
          kind: 'numeric',
          prompt: `A drug must occupy ${(targetOcc * 100).toFixed(0)}% of its target while occupying no more than
${(tolerated * 100).toFixed(0)}% of an off-target, at the same concentration. What is the minimum selectivity ratio
$K_{d,\\text{off}}/K_{d,\\text{target}}$ needed?`,
          answer: ratio,
          solution: `At one concentration $c$: $c = K_{d,t} \\, ${fmt(targetOcc / (1 - targetOcc))}$ and
$c = K_{d,o} \\, ${fmt(tolerated / (1 - tolerated))}$. Dividing,
$K_{d,o}/K_{d,t} = ${fmt(targetOcc / (1 - targetOcc))} / ${fmt(tolerated / (1 - tolerated))} = ${fmt(ratio)}$.`,
          hint: 'Both occupancies happen at the same concentration; eliminate it.',
        }
      },
    },
    {
      id: 'margin-after-inhibitor',
      make(rng) {
        const margin = rng.pick([3, 5, 10, 30, 100])
        const classes = [
          { label: 'a weak CYP3A4 inhibitor', fold: 1.5 },
          { label: 'a moderate CYP3A4 inhibitor', fold: 2.5 },
          { label: 'a strong CYP3A4 inhibitor', fold: 6 },
        ]
        const chosen = rng.pick(classes)
        const left = margin / chosen.fold
        return {
          kind: 'numeric',
          prompt: `A drug has a ${margin}-fold exposure margin to its toxic threshold. The patient starts
${chosen.label}, which raises the drug's exposure ${chosen.fold}-fold. What margin is left?`,
          answer: left,
          solution: `$${margin}/${chosen.fold} = ${fmt(left)}$. ${left < 1 ? 'Below 1: the patient is now above the toxic exposure.' : 'Still above 1, but a margin this thin is usually managed by halving the dose or avoiding the pair.'}`,
        }
      },
    },
    {
      id: 'panel-escape',
      make(rng) {
        const panel = rng.pick([300, 442, 468])
        const untouched = rng.pick([14, 22, 40])
        const fraction = untouched / panel
        return {
          kind: 'numeric',
          prompt: `A panel of ${panel} kinases is screened against a large set of inhibitors, and ${untouched} of the
kinases are not inhibited by any compound in the set. What percentage of the panel is that?`,
          answer: fraction * 100,
          unit: '%',
          solution: `$${untouched}/${panel} = ${fmt(fraction)}$, i.e. ${fmt(fraction * 100)}%. In the published study
only 14 of 300 kinases escaped all 178 compounds, which is the empirical case against assuming selectivity.`,
        }
      },
    },
    {
      id: 'ic50-shift',
      make(rng) {
        const ki = rng.pick([2, 10, 50])
        const km = rng.pick([10, 100, 500])
        const s = rng.pick([10, 100, 1000, 5000])
        const ic50 = ki * (1 + s / km)
        return {
          kind: 'numeric',
          prompt: `A competitive inhibitor has $K_i = ${ki}$ nM against an enzyme with $K_M = ${km}$ µM. Inside the
cell the substrate sits at ${s} µM. Using $IC_{50} = K_i(1 + [S]/K_M)$, what apparent $IC_{50}$, in nM, would a
cellular assay report?`,
          answer: ic50,
          unit: 'nM',
          solution: `$IC_{50} = ${ki}(1 + ${s}/${km}) = ${ki} \\times ${fmt(1 + s / km)} = ${fmt(ic50)}$ nM, against a
biochemical $K_i$ of ${ki} nM. The molecule has not changed; the assay has.`,
        }
      },
    },
    {
      id: 'classify-toxicity',
      make(rng) {
        const chosen = rng.pick(TOXICITY_KINDS)
        const options = [
          'off-target: the drug binds a protein it was not designed for',
          'on-target in the wrong tissue: the intended target does a second job elsewhere',
          'metabolite toxicity: the problem is a molecule the body made, not the one you dosed',
          'an exposure problem: selectivity was adequate at the intended concentration and not at the one reached',
        ]
        return {
          kind: 'choice',
          prompt: `Classify this problem: ${chosen.story}.`,
          options,
          correct: options.indexOf(chosen.kind),
          solution: `This is **${chosen.kind}**. The classification decides the fix: an off-target liability can be
engineered out of the molecule, on-target toxicity in another tissue cannot, and an exposure problem is solved by
changing the dose or the co-medication rather than the chemistry.`,
        }
      },
    },
    {
      id: 'why-herg',
      make() {
        return {
          kind: 'choice',
          prompt: `Why is hERG screened against in essentially every small-molecule programme, rather than being
treated as one off-target among thousands?`,
          options: [
            'Blocking it delays the electrical reset of heart muscle, which can cause a fatal rhythm, and its unusually roomy inner vestibule makes many unrelated chemical classes bind it.',
            'It is the most abundant protein in the human heart.',
            'It is the target of most cardiovascular drugs, so blocking it causes interactions.',
            'Its structure is unknown, so the risk cannot be predicted any other way.',
          ],
          correct: 0,
          solution: `Consequence and promiscuity together. The consequence (torsades de pointes) is potentially fatal
at low occupancy, and the channel's large inner vestibule accommodates many drug classes, so it is treated as an
antitarget to be excluded rather than a risk to be weighed.`,
        }
      },
    },
    {
      id: 'terfenadine-lesson',
      make() {
        return {
          kind: 'choice',
          prompt: `Terfenadine was selective for histamine receptors, and the body converted almost all of it to a
metabolite that was harmless. What went wrong?`,
          options: [
            'A co-administered CYP3A4 inhibitor stopped the conversion, so the parent drug accumulated to concentrations at which its hERG block mattered.',
            'The metabolite turned out to block hERG after all.',
            'The drug lost selectivity for histamine receptors over time.',
            'Patients took doses far above the label.',
          ],
          correct: 0,
          solution: `An exposure problem, not a molecule problem. The safety case rested on near-complete first-pass
conversion by one enzyme, and inhibiting that enzyme removed the safety case. The active metabolite, fexofenadine,
was then sold in its own right and does not block hERG.`,
        }
      },
    },
    {
      id: 'improve-selectivity',
      make(rng) {
        const start = rng.int(0, 1)
        return {
          kind: 'order',
          prompt: 'Put these steps of a selectivity campaign in the order a programme would normally run them.',
          items: [
            'define the antitargets the molecule must not engage, hERG among them',
            'measure the lead series against a broad panel of related proteins',
            'use a structure of the target to design against the differences from its relatives',
            'measure target engagement and off-target engagement in cells, where substrate competition applies',
            'establish in animals the exposure at which the off-target effect appears, and so the margin',
          ].slice(start, start + 4),
          solution: `Antitargets first, because they are cheap to screen and expensive to discover late; then panels;
then structure-guided redesign; then cells, where $IC_{50}$ shifts; then an exposure margin in vivo, which is the
number that actually governs the dose.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Anastassiadis, Deacon, Devarajan, Ma & Peterson (2011), "Comprehensive assay of kinase catalytic activity reveals features of kinase inhibitor selectivity", Nature Biotechnology 29:1039-1045',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3230241/',
      detail:
        '178 kinase inhibitors profiled in duplicate against a panel of 300 recombinant protein kinases, over 100,000 independent functional assays; the panel includes the intended targets of 87.6% of the compounds; only 14 kinases in the panel were not inhibited by any compound tested; Gini score on a scale of 0 (inhibition spread equally) to 1 (one kinase only), needing no arbitrary hit threshold but strongly influenced by the screening concentration; staurosporine and analogues had the lowest Gini scores; glycyl-H-1152 the most selective ROCK inhibitor at Gini 0.738; the most uni-specific compound inhibited EGFR by >94% and its next target by 22%; high affinity defined as Kd stronger than 100 nM, low affinity weaker than 1 µM.',
    },
    {
      title: 'Davis et al. (2011), "Comprehensive analysis of kinase inhibitor selectivity", Nature Biotechnology 29:1046-1051',
      url: 'https://www.nature.com/articles/nbt.1990',
      detail:
        '72 kinase inhibitors tested against 442 kinases, covering more than 80% of the human catalytic protein kinome; type II inhibitors more selective as a class than type I, with important exceptions; selective inhibitors exist for most of the kinases targeted.',
    },
    {
      title: 'Wikipedia, "hERG"',
      url: 'https://en.wikipedia.org/wiki/HERG',
      detail:
        'KCNH2 encodes the Kv11.1 alpha subunit; four identical subunits form the pore; carries the repolarising IKr current of the cardiac action potential; inhibition by drugs or rare mutations can cause long QT syndrome and torsades de pointes, so hERG inhibition is treated as an antitarget in drug development; a main reason many drug classes block it is the channel\'s larger inner vestibule; thioridazine was withdrawn by its manufacturer for severe QTc prolongation through hERG block; terfenadine and astemizole are listed among drugs that block it; amiodarone blocks hERG and prolongs QT without causing torsades.',
    },
    {
      title: 'Wikipedia, "Terfenadine"',
      url: 'https://en.wikipedia.org/wiki/Terfenadine',
      detail:
        'Marketed in the US as Seldane in 1985, the first non-sedating antihistamine; FDA report on arrhythmia risk with concomitant macrolide antibiotics and ketoconazole June 1990; black box warning July 1992; FDA recommended removal from the market January 1997; withdrawn late 1997 after Allegra-D (fexofenadine) was approved; a prodrug almost completely metabolised by hepatic CYP3A4 to fexofenadine, which does not block hERG; inhibitors such as erythromycin, ketoconazole and grapefruit slow the conversion so the parent drug accumulates; protein binding 70%, elimination half-life 3.5 h, molar mass 471.685 g/mol.',
    },
    {
      title: 'Lacouture-type review of EGFR-inhibitor skin toxicity (PMC4905346)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4905346',
      detail:
        'EGFR expressed at high levels in basal keratinocytes and hair follicles, comparable with tumour cells, and in basal cells of the interfollicular epidermis and eccrine glands; papulopustular rash of the upper trunk and face in 60-90% of patients, dry itchy skin 12-16%, microbial infections 38-70% (elsewhere "up to 40% developed infections"); mice lacking EGFR in keratinocytes develop similar skin changes; proposed mechanisms include altered chemokine production, impaired keratinocyte differentiation and reduced antimicrobial peptide production; severity is dose-dependent and the exact triggering cell type remains unclear.',
    },
    {
      title: 'Wikipedia, "CYP3A4"',
      url: 'https://en.wikipedia.org/wiki/CYP3A4',
      detail:
        'FDA interaction classes: strong inhibitor at least a 5-fold increase in plasma AUC or more than 80% decrease in clearance; moderate at least 2-fold or 50-80%; weak 1.25- to 2-fold or 20-50%; grapefruit juice a potent inhibitor with effects lasting 3-7 days, and a possible fatal interaction with astemizole or terfenadine.',
    },
  ],
}
