import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Runs `trials` trials of TD(0) on the chain light -> delay -> end, reward 1 on leaving delay, gamma = 1. */
function tdTrials(alpha: number, trials: number) {
  let vLight = 0
  let vDelay = 0
  const rows: { trial: number; dLight: number; dReward: number; vLight: number; vDelay: number }[] = []
  for (let t = 1; t <= trials; t++) {
    const dLight = vDelay - vLight // light -> delay, no reward
    vLight += alpha * dLight
    const dReward = 1 - vDelay // delay -> end, reward 1, V(end) = 0
    vDelay += alpha * dReward
    rows.push({ trial: t, dLight, dReward, vLight, vDelay })
  }
  return rows
}

const WORKED = tdTrials(0.5, 3)

const SCHULTZ_CASES = [
  {
    stem: 'before the monkey has learned that the light predicts juice, and juice arrives',
    right: 'A burst of firing when the juice arrives, because the reward was better than predicted.',
  },
  {
    stem: 'after learning, when the light comes on and the juice then arrives as usual',
    right: 'A burst at the light and no change when the juice arrives, because the juice was fully predicted.',
  },
  {
    stem: 'after learning, when the light comes on but the juice is withheld',
    right: 'A burst at the light, then a dip below the baseline firing rate at the moment the juice should have come.',
  },
]
const SCHULTZ_WRONG = [
  'Steady firing throughout, because dopamine neurons encode how pleasant the juice is.',
  'A burst at the light and a second, equal burst at the juice, because both are rewarding events.',
  'A dip at the light, because the cue delays the reward.',
]

export const reinforcement: Topic = {
  id: 'l7-reinforcement',
  level: 7,
  unit: 'history',
  title: 'Breakthrough 2: reinforcing',
  summary:
    'Early vertebrates learned by trial and error. Dopamine neurons fire not for reward but for reward that is better than predicted, exactly the temporal-difference error δ = r + γV(s′) − V(s) that reinforcement-learning algorithms use, and the basal ganglia turn it into choices.',
  prereqs: ['l7-dopamine-valence', 'l7-plasticity'],
  minutes: 30,
  why: `A monkey gets the same juice as yesterday, but the burst of neural activity has moved to the light that
announces it. To explain that shift, keep track of what the monkey expects just before each event.`,
  body: [
    {
      kind: 'text',
      md: `**A monkey, a light and some juice.** In Wolfram Schultz's experiments a monkey sits with its hand on a lever. A small
light comes on; if the monkey presses the lever, a drop of fruit juice arrives shortly afterwards. An electrode records
one dopamine neuron in the midbrain while this happens.

- **Before learning**, the light means nothing to the monkey. When the juice arrives, the neuron fires a short burst.
- **After learning**, the neuron bursts when the **light** comes on, and does nothing when the juice arrives.
- **After learning, juice withheld**: the neuron bursts at the light, then falls silent below its baseline rate exactly
  when the juice should have come.

The neuron is not reporting reward. It reports reward **compared with what was predicted**: more than expected gives a
burst, as expected gives nothing, less than expected gives a dip.`,
    },
    {
      kind: 'text',
      md: `**The problem this solves.** An animal acts, and good or bad outcomes follow, often after a delay and a string of
other actions. Which action deserved the credit? This is the **credit assignment problem**. Strengthening whatever
happened just before the reward fails when the decisive move came several steps earlier.

Max Bennett calls the solution **Breakthrough 2: reinforcing**, which he places in early vertebrates (animals with a
backbone, starting with jawless fish). Trial-and-error learning of this kind, repeating what led to better outcomes,
became a core skill of fish and of every vertebrate since. The machinery for it turns out to be the same idea that
computer scientists arrived at independently.`,
    },
    {
      kind: 'text',
      md: `**Value and its error.** Give each situation, or **state** $s$, a **value** $V(s)$: the total reward expected from
here on, with rewards further in the future counted less. With a **discount factor** $\\gamma$ between 0 and 1 per step,
a reward $R$ arriving $k$ steps from now is worth $\\gamma^k R$ now: exactly the present value of a future cash flow.

If the values are right, they must be consistent from one step to the next: the value of where you are should equal
the reward you get on the next step plus the discounted value of where you land. The mismatch is the
**temporal-difference (TD) error**,

$$\\delta = r + \\gamma V(s') - V(s),$$

where $s$ is the state you were in, $s'$ the state you moved to and $r$ the reward received on the way. Learning nudges
the old estimate toward the new evidence by a fraction $\\alpha$, the **learning rate**:

$$V(s) \\leftarrow V(s) + \\alpha\\,\\delta.$$

This is Sutton's TD learning (Sutton and Barto, *Reinforcement Learning*). It learns from each step as it happens,
without waiting for the final outcome and without a model of how the world works.`,
    },
    {
      kind: 'check',
      prompt: `Two identical drops of juice arrive at the end of separate trials. One was fully expected, the other a
surprise. Which produces the larger positive prediction error?`,
      explanation: `The surprise. At the end of the trial there is no future value left to add. Subtract the expected reward
from the reward received and the fully predicted drop leaves zero.`,
    },
    {
      kind: 'text',
      md: `**Why it explains the dopamine data.** Take three states: the light, a delay, and the end of the trial, with juice
($r = 1$) on the step from delay to end, $\\gamma = 1$ and $\\alpha = 0.5$, starting from $V = 0$ everywhere.

| Trial | δ on the light → delay step | δ on the juice step | V(light) after | V(delay) after |
|---|---|---|---|---|
${WORKED.map((r) => `| ${r.trial} | ${fmt(r.dLight)} | ${fmt(r.dReward)} | ${fmt(r.vLight)} | ${fmt(r.vDelay)} |`).join('\n')}

On trial 1 all the error is at the juice. On later trials it shrinks there and appears one step earlier, because the
delay state has acquired value. Once learning is complete, $V(\\text{delay}) = V(\\text{light}) = 1$, and both columns of
the table fall to zero: the juice brings $\\delta = 1 + 0 - 1 = 0$, and the step from light to delay brings
$\\delta = 0 + 1 - 1 = 0$. The surviving error is one step earlier still, at the **onset of the light itself**, which
nothing predicted: moving from a worthless waiting state into a state worth 1 gives $\\delta = 0 + 1 - 0 = 1$. That is
the burst the recordings show. Withhold the juice and $\\delta = 0 + 0 - 1 = -1$ at the moment it was due: the dip.

Schultz, Dayan and Montague (1997) made this match explicit. The dopamine burst behaves like $\\delta$.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `$\\delta = r + \\gamma V(s') - V(s)$: reward plus the new prediction, minus the old prediction. Dopamine neurons
fire above baseline when $\\delta > 0$, stay at baseline when $\\delta = 0$, and dip when $\\delta < 0$. Because value
is passed backward one step at a time, the error, and with it credit, migrates from the reward to the earliest
reliable predictor.`,
    },
    {
      kind: 'text',
      md: `**Where the error is used: the basal ganglia.** The **basal ganglia** are a set of nuclei deep in the vertebrate brain.
Their organisation is shared from the lamprey, a jawless fish whose lineage split from ours about 560 million years ago,
to humans. Their output nuclei hold the brain's motor centres under constant inhibition. An action is released when
neurons of the input nucleus, the **striatum**, briefly inhibit that inhibition for one action and not the others: a
gate opened by **disinhibition**.

Dopamine arrives at the striatum on two kinds of receptor. Striatal neurons with D1 receptors form a direct "go" pathway
and those with D2 receptors an indirect "no-go" pathway. Phasic dopamine bursts are thought to adjust the inputs to
these neurons (the synaptic plasticity of the previous unit), so actions that led to better-than-expected outcomes
become more likely to be gated next time. Losing dopamine causes similar movement problems in every vertebrate
studied, from lamprey to human (Parkinson's disease in us).`,
    },
    {
      kind: 'text',
      md: `**The same algorithm in a machine.** In the early 1990s Gerald Tesauro at IBM trained a neural network to play
backgammon, a game with more than $10^{20}$ positions, using TD learning and nothing else. The network played against
itself starting from random weights; after each move, the change in its own estimate of winning served as $\\delta$.

- An early version with 40 hidden units (the internal artificial neurons between the board input and the output
  estimate) trained on 200,000 games.
- Version 2.1 (1993), with 80 hidden units and 1.5 million games of self-play, reached near-parity with the world's best
  players: in a 40-game session the top professional Bill Robertie trailed throughout and pulled ahead only in the last
  game, finishing one point up.
- It changed how people play: for opening rolls of 2-1, 4-1 and 5-1 it preferred a move experts had rejected
  ("splitting" the back checkers), and tournament players switched.

TD-Gammon was an ancestor of today's game-playing reinforcement learners. It learned from experience alone, as a fish
learns which corner hides food.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Lamprey and human basal ganglia: same plan, about **560 million years** apart. TD-Gammon 2.1: **80** hidden units,
**1.5 million** self-play games. The TD error has three terms; the dopamine response has three signs.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The reward-prediction-error account is mainstream and well supported, but it is not the whole of dopamine. Dopamine
also drives "wanting" (previous topic), and the match to TD learning is a match to the simplest model, not a proof
that the brain runs exactly that algorithm. Bennett's placement of this breakthrough in the first vertebrates is his
synthesis of comparative evidence.`,
    },
  ],
  worked: {
    problem: `A rat learns that a tone predicts food. Use $\\delta = r + \\gamma V(s') - V(s)$ with $\\gamma = 0.9$ and learning rate
$\\alpha = 0.2$. Currently $V(\\text{tone}) = 0.5$ and $V(\\text{wait}) = 0.8$. The rat goes from the tone state to the wait
state (no reward on that step), then from wait to the end of the trial ($V = 0$) and gets food worth $r = 1$.
(a) What is δ on each step? (b) What are the updated values?`,
    steps: [
      `Tone → wait: $\\delta_1 = 0 + 0.9 \\times 0.8 - 0.5 = ${fmt(0.9 * 0.8 - 0.5)}$.`,
      `Update: $V(\\text{tone}) = 0.5 + 0.2 \\times ${fmt(0.9 * 0.8 - 0.5)} = ${fmt(0.5 + 0.2 * (0.9 * 0.8 - 0.5))}$.`,
      `Wait → end with food: $\\delta_2 = 1 + 0.9 \\times 0 - 0.8 = ${fmt(1 - 0.8)}$.`,
      `Update: $V(\\text{wait}) = 0.8 + 0.2 \\times ${fmt(0.2)} = ${fmt(0.8 + 0.2 * 0.2)}$.`,
    ],
    answer: `Both errors are positive (${fmt(0.9 * 0.8 - 0.5)} and 0.2), so both values rise, toward $V(\\text{wait}) = 1$ and $V(\\text{tone}) = 0.9$.
A dopamine neuron would fire a little above baseline at both moments, and the bursts shrink as the predictions become right.`,
  },
  problems: [
    {
      id: 'td-error',
      make(rng) {
        const r = rng.pick([0, 1, 2])
        const gamma = rng.pick([0.8, 0.9, 0.95, 1])
        const v = rng.pick([0.2, 0.5, 0.8, 1, 1.5])
        let vNext = rng.pick([0, 0.4, 0.6, 1, 1.2])
        if (Math.abs(r + gamma * vNext - v) < 1e-9) vNext += 0.3
        const delta = r + gamma * vNext - v
        return {
          kind: 'numeric',
          prompt: `An animal moves from state $s$ with $V(s) = ${v}$ to state $s'$ with $V(s') = ${fmt(vNext)}$ and receives reward $r = ${r}$ on the way.
With $\\gamma = ${gamma}$, what is the TD error $\\delta = r + \\gamma V(s') - V(s)$?`,
          answer: delta,
          tolerance: 0.02,
          hint: `Discount the value of the next state only. Add the immediate reward before comparing with the old prediction.`,
          solution: `$\\delta = ${r} + ${gamma} \\times ${fmt(vNext)} - ${v} =$ ${num(delta)}. ${delta > 0 ? 'Positive: better than predicted, a dopamine burst.' : 'Negative: worse than predicted, a dip below baseline.'}`,
        }
      },
    },
    {
      id: 'td-update',
      make(rng) {
        const v = rng.pick([0, 0.2, 0.5, 0.7])
        const delta = rng.pick([0.5, 0.3, -0.2, -0.4, 1])
        const alpha = rng.pick([0.1, 0.2, 0.5])
        const safe = Math.abs(v + alpha * delta) < 1e-9 ? v + 0.1 : v
        const vNew2 = safe + alpha * delta
        return {
          kind: 'numeric',
          prompt: `A state currently has value $V(s) = ${fmt(safe)}$. On this step the TD error is $\\delta = ${delta}$ and the learning rate is
$\\alpha = ${alpha}$. What is the updated $V(s)$?`,
          answer: vNew2,
          tolerance: 0.02,
          solution: `$V(s) \\leftarrow ${fmt(safe)} + ${alpha} \\times (${delta}) =$ ${num(vNew2)}.`,
        }
      },
    },
    {
      id: 'discounted-value',
      make(rng) {
        const R = rng.pick([1, 2, 5, 10])
        const gamma = rng.pick([0.8, 0.9, 0.95])
        const k = rng.int(2, 8)
        const value = R * gamma ** k
        return {
          kind: 'numeric',
          prompt: `A cue reliably predicts a reward of ${R} arriving ${k} steps later. With a discount factor $\\gamma = ${gamma}$ per step, what
value $V$ should the cue state eventually learn ($\\gamma^k R$)?`,
          answer: value,
          tolerance: 0.02,
          solution: `$V = ${gamma}^{${k}} \\times ${R} = ${fmt(gamma ** k)} \\times ${R} \\approx$ ${num(value)}. Like a present value: distant rewards count for less.`,
        }
      },
    },
    {
      id: 'omission',
      make(rng) {
        const expected = rng.pick([0.6, 0.8, 1, 1.5])
        const g = rng.pick([0, 0, 0.5, 2])
        const d = g - expected
        return {
          kind: 'numeric',
          prompt: `Just before the reward is due, a trained animal's value is $V(s) = ${expected}$. The trial then ends ($V(s') = 0$) and it receives
$r = ${g}$. What is the TD error at that moment?`,
          answer: d,
          tolerance: 0.02,
          solution: `$\\delta = ${g} + \\gamma \\times 0 - ${expected} =$ ${num(d)}. ${d < 0 ? 'Negative: the dopamine neuron dips below baseline exactly when the reward was due.' : 'Positive: more than expected, a burst.'}`,
        }
      },
    },
    {
      id: 'trials-to-learn',
      make(rng) {
        const alpha = rng.pick([0.1, 0.2, 0.3, 0.5])
        const frac = rng.pick([0.9, 0.95, 0.99])
        const n = Math.log(1 - frac) / Math.log(1 - alpha)
        return {
          kind: 'numeric',
          prompt: `A state is followed every trial by a reward of 1, so its value after $n$ trials starting from 0 is $V_n = 1 - (1-\\alpha)^n$.
With $\\alpha = ${alpha}$, after how many trials does $V$ first reach ${frac}? (Give $n$ as a decimal, not rounded to a whole number of trials.)`,
          answer: n,
          unit: 'trials',
          tolerance: 0.1,
          solution: `Solve $(1-\\alpha)^n = ${fmt(1 - frac)}$: $n = \\ln(${fmt(1 - frac)}) / \\ln(${fmt(1 - alpha)}) \\approx$ ${num(n)}. A higher learning rate learns faster but is more swayed by a single unlucky trial.`,
        }
      },
    },
    {
      id: 'schultz-cases',
      make(rng) {
        const c = rng.pick(SCHULTZ_CASES)
        const wrongs = SCHULTZ_CASES.filter((x) => x !== c).map((x) => x.right)
        const options = [c.right, ...wrongs, rng.pick(SCHULTZ_WRONG)]
        return {
          kind: 'choice',
          prompt: `In Schultz's experiment a light predicts juice. What does a midbrain dopamine neuron do ${c.stem}?`,
          options,
          correct: 0,
          solution: `Dopamine neurons signal the reward prediction error: burst when better than predicted, no change when exactly as predicted,
dip when worse. After learning, the prediction (and so the surprise) has moved to the light.`,
        }
      },
    },
    {
      id: 'basal-ganglia-gate',
      make() {
        return {
          kind: 'choice',
          prompt: 'How do the basal ganglia release one chosen action?',
          options: [
            'Their output nuclei normally inhibit motor centres; striatal neurons inhibit that output for one action, lifting the brake on it (disinhibition).',
            'They send a direct excitatory command to the muscles for the chosen action.',
            'They inhibit the striatum, which then activates every possible action at once.',
            'They release dopamine onto the muscles of the chosen limb.',
          ],
          correct: 0,
          solution: `The output nuclei (GPi and SNr in mammals) are tonically active and inhibitory. Striatal activity for one action
temporarily reduces that inhibition, gating the action; dopamine shapes which actions the striatum favours.`,
        }
      },
    },
    {
      id: 'td-gammon',
      make() {
        return {
          kind: 'choice',
          prompt: 'What did TD-Gammon learn from?',
          options: [
            'Games against itself, starting from random weights, using the change in its own predictions as the error signal.',
            'A database of moves played by world-class experts, which it copied.',
            'Hand-written rules supplied by backgammon champions.',
            'Exhaustive search of every backgammon position.',
          ],
          correct: 0,
          solution: `Self-play plus TD learning: after each move the network compared its new estimate of winning with its previous one. With more
than $10^{20}$ positions, exhaustive search was impossible.`,
        }
      },
    },
    {
      id: 'error-migrates',
      make() {
        return {
          kind: 'order',
          prompt: 'In the TD model of a light that predicts juice, put the stages of learning in order.',
          items: [
            'The error (and the dopamine burst) occurs when the juice arrives; the light evokes nothing.',
            'The error is split: smaller at the juice, and a new positive error appears one step earlier.',
            'The error occurs at the light; the fully predicted juice evokes none.',
          ],
          solution: `Value spreads backward one step per trial, so the error migrates from the reward to the earliest reliable predictor.
Recorded dopamine neurons show the first and last stages clearly.`,
        }
      },
    },
    {
      id: 'credit-assignment',
      make() {
        return {
          kind: 'explain',
          prompt:
            'In three or four sentences, explain the credit assignment problem and how temporal-difference learning gets round it.',
          modelAnswer: `When a reward comes after a sequence of actions, the learner must work out which earlier actions or cues deserve
credit; simply strengthening the last action fails when the decisive step came earlier. TD learning gives every state a
predicted value and, at each step, compares reward plus the new prediction with the old prediction. That error updates the
earlier state at once, so value passes backward one step at a time until the earliest reliable predictor carries it. No final
outcome or world model is needed, only consecutive predictions.`,
          rubric: [
            'States the problem: delayed reward after many actions or cues',
            'Describes TD error as reward plus new prediction minus old prediction',
            'Explains that value and credit propagate backward step by step to earlier states',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Schultz, Dayan & Montague (1997), "A neural substrate of prediction and reward", Science 275:1593',
      url: 'https://www.its.caltech.edu/~jkenny/nb250c/papers/Schultz-1997.pdf',
      detail:
        'Monkey touches a lever after a small light; fruit-juice reward; unpredicted juice activates dopamine neurons; after learning the light activates them and the juice does not; omitted reward depresses firing below basal rate exactly when reward should occur; TD error δ(t) = r(t) + γV(t+1) − V(t).',
    },
    {
      title: 'Schultz (2016), "Dopamine reward prediction error coding", Dialogues in Clinical Neuroscience 18:23 (PMC4826767)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4826767',
      detail: 'More reward than predicted gives activation, as much as predicted no response, less than predicted depression.',
    },
    {
      title: 'Sutton & Barto, Reinforcement Learning: An Introduction, ch. 6 (course slides, UMass)',
      url: 'https://people.cs.umass.edu/~barto/courses/cs687/Chapter 6.pdf',
      detail: 'TD(0) update V(s) ← V(s) + α[r + γV(s′) − V(s)]; TD error δ; bootstrapping; TD needs no model, only experience, and learns before the final outcome.',
    },
    {
      title: 'Grillner, Robertson & Stephenson-Jones (2013), "The evolutionary origin of the vertebrate basal ganglia and its role in action selection", J. Physiol. 591:5425 (PMC3853485)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3853485',
      detail:
        'Basal ganglia conserved over some 560 million years; lamprey diverged about 560 Mya; striatal D1 and D2 projection neurons (direct and indirect, the D2 pathway a no-go pathway); GPi/SNr tonically active GABAergic output keeps motor centres inhibited at rest; release requires temporary reduction of that inhibition; similar dopamine-loss motor symptoms from lamprey to man.',
    },
    {
      title: 'Fiore, Dolan, Strausfeld & Hirth (2015), Phil. Trans. R. Soc. B 370:20150053 (PMC4650127)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4650127',
      detail: 'Learning attributed to phasic dopamine in the basal ganglia; D1 direct and D2 indirect pathway neurons.',
    },
    {
      title: 'Tesauro (1995), "Temporal difference learning and TD-Gammon", Communications of the ACM 38(3)',
      url: 'https://bkgm.com/articles/tesauro/tdl.html',
      detail: 'Self-play from random weights; more than 10²⁰ states; 40 hidden units and 200,000 games for the best raw network; version 2.1 achieved near-parity with Bill Robertie in a 40-game session (Robertie trailed the entire session and pulled ahead only in the last game).',
    },
    {
      title: 'Wikipedia: TD-Gammon',
      url: 'https://en.wikipedia.org/wiki/TD-Gammon',
      detail: 'Version 2.1 (1993): 80 hidden units, 1.5 million training games; developed by Gerald Tesauro at IBM; changed opening play (splitting 24-23 for 2-1, 4-1, 5-1).',
    },
    {
      title: 'Bennett (2021), "Five breakthroughs", Frontiers in Neuroanatomy 15:693346',
      url: 'https://frontiersin.org/articles/10.3389/fnana.2021.693346/full',
      detail: 'Reinforcing in early vertebrates: model-free reinforcement learning; basal ganglia with dopamine as a TD error signal; pallium, tectum, cerebellum.',
    },
    {
      title: 'Bennett, A Brief History of Intelligence (Mariner Books, 2023)',
      detail: 'Breakthrough 2: reinforcing. General framing.',
    },
  ],
}
