import { fmt, num } from '../answers'
import { BOLTZMANN, ROOM_TEMPERATURE, kT_pNnm } from '../constants'
import type { Topic } from '../types'

/** Viscosity of water at 25 °C, about 0.89 mPa·s (Wikipedia, "Viscosity"). */
const WATER_VISCOSITY_25C = 0.89e-3 // Pa·s

/** kT at 25 °C in pN·nm (about 4.12). */
const KT = kT_pNnm(ROOM_TEMPERATURE)

/** Stokes drag coefficient 6πηa in N·s/m for a bead of radius a in µm. */
const drag = (aMicron: number) => 6 * Math.PI * WATER_VISCOSITY_25C * aMicron * 1e-6

/** Corner frequency κ/(2πγ) in Hz for κ in pN/nm (1 pN/nm = 10⁻³ N/m) and bead radius in µm. */
const corner = (kappa: number, aMicron: number) => (kappa * 1e-3) / (2 * Math.PI * drag(aMicron))

export const singleMolecule: Topic = {
  id: 'l2-single-molecule',
  level: 2,
  unit: 'beyond-the-limit',
  title: 'Single-molecule mechanics: tweezers and traps',
  summary: 'A focused laser holds a bead like a spring of about 0.1 pN/nm; its thermal jiggling calibrates the spring, and its displacement measures piconewton forces and nanometre steps of single motors.',
  prereqs: ['l0-thermal-motion', 'l2-fluorescence'],
  minutes: 20,
  why: `Molecular machines push with a few piconewtons and move in steps of nanometres, both buried in thermal noise of
about 4 pN·nm. Optical tweezers made those forces and steps measurable one molecule at a time, and they are how we know
that kinesin (a motor protein that walks along the cell's tracks) takes 8 nm steps and RNA polymerase (the machine
that copies DNA into RNA) moves one DNA letter at a time. The calibration trick, reading a spring's
stiffness from its Brownian motion, is equipartition from Level 0 turned into an instrument.`,
  body: [
    {
      kind: 'text',
      md: `Inside your cells, protein motors haul cargo along tracks, step by step, like porters on a rope bridge. Each
motor is far too small to see. To learn how hard one pulls and how far each step goes, biologists glue a glass
or plastic bead about a micrometre across onto a single motor, grab the bead with a beam of laser light, and watch the
motor tug against it. The beam acts as a pair of tweezers made of light.

The energy scale of a molecule is $k_BT$. At 25 °C that is $4.1 \\times 10^{-21}$ J, which in the units of molecular
mechanics is

$$k_BT \\approx 4.1\\ \\text{pN·nm}$$

A force of a few piconewtons ($10^{-12}$ N) acting over a few nanometres does a few $k_BT$ of work. ATP hydrolysis (the
cell's standard energy payment, splitting a phosphate off its fuel molecule ATP) in a cell releases about 20 $k_BT$, roughly 80 pN·nm, so a motor converting it into a step of 8 nm can push with at most about 10 pN.
To watch such a machine work, you need a handle that can apply and read piconewtons, and a ruler for nanometres.`,
    },
    {
      kind: 'text',
      md: `**Holding a bead with light.** Light carries momentum: a beam of power $P$ delivers momentum $P/c$ per second. A
transparent bead whose refractive index is higher than water's bends the rays that pass through it, and by Newton's third law
the bead is pushed the other way. In a beam focused through a microscope objective with a high numerical aperture (NA
1.2 to 1.4, meaning it brings light in at steep angles; see the fluorescence topic), the steep rays dominate and the
net force points toward the focus from every direction. Close to the focus the restoring force grows in proportion to the
displacement:

$$F = -\\kappa x$$

The trap is a spring of stiffness $\\kappa$.`,
    },
    {
      kind: 'text',
      md: `Arthur Ashkin at Bell Labs (the research arm of the American telephone company) reported the forces of light on micrometre particles in 1970, built the single-beam trap
in 1986, and in 1987 held living bacteria without harming them; he shared the 2018 Nobel Prize in Physics "for the optical
tweezers and their application to biological systems". Biological traps usually use **infrared** lasers (light just
beyond red, invisible to the eye) near 1064 nm, inside a near-infrared window (about 750 to 1200 nm) that lies between the visible light proteins and pigments absorb and the longer
wavelengths where water's absorption climbs.

How strong is it? Ten milliwatts carry a momentum flux (momentum delivered per second, which is a force) of $0.01/(3 \\times 10^8) = 3.3 \\times 10^{-11}$ N, about 33 pN.
Measured traps give about 1 pN per 10 mW for micrometre beads, so only a few percent of the light's momentum ends up as
restoring force. Stiffness is about 0.16 pN/nm per watt for a 0.5 µm bead, so traps of tens to hundreds of milliwatts give about
**0.01 to 0.1 pN/nm**.`,
    },
    {
      kind: 'text',
      md: `**Calibrating the spring with heat.** A trapped bead is never still: water molecules batter it from every side,
the Brownian motion of Level 0. Its potential energy is $\\tfrac12\\kappa x^2$, and its position spreads out in a
**Gaussian** (bell-curve) distribution with variance $k_BT/\\kappa$. That follows from equipartition (Level 0): each
quadratic term in the energy holds $\\tfrac12 k_BT$ on average:

$$\\tfrac12\\kappa\\langle x^2\\rangle = \\tfrac12 k_BT \\quad\\Rightarrow\\quad \\kappa = \\frac{k_BT}{\\langle x^2\\rangle}$$

Record the bead's position for a few seconds, take the variance, and the stiffness follows. A trap of 0.1 pN/nm lets the bead
wander about $\\sqrt{4.1/0.1} \\approx 6.4$ nm root-mean-square. The method needs no knowledge of the bead's size, shape or the
liquid's viscosity; it does need a position detector calibrated in nanometres, and anything that adds apparent motion
(drift, electronic noise) inflates the variance and makes the trap look softer than it is.`,
    },
    {
      kind: 'media',
      id: 'brownian-beads-pritchard',
      caption: 'Real footage of fluorescent micrometre beads jiggling in water, with no trap. A trapped bead does the same dance, but held in a small region whose size reveals the trap\'s stiffness.',
    },
    {
      kind: 'text',
      md: `**A second calibration: how fast it jiggles.** For something as small as a micrometre bead, water is as thick as
honey is to us: the bead stops dead the instant nothing pushes it, so its momentum (inertia) is irrelevant. Its
velocity is set by the balance of drag, spring and random thermal kicks $\\xi(t)$,
$\\gamma\\,\\dot x = -\\kappa x + \\xi(t)$. Here $\\gamma$ is the **drag coefficient** (drag force per unit speed);
for a sphere it is $\\gamma = 6\\pi\\eta a$ (**Stokes drag**) for a bead of radius $a$ in liquid of viscosity $\\eta$.
A displacement relaxes back in a time $\\tau = \\gamma/\\kappa$, so the bead's motion has a **corner frequency**

$$f_c = \\frac{\\kappa}{2\\pi\\gamma}$$

Split the bead's wobble into fast and slow components, as a sound can be split into high and low notes: the **power
spectrum** says how much of the motion sits at each frequency $f$. Below $f_c$ it is flat; above it, it falls as $1/f^2$
(a curve called a Lorentzian). For a 0.5 µm bead in water ($\\eta =
0.89$ mPa·s at 25 °C), $\\gamma = 4.2 \\times 10^{-9}$ N·s/m and a 0.08 pN/nm trap gives $f_c \\approx 3$ kHz: the bead
forgets where it was within about 50 µs. In Neuman and Block's example a bead 1.2 µm above the **coverslip** (the thin
glass floor of the sample chamber), where the surface
adds drag, showed 2.43 kHz for about 0.08 pN/nm. The detector must record well above $f_c$, typically more than ten times.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A calibrated trap converts **displacement into force**: $F = \\kappa x$. With $\\kappa = 0.1$ pN/nm, a bead pulled 30 nm
from the centre feels 3 pN. Position detectors resolve a few nanometres, and the best systems an ångström, so forces of
tenths of a piconewton and steps of a nanometre become measurable.`,
    },
    {
      kind: 'text',
      md: `**Seeing steps through the noise.** A 6 nm thermal jiggle seems to hide an 8 nm step. But the bead's fluctuations are
fast ($\\tau \\approx 50$ µs), so averaging the position over a time $T \\gg \\tau$ averages about $T/2\\tau$ independent samples.
The noise in the average falls to

$$\\sigma_T \\approx \\sqrt{\\frac{k_BT}{\\kappa}}\\,\\sqrt{\\frac{2\\tau}{T}}$$

For the trap above, averaging over 10 ms cuts 6.4 nm to about 0.6 nm. That is how steps stand out as a staircase.`,
    },
    {
      kind: 'text',
      md: `**What the traps found.** Attach a single motor to the bead, let it walk along its track fixed to the coverslip, and
record the bead. The tracks are the cell's protein filaments: **microtubules** (hollow protein tubes) for kinesin, and
**actin** filaments (thinner twisted strands) for **myosin**, the motor family that also drives muscle. RNA
polymerase's track is DNA itself, whose letters are paired across the double helix, so DNA length is counted in **base
pairs**; in the usual form of DNA (B-DNA) each base pair adds 3.4 Å (an ångström is $10^{-10}$ m) to the length:

| Molecule | Who, or what | Result |
|---|---|---|
| Kinesin on microtubules | Svoboda, Schmidt, Schnapp and Block, 1993 | Discrete **8 nm** steps |
| Myosin V on actin | A two-headed motor that walks without letting go | **36 nm** steps |
| RNA polymerase on DNA | Abbondanzieri, Greenleaf, Shaevitz, Landick and Block, 2005 | Steps of **3.7 ± 0.6 Å**, one base pair (B-DNA rises 3.4 Å per base) |

The polymerase experiment needed two traps holding the DNA and the enzyme between them, a sealed helium-filled enclosure to
remove air-density fluctuations in the beam path (air currents bend light, as heat shimmer above a road does), and an
assisting load of 18 pN: an ångström resolved on a molecule in water. In a **force clamp**, feedback (a computer that
continually measures the bead and nudges the trap, like a thermostat) moves the trap to keep the force constant, so the motor's speed can be measured as a function
of load.`,
    },
    {
      kind: 'text',
      md: `Two relatives cover other ranges. **Magnetic tweezers** pull on a magnetic bead with a magnet, from piconewtons
to nanonewtons, and can twist it with torques above 1000 pN·nm, enough to **supercoil** a DNA molecule (overtwist it until
it coils on itself, like a wrung-out phone cord). **Atomic force microscopy** pulls with a stiffer **cantilever**, a
microscopic diving board with a sharp tip, and suits larger forces, such as unfolding a protein's **domains** (its
separately folded sections) one at a time. Combining traps with single-molecule fluorescence (the previous unit) shows
which molecule is doing the stepping.

Beads are also used without a trap, simply as visible flags on a molecule too small to see. In the clip below a pair of
beads is stuck to the spindle of F₁, part of the enzyme that makes the cell's ATP, which turns like a rotor.`,
    },
    {
      kind: 'media',
      id: 'f1-rotation-twin-beads',
      caption: 'Real footage. Single F₁ motor molecules are fixed to glass, each with a pair of beads on its central spindle. When ATP is added the bead pairs spin: one molecule\'s rotation made visible.',
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The bead measures the whole chain between trap and track: linkers (the tethers joining bead to protein), DNA
handles (stretches of DNA used as tethers) and the protein all stretch. A compliant (stretchy) linker smears a step and shifts the force the motor actually feels, and laser heating can warm the sample. Careful
experiments measure these, so read the methods before trusting a step size.`,
    },
    {
      kind: 'text',
      md: `Level 5 uses these numbers to explain how motors work: the stall force, the energy per step, and why a motor's speed
falls as it pulls harder. Level 3 meets the rotating F₁ motor in the clip above.`,
    },
  ],
  worked: {
    problem: `A 1.0 µm diameter bead in a trap at 25 °C wanders with a root-mean-square displacement of 5.0 nm along $x$. A kinesin
attached to it then pulls it 30 nm from the trap centre. Find the stiffness, the force, the work done against the trap during one
8 nm step at that force (in $k_BT$), and the corner frequency, using $\\eta = 0.89$ mPa·s.`,
    steps: [
      `Stiffness: $\\kappa = k_BT/\\langle x^2\\rangle = 4.12/5.0^2 \\approx 0.165$ pN/nm.`,
      `Force: $F = \\kappa x = 0.165 \\times 30 \\approx 4.9$ pN.`,
      `Work per step: $4.9 \\times 8 \\approx 40$ pN·nm, or $40/4.12 \\approx 9.6\\,k_BT$, about half of the roughly 20 $k_BT$ an ATP supplies.`,
      `Drag: $\\gamma = 6\\pi \\times 0.89 \\times 10^{-3} \\times 0.5 \\times 10^{-6} \\approx 8.4 \\times 10^{-9}$ N·s/m. With $\\kappa = 1.65 \\times 10^{-4}$ N/m,
$f_c = \\kappa/(2\\pi\\gamma) \\approx 3.1$ kHz.`,
    ],
    answer: `$\\kappa \\approx 0.16$ pN/nm, $F \\approx 5$ pN, about $10\\,k_BT$ of work per step, and $f_c \\approx 3$ kHz, so the position
must be sampled at tens of kilohertz to calibrate from the spectrum.`,
  },
  problems: [
    {
      id: 'equipartition',
      make(rng) {
        const rms = rng.pick([3, 4, 5, 8, 10, 15, 20])
        const answer = KT / (rms * rms)
        return {
          kind: 'numeric',
          prompt: `A trapped bead at 25 °C fluctuates with a root-mean-square displacement of ${rms} nm along one axis. Using
equipartition and $k_BT = 4.12$ pN·nm, what is the trap stiffness, in pN/nm?`,
          answer,
          unit: 'pN/nm',
          solution: `$\\kappa = k_BT/\\langle x^2\\rangle = 4.12/${rms}^2 = 4.12/${rms * rms} \\approx$ ${num(answer)} pN/nm.`,
          hint: '½κ⟨x²⟩ = ½kT.',
        }
      },
    },
    {
      id: 'force',
      make(rng) {
        const kappa = rng.pick([0.02, 0.05, 0.08, 0.1, 0.2])
        const x = rng.pick([10, 25, 40, 60, 80])
        const answer = kappa * x
        return {
          kind: 'numeric',
          prompt: `A trap of stiffness ${kappa} pN/nm holds a bead that a motor has pulled ${x} nm from the centre. What force does the
motor exert, in pN?`,
          answer,
          unit: 'pN',
          solution: `$F = \\kappa x = ${kappa} \\times ${x} =$ ${num(answer)} pN.`,
        }
      },
    },
    {
      id: 'rms-from-stiffness',
      make(rng) {
        const kappa = rng.pick([0.01, 0.03, 0.05, 0.1, 0.3, 1])
        const answer = Math.sqrt(KT / kappa)
        return {
          kind: 'numeric',
          prompt: `How large (root-mean-square, along one axis) is the thermal jiggle of a bead in a ${kappa} pN/nm trap at 25 °C, in nm?
Use $k_BT = 4.12$ pN·nm.`,
          answer,
          unit: 'nm',
          solution: `$\\sqrt{k_BT/\\kappa} = \\sqrt{4.12/${kappa}} \\approx$ ${num(answer)} nm. ${
            answer > 8 ? 'Larger than a kinesin step: steps are visible only after averaging.' : 'Stiff traps hold the bead tightly but move it less per piconewton.'
          }`,
        }
      },
    },
    {
      id: 'corner-frequency',
      make(rng) {
        const d = rng.pick([0.5, 0.8, 1, 2])
        const kappa = rng.pick([0.02, 0.05, 0.1, 0.2])
        const answer = corner(kappa, d / 2)
        const gamma = drag(d / 2)
        return {
          kind: 'numeric',
          prompt: `A bead of diameter ${d} µm sits in a ${kappa} pN/nm trap in water ($\\eta = 0.89$ mPa·s). Using $\\gamma = 6\\pi\\eta a$ and
$f_c = \\kappa/(2\\pi\\gamma)$, what is the corner frequency, in Hz?`,
          answer,
          unit: 'Hz',
          solution: `$a = ${d / 2}$ µm, so $\\gamma = 6\\pi \\times 0.89 \\times 10^{-3} \\times ${fmt((d / 2) * 1e-6)} \\approx ${fmt(gamma)}$ N·s/m.
$\\kappa = ${kappa}$ pN/nm $= ${fmt(kappa * 1e-3)}$ N/m. $f_c = ${fmt(kappa * 1e-3)}/(2\\pi \\times ${fmt(gamma)}) \\approx$ ${num(answer)} Hz.`,
          hint: '1 pN/nm = 10⁻³ N/m.',
        }
      },
    },
    {
      id: 'stiffness-from-corner',
      make(rng) {
        const d = rng.pick([0.5, 1, 1.5])
        const fc = rng.pick([500, 1000, 2000, 4000])
        const gamma = 6 * Math.PI * WATER_VISCOSITY_25C * (d / 2) * 1e-6
        const answer = 2 * Math.PI * gamma * fc * 1e3
        return {
          kind: 'numeric',
          prompt: `A ${d} µm bead in water ($\\eta = 0.89$ mPa·s) shows a power spectrum with corner frequency ${fc} Hz. Far from any
surface, what is the trap stiffness, in pN/nm?`,
          answer,
          unit: 'pN/nm',
          solution: `$\\gamma = 6\\pi\\eta a = 6\\pi \\times 0.89 \\times 10^{-3} \\times ${fmt((d / 2) * 1e-6)} \\approx ${fmt(gamma)}$ N·s/m.
$\\kappa = 2\\pi\\gamma f_c = 2\\pi \\times ${fmt(gamma)} \\times ${fc} \\approx ${fmt(answer * 1e-3)}$ N/m $=$ ${num(answer)} pN/nm.`,
        }
      },
    },
    {
      id: 'work-per-step',
      make(rng) {
        const { motor, step } = rng.pick([
          { motor: 'A kinesin', step: 8 },
          { motor: 'A myosin V', step: 36 },
        ])
        const F = rng.pick([1, 2, 3, 5])
        const answer = (F * step) / KT
        return {
          kind: 'numeric',
          prompt: `${motor} takes a ${step} nm step against a load of ${F} pN at 25 °C. How much work does it do per step, in units of
$k_BT$ (4.12 pN·nm)?`,
          answer,
          unit: 'kT',
          solution: `$W = F \\times d = ${F} \\times ${step} = ${F * step}$ pN·nm; $${F * step}/4.12 \\approx$ ${num(answer)} $k_BT$. ATP supplies about
20 $k_BT$, so ${answer > 20 ? 'one ATP per step could not pay for this; the motor stalls before reaching this load' : 'one ATP per step can pay for it'}.`,
        }
      },
    },
    {
      id: 'averaging',
      make(rng) {
        const kappa = rng.pick([0.05, 0.1, 0.2])
        const a = rng.pick([0.25, 0.5])
        const Tms = rng.pick([1, 5, 10, 50])
        const tau = (6 * Math.PI * WATER_VISCOSITY_25C * a * 1e-6) / (kappa * 1e-3)
        const rms = Math.sqrt((BOLTZMANN * ROOM_TEMPERATURE) / (kappa * 1e-3)) * 1e9
        const tauShown = Number((tau * 1e6).toPrecision(2))
        const rmsShown = Number(rms.toPrecision(2))
        const answer = rmsShown * Math.sqrt((2 * tauShown * 1e-6) / (Tms / 1000))
        return {
          kind: 'numeric',
          prompt: `A trapped bead has thermal root-mean-square jiggle ${rmsShown} nm and relaxation time $\\tau = ${tauShown}$ µs. If you
average its position over ${Tms} ms, what noise remains in the average, in nm? Use $\\sigma_T \\approx \\sigma\\sqrt{2\\tau/T}$.`,
          answer,
          unit: 'nm',
          solution: `$\\sqrt{2 \\times ${tauShown} \\times 10^{-6} / ${fmt(Tms / 1000)}} \\approx ${fmt(Math.sqrt((2 * tauShown * 1e-6) / (Tms / 1000)))}$, so the noise is
${rmsShown} × that ≈ ${num(answer)} nm. ${answer < 8 ? 'Small enough to see an 8 nm kinesin step.' : 'Still too large for an 8 nm step; average longer.'}`,
        }
      },
    },
    {
      id: 'drift-bias',
      make() {
        return {
          kind: 'choice',
          prompt: `During an equipartition calibration the stage (the platform holding the sample) drifts slowly, adding apparent motion to the bead's recorded position.
What happens to the stiffness you compute, and to forces calculated with it?`,
          options: [
            'The variance is inflated, so the stiffness comes out too low and every force $F = \\kappa x$ is underestimated.',
            'The variance is inflated, so the stiffness comes out too high and forces are overestimated.',
            'Nothing: equipartition does not depend on the bead\'s environment.',
            'Only the corner frequency is affected, not the stiffness.',
          ],
          correct: 0,
          solution: `$\\kappa = k_BT/\\langle x^2\\rangle$: any added motion raises $\\langle x^2\\rangle$ and lowers $\\kappa$. Equipartition is immune
to viscosity and bead size, not to measurement noise. (Low-pass filtering does the opposite, hiding motion and raising $\\kappa$.)`,
        }
      },
    },
    {
      id: 'why-infrared',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why do biological optical traps usually use a 1064 nm infrared laser rather than visible light?',
          options: [
            'Biological molecules absorb little at 1064 nm and water only modestly, so the intense beam heats and damages the sample less.',
            'Infrared photons carry more momentum than visible ones, giving stronger traps.',
            'Only infrared light can be focused by high-NA objectives.',
            'Infrared light passes the bead without refraction, so it does not disturb the measurement.',
          ],
          correct: 0,
          solution: `Trapping focuses tens to hundreds of milliwatts into a micrometre spot. 1064 nm sits in a near-infrared window: past
the absorption of proteins and pigments in the visible, and short of the longer wavelengths where water absorbs strongly.
Low absorption keeps heating and photodamage down; longer wavelengths actually carry less momentum per photon, and the trap
works precisely because the bead refracts the light.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Neuman & Block, "Optical trapping", Rev. Sci. Instrum. 75, 2787 (2004)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1523313/',
      detail: 'Near-infrared window ~750–1200 nm between visible protein absorption and rising water absorption; 0.16 pN/nm per W (0.5 µm bead, 1064 nm, NA 1.2); about 1 pN per 10 mW; equipartition α = kT/⟨x²⟩, independent of viscosity, inflated by noise and drift; Lorentzian spectrum, f₀ = α/(2πβ), β = 6πηa; detector bandwidth >10× rolloff; 2.43 kHz ≈ 0.08 pN/nm at 1.2 µm above surface; one base pair 3.4 Å; 18 pN in the transcription experiment.',
    },
    {
      title: 'Wikipedia, "Optical tweezers"',
      url: 'https://en.wikipedia.org/wiki/Optical_tweezers',
      detail: 'Ashkin 1970 (scattering and gradient forces), 1986 single-beam trap; 1064 nm Nd:YAG chosen for low absorption by water; objectives NA 1.2–1.4; Nobel 2018.',
    },
    {
      title: 'The Nobel Prize in Physics 2018, press release (nobelprize.org)',
      url: 'https://www.nobelprize.org/prizes/physics/2018/press-release/',
      detail: 'Ashkin "for the optical tweezers and their application to biological systems"; captured living bacteria in 1987; radiation pressure pulls particles to the beam centre.',
    },
    {
      title: 'Wikipedia, "Equipartition theorem"',
      url: 'https://en.wikipedia.org/wiki/Equipartition_theorem',
      detail: 'Each quadratic energy term holds ½kT on average, including harmonic potential energy.',
    },
    {
      title: 'Wikipedia, "Viscosity"',
      url: 'https://en.wikipedia.org/wiki/Viscosity',
      detail: 'Water about 0.89 mPa·s at 25 °C.',
    },
    {
      title: 'Svoboda, Schmidt, Schnapp & Block, "Direct observation of kinesin stepping by optical trapping interferometry", Nature 365, 721 (1993)',
      url: 'https://www.nature.com/articles/365721a0',
      detail: 'Kinesin moves in 8 nm steps.',
    },
    {
      title: 'Wikipedia, "Myosin"',
      url: 'https://en.wikipedia.org/wiki/Myosin',
      detail: 'Myosin V: processive dimer, 36 nm step size.',
    },
    {
      title: 'Abbondanzieri, Greenleaf, Shaevitz, Landick & Block, "Direct observation of base-pair stepping by RNA polymerase", Nature 438, 460 (2005)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1356566',
      detail: 'Discrete steps of 3.7 ± 0.6 Å; ångström-level resolution; dual-trap dumbbell in a helium enclosure; 18 pN assisting load.',
    },
    {
      title: 'Wikipedia, "Magnetic tweezers"',
      url: 'https://en.wikipedia.org/wiki/Magnetic_tweezers',
      detail: 'Forces pN to nN; torques typically much greater than 10³ pN·nm; DNA supercoils (plectonemes) below about 0.5 pN.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How much energy is released in ATP hydrolysis?"',
      url: 'https://book.bionumbers.org/how-much-energy-is-released-in-atp-hydrolysis/',
      detail: 'About −47 kJ/mol in E. coli growing on glucose, about 20 kT.',
    },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 6 and 10: equipartition, Brownian motion in a trap, molecular motors' },
  ],
}
