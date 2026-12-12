import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Soumpasis recovery for a uniformly bleached disk of radius w: f(t) = exp(-2τD/t)[I0(2τD/t) + I1(2τD/t)] with
 * τD = w²/4D (Wikipedia, "Fluorescence recovery after photobleaching"). Solving f = 1/2 numerically gives
 * t½ = 0.8946 τD, so D = 0.8946 w²/(4 t½) = 0.224 w²/t½.
 */
const SOUMPASIS = 0.224

/** FRET efficiency for separation r and Förster radius R0 (same units). */
const fretE = (r: number, R0: number) => 1 / (1 + (r / R0) ** 6)

/** Förster radii in nm (Addgene, "Fluorescent Proteins: FRET"; Thermo Fisher Molecular Probes Handbook Table 1.6). */
const PAIRS = [
  { name: 'ECFP and EYFP', R0: 4.8 },
  { name: 'mCerulean and mVenus', R0: 5.3 },
  { name: 'EGFP and mCherry', R0: 5.3 },
  { name: 'mTurquoise2 and mVenus', R0: 5.9 },
  { name: 'Clover and mRuby2', R0: 6.3 },
  { name: 'the dyes Alexa Fluor 488 and 555', R0: 7.0 },
]

export const liveImaging: Topic = {
  id: 'l2-live-imaging',
  level: 2,
  unit: 'fluorescence',
  title: 'Watching molecules move: tracking and FRAP',
  summary: 'Follow single molecules and read their motion from the mean-square displacement, time how fast a bleached spot refills to get D, and use FRET as a ruler for the last few nanometres.',
  prereqs: ['l2-gfp', 'l0-diffusion'],
  minutes: 20,
  why: `A fixed image says where molecules are; biology is about what they do. Three fluorescence methods turn the
diffusion laws of Level 0 into measurements inside living cells: tracking single molecules, refilling a bleached spot,
and energy transfer between two dyes a few nanometres apart. Together they show how fast proteins move, whether they
are bound, and when two molecules touch, the raw material for every later topic on gene regulation, signalling and motors.`,
  body: [
    {
      kind: 'text',
      md: `Film a living cell whose proteins carry a glowing tag and you see a field of faint dots that jitter, drift,
vanish and reappear, like dust motes in a sunbeam. Each dot is a molecule (or a small cluster) being knocked about by
water. The question is how to turn that flicker into numbers.

With a fluorescent protein fused to a gene (the previous topic), a cell will light up its own molecules. Three
questions can then be asked of a living cell, each with its own method:

| Question | Method | Scale it reads |
|---|---|---|
| How does one molecule move? | Single-particle tracking | Tens of nm to µm, ms to s |
| How fast does a population exchange? | FRAP (bleach a spot, watch it refill) | About 1 µm and up, ms to minutes |
| Are two molecules touching? | FRET (energy transfer) | 1 to 10 nm, below the diffraction limit |

Recall from the fluorescence topic that no light microscope can focus light finer than the **diffraction limit**,
about 200 nm, so each glowing molecule appears as a blurry spot about that wide.`,
    },
    {
      kind: 'text',
      md: `**Single-particle tracking** records a movie of molecules sparse enough that each appears as its own
diffraction-limited spot, finds the centre of each spot in every frame, and links the centres into a trajectory. The
centre can be found far more precisely than the spot's width, typically to tens of nanometres, just as you can point to
the middle of a fuzzy streetlight more precisely than its glow is wide. Finding that centre is called **localisation**;
the super-resolution topic derives how precisely it can be done.

One requirement is easy to miss: the molecule must not smear during the **exposure** (the time the camera collects
light for one frame), as a fast runner blurs in a slow photograph.

In a time $t$ a molecule in a plane wanders a
root-mean-square distance $\\sqrt{4Dt}$ (Level 0's random walk). Johan Elf and colleagues tracked the ***lac*
repressor**, a protein that switches off *E. coli*'s lactose-digesting genes by sitting on their DNA. They tagged it
with a yellow fluorescent protein in living *E. coli* (2007), and found a 1 s exposure showed no individual molecules, while a
10 ms exposure showed spots.

Taking $D \\approx 3$ µm²/s (their value for repressor unable to bind DNA), one second of wandering is $\\sqrt{4 \\times 3 \\times 1} \\approx 3.5$ µm, more
than the whole cell; one millisecond is about 110 nm, well inside a spot. They therefore used 1 ms laser pulses.`,
    },
    {
      kind: 'text',
      md: `A trajectory is read through its **mean-square displacement** (MSD). For each **lag time** $\\tau$ (a time gap
between two frames), take every pair of
positions $\\tau$ apart along the track, square the distance between them, and average. Level 0 showed that for free
diffusion in a plane

$$\\text{MSD}(\\tau) = 4D\\tau$$

Real measurements add one term. If each position is measured with an error of standard deviation $\\sigma$ along each
axis, the difference of two positions carries an extra variance $2\\sigma^2$ per axis, so

$$\\text{MSD}(\\tau) = 4D\\tau + 4\\sigma^2$$

The slope gives $D$; the intercept at $\\tau = 0$ gives the localisation error. Fitting a line through zero would
overestimate $D$ at short lags.`,
    },
    {
      kind: 'text',
      md: `The shape of the MSD curve says what kind of motion it is:

| MSD vs lag time | Motion | Example |
|---|---|---|
| Straight line, $4D\\tau$ | Free diffusion | A protein in cytoplasm |
| Bends down, $\\propto \\tau^{\\alpha}$ with $\\alpha < 1$ | Hindered (subdiffusion): obstacles, transient binding | Crowded or tethered molecules |
| Rises then flattens | Confined to a region | A protein fenced into a small patch of membrane |
| Bends up, $4D\\tau + v^2\\tau^2$ | Directed transport plus diffusion | Cargo on a motor protein (a protein that walks along a track, carrying a load) |

The plateau of confined motion has a size: for two points dropped at random in a box of width $L$, the mean square
gap is $L^2/6$ along each axis, so a square **corral** (a fenced pen) of side $L$ flattens at $\\text{MSD} \\approx L^2/3$. The directed term
wins over diffusion once $v^2\\tau^2 > 4D\\tau$, at lags longer than $4D/v^2$.`,
    },
    {
      kind: 'media',
      id: 'kinesin-gfp-tirf',
      caption: 'Real fluorescence footage of directed transport. Each dot is a single GFP-tagged kinesin, a motor protein, walking along a microtubule track. Notice the steady straight runs: their MSD would bend upward, unlike a jittering free molecule.',
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `In Elf's measurements the *lac* repressor moved with an apparent $D \\approx 0.4$ µm²/s, while the same protein
stripped of its DNA-binding part moved at about 3 µm²/s. The difference is the time spent sliding along and
hopping between stretches of DNA: about 90% of its time. A single number, $D$, measured in a living cell,
told how a **transcription factor** (a protein that turns genes on or off by binding DNA) searches the **genome**
(the cell's whole DNA) for its one target site.`,
    },
    {
      kind: 'text',
      md: `**FRAP** (fluorescence recovery after photobleaching, Axelrod and colleagues, 1976) asks about many molecules at
once. A brief intense laser pulse destroys the fluorescence in a small region, deliberately photobleaching it (the
fading described in the fluorescence topic). Unbleached molecules diffuse in from around it
and bleached ones diffuse out, so the region brightens again. The time this takes is set by the diffusion time across
the spot: for a disk of radius $w$, the characteristic time is $\\tau_D = w^2/4D$. Solving Soumpasis' exact recovery curve
for a disk shows it is half complete at $t_{1/2} \\approx 0.89\\,\\tau_D$, which rearranges to

$$D \\approx \\frac{0.224\\,w^2}{t_{1/2}}$$`,
    },
    {
      kind: 'text',
      md: `Two further readings come from the same curve:

- **Mobile fraction.** If the brightness levels off below its starting value, some of the molecules in the spot are not
  moving at all (bound to something fixed) on the time of the experiment.
- **Diffusion or binding?** If recovery is limited by molecules unbinding and rebinding rather than by travel, it is
  roughly exponential with the **off-rate** $k_\\text{off}$ (the chance per second that a bound molecule lets go),
  $1 - e^{-k_\\text{off}t}$, and does not depend on spot size. Diffusion-limited
  recovery slows as $w^2$. So bleach a small and a large spot and compare.

Measured this way, GFP diffuses at 87 µm²/s in water, about 27 µm²/s in the cytoplasm (the cell's interior fluid) of
Chinese hamster ovary cells, a standard lab cell line (3.2 times slower), and 7.7 µm²/s in *E. coli*, about 11 times slower than in water. A typical protein inside a cell sits near
10 µm²/s.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The simple FRAP formulas assume an instantaneous bleach, a flat disk, two-dimensional diffusion and a uniform
medium. Slow bleaching, diffusion in and out of the focal plane, or binding all bend the curve, and a good fit does not
prove the assumptions hold. Treat a FRAP $D$ as an estimate to be checked by changing the spot size.`,
    },
    {
      kind: 'text',
      md: `**FRET** (Förster resonance energy transfer) measures distances no microscope can resolve. An excited
**donor** fluorophore can hand its energy to a nearby **acceptor** fluorophore without emitting a photon, the way one
tuning fork can set a neighbouring one ringing without touching it. The coupling is between the two molecules'
oscillating **dipoles** (the separated plus and minus charge that sloshes back and forth as the excited electron
moves). Theodor Förster worked out that the transfer rate falls as the sixth power of distance,
so the fraction of excitations transferred, the **FRET efficiency**, is

$$E = \\frac{1}{1 + (r/R_0)^6}$$

$R_0$, the **Förster radius**, is the distance at which half the energy is transferred. It depends on how well the donor's
emission overlaps the acceptor's absorption and on their orientations. Stryer and Haugland called this a
"spectroscopic ruler" in 1967.`,
    },
    {
      kind: 'text',
      md: `Typical Förster radii (mTurquoise2, mVenus, mCerulean, Clover and mRuby2 are improved cyan, yellow, green and
red relatives of GFP):

| Pair | $R_0$ |
|---|---|
| ECFP to EYFP | 4.8 nm |
| EGFP to mCherry | 5.3 nm |
| mTurquoise2 to mVenus | 5.9 nm |
| Fluorescent protein pairs, overall | about 4.6 to 6.7 nm |
| Alexa Fluor dye pairs (a commercial family of bright synthetic dyes) | about 4.7 to 8.5 nm |

Because of the sixth power, $E$ drops from 0.9 to 0.1 as $r$ goes from $0.69 R_0$ to $1.44 R_0$, roughly 3.5 to 7.2 nm for
$R_0 = 5$ nm. FRET is close to a switch: near 1 when two proteins are bound together, near 0 when they are apart.`,
    },
    {
      kind: 'text',
      md: `Efficiency is measured from the donor. The acceptor opens an extra exit from the donor's excited state, with rate
$k_\\text{ET} = (R_0/r)^6/\\tau_D$, where $\\tau_D$ is the donor's lifetime alone. That shortens the donor's lifetime and dims it,
so $E = 1 - \\tau'_D/\\tau_D = 1 - F'_D/F_D$, comparing lifetimes or intensities ($F$, the brightness) with and without
the acceptor. A **biosensor** (a molecule built to report a chemical event as a change of light) joins a donor and
acceptor by a linker that changes shape when it binds calcium, or that a protease (a protein-cutting enzyme) cuts; the colour
of the emitted light then reports the event in each part of the cell.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `FRET reports changes better than absolute distances. $R_0$ assumes the two dipoles tumble freely (orientation factor
$\\kappa^2 = 2/3$); fluorescent proteins are rigid barrels about 4 nm long and 2.4 nm wide, as large as the distances being
measured, so their orientation is rarely random. A rise in $E$ means the pair came closer; the number in nanometres is approximate.`,
    },
    {
      kind: 'text',
      md: `These measurements return throughout the course: how long a transcription factor takes to find its site (Level
4), how far a motor steps (Level 5), and how far apart the proteins sit at a synapse (the junction where one nerve
cell signals to the next). The next unit asks the harder question: how
to make an *image* finer than the diffraction limit.`,
    },
  ],
  worked: {
    problem: `A GFP-tagged protein that lives in the cell's nucleus is bleached in a disk of radius 1.0 µm. Fluorescence returns to half its final level
in 20 ms and levels off at 80% of the pre-bleach value. Estimate $D$, compare it with free GFP in cytoplasm (27 µm²/s),
give the immobile fraction, and predict $t_{1/2}$ for a 2.0 µm disk if recovery is limited by diffusion.`,
    steps: [
      '$D \\approx 0.224\\,w^2/t_{1/2} = 0.224 \\times 1.0^2 / 0.020 = 11.2$ µm²/s.',
      'Free GFP in cytoplasm: 27 µm²/s, so this protein moves about $27/11.2 \\approx 2.4$ times more slowly, as expected for a larger protein that sometimes binds.',
      'The plateau at 80% means 20% of the molecules in the spot did not exchange during the measurement: an immobile fraction of about 0.2.',
      'Diffusion-limited recovery scales as $w^2$: doubling $w$ gives $4 \\times 20 = 80$ ms. If the measured time instead stays near 20 ms, recovery is set by unbinding, and 20 ms says more about the off-rate than about $D$.',
    ],
    answer: `$D \\approx 11$ µm²/s, about 2.4 times slower than GFP; immobile fraction about 20%; 80 ms for the larger disk if
diffusion limits. The spot-size test is what separates diffusion from binding.`,
  },
  problems: [
    {
      id: 'frap-D',
      make(rng) {
        const w = rng.pick([0.5, 0.75, 1, 1.5, 2])
        const t = rng.pick([0.01, 0.02, 0.05, 0.1, 0.3, 1])
        const answer = (SOUMPASIS * w * w) / t
        return {
          kind: 'numeric',
          prompt: `A disk of radius ${w} µm is bleached and recovers half its fluorescence in ${num(t)} s. Using
$D \\approx 0.224\\,w^2/t_{1/2}$, what is the diffusion coefficient, in µm²/s?`,
          answer,
          unit: 'µm²/s',
          solution: `$D = 0.224 \\times ${w}^2 / ${fmt(t)} = 0.224 \\times ${fmt(w * w)} / ${fmt(t)} \\approx$ ${num(answer)} µm²/s.`,
          hint: 'Square the radius, multiply by 0.224, divide by the half-time.',
        }
      },
    },
    {
      id: 'frap-spot-size',
      make(rng) {
        const t1 = rng.pick([15, 25, 40, 60, 120])
        const w1 = rng.pick([0.5, 1, 1.5])
        const k = rng.pick([2, 3, 4])
        const w2 = w1 * k
        const answer = t1 * k * k
        return {
          kind: 'numeric',
          prompt: `A protein's FRAP recovery is limited by diffusion. With a bleach spot of radius ${w1} µm the half-time is
${t1} ms. What half-time, in ms, do you expect with a spot of radius ${fmt(w2)} µm?`,
          answer,
          unit: 'ms',
          solution: `Diffusion time scales as $w^2$: the radius grew ${k}-fold, so the time grows ${k * k}-fold, to
${t1} × ${k * k} = ${answer} ms. Had the time stayed near ${t1} ms, recovery would be limited by binding, not diffusion.`,
        }
      },
    },
    {
      id: 'msd-slope',
      make(rng) {
        // Membrane-protein D values and errors chosen so the offset matters: dividing one MSD by 4τ is at least 9% off.
        const D = rng.pick([0.02, 0.05, 0.1])
        const sigma = rng.pick([30, 40, 50])
        const tau1 = rng.pick([0.01, 0.02])
        const tau2 = tau1 * rng.pick([3, 5])
        const msd = (tau: number) => 4 * D * tau + 4 * (sigma / 1000) ** 2
        const m1 = Number(msd(tau1).toPrecision(3))
        const m2 = Number(msd(tau2).toPrecision(3))
        const answer = (m2 - m1) / (4 * (tau2 - tau1))
        return {
          kind: 'numeric',
          prompt: `A tracked membrane protein's mean-square displacement (in a plane) is ${fmt(m1)} µm² at a lag of ${fmt(tau1)} s and
${fmt(m2)} µm² at ${fmt(tau2)} s. The positions carry a localisation error, so the MSD has an offset. Assuming free diffusion,
$\\text{MSD} = 4D\\tau + 4\\sigma^2$, what is $D$ in µm²/s?`,
          answer,
          unit: 'µm²/s',
          solution: `The offset cancels in the slope: $D = (${fmt(m2)} - ${fmt(m1)}) / (4 \\times (${fmt(tau2)} - ${fmt(
            tau1,
          )})) \\approx$ ${num(answer)} µm²/s. Dividing a single MSD by $4\\tau$ would have included the offset and overestimated $D$.`,
          hint: 'Use the difference between the two points, so the constant offset drops out.',
        }
      },
    },
    {
      id: 'msd-intercept',
      make(rng) {
        const sigma = rng.pick([10, 15, 25, 35, 50])
        const answer = sigma
        const intercept = 4 * (sigma / 1000) ** 2
        const D = rng.pick([0.1, 0.5, 2])
        return {
          kind: 'numeric',
          prompt: `A straight-line fit to a 2D MSD curve gives slope ${fmt(4 * D)} µm²/s and intercept ${num(intercept)} µm² at zero
lag. With $\\text{MSD} = 4D\\tau + 4\\sigma^2$, what is the localisation error $\\sigma$ per axis, in nm?`,
          answer,
          unit: 'nm',
          solution: `$4\\sigma^2 = ${fmt(intercept)}$ µm², so $\\sigma = \\sqrt{${fmt(intercept)}/4}$ µm $= ${fmt(sigma / 1000)}$ µm $=$ ${sigma} nm.
(The slope gives $D = ${fmt(4 * D)}/4 = ${fmt(D)}$ µm²/s, not needed here.)`,
        }
      },
    },
    {
      id: 'motion-blur',
      make(rng) {
        const D = rng.pick([0.5, 3, 10, 25])
        const tMs = rng.pick([1, 5, 10, 30, 100])
        const answer = Math.sqrt(4 * D * (tMs / 1000)) * 1000
        return {
          kind: 'numeric',
          prompt: `A protein with $D = ${D}$ µm²/s is imaged with an exposure of ${tMs} ms. How far does it wander in that time
(root-mean-square, in a plane, $\\sqrt{4Dt}$), in nm?`,
          answer,
          unit: 'nm',
          solution: `$\\sqrt{4 \\times ${D} \\times ${fmt(tMs / 1000)}}$ µm $\\approx$ ${num(answer)} nm. ${
            answer > 300
              ? 'That is larger than a diffraction-limited spot (a few hundred nm), so the molecule smears into a streak: shorten the exposure.'
              : 'That is smaller than a diffraction-limited spot (a few hundred nm), so the molecule still appears as a spot.'
          }`,
        }
      },
    },
    {
      id: 'fret-efficiency',
      make(rng) {
        const pair = rng.pick(PAIRS)
        const r = rng.pick([3, 4, 5, 6, 7, 8])
        const E = fretE(r, pair.R0)
        const answer = E * 100
        return {
          kind: 'numeric',
          prompt: `A donor and acceptor (${pair.name}, $R_0 = ${pair.R0}$ nm) sit ${r} nm apart. What FRET efficiency do you
expect, in percent? Use $E = 1/(1 + (r/R_0)^6)$.`,
          answer,
          unit: '%',
          solution: `$(r/R_0)^6 = (${r}/${pair.R0})^6 \\approx ${fmt((r / pair.R0) ** 6)}$, so $E = 1/(1 + ${fmt((r / pair.R0) ** 6)}) \\approx$ ${num(answer)}%.`,
        }
      },
    },
    {
      id: 'fret-lifetime-distance',
      make(rng) {
        const pair = rng.pick(PAIRS)
        const tau = rng.pick([2.4, 2.6, 3.0, 4.0])
        const E = rng.pick([0.2, 0.35, 0.5, 0.65, 0.8])
        const tauPrime = Number((tau * (1 - E)).toFixed(2))
        const Eshown = 1 - tauPrime / tau
        const answer = pair.R0 * (1 / Eshown - 1) ** (1 / 6)
        return {
          kind: 'numeric',
          prompt: `A donor's fluorescence lifetime is ${tau} ns on its own and ${tauPrime} ns when its acceptor is attached
(${pair.name}, $R_0 = ${pair.R0}$ nm). How far apart are donor and acceptor, in nm?`,
          answer,
          unit: 'nm',
          solution: `$E = 1 - \\tau'/\\tau = 1 - ${tauPrime}/${tau} = ${fmt(Eshown)}$. Inverting $E = 1/(1+(r/R_0)^6)$ gives
$r = R_0\\,(1/E - 1)^{1/6} = ${pair.R0} \\times (${fmt(1 / Eshown - 1)})^{1/6} \\approx$ ${num(answer)} nm.`,
          hint: 'First get E from the lifetimes, then solve the FRET equation for r.',
        }
      },
    },
    {
      id: 'fret-transfer-rate',
      make(rng) {
        const R0 = rng.pick([4.8, 5.3, 6.0])
        const r = rng.pick([3, 4, 5, 7])
        const tau = rng.pick([2.5, 3, 4])
        const kET = (R0 / r) ** 6 / (tau * 1e-9)
        const answer = kET
        return {
          kind: 'numeric',
          prompt: `A donor with lifetime ${tau} ns sits ${r} nm from an acceptor with $R_0 = ${R0}$ nm. Using
$k_\\text{ET} = (R_0/r)^6/\\tau_D$, at what rate (per second) does energy transfer drain the excited donor?`,
          answer,
          unit: '/s',
          solution: `$(${R0}/${r})^6 = ${fmt((R0 / r) ** 6)}$; divided by $${tau} \\times 10^{-9}$ s gives ${num(answer)} per second.
Compare $1/\\tau_D = ${fmt(1 / (tau * 1e-9))}$/s: transfer ${kET > 1 / (tau * 1e-9) ? 'outpaces' : 'is slower than'} the donor's own decay, so $E$ is
${kET > 1 / (tau * 1e-9) ? 'above' : 'below'} one half.`,
        }
      },
    },
    {
      id: 'msd-shape',
      make(rng) {
        const cases = [
          { shape: 'rises linearly at first, then flattens at a constant value', correct: 2 },
          { shape: 'curves upward, growing faster than linearly at long lags', correct: 3 },
          { shape: 'is a straight line through a small positive intercept', correct: 0 },
          { shape: 'grows as $\\tau^{0.6}$ over three decades of lag time', correct: 1 },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: `A molecule's mean-square displacement, plotted against lag time, ${c.shape}. What motion does that indicate?`,
          options: [
            'Free diffusion, with the intercept coming from localisation error',
            'Hindered diffusion: obstacles or transient binding slow it at longer lags',
            'Diffusion confined to a region whose size sets the plateau',
            'Directed transport, such as cargo carried by a motor, on top of diffusion',
          ],
          correct: c.correct,
          solution: `Free diffusion gives $4D\\tau$ (plus $4\\sigma^2$ from localisation error); confinement gives a plateau; a power
below 1 means hindrance; an added $v^2\\tau^2$ term bends the curve upward for directed motion.`,
        }
      },
    },
    {
      id: 'binding-or-diffusion',
      make() {
        return {
          kind: 'choice',
          prompt: `FRAP on a GFP-tagged transcription factor gives a half-time of about 4 s both with a 0.5 µm spot and with a
2 µm spot. What does that tell you?`,
          options: [
            'Recovery is limited by unbinding from chromatin (the DNA and its packing proteins), not by diffusion: the 4 s mostly reflects the off-rate.',
            'The protein diffuses at the same speed in both spots, so $D = 0.224\\,w^2/t_{1/2}$ applies to either.',
            'The bleach failed in the larger spot, so the second measurement should be discarded.',
            'The protein is immobile, since its recovery time does not change.',
          ],
          correct: 0,
          solution: `Diffusion-limited recovery scales as $w^2$, so a 4-fold larger radius should take 16 times longer. A time that
does not depend on spot size means bound molecules leaving their sites, roughly $1 - e^{-k_\\text{off}t}$, set the pace:
half recovery at 4 s gives $k_\\text{off} \\approx \\ln 2/4 \\approx 0.17$ per second.`,
        }
      },
    },
    {
      id: 'why-fret',
      make() {
        return {
          kind: 'explain',
          prompt:
            'In two or three sentences, explain how FRET can report that two proteins are touching when a light microscope cannot resolve anything closer than about 200 nm.',
          modelAnswer: `FRET does not form an image: the donor passes its excitation energy directly to the acceptor through a
near-field dipole interaction whose strength falls as the sixth power of distance. Transfer is efficient only within a
few nanometres (about the Förster radius, 5 nm), so a drop in donor brightness or lifetime, or a rise in acceptor emission,
shows the two are that close. The diffraction limit applies to light travelling to the lens, not to this direct coupling.`,
          rubric: [
            'Energy passes from donor to acceptor without a photon (dipole coupling)',
            'Efficiency falls as the sixth power of distance, with R0 around 5 nm',
            'Measured through donor quenching or lifetime or acceptor emission, not by resolving positions',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Elf, Li & Xie, "Probing transcription factor dynamics at the single-molecule level in a living cell", Science 316, 1191 (2007)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2853898',
      detail: 'LacI–Venus in E. coli: apparent D 0.4 µm²/s; D 3 µm²/s without DNA-binding domain; about 87-90% of time nonspecifically bound; 1 s exposure shows no single molecules, 10 ms shows spots; 1 ms laser pulses; PSF FWHM 370 nm.',
    },
    {
      title: 'Wikipedia, "Mean squared displacement"',
      url: 'https://en.wikipedia.org/wiki/Mean_squared_displacement',
      detail: 'MSD = 2nDt in n dimensions; time-averaged MSD over lag times for single-particle tracking.',
    },
    {
      title: 'Wikipedia, "Single-particle tracking"',
      url: 'https://en.wikipedia.org/wiki/Single-particle_tracking',
      detail: 'Detect, localise and link particles into trajectories; first in living cells by Elf and colleagues (lac repressor).',
    },
    {
      title: 'Wikipedia, "Fluorescence recovery after photobleaching"',
      url: 'https://en.wikipedia.org/wiki/Fluorescence_recovery_after_photobleaching',
      detail: 'Axelrod et al. 1976; Soumpasis recovery f(t) = e^(−2τD/t)[I0(2τD/t) + I1(2τD/t)], τD = w²/4D (half-time 0.89 τD solved numerically here); immobile fraction; binding-limited recovery 1 − e^(−k_off t), independent of spot size; assumptions and caveats.',
    },
    {
      title: 'Swaminathan, Hoang & Verkman, "Photobleaching recovery and anisotropy decay of GFP-S65T in solution and cells", Biophys. J. 72, 1900 (1997)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1184383',
      detail: 'GFP D = 8.7 × 10⁻⁷ cm²/s (87 µm²/s) in solution; cytoplasm relative viscosity 3.2.',
    },
    {
      title: 'BioNumbers BNID 101997: GFP diffusion coefficient in eukaryotic cytoplasm',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101997',
      detail: '27 µm²/s in CHO cell cytoplasm (87 µm²/s ÷ 3.2).',
    },
    {
      title: 'BioNumbers BNID 100193: GFP diffusion in E. coli cytoplasm',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100193',
      detail: '7.7 ± 2.5 µm²/s by FRAP and photoactivation (Elowitz et al. 1999); about 11 times lower than in water.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'Protein D ≈ 100 µm²/s in water, ≈ 10 µm²/s inside a cell.',
    },
    {
      title: 'Wikipedia, "Förster resonance energy transfer"',
      url: 'https://en.wikipedia.org/wiki/F%C3%B6rster_resonance_energy_transfer',
      detail: 'E = 1/(1 + (r/R0)⁶); range 1–10 nm; k_ET = (R0/r)⁶/τD; E = 1 − τ′D/τD = 1 − F′D/FD; κ² = 2/3 for freely rotating dyes; CFP–YFP protease sensor.',
    },
    {
      title: 'Addgene, "Fluorescent Proteins: FRET"',
      url: 'https://www.addgene.org/fluorescent-proteins/fret',
      detail: 'R0: ECFP–EYFP 4.8, mCerulean–mVenus 5.3, EGFP–mCherry 5.3, mTurquoise2–mVenus 5.9, Clover–mRuby2 6.3 nm; table spans 4.6–6.7 nm.',
    },
    {
      title: 'Thermo Fisher, Molecular Probes Handbook Table 1.6, "R0 values for some Alexa Fluor dyes"',
      url: 'https://www.thermofisher.com/us/en/home/references/molecular-probes-the-handbook/tables/r0-values-for-some-alexa-fluor-dyes.html',
      detail: 'R0 from 47 Å (Alexa 555→594) to 85 Å (594→647); Alexa 488→555 70 Å.',
    },
    {
      title: 'Stryer & Haugland, "Energy transfer: a spectroscopic ruler", PNAS 58, 719 (1967)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC335693',
      detail: 'The "spectroscopic ruler" paper.',
    },
    {
      title: 'Wikipedia, "Green fluorescent protein"',
      url: 'https://en.wikipedia.org/wiki/Green_fluorescent_protein',
      detail: 'β-barrel 42 Å long and 24 Å in diameter.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 13, random walks and diffusion; FRAP' },
  ],
}
