import { fmt, num } from '../answers'
import { ELEMENTARY_CHARGE, thermalVoltage_mV } from '../constants'
import type { Topic } from '../types'

/** (kT/e) ln 10 at 37 °C, mV (about 61.5). */
const DECADE = thermalVoltage_mV() * Math.LN10
/** Typical mammalian concentrations, mM (Byrne et al., Neuroscience Online, as in the Nernst topic). */
const K_IN = 130
const K_OUT = 4.5
const NA_IN = 15
const NA_OUT = 140
/** Specific membrane capacitance, 1 µF/cm² = 0.01 pF/µm² (BNID 110759). */
const C_PER_UM2 = 0.01e-12 // F per µm²

/** Goldman voltage with K⁺ and Na⁺ only, b = P_Na/P_K, in mV. */
function goldman(b: number, kOut = K_OUT): number {
  return DECADE * Math.log10((kOut + b * NA_OUT) / (K_IN + b * NA_IN))
}

/** Two cells with equal membrane conductance and resting potentials E1, E2, coupled by a gap junction with
 * conductance ratio r = g_j/g_m. Returns [V1, V2]. */
function coupled(e1: number, e2: number, r: number): [number, number] {
  const mean = (e1 + e2) / 2
  const diff = (e1 - e2) / (1 + 2 * r)
  return [mean + diff / 2, mean - diff / 2]
}

export const bioelectric: Topic = {
  id: 'l6-bioelectric',
  level: 6,
  unit: 'bioelectric',
  title: 'Bioelectric signals beyond nerves',
  summary:
    'Every cell has a resting voltage, and in non-neural cells it tracks state: dividing cells sit depolarised, specialised ones hyperpolarised. Gap junctions couple these voltages across tissues, and changing them with ion channels changes anatomy: extra eyes in frogs, malformed faces, longer fins.',
  prereqs: ['l0-electrochemical', 'l6-cell-communication'],
  confidence: 'mainstream',
  minutes: 26,
  why: `Neurons are famous for using voltage, but every cell in the body keeps a voltage across its membrane, and most of
them are not neurons. In the last few decades experiments have shown that these slow, quiet voltages help decide what
cells do and what tissues build. This topic sorts out what is solidly established, what the striking experiments show, and
where Michael Levin's larger interpretation goes beyond them; the next topics build on it.`,
  body: [
    {
      kind: 'media',
      id: 'frog-electric-face-tufts',
      caption:
        'Real time-lapse microscopy of a frog embryo stained with a dye whose brightness reports membrane voltage: bright cells are more negative inside (hyperpolarised). Watch bright and dark patches form a pattern on the surface that lines up with where the eyes, mouth and other parts of the face will form.',
    },
    {
      kind: 'text',
      md: `**The electric face.** The clip shows an embryo (an animal in its earliest stage of growth from a fertilised egg)
of *Xenopus laevis*, the African clawed frog. Biologists use it because its eggs are large and develop outside the mother,
in a dish. Dany Adams filmed it at Tufts University in 2009 with a voltage-reporting dye; Laura Vandenberg, Ryan Morrie
and Adams published the analysis in 2011.

On the embryo's outer cell layer, the one that will become skin and nervous system, patches of cells became more negative
(*hyperpolarised*) or less negative (*depolarised*) than their neighbours, in a pattern that matched the shape changes
and gene-expression domains of the face that was about to form. When the team blocked a proton pump (the V-ATPase), the
voltage pattern changed, the face-patterning genes were expressed abnormally, and the face developed abnormally.`,
    },
    {
      kind: 'text',
      md: `**Every cell has a voltage, not only neurons.** The Nernst and Goldman topics showed where a resting voltage comes
from: which ions a membrane lets through, and how unequal their concentrations are. Measured values range widely:

| Cell type | Resting potential |
|---|---|
| Skeletal muscle | −95 mV |
| Astroglia (support cells of the brain) | −80 to −90 mV |
| Neurons | −60 to −70 mV |
| Smooth muscle | −60 mV |
| Mesenchymal stem cells (bone-marrow cells that can become bone or fat), before they specialise | about −40 mV |
| Red blood cells | −8 mV |
| Cartilage cells (chondrocytes) | −8 mV |

In a neuron the voltage is used for spikes lasting milliseconds. In most other cells it changes slowly, over hours and
days, and those slow changes track what the cell is doing.`,
    },
    {
      kind: 'text',
      md: `**Voltage tracks state.** A pattern noticed since the 1970s: cells that are dividing tend to be **depolarised**
(closer to zero), and mature, non-dividing cells tend to be **hyperpolarised** (more negative). Many cancer cells are
depolarised.

- Breast cancer cells (the MCF-7 line) held at the stage before they copy their DNA sit near −9 mV and become more negative,
  about −30 mV, as they start copying their DNA; normal breast cells grown in the lab sit at about −40 to −58 mV.
- Clarence Cone, in the 1970s, shifted the voltage of cultured hamster cells by changing the ions around them: at −45 mV
  their division began to stall and at −75 mV it stopped; bringing them back to −10 mV let them divide again. In related
  work, depolarising mature chick spinal-cord neurons, which normally never divide, made them divide.
- Sundelacruz, Levin and Kaplan (2008) followed human mesenchymal stem cells as they turned into bone or fat cells: the
  cells hyperpolarised as they specialised. Holding them depolarised, with 80 mM potassium outside (bringing them to about
  −7 mV) or the pump-blocker ouabain (about −15 mV), prevented them from specialising (*differentiating*), and
  hyperpolarising drugs raised the markers of bone cells.

So voltage is not only a readout of state. Clamp it, and cell behaviour follows.`,
    },
    {
      kind: 'check',
      prompt: `A patch of voltage appears before a feature of the face develops. Can the timing alone tell you that
voltage helps specify the feature?`,
      explanation: `An earlier signal could cause both the voltage patch and the later feature. The map gives you a
prediction. Evidence for a causal role has to go further and show what changes when the voltage changes.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Changing the voltage is cheap.** A membrane stores about 1 µF/cm², or 0.01 pF per µm². Moving it by 30 mV
takes $Q = C\\,\\Delta V = 0.01 \\times 10^{-12} \\times 0.03 = 3 \\times 10^{-16}$ C per µm², about **1,900 ions per µm²**,
a tiny fraction of the ions in the cell. What sets the voltage is which channels and pumps are present and open; the
concentrations barely change.`,
    },
    {
      kind: 'text',
      md: `**What makes a cell depolarised.** Use the Goldman equation with the usual concentrations (K⁺ 130 mM inside,
4.5 outside; Na⁺ 15 inside, 140 outside) and vary only the ratio of sodium to potassium permeability:

| $P_{Na}/P_K$ | Resting voltage |
|---|---|
| 0.01 | −83 mV |
| 0.03 | −72 mV |
| 0.1 | −52 mV |
| 0.3 | −28 mV |
| 1 | 0 mV |

A cell that closes some potassium channels or opens some sodium channels slides from the neuron range toward the
dividing-cell range. Raising outside potassium does the same thing by a different route: at 80 mM outside, the
potassium Nernst potential is $61.5 \\log_{10}(80/130) \\approx -13$ mV, close to the −7 to −9 mV measured in the stem-cell
experiment.`,
    },
    {
      kind: 'sim',
      sim: 'membrane-voltage',
      caption:
        'Raise the Na⁺ permeability to see a cell depolarise toward the "dividing" range; then restore it and raise outside K⁺ to 80 mM, as in the stem-cell experiment.',
    },
    {
      kind: 'text',
      md: `**Gap junctions couple voltages across a tissue.** Gap junctions (the adhesion and communication topics) are
channels that join the insides of neighbouring cells, so current flows straight from one to the next. Coupled cells pull
each other's voltages together.

Take two cells, each with its own channels pulling it toward its own resting voltage, $E_1$ and $E_2$, through a membrane
conductance $g_m$ (conductance is the inverse of resistance; current $= g \\times$ voltage difference). Join them by a
junction of conductance $g_j$ and let $r = g_j/g_m$. At steady state no net current flows out of either cell:

$$g_m(V_1 - E_1) + g_j(V_1 - V_2) = 0, \\qquad g_m(V_2 - E_2) + g_j(V_2 - V_1) = 0.$$

Adding the two gives $V_1 + V_2 = E_1 + E_2$: the average is unchanged. Subtracting gives

$$V_1 - V_2 = \\frac{E_1 - E_2}{1 + 2r}.$$

With $E_1 = -70$ mV, $E_2 = -10$ mV and a junction as conductive as each membrane ($r = 1$), the 60 mV difference shrinks
to 20 mV: $V_1 = -50$, $V_2 = -30$. In a sheet of many cells the same arithmetic smooths voltages over a distance set
by the coupling, and **closing gap junctions lets each region drift back to its own value**. Gap junctions are opened
and closed by the cell (they are *gated*), so the electrical map of a tissue can change without any change in gene
expression.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Non-neural cells have resting voltages set by their ion channels and pumps; those voltages track and influence
whether cells divide or specialise; and gap junctions pool them into tissue-scale patterns. All three statements are
well established.`,
    },
    {
      kind: 'text',
      md: `**Changing voltage changes anatomy.** The experiments that made the field.

- **Extra eyes.** In the frog embryo, a cluster of cells in the region that will make the eyes is about 10 mV more
  negative than its neighbours; depolarising that region gives malformed eyes (Pai, Levin and colleagues 2012). Changing
  the voltage of cells elsewhere, by making them express foreign ion channels, gave patches of eye tissue in about 20% of
  embryos and complete, well-formed extra eyes in 7.5%, some on the gut or in the tail, far outside the region that
  normally can make eyes. Blocking voltage-gated calcium channels reduced the effect.
- **Faces, in people.** *KCNJ2* encodes a potassium channel (Kir2.1) best known for setting the resting voltage of
  muscle. Mutations in it cause **Andersen-Tawil syndrome**, in about one person in a million: episodes of paralysis and
  heart-rhythm problems, but also a small lower jaw, low-set ears, widely spaced eyes, and fused or curved fingers.
- **Faces, in frogs.** Adams, Levin and colleagues (2016) injected the patients' channel variants into frog embryos and
  got the same kinds of facial defects. Other channels that shifted the voltage did the same, while an electrically
  neutral transporter and an inactive channel did not: what mattered was the voltage, not the particular ion or protein.
  Using light-controlled channels, they found that only the outer layer, and only an early window of time, mattered.
- **Fins, from other labs.** The zebrafish mutant *another longfin* has enlarged fins and barbels (the whisker-like feelers by the mouth). Perathoner, Harris and
  colleagues (2014) traced it to a potassium channel, Kcnk5b, made more conductive by the mutation, which hyperpolarises
  cells; the channel must conduct K⁺ to have the effect. The classic mutant *longfin* switches on a different potassium
  channel, Kcnh2a, in the fin (Stewart, Stankunas and colleagues 2021).

Ion channels shaping development is now recognised well beyond these cases: in fish, frogs, mammals and flies, and in human
diseases of channels (*channelopathies*) that come with structural defects (Bates 2015 review).`,
    },
    {
      kind: 'text',
      md: `**From voltage to genes.** A voltage has to be turned into chemistry to change which genes are on. The best
supported route is calcium: depolarisation opens voltage-gated calcium channels, and calcium switches on enzymes that
control transcription factors, the proteins that switch genes on and off. In the frog eye experiments, blocking calcium channels blunted the effect. In zebrafish fins,
the longfin channel works through calcineurin, a calcium-activated enzyme, and Kcnk5b drives the growth signal Sonic
hedgehog through calcium released inside the cell.`,
    },
    {
      kind: 'text',
      md: `**Levin's broader interpretation.** Michael Levin, at Tufts, argues for much more than "voltage is one more
signal". In his view:

- tissues carry a **bioelectric pattern** that acts as an instructive pre-pattern, encoding large-scale features such as
  "an eye goes here" or "this end is a head";
- networks of cells coupled by gap junctions **process information** somewhat as neural networks do, and store target
  shapes as stable voltage states ("pattern memories");
- there is a **bioelectric code** that could be learned, so that organs could be specified by editing voltages rather
  than genes, and cancers perhaps reprogrammed through the same circuits.

What supports it: experiments in which a brief voltage change produces a whole, well-formed structure (an eye, a head),
not just damage, which is the signature of an instructive signal triggering a self-completing programme. The next topic's
planarian results go further.

What is not established: whether there is a general code with rules, rather than a set of specific cases; how much
pattern information voltage carries compared with chemical gradients and mechanics; and how voltage maps onto gene
networks in detail. Voltage dyes are semi-quantitative (one stem-cell study converted fluorescence to voltage by assuming
1% per mV). Much of the frog and planarian work comes from Levin's lab and close collaborators. And other groups read
similar results more conventionally: Stewart and colleagues concluded that their fin channel controls **how long** the fin
keeps growing, through calcineurin, rather than altering positional information (a cell's sense of where it is in the body).`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Keep two claims apart. "Changing membrane voltage with ion channels changes how tissues form" is backed by many
experiments in several species and labs, and by human genetics. "Voltage patterns are a code that stores the body's
target shape" is an interpretation: plausible, productive and actively tested, but not settled. The collective
intelligence topic weighs it directly.`,
    },
  ],
  worked: {
    problem: `Human mesenchymal stem cells rest at about −40 mV. An experiment raises the potassium outside them from
4.5 mM to 80 mM (inside 130 mM). (a) What is the new potassium Nernst potential at 37 °C? (b) The cells were measured at
about −8 mV. How many monovalent ions per µm² must cross to move the membrane from −40 to −8 mV, taking 1 µF/cm²?`,
    steps: [
      '(a) $E_K = 61.5 \\log_{10}(80/130) = 61.5 \\times (-0.211) \\approx -13$ mV, against $61.5 \\log_{10}(4.5/130) \\approx -90$ mV before. A membrane dominated by K⁺ follows $E_K$ up toward zero.',
      'The measured −8 mV lies a little above −13 mV, as expected when a small Na⁺ leak also pulls the voltage toward $E_{Na}$ (Goldman).',
      '(b) $\\Delta V = 32$ mV. $Q = C\\Delta V = 0.01 \\times 10^{-12}\\ \\text{F/µm}^2 \\times 0.032\\ \\text{V} = 3.2 \\times 10^{-16}$ C per µm².',
      'Divide by the charge of one ion, $1.6 \\times 10^{-19}$ C: about $2{,}000$ ions per µm².',
    ],
    answer: `$E_K$ rises to about −13 mV, and the cells settle near −8 mV after only about 2,000 ions per µm² cross. Holding
them there for days stopped them turning into bone or fat: a small, cheap electrical change with a large effect on fate.`,
  },
  problems: [
    {
      id: 'goldman-state',
      make(rng) {
        const b = rng.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5])
        const v = goldman(b)
        return {
          kind: 'numeric',
          prompt: `A non-neural cell has K⁺ at ${K_IN} mM inside and ${K_OUT} mM outside, Na⁺ at ${NA_IN} mM inside and ${NA_OUT} mM outside,
and a sodium-to-potassium permeability ratio $P_{Na}/P_K = ${b}$. Using the Goldman equation at 37 °C (${fmt(DECADE)} mV per tenfold
ratio), what is its resting voltage, in mV?`,
          answer: v,
          unit: 'mV',
          solution: `$V = ${fmt(DECADE)}\\log_{10}\\dfrac{${K_OUT} + ${b} \\times ${NA_OUT}}{${K_IN} + ${b} \\times ${NA_IN}} = ${fmt(DECADE)}\\log_{10}\\dfrac{${fmt(K_OUT + b * NA_OUT)}}{${fmt(K_IN + b * NA_IN)}} \\approx$ ${num(v)} mV. For comparison, neurons rest at −60 to −70 mV and the dividing cancer cells in the text at about −9 to −30 mV.`,
        }
      },
    },
    {
      id: 'high-potassium',
      make(rng) {
        const kOut = rng.pick([10, 20, 40, 80])
        const e = DECADE * Math.log10(kOut / K_IN)
        return {
          kind: 'numeric',
          prompt: `To depolarise cells in culture, the K⁺ outside them is raised to ${kOut} mM; inside is ${K_IN} mM. What is the new potassium
Nernst potential at 37 °C, in mV? (${fmt(DECADE)} mV per tenfold ratio.)`,
          answer: e,
          unit: 'mV',
          solution: `$E_K = ${fmt(DECADE)}\\log_{10}(${kOut}/${K_IN}) \\approx$ ${num(e)} mV, compared with ${num(DECADE * Math.log10(K_OUT / K_IN))} mV at ${K_OUT} mM. A membrane mainly permeable to K⁺ follows it toward zero.`,
        }
      },
    },
    {
      id: 'coupled-pair',
      make(rng) {
        const e1 = rng.pick([-90, -80, -70, -60])
        const e2 = rng.pick([-30, -20, -10])
        const r = rng.pick([0.5, 1, 2, 5])
        const [v1] = coupled(e1, e2, r)
        return {
          kind: 'numeric',
          prompt: `Two cells with equal membrane conductance would rest at $E_1 = ${e1}$ mV and $E_2 = ${e2}$ mV on their own. A gap
junction joins them with conductance $r = ${r}$ times the membrane conductance. Using $V_1 + V_2 = E_1 + E_2$ and
$V_1 - V_2 = (E_1 - E_2)/(1 + 2r)$, what is $V_1$, in mV?`,
          answer: v1,
          unit: 'mV',
          solution: `Average $= (${e1} + (${e2}))/2 = ${fmt((e1 + e2) / 2)}$ mV. Difference $V_1 - V_2 = (${e1} - (${e2}))/(1 + ${2 * r}) = ${fmt((e1 - e2) / (1 + 2 * r))}$ mV.
$V_1 = \\text{average} + \\text{difference}/2 = ${fmt((e1 + e2) / 2)} + (${fmt((e1 - e2) / (1 + 2 * r))})/2 \\approx$ ${num(v1)} mV.`,
          hint: 'The average stays put; only the difference shrinks.',
        }
      },
    },
    {
      id: 'coupling-needed',
      make(rng) {
        const keep = rng.pick([0.5, 0.2, 0.1, 0.05])
        const r = (1 / keep - 1) / 2
        return {
          kind: 'numeric',
          prompt: `Two coupled cells keep a voltage difference of $(E_1 - E_2)/(1 + 2r)$, where $r$ is the junction conductance divided by
each membrane's conductance. How large must $r$ be for the difference to fall to ${keep * 100}% of its uncoupled value?`,
          answer: r,
          solution: `$1/(1 + 2r) = ${keep}$, so $1 + 2r = ${fmt(1 / keep)}$ and $r = ${fmt(r)}$.`,
        }
      },
    },
    {
      id: 'charge-cost',
      make(rng) {
        const dv = rng.pick([10, 20, 30, 50, 60])
        const ions = (C_PER_UM2 * dv * 1e-3) / ELEMENTARY_CHARGE
        return {
          kind: 'numeric',
          prompt: `A membrane has a capacitance of 1 µF/cm² (0.01 pF per µm²). How many monovalent ions per µm² must cross to change its
voltage by ${dv} mV?`,
          answer: ions,
          unit: 'ions/µm²',
          solution: `$Q = C\\Delta V = 10^{-14}\\ \\text{F/µm}^2 \\times ${fmt(dv / 1000)}\\ \\text{V} = ${fmt(C_PER_UM2 * dv * 1e-3)}$ C/µm². Divided by $1.6 \\times 10^{-19}$ C per ion: ${num(ions)} ions per µm².`,
        }
      },
    },
    {
      id: 'eye-counts',
      make(rng) {
        const n = rng.pick([80, 120, 200, 400])
        const tissue = n * 0.2
        const complete = n * 0.075
        const askComplete = rng.next() < 0.5
        return {
          kind: 'numeric',
          prompt: `In the frog experiments, changing the voltage of cells outside the eye region gave ectopic eye tissue in about 20% of
embryos and complete, well-formed extra eyes in about 7.5%. Out of ${n} injected embryos, how many would you expect to show
${askComplete ? 'complete extra eyes' : 'any ectopic eye tissue'}?`,
          answer: askComplete ? complete : tissue,
          unit: 'embryos',
          solution: `${n} × ${askComplete ? '0.075' : '0.20'} = ${num(askComplete ? complete : tissue)}. A minority, but complete eyes from a voltage change at all, in the gut or tail, is what makes the result striking.`,
        }
      },
    },
    {
      id: 'established-or-interpretation',
      make(rng) {
        const interpretation = 'Tissues store their target anatomy as a bioelectric code that could be rewritten to build any organ on demand.'
        const established = rng.shuffle([
          'Mutations in the potassium channel gene KCNJ2 cause Andersen-Tawil syndrome, which includes facial and finger abnormalities.',
          'Changing the voltage of frog embryo cells with foreign ion channels can induce extra eyes.',
          'Mature, non-dividing cells tend to be more hyperpolarised than dividing cells.',
          'Gap junctions let current flow directly between neighbouring cells, pulling their voltages together.',
        ]).slice(0, 3)
        return {
          kind: 'choice',
          prompt: 'Which statement is an interpretation that goes beyond what experiments have established?',
          options: [interpretation, ...established],
          correct: 0,
          solution: 'The other three are measured facts or replicated experimental results. A general, rewritable "bioelectric code" for anatomy is Levin\'s hypothesis: supported by some striking cases, but not established as a general rule.',
        }
      },
    },
    {
      id: 'voltage-not-protein',
      make() {
        return {
          kind: 'choice',
          prompt: 'In frog embryos, several different channels that shift membrane voltage all caused facial defects like those of Andersen-Tawil syndrome, while an electrically neutral transporter and an inactive channel did not. What does this control show?',
          options: [
            'The defects come from the change in voltage itself, not from a particular ion or channel protein.',
            'Any foreign protein injected into an embryo causes facial defects.',
            'Only the KCNJ2 protein can affect faces, because it binds face genes directly.',
            'Facial development does not depend on ion channels at all.',
          ],
          correct: 0,
          solution: 'Different proteins with one shared effect (voltage) gave one phenotype; proteins without that effect did not. That points to voltage as the relevant variable.',
        }
      },
    },
    {
      id: 'cause-or-readout',
      make() {
        return {
          kind: 'explain',
          prompt: `A skeptic says the voltage pattern on a frog embryo's face is just a readout of which genes are on, not a cause. In
two or three sentences, describe what kind of experiment answers this, and what the frog and fish studies found.`,
          modelAnswer: `To show cause, you change the voltage directly, without changing the genes of interest, and see whether
gene expression and anatomy follow. In frogs, shifting voltage with unrelated channels, pumps or light-controlled channels
changed face-gene expression and caused facial defects (and induced extra eyes elsewhere), while electrically neutral
controls did nothing; in zebrafish, potassium-channel mutations that change voltage alter fin size. So voltage is at least
partly upstream, although how much patterning information it carries is still debated.`,
          rubric: [
            'Proposes manipulating voltage directly (channels, pumps, optogenetics, drugs) and observing genes or anatomy',
            'Mentions a control that changes something other than voltage, or several different tools with one shared effect',
            'Reports that the manipulations changed gene expression or anatomy, while noting what remains open',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Vandenberg, Morrie & Adams (2011), "V-ATPase-dependent ectodermal voltage and pH regionalization are required for craniofacial morphogenesis", Developmental Dynamics 240:1889',
      url: 'https://doi.org/10.1002/dvdy.22685',
      detail: 'Voltage and pH dyes reveal regionalised ectoderm; patterns match shape changes and gene-expression domains of the developing face; V-ATPase inhibition disrupts the patterns, the expression of sox9, pax8, slug, mitf, xfz3, otx2 and pax6, and craniofacial morphology.',
    },
    {
      title: 'Tufts Now (18 July 2011), "The Face of a Frog: Time-lapse Video Reveals Never-Before-Seen Bioelectric Pattern"',
      url: 'https://now.tufts.edu/2011/07/18/face-frog-time-lapse-video-reveals-never-seen-bioelectric-pattern',
      detail: 'Filmed by Dany Adams in September 2009; hyperpolarised areas shine brightly; pattern matches the imminent shape changes and gene-expression domains of the face.',
    },
    {
      title: 'Wikipedia, "Resting potential"',
      url: 'https://en.wikipedia.org/wiki/Resting_potential',
      detail: 'Skeletal muscle −95 mV; astroglia −80 to −90; neurons −60 to −70; smooth muscle −60; erythrocytes −8.4; chondrocytes −8 mV.',
    },
    {
      title: 'Yang & Brackenbury (2013), "Membrane potential and cancer progression", Frontiers in Physiology 4:185',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3713347/',
      detail: 'Proliferating and cancer cells depolarised, quiescent cells more negative; MCF-7 about −9 mV in G1, about −30 mV in S phase; MCF-10A −40 to −58 mV; Cone: CHO mitosis slowed at −45 mV, blocked at −75 mV, resumed at −10 mV; depolarisation induced mitosis in mature chick spinal cord neurons.',
    },
    {
      title: 'Binggeli & Weinstein (1986), "Membrane potentials and sodium channels: hypotheses for growth regulation and cancer formation based on changes in sodium channels and gap junctions", J. Theor. Biol. 123:377',
      url: 'https://doi.org/10.1016/s0022-5193(86)80209-0',
      detail: 'A threshold of resting potential separates resting cells from proliferating and cancer cells.',
    },
    {
      title: 'Sundelacruz, Levin & Kaplan (2008), "Membrane potential controls adipogenic and osteogenic differentiation of mesenchymal stem cells", PLoS ONE 3:e3737',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2581599/',
      detail: 'Undifferentiated hMSCs −37 and −47 mV (microelectrode); hyperpolarisation during differentiation; 80 mM K⁺ depolarised to −7 and −9 mV, 10 nM ouabain to −15 and −22 mV, both suppressing differentiation; dye estimates assume 1% fluorescence per mV.',
    },
    {
      title: 'BioNumbers BNID 110759: specific membrane capacitance',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110759',
      detail: 'About 1 µF/cm².',
    },
    {
      title: 'Byrne et al., Neuroscience Online (UTHealth / Stony Brook), "Membrane Transport", Table 2',
      url: 'https://neurotext.library.stonybrook.edu/C1/C1_5/C1_5.html',
      detail: 'Typical mammalian concentrations used in the Goldman table (K⁺ 130/4.5, Na⁺ 15/140 mM), as in the Nernst and electrochemical topics.',
    },
    {
      title: 'Pai, Aw, Shomrat, Lemire & Levin (2012), "Transmembrane voltage potential controls embryonic eye patterning in Xenopus laevis", Development 139:313',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3243095/',
      detail: 'Eye-field cluster hyperpolarised by about 10 mV; depolarisation malforms eyes; ectopic eye tissue in about 20% and complete ectopic eyes in 7.5% of embryos, including on the gut and in the tail; verapamil (VGCC block) reduces induction.',
    },
    {
      title: 'Adams et al. (2016), "Bioelectric signalling via potassium channels: a mechanism for craniofacial dysmorphogenesis in KCNJ2-associated Andersen-Tawil Syndrome", J. Physiol. 594:3245',
      url: 'https://doi.org/10.1113/jp271930',
      detail: 'Patient KCNJ2 variants cause craniofacial anomalies in frog embryos; other voltage-changing channels do too, electroneutral NHE3 and inactive GlyR do not; ectoderm only, early neurula only (optogenetics).',
    },
    {
      title: 'Wikipedia, "Andersen-Tawil syndrome"',
      url: 'https://en.wikipedia.org/wiki/Andersen%E2%80%93Tawil_syndrome',
      detail: 'Mostly KCNJ2 (Kir2.1) mutations; periodic paralysis, arrhythmia, small lower jaw, low-set ears, widely spaced eyes, clinodactyly, syndactyly; about 1 in 1,000,000.',
    },
    {
      title: 'Perathoner et al. (2014), "Bioelectric signaling regulates size in zebrafish fins", PLoS Genetics 10:e1004080',
      url: 'https://doi.org/10.1371/journal.pgen.1004080',
      detail: 'another longfin: gain-of-function kcnk5b K⁺ channel mutations increase conductance and hyperpolarise; act locally in fin mesenchyme; K⁺ conduction required.',
    },
    {
      title: 'Stewart et al. (2021), "longfin causes cis-ectopic expression of the kcnh2a ether-a-go-go K+ channel to autonomously prolong fin outgrowth", Development 148:dev199384',
      url: 'https://doi.org/10.1242/dev.199384',
      detail: 'Ectopic kcnh2a prolongs outgrowth via calcineurin; ion signalling tunes outgrowth periods rather than altering positional information.',
    },
    {
      title: 'Jiang et al. (2024), "The scale of zebrafish pectoral fin buds is determined by intercellular K+ levels...", PLoS Biology 22:e3002565',
      url: 'https://doi.org/10.1371/journal.pbio.3002565',
      detail: 'Kcnk5b-enhanced depolarisation; shha transcription and growth require IP3R-mediated Ca²⁺ release.',
    },
    {
      title: 'Bates (2015), "Ion channels in development and cancer", Annual Review of Cell and Developmental Biology 31:231',
      url: 'https://doi.org/10.1146/annurev-cellbio-100814-125338',
      detail: 'Ion channel disruption affects morphogenesis in fish, frogs, mammals and flies; craniofacial and limb patterning in people with channel mutations.',
    },
    {
      title: 'Levin (2014), "Molecular bioelectricity: how endogenous voltage potentials control cell behavior and instruct pattern regulation in vivo", Mol. Biol. Cell 25:3835',
      url: 'https://doi.org/10.1091/mbc.e13-12-0708',
      detail: 'Vmem controls proliferation, differentiation and patterning; gap-junction networks; channels and junctions are gated post-translationally; "crack the bioelectric code".',
    },
    {
      title: 'Levin (2021), "Bioelectric signaling: Reprogrammable circuits underlying embryogenesis, regeneration, and cancer", Cell 184:1971',
      url: 'https://doi.org/10.1016/j.cell.2021.02.034',
      detail: 'Bioelectrical networks process morphogenetic information and let cell collectives make decisions about growth and form.',
    },
  ],
  media: ['michael-levin-ted'],
}
