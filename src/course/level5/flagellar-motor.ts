import { fmt, num } from '../answers'
import { ELEMENTARY_CHARGE, ROOM_TEMPERATURE, kT_pNnm } from '../constants'
import type { Topic } from '../types'

/** Energy of one elementary charge crossing 1 mV, in pN·nm (e × 1 mV = 0.1602 pN·nm). */
const PNNM_PER_MV = (ELEMENTARY_CHARGE * 1e-3) / 1e-21
/** kT at room temperature, pN·nm (most motor measurements are made near 23 °C). */
const KT_ROOM = kT_pNnm(ROOM_TEMPERATURE)
/** E. coli stall torque, pN·nm (Reid et al. 2006, via Sowa & Berry 2008: 1260 ± 190). */
const TORQUE_ECOLI = 1260
/** Protons per revolution, Streptococcus (Meister, Lowe & Berg 1987, via Berg 2003 and Sowa & Berry 2008). */
const PROTONS_PER_REV = 1200
/** Steps per revolution (Sowa et al. 2005, via Sowa & Berry 2008). */
const STEPS = 26
/** Flagellin subunits per µm of filament (Renault et al. 2017: about 2130 per µm). */
const SUBUNITS_PER_UM = 2130

const energyPerProton = (mV: number) => mV * PNNM_PER_MV

export const flagellarMotor: Topic = {
  id: 'l5-flagellar-motor',
  level: 5,
  unit: 'swimming',
  title: 'The bacterial flagellar motor',
  summary:
    'A wheel 45 nm across, turned by protons crossing the membrane: about 1260 pN·nm of torque, a few hundred revolutions per second, 26 steps per turn, and a gearbox that reverses when CheY-P binds.',
  prereqs: ['l5-motor-principles', 'l3-chemiosmosis'],
  minutes: 25,
  why: `For a long time biologists assumed that nothing in a living thing could turn continuously like a wheel on an axle.
The bacterial flagellar motor does exactly that: a rotor spins inside a ring of stators, driven by protons flowing down the
same membrane battery that powers ATP synthase. It is the best-measured molecular machine there is, and the reason a
bacterium can swim, steer and find food.`,
  body: [
    {
      kind: 'text',
      md: `*E. coli*, the gut bacterium that biology uses as its standard cell, is a rod about 2 µm long and 1 µm wide. The
scanning electron micrograph below (a real image, made by bouncing electrons off the cell surface) shows a few of them on
glass. Some carry long thin threads: **flagella** (singular flagellum), the propellers this topic is about.`,
    },
    { kind: 'media', id: 'ecoli-sem-niaid' },
    {
      kind: 'text',
      md: `An *E. coli* cell swims by turning, on average, **four** of these helical filaments. Each is about 20 nm thick and
roughly 10 µm long, several times the length of the cell. At low Reynolds number (Level 0) a rigid helix that rotates
pushes on the water the way a corkscrew pushes into a cork, and because it never retraces its shape, it escapes Purcell's
scallop theorem.

At the base of each filament, buried in the **cell envelope** (the inner membrane, a thin wall of cross-linked sugar
chains, and in *E. coli* an outer membrane), sits the **motor**. It is about 45 nm across and weighs about 11 MDa (one
dalton is the mass of a hydrogen atom, so this is 11 million of them, a few hundred average proteins' worth). It is
built from about 13 different proteins, with roughly 25 more needed to make and assemble it. The animation below (a
drawing, not footage) shows its parts and how they turn.`,
    },
    { kind: 'media', id: 'flagellar-motor-stewart-lab' },
    {
      kind: 'text',
      md: `**The parts, from the outside in.**

| Part | What it is | Numbers |
|---|---|---|
| Filament | The propeller: a hollow tube of one protein, **flagellin**, in 11 rows | Up to ~20,000 subunits; ~2130 per µm |
| Hook | A short flexible coupling, a universal joint | About 55 nm long |
| Rotor | Rings in the inner membrane (MS ring) and cytoplasm (C ring) | MS ring ~26 FliF; C ring 23-26 FliG, 32-36 FliM, about 4 FliN per FliM |
| Stators | Ion channels anchored to the cell wall that push on the rotor | Up to ~11 units in *E. coli* |

The protein names are gene names: *fli* stands for flagellum and *mot* for motility, and the last capital letter tells
the genes apart. FliF builds the ring in the membrane; FliG, FliM and FliN build the
C ring that hangs below it in the cytoplasm.

The **stators** are made of two proteins, MotA and MotB. Protons pass through them from outside to inside and, on the
way, make them push on the FliG ring of the rotor. In 2020 two cryo-EM structures (images of frozen
molecules from an electron microscope, Level 2) showed that each stator unit is a ring of
**five** MotA around **two** MotB (earlier biochemistry had suggested four). One proposed mechanism, not yet settled, is
that the MotA ring itself turns a little with each proton and drives the large rotor like a small gear meshing with a big
one.`,
    },
    {
      kind: 'text',
      md: `**The fuel.** The motor is driven by the proton-motive force $\\Delta p$ of the previous level. In *E. coli* it is about
150-170 mV, so one proton crossing releases

$$e\\,\\Delta p = 0.15\\ \\text{eV} \\approx 24\\ \\text{pN·nm} \\approx 6\\,kT.$$

That is a much smaller packet than one ATP (about $20\\,kT$), and it is continuously adjustable with the voltage. Some
bacteria, such as *Vibrio* (a genus of marine bacteria that includes the cholera germ), run the same kind of motor on
sodium ions instead.

**Torque and speed.** Torque is the turning effect of a force: force times its distance from the axis, here in
piconewtons times nanometres (pN·nm). It is measured by gluing a plastic bead to a stub of filament, watching it spin, and
calculating the drag the water exerts on it. Speeds are in hertz (Hz), here revolutions per second:

| Quantity | Value |
|---|---|
| Stall torque (torque when held still), *E. coli* | about **1260 pN·nm** |
| Torque per stator unit (1 µm bead) | about 150 pN·nm |
| Zero-load speed, *E. coli* proton motor | about **300 Hz** |
| Typical speed in a swimming cell | on the order of 100 Hz |
| Fastest ever recorded, *Vibrio alginolyticus* sodium motor, 37 °C | **1700 Hz** |

For comparison, ATP synthase's F1 motor turns against about 40 pN·nm (Level 3). The flagellar motor delivers some 30 times
the torque, with a dozen stators pushing on a rotor several times wider.`,
    },
    {
      kind: 'text',
      md: `The **torque-speed curve** has a striking shape. From stall up to a "knee" at a few hundred hertz the torque is nearly
constant; beyond the knee it falls steeply and almost linearly to zero. In the plateau the motor is limited by the load:
the protons have plenty of time, and speed is set by thermodynamics (the ion-motive force). Past the knee, the chemical
steps themselves cannot keep up. Swimming cells run their motors close to the knee, which is where the power output is
greatest.`,
    },
    {
      kind: 'check',
      prompt: `A motor is turning freely. A second motor twists hard against a clamp that keeps it still. Which delivers
zero mechanical power to its load?`,
      explanation: `The clamped motor. Torque measures the twist it exerts, but work also requires an angle turned. No angle
means no work on the clamp, however large the torque.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `*E. coli* motor: **45 nm** across, **~11 stators**, stall torque **~1260 pN·nm**, zero-load speed **~300 Hz**,
**26 steps** per revolution. Each proton is worth about **24 pN·nm** at 150 mV. The sodium motor of *Vibrio* holds the speed
record: **1700 Hz**.`,
    },
    {
      kind: 'text',
      md: `**The energy budget, honestly.** The work done in one revolution against a torque $\\tau$ is $W = 2\\pi\\tau$ (torque
times angle in radians). For *E. coli*, $2\\pi \\times 1260 \\approx 7900$ pN·nm. If $N$ protons cross per revolution, the
energy supplied is $N e \\Delta p$, so the efficiency is

$$\\eta = \\frac{2\\pi\\tau}{N\\,e\\,\\Delta p}.$$

Here the textbooks run into a real gap. The proton flux through a single motor has been estimated only once: about
**1200 protons per revolution**, measured in *Streptococcus* (a round bacterium) in 1987 by watching how fast a dense suspension of swimming
cells changed the pH when their motors were jammed. It has never been measured in *E. coli*. Combining the *Streptococcus*
count with the *E. coli* torque gives an efficiency of only about 27%. A tightly coupled motor running near stall should
approach 100%, which at 1260 pN·nm would need only about 330 protons per turn. Berg's 2003 estimate of about 90% used a
torque of 4600 pN·nm from an optical-trap experiment that is now considered unreliable (the trap had been calibrated
without the cell body nearby). The efficiency of the flagellar motor is
therefore not pinned down; the missing number is the proton flux in the species whose torque we know best.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"1000 protons per revolution" is a single measurement in a different species from the one whose torque is quoted,
so efficiencies built from it carry a large uncertainty. Energy conservation still gives firm bounds: each proton at
150 mV can supply at most 24 pN·nm, so a stator pushing with 150 pN·nm can move the rotor at most $24/150 \\approx 0.16$
rad, about 9°, per proton.`,
    },
    {
      kind: 'text',
      md: `**Steps.** Slow the motor right down (few stators, low ion-motive force) and it moves in discrete steps: **26 per
revolution**, about 13.8° each, matching the number of FliG subunits that form the rotor's track. With 26 steps and about
9° at most per ion, each step must use more than one ion, or several stators must share the work; which it is remains open.

**Stators come and go.** Stators are not fixed parts. MotB fused to green fluorescent protein (a glowing tag, Level 2) shows about 22 copies at a motor
(consistent with about 11 stator units of two MotB each) exchanging with a pool of about 200 in the membrane on a timescale
of minutes. Restore stator proteins to a mutant whose motors are stalled and the speed climbs in up to 11 or 12 equal
increments, one per stator arriving. When the load rises, more stators bind: the motor adjusts its own gear to the job.`,
    },
    {
      kind: 'text',
      md: `**Reversing.** Seen from outside the cell, looking down the filament, the motor turns counterclockwise (CCW) by
default. The filaments then wrap into one bundle behind the cell and it swims smoothly: a **run**. When the signalling
protein **CheY** carries a phosphate group (written CheY-P; adding a phosphate is how many proteins are switched on, Level 4)
and binds FliM in the C ring, the motor flips to clockwise (CW). A filament turning
CW leaves the bundle and changes its helical shape, and the cell **tumbles** and points somewhere new. Motors switch about
once a second under normal conditions, and the switch is extraordinarily steep: measured in single cells, the fraction of
time spent CW follows CheY-P with a Hill coefficient of about **10** (a measure of steepness: 1 for a simple binding
curve, larger for a sharper switch). The next topic, *Chemotaxis*, shows how the cell uses
this switch to steer.`,
    },
    {
      kind: 'text',
      md: `**It builds itself.** The flagellum assembles from the inside out. A protein export machine at its base, itself
powered by the proton-motive force, threads unfolded subunits through a channel only **2 nm** wide, up the hollow core of
the growing structure, to the tip, where they fold and join. A new filament grows at first by about 100 nm per minute
(about 1700 amino acids per second exported), and growth slows as it lengthens, because each subunit has to travel
further up the channel. Purified flagellin alone will even assemble into filaments in a test tube.

Electron cryo-tomography (Level 2: freezing whole cells and imaging them from many angles in an electron microscope)
now shows these motors in place. The clip below is real data, a 3D reconstruction of the complete motor inside a spirochete,
a corkscrew-shaped bacterium:`,
    },
    { kind: 'media', id: 'flagellar-motor-ecT-jensen-2006' },
    {
      kind: 'callout',
      tone: 'key',
      md: `The flagellar motor is a proton turbine geared to a propeller. Torque is roughly constant up to the knee,
reverses smoothly through zero speed, and switches direction when CheY-P binds. Nothing coasts: at low Reynolds number the
cell stops the instant the motor stops, so the motor must turn the whole time the cell swims.`,
    },
  ],
  worked: {
    problem: `An *E. coli* flagellar motor produces a stall torque of 1260 pN·nm with a proton-motive force of 150 mV. (a) How
much work does it do per revolution near stall? (b) If it used 1200 protons per revolution (the *Streptococcus*
measurement), what would its efficiency be? (c) How many protons per revolution would a perfectly efficient motor need?`,
    steps: [
      `Work per revolution is torque times angle: $W = 2\\pi\\tau = 2\\pi \\times 1260 \\approx ${fmt(2 * Math.PI * TORQUE_ECOLI)}$ pN·nm.`,
      `Energy per proton: $e\\Delta p = 0.15$ eV. With 1 eV $= 160.2$ pN·nm, that is $${fmt(energyPerProton(150))}$ pN·nm (about ${fmt(energyPerProton(150) / KT_ROOM, 2)} $kT$ at room temperature).`,
      `Energy supplied by 1200 protons: $1200 \\times ${fmt(energyPerProton(150))} \\approx ${fmt(PROTONS_PER_REV * energyPerProton(150))}$ pN·nm.`,
      `Efficiency: $${fmt(2 * Math.PI * TORQUE_ECOLI)} / ${fmt(PROTONS_PER_REV * energyPerProton(150))} \\approx ${fmt((100 * 2 * Math.PI * TORQUE_ECOLI) / (PROTONS_PER_REV * energyPerProton(150)), 2)}\\%$.`,
      `At 100% efficiency the protons supply exactly the work: $N = ${fmt(2 * Math.PI * TORQUE_ECOLI)} / ${fmt(energyPerProton(150))} \\approx ${fmt((2 * Math.PI * TORQUE_ECOLI) / energyPerProton(150))}$.`,
    ],
    answer: `About 7900 pN·nm per turn; an efficiency near 27% if 1200 protons were used; about 330 protons per turn for a
perfect motor. Either the *E. coli* motor is far less efficient than F1, or it uses far fewer protons than the one
*Streptococcus* measurement suggests. Settling that needs the proton flux measured in *E. coli*.`,
  },
  problems: [
    {
      id: 'work-per-turn',
      make(rng) {
        const torque = rng.pick([1100, 1200, 1260, 1300, 2700])
        const W = 2 * Math.PI * torque
        return {
          kind: 'numeric',
          prompt: `A flagellar motor turns against a constant torque of ${torque} pN·nm. How much work does it do in one full
revolution, in pN·nm?`,
          answer: W,
          unit: 'pN·nm',
          solution: `One revolution is $2\\pi$ radians, so $W = 2\\pi\\tau = 2\\pi \\times ${torque} \\approx$ ${num(W)} pN·nm.`,
          hint: 'Work is torque times angle, with the angle in radians.',
        }
      },
    },
    {
      id: 'energy-per-ion',
      make(rng) {
        const mV = rng.pick([120, 140, 150, 160, 170, 180])
        const inKT = rng.next() < 0.5
        const E = energyPerProton(mV)
        const answer = inKT ? E / KT_ROOM : E
        return {
          kind: 'numeric',
          prompt: inKT
            ? `A bacterium's proton-motive force is ${mV} mV. How many $kT$ does one proton release as it crosses the membrane
at room temperature ($kT = ${fmt(KT_ROOM)}$ pN·nm; 1 eV $= 160.2$ pN·nm)?`
            : `A bacterium's proton-motive force is ${mV} mV. How much energy, in pN·nm, does one proton release as it
crosses the membrane? (1 eV $= 160.2$ pN·nm.)`,
          answer,
          unit: inKT ? 'kT' : 'pN·nm',
          solution: `$e\\Delta p = ${mV / 1000}$ eV $= ${mV / 1000} \\times 160.2 = ${fmt(E)}$ pN·nm${inKT ? `, and $${fmt(E)} / ${fmt(KT_ROOM)} \\approx$ ${num(answer)} $kT$` : ''}. Compare one ATP, about $20\\,kT$.`,
        }
      },
    },
    {
      id: 'efficiency',
      make(rng) {
        const torque = rng.pick([1260, 1300, 2700])
        const N = rng.pick([800, 1000, 1200])
        const mV = rng.pick([150, 170])
        const eff = (100 * 2 * Math.PI * torque) / (N * energyPerProton(mV))
        return {
          kind: 'numeric',
          prompt: `Suppose a flagellar motor near stall exerts ${torque} pN·nm of torque and passes ${N} protons per
revolution, with a proton-motive force of ${mV} mV. What is its efficiency, in percent? (1 eV $= 160.2$ pN·nm.)`,
          answer: eff,
          unit: '%',
          solution: `Work per turn: $2\\pi \\times ${torque} = ${fmt(2 * Math.PI * torque)}$ pN·nm. Energy in: $${N} \\times ${mV / 1000} \\times 160.2 = ${fmt(N * energyPerProton(mV))}$ pN·nm.
Efficiency $= ${fmt(2 * Math.PI * torque)} / ${fmt(N * energyPerProton(mV))} \\approx$ ${num(eff)}%.${eff > 100 ? ' Above 100% is impossible, so these numbers cannot all be right: the motor must use more protons than assumed.' : ''}`,
        }
      },
    },
    {
      id: 'minimum-protons',
      make(rng) {
        const torque = rng.pick([1000, 1260, 1500, 2700])
        const mV = rng.pick([120, 150, 170, 200])
        const N = (2 * Math.PI * torque) / energyPerProton(mV)
        return {
          kind: 'numeric',
          prompt: `Energy conservation sets a floor on how many protons a motor must use. A motor delivers ${torque} pN·nm of
torque with a proton-motive force of ${mV} mV. What is the smallest number of protons per revolution that could power it?
(1 eV $= 160.2$ pN·nm.)`,
          answer: N,
          unit: 'protons',
          solution: `At 100% efficiency, $N e\\Delta p = 2\\pi\\tau$, so $N = 2\\pi \\times ${torque} / (${mV / 1000} \\times 160.2) = ${fmt(2 * Math.PI * torque)} / ${fmt(energyPerProton(mV))} \\approx$ ${num(N)}.
A lower proton-motive force means more protons for the same work.`,
        }
      },
    },
    {
      id: 'angle-per-ion',
      make(rng) {
        const mV = rng.pick([120, 150, 180])
        const perStator = rng.pick([100, 150, 200])
        const rad = energyPerProton(mV) / perStator
        const deg = (rad * 180) / Math.PI
        return {
          kind: 'numeric',
          prompt: `One stator unit pushes the rotor with a torque of ${perStator} pN·nm, and each proton through it releases
$e\\Delta p$ with $\\Delta p = ${mV}$ mV. What is the largest angle, in degrees, that one proton can turn the rotor?
(1 eV $= 160.2$ pN·nm.)`,
          answer: deg,
          unit: '°',
          solution: `Work done $= \\tau\\theta$ cannot exceed the energy supplied: $\\theta_{\\max} = e\\Delta p/\\tau = ${fmt(energyPerProton(mV))} / ${perStator} = ${fmt(rad)}$ rad $=$ ${num(deg)}°.
${
            deg < 13
              ? 'The observed step is about 13.8° (26 per turn), bigger than this, so with these numbers a step cannot be driven by a single proton through one stator.'
              : 'Here one proton could just cover an observed step of about 13.8° (26 per turn); at the measured values (about 150 mV and 150 pN·nm per stator) it could not.'
          }`,
        }
      },
    },
    {
      id: 'proton-current',
      make(rng) {
        const hz = rng.pick([100, 300, 1700])
        const N = rng.pick([1000, 1200])
        const perSecond = hz * N
        const pA = (perSecond * ELEMENTARY_CHARGE) / 1e-12
        return {
          kind: 'numeric',
          prompt: `A motor turning at ${hz} Hz passes ${N} ions per revolution. What electric current flows through it, in
picoamperes? ($e = 1.602 \\times 10^{-19}$ C.)`,
          answer: pA,
          unit: 'pA',
          solution: `Ions per second: $${hz} \\times ${N} = ${fmt(perSecond)}$. Current $= ${fmt(perSecond)} \\times 1.602 \\times 10^{-19} = ${fmt(perSecond * ELEMENTARY_CHARGE)}$ A $=$ ${num(pA)} pA.
Even at the record 1700 Hz, 1200 ions per turn would be only about 0.3 pA, roughly ten times less than a typical single ion channel carries: one reason the motor's flux has never been measured directly.`,
        }
      },
    },
    {
      id: 'step-angle',
      make(rng) {
        const steps = rng.pick([STEPS, 34, 52])
        const deg = 360 / steps
        return {
          kind: 'numeric',
          prompt: `A rotary motor moves in ${steps} equal steps per revolution. How many degrees is each step?${steps === STEPS ? ' (This is what is seen in the *E. coli* motor.)' : ''}`,
          answer: deg,
          unit: '°',
          solution: `$360° / ${steps} \\approx$ ${num(deg)}°.${steps === STEPS ? ' Twenty-six matches the number of FliG subunits that line the rotor, suggesting the stators step along that ring.' : ''}`,
        }
      },
    },
    {
      id: 'filament-subunits',
      make(rng) {
        const L = rng.pick([2, 5, 8, 10])
        const n = L * SUBUNITS_PER_UM
        return {
          kind: 'numeric',
          prompt: `A flagellar filament holds about ${SUBUNITS_PER_UM} flagellin subunits per micrometre. How many subunits make
up a filament ${L} µm long?`,
          answer: n,
          unit: 'subunits',
          solution: `$${L} \\times ${SUBUNITS_PER_UM} =$ ${num(n)} subunits, every one exported through the 2 nm channel and added at the tip.`,
        }
      },
    },
    {
      id: 'cheY-switch',
      make() {
        return {
          kind: 'choice',
          prompt: 'In *E. coli*, what happens when phosphorylated CheY binds the C ring of a flagellar motor?',
          options: [
            'The motor switches from counterclockwise to clockwise, its filament leaves the bundle, and the cell tumbles.',
            'The motor stops, because CheY-P blocks protons from passing through the stators.',
            'The motor speeds up, so the cell swims faster toward food.',
            'The filament detaches from the hook and a new one has to be grown.',
          ],
          correct: 0,
          solution: `CheY-P binding to FliM flips the motor to clockwise rotation. A clockwise filament leaves the bundle and
changes its helical form, so the cell tumbles and reorients. The response is very steep (Hill coefficient about 10).`,
        }
      },
    },
    {
      id: 'torque-plateau',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does the flagellar motor deliver almost the same torque at 10 Hz as at 150 Hz, but much less at 280 Hz?',
          options: [
            'Below the knee the ion steps have time to complete, so torque is set by the ion-motive force; above it the steps cannot keep up and torque falls.',
            'Below the knee the filament is too stiff to bend, so the load is constant; above it the filament bends and slips.',
            'Only one stator works at low speed and all of them at high speed, so torque per stator changes.',
            'At high speed the cell runs out of ATP, which the motor needs to keep turning.',
          ],
          correct: 0,
          solution: `In the plateau the motor is limited by the mechanical load and the ion-motive force, a thermodynamic quantity.
Past the knee, rates of the chemical transitions (which depend on temperature and on hydrogen versus deuterium) are what
limit it, and torque drops towards zero at about 300 Hz. The motor uses protons, not ATP.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Sowa & Berry, "Bacterial flagellar motor", Quarterly Reviews of Biophysics 41:103-132 (2008)',
      url: 'https://groups.physics.ox.ac.uk/molecularmotors/pdfs%20of%20papers/QRB%20Sowa%20BFM%20review%202008.pdf',
      detail:
        '≈45 nm diameter, ≈11 MDa, ≈13 proteins plus ≈25 for assembly; FliF ≈26, FliG 23-26, FliM 32-36, FliN 4×; hook and filament 11 protofilaments; ion ≈6 kT vs ATP ≈20 kT; IMF ≈150 mV; 1200 H⁺ per revolution (Meister et al. 1987, Streptococcus, 20-60 Hz), the only flux measurement; 1700 Hz Vibrio at 37 °C ≈0.3 pA; stall torque 1260 ± 190 pN·nm (Reid et al. 2006), earlier tethered-cell 1300 ± 50; Streptococcus ≈2700; optical-trap estimate probably unreliable; plateau to a knee then linear fall; motors near the knee in swimming cells (maximum power); up to 11-12 stators by resurrection; 22 GFP-MotB per motor, pool ≈200 exchanging over minutes; zero-load ≈300 Hz independent of stator number; 26 steps per revolution (13.7°); ≈150 pN·nm per stator; upper bound ≈10° per ion; switching about every second; CheY-P Hill coefficient ≈10.',
    },
    {
      title: 'Berg, "The rotary motor of bacterial flagella", Annual Review of Biochemistry 72:19-54 (2003)',
      url: 'https://scispace.com/pdf/the-rotary-motor-of-bacterial-flagella-2hpi24ymyf.pdf',
      detail:
        'Four filaments on average; hook 55 nm; Δp ≈ −170 mV for E. coli at pH 7; crude efficiency estimate ≈90% using 4600 pN·nm and 1200 protons per revolution, "the proton flux has not been measured in E. coli"; single-cell switching Hill coefficient 10.3 (Cluzel et al. 2000).',
    },
    {
      title: 'Homma & Kojima, "The periplasmic domain of the ion-conducting stator of bacterial flagella regulates force generation", Frontiers in Microbiology 13 (2022)',
      url: 'https://www.frontiersin.org/journals/microbiology/articles/10.3389/fmicb.2022.869187/full',
      detail:
        '2020 cryo-EM: five MotA around a MotB dimer; proposed rotation of the MotA ring against the rotor; about a dozen (around eleven) stators; more stators as load increases; Vibrio up to ≈1700 Hz vs ≈300 Hz for E. coli and Salmonella.',
    },
    {
      title: 'Turner, Ryu & Berg, "Real-time imaging of fluorescent flagellar filaments", J. Bacteriol. 182:2793 (2000)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC101988',
      detail: 'Filaments several µm long, ≈20 nm in diameter; rotation on the order of 100 Hz; a tumble can result from one filament changing direction; polymorphic transformations normal → semicoiled → curly 1.',
    },
    {
      title: 'Renault et al., "Bacterial flagella grow through an injection-diffusion mechanism", eLife 6:e23136 (2017)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5386592',
      detail: 'Initial growth ≈1700 amino acids/s (≈100 nm/min in real time), slowing with length; up to ≈20,000 subunits, ≈2130 per µm; 2 nm channel; export driven by the proton-motive force.',
    },
    {
      title: 'Wikipedia, "Flagellar motor"',
      url: 'https://en.wikipedia.org/wiki/Flagellar_motor',
      detail: 'Filament a hollow tube about 20 nm thick; filaments assemble spontaneously in vitro from purified flagellin.',
    },
    {
      title: 'Kinosita et al. (2000), "A rotary molecular motor that can work at near 100% efficiency", Phil. Trans. R. Soc. B 355:473',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1692765',
      detail: 'F1 torque ≈40 pN·nm, for comparison (as in the ATP synthase topic).',
    },
  ],
  media: ['flagellar-motor-stewart-lab', 'flagellar-motor-ecT-jensen-2006', 'ecoli-run-tumble-wilson'],
}
