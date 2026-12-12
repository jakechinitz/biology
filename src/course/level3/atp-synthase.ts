import { fmt, num } from '../answers'
import { AVOGADRO, ELEMENTARY_CHARGE, kT_pNnm } from '../constants'
import type { Topic } from '../types'

/** 1 eV in pN·nm (1 pN·nm = 1e-21 J). */
const EV_PNNM = ELEMENTARY_CHARGE / 1e-21
/** kJ/mol per pN·nm per molecule. */
const KJMOL_PER_PNNM = (1e-21 * AVOGADRO) / 1000
const KT = kT_pNnm()

/** c-ring sizes: mammals 8 (Watt 2010), yeast 10 (Kühlbrandt 2015), chloroplast 14 (Junge & Nelson 2015). */
const RINGS = [
  { who: 'mammalian mitochondria', c: 8 },
  { who: 'yeast mitochondria', c: 10 },
  { who: 'chloroplasts', c: 14 },
  { who: 'a bacterium with a 15-subunit ring', c: 15 },
]

/** Maximum torque the Fo ring can deliver, pN·nm: c protons per turn, each worth e·Δp, spread over 2π. */
const foTorque = (c: number, mV: number) => (c * (mV / 1000) * EV_PNNM) / (2 * Math.PI)

export const atpSynthase: Topic = {
  id: 'l3-atp-synthase',
  level: 3,
  unit: 'chemiosmosis',
  title: 'ATP synthase: a rotary motor',
  summary: 'Protons flowing through a ring of 8 subunits turn a shaft inside a three-site catalytic head; each full turn makes 3 ATP at close to 100% efficiency.',
  prereqs: ['l3-chemiosmosis'],
  minutes: 25,
  why: `Almost all the ATP in an animal is made by one enzyme, and it works by turning. ATP synthase is a pair of rotary
motors on a common shaft: a proton turbine in the membrane and a three-cylinder chemical engine in the matrix. You can
watch a single molecule spin under a microscope, measure its torque in piconewton-nanometres, and check that it converts
energy almost without loss. The size of its rotor sets how many protons each ATP costs.`,
  body: [
    {
      kind: 'text',
      md: `**Two motors, one shaft.** ATP synthase (about 600 kDa) has two parts:

- **Fo**, in the membrane: a ring of identical **c subunits** (the rotor), pressed against a stator protein, **subunit
  a**, through which protons enter and leave.
- **F1**, in the matrix: a ring of six subunits, three **α** alternating with three **β**, around a bent central shaft,
  the **γ subunit**, which is fixed to the c-ring. The catalytic sites are on the three β subunits.

A **peripheral stalk** runs up the side like the arm of a stator, holding the α₃β₃ head still while the c-ring and γ
turn together. The rotor in F1 is about 1 nm in radius, inside a barrel about 5 nm in radius.`,
    },
    { kind: 'media', id: 'atp-synthase-structure-commons' },
    {
      kind: 'text',
      md: `**How a proton turns the ring.** Each c subunit carries one acidic side chain (a glutamate or aspartate) in the
middle of the membrane. Subunit a provides two **half-channels**: one open to the intermembrane space, one to the
matrix, offset sideways from each other.

1. A proton enters from the outside half-channel and neutralises the acidic group on the c subunit facing it.
2. Neutral, that subunit can now turn into the oily membrane, so thermal motion rotates the ring one notch. Charged
   subunits cannot face the lipid, so the ring can only move in the direction that brings a neutral one out.
3. After almost a full lap through the membrane, the subunit reaches the matrix half-channel, where a conserved
   **arginine** on subunit a helps push the proton off into the matrix.

The proton-motive force biases the random rotation into a steady one: the ring advances $360^\\circ/c$ per proton,
45° for a ring of 8.`,
    },
    {
      kind: 'text',
      md: `**How turning makes ATP.** The bent γ shaft rotates inside the α₃β₃ ring and pushes on each β subunit in
turn, forcing each through three shapes (Paul Boyer's **binding change mechanism**):

| State | What the site does |
|---|---|
| Open | Releases ATP, takes in ADP and phosphate |
| Loose | Holds ADP and phosphate |
| Tight | Squeezes them into ATP and grips it very tightly |

At every moment the three sites are in three different states, and a 120° turn of γ moves each site on one state. So
**one full turn makes 3 ATP**. Boyer's surprising proposal (1973) was that the energy is needed mostly to **release** ATP
that has already formed in the tight site, not to make the bond. John Walker's group then crystallised the F1 head and
found the three β subunits in different states, and Boyer and Walker shared the 1997 Nobel Prize in Chemistry.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Protons per ATP = c/3.** One turn passes $c$ protons and makes 3 ATP. Mammals have the smallest known ring, 8,
so **8/3 ≈ 2.7 protons per ATP**; yeast mitochondria have 10 (3.3); chloroplasts 14 (4.7); rings of 8 to 15 are known.
In mitochondria add about 1 proton to bring in phosphate and export the ATP: about **3.7, roughly 4**, the figure the
glucose animation in **Watch** uses.`,
    },
    {
      kind: 'text',
      md: `**Seeing it turn.** In 1997 Hiroyuki Noji, Kazuhiko Kinosita, Masasuke Yoshida and colleagues fixed single F1
heads to glass and attached a fluorescently labelled actin filament (a long protein fibre, visible under a fluorescence microscope) to
the γ shaft as a pointer. When ATP was added
the filaments rotated, anticlockwise seen from the membrane side, for more than 100 revolutions. Here F1 runs as a
motor, burning ATP to turn the shaft: the reverse of synthesis.

Later experiments resolved **discrete 120° steps**, one per ATP, and with a 40 nm gold bead (far less drag than a
filament) up to about **130 revolutions per second**; each step splits into two substeps of roughly 80-90° and 30-40°.
In the whole enzyme making ATP the shaft turns at about 100 per second, so one enzyme makes a few hundred ATP per second.`,
    },
    { kind: 'media', id: 'f1-rotation-twin-beads' },
    {
      kind: 'text',
      md: `**Torque × angle: the efficiency.** From the drag of water on the turning filament, the motor's torque
is a nearly constant **40 pN·nm**. Work per step is torque times angle in radians:

$$W = \\tau\\,\\theta = 40\\ \\text{pN·nm} \\times \\frac{2\\pi}{3} \\approx 84\\ \\text{pN·nm}.$$

The free energy of one ATP in a cell is about 90 pN·nm (about 54 kJ/mol, or $21\\,kT$). So almost all the chemical
energy appears as mechanical work: an efficiency **near 100%**. Later estimates put the torque nearer 55 pN·nm, which
gives about 115 pN·nm per step. That is more than ATP is worth in a cell, but these assays keep ADP and phosphate
very low, which makes each ATP worth more, and Junge and Nelson conclude that the torque still matches the free energy
of hydrolysis under the conditions used.`,
    },
    {
      kind: 'text',
      md: `**The proton side.** Run the same arithmetic on Fo. Each proton crossing at $\\Delta p = 200$ mV delivers
$0.2$ eV $\\approx 32$ pN·nm. An 8-subunit ring takes 8 protons per turn, so the most torque it can apply is

$$\\tau_{\\text{max}} = \\frac{8 \\times 32\\ \\text{pN·nm}}{2\\pi} \\approx 41\\ \\text{pN·nm},$$

about what F1 generates: the two motors are matched. Per 120° the ring delivers $\\tfrac{8}{3} \\times 32 \\approx 85$ pN·nm,
close to the 90 pN·nm that ATP is worth in the cytosol. ATP is worth less inside the matrix, where ADP is relatively
more plentiful, and the extra proton spent on transport (counted in the next topic) pays to move it out. The steps do not match (45° against 120°, since 8 is
not a multiple of 3), and the shaft and stalk are elastic enough to store energy between them, so the two can run
smoothly together.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `ATP synthase is **reversible**. With a strong proton-motive force, protons flow in and ATP is made; if the force
collapses, ATP hydrolysis drives the rotor backwards and the enzyme **pumps protons out**. Bacterial ATP synthases can run
this way. In mammals an inhibitor protein, **IF1**, blocks the hydrolysis
direction when the force falls, so a failing mitochondrion does not drain the cell's ATP. Forcing F1 to turn backwards,
with magnets acting on an attached bead, has even made ATP.`,
    },
    {
      kind: 'text',
      md: `In the inner membrane the enzymes pair into dimers that line the crista ridges and bend the membrane (previous
topics). The same physics, a ring of subunits turned by ions crossing a membrane, drives the bacterial flagellar motor in
Level 5, and the chloroplast version of this enzyme makes the ATP of photosynthesis.`,
    },
    { kind: 'media', id: 'f1-hs-afm-uchihashi' },
  ],
  worked: {
    problem: `Single F1 motors turn in 120° steps against a nearly constant torque of 40 pN·nm. How much work does one step
do? Compare it with the free energy of ATP in a cell, 90 pN·nm per molecule. Then check whether an 8-subunit c-ring
driven by a proton-motive force of 200 mV can supply that torque.`,
    steps: [
      `Angle: $120^\\circ = 2\\pi/3 \\approx 2.094$ rad. Work $= 40 \\times 2.094 \\approx ${fmt(40 * (2 * Math.PI) / 3)}$ pN·nm.`,
      `Efficiency: $${fmt(40 * (2 * Math.PI) / 3)} / 90 \\approx ${fmt((40 * (2 * Math.PI)) / 3 / 90, 2)}$, close to 1.`,
      `Energy per proton: $0.2\\ \\text{eV} = 0.2 \\times ${fmt(EV_PNNM, 4)} \\approx ${fmt(0.2 * EV_PNNM)}$ pN·nm.`,
      `Fo torque: $8 \\times ${fmt(0.2 * EV_PNNM)} / 2\\pi \\approx ${fmt(foTorque(8, 200))}$ pN·nm.`,
    ],
    answer: `Each step does about 84 pN·nm of work out of 90 available, an efficiency above 90%. The proton turbine can
supply about 41 pN·nm, roughly F1's own torque: the two motors are evenly matched, and which way the shaft turns
depends on whether the proton-motive force or the free energy of ATP is the larger.`,
  },
  problems: [
    {
      id: 'protons-per-atp',
      make(rng) {
        const ring = rng.pick(RINGS)
        const withTransport = ring.c === 8 && rng.next() < 0.5
        const answer = ring.c / 3 + (withTransport ? 1 : 0)
        return {
          kind: 'numeric',
          prompt: `The ATP synthase of ${ring.who} has a c-ring of ${ring.c} subunits. Each full turn makes 3 ATP. How many
protons pass per ATP made${withTransport ? ', including the 1 extra proton spent moving phosphate in and ATP out' : ' (at the synthase itself)'}?`,
          answer,
          unit: 'H⁺/ATP',
          solution: `$${ring.c} / 3 = ${fmt(ring.c / 3)}$${withTransport ? `, plus 1 for transport: ${fmt(answer)}` : ''} protons per ATP.`,
        }
      },
    },
    {
      id: 'step-work',
      make(rng) {
        const torque = rng.pick([35, 38, 40, 42, 45])
        const W = (torque * 2 * Math.PI) / 3
        return {
          kind: 'numeric',
          prompt: `An F1 motor produces a constant torque of ${torque} pN·nm and turns in 120° steps, one ATP per step. How
much work does it do per step, in pN·nm?`,
          answer: W,
          unit: 'pN·nm',
          solution: `$W = \\tau\\theta = ${torque} \\times 2\\pi/3 \\approx$ ${num(W)} pN·nm.`,
          hint: 'Work is torque times angle, with the angle in radians.',
        }
      },
    },
    {
      id: 'efficiency',
      make(rng) {
        const torque = rng.pick([38, 40, 42])
        const G = rng.pick([55, 60, 65])
        const Gpn = G / KJMOL_PER_PNNM
        const eff = (100 * torque * 2 * Math.PI) / 3 / Gpn
        return {
          kind: 'numeric',
          prompt: `An F1 motor turns 120° per ATP against a torque of ${torque} pN·nm. ATP hydrolysis under these conditions
releases ${G} kJ/mol. What is the efficiency of converting chemical energy into work, in percent?
(1 pN·nm per molecule = ${fmt(KJMOL_PER_PNNM, 3)} kJ/mol.)`,
          answer: eff,
          unit: '%',
          solution: `Work: $${torque} \\times 2\\pi/3 = ${fmt((torque * 2 * Math.PI) / 3)}$ pN·nm. ATP: $${G} / ${fmt(KJMOL_PER_PNNM, 3)} = ${fmt(Gpn)}$ pN·nm.
Efficiency ≈ ${num(eff)}%.`,
        }
      },
    },
    {
      id: 'fo-torque',
      make(rng) {
        const ring = rng.pick(RINGS)
        const mV = rng.pick([150, 180, 200])
        const t = foTorque(ring.c, mV)
        return {
          kind: 'numeric',
          prompt: `The c-ring of ${ring.who} has ${ring.c} subunits; one proton passes per subunit per turn. With a
proton-motive force of ${mV} mV, what is the largest torque the ring can deliver, in pN·nm? (1 eV = 160.2 pN·nm.)`,
          answer: t,
          unit: 'pN·nm',
          solution: `Energy per proton: $${mV / 1000}$ eV $= ${fmt((mV / 1000) * EV_PNNM)}$ pN·nm. Per turn: $${ring.c} \\times ${fmt((mV / 1000) * EV_PNNM)} = ${fmt(ring.c * (mV / 1000) * EV_PNNM)}$ pN·nm.
Divide by $2\\pi$: ${num(t)} pN·nm. A bigger ring gives more torque per turn but costs more protons per ATP.`,
        }
      },
    },
    {
      id: 'rate',
      make(rng) {
        const rps = rng.pick([50, 100, 130, 150])
        const c = 8
        const ask = rng.pick(['atp', 'current'] as const)
        const atp = 3 * rps
        const protons = c * rps
        const fA = (protons * ELEMENTARY_CHARGE) / 1e-15
        return ask === 'atp'
          ? {
              kind: 'numeric',
              prompt: `A mammalian ATP synthase turns at ${rps} revolutions per second. How many ATP does it make per second?`,
              answer: atp,
              unit: 'ATP/s',
              solution: `3 ATP per revolution: $3 \\times ${rps} = ${atp}$ ATP/s.`,
            }
          : {
              kind: 'numeric',
              prompt: `A mammalian ATP synthase (8-subunit c-ring) turns at ${rps} revolutions per second. What proton current
flows through it, in femtoamperes (1 fA = $10^{-15}$ A)? ($e = 1.6 \\times 10^{-19}$ C.)`,
              answer: fA,
              unit: 'fA',
              solution: `$8 \\times ${rps} = ${protons}$ protons/s; $\\times 1.6 \\times 10^{-19}$ C $= ${fmt(fA * 1e-15)}$ A $=$ ${num(fA)} fA. A tiny current: an open ion channel, at a few pA, carries tens of thousands of times more.`,
            }
      },
    },
    {
      id: 'step-angle',
      make(rng) {
        const ring = rng.pick(RINGS)
        return {
          kind: 'numeric',
          prompt: `By what angle, in degrees, does the c-ring of ${ring.who} (${ring.c} subunits) advance for each proton that
crosses?`,
          answer: 360 / ring.c,
          unit: '°',
          solution: `$360^\\circ / ${ring.c} = ${fmt(360 / ring.c)}^\\circ$. F1 steps 120° per ATP, so ${fmt(120 / (360 / ring.c))} protons' worth of rotation per ATP.`,
        }
      },
    },
    {
      id: 'atp-in-kt',
      make(rng) {
        const pn = rng.pick([80, 90, 100])
        return {
          kind: 'numeric',
          prompt: `The free energy of ATP in a cell is about ${pn} pN·nm per molecule. How many $kT$ is that at 37 °C, where
$kT = ${fmt(KT)}$ pN·nm?`,
          answer: pn / KT,
          unit: 'kT',
          solution: `$${pn} / ${fmt(KT)} \\approx$ ${num(pn / KT)} $kT$: large enough that thermal kicks rarely run the motor backwards, small enough that a few protons pay for it.`,
        }
      },
    },
    {
      id: 'fo-steps-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the events in order for one proton passing through Fo and the ATP it helps make.',
          items: [
            'A proton enters the half-channel of subunit a from the intermembrane space',
            'It neutralises the acidic side chain of a c subunit',
            'The neutral subunit turns into the lipid and the ring advances one notch',
            'After nearly a full lap the subunit meets the matrix half-channel and releases the proton',
            'The γ shaft, turned with the ring, forces a β site from tight to open, releasing ATP',
          ],
          solution: 'Entry, neutralisation, rotation into the lipid, exit into the matrix; the rotation is carried by γ to the β sites, where it chiefly pays for releasing tightly bound ATP.',
        }
      },
    },
    {
      id: 'mechanism-choice',
      make(rng) {
        const q = rng.pick([
          {
            prompt: 'Boyer proposed that the energy of the proton gradient is used mainly for which step?',
            options: [
              'Releasing tightly bound, already formed ATP from the catalytic site.',
              'Forming the phosphate bond, which needs a high-energy intermediate.',
              'Importing ADP into the matrix through the c-ring.',
              'Pumping protons out of the matrix after each turn.',
            ],
            solution: 'Inside the tight site ATP forms with little free-energy change; the costly step is the shape change that lets go of it. That is the binding change mechanism.',
          },
          {
            prompt: 'A mitochondrion loses its proton-motive force. What stops its ATP synthase from draining the cell\'s ATP?',
            options: [
              'The inhibitor protein IF1 blocks the ATP-hydrolysing direction when the force falls.',
              'Nothing is needed: ATP synthase cannot run backwards.',
              'The c-ring falls apart into single subunits when protons stop flowing.',
              'ADP binds and locks the shaft whenever ATP is plentiful.',
            ],
            solution: 'The enzyme is reversible and would pump protons using ATP. In mammals IF1 inhibits hydrolysis but not synthesis.',
          },
          {
            prompt: 'Why does a mammal pay fewer protons per ATP than a plant chloroplast?',
            options: [
              'Its c-ring has 8 subunits instead of 14, so a turn that makes 3 ATP takes fewer protons.',
              'Its proton-motive force is larger, so each proton carries more charge.',
              'Its F1 head has more β subunits, making more ATP per turn.',
              'Chloroplasts waste protons by leaking them through the c-ring.',
            ],
            solution: 'Every ATP synthase makes 3 ATP per turn; the protons per turn equal the c-ring size. 8/3 ≈ 2.7 against 14/3 ≈ 4.7.',
          },
        ])
        return { kind: 'choice', prompt: q.prompt, options: q.options, correct: 0, solution: q.solution }
      },
    },
  ],
  sources: [
    {
      title: 'Junge & Nelson (2015), "ATP synthase", Annu. Rev. Biochem. 84:631',
      url: 'https://annualreviews.org/doi/pdf/10.1146/annurev-biochem-060614-034124',
      detail: 'c-ring of 8 to 15 copies; chloroplast 14 (H⁺/ATP 14/3 ≈ 4.7 expected); torque ≈ 55 pN·nm matching ATP; 100% efficiency in F1; holoenzyme ≈ 100 rev/s, bare Fo ≈ 1000; 3 ATP per 2π; two half-channels in subunit a, acidic c-subunit residue and conserved arginine; c-ring steps 360°/c, F1 120° with 80° and 40° substeps, elastic coupling; torque on the ring pumps ions; reversed F1 with a magnetic bead made ATP; IF1 blocks hydrolysis but not synthesis.',
    },
    {
      title: 'Watt, Montgomery, Runswick, Leslie & Walker (2010), "Bioenergetic cost of making an adenosine triphosphate molecule in animal mitochondria", PNAS 107',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2947889',
      detail: 'Bovine c-ring has 8 subunits; 2.7 protons per ATP at the synthase; 3.7 including transport; c10-c15 in fungi, bacteria and chloroplasts.',
    },
    {
      title: 'Kühlbrandt (2015), "Structure and function of mitochondrial membrane protein complexes", BMC Biology 13:89',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4625866',
      detail: 'Rotor ring of 8 (mammals) or 10 (yeast) c subunits; dimers along crista ridges.',
    },
    {
      title: 'Noji, Yasuda, Yoshida & Kinosita (1997), "Direct observation of the rotation of F1-ATPase", Nature 386:299',
      url: 'https://ideas.repec.org/a/nat/nature/v386y1997i6622d10.1038_386299a0.html',
      detail: 'Actin filament on γ rotated anticlockwise (viewed from the membrane side) for more than 100 revolutions; torque > 40 pN·nm; rotor radius ≈ 1 nm, stator barrel ≈ 5 nm.',
    },
    {
      title: 'Kinosita, Yasuda, Noji & Adachi (2000), "A rotary molecular motor that can work at near 100% efficiency", Phil. Trans. R. Soc. B 355:473',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1692765',
      detail: 'Constant torque ≈ 40 pN·nm; discrete 120° steps; work per step ≈ 80 pN·nm; ATP free energy in cells ≈ 90 pN·nm; near 100% efficiency.',
    },
    {
      title: 'Yasuda, Noji, Yoshida, Kinosita & Itoh (2001), "Resolution of distinct rotational substeps by submillisecond kinetic analysis of F1-ATPase", Nature 410',
      url: 'https://doi.org/10.1038/35073513',
      detail: '120° steps made of ≈ 90° and 30° substeps; ≈ 130 revolutions per second at saturating ATP with a 40 nm bead.',
    },
    {
      title: 'BioNumbers BNID 111975: synthesis rate of ATP by FoF1 ATP synthase',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=111975',
      detail: '> 100 ATP per second (Senior 2007, Cell 130:220).',
    },
    {
      title: 'Boyer, Cross & Momsen (1973), "A new concept for energy coupling in oxidative phosphorylation based on a molecular explanation of the oxygen exchange reactions", PNAS 70:2837',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC427120',
      detail: 'Energy from electron transport causes release of preformed ATP from the catalytic site.',
    },
    {
      title: 'Wikipedia, "ATP synthase"',
      url: 'https://en.wikipedia.org/wiki/ATP_synthase',
      detail: 'Binding change: loose, tight and open states of the β sites; Walker\'s group crystallised the F1 catalytic domain; Boyer and Walker shared half of the 1997 Nobel Prize in Chemistry; bacterial F-ATPases can run in reverse; membrane-bending dimers.',
    },
    {
      title: 'Wikipedia, "Oxidative phosphorylation"',
      url: 'https://en.wikipedia.org/wiki/Oxidative_phosphorylation',
      detail: 'ATP synthase ≈ 600 kDa; a rotary mechanical motor.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'ATP:ADP about 10:1 in the cytosol but much lower in mitochondria, so ATP is worth less in the matrix.',
    },
    {
      title: 'Nobel Prize in Chemistry 1997, illustrated presentation: "The binding change mechanism"',
      url: 'https://www.nobelprize.org/nobel_prizes/chemistry/laureates/1997/illpres/boyer_walker.html',
      detail: 'Open, loose and tight β states; γ rotates at ≈ 100 revolutions per second.',
    },
  ],
  media: ['wehi-atp-synthesis', 'pdb101-motm-atp-synthase-dimer'],
}
