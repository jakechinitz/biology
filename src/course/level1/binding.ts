import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** RT at 37 °C as the problems state it, kJ/mol (exact value 2.5787). */
const RT_SHOWN = 2.58

/** A concentration in M, shown in the most readable unit. */
function conc(molar: number): string {
  if (molar >= 1e-3) return `${fmt(molar * 1e3)} mM`
  if (molar >= 1e-6) return `${fmt(molar * 1e6)} µM`
  if (molar >= 1e-9) return `${fmt(molar * 1e9)} nM`
  return `${fmt(molar * 1e12)} pM`
}

export const binding: Topic = {
  id: 'l1-binding',
  level: 1,
  unit: 'binding',
  title: 'Binding: Kd and occupancy',
  summary: 'Occupancy is c/(c + Kd), whether derived from Boltzmann counting or from on and off rates; every 5.9 kJ/mol of binding energy buys a tenfold tighter Kd.',
  prereqs: ['l0-boltzmann', 'l0-counting', 'l0-free-energy'],
  minutes: 20,
  why: `Almost everything a cell does starts with one molecule sticking to another for a while: a hormone (a signal
molecule carried in the blood, such as insulin) to the protein that detects it, a transcription factor to DNA, a drug to
the protein it acts on (its **target**), a **substrate** (the molecule an enzyme works on) to an enzyme. One formula describes how
much of the time a site is occupied, and one number, the dissociation constant, summarises how sticky the pair is.
Gene regulation, signalling, enzymes and pharmacology in later levels are all built on this curve.`,
  body: [
    {
      kind: 'text',
      md: `Smell coffee and you are reading binding. Odour molecules drift into your nose, land on detector proteins in
the lining, sit for a moment and leave. How strongly you smell it depends on what fraction of those detectors are
occupied at any instant, and that fraction is what this topic calculates.

Take a **receptor** R (any protein with one binding site, such as those odour detectors) and a **ligand** L (whatever
binds to it) at concentration $c$. The question is the **occupancy** $p$: the fraction of time the site is filled, or equivalently the
fraction of receptors bound at any moment. We derive it two ways, which agree.`,
    },
    {
      kind: 'text',
      md: `**1. Counting arrangements (statistical mechanics).** Picture the solution as $\\Omega$ small boxes, each of
volume $v$, holding $N$ ligand molecules, with $N$ much smaller than $\\Omega$. A ligand in solution has energy
$\\varepsilon_{sol}$; a ligand in the binding site has $\\varepsilon_b$. There are two kinds of state:

- **Site empty**: all $N$ ligands in solution. They can be placed in about $\\Omega^N/N!$ ways, each with Boltzmann
  weight $e^{-N\\varepsilon_{sol}/kT}$.
- **Site filled**: one ligand bound, $N-1$ in solution: $\\Omega^{N-1}/(N-1)!$ arrangements, each weighted
  $e^{-\\varepsilon_b/kT}\\,e^{-(N-1)\\varepsilon_{sol}/kT}$.

Divide the second total by the first. The counting factors leave $N/\\Omega$ and the energies leave
$e^{-\\Delta\\varepsilon/kT}$, with $\\Delta\\varepsilon = \\varepsilon_b - \\varepsilon_{sol}$ (negative when binding is
favourable).`,
    },
    {
      kind: 'text',
      md: `$N/\\Omega$ is just $c\\,v$, the concentration measured in units of one molecule per box. Writing $c_0 = 1/v$,
the filled-to-empty ratio is $(c/c_0)\\,e^{-\\Delta\\varepsilon/kT}$, and the probability of being filled is

$$p = \\frac{(c/c_0)\\,e^{-\\Delta\\varepsilon/kT}}{1 + (c/c_0)\\,e^{-\\Delta\\varepsilon/kT}} = \\frac{c}{c + K_d},
\\qquad K_d = c_0\\, e^{\\Delta\\varepsilon/kT}.$$

The two factors in the ratio are a tug of war. Binding gains energy ($e^{-\\Delta\\varepsilon/kT}$ is large) but
costs the freedom to roam the solution, and that cost is smaller the more crowded the solution is with ligand
($c/c_0$).`,
    },
    {
      kind: 'text',
      md: `The box size is arbitrary; choosing boxes that make $c_0 = 1$ M (one molecule per 1.66 nm³) is the chemists'
**standard state**. Lumping the energy change and any change in the molecules' internal entropy into the standard
binding free energy $\\Delta G^\\circ$ gives

$$K_d = (1\\ \\text{M})\\; e^{\\Delta G^\\circ/kT}.$$

This is the free-energy topic's $\\Delta G^\\circ = -RT\\ln K$, written for the dissociation constant. The entropy
paid by trapping a free molecule at the concentrations cells use is large: about 10-20 kT for concentrations between
10 nM and 100 µM.`,
    },
    {
      kind: 'text',
      md: `**2. Rates (mass action).** Ligand and receptor meet at a rate proportional to both concentrations,
$k_{on}[R][L]$; **complexes** (bound pairs, written RL) fall apart at a rate proportional to their number,
$k_{off}[RL]$. Here $k_{on}$ (units
M⁻¹s⁻¹) is the **on-rate constant** and $k_{off}$ (s⁻¹) the **off-rate constant**. At equilibrium the two flows
balance:

$$k_{on}[R][L] = k_{off}[RL] \\quad\\Longrightarrow\\quad K_d \\equiv \\frac{[R][L]}{[RL]} = \\frac{k_{off}}{k_{on}}.$$

Then $p = [RL]/([R] + [RL]) = [L]/([L] + K_d)$: the same curve, with $c = [L]$ the free ligand concentration.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `$$p = \\frac{c}{c + K_d}$$

**$K_d$ is the ligand concentration at which half the sites are filled**, so it has units of concentration and a
*smaller* $K_d$ means *tighter* binding. Filling 90% of sites takes $c = 9K_d$; filling 99% takes $99K_d$. Going from
10% to 90% takes an 81-fold rise in concentration, which makes simple binding a soft switch; the next topic sharpens
it.`,
    },
    { kind: 'sim', sim: 'binding-curve', caption: 'Keep the Hill coefficient at 1 for simple binding. Move Kd and watch the curve slide along the log axis without changing shape; the 10-90% span stays a factor of 81.' },
    {
      kind: 'text',
      md: `**From energy to affinity.** Since $K_d \\propto e^{\\Delta G^\\circ/kT}$, every 2.3 kT (5.9 kJ/mol at 37 °C) of
extra binding free energy makes $K_d$ ten times smaller. **Affinity** means how tightly a pair binds (high affinity,
small $K_d$). Real affinities span about twelve orders of magnitude. In the table, $K_M$ is an enzyme's
half-saturation concentration (the enzymes topic); an **antibody** is a Y-shaped immune-system protein that grips one
particular foreign molecule; **phage display** is a lab method that breeds antibody pieces on the surface of
bacteria-infecting viruses and keeps the stickiest; and streptavidin (a bacterial protein) with biotin (a small vitamin)
is a pair so tight that labs use it as molecular glue.

| $K_d$ | $\\Delta G^\\circ$ | Example |
|---|---|---|
| 0.1 mM | −9.2 kT, −24 kJ/mol | median enzyme $K_M$ for its metabolite (a rough stand-in for affinity) |
| 0.1-10 nM | −23 to −18 kT, −59 to −48 kJ/mol | the usual goal for a drug's affinity for its target |
| low nM | about −20 kT | antibody fragments selected in the lab by phage display |
| $10^{-14}$ M | −32 kT, −83 kJ/mol | streptavidin-biotin, among the tightest non-covalent pairs known |

Sub-picomolar non-covalent binding is rare. Even streptavidin's grip is worth about 83 kJ/mol, less than a quarter of
one carbon-carbon covalent bond.`,
    },
    {
      kind: 'text',
      md: `**How fast do molecules find each other?** The on-rate has a ceiling: two molecules cannot bind faster than
**diffusion**, their random thermal wandering (Level 0), brings them together. For a small molecule meeting a protein that ceiling is about $10^9$ M⁻¹s⁻¹. Two
proteins collide about as often, but only a small fraction of collisions arrive in the right orientation, so typical
protein-protein on-rates are about $10^5$-$10^6$ M⁻¹s⁻¹; electrostatic attraction lifts some to $10^8$-$10^9$.
Measured values run from below $10^3$ to above $10^9$ M⁻¹s⁻¹.`,
    },
    {
      kind: 'text',
      md: `Because $K_d = k_{off}/k_{on}$, and on-rates vary less than affinities do, tighter binding usually means slower
release. The average lifetime of a complex, its **residence time**, is $\\tau = 1/k_{off}$:

| $K_d$ | $k_{off}$ (with $k_{on} = 10^6$ M⁻¹s⁻¹) | Residence time |
|---|---|---|
| 1 µM | 1 s⁻¹ | 1 s |
| 1 nM | $10^{-3}$ s⁻¹ | about 17 min |
| 1 pM | $10^{-6}$ s⁻¹ | about 12 days |

Exceptions show the rule is not a law: Ras, a switch protein that passes "grow" signals along inside cells, binds a partner with nanomolar affinity while
letting go within a fraction of a second, because its on-rate is very fast. For drugs, residence time can matter as
much as affinity, a theme of Level 9.`,
    },
    {
      kind: 'text',
      md: `A last kinetic fact: when ligand is in excess, occupancy approaches its equilibrium value exponentially with
rate $k_{on}c + k_{off}$. Weak binders equilibrate in milliseconds; a picomolar binder at low concentration can take
hours, so an experiment read too early underestimates its affinity.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `$c$ in $c/(c+K_d)$ is the **free** ligand concentration, not the total added. If receptors are as abundant as
the ligand, binding soaks up ligand and the free concentration falls. Recall from Level 0 that in *E. coli* 1 nM is
about one molecule per cell: a transcription factor with $K_d = 1$ nM for DNA is working with single copies, so one
molecule binding removes much of the free supply.`,
    },
  ],
  worked: {
    problem: `A ligand binds its receptor with $\\Delta G^\\circ = -40$ kJ/mol at 37 °C. What is $K_d$? What fraction of
receptors is occupied at a free ligand concentration of 1 µM? If $k_{on} = 10^6$ M⁻¹s⁻¹, how long does a complex
last on average?`,
    steps: [
      '$K_d = (1\\ \\text{M})\\,e^{\\Delta G^\\circ/RT} = e^{-40/2.58}$ M $= e^{-15.5}$ M $\\approx 1.8 \\times 10^{-7}$ M, about 180 nM.',
      'Occupancy: $p = c/(c + K_d) = 1/(1 + 0.18) \\approx 0.84$.',
      '$k_{off} = K_d\\,k_{on} = 1.8 \\times 10^{-7} \\times 10^6 = 0.18$ s⁻¹, so $\\tau = 1/k_{off} \\approx 5.4$ s.',
    ],
    answer: `$K_d \\approx 180$ nM; at 1 µM the receptor is about 84% occupied; each complex lasts about 5 seconds, so the
site is constantly emptied and refilled while its average occupancy stays near 84%.`,
  },
  problems: [
    {
      id: 'occupancy',
      make(rng) {
        const kdNm = rng.pick([0.5, 2, 10, 50, 200, 1000])
        const cNm = rng.pick([1, 5, 20, 100, 500, 2000])
        const p = cNm / (cNm + kdNm)
        return {
          kind: 'numeric',
          prompt: `A receptor binds its ligand with $K_d =$ ${conc(kdNm * 1e-9)}. The free ligand concentration is ${conc(cNm * 1e-9)}.
What percentage of receptors is occupied?`,
          answer: 100 * p,
          unit: '%',
          solution: `Same units first: $K_d = ${fmt(kdNm)}$ nM, $c = ${fmt(cNm)}$ nM. $p = c/(c + K_d) = ${fmt(cNm)}/(${fmt(cNm)} + ${fmt(kdNm)}) \\approx$ ${num(100 * p)}%.`,
        }
      },
    },
    {
      id: 'conc-for-occupancy',
      make(rng) {
        const kdNm = rng.pick([0.2, 1, 5, 30, 100])
        const p = rng.pick([0.25, 0.5, 0.75, 0.9, 0.95, 0.99])
        const c = (kdNm * p) / (1 - p)
        return {
          kind: 'numeric',
          prompt: `A drug binds its target with $K_d = ${fmt(kdNm)}$ nM. What free drug concentration, in nM, gives ${fmt(100 * p)}%
occupancy?`,
          answer: c,
          unit: 'nM',
          solution: `Solve $p = c/(c + K_d)$ for $c$: $c = K_d\\,p/(1 - p) = ${fmt(kdNm)} \\times ${p}/${fmt(1 - p)} \\approx$ ${num(c)} nM.`,
          hint: 'Rearrange: $c = K_d \\, p/(1-p)$.',
        }
      },
    },
    {
      id: 'kd-from-dg',
      make(rng) {
        const dg = rng.pick([-20, -30, -36, -45, -55, -65])
        const kd = Math.exp(dg / RT_SHOWN)
        const kdNm = kd * 1e9
        return {
          kind: 'numeric',
          prompt: `A protein-ligand pair has a standard binding free energy $\\Delta G^\\circ = ${dg}$ kJ/mol at 37 °C. Using
$K_d = (1\\ \\text{M})\\,e^{\\Delta G^\\circ/RT}$ with $RT = 2.58$ kJ/mol, what is $K_d$ in nM?`,
          answer: kdNm,
          unit: 'nM',
          solution: `$K_d = e^{${dg}/2.58}$ M $= e^{${fmt(dg / RT_SHOWN)}}$ M $\\approx$ ${num(kd)} M $=$ ${num(kdNm)} nM.`,
          hint: '1 M = $10^9$ nM.',
        }
      },
    },
    {
      id: 'dg-from-kd',
      make(rng) {
        const kd = rng.pick([1e-3, 1e-4, 1e-6, 1e-8, 1e-9, 1e-11])
        const dgKT = Math.log(kd)
        return {
          kind: 'numeric',
          prompt: `A binding pair has $K_d =$ ${conc(kd)}. What is its standard binding free energy $\\Delta G^\\circ$, in units of
kT (1 M standard state)? Give the sign.`,
          answer: dgKT,
          unit: 'kT',
          solution: `$\\Delta G^\\circ/kT = \\ln(K_d/1\\ \\text{M}) = \\ln(${fmt(kd)}) \\approx$ ${num(dgKT)}. Each factor of 10 is 2.3 kT.`,
        }
      },
    },
    {
      id: 'residence-time',
      make(rng) {
        const kdNm = rng.pick([0.01, 0.1, 1, 10])
        const kon = rng.pick([1e5, 1e6, 1e7])
        const koff = kdNm * 1e-9 * kon
        const tauMin = 1 / koff / 60
        return {
          kind: 'numeric',
          prompt: `An inhibitor (a drug that blocks its target protein) binds its target with $K_d = ${fmt(kdNm)}$ nM and $k_{on} = ${fmt(kon)}$ M⁻¹s⁻¹. What is the mean
residence time $\\tau = 1/k_{off}$ of the complex, in minutes?`,
          answer: tauMin,
          unit: 'min',
          solution: `$k_{off} = K_d\\,k_{on} = ${fmt(kdNm * 1e-9)} \\times ${fmt(kon)} = ${fmt(koff)}$ s⁻¹. $\\tau = 1/k_{off} = ${fmt(1 / koff)}$ s $\\approx$ ${num(tauMin)} min.`,
          hint: 'Convert nM to M before multiplying.',
        }
      },
    },
    {
      id: 'affinity-gain',
      make(rng) {
        const extra = rng.pick([3, 6, 9, 12, 18])
        const fold = Math.exp(extra / RT_SHOWN)
        return {
          kind: 'numeric',
          prompt: `A chemist adds a group to a drug that improves its binding free energy by ${extra} kJ/mol (more negative).
By what factor does $K_d$ fall, at 37 °C ($RT = 2.58$ kJ/mol)?`,
          answer: fold,
          unit: '×',
          solution: `$K_d \\propto e^{\\Delta G^\\circ/RT}$, so it falls by $e^{${extra}/2.58} = e^{${fmt(extra / RT_SHOWN)}} \\approx$ ${num(fold)}.
(One hydrogen bond's worth, about 6 kJ/mol, is roughly tenfold.)`,
        }
      },
    },
    {
      id: 'relaxation',
      make(rng) {
        const kon = rng.pick([1e5, 1e6, 1e7])
        const kdNm = rng.pick([1, 10, 100])
        const cNm = rng.pick([1, 10, 100])
        const koff = kdNm * 1e-9 * kon
        const kobs = kon * cNm * 1e-9 + koff
        return {
          kind: 'numeric',
          prompt: `A ligand at ${fmt(cNm)} nM (in excess) is added to its receptor; $k_{on} = ${fmt(kon)}$ M⁻¹s⁻¹ and
$K_d = ${fmt(kdNm)}$ nM. Occupancy approaches equilibrium as $e^{-t/\\tau}$ with $1/\\tau = k_{on}c + k_{off}$. What is
$\\tau$, in seconds?`,
          answer: 1 / kobs,
          unit: 's',
          solution: `$k_{off} = K_d k_{on} = ${fmt(koff)}$ s⁻¹; $k_{on}c = ${fmt(kon)} \\times ${fmt(cNm * 1e-9)} = ${fmt(kon * cNm * 1e-9)}$ s⁻¹.
Sum $= ${fmt(kobs)}$ s⁻¹, so $\\tau \\approx$ ${num(1 / kobs)} s.`,
        }
      },
    },
    {
      id: 'same-kd',
      make() {
        return {
          kind: 'choice',
          prompt: 'Two drugs bind the same target with the same $K_d$ of 1 nM. Drug A has $k_{on} = 10^7$ M⁻¹s⁻¹; drug B has $k_{on} = 10^5$ M⁻¹s⁻¹. Which is true?',
          options: [
            'Drug B stays bound 100 times longer per binding event, because its $k_{off}$ is 100 times smaller.',
            'Drug A stays bound longer, because a faster on-rate means a stronger bond.',
            'Both stay bound equally long, because residence time depends only on $K_d$.',
            'Drug B occupies more of the target at equilibrium, because it binds more slowly.',
          ],
          correct: 0,
          solution: `$k_{off} = K_d k_{on}$: A has $10^{-2}$ s⁻¹ (about 100 s), B has $10^{-4}$ s⁻¹ (about 3 h). At equilibrium their
occupancies are identical, since that depends only on $K_d$.`,
        }
      },
    },
    {
      id: 'kd-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'A transcription factor has $K_d = 10$ nM for its site. What does that number mean?',
          options: [
            'At 10 nM free transcription factor, the site is occupied half the time.',
            'The site is occupied 10% of the time at any concentration.',
            'The complex lasts 10 nanoseconds on average.',
            'Ten nanomoles of the factor are needed to fill every site completely.',
          ],
          correct: 0,
          solution: `$K_d$ is the free concentration at which $p = 1/2$. Occupancy depends on concentration; lifetime is $1/k_{off}$,
a different number; and no finite concentration fills sites completely ($p = c/(c+K_d) < 1$).`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the entropy cost when two molecules form a complex?"',
      url: 'https://book.bionumbers.org/what-is-the-entropy-cost-when-two-molecules-form-a-complex/',
      detail: 'ΔS = −k_B ln(c/c₀) with c₀ = 1 M; ≈ 10-20 kT for 10 nM-100 µM; at K_d half the receptors are bound.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many reactions do enzymes carry out each second?"',
      url: 'https://book.bionumbers.org/how-many-reactions-do-enzymes-carry-out-each-second/',
      detail: 'Median K_M ≈ 0.1 mM; diffusion limit ≈ 10⁹ M⁻¹s⁻¹ (Bar-Even et al. 2011).',
    },
    {
      title: 'Wikipedia: Dissociation constant',
      url: 'https://en.wikipedia.org/wiki/Dissociation_constant',
      detail: 'K_d is the ligand concentration giving half occupancy; equals k_off/k_on; drug design aims for 0.1-10 nM; biotin-avidin ≈ 10⁻¹⁵ M; sub-picomolar non-covalent binding is rare.',
    },
    {
      title: 'Wikipedia: Streptavidin',
      url: 'https://en.wikipedia.org/wiki/Streptavidin',
      detail: 'K_d ≈ 10⁻¹⁴ mol/L for biotin; one of the strongest non-covalent interactions known.',
    },
    {
      title: 'Wikipedia: Affinity maturation',
      url: 'https://en.wikipedia.org/wiki/Affinity_maturation',
      detail: 'Phage display usually yields antibody fragments with affinities in the low nanomolar range.',
    },
    {
      title: 'Schreiber, Haran & Zhou, "Fundamental aspects of protein-protein association kinetics", Chem. Rev. 2009 (PMC2880639)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2880639',
      detail: 'Association rate constants from < 10³ to > 10⁹ M⁻¹s⁻¹; basal (orientation-limited) rates 10⁵-10⁶ M⁻¹s⁻¹; electrostatically assisted 10⁸-10⁹; Smoluchowski estimate 6 × 10⁹ M⁻¹s⁻¹; Ras dissociates in a fraction of a second yet keeps nM affinity through fast association.',
    },
    {
      title: 'BioNumbers BNID 112534: protein-protein bond formation bimolecular rate constant',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112534',
      detail: '≈ 10⁶ M⁻¹s⁻¹, typically 0.5-5 × 10⁶ (Northrup & Erickson 1992).',
    },
    {
      title: 'Wikipedia: Bond-dissociation energy',
      url: 'https://en.wikipedia.org/wiki/Bond-dissociation_energy',
      detail: 'Typical alkane C-C bond 347-377 kJ/mol at 298 K.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 6, Entropy rules! (lattice model of ligand-receptor binding); Ch. 7, Two-state systems' },
  ],
}
