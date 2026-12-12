import { fmt, num } from '../answers'
import { BODY_TEMPERATURE, GAS_CONSTANT } from '../constants'
import type { Topic } from '../types'

/** Thermal energy per mole at 37 °C, in kJ/mol (about 2.58). */
const RT_KJ = (GAS_CONSTANT * BODY_TEMPERATURE) / 1000
/** Cost of exposing nonpolar surface to water, kT per nm² (Cell Biology by the Numbers, BNID 101826). */
const GAMMA = 4

/** Critical micelle concentrations, mol/L at 25 °C (Wikipedia, Critical micelle concentration). */
const CMC_PAIRS = [
  { series: 'sodium alkyl sulfates', a: { n: 8, cmc: 0.13 }, b: { n: 12, cmc: 0.0083 } },
  { series: 'sodium alkyl sulfates', a: { n: 12, cmc: 0.0083 }, b: { n: 14, cmc: 0.0021 } },
  { series: 'alkyltrimethylammonium bromides', a: { n: 10, cmc: 0.065 }, b: { n: 16, cmc: 0.00092 } },
  { series: 'alkyltrimethylammonium bromides', a: { n: 10, cmc: 0.065 }, b: { n: 12, cmc: 0.016 } },
]

export const hydrophobic: Topic = {
  id: 'l0-hydrophobic',
  level: 0,
  unit: 'chemistry',
  title: 'The hydrophobic effect: oil and water part for water\'s sake',
  summary: 'Water loses freedom next to nonpolar surfaces, about 4 kT per nm², so oily parts gather together: membranes and folded proteins assemble themselves.',
  prereqs: ['l0-water', 'l0-entropy'],
  minutes: 15,
  why: `Membranes form by themselves, proteins fold by themselves, and oil drops merge, all without any glue between
the oily parts. The driving force is water: next to a nonpolar surface it loses freedom, and it gets that freedom back
when the oily surfaces hide against each other. This one effect is the main reason cells have membranes and proteins
have shapes, and Level 1 builds directly on it.`,
  confidence: 'mainstream',
  body: [
    {
      kind: 'text',
      md: `Shake oil and vinegar into a salad dressing and within minutes the oil has gathered back into a layer. Why
do oily things clump together in water?

A **nonpolar** molecule, such as a hydrocarbon chain of carbons and hydrogens, has no significant partial
charges, so it cannot hydrogen-bond. **Hydrophobic** ("water-fearing") describes such molecules, but the name misleads:
oil and water do attract each other, through van der Waals contacts. There is no
repulsion. Yet oil and water separate firmly. Something else must be going on.`,
    },
    {
      kind: 'text',
      md: `The answer is in the water. A water molecule in the bulk can point its four hydrogen-bonding arms in many
directions and still find partners. A water molecule touching a nonpolar surface has one side facing a wall that
cannot hydrogen-bond. To keep its bonds, it must orient its arms along the surface, and only some of its possible
orientations allow that. Fewer allowed arrangements means lower **entropy**.

So the cost of a nonpolar surface is paid mainly by the water next to it, as lost entropy. Shrink the exposed
surface and that water is set free.`,
    },
    {
      kind: 'text',
      md: `This gives a quick estimate. About 10 water molecules touch each square nanometre of surface (each is about
0.3 nm across). Suppose each keeps only about half of its orientations, say 3 of 6. Each then loses entropy
$k_B \\ln 2$, and the free energy cost (the cost that decides what happens on its own, energy minus $T$ times
entropy; the Free energy lesson develops it) is $T\\Delta S$:

$$\\Delta G \\approx 10 \\times k_BT \\ln 2 \\approx 7\\ k_BT \\text{ per nm}^2$$

The measured value for molecule-sized nonpolar surfaces (about 1 nm and up; a flat macroscopic
oil–water interface costs about three times more) is about **4 $k_BT$ per nm²** (about 10 kJ/mol per nm²). A crude
count of lost orientations lands within a factor of two.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Exposing nonpolar surface to water costs about **4 $k_BT$ per nm²**. Burying 1 nm² is worth a factor of
$e^4 \\approx 50$.`,
    },
    {
      kind: 'text',
      md: `Measurements confirm the entropy picture near room temperature: at 22 °C transferring a hydrocarbon into water is
opposed almost entirely by entropy, with a near-zero enthalpy (the heat), because the oriented water at the surface
makes good hydrogen bonds with itself. By body temperature an unfavourable enthalpy term has started to contribute.

Because the cost scales with exposed area, nonpolar molecules in water behave as if pushed together: any arrangement
that hides oily surface from water wins. Some sizes:

| Event | Nonpolar area | Free energy |
|---|---|---|
| One O₂ molecule dissolved | about 0.2 nm² | about 1 $k_BT$ |
| A methyl group (–CH₃) buried in a folded protein | a fraction of 1 nm² | measured about 1.8 $k_BT$ (1.1 kcal/mol), about 6-fold |
| Two proteins pressing hydrophobic patches together, 4 nm² hidden | 4 nm² | about 16 $k_BT$ |`,
    },
    {
      kind: 'text',
      md: `This is how biology's big structures assemble without any assembler.

- **Membranes.** A lipid has a water-loving head and one or two hydrocarbon tails. In water the tails hide from water
  by packing against each other, forming sheets (bilayers) with the heads facing out. The cost of an exposed lipid
  grows in step with the number of carbons in its tails, so the tendency to assemble grows exponentially with tail length.
- **Micelles.** **Detergents** are soap-like molecules with a water-loving head and a single oily tail. Above a
  threshold, the **critical micelle concentration** (CMC), they gather into small balls (micelles) with the tails
  hidden inside. For sodium alkyl sulfates, a family of detergents that differ only in tail length, it is 0.13 M with
  8 carbons, 0.0083 M with 12 (the lab detergent SDS) and 0.0021 M with
  14: about 2-fold lower per extra carbon. For these charged detergents part of each CH₂'s drive is offset by the
  oppositely charged ions (counter-ions) the micelle must bind; uncharged detergents show the full effect, about a 3-fold drop per CH₂, which is
  $\\ln 3 \\approx 1.1\\ k_BT$ per group, close to 4 $k_BT$/nm² times the 0.3 nm² a CH₂ group exposes.
- **Proteins.** A chain with oily side chains folds so that most of them end up inside, away from water. Hiding
  them is the main driving force of folding.`,
    },
    {
      kind: 'media',
      id: 'goodsell-ecoli-2021',
      caption: 'The painting of E. coli from the first look, an illustration drawn to scale. The layered band at its edge is two membranes (lipid bilayers, with the thin cell wall between them): sheets that hold together because their oily tails hide from water.',
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The hydrophobic effect is not an attraction between oily molecules. It is water maximising its own freedom
by minimising its contact with surfaces it cannot hydrogen-bond to. Order appears in the oil (a membrane, a folded
protein) because disorder increases in the water.`,
    },
    {
      kind: 'text',
      md: `At a fixed entropy cost, the free energy cost $-T\\Delta S$ would grow in proportion to temperature. Over the
biological range the hydrophobic effect does strengthen with warming. It does not grow forever: the entropy of
transferring a hydrocarbon into water shrinks as the water warms and falls to zero near 113 °C, and simulations of small
nonpolar molecules put the peak of the cost around 400 K (about 130 °C).

Run it the other way and the hydrophobic effect weakens on cooling, faster than the simple $-T\\Delta S$ picture
suggests, because hydrating nonpolar groups has a large heat capacity (its heat content changes a lot per degree):
both its enthalpy and its entropy change steeply with temperature. A protein's stability therefore peaks at some temperature and falls on either side, so
some proteins unfold when chilled well below their normal temperature, which is called **cold denaturation**.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The molecular theory of the hydrophobic effect is still debated. The entropy-of-ordered-water story fits
small molecules at room temperature well, but around large flat surfaces water can lose hydrogen bonds outright, which
adds an energy (enthalpy) cost. Use 4 $k_BT$ per nm² as a good rule of thumb, not a law.`,
    },
  ],
  worked: {
    problem: `Two proteins each carry a hydrophobic patch of 2 nm² and stick together patch to patch, hiding both from
water. Using 4 $k_BT$ per nm², estimate the free energy gained in $k_BT$ and in kJ/mol at 37 °C, and the factor by which
the bound state is favoured (counting only the hydrophobic effect).`,
    steps: [
      'Both patches leave the water, so the area hidden is $2 + 2 = 4$ nm².',
      '$\\Delta G \\approx 4\\ k_BT/\\text{nm}^2 \\times 4\\ \\text{nm}^2 = 16\\ k_BT$.',
      'In kJ/mol: $16 \\times RT = 16 \\times 2.58 \\approx 41$ kJ/mol.',
      'Boltzmann factor: $e^{16} \\approx 8.9 \\times 10^{6}$.',
    ],
    answer: `About 16 $k_BT$ (41 kJ/mol), favouring contact by roughly ten million-fold before other costs. That is
why exposed hydrophobic patches are rare on soluble proteins (those floating free in the cell's water) and common at
the faces where proteins bind each other.`,
  },
  problems: [
    {
      id: 'bury-area',
      make(rng) {
        const area = rng.pick([0.5, 1, 1.5, 2, 3, 5, 8])
        const answer = GAMMA * area * RT_KJ
        return {
          kind: 'numeric',
          prompt: `A protein folds so that ${area} nm² of nonpolar surface is hidden from water. Using
${GAMMA} $k_BT$ per nm² and $RT = ${RT_KJ.toFixed(2)}$ kJ/mol at 37 °C, how much free energy does that provide, in kJ/mol?`,
          answer,
          unit: 'kJ/mol',
          solution: `${GAMMA} × ${area} $= ${GAMMA * area}\\ k_BT$, and ${GAMMA * area} × ${RT_KJ.toFixed(2)} ≈ ${num(answer)} kJ/mol.`,
        }
      },
    },
    {
      id: 'affinity-gain',
      make(rng) {
        const area = rng.pick([0.25, 0.5, 1, 1.5, 2, 3])
        const answer = Math.exp(GAMMA * area)
        return {
          kind: 'numeric',
          prompt: `A drug chemist adds a nonpolar group that hides an extra ${area} nm² from water when the drug binds.
With ${GAMMA} $k_BT$ per nm², by about what factor does binding get tighter?`,
          answer,
          unit: '×',
          solution: `Extra free energy $= ${GAMMA} \\times ${area} = ${GAMMA * area}\\ k_BT$; factor $e^{${GAMMA * area}} \\approx$ ${num(answer)}.`,
        }
      },
    },
    {
      id: 'entropy-estimate',
      make(rng) {
        const perNm2 = rng.pick([8, 10, 12])
        const [before, after] = rng.pick([
          [6, 3],
          [6, 2],
          [4, 3],
          [6, 4],
        ])
        const answer = perNm2 * Math.log(before / after)
        return {
          kind: 'numeric',
          prompt: `Suppose ${perNm2} water molecules touch each nm² of a nonpolar surface, and each can adopt only ${after}
of its ${before} usual orientations. Using $\\Delta S = k_B \\ln(\\text{arrangements})$ per molecule, what is the free
energy cost $T|\\Delta S|$ per nm², in $k_BT$?`,
          answer,
          unit: 'kT per nm²',
          solution: `Each molecule loses $k_B \\ln(${before}/${after})$; per nm², $T|\\Delta S| = ${perNm2} \\times \\ln(${before}/${after})\\ k_BT \\approx$ ${num(answer)} $k_BT$.
The measured value is about 4.`,
        }
      },
    },
    {
      id: 'cmc-per-carbon',
      make(rng) {
        const { series, a, b } = rng.pick(CMC_PAIRS)
        const dn = b.n - a.n
        const answer = Math.log(a.cmc / b.cmc) / dn
        return {
          kind: 'numeric',
          prompt: `In the ${series}, the critical micelle concentration is ${a.cmc} M with ${a.n} tail carbons and ${b.cmc} M
with ${b.n}. If the CMC goes as $e^{-n\\varepsilon/k_BT}$, what *apparent* drive $\\varepsilon$ per added CH₂ group does this
imply, in $k_BT$?`,
          answer,
          unit: 'kT',
          solution: `$\\varepsilon/k_BT = \\ln(${a.cmc}/${b.cmc}) / ${dn} = \\ln(${(a.cmc / b.cmc).toFixed(1)}) / ${dn} \\approx$ ${num(answer)}:
each CH₂ halves the CMC. (For charged detergents this understates the true hydrophobic drive, about 1.1 $k_BT$,
because counter-ion binding offsets part of it.)`,
          hint: 'Take the ratio of the two CMCs and divide its logarithm by the number of extra carbons.',
        }
      },
    },
    {
      id: 'cmc-predict',
      make(rng) {
        const extra = rng.pick([1, 2, 3, 4, 6])
        const answer = 8.3 / 2 ** extra
        return {
          kind: 'numeric',
          prompt: `SDS, with a 12-carbon tail, has a CMC of 8.3 mM. If each extra CH₂ group halves the CMC, what is the
CMC of the same detergent with ${12 + extra} carbons, in mM?`,
          answer,
          unit: 'mM',
          solution: `8.3 / $2^{${extra}}$ = ${num(answer)} mM. Lipids with two long tails assemble at far lower
concentrations still.`,
        }
      },
    },
    {
      id: 'temperature',
      make(rng) {
        const dH = rng.pick([-2, 0, 2])
        const dS = rng.pick([-40, -60, -80])
        const T = rng.pick([280, 298, 310, 320])
        const answer = dH - (T * dS) / 1000
        return {
          kind: 'numeric',
          prompt: `Illustrative values: moving a nonpolar group from oil into water has $\\Delta H = ${dH}$ kJ/mol and
$\\Delta S = ${dS}$ J/(mol·K). Treating both as constant, what is $\\Delta G = \\Delta H - T\\Delta S$ at ${T} K, in kJ/mol?`,
          answer,
          unit: 'kJ/mol',
          solution: `$\\Delta G = ${dH} - ${T} \\times (${dS / 1000}) = ${dH} + ${fmt(-(T * dS) / 1000)} \\approx$ ${num(answer)} kJ/mol.
It is positive (unfavourable) mainly because of the entropy term, which grows with $T$.`,
          hint: 'Convert ΔS to kJ/(mol·K) first.',
        }
      },
    },
    {
      id: 'why-separate',
      make() {
        return {
          kind: 'choice',
          prompt: 'What mainly drives oil and water to separate at room temperature?',
          options: [
            'Water next to an oily surface loses orientational freedom (entropy); hiding the oil frees that water.',
            'Oil molecules repel water molecules electrostatically, pushing them away.',
            'Oil molecules attract each other far more strongly than they attract water.',
            'Oil is less dense than water, so gravity separates the two at the molecular scale.',
          ],
          correct: 0,
          solution: 'Oil and water attract each other through van der Waals contacts; nothing repels. The driving force is the entropy of water at the interface, about 4 $k_BT$ per nm² of exposed nonpolar surface.',
        }
      },
    },
    {
      id: 'cold',
      make() {
        return {
          kind: 'choice',
          prompt: 'Some proteins unfold when cooled well below their normal temperature. What explains this?',
          options: [
            'Hydrating nonpolar groups has a large heat capacity, so the hydrophobic effect weakens steeply on cooling and the protein\'s stability curve turns down at low temperature.',
            'Cold water forms ice crystals inside the protein that push it apart.',
            'Hydrogen bonds inside the protein break when it is cooled.',
            'Covalent bonds in the backbone become unstable at low temperature.',
          ],
          correct: 0,
          solution: 'Because exposing nonpolar groups to water has a large heat capacity, the hydrophobic effect weakens steeply on cooling; stability peaks at some temperature and falls on both sides, which is cold denaturation. Hydrogen bonds actually become *more* stable as temperature drops.',
        }
      },
    },
    {
      id: 'membranes',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain why lipids put into water form bilayers by themselves, with no enzyme or template.',
          modelAnswer: `Exposed hydrocarbon tails force nearby water into restricted orientations, costing roughly
4 kT per nm² of exposed surface, mostly as lost water entropy. Packing the tails against each other with the polar
heads facing the water hides almost all that surface, freeing the water. The free energy gained is many kT per lipid,
so the assembled bilayer is overwhelmingly favoured and forms spontaneously.`,
          rubric: [
            'Says exposed nonpolar tails cost free energy through ordering of nearby water (entropy)',
            'Says the bilayer hides the tails from water while heads face the water',
            'Connects the large free energy gain to spontaneous assembly',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Pace et al. (2011), "Contribution of hydrophobic interactions to protein stability", Journal of Molecular Biology 408:514-528',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3086625',
      detail: '138 hydrophobic deletion mutants in 11 proteins: burying a –CH₂– group contributes 1.1 ± 0.5 kcal/mol on average.',
    },
    {
      title: 'Privalov 1990, "Cold denaturation of proteins", Critical Reviews in Biochemistry and Molecular Biology 25:281',
      url: 'https://doi.org/10.3109/10409239009090612',
      detail: 'Cold denaturation is general, caused by the strongly temperature-dependent hydration of nonpolar groups (large heat capacity change on unfolding).',
    },
    {
      title: 'Griko, Privalov, Sturtevant & Venyaminov 1988, "Cold denaturation of staphylococcal nuclease", PNAS 85:3343',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC280205/',
      detail: 'Heat denaturation raises enthalpy and entropy; cold denaturation lowers both.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What is the energy scale associated with the hydrophobic effect?"',
      url: 'https://book.bionumbers.org/what-is-the-energy-scale-associated-with-the-hydrophobic-effect/',
      detail: '≈ 4 kT/nm² ≈ 10 kJ/mol/nm² (BNID 101826); ≈ 10 water molecules per nm², each ≈ 0.3 nm; estimate 10 kT ln 2 per nm² (3 of 6 orientations); O2 ≈ 0.2 nm², ≈ 1 kT; micelle cost linear in tail carbons, CMC exponential.',
    },
    {
      title: 'Baldwin RL (1986), "Temperature dependence of the hydrophobic interaction in protein folding", PNAS 83:8069',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC386868',
      detail: 'Entropy-driven at 22 °C, enthalpy-driven at 113 °C; transfer entropy of hydrocarbons reaches zero at 112.8 ± 2.2 °C.',
    },
    {
      title: 'Hummer G, Garde S, García AE, Paulaitis ME, Pratt LR, "Hydrophobic Effects on a Molecular Scale" (LA-UR 98-2758)',
      url: 'https://arxiv.org/pdf/physics/9807001',
      detail: 'Entropies large and negative at room temperature; hydration chemical potentials of small nonpolar solutes peak at about 400 K; dewetting near solutes larger than ≈ 0.5 nm.',
    },
    {
      title: 'Wikipedia, "Hydrophobic effect"',
      url: 'https://en.wikipedia.org/wiki/Hydrophobic_effect',
      detail: 'Entropy-driven at room temperature, favourable enthalpy in the solvation shell; principal driving force of protein folding; link to cold denaturation; origin not fully understood.',
    },
    {
      title: 'Wikipedia, "Critical micelle concentration"',
      url: 'https://en.wikipedia.org/wiki/Critical_micelle_concentration',
      detail: 'CMC at 25 °C: sodium octyl sulfate 0.13 M, SDS 0.0083 M, sodium tetradecyl sulfate 0.0021 M; decyl-, dodecyl-, hexadecyltrimethylammonium bromide 0.065, 0.016, 0.00092 M.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 11, Biological Membranes (lipid self-assembly)' },
  ],
}
