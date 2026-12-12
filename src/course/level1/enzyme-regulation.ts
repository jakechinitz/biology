import { fmt, num } from '../answers'
import type { Topic } from '../types'

export const enzymeRegulation: Topic = {
  id: 'l1-enzyme-regulation',
  level: 1,
  unit: 'binding',
  title: 'Turning enzymes up and down',
  summary: 'Competitive inhibitors raise Km, noncompetitive ones lower Vmax; IC50 depends on substrate while Ki does not; end products throttle the first step of their pathway; phosphorylation flips enzymes in seconds.',
  prereqs: ['l1-enzymes', 'l1-allostery'],
  minutes: 20,
  why: `A cell full of enzymes running flat out would waste its resources and poison itself with **intermediates**
(the half-made molecules partway along a pathway). It controls them constantly: end products slow the enzymes that make
them, **kinases** (enzymes that bolt phosphate groups onto other proteins) switch enzymes on and off in seconds,
and roughly three in ten approved drugs work by inhibiting an enzyme. Knowing how each kind of control changes the
Michaelis-Menten curve is what lets you read a drug's potency correctly and understand how pathways regulate
themselves.`,
  body: [
    {
      kind: 'text',
      md: `Swallow an aspirin for a headache and, soon after, an enzyme in your tissues that makes pain and
inflammation signals has stopped working. Nothing removed it; a small molecule jammed it. Drugs like this are one of
several ways an enzyme's activity can be turned down, and cells use the same tricks on themselves.

A cell has two dials on any enzyme. It can change **how much** enzyme there is, by making or destroying it,
which takes minutes to hours and is the subject of Level 4. Or it can change **how active** the existing enzyme is,
which takes seconds or less. This topic is about the second dial: inhibitors, allosteric effectors and covalent
modification.`,
    },
    {
      kind: 'text',
      md: `**Competitive inhibition.** A **competitive inhibitor** I binds the active site, so substrate and inhibitor
exclude each other: $E + I \\rightleftharpoons EI$, with dissociation constant $K_i$ (the **inhibition constant**).
Repeat the Michaelis-Menten derivation with one more form of the enzyme. In steady state $[ES] = [E][S]/K_M$ and
$[EI] = [E][I]/K_i$, and total enzyme is $[E]_T = [E] + [ES] + [EI]$. Solving for $v = k_{cat}[ES]$:

$$v = \\frac{V_{max}\\,[S]}{K_M\\left(1 + [I]/K_i\\right) + [S]}.$$

The inhibitor multiplies $K_M$ by $\\alpha = 1 + [I]/K_i$ and leaves $V_{max}$ alone: enough substrate will always
outcompete it.`,
    },
    {
      kind: 'text',
      md: `**Noncompetitive inhibition.** A **noncompetitive inhibitor** binds elsewhere, often at an allosteric site,
equally well whether or not substrate is bound, and the enzyme with inhibitor attached does not work. A fraction
$1/(1 + [I]/K_i)$ of enzymes is free of inhibitor, so

$$v = \\frac{V_{max}}{1 + [I]/K_i}\\cdot\\frac{[S]}{K_M + [S]}.$$

Now $V_{max}$ falls and $K_M$ is unchanged. No amount of substrate rescues the enzyme, because substrate does not
compete for the inhibitor's site.`,
    },
    {
      kind: 'text',
      md: `| Type | Binds | Apparent $K_M$ | Apparent $V_{max}$ | Overcome by more substrate? |
|---|---|---|---|---|
| Competitive | free enzyme, at the active site | raised | unchanged | yes |
| Noncompetitive | free enzyme and ES equally | unchanged | lowered | no |
| Uncompetitive | only the ES complex | lowered | lowered | no (gets worse) |
| Mixed | both, with different affinities | raised or lowered | lowered | partly |`,
    },
    { kind: 'sim', sim: 'michaelis-menten', caption: 'Switch on a competitive inhibitor: the curve stretches to the right but still reaches the same Vmax. Switch to noncompetitive: the whole curve is scaled down and Km stays put.' },
    {
      kind: 'text',
      md: `**IC50 is not Ki.** Drug potency is usually reported as an **IC50** (inhibitory concentration, 50%): the
inhibitor concentration that halves the enzyme's activity under the conditions of the **assay**, the lab measurement
of the enzyme's activity. For a competitive inhibitor, set the inhibited rate to half
the uninhibited one:

$$\\frac{K_M + [S]}{K_M(1 + [I]/K_i) + [S]} = \\frac{1}{2} \\quad\\Longrightarrow\\quad IC_{50} = K_i\\left(1 + \\frac{[S]}{K_M}\\right).$$

This is the **Cheng-Prusoff** relation (1973). The IC50 of a competitive inhibitor rises with the substrate
concentration of the assay, while $K_i$, a true dissociation constant, does not. For a noncompetitive inhibitor,
$IC_{50} = K_i$ at any substrate level.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `An IC50 belongs to an experiment, not to a molecule. Many kinase inhibitors (drugs that block kinases, a large
class of cancer drugs) compete with ATP, the kinase's source of phosphate, for the same pocket. Measured with
ATP at the kinase's $K_M$, they show $IC_{50} = 2K_i$. Inside a cell ATP is 1-5 mM, while most kinases' $K_M$ for ATP
is in the low to mid micromolar range, so with ATP at 100 times $K_M$ the same drug needs about $101\\,K_i$ for half
inhibition.

Comparing IC50 values from assays run at different substrate levels compares the assays.`,
    },
    {
      kind: 'text',
      md: `**Feedback inhibition.** Many pathways run as a chain, A → B → C → … → Z. Very often the final product Z
inhibits the enzyme of the **first committed step** (the first step whose product has no use except to continue
down this pathway), usually allosterically. Threonine deaminase, which begins the
route from threonine to isoleucine, was one of the first examples found: isoleucine inhibits it and valine, made by a
parallel route, activates it. ATCase, inhibited by CTP, is another. In **glycolysis**, the ten-step pathway that
splits glucose for energy (Level 3), ATP binds an allosteric site on phosphofructokinase, an early enzyme of the
pathway, and slows it when energy is plentiful.`,
    },
    {
      kind: 'text',
      md: `Why the first step? Shutting off the start means no intermediates pile up and no material is spent making
something not needed. And because the regulated enzymes are usually cooperative, the brake engages sharply: when Z
is in excess the **flux** (the flow of material through the pathway) nearly stops, and when Z is consumed it restarts. Supply then tracks demand without anything
measuring demand directly.

Level 3 asks how control is shared among a pathway's enzymes; Level 4 meets the same
negative feedback in gene circuits.`,
    },
    {
      kind: 'text',
      md: `**Covalent switches: phosphorylation.** A **kinase** transfers the end phosphate of ATP onto a serine,
threonine or tyrosine side chain of a target protein; a **phosphatase** removes it. The phosphate adds about two
negative charges at cellular pH, enough to change a protein's shape, its partners or its activity, much as an
allosteric effector would but attached until removed. The classic case is glycogen phosphorylase, the enzyme that
breaks down the glycogen stored in liver and muscle when fuel is needed, which Edmond
Fischer and Edwin Krebs showed is switched to its active form by phosphorylation (Nobel Prize 1992).

The human genome (the full set of human DNA) has about 500 protein kinase genes, about 2% of all genes, and up to 30% of human proteins may be
modified by them; some 230,000 phosphorylation sites have been mapped. Each switch costs one ATP, which buys speed
and reversibility. Level 4 shows how chains of kinases turn this into amplifiers and switches.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**About 500 human protein kinases; up to 30% of proteins phosphorylated; about 29% of approved drugs (as of
2017) are enzyme inhibitors.**`,
    },
    {
      kind: 'text',
      md: `**How drugs inhibit enzymes.**

| Drug | Enzyme | How it inhibits |
|---|---|---|
| Statins, cholesterol-lowering drugs (lovastatin, first marketed 1987) | HMG-CoA reductase, the rate-limiting (slowest, controlling) enzyme of cholesterol synthesis | competitive: mimics the substrate |
| Methotrexate, a cancer and arthritis drug | dihydrofolate reductase, needed to make thymidine, the T building block of DNA | blocks thymidine synthesis, halting dividing cells |
| Oseltamivir (Tamiflu), a flu drug | influenza neuraminidase, which new flu viruses use to cut themselves free of the cell | mimics the reaction's transition state |
| Aspirin | cyclooxygenase, which makes the pain and inflammation signals | irreversible: chemically modifies the enzyme |
| Imatinib (approved 2001), a leukaemia drug | the BCR-ABL kinase, stuck "on" in that leukaemia (allostery topic) | binds the ATP pocket only in the kinase's inactive shape, keeping ATP out and the kinase locked |
| Asciminib | the same kinase | allosteric, at a distant pocket |

Two lessons from the previous topic show up here. Transition-state mimics can bind extraordinarily tightly, because
enzymes evolved to grip the transition state. And an **irreversible** inhibitor such as aspirin is not described by
$K_i$ at all: enzyme activity returns only as the cell makes new enzyme, so the effect can outlast the drug. Level 8
treats small-molecule drugs in depth.`,
    },
  ],
  worked: {
    problem: `An enzyme has $K_M = 50$ µM and runs with substrate at 200 µM. A competitive inhibitor has $K_i = 10$ nM.
What IC50 would an assay at this substrate level report? What fraction of activity remains at 100 nM inhibitor? How
would a noncompetitive inhibitor with the same $K_i$ compare?`,
    steps: [
      'Cheng-Prusoff: $IC_{50} = K_i(1 + [S]/K_M) = 10 \\times (1 + 200/50) = 50$ nM.',
      'At $[I] = 100$ nM: $\\alpha = 1 + 100/10 = 11$, so apparent $K_M = 550$ µM.',
      'Remaining activity: $(K_M + [S])/(\\alpha K_M + [S]) = 250/(550 + 200) = 1/3$.',
      'Noncompetitive with $K_i = 10$ nM: remaining activity $1/(1 + 100/10) = 1/11 \\approx 9\\%$, and its IC50 is 10 nM.',
    ],
    answer: `The competitive inhibitor reports an IC50 of 50 nM, five times its $K_i$, and leaves a third of the activity
at 100 nM. A noncompetitive inhibitor of identical affinity looks five times more potent here, and leaves only 9%,
because the substrate cannot push it off.`,
  },
  problems: [
    {
      id: 'ic50-from-ki',
      make(rng) {
        const ki = rng.pick([1, 5, 20, 100])
        const km = rng.pick([10, 50, 200])
        const s = rng.pick([5, 50, 500, 2000])
        const ic50 = ki * (1 + s / km)
        return {
          kind: 'numeric',
          prompt: `A competitive inhibitor has $K_i = ${ki}$ nM. The enzyme's $K_M$ is ${km} µM and the assay uses ${s} µM substrate.
What IC50, in nM, will the assay report?`,
          answer: ic50,
          unit: 'nM',
          solution: `$IC_{50} = K_i(1 + [S]/K_M) = ${ki} \\times (1 + ${s}/${km}) = ${ki} \\times ${fmt(1 + s / km)} \\approx$ ${num(ic50)} nM.`,
          hint: 'Cheng-Prusoff for a competitive inhibitor.',
        }
      },
    },
    {
      id: 'ki-from-ic50',
      make(rng) {
        const ic50 = rng.pick([30, 100, 250, 1000])
        const ratio = rng.pick([0.5, 1, 4, 10, 20])
        const ki = ic50 / (1 + ratio)
        return {
          kind: 'numeric',
          prompt: `A kinase inhibitor competes with ATP. Its IC50 is ${ic50} nM in an assay where ATP is at ${ratio} times the
enzyme's $K_M$ for ATP. What is its $K_i$, in nM?`,
          answer: ki,
          unit: 'nM',
          solution: `$K_i = IC_{50}/(1 + [S]/K_M) = ${ic50}/(1 + ${ratio}) \\approx$ ${num(ki)} nM.`,
        }
      },
    },
    {
      id: 'apparent-km',
      make(rng) {
        const km = rng.pick([5, 20, 80, 300])
        const ki = rng.pick([2, 10, 50])
        const i = rng.pick([5, 20, 100, 500])
        const kmApp = km * (1 + i / ki)
        return {
          kind: 'numeric',
          prompt: `An enzyme with $K_M = ${km}$ µM is exposed to ${i} nM of a competitive inhibitor with $K_i = ${ki}$ nM. What is the
apparent $K_M$, in µM?`,
          answer: kmApp,
          unit: 'µM',
          solution: `$K_M^{app} = K_M(1 + [I]/K_i) = ${km} \\times (1 + ${i}/${ki}) = ${km} \\times ${fmt(1 + i / ki)} \\approx$ ${num(kmApp)} µM. $V_{max}$ is unchanged.`,
        }
      },
    },
    {
      id: 'noncompetitive-activity',
      make(rng) {
        const ki = rng.pick([1, 5, 20, 100])
        const i = rng.pick([1, 3, 10, 50, 200])
        const left = 100 / (1 + i / ki)
        return {
          kind: 'numeric',
          prompt: `A noncompetitive inhibitor with $K_i = ${ki}$ µM is present at ${i} µM. What percentage of the enzyme's activity
remains, at any substrate concentration?`,
          answer: left,
          unit: '%',
          solution: `Only enzymes without inhibitor work: $1/(1 + [I]/K_i) = 1/(1 + ${fmt(i / ki)}) \\approx$ ${num(left)}%.`,
        }
      },
    },
    {
      id: 'competitive-activity',
      make(rng) {
        const km = rng.pick([10, 50, 200])
        const sRatio = rng.pick([0.2, 1, 5, 20])
        const s = km * sRatio
        const iRatio = rng.pick([1, 3, 10])
        const left = (100 * (km + s)) / (km * (1 + iRatio) + s)
        return {
          kind: 'numeric',
          prompt: `An enzyme has $K_M = ${km}$ µM and works on ${fmt(s)} µM substrate. A competitive inhibitor is added at ${iRatio}
times its $K_i$. What percentage of the uninhibited rate remains?`,
          answer: left,
          unit: '%',
          solution: `$v_I/v_0 = (K_M + [S])/(K_M(1 + [I]/K_i) + [S]) = (${km} + ${fmt(s)})/(${km} \\times ${1 + iRatio} + ${fmt(s)}) \\approx$ ${num(left)}%.
${sRatio >= 5 ? 'High substrate largely outcompetes the inhibitor.' : 'At low substrate the inhibitor bites hard.'}`,
        }
      },
    },
    {
      id: 'assay-shift',
      make(rng) {
        const s1 = rng.pick([0.1, 1])
        const s2 = rng.pick([10, 50, 100])
        const ratio = (1 + s2) / (1 + s1)
        return {
          kind: 'numeric',
          prompt: `The same competitive inhibitor is tested in two assays: one with substrate at ${s1} $K_M$, one at ${s2} $K_M$.
By what factor is the IC50 higher in the second assay?`,
          answer: ratio,
          unit: '×',
          solution: `$IC_{50} \\propto 1 + [S]/K_M$: $(1 + ${s2})/(1 + ${s1}) \\approx$ ${num(ratio)}. Same molecule, same $K_i$.`,
        }
      },
    },
    {
      id: 'saturating-substrate',
      make() {
        return {
          kind: 'choice',
          prompt: 'Substrate builds up to many times $K_M$ inside a cell. Which inhibitor keeps working?',
          options: [
            'A noncompetitive inhibitor, because it lowers $V_{max}$ and substrate cannot displace it.',
            'A competitive inhibitor, because more substrate makes the active site easier to reach.',
            'Both equally, because inhibition depends only on $K_i$.',
            'Neither, because enzymes ignore inhibitors once saturated with substrate.',
          ],
          correct: 0,
          solution: `A competitive inhibitor raises the apparent $K_M$; at $[S] \\gg K_M(1 + [I]/K_i)$ the enzyme runs near $V_{max}$
anyway. A noncompetitive inhibitor removes a fixed fraction of enzyme from service whatever the substrate level.`,
        }
      },
    },
    {
      id: 'feedback',
      make() {
        return {
          kind: 'choice',
          prompt: 'In a five-step pathway, why does the end product typically inhibit the first committed enzyme rather than the last one?',
          options: [
            'Stopping the first step avoids making and stockpiling intermediates the cell does not need.',
            'The first enzyme is always the slowest, so it is the only one an inhibitor can affect.',
            'The end product cannot reach the last enzyme because that enzyme is in a different compartment.',
            'Inhibiting the last step would raise the end product\'s concentration instead of lowering it.',
          ],
          correct: 0,
          solution: `Blocking the last step would leave the earlier steps running and intermediates piling up. Throttling the
entry point, usually through an allosteric and cooperative site, stops the whole flux at its source.`,
        }
      },
    },
    {
      id: 'phosphorylation',
      make() {
        return {
          kind: 'choice',
          prompt: 'How does phosphorylation by a kinase change an enzyme\'s activity?',
          options: [
            'It attaches a phosphate carrying about two negative charges to a Ser, Thr or Tyr side chain, shifting the enzyme\'s shape or interactions until a phosphatase removes it.',
            'It cuts the enzyme\'s chain at a specific site, permanently activating it.',
            'It supplies the energy of ATP directly to the active site, speeding each catalytic cycle.',
            'It adds a phosphate to the substrate, which then binds the enzyme more tightly.',
          ],
          correct: 0,
          solution: `Phosphorylation is a reversible covalent switch: the added charge changes conformation, like a bound
allosteric effector that stays until removed. Cutting the chain (as in activating digestive enzymes) is a different,
irreversible mechanism.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Enzyme inhibitor',
      url: 'https://en.wikipedia.org/wiki/Enzyme_inhibitor',
      detail: 'Competitive raises K_M, leaves V_max; noncompetitive lowers V_max, leaves K_M; uncompetitive lowers both; mixed; aspirin a suicide inhibitor of cyclooxygenase; methotrexate blocks dihydrofolate reductase and thymidine synthesis; oseltamivir mimics the transition state; ATP inhibits PFK1 allosterically; ≈ 29% of approved drugs are enzyme inhibitors (2017).',
    },
    {
      title: 'Wikipedia: IC50',
      url: 'https://en.wikipedia.org/wiki/IC50',
      detail: 'IC50 depends on assay conditions (for ATP-dependent enzymes, on ATP concentration) and is not a direct measure of affinity; related to K_i by Cheng & Prusoff, Biochem. Pharmacol. (1973).',
    },
    {
      title: 'Knight & Shokat, "Features of selective kinase inhibitors", Chem. Biol. 12:621 (2005)',
      url: 'https://shokatlab.ucsf.edu/pdfs/15975507.pdf',
      detail: 'Intracellular ATP 1-5 mM; most kinase K_M values for ATP in the low to mid micromolar range; IC50 = K_i(1 + [ATP]/K_M,ATP), so cellular potency depends on the target\'s K_M for ATP.',
    },
    {
      title: 'Wikipedia: Imatinib',
      url: 'https://en.wikipedia.org/wiki/Imatinib',
      detail: 'US approval May 2001; locks BCR-ABL in a closed, self-inhibited conformation.',
    },
    {
      title: 'Wikipedia: Bcr-Abl tyrosine-kinase inhibitor',
      url: 'https://en.wikipedia.org/wiki/Bcr-Abl_tyrosine-kinase_inhibitor',
      detail: 'Imatinib binds the Abl kinase domain only in its inactive (DFG-out) conformation, preventing ATP from reaching its binding site; asciminib targets the myristoyl pocket allosterically.',
    },
    {
      title: 'Wikipedia: Threonine ammonia-lyase',
      url: 'https://en.wikipedia.org/wiki/Threonine_ammonia-lyase',
      detail: 'Inhibited by isoleucine, the product of its pathway, and activated by valine; one of the first enzymes in which negative feedback was found (Umbarger 1957).',
    },
    {
      title: 'Wikipedia: Aspartate carbamoyltransferase',
      url: 'https://en.wikipedia.org/wiki/Aspartate_carbamoyltransferase',
      detail: 'CTP, end product of the pyrimidine pathway, decreases its activity.',
    },
    {
      title: 'Wikipedia: Protein phosphorylation',
      url: 'https://en.wikipedia.org/wiki/Protein_phosphorylation',
      detail: 'Phosphate adds about two negative charges above pH 7.5; ≈ 230,000 sites in humans; Fischer and Krebs, Nobel Prize 1992, phosphorylase b to a.',
    },
    {
      title: 'Wikipedia: Protein kinase',
      url: 'https://en.wikipedia.org/wiki/Protein_kinase',
      detail: 'About 500 human protein kinase genes, ≈ 2% of genes; up to 30% of human proteins may be modified by kinases; imatinib as a clinical kinase inhibitor.',
    },
    {
      title: 'Wikipedia: Statin',
      url: 'https://en.wikipedia.org/wiki/Statin',
      detail: 'Competitive inhibitors of HMG-CoA reductase, the rate-limiting enzyme of the mevalonate (cholesterol) pathway; lovastatin first marketed in 1987.',
    },
    {
      title: 'Wikipedia: Asciminib',
      url: 'https://en.wikipedia.org/wiki/Asciminib',
      detail: 'Allosteric inhibitor binding the myristoyl pocket of BCR-ABL1.',
    },
    { title: 'Berg, Tymoczko, Gatto & Stryer, Biochemistry', detail: 'Ch. 8, Enzymes: basic concepts and kinetics (inhibition); Ch. 10, Regulatory strategies' },
  ],
}
