import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Free energy of one ATP in a cell, pN·nm (≈ 50 kJ/mol, as in l5-motor-principles). */
const ATP_PNNM = 83

export const myosin: Topic = {
  id: 'l5-myosin',
  level: 5,
  unit: 'motors',
  title: 'Myosin: pulling on actin',
  summary: 'Myosins swing a lever arm against actin. Muscle myosin II binds, strokes about 10 nm with a few pN and lets go almost at once (duty ratio a few percent), so it works in teams; myosin V has a lever three times longer, walks hand over hand in 36 nm steps and carries cargo alone.',
  prereqs: ['l5-motor-principles', 'l5-cytoskeleton'],
  minutes: 22,
  why: `Every movement you make, every heartbeat and the pinching in two of a dividing cell are driven by myosin pulling on
actin. The myosin family shows more clearly than any other motor how a small chemical change is amplified by a lever,
and how one design can be tuned either to work alone over long distances or in huge teams at high speed. It is the
direct preparation for muscle, the next topic.`,
  body: [
    {
      kind: 'text',
      md: `**See it first.** The clip below is real: a single myosin V molecule walking along an actin filament, filmed by
**high-speed atomic force microscopy** (AFM). In AFM a needle tip a few nanometres wide, on a tiny flexible beam, taps across
the sample and records its height point by point; the group of Kodera, Uchihashi and Ando made it fast enough to film
proteins at work. The movie shows the molecule's two heads stepping one past the other along the filament.`,
    },
    { kind: 'media', id: 'myosin-v-hs-afm' },
    {
      kind: 'text',
      md: `**What myosin is.** Myosin was first extracted from muscle by Wilhelm Kühne in 1864; today over 40 human genes encode
myosins. All share one plan:

- a **head** (motor domain) that binds actin and ATP,
- a **neck** or **lever arm**, a stiff helix wrapped by small **light chains** (proteins related to the calcium sensor
  calmodulin) that brace it like splints,
- a **tail** that decides what the myosin does: pair up, build filaments or hold cargo.

**Myosin II**, the muscle motor, has two heavy chains of about 2,000 amino acids each, with two light chains per head (of
about 17 and 20 kDa). Their tails coil together, and in muscle hundreds of them bundle into thick filaments with heads
sticking out. **Myosin V** has a neck with three times as many light chains and carries vesicles and other membrane-wrapped
compartments along actin cables.`,
    },
    {
      kind: 'text',
      md: `**The cross-bridge cycle.** A myosin head bound to actin is called a **cross-bridge**. Each cycle uses one ATP:

1. **Rigor:** the head is bound tightly to actin with no nucleotide.
2. **ATP binds**, and the head lets go of actin.
3. **Hydrolysis** to ADP and phosphate re-cocks the lever into its "pre-stroke" position.
4. The cocked head **binds actin** again, one site further along.
5. **Phosphate leaves**, and the lever swings: the **power stroke**, which drags the filament along.
6. **ADP leaves**, returning to rigor.

Notice the logic is opposite to kinesin's: here ATP *binding* releases the track. Without ATP, heads stay locked in rigor.
That is **rigor mortis**: after death ATP runs out and muscles set rigid until the proteins break down.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**A lever amplifies a small change.** The chemistry happens at a phosphate bond less than a nanometre
long; the lever turns the resulting change of shape into a swing of its far end by many nanometres. For a fixed angle the stroke is proportional
to lever length: $d \\approx L\\theta$. Uyeda, Abramson and Spudich (1996) tested this by engineering myosins with longer and
shorter necks: the speed at which they moved actin grew in a straight line with neck length.`,
    },
    {
      kind: 'text',
      md: `**Myosin II: one stroke and let go.** In 1994 Finer, Simmons and Spudich held a single actin filament between two
optical-trap beads (focused lasers that hold beads like springs) and lowered it onto one myosin II. Each interaction moved
the filament about **11 nm** at low load, or pulled with about **3-4 pN** when held still. The head then lets go: myosin II
spends only a few percent of its cycle attached (estimates of its **duty ratio** span 0.01 to 0.14). Work per stroke,
$3.5 \\times 11 \\approx 40$ pN·nm, is about half of an ATP's 83 pN·nm.

A motor that lets go at once is useless alone but ideal in a crowd. In a thick filament hundreds of heads cycle
independently; at any moment a few percent are pulling, the rest are detached and do not drag. This is how muscle shortens
fast (next topic), and how the **contractile ring** of myosin II and actin pinches a dividing animal cell in two.`,
    },
    {
      kind: 'check',
      prompt: `A muscle motor spends most of its cycle detached. Why would that be a bad design for a lone courier but
workable in a muscle?`,
      explanation: `The lone courier loses its connection to the track between strokes. In a muscle many heads share a
filament. While one lets go to reset, others can still pull.`,
    },
    {
      kind: 'text',
      md: `**Myosin V: a walker.** Myosin V has six light chains on a neck about 23 nm long, three times myosin II's two. In 1999
Mehta and colleagues showed that a single molecule moves cargo along actin processively, in steps of about **36 nm**. That
number is not arbitrary: the two strands of an actin filament twist around each other and bring the same face of the filament
back every 36 nm, so a 36 nm stride keeps the motor walking straight along one side instead of spiralling around.

In 2003 Yildiz, Forkey and colleagues put a single dye on one lever arm and tracked it to 1.5 nm. The molecule's centre
advanced 37 nm per ATP, while the dye alternated between longer and shorter steps whose sizes depended on where the dye sat;
a dye placed on a head moved 74 nm every other step. Like kinesin, myosin V walks **hand over hand**. It stalls at about
2.5-3 pN and runs about 2.4 µm before letting go.`,
    },
    {
      kind: 'text',
      md: `**Same engine, different gears.**

| | Myosin II (muscle) | Myosin V | Kinesin-1 (for comparison) |
|---|---|---|---|
| Track | actin | actin | microtubule |
| Light chains on lever | 2 | 6 | none (neck linker) |
| Step per ATP | about 11 nm (single stroke) | about 36 nm | 8 nm |
| Force | about 3-4 pN | about 2.5-3 pN | about 6 pN |
| Processive? | no, duty ratio a few % | yes, about 2.4 µm runs | yes, about 1 µm runs |
| Works | in teams of hundreds | alone or in pairs | alone or in small teams |

Other myosins push the same design further. **Myosin VI** walks backward, toward the pointed end of actin. **Myosin XI** in
plant cells moves 35 nm per step at 7 µm/s, the fastest processive motor known.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Step size" means different things for different motors. For myosin II it is the stroke of one head during one brief
attachment, measured with the filament nearly free; for myosin V and kinesin it is the advance of the molecule's centre per ATP.
A single head of a hand-over-hand walker moves twice that.`,
    },
  ],
  worked: {
    problem: `Myosin V carries a vesicle 5 µm along an actin cable, with 36 nm steps, one ATP (83 pN·nm) per step, against a 1 pN
load. How many steps and ATP does that take, how much work is done against the load per step, and what fraction of each ATP's
free energy is that? If its lever were shortened to a third of its length with the same swing angle, what step would you
expect?`,
    steps: [
      'Steps: $5{,}000\\ \\text{nm}/36\\ \\text{nm} \\approx 139$, so about 139 ATP.',
      'Work per step: $1\\ \\text{pN} \\times 36\\ \\text{nm} = 36$ pN·nm.',
      'Fraction: $36/83 \\approx 0.43$, about 43%.',
      'Step $\\propto$ lever length: $36/3 = 12$ nm, close to the stroke of myosin II, whose lever carries a third as many light chains.',
    ],
    answer: `About 140 ATP for 5 µm, using 43% of each ATP's free energy at 1 pN. A third of the lever gives about a third of the
step, which is roughly the difference between myosin V and myosin II.`,
  },
  problems: [
    {
      id: 'lever-scaling',
      make(rng) {
        const d1 = rng.pick([5, 10, 11, 36])
        const k = rng.pick([0.5, 1.5, 2, 3])
        const d2 = d1 * k
        return {
          kind: 'numeric',
          prompt: `An engineered myosin has a lever arm ${k} times as long as the natural one, which steps ${d1} nm. If the lever swings
through the same angle, what step size do you expect, in nm?`,
          answer: d2,
          unit: 'nm',
          solution: `$d \\approx L\\theta$, so the step scales with lever length: $${d1} \\times ${k} =$ ${num(d2)} nm.`,
        }
      },
    },
    {
      id: 'swing-angle',
      make(rng) {
        const L = rng.pick([8, 10, 15, 23])
        // Keep the swing physically sensible (under about 90°): the tip cannot travel much more than the lever's length.
        const d = rng.pick([5, 8, 11, 18, 25].filter((x) => x <= 1.5 * L))
        const deg = (d / L) * (180 / Math.PI)
        return {
          kind: 'numeric',
          prompt: `A lever arm ${L} nm long moves its tip ${d} nm during the power stroke. Treating the swing as an arc, $d = L\\theta$, through
what angle does it rotate, in degrees?`,
          answer: deg,
          unit: '°',
          solution: `$\\theta = d/L = ${d}/${L} = ${fmt(d / L)}$ rad $=$ ${num(deg)}°.`,
        }
      },
    },
    {
      id: 'cargo-atp',
      make(rng) {
        const Lum = rng.pick([1, 2.4, 5, 10, 20])
        const n = (Lum * 1000) / 36
        return {
          kind: 'numeric',
          prompt: `How many ATP does a myosin V molecule hydrolyse carrying a vesicle ${Lum} µm along actin, at one ATP per 36 nm step?`,
          answer: n,
          unit: 'ATP',
          solution: `$${fmt(Lum * 1000)}/36 \\approx$ ${num(n)} ATP.`,
        }
      },
    },
    {
      id: 'dye-alternation',
      make(rng) {
        const x = rng.pick([3, 5, 8, 10, 15])
        const long = 37 + 2 * x
        return {
          kind: 'numeric',
          prompt: `Myosin V's centre moves 37 nm per step. A dye sits ${x} nm from the midpoint between the two heads, along the walking
direction. In hand-over-hand walking its steps alternate between $37 + 2x$ and $37 - 2x$ nm. What is the longer step, in nm?`,
          answer: long,
          unit: 'nm',
          solution: `$37 + 2 \\times ${x} =$ ${num(long)} nm, alternating with $${37 - 2 * x}$ nm. Their average is 37 nm, the centre's step. A dye
on the head itself ($x = 18.5$ nm) would alternate 74 and 0 nm.`,
        }
      },
    },
    {
      id: 'duty-ratio',
      make(rng) {
        const ton = rng.pick([1, 2, 5, 10])
        const cycle = rng.pick([50, 100, 200])
        const r = ton / cycle
        return {
          kind: 'numeric',
          prompt: `A myosin II head stays attached to actin for ${ton} ms in each ATPase cycle of ${cycle} ms. What is its duty ratio, as a
percentage?`,
          answer: r * 100,
          unit: '%',
          hint: `Sketch one whole cycle and shade the attached interval. What share of the whole is shaded?`,
          solution: `$r = t_{on}/t_{cycle} = ${ton}/${cycle} =$ ${num(r * 100)}%. ${r < 0.5 ? 'Far below 50%: alone it would spend most of its time detached and drift off the filament.' : ''}`,
        }
      },
    },
    {
      id: 'stroke-work',
      make(rng) {
        const F = rng.pick([2, 3, 3.5, 4])
        const d = rng.pick([5, 8, 11])
        const frac = (F * d) / ATP_PNNM
        return {
          kind: 'numeric',
          prompt: `A myosin II head pulls with ${F} pN through a ${d} nm stroke, using one ATP worth ${ATP_PNNM} pN·nm. What percentage of
the ATP's free energy becomes work?`,
          answer: frac * 100,
          unit: '%',
          solution: `$${F} \\times ${d} = ${fmt(F * d)}$ pN·nm; $${fmt(F * d)}/${ATP_PNNM} \\approx$ ${num(frac * 100)}%.`,
        }
      },
    },
    {
      id: 'rigor',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why do muscles become rigid a few hours after death (rigor mortis)?',
          options: [
            'With no ATP, myosin heads cannot bind ATP to release actin, so they stay locked to the filaments.',
            'Without ATP, myosin heads detach and the filaments collapse into a solid mass.',
            'Calcium leaks out of muscle cells, which makes actin filaments stiffen.',
            'Myosin keeps hydrolysing leftover ATP and pulls until the muscle is fully contracted and frozen.',
          ],
          correct: 0,
          solution: 'In the cross-bridge cycle, ATP binding is what releases the head from actin. When ATP runs out, heads end in the tightly bound rigor state and stay there.',
        }
      },
    },
    {
      id: 'cross-bridge-cycle',
      make() {
        return {
          kind: 'order',
          prompt: 'Order the steps of the myosin II cross-bridge cycle, starting from rigor.',
          items: [
            'Head bound tightly to actin with no nucleotide (rigor)',
            'ATP binds and the head releases actin',
            'ATP is hydrolysed and the lever is re-cocked',
            'The cocked head binds actin further along',
            'Phosphate is released and the lever swings (power stroke)',
            'ADP is released, back to rigor',
          ],
          solution: 'Rigor → ATP binding releases → hydrolysis re-cocks → rebinding → phosphate release drives the stroke → ADP release.',
        }
      },
    },
    {
      id: 'why-36',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is a 36 nm stride a good design for myosin V?',
          options: [
            'The actin filament’s twisted strands bring the same face back every 36 nm, so the motor can walk straight along one side.',
            'Actin subunits are 36 nm long, so each step lands on the next subunit.',
            'A 36 nm step gives the largest possible force per ATP.',
            'Vesicles are 36 nm wide, so each step moves the cargo exactly one diameter.',
          ],
          correct: 0,
          solution: `Actin adds about 2.7 nm per subunit, but its helix repeats about every 36 nm. Matching that repeat keeps both heads on the
same face. A long step gives a small maximum force ($\\approx 83/36 \\approx 2.3$ pN), not a large one.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Myosin',
      url: 'https://en.wikipedia.org/wiki/Myosin',
      detail: 'Kühne 1864; over 40 human myosin genes; myosin II two heavy chains ≈ 2000 aa, four light chains (17 and 20 kDa); myosin V processive, 36 nm steps, toward barbed end; myosin VI toward pointed end; myosin XI 35 nm steps at 7 µm/s, fastest processive motor; longer lever moves cargo farther per stroke.',
    },
    {
      title: 'Wikipedia: Muscle contraction (cross-bridge cycling)',
      url: 'https://en.wikipedia.org/wiki/Muscle_contraction',
      detail: 'ATP binding detaches myosin; hydrolysis cocks the head (ADP + Pi); Pi release initiates the power stroke; ADP release leaves rigor; lack of ATP gives rigor mortis.',
    },
    {
      title: 'Wikipedia: Rigor mortis',
      url: 'https://en.wikipedia.org/wiki/Rigor_mortis',
      detail: 'ATP is required to separate actin-myosin cross-bridges; when ATP is depleted the body enters rigor.',
    },
    {
      title: 'Finer, Simmons & Spudich, "Single myosin molecule mechanics: piconewton forces and nanometre steps", Nature 368, 113 (1994)',
      url: 'https://www.scilit.net/publications/73d0eafd33fba5c7e43ac636bfbbb6ff',
      detail: 'Feedback-enhanced laser trap, one myosin and one actin filament: steps averaging 11 nm, isometric forces 3-4 pN.',
    },
    {
      title: 'Kincaid & King, Cell Cycle (2006)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1850974',
      detail: 'Myosin II duty ratio ≈ 0.01-0.14.',
    },
    {
      title: 'Uyeda, Abramson & Spudich, "The neck region of the myosin motor domain acts as a lever arm to generate movement", PNAS 93, 4459 (1996)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC39560',
      detail: 'Neck with essential and regulatory light chains; sliding velocity linearly related to neck length (shorter necks slower, longer faster).',
    },
    {
      title: 'Mehta et al., "Myosin-V is a processive actin-based motor", Nature 400, 590 (1999)',
      url: 'https://ideas.repec.org/a/nat/nature/v400y1999i6744d10.1038_23072.html',
      detail: 'Processive; large steps approximating the 36 nm pseudo-repeat of the actin filament.',
    },
    {
      title: 'Mehta, "Myosin learns to walk", J. Cell Sci. 114, 1981 (2001)',
      url: 'https://biophys.w3.kanazawa-u.ac.jp/References/Myosin%20V/Mehta-Review-2001.pdf',
      detail: 'Myosin V neck ≈ 23 nm with six IQ repeats binding calmodulin or light chains; stride ≈ 36 nm; stall 3.0 ± 0.3 pN; run length 2.4 µm.',
    },
    {
      title: 'BioNumbers BNID 104757: stall force of myosin V',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104757',
      detail: '2.5 ± 0.5 pN.',
    },
    {
      title: 'Yildiz et al., "Myosin V walks hand-over-hand: single fluorophore imaging with 1.5-nm localization", Science 300, 2061 (2003)',
      url: 'https://simbac.gatech.edu/classes/Phys4251/papers/Yildiz2003.pdf',
      detail: 'Centre of mass 37 nm per ATP; dye steps alternate 37 + 2x and 37 − 2x nm; 1.5 nm localisation; head steps 74 nm (body of paper).',
    },
    {
      title: 'Wikipedia: Atomic force microscopy',
      url: 'https://en.wikipedia.org/wiki/Atomic_force_microscopy',
      detail: 'A sharp tip on a cantilever scans the surface and records its height.',
    },
    {
      title: 'BioNumbers BNID 110645 (actin ≈ 370 subunits per µm)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110645',
      detail: '≈ 2.7 nm per actin subunit.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do molecular motors move on cytoskeletal filaments?"',
      url: 'https://book.bionumbers.org/how-fast-do-molecular-motors-move-on-cytoskeletal-filaments/',
      detail: 'Myosin power stroke ≈ 36 nm, two orders of magnitude larger than the < 1 nm phosphate bond; about 20 myosin types move on actin.',
    },
    {
      title: 'Irving, "Regulation of contraction by the thick filaments in skeletal muscle", Biophys. J. 113, 2579 (2017)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5770512',
      detail: '294 myosin molecules per thick filament in fast vertebrate skeletal muscle.',
    },
    { title: 'Howard, Mechanics of Motor Proteins and the Cytoskeleton (Sinauer, 2001)', detail: 'Ch. 14-16: myosin structure, the crossbridge cycle, duty ratio and teams.' },
  ],
}
