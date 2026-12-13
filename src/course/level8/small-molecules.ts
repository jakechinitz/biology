import { AVOGADRO } from '../constants'
import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Small-molecule drugs.
 *
 * Local constants with sources (full citations in `sources`):
 * - Lipinski's rule of five: MW < 500 Da, ClogP ≤ 5, ≤5 H-bond donors, ≤10 H-bond acceptors (Lipinski 1997).
 * - Imatinib: molar mass 493.6 g/mol, oral bioavailability 98%, half-life 18 h, FDA approval May 2001.
 * - Druker 2001 phase 1: 83 patients, 25-1000 mg/day, complete haematologic response in 53 of 54 at ≥300 mg/day.
 * - Sotorasib: covalent to the G12C cysteine of KRAS, 960 mg once daily, 36% objective response (95% CI 28-45) in
 *   124 patients, 2021. The FDA gives the rate, not a count; 36% of 124 is about 45 patients.
 * - Santos 2017: 667 human-genome-derived protein targets of approved drugs; 999 small molecules vs 195 biologics
 *   among the 1,194 drugs with a human target; GPCRs 33%, ion channels 18%, nuclear receptors 16% of small-molecule drugs.
 */
const IMATINIB_MW = 493.6
const LIPINSKI_MW = 500
const BODY_WATER_L = 40 // about 60% of a 70 kg adult, used only as a stated assumption in the arithmetic

/** Why each Lipinski criterion exists, for the matching problem. */
const RULES = [
  { rule: 'Molecular mass below 500 daltons', reason: 'bigger molecules diffuse through membranes more slowly and are cleared faster' },
  { rule: 'Calculated logP no greater than 5', reason: 'too greasy and the compound will not dissolve in water or will stick to everything on the way' },
  { rule: 'No more than 5 hydrogen-bond donors', reason: 'every donor must be stripped of its water shell to cross the greasy core of a bilayer' },
  { rule: 'No more than 10 hydrogen-bond acceptors', reason: 'the same desolvation cost, counted on the accepting side' },
]

export const smallMolecules: Topic = {
  id: 'l8-small-molecules',
  level: 8,
  unit: 'drugs',
  title: 'Small-molecule drugs',
  summary:
    'A 500-dalton molecule that dissolves in water, crosses a bilayer and still fits one pocket: the rule of five, potency and occupancy, imatinib as the model, and what "undruggable" really means.',
  prereqs: ['l1-enzyme-regulation', 'l1-binding'],
  minutes: 20,
  why: `A medicine can grip a purified protein tightly and have little effect on a cell containing that protein.
Where can the argument break down between the binding measurement and the cell’s response?`,
  body: [
    {
      kind: 'text',
      md: `A patient with chronic myeloid leukaemia swallows one tablet a day. It is a few hundred milligrams of a white
powder that dissolves in the stomach, crosses the gut wall, survives a pass through the liver, spreads through the
body's water, enters cells everywhere, and in the cells that matter plugs a single pocket on a single enzyme. A
cancer that used to be treated with interferon injections or a bone-marrow transplant becomes a condition managed
with a daily pill.

Compare the previous topics' logistics: no needle, no cold chain, no infusion suite. That is what a molecule of
about 500 daltons buys, and the rest of this topic is about what it costs.`,
    },
    {
      kind: 'text',
      md: `## How small is small

A **small molecule** in drug discovery means a synthetic organic compound of a few tens of atoms, usually a few
hundred daltons (a dalton is roughly the mass of a hydrogen atom); the rule of five below puts the customary ceiling
at 500. Imatinib, the pill above, is 493.6 g/mol. For
comparison, an antibody drug is about 150,000 daltons and a protein target is tens of thousands.

That size is what lets it do three things no large molecule can: dissolve and be absorbed from the gut, diffuse
through a lipid bilayer without a transporter, and reach a buried pocket on a protein.`,
    },
    {
      kind: 'text',
      md: `## The pocket, and how tightly it is held

From Level 1: a drug binding a site obeys

$$p = \\frac{c}{c + K_d}$$

and an enzyme inhibitor is described by $K_i$ (its binding constant) or by $IC_{50}$ (the concentration halving
activity in a particular assay). Potency for a good small-molecule drug is usually quoted in nanomolar, which sits
between the two ends of Level 1's range: weaker than a matured antibody's picomolar grip, because a pocket offers
less contact area than an antibody's arm, and far tighter than the millimolar binding of a metabolite to its enzyme.

Most small-molecule drugs block something, so the arithmetic to internalise is **what occupancy a given exposure
buys**:

| Free concentration | Occupancy, if $K_d = 10$ nM |
|---|---|
| 1 nM | 9% |
| 10 nM | 50% |
| 90 nM | 90% |
| 990 nM | 99% |

Getting from 90% to 99% block costs an elevenfold higher concentration, and that extra concentration also hits
every off-target with a weaker $K_d$. Dose is where potency and selectivity collide.`,
    },
    {
      kind: 'sim',
      sim: 'michaelis-menten',
      caption:
        'Switch on the competitive inhibitor and watch Km rise while Vmax stays put. Recall from Level 1 that a competitive inhibitor\'s apparent IC50 depends on how much substrate is present, which is why IC50 belongs to an assay, not to a molecule.',
    },
    {
      kind: 'text',
      md: `## The two demands that fight each other: the rule of five

To be swallowed, a molecule has to dissolve in water in the gut and then cross a membrane whose core is oil. Those
pull in opposite directions: water-loving groups help solubility and hurt permeability.

In 1997 Christopher Lipinski and colleagues turned the observed compromise into four thresholds, the **rule of
five**. A compound is likely to be orally active if it violates at most one of:

- molecular mass under **500** daltons
- calculated **logP** (the log of its oil-to-water partition ratio) no more than **5**
- no more than **5** hydrogen-bond donors (N-H and O-H bonds)
- no more than **10** hydrogen-bond acceptors (nitrogen and oxygen atoms)

Later work added that **10 or fewer rotatable bonds** and a **polar surface area of 140 Å² or less** predict oral
bioavailability better than mass alone.

These are not laws. They are the shape of the region in chemical space where oral drugs have historically been
found, and plenty of approved drugs sit outside it. Their value is as a cost: a project that leaves this region
should know it is paying for something.`,
    },
    {
      kind: 'check',
      prompt: `A molecule binds tightly to an isolated target. What part of a claim about its effect inside a cell is
still missing?`,
      explanation: `Binding describes what happens when the partners meet. It leaves open whether enough free molecule reaches
the target inside the cell, and whether binding there changes what the cell does.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A small-molecule drug has to be two contradictory things at once: soluble enough to travel in water and
greasy enough to cross a bilayer, while still fitting one pocket tightly. The rule of five is a summary of that
compromise, not a rule of nature.`,
    },
    {
      kind: 'text',
      md: `## The model case: imatinib

Chronic myeloid leukaemia is caused by one chromosomal accident: a swap between two chromosomes fuses two genes
into one, which encodes **BCR-ABL**, a tyrosine kinase (an enzyme that bolts phosphate groups onto tyrosine residues
of other proteins, from Level 4) stuck in the on position. The fusion gene is found in **95%** of patients with the
disease, and the permanently active growth signal is what makes their white cells proliferate.

The drug was designed against that kinase's ATP pocket. In 1996, the compound reduced colony formation by
leukaemic cells from patients by **92-98%** while leaving normal colonies alone. In the phase 1 trial reported in
2001, 83 patients whose interferon treatment had failed were given escalating oral doses from 25 to 1000 mg per day.
Among the 54 patients treated at **300 mg per day or more, 53 had a complete haematologic response**, usually
within four weeks. No maximum tolerated dose was found. The FDA approved it in **May 2001**.

Its properties are a small-molecule drug's dream: molar mass **493.6**, oral bioavailability **98%**, half-life
**18 hours** (40 hours for its active metabolite), so one tablet a day holds a steady level.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Imatinib: 493.6 Da, 98% oral bioavailability, 18 h half-life, approved May 2001; complete haematologic
response in 53 of 54 patients at ≥300 mg/day in the phase 1 trial.** This is the archetype of matching a drug to a
single causal mechanism.`,
    },
    {
      kind: 'text',
      md: `## Selectivity is relative, always

Imatinib is often called selective, and relative to chemotherapy it is. But it also inhibits KIT, the PDGF
receptor, ABL2, DDR1 and others. That is not a flaw in this drug; it is the general situation. There are about
**500 human protein kinases** (Level 1), and they all bind the same small molecule, ATP, in a pocket of the same
shape. A compound that fits one ATP pocket tends to fit others.

Selectivity is therefore a ratio, and it only matters through occupancy. If a drug has $K_i = 2$ nM for its target
and 500 nM for an off-target, the ratio is 250-fold. At a free concentration of 20 nM, target occupancy is
$20/22 = 91\\%$ while off-target occupancy is $20/520 = 3.8\\%$. Raise the dose tenfold to squeeze out the last of
the target and off-target occupancy rises to 29%, which is how dose-limiting toxicity appears.

Notice how imatinib's apparent promiscuity became an asset: inhibiting KIT made it a treatment for
gastrointestinal stromal tumours too.`,
    },
    {
      kind: 'text',
      md: `## What the whole class can reach

A survey of every drug approved by the US FDA found **1,578 approved drugs** acting through **893** distinct
targets, of which **667 are human proteins**. Of the 1,194 drugs whose target is a human protein, **999 are small
molecules** and 195 are biologics.

The striking part is how concentrated the targets are. Among small-molecule drugs:

| Target family | Share of small-molecule drugs |
|---|---|
| G-protein-coupled receptors | 33% |
| Ion channels | 18% |
| Nuclear receptors | 16% |
| Kinases | 2.4% |

Three families take two thirds of the field. These are the **privileged families**: proteins that evolved to bind
small molecules (hormones, neurotransmitters, ions, steroids) and therefore come with a pocket a drug can occupy.`,
    },
    {
      kind: 'text',
      md: `## "Undruggable" means "no pocket has been found yet"

A protein is called undruggable when nobody has found a small molecule that binds it usefully. The usual reasons
are structural: the thing it binds is another protein, over a large flat surface with no cleft; or its pocket is so
similar to those of proteins you need that nothing selective fits.

**KRAS** was the textbook case for 30 years. It is one of the most frequently mutated genes in human cancer, it is
a small protein that holds its natural partner GTP far too tightly for a competitor to displace, and its surface has
no useful groove.

The way through was not a better fit but different chemistry. One common mutation, G12C, replaces glycine 12 with a
**cysteine**, whose sulfur is reactive. Sotorasib was built to slip into a shallow pocket next to it and then form
an **irreversible covalent bond** to that sulfur. Because wild-type KRAS has no cysteine there, the drug is
selective for mutant protein by chemistry rather than by shape. It was approved in **May 2021** at 960 mg once a
day; in its registration trial **36%** of the 124 patients responded (95% confidence interval 28 to 45%), which is
about 45 of them.

Two lessons. "Undruggable" is a statement about the state of the art, not about the protein. And the response rate
is a reminder that solving the chemistry does not solve the biology: cancers adapt, and Level 9 takes up resistance.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `$IC_{50}$ belongs to an experiment, not to a molecule: for a competitive inhibitor it rises with substrate
concentration as $IC_{50} = K_i(1 + [S]/K_M)$, which is why cellular potency and biochemical potency differ.
And potency is not benefit: a picomolar inhibitor of the wrong target does nothing.`,
    },
    {
      kind: 'text',
      md: `**What sets cost.** Nothing in this topic is expensive to make. A small molecule is chemistry: tonnes per
year from a plant, pennies per gram at scale, and when the patent expires the price falls toward the cost of
synthesis. The expensive parts are the ten years of discovery and trials, and the fact that most programmes fail.
Compare that with the previous topics: an antibody costs tens of dollars per gram to make and a cell therapy
hundreds of thousands per patient, and neither becomes cheap when the patent ends.`,
    },
  ],
  worked: {
    problem: `A kinase inhibitor has $K_i = 2$ nM for its intended kinase and $K_i = 400$ nM for a related kinase whose
inhibition causes toxicity. (a) What free concentration gives 90% occupancy of the target? (b) At that
concentration, what fraction of the off-target is occupied? (c) The dose is raised fivefold. What are the two
occupancies now?`,
    steps: [
      '(a) 90% occupancy needs $c = 9K_d = 9 \\times 2 = 18$ nM.',
      '(b) Off-target: $p = 18/(18 + 400) = 0.043$, so 4.3%.',
      '(c) At 90 nM: target $= 90/92 = 97.8\\%$; off-target $= 90/490 = 18.4\\%$.',
    ],
    answer: `18 nM gives 90% of the target and 4.3% of the off-target. Five times more drug adds 8 percentage points of
target block and 14 points of off-target block. That asymmetry, which comes straight from $c/(c+K_d)$ saturating,
is why the therapeutic window is usually set by how far above $K_d$ you have to dose.`,
  },
  problems: [
    {
      id: 'occupancy-small',
      make(rng) {
        const kd = rng.pick([1, 5, 10, 50, 200])
        const conc = rng.pick([2, 20, 100, 500])
        const p = (conc / (conc + kd)) * 100
        return {
          kind: 'numeric',
          prompt: `An inhibitor has $K_d = ${kd}$ nM and the free concentration at the target is ${conc} nM. What percentage of the
target is occupied?`,
          answer: p,
          unit: '%',
          tolerance: 0.02,
          solution: `$p = ${conc}/(${conc}+${kd}) = ${fmt(conc / (conc + kd))}$, i.e. ${num(p)}%.`,
        }
      },
    },
    {
      id: 'selectivity-ratio',
      make(rng) {
        const kdTarget = rng.pick([0.5, 2, 5])
        const fold = rng.pick([20, 100, 250, 1000])
        const kdOff = kdTarget * fold
        const conc = 9 * kdTarget
        const offOccupancy = (conc / (conc + kdOff)) * 100
        return {
          kind: 'numeric',
          prompt: `A drug has $K_d = ${kdTarget}$ nM for its target and ${num(kdOff)} nM for an off-target protein. At the
concentration that gives 90% occupancy of the target, what percentage of the off-target is occupied?`,
          answer: offOccupancy,
          unit: '%',
          tolerance: 0.03,
          hint: '90% occupancy means c = 9 Kd for the target.',
          solution: `90% occupancy needs $c = 9 \\times ${kdTarget} = ${fmt(conc)}$ nM.
Off-target: $p = ${fmt(conc)}/(${fmt(conc)} + ${fmt(kdOff)}) = ${fmt(conc / (conc + kdOff))}$, i.e. ${num(offOccupancy)}%.`,
        }
      },
    },
    {
      id: 'ic50-shift',
      make(rng) {
        const ki = rng.pick([2, 10, 50])
        const km = rng.pick([5, 20, 100])
        const s = rng.pick([km, km * 4, km * 20])
        const ic50 = ki * (1 + s / km)
        return {
          kind: 'numeric',
          prompt: `A competitive inhibitor has $K_i = ${ki}$ nM. It is tested against an enzyme whose $K_M$ for the substrate is
${km} µM, with the substrate at ${s} µM. What $IC_{50}$ will the assay report, in nM?
(Use $IC_{50} = K_i(1 + [S]/K_M)$.)`,
          answer: ic50,
          unit: 'nM',
          tolerance: 0.02,
          solution: `$IC_{50} = ${ki}\\,(1 + ${s}/${km}) = ${ki} \\times ${fmt(1 + s / km)} = ${fmt(ic50)}$ nM.
The same molecule, the same enzyme, a different reported potency: the assay's substrate concentration is part of the number.`,
        }
      },
    },
    {
      id: 'molecules-in-pill',
      make(rng) {
        const mg = rng.pick([100, 200, 400, 800])
        const mw = rng.pick([180, 300, IMATINIB_MW])
        const molecules = ((mg * 1e-3) / mw) * AVOGADRO
        return {
          kind: 'numeric',
          prompt: `A tablet contains ${mg} mg of a drug of molar mass ${mw} g/mol. How many drug molecules does the tablet contain?`,
          answer: molecules,
          unit: 'molecules',
          tolerance: 0.05,
          solution: `Moles: $${mg} \\times 10^{-3}/${mw} = ${fmt((mg * 1e-3) / mw)}$.
Molecules: $${fmt((mg * 1e-3) / mw)} \\times 6.02 \\times 10^{23} = ${fmt(molecules)}$.`,
        }
      },
    },
    {
      id: 'plasma-concentration',
      make(rng) {
        const mg = rng.pick([100, 200, 400])
        const mw = rng.pick([300, IMATINIB_MW])
        const molar = (mg * 1e-3) / mw / BODY_WATER_L
        const micromolar = molar * 1e6
        return {
          kind: 'numeric',
          prompt: `Assume a ${mg} mg dose of a drug of molar mass ${mw} g/mol is absorbed completely and spreads evenly through
${BODY_WATER_L} litres of body water. What concentration does that give, in µM?`,
          answer: micromolar,
          unit: 'µM',
          tolerance: 0.03,
          hint: 'Moles first, then divide by the volume, then convert mol/L to µM.',
          solution: `Moles: $${mg} \\times 10^{-3}/${mw} = ${fmt((mg * 1e-3) / mw)}$ mol.
Concentration: $${fmt((mg * 1e-3) / mw)} / ${BODY_WATER_L} = ${fmt(molar)}$ M $= ${fmt(micromolar)}$ µM.
That is thousands of times above a nanomolar $K_d$, which is why doses are in hundreds of milligrams even for
potent drugs: much of the dose is lost to metabolism, protein binding and tissues that do not matter.`,
        }
      },
    },
    {
      id: 'lipinski-pass',
      make(rng) {
        const mass = rng.pick([320, 450, 540, 680])
        const logp = rng.pick([2.1, 4.4, 5.8])
        const donors = rng.pick([2, 4, 7])
        const acceptors = rng.pick([6, 9, 13])
        const violations =
          (mass >= LIPINSKI_MW ? 1 : 0) + (logp > 5 ? 1 : 0) + (donors > 5 ? 1 : 0) + (acceptors > 10 ? 1 : 0)
        const verdict =
          violations <= 1
            ? 'It passes the rule of five (at most one violation).'
            : 'It fails the rule of five (more than one violation).'
        return {
          kind: 'choice',
          prompt: `A compound has molecular mass ${mass} Da, calculated logP ${logp}, ${donors} hydrogen-bond donors and ${acceptors}
hydrogen-bond acceptors. Does it pass Lipinski's rule of five?`,
          options: [
            'It passes the rule of five (at most one violation).',
            'It fails the rule of five (more than one violation).',
            'The rule of five cannot be applied without knowing the compound\'s potency.',
            'The rule of five cannot be applied without knowing the compound\'s half-life.',
          ],
          correct: violations <= 1 ? 0 : 1,
          solution: `Thresholds: mass < 500, logP ≤ 5, donors ≤ 5, acceptors ≤ 10. Here the violations are
${mass >= LIPINSKI_MW ? 'mass, ' : ''}${logp > 5 ? 'logP, ' : ''}${donors > 5 ? 'donors, ' : ''}${acceptors > 10 ? 'acceptors, ' : ''}giving ${violations}. ${verdict}
Potency and half-life are not part of the rule; it is about absorption.`,
        }
      },
    },
    {
      id: 'rule-reason',
      make(rng) {
        const index = rng.int(0, RULES.length - 1)
        const target = RULES[index]
        const others = rng.shuffle(RULES.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `Which rule-of-five criterion exists because ${target.reason}?`,
          options: options.map((option) => option.rule),
          correct: options.indexOf(target),
          solution: `${target.rule}: ${target.reason}.`,
        }
      },
    },
    {
      id: 'undruggable-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'What does it mean to call a protein "undruggable"?',
          options: [
            'No small molecule has yet been found that binds it usefully and selectively, usually because its binding surface is flat or its pocket resembles those of proteins you must not block.',
            'The protein is not expressed in the tissue where the disease occurs.',
            'The protein is essential for life, so inhibiting it would always be fatal.',
            'The protein has no known mutations in human disease.',
          ],
          correct: 0,
          solution:
            'It is a statement about the state of the art. KRAS was called undruggable for 30 years until a covalent inhibitor of the G12C mutant, which reacts with a cysteine not present in the normal protein, was approved in 2021.',
        }
      },
    },
    {
      id: 'target-families',
      make(rng) {
        const families = [
          { name: 'G-protein-coupled receptors', share: 33 },
          { name: 'Ion channels', share: 18 },
          { name: 'Nuclear receptors', share: 16 },
          { name: 'Kinases', share: 2.4 },
        ]
        const chosen = rng.pick(families)
        return {
          kind: 'numeric',
          prompt: `About ${chosen.share}% of approved small-molecule drugs act on ${chosen.name}. Out of 999 approved small-molecule
drugs with a human target, how many does that correspond to?`,
          answer: (chosen.share / 100) * 999,
          unit: 'drugs',
          tolerance: 0.03,
          solution: `$999 \\times ${chosen.share / 100} = ${fmt((chosen.share / 100) * 999)}$ drugs.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Lipinski, Lombardo, Dominy & Feeney (1997), "Experimental and computational approaches to estimate solubility and permeability in drug discovery and development settings", Adv. Drug Delivery Reviews 23:3 (reprinted 46:3)',
      url: 'https://en.wikipedia.org/wiki/Lipinski%27s_rule_of_five',
      detail:
        'Rule of five as summarised on the Wikipedia page consulted: no more than one violation of mass under 500 Da, ClogP not exceeding 5, at most 5 hydrogen-bond donors, at most 10 hydrogen-bond acceptors; Veber (2002) addition of ≤10 rotatable bonds and polar surface area ≤140 Å².',
    },
    {
      title: 'Druker et al. (2001), "Efficacy and safety of a specific inhibitor of the BCR-ABL tyrosine kinase in chronic myeloid leukemia", NEJM 344:1031',
      url: 'https://doi.org/10.1056/NEJM200104053441401',
      detail:
        'Phase 1 dose escalation of STI571 in 83 chronic-phase CML patients in whom interferon alfa had failed, 14 dose levels from 25 to 1000 mg/day; no maximum tolerated dose; complete haematologic responses in 53 of 54 patients treated at ≥300 mg/day, typically within four weeks; cytogenetic responses in 29 of those 54, 17 major and 7 complete.',
    },
    {
      title: 'Druker et al. (1996), "Effects of a selective inhibitor of the Abl tyrosine kinase on the growth of Bcr-Abl positive cells", Nature Medicine 2:561',
      url: 'https://doi.org/10.1038/nm0596-561',
      detail:
        'bcr-abl present in 95% of CML patients; in colony-forming assays of patient blood or marrow there was a 92-98% decrease in bcr-abl colonies with no inhibition of normal colony formation.',
    },
    {
      title: 'Wikipedia, "Imatinib"',
      url: 'https://en.wikipedia.org/wiki/Imatinib',
      detail:
        'Molar mass 493.615 g/mol; oral bioavailability 98%; half-life 18 h (40 h for the active metabolite); FDA approval May 2001; also inhibits c-KIT, PDGF receptor, ABL2, DDR1 and NQO2.',
    },
    {
      title: 'Wikipedia, "Sotorasib"',
      url: 'https://en.wikipedia.org/wiki/Sotorasib',
      detail:
        'Forms an irreversible covalent bond to the cysteine of the KRAS G12C mutant; molar mass 560.6 g/mol; US approval May 2021, EU January 2022; 960 mg orally once daily; objective response rate 36% in 124 participants, 58% of responses lasting six months or longer. The page gives no responder count; the FDA approval notice gives the rate as 36% (95% CI 28-45) in the same 124 patients, so the count is about 45.',
    },
    {
      title: 'Santos et al. (2017), "A comprehensive map of molecular drug targets", Nature Reviews Drug Discovery 16:19',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6314433/',
      detail:
        '893 human and pathogen-derived targets through which 1,578 FDA-approved drugs act, including 667 human-genome-derived proteins; of 1,194 drugs with a human protein target, 999 small molecules and 195 biologics; share of small-molecule drugs by target family: GPCRs 33%, ion channels 18%, nuclear receptors 16%, kinases 2.4%; privileged families account for 70% of small-molecule drugs.',
    },
  ],
}
