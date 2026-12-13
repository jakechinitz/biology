import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * Lowering a protein: siRNA, antisense and degraders.
 *
 * Local constants with sources (full citations in `sources`):
 * - siRNA 21-23 nt, perfect pairing, Argonaute cleavage, catalytic (Level 4).
 * - ASGPR: up to 500,000 sites per hepatocyte, recycled about every 15 min; triantennary GalNAc nanomolar against
 *   millimolar for monoantennary; approved GalNAc-siRNAs givosiran 2019, lumasiran 2020, inclisiran 2020/2021,
 *   vutrisiran 2022, nedosiran 2023; inclisiran three months after the first dose then every six months.
 * - Inclisiran: 284 mg subcutaneously on day 1, 90, 270, 450; LDL-C down 51%, 46%, 40% at day 510.
 * - Nusinersen: 12 mg intrathecal; three loading doses 14 days apart, a fourth 30 days later, then every 4 months;
 *   CSF half-life 135-177 days, plasma 63-87 days; 51% motor-milestone responders versus 0% sham in the final
 *   analysis of the infantile-onset study; $125,000 per injection.
 * - Antisense mechanisms: RNase H-mediated decay, steric blockage, exon content modulation by binding splice sites;
 *   phosphorothioate and 2'-sugar modifications; approved ASOs with years.
 * - Degraders: event-driven versus occupancy-driven pharmacology; a single PROTAC acts iteratively and
 *   pseudo-catalytically; more than 600 human E3 ligases, with CRBN and VHL used by almost all degraders; PROTACs
 *   fall outside the rule of five.
 * - Lenalidomide: changes the substrate specificity of the CRL4-CRBN E3 ligase (DDB1, CUL4A, ROC1, cereblon) so
 *   IKZF1, IKZF3 and CK1alpha are recruited, ubiquitinated and destroyed; half-life 3 hours; US approval 2005.
 * - Vepdegestrant: oral PROTAC degrading the estrogen receptor; FDA May 2026 for ER-positive, HER2-negative,
 *   ESR1-mutated advanced breast cancer; VERITAC-2 randomised 624 adults against fulvestrant, 270 ESR1-mutated;
 *   met its progression-free survival endpoint in the ESR1-mutant population but not overall.
 */
const INCLISIRAN_MG = 284
const NUSINERSEN_MG = 12
const E3_LIGASES = 600

/** Approved GalNAc-conjugated siRNA drugs and their approval years. */
const GALNAC_SIRNA = [
  { drug: 'givosiran', year: '2019' },
  { drug: 'lumasiran', year: '2020' },
  { drug: 'inclisiran', year: '2020 in the EU, 2021 in the UK and USA' },
  { drug: 'vutrisiran', year: '2022' },
  { drug: 'nedosiran', year: '2023' },
]

/** Ways of lowering (or raising) a protein, for the matching problem. */
const MECHANISMS = [
  { tool: 'an siRNA', acts: 'loads Argonaute, which cuts every message that matches it perfectly' },
  { tool: 'a gapmer antisense oligonucleotide', acts: 'forms an RNA-DNA duplex that RNase H recognises and cuts' },
  { tool: 'a splice-switching antisense oligonucleotide', acts: 'sits on a splice signal so the spliceosome makes a different mRNA, which can raise a protein rather than lower it' },
  { tool: 'a PROTAC', acts: 'holds the target and an E3 ligase together so the target is ubiquitinated and destroyed, then is released to do it again' },
  { tool: 'a classical inhibitor', acts: 'occupies the target\'s active site for as long as it stays bound, and does nothing to the amount of protein present' },
]

export const degradersSirna: Topic = {
  id: 'l9-degraders-sirna',
  level: 9,
  unit: 'fix',
  title: 'Lowering a protein: siRNA, antisense and degraders',
  summary:
    'Destroy the message or destroy the protein instead of blocking it: catalytic mechanisms, dosing measured in months, and the cases where removing beats inhibiting.',
  prereqs: ['l4-protein-degradation', 'l4-rna-regulation', 'l9-modalities'],
  minutes: 24,
  why: `Turn off the tap and the water already in the bath still has to drain. The same delay separates a drop in
a cell’s instructions for making a protein from a drop in the protein itself.`,
  body: [
    {
      kind: 'text',
      md: `A classical drug sits in a protein's active site and stops it working, for as long as it is bound. That
requires two things: an active site with a pocket, and a protein whose harm comes from catalysis.

Many targets have neither. A transcription factor's job is to bind DNA and recruit other proteins; a scaffold's job
is to hold two things next to each other. There is nothing to block. And a protein stuck in the "on" state by
mutation may keep working even when something is wedged against it.

For those, the question changes from *can I stop it* to *can I get rid of it*. There are two places to intervene:
the message, before any protein is made, or the protein itself.`,
    },
    {
      kind: 'text',
      md: `## The arithmetic of lowering something

Level 4 gives the only equation needed. A protein made at rate $\\beta$ and removed at rate $\\alpha$ settles at

$$x^* = \\frac{\\beta}{\\alpha}, \\qquad \\text{with a response half-time of } \\frac{\\ln 2}{\\alpha}$$

So if you cut synthesis by a fraction, the new steady level is the old one times the same fraction: silence 80% of
the messages and the protein falls to 20% of its old level. But it does not fall immediately. It falls on the clock
of its own removal rate, approaching the new level with the protein's own half-life.

| Time after a complete block of synthesis, in protein half-lives | Level remaining |
|---|---|
| 1 | 50% |
| 2 | 25% |
| 3 | 12.5% |
| 4 | 6.25% |

This is the first thing that distinguishes lowering from inhibiting. An inhibitor works in the time it takes to
reach its target. A knockdown works on the schedule of the target's turnover: fast for a protein with a 20-minute
half-life, slow for one that lasts days.

It is also the second thing. When the drug stops, an inhibitor's effect disappears at the drug's clearance rate,
while a knockdown's effect disappears at the rate the cell can rebuild the protein. Those two clocks have nothing
to do with each other.`,
    },
    {
      kind: 'check',
      prompt: `Imagine production of a protein stops instantly. Why might a measurement of the protein itself change very
little at first?`,
      explanation: `The pool already present still has to turn over. With slow removal, a sharp fall in new supply produces a
gradual fall in the total. A measurement of the message and a measurement of the protein can therefore
tell different stories.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Inhibition is about occupancy; lowering is about rates.** The depth of a knockdown is set by how much
synthesis you removed; its speed, in both directions, is set by the target protein's own turnover.`,
    },
    {
      kind: 'text',
      md: `## Destroying the message: siRNA

Level 4 built the machinery. A **small interfering RNA** is a double-stranded RNA of about 21 to 23 nucleotides; one
strand is loaded into an **Argonaute** protein, which then finds messages matching it along their full length and
cuts them. Because the loaded complex cuts message after message, it does not have to be present anywhere near
one-to-one with its target.

The problem was never potency. It was getting a charged, double-stranded RNA of some forty nucleotides into the right cell, and the solution was a
piece of anatomy. Hepatocytes carry the **asialoglycoprotein receptor**, whose job is to pull sugar-marked proteins
out of the blood. Each cell has up to **500,000** copies, and they cycle to the surface and back about every
**15 minutes** regardless of what is bound. Hang three copies of the sugar **GalNAc** off the siRNA and its affinity
for that receptor goes from millimolar to nanomolar, and the conveyor carries it in.

Five GalNAc-siRNA drugs were approved between 2019 and 2023:

| Drug | Approved |
|---|---|
${GALNAC_SIRNA.map((entry) => `| ${entry.drug} | ${entry.year} |`).join('\n')}

**Inclisiran is the one to know by its numbers.** ${INCLISIRAN_MG} mg under the skin on day 1 and day 90, then one
injection every six months. In the registration trials, LDL cholesterol at day 510 was **51%**, **46%** and **40%**
lower than placebo in three populations. Two injections a year, against a tablet every day or an antibody every two
to four weeks, for the same instruction to the same organ.

Why six months? Not because the drug lingers in the blood. What persists is the loaded Argonaute complex inside the
hepatocyte, and the quantity that is actually measured is the LDL, which stays down; the published guidance on these
conjugates is that they need administering only every three to six months.`,
    },
    {
      kind: 'text',
      md: `## Destroying or redirecting the message: antisense oligonucleotides

An **antisense oligonucleotide** (ASO) is a single strand, typically 20 or so nucleotides, chemically modified so
nucleases cannot eat it: sulfur in place of an oxygen in the backbone (**phosphorothioate**), modifications at the
sugar's 2′ position, or a morpholine ring replacing the sugar entirely. It can do three different things:

1. **Recruit RNase H.** The enzyme RNase H cuts RNA where it is paired with DNA. An ASO with a DNA-like middle makes
   exactly that structure on its target message, and the message is destroyed.
2. **Block sterically.** Sit on a site so something else cannot bind it, without destroying anything.
3. **Change the splicing.** Sit on a splice signal and the spliceosome makes a different mRNA.

The third is the interesting one, because it can *raise* a protein. **Nusinersen** treats spinal muscular atrophy, a
disease in which the *SMN1* gene is lost. Humans carry a near-copy, *SMN2*, which is spliced so that an exon is
usually left out and the protein is useless. Nusinersen binds a silencing signal on the *SMN2* message so that the
exon is kept, and a working protein is made from a gene the patient already has.

Its numbers are the shape of a central-nervous-system oligonucleotide. **${NUSINERSEN_MG} mg**, injected into the
cerebrospinal fluid because the blood-brain barrier would stop it; three loading doses 14 days apart, a fourth
30 days later, then once every four months. Its terminal half-life in cerebrospinal fluid is **135 to 177 days**
against 63 to 87 days in plasma. In the final analysis of the infantile-onset trial, **51%** of treated infants were
motor-milestone responders against **0%** of sham controls.

That first year works out to six injections and the years after to three, which at a list price of \\$125,000 an
injection is about \\$750,000 then \\$375,000 a year. The schedule is the price.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Two oligonucleotide schedules worth memorising.** GalNAc-siRNA to the liver: twice a year, under the
skin. Antisense to the central nervous system: three times a year, by lumbar puncture. Both are consequences of
delivery and of how long the effect outlives the drug, not of plasma half-life.`,
    },
    {
      kind: 'text',
      md: `## Destroying the protein: PROTACs and molecular glues

Level 4 built this machinery too: ubiquitin tags, over **${E3_LIGASES}** human **E3 ligases** that choose what gets
tagged, and a 2-megadalton proteasome that shreds what is tagged.

A **PROTAC** (proteolysis-targeting chimera) is two binders joined by a linker. One end grabs the target *anywhere
on its surface*, which is the point: no active site required. The other end grabs an E3 ligase. Held together, the
ligase tags the target, the proteasome destroys it, and the PROTAC is released to do it again.

That last clause changes the pharmacology. A conventional inhibitor has a one-to-one relationship with its target:
one molecule of drug blocks one molecule of protein, while it is bound. A degrader is **event-driven**: a single
molecule acts iteratively, pseudo-catalytically, so a large excess of drug is not needed. The consequences:

- **The effect outlives the drug.** Once the protein is gone, it stays gone until the cell makes more, so duration
  tracks resynthesis rather than plasma concentration.
- **Partial occupancy can give complete removal**, because each binding event is productive rather than merely
  blocking.
- **You lose a whole protein, not one activity.** If the protein has a second job, you lose that too.

**Molecular glues** reach the same end from the other direction: instead of a two-headed molecule, a small compound
that changes what an E3 ligase recognises. The drug the field was built on is **lenalidomide**, an old molecule whose
mechanism was worked out late: it binds **cereblon**, the substrate adapter of the CRL4 ligase complex (DDB1, CUL4A,
ROC1 and cereblon), and reshapes it so that IKZF1, IKZF3 and CK1α are recruited, ubiquitinated and destroyed. None
of those is a natural substrate. Lenalidomide's half-life is **3 hours**, and it was approved in 2005; the
three-hour figure next to a durable effect is the event-driven idea in one line.

As of 2026 the first PROTAC to be approved for any cancer is on the market. **Vepdegestrant**, an oral degrader of
the estrogen receptor, was approved by the FDA on **1 May 2026** for ER-positive, HER2-negative, **ESR1**-mutated
advanced or metastatic breast cancer after at least one line of endocrine therapy. Its phase 3 trial, VERITAC-2,
randomised **624** adults against **fulvestrant**, an older drug that also degrades the estrogen receptor but has to
be injected into muscle every four weeks; **270** of the 624 had ESR1-mutated tumours. In that group the median time before the cancer grew
again was **5.0 months** against **2.1** on fulvestrant (hazard ratio 0.58). Across everyone in the trial it was
**3.8 against 3.6 months**, which did not reach significance. Read that carefully: the mechanism worked where the
mechanism was the problem, which is both an endorsement and a limit.`,
    },
    {
      kind: 'text',
      md: `## When lowering beats inhibiting

| Situation | Why removal wins |
|---|---|
| no pocket (transcription factor, scaffold) | nothing to occupy; a degrader needs only a surface, an oligonucleotide only a sequence |
| the protein's harm is its presence, not its catalysis | blocking one activity leaves the rest |
| a resistance mutation that keeps function but loses drug binding | lowering the message does not care about the protein's shape |
| partial inhibition is not enough | a catalytic mechanism can clear the protein rather than hold it at 90% |
| the patient would rather be injected twice a year | durability, which inhibition cannot offer |

And where it loses: everything about delivery. A GalNAc-siRNA addresses the liver and little else. An intrathecal
ASO addresses the central nervous system and requires a lumbar puncture. A degrader must get inside the cell, needs
that cell to express the right E3 ligase, and is a large molecule by small-molecule standards, outside the rule of
five, so oral delivery is hard-won rather than assumed. Almost all degraders use just two of the
${E3_LIGASES}-plus human E3 ligases, cereblon and VHL, which is a narrow base for a platform.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Three traps. **A knockdown is not a knockout**: 80% silencing leaves 20% of the protein, which for an
enzyme with spare capacity may be plenty. **Duration is not the drug's half-life**: for both knockdowns and
degraders it is the target's resynthesis time, so a three-hour drug can have a week-long effect and vice versa. And
**removing a protein removes all of it**: an inhibitor that blocks one of a protein's two functions is sometimes
what you want, and a degrader cannot offer that.`,
    },
  ],
  media: ['wehi-ribosome'],
  worked: {
    problem: `An siRNA reduces the synthesis of a liver protein by 85%. The protein has a half-life of 30 hours in
the blood. (a) What is the new steady-state level, as a percentage of the original? (b) What is the level 30 hours
after the knockdown takes hold? (c) How long until the protein is within 5% of its new steady state? (d) Dosing
stops and synthesis returns fully to normal. How long until the protein is back to 90% of its original level?`,
    steps: [
      '(a) Steady level is $\\beta/\\alpha$, and $\\alpha$ is unchanged, so the level scales with synthesis: 15%.',
      '(b) The level approaches the new value with the protein\'s own half-life: $x(t) = 15 + (100-15)\\,0.5^{t/30}$. At $t = 30$: $15 + 85 \\times 0.5 = 57.5\\%$.',
      '(c) Within 5% of the way to the end means 5% of the 85-point gap left, so $0.5^n = 0.05$, $n = 4.32$ half-lives $= 130$ hours, about 5.4 days.',
      '(d) Recovering upwards obeys the same exponential: $x(t) = 100 - 85\\,0.5^{t/30}$. For $x = 90$: $0.5^{t/30} = 10/85 = 0.1176$, $t/30 = 3.09$, $t = 93$ hours, about 4 days.',
    ],
    answer: `15% at steady state, 57.5% after one day and a quarter, about 5.4 days to get there, and about 4 days to
come back. Everything in those four answers is governed by the protein's 30-hour half-life, not by the siRNA. That
is the signature of a knockdown: the drug sets the depth, the target sets the clock, and the clock runs at the same
speed in both directions.`,
  },
  problems: [
    {
      id: 'knockdown-steady-state',
      make(rng) {
        const knockdown = rng.pick([0.5, 0.7, 0.8, 0.9, 0.95])
        const remaining = (1 - knockdown) * 100
        return {
          kind: 'numeric',
          prompt: `An siRNA silences ${Math.round(knockdown * 100)}% of a protein's messages, so synthesis falls by
the same fraction. Removal of the protein is unchanged. What percentage of the original protein level remains at
steady state?`,
          answer: remaining,
          unit: '%',
          solution: `Steady level is synthesis over removal, so it scales with synthesis:
$${fmt(1 - knockdown)} \\times 100 = ${fmt(remaining)}$%.`,
        }
      },
    },
    {
      id: 'knockdown-time-course',
      make(rng) {
        const knockdown = rng.pick([0.6, 0.8, 0.9])
        const half = rng.pick([6, 12, 30, 48])
        const hours = rng.pick([6, 12, 24, 48, 72])
        const floor = (1 - knockdown) * 100
        const level = floor + (100 - floor) * 0.5 ** (hours / half)
        return {
          kind: 'numeric',
          prompt: `Synthesis of a protein is cut by ${Math.round(knockdown * 100)}%. The protein's half-life is
${half} hours. What percentage of the original level remains ${hours} hours later? Use
$x(t) = x_\\infty + (100 - x_\\infty)\\,2^{-t/t_{1/2}}$.`,
          answer: level,
          unit: '%',
          solution: `$x_\\infty = ${fmt(floor)}$%, and
$2^{-${hours}/${half}} = ${fmt(0.5 ** (hours / half))}$, so
$x = ${fmt(floor)} + ${fmt(100 - floor)} \\times ${fmt(0.5 ** (hours / half))} = ${fmt(level)}$%.`,
          hint: 'The gap between the current level and the new steady level halves every protein half-life.',
        }
      },
    },
    {
      id: 'time-to-new-steady',
      make(rng) {
        const half = rng.pick([2, 8, 24, 30, 72])
        const closeness = rng.pick([0.1, 0.05, 0.01])
        const n = Math.log(closeness) / Math.log(0.5)
        const hours = n * half
        return {
          kind: 'numeric',
          prompt: `A protein with a half-life of ${half} hours has its synthesis reduced. How many hours until only
${closeness * 100}% of the gap to its new steady-state level remains?`,
          answer: hours,
          unit: 'h',
          solution: `$0.5^n = ${closeness}$ needs $n = ${fmt(n)}$ half-lives, so
$${fmt(n)} \\times ${half} = ${fmt(hours)}$ h.`,
        }
      },
    },
    {
      id: 'recovery-after-stopping',
      make(rng) {
        const floor = rng.pick([10, 15, 20, 30])
        const half = rng.pick([6, 24, 30, 60])
        const target = rng.pick([50, 75, 90])
        // x(t) = 100 - (100 - floor) * 0.5^(t/half)
        const frac = (100 - target) / (100 - floor)
        const hours = (Math.log(frac) / Math.log(0.5)) * half
        return {
          kind: 'numeric',
          prompt: `A knockdown has held a protein at ${floor}% of normal. Dosing stops and synthesis returns to
normal at once. The protein's half-life is ${half} hours. How many hours until the level reaches ${target}% of
normal? Use $x(t) = 100 - (100 - ${floor})\\,2^{-t/${half}}$.`,
          answer: hours,
          unit: 'h',
          solution: `Rearranging, $2^{-t/${half}} = (100 - ${target})/(100 - ${floor}) = ${fmt(frac)}$, so
$t/${half} = ${fmt(Math.log(frac) / Math.log(0.5))}$ and $t = ${fmt(hours)}$ h. The recovery clock is the protein's
own half-life, the same one that governed the fall.`,
          hint: 'Recovery is the same exponential approach, run upwards.',
        }
      },
    },
    {
      id: 'ldl-after-inclisiran',
      make(rng) {
        const baseline = rng.pick([100, 120, 145, 180])
        const drop = rng.pick([0.4, 0.46, 0.51])
        const after = baseline * (1 - drop)
        return {
          kind: 'numeric',
          prompt: `A patient's LDL cholesterol is ${baseline} mg/dL. An siRNA against PCSK9 lowers LDL by
${Math.round(drop * 100)}%, the figure reported at day 510 in one of its registration trials. What is the new LDL,
in mg/dL?`,
          answer: after,
          unit: 'mg/dL',
          solution: `$${baseline} \\times ${fmt(1 - drop)} = ${fmt(after)}$ mg/dL. The three trials reported 51%, 46%
and 40% reductions against placebo.`,
        }
      },
    },
    {
      id: 'doses-and-cost',
      make(rng) {
        const perDose = rng.pick([125_000, 3000, 8000])
        const perYear = rng.pick([2, 3, 6])
        const years = rng.pick([1, 5, 10])
        const total = perDose * perYear * years
        return {
          kind: 'numeric',
          prompt: `A therapy is given ${perYear} times a year at \\$${perDose.toLocaleString('en-US')} a dose. What
is the total list cost over ${years} year${years === 1 ? '' : 's'}, in dollars?`,
          answer: total,
          unit: '$',
          solution: `$${perDose} \\times ${perYear} \\times ${years} = ${fmt(total)}$ dollars. Nusinersen's quoted
figures follow this arithmetic: six injections in the first year then three a year, at \\$125,000 each.`,
        }
      },
    },
    {
      id: 'catalytic-advantage',
      make(rng) {
        const targetCopies = rng.pick([10_000, 50_000, 200_000])
        const drugCopies = rng.pick([500, 2000, 5000])
        const turnovers = targetCopies / drugCopies
        return {
          kind: 'numeric',
          prompt: `A cell contains ${targetCopies.toLocaleString('en-US')} copies of a target protein and takes up
${drugCopies.toLocaleString('en-US')} molecules of a degrader. If the protein is to be cleared completely, how many
target molecules must each degrader molecule handle on average?`,
          answer: turnovers,
          unit: 'targets per drug molecule',
          solution: `$${targetCopies}/${drugCopies} = ${fmt(turnovers)}$. A classical inhibitor cannot do this,
because it has a one-to-one relationship with its target; a degrader is released after each event and acts
pseudo-catalytically.`,
          hint: 'Divide.',
        }
      },
    },
    {
      id: 'mechanism-match',
      make(rng) {
        const chosen = rng.pick(MECHANISMS)
        const options = [
          chosen.acts,
          ...rng.shuffle(MECHANISMS.filter((entry) => entry.acts !== chosen.acts).map((entry) => entry.acts)).slice(0, 3),
        ]
        return {
          kind: 'choice',
          prompt: `What does **${chosen.tool}** do?`,
          options,
          correct: 0,
          solution: `${chosen.tool.charAt(0).toUpperCase()}${chosen.tool.slice(1)} ${chosen.acts}.`,
        }
      },
    },
    {
      id: 'raise-a-protein',
      make() {
        return {
          kind: 'choice',
          prompt: `Nusinersen uses an antisense oligonucleotide to **increase** the amount of a protein. How can an
antisense drug raise a protein level?`,
          options: [
            'It binds a splice-silencing signal on the message so the spliceosome keeps an exon it would otherwise discard, turning a useless transcript into one that encodes a working protein.',
            'It pairs with the message and stabilises it against degradation, so more protein is made from the same transcription.',
            'It recruits RNase H to the gene\'s repressor instead of the message.',
            'It acts as a template from which extra copies of the protein are translated.',
          ],
          correct: 0,
          solution: `Splice modulation. The patient has a near-copy gene, *SMN2*, whose message normally loses an
exon; blocking the silencing signal makes the spliceosome include it. Antisense oligonucleotides can also destroy a
message (via RNase H) or block it sterically, so the mechanism has to be stated, not assumed from the modality.`,
        }
      },
    },
    {
      id: 'when-to-degrade',
      make(rng) {
        const cases = [
          {
            situation: 'the target is a transcription factor with no pocket, inside tumour cells',
            answer: 'a degrader, which needs only a surface to grip and removes the whole protein',
          },
          {
            situation: 'the target is made by hepatocytes and secreted into the blood, and twice-yearly dosing is wanted',
            answer: 'a GalNAc-conjugated siRNA, which reaches hepatocytes through a recycling sugar receptor and lasts months',
          },
          {
            situation: 'the aim is to make a motor-neuron gene produce a working protein by changing how its message is spliced',
            answer: 'a splice-switching antisense oligonucleotide given into the cerebrospinal fluid',
          },
          {
            situation: 'the target is an enzyme whose catalytic activity is the problem, and the effect must be reversible within a day',
            answer: 'a classical reversible inhibitor, where the effect disappears as the drug clears',
          },
        ]
        const chosen = rng.pick(cases)
        const options = [
          chosen.answer,
          ...rng.shuffle(cases.filter((entry) => entry !== chosen).map((entry) => entry.answer)).slice(0, 3),
        ]
        return {
          kind: 'choice',
          prompt: `Which approach fits best when ${chosen.situation}?`,
          options,
          correct: 0,
          solution: `${chosen.answer.charAt(0).toUpperCase()}${chosen.answer.slice(1)}. Three questions decide it:
is there a pocket, can the modality reach the tissue, and how long should the effect last.`,
        }
      },
    },
    {
      id: 'protac-order',
      make(rng) {
        const start = rng.int(0, 1)
        return {
          kind: 'order',
          prompt: 'Put the steps of a PROTAC\'s cycle in order.',
          items: [
            'the PROTAC enters the cell',
            'one end binds the target protein, anywhere on its surface',
            'the other end binds an E3 ubiquitin ligase, forming a three-part complex',
            'the ligase attaches ubiquitin tags to the target',
            'the proteasome degrades the tagged target',
            'the PROTAC is released and binds another copy of the target',
          ].slice(start, start + 5),
          solution: `Enter, grip the target, recruit the ligase, tag, shred, release and repeat. The last step is
what makes the pharmacology event-driven rather than occupancy-driven.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Ramírez-Cortés & Ménová (2025), "Hepatocyte targeting via the asialoglycoprotein receptor", RSC Medicinal Chemistry 16:525',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11609720/',
      detail:
        'As many as 500,000 ASGPR surface binding sites per cell, mostly on hepatocytes, endocytosed and recycled approximately every 15 minutes regardless of ligand; monoantennary oligosaccharides bind in the millimolar range and triantennary ones in the nanomolar range, a 10^6-fold gain, with only a modest further gain from a fourth arm; approved GalNAc-siRNA drugs givosiran 2019, lumasiran 2020, inclisiran (EU 2020, UK and USA 2021), vutrisiran 2022, nedosiran 2023; inclisiran given three months after the first dose then every six months, needing administration only every 3-6 months.',
    },
    {
      title: 'Wikipedia, "Inclisiran"',
      url: 'https://en.wikipedia.org/wiki/Inclisiran',
      detail:
        'siRNA inhibiting translation of PCSK9; 284 mg subcutaneously on day 1, day 90, day 270 and day 450 in the trials; LDL-C at day 510 fell 51%, 46% and 40% against placebo in three studies; EU December 2020, US December 2021.',
    },
    {
      title: 'SPINRAZA (nusinersen) US prescribing information, via DailyMed',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dd70cd5f-b0fc-4ba4-a5ea-89a34778bd94',
      detail:
        'Low-dose regimen 12 mg intrathecally, every 14 days for three doses then a fourth 30 days after the third, with maintenance once every 4 months from 4 months after the last loading dose (a high-dose 50 mg loading / 28 mg maintenance regimen is also described); terminal half-life about 135-177 days in CSF and 63-87 days in plasma; in the sham-controlled infantile-onset study the final analysis reported motor-milestone responders in 51% of treated patients versus 0% of sham controls (40% versus 0% at the interim analysis).',
    },
    {
      title: 'Wikipedia, "Nusinersen"',
      url: 'https://en.wikipedia.org/wiki/Nusinersen',
      detail:
        'Antisense oligonucleotide modulating alternative splicing of SMN2, functionally converting it into an SMN1-like gene and raising SMN protein in the CNS; intrathecal; FDA December 2016, EMA May 2017; US list price $125,000 per injection, about $750,000 in the first year and $375,000 annually after.',
    },
    {
      title: 'Wikipedia, "Antisense therapy"',
      url: 'https://en.wikipedia.org/wiki/Antisense_therapy',
      detail:
        'Three mechanisms listed: ribonuclease H-mediated decay of the pre-mRNA, direct steric blockage, and exon content modulation through splicing-site binding; phosphorothioate backbones replace phosphodiester oxygens with sulfur, "greatly improving efficacy and reducing degradation"; 2′ sugar modifications inhibit nuclease degradation; morpholino and phosphorodiamidate morpholino oligomer backbones; approved drugs include fomivirsen (1998), mipomersen (2013), eteplirsen (2016), nusinersen (2016), inotersen (2018), volanesorsen (EMA 2019), golodirsen (2019), viltolarsen (2020) and tofersen (2023).',
    },
    {
      title: 'Békés, Langley & Crews (2022), "PROTAC targeted protein degraders: the past is prologue", Nature Reviews Drug Discovery 21:181-200',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/8765495/',
      detail:
        'Event-driven pharmacology defined as a drug transiently recruited to a target in a catalytic manner so that degradation produces the effect, against occupancy-driven pharmacology in which the drug blocks the target\'s function and has a one-to-one relationship with it; "a single PROTAC molecule can perform iteratively", acting pseudo-catalytically so a large excess is not needed; the human genome is estimated to encode more than 600 E3 ligases, of which degraders use only a handful, mainly CRBN and VHL (others mentioned: MDM2, IAPs, DCAF15, DCAF16, RNF4, RNF114, KEAP1, FEM1B); degradation efficiency reported as DC50/Dmax; PROTACs fall outside the rule of five and have higher molecular weights than it allows.',
    },
    {
      title: 'Wikipedia, "Lenalidomide"',
      url: 'https://en.wikipedia.org/wiki/Lenalidomide',
      detail:
        'Changes the substrate specificity of the CRL4-CRBN E3 ubiquitin ligase complex (DDB1, CUL4A, ROC1 and cereblon, the substrate adapter and the drug\'s primary target); IKZF1, IKZF3 and CK1α are then recruited, ubiquitinated and degraded by the proteasome; classified as an immunomodulatory imide drug or cereblon E3 ligase modulator; half-life 3 hours; approved for medical use in the US in 2005 (MDS December 2005, multiple myeloma with dexamethasone 2006, post-transplant maintenance 2017).',
    },
    {
      title: 'Hurvitz et al. (2025), "Vepdegestrant, a PROTAC Estrogen Receptor Degrader, in Advanced Breast Cancer", New England Journal of Medicine (VERITAC-2)',
      url: 'https://synapse.mskcc.org/synapse/works/228141',
      detail:
        '624 randomised (313 vepdegestrant, 311 fulvestrant). Among the 270 with ESR1 mutations, median progression-free survival 5.0 months (95% CI 3.7-7.4) vs 2.1 (1.9-3.5), hazard ratio 0.58 (0.43-0.78), P<0.001. Among all patients, 3.8 (3.7-5.3) vs 3.6 (2.6-4.0), hazard ratio 0.83 (0.69-1.01), P=0.07.',
    },
    {
      title: 'American Association for Cancer Research, "First-in-class protein degrader approved for ESR1-mutated breast cancer" (2026)',
      url: 'https://www.aacr.org/patients-caregivers/progress-against-cancer/first-in-class-protein-degrader-approved-for-esr1-mutated-breast-cancer/',
      detail:
        'FDA decision 1 May 2026 for adults with ER-positive, HER2-negative, advanced or metastatic breast cancer carrying an ESR1 mutation that has progressed after at least one prior line of endocrine therapy, with Guardant360 CDx as the companion diagnostic; states that vepdegestrant is "the first PROTAC approved for any cancer indication" and "the first PROTAC to be approved by the FDA for any cancer type"; quotes VERITAC-2 in 270 adults randomised 1:1 to oral vepdegestrant 200 mg daily or intramuscular fulvestrant 500 mg every 28 days, median progression-free survival 5 against 2.1 months (patients on vepdegestrant 43% less likely to progress, consistent with the published hazard ratio of 0.58), objective response 19% against 4%, median follow-up 7.4 and 6 months.',
    },
    {
      title: 'Wikipedia, "Vepdegestrant"',
      url: 'https://en.wikipedia.org/wiki/Vepdegestrant',
      detail:
        'An oral PROTAC that recruits the ubiquitin-proteasome system to degrade the estrogen receptor, developed by Arvinas and Pfizer; FDA approval May 2026 for adults with ER-positive, HER2-negative, ESR1-mutated advanced or metastatic breast cancer after at least one line of endocrine therapy; the phase 3 VERITAC-2 trial (NCT05654623) randomised 624 adults 1:1 against fulvestrant, of whom 270 had ESR1-mutated tumours, and met its primary progression-free survival endpoint in the ESR1-mutant population but not in the overall population.',
    },
  ],
}
