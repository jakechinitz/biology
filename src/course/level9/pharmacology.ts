import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * Dose, exposure and occupancy.
 *
 * Local constants with sources (full citations in `sources`):
 * - Imatinib: 493.615 g/mol, oral bioavailability 98%, protein binding 95%, CYP3A4, half-life 18 h (40 h for the
 *   active metabolite). (Wikipedia, "Imatinib")
 * - Atorvastatin: absolute bioavailability about 14% (12% in the infobox), protein binding >= 98%, volume of
 *   distribution about 381 L, half-life 14 h, 558.65 g/mol; LDL lowered 37.1-51.7% over 10-80 mg/day.
 * - Warfarin: bioavailability 79-100%, protein binding 99%, volume of distribution 8 L, 308.333 g/mol, active
 *   half-life 20-60 h; INR checked every 1-4 weeks, bleeding risk rises sharply above INR 4.5.
 * - Propranolol: oral bioavailability 25%, protein binding 90%, half-life ~4 h, 259.349 g/mol.
 * - Therapeutic index values: remifentanil 33,000:1, diazepam 100:1, cocaine 15:1, ethanol 10:1, paracetamol 10,
 *   digoxin about 2:1. (Wikipedia, "Therapeutic index")
 */
const IMATINIB_MW = 493.615
const ATORVASTATIN_VD_L = 381
const WARFARIN_VD_L = 8

/** Therapeutic index values for problems, with their drugs. */
const THERAPEUTIC_INDICES = [
  { drug: 'digoxin', ti: 2 },
  { drug: 'ethanol', ti: 10 },
  { drug: 'paracetamol (acetaminophen)', ti: 10 },
  { drug: 'cocaine', ti: 15 },
  { drug: 'diazepam', ti: 100 },
]

export const pharmacology: Topic = {
  id: 'l9-pharmacology',
  level: 9,
  unit: 'pharmacology',
  title: 'Dose, exposure and occupancy',
  summary:
    'A dose in milligrams becomes a free concentration in nanomolar becomes a fraction of target occupied; potency only matters through that chain, and the therapeutic window is where the chain has to land.',
  prereqs: ['l8-small-molecules', 'l1-binding'],
  minutes: 22,
  why: `A tablet label gives a mass. A target protein responds to the free concentration around it. How do you get
from one to the other, and why might doubling the first barely change the fraction of targets occupied?`,
  body: [
    {
      kind: 'text',
      md: `A patient swallows a 400 mg tablet. Somewhere in a cell, a protein has a pocket about one nanometre across,
and the question the whole of pharmacology exists to answer is: what fraction of those pockets is now blocked?

The two ends of that question are measured in different worlds. The dose is in milligrams of powder. The answer is a
dimensionless fraction set by Level 1's occupancy formula,

$$p = \\frac{c}{c + K_d}$$

where $c$ is the concentration of **free** drug where the target is. Getting from one to the other is four steps,
and each is a multiplication.`,
    },
    {
      kind: 'text',
      md: `## The four steps

**1. Dose to amount in the body.** Only the fraction that survives the journey counts. **Bioavailability** $F$ is
the fraction of an oral dose that reaches the bloodstream intact; the next two topics are about what sets it. It
ranges from almost everything to almost nothing: imatinib (Level 8's leukaemia kinase inhibitor) 98%, propranolol
(a beta-blocker for high blood pressure and tremor) 25%, atorvastatin (a statin, which lowers cholesterol) about
14%.

**2. Amount to concentration.** Divide by the **volume of distribution** $V_d$, the volume the drug behaves as
though it were dissolved in:

$$C = \\frac{F \\times \\text{dose}}{V_d}$$

$V_d$ is not a real volume. It is defined as whatever volume makes the arithmetic work, and it is often far larger
than a person: warfarin's (a blood thinner) is ${WARFARIN_VD_L} L, atorvastatin's about ${ATORVASTATIN_VD_L} L,
against a blood volume of 5 to 6 L. A large $V_d$ means most of the drug is out of the blood, bound to tissue.

**3. Total to free.** Most drugs travel stuck to plasma proteins, mainly **albumin** (the most abundant protein in
blood) for acidic and neutral drugs, and alpha-1-acid glycoprotein for basic ones. Bound drug is a passenger: only
the **unbound** fraction $f_u$ binds targets, and only the unbound fraction gets metabolised or excreted. Imatinib is
95% bound, so $f_u = 0.05$; warfarin is 99% bound, so $f_u = 0.01$.

**4. Free concentration to occupancy.** Convert mass per volume to molarity by dividing by the molar mass, then use
$p = c/(c + K_d)$.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `$$p = \\frac{c_{\\text{free}}}{c_{\\text{free}} + K_d}, \\qquad
c_{\\text{free}} = \\frac{f_u \\, F \\, D}{V_d \\, M}$$

with $D$ the dose, $M$ the molar mass. Four factors, each one able to cost an order of magnitude. A drug is a
compromise negotiated across all four, which is why the most potent molecule in a series is usually not the one that
goes forward.`,
    },
    { kind: 'sim', sim: 'binding-curve', caption: 'Set Kd to the value in the worked example and read occupancy off at the free concentration it computes. Then notice how little occupancy changes when the concentration doubles, once you are well above Kd.' },
    {
      kind: 'check',
      prompt: `Double the free concentration from a starting point equal to the binding constant. Does occupancy double
from half to full?`,
      explanation: `With two units of free drug for each unit of binding constant, the occupied fraction is two thirds. The
extra drug appears in both numerator and denominator. As sites fill, equal increases in concentration buy
smaller gains.`,
    },
    {
      kind: 'text',
      md: `## Worked through once, with real molecules' properties

Take a tablet of 400 mg, a molar mass of 500 g/mol (imatinib's is ${fmt(IMATINIB_MW, 4)}), a volume of distribution of
40 L, 98% binding to plasma proteins so $f_u = 0.02$, and a target with $K_d = 50$ nM.

| Step | Arithmetic | Result |
|---|---|---|
| dose in the body | $400 \\times 0.98$ | 392 mg |
| total concentration | $392 / 40$ | 9.8 mg/L |
| in molar units | $9.8$ mg/L $\\div\\, 500$ g/mol $= 0.0196$ mM | 19.6 µM |
| free | $\\times 0.02$ | 392 nM |
| occupancy | $392/(392+50)$ | **89%** |

Now change one factor at a time and watch what happens. Halve the bioavailability and occupancy falls to 80%.
Multiply $V_d$ by ten (the drug sits in fat rather than blood) and free concentration becomes 39 nM, occupancy 44%.
Make the drug 99.8% bound instead of 98% and free concentration becomes 39 nM again, with the same effect. Each
factor is worth the same kind of damage.`,
    },
    {
      kind: 'text',
      md: `## EC50 is not Kd

$K_d$ describes binding. What a clinician measures is a **response**, and the concentration giving half the maximum
response is the **EC50** (for a stimulator) or **IC50** (for an inhibitor). Two separate numbers describe a response
curve:

- **Potency**: the concentration needed. Lower EC50, more potent.
- **Efficacy**: $E_{max}$, the size of the response when you have as much drug as you like.

A drug can be extremely potent and have a small $E_{max}$, which usually makes it a bad drug, or modest in potency
with a full $E_{max}$, which usually makes it a fine one.

EC50 and $K_d$ are different quantities, and not just by a constant. EC50 depends on how much amplification lies
between the binding event and the measured response, on exposure time, on the cell type, on the species, and for a
competitive inhibitor on how much natural ligand is present. Level 8 gave the algebra for the last one:
$IC_{50} = K_i(1 + [S]/K_M)$. The practical rule is that **EC50 and IC50 belong to assays, and $K_d$ belongs to a
pair of molecules.**

A useful consequence of amplification: for many receptors, a small occupancy produces a full response, because the
cell has more receptors than it needs. Occupancy arithmetic tells you how much target is engaged, not how much
effect that buys. The two have to be measured separately.`,
    },
    {
      kind: 'text',
      md: `## The therapeutic window

Dose up and the wanted effect saturates while the unwanted effects keep growing. The **therapeutic window** is the
range of exposures above the first and below the second, and the **therapeutic index** is the ratio of the dose that
harms to the dose that works, conventionally $TD_{50}/ED_{50}$.

| Drug | Therapeutic index |
|---|---|
| remifentanil (an opioid used in anaesthesia) | 33,000:1 |
| diazepam | 100:1 |
| cocaine | 15:1 |
| ethanol | 10:1 |
| paracetamol (acetaminophen) | 10 |
| digoxin (a heart-failure and heart-rhythm drug) | about 2:1 |

Ratios like remifentanil's depend heavily on which endpoint was chosen and should not be read as clinical safety.
The end of the table is the part that changes practice: a ratio near 2 means the therapeutic and toxic doses nearly
touch, so the drug's **blood level is measured in the patient** rather than assumed from the dose. Warfarin is
managed this way, by a clotting measurement (the INR) checked every one to four weeks, with bleeding risk rising
sharply once the INR passes 4.5; lithium and theophylline are managed similarly.

Note where the window lives in the formula above. If you need to dose at $9 K_d$ to get 90% of the target, you are
also at $9K_d$ against every off-target, and the one with the weakest binding that still matters sets the ceiling.
That is the subject of *Identify*, later in this unit.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Occupancy gets expensive at the top.** $50\\%$ needs $c = K_d$; $90\\%$ needs $9K_d$; $99\\%$ needs
$99K_d$. Going from 90% to 99% is an elevenfold increase in exposure, taken by every off-target as well.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Occupancy has five inputs: the dose, the bioavailability, the volume of distribution, the unbound
fraction, and $K_d$. "Potent" is a statement about the last of them alone. A picomolar compound with $F = 0$, or one
that is 99.99% protein bound, or one whose target is inside a cell it cannot enter, delivers no occupancy at all. When a company
leads with potency, the question to ask is what free concentration the dose achieves and what multiple of $K_d$ that
is.`,
    },
  ],
  worked: {
    problem: `A drug has $K_d = 4$ nM for its target, molar mass 400 g/mol, oral bioavailability 60%, volume of
distribution 70 L, and is 90% bound to plasma proteins. (a) What free concentration does a 50 mg oral dose give at
its peak? (b) What target occupancy is that? (c) What dose would be needed for 95% occupancy?`,
    steps: [
      '(a) In the body: $50 \\times 0.6 = 30$ mg. Total concentration: $30/70 = 0.4286$ mg/L. Dividing mg/L by g/mol gives mmol/L: $0.4286/400 = 1.071 \\times 10^{-3}$ mM, which is $1.071$ µM. Free: $\\times 0.10 = 107$ nM.',
      '(b) $p = 107/(107 + 4) = 0.964$, so 96.4%.',
      '(c) 95% occupancy needs $c = 19 K_d = 76$ nM, which is *less* than the dose already gives. Scaling linearly, the dose needed is $50 \\times 76/107 = 35$ mg.',
    ],
    answer: `107 nM free, 96% occupancy, and only 35 mg would be needed for 95%. The interesting part is part (c):
this drug is dosed at 27 times its $K_d$, far up the flat part of the binding curve, so most of the dose is buying
almost no extra occupancy. That is usually deliberate: dosing well above $K_d$ makes occupancy insensitive to the
ups and downs of concentration between doses (the next topic), at the cost of giving every off-target the same
generous exposure.`,
  },
  problems: [
    {
      id: 'dose-to-free',
      make(rng) {
        const dose = rng.pick([10, 25, 50, 100, 200, 400])
        const F = rng.pick([0.2, 0.4, 0.6, 0.9])
        const vd = rng.pick([10, 40, 70, 200])
        const mw = rng.pick([300, 400, 500])
        const fu = rng.pick([0.01, 0.05, 0.1, 0.3])
        const freeNM = ((dose * F) / vd / mw) * 1e6 * fu
        return {
          kind: 'numeric',
          prompt: `A ${dose} mg oral dose of a drug with molar mass ${mw} g/mol has bioavailability ${F}, a volume of
distribution of ${vd} L, and an unbound fraction of ${fu} in plasma. What is the peak **free** concentration, in nM?`,
          answer: freeNM,
          unit: 'nM',
          solution: `In the body: $${dose} \\times ${F} = ${fmt(dose * F)}$ mg. Total concentration:
$${fmt(dose * F)}/${vd} = ${fmt((dose * F) / vd)}$ mg/L. Dividing mg/L by g/mol gives mmol/L, so
$${fmt((dose * F) / vd)}/${mw} = ${fmt((dose * F) / vd / mw)}$ mM, which is
$${fmt(((dose * F) / vd / mw) * 1e6)}$ nM in total. Free: $\\times ${fu} = ${fmt(freeNM)}$ nM.`,
          hint: 'Dose times F, divided by Vd, divided by molar mass, times the unbound fraction. Watch the units.',
        }
      },
    },
    {
      id: 'free-to-occupancy',
      make(rng) {
        const kd = rng.pick([0.5, 2, 4, 10, 40, 100])
        const free = rng.pick([1, 5, 20, 60, 300, 900])
        const p = free / (free + kd)
        return {
          kind: 'numeric',
          prompt: `The free concentration of a drug at its target is ${free} nM and its $K_d$ for that target is
${kd} nM. What percentage of the target is occupied?`,
          answer: p * 100,
          unit: '%',
          solution: `$p = ${free}/(${free} + ${kd}) = ${fmt(p)}$, i.e. ${fmt(p * 100)}%.`,
        }
      },
    },
    {
      id: 'invert-to-dose',
      make(rng) {
        const kd = rng.pick([1, 3, 10, 30])
        const target = rng.pick([0.8, 0.9, 0.95, 0.99])
        const needed = (kd * target) / (1 - target) // nM free
        const F = rng.pick([0.25, 0.5, 1.0])
        const vd = rng.pick([20, 50, 150])
        const mw = rng.pick([350, 450])
        const fu = rng.pick([0.02, 0.1, 0.5])
        // free_nM = dose_mg * F / vd / mw * 1e6 * fu  →  dose = free_nM * vd * mw / (F * fu * 1e6)
        const dose = (needed * vd * mw) / (F * fu * 1e6)
        return {
          kind: 'numeric',
          prompt: `A drug has $K_d = ${kd}$ nM, molar mass ${mw} g/mol, bioavailability ${F}, volume of distribution
${vd} L and unbound fraction ${fu}. What oral dose, in mg, gives a peak free concentration achieving
${Math.round(target * 100)}% target occupancy?`,
          answer: dose,
          unit: 'mg',
          solution: `${Math.round(target * 100)}% occupancy needs
$c = K_d \\, p/(1-p) = ${kd} \\times ${fmt(target / (1 - target))} = ${fmt(needed)}$ nM free.
Now run the chain backwards. Total concentration:
$${fmt(needed)}/${fu} = ${fmt(needed / fu)}$ nM $= ${fmt(needed / fu / 1e6)}$ mM. In mass terms,
$${fmt(needed / fu / 1e6)} \\times ${mw} = ${fmt((needed / fu / 1e6) * mw)}$ mg/L. Amount in the body:
$${fmt((needed / fu / 1e6) * mw)} \\times ${vd} = ${fmt((needed / fu / 1e6) * mw * vd)}$ mg. Dose:
$${fmt((needed / fu / 1e6) * mw * vd)}/${F} = ${fmt(dose)}$ mg.`,
          hint: 'First turn the occupancy you want into a free concentration: $c = K_d \\, p/(1-p)$.',
        }
      },
    },
    {
      id: 'binding-change',
      make(rng) {
        const boundBefore = rng.pick([0.9, 0.95, 0.98])
        const boundAfter = rng.pick([0.99, 0.995, 0.999])
        const ratio = (1 - boundBefore) / (1 - boundAfter)
        return {
          kind: 'numeric',
          prompt: `A chemist improves a compound's potency but in doing so raises its plasma protein binding from
${(boundBefore * 100).toFixed(1)}% to ${(boundAfter * 100).toFixed(1)}%. At the same total plasma concentration, by
what factor does the **free** concentration change? (Give a number greater than 1 if it rises, less than 1 if it
falls.)`,
          answer: 1 / ratio,
          solution: `Unbound fractions: $${fmt(1 - boundBefore)}$ before, $${fmt(1 - boundAfter)}$ after. The free
concentration changes by $${fmt(1 - boundAfter)}/${fmt(1 - boundBefore)} = ${fmt(1 / ratio)}$, a fall of about
${fmt(ratio)}-fold. The compound would need to be ${fmt(ratio)} times more potent just to break even.`,
          hint: 'Unbound fraction is 1 minus the bound fraction. Compare the two.',
        }
      },
    },
    {
      id: 'occupancy-cost',
      make(rng) {
        const from = rng.pick([0.5, 0.8, 0.9])
        const to = rng.pick([0.95, 0.99, 0.999]).valueOf()
        const factor = (to / (1 - to)) / (from / (1 - from))
        return {
          kind: 'numeric',
          prompt: `A drug currently occupies ${Math.round(from * 100)}% of its target. By what factor must the free
concentration rise to occupy ${(to * 100).toFixed(1)}%?`,
          answer: factor,
          solution: `$c = K_d \\, p/(1-p)$, so the ratio is
$\\dfrac{${fmt(to)}/${fmt(1 - to)}}{${fmt(from)}/${fmt(1 - from)}} = ${fmt(factor)}$.`,
        }
      },
    },
    {
      id: 'vd-meaning',
      make(rng) {
        // 30 L (total body water, as for ethanol) fits neither option set: it is neither "held in the blood" nor
        // "far larger than a body", so it is left out of the draw.
        const vd = rng.pick([8, 381, 15000])
        const options = [
          'Most of the drug is outside the blood, bound to tissues or dissolved in fat; the volume is a bookkeeping number, not a real compartment.',
          'The drug is confined to the plasma.',
          'The patient contains that volume of fluid.',
          'The drug is eliminated that many litres at a time.',
        ]
        const smallOptions = [
          'Most of the drug stays in the blood, typically because it is heavily bound to plasma proteins.',
          'The drug is spread through all the body water.',
          'The drug is concentrated in fat.',
          'The drug has a long half-life.',
        ]
        const isSmall = vd <= 10
        return {
          kind: 'choice',
          prompt: `A drug has a volume of distribution of ${vd.toLocaleString('en-US')} L in a 70 kg adult whose blood
volume is about 5 L. What does that tell you?`,
          options: isSmall ? smallOptions : options,
          correct: 0,
          solution: isSmall
            ? `A $V_d$ near the plasma volume means the drug is held in the blood; warfarin's 8 L goes with its 99%
protein binding.`
            : `$V_d$ is defined as the volume that makes dose over concentration come out right, so a value far larger
than a body means the measured plasma concentration is low because the drug is somewhere else. Chloroquine's 15,000 L
reflects sequestration into body fat.`,
        }
      },
    },
    {
      id: 'potency-vs-efficacy',
      make(rng) {
        const a = { ec50: rng.pick([0.5, 1, 2]), emax: rng.pick([30, 40, 50]) }
        const b = { ec50: rng.pick([20, 50, 100]), emax: rng.pick([90, 95, 100]) }
        return {
          kind: 'choice',
          prompt: `Drug A has $EC_{50} = ${a.ec50}$ nM and $E_{max} = ${a.emax}\\%$ of the maximum achievable
response. Drug B has $EC_{50} = ${b.ec50}$ nM and $E_{max} = ${b.emax}\\%$. Which statement is right?`,
          options: [
            `A is more potent and B more efficacious; if the disease needs a large response, B is the better drug despite needing more of it.`,
            `A is the better drug, because a lower $EC_{50}$ means a stronger effect.`,
            `B is both more potent and more efficacious.`,
            `The two are equivalent, since potency and efficacy trade off exactly.`,
          ],
          correct: 0,
          solution: `Potency is the concentration axis ($EC_{50}$), efficacy the response axis ($E_{max}$). No amount
of drug A gets past ${a.emax}% of the achievable response. Needing a higher concentration is usually a solvable
problem; a ceiling on the response is not.`,
        }
      },
    },
    {
      id: 'therapeutic-index',
      make(rng) {
        const entry = rng.pick(THERAPEUTIC_INDICES)
        const ed50 = rng.pick([1, 5, 20, 50])
        return {
          kind: 'numeric',
          prompt: `${entry.drug.charAt(0).toUpperCase()}${entry.drug.slice(1)} is quoted with a therapeutic index of
about ${entry.ti}. If the dose giving the wanted effect in half of patients is ${ed50} mg, what dose would be
expected to cause the adverse effect in half of them?`,
          answer: ed50 * entry.ti,
          unit: 'mg',
          solution: `$TD_{50} = TI \\times ED_{50} = ${entry.ti} \\times ${ed50} = ${fmt(ed50 * entry.ti)}$ mg.
A ratio near 2, as for digoxin, is why some drugs have their blood levels measured in the patient instead of being
dosed by weight alone.`,
        }
      },
    },
    {
      id: 'ec50-vs-kd',
      make() {
        return {
          kind: 'choice',
          prompt: `A compound binds its purified target with $K_d = 2$ nM, but in a cell assay its $IC_{50}$ for
blocking the pathway is 300 nM. Which explanation is **not** a plausible contributor?`,
          options: [
            'Binding and function are the same measurement, so one of the two numbers must be an experimental error.',
            'The compound does not reach the inside of the cell well, so the concentration at the target is lower than the concentration in the medium.',
            'The target is competing with its natural ligand, which is present in the cell and raises the apparent IC50.',
            'The cell has spare capacity in the pathway, so a large fraction of the target must be blocked before the output changes.',
          ],
          correct: 0,
          solution: `$K_d$ and $IC_{50}$ measure different things, and a 150-fold gap between a biochemical and a
cellular potency is ordinary. Permeability, competition with substrate and pathway reserve all push the cellular
number up.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Imatinib"',
      url: 'https://en.wikipedia.org/wiki/Imatinib',
      detail:
        'Oral bioavailability 98%; protein binding 95%; metabolised in the liver mainly by CYP3A4; elimination half-life 18 h (40 h for the active metabolite); excretion 68% faecal, 13% renal; molar mass 493.615 g/mol.',
    },
    {
      title: 'Wikipedia, "Atorvastatin"',
      url: 'https://en.wikipedia.org/wiki/Atorvastatin',
      detail:
        'Absolute bioavailability about 14% (infobox gives 12%), systemic availability for HMG-CoA reductase activity about 30%; protein binding 98% or higher; volume of distribution about 381 L; metabolised mainly by CYP3A4, with metabolites accounting for about 70% of systemic HMG-CoA reductase activity; elimination half-life 14 h, inhibitory activity half-life 20-30 h; molar mass 558.650 g/mol; LDL cholesterol lowered 37.1-51.7% over 10-80 mg/day.',
    },
    {
      title: 'Wikipedia, "Warfarin"',
      url: 'https://en.wikipedia.org/wiki/Warfarin',
      detail:
        'Bioavailability 79-100%; protein binding 99%; metabolised by CYP2C9, 2C19, 2C8, 2C18, 1A2 and 3A4; half-life 7 days with an active half-life of 20-60 h; 92% renal excretion; molar mass 308.333 g/mol; INR monitored every one to four weeks, daily at the start, with bleeding risk rising sharply above INR 4.5.',
    },
    {
      title: 'Wikipedia, "Propranolol"',
      url: 'https://en.wikipedia.org/wiki/Propranolol',
      detail:
        'Oral bioavailability 25% (sublingual 63%, intranasal about 100%) despite complete absorption, because of extensive first-pass metabolism; protein binding 90% to albumin and alpha-1-acid glycoprotein; half-life about 4 h (3-8 h); molar mass 259.349 g/mol.',
    },
    {
      title: 'Wikipedia, "Volume of distribution"',
      url: 'https://en.wikipedia.org/wiki/Volume_of_distribution',
      detail:
        'Defined as the theoretical volume needed to contain the total administered drug at the concentration observed in plasma; for a 70 kg man blood volume 5-6 L; warfarin 8 L (high plasma protein binding), theophylline and ethanol 30 L (total body water), chloroquine 15,000 L (sequestration into body fat), NXY-059 8 L (highly charged hydrophilic molecule).',
    },
    {
      title: 'Wikipedia, "Plasma protein binding"',
      url: 'https://en.wikipedia.org/wiki/Plasma_protein_binding',
      detail:
        'Only the unbound fraction shows pharmacological effects and only the unbound fraction is metabolised or excreted; acidic and neutral drugs bind mainly albumin, basic drugs alpha-1-acid glycoprotein, with lipoprotein taking over when albumin saturates; warfarin quoted at 97% and >95% bound; displacement interactions are usually self-correcting in an open system and their importance is "vastly overestimated".',
    },
    {
      title: 'Wikipedia, "EC50"',
      url: 'https://en.wikipedia.org/wiki/EC50',
      detail:
        'Half maximal effective concentration, the concentration producing a response halfway between baseline and maximum after a specified exposure time; the inflection point of the Hill equation; EC50 is the concentration at which E is 50% of Emax; IC50 is the inhibitory counterpart; potency refers to the EC50 value and depends on both affinity and efficacy, while efficacy links receptor occupancy to the ability to trigger a response; EC50 depends on exposure time, species, tissue and cell type and should not be confused with Kd; typical values nM to mM.',
    },
    {
      title: 'Wikipedia, "Therapeutic index"',
      url: 'https://en.wikipedia.org/wiki/Therapeutic_index',
      detail:
        'TI = TD50 (or LD50) / ED50; values given: remifentanil 33,000:1 (noted as highly endpoint-dependent and possibly unrepresentative of clinical safety), diazepam 100:1, morphine 70, cocaine 15:1, ethanol 10:1, paracetamol 10, digoxin about 2:1; dimercaprol, theophylline, warfarin and lithium carbonate described as having a narrow therapeutic range and needing blood-level monitoring.',
    },
  ],
}
