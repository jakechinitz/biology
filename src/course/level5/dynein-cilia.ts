import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Axoneme diameter, nm (Ishikawa 2017: about 300 nm). */
const AXONEME_NM = 300
/** Most frequent dynein step, nm (Reck-Peterson et al. 2006). */
const DYNEIN_STEP_NM = 8

export const dyneinCilia: Topic = {
  id: 'l5-dynein-cilia',
  level: 5,
  unit: 'motors',
  title: 'Dynein, cilia and flagella of our cells',
  summary:
    'Dynein is the big motor that walks to the minus end of microtubules. Bolted in rows inside a cilium, thousands of them slide microtubule doublets past each other, and links between the doublets turn that sliding into a beat of 10-50 Hz.',
  prereqs: ['l5-kinesin'],
  minutes: 22,
  why: `Your airways are lined with billions of tiny hairs that beat in waves and sweep mucus up and out of your lungs; a
sperm cell swims with a longer version of the same structure. Both are driven by dynein, the motor that also hauls cargo
back toward the centre of every cell. Understanding dynein and the cilium explains why one broken motor gene can cause
lung disease, infertility and a heart on the wrong side of the body all at once.`,
  body: [
    {
      kind: 'text',
      md: `**Two kinds of hair.** A **cilium** (plural cilia) is a thin, flexible projection from the surface of a cell, a few
micrometres long and about 300 nm wide, with a bundle of microtubules (the hollow protein tubes of *The cytoskeleton*)
inside. Our cells have two sorts:

- **Motile cilia** beat. Each cell lining the windpipe carries around **200** of them, each about 5-7 µm long. The
  **flagellum** of a sperm cell is a single, longer motile cilium. (Bacterial flagella, in the next unit, are a
  completely different machine that happens to share the name.)
- **Primary cilia** do not beat. Most cell types in vertebrates carry exactly one, which works as an antenna for chemical
  and mechanical signals.

What moves a motile cilium is a motor protein called **dynein**, so start there.`,
    },
    {
      kind: 'text',
      md: `**Dynein, the other microtubule motor.** Microtubules have two different ends, plus and minus (*The cytoskeleton*).
Kinesins, from the previous topic, mostly walk toward the plus end, which in most cells points out toward the edge.
**Cytoplasmic dynein** walks the other way, toward the minus end at the cell's centre. Mammals make more than 40 kinesins
but one cytoplasmic dynein does most of the minus-end hauling: it carries vesicles and organelles back along axons from
nerve endings, keeps the Golgi (the cell's sorting station) near the nucleus, and positions the spindle in dividing cells.

Dynein is a giant next to kinesin. The mammalian motor is a complex of about **1.5 MDa** (megadaltons; a dalton is the mass
of one hydrogen atom) built on two heavy chains of 520 kDa each. Its working part looks nothing like kinesin:

| Part | What it does |
|---|---|
| Ring of six AAA+ modules, about 15 nm across | Binds and splits ATP, mainly at the first module (AAA1) |
| Linker across the face of the ring | Swings when ATP is used: the power stroke |
| Coiled-coil stalk | Holds the microtubule-binding tip away from the ring |
| Microtubule-binding domain | Grips and releases the track |

(AAA+ is the name of a large family of ring-shaped ATP-powered proteins.)`,
    },
    {
      kind: 'text',
      md: `**How it steps.** Watched one molecule at a time, yeast dynein moves most often in **8 nm** steps, the same size as
kinesin's steps, but unlike kinesin it also takes longer steps, sideways steps and backward steps. Its two
heads seem to shuffle rather than strictly alternate, with a lot of diffusion in each step.

| Motor | Stalls at | Notes |
|---|---|---|
| Yeast dynein | 3-4 pN | Processive on its own (takes many steps before letting go) |
| Mammalian dynein alone | 1-2 pN | Mostly not processive |
| Mammalian dynein with dynactin and an adaptor | about 3.5 pN | Moves about 0.8 µm/s; with two dyneins, about 1.2 µm/s |
| Kinesin-1, for comparison | about 6 pN | |

Purified mammalian dynein on its own barely walks. It becomes a long-distance motor only when it binds **dynactin**, a
helper complex of more than 20 subunits, and a cargo-specific **adaptor** protein. The adaptor links the motor to its cargo
and switches it on at the same time, so dynein runs only when it has something to carry.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Dynein: **1.5 MDa**, six-module ATP ring **15 nm** across, steps mostly **8 nm**, stall **1-4 pN**, about
**1 µm/s** with dynactin and an adaptor. In axons, fast retrograde transport averages about **2 µm/s**, which is 10-20 cm
per day.`,
    },
    {
      kind: 'text',
      md: `**Inside a motile cilium.** The core of a motile cilium is the **axoneme**: nine microtubule *doublets* (two fused
microtubules each) in a ring around a central pair of single microtubules, the famous **9+2** pattern. It is about
**300 nm** across and typically 5-10 µm long, and the green alga *Chlamydomonas*, a favourite model, has more than 600
different proteins in it.

Along each doublet the same unit repeats every **96 nm**: four outer dynein arms spaced **24 nm** apart, a set of inner
dynein arms (eight inner-arm heavy chains), two or three **radial spokes** reaching toward the central pair, and one
**nexin-dynein regulatory complex** linking each doublet to its neighbour. The dynein arms are anchored on one doublet and
walk on the next. They are **axonemal dyneins**: relatives of cytoplasmic dynein with the same kind of ring-and-stalk motor but
their own heavy chains, each bridging two neighbouring doublets instead of carrying cargo.`,
    },
    {
      kind: 'check',
      prompt: `Hold two strips of paper together at one end and curve them around a finger. Why do the free tips slip out
of line even though neither strip stretches?`,
      explanation: `The outside strip has farther to go around the bend. More of its length goes into the arc, leaving less
beyond it. A cilium uses the same geometry in reverse when motors try to slide neighbouring filaments.`,
    },
    {
      kind: 'text',
      md: `**Sliding becomes bending.** In 1971 Keith Summers and Ian Gibbons took sperm axonemes, briefly digested them with
the protein-cutting enzyme trypsin, and added ATP. Instead of beating, the axonemes fell apart: the doublets **slid past
one another** and telescoped out into individual tubules. Dynein does not shorten anything; it slides neighbouring doublets.
In an intact axoneme the links between doublets and the anchoring at the base resist that sliding, so it has only one place
to go: the whole structure bends.

The geometry is simple. Two filaments a distance $d$ apart bent together through an angle $\\theta$ (in radians) differ in
length along the arc by

$$\\Delta = d\\,\\theta.$$

Across a 300 nm axoneme, a bend of 1 radian (57°) needs the doublets on opposite sides to slide about 300 nm relative to each
other: some 40 dynein steps of 8 nm. Switching dyneins on, on alternate sides, alternately bends the cilium one way and
back.`,
    },
    {
      kind: 'text',
      md: `**The beat.** A motile cilium beats with a stiff, upright **power stroke** and a bent **recovery stroke** that sweeps
low along the cell surface. Because the two strokes have different shapes, the cycle is not reciprocal, which is exactly
what Purcell's scallop theorem (Level 0) demands of a swimmer at low Reynolds number. Neighbouring cilia beat slightly out
of step, so waves (**metachronal waves**) run across the carpet like wind across a wheat field.

| Beater | Frequency |
|---|---|
| *Chlamydomonas* flagellum | about 50 Hz; about 25 Hz in mutants missing the outer dynein arms |
| Human airway cilia | about 10-20 Hz (studies report roughly 11-29 Hz) |

In the windpipe the beating carpet moves the mucus layer at roughly **5-20 mm per minute**, carrying trapped dust and
microbes up and out of the lungs: the **mucociliary escalator**. Sperm swim at about 1-4 mm per minute.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Dynein converts ATP into **sliding** between microtubule doublets; the cilium's links convert sliding into
**bending**; alternating which side slides makes a non-reciprocal beat that can push fluid at low Reynolds number.`,
    },
    {
      kind: 'text',
      md: `**Primary cilia and building cilia.** A primary cilium has a ring of nine doublets but no central pair (**9+0**). It
carries receptors (proteins that bind a signal molecule and pass the message on), and some signals, such as Hedgehog, a
signal that patterns tissues in the embryo, are received through it. Cilia are built and
maintained by **intraflagellar transport**: kinesin carries cargo up to the tip and a dynein (dynein-2) brings it back.

A special set of motile cilia in the early embryo, the **nodal cilia**, lack the central pair and *rotate* instead of
beating. Their rotation drives a flow of fluid to the left, and that flow helps decide which side of the body becomes the
left.`,
    },
    {
      kind: 'text',
      md: `**When cilia fail: ciliopathies.** **Primary ciliary dyskinesia** (PCD) is an inherited failure of motile cilia, with
a predicted incidence of about 1 in 7500 births. At least 50 genes are implicated. About 90% of patients have defects in
the inner or outer dynein arms, and roughly 38% of those come from mutations in just two outer-arm dynein genes, *DNAI1*
and *DNAH5*. The consequences follow from the biology:

- mucus is not cleared, so chest and sinus infections recur;
- sperm do not swim, so men are usually infertile;
- nodal cilia do not turn, so there is no leftward flow, and left-right placement becomes a coin toss: about **50%** of
  patients have their organs mirror-reversed (*situs inversus*, called Kartagener syndrome when it occurs with PCD).

Other ciliopathies (diseases of cilia) include polycystic kidney and liver disease and Bardet-Biedl syndrome.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Flagellum" names two unrelated machines. A sperm flagellum is a 9+2 axoneme that bends, powered by dynein and ATP. A
bacterial flagellum is a rigid helix spun at its base by a rotary motor powered by protons. They share a name and a job,
nothing else.`,
    },
  ],
  worked: {
    problem: `A motile cilium's axoneme is ${AXONEME_NM} nm across. During one power stroke it bends through 90°. How far must the
doublets on opposite sides slide relative to each other, and how many 8 nm dynein steps is that?`,
    steps: [
      `Convert the angle to radians: $90° = \\pi/2 \\approx 1.571$ rad.`,
      `Sliding needed: $\\Delta = d\\theta = ${AXONEME_NM} \\times 1.571 \\approx ${fmt(AXONEME_NM * (Math.PI / 2))}$ nm.`,
      `Steps: $${fmt(AXONEME_NM * (Math.PI / 2))} / ${DYNEIN_STEP_NM} \\approx ${fmt((AXONEME_NM * (Math.PI / 2)) / DYNEIN_STEP_NM)}$.`,
    ],
    answer: `About 470 nm of sliding, roughly 60 steps of 8 nm, shared among the many dynein arms along the bend. At 10-20 beats
per second this sliding has to happen, and reverse, tens of times a second.`,
  },
  problems: [
    {
      id: 'sliding',
      make(rng) {
        const d = rng.pick([200, 250, 300])
        const deg = rng.pick([30, 45, 60, 90, 120])
        const slide = (d * deg * Math.PI) / 180
        return {
          kind: 'numeric',
          prompt: `An axoneme ${d} nm across bends through ${deg}°. Using $\\Delta = d\\theta$, how far (in nm) must the doublets on
opposite sides slide relative to each other?`,
          answer: slide,
          unit: 'nm',
          solution: `$\\theta = ${deg} \\times \\pi/180 = ${fmt((deg * Math.PI) / 180)}$ rad, so $\\Delta = ${d} \\times ${fmt((deg * Math.PI) / 180)} \\approx$ ${num(slide)} nm.`,
          hint: 'The angle must be in radians.',
        }
      },
    },
    {
      id: 'steps-for-bend',
      make(rng) {
        const slide = rng.pick([120, 240, 300, 480])
        const steps = slide / DYNEIN_STEP_NM
        return {
          kind: 'numeric',
          prompt: `A bend requires ${slide} nm of sliding between two doublets. If dynein moves in ${DYNEIN_STEP_NM} nm steps, how many
steps is that?`,
          answer: steps,
          unit: 'steps',
          solution: `$${slide} / ${DYNEIN_STEP_NM} =$ ${num(steps)} steps.`,
        }
      },
    },
    {
      id: 'mucus-travel',
      make(rng) {
        const speed = rng.pick([5, 6, 10, 15, 20])
        const cm = rng.pick([5, 10, 12])
        const minutes = (cm * 10) / speed
        return {
          kind: 'numeric',
          prompt: `Beating cilia move the mucus layer at ${speed} mm per minute. How many minutes does a trapped dust particle take
to travel ${cm} cm along the airway?`,
          answer: minutes,
          unit: 'min',
          solution: `${cm} cm $= ${cm * 10}$ mm; $${cm * 10} / ${speed} =$ ${num(minutes)} minutes.`,
        }
      },
    },
    {
      id: 'beats-per-day',
      make(rng) {
        const hz = rng.pick([10, 12, 15, 20])
        const perDay = hz * 86400
        return {
          kind: 'numeric',
          prompt: `An airway cilium beats ${hz} times per second without stopping. How many beats is that per day?`,
          answer: perDay,
          unit: 'beats',
          solution: `$${hz} \\times 86{,}400$ s $=$ ${num(perDay)} beats per day, each one a cycle of thousands of dynein steps.`,
        }
      },
    },
    {
      id: 'retrograde-trip',
      make(rng) {
        const v = rng.pick([1, 2])
        const L = rng.pick([0.1, 0.5, 1])
        const days = (L * 1e6) / v / 86400
        return {
          kind: 'numeric',
          prompt: `Dynein carries a signal from the tip of an axon ${L} m long back to the cell body at an average ${v} µm/s. How many
days does the trip take?`,
          answer: days,
          unit: 'days',
          solution: `$${L}$ m $= ${fmt(L * 1e6)}$ µm. Time $= ${fmt(L * 1e6)} / ${v} = ${fmt((L * 1e6) / v)}$ s $=$ ${num(days)} days.`,
        }
      },
    },
    {
      id: 'sperm-speed',
      make(rng) {
        const mmPerMin = rng.pick([1, 2, 3, 4])
        const umPerS = (mmPerMin * 1000) / 60
        return {
          kind: 'numeric',
          prompt: `A sperm cell swims at ${mmPerMin} mm per minute. What is that in µm per second?`,
          answer: umPerS,
          unit: 'µm/s',
          solution: `$${mmPerMin} \\times 1000 / 60 \\approx$ ${num(umPerS)} µm/s, about the same as a swimming bacterium.`,
        }
      },
    },
    {
      id: 'trypsin',
      make() {
        return {
          kind: 'choice',
          prompt: 'Summers and Gibbons briefly digested sperm axonemes with trypsin and then added ATP. What did they see, and what did it show?',
          options: [
            'The doublets slid apart and the axoneme telescoped into separate tubules, showing that dynein slides doublets and the links convert sliding into bending.',
            'The axoneme shortened by half, showing that dynein makes microtubules contract.',
            'The axoneme beat faster, showing that trypsin removes a brake on dynein.',
            'Nothing happened, showing that dynein needs intact radial spokes to use ATP.',
          ],
          correct: 0,
          solution: `With the inter-doublet links cut, ATP-driven dynein pushed doublets right past one another. In an intact
axoneme the same sliding is resisted, so it becomes a bend.`,
        }
      },
    },
    {
      id: 'kartagener',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why do about half of people with primary ciliary dyskinesia have their internal organs mirror-reversed?',
          options: [
            'Nodal cilia in the embryo cannot rotate, so the leftward flow that sets the body\'s left side is missing and the choice is left to chance.',
            'The dynein mutation directly reverses the genes that pattern the heart.',
            'Mucus builds up in the embryo and pushes the organs to the other side.',
            'Half of patients inherit the mutation from the mother, who passes on a mirrored body plan.',
          ],
          correct: 0,
          solution: `Rotating nodal cilia make a leftward flow that biases development. Without it, left-right placement is
random, so about 50% of patients end up reversed.`,
        }
      },
    },
    {
      id: 'dynein-activation',
      make() {
        return {
          kind: 'choice',
          prompt: 'Purified mammalian dynein barely walks along microtubules. What turns it into a long-distance motor in cells?',
          options: [
            'Binding the dynactin complex together with a cargo-specific adaptor protein.',
            'Phosphorylation of its microtubule-binding domain by kinesin.',
            'Pairing with a second dynein so that they form a single motor of four heads.',
            'Higher ATP concentrations than are used in the test tube.',
          ],
          correct: 0,
          solution: `Dynein with dynactin and an adaptor such as BicD2 becomes highly processive (about 0.8-1.2 µm/s). Because the
adaptor is also what links the cargo, the motor runs only when loaded.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Canty & Yildiz, "Activation and regulation of cytoplasmic dynein", Trends Biochem. Sci. (2020)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7179903',
      detail:
        'Mammalian dynein 1.5 MDa; ring of six AAA+ modules, 15 nm; ATP hydrolysis at AAA1 powers motility; stalk separates ring and MTBD; yeast dynein stalls at 3-4 pN, mammalian dynein alone 1-2 pN, with adaptor and dynactin ≈3.5 pN; single-dynein complexes 0.8 µm/s, two-dynein 1.2 µm/s; kinesin stall 6 pN; cytoplasmic dynein the principal minus-end motor.',
    },
    {
      title: 'Reck-Peterson et al., "Single-molecule analysis of dynein processivity and stepping behavior", Cell (2006)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2851639',
      detail: 'Yeast dynein advances most frequently in 8 nm steps, with longer, side and backward steps; variable step suggests a diffusional component.',
    },
    {
      title: 'McKenney et al., "Activation of cytoplasmic dynein motility by dynactin-cargo adapter complexes", Science (2014)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4224444',
      detail: 'Purified mammalian dynein not processive; with dynactin and one of four cargo adaptors it becomes ultraprocessive.',
    },
    {
      title: 'Wikipedia, "Dynein"',
      url: 'https://en.wikipedia.org/wiki/Dynein',
      detail: 'Cytoplasmic dynein ≈1.5 MDa; heavy chains 520 kDa; dynactin >20 subunits; Golgi positioning, spindle positioning, retrograde axonal transport; named 1963; axonemal (ciliary) dyneins, with one to three non-identical heavy chains each with an AAA-like ring and stalk, bridge adjacent microtubules of the axoneme and slide them.',
    },
    {
      title: 'Wikipedia, "Kinesin"',
      url: 'https://en.wikipedia.org/wiki/Kinesin',
      detail: 'Mammals encode more than 40 kinesins in at least 14 families.',
    },
    {
      title: 'Wikipedia, "Axonal transport"',
      url: 'https://en.wikipedia.org/wiki/Axonal_transport',
      detail: 'Fast retrograde transport averages about 2 µm/s in vivo, 10-20 cm per day; mediated by cytoplasmic dynein.',
    },
    {
      title: 'Ishikawa, "Axoneme structure from motile cilia", Cold Spring Harb. Perspect. Biol. 9 (2017)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5204319',
      detail: '96 nm repeat; four ODAs at 24 nm spacing; eight inner-arm heavy chains; two or three radial spokes and one DRC per repeat; axoneme 5-10 µm long, ≈300 nm diameter; >600 proteins in the Chlamydomonas axoneme; beat ≈50 Hz wild type, ≈25 Hz in oda mutants.',
    },
    {
      title: 'Summers & Gibbons, "ATP-induced sliding of tubules in trypsin-treated flagella of sea-urchin sperm", PNAS 68:3092 (1971)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC389597',
      detail: 'Trypsin-treated axonemes disintegrated with 0.1 mM ATP by active sliding between outer doublets; sliding resisted in the native structure produces bending.',
    },
    {
      title: 'Wikipedia, "Cilium"',
      url: 'https://en.wikipedia.org/wiki/Cilium',
      detail: 'About 200 motile cilia per respiratory epithelial cell; 9+2 motile and 9+0 primary cilia; most vertebrate cells have a single primary cilium acting as an antenna; Hedgehog signalling; nodal cilia and left-right asymmetry; intraflagellar transport by kinesin (anterograde) and dynein (retrograde).',
    },
    {
      title: 'Wikipedia, "Mucociliary clearance"',
      url: 'https://en.wikipedia.org/wiki/Mucociliary_clearance',
      detail: 'Around 200 cilia per cell beating 10-20 times per second; cilia about 7 µm; tracheal mucus moves 6-20 mm per minute; power and recovery strokes; metachronal waves.',
    },
    {
      title: 'Xu & Jiang, "Mathematical modeling of mucociliary clearance: a mini-review", Cells 8:736 (2019)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6678682',
      detail: 'Table 1: beat frequency 13-29, 14, 15.6 Hz and ≈11-15 Hz (nasal) in different studies; tracheal mucus 5.5 and 6.7-11.4 mm/min; cilium length 5-7 µm; asymmetric effective and recovery strokes.',
    },
    {
      title: 'Wikipedia, "Sperm motility"',
      url: 'https://en.wikipedia.org/wiki/Sperm_motility',
      detail: 'Velocity of sperm in fluid medium usually 1-4 mm/min.',
    },
    {
      title: 'Wikipedia, "Primary ciliary dyskinesia"',
      url: 'https://en.wikipedia.org/wiki/Primary_ciliary_dyskinesia',
      detail: 'Predicted incidence ≈1 in 7500; at least 50 genes; ≈90% have inner or outer dynein arm defects, ≈38% of those from DNAI1 and DNAH5; ≈50% situs inversus because nodal cilia do not rotate; male infertility.',
    },
  ],
  media: ['ron-vale-molecular-motors-1', 'microtubule-gliding-assay'],
}
