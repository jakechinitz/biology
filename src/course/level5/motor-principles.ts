import { fmt, num } from '../answers'
import { AVOGADRO, ROOM_TEMPERATURE, WATER_VISCOSITY_37C, kT_pNnm } from '../constants'
import type { Topic } from '../types'

/** kT at room temperature, rounded as shown in prompts: 4.1 pN·nm. */
const KT = Number(kT_pNnm(ROOM_TEMPERATURE).toFixed(1))
/** pN·nm per molecule for 1 kJ/mol. */
const PNNM_PER_KJMOL = 1000 / AVOGADRO / 1e-21

const MOTORS = [
  { name: 'kinesin-1', step: 8, stall: 6 },
  { name: 'myosin V', step: 36, stall: 2.5 },
  { name: 'skeletal muscle myosin II', step: 11, stall: 3.5 },
]

export const motorPrinciples: Topic = {
  id: 'l5-motor-principles',
  level: 5,
  unit: 'motors',
  title: 'How a molecular motor works',
  summary: 'A motor is an ATPase whose shape changes are tied to a track: one ATP (about 80 pN·nm) per step caps the force at ΔG/step. Processive motors keep one foot down (duty ratio above ½); non-processive ones work in teams. At low Reynolds number nothing coasts, so every nanometre is paid for as it happens.',
  prereqs: ['l3-atp-currency', 'l0-energy-scales', 'l0-low-reynolds'],
  minutes: 22,
  why: `Muscles, dividing chromosomes, vesicles racing down axons: all are moved by proteins a few nanometres across that
convert ATP into steps along a filament. Before meeting kinesin and myosin individually, it pays to know the rules every
such machine obeys: an energy budget per step, a cycle of chemical states, a choice between staying attached and letting
go, and a world where nothing glides. These few ideas predict the force, speed and team size of a motor from its step.`,
  body: [
    {
      kind: 'text',
      md: `Inside your nerve cells, small membrane bubbles called **vesicles**, packed with cargo, travel along protein
fibres at about a micron per second, carried by proteins that look and act like a pair of legs. The animation below is a
drawing (made for Ron Vale's lab, which discovered this motor) of one of them, kinesin, stepping along its track.`,
    },
    { kind: 'media', id: 'kinesin-walking-graham-johnson' },
    {
      kind: 'text',
      md: `**A motor is an enzyme with a track.** A molecular motor is an ATPase, an enzyme that hydrolyses ATP, whose changes
of shape during that reaction are coupled to gripping and releasing a filament. The tracks are the two polar protein
fibres of the cell's scaffolding (*The cytoskeleton*): **actin filaments**, about 7 nm wide, and **microtubules**, hollow
tubes about 25 nm wide. Three families walk on them: **myosins** on actin (over 40 genes in humans), **kinesins** and
**dyneins** on microtubules (over 40 kinesins in mammals).
Rotary motors such as ATP synthase (Level 3: the membrane enzyme whose central shaft turns as it makes ATP) and the
bacterial flagellar motor (later in this level) obey the same rules,
with torque and angle in place of force and distance.`,
    },
    {
      kind: 'text',
      md: `**The energy budget.** One ATP in a cell is worth about 50 kJ/mol (Level 3), which per molecule is

$$\\Delta G_{ATP} \\approx \\frac{50{,}000}{6.02 \\times 10^{23}}\\ \\text{J} \\approx 83\\ \\text{pN·nm} \\approx 20\\,kT.$$

The measured range in cells, about 47 to 70 kJ/mol, is 78-116 pN·nm. If a motor takes one step of length $d$ per ATP, the
work it does against a load $F$ is $Fd$, and it cannot exceed what the ATP supplies:

$$F_{max} = \\frac{\\Delta G_{ATP}}{d}.$$

The **efficiency** at a given load is the fraction of the free energy turned into work, $\\eta = Fd/\\Delta G_{ATP}$.`,
    },
    {
      kind: 'check',
      prompt: `Suppose a motor takes twice as long to finish each step against the same load. Its step length and fuel per step stay fixed. Which falls, efficiency or power?`,
      explanation: `Each step still delivers the same work for the same fuel, so efficiency holds steady. The motor does half
as many steps per second, so its mechanical power halves.`,
    },
    {
      kind: 'text',
      md: `Apply it to three motors. Their forces were measured in **optical traps**: a focused laser holds a micron-sized bead
like a spring, a single motor attached to the bead walks along its track, and the bead's displacement gives the force
(Level 2, *Single-molecule mechanics*).

| Motor | Step per ATP | $F_{max} = 83/d$ | Measured stall force | Work at stall |
|---|---|---|---|---|
| Kinesin-1 | 8 nm | about 10 pN | about 6 pN (5-7) | about 48 pN·nm, ≈ 60% |
| Myosin V (a two-legged myosin that hauls cargo along actin) | 36 nm | about 2.3 pN | about 2.5-3 pN | about 90-110 pN·nm, ≈ all |
| ATP synthase F₁ (Level 3) | 120° | | torque about 40 pN·nm | ≈ 84 pN·nm, ≈ all |

A short step buys a large force; a long step buys speed at low force. Myosin V converts essentially all of an ATP's free
energy into work at stall (within the uncertainty in both numbers); kinesin stalls earlier, because near stall it
starts to slip and take backward steps.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Force × step ≤ ATP free energy.** A motor's step size sets its maximum force: about 80 pN·nm divided by the step.
That single inequality explains why kinesin (8 nm) pulls with several piconewtons and myosin V (36 nm) with only two or three.`,
    },
    {
      kind: 'text',
      md: `**The mechanochemical cycle.** A motor runs around a closed loop of states. A typical one:

1. ATP binds (the motor may grip or release the track as a result).
2. ATP is hydrolysed to ADP and phosphate, still bound.
3. Phosphate is released, usually with a large shape change: the force-producing step.
4. ADP is released, and the motor waits for the next ATP.

Each chemical step is coupled to a mechanical one: binding the track, swinging, letting go. Because the cell holds ATP far
from equilibrium, the loop runs overwhelmingly one way. In a **tightly coupled** motor, one turn of the loop is one ATP and
one step; kinesin was shown to be like this.`,
    },
    {
      kind: 'text',
      md: `**Why load slows a motor.** Somewhere in the cycle is a transition that moves the load forward by a distance $d^‡$.
Against a force $F$ that transition costs $Fd^‡$ extra, so by the Boltzmann factor its rate falls to $k_0e^{-Fd^‡/kT}$. As
the load rises this step becomes the bottleneck and the speed drops, until forward and backward steps balance at stall.
Which step is load-dependent is something experiments can find: for kinesin, higher loads slow a transition just after
ATP binds, which shows up as a higher apparent Michaelis constant for ATP (the ATP concentration at which the motor runs
at half its top speed).`,
    },
    {
      kind: 'text',
      md: `**Power stroke or ratchet?** Two pictures of how chemistry makes motion:

- **Power stroke:** a shape change driven by the chemistry swings part of the motor and drags the load with it, like an
  oar. Myosin's lever arm is the classic example.
- **Brownian ratchet:** thermal motion moves the part back and forth, and a chemical step locks it in whenever it lands
  forward, like the polymerising filament of the previous unit. Kinesin's free head diffuses forward and is captured by
  the next binding site.

Real motors mix both. Neither cheats physics: Smoluchowski and Feynman showed that a ratchet at a single temperature, with
no energy supplied, cannot produce net motion. The ATP held far from equilibrium is what breaks the symmetry.`,
    },
    {
      kind: 'text',
      md: `**Processivity and duty ratio.** The **duty ratio** $r$ of a motor head is the fraction of its cycle it spends bound
to the track. A **processive** motor takes many steps before falling off; for a two-headed motor that means each head must
be bound more than half the time ($r > 0.5$), so one is always down. Kinesin-1 takes about 100 steps per run (about 1 µm),
myosin V runs about 2 µm. Muscle myosin II has a duty ratio of only a few percent (estimates span 0.01 to 0.14): a single
molecule lets go almost at once.

A low duty ratio is not a flaw. Non-processive motors work in **teams**, and with $N$ heads each attached a fraction $r$ of
the time, the chance that none is attached is $(1-r)^N$. At $r = 0.05$, twenty heads leave the filament free 36% of the time;
ninety bring it below 1%. Because each head lets go quickly, it does not hold back the others, so large teams move
filaments fast; this is the design of muscle.`,
    },
    { kind: 'media', id: 'ron-vale-molecular-motors-1' },
    {
      kind: 'text',
      md: `**Motors cannot coast.** At the scale of a vesicle, viscosity rules (Level 0, *Life at low Reynolds number*). A
vesicle 50 nm in radius moving at 0.8 µm/s through water feels a drag of $6\\pi\\eta r v \\approx 5 \\times 10^{-4}$ pN, ten
thousand times less than kinesin's stall force, and if the motor lets go it stops in about a nanosecond. There is no
momentum to carry it between steps: every nanometre of motion happens while the motor is pushing.

So why pull with piconewtons? Because the cytoplasm is crowded and gel-like rather than water, cargoes are tethered and
tugged by other motors, and because a step must be decisive against thermal noise: 6 pN over 8 nm is about $12\\,kT$, enough
that a step forward is rarely undone by a thermal kick.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Efficiency" here is mechanical work over the free energy of the ATP spent, measured at a given load. With no load a
motor does no work and its efficiency is zero, even while it runs fastest. Comparing motors fairly means comparing at stall
or at matched loads.`,
    },
  ],
  worked: {
    problem: `Kinesin-1 moves at about 800 nm/s with 8 nm steps and one ATP per step, and stalls at about 6 pN. Take
$\\Delta G_{ATP} = 83$ pN·nm. How many ATP does it burn per second, what is the largest force its energy budget allows, and
what is its efficiency at stall? What power does it deliver when pulling 3 pN at 400 nm/s?`,
    steps: [
      'ATP rate: $800/8 = 100$ steps, so 100 ATP per second.',
      'Maximum force: $F_{max} = 83/8 \\approx 10.4$ pN.',
      'Efficiency at stall: $6 \\times 8 / 83 = 48/83 \\approx 0.58$, about 60%.',
      'Power: $P = Fv = 3 \\times 10^{-12}\\ \\text{N} \\times 400 \\times 10^{-9}\\ \\text{m/s} = 1.2 \\times 10^{-18}$ W.',
    ],
    answer: `100 ATP per second; at most about 10 pN; about 60% efficient at stall. Each motor delivers about an attowatt. A
billion of them would be needed to make a nanowatt, which is roughly why a muscle needs so many myosins.`,
  },
  problems: [
    {
      id: 'max-force',
      make(rng) {
        const step = rng.pick([5, 8, 11, 16, 24, 36])
        const kj = rng.pick([47, 50, 55, 60, 70])
        const dG = kj * PNNM_PER_KJMOL
        const F = dG / step
        return {
          kind: 'numeric',
          prompt: `A motor takes one ${step} nm step per ATP, and ATP hydrolysis is worth ${kj} kJ/mol under the conditions. What is the
largest force, in pN, it could step against? (1 pN·nm $= 10^{-21}$ J; Avogadro's number $6.02 \\times 10^{23}$.)`,
          answer: F,
          unit: 'pN',
          solution: `Per molecule: $${kj} \\times 10^3 / 6.02 \\times 10^{23} = ${fmt(dG * 1e-21)}$ J $= ${fmt(dG)}$ pN·nm. $F_{max} = ${fmt(dG)}/${step} \\approx$ ${num(F)} pN.`,
          hint: 'Convert kJ/mol to pN·nm per molecule first.',
        }
      },
    },
    {
      id: 'efficiency',
      make(rng) {
        const m = rng.pick(MOTORS)
        const dG = rng.pick([80, 85, 90, 100])
        const eff = (m.stall * m.step) / dG
        return {
          kind: 'numeric',
          prompt: `${m.name[0].toUpperCase() + m.name.slice(1)} takes ${m.step} nm per ATP and stalls at ${m.stall} pN. If ATP is worth ${dG} pN·nm
in the assay, what fraction of that free energy becomes work at stall? Give a percentage.`,
          answer: eff * 100,
          unit: '%',
          solution: `Work per step at stall: $${m.stall} \\times ${m.step} = ${fmt(m.stall * m.step)}$ pN·nm. Efficiency $= ${fmt(m.stall * m.step)}/${dG} \\approx$ ${num(eff * 100)}%.${
            eff > 1 ? ' Above 100% means the ATP must be worth more in that assay than assumed, or the stall force is overestimated: a check on the numbers.' : ''
          }`,
        }
      },
    },
    {
      id: 'team-gap',
      make(rng) {
        const r = rng.pick([0.02, 0.05, 0.1])
        const N = rng.pick([5, 10, 20, 50])
        const p = (1 - r) ** N
        return {
          kind: 'numeric',
          prompt: `A filament is driven by ${N} independent myosin II heads, each attached a fraction $r = ${r}$ of the time. What is the
probability, as a percentage, that at a given moment none is attached?`,
          answer: p * 100,
          unit: '%',
          solution: `$(1 - ${r})^{${N}} = ${fmt(1 - r)}^{${N}} \\approx ${fmt(p)}$, or ${num(p * 100)}%.`,
        }
      },
    },
    {
      id: 'team-size',
      make(rng) {
        const r = rng.pick([0.02, 0.05, 0.1])
        const miss = rng.pick([0.1, 0.01])
        const N = Math.ceil(Math.log(miss) / Math.log(1 - r))
        return {
          kind: 'numeric',
          prompt: `Heads with duty ratio ${r} work together. What is the smallest number of heads that keeps the filament gripped at least
${Math.round((1 - miss) * 100)}% of the time?`,
          answer: N,
          unit: 'heads',
          tolerance: 0.01,
          solution: `Need $(1-${r})^N \\le ${miss}$: $N \\ge \\ln ${miss} / \\ln ${fmt(1 - r)} = ${fmt(Math.log(miss) / Math.log(1 - r))}$, so $N = ${N}$.`,
        }
      },
    },
    {
      id: 'cargo-drag',
      make(rng) {
        const rNm = rng.pick([25, 50, 100, 250])
        const v = rng.pick([0.5, 0.8, 2])
        const visc = rng.pick([1, 3, 10])
        const eta = WATER_VISCOSITY_37C * visc
        const F = 6 * Math.PI * eta * rNm * 1e-9 * v * 1e-6 * 1e12
        return {
          kind: 'numeric',
          prompt: `A motor carries a vesicle of radius ${rNm} nm at ${v} µm/s through a fluid ${visc === 1 ? 'as viscous as water' : `${visc} times as viscous as water`}
(water at 37 °C: 0.69 mPa·s). What drag force, in pN, must the motor overcome? Use $F = 6\\pi\\eta r v$.`,
          answer: F,
          unit: 'pN',
          solution: `$\\eta = ${fmt(eta)}$ Pa·s. $F = 6\\pi \\times ${fmt(eta)} \\times ${fmt(rNm * 1e-9)} \\times ${fmt(v * 1e-6)} = ${fmt(F * 1e-12)}$ N $=$ ${num(F)} pN,
${F < 0.6 ? 'far below' : 'still below'} a kinesin's 6 pN stall force.`,
        }
      },
    },
    {
      id: 'load-slowdown',
      make(rng) {
        const F = rng.pick([1, 2, 4, 6])
        const d = rng.pick([1, 2, 3, 4])
        const factor = Math.exp((F * d) / KT)
        return {
          kind: 'numeric',
          prompt: `In a motor's cycle, one transition moves the load ${d} nm forward. Against a load of ${F} pN, by what factor is that
transition slowed? Use the Boltzmann factor and $kT = ${KT}$ pN·nm.`,
          answer: factor,
          unit: '×',
          solution: `The rate is multiplied by $e^{-Fd^‡/kT} = e^{-${F} \\times ${d}/${KT}} = e^{-${fmt((F * d) / KT)}}$, so it is slower by a factor of ${num(factor)}.`,
        }
      },
    },
    {
      id: 'atp-rate',
      make(rng) {
        const m = rng.pick([
          { name: 'kinesin-1', step: 8, v: rng.pick([400, 800, 1000]) },
          { name: 'myosin V', step: 36, v: rng.pick([300, 400, 500]) },
        ])
        const n = m.v / m.step
        return {
          kind: 'numeric',
          prompt: `A single ${m.name} molecule moves at ${m.v} nm/s with ${m.step} nm steps, one ATP per step. How many ATP does it hydrolyse per
second?`,
          answer: n,
          unit: 'ATP/s',
          solution: `$${m.v}/${m.step} \\approx$ ${num(n)} ATP per second.`,
        }
      },
    },
    {
      id: 'processive-rule',
      make() {
        return {
          kind: 'choice',
          prompt: 'A two-headed motor must carry a vesicle alone for hundreds of steps. What must be true of each head?',
          options: [
            'It must stay bound to the track for more than half of its cycle, so that one head is always attached.',
            'It must have a step longer than 30 nm, so that it reaches the next site before diffusing away.',
            'It must bind ATP more tightly than any other motor, so that it never runs out of fuel.',
            'It must hydrolyse two ATP per step, one for each head.',
          ],
          correct: 0,
          solution: `Processivity needs a duty ratio above 0.5 per head and coordination between the heads so one lets go only after the other
binds. Kinesin (8 nm) is processive with a short step; myosin II, with a few percent duty ratio, is not.`,
        }
      },
    },
    {
      id: 'stroke-or-ratchet',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which description is a Brownian ratchet rather than a power stroke?',
          options: [
            'A detached motor head diffuses back and forth, and binding to the track ahead locks in the forward position.',
            'Phosphate release swings a lever arm through a large angle, dragging the attached filament.',
            'A shaft is forced to rotate by the shape change of the ring around it.',
            'A protein contracts like a spring when ATP binds, pulling its two ends together.',
          ],
          correct: 0,
          solution: 'In a ratchet thermal motion does the moving and chemistry does the selecting. In a power stroke the chemistry drives the motion directly. Most real motors combine both.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: '≈ −47 kJ/mol in E. coli; ≈ −70 kJ/mol in recovering muscle; ≈ 20 kT.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do molecular motors move on cytoskeletal filaments?"',
      url: 'https://book.bionumbers.org/how-fast-do-molecular-motors-move-on-cytoskeletal-filaments/',
      detail: 'Kinesin 800 nm/s in vitro (BNID 101506), 8 nm steps, ≈ 100 steps/s, one ATP per step, ≈ 20 kT, ≈ 5 pN at 50% efficiency; released after ≈ 100 steps.',
    },
    {
      title: 'BioNumbers BNID 109127: kinesin stall force',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109127',
      detail: '≈ 6 pN (Block et al., PNAS 2003).',
    },
    {
      title: 'BioNumbers BNID 112209: unitary stall forces',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112209',
      detail: 'Kinesins ≈ 5-7 pN.',
    },
    {
      title: 'BioNumbers BNID 112202: load at which kinesin walks backwards',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112202',
      detail: '> 7 pN; opposing force increases the probability of rearward steps.',
    },
    {
      title: 'BioNumbers BNID 104757: stall force of myosin V',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104757',
      detail: '2.5 ± 0.5 pN (Mehta et al., Nature 1999).',
    },
    {
      title: 'Mehta, "Myosin learns to walk", J. Cell Sci. 114, 1981 (2001)',
      url: 'https://biophys.w3.kanazawa-u.ac.jp/References/Myosin%20V/Mehta-Review-2001.pdf',
      detail: 'Duty ratio = fraction of cycle strongly bound; processivity needs > 0.5 per head; myosin V ≈ 36 nm stride, stall 3.0 ± 0.3 pN, run length 2.4 µm.',
    },
    {
      title: 'Kincaid & King, "Motors and their tethers: the role of secondary binding sites in processive motility", Cell Cycle (2006)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1850974',
      detail: 'Myosin II duty ratio ≈ 0.01-0.14; kinesin-1 heads bound > 50% of the time.',
    },
    {
      title: 'Finer, Simmons & Spudich, "Single myosin molecule mechanics: piconewton forces and nanometre steps", Nature 368, 113 (1994)',
      url: 'https://www.scilit.net/publications/73d0eafd33fba5c7e43ac636bfbbb6ff',
      detail: 'Steps averaging 11 nm; isometric force transients 3-4 pN.',
    },
    {
      title: 'Schnitzer & Block, "Kinesin hydrolyses one ATP per 8-nm step", Nature 388, 386 (1997)',
      url: 'https://ideas.repec.org/a/nat/nature/v388y1997i6640d10.1038_41111.html',
      detail: 'One ATP per 8 nm step at low load; ≈ 100 steps per run.',
    },
    {
      title: 'Visscher, Schnitzer & Block, "Single kinesin molecules studied with a molecular force clamp", Nature 400, 184 (1999)',
      url: 'https://ideas.repec.org/a/nat/nature/v400y1999i6740d10.1038_22146.html',
      detail: 'Tight coupling across loads; load raises the apparent Michaelis-Menten constant; a load-dependent transition after ATP binding.',
    },
    {
      title: 'Noji et al. and Kinosita et al. (F₁ rotation), as summarised in the course topic l3-atp-synthase',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1692765',
      detail: 'Torque ≈ 40 pN·nm, 120° steps, work per step ≈ 80 pN·nm, near 100% efficiency.',
    },
    {
      title: 'Wikipedia: Myosin',
      url: 'https://en.wikipedia.org/wiki/Myosin',
      detail: 'Over 40 human myosin genes.',
    },
    {
      title: 'Wikipedia: Kinesin',
      url: 'https://en.wikipedia.org/wiki/Kinesin',
      detail: 'More than 40 kinesins in mammals, at least 14 families; one ATP per step; first identified in 1985 (Vale, Reese & Sheetz) from squid giant axon.',
    },
    {
      title: 'Wikipedia: Axonal transport',
      url: 'https://en.wikipedia.org/wiki/Axonal_transport',
      detail: 'Fast anterograde transport of vesicles 50-400 mm/day (about 0.6-4.6 µm/s), by kinesin.',
    },
    {
      title: 'Wikipedia: Brownian ratchet',
      url: 'https://en.wikipedia.org/wiki/Brownian_ratchet',
      detail: 'Smoluchowski (1912) and Feynman (1962): no net motion at a single temperature; Brownian motors run on chemical potentials.',
    },
    { title: 'Howard, Mechanics of Motor Proteins and the Cytoskeleton (Sinauer, 2001)', detail: 'Ch. 13-16: motor mechanochemistry, duty ratio and processivity, force-dependent rates, crossbridge models.' },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 10, Enzymes and molecular machines (mechanochemical cycles, Brownian ratchets, load dependence).' },
  ],
}
