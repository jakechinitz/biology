import { fmt, num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** MnSOD + superoxide → H₂O₂: k ≈ 2.3 × 10⁹ M⁻¹ s⁻¹; matrix MnSOD ≈ 10-11 µM (Murphy 2009). */
const K_SOD = 2.3e9
/** Respiring on oxygen releases ≈ 500 kJ of heat per mol O₂; an adult produces ≈ 100 W (Cell Biology by the Numbers). */
const KJ_PER_MOL_O2 = 500
const SECONDS_PER_DAY = 86400

/** Moles of O₂ consumed per day at a power in watts. */
const o2PerDay = (watts: number) => (watts / (KJ_PER_MOL_O2 * 1000)) * SECONDS_PER_DAY

export const rosAging: Topic = {
  id: 'l3-ros-aging',
  level: 3,
  unit: 'origins',
  title: 'Reactive oxygen and mitochondrial quality control',
  summary:
    'A small fraction of electrons escape the chain and make superoxide. Cells mop it up in microseconds, cull damaged mitochondria, and pay for failures with mtDNA disease. The idea that this leak simply causes ageing made clear predictions, and most of them failed.',
  prereqs: ['l3-electron-transport'],
  minutes: 25,
  confidence: 'mainstream',
  why: `Using oxygen as the final electron acceptor gives respiration its enormous yield, and it has a price: an electron
that lands on oxygen one at a time makes a reactive radical. For decades this leak was the leading explanation of
ageing. Testing that idea is a model of how science corrects itself: the damage is real, but the simple theory failed,
and the leak turned out to be a signal as well as a hazard. The same topic introduces how cells police their
mitochondria, and what happens when mitochondrial DNA goes wrong.`,
  body: [
    {
      kind: 'text',
      md: `**How the leak happens.** At complex IV, oxygen takes four electrons and four protons and becomes water, safely,
inside the enzyme. Elsewhere in the chain, reduced carriers sit close to dissolved O₂. If one passes a **single**
electron to O₂, the product is **superoxide**, $\\text{O}_2^{\\bullet -}$, a radical (a molecule with an unpaired electron).
Superoxide and the molecules made from it, hydrogen peroxide (H₂O₂) and the hydroxyl radical, are the **reactive oxygen
species (ROS)**.

The main sources in mammalian mitochondria are complex I and complex III. The rate depends on three things: how many
carriers are sitting reduced, how much O₂ is nearby, and how fast each carrier reacts with O₂.`,
    },
    {
      kind: 'text',
      md: `**When the leak is worst.** The physics is a traffic jam. Isolated mitochondria make the most superoxide when they
are **not making ATP**: the proton-motive force is high, protons cannot flow back through ATP synthase, so electrons
back up, the carriers stay reduced, and some electrons are even pushed backwards into complex I (*reverse electron
transport*). A high NADH/NAD⁺ ratio, from a damaged chain or low ATP demand, does the same. Mitochondria actively making
ATP, with a lower proton-motive force, leak far less.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The often-quoted figure that **1-2% of oxygen becomes superoxide** comes from isolated mitochondria in exactly
that jammed state, fed saturating succinate. With lower succinate the figure is 0.4-0.8%; with the physiological fuels
palmitoyl-CoA (activated fat) or glutamate plus malate (from amino acids) it is about **0.12-0.15%**. In a living cell making ATP it is lower still, by an
amount nobody has yet measured reliably. Murphy (2009) notes that the 1-2% figure has been used "erroneously" to
estimate production in living tissue, where it will be "far, far lower".`,
    },
    {
      kind: 'text',
      md: `**Putting a number on it.** An adult produces heat at about **100 W**, and respiration releases about **500 kJ per
mole of O₂**, so a person consumes about $100 / 500{,}000 = 2 \\times 10^{-4}$ mol of O₂ per second, about
**${fmt(o2PerDay(100))} mol a day**. At 0.15% that would be about ${fmt(o2PerDay(100) * 0.0015, 2)} mol of superoxide a day;
at the outdated 2%, about ${fmt(o2PerDay(100) * 0.02, 2)} mol. Because the true in-vivo fraction is unknown, even this order
of magnitude is uncertain.`,
    },
    {
      kind: 'text',
      md: `**The clean-up crew.** Superoxide barely survives. The mitochondrial matrix holds about **10 µM** of manganese
superoxide dismutase (**MnSOD**), which converts superoxide to H₂O₂ with a rate constant of about $2.3 \\times 10^{9}$
M⁻¹s⁻¹, close to the diffusion limit of about $10^9$ M⁻¹s⁻¹; superoxide dismutase is one of the fastest enzymes known.
Its lifetime is then

$$\\tau = \\frac{1}{k\\,[\\text{MnSOD}]} = \\frac{1}{(2.3 \\times 10^{9})(10^{-5})} \\approx ${fmt(1e6 / (K_SOD * 1e-5), 2)}\\ \\text{µs},$$

and its steady-state concentration in the matrix is estimated at only **10-200 pM**. At 200 pM a cubic micrometre
holds on average about ${fmt(200e-12 * AVOGADRO * 1e-15, 2)} molecules: most of the time, none. Uncatalysed, two superoxides react with each other at about $10^{6}$ M⁻¹s⁻¹, far too slowly at
picomolar levels to matter.

H₂O₂ is then removed by **peroxiredoxins** (probably the most important in mitochondria), **glutathione
peroxidases** and **catalase**, which turn it into water. One dangerous side reaction escapes this system: superoxide
meets nitric oxide (NO, a gas cells use as a signal) at about $10^{10}$ M⁻¹s⁻¹ to make peroxynitrite.`,
    },
    {
      kind: 'text',
      md: `**Quality control: mitophagy.** Cells also remove whole mitochondria that work badly, by a form of
self-digestion (autophagy) called **mitophagy**. The best understood route works as a voltage test:

1. In a healthy mitochondrion the kinase **PINK1** (an enzyme that attaches phosphate groups to proteins) is
   imported through the outer membrane, cut by a protease (a protein-cutting enzyme) and degraded, so it never builds
   up.
2. If the inner membrane loses its voltage, import stops and PINK1 accumulates on the outer membrane.
3. PINK1 phosphorylates ubiquitin (a small protein that cells attach to other proteins as a tag) and **Parkin**, an
   enzyme that attaches ubiquitin, recruiting Parkin to the mitochondrion.
4. Parkin tags outer-membrane proteins with ubiquitin, and the autophagy machinery engulfs the mitochondrion.

Loss-of-function mutations in PINK1 or Parkin cause inherited early-onset Parkinson's disease (a brain disease in
which the neurons that control movement die). Other routes use
receptors on the outer membrane (NIX, BNIP3, FUNDC1) that bind the autophagy machinery directly.`,
    },
    {
      kind: 'text',
      md: `**When mtDNA goes wrong.** Each cell carries many copies of mtDNA, so a mutation usually affects some copies
and not others: **heteroplasmy**. Disease appears only when the mutant fraction in a tissue passes a **threshold**,
below which the normal copies compensate. Pathogenic mtDNA mutations are found in at least **1 in 5,000** adults, and
mitochondrial disease of nuclear or mitochondrial origin affects about **1 in 4,300**, among the most common inherited
neurological disorders.

Because mtDNA is inherited through the mother's egg (the mitochondria topic), it can be replaced. In **mitochondrial donation by pronuclear transfer**, the
two nuclei of a fertilised egg (the *pronuclei*, one from the egg and one from the sperm, not yet fused) from an
affected woman are moved into a donor's fertilised egg with its nuclei removed. A UK
programme reported in 2025 eight babies born this way (and one ongoing pregnancy), with the maternal variant in their
blood ranging from undetectable to 16%.`,
    },
    {
      kind: 'text',
      md: `**The free radical theory of ageing.** In 1956 Denham Harman proposed that the radicals made by normal
metabolism cause cumulative damage that eventually kills us; in 1972 he pointed to mitochondria as both source and
target, with damaged mtDNA making the leak worse in a vicious cycle. It is a clean, testable theory. The tests:

| Prediction | Experiment | Result |
|---|---|---|
| More antioxidant defence extends life | Mice with catalase targeted to mitochondria | Supports: median and maximum lifespan up by about 5 months |
| Less defence shortens life | Mice with half the normal MnSOD | Against: more oxidative DNA damage and twice the tumour incidence, but identical lifespan |
| Less defence shortens life | 18 genetic changes weakening antioxidant defences in mice | Against: only one (loss of SOD-1, the superoxide dismutase of the cytosol) shortened life |
| Less defence shortens life | Worms (*C. elegans*) lacking mitochondrial SOD-2 | Against: they live **longer**, despite more oxidised protein |
| Long-lived species have less damage | Naked mole-rats (live over 28 years) vs mice | Against: 2-8× more oxidative DNA damage, 10× more lipid peroxidation |
| Antioxidant pills help people | 68 randomised trials, 232,606 people | Against: in low-bias trials, beta-carotene, vitamin A and vitamin E slightly *raised* mortality |
| mtDNA damage drives ageing | Mice with an error-prone mtDNA polymerase, the enzyme that copies mtDNA (3-5× more mutations) | Partly supports: premature ageing-like features and shorter life |`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The simple form, more radicals means faster ageing, failed: oxidative damage clearly accumulates and can cause
disease, but changing it up or down mostly does not move lifespan in mammals. Part of the reason is that ROS are also
**signals**: H₂O₂ carries information from mitochondria to the rest of the cell, and in worms a mild rise in
mitochondrial ROS can extend life (*mitohormesis*), which would also explain why antioxidant pills can do harm. Whether
reducing oxidative damage below normal levels extends life remains open. Level 6 returns to ageing with the modern list
of its hallmarks.`,
    },
  ],
  worked: {
    problem: `The mitochondrial matrix holds about 11 µM MnSOD, which removes superoxide with $k \\approx 2.3 \\times 10^9$
M⁻¹s⁻¹, and the steady-state superoxide concentration is estimated at 10-200 pM. What is the lifetime of a superoxide
molecule, and how fast must superoxide be produced to hold the concentration at 100 pM?`,
    steps: [
      'Removal is first order in superoxide, with rate constant $k[\\text{MnSOD}] = 2.3 \\times 10^9 \\times 1.1 \\times 10^{-5} \\approx 2.5 \\times 10^4$ s⁻¹.',
      `Lifetime $\\tau = 1/(2.5 \\times 10^4) \\approx ${fmt(1e6 / (K_SOD * 1.1e-5), 2)}$ µs.`,
      `At steady state, production = removal: $2.5 \\times 10^4\\ \\text{s}^{-1} \\times 10^{-10}$ M $= ${fmt(K_SOD * 1.1e-5 * 1e-10 * 1e6, 2)}$ µM per second.`,
    ],
    answer: `A superoxide lasts about 40 µs, and the matrix can absorb a production of a few µM per second while keeping
the concentration in the picomolar range. The danger is not the steady state but what escapes it: H₂O₂ that is not
removed, or superoxide that meets nitric oxide first.`,
  },
  problems: [
    {
      id: 'daily-superoxide',
      make(rng) {
        const watts = rng.pick([80, 100, 120, 150])
        const leak = rng.pick([0.12, 0.15, 0.5, 1, 2])
        const o2 = o2PerDay(watts)
        const sup = (o2 * leak) / 100
        return {
          kind: 'numeric',
          prompt: `A person's metabolism produces ${watts} W, and respiration releases about ${KJ_PER_MOL_O2} kJ per mole of O₂ consumed. If ${leak}% of that
O₂ became superoxide, how many moles of superoxide would be made per day?`,
          answer: sup,
          unit: 'mol/day',
          solution: `O₂ use: ${watts} / ${(KJ_PER_MOL_O2 * 1000).toLocaleString('en-US')} = ${num(watts / (KJ_PER_MOL_O2 * 1000))} mol/s, × 86,400 s = ${fmt(o2)} mol/day. Superoxide: × ${leak / 100} = ${num(sup)} mol/day. ${leak >= 1 ? 'The 1-2% figure comes from isolated, non-phosphorylating mitochondria and overstates the in-vivo leak.' : 'Even this is an upper bound for mitochondria busy making ATP.'}`,
        }
      },
    },
    {
      id: 'superoxide-lifetime',
      make(rng) {
        const sodUM = rng.pick([1, 5, 10, 11])
        const tauUs = 1e6 / (K_SOD * sodUM * 1e-6)
        return {
          kind: 'numeric',
          prompt: `Superoxide is removed by MnSOD with $k = 2.3 \\times 10^9$ M⁻¹s⁻¹. If the matrix holds ${sodUM} µM MnSOD, what is the mean
lifetime of a superoxide molecule, in µs? (Treat removal as first order with rate constant $k[\\text{MnSOD}]$.)`,
          answer: tauUs,
          unit: 'µs',
          solution: `$k[\\text{MnSOD}] = 2.3 \\times 10^9 \\times ${sodUM} \\times 10^{-6} = ${fmt(K_SOD * sodUM * 1e-6)}$ s⁻¹; $\\tau = 1/k[\\text{MnSOD}] =$ ${num(tauUs)} µs.`,
        }
      },
    },
    {
      id: 'steady-state-flux',
      make(rng) {
        const pM = rng.pick([10, 50, 100, 200])
        const sodUM = rng.pick([10, 11])
        const flux = K_SOD * sodUM * 1e-6 * pM * 1e-12 * 1e6
        return {
          kind: 'numeric',
          prompt: `The matrix holds ${sodUM} µM MnSOD ($k = 2.3 \\times 10^9$ M⁻¹s⁻¹) and a steady ${pM} pM of superoxide. What rate of superoxide
production keeps it there, in µM per second?`,
          answer: flux,
          unit: 'µM/s',
          solution: `At steady state production = removal $= k[\\text{MnSOD}][\\text{O}_2^{\\bullet-}] = 2.3 \\times 10^9 \\times ${sodUM} \\times 10^{-6} \\times ${pM} \\times 10^{-12}$ M/s $=$ ${num(flux)} µM/s.`,
        }
      },
    },
    {
      id: 'trial-deaths',
      make(rng) {
        const supplement = rng.pick([
          { name: 'beta-carotene', rr: 1.07 },
          { name: 'vitamin A', rr: 1.16 },
          { name: 'vitamin E', rr: 1.04 },
          { name: 'antioxidant supplements as a group', rr: 1.05 },
        ])
        const baseline = rng.pick([5, 10, 20])
        const n = 10000
        const extra = n * (baseline / 100) * (supplement.rr - 1)
        return {
          kind: 'numeric',
          prompt: `In low-bias randomised trials, ${supplement.name} carried a relative risk of death of ${supplement.rr}. In a group of
${n.toLocaleString('en-US')} people whose risk of dying during the trial would otherwise be ${baseline}%, how many extra deaths does that imply?`,
          answer: extra,
          unit: 'deaths',
          solution: `Expected deaths without supplement: ${n.toLocaleString('en-US')} × ${baseline / 100} = ${fmt((n * baseline) / 100)}. With it: × ${supplement.rr} = ${fmt((n * baseline * supplement.rr) / 100)}. Extra: ${num(extra)}.`,
        }
      },
    },
    {
      id: 'contradicts',
      make(rng) {
        const q = rng.pick([
          {
            prompt: 'Which result most directly contradicts the simple free radical theory of ageing?',
            options: [
              'Mice with half the normal MnSOD accumulate more oxidative DNA damage and more tumours, yet live exactly as long as normal mice.',
              'Mice with catalase targeted to mitochondria live about five months longer.',
              'Isolated mitochondria leak more superoxide when they are not making ATP.',
              'Mutations in PINK1 cause early-onset Parkinson\'s disease.',
            ],
            solution: 'The theory predicts that more damage means faster ageing. Sod2+/− mice had more damage but identical lifespan and ageing markers. The catalase result supports the theory; the other two are true but do not test it.',
          },
          {
            prompt: 'Naked mole-rats live more than 28 years, about ten times longer than mice of the same size. What did measurements of their oxidative damage show?',
            options: [
              'More oxidative damage to lipids, DNA and proteins than in mice, so low oxidative stress cannot explain their longevity.',
              'Almost no oxidative damage, because they produce no superoxide.',
              'The same damage as mice, but repaired every night during sleep.',
              'Much less damage, confirming the free radical theory.',
            ],
            solution: 'Andziak et al. (2006) found poorer antioxidant capacity, 10-fold higher lipid peroxidation and 2-8-fold more DNA damage than in age-matched mice.',
          },
        ])
        return { kind: 'choice', prompt: q.prompt, options: q.options, correct: 0, solution: q.solution }
      },
    },
    {
      id: 'when-leaky',
      make() {
        return {
          kind: 'choice',
          prompt: 'When do mitochondria make the most superoxide?',
          options: [
            'When they are not making ATP: the proton-motive force is high, electrons back up and the carriers stay reduced.',
            'When they are making ATP fastest, because the most electrons are then flowing through the chain.',
            'When oxygen has run out completely, because superoxide is then made from water instead of O₂.',
            'Only when complex IV is working normally, since superoxide is its usual product alongside water.',
          ],
          correct: 0,
          solution: 'Superoxide production depends on how many carriers sit reduced. With low ATP demand the proton-motive force builds up, flow slows and reduced carriers wait near O₂, especially at complex I. Complex IV releases water, not superoxide.',
        }
      },
    },
    {
      id: 'pink1-parkin',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of PINK1/Parkin mitophagy in order.',
          items: [
            'The inner membrane of a damaged mitochondrion loses its voltage',
            'PINK1 is no longer imported and accumulates on the outer membrane',
            'PINK1 phosphorylates ubiquitin and Parkin',
            'Parkin is recruited and tags outer-membrane proteins with ubiquitin',
            'The autophagy machinery engulfs and digests the mitochondrion',
          ],
          solution: 'Healthy mitochondria import and destroy PINK1. Losing voltage stops import, so PINK1 builds up, activates Parkin through phosphorylation, and ubiquitin tags mark the organelle for autophagy.',
        }
      },
    },
    {
      id: 'donation-load',
      make(rng) {
        const zygote = rng.pick([60, 80, 100])
        const reduction = rng.pick([77, 88, 95, 99])
        const load = (zygote * (100 - reduction)) / 100
        return {
          kind: 'numeric',
          prompt: `An affected woman's fertilised egg carries a pathogenic mtDNA variant in ${zygote}% of its copies. After pronuclear transfer the
baby's level of the variant is ${reduction}% lower than in the woman's own zygote. What percentage of the baby's mtDNA carries the variant?`,
          answer: load,
          unit: '%',
          solution: `${zygote}% × (1 − ${reduction / 100}) = ${num(load)}%. In the 2025 UK series the reduction was 95-100% in six newborns and 77-88% in two.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Murphy (2009), "How mitochondria produce reactive oxygen species", Biochemical Journal 417:1-13',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2605959',
      detail: 'O₂•⁻ mainly from complex I (and III); modes: high Δp not making ATP with reduced CoQ (RET), high NADH/NAD⁺; ≈ 1-2% of O₂ to O₂•⁻ in isolated mitochondria (Chance), 0.4-0.8% at lower succinate, ≈ 0.15% with palmitoyl-CoA, ≈ 0.12% with glutamate/malate; extrapolation in vivo erroneous; MnSOD ≈ 10-11 µM, k ≈ 2.3 × 10⁹ M⁻¹s⁻¹; matrix [O₂•⁻] ≈ 10-200 pM; spontaneous dismutation ≈ 10⁶; NO• + O₂•⁻ ≈ 10¹⁰ M⁻¹s⁻¹; peroxiredoxins 3 and 5 (probably most significant), catalase, glutathione peroxidases 1 and 4.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the power consumption of a cell?"',
      url: 'https://book.bionumbers.org/what-is-the-power-consumption-of-a-cell/',
      detail: 'Adult human ≈ 100 W; oxygen respiration releases ≈ 500 kJ/mol O₂.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many reactions do enzymes carry out each second?"',
      url: 'https://book.bionumbers.org/how-many-reactions-do-enzymes-carry-out-each-second/',
      detail: 'Superoxide dismutase among the record holders; diffusion limit ≈ 10⁹ M⁻¹s⁻¹.',
    },
    {
      title: 'Wikipedia, "Mitophagy"',
      url: 'https://en.wikipedia.org/wiki/Mitophagy',
      detail: 'PINK1 imported via TOM, cleaved by PARL and degraded in healthy mitochondria; accumulates on the outer membrane on depolarisation; phosphorylates Parkin (S65) and ubiquitin; PINK1 and Parkin mutations in early-onset Parkinson\'s disease; receptors NIX, BNIP3, FUNDC1.',
    },
    {
      title: 'Wikipedia, "Heteroplasmy"',
      url: 'https://en.wikipedia.org/wiki/Heteroplasmy',
      detail: 'Disease when mutant mtDNA passes a threshold beyond which wild-type copies can no longer compensate; mitochondrial bottleneck.',
    },
    {
      title: 'Rossignol et al. (2003), "Mitochondrial threshold effects", Biochemical Journal 370:751',
      url: 'https://doi.org/10.1042/bj20021594',
      detail: 'Phenotypic, biochemical and translational threshold effects (abstract).',
    },
    {
      title: 'Gorman et al. (2015), "Prevalence of nuclear and mitochondrial DNA mutations related to adult mitochondrial disease", Annals of Neurology 77:753',
      url: 'https://doi.org/10.1002/ana.24362',
      detail: 'Minimum prevalence of mtDNA mutations 1 in 5,000; total adult mitochondrial disease ≈ 1 in 4,300.',
    },
    {
      title: 'Hyslop et al. (2025), "Mitochondrial donation and preimplantation genetic testing for mtDNA disease", NEJM 393:438',
      url: 'https://doi.org/10.1056/NEJMoa2415539',
      detail: 'Pronuclear transfer: 8 live births and 1 ongoing pregnancy; blood heteroplasmy undetectable to 16%; variant 95-100% lower in 6 newborns, 77-88% lower in 2; PGT 18 live births (NHS England programme).',
    },
    {
      title: 'Wikipedia, "Free-radical theory of aging"',
      url: 'https://en.wikipedia.org/wiki/Free-radical_theory_of_aging',
      detail: 'Harman 1956, mitochondrial version 1972; only 1 of 18 antioxidant-defence alterations in mice (SOD-1 deletion) shortened lifespan; parrots live ≈ 5× longer than quail with similar ROS; mitohormesis; ROS signalling extends C. elegans lifespan; whether reducing damage below normal extends lifespan remains open.',
    },
    {
      title: 'Schriner et al. (2005), "Extension of murine life span by overexpression of catalase targeted to mitochondria", Science 308:1909',
      url: 'https://doi.org/10.1126/science.1106653',
      detail: 'Median and maximum lifespan up by averages of 5 and 5.5 months in MCAT mice.',
    },
    {
      title: 'Van Remmen et al. (2003), "Life-long reduction in MnSOD activity results in increased DNA damage and higher incidence of cancer but does not accelerate aging", Physiol. Genomics 16:29',
      url: 'https://doi.org/10.1152/physiolgenomics.00122.2003',
      detail: 'Sod2+/− mice: 50% MnSOD, more 8-oxodG, 100% more tumour incidence, identical mean and maximum lifespan.',
    },
    {
      title: 'Van Raamsdonk & Hekimi (2009), "Deletion of the mitochondrial superoxide dismutase sod-2 extends lifespan in Caenorhabditis elegans", PLoS Genetics 5:e1000361',
      url: 'https://doi.org/10.1371/journal.pgen.1000361',
      detail: 'sod-2 mutants long-lived despite more oxidatively damaged protein.',
    },
    {
      title: 'Andziak et al. (2006), "High oxidative damage levels in the longest-living rodent, the naked mole-rat", Aging Cell 5:463',
      url: 'https://doi.org/10.1111/j.1474-9726.2006.00237.x',
      detail: 'Lifespan > 28.3 years; 10-fold higher in vivo lipid peroxidation; DNA damage ≈ 2-8×, proteins 1.5-2× vs age-matched mice.',
    },
    {
      title: 'Bjelakovic et al. (2007), "Mortality in randomized trials of antioxidant supplements", JAMA 297:842',
      url: 'https://doi.org/10.1001/jama.297.8.842',
      detail: '68 trials, 232,606 participants; low-bias trials RR 1.05; beta-carotene 1.07, vitamin A 1.16, vitamin E 1.04; vitamin C and selenium no significant effect.',
    },
    {
      title: 'Trifunovic et al. (2004), "Premature ageing in mice expressing defective mitochondrial DNA polymerase", Nature 429:417',
      url: 'https://doi.org/10.1038/nature02517',
      detail: 'Proof-reading-deficient PolgA: 3-5-fold more mtDNA point mutations; reduced lifespan and premature ageing phenotypes.',
    },
  ],
  media: ['mitochondria-tem-howard', 'nick-lane-krebs-cycle-ri'],
}
