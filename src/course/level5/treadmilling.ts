import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Pollard 1986, Table I: ATP-actin elongation rate constants (50 mM KCl, 1 mM MgCl₂). On in µM⁻¹ s⁻¹, off in s⁻¹. */
const ACTIN = {
  barbed: { on: 11.6, off: 1.4 },
  pointed: { on: 1.3, off: 0.8 },
}
/** Length added per actin subunit, nm (≈ 370 per µm). */
const ACTIN_STEP = 2.7
/** Walker et al. 1988, plus end, 37 °C: kon 8.9 µM⁻¹ s⁻¹, koff 44 s⁻¹ (growing phase); rapid shortening 733 dimers/s. */
const MT_PLUS = { on: 8.9, off: 44, shrink: 733 }
/** Length per tubulin dimer added to a 13-protofilament microtubule, nm: 8/13. */
const MT_STEP = 8 / 13

/** Elongation speed in µm/min for a subunit size in nm and rates per second. */
const speed = (step: number, on: number, c: number, off: number) => (step * (on * c - off) * 60) / 1000

export const treadmilling: Topic = {
  id: 'l5-treadmilling',
  level: 5,
  unit: 'filaments',
  title: 'Growing and shrinking: polymerisation dynamics',
  summary: 'A filament end grows when the free subunit concentration exceeds koff/kon. Because actin and tubulin spend ATP and GTP after joining, the two ends differ: actin can treadmill, and microtubules switch abruptly between growing at about 1-4 µm/min and collapsing at about 30 µm/min.',
  prereqs: ['l5-cytoskeleton', 'l3-atp-currency'],
  minutes: 22,
  why: `Two microscope frames show a filament of identical length. Could every one of its original pieces have
been replaced in between? Counting arrivals and departures separately explains how cells rebuild a
structure while they use it.`,
  body: [
    {
      kind: 'text',
      md: `Watch a single microtubule under a microscope and its length is never still: it grows steadily for minutes, then
suddenly collapses, then sometimes grows again. Actin filaments in a crawling cell keep a constant length while their
subunits stream through them from front to back. Both behaviours come from the rates at which subunits join and leave the
two ends of a filament.

**One end, two rates.** Subunits in solution bump into a filament end and stick at a rate proportional to their
concentration $c$: $k_{on}c$ per second, with $k_{on}$ in µM⁻¹ s⁻¹ (per micromolar per second, so that multiplying by a concentration in µM gives a rate per
second). Bound subunits fall off at a rate $k_{off}$ per second,
whatever the concentration. If each subunit adds a length $\\delta$, the end moves at

$$v = \\delta\\,(k_{on}c - k_{off}).$$

The end grows when $c$ is above the **critical concentration**

$$c_c = \\frac{k_{off}}{k_{on}},$$

and shrinks when it is below. Start with plenty of subunits and filaments grow until the free pool has dropped to $c_c$,
then stop growing on average. This argument assumes equivalent ends. What happens when each end has its own balance point?`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The critical concentration plays the role of a dissociation constant (Level 1, *Binding*: the concentration at which
a binding site is occupied half the time). Adding one subunit
from a pool at concentration $c$ changes the free energy by $\\Delta G = -kT\\ln(c/c_c)$: downhill above $c_c$, uphill
below it. The next topic turns this free energy into a pushing force.`,
    },
    {
      kind: 'text',
      md: `**Actin's two ends.** Tom Pollard measured the four rate constants for ATP-actin in 1986:

| End | $k_{on}$ (µM⁻¹ s⁻¹) | $k_{off}$ (s⁻¹) | $c_c$ (µM) |
|---|---|---|---|
| Barbed (+) | 11.6 | 1.4 | 0.12 |
| Pointed (−) | 1.3 | 0.8 | 0.6 |

At 10 µM actin, the barbed end adds $11.6 \\times 10 - 1.4 \\approx 115$ subunits per second. At 2.7 nm each that is about
310 nm/s, or **19 µm/min**; the pointed end manages about 2 µm/min. That is the familiar tenfold asymmetry between the ends.`,
    },
    {
      kind: 'text',
      md: `**Why should the ends differ at all?** Adding a subunit at either end makes the same longer filament from the same
free subunit, so if nothing else happened the free energy change, and so $k_{off}/k_{on}$, would have to be the same at
both ends. The rates could differ, but their ratio could not. Different critical concentrations are possible only because
energy is being spent: actin arrives carrying ATP, and once inside the filament it hydrolyses it (half-time about 2 s)
and slowly releases the phosphate (half-time about 6 min). The two ends are made of chemically different subunits. ADP-actin
binds far less well: its critical concentration is about 1.7-1.9 µM.`,
    },
    {
      kind: 'check',
      prompt: `Mark one subunit in the middle of a filament. Add a subunit at the plus end and lose one at the minus end.
Has the mark moved relative to its neighbours? How about relative to the minus end?`,
      figure: 'treadmill',
      explanation: `Its neighbours stay the same, but the minus end is now one place closer. Repeat the exchange and the mark
eventually leaves a filament that has kept exactly the same length.`,
    },
    {
      kind: 'text',
      md: `**Treadmilling.** If the free actin sits between the two critical concentrations, the barbed end grows while the
pointed end shrinks. At one concentration in between, the two rates balance: the filament keeps a constant length while
subunits join at the front and leave at the back. Setting barbed gain equal to pointed loss gives

$$c_{tm} = \\frac{k_{off}^{B} + k_{off}^{P}}{k_{on}^{B} + k_{on}^{P}} = \\frac{1.4 + 0.8}{11.6 + 1.3} \\approx 0.17\\ \\text{µM},$$

with a flux of $11.6 \\times 0.17 - 1.4 \\approx 0.6$ subunits per second. This sketch uses the ATP-actin constants at both ends;
real pointed ends are mostly ADP-actin, but the conclusion holds. Every subunit that passes through spends one ATP, so a
treadmilling filament is a small machine running on fuel. In neurons, actin's ATP use has been estimated to be a major
part of the energy budget.`,
    },
    {
      kind: 'text',
      md: `In a test tube, 0.6 subunits per second is glacial: about 0.1 µm per minute. Cells speed it up enormously with
helper proteins that bind actin: profilin feeds ATP-actin to barbed ends, cofilin cuts and strips old ADP-actin, formins ride on growing
barbed ends, and capping proteins stop most ends from growing so the few free ones grow fast. At the front of a
keratocyte, a flat skin cell that is one of the fastest-crawling cells known, actin polymerises at about 0.25 µm/s, about 100 subunits per second per filament.`,
    },
    {
      kind: 'text',
      md: `**Microtubules: dynamic instability.** Tubulin dimers carry GTP. Walker and colleagues filmed single microtubules
in 1988 and measured, for the plus end at 37 °C, $k_{on} = 8.9$ µM⁻¹ s⁻¹ and $k_{off} = 44$ s⁻¹ while growing: the two
balance at about 5 µM. Each dimer adds $8/13 \\approx 0.62$ nm, since 13 protofilaments share the 8 nm dimer length. At
10 µM tubulin a plus end grows at $(8.9 \\times 10 - 44) \\times 0.62 \\approx 28$ nm/s, about **1.7 µm/min**.

But a growing microtubule can suddenly switch to rapid shrinking, losing about 733 dimers per second, about **27 µm/min**,
sixteen times faster than it grew. Mitchison and Kirschner discovered this in 1984: in the same solution, growing and
shrinking microtubules coexist and switch between the two states only rarely. They called it **dynamic instability**.
The switch to shrinking is a **catastrophe**; a switch back to growing is a **rescue**.`,
    },
    {
      kind: 'text',
      md: `**The GTP cap.** GTP-tubulin fits into a straight lattice. Soon after a dimer joins, its GTP is hydrolysed, and
GDP-tubulin would rather be curved; it is held straight only by its neighbours, so the lattice stores strain. While new
GTP-dimers arrive faster than hydrolysis catches up, a **cap** of GTP-tubulin holds the end together. If the cap is lost,
the protofilaments peel outward like a banana skin and the microtubule unravels. The stored strain is energy from GTP,
and a shrinking microtubule can use it to pull on whatever is attached, which is how chromosomes are moved (*The spindle*).`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Microtubules in living cells: growth about **3-4 µm/min** (fibroblasts), shrinkage about **35 µm/min** (frog egg
extract, cytoplasm squeezed out of frog eggs and used as a test-tube cell). Typical lifetime 5-10 minutes; in a dividing cell, under one minute. Actin barbed ends can grow at tens of µm/min.`,
    },
    {
      kind: 'text',
      md: `Why build with something so unstable? Because it lets a cell explore. Microtubules growing in random directions
and collapsing when they find nothing amount to a search: one that touches a chromosome's attachment site during cell division is stabilised
and kept. Paclitaxel (taxol) stabilises microtubules, while phalloidin, a mushroom toxin, stabilises actin filaments. The mitosis topic shows how disrupting turnover can lead to errors in chromosome movement.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `$k_{on}c$ is a rate per filament end, not per filament length. A thousand short filaments consume monomer a thousand
times faster than one long one, which is why cells control growth largely by controlling how many free ends exist.`,
    },
  ],
  worked: {
    problem: `Pure ATP-actin at 5 µM is mixed with short filament seeds. Using Pollard's constants (barbed: 11.6 µM⁻¹ s⁻¹ and
1.4 s⁻¹; pointed: 1.3 µM⁻¹ s⁻¹ and 0.8 s⁻¹; 2.7 nm per subunit), how fast does each end grow? Later the free actin has
fallen to 0.3 µM. What does each end do now?`,
    steps: [
      'Barbed at 5 µM: $11.6 \\times 5 - 1.4 = 56.6$ subunits/s, $\\times 2.7$ nm $= 153$ nm/s $\\approx 9.2$ µm/min.',
      'Pointed at 5 µM: $1.3 \\times 5 - 0.8 = 5.7$ subunits/s $\\approx 15$ nm/s $\\approx 0.9$ µm/min.',
      'At 0.3 µM, barbed: $11.6 \\times 0.3 - 1.4 = 2.08$ subunits/s, still growing (0.3 > 0.12 µM).',
      'Pointed: $1.3 \\times 0.3 - 0.8 = -0.41$ subunits/s, shrinking (0.3 < 0.6 µM).',
      'Net: $+2.08 - 0.41 = +1.67$ subunits/s, so the filament still lengthens while subunits flow from the pointed end toward the barbed end. Net growth stops near 0.17 µM, where it treadmills.',
    ],
    answer: `At 5 µM both ends grow, the barbed end ten times faster (about 9 µm/min against 0.9). At 0.3 µM, between the two
critical concentrations, the barbed end grows and the pointed end shrinks: the start of treadmilling.`,
  },
  problems: [
    {
      id: 'end-speed',
      make(rng) {
        const end = rng.pick([
          { name: 'barbed end of an actin filament', ...ACTIN.barbed, step: ACTIN_STEP, stepText: '2.7 nm per subunit' },
          { name: 'pointed end of an actin filament', ...ACTIN.pointed, step: ACTIN_STEP, stepText: '2.7 nm per subunit' },
          { name: 'growing plus end of a microtubule', on: MT_PLUS.on, off: MT_PLUS.off, step: MT_STEP, stepText: '8/13 nm per dimer' },
        ])
        const cc = end.off / end.on
        const c = end.step === MT_STEP ? rng.pick([7, 10, 12, 15]) : rng.pick([2, 5, 10, 20, 50])
        const v = speed(end.step, end.on, c, end.off)
        return {
          kind: 'numeric',
          prompt: `The ${end.name} has $k_{on} = ${end.on}$ µM⁻¹ s⁻¹ and $k_{off} = ${end.off}$ s⁻¹. At a free subunit
concentration of ${c} µM, how fast does it grow, in µm/min? (${end.stepText}.)`,
          answer: v,
          unit: 'µm/min',
          solution: `Net rate $= ${end.on} \\times ${c} - ${end.off} = ${fmt(end.on * c - end.off)}$ per second. Speed $= ${fmt(end.on * c - end.off)} \\times ${fmt(end.step)}$ nm/s
$= ${fmt(end.step * (end.on * c - end.off))}$ nm/s $\\times 60/1000 =$ ${num(v)} µm/min. (Critical concentration ${fmt(cc)} µM.)`,
          hint: 'v = δ(kon·c − koff), then convert nm/s to µm/min.',
        }
      },
    },
    {
      id: 'critical-concentration',
      make(rng) {
        const end = rng.pick([
          { name: 'ATP-actin at the barbed end', on: 11.6, off: 1.4 },
          { name: 'ATP-actin at the pointed end', on: 1.3, off: 0.8 },
          { name: 'ADP-actin at the barbed end', on: 3.8, off: 7.2 },
          { name: 'ADP-actin at the pointed end', on: 0.16, off: 0.27 },
          { name: 'GTP-tubulin at a growing plus end', on: 8.9, off: 44 },
        ])
        const cc = end.off / end.on
        return {
          kind: 'numeric',
          prompt: `For ${end.name}, $k_{on} = ${end.on}$ µM⁻¹ s⁻¹ and $k_{off} = ${end.off}$ s⁻¹. What is the critical
concentration, in µM?`,
          answer: cc,
          unit: 'µM',
          solution: `$c_c = k_{off}/k_{on} = ${end.off}/${end.on} \\approx$ ${num(cc)} µM. Below this the end shrinks; above it the end grows.`,
        }
      },
    },
    {
      id: 'needed-concentration',
      make(rng) {
        const target = rng.pick([1, 2, 5, 10, 20])
        const { on, off } = ACTIN.barbed
        const c = ((target * 1000) / 60 / ACTIN_STEP + off) / on
        return {
          kind: 'numeric',
          prompt: `What concentration of ATP-actin, in µM, makes a barbed end grow at ${target} µm/min? Use $k_{on} = 11.6$ µM⁻¹ s⁻¹,
$k_{off} = 1.4$ s⁻¹ and 2.7 nm per subunit.`,
          answer: c,
          unit: 'µM',
          solution: `${target} µm/min $= ${fmt((target * 1000) / 60)}$ nm/s $= ${fmt((target * 1000) / 60 / ACTIN_STEP)}$ subunits/s. Solve
$11.6\\,c - 1.4 = ${fmt((target * 1000) / 60 / ACTIN_STEP)}$: $c = (${fmt((target * 1000) / 60 / ACTIN_STEP)} + 1.4)/11.6 \\approx$ ${num(c)} µM.`,
        }
      },
    },
    {
      id: 'treadmill-point',
      make(rng) {
        const set = rng.pick([
          { label: 'ATP-actin (Pollard 1986)', bOn: 11.6, bOff: 1.4, pOn: 1.3, pOff: 0.8 },
          { label: 'a hypothetical polymer', bOn: 10, bOff: 2, pOn: 1, pOff: 1.5 },
          { label: 'a hypothetical polymer', bOn: 5, bOff: 1, pOn: 0.5, pOff: 2 },
        ])
        const c = (set.bOff + set.pOff) / (set.bOn + set.pOn)
        const flux = set.bOn * c - set.bOff
        return {
          kind: 'numeric',
          prompt: `For ${set.label}, the barbed end has $k_{on} = ${set.bOn}$ µM⁻¹ s⁻¹, $k_{off} = ${set.bOff}$ s⁻¹ and the pointed end
$k_{on} = ${set.pOn}$ µM⁻¹ s⁻¹, $k_{off} = ${set.pOff}$ s⁻¹. At what free concentration, in µM, does a filament treadmill at
constant length?`,
          answer: c,
          unit: 'µM',
          solution: `Barbed gain equals pointed loss: $${set.bOn}c - ${set.bOff} = -( ${set.pOn}c - ${set.pOff})$, so
$c = (${set.bOff} + ${set.pOff})/(${set.bOn} + ${set.pOn}) \\approx$ ${num(c)} µM. Subunits then flow through at ${num(flux)} per second.`,
        }
      },
    },
    {
      id: 'collapse-time',
      make(rng) {
        const vg = rng.pick([1, 2, 3, 4])
        const tg = rng.pick([2, 5, 8, 10])
        const vs = rng.pick([20, 27, 35])
        const L = vg * tg
        const t = (L / vs) * 60
        return {
          kind: 'numeric',
          prompt: `A microtubule nucleated at the centrosome grows at ${vg} µm/min for ${tg} minutes, then undergoes a catastrophe
and shrinks at ${vs} µm/min with no rescue. How many seconds does it take to disappear?`,
          answer: t,
          unit: 's',
          solution: `Length reached: $${vg} \\times ${tg} = ${L}$ µm. Shrinking time: $${L}/${vs}$ min $=$ ${num(t)} s. Minutes to build, seconds to lose.`,
        }
      },
    },
    {
      id: 'mean-length',
      make(rng) {
        const vg = rng.pick([1.5, 2, 3, 4])
        const fcat = rng.pick([0.2, 0.5, 1, 2])
        const L = vg / fcat
        return {
          kind: 'numeric',
          prompt: `In a simple model, a microtubule grows at ${vg} µm/min and catastrophes strike at random with frequency
${fcat} per minute; there are no rescues and shrinking is effectively instant. What is the average length reached
before a catastrophe, in µm?`,
          answer: L,
          unit: 'µm',
          solution: `Growth lasts on average $1/f_{cat} = ${fmt(1 / fcat)}$ min (exponentially distributed), so the mean length is
$v_g/f_{cat} = ${vg}/${fcat} =$ ${num(L)} µm. Cells tune catastrophe frequency to set how far microtubules reach.`,
        }
      },
    },
    {
      id: 'why-ends-differ',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why can the two ends of an actin filament have different critical concentrations?',
          options: [
            'Because subunits hydrolyse their ATP after joining, the ends differ chemically; without that energy input both ends would need the same koff/kon.',
            'Because the barbed end is wider, so it catches more subunits per second and must have a lower critical concentration.',
            'Because the pointed end is held by capping proteins, which raise its critical concentration in any solution.',
            'Because monomers diffuse faster toward the barbed end, which is more positively charged.',
          ],
          correct: 0,
          solution: `Adding a subunit at either end gives the same final filament, so at equilibrium $k_{off}/k_{on}$ is fixed by the same free
energy at both ends. The rates can differ (the barbed end is faster at both), but a different ratio requires a non-equilibrium
process: ATP hydrolysis inside the filament. That is also what lets actin treadmill.`,
        }
      },
    },
    {
      id: 'lost-cap',
      make() {
        return {
          kind: 'choice',
          prompt: 'A growing microtubule loses its cap of GTP-tubulin. What happens next, and why?',
          options: [
            'It undergoes catastrophe: the strained GDP-tubulin lattice peels apart and the microtubule shrinks fast until rescued or gone.',
            'It stops growing but keeps its length, because GDP-tubulin is as stable in the lattice as GTP-tubulin.',
            'It grows faster, because GDP-tubulin binds more tightly than GTP-tubulin.',
            'It immediately re-binds GTP throughout its length and resumes growing.',
          ],
          correct: 0,
          solution: `GDP-tubulin prefers a curved shape and is held straight only by its neighbours and the cap. Without the cap the
protofilaments curl outward and dimers are lost at hundreds per second, about 16 times faster than growth.`,
        }
      },
    },
    {
      id: 'instability-cycle',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the events of a dynamic instability cycle at a microtubule plus end in order.',
          items: [
            'GTP-tubulin dimers add to the plus end faster than they hydrolyse, keeping a GTP cap',
            'Hydrolysis catches up and the cap is lost',
            'Catastrophe: protofilaments curl outward and the microtubule shrinks rapidly',
            'Rescue: the end regains a stabilising cap and growth resumes',
          ],
          solution: 'Growth under a GTP cap, loss of the cap, catastrophe, then (sometimes) rescue.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Pollard, "Rate constants for the reactions of ATP- and ADP-actin with the ends of actin filaments", J. Cell Biol. 103, 2747 (1986), Table I',
      url: 'https://scispace.com/pdf/rate-constants-for-the-reactions-of-atp-and-adp-actin-with-4fqgqzniwx.pdf',
      detail: 'ATP-actin barbed k+ 11.6 µM⁻¹s⁻¹, k− 1.4 s⁻¹ (Cc 0.12 µM); pointed 1.3, 0.8 (Cc 0.60 µM). ADP-actin barbed 3.8, 7.2 (1.9 µM); pointed 0.16, 0.27 (1.7 µM). 50 mM KCl, 1 mM MgCl₂, 1 mM EGTA.',
    },
    {
      title: 'Wikipedia: Microfilament',
      url: 'https://en.wikipedia.org/wiki/Microfilament',
      detail: 'ATP hydrolysis half-time ≈ 2 s, phosphate release ≈ 6 min; barbed ends elongate ≈ 10 times faster than pointed ends.',
    },
    {
      title: 'BioNumbers BNID 110645: actin subunits per µm',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110645',
      detail: '≈ 370 subunits per µm (2.7 nm each).',
    },
    {
      title: 'BioNumbers BNID 109293 (Bernstein & Bamburg, "Actin-ATP hydrolysis is a major energy drain for neurons", J. Neurosci. 2003)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109293',
      detail: 'Total cellular actin 100 µM; source title states actin ATP hydrolysis is a major energy drain for neurons.',
    },
    {
      title: 'Walker et al., "Dynamic instability of individual microtubules analyzed by video light microscopy: rate constants and transition frequencies", J. Cell Biol. 107, 1437 (1988)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2115242',
      detail: '37 °C, 7-15.5 µM tubulin; plus end kon 8.9 µM⁻¹s⁻¹, koff 44 s⁻¹ (minus 4.3, 23); balance at ≈ 5 µM; rapid shortening 733 s⁻¹ (plus), 915 s⁻¹ (minus).',
    },
    {
      title: 'Mitchison & Kirschner, "Dynamic instability of microtubule growth", Nature 312, 237 (1984)',
      url: 'https://scilit.net/publications/28b346aa19914cb7be886318fc8fefe9',
      detail: 'Microtubules in vitro coexist in growing and shrinking populations that interconvert infrequently.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the rates of cytoskeleton assembly and disassembly?"',
      url: 'https://book.bionumbers.org/what-are-the-rates-of-cytoskeleton-assembly-and-disassembly/',
      detail: 'Microtubule growth ≈ 2 µm/min in vitro; depolymerisation 35 ± 2 µm/min in Xenopus egg extract; actin in vivo tens of µm/min.',
    },
    {
      title: 'BioNumbers BNID 101963: microtubule elongation rate in fibroblasts',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101963',
      detail: '3-4 µm/min (Schulze & Kirschner, J. Cell Biol. 1986).',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the cell’s filaments?"',
      url: 'https://book.bionumbers.org/what-are-the-sizes-of-the-cells-filaments/',
      detail: 'Keratocyte leading edge ≈ 0.25 µm/s, ≈ 100 monomers per second per filament.',
    },
    {
      title: 'Wikipedia: Microtubule',
      url: 'https://en.wikipedia.org/wiki/Microtubule',
      detail: 'Half-life 5-10 min; interpolar spindle microtubules < 1 min; GTP cap; catastrophe and rescue; paclitaxel (taxol) stabilises.',
    },
    {
      title: 'Gittes et al., J. Cell Biol. 120, 923 (1993)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2200075',
      detail: 'Phalloidin-stabilised actin and taxol-stabilised microtubules used in the measurements.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 15, Biological polymerization (rate equations, critical concentration, treadmilling, dynamic instability).' },
    { title: 'Howard, Mechanics of Motor Proteins and the Cytoskeleton (Sinauer, 2001)', detail: 'Ch. 9-11, polymerisation kinetics, the role of nucleotide hydrolysis, dynamic instability.' },
  ],
}
