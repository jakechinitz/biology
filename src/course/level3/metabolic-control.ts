import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Molar mass of glucose, g/mol (Wikipedia, "Glucose"). */
const GLUCOSE_MW = 180.16

/** Supply-demand control: elasticities of supply (≤ 0) and demand (≥ 0) to the linking metabolite. */
function demandControl(epsSupply: number, epsDemand: number) {
  const denom = epsDemand - epsSupply
  return {
    flux: -epsSupply / denom, // C^J_demand
    supplyFlux: epsDemand / denom, // C^J_supply
    conc: -1 / denom, // C^x_demand (fractional change in x per fractional change in demand)
  }
}

export const metabolicControl: Topic = {
  id: 'l3-metabolic-control',
  level: 3,
  unit: 'burning-sugar',
  title: 'Who controls the flux?',
  summary: 'Control of a pathway is shared among its enzymes (the coefficients sum to one); in energy metabolism demand sets the rate, supply holds ATP steady, and AMPK and mTOR read the balance.',
  prereqs: ['l3-yield', 'l1-enzyme-regulation'],
  minutes: 25,
  why: `A sprinting muscle can raise its energy use more than a hundredfold within seconds, yet its ATP level barely
moves. Something matches supply to demand with remarkable precision, and the textbook answer, "the rate-limiting
enzyme", turns out to be mostly wrong. Metabolic control analysis gives the right tool: a way to measure how much each
step controls the flow. It is the bridge from single enzymes to cells, organs and drugs.`,
  body: [
    {
      kind: 'text',
      md: `**The puzzle.** In human muscle the metabolic rate can rise **more than 100-fold** from rest to all-out
exercise, while the ATP concentration is held nearly constant, falling by perhaps 20% at the most intense efforts. The
store itself is tiny: in an all-out sprint, the ATP already in the muscle would last **less than 2 seconds**. So ATP
production must track ATP use almost instantly. What decides the rate?`,
    },
    {
      kind: 'text',
      md: `**The rate-limiting step, tested.** The classic answer was that each pathway has one slow, regulated enzyme,
the bottleneck, and that turning it up speeds the whole pathway. For glycolysis the usual candidate was
phosphofructokinase, its main regulated enzyme. In 1989 Schaaff, Heinisch and Zimmermann tested this directly in yeast: they overproduced eight glycolytic
and fermentation enzymes, phosphofructokinase among them, by **3.7- to 13.9-fold**, singly and in pairs. The rate of
ethanol formation **did not change**.

If no single enzyme controls the flux, control must be shared. Kacser and Burns (1973) and, independently, Heinrich and
Rapoport (1974) worked out how to measure the sharing.`,
    },
    {
      kind: 'text',
      md: `**Flux control coefficients.** Change the amount of one enzyme $E_i$ by a small fraction and see what fraction
the pathway flux $J$ (molecules per second through it) changes by:

$$C^J_i = \\frac{\\delta J / J}{\\delta E_i / E_i} = \\frac{\\partial \\ln J}{\\partial \\ln E_i}.$$

A coefficient of 1 means the enzyme fully controls the flux (a true bottleneck); 0 means it has no influence; 0.2 means
a 10% increase in that enzyme gives a 2% increase in flux.

**The summation theorem.** For a pathway at steady state,

$$\\sum_i C^J_i = 1.$$

The proof is a thought experiment. Multiply **every** enzyme by the same factor $\\lambda$. Every reaction speeds up by
$\\lambda$ at the same metabolite concentrations, so the old concentrations are still a steady state and the flux is
$\\lambda$ times larger. Then $\\delta\\ln J = \\sum_i C^J_i\\,\\delta\\ln E_i$ with every $\\delta\\ln E_i = \\delta\\ln\\lambda$
gives $\\delta\\ln\\lambda = (\\sum_i C^J_i)\\,\\delta\\ln\\lambda$. (It assumes each rate is proportional to its enzyme amount.)`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Control is a **shared budget of 1**. In a pathway of ten enzymes, a typical step holds a modest share, and
measured coefficients have mostly been well below 1 (between 0 and 0.8, with low values predominating). Kacser and
Burns drew a striking consequence: halving one enzyme, as in a carrier of one defective gene copy, usually has almost no
effect on flux. That is one explanation of why so many loss-of-function mutations are recessive (cause no effect while one good
copy remains).`,
    },
    {
      kind: 'text',
      md: `**Elasticities: local versus global.** A control coefficient is a property of the whole system. The local
property of a single enzyme is its **elasticity**, how sharply its own rate responds to a metabolite:
$\\varepsilon = \\partial \\ln v / \\partial \\ln S$. For a Michaelis-Menten enzyme far below its $K_m$ the elasticity to its
substrate is close to 1; near saturation it is close to 0. Strong feedback inhibition gives a large negative elasticity
to the end product. Control coefficients follow from the elasticities of all the steps together.`,
    },
    {
      kind: 'text',
      md: `**Supply and demand.** Treat energy metabolism as two blocks joined by one shared intermediate, the ATP/ADP
balance $x$: **supply** (glycolysis, Krebs, the electron transport chain and ATP synthase) makes ATP, and **demand**
(pumps, motors, biosynthesis) uses it. More ATP slows supply (elasticity $\\varepsilon_s < 0$) and speeds demand
($\\varepsilon_d > 0$). Change the demand enzymes by a small fraction $\\delta$ and find the new steady state; the result is

$$C^J_{\\text{demand}} = \\frac{-\\varepsilon_s}{\\varepsilon_d - \\varepsilon_s}, \\qquad C^J_{\\text{supply}} = \\frac{\\varepsilon_d}{\\varepsilon_d - \\varepsilon_s}, \\qquad C^x_{\\text{demand}} = \\frac{-1}{\\varepsilon_d - \\varepsilon_s}.$$

The two flux coefficients sum to 1, as they must. If supply responds very sharply to a small fall in ATP (large
$|\\varepsilon_s|$), then **demand controls the flux** and $x$ hardly moves. Example: $\\varepsilon_s = -9$,
$\\varepsilon_d = 1$ gives $C^J_{\\text{demand}} = 0.9$ and $C^x_{\\text{demand}} = -0.1$: a 10% rise in demand raises the
flux 9% while the ATP balance falls only 1%.`,
    },
    {
      kind: 'text',
      md: `That is how mitochondria behave. In the classic oxygen-electrode experiments of Chance and Williams (the electrode records how fast a suspension
uses up its dissolved oxygen), isolated
mitochondria given fuel respire slowly; add ADP and respiration jumps (**state 3**), then slows again once the ADP has
been turned into ATP (**state 4**). The mechanism is the proton circuit: ADP lets ATP synthase run, protons flow back in,
the proton-motive force dips slightly, and the pumps, which were held back by that force, speed up. In cells, resting
respiration is controlled strongly by the rate of ATP use. Supply follows demand.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Square-law amplifier.** The enzyme adenylate kinase keeps the reaction $2\\,\\text{ADP} \\rightleftharpoons \\text{ATP} + \\text{AMP}$
close to equilibrium, with an equilibrium constant near 1. So $[\\text{AMP}] \\approx [\\text{ADP}]^2/[\\text{ATP}]$ and

$$\\frac{[\\text{AMP}]}{[\\text{ATP}]} \\approx \\left(\\frac{[\\text{ADP}]}{[\\text{ATP}]}\\right)^2.$$

If the ADP/ATP ratio doubles, AMP/ATP quadruples. AMP normally sits one to two orders of magnitude below ATP and ADP, so
it is a sensitive alarm for falling energy.`,
    },
    {
      kind: 'text',
      md: `**AMPK, the fuel gauge.** AMP-activated protein kinase (AMPK) has three subunits, α, β and γ; the γ subunit
binds AMP, ADP and ATP. AMP binding activates it about 10-fold directly, and promotes phosphorylation of threonine 172
on the α subunit (by the kinase LKB1 and others), which activates it more than 200-fold: **over 2000-fold** in all.
Active AMPK then:

- **switches on** ATP-making: glucose uptake into muscle, fatty acid uptake and oxidation, and, over days, new
  mitochondria (through the regulator PGC-1α);
- **switches off** ATP-spending: synthesis of fatty acids, cholesterol and protein, partly by inhibiting mTORC1.

Exercise activates AMPK, and so does the diabetes drug metformin.`,
    },
    {
      kind: 'text',
      md: `**mTORC1, the growth switch.** AMPK's counterpart is mTORC1, a kinase complex that integrates amino acids,
growth factor signals (insulin and IGF), energy (through AMPK) and oxygen. When all are plentiful it drives protein
synthesis (by phosphorylating proteins that control the ribosome's start of translation) and suppresses **autophagy**,
the cell's self-digestion of its own parts. AMPK inhibits it by phosphorylating two of its controls, the protein TSC2
and the mTORC1 subunit raptor. The drug rapamycin
inhibits mTORC1. Between them, AMPK ("low fuel: save and burn") and mTORC1 ("plenty: build") set a cell's strategy.`,
    },
    {
      kind: 'text',
      md: `**The whole body.** The same supply-demand logic runs at the scale of the organism. Blood glucose is held at
about 3.9-5.5 mM when fasting, rising briefly to about 7.8 mM after a meal: only about 4 g of glucose is dissolved in the
blood at any moment. **Insulin**, from the β cells of the pancreas, lowers it by making cells take glucose up, with muscle
storing it as glycogen; **glucagon**, from the α cells, raises it by releasing glucose from glycogen stores. Level 4 follows
the insulin signal into the cell; diabetes is what happens when this loop fails.`,
    },
  ],
  worked: {
    problem: `In an experiment, raising the amount of enzyme A by 10% raises the pathway flux by 2%, and raising enzyme B by
10% raises it by 5%. The pathway has one other enzyme, C. What are the flux control coefficients of all three? If an
inhibitor reduces enzyme C by 4%, by about how much does the flux fall?`,
    steps: [
      '$C_A = 2\\% / 10\\% = 0.2$; $C_B = 5\\% / 10\\% = 0.5$.',
      'Summation theorem: $C_C = 1 - 0.2 - 0.5 = 0.3$.',
      'Small change: $\\delta J/J \\approx C_C \\times \\delta E_C/E_C = 0.3 \\times (-4\\%) = -1.2\\%$.',
    ],
    answer: `$C_A = 0.2$, $C_B = 0.5$, $C_C = 0.3$; a 4% loss of C costs about 1.2% of the flux. No step is the
bottleneck, and B, the largest share, would be the best single target, but even it has only half the control. (For large
changes the coefficients themselves shift, so these estimates hold only for small changes.)`,
  },
  problems: [
    {
      id: 'measure-coefficient',
      make(rng) {
        const dE = rng.pick([5, 10, 20])
        const C = rng.pick([0.05, 0.1, 0.2, 0.3, 0.6])
        const dJ = Number((C * dE).toFixed(2))
        return {
          kind: 'numeric',
          prompt: `Raising an enzyme's amount by ${dE}% raises the flux through its pathway by ${dJ}%. What is its flux control
coefficient?`,
          answer: dJ / dE,
          solution: `$C = (\\delta J/J)/(\\delta E/E) = ${dJ}\\% / ${dE}\\% =$ ${num(dJ / dE)}.`,
        }
      },
    },
    {
      id: 'summation',
      make(rng) {
        const n = rng.int(3, 5)
        const known: number[] = []
        let left = 1
        for (let i = 0; i < n - 1; i++) {
          const c = rng.pick([0.05, 0.1, 0.15, 0.2])
          known.push(c)
          left -= c
        }
        const last = Number(left.toFixed(2))
        return {
          kind: 'numeric',
          prompt: `A linear pathway of ${n} enzymes is at steady state. The flux control coefficients of the first ${n - 1} are
${known.join(', ')}. What is the coefficient of the last enzyme?`,
          answer: last,
          solution: `They must sum to 1: $1 - (${known.join(' + ')}) = ${fmt(last)}$.`,
        }
      },
    },
    {
      id: 'predict-flux',
      make(rng) {
        const C = rng.pick([0.1, 0.25, 0.4, 0.7])
        const dE = rng.pick([-10, -5, 3, 8])
        const dJ = C * dE
        return {
          kind: 'numeric',
          prompt: `An enzyme has a flux control coefficient of ${C}. A drug or mutation changes its activity by ${dE}%. By about what
percentage does the pathway flux change? Give the sign.`,
          answer: dJ,
          unit: '%',
          solution: `$\\delta J/J \\approx C \\times \\delta E/E = ${C} \\times (${dE}\\%) =$ ${num(dJ)}%. (Valid for small changes.)`,
        }
      },
    },
    {
      id: 'supply-demand',
      make(rng) {
        const es = rng.pick([-2, -4, -9, -19])
        const ed = rng.pick([0.5, 1, 2])
        const r = demandControl(es, ed)
        const ask = rng.pick(['flux', 'conc'] as const)
        const delta = rng.pick([5, 10, 20])
        return ask === 'flux'
          ? {
              kind: 'numeric',
              prompt: `ATP supply and ATP demand are linked through the ATP/ADP balance. The supply block's elasticity to it is
${es}, the demand block's is ${ed}. What is the flux control coefficient of demand,
$C^J_{\\text{demand}} = -\\varepsilon_s / (\\varepsilon_d - \\varepsilon_s)$?`,
              answer: r.flux,
                  solution: `$C^J_{\\text{demand}} = ${-es} / (${ed} - (${es})) = ${-es} / ${fmt(ed - es)} \\approx$ ${num(r.flux)}. Supply holds the rest, ${fmt(r.supplyFlux)}.`,
            }
          : {
              kind: 'numeric',
              prompt: `With supply elasticity ${es} and demand elasticity ${ed} (both with respect to the ATP/ADP balance $x$),
demand rises by ${delta}%. Using $C^x_{\\text{demand}} = -1/(\\varepsilon_d - \\varepsilon_s)$, by about what percentage does $x$
change? Give the sign.`,
              answer: r.conc * delta,
              unit: '%',
              solution: `$C^x_{\\text{demand}} = -1/${fmt(ed - es)} = ${fmt(r.conc)}$; $\\times ${delta}\\% \\approx$ ${num(r.conc * delta)}%. The more elastic the supply, the steadier the ATP.`,
            }
      },
    },
    {
      id: 'amp-amplifier',
      make(rng) {
        const f = rng.pick([1.5, 2, 3, 4])
        return {
          kind: 'numeric',
          prompt: `Adenylate kinase keeps $[\\text{AMP}]/[\\text{ATP}] \\approx ([\\text{ADP}]/[\\text{ATP}])^2$. During exercise the
ADP/ATP ratio rises ${f}-fold. By what factor does the AMP/ATP ratio rise?`,
          answer: f * f,
          unit: '×',
          solution: `$${f}^2 = ${fmt(f * f)}$. A modest shift in ADP becomes a large AMP signal for AMPK.`,
        }
      },
    },
    {
      id: 'amp-level',
      make(rng) {
        const atp = rng.pick([3, 5, 8])
        const ratio = rng.pick([0.05, 0.1, 0.2])
        const adp = atp * ratio
        const amp = (adp * adp) / atp
        return {
          kind: 'numeric',
          prompt: `A cell has ${atp} mM ATP and ${fmt(adp)} mM ADP. Taking the adenylate kinase equilibrium constant
$[\\text{ATP}][\\text{AMP}]/[\\text{ADP}]^2$ as 1, what is the AMP concentration, in µM?`,
          answer: amp * 1000,
          unit: 'µM',
          solution: `$[\\text{AMP}] = [\\text{ADP}]^2/[\\text{ATP}] = ${fmt(adp)}^2 / ${atp} = ${fmt(amp)}$ mM $=$ ${num(amp * 1000)} µM, well below ADP and ATP.`,
        }
      },
    },
    {
      id: 'blood-glucose',
      make(rng) {
        const grams = 4
        const mM = rng.pick([4, 4.5, 5, 5.5])
        const litres = grams / GLUCOSE_MW / (mM / 1000)
        return {
          kind: 'numeric',
          prompt: `About ${grams} g of glucose (180 g/mol) is dissolved in the blood of a 70 kg adult. At a fasting concentration
of ${mM} mM, what volume of fluid holds it, in litres?`,
          answer: litres,
          unit: 'L',
          solution: `$${grams} / 180 = ${fmt(grams / GLUCOSE_MW)}$ mol; divided by $${mM / 1000}$ mol/L gives ${num(litres)} L. A few grams, a teaspoon of sugar, is all
that stands between you and hypoglycaemia, so supply must be matched to use continuously.`,
        }
      },
    },
    {
      id: 'interpret',
      make(rng) {
        const q = rng.pick([
          {
            prompt: 'Overproducing phosphofructokinase and other glycolytic enzymes 4- to 14-fold in yeast left the rate of ethanol formation unchanged. What does this show?',
            options: [
              'None of those enzymes had much flux control; control lay elsewhere, for example in glucose uptake or ATP demand.',
              'The extra enzyme was inactive, because overproduced proteins always misfold.',
              'Phosphofructokinase is the rate-limiting step, but it was already saturated.',
              'Yeast glycolysis has no steady state, so control coefficients do not apply.',
            ],
            solution: 'A large change in an enzyme with no change in flux means its flux control coefficient is near zero. By the summation theorem the control must sit in other steps.',
          },
          {
            prompt: 'AMPK is switched on in a muscle cell. Which pair of effects follows?',
            options: [
              'More glucose uptake and fatty acid oxidation; less fatty acid and protein synthesis.',
              'More fatty acid and protein synthesis; less glucose uptake.',
              'More autophagy inhibition and more mTORC1 activity.',
              'Less mitochondrial growth and more cholesterol synthesis.',
            ],
            solution: 'AMPK reads low energy and shifts the cell to making ATP and away from spending it, partly by inhibiting mTORC1.',
          },
          {
            prompt: 'Isolated mitochondria are respiring slowly on fuel. ADP is added and oxygen use jumps. Why?',
            options: [
              'ATP synthase can now run, protons flow back in, the proton-motive force dips, and the pumps speed up.',
              'ADP is an electron donor that feeds complex I directly.',
              'ADP opens an uncoupling channel that dissipates the gradient as heat.',
              'ADP raises the proton-motive force, which pushes electrons faster.',
            ],
            solution: 'This is respiratory control (state 3). The chain is held back by the back-pressure of the proton-motive force; using the gradient to make ATP releases the brake.',
          },
        ])
        return { kind: 'choice', prompt: q.prompt, options: q.options, correct: 0, solution: q.solution }
      },
    },
    {
      id: 'why-not-bottleneck',
      make() {
        return {
          kind: 'explain',
          prompt: `In three or four sentences, explain why "find the rate-limiting enzyme and inhibit it" is often a poor way to
change the flux through a metabolic pathway.`,
          modelAnswer: `Flux control is shared: the control coefficients of all the steps sum to one, so in most pathways each
enzyme holds only part of it, and many have coefficients near zero. Changing an enzyme with a small coefficient barely
changes the flux, as the yeast overexpression experiments showed. Control also depends on the conditions, such as how
much the product is being used, and in energy metabolism it often lies with demand rather than with any supply enzyme.
A drug therefore needs a step with a large coefficient under the relevant conditions, which has to be measured, not
assumed from where feedback regulation acts.`,
          rubric: [
            'States that control is distributed and the coefficients sum to one',
            'Notes that many enzymes, even regulated ones, have small coefficients, citing evidence or an example',
            'Mentions that control depends on conditions or can lie in demand',
            'Concludes the right target must have a large measured coefficient',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Hargreaves & Spriet (2020), "Skeletal muscle energy metabolism during exercise", Nature Metabolism 2:817',
      url: 'https://www.nature.com/articles/s42255-020-0251-4',
      detail: 'Metabolic rate can rise more than 100-fold from rest to exercise; muscle ATP well maintained, falling up to ≈ 20% in very intense exercise; stored ATP (≈ 5 mmol/kg) would last < 2 s at 900 W sprinting.',
    },
    {
      title: 'Schaaff, Heinisch & Zimmermann (1989), "Overproduction of glycolytic enzymes in yeast", Yeast 5(4)',
      url: 'https://www.yeastgenome.org/reference/2528863',
      detail: 'Eight glycolytic and fermentation enzymes (including hexokinase, phosphofructokinase, pyruvate kinase) raised 3.7- to 13.9-fold; no effect on the rate of ethanol formation, singly or in pairs.',
    },
    {
      title: 'Kacser & Burns (1973, reprinted 1995 with commentary), "The control of flux", Biochem. Soc. Trans. 23',
      url: 'https://health.uconn.edu/quantitative-medicine/wp-content/uploads/sites/117/2016/08/KacserBurns1973_21yearsOn_Pedro.pdf',
      detail: 'Sum of flux control coefficients equals unity; measured coefficients between 0 and 0.8 with low values predominating; the "rate-limiting step" has little meaning; 50% enzyme reduction in a heterozygote has almost no effect on flux.',
    },
    {
      title: 'Wikipedia, "Metabolic control analysis"',
      url: 'https://en.wikipedia.org/wiki/Metabolic_control_analysis',
      detail: 'Control coefficients as scaled sensitivities; elasticities as local properties; Kacser/Burns and Heinrich/Rapoport; the classic rate-limiting step almost never observed.',
    },
    {
      title: 'Hofmeyr & Cornish-Bowden (2000), "Regulating the cellular economy of supply and demand", FEBS Letters',
      url: 'https://scilit.com/publications/505c58b1e365271b3973511b0e3bb507',
      detail: 'Metabolism as supply and demand blocks linked by a metabolite; when one block controls flux, the other determines how well the linking concentration is held.',
    },
    {
      title: 'Brand & Nicholls (2011), "Assessing mitochondrial dysfunction in cells", Biochem. J. 435',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3076726',
      detail: 'State 3 (ADP-stimulated) and state 4 respiration from Chance and Williams; basal respiration is usually controlled strongly by ATP turnover.',
    },
    {
      title: 'Wikipedia, "Adenylate kinase"',
      url: 'https://en.wikipedia.org/wiki/Adenylate_kinase',
      detail: 'Equilibrium constant varies with conditions but is close to 1.',
    },
    {
      title: 'Hardie (2011), "AMP-activated protein kinase: an energy sensor that regulates all aspects of cell function", Genes Dev. 25:1895',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3185962',
      detail: 'AMP usually one or two orders of magnitude below ADP and ATP; ≈ 10-fold allosteric activation by AMP; > 200-fold by Thr172 phosphorylation; > 2000-fold overall.',
    },
    {
      title: 'Wikipedia, "AMP-activated protein kinase"',
      url: 'https://en.wikipedia.org/wiki/AMP-activated_protein_kinase',
      detail: 'α, β, γ subunits; Thr172 phosphorylated by LKB1 and others; stimulates glucose uptake, fatty acid oxidation, mitochondrial biogenesis via PGC-1α; inhibits fatty acid, cholesterol and protein synthesis and mTORC1 (via TSC2); activated by exercise and by metformin.',
    },
    {
      title: 'Wikipedia, "mTORC1"',
      url: 'https://en.wikipedia.org/wiki/MTORC1',
      detail: 'Senses amino acids, growth factors, energy and oxygen; activates translation via S6K1 and 4E-BP1; inhibits autophagy; inhibited by rapamycin-FKBP12; AMPK phosphorylates TSC2 and raptor.',
    },
    {
      title: 'Wikipedia, "Blood sugar level"',
      url: 'https://en.wikipedia.org/wiki/Blood_sugar_level',
      detail: 'Fasting 3.9-5.5 mmol/L; up to 7.8 mmol/L after meals; about 4 g of glucose in the blood of a 70 kg human; insulin from β cells, glucagon from α cells.',
    },
    {
      title: 'Wikipedia, "Glucose"',
      url: 'https://en.wikipedia.org/wiki/Glucose',
      detail: 'Molar mass 180.16 g/mol.',
    },
  ],
}
