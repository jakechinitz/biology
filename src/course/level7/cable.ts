import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Length constant in µm: λ = sqrt(R_m d / 4R_i), with R_m in Ω·cm², d in µm, R_i in Ω·cm. */
const lambdaUm = (Rm: number, dUm: number, Ri: number) => Math.sqrt((Rm * dUm * 1e-4) / (4 * Ri)) * 1e4

/** Squid giant axon (Rall, Handbook of Physiology, Table 1): d ≈ 500 µm, R_m ≈ 1000 Ω·cm², R_i ≈ 30 Ω·cm, τ ≈ 1 ms. */
const SQUID = { d: 500, Rm: 1000, Ri: 30, tauMs: 1 }
/** Squid axon conduction velocity at 0.5 mm (Wikipedia: Squid giant axon), m/s. */
const SQUID_V = 25
/** Large myelinated cat fibres: velocity ≈ 5.7 × external diameter (Arbuthnott, Boyd & Kalu 1980), m/s per µm. */
const MYELIN_FACTOR = 5.7

const squidLambdaMm = lambdaUm(SQUID.Rm, SQUID.d, SQUID.Ri) / 1000
const thinLambdaUm = lambdaUm(SQUID.Rm, 1, SQUID.Ri)
const unmyelinated = (d: number) => SQUID_V * Math.sqrt(d / SQUID.d)

export const cable: Topic = {
  id: 'l7-cable',
  level: 7,
  unit: 'neuron',
  title: 'Propagation and myelin',
  summary:
    'An axon is a leaky cable: passive voltage fades over a length constant of a fraction of a millimetre, so the spike must be rebuilt as it goes. Speed grows as the square root of diameter in bare axons and in proportion to diameter in myelinated ones, from 0.5 to 120 m/s.',
  prereqs: ['l7-action-potential', 'l0-diffusion'],
  minutes: 22,
  why: `A spike made at one end of an axon has to reach the other end, up to a metre away, quickly and intact. Physics
fights this: the axon's core is a poor conductor and its membrane leaks, so any voltage spreads out and fades within a
millimetre. How nerves beat that, by regenerating the spike continuously and by wrapping axons in insulation, sets how
fast you can react, why squid evolved giant axons and vertebrates did not, and what goes wrong in multiple sclerosis. The
same cable physics governs how a neuron's dendrites add up their inputs, later in this unit.`,
  body: [
    {
      kind: 'text',
      md: `**How fast is fast?** A signal from your toe reaches your spinal cord, about a metre away, in under a hundredth
of a second along the fastest fibres. The **diffusion** topic showed that a protein would need centuries to diffuse that far.
And nerve signals are not uniform: measured speeds run from about **0.5 m/s** in the thinnest fibres (walking pace) to
**over 120 m/s** in the thickest (racing-car speed).

| Fibre type (sensory) | Diameter | Insulated? | Speed |
|---|---|---|---|
| Aα (muscle and tendon sensors) | 13-20 µm | yes (myelin) | 80-120 m/s |
| Aβ (touch sensors in the skin) | 6-12 µm | yes | 33-75 m/s |
| Aδ (pain, cold) | 1-5 µm | thinly | 3-30 m/s |
| C (pain, warmth) | 0.2-1.5 µm | no | 0.5-2 m/s |
| Squid giant axon | about 500 µm | no | about 25 m/s |

Two patterns stand out. Wider is faster. And insulated fibres are far faster for their width: a 15 µm myelinated fibre
beats a 500 µm bare squid axon by a factor of three or more. This topic explains both.`,
    },
    {
      kind: 'text',
      md: `**The axon as a leaky garden hose.** Inject a steady current into one point of an axon, too small to fire a
spike. The charge can go two ways: along the core, which is **axoplasm** (the axon's salty cytoplasm) with a resistivity $R_i$ (in Ω·cm), or out
through the membrane, which leaks with a resistance $R_m$ for each cm² (in Ω·cm²). For an axon of diameter $d$, per unit
length,

- the core resistance is $r_i = 4R_i/(\\pi d^2)$ (a thin wire resists more);
- the membrane resistance is $r_m = R_m/(\\pi d)$ (a wider tube has more membrane to leak through).

In steady state, the current that the core carries past a point falls by whatever leaked out there. Writing that balance
for a short segment gives

$$\\lambda^2 \\frac{d^2V}{dx^2} = V, \\qquad \\lambda = \\sqrt{\\frac{r_m}{r_i}} = \\sqrt{\\frac{R_m\\,d}{4R_i}},$$

where $V$ is the voltage above rest. The solution that dies away from the injection point is

$$V(x) = V_0\\, e^{-x/\\lambda}.$$

The **length constant** $\\lambda$ is the distance over which a steady voltage falls to $1/e$, about 37%. At $2\\lambda$ it is
14%, at $3\\lambda$ 5%.`,
    },
    {
      kind: 'text',
      md: `**Real numbers.** Measurements on the squid giant axon give $R_m \\approx 1000$ Ω·cm² and
$R_i \\approx 30$ Ω·cm. With $d = 500$ µm:

$$\\lambda = \\sqrt{\\frac{1000 \\times 0.05}{4 \\times 30}}\\ \\text{cm} \\approx ${fmt(squidLambdaMm, 2)}\\ \\text{mm},$$

which matches the measured value. Keep the same membrane and axoplasm but shrink the axon to 1 µm across, the size of the
thin C fibres in the table: $\\lambda$ falls with $\\sqrt{d}$, to about ${fmt(thinLambdaUm, 2)} µm. (Cat motor neurons, with
$R_m \\approx 2500$ Ω·cm² and $R_i \\approx 70$ Ω·cm, give about the same.) A voltage injected into a thin axon has faded to
5% within a millimetre, and after a centimetre it is gone: $e^{-10\\,000/290} \\approx 10^{-15}$. A passive axon could
not carry a signal from one end of a fingertip to the other.`,
    },
    {
      kind: 'check',
      prompt: `Move the probe one length constant along this passive cable, then another.
Does the voltage change fall by the same number of percentage points on both stretches?`,
      figure: 'cable',
      explanation: `No. The first stretch takes us from 100% to about 37%, a drop of 63 percentage points. The next takes us
to about 14%, a drop of only 23 points. Each equal stretch of passive cable loses the same fraction of the
remaining signal. This is why a long axon needs a way to regenerate a spike.`,
    },
    {
      kind: 'text',
      md: `**Adding time: the cable equation.** The membrane is also a capacitor, so a voltage does not appear
instantly. Including the capacitor's current gives the **cable equation**, first worked out by Lord Kelvin in the 1850s
for submarine telegraph cables, and applied to nerve fibres from the 1890s:

$$\\tau\\,\\frac{\\partial V}{\\partial t} = \\lambda^2\\,\\frac{\\partial^2 V}{\\partial x^2} - V, \\qquad \\tau = R_m C_m.$$

Divide by $\\tau$ and compare with the diffusion equation of Level 0: it is **diffusion with leakage**. Voltage spreads
along the axon like a diffusing substance with an effective diffusion coefficient $D_{\\text{eff}} = \\lambda^2/\\tau$, and
leaks away at a rate $1/\\tau$. The **membrane time constant** $\\tau$ is about 1 ms in squid axon and around 20 ms in many
neurons (from about 1 to over 100 ms). For the squid, $D_{\\text{eff}} \\approx (0.65\\ \\text{cm})^2/1\\ \\text{ms} \\approx
0.04$ m²/s, some $10^{9}$ times faster than a protein diffuses in cytoplasm. Fast, but still diffusive: the time to spread
grows with the square of the distance, and the leak caps the range at a few $\\lambda$.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Passive voltage spreads like **diffusion with a leak**: it reaches about one length constant
$\\lambda = \\sqrt{R_m d / 4R_i}$ (tenths of a millimetre for thin axons) and no further. A spike travels because each
patch of membrane it reaches is pushed past threshold and **fires a fresh spike** of its own. Spread sets the speed;
regeneration keeps the size.`,
    },
    {
      kind: 'text',
      md: `**Why speed grows as $\\sqrt{d}$.** A travelling spike is a wave: the depolarised region ahead of the peak
spreads passively and triggers the next stretch. The only length in the problem is $\\lambda$, and the only time is set by
the channels, which do not depend on the axon's width. So the speed must scale as $\\lambda$ divided by a fixed time:

$$v \\propto \\lambda \\propto \\sqrt{d}.$$

Test it. The squid axon, 500 µm across, conducts at about 25 m/s. Scaling by $\\sqrt{d}$ predicts ${fmt(unmyelinated(1.5), 2)} m/s at
1.5 µm and ${fmt(unmyelinated(0.2), 1)} m/s at 0.2 µm: exactly the range measured for C fibres. To double the speed, quadruple the
width. That is the squid's strategy, and its limit: reaching 100 m/s this way would need an axon
about ${fmt(SQUID.d * (100 / SQUID_V) ** 2 / 1000, 1)} mm thick. A nervous system built of such cables would not fit in a body.`,
    },
    {
      kind: 'media',
      id: 'myelinated-axon-tem',
      caption:
        'A real electron micrograph, not a drawing: one axon cut across, wrapped in myelin. The axon is the pale disc in the middle; the dark concentric rings around it are the stacked membranes of a glial cell, wound on like tape. Count the rings: each one adds resistance and subtracts capacitance. The scale bar is 500 nm.',
    },
    {
      kind: 'text',
      md: `**Myelin: insulate, and jump.** Vertebrates found another way. **Glial cells**, the non-neuronal support cells
of the nervous system, wrap many layers of their own membrane tightly around an axon to make **myelin**, a sheath that is
60-75% lipid by dry mass. Oligodendrocytes do this in the brain and spinal cord, each sheathing segments of several axons;
Schwann cells do it in the nerves of the body, each sheathing one segment. Stacking many membranes in series raises the
resistance across the wall and lowers its capacitance (capacitors in series add like resistors in parallel), so far less
current leaks out and far less charge is needed to change the voltage. The effective length constant grows many-fold.

The sheath is interrupted every so often by a bare gap, a **node of Ranvier**, about 1-2 µm long. The stretches between,
the **internodes**, can be 1.5 mm or more, and are longer in wider fibres. Voltage-gated sodium channels are packed densely
at the nodes. A spike at one node spreads passively and almost instantly along the insulated internode, and fires the next
node: the impulse jumps from node to node. This is **saltatory conduction** (from the Latin *saltare*, to jump), shown
directly in single myelinated fibres by Huxley and Stämpfli in 1949.`,
    },
    {
      kind: 'text',
      md: `**Why speed grows as $d$ with myelin.** If a fibre scales up uniformly, with sheath thickness and internode
length growing in proportion to its diameter, then each jump is longer by the same factor while the time to fire a node
stays roughly the same. Speed then grows in proportion to diameter, not its square root. Measurements in large cat nerve
fibres fit

$$v \\approx 5.7\\ \\text{m/s} \\times d\\ (\\text{in µm}),$$

so a 20 µm fibre conducts at about ${fmt(MYELIN_FACTOR * 20, 3)} m/s, matching the fastest fibres in the table. Axons thinner than
about 1 µm are generally left bare. Myelin is found in all vertebrates except jawless fish, and myelin-like sheaths
occur in a few invertebrates, including some shrimps.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Length constant: about **6.5 mm** for the 0.5 mm squid axon, **about 0.3 mm** for a 1 µm axon. Speed: about
**25 m/s** for the squid axon; **0.5-2 m/s** for bare C fibres; **about 5.7 m/s per µm** of diameter for large myelinated
fibres, up to **about 120 m/s**. Bare: $v \\propto \\sqrt d$. Myelinated: $v \\propto d$.`,
    },
    {
      kind: 'text',
      md: `**When the insulation fails.** In **multiple sclerosis** (MS) the immune system attacks myelin in the brain and
spinal cord. Where an axon has lost its sheath, current leaks out through the long bare stretch, the next node may not
reach threshold, and conduction slows or fails. Symptoms depend on which pathways are hit: vision, movement, sensation,
balance. About 3.1 million people had MS in 2024; it usually begins between 20 and 40 and is two to three times more
common in women. In the body's own nerves, Guillain–Barré syndrome strips Schwann-cell myelin and can slow conduction to
below 20 m/s.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The spike's speed is **not** the speed of electrons in a wire, nor of ions in the axon. Each ion moves a few
nanometres across the membrane. What travels is a *pattern*: a region of opened sodium channels that keeps triggering
its neighbour. And "the signal jumps" in a myelinated axon does not mean nothing happens in between: current flows
passively along the internode, it simply does not have to rebuild a spike there.`,
    },
  ],
  worked: {
    problem: `An unmyelinated axon is 2 µm across, with membrane resistance $R_m = 2500$ Ω·cm² and axoplasm resistivity
$R_i = 70$ Ω·cm. Find its length constant, and the fraction of a steady 10 mV depolarisation that is left 1 mm away.`,
    steps: [
      'Put everything in centimetres: $d = 2$ µm $= 2 \\times 10^{-4}$ cm.',
      `$\\lambda = \\sqrt{R_m d / 4R_i} = \\sqrt{2500 \\times 2 \\times 10^{-4} / (4 \\times 70)} = \\sqrt{${fmt((2500 * 2e-4) / 280)}}$ cm $\\approx ${fmt(lambdaUm(2500, 2, 70) / 1e4)}$ cm, about ${fmt(lambdaUm(2500, 2, 70), 2)} µm.`,
      `At $x = 1000$ µm: $x/\\lambda = 1000/${fmt(lambdaUm(2500, 2, 70))} \\approx ${fmt(1000 / lambdaUm(2500, 2, 70))}$.`,
      `$V/V_0 = e^{-${fmt(1000 / lambdaUm(2500, 2, 70))}} \\approx ${fmt(Math.exp(-1000 / lambdaUm(2500, 2, 70)))}$, so 10 mV becomes about ${fmt(10 * Math.exp(-1000 / lambdaUm(2500, 2, 70)), 2)} mV.`,
    ],
    answer: `The length constant is about 0.4 mm, and only about 9% of the voltage survives a millimetre of passive
cable: about 0.9 mV of the original 10. To travel further the signal has to be regenerated as a spike.`,
  },
  problems: [
    {
      id: 'length-constant',
      make(rng) {
        const d = rng.pick([0.5, 1, 2, 5, 10, 500])
        const Rm = rng.pick([1000, 2500, 10000, 20000])
        const Ri = rng.pick([30, 70, 100, 200])
        const lam = lambdaUm(Rm, d, Ri)
        return {
          kind: 'numeric',
          prompt: `An unmyelinated axon is ${d} µm in diameter, with specific membrane resistance $R_m = ${Rm.toLocaleString('en-US')}$ Ω·cm²
and axoplasm resistivity $R_i = ${Ri}$ Ω·cm. What is its length constant $\\lambda = \\sqrt{R_m d / 4R_i}$, in µm?`,
          answer: lam,
          unit: 'µm',
          solution: `$d = ${fmt(d * 1e-4)}$ cm. $\\lambda = \\sqrt{${Rm} \\times ${fmt(d * 1e-4)} / (4 \\times ${Ri})} = \\sqrt{${fmt((Rm * d * 1e-4) / (4 * Ri))}}$ cm
$= ${fmt(lam / 1e4)}$ cm $=$ ${num(lam)} µm.`,
          hint: 'Work in centimetres, then convert: 1 cm = 10,000 µm.',
        }
      },
    },
    {
      id: 'attenuation',
      make(rng) {
        const lam = rng.pick([100, 200, 300, 500, 1000])
        const x = rng.pick([50, 100, 250, 500, 1000])
        const V0 = rng.pick([5, 10, 20])
        const V = V0 * Math.exp(-x / lam)
        return {
          kind: 'numeric',
          prompt: `A steady depolarisation of ${V0} mV is held at one point of a passive cable with length constant
${lam} µm. How large is it ${x} µm away, in mV?`,
          answer: V,
          unit: 'mV',
          solution: `$V = V_0 e^{-x/\\lambda} = ${V0} \\times e^{-${x}/${lam}} = ${V0} \\times ${fmt(Math.exp(-x / lam))} =$ ${num(V)} mV.`,
        }
      },
    },
    {
      id: 'sqrt-scaling',
      make(rng) {
        const d1 = rng.pick([0.25, 1, 4, 100, 500])
        const v1 = Number(unmyelinated(d1).toPrecision(2))
        // Only scale down from axons thick enough that a quarter of the diameter is still a real axon.
        const k = rng.pick(d1 >= 4 ? [0.25, 4, 9, 16] : [4, 9, 16])
        const d2 = d1 * k
        const v2 = v1 * Math.sqrt(k)
        return {
          kind: 'numeric',
          prompt: `An unmyelinated axon ${d1} µm across conducts spikes at ${v1} m/s. Assuming speed grows with the square root
of diameter and nothing else changes, how fast would an axon ${fmt(d2)} µm across conduct, in m/s?`,
          answer: v2,
          unit: 'm/s',
          solution: `$v_2 = v_1\\sqrt{d_2/d_1} = ${v1} \\times \\sqrt{${fmt(k)}} =$ ${num(v2)} m/s.`,
        }
      },
    },
    {
      id: 'diameter-for-speed',
      make(rng) {
        const target = rng.pick([50, 75, 100, 120])
        const d = SQUID.d * (target / SQUID_V) ** 2
        return {
          kind: 'numeric',
          prompt: `A squid giant axon 500 µm across conducts at 25 m/s without myelin. If speed scales as $\\sqrt{d}$, how wide
would an unmyelinated axon need to be to conduct at ${target} m/s, in mm?`,
          answer: d / 1000,
          unit: 'mm',
          solution: `$d = 500\\ \\text{µm} \\times (${target}/25)^2 = 500 \\times ${fmt((target / SQUID_V) ** 2)} = ${fmt(d)}$ µm $=$ ${num(d / 1000)} mm.
A myelinated fibre does it at about ${fmt(target / MYELIN_FACTOR, 2)} µm.`,
        }
      },
    },
    {
      id: 'myelinated-time',
      make(rng) {
        const d = rng.pick([5, 8, 10, 15, 20])
        const L = rng.pick([0.3, 0.5, 1])
        const v = MYELIN_FACTOR * d
        const tMs = (L / v) * 1000
        return {
          kind: 'numeric',
          prompt: `A myelinated fibre is ${d} µm in diameter. Using $v \\approx 5.7$ m/s per µm of diameter, how long does a
spike take to travel ${L} m along it, in ms?`,
          answer: tMs,
          unit: 'ms',
          solution: `$v = 5.7 \\times ${d} = ${fmt(v)}$ m/s. $t = ${L} / ${fmt(v)} = ${fmt(L / v)}$ s $=$ ${num(tMs)} ms.`,
        }
      },
    },
    {
      id: 'effective-diffusion',
      make(rng) {
        const lamMm = rng.pick([0.2, 0.3, 0.5, 1, 6.5])
        const tau = rng.pick([1, 5, 10, 20])
        const D = (lamMm * 1e-3) ** 2 / (tau * 1e-3)
        return {
          kind: 'numeric',
          prompt: `In the cable equation, voltage spreads like a diffusing substance with $D_{\\text{eff}} = \\lambda^2/\\tau$. For
an axon with $\\lambda = ${lamMm}$ mm and membrane time constant $\\tau = ${tau}$ ms, what is $D_{\\text{eff}}$ in m²/s?`,
          answer: D,
          unit: 'm²/s',
          solution: `$\\lambda = ${fmt(lamMm * 1e-3)}$ m, $\\tau = ${fmt(tau * 1e-3)}$ s. $D_{\\text{eff}} = ${fmt((lamMm * 1e-3) ** 2)} / ${fmt(tau * 1e-3)} =$ ${num(D)} m²/s,
about ${num(D / 1e-11, 2)} times a protein's 10 µm²/s in cytoplasm.`,
        }
      },
    },
    {
      id: 'why-myelin',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does wrapping an axon in myelin make spikes travel faster?',
          options: [
            'It raises the resistance and lowers the capacitance of the wall, so current spreads far along the axon before leaking, and spikes need only be regenerated at the nodes.',
            'It conducts electricity itself, carrying the current along the outside of the axon like a wire.',
            'It supplies extra sodium ions at each node so the spike is larger and therefore faster.',
            'It makes the axon wider, and speed grows with the square root of diameter.',
          ],
          correct: 0,
          solution: `Myelin is insulation, not a conductor. Less leak and less charge to move means the passive spread between nodes is
long and fast; channels concentrated at the nodes rebuild the spike there.`,
        }
      },
    },
    {
      id: 'ms',
      make() {
        return {
          kind: 'choice',
          prompt: 'In multiple sclerosis, a stretch of axon in the spinal cord loses its myelin. What happens to spikes reaching that stretch?',
          options: [
            'Current leaks out along the bare stretch, so the next node may fail to reach threshold: conduction slows or is blocked.',
            'Spikes speed up, because nothing now separates the axon from the extracellular fluid.',
            'Nothing changes, because the nodes of Ranvier still have their sodium channels.',
            'The spikes become larger, because more membrane is exposed to sodium.',
          ],
          correct: 0,
          solution: `Without insulation the internode leaks and has a larger capacitance to charge, and it has few sodium channels of its
own, so the passive current may be too weak to fire the next node.`,
        }
      },
    },
    {
      id: 'order-speeds',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these nerve fibres from slowest to fastest conduction.',
          items: [
            'A bare C fibre 1 µm across',
            'A thinly myelinated Aδ fibre 2 µm across',
            'The bare squid giant axon, 500 µm across',
            'A myelinated Aβ fibre 10 µm across',
            'A myelinated Aα fibre 18 µm across',
          ],
          solution: 'C fibre about 1 m/s; a 2 µm Aδ fibre roughly 10 m/s (the class spans 3-30 m/s); squid about 25 m/s; Aβ 33-75 m/s; Aα 80-120 m/s.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Rall, "Cable theory for neurons", Handbook of Physiology, Section 1, The Nervous System, Vol. I, Ch. 3',
      url: 'https://web.as.uky.edu/biology/faculty/cooper/Bio380-Neurophysiology%20seminar/ch3-Core%20conductor%20theory%20and%20cable%20neurons.pdf',
      detail:
        'Table 1: squid axon d ≈ 500 µm, R_m ≈ 1×10³ Ω·cm², R_i ≈ 30 Ω·cm, λ ≈ 0.65 cm, τ ≈ 1 ms. Table 3: cat spinal motoneurons R_m ≈ 2,500 Ω·cm², R_i ≈ 70 Ω·cm, τ ≈ 5 ms.',
    },
    {
      title: 'Wikipedia: Cable theory',
      url: 'https://en.wikipedia.org/wiki/Cable_theory',
      detail: 'Cable equation as a diffusion equation; voltage at one λ is 36.8% at steady state; typical time constant about 20 ms (1-2 ms to 100 ms or more); Kelvin\'s telegraph cables in the 1850s, applied to nerve by Hoorweg in 1898.',
    },
    {
      title: 'Wikipedia: Nerve conduction velocity',
      url: 'https://en.wikipedia.org/wiki/Nerve_conduction_velocity',
      detail: 'Sensory fibre table: Aα (proprioception, Golgi tendon organ) 13-20 µm, 80-120 m/s; Aβ cutaneous mechanoreceptors; Aδ touch, nociceptors, cold; C nociceptors, warmth; Aβ 6-12 µm, 33-75 m/s; Aδ 1-5 µm, 3-30 m/s; C 0.2-1.5 µm, 0.5-2.0 m/s; overall about 0.5 to over 120 m/s; Guillain–Barré can slow conduction below 20 m/s.',
    },
    {
      title: 'Wikipedia: Squid giant axon',
      url: 'https://en.wikipedia.org/wiki/Squid_giant_axon',
      detail: 'Typically about 0.5 mm in diameter; conduction velocity about 25 m/s.',
    },
    {
      title: 'Case Western NeuroWiki, "Reading Cables II"',
      url: 'https://neurowiki.case.edu/wiki/Reading_Cables_II',
      detail: 'Velocity of an unmyelinated axon proportional to the square root of its diameter; myelinated proportional to diameter.',
    },
    {
      title: 'Arbuthnott, Boyd & Kalu (1980), "Ultrastructural dimensions of myelinated peripheral nerve fibres in the cat and their relation to conduction velocity", J. Physiol. 308:125-157',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1274542',
      detail: 'Velocity = 5.7 × external diameter for group I and α fibres (4.6 × for smaller groups); internode length related to diameter (Hursh).',
    },
    {
      title: 'Huxley & Stämpfli (1949), "Evidence for saltatory conduction in peripheral myelinated nerve fibres", J. Physiol. 108:315-339',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1392492',
    },
    {
      title: 'Wikipedia: Node of Ranvier',
      url: 'https://en.wikipedia.org/wiki/Node_of_Ranvier',
      detail: 'Nodes 1-2 µm; internodes up to (and occasionally over) 1.5 mm; spacing varies with fibre diameter; high density of voltage-gated Na⁺ channels; discovered by Ranvier in 1878.',
    },
    {
      title: 'Wikipedia: Myelin',
      url: 'https://en.wikipedia.org/wiki/Myelin',
      detail: 'Oligodendrocytes (CNS, several axons each) and Schwann cells (PNS, one segment each); 60-75% lipid by dry mass; lowers capacitance and raises resistance; all vertebrates except jawless fish; myelin-like sheaths in some crustaceans.',
    },
    {
      title: 'Open textbook, Sensation and Perception (University of Minnesota), "Conduction velocity and myelin"',
      url: 'https://open.lib.umn.edu/sensationandperception/chapter/conduction-velocity-and-myelin/',
      detail: 'The thinnest axons (< 1 µm) are unmyelinated and conduct at about 1 m/s; the fattest myelinated axons exceed 100 m/s.',
    },
    {
      title: 'Wikipedia: Multiple sclerosis',
      url: 'https://en.wikipedia.org/wiki/Multiple_sclerosis',
      detail: 'About 3.1 million people affected in 2024; usually begins between 20 and 40; two to three times more common in women; immune damage to myelin.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'Protein diffusion coefficient about 10 µm²/s in cytoplasm.',
    },
  ],
  media: ['myelinated-fibres-nodes-of-ranvier'],
}
