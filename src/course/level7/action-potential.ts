import { fmt, num } from '../answers'
import { AVOGADRO, ELEMENTARY_CHARGE, FARADAY, thermalVoltage_mV } from '../constants'
import type { Topic } from '../types'

/** Specific membrane capacitance, 1 µF/cm² = 0.01 F/m² (BNID 110759, as in l0-membrane-capacitor). */
const C_SP = 0.01 // F/m²
/** 1 µF/cm² expressed per µm². */
const C_PER_UM2 = C_SP * 1e-12 // F/µm²
/** Keynes's measured extra Na⁺ entry per impulse in squid giant axon, pmol/cm² (Hille, Handbook of Physiology ch. 4). */
const KEYNES_PMOL_CM2 = 3.5
/** (kT/e) ln 10 at 37 °C, mV. */
const DECADE = thermalVoltage_mV() * Math.LN10

/** Minimum monovalent ions per µm² to swing a 1 µF/cm² membrane by dV millivolts. */
const ionsPerUm2 = (dV_mV: number) => (C_PER_UM2 * dV_mV * 1e-3) / ELEMENTARY_CHARGE

/**
 * Fraction of an axon's internal Na⁺ that enters in one spike: (k C ΔV · πd) / (c F · πd²/4) = 4 k C ΔV / (F c d).
 * dV in mV, c in mM (= mol/m³), d in µm, k the overlap factor (actual over minimum).
 */
const naFraction = (dV_mV: number, c_mM: number, d_um: number, k: number) =>
  (4 * k * C_SP * dV_mV * 1e-3) / (FARADAY * c_mM * d_um * 1e-6)

const keynesIonsPerUm2 = (KEYNES_PMOL_CM2 * 1e-12 * AVOGADRO) / 1e8
const squidFraction = (KEYNES_PMOL_CM2 * 1e-12) / ((50 * 5e-4) / 4 / 1e4) // mol/cm² over mol/cm² of membrane
const thinFraction = naFraction(100, 15, 1, 1.3)

export const actionPotential: Topic = {
  id: 'l7-action-potential',
  level: 7,
  unit: 'neuron',
  title: 'The action potential',
  summary:
    'A nerve impulse is a voltage spike of about 100 mV lasting about a millisecond: sodium channels open, sodium rushes in, potassium follows out, and only a few thousand ions per square micron need to cross.',
  prereqs: ['l0-nernst', 'l0-membrane-capacitor', 'l1-membrane-proteins'],
  minutes: 22,
  why: `Every thought, sensation and movement you have is carried by brief voltage spikes running along nerve cells. The
spike is built from parts you already know: two ion gradients, a membrane that acts as a capacitor, and channels that
open and shut. Put them together with one feedback loop and you get a signal that is all-or-nothing, self-renewing and
cheap enough to fire billions of times a second across a brain. The rest of this level, from synapses to learning to
what a neuron computes, is built on it.`,
  body: [
    {
      kind: 'text',
      md: `**A neuron** is a cell specialised to carry electrical signals. It has a **cell body** (the part with the
nucleus), many branching **dendrites** that receive signals from other cells, and one long thin **axon** that sends
its own signal on, sometimes for a metre. The signal it sends is the **action potential**, also called a nerve
impulse or simply a **spike**: a brief reversal of the membrane voltage that travels down the axon. The micrograph
below shows one.

Most axons are far too thin to work on directly, so the classic experiments used the **squid giant axon**, a nerve
fibre up to 1.5 mm wide, typically about 0.5 mm. In 1939, at the marine laboratory in Plymouth, Alan Hodgkin and Andrew
Huxley slid a fine tube lengthways inside one and recorded the voltage across the membrane during a spike from inside
the fibre. The animation below (a drawing, not real footage) shows what they were measuring.`,
    },
    {
      kind: 'media',
      id: 'pyramidal-neuron-golgi-hippocampus',
      caption:
        'A real light micrograph, not a drawing: one neuron from a human hippocampus, stained black by the Golgi method, which fills a few cells at random and leaves the rest invisible. The blob is the cell body and the branching lines are its dendrites; the axon leaves from the other side. Everything in this topic happens across the membrane of a cell shaped like this.',
    },
    {
      kind: 'media',
      id: 'action-potential-harvard',
      caption:
        'An animation, not real footage: a neuron at its resting voltage and then firing an action potential, with the ion movements shown. Watch which ions move, and in which direction, at each stage, and compare with the steps below.',
    },
    {
      kind: 'text',
      md: `**What the electrode sees.** Put one electrode inside the axon and one in the seawater outside. At rest the
inside sits at about −65 mV (−60 to −70 mV in most neurons). Now inject a small pulse of positive charge: the voltage
rises a little and sags back, just as a capacitor charged through a leak should. Inject a slightly bigger pulse and
something different happens. Once the voltage passes a **threshold**, typically about 15 mV above rest (around
−55 mV), it takes off by itself: it shoots up past zero to roughly +40 mV, falls back within about a millisecond,
dips briefly *below* the resting voltage, and then recovers.

| Feature | Typical value |
|---|---|
| Resting voltage | −60 to −70 mV |
| Threshold | about 15 mV above rest |
| Peak | about +40 mV |
| Total swing | about 100 mV (about 120 mV in squid) |
| Duration | about 1 ms (0.75 ms in squid) |

Below threshold, nothing much; above it, the full spike, the same size however hard you push. That is what
**all-or-none** means.`,
    },
    {
      kind: 'text',
      md: `**Two batteries and a switch.** Level 0 gave each ion its own equilibrium voltage, the Nernst potential. For
the squid axon, potassium's is about −77 mV and sodium's about +50 mV (for mammalian cells the textbook values are −90
and +60 mV). The membrane voltage lands wherever the ions it is most permeable to pull it. The Goldman equation made
that exact: with sodium only a few percent as permeable as potassium, a cell rests near $E_K$; with the ratio
$P_{Na}/P_K$ raised to about 20, the same equation puts the voltage near $+50$ mV.

So a spike is the membrane changing which ion it listens to. For a fraction of a millisecond it becomes far more
permeable to Na⁺ than to K⁺, and the voltage swings toward $E_{Na}$; then sodium permeability collapses, potassium
permeability rises above its resting level, and the voltage swings back toward $E_K$, overshooting rest a little on the
way. Nothing about the concentrations changes appreciably; only the permeabilities do.`,
    },
    {
      kind: 'text',
      md: `**The switch is a feedback loop.** The permeabilities change because the channels are **voltage-gated**:
proteins (Level 1) whose pores open or close depending on the voltage across them. Voltage-gated sodium channels open
when the inside becomes less negative (**depolarisation**). Open sodium channels let Na⁺ in, Na⁺ carries positive
charge, positive charge depolarises the membrane further, and that opens more sodium channels. This is **positive
feedback**, and it is why the spike runs away once started.

**Threshold** is the voltage where that loop wins. Below it, any extra inward sodium current is outweighed by the
outward potassium and leak currents trying to restore rest, so the voltage falls back. Above it, the inward current
grows faster than the outward currents can respond, and the voltage escapes. All-or-none follows directly: once the
loop has won, the spike's size is set by the channels and the Nernst potentials, not by the stimulus.`,
    },
    {
      kind: 'check',
      prompt: `Sodium entry makes the voltage rise, which opens more sodium channels. If that loop acted alone, would it
bring the voltage back down after a spike?`,
      explanation: `The loop pushes the voltage up until the drive for sodium entry fades. It supplies no mechanism for a
rapid return to rest. Look for a way to shut off the inward current and a current that carries positive
charge out.`,
    },
    {
      kind: 'text',
      md: `**Two brakes.** A runaway would leave the axon stuck near $E_{Na}$. Two slower processes stop it:

1. **Sodium channels inactivate.** Within about a millisecond of opening, each sodium channel shuts a second, separate
   gate (it **inactivates**) and stays shut, whatever the voltage, until the membrane has been back near rest for a
   while.
2. **Potassium channels open.** Voltage-gated potassium channels respond to the same depolarisation but more slowly.
   They let K⁺ out, positive charge leaves, and the voltage falls. They also close slowly, which is why the voltage
   undershoots toward $E_K$ before settling.

While sodium channels are still inactivated, no stimulus can fire a new spike: the **absolute refractory period**.
Then comes a **relative refractory period**, when some channels have recovered but extra potassium channels are still
open, so a larger stimulus is needed. In neurons the refractory period is usually about a millisecond, though some
neurons stay refractory for more than 20 ms. It caps how fast a neuron can fire and keeps a spike from turning back on
itself as it travels.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `An action potential is the membrane switching from potassium-dominated to sodium-dominated and back.
**Sodium channels opening is positive feedback** (threshold, all-or-none, the upstroke); **sodium inactivation and
potassium channels opening are slower negative feedback** (the fall, the undershoot, the refractory period).`,
    },
    {
      kind: 'sim',
      sim: 'action-potential',
      caption:
        'The 1952 Hodgkin–Huxley model of the squid axon (next topic), resting at −65 mV. A 1 ms pulse of 10 µA/cm² fires a spike that peaks near +40 mV and undershoots toward E_K. Lower the pulse to 5: no spike (threshold is about 7 here). The second pulse, 12 ms later, fails: the axon is still refractory. Raise both pulses to about 16, or the delay to about 15 ms, and it fires again. With the delay under about 8 ms, even 40 µA/cm² (the maximum) cannot fire a second spike.',
    },
    {
      kind: 'text',
      md: `**How many ions does a spike move?** Very few, and Level 0 already has the tools to count them. The membrane is
a capacitor of about 1 µF/cm² ($10^{-14}$ F per µm²). Swinging it by 100 mV takes a charge of
$10^{-14} \\times 0.1 = 10^{-15}$ C per µm², which is

$$\\frac{10^{-15}\\ \\text{C}}{1.6 \\times 10^{-19}\\ \\text{C}} \\approx ${fmt(ionsPerUm2(100), 2).replace(',', '{,}')}\\ \\text{Na}^+\\ \\text{ions per µm}^2.$$

That is the **minimum**: what would be needed if sodium flowed in and stopped before any potassium flowed out. Real
spikes overlap the two currents a little, and the sodium that enters while potassium is leaving does no net charging.
When the squid axon was measured with radioactive sodium, each impulse let in about ${KEYNES_PMOL_CM2} picomoles per
cm² (a picomole is $10^{-12}$ mol), which is about ${fmt(keynesIonsPerUm2, 2)} ions per µm², roughly three times the
minimum. Energy budgets long used a factor of 4 for this waste. Mammalian axons at body temperature turn out to be much
tighter, about 1.3 times the minimum, because their sodium channels inactivate quickly and their potassium channels
open late.`,
    },
    {
      kind: 'text',
      md: `**Compared with what is inside.** For a cylinder of diameter $d$, the sodium that enters per unit of membrane
area is $k\\,C\\,\\Delta V / e$ (with $k$ the overlap factor), and the sodium already inside per unit area is
$c\\,N_A\\,d/4$. The fraction that one spike adds is therefore

$$\\frac{4\\,k\\,C\\,\\Delta V}{F\\,c\\,d}.$$

| Axon | Diameter | Na⁺ inside | Overlap | Na⁺ added per spike | Spikes to raise Na⁺ by 10% |
|---|---|---|---|---|---|
| Squid giant axon | 500 µm | about 50 mM | measured | ${num(squidFraction * 100, 2)}% | about ${fmt(0.1 / squidFraction, 2)} |
| Thin mammalian axon | 1 µm | 15 mM | 1.3 | ${fmt(thinFraction * 100, 2)}% | about ${fmt(0.1 / thinFraction, 2)} |

The fraction scales as $1/d$, because volume grows as $d^2$ but membrane only as $d$. A squid axon with its pumps
poisoned can fire thousands of spikes before its gradients sag. The thinnest axons in your body, about a micron
across, would shift their sodium noticeably within a few dozen spikes, so they depend on the sodium-potassium pump
running all the time. That pumping is a large part of why the brain is so expensive (the last topic of this unit).`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**About 100 mV, about 1 ms, threshold about 15 mV above rest.** A 100 mV swing needs at least
**about 6,200 Na⁺ ions per µm²** of membrane (the same count as in *The membrane as a capacitor*); real spikes use
about 1.3 times that in mammals and about 3-4 times in squid. Each spike changes the sodium concentration inside a large axon by parts per million.`,
    },
    {
      kind: 'text',
      md: `**Seeing single channels.** Each voltage-gated channel is one protein that flips between closed and open. In
the late 1970s and early 1980s Erwin Neher and Bert Sakmann developed the **patch clamp**: a glass pipette with a tip
about a micron across is pressed against a cell until it seals with a resistance of 10-100 gigaohms, so the few
channels in the patch under the tip can be recorded on their own (Nobel Prize 1991). A single open channel carries a
few picoamperes, roughly ten million ions a second, and it opens and closes abruptly, in steps. The smooth currents of a
whole axon are the average of thousands of such random switches. The next topic turns that average into equations.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Two common misreadings. First, the spike does **not** end because sodium "runs out" or the concentrations
even out: the inside concentration changes by parts per million to a fraction of a percent. It ends because channels
close and others open. Second, the peak does **not** reach $E_{Na}$: potassium channels and sodium inactivation are
already acting by the time the voltage gets near +40 mV, so the membrane never becomes permeable to sodium alone.`,
    },
  ],
  worked: {
    problem: `A squid giant axon 0.5 mm in diameter lets in ${KEYNES_PMOL_CM2} pmol of Na⁺ per cm² of membrane on each
impulse, and holds about 50 mM Na⁺ inside. How many Na⁺ ions enter through 1 cm of axon per impulse, and what fraction
of the sodium inside that stretch is that?`,
    steps: [
      'Membrane area of 1 cm of axon: $\\pi d L = \\pi \\times 0.05\\ \\text{cm} \\times 1\\ \\text{cm} \\approx 0.157$ cm².',
      `Sodium entering: $${KEYNES_PMOL_CM2} \\times 10^{-12}\\ \\text{mol/cm}^2 \\times 0.157\\ \\text{cm}^2 \\approx ${fmt(KEYNES_PMOL_CM2 * 1e-12 * Math.PI * 0.05)}$ mol, or $\\times 6.02 \\times 10^{23}$: about ${num(KEYNES_PMOL_CM2 * 1e-12 * Math.PI * 0.05 * AVOGADRO, 2)} ions.`,
      'Volume of 1 cm of axon: $\\pi (0.025\\ \\text{cm})^2 \\times 1\\ \\text{cm} \\approx 1.96 \\times 10^{-3}$ cm³ $= 1.96 \\times 10^{-6}$ L.',
      `Sodium inside: $0.050\\ \\text{mol/L} \\times 1.96 \\times 10^{-6}$ L $\\approx 9.8 \\times 10^{-8}$ mol.`,
      `Fraction: $${fmt(KEYNES_PMOL_CM2 * 1e-12 * Math.PI * 0.05)} / 9.8 \\times 10^{-8} \\approx ${fmt(squidFraction, 2)}$.`,
    ],
    answer: `About $3 \\times 10^{11}$ sodium ions per centimetre per impulse. That sounds like a lot, but it is only about six
parts in a million of the sodium already inside. That is why a squid axon can keep firing for a long time even with its
pumps stopped.`,
  },
  problems: [
    {
      id: 'minimum-ions',
      make(rng) {
        const dV = rng.pick([80, 90, 100, 110, 120])
        const n = ionsPerUm2(dV)
        return {
          kind: 'numeric',
          prompt: `A spike swings a membrane of specific capacitance 1 µF/cm² ($10^{-14}$ F per µm²) by ${dV} mV. What is
the minimum number of Na⁺ ions that must enter per µm² to do this? ($e = 1.602 \\times 10^{-19}$ C.)`,
          answer: n,
          unit: 'ions/µm²',
          solution: `$Q = C\\,\\Delta V = 10^{-14} \\times ${dV / 1000} = ${fmt(1e-14 * dV * 1e-3)}$ C per µm². Divide by $e$:
${num(n)} ions per µm². Real spikes need somewhat more, because some sodium enters while potassium is already leaving.`,
        }
      },
    },
    {
      id: 'fraction-per-spike',
      make(rng) {
        const d = rng.pick([0.5, 1, 2, 10, 100])
        const c = rng.pick([10, 15, 20])
        const k = rng.pick([1.3, 2, 4])
        const dV = 100
        const f = naFraction(dV, c, d, k)
        return {
          kind: 'numeric',
          prompt: `An axon ${d} µm in diameter holds ${c} mM Na⁺ inside. Each spike swings its 1 µF/cm² membrane by
${dV} mV, and lets in ${k} times the minimum sodium charge. What fraction of the axon's internal sodium enters in one
spike? Use $4kC\\Delta V/(F c d)$ with $F = 96{,}485$ C/mol and 1 mM = 1 mol/m³.`,
          answer: f,
          solution: `$C\\Delta V = 0.01 \\times 0.1 = 10^{-3}$ C/m². Fraction $= 4 \\times ${k} \\times 10^{-3} / (96{,}485 \\times ${c} \\times ${fmt(d * 1e-6)})
\\approx$ ${num(f)}. Thinner axons gain a larger fraction per spike, because their volume shrinks faster than their surface.`,
          hint: 'Charge entering per area over sodium inside per area: $(kC\\Delta V/e)$ divided by $(cN_A d/4)$.',
        }
      },
    },
    {
      id: 'spikes-without-pump',
      make(rng) {
        const d = rng.pick([1, 2, 5, 20])
        const k = 1.3
        const rise = rng.pick([5, 10, 20])
        const f = naFraction(100, 15, d, k)
        const n = rise / 100 / f
        return {
          kind: 'numeric',
          prompt: `A mammalian axon ${d} µm across holds 15 mM Na⁺. Each spike adds a fraction ${num(f)} of that sodium
(a 100 mV swing at 1.3 times the minimum charge). If its sodium pumps stopped, roughly how many spikes could it fire
before internal sodium rose by ${rise}%? Ignore sodium spreading along the axon.`,
          answer: n,
          unit: 'spikes',
          solution: `${rise}% is ${rise / 100}. Each spike adds ${num(f)}, so the number is $${rise / 100} / ${fmt(f)} \\approx$ ${num(n)}
spikes. Thin axons need their pumps working continuously.`,
        }
      },
    },
    {
      id: 'goldman-peak',
      make(rng) {
        const b = rng.pick([5, 10, 20, 50])
        const V = DECADE * Math.log10((4.5 + b * 140) / (130 + b * 15))
        return {
          kind: 'numeric',
          prompt: `At the peak of a spike, suppose a mammalian membrane is ${b} times more permeable to Na⁺ than to K⁺
($P_{Na}/P_K = ${b}$). With K⁺ 130 mM in, 4.5 mM out and Na⁺ 15 mM in, 140 mM out, what voltage does the Goldman equation
give at 37 °C (${fmt(DECADE)} mV per tenfold ratio)? Inside relative to outside, in mV.`,
          answer: V,
          unit: 'mV',
          solution: `$V = ${fmt(DECADE)}\\log_{10}\\dfrac{4.5 + ${b} \\times 140}{130 + ${b} \\times 15} = ${fmt(DECADE)}\\log_{10}\\dfrac{${fmt(4.5 + b * 140)}}{${fmt(130 + b * 15)}} \\approx$ ${num(V)} mV.
The more sodium dominates, the closer the voltage gets to $E_{Na} \\approx +60$ mV, but it never quite reaches it.`,
        }
      },
    },
    {
      id: 'upstroke-rate',
      make(rng) {
        const I = rng.pick([100, 200, 300, 500, 800])
        const C = 1
        const rate = I / C
        return {
          kind: 'numeric',
          prompt: `During the upstroke of a spike, the net inward current across a patch of membrane is ${I} µA/cm².
The membrane capacitance is 1 µF/cm². How fast is the voltage rising, in mV per ms? (Use $dV/dt = I/C$.)`,
          answer: rate,
          unit: 'mV/ms',
          solution: `$dV/dt = I/C = ${I}\\ \\text{µA/cm}^2 / 1\\ \\text{µF/cm}^2 = ${I}$ V/s $=$ ${num(rate)} mV/ms. In the
Hodgkin–Huxley model the sodium current peaks near 800 µA/cm² and the upstroke reaches about 300 mV/ms, so a 100 mV rise takes
well under a millisecond.`,
          hint: '1 µA divided by 1 µF is 1 V/s, which is 1 mV/ms.',
        }
      },
    },
    {
      id: 'what-ends-it',
      make() {
        return {
          kind: 'choice',
          prompt: 'What brings the membrane voltage back down after the peak of an action potential?',
          options: [
            'Sodium channels inactivate and voltage-gated potassium channels open, so K⁺ leaving outweighs Na⁺ entering.',
            'Sodium concentrations inside and outside become equal, so sodium stops flowing in.',
            'The sodium-potassium pump rapidly pumps the sodium that entered back out within the millisecond.',
            'The membrane capacitor becomes fully charged and can hold no more charge.',
          ],
          correct: 0,
          solution: `The fall is set by channel kinetics. Inside sodium changes by parts per million to a fraction of a percent
per spike, so the gradient is still there. The pump is far too slow to matter within a spike: at most about 150 cycles a
second per pump molecule (Level 1).`,
        }
      },
    },
    {
      id: 'refractory-why',
      make() {
        return {
          kind: 'choice',
          prompt: 'A second stimulus arriving 1 ms after a spike fails to fire another, however strong it is. Why?',
          options: [
            'Most sodium channels are still inactivated and cannot reopen until the membrane has spent time near rest.',
            'The axon has used up its sodium and must wait for the pump to restore it.',
            'The stimulus current cannot reach the axon while the voltage is positive.',
            'Potassium channels are closed, so the membrane cannot respond to current.',
          ],
          correct: 0,
          solution: `Inactivated sodium channels are plugged regardless of voltage, so the positive feedback loop has nothing to
work with: the absolute refractory period. As they recover, a stronger stimulus can fire a spike (the relative refractory
period), until the extra open potassium channels have closed too.`,
        }
      },
    },
    {
      id: 'sequence',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the events of one action potential in order.',
          items: [
            'A stimulus depolarises the membrane past threshold',
            'Voltage-gated sodium channels open and Na⁺ rushes in',
            'The voltage overshoots zero toward +40 mV',
            'Sodium channels inactivate as potassium channels open',
            'K⁺ leaves and the voltage undershoots toward E_K',
            'Potassium channels close and the voltage returns to rest',
          ],
          solution: 'Threshold, sodium entry and overshoot are the positive-feedback phase; inactivation and potassium efflux bring it down; slow potassium closing gives the undershoot and recovery.',
        }
      },
    },
    {
      id: 'all-or-none',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain why a neuron\'s spike is all-or-none: why there is a threshold, and why spikes above it are all about the same size.',
          modelAnswer: `Sodium channels open when the membrane depolarises, and the Na⁺ they let in depolarises it further, a
positive feedback loop. Below threshold the outward potassium and leak currents win and the voltage falls back; above it
the inward sodium current grows faster than they can respond and the voltage runs away. Once it runs away, the spike's
size and shape are set by the channels and by the sodium and potassium Nernst potentials, not by how strong the stimulus
was.`,
          rubric: [
            'Identifies positive feedback between depolarisation and sodium channel opening',
            'Defines threshold as the point where inward sodium current outgrows the outward currents',
            'Explains that spike size is set by channels and Nernst potentials rather than the stimulus',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Action potential',
      url: 'https://en.wikipedia.org/wiki/Action_potential',
      detail:
        'Typical resting −70 mV; threshold around −55 mV, typically 15 mV above rest; sodium spikes usually under 1 ms; squid giant axon table: rest −60 mV, rise 120 mV, duration 0.75 ms; "relatively few ions need to cross the membrane".',
    },
    {
      title: 'Wikipedia: Squid giant axon',
      url: 'https://en.wikipedia.org/wiki/Squid_giant_axon',
      detail: 'Up to 1.5 mm in diameter, typically about 0.5 mm; conduction velocity of a 0.5 mm axon about 25 m/s.',
    },
    {
      title: 'Wikipedia: Alan Hodgkin',
      url: 'https://en.wikipedia.org/wiki/Alan_Hodgkin',
      detail: 'In 1939 at Plymouth, Hodgkin and Huxley inserted a fine cannula into a squid giant axon and recorded action potentials from inside (Nature 144:710).',
    },
    {
      title: 'Wikipedia: Refractory period (physiology)',
      url: 'https://en.wikipedia.org/wiki/Refractory_period_(physiology)',
      detail: 'Absolute refractory period from sodium channel inactivation, relative from raised potassium conductance; neuronal refractory period generally about 1 ms, can exceed 20 ms.',
    },
    {
      title: 'Sterratt, Graham, Gillies & Willshaw, Principles of Computational Modelling in Neuroscience, Ch. 3 (Box 3.5)',
      url: 'https://dai.fmph.uniba.sk/courses/comp-neuro/reading/Sterratt_CH3_HH_simulation.pdf',
      detail: 'Squid axon model: E_Na = +50 mV, E_K = −77 mV, rest near −65 mV, C_m = 1 µF/cm². The simulation uses these values.',
    },
    {
      title: 'BioNumbers BNID 110759: specific membrane capacitance',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110759',
      detail: 'About 1 µF/cm².',
    },
    {
      title: 'Hille, "Ionic basis of resting and action potentials", Handbook of Physiology, The Nervous System I, Ch. 4',
      url: 'https://web.as.uky.edu/biology/faculty/cooper/Education-optogenetics/ch4-Ionic%20Basis%20of%20Resting%20and%20Action%20Potentials.pdf',
      detail: 'Squid axon: Na⁺ about 50 mM inside, 440 mM outside; K⁺ about 400 inside, 20 outside (Table 3). Keynes measured a net extra Na⁺ entry of 3.5 pmol/cm² per impulse (Hodgkin–Huxley model: 4.33).',
    },
    {
      title: 'Alle, Roth & Geiger (2009), "Energy-efficient action potentials in hippocampal mossy fibers", Science 325:1405 (PubMed abstract)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19745156/',
      detail: 'Na⁺ influx per action potential only 1.3 times the theoretical minimum, against the factor of 4 used in earlier energy budgets.',
    },
    {
      title: 'Yu (2012), "Temperature-fastened sodium inactivation accounts for energy efficient cortical action potentials in mammalian brains", BMC Neuroscience 13(Suppl 1):P5',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3403407',
      detail: 'Squid axon (Hodgkin, 18 °C): about 4 times the minimum Na⁺; mammalian axons at 37 °C close to 1.3.',
    },
    {
      title: 'Byrne et al., Neuroscience Online, "Membrane Transport", Table 2',
      url: 'https://neurotext.library.stonybrook.edu/C1/C1_5/C1_5.html',
      detail: 'Typical mammal: Na⁺ 15 in / 140 out; K⁺ 130 / 4.5 mM.',
    },
    {
      title: 'Wikipedia: Patch clamp',
      url: 'https://en.wikipedia.org/wiki/Patch_clamp',
      detail: 'Developed by Neher and Sakmann in the late 1970s and early 1980s; Nobel Prize 1991; seal resistance 10-100 GΩ; pipette tip in the micrometre range; first recordings of single channel currents.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How many ions pass through an ion channel per second?"',
      url: 'https://book.bionumbers.org/how-many-ions-pass-through-an-ion-channel-per-second/',
      detail: 'Single-channel currents of a few pA; about 10⁷ ions/s corresponds to about 1 pA.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 17, Biological Electricity and the Hodgkin–Huxley Model' },
  ],
}
