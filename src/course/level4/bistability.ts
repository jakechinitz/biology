import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Smallest production β (units α = K = 1) at which a symmetric toggle with Hill coefficient n > 1 becomes bistable. */
const criticalBeta = (n: number) => (n / (n - 1)) * (n - 1) ** (-1 / n)
/** Symmetric fixed point u of a symmetric toggle: u(1 + uⁿ) = β, by bisection. */
function symmetricPoint(beta: number, n: number): number {
  let lo = 0
  let hi = beta
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    if (mid * (1 + mid ** n) < beta) lo = mid
    else hi = mid
  }
  return lo
}

export const bistability: Topic = {
  id: 'l4-bistability',
  level: 4,
  unit: 'circuits',
  title: 'Switches and memory: bistability',
  summary:
    'Positive feedback that is strong and steep enough gives a circuit two stable states. A brief signal flips it, and it stays flipped: the basis of the synthetic toggle switch, of phage lambda\'s choice and of cell memory.',
  prereqs: ['l4-autoregulation'],
  minutes: 24,
  why: `Many cell decisions must outlast the signal that caused them: a stem cell that has differentiated should not drift
back when the signal fades, and a virus that has chosen to lie dormant should stay dormant. A circuit that remembers needs
two stable states and a way to flip between them. Drawing two curves and finding where they cross tells you when that
happens, and the same picture reappears in the cell cycle, apoptosis, epigenetic memory and cell fate.`,
  body: [
    {
      kind: 'text',
      md: `**Fixed points and their stability.** For one gene, $dX/dt = \\text{production}(X) - \\text{removal}(X)$. A
**fixed point** is where the two curves cross: $dX/dt = 0$. It is **stable** if a small push decays back, which happens when
just above it removal beats production (and just below it production wins), and **unstable** otherwise. With constant
production and linear removal there is exactly one crossing, always stable: simple regulation has one possible level.

Positive autoregulation bends the production curve into an S (a Hill function of $X$ itself). In units where
$\\alpha = K = 1$, with Hill coefficient 2 and no leak,

$$\\frac{dX}{dt} = \\beta\\,\\frac{X^2}{1 + X^2} - X.$$

$X = 0$ is always a fixed point. Others satisfy $\\beta X = 1 + X^2$, so

$$X_\\pm = \\frac{\\beta \\pm \\sqrt{\\beta^2 - 4}}{2}, \\qquad \\text{real only if } \\beta > 2.$$`,
    },
    {
      kind: 'text',
      md: `For $\\beta > 2$ the line crosses the S three times. $X = 0$ and $X_+$ are stable; $X_-$ between them is unstable and
acts as a **threshold**: start below it and the gene decays to off, start above and it climbs to on. With $\\beta = 2.5$
the fixed points are 0, 0.5 and 2: a transient push of $X$ past 0.5 switches the gene on for good. For $\\beta < 2$ only
the off state exists. Two ingredients were needed: feedback strong enough ($\\beta$ large) and steep enough ($n > 1$; with
$n = 1$ the production curve has no S and the line crosses it at most twice, so only one state is stable).`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Bistability needs positive feedback plus nonlinearity.** Two stable states are separated by an unstable one that
acts as a threshold. A transient signal that carries the system across the threshold leaves it in the other state after
the signal is gone. That is memory.`,
    },
    {
      kind: 'text',
      md: `**The toggle switch.** Two repressors that repress each other form a positive loop too: more $U$ means less $V$,
which means more $U$. Gardner, Cantor and Collins (2000) built this in *E. coli* and modelled it as

$$\\frac{du}{dt} = \\frac{\\alpha_1}{1 + v^{\\beta}} - u, \\qquad \\frac{dv}{dt} = \\frac{\\alpha_2}{1 + u^{\\gamma}} - v,$$

with $u, v$ the two repressor levels, $\\alpha_1, \\alpha_2$ their effective synthesis rates, and $\\beta, \\gamma$ the
cooperativities (careful: in this paper $\\alpha$ and $\\beta$ mean something different from the rest of this unit). The
**nullclines** are the curves where one variable stops changing: $u = \\alpha_1/(1 + v^\\beta)$ and $v = \\alpha_2/(1 + u^\\gamma)$.
Fixed points are where they cross. For balanced rates and cooperativity above 1 they cross three times: two stable states
(high $u$ with low $v$, and the reverse) and an unstable one between.`,
    },
    {
      kind: 'text',
      md: `**The symmetric case can be solved exactly.** Take $\\alpha_1 = \\alpha_2 = a$ and Hill coefficients 2. The fixed points
satisfy $u(1 + v^2) = a$ and $v(1 + u^2) = a$. Subtracting gives $(u - v)(1 - uv) = 0$. Either $u = v$ (the symmetric,
undecided point), or $uv = 1$, and then $u + v = a$:

$$u, v = \\frac{a \\pm \\sqrt{a^2 - 4}}{2}.$$

So the toggle has its two "decided" states exactly when $a > 2$; with $a = 10$ they are about 9.90 and 0.10, a hundredfold
difference. For general Hill coefficient $n > 1$ the symmetric point becomes unstable, and the switch appears, when $a$
exceeds $\\frac{n}{n-1}(n-1)^{-1/n}$: 2 for $n = 2$, about 1.19 for $n = 3$. For $n = 1$ it never happens.`,
    },
    { kind: 'sim', sim: 'gene-circuit', caption: 'Choose "Toggle switch". Pulse A on, then pulse B on: each pulse leaves the circuit in the new state long after it ends. Set the Hill coefficient to 1, or β below 2 with n = 2, and the memory disappears: both proteins settle at the same level.' },
    {
      kind: 'text',
      md: `**The experiment.** Gardner and colleagues built the toggle on **plasmids**, small circles of DNA that bacteria carry and
copy alongside their chromosome. They set the lac repressor (LacI, which IPTG disables) against either a temperature-sensitive
version of the repressor of phage lambda (cIts, introduced below) or TetR (a repressor disabled by anhydrotetracycline,
aTc, a relative of the antibiotic tetracycline), so each state could be flipped by a chemical or thermal pulse:

- Six hours of IPTG (2 mM, which disables the lac repressor) flipped cells to the high state; switching began after 3-4
  hours and was complete by 6. A pulse at 42 °C (which disables cIts) flipped them back, within 35 minutes.
- After the inducer was removed, cells stayed in whichever state they had been put, for the 22 hours tested.
- All four plasmids of the lac/cIts design were bistable; of the two lac/TetR designs, one was and one was not, as the
  model's requirement of balanced synthesis rates predicts.`,
    },
    {
      kind: 'text',
      md: `**Hysteresis.** Bistable systems respond to a slowly changing input differently going up and coming down. Add a leak
$\\beta_0$ to the self-activator above and treat it as a signal. With $\\beta = 1.8$ (units as before), the off state
vanishes when $\\beta_0$ rises past about 0.15, and the gene jumps on; lowering $\\beta_0$ again, it stays on until about
0.09. Between the two thresholds, the state depends on history. The lac operon, *E. coli*'s genes for using the sugar lactose, shows this in real cells: one of its genes makes
LacY, the pump that imports lactose and its mimics, so an induced cell pulls in its own inducer, a positive feedback. Ozbudak
and colleagues (2004) found that uninduced cells switched on only at a concentration of the lactose mimic TMG about ten times higher than the one at which induced cells switched off.`,
    },
    {
      kind: 'text',
      md: `**Phage lambda's decision.** Lambda is a virus of *E. coli* with a 48.5 kb genome. After infecting, it either
replicates and bursts the cell (**lysis**, about 50 minutes, releasing around 100 new phages) or inserts its genome and lies
dormant (**lysogeny**). Two repressors decide, as in a toggle:

- **CI** (the lambda repressor) shuts off the lytic genes and activates its own promoter, PRM, by binding at site OR2.
- **Cro** binds OR3, shutting off PRM and so CI.

Conditions favour one side: a high number of phages per cell, starvation or low temperature push towards lysogeny. Once
CI wins, the lysogen is stable for generations and immune to new lambda infections, because CI also blocks the incoming
genomes. DNA damage flips it: damaged DNA activates the bacterial protein RecA (the trigger of the cell's SOS damage response),
which stimulates CI to cut itself, Cro takes over, and the
phage leaves a cell that may be dying.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Bistability is a property of the whole loop with its parameters, not of any one part. The same two repressors can
give a switch or a single intermediate state depending on promoter strengths and cooperativity, which is why one of
Gardner's lac/TetR designs failed. And a bistable state is stable, not permanent: large enough noise or dilution can carry a
cell over the threshold (the noise topic).`,
    },
    {
      kind: 'text',
      md: `Later topics use this picture repeatedly: chromatin marks that copy themselves, the cell-cycle restriction point,
the all-or-none commitment to apoptosis, and Waddington's landscape of cell fates, whose valleys are stable fixed points.`,
    },
  ],
  worked: {
    problem: `A self-activating gene follows $dX/dt = \\beta X^2/(1 + X^2) - X$ (units $\\alpha = K = 1$) with $\\beta = 3$. Find
its fixed points and say which are stable. If a transient signal raises $X$ to 0.5 and then disappears, where does the gene
end up?`,
    steps: [
      '$X = 0$ is one fixed point. The others solve $X^2 - 3X + 1 = 0$: $X = (3 \\pm \\sqrt{5})/2$, so 0.382 and 2.618.',
      'Check stability at $X = 1$ (between 0.382 and 2.618): production $3 \\times 1/2 = 1.5$, removal 1, so $X$ grows. Just above 0 (say $X = 0.1$): production $0.03$, removal $0.1$, so $X$ shrinks.',
      'So 0 and 2.618 are stable, and 0.382 is the unstable threshold between them.',
      '$X = 0.5$ is above the threshold, so production exceeds removal and $X$ climbs to 2.618 and stays there.',
    ],
    answer: `Fixed points 0 (stable, off), 0.382 (unstable threshold) and 2.618 (stable, on). A pulse to 0.5 flips the gene on
permanently; a pulse to 0.3 would have decayed back to off.`,
  },
  problems: [
    {
      id: 'par-states',
      make(rng) {
        const beta = rng.pick([2.2, 2.5, 3, 4, 5, 8])
        const high = rng.pick([true, false])
        const disc = Math.sqrt(beta * beta - 4)
        const x = high ? (beta + disc) / 2 : (beta - disc) / 2
        return {
          kind: 'numeric',
          prompt: `A self-activating gene follows $dX/dt = \\beta X^2/(1 + X^2) - X$ (units $\\alpha = K = 1$) with $\\beta = ${beta}$. Besides $X = 0$, it has
two fixed points. What is the ${high ? 'stable "on" level' : 'unstable threshold level between off and on'}?`,
          answer: x,
          solution: `Non-zero fixed points solve $X^2 - ${beta}X + 1 = 0$: $X = (${beta} \\pm \\sqrt{${fmt(beta * beta)} - 4})/2 = (${beta} \\pm ${fmt(disc)})/2$.
The ${high ? 'larger root, the stable on state,' : 'smaller root, the unstable threshold,'} is ${num(x)}.`,
          hint: 'Divide $\\beta X^2/(1+X^2) = X$ by $X$ and solve the quadratic.',
        }
      },
    },
    {
      id: 'toggle-low',
      make(rng) {
        const a = rng.pick([2.5, 3, 5, 10, 20])
        const low = (a - Math.sqrt(a * a - 4)) / 2
        const high = (a + Math.sqrt(a * a - 4)) / 2
        return {
          kind: 'numeric',
          prompt: `A symmetric toggle switch follows $du/dt = a/(1 + v^2) - u$, $dv/dt = a/(1 + u^2) - v$ with $a = ${a}$. In the state where $u$ is
high, what is the level of $v$? (Use $uv = 1$ and $u + v = a$ for the decided states.)`,
          answer: low,
          solution: `$u$ and $v$ are the roots of $z^2 - ${a}z + 1 = 0$: $z = (${a} \\pm \\sqrt{${fmt(a * a)} - 4})/2$, that is ${num(high)} and ${num(low)}.
With $u$ high, $v \\approx$ ${num(low)}, a ${num(high / low)}-fold difference.`,
        }
      },
    },
    {
      id: 'critical-a',
      make(rng) {
        const n = rng.pick([1.5, 2, 2.5, 3, 4])
        const crit = criticalBeta(n)
        return {
          kind: 'numeric',
          prompt: `A symmetric toggle, $du/dt = a/(1 + v^n) - u$ and $dv/dt = a/(1 + u^n) - v$, has Hill coefficient $n = ${n}$. Above what synthesis
rate $a$ does it become bistable? Use $a_c = \\frac{n}{n-1}(n-1)^{-1/n}$.`,
          answer: crit,
          solution: `$a_c = (${n}/${fmt(n - 1)}) \\times ${fmt(n - 1)}^{-1/${n}} = ${fmt(n / (n - 1))} \\times ${fmt((n - 1) ** (-1 / n))} \\approx$ ${num(crit)}.
Steeper repression needs less synthesis to make a switch; as $n \\to 1$ the threshold runs off to infinity.`,
        }
      },
    },
    {
      id: 'is-bistable',
      make(rng) {
        const n = rng.pick([1, 2, 3])
        const a = rng.pick([1.5, 3, 6])
        const bistable = n > 1 && a > criticalBeta(n)
        const u = symmetricPoint(a, n)
        return {
          kind: 'choice',
          prompt: `A symmetric toggle has synthesis rate $a = ${a}$ and Hill coefficient $n = ${n}$ (units where removal rate and threshold are 1).
Can it remember which repressor was pulsed last?`,
          options: [
            'Yes: it has two stable decided states, so a pulse leaves it in the pulsed state.',
            'No: it has only one stable state, with both repressors at the same level, so it forgets.',
            'Yes, but only while the pulse lasts: every toggle returns to the symmetric state afterwards.',
            'No: with these values both repressors decay to zero.',
          ],
          correct: bistable ? 0 : 1,
          solution: `${n === 1 ? 'With $n = 1$ a toggle is never bistable: the only fixed point is symmetric.' : `For $n = ${n}$ the threshold is $a_c = ${fmt(criticalBeta(n))}$; here $a = ${a}$ is ${bistable ? 'above' : 'below'} it.`}
The symmetric point sits at $u = v \\approx ${fmt(u)}$, ${bistable ? 'and it is unstable, flanked by two stable decided states.' : 'and it is the only, stable, state.'}`,
        }
      },
    },
    {
      id: 'hysteresis',
      make() {
        return {
          kind: 'choice',
          prompt: 'Uninduced lac cells switch on only above a certain inducer level, but induced cells stay on down to a level about ten times lower. What is this behaviour called, and what causes it?',
          options: [
            'Hysteresis, caused by positive feedback (LacY imports its own inducer) that makes the system bistable over a range of inputs.',
            'Adaptation, caused by negative feedback that returns expression to its baseline.',
            'Cooperativity, caused by four inducer molecules binding one repressor tetramer.',
            'Leakiness, caused by the repressor occasionally falling off its operator.',
          ],
          correct: 0,
          solution: `Between the two thresholds the operon has two stable states, so which one a cell is in depends on its history. Cooperativity
helps make the switch steep, but on its own a cooperative response is still single-valued.`,
        }
      },
    },
    {
      id: 'lambda-induction',
      make() {
        return {
          kind: 'order',
          prompt: 'A lambda lysogen is exposed to UV light. Put the events in order.',
          items: [
            'UV damages the bacterial DNA.',
            'Damaged DNA activates RecA, setting off the SOS response.',
            'Activated RecA stimulates the lambda repressor CI to cut itself.',
            'With CI gone, Cro and the lytic genes are expressed.',
            'New phages are assembled and the cell bursts.',
          ],
          solution: 'CI held the switch in the lysogenic state; removing it lets the other side of the toggle (Cro and the lytic program) take over.',
        }
      },
    },
    {
      id: 'toggle-design',
      make() {
        return {
          kind: 'choice',
          prompt: 'Gardner, Cantor and Collins built several toggle plasmids from the same parts; some were bistable and one was not. According to their model, which two conditions must hold for a toggle to be bistable?',
          options: [
            'At least one repressor must act cooperatively (Hill coefficient above 1), and the two synthesis rates must be balanced.',
            'Both repressors must be degraded faster than the cell divides, and both promoters must be identical.',
            'The two repressors must bind the same operator sequence, and the inducer must be present continuously.',
            'One repressor must be an activator, and both genes must be on the chromosome rather than a plasmid.',
          ],
          correct: 0,
          solution: `Nullclines only cross three times when they are sigmoidal enough (cooperativity) and of comparable height (balance). If one
promoter is much stronger, that side wins at every starting point and the switch has one state.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Gardner, Cantor & Collins (2000), "Construction of a genetic toggle switch in Escherichia coli", Nature 403:339',
      url: 'https://sites.ecse.rpi.edu/~agung/ese680files/gardner00.pdf',
      detail: 'Model du/dt = α1/(1+v^β) − u, dv/dt = α2/(1+u^γ) − v; bistability needs cooperativity > 1 and balanced synthesis rates; LacI vs cIts (pTAK) or TetR (pIKE, switched back with 500 ng/ml aTc); 2 mM IPTG for 6 h (switching begins at 3-4 h, complete by 6 h), 42 °C to switch back (≤ 35 min); states held 22 h; all 4 pTAK bistable, pIKE107 bistable, pIKE105 monostable.',
    },
    {
      title: 'Ozbudak, Thattai, Lim, Shraiman & van Oudenaarden (2004), "Multistability in the lactose utilization network of Escherichia coli", Nature 427:737',
      url: 'https://www.rpgroup.caltech.edu/cshl_pboc_2023/assets/pdfs/ozbudak2004.pdf',
      detail: 'Hysteretic, bistable lac response to the inducer TMG via LacY positive feedback; switch-on threshold about 30 and switch-off about 3 (same units), a tenfold window, without glucose.',
    },
    {
      title: 'Wikipedia: Lambda phage',
      url: 'https://en.wikipedia.org/wiki/Lambda_phage',
      detail: 'Genome 48,502 bp; lysis about 50 min after infection, around 100 virions; CI and Cro control the decision; CI activates PRM at OR2; Cro binds OR3 and blocks PRM; high MOI, starvation, low temperature favour lysogeny; UV/SOS → RecA → CI autocleavage; CI gives superinfection immunity.',
    },
    {
      title: 'Becskei, Séraphin & Serrano (2001), "Positive feedback in eukaryotic gene networks: cell differentiation by graded to binary response conversion", EMBO J. 20:2528 (PMC125456)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC125456',
      detail: 'A self-activating gene in yeast turns a graded input into two populations of cells, off and on.',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'Ch. 3, Autoregulation (positive feedback and bistability)' },
    { title: 'Ptashne, A Genetic Switch: Phage Lambda Revisited, 3rd ed.', detail: 'The CI/Cro switch at OR and induction of lysogens' },
  ],
}
