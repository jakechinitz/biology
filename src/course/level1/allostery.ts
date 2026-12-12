import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** MWC fractional occupancy for n sites, allosteric constant L = [T0]/[R0], c = K_R/K_T, x = [S]/K_R. */
function mwcOccupancy(x: number, L: number, c: number, n: number): number {
  const num = x * (1 + x) ** (n - 1) + L * c * x * (1 + c * x) ** (n - 1)
  const den = (1 + x) ** n + L * (1 + c * x) ** n
  return num / den
}

export const allostery: Topic = {
  id: 'l1-allostery',
  level: 1,
  unit: 'binding',
  title: 'Allostery: action at a distance',
  summary: 'A protein flickers between shapes; a ligand that prefers one shape shifts the balance, changing what happens at a site nanometres away. The MWC model turns this into cooperativity and control.',
  prereqs: ['l1-cooperativity', 'l1-protein-dynamics'],
  minutes: 20,
  why: `Cooperativity says that one binding event makes the next easier, but not how a site can feel a ligand bound
several nanometres away. Allostery is the answer, and it is how cells wire information into proteins: an end product
switching off the enzyme that starts its **pathway** (a chain of enzyme reactions, each making the next one's starting
material), a hormone outside the cell changing a protein's shape inside it, and
a growing class of drugs that tune a protein rather than block it.`,
  body: [
    {
      kind: 'text',
      md: `Sit on one end of a seesaw and the far end rises: the push acts at a distance because the board is one rigid
piece. Proteins do something similar, though by a subtler route, as this topic shows.

**Allostery** (Greek for "other shape" or "other site") means that binding at one site changes a protein's
behaviour at another, distant site.

It comes in two flavours. **Homotropic** effects are between identical ligands, such as one oxygen making haemoglobin
bind the next more readily: that is cooperativity seen from inside. **Heterotropic** effects are between different
molecules, such as a regulator switching an enzyme on or off. A molecule that does this is an **allosteric
effector**.`,
    },
    {
      kind: 'text',
      md: `The key is the previous unit's picture of proteins as ensembles. A protein is not one rigid shape; it visits
several, each with a Boltzmann weight. Suppose it has two shapes, a low-affinity **T** ("tense") and a high-affinity
**R** ("relaxed"), and without ligand T is $L$ times as common as R. A ligand that binds R more tightly than T adds
extra weight to R every time it binds, so adding ligand *shifts the populations* toward R.

Nothing has to push the protein into a new shape; the ligand selects a shape that was already being visited.`,
    },
    {
      kind: 'text',
      md: `**The MWC model.** In 1965 Jacques Monod, Jeffries Wyman and Jean-Pierre Changeux proposed the simplest
version for a protein of $n$ identical subunits:

1. The whole protein is either all-T or all-R; the subunits switch together (**concerted**), preserving symmetry.
2. Each site binds ligand with dissociation constant $K_R$ in the R state and $K_T$ in the T state, independently of
   the other sites.

Two numbers define it: the **allosteric constant** $L = [T]/[R]$ with no ligand, and the affinity ratio $c = K_R/K_T$
(here $c$ is a ratio, not a concentration; it is below 1 because R binds tighter).`,
    },
    {
      kind: 'text',
      md: `Counting states as before, with $x = [S]/K_R$ ($[S]$ is the ligand concentration), the R state with all its ways of binding has total weight
$(1+x)^n$ and the T state has $L(1+cx)^n$. So

$$P_R = \\frac{(1+x)^n}{(1+x)^n + L(1+cx)^n}, \\qquad \\theta = \\frac{x(1+x)^{n-1} + Lcx(1+cx)^{n-1}}{(1+x)^n + L(1+cx)^n}.$$

The intuition is a ratio: with $i$ ligands bound, T is favoured over R by $L\\,c^{\\,i}$. Each ligand multiplies the
T:R balance by $c$. Early ligands bind a mostly-T protein weakly; once enough have bound, the whole protein tips to
R and the remaining sites become high-affinity. That is cooperativity, produced without any two sites touching.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**A ligand that prefers one shape shifts the shape population, and the shape sets every site's affinity.**
In MWC, $i$ bound ligands change the T:R ratio from $L$ to $L\\,c^{\\,i}$. An effector that binds only T makes $L$
effectively larger (inhibition); one that binds only R makes it smaller (activation).`,
    },
    {
      kind: 'text',
      md: `**Haemoglobin** fits MWC well and was its first major test. Max Perutz solved haemoglobin's structure by X-ray
crystallography in 1959 (Nobel Prize 1962), and the low-affinity T and high-affinity R forms became real structures rather than symbols.
Heterotropic effectors work as the model predicts. **2,3-bisphosphoglycerate** (BPG), a small molecule made in red blood cells, binds
the T state and lowers oxygen affinity; people acclimatised to high altitude make more of it, which helps unload
oxygen in tissues.

Acid (a lower pH) has a similar effect (the **Bohr effect**), so working muscle, which makes acid and carbon dioxide
(CO₂), gets more oxygen.`,
    },
    {
      kind: 'text',
      md: `**The KNF alternative.** In 1966 Daniel Koshland, George Némethy and David Filmer proposed a **sequential**
model: each subunit changes shape only when it binds, and the changed subunit alters its neighbours' affinity. Mixed
states, some subunits T and some R, are allowed.

| | MWC (concerted) | KNF (sequential) |
|---|---|---|
| Shape change | whole protein switches at once | subunit by subunit, on binding |
| Mixed T/R states | not allowed | central to the model |
| Ligand's role | selects a pre-existing shape | induces a new shape |
| Negative cooperativity | impossible | possible |

Both are limits of the same physics. MWC describes haemoglobin better; KNF is needed for proteins whose first ligand
makes the next bind *less* tightly, which MWC cannot produce.`,
    },
    {
      kind: 'text',
      md: `**ATCase: an enzyme that reads the cell's accounts.** Aspartate transcarbamoylase catalyses the first step in
making **pyrimidines**, the single-ring bases (C, T and U) of nucleotides; the double-ring A and G are the
**purines**. It is a 300 kDa complex of six catalytic chains, which do the chemistry, and six regulatory chains, which
only sense. CTP, the end product of its own pathway, binds the regulatory chains and slows it; ATP, an end product of
the parallel purine pathway, speeds it up. CTP and UTP together inhibit it by up to 95%.

Between its T and R states the
two catalytic **trimers** (groups of three chains) move about 12 Å apart. The logic is bookkeeping: make pyrimidines when they run short and
when purines are plentiful, so DNA and RNA get the two kinds in balance.`,
    },
    {
      kind: 'text',
      md: `**Receptors and allosteric drugs.** A receptor in the **plasma membrane** (the cell's outer membrane) is an
allosteric machine: a hormone
binding outside shifts the receptor's shape population so that a site inside the cell becomes active. Drugs can bind
at other sites and nudge that equilibrium. **Positive allosteric modulators** raise the effect of the natural
signal; **negative** ones lower it. Examples in use:

| Drug | Target | Effect |
|---|---|---|
| Benzodiazepines such as diazepam (Valium), anti-anxiety drugs | GABA-A receptor, a channel on nerve cells that opens for GABA, the brain's main calming signal molecule | strengthen the response to GABA |
| Cinacalcet, for overactive parathyroid glands | calcium-sensing receptor, which tells those glands how much calcium is in the blood | makes it more sensitive to calcium |
| Maraviroc, an HIV drug | CCR5, a receptor on white blood cells that HIV uses as a second door into the cell | blocks HIV entry |
| Asciminib (approved in the US in 2021), for a blood cancer | BCR-ABL1, a **kinase** (an enzyme that bolts phosphate groups onto other proteins) stuck in the "on" state; the drug binds its myristoyl pocket, a slot that normally holds a fatty tail and acts as an off switch | inhibits the leukaemia-driving kinase away from its active site |

Allosteric drugs can be very specific, acting on only a narrow set of receptor types, because they need not
resemble the natural ligand that related receptors all share. And a modulator that only scales a natural signal has a built-in ceiling, which can make overdose less
dangerous than with a drug that switches the receptor fully on.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Allostery does not require several subunits or a dramatic change of shape. A single-chain protein can be
allosteric if a ligand at one site shifts the balance among its conformations, and the shift can be a change in
flexibility rather than a visible movement. Multi-subunit switching is the cleanest example, not the definition.`,
    },
    {
      kind: 'text',
      md: `The next topic puts allostery to work in pathways, where feedback onto the first enzyme keeps supply matched to
demand. Level 4 meets receptors again as the entry point of signalling.`,
    },
  ],
  worked: {
    problem: `Take an MWC tetramer ($n = 4$) with illustrative parameters $L = 1000$ and $c = 0.01$. Without ligand, what
fraction of molecules is in the R state? How many ligands must bind before R is favoured, and how steep is the
resulting binding curve?`,
    steps: [
      'No ligand: $P_R = 1/(1 + L) = 1/1001 \\approx 0.1\\%$. The protein is almost all T.',
      'With $i$ ligands bound, T:R $= L c^{\\,i}$: 1000, 10, 0.1, 0.001, $10^{-5}$ for $i = 0$ to 4.',
      'So after one ligand T still wins 10 to 1; after two, R wins 10 to 1. The switch happens between the first and second ligand ($i = \\ln L/\\ln(1/c) = 1.5$).',
      'Evaluating $\\theta$ numerically: 10% occupancy at $x \\approx 2.4$, 90% at $x \\approx 13.4$, a 5.5-fold span.',
      'A 5.5-fold span corresponds to a Hill coefficient of $\\ln 81/\\ln 5.5 \\approx 2.6$.',
    ],
    answer: `About 0.1% R without ligand; R takes over after the second ligand; and the curve behaves like a Hill curve
with $n \\approx 2.6$, close to haemoglobin's 2.8. Two parameters and a concerted switch reproduce a strongly
cooperative protein.`,
  },
  problems: [
    {
      id: 'unliganded-r',
      make(rng) {
        const L = rng.pick([3, 10, 100, 1000, 10000])
        const pR = 100 / (1 + L)
        return {
          kind: 'numeric',
          prompt: `An allosteric protein has allosteric constant $L = [T]/[R] = ${fmt(L)}$ with no ligand bound. What percentage of
molecules is in the R state?`,
          answer: pR,
          unit: '%',
          solution: `$P_R = 1/(1 + L) = 1/(1 + ${fmt(L)}) \\approx$ ${num(pR)}%.`,
        }
      },
    },
    {
      id: 'after-i-ligands',
      make(rng) {
        const L = rng.pick([100, 1000, 10000])
        const c = rng.pick([0.1, 0.03, 0.01])
        const i = rng.pick([1, 2, 3])
        const ratio = L * c ** i
        const pR = 100 / (1 + ratio)
        return {
          kind: 'numeric',
          prompt: `In an MWC protein with $L = ${fmt(L)}$ and $c = K_R/K_T = ${c}$, consider molecules with ${i} ligand${i > 1 ? 's' : ''}
bound. What percentage of them is in the R state?`,
          answer: pR,
          unit: '%',
          solution: `T:R $= L c^{\\,i} = ${fmt(L)} \\times ${c}^{${i}} = ${fmt(ratio)}$. $P_R = 1/(1 + ${fmt(ratio)}) \\approx$ ${num(pR)}%.`,
          hint: 'Each bound ligand multiplies the T:R ratio by $c$.',
        }
      },
    },
    {
      id: 'ligands-to-tip',
      make(rng) {
        const L = rng.pick([100, 1000, 1e4, 1e5])
        const c = rng.pick([0.1, 0.05, 0.01])
        const i = Math.log(L) / Math.log(1 / c)
        return {
          kind: 'numeric',
          prompt: `An MWC protein has $L = ${fmt(L)}$ and $c = ${c}$. After how many bound ligands are T and R equally likely
($L c^{\\,i} = 1$)? Give $i$ as a decimal.`,
          answer: i,
          unit: 'ligands',
          solution: `$i = \\ln L/\\ln(1/c) = \\ln ${fmt(L)}/\\ln ${fmt(1 / c)} = ${fmt(Math.log(L))}/${fmt(Math.log(1 / c))} \\approx$ ${num(i)}.`,
        }
      },
    },
    {
      id: 'mwc-dimer',
      make(rng) {
        const L = rng.pick([10, 100, 1000])
        const c = rng.pick([0.01, 0.1])
        const x = rng.pick([0.5, 1, 3, 10])
        const theta = mwcOccupancy(x, L, c, 2)
        const den = (1 + x) ** 2 + L * (1 + c * x) ** 2
        const top = x * (1 + x) + L * c * x * (1 + c * x)
        return {
          kind: 'numeric',
          prompt: `An MWC dimer ($n = 2$) has $L = ${L}$ and $c = ${c}$. At $x = [S]/K_R = ${x}$, what fraction of its sites is
filled? Use $\\theta = [x(1+x) + Lcx(1+cx)]/[(1+x)^2 + L(1+cx)^2]$.`,
          answer: theta,
          solution: `Numerator: $${x} \\times ${fmt(1 + x)} + ${L} \\times ${c} \\times ${x} \\times ${fmt(1 + c * x)} = ${fmt(top)}$.
Denominator: $${fmt((1 + x) ** 2)} + ${L} \\times ${fmt((1 + c * x) ** 2)} = ${fmt(den)}$. $\\theta \\approx$ ${num(theta)}.`,
        }
      },
    },
    {
      id: 'effector-shift',
      make(rng) {
        const n = rng.pick([2, 4])
        const ratio = rng.pick([0.5, 1, 2, 4])
        const fold = (1 + ratio) ** n
        return {
          kind: 'numeric',
          prompt: `An inhibitor (a molecule that lowers activity) binds only the T state of an MWC protein with ${n} regulatory sites, each with dissociation
constant $K_I$. At an inhibitor concentration of ${ratio} $K_I$, by what factor is the effective allosteric constant
$L$ raised? (Each T-only site multiplies the T weight by $1 + [I]/K_I$.)`,
          answer: fold,
          unit: '×',
          solution: `$L_{eff}/L = (1 + [I]/K_I)^{n} = (1 + ${ratio})^{${n}} = ${fmt(fold)}$. The protein is pushed toward T, so
more substrate is needed to switch it on.`,
        }
      },
    },
    {
      id: 'mwc-vs-knf',
      make() {
        return {
          kind: 'choice',
          prompt: 'An enzyme shows negative cooperativity: its first ligand makes the second bind more weakly. Which model can explain this?',
          options: [
            'The sequential (KNF) model, where a subunit that binds changes shape and can lower its neighbours\' affinity.',
            'The concerted (MWC) model, by choosing $c$ greater than 1 so that T binds tighter than R.',
            'Either model, since both reduce to the Hill equation with $n < 1$.',
            'Neither model; negative cooperativity requires the ligand to bind covalently.',
          ],
          correct: 0,
          solution: `In MWC every ligand shifts the population toward the state it prefers, which always raises the affinity of
the remaining sites, so it gives only positive cooperativity (whichever state binds tighter). KNF lets a bound subunit
change its neighbours in either direction.`,
        }
      },
    },
    {
      id: 'atcase-logic',
      make() {
        return {
          kind: 'choice',
          prompt: 'ATCase, the first enzyme of pyrimidine synthesis, is inhibited by CTP and activated by ATP. What does this achieve?',
          options: [
            'It makes pyrimidines when they are scarce and purines are plentiful, keeping the two kinds of nucleotide in balance.',
            'It makes pyrimidines whenever the cell has energy to spare, since ATP is the energy currency.',
            'CTP and ATP compete for the active site, so the enzyme simply follows whichever is more abundant.',
            'It ensures the enzyme works only during cell division, when CTP falls to zero.',
          ],
          correct: 0,
          solution: `CTP is the end product of ATCase's own pathway (feedback inhibition); ATP is an end product of the parallel
purine pathway. Both bind the regulatory chains, not the active site, and shift the T/R balance.`,
        }
      },
    },
    {
      id: 'allosteric-drug',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain how a drug can change a receptor\'s activity without binding where the natural signal binds, and give one possible advantage.',
          modelAnswer: `The receptor constantly switches between shapes, and the shapes differ in how well they bind the natural
signal and in how active they are. A drug that binds a different site but prefers one shape shifts that balance, raising
or lowering the response to the signal. Such drugs can be more selective, since they need not mimic the natural ligand that
related receptors share, and because they scale the natural signal, their effect has a ceiling.`,
          rubric: [
            'Describes the receptor as an ensemble of shapes, or the drug as shifting a conformational equilibrium',
            'Says the drug binds a site distinct from the natural ligand\'s',
            'Gives an advantage such as selectivity or a ceiling on the effect',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Monod-Wyman-Changeux model',
      url: 'https://en.wikipedia.org/wiki/Monod%E2%80%93Wyman%E2%80%93Changeux_model',
      detail: 'Monod, Wyman & Changeux, J. Mol. Biol. 12:88 (1965); symmetric oligomer, all subunits in T or R; L = ratio of T to R without ligand; c = affinity ratio; haemoglobin as the best application (Edelstein 1971); cannot explain negative cooperativity; KNF sequential model, Biochemistry 5:365 (1966).',
    },
    {
      title: 'Wikipedia: Hemoglobin',
      url: 'https://en.wikipedia.org/wiki/Hemoglobin',
      detail: 'T (tense) and R (relaxed) states; low pH, CO₂ and 2,3-BPG favour T; Perutz determined the structure in 1959, Nobel Prize 1962 with Kendrew.',
    },
    {
      title: 'Wikipedia: Oxygen-haemoglobin dissociation curve',
      url: 'https://en.wikipedia.org/wiki/Oxygen%E2%80%93hemoglobin_dissociation_curve',
      detail: 'Bohr effect: lower pH lowers oxygen binding; 2,3-BPG is a heteroallosteric effector lowering affinity.',
    },
    {
      title: 'Wikipedia: Aspartate carbamoyltransferase',
      url: 'https://en.wikipedia.org/wiki/Aspartate_carbamoyltransferase',
      detail: 'First step of pyrimidine synthesis; 12 subunits, C6R6, ≈ 300 kDa; CTP decreases and ATP increases activity; CTP with UTP inhibits up to 95%; catalytic trimers move 12 Å apart between T and R.',
    },
    {
      title: 'Wikipedia: Allosteric modulator',
      url: 'https://en.wikipedia.org/wiki/Allosteric_modulator',
      detail: 'PAMs raise, NAMs lower agonist affinity or efficacy; benzodiazepines at GABA-A receptors, cinacalcet at the calcium-sensing receptor, maraviroc at CCR5; selectivity and lower overdose risk.',
    },
    {
      title: 'Wikipedia: Asciminib',
      url: 'https://en.wikipedia.org/wiki/Asciminib',
      detail: 'Binds the ABL myristoyl pocket (allosteric "STAMP" inhibitor) of BCR-ABL1; US approval October 2021 for Ph+ chronic myeloid leukaemia.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 7, Two-state systems (MWC model of haemoglobin)' },
    { title: 'Berg, Tymoczko, Gatto & Stryer, Biochemistry', detail: 'Ch. 7, Hemoglobin: portrait of a protein in action; Ch. 10, Regulatory strategies (ATCase)' },
  ],
}
