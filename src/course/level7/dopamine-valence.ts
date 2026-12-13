import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Body bends per 20 s (mock-ablated controls), Sawin, Ranganathan & Horvitz 2000. */
const BENDS_OFF_FOOD = 21.3
const BENDS_FED_ON_FOOD = 14.6
const BENDS_STARVED_ON_FOOD = 5.1
/** Midbrain dopamine neurons (Schultz 2016): about a million in humans, 200,000 in monkeys, 20,000 in rats. */
const DA_NEURONS = [
  { species: 'humans', n: 1e6, label: 'about a million' },
  { species: 'monkeys', n: 2e5, label: '200,000' },
  { species: 'rats', n: 2e4, label: '20,000' },
]

const SCENARIOS = [
  {
    text: 'A rat whose brain dopamine has been reduced to about 1% of normal is given sugar water on its tongue.',
    options: [
      'It still makes the facial "liking" reactions to sweetness, because dopamine is not needed for liking.',
      'It makes no liking reactions, because dopamine is the brain\'s pleasure chemical.',
      'It makes the bitter-taste gape instead, because low dopamine reverses valence.',
      'It cannot taste the sugar, because dopamine carries taste signals to the brain.',
    ],
    solution: `Berridge and colleagues found that sweet "liking" reactions survive near-total dopamine loss. What dopamine supports is
"wanting": the drive to seek and work for a reward.`,
  },
  {
    text: 'Mutant mice with extra dopamine in their synapses are offered a sweet reward.',
    options: [
      'They work harder to get it, but their liking reactions (tongue protrusions) are no greater than normal.',
      'They both want and like it more, because dopamine is the pleasure signal.',
      'They like it more but will not work for it.',
      'They avoid it, because excess dopamine makes sweetness aversive.',
    ],
    solution: `Extra dopamine raised "wanting" without raising "liking": the same dissociation, seen from the other side.`,
  },
  {
    text: 'A person addicted to a drug reports that taking it gives less and less pleasure, yet the craving gets stronger.',
    options: [
      'Sensitised dopamine systems amplify cue-triggered wanting, which can grow even as liking fades.',
      'The drug has stopped acting on the brain, so the craving must be purely a habit with no neural basis.',
      'Liking and wanting are the same process, so this report must be mistaken.',
      'Serotonin has replaced dopamine as the signal of reward.',
    ],
    solution: `This is Robinson and Berridge's incentive-sensitisation idea: repeated drug use sensitises the dopamine-driven "wanting"
system, so craving can rise while pleasure declines.`,
  },
]

export const dopamineValence: Topic = {
  id: 'l7-dopamine-valence',
  level: 7,
  unit: 'history',
  title: 'Valence, affect and dopamine',
  summary:
    'A hungry worm treats the same food differently from a well-fed one. Neuromodulators such as dopamine and serotonin broadcast states (food nearby, hungry, stressed) that persist for minutes and tune every circuit. In mammals dopamine drives wanting, not liking.',
  prereqs: ['l7-steering', 'l7-receptors-transmitters'],
  minutes: 24,
  why: `Steering needs more than labels of good and bad: the same smell should matter more to a hungry animal than a full
one, and finding food should change behaviour for a while after the smell has gone. That job falls to
neuromodulators, chemicals that broadcast the animal's state to many neurons at once. Dopamine is the famous one, and
it is widely misdescribed as the "pleasure chemical". Getting it right here sets up the next topic, where dopamine turns
out to carry a precise learning signal.`,
  body: [
    {
      kind: 'text',
      md: `**A worm slows down for food.** Watch *C. elegans* crawl across an empty dish and count its body bends: about
${BENDS_OFF_FOOD} every 20 seconds. When it crawls into a lawn of bacteria, its food, it slows to about ${BENDS_FED_ON_FOOD}. Now take a worm
that has been kept off food for just 30 minutes and do the same: on the bacteria it slows to about ${BENDS_STARVED_ON_FOOD} bends per 20 s,
almost stopping.

Same food, same worm, different response. Sawin, Ranganathan and Horvitz (2000) traced the two responses to two
chemicals. The ordinary slowing needs **dopamine**, released by the worm's eight dopamine neurons, which sense the
bacteria by touch. The extra slowing of the hungry worm needs **serotonin**, and fluoxetine (Prozac, a drug that
prolongs serotonin's action) makes it stronger.`,
    },
    {
      kind: 'text',
      md: `**Neuromodulators.** Dopamine and serotonin here are not carrying a fast point-to-point message, like glutamate
at a synapse (*Transmitters and receptors*). They act as **neuromodulators**: released from a few neurons, often
spreading beyond the synapse, and acting through slower receptors that change how many other neurons respond. A
modulator is less a message than a setting: it turns some behaviours up and others down across the whole animal.

| Modulator | Some places it acts | Typical role in this story |
|---|---|---|
| Dopamine | worm: 8 neurons; mammals: midbrain | food nearby; in mammals, wanting and learning |
| Serotonin | worm: the NSM neurons; mammals: brainstem | food is here; local search; in mammals, satiety signals |
| Octopamine (insects, worms) / noradrenaline (vertebrates) | widespread | arousal, relocation, stress |`,
    },
    {
      kind: 'text',
      md: `**States that last.** On food, a worm alternates between two modes: **roaming**, fast forward crawling with
occasional turns, and **dwelling**, slow back-and-forth movement that keeps it in one patch. Each mode can last up to
tens of minutes, and the switches are abrupt. Recordings from the Flavell lab (Ji et al., 2021) show the serotonin
neuron NSM switching on, on average about 23 s before dwelling begins and staying active for many minutes; a
neuropeptide (a short protein used as a signal) called PDF pushes the other way, toward roaming. Worms that cannot make serotonin have much shorter NSM
bouts.

Why persist? Food is patchy. If you have just found bacteria, more are probably nearby, so it pays to keep searching
locally for a while even after the smell fades. Bennett's 2021 paper reads the evidence this way: dopamine released by
food cues lingers outside synapses after the cues disappear, keeping the animal in local search, while octopamine
drives it to relocate. Different studies emphasise different molecules (dopamine, serotonin, peptides); the common
point is a slow chemical state that outlasts the stimulus.`,
    },
    {
      kind: 'text',
      md: `**A model of persistence.** The simplest description of a lingering state is a leaky store: a pulse sets the level
to $s_0$, and it decays exponentially with time constant $\\tau$ (Level 0, *Exponentials*),

$$s(t) = s_0\\,e^{-t/\\tau}.$$

If the animal stays in a mode while $s$ is above a threshold $\\theta$, the mode lasts

$$t^* = \\tau \\ln\\frac{s_0}{\\theta}.$$

A stronger cue (bigger $s_0$) gives a longer bout, but only logarithmically; a slower decay (bigger $\\tau$) lengthens
it in proportion. Fast synaptic signals decay in milliseconds; a modulator state with $\\tau$ of minutes turns a brief
whiff into minutes of behaviour. Real worms are more complex, with feedback between NSM and PDF making the switch
abrupt, but the leaky store captures why the effect outlasts the cause.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Valence** says whether something is good or bad. **Affect** is the animal's overall state along those lines
(good or bad, aroused or calm), broadcast by neuromodulators and lasting minutes or hours. Bennett argues that affect
began here, as a worm's persistent "food nearby" or "danger" state, and that later brains kept the same chemical
template. That evolutionary claim is his interpretation; the worm physiology is measured.`,
    },
    {
      kind: 'check',
      prompt: `A rat works harder to reach a sweet liquid but shows the same reactions when it tastes it. Which part of
the reward has changed in this comparison?`,
      explanation: `The extra work points to stronger motivation to obtain the liquid. The reactions during tasting give a
separate measure of enjoyment. A change in pursuit alone cannot establish a change in pleasure.`,
    },
    {
      kind: 'text',
      md: `**Dopamine in mammals: wanting, not liking.** Mammals have far more dopamine neurons, about 20,000 in a rat, 200,000
in a monkey and a million in a human, clustered in the midbrain and projecting widely. It became common to call dopamine
the pleasure chemical. Kent Berridge's experiments show that is wrong.

Berridge separates two things. **Liking** is the pleasure of a reward, measured objectively by facial reactions that
rats, monkeys and human babies share: sweet tastes bring rhythmic tongue protrusions and lip licking, bitter ones bring
gapes and head shakes. **Wanting** is the motivation to seek and work for a reward (he calls it incentive salience).`,
    },
    {
      kind: 'text',
      md: `The two can be pulled apart:

- Rats whose dopamine was destroyed down to about **1%** of normal still made normal liking reactions to sugar, and
  people with Parkinson's disease (which kills dopamine neurons) still rate sweet tastes as pleasant.
- Mutant mice with **extra** dopamine worked harder for sweet rewards but did not show more liking.
- Liking itself depends on small "hedonic hotspots", each about 1 mm³ in a rat brain, where opioid drugs can at least
  **double** the liking reactions to sugar.

The lesson matters for addiction. Robinson and Berridge propose that drugs sensitise the dopamine wanting system, so
craving triggered by cues can keep growing while the pleasure fades.`,
    },
    {
      kind: 'text',
      md: `**Serotonin and satiety.** In mammals, serotonin acting on one receptor type (5-HT2C) in the hypothalamus, a brain
region that regulates hunger, promotes the feeling of fullness. The weight-loss drug lorcaserin worked this way:
approved in the US in 2012, it gave about 3-3.7% more weight loss than placebo in trials, and was withdrawn in 2020
after a safety trial showed more cancers. In worms the story differs in detail: serotonin signals that food is present,
but the satiety-like quiescence that follows a big meal after fasting depends mainly on peptide hormones (insulin-like
and TGF-β signals), and serotonin mutants show it almost normally.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Dopamine = pleasure" and "serotonin = happiness" are both wrong as summaries. Dopamine drives wanting and, as the next
topic shows, signals errors in predicted reward; liking depends on opioid and other hotspots. Each modulator does
different jobs in different circuits and species.`,
    },
  ],
  worked: {
    problem: `A toy model (illustrative numbers, not a measurement): finding food raises a worm's "food nearby" modulator level to
$s_0 = 1$. It decays with $\\tau = 3$ min, and the worm keeps dwelling while $s > 0.25$. (a) How long does it dwell after
the food smell disappears? (b) How long if the cue was twice as strong, $s_0 = 2$?`,
    steps: [
      '$t^* = \\tau \\ln(s_0/\\theta)$.',
      `(a) $t^* = 3 \\ln(1/0.25) = 3 \\ln 4 \\approx ${fmt(3 * Math.log(4))}$ min.`,
      `(b) $t^* = 3 \\ln(2/0.25) = 3 \\ln 8 \\approx ${fmt(3 * Math.log(8))}$ min.`,
      `Doubling the cue adds only $\\tau \\ln 2 \\approx ${fmt(3 * Math.LN2)}$ min: strength matters logarithmically, the decay time linearly.`,
    ],
    answer: `About ${fmt(3 * Math.log(4), 2)} minutes, and ${fmt(3 * Math.log(8), 2)} minutes for the stronger cue. A slow chemical state turns a brief smell into
minutes of local search, which is how a worm keeps exploring a patch after the scent has gone.`,
  },
  problems: [
    {
      id: 'slowing-percent',
      make(rng) {
        const starved = rng.pick([true, false])
        const on = starved ? BENDS_STARVED_ON_FOOD : BENDS_FED_ON_FOOD
        const pct = (100 * (BENDS_OFF_FOOD - on)) / BENDS_OFF_FOOD
        return {
          kind: 'numeric',
          prompt: `Off food, a worm makes about ${BENDS_OFF_FOOD} body bends per 20 s. On bacteria, a ${starved ? 'worm food-deprived for 30 minutes' : 'well-fed worm'} makes
about ${on}. By what percentage does it slow down?`,
          answer: pct,
          unit: '%',
          solution: `$(${BENDS_OFF_FOOD} - ${on}) / ${BENDS_OFF_FOOD} \\approx$ ${num(pct)}%. ${starved ? 'Hunger more than doubles the slowing; this extra slowing depends on serotonin.' : 'This basal slowing depends on dopamine.'}`,
        }
      },
    },
    {
      id: 'state-decay',
      make(rng) {
        const tau = rng.pick([2, 3, 5, 10])
        const t = rng.pick([1, 2, 5, 8])
        const s0 = rng.pick([1, 2])
        const s = s0 * Math.exp(-t / tau)
        return {
          kind: 'numeric',
          prompt: `In a leaky-store model, a modulator state starts at $s_0 = ${s0}$ and decays as $s = s_0 e^{-t/\\tau}$ with $\\tau = ${tau}$ min.
What is $s$ after ${t} min?`,
          answer: s,
          hint: `Count the elapsed time in units of the decay time. The exponent should be negative and have no units.`,
          solution: `$s = ${s0} e^{-${t}/${tau}} = ${s0} \\times ${fmt(Math.exp(-t / tau))} \\approx$ ${num(s)}.`,
        }
      },
    },
    {
      id: 'bout-length',
      make(rng) {
        const tau = rng.pick([1, 2, 4, 6])
        const s0 = rng.pick([1, 2, 5])
        const theta = rng.pick([0.1, 0.2, 0.5])
        const t = tau * Math.log(s0 / theta)
        return {
          kind: 'numeric',
          prompt: `A cue sets a modulator level to $s_0 = ${s0}$; it decays exponentially with $\\tau = ${tau}$ min, and the animal stays in local
search while the level is above $\\theta = ${theta}$. How many minutes does the search mode last?`,
          answer: t,
          unit: 'min',
          solution: `$t^* = \\tau \\ln(s_0/\\theta) = ${tau} \\ln(${s0}/${theta}) = ${tau} \\times ${fmt(Math.log(s0 / theta))} \\approx$ ${num(t)} min.`,
        }
      },
    },
    {
      id: 'half-life',
      make(rng) {
        const half = rng.pick([30, 60, 90, 120, 300])
        const tau = half / Math.LN2
        return {
          kind: 'numeric',
          prompt: `A modulator's effect falls to half in ${half} s. Assuming exponential decay, what is its time constant $\\tau$ in seconds?`,
          answer: tau,
          unit: 's',
          solution: `Half-life $= \\tau \\ln 2$, so $\\tau = ${half} / ${fmt(Math.LN2)} \\approx$ ${num(tau)} s.`,
        }
      },
    },
    {
      id: 'dopamine-counts',
      make(rng) {
        const [a, b] = rng.shuffle(DA_NEURONS).slice(0, 2)
        const big = a.n > b.n ? a : b
        const small = a.n > b.n ? b : a
        const ratio = big.n / small.n
        return {
          kind: 'numeric',
          prompt: `Midbrain dopamine neurons number ${DA_NEURONS[0].label} in humans, ${DA_NEURONS[1].label} in monkeys and ${DA_NEURONS[2].label} in rats.
How many times more do ${big.species} have than ${small.species}?`,
          answer: ratio,
          unit: '×',
          solution: `${big.n.toLocaleString('en-US')} / ${small.n.toLocaleString('en-US')} = ${num(ratio)}. Compare the worm's 8: the same chemical, scaled up by four to five orders of magnitude.`,
        }
      },
    },
    {
      id: 'wanting-liking',
      make(rng) {
        const s = rng.pick(SCENARIOS)
        return {
          kind: 'choice',
          prompt: s.text + ' What does Berridge\'s work predict or find?',
          options: s.options,
          correct: 0,
          solution: s.solution,
        }
      },
    },
    {
      id: 'why-persist',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why is it useful for a worm\'s "food nearby" state to persist for minutes after the food smell is gone?',
          options: [
            'Food is patchy, so recently finding food predicts more nearby; staying in local search for a while pays off.',
            'Neurons cannot stop releasing dopamine once they start, so persistence is an unavoidable side effect.',
            'The worm needs time to digest before it can move fast again.',
            'Persistence lets the worm forget the food quickly and roam elsewhere.',
          ],
          correct: 0,
          solution: `A state that outlasts its cue keeps the animal searching where food is likely. Roaming and dwelling bouts last up to tens of
minutes, held by modulators such as serotonin and PDF.`,
        }
      },
    },
    {
      id: 'modulator-vs-transmitter',
      make() {
        return {
          kind: 'choice',
          prompt: 'How does a neuromodulator such as dopamine typically differ from a fast transmitter such as glutamate at a synapse?',
          options: [
            'It acts more slowly and more widely, through receptors that change how many neurons respond, setting a state rather than passing one message.',
            'It is faster, opening ion channels within microseconds at a single synapse.',
            'It is made only by muscle cells and never by neurons.',
            'It carries the same message as glutamate but in the opposite direction.',
          ],
          correct: 0,
          solution: `Modulators are released by relatively few neurons, often spread beyond the synapse, and act through slower receptors on
many targets, so they tune whole circuits for seconds to minutes.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Sawin, Ranganathan & Horvitz (2000), "C. elegans locomotory rate is modulated by the environment through a dopaminergic pathway and by experience through a serotonergic pathway", Neuron 26:619',
      url: 'https://web.mit.edu/horvitz/www/assets/publications/sawin2000.pdf',
      detail:
        'Basal slowing on bacteria mediated by dopamine neurons sensing a mechanical attribute of bacteria; enhanced slowing after 30 min food deprivation mediated by serotonin and potentiated by fluoxetine; eight dopaminergic neurons; mock controls 21.3 bends/20 s off food, 14.6 well-fed on food, 5.1 food-deprived on food.',
    },
    {
      title: 'Ji et al. (2021), "A neural circuit for flexible control of persistent behavioral states", eLife 10:e62889 (PMC8660023)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8660023',
      detail:
        'Roaming and dwelling each last up to tens of minutes with abrupt transitions; serotonin (NSM) promotes dwelling and PDF promotes roaming; NSM activity rises on average 23 s before dwelling and persists for many minutes; tph-1 mutants have shorter NSM bouts.',
    },
    {
      title: 'Bennett (2021), "Five breakthroughs", Frontiers in Neuroanatomy 15:693346',
      url: 'https://frontiersin.org/articles/10.3389/fnana.2021.693346/full',
      detail:
        'Dopamine and noradrenaline/octopamine first used for valence signalling; dopamine released by food cues persists in extrasynaptic space; in C. elegans dopamine triggers dwelling and octopamine roaming (his reading); neuromodulators give a consistent template for affective states throughout Bilateria.',
    },
    {
      title: 'Schultz (2016), "Dopamine reward prediction error coding", Dialogues in Clinical Neuroscience 18:23 (PMC4826767)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4826767',
      detail: 'About a million midbrain dopamine neurons in humans, 200,000 in monkeys, 20,000 in rats.',
    },
    {
      title: 'Berridge & Kringelbach (2015), "Pleasure systems in the brain", Neuron 86:646 (PMC4425246)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4425246/',
      detail:
        'Liking vs wanting (incentive salience); 6-OHDA lesions to about 1% dopamine leave sweet liking intact; Parkinson\'s patients rate sweetness normally; hedonic hotspots about 1 mm³ in rats; mu-opioid stimulation can at least double liking for sucrose; sweet brings tongue protrusions and lip licking, bitter gapes and headshakes; incentive sensitisation in addiction.',
    },
    {
      title: 'Association for Psychological Science, "Delight, desire, and dread" (on Berridge\'s work)',
      url: 'https://www.psychologicalscience.org/observer/delight-desire-and-dread',
      detail: 'Mutant mice with excess dopamine wanted sweet rewards more but did not like them more (tongue protrusions); addicts want drugs more while liking less.',
    },
    {
      title: 'Wikipedia: Lorcaserin',
      url: 'https://en.wikipedia.org/wiki/Lorcaserin',
      detail: 'Selective 5-HT2C agonist acting in the hypothalamus (POMC) to promote satiety; FDA approval 27 June 2012; withdrawn 2020 after increased cancer in a safety trial; 3-3.7% weight loss vs placebo.',
    },
    {
      title: 'You, Kim, Raizen & Avery (2008), "Insulin, cGMP, and TGF-β signals regulate food intake and quiescence in C. elegans: a model for satiety", Cell Metabolism 7:249 (PMC3786678)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3786678',
      detail: 'Satiety quiescence after fasting and refeeding regulated by insulin and TGF-β peptide signals; serotonin-pathway mutants showed little difference from wild type.',
    },
    {
      title: 'Bennett, A Brief History of Intelligence (Mariner Books, 2023)',
      detail: 'Valence, affect and neuromodulators in early bilaterians (Breakthrough 1, steering).',
    },
  ],
}
