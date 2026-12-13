import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Hodgkin–Huxley squid axon parameters in the modern convention (rest near −65 mV), as in Sterratt et al.,
 * Principles of Computational Modelling in Neuroscience, Box 3.5, and in src/sims/models.ts.
 * Units: µF/cm², mS/cm², mV.
 */
const HH = { C: 1, gNa: 120, gK: 36, gL: 0.3, ENa: 50, EK: -77, EL: -54.4 }

/** Rate functions (per ms, V in mV) in the shifted form used by the simulation. */
const rates = {
  am: (v: number) => (Math.abs(v + 40) < 1e-7 ? 1 : (0.1 * (v + 40)) / (1 - Math.exp(-(v + 40) / 10))),
  bm: (v: number) => 4 * Math.exp(-(v + 65) / 18),
  ah: (v: number) => 0.07 * Math.exp(-(v + 65) / 20),
  bh: (v: number) => 1 / (1 + Math.exp(-(v + 35) / 10)),
  an: (v: number) => (Math.abs(v + 55) < 1e-7 ? 0.1 : (0.01 * (v + 55)) / (1 - Math.exp(-(v + 55) / 10))),
  bn: (v: number) => 0.125 * Math.exp(-(v + 65) / 80),
}
const inf = (a: number, b: number) => a / (a + b)
const tau = (a: number, b: number) => 1 / (a + b)
const gateRow = (v: number) => {
  const m = [rates.am(v), rates.bm(v)] as const
  const h = [rates.ah(v), rates.bh(v)] as const
  const n = [rates.an(v), rates.bn(v)] as const
  return `| ${v < 0 ? '−' + -v : v} mV | ${fmt(inf(...m), 2)} (${fmt(tau(...m), 2)} ms) | ${fmt(inf(...h), 2)} (${fmt(tau(...h), 2)} ms) | ${fmt(inf(...n), 2)} (${fmt(tau(...n), 2)} ms) |`
}

/** Hodgkin et al. (1952) estimated Q10 ≈ 3 for the gating time constants (Sterratt et al. Ch. 3). */
const Q10 = 3

/** Ionic currents in µA/cm² for given voltage and gates. */
function currents(v: number, m: number, h: number, n: number) {
  const iNa = HH.gNa * m ** 3 * h * (v - HH.ENa)
  const iK = HH.gK * n ** 4 * (v - HH.EK)
  const iL = HH.gL * (v - HH.EL)
  return { iNa, iK, iL }
}

const restV = -65
const restM = inf(rates.am(restV), rates.bm(restV))
const restH = inf(rates.ah(restV), rates.bh(restV))
const restN = inf(rates.an(restV), rates.bn(restV))

export const hodgkinHuxley: Topic = {
  id: 'l7-hodgkin-huxley',
  level: 7,
  unit: 'neuron',
  title: 'Hodgkin and Huxley: the spike as a circuit',
  summary:
    'A capacitor in parallel with three voltage-dependent resistors and batteries, plus three gating variables that relax toward voltage-dependent targets, reproduces the action potential and predicted its speed to within 12%.',
  prereqs: ['l7-action-potential'],
  minutes: 25,
  why: `A voltage trace shows a nerve cell firing, but a rising voltage both opens channels and results from
channels opening. How do you separate cause and effect? Hold the voltage still and watch the current
instead.`,
  body: [
    {
      kind: 'text',
      md: `**The problem with watching a spike.** In a spike, voltage and channels chase each other: the voltage
opens channels, and the channels change the voltage. Recording the voltage alone cannot untangle cause from effect.

The way out was the **voltage clamp**, introduced by Kenneth Cole and George Marmont on the squid giant axon in 1947. A
wire inside the axon measures the voltage; a feedback amplifier compares it with a voltage the experimenter chooses and
injects whatever current is needed to hold it there. The injected current is then equal and opposite to the current the
membrane's own channels are passing. Step the voltage from −65 to 0 mV and hold it: once the capacitor has charged,
almost at once, the recorded current is the ionic current alone, at a voltage that is no longer changing.`,
    },
    {
      kind: 'text',
      md: `**Separating the ions.** A step to around 0 mV gives a brief inward current followed by a sustained outward one.
Hodgkin and Huxley identified the parts by changing the bathing solution: replace most of the outside sodium and the early
inward current shrinks or reverses, leaving the later outward potassium current. (In 1964 the pufferfish poison
**tetrodotoxin**, which plugs voltage-gated sodium channels at nanomolar concentrations, made the same separation
routine.) Repeating the steps at many voltages gave the size and the time course of each current as a function of
voltage. In the summer of 1952 they published the results in five papers in the *Journal of Physiology*; Hodgkin,
Huxley and John Eccles shared the 1963 Nobel Prize.`,
    },
    {
      kind: 'text',
      md: `**The circuit.** Picture one square centimetre of membrane as four elements side by side, all connecting the
inside to the outside:

- a **capacitor** $C$ (the lipid bilayer, 1 µF/cm²);
- a **sodium branch**: a resistor of conductance $g_{Na}$ in series with a battery $E_{Na}$;
- a **potassium branch**: $g_K$ in series with $E_K$;
- a **leak branch**: a fixed small $g_L$ with $E_L$, lumping everything else.

A conductance $g$ is one over a resistance, measured in siemens (S); membranes deal in millisiemens per cm² (mS/cm²).
Each branch obeys Ohm's law with the driving force of Level 0: $I_{\\text{ion}} = g_{\\text{ion}}(V - E_{\\text{ion}})$.
Charge conservation says that any injected current $I$ either charges the capacitor or leaves through a branch:

$$C\\,\\frac{dV}{dt} = I - g_{Na}(V - E_{Na}) - g_K(V - E_K) - g_L(V - E_L).$$

With constant conductances this is just an RC circuit relaxing toward a weighted average of the batteries, the Goldman
picture in electrical form. Everything interesting is in how $g_{Na}$ and $g_K$ change with voltage and time.`,
    },
    {
      kind: 'check',
      prompt: `Hold the voltage exactly at the sodium reversal potential. If more sodium channels open, what happens to
the net sodium current?`,
      explanation: `It stays zero. Each open channel contributes conductance, but the driving voltage is zero. A trace showing
no current at this voltage cannot tell you whether the gates are closed.`,
    },
    {
      kind: 'text',
      md: `**Gates.** Hodgkin and Huxley found they could fit the potassium conductance by imagining that a channel has
four independent gates, each open with probability $n$, and conducts only when all four are open:
$g_K = \\bar g_K\\, n^4$, where $\\bar g_K$ is the conductance with every channel open. Sodium needed three fast
activation gates $m$ and one slow inactivation gate $h$: $g_{Na} = \\bar g_{Na}\\, m^3 h$.

Each gate flips between shut and open with voltage-dependent rates $\\alpha(V)$ (opening) and $\\beta(V)$ (closing),
like the two-state systems of Level 0:

$$\\frac{dx}{dt} = \\alpha(V)(1 - x) - \\beta(V)\\,x, \\qquad x = m, h, n.$$

At a fixed voltage this is a simple exponential relaxation toward a target $x_\\infty = \\alpha/(\\alpha + \\beta)$ with time
constant $\\tau_x = 1/(\\alpha + \\beta)$. Under the voltage clamp the voltage *is* fixed, which is why each gate could be
measured on its own. The fitted $\\alpha$ and $\\beta$ are smooth functions of voltage (exponentials and their
relatives); the four equations together, voltage plus three gates, are the **Hodgkin–Huxley model**.`,
    },
    {
      kind: 'text',
      md: `**The numbers** (squid axon at 6.3 °C, voltages shifted so that rest is −65 mV, the form used by the
simulation):

| Quantity | Value |
|---|---|
| Membrane capacitance $C$ | 1 µF/cm² |
| Maximum sodium conductance $\\bar g_{Na}$ | 120 mS/cm², with $E_{Na} = +50$ mV |
| Maximum potassium conductance $\\bar g_K$ | 36 mS/cm², with $E_K = -77$ mV |
| Leak conductance $g_L$ | 0.3 mS/cm², with $E_L = -54.4$ mV |

And the gates' targets and time constants, $x_\\infty$ ($\\tau_x$), computed from the model's rate functions:

| Voltage | $m$ (Na⁺ activation) | $h$ (Na⁺ inactivation) | $n$ (K⁺ activation) |
|---|---|---|---|
${[-65, -55, -40, 0].map(gateRow).join('\n')}

Read it column by column. $m$ is **fast** (a few tenths of a millisecond) and swings from nearly shut at rest to nearly
open above −20 mV. $h$ does the **opposite**, open at rest and shut when depolarised, and it is much slower: its time
constant runs from about 4 times $m$'s when depolarised to about 36 times at rest. $n$ rises with depolarisation, and is
slow in the same way. Those three facts are the whole spike.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `$$C\\frac{dV}{dt} = I - \\bar g_{Na} m^3 h\\,(V - E_{Na}) - \\bar g_K n^4 (V - E_K) - g_L (V - E_L)$$

A capacitor, three conductances with batteries, and gates that relax toward voltage-dependent targets. **Fast $m$** gives
the positive feedback, **slow $h$** shuts sodium off, **slow $n$** turns potassium on: the separation of time scales is
what makes a spike.`,
    },
    {
      kind: 'sim',
      sim: 'action-potential',
      caption:
        'The Hodgkin–Huxley model, solved numerically. The lower plot shows the three gates. At rest m is near 0.05, h near 0.6 and n near 0.3. During the spike m leaps up within a fraction of a millisecond, then h falls and n rises over the next millisecond or two. After the spike, h is still low and n still high for several milliseconds: try the second pulse at different delays and watch those two curves decide whether it fires.',
    },
    {
      kind: 'text',
      md: `**A spike, gate by gate.** At rest, $m^3h \\approx ${fmt(restM ** 3 * restH, 1)}$ and $n^4 \\approx ${fmt(restN ** 4, 2)}$, so
the sodium conductance is about ${fmt(HH.gNa * restM ** 3 * restH, 1)} mS/cm² and the potassium conductance about
${fmt(HH.gK * restN ** 4, 2)} mS/cm²: potassium (with the leak) dominates and the voltage sits near −65 mV.

1. A pulse depolarises the membrane by a few millivolts. $m$, being fast, follows almost at once; since $g_{Na}$ goes as
   $m^3$, a small rise in $m$ is a large rise in sodium conductance. Inward sodium current depolarises further: positive
   feedback. In the simulation the upstroke reaches about 300 mV per ms.
2. Near the peak, about +40 mV, $m$ is about 0.9 but $h$ has already fallen to about a third, so the sodium conductance
   peaks at about 30 mS/cm², a quarter of its maximum. Meanwhile $n$ has climbed.
3. $h$ keeps falling and $n$ keeps rising. Outward potassium current wins; the voltage drops, $m$ follows it down, and the
   sodium current collapses.
4. With $n$ still high, the potassium conductance is many times its resting value, and the voltage undershoots toward
   $E_K$. $n$ relaxes over several milliseconds, and $h$ recovers over a similar time: that window is the refractory
   period.`,
    },
    {
      kind: 'text',
      md: `**The prediction.** So far the model was fitted to clamped patches. The test was whether it could produce a
*travelling* spike in an unclamped axon. Hodgkin and Huxley added the spread of current along the axon (the cable
equation of the next topic) and solved the equations numerically for a pulse travelling at a steady speed, which they
had to find by trial: only one speed gives a solution that neither blows up nor dies away. The answer was **18.8 m/s**; the
measured speed in the same kind of axon, at 18.5 °C, was **21.2 m/s**. Nothing in the fit had been told about speed.

Temperature matters because gating is a chemical reaction. Hodgkin and colleagues estimated that the gates' time
constants change by a factor of about 3 for every 10 °C (a **$Q_{10}$** of about 3); conductances themselves typically change
by only 1.2-1.5 times per 10 °C. Their equations were measured at 6.3 °C; to compare with the warmer experiment, the rates are
scaled up accordingly.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Squid axon: $\\bar g_{Na} = 120$, $\\bar g_K = 36$, $g_L = 0.3$ mS/cm²; $C = 1$ µF/cm²; $E_{Na} = +50$,
$E_K = -77$ mV. Gate time constants: $m$ about 0.2-0.5 ms, $h$ and $n$ about 1-8 ms at 6.3 °C, roughly 3 times faster
per 10 °C warmer. Predicted speed 18.8 m/s against 21.2 m/s measured.`,
    },
    {
      kind: 'text',
      md: `**What the gates turned out to be.** Hodgkin and Huxley did not know what a channel was; their gating
variables were a description that fitted. The fourth power of $n$ was nonetheless prophetic: a voltage-gated potassium
channel is built from four subunits, and all four must change shape before the pore opens. Patch
clamp recordings later showed the gates as real shape changes in single protein molecules, opening and shutting
at random with the voltage-dependent rates that the averaged $\\alpha$ and $\\beta$ describe.

The same framework, with different channels and numbers, describes heart cells, muscle and the many neuron types of the
brain. Simpler descendants, which keep only "integrate to a threshold, then reset", are the units of many large network
models (the last topic of this unit).`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The model is a fit, not a blueprint. Treating three sodium activation gates and one inactivation gate as
independent coin flips is an approximation, and detailed models of single sodium channels use more states linked to each
other. The $m^3h$ form survives because it reproduces the measured currents well, not because the channel is literally
built that way.`,
    },
  ],
  worked: {
    problem: `At one instant during a spike in the model, $V = -40$ mV, $m = 0.5$, $h = 0.5$ and $n = 0.4$. With
$\\bar g_{Na} = 120$, $\\bar g_K = 36$, $g_L = 0.3$ mS/cm², $E_{Na} = +50$, $E_K = -77$, $E_L = -54.4$ mV and $C = 1$
µF/cm², and no injected current, find each ionic current and the rate of change of the voltage.`,
    steps: [
      `Sodium: $g_{Na} = 120 \\times 0.5^3 \\times 0.5 = 7.5$ mS/cm². $I_{Na} = 7.5 \\times (-40 - 50) = -675$ µA/cm² (negative: inward).`,
      `Potassium: $g_K = 36 \\times 0.4^4 = 0.92$ mS/cm². $I_K = 0.92 \\times (-40 + 77) \\approx +34$ µA/cm² (outward).`,
      'Leak: $I_L = 0.3 \\times (-40 + 54.4) \\approx +4.3$ µA/cm².',
      'Total ionic current: $-675 + 34 + 4.3 \\approx -637$ µA/cm².',
      '$C\\,dV/dt = -(\\text{total}) = +637$ µA/cm², so $dV/dt \\approx 637$ mV/ms. (1 µA/µF is 1 V/s, which is 1 mV/ms.)',
    ],
    answer: `The sodium current dwarfs the others and the voltage is shooting upward at over 600 mV per millisecond: this
moment is on the steep upstroke. Note that the sodium conductance here is only 7.5 of a possible 120 mS/cm²; the
huge driving force (90 mV) does the rest.`,
  },
  problems: [
    {
      id: 'sodium-current',
      make(rng) {
        const v = rng.pick([-50, -40, -30, -20, 0, 20])
        const m = rng.pick([0.3, 0.5, 0.7, 0.9])
        const h = rng.pick([0.2, 0.4, 0.6])
        const { iNa } = currents(v, m, h, 0)
        return {
          kind: 'numeric',
          prompt: `In the Hodgkin–Huxley model, $\\bar g_{Na} = 120$ mS/cm² and $E_{Na} = +50$ mV. At $V = ${v}$ mV with
$m = ${m}$ and $h = ${h}$, what is the sodium current $I_{Na} = \\bar g_{Na} m^3 h (V - E_{Na})$, in µA/cm²? Give the sign
(negative means inward).`,
          answer: iNa,
          unit: 'µA/cm²',
          hint: `Work out the sign of the driving voltage first. Only the activation factor is cubed.`,
          solution: `$g_{Na} = 120 \\times ${m}^3 \\times ${h} = ${fmt(HH.gNa * m ** 3 * h)}$ mS/cm². $I_{Na} = ${fmt(HH.gNa * m ** 3 * h)}
\\times (${v} - 50) =$ ${num(iNa)} µA/cm². (mS/cm² times mV gives µA/cm².)`,
        }
      },
    },
    {
      id: 'dvdt',
      make(rng) {
        const v = rng.pick([-60, -50, -30, 0, 20])
        const m = rng.pick([0.1, 0.4, 0.8])
        const h = rng.pick([0.1, 0.3, 0.6])
        const n = rng.pick([0.3, 0.5, 0.7])
        const c = currents(v, m, h, n)
        const total = c.iNa + c.iK + c.iL
        const dvdt = -total / HH.C
        const safe = Math.abs(dvdt) < 0.5 ? null : dvdt
        const nn = safe === null ? n + 0.1 : n
        const c2 = currents(v, m, h, nn)
        const d2 = -(c2.iNa + c2.iK + c2.iL) / HH.C
        return {
          kind: 'numeric',
          prompt: `A Hodgkin–Huxley membrane ($\\bar g_{Na} = 120$, $\\bar g_K = 36$, $g_L = 0.3$ mS/cm²; $E_{Na} = +50$,
$E_K = -77$, $E_L = -54.4$ mV; $C = 1$ µF/cm²) is at $V = ${v}$ mV with $m = ${m}$, $h = ${h}$, $n = ${fmt(nn)}$ and no
injected current. What is $dV/dt$ in mV/ms? Give the sign.`,
          answer: d2,
          unit: 'mV/ms',
          tolerance: 0.06,
          solution: `$I_{Na} = 120 \\times ${m}^3 \\times ${h} \\times (${v} - 50) = ${fmt(c2.iNa)}$; $I_K = 36 \\times ${fmt(nn)}^4 \\times (${v} + 77) = ${fmt(c2.iK)}$;
$I_L = 0.3 \\times (${v} + 54.4) = ${fmt(c2.iL)}$ µA/cm². $dV/dt = -(I_{Na} + I_K + I_L)/C =$ ${num(d2)} mV/ms:
${d2 > 0 ? 'rising' : 'falling'}.`,
        }
      },
    },
    {
      id: 'gate-target',
      make(rng) {
        const a = rng.pick([0.05, 0.2, 0.5, 1, 2, 4])
        const b = rng.pick([0.05, 0.1, 0.3, 1, 4])
        const which = rng.pick(['target', 'time constant'] as const)
        const answer = which === 'target' ? inf(a, b) : tau(a, b)
        return {
          kind: 'numeric',
          prompt: `At a clamped voltage, a gate opens at rate $\\alpha = ${a}$ ms⁻¹ and closes at rate $\\beta = ${b}$ ms⁻¹.
${which === 'target' ? 'What fraction of these gates will be open once it settles ($x_\\infty$)?' : 'What is the time constant $\\tau$ with which it settles, in ms?'}`,
          answer,
          unit: which === 'target' ? '' : 'ms',
          solution: `From $dx/dt = \\alpha(1 - x) - \\beta x$: ${which === 'target' ? `$x_\\infty = \\alpha/(\\alpha + \\beta) = ${a}/${fmt(a + b)} =$ ${num(answer)}.` : `$\\tau = 1/(\\alpha + \\beta) = 1/${fmt(a + b)} =$ ${num(answer)} ms.`}`,
        }
      },
    },
    {
      id: 'q10',
      make(rng) {
        const t1 = 6.3
        const t2 = rng.pick([12, 18.5, 25, 37])
        const tau1 = rng.pick([1, 2, 4, 8])
        const tau2 = tau1 / Q10 ** ((t2 - t1) / 10)
        return {
          kind: 'numeric',
          prompt: `A gating time constant is ${tau1} ms at 6.3 °C. If gating has $Q_{10} = 3$ (rates triple for every
10 °C), what is the time constant at ${t2} °C, in ms?`,
          answer: tau2,
          unit: 'ms',
          solution: `Rates rise by $3^{(${t2} - 6.3)/10} = 3^{${fmt((t2 - t1) / 10)}} = ${fmt(Q10 ** ((t2 - t1) / 10))}$, so time constants shrink by the
same factor: ${tau1} / ${fmt(Q10 ** ((t2 - t1) / 10))} = ${num(tau2)} ms.`,
        }
      },
    },
    {
      id: 'four-gates',
      make(rng) {
        const mode = rng.pick(['forward', 'inverse'] as const)
        if (mode === 'forward') {
          const n = rng.pick([0.2, 0.3, 0.5, 0.7, 0.9])
          return {
            kind: 'numeric',
            prompt: `A potassium channel conducts only if all four of its independent gates are open, and each is open
with probability $n = ${n}$. What fraction of the channels conduct?`,
            answer: n ** 4,
            solution: `$n^4 = ${n}^4 =$ ${num(n ** 4)}. Four gates in series make the channel much less likely to be open than any single gate.`,
          }
        }
        const f = rng.pick([0.01, 0.1, 0.5])
        return {
          kind: 'numeric',
          prompt: `A potassium channel needs all four of its independent gates open. What single-gate open probability
$n$ makes a fraction ${f} of the channels conduct?`,
          answer: f ** 0.25,
          solution: `$n^4 = ${f}$, so $n = ${f}^{1/4} =$ ${num(f ** 0.25)}.`,
        }
      },
    },
    {
      id: 'why-clamp',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why did Hodgkin and Huxley need the voltage clamp to measure how the channels behave?',
          options: [
            'Holding the voltage fixed stops the gates from chasing a changing voltage and removes the capacitive current, so the measured current is the ionic current at one known voltage.',
            'The clamp makes the axon fire a spike on command, so its shape could be recorded many times.',
            'The clamp blocks the sodium channels, so the potassium current could be seen on its own.',
            'Holding the voltage fixed keeps the ion concentrations from changing during a spike.',
          ],
          correct: 0,
          solution: `In a free spike, voltage changes the gates and the gates change the voltage. Clamped, $dV/dt = 0$ so no current
goes into the capacitor, and each gate relaxes at a single, known voltage. Separating sodium from potassium took a change of
bathing solution, not the clamp itself.`,
        }
      },
    },
    {
      id: 'refractory-gates',
      make() {
        return {
          kind: 'choice',
          prompt: 'A few milliseconds after a spike in the Hodgkin–Huxley model, a stimulus that fired the first spike fails. Which gate values explain this?',
          options: [
            'h is still low (sodium channels inactivated) and n is still high (extra potassium conductance).',
            'm is still high, so sodium channels cannot open any further.',
            'n has fallen to zero, so there is no potassium current to shape a spike.',
            'h is still high, so sodium channels are stuck open.',
          ],
          correct: 0,
          solution: `$h$ and $n$ have time constants of milliseconds. Until $h$ recovers there is little sodium conductance to
recruit, and while $n$ is high the extra outward potassium current opposes any depolarisation.`,
        }
      },
    },
    {
      id: 'gate-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Order these changes during a Hodgkin–Huxley spike, from first to last.',
          items: [
            'm rises within a fraction of a millisecond',
            'The voltage peaks near +40 mV',
            'h falls and n rises, so potassium current outweighs sodium current',
            'The voltage undershoots toward E_K while n is still high',
            'n and h relax back to their resting values',
          ],
          solution: 'Fast activation first; then the slow processes (inactivation and potassium activation) take over; their slow recovery sets the undershoot and the refractory period.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Sterratt, Graham, Gillies & Willshaw, Principles of Computational Modelling in Neuroscience, Ch. 3 (Box 3.5)',
      url: 'https://dai.fmph.uniba.sk/courses/comp-neuro/reading/Sterratt_CH3_HH_simulation.pdf',
      detail:
        'C_m = 1 µF/cm²; E_Na = 50, g_Na = 120; E_K = −77, g_K = 36; E_L = −54.4 mV, g_L = 0.3 mS/cm²; recordings and equations at 6.3 °C; calculated velocity 18.8 m/s vs 21.2 m/s measured at 18.5 °C; Q10 about 3 for time constants, 1.2-1.5 for conductances.',
    },
    {
      title: 'Hodgkin & Huxley (1952), "A quantitative description of membrane current and its application to conduction and excitation in nerve", J. Physiol. 117:500-544',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1392413/',
      detail: 'The original model and the conduction-velocity calculation.',
    },
    {
      title: 'Wikipedia: Voltage clamp',
      url: 'https://en.wikipedia.org/wiki/Voltage_clamp',
      detail: 'Cole and Marmont, squid giant axon, spring 1947; feedback amplifier injects current equal and opposite to the ionic current; Hodgkin and Huxley\'s five papers of summer 1952; 1963 Nobel Prize.',
    },
    {
      title: 'Wikipedia: Hodgkin–Huxley model',
      url: 'https://en.wikipedia.org/wiki/Hodgkin%E2%80%93Huxley_model',
      detail: 'Potassium channel of four subunits, hence n⁴; voltage-clamp experiments varying extracellular sodium and potassium; 1963 Nobel Prize.',
    },
    {
      title: 'Wikipedia: Alan Hodgkin',
      url: 'https://en.wikipedia.org/wiki/Alan_Hodgkin',
      detail: 'Five papers in J. Physiol. vols 116-117 (1952); Nobel Prize 1963 shared with Huxley and Eccles.',
    },
    {
      title: 'Wikipedia: Tetrodotoxin',
      url: 'https://en.wikipedia.org/wiki/Tetrodotoxin',
      detail: 'Blocks fast voltage-gated sodium channels at about 1-10 nM; from pufferfish and bacteria; Narahashi and Moore 1964 showed the selective sodium block.',
    },
    {
      title: 'Wikipedia: Patch clamp',
      url: 'https://en.wikipedia.org/wiki/Patch_clamp',
      detail: 'Single-channel recordings (Neher and Sakmann, Nobel Prize 1991).',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 17, Biological Electricity and the Hodgkin–Huxley Model' },
  ],
}
