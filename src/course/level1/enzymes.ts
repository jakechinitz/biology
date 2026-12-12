import { fmt, num } from '../answers'
import { AVOGADRO, BOLTZMANN, BODY_TEMPERATURE, PLANCK } from '../constants'
import type { Topic } from '../types'

/** RT at 37 °C as the problems state it, kJ/mol (exact value 2.5787). */
const RT_SHOWN = 2.58

/** kT/h at 37 °C, s⁻¹ (about 6.46e12), the attempt frequency of transition-state theory. */
const KT_OVER_H = (BOLTZMANN * BODY_TEMPERATURE) / PLANCK

export const enzymes: Topic = {
  id: 'l1-enzymes',
  level: 1,
  unit: 'binding',
  title: 'Enzymes: lowering the barrier',
  summary: 'Enzymes bind the transition state more tightly than the substrate, speeding reactions up to 10¹⁷-fold; Michaelis-Menten kinetics follow, with a median kcat near 10 per second and a ceiling set by diffusion.',
  prereqs: ['l1-binding', 'l0-diffusion'],
  minutes: 22,
  why: `Most reactions a cell needs are downhill but hopelessly slow on their own: a peptide bond (the link between
amino acids in a protein) in water would take centuries to break. Enzymes make them happen in milliseconds without changing where the reaction ends up. How they do
it is binding again, aimed at a fleeting shape of the reacting molecule, and the kinetics that follow (the
Michaelis-Menten curve) are the language of **metabolism** (the cell's whole network of chemical reactions), drug
action and every later level.`,
  body: [
    {
      kind: 'text',
      md: `Pour hydrogen peroxide on a cut and it fizzes. The peroxide is falling apart into water and oxygen gas, a
downhill reaction that in the bottle creeps along so slowly that the bottle keeps for a long time. In the wound, **catalase**, an enzyme from your own
cells, does it so fast that the oxygen foams. Same reaction, same start and end; only the speed differs.

**Direction is not speed.** The free-energy topic showed that $\\Delta G$ decides which way a reaction goes. It
says nothing about how fast. Between reactant and product lies a **transition state**: the most awkward, highest
free-energy arrangement the atoms pass through, such as a bond half broken. The height of that hill above the
reactants is the **activation free energy** $\\Delta G^{\\ddagger}$.`,
    },
    {
      kind: 'text',
      md: `The Boltzmann factor tells us how often thermal motion carries a molecule to the top. Transition-state theory
puts a number on it:

$$k = \\frac{kT}{h}\\, e^{-\\Delta G^{\\ddagger}/kT},$$

where $h$ is Planck's constant and $kT/h \\approx 6.5 \\times 10^{12}$ s⁻¹ at 37 °C is roughly how often molecular
vibrations "try". Many reactions have activation energies of about 50-60 kJ/mol (20-25 kT); taken as $\\Delta G^{\\ddagger}$,
those give rates of hundreds to tens of thousands per second. The exponential is the lever: **every 5.9 kJ/mol (2.3 kT) taken off the barrier makes the
reaction ten times faster.**`,
    },
    {
      kind: 'text',
      md: `An enzyme is a catalyst: it lowers $\\Delta G^{\\ddagger}$ and comes out unchanged. Because it lowers the barrier
for the forward and backward reactions equally, it **cannot change the equilibrium**, only how quickly the reaction
reaches it. If a reaction is uphill, an enzyme alone will not make it go; it must be coupled to something downhill,
such as ATP hydrolysis.`,
    },
    {
      kind: 'text',
      md: `**How: bind the transition state.** An enzyme's **active site**, the pocket where the substrate binds and the
chemistry happens, is shaped and charged to fit the transition state better than the substrate. Think of a
thermodynamic cycle: two routes from the same start to the same end must add up to the same total free energy. If the enzyme binds the substrate with dissociation constant
$K_S$ and the transition state with $K_{TS}$, the catalysed reaction is faster than the uncatalysed one by

$$\\frac{k_{cat}}{k_{uncat}} \\approx \\frac{K_S}{K_{TS}}.$$

Every factor of ten in rate is a factor of ten in extra grip on the transition state. The tricks that provide that
grip include holding reacting groups close together in the right orientation, donating or accepting protons, forming
a temporary covalent bond with the substrate, and, often largest of all, electrostatics: charges placed to stabilise
the charge that develops in the transition state, worth up to $10^7$-fold.`,
    },
    {
      kind: 'text',
      md: `**How much faster?** Enzymes typically speed reactions ten billion-fold or more. The record holder is
**orotidine 5′-phosphate decarboxylase**, an enzyme that helps make nucleotides (the building blocks of DNA and RNA)
and uses no metal or **cofactor** (a helper small molecule that some enzymes need). Its reaction
on its own has a half-life of about 78 million years; on the enzyme, 18 milliseconds. That is a factor of about
$10^{17}$, which in energy is

$$RT\\ln(10^{17}) = 2.58 \\times 39 \\approx 100\\ \\text{kJ/mol}$$

of barrier removed, about 39 kT. By the cycle above the enzyme must bind its transition state $10^{17}$ times more
tightly than its substrate: if it held the substrate at 1 µM, the transition state would be held at about $10^{-23}$ M,
a billion times tighter than streptavidin holds biotin.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Rate enhancement: usually $10^{10}$ or more (about 60 kJ/mol), up to $10^{17}$ (about 100 kJ/mol).** The
enzyme changes the speed, never the destination.`,
    },
    {
      kind: 'text',
      md: `**Michaelis-Menten kinetics.** In 1913 Leonor Michaelis and Maud Menten described enzyme rates with a simple
scheme: enzyme E binds substrate S, and the complex ES either falls apart or converts S to product P:

$$E + S \\underset{k_{-1}}{\\overset{k_1}{\\rightleftharpoons}} ES \\xrightarrow{k_{cat}} E + P$$

Following Briggs and Haldane (1925), assume that the complex is made as fast as it is used, so its level is steady:
$k_1[E][S] = (k_{-1} + k_{cat})[ES]$. Total enzyme is fixed, $[E]_T = [E] + [ES]$. Solving the two equations,

$$[ES] = \\frac{[E]_T\\,[S]}{K_M + [S]}, \\qquad K_M = \\frac{k_{-1} + k_{cat}}{k_1}.$$`,
    },
    {
      kind: 'text',
      md: `The rate of making product is $v = k_{cat}[ES]$:

$$v = \\frac{V_{max}\\,[S]}{K_M + [S]}, \\qquad V_{max} = k_{cat}[E]_T.$$

This is the binding curve of the previous topics, with $K_M$ (the **Michaelis constant**) in place of $K_d$: the
enzyme is a receptor that destroys its ligand. $k_{cat}$, the **turnover number**, is how many substrate molecules one
enzyme converts per second when saturated. $K_M$ is the substrate concentration giving half the maximum rate.`,
    },
    { kind: 'sim', sim: 'michaelis-menten', caption: 'Change Vmax and Km (leave the inhibitor off for now). Below Km the rate rises in proportion to substrate; far above it the enzyme is saturated and the rate stops rising.' },
    {
      kind: 'text',
      md: `Two regimes matter. When $[S] \\gg K_M$, every enzyme is busy and $v \\approx V_{max}$: adding substrate does nothing.
When $[S] \\ll K_M$, most enzymes are idle and

$$v \\approx \\frac{k_{cat}}{K_M}\\,[E]_T\\,[S],$$

a simple collision rate between enzyme and substrate. The ratio $k_{cat}/K_M$, the **specificity constant**, is
therefore the enzyme's effective on-rate for productive encounters, and it decides which of two competing substrates
wins when both are scarce.`,
    },
    {
      kind: 'text',
      md: `**Real numbers.** Across thousands of measured enzymes, the medians are $k_{cat} \\approx 10$ s⁻¹,
$K_M \\approx 0.1$ mM and $k_{cat}/K_M \\approx 10^5$ M⁻¹s⁻¹. The spread is enormous. In the table, chymotrypsin is a
protein-cutting digestive enzyme from the pancreas and pepsin its counterpart in the stomach; ribonuclease cuts RNA;
carbonic anhydrase, abundant in red blood cells, turns carbon dioxide and water into bicarbonate; and fumarase runs one
step of the cycle that burns fuel inside mitochondria.

| Enzyme | $K_M$ | $k_{cat}$ (s⁻¹) | $k_{cat}/K_M$ (M⁻¹s⁻¹) |
|---|---|---|---|
| Chymotrypsin | 15 mM | 0.14 | 9 |
| Pepsin | 0.3 mM | 0.5 | $1.7 \\times 10^3$ |
| Ribonuclease | 7.9 mM | 790 | $1.0 \\times 10^5$ |
| Carbonic anhydrase (older textbook values) | 26 mM | $4 \\times 10^5$ | $1.5 \\times 10^7$ |
| Fumarase | 5 µM | 800 | $1.6 \\times 10^8$ |

The fastest enzymes, carbonic anhydrase and superoxide dismutase (which destroys superoxide, a toxic by-product of
oxygen) among them, turn over $10^6$-$10^7$ times per second
(human carbonic anhydrase II about $1.4 \\times 10^6$, faster than the older table entry); **restriction enzymes**
(bacterial enzymes that cut DNA at one particular short sequence, a defence against viruses) manage about one every
10-100 s.`,
    },
    {
      kind: 'text',
      md: `**The diffusion ceiling.** However good the chemistry, an enzyme cannot convert substrate faster than diffusion
delivers it. The physicist Marian Smoluchowski's result for the rate at which molecules diffusing with combined coefficient $D$ hit a target
of radius $R$ is

$$k_{on} = 4\\pi D R\\, N_A.$$

For glucose ($D \\approx 600$ µm²/s $= 6 \\times 10^{-10}$ m²/s in water; the enzyme itself barely moves) and a
target radius of 1 nm this gives $4\\pi \\times 6 \\times 10^{-10} \\times 10^{-9} \\times 6.0 \\times 10^{23} \\approx
4.5 \\times 10^6$ m³mol⁻¹s⁻¹, or about $4.5 \\times 10^9$ M⁻¹s⁻¹ (1 m³ is 1000 L). Only part of the enzyme surface is the active site, so real ceilings are
$10^8$-$10^9$ M⁻¹s⁻¹. Enzymes whose $k_{cat}/K_M$ reaches this range, such as fumarase and triosephosphate
isomerase (a step in breaking down sugar), are called **catalytically perfect**: making the chemistry faster would not help, because they already
convert nearly every substrate molecule that arrives.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `$K_M$ is not the same as $K_d$. $K_M = (k_{-1} + k_{cat})/k_1$ equals the dissociation constant only when the
complex falls apart much faster than it reacts ($k_{-1} \\gg k_{cat}$). For a fast enzyme, $K_M$ is larger than
$K_d$: the substrate is converted before it has a chance to leave.`,
    },
    {
      kind: 'text',
      md: `The median enzyme sits about ten thousand-fold below perfection, so most are not limited by diffusion. The next
topic shows how cells turn enzymes up and down; later topics meet DNA polymerase (which copies DNA), the ribosome and
ATP synthase (which makes ATP), each an enzyme with its own speed and accuracy.`,
    },
  ],
  worked: {
    problem: `A median enzyme has $k_{cat} = 10$ s⁻¹ and $K_M = 0.1$ mM. It is present at 1 µM, with substrate at 0.05 mM.
How fast is product made? What fraction of $V_{max}$ is that, and how many reactions does each enzyme molecule carry
out per second?`,
    steps: [
      '$V_{max} = k_{cat}[E]_T = 10$ s⁻¹ $\\times 1$ µM $= 10$ µM/s.',
      '$[S]/(K_M + [S]) = 0.05/(0.1 + 0.05) = 1/3$.',
      '$v = 10 \\times 1/3 \\approx 3.3$ µM/s.',
      'Per enzyme: $k_{cat} \\times 1/3 \\approx 3.3$ reactions per second.',
    ],
    answer: `About 3.3 µM of product per second, a third of $V_{max}$, with each enzyme turning over about three times a
second. With substrate below $K_M$, the enzyme has spare capacity: doubling the substrate would nearly double the rate.`,
  },
  problems: [
    {
      id: 'mm-rate',
      make(rng) {
        const kcat = rng.pick([1, 10, 30, 200])
        const kmUM = rng.pick([10, 50, 100, 500])
        const sUM = rng.pick([5, 20, 100, 1000])
        const eUM = rng.pick([0.1, 0.5, 1, 2])
        const v = (kcat * eUM * sUM) / (kmUM + sUM)
        return {
          kind: 'numeric',
          prompt: `An enzyme has $k_{cat} = ${kcat}$ s⁻¹ and $K_M = ${kmUM}$ µM. It is present at ${eUM} µM with substrate at
${sUM} µM. What is the reaction rate, in µM/s?`,
          answer: v,
          unit: 'µM/s',
          solution: `$V_{max} = ${kcat} \\times ${eUM} = ${fmt(kcat * eUM)}$ µM/s. $v = V_{max}[S]/(K_M + [S]) = ${fmt(kcat * eUM)} \\times ${sUM}/(${kmUM} + ${sUM}) \\approx$ ${num(v)} µM/s.`,
        }
      },
    },
    {
      id: 'substrate-for-fraction',
      make(rng) {
        const kmUM = rng.pick([5, 20, 100, 400])
        const f = rng.pick([0.2, 0.5, 0.8, 0.9, 0.95])
        const s = (kmUM * f) / (1 - f)
        return {
          kind: 'numeric',
          prompt: `An enzyme has $K_M = ${kmUM}$ µM. What substrate concentration, in µM, makes it run at ${fmt(100 * f)}% of $V_{max}$?`,
          answer: s,
          unit: 'µM',
          solution: `$v/V_{max} = [S]/(K_M + [S])$, so $[S] = K_M f/(1 - f) = ${kmUM} \\times ${f}/${fmt(1 - f)} \\approx$ ${num(s)} µM.`,
        }
      },
    },
    {
      id: 'specificity',
      make(rng) {
        // No combination may beat the diffusion ceiling (about 1e9 per molar per second), which no real enzyme does.
        let kcat: number, kmM: number, spec: number
        do {
          kcat = rng.pick([0.5, 10, 800, 4e4, 1e6])
          kmM = rng.pick([5e-6, 1e-4, 1e-3, 2e-2])
          spec = kcat / kmM
        } while (spec > 1e9)
        return {
          kind: 'numeric',
          prompt: `An enzyme has $k_{cat} = ${fmt(kcat)}$ s⁻¹ and $K_M = ${fmt(kmM)}$ M. What is its specificity constant $k_{cat}/K_M$,
in M⁻¹s⁻¹?`,
          answer: spec,
          unit: 'M⁻¹s⁻¹',
          solution: `$k_{cat}/K_M = ${fmt(kcat)}/(${fmt(kmM)}) =$ ${num(spec)} M⁻¹s⁻¹. ${spec >= 1e8 ? 'That is at the diffusion ceiling of about $10^8$-$10^9$: catalytically perfect.' : spec > 1e5 ? 'Above the median of about $10^5$, but below the diffusion ceiling.' : 'At or below the median of about $10^5$.'}`,
        }
      },
    },
    {
      id: 'enhancement-energy',
      make(rng) {
        const exp = rng.pick([6, 8, 10, 12, 14, 17])
        const dd = RT_SHOWN * exp * Math.LN10
        return {
          kind: 'numeric',
          prompt: `An enzyme speeds its reaction $10^{${exp}}$-fold. By how much, in kJ/mol, has it lowered the activation free
energy at 37 °C ($RT = 2.58$ kJ/mol)?`,
          answer: dd,
          unit: 'kJ/mol',
          solution: `$\\Delta\\Delta G^{\\ddagger} = RT\\ln(10^{${exp}}) = 2.58 \\times ${exp} \\times 2.303 \\approx$ ${num(dd)} kJ/mol, or about ${num(exp * Math.LN10)} kT.`,
          hint: 'Each factor of 10 is $RT \\ln 10 \\approx 5.9$ kJ/mol.',
        }
      },
    },
    {
      id: 'eyring',
      make(rng) {
        const dg = rng.pick([40, 50, 60, 70, 80, 100])
        const k = KT_OVER_H * Math.exp(-dg / RT_SHOWN)
        return {
          kind: 'numeric',
          prompt: `Using transition-state theory, $k = (kT/h)\\,e^{-\\Delta G^{\\ddagger}/RT}$ with $kT/h = 6.46 \\times 10^{12}$ s⁻¹ and
$RT = 2.58$ kJ/mol at 37 °C, what is the rate constant for a barrier of ${dg} kJ/mol, in s⁻¹?`,
          answer: k,
          unit: 's⁻¹',
          solution: `$\\Delta G^{\\ddagger}/RT = ${dg}/2.58 = ${fmt(dg / RT_SHOWN)}$. $k = 6.46 \\times 10^{12} \\times e^{-${fmt(dg / RT_SHOWN)}} \\approx$ ${num(k)} s⁻¹.`,
          tolerance: 0.1,
        }
      },
    },
    {
      id: 'smoluchowski',
      make(rng) {
        const D = rng.pick([100, 300, 500, 1000])
        const Rnm = rng.pick([0.5, 1, 2])
        const kM3 = 4 * Math.PI * D * 1e-12 * Rnm * 1e-9 * AVOGADRO
        const k = kM3 * 1000
        return {
          kind: 'numeric',
          prompt: `Estimate the diffusion-limited on-rate $k_{on} = 4\\pi D R N_A$ for a substrate with $D = ${D}$ µm²/s reaching
a target of radius ${Rnm} nm. Give the answer in M⁻¹s⁻¹ (1 m³ = 1000 L).`,
          answer: k,
          unit: 'M⁻¹s⁻¹',
          solution: `$D = ${fmt(D * 1e-12)}$ m²/s, $R = ${fmt(Rnm * 1e-9)}$ m. $4\\pi D R N_A = 4\\pi \\times ${fmt(D * 1e-12)} \\times ${fmt(Rnm * 1e-9)} \\times 6.02 \\times 10^{23} = ${fmt(kM3)}$ m³mol⁻¹s⁻¹ $=$ ${num(k)} M⁻¹s⁻¹.`,
          hint: '1 µm² = $10^{-12}$ m².',
          tolerance: 0.1,
        }
      },
    },
    {
      id: 'low-substrate',
      make(rng) {
        const spec = rng.pick([1e3, 1e5, 1e7])
        const eNM = rng.pick([10, 100, 1000])
        const sUM = rng.pick([0.1, 1, 5])
        const v = spec * eNM * 1e-9 * sUM * 1e-6
        return {
          kind: 'numeric',
          prompt: `Substrate is far below $K_M$, so $v \\approx (k_{cat}/K_M)[E]_T[S]$. With $k_{cat}/K_M = ${fmt(spec)}$ M⁻¹s⁻¹, enzyme
at ${eNM} nM and substrate at ${sUM} µM, what is the rate, in nM/s?`,
          answer: v * 1e9,
          unit: 'nM/s',
          solution: `$v = ${fmt(spec)} \\times ${fmt(eNM * 1e-9)} \\times ${fmt(sUM * 1e-6)} = ${fmt(v)}$ M/s $=$ ${num(v * 1e9)} nM/s.`,
        }
      },
    },
    {
      id: 'equilibrium',
      make() {
        return {
          kind: 'choice',
          prompt: 'A reaction has an equilibrium ratio [P]/[S] of 0.01. An enzyme for it is added. What happens?',
          options: [
            'Equilibrium is reached much sooner, but the ratio at equilibrium is still 0.01.',
            'The enzyme drives the reaction to completion, so almost all S becomes P.',
            'The ratio rises, because the enzyme lowers the free energy of the product.',
            'Nothing changes, because enzymes only work on reactions with negative $\\Delta G^\\circ$.',
          ],
          correct: 0,
          solution: `An enzyme lowers the barrier for the forward and reverse reactions by the same amount, so both speed up
equally and $K$ is unchanged. To push an uphill reaction, the cell couples it to a downhill one.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many reactions do enzymes carry out each second?"',
      url: 'https://book.bionumbers.org/how-many-reactions-do-enzymes-carry-out-each-second/',
      detail: 'Median k_cat ≈ 10 s⁻¹ (≈ 30 s⁻¹ in central carbon metabolism); median K_M ≈ 0.1 mM; median k_cat/K_M ≈ 10⁵ M⁻¹s⁻¹; diffusion limit ≈ 10⁹ M⁻¹s⁻¹; carbonic anhydrase and superoxide dismutase 10⁶-10⁷ s⁻¹; restriction enzymes 10⁻¹-10⁻² s⁻¹; enhancement often 10¹⁰ or more; uncatalysed peptide bond cleavage ≈ 400 years. Adapted from Bar-Even et al., Biochemistry 50:4402 (2011).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How does temperature affect rates and affinities?"',
      url: 'https://book.bionumbers.org/how-does-temperature-affect-rates-and-affinities/',
      detail: 'Many reactions have activation energies ≈ 50 kJ/mol ≈ 20 kT; ≈ 60 kJ/mol ≈ 25 kT in another example.',
    },
    {
      title: 'Wikipedia: Orotidine 5\'-phosphate decarboxylase',
      url: 'https://en.wikipedia.org/wiki/Orotidine_5%27-phosphate_decarboxylase',
      detail: 'Rate enhancement ≈ 10¹⁷; uncatalysed half-life 78 million years, catalysed 18 ms; no cofactor or metal (Radzicka & Wolfenden, Science 1995).',
    },
    {
      title: 'Wikipedia: Enzyme catalysis',
      url: 'https://en.wikipedia.org/wiki/Enzyme_catalysis',
      detail: 'Enzymes bind the transition state more tightly than the substrate; mechanisms: proximity and orientation, acid-base, covalent, electrostatic (largest contribution, up to 10⁷).',
    },
    {
      title: 'Wikipedia: Michaelis-Menten kinetics',
      url: 'https://en.wikipedia.org/wiki/Michaelis%E2%80%93Menten_kinetics',
      detail: 'Michaelis & Menten 1913; Briggs & Haldane 1925 steady-state assumption; table: chymotrypsin K_M 1.5 × 10⁻² M, k_cat 0.14 s⁻¹; pepsin 3.0 × 10⁻⁴, 0.50; ribonuclease 7.9 × 10⁻³, 7.9 × 10²; carbonic anhydrase 2.6 × 10⁻², 4.0 × 10⁵ (1.5 × 10⁷); fumarase 5.0 × 10⁻⁶, 8.0 × 10² (1.6 × 10⁸).',
    },
    {
      title: 'Wikipedia: Carbonic anhydrase',
      url: 'https://en.wikipedia.org/wiki/Carbonic_anhydrase',
      detail: 'Catalytic rates of the different forms 10⁴-10⁶ per second; CA II turnover ≈ 10⁶ s⁻¹ (isoform table 1.4 × 10⁶ s⁻¹).',
    },
    {
      title: 'Wikipedia: Diffusion-limited enzyme',
      url: 'https://en.wikipedia.org/wiki/Diffusion-limited_enzyme',
      detail: 'Kinetically perfect enzymes have k_cat/K_M of order 10⁸-10⁹ M⁻¹s⁻¹.',
    },
    {
      title: 'Wikipedia: Triosephosphate isomerase',
      url: 'https://en.wikipedia.org/wiki/Triosephosphate_isomerase',
      detail: 'Described as catalytically perfect, limited only by diffusion of substrate into and out of the active site.',
    },
    {
      title: 'BioNumbers BNID 104089: diffusion coefficient of glucose in water',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104089',
      detail: '600 µm²/s (Stein 1990, table 2.1).',
    },
    {
      title: 'Wikipedia: Streptavidin',
      url: 'https://en.wikipedia.org/wiki/Streptavidin',
      detail: 'K_d ≈ 10⁻¹⁴ M for biotin.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 15, Rate equations and dynamics in the cell (Michaelis-Menten kinetics)' },
    { title: 'Fersht, Structure and Mechanism in Protein Science', detail: 'Ch. 12, Forces between molecules and binding energies (transition-state binding)' },
  ],
}
