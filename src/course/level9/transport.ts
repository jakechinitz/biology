import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Transport: getting to the right tissue.
 *
 * Local constants with sources (full citations in `sources`):
 * - Blood-brain barrier excludes 100% of large-molecule neurotherapeutics and more than 98% of small-molecule drugs;
 *   lipid-soluble molecules under about 400 Da can diffuse across. (Wikipedia, "Blood-brain barrier")
 * - Brain uptake: a non-transported antibody reaches 0.06 ± 0.01 %ID/g (attributed to plasma trapped in the
 *   vasculature); TfR-targeted antibodies 1.6-3.1 %ID/g in mouse; primate HIRMAb 2.0 ± 0.1 %ID/100 g; the enzyme
 *   IDS alone 0.026 ± 0.007 %ID/100 g versus 1.0 ± 0.2 %ID/100 g as a HIRMAb fusion; primate IgG in brain is
 *   < 0.01% of the plasma concentration; brain capillaries about 40 µm apart, endothelium about 300 nm thick;
 *   intra-endothelial volume 0.8 µL/g against a post-vascular volume of 700 µL/g. (Pardridge review)
 * - Wilhelm et al. 2016: median about 0.7% of an injected nanoparticle dose reaches the tumour, across 117 papers.
 * - ASGPR: up to 500,000 sites per hepatocyte, recycled about every 15 minutes, triantennary GalNAc nanomolar
 *   against millimolar for monoantennary (a 10^6-fold gain).
 * - Oral bioavailability: imatinib 98%, erlotinib 59%, propranolol 25% despite complete absorption, atorvastatin
 *   about 14%.
 */
const BBB_PASSIVE_DA = 400
const TUMOUR_MEDIAN_ID = 0.007
const ASGPR_SITES = 500_000

/** Barriers in series, for the ordering problem. */
const ORAL_JOURNEY = [
  'the tablet dissolves in the fluid of the stomach and small intestine',
  'the dissolved drug crosses the single layer of cells lining the gut',
  'intestinal CYP3A4 and efflux pumps in those cells return or destroy part of it',
  'what survives enters the portal vein, which runs straight to the liver',
  'the liver metabolises a further fraction on this first pass',
  'the remainder reaches the general circulation and is distributed',
]

/** Routes that bypass a barrier, for the matching problem. */
const BYPASSES = [
  { route: 'intrathecal injection, into the cerebrospinal fluid', barrier: 'the blood-brain barrier' },
  { route: 'injection into the eye (intravitreal)', barrier: 'the blood-retina barrier and whole-body exposure' },
  { route: 'an inhaler', barrier: 'the gut wall and the liver first pass, for a lung target' },
  { route: 'intravenous infusion', barrier: 'the gut wall and the liver first pass' },
  { route: 'a GalNAc sugar cluster on the drug', barrier: 'the cell membrane of the hepatocyte' },
]

export const transport: Topic = {
  id: 'l9-transport',
  level: 9,
  unit: 'pharmacology',
  title: 'Transport: getting to the right tissue',
  summary:
    'Barriers multiply: gut wall, liver, capillary endothelium, cell membrane, endosome. Each is a fraction, and the product is why most good molecules never become drugs.',
  prereqs: ['l9-pk', 'l8-gene-delivery'],
  minutes: 22,
  why: `Follow a swallowed drug from the gut to the blood and then to the tissue where it acts. At each crossing,
ask what fraction of the amount that arrived makes it through. The answer can change dramatically over a
short journey.`,
  body: [
    {
      kind: 'text',
      md: `Swallow 100 mg of propranolol, a drug for high blood pressure and tremor, and the gut absorbs essentially
all of it. About 25 mg reaches the circulation. The other 75 mg was destroyed on the way, in the wall of the
intestine and in the liver, before it ever saw a receptor.

That is the pattern of this whole topic. A drug's journey is a series of gates, each passing some fraction, and
fractions multiply.`,
    },
    {
      kind: 'text',
      md: `## Oral bioavailability is a product

$$F = F_a \\times F_g \\times F_h$$

- $F_a$: the fraction that dissolves and is absorbed across the gut lining at all.
- $F_g$: the fraction that survives the gut wall. The cells lining the intestine carry CYP3A4, the enzyme of the
  previous topic, and efflux pumps that push drug back into the gut lumen.
- $F_h$: the fraction that survives the **first pass** through the liver. Blood from the intestine does not go to
  the body; it goes down the portal vein straight into the liver, which is positioned exactly to intercept
  everything absorbed from food. The liver is the gatekeeper and it was not built with pharmacology in mind.

Real numbers: imatinib 98%; erlotinib (another kinase inhibitor, used in lung cancer) 59%; propranolol 25% with
complete absorption; atorvastatin about 14%. Remdesivir, an antiviral given for COVID-19, is the extreme: it cannot
be given orally at all, because the dose would be trapped in the liver, so it is infused.

Two consequences worth holding. A low $F$ is survivable if it is *reproducible*; it is lethal to a programme if it
varies between patients, because then the same tablet gives one person a therapeutic exposure and another a toxic
one. And the liver first pass can be bypassed entirely: sublingual propranolol reaches 63% against 25% swallowed,
because the blood under the tongue does not drain into the portal vein.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Barriers multiply.** $0.9 \\times 0.8 \\times 0.35 = 0.25$. Three gates that each look acceptable give an
oral bioavailability of 25%, and the dose has to be four times the dose an injection would need.`,
    },
    {
      kind: 'check',
      prompt: `Half the starting amount survives a first barrier. Half of what arrives survives a second. Why would
adding the two losses give the wrong answer?`,
      explanation: `The second loss applies to the half that arrived. Half of a half survives, leaving a quarter of the
starting amount. Label the denominator at each crossing before multiplying the fractions.`,
    },
    {
      kind: 'text',
      md: `## The hardest barrier: the brain

Capillaries elsewhere in the body leak: their lining cells have gaps, and dissolved molecules pass between them. In
the brain they do not. The **blood-brain barrier** is built from three things:

- capillary **endothelial cells** (the flat cells forming the tube wall) sealed to each other by **tight
  junctions**, protein belts made of occludin, claudins (claudin-5 in particular) and JAM-A, held together by
  scaffolding proteins;
- **pericytes**, contractile cells embedded in the capillary's basement membrane;
- the end-feet of **astrocytes**, the star-shaped support cells of the brain, wrapped around the outside.

The result is a tube with no gaps, so everything must go *through* a cell rather than between cells. Only
fat-soluble molecules below about **${BBB_PASSIVE_DA} daltons** diffuse across. The barrier excludes **100% of
large-molecule neurotherapeutics and more than 98% of all small-molecule drugs**.

Those are the two numbers that govern neurology and psychiatry as industries.`,
    },
    {
      kind: 'text',
      md: `## How badly an antibody does in the brain

Put numbers on "100% excluded". The usual unit is **percent of injected dose per gram of tissue** (%ID/g), or per
100 g for a primate brain, which weighs about 100 g.

| What was dosed | Brain uptake |
|---|---|
| an antibody with no transport mechanism (mouse) | **0.06 ± 0.01 %ID/g**, and even that is attributed to plasma trapped inside the capillaries rather than to transport |
| antibodies against the transferrin receptor (mouse) | 1.6 to 3.1 %ID/g |
| a chimeric antibody against the insulin receptor (primate) | 2.0 ± 0.1 %ID/100 g |
| the enzyme iduronate-2-sulfatase alone (primate) | 0.026 ± 0.007 %ID/100 g |
| the same enzyme fused to that antibody (primate) | **1.0 ± 0.2 %ID/100 g** |

And the concentration comparison: in primates, IgG in brain is **less than 0.01% of the plasma concentration**.

The last two rows are the strategy. **Receptor-mediated transcytosis** uses a receptor that the barrier already
ferries things across for, usually the **transferrin receptor** (which imports iron) or the insulin receptor, as a
molecular lift. Fusing the enzyme to such an antibody raised its brain delivery from 0.026 to 1.0 %ID/100 g, a
factor of ${fmt(1.0 / 0.026)}, which is the difference between an untreatable and a treatable disease; chronic
treatment with one such fusion reduced lysosomal inclusion bodies in mice by 73%.

The geometry explains why the barrier is so absolute and so tantalising. Brain capillaries are only about **40 µm**
apart, so from Level 0's diffusion arithmetic nothing in the brain is far from a blood vessel, and the endothelium
is only about **300 nm** thick. But the space inside those endothelial cells is **0.8 µL per gram** of brain against
**700 µL per gram** outside them, a thousandfold difference: a drug that gets into the endothelial cell and no
further has gone nowhere.`,
    },
    {
      kind: 'media',
      id: 'clathrin-pits-fluorescence-cil10105',
      caption:
        'A real fluorescence micrograph, not a drawing: human retinal pigment epithelial cells, with each green dot a clathrin-coated pit, the machinery that pulls a receptor and whatever it is holding into the cell. The red is a different protein at the points where the cell grips its surface and the blue is the nuclei; only the green dots matter here. Receptor-mediated delivery — a GalNAc cluster on an siRNA, an antibody against the transferrin receptor — is a way of getting a drug into one of those dots.',
    },
    {
      kind: 'text',
      md: `## Other barriers, with their numbers

**Solid tumours.** A tumour's blood supply is disorganised, its interstitial pressure is high, and large molecules
move through it slowly. Across 117 published studies of nanoparticle delivery, the median fraction of the injected
dose reaching the tumour was about **${fmt(TUMOUR_MEDIAN_ID * 100)}%**, and that figure had not improved over the
preceding decade. Antibody-drug conjugates (Level 8) work despite this because the payload is potent enough that
small fractions suffice.

**The cell membrane, and then the endosome.** A small, uncharged, reasonably greasy molecule of a few hundred
daltons crosses a bilayer unaided; the blood-brain barrier's limit of about 400 daltons is the strict end of the same
rule. Nothing much larger crosses anywhere. Antibodies, oligonucleotides, mRNA and gene-editing machinery all have to be taken in by
**endocytosis**, the process of the membrane folding inwards to swallow something, and then escape from the
resulting bubble before it is delivered to a lysosome and digested. Level 8 measured that escape, and it is a small
percentage of what went in.

**The liver, which is easy.** Contrast all of the above with hepatocytes, the liver's working cells. They carry the
**asialoglycoprotein receptor** (ASGPR), whose natural job is to pull sugar-marked proteins out of the blood for
destruction. Each hepatocyte carries up to **${ASGPR_SITES.toLocaleString('en-US')}** of them, and the receptor
cycles to the surface and back about every **15 minutes** whether or not it is carrying anything. Hang three copies
of the sugar **GalNAc** off a drug and its affinity goes from millimolar (one copy) to nanomolar (three), a
**${num(1e6)}**-fold gain, and the conveyor does the rest.

That one accident of anatomy is why the liver has more approved genetic medicines than every other organ combined.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `There are only three ways past a barrier: **be small and greasy enough to diffuse through it**, **hitch a
ride on a receptor that already crosses it**, or **inject past it**. Nusinersen takes the third route: 12 mg
delivered into the cerebrospinal fluid, where the blood-brain barrier is simply not in the way.`,
    },
    {
      kind: 'text',
      md: `## Injecting past the barrier

If a target sits behind a barrier, put the drug on the far side of it.

| Route | What it bypasses | Price |
|---|---|---|
| intrathecal (into the cerebrospinal fluid) | the blood-brain barrier | a lumbar puncture per dose |
| intravitreal (into the eye) | the blood-retina barrier and the rest of the body | an injection into the eye |
| inhaled | the gut and the liver first pass, for lung targets | formulation, and deposition is uneven |
| intratumoural | the tumour's own circulation | only reachable tumours |
| intravenous | the gut and the liver first pass | a clinic visit |

Research strategies aim at the barrier itself: opening it transiently with an osmotic shock or a vasoactive
molecule such as bradykinin, focusing ultrasound on one spot to open it there, blocking the P-glycoprotein pump that
throws drugs back out, or borrowing a carrier that already imports glucose or amino acids.

**What this sets.** Transport is most of what determines a modality's addressable disease list. A small molecule
goes everywhere, including the brain, if it is small and greasy. An antibody goes everywhere outside cells except
the brain. A GalNAc-siRNA goes to the liver. An intrathecal oligonucleotide goes to the central nervous system and
not much else. That is not a ranking; it is a map, and the next unit uses it.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Two traps. **Plasma concentration is not tissue concentration**: an antibody at 100 nM in blood is at well
under 0.01 nM in brain, so occupancy arithmetic run on the plasma number is meaningless there. And **a barrier
crossed is not a target engaged**: the drug still has to leave the endothelial cell, cross the interstitium, enter
the right cell, and escape the endosome, and each of those is another fraction.`,
    },
  ],
  media: ['coated-vesicles-tem-cil39768'],
  worked: {
    problem: `A compound is 90% absorbed from the gut, loses 20% to the intestinal wall, and 65% of what reaches the
liver is extracted on the first pass. (a) What is its oral bioavailability? (b) An intravenous dose of 8 mg gives the
required exposure. What oral dose is needed? (c) The drug's target is in the brain, and the brain concentration is
0.3% of the plasma concentration. If the free plasma concentration at that dose is 200 nM and the target has
$K_d = 2$ nM, what occupancy is achieved in the brain?`,
    steps: [
      '(a) $F = 0.90 \\times 0.80 \\times 0.35 = 0.252$.',
      '(b) Oral dose $= 8 / 0.252 = 31.7$ mg.',
      '(c) Brain free concentration $= 200 \\times 0.003 = 0.6$ nM. Occupancy $= 0.6/(0.6 + 2) = 0.231$, so 23%.',
    ],
    answer: `$F = 25\\%$, so about 32 mg orally for the effect of 8 mg intravenously, and only 23% brain target
occupancy despite 99% occupancy in the plasma ($200/202$). Part (c) is the usual shape of a central nervous system
programme: the pharmacokinetics are fine, the plasma occupancy is excellent, and the drug still does not work,
because a 300-fold concentration gap turns a 100-fold excess over $K_d$ into a threefold shortfall.`,
  },
  problems: [
    {
      id: 'bioavailability-product',
      make(rng) {
        const fa = rng.pick([0.6, 0.75, 0.9, 1.0])
        const fg = rng.pick([0.5, 0.7, 0.8, 0.95])
        const fh = rng.pick([0.2, 0.35, 0.5, 0.8])
        const f = fa * fg * fh
        return {
          kind: 'numeric',
          prompt: `A drug is ${Math.round(fa * 100)}% absorbed from the gut; ${Math.round(fg * 100)}% of what is
absorbed survives the gut wall; and ${Math.round(fh * 100)}% of what reaches the liver survives the first pass. What
is its oral bioavailability, as a percentage?`,
          answer: f * 100,
          unit: '%',
          solution: `$F = ${fa} \\times ${fg} \\times ${fh} = ${fmt(f)}$, i.e. ${fmt(f * 100)}%.`,
          hint: 'Barriers in series multiply.',
        }
      },
    },
    {
      id: 'oral-for-iv',
      make(rng) {
        const ivDose = rng.pick([2, 5, 8, 20, 50])
        const f = rng.pick([0.14, 0.25, 0.59, 0.98])
        const oral = ivDose / f
        return {
          kind: 'numeric',
          prompt: `An intravenous dose of ${ivDose} mg gives the exposure a patient needs. The oral bioavailability of
the same drug is ${Math.round(f * 100)}%. What oral dose gives the same exposure?`,
          answer: oral,
          unit: 'mg',
          solution: `$\\text{dose} = ${ivDose}/${f} = ${fmt(oral)}$ mg.`,
        }
      },
    },
    {
      id: 'brain-occupancy',
      make(rng) {
        const plasma = rng.pick([20, 100, 200, 1000])
        const ratio = rng.pick([0.0001, 0.001, 0.003, 0.02])
        // Kd values below 2 nM let a learner who forgets the brain/plasma ratio land inside the tolerance,
        // because both occupancies saturate; 2-40 nM keeps the wrong method out at every parameter combination.
        const kd = rng.pick([2, 10, 40])
        const brain = plasma * ratio
        const p = brain / (brain + kd)
        return {
          kind: 'numeric',
          prompt: `A drug reaches a free plasma concentration of ${plasma} nM. Its concentration in brain tissue is
${ratio * 100}% of the plasma concentration. The target in the brain has $K_d = ${kd}$ nM. What percentage of that
target is occupied?`,
          answer: p * 100,
          unit: '%',
          solution: `Brain concentration $= ${plasma} \\times ${ratio} = ${fmt(brain)}$ nM, so
$p = ${fmt(brain)}/(${fmt(brain)} + ${kd}) = ${fmt(p)}$, i.e. ${fmt(p * 100)}%. The plasma occupancy would have been
${fmt((plasma / (plasma + kd)) * 100)}%.`,
          hint: 'Scale the plasma concentration down to the brain first, then use $c/(c+K_d)$.',
        }
      },
    },
    {
      id: 'shuttle-gain',
      make(rng) {
        const bare = rng.pick([0.026, 0.05, 0.01])
        const shuttled = rng.pick([1.0, 1.2, 2.0, 3.1])
        const gain = shuttled / bare
        return {
          kind: 'numeric',
          prompt: `A therapeutic protein given on its own reaches ${bare} %ID per 100 g of brain. Fused to an
antibody against a receptor that the blood-brain barrier already transports, it reaches ${shuttled} %ID per 100 g.
By what factor has brain delivery improved?`,
          answer: gain,
          solution: `$\\dfrac{${shuttled}}{${bare}} = ${fmt(gain)}$-fold. In the published primate experiment the enzyme
iduronate-2-sulfatase went from 0.026 to 1.0 %ID/100 g, about a 38-fold gain.`,
        }
      },
    },
    {
      id: 'tumour-dose',
      make(rng) {
        const dose = rng.pick([10, 50, 100, 400])
        const fraction = rng.pick([0.001, 0.007, 0.02, 0.05])
        const delivered = dose * fraction
        return {
          kind: 'numeric',
          prompt: `A nanoparticle formulation is infused at ${dose} mg, and ${fmt(fraction * 100)}% of the injected
dose reaches the tumour. How many **micrograms** arrive there?`,
          answer: delivered * 1000,
          unit: 'µg',
          solution: `$${dose}\\text{ mg} \\times ${fraction} = ${fmt(delivered)}$ mg $= ${fmt(delivered * 1000)}$ µg.
A survey of 117 studies put the median delivery at about 0.7% of the injected dose.`,
        }
      },
    },
    {
      id: 'galnac-affinity',
      make(rng) {
        const mono = rng.pick([1e-3, 5e-4])
        const tri = rng.pick([1e-9, 5e-9, 2e-8])
        const gain = mono / tri
        return {
          kind: 'numeric',
          prompt: `A single GalNAc sugar binds the asialoglycoprotein receptor with $K_d = ${fmt(mono)}$ M. A
three-armed cluster of them binds with $K_d = ${fmt(tri)}$ M. By what factor is the affinity improved?`,
          answer: gain,
          solution: `$\\dfrac{${fmt(mono)}}{${fmt(tri)}} = ${fmt(gain)}$-fold. Three contacts instead of one, which is the same
multivalency effect that gives an antibody its two arms.`,
        }
      },
    },
    {
      id: 'journey-order',
      make(rng) {
        const start = rng.int(0, 1)
        return {
          kind: 'order',
          prompt: 'Put the stages of a swallowed tablet\'s journey into the bloodstream in order.',
          items: ORAL_JOURNEY.slice(start, start + 5),
          solution: `Dissolution, then the gut wall with its own metabolising enzymes and efflux pumps, then the
portal vein to the liver, then the first pass, then the general circulation. Each stage passes a fraction, and the
fractions multiply to give $F$.`,
        }
      },
    },
    {
      id: 'pick-route',
      make(rng) {
        const chosen = rng.pick(BYPASSES)
        const options = [
          chosen.barrier,
          ...rng.shuffle(BYPASSES.filter((entry) => entry.barrier !== chosen.barrier).map((entry) => entry.barrier)).slice(0, 3),
        ]
        return {
          kind: 'choice',
          prompt: `Which barrier does **${chosen.route}** get around?`,
          options,
          correct: 0,
          solution: `It bypasses ${chosen.barrier}. When a barrier cannot be crossed, the remaining options are to
hitch a ride on a receptor that already crosses it, or to deliver the drug on the far side of it.`,
        }
      },
    },
    {
      id: 'why-not-brain',
      make() {
        return {
          kind: 'choice',
          prompt: `An antibody binds its target with $K_d = 0.1$ nM and reaches 150 nM in plasma, giving essentially
complete occupancy there. The target is inside the brain. Why is the drug likely to fail?`,
          options: [
            'Brain concentrations of an ordinary IgG are under 0.01% of plasma, so the concentration at the target is far below Kd however good the plasma number looks.',
            'Antibodies lose their affinity in cerebrospinal fluid.',
            'The antibody will be cleared too fast, since its half-life in the brain is short.',
            'Occupancy above 99% is toxic, so the dose cannot be given.',
          ],
          correct: 0,
          solution: `Less than 0.01% of 150 nM is under 0.015 nM, which against $K_d = 0.1$ nM is about 13%
occupancy at best. The affinity is irrelevant until the molecule is on the right side of the endothelium.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Blood-brain barrier"',
      url: 'https://en.wikipedia.org/wiki/Blood%E2%80%93brain_barrier',
      detail:
        'Formed by capillary endothelial cells joined by tight junctions of occludin, claudins (including claudin-5) and JAM-A with ZO1 scaffolding, plus astrocyte end-feet and pericytes in the basement membrane; fat-soluble molecules under 400 daltons cross by lipid-mediated passive diffusion; the barrier "excludes 100% of large-molecule neurotherapeutics and more than 98% of all small-molecule drugs"; strategies named include osmotic disruption, bradykinin, focused ultrasound, receptor-mediated transcytosis via insulin or transferrin receptors, carrier-mediated transport, blocking P-glycoprotein efflux, nasal delivery and delivery directly into cerebrospinal fluid.',
    },
    {
      title: 'Pardridge, review of antibody delivery across the blood-brain barrier (PMC10426772)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10426772',
      detail:
        'Mouse TfR antibodies 8D3 and RI7-217 at 60 min: 3.1 ± 0.4 and 1.6 ± 0.2 %ID/g; chimeric 8D3 and its ScFv fusion 2%-3% ID/g; primate HIRMAb 2.5-3.8 %ID/100 g and chimeric HIRMAb 2.0 ± 0.1 %ID/100 g at 2 h; iduronate-2-sulfatase alone 0.026 ± 0.007 %ID/100 g versus HIRMAb-IDS 1.0 ± 0.2 %ID/100 g, and HIRMAb-IDUA 1.2 ± 0.2 %ID/100 g; non-transported mouse OX26 0.06 ± 0.01 %ID/g, attributed to plasma-volume entrapment rather than transport; primate IgG in brain < 0.01% of the plasma concentration (Yadav et al. 2017); capillaries about 40 µm apart (Duvernoy 1981); endothelium 300 nm thick (Cornford 1998); intra-endothelial volume 0.8 µL/g against a post-vascular volume of 700 µL/g; chronic HIRMAb-IDUA reduced lysosomal inclusion bodies by 73%.',
    },
    {
      title: 'Wilhelm et al. (2016), "Analysis of nanoparticle delivery to tumours", Nature Reviews Materials 1:16014 (via the University of Toronto summary)',
      url: 'https://news.engineering.utoronto.ca/many-nanoparticle-based-drugs-reach-tumours-less-one-per-cent-u-t-engineering-study-shows/',
      detail:
        'Median of about 0.7% of injected nanoparticles reach their target, from 117 published papers reporting delivery efficiency; the figure had not changed over the preceding ten years.',
    },
    {
      title: 'Ramírez-Cortés & Ménová (2025), "Hepatocyte targeting via the asialoglycoprotein receptor", RSC Medicinal Chemistry 16:525',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11609720/',
      detail:
        'As many as 500,000 ASGPR surface binding sites per cell, mostly on hepatocytes; endocytosed and recycled approximately every 15 minutes whether or not ligand is present; monoantennary oligosaccharides bind in the millimolar range and triantennary ones in the nanomolar range, a 10^6-fold increase, with little further gain from a fourth arm; approved GalNAc-siRNA drugs givosiran 2019, lumasiran 2020, inclisiran EU 2020 / UK and USA 2021, vutrisiran 2022, nedosiran 2023.',
    },
    {
      title: 'Wikipedia, "First pass effect"',
      url: 'https://en.wikipedia.org/wiki/First_pass_effect',
      detail:
        'Reduction in active drug concentration before it reaches the systemic circulation; the liver is the major site, with the gut lumen and gut wall, lungs and vasculature also contributing; propranolol, lidocaine, clomethiazole and nitroglycerin undergo hepatic first-pass metabolism; remdesivir cannot be given orally because the dose would be largely trapped in the liver.',
    },
    {
      title: 'Wikipedia, "Propranolol"',
      url: 'https://en.wikipedia.org/wiki/Propranolol',
      detail: 'Oral bioavailability 25% despite complete absorption, sublingual 63%, intranasal about 100%; "variable bioavailability due to extensive first-pass metabolism".',
    },
    {
      title: 'Wikipedia, "Atorvastatin"',
      url: 'https://en.wikipedia.org/wiki/Atorvastatin',
      detail: 'Absolute oral bioavailability about 14%; metabolised mainly by CYP3A4.',
    },
    {
      title: 'Wikipedia, "Erlotinib"',
      url: 'https://en.wikipedia.org/wiki/Erlotinib',
      detail: 'Oral bioavailability 59%; median half-life 36.2 h; targets the EGFR tyrosine kinase.',
    },
    {
      title: 'SPINRAZA (nusinersen) US prescribing information, via DailyMed',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dd70cd5f-b0fc-4ba4-a5ea-89a34778bd94',
      detail: 'Administered intrathecally; low-dose regimen 12 mg per dose; terminal half-life 135-177 days in CSF.',
    },
  ],
}
