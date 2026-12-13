import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Dunbar (1993) eq. 1: log10(N) = 0.093 + 3.389 log10(CR), 36 primate genera, r² = 0.764. */
const DUNBAR_A = 0.093
const DUNBAR_B = 3.389
const dunbarN = (cr: number) => 10 ** (DUNBAR_A + DUNBAR_B * Math.log10(cr))
/** Dunbar (1993) eq. 2: grooming time G (% of day) = -0.772 + 0.287 N. */
const groomingPct = (n: number) => -0.772 + 0.287 * n
/** Human neocortex ratio used by Dunbar (1993). */
const HUMAN_CR = 4.1

/** Baron-Cohen, Leslie & Frith (1985), as given on Wikipedia's Sally-Anne page. */
const SALLY_GROUPS = [
  { group: 'typically developing children', pass: 23, n: 27 },
  { group: 'children with Down syndrome', pass: 12, n: 14 },
  { group: 'autistic children', pass: 4, n: 20 },
]

const CLAIMS = [
  { text: 'Most four-year-olds say Sally will look in her basket, where she left the marble.', kind: 'established' },
  { text: 'Chimpanzees dropped irrelevant actions when they could see the box was transparent; young children kept copying them.', kind: 'established' },
  { text: 'The granular prefrontal cortex evolved to build a model of the animal\'s own mind, which primates then turned on others.', kind: 'interpretation' },
  { text: 'Across primates, group size rises with the neocortex ratio, and this sets a natural human group size of about 150.', kind: 'debated' },
] as const

export const mentalizing: Topic = {
  id: 'l7-mentalizing',
  level: 7,
  unit: 'history',
  title: 'Breakthrough 4: mentalizing',
  summary:
    'Primates model minds, their own and other people\'s. Children pass false-belief tests by about four, apes show hints of it, and humans copy actions faithfully. Bennett ties this to the primate granular prefrontal cortex; Dunbar ties brain size to group size, a link that is debated.',
  prereqs: ['l7-simulating'],
  minutes: 28,
  confidence: 'mainstream',
  why: `Simulating the world is powerful; simulating other simulators is more so. An animal that can model what another
knows, wants or believes can predict, deceive, teach and learn by watching. Max Bennett calls this the fourth
breakthrough and places it in early primates. The behavioural findings here are solid, the brain-evolution story is
interpretation, and the famous "Dunbar's number" is contested. Telling these apart is part of the lesson, and it
matters for the question of what language models understand.`,
  body: [
    {
      kind: 'text',
      md: `**Where will Sally look?** A child watches a puppet show. Sally puts a marble in her basket and leaves the room.
While she is away, Anne moves the marble into her own box. Sally comes back. "Where will Sally look for her marble?"

The marble is in the box, so a child who answers "the basket" is reasoning about what Sally **believes**, not about
where the marble is. Holding in mind a belief that differs from reality, someone else's **false belief**, is the
classic test of **theory of mind**: the ability to attribute beliefs, desires and knowledge to others. Children under
about four tend to say "the box"; most older children say "the basket".

In the 1985 study that made the test famous, Baron-Cohen, Leslie and Frith found that 23 of 27 typically developing
children and 12 of 14 children with Down syndrome passed, but only 4 of 20 autistic children. Later work has
complicated that last finding (some autistic children pass, and the test's link to autism is debated), but the test
itself became a standard probe of mentalizing.`,
    },
    {
      kind: 'check',
      prompt: `Imagine Sally watched the object being moved. Would a child predicting that Sally will look in the correct place still give us good evidence that the child was tracking her belief?`,
      explanation: `Now the child’s knowledge and Sally’s belief point to the same place. Keeping Sally out of the room made
the original task informative because the two answers could disagree.`,
    },
    {
      kind: 'text',
      md: `**Do apes do it?** Apes fail versions of the test that require them to point or choose. Krupenye and colleagues
(2016) instead tracked their eyes. Forty-one chimpanzees, bonobos and orangutans watched films in which a human saw an
object hidden, left, and missed it being moved. When the human returned, the apes looked in anticipation toward the
place where the human **falsely believed** the object was.

The authors are careful: this may be implicit understanding rather than the explicit kind four-year-olds show, and a
simpler rule ("people search where they last saw things") could explain it. Apes clearly track what others have seen;
how far they represent beliefs is still argued over.`,
    },
    {
      kind: 'text',
      md: `**Copying the means, not just the end.** Horner and Whiten (2005) showed young chimpanzees and three-to-four-year-old
children how to get a reward out of a puzzle box, including some actions that did nothing (tapping on top, poking a hole
that led nowhere). With an opaque box, both species copied the useless actions. With a **transparent** box, where the
uselessness was visible, chimpanzees dropped them: the median share of irrelevant actions fell from about 59% to 6%.
Children kept copying them (about 71% opaque, 80% transparent).

This **over-imitation** looks inefficient, but it means humans copy *how* a thing is done, not just *what* is achieved,
which is what lets complex skills pass faithfully from person to person (next topic). Tennie, Call and Tomasello argue
that apes mostly copy outcomes and humans copy processes.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Sally-Anne (1985): **85%** of typically developing children passed, **20%** of autistic children. Apes: **41** tested by
eye tracking (2016). Irrelevant actions copied with a transparent box: chimpanzees **6%**, children **80%** (medians).`,
    },
    {
      kind: 'text',
      md: `**Bennett's fourth breakthrough.** Bennett calls this **mentalizing** and assigns it to early primates, a group that
arose roughly 74 to 63 million years ago (some molecular clocks say earlier). He builds on a fact of comparative
anatomy: the front of the primate brain has **granular prefrontal cortex**, areas with a distinct layer of small
"granule" neurons, which Steven Wise argues exist only in primates; rodents have only the older, agranular frontal
areas shared by all mammals.

Bennett's proposal is that the new frontal areas, with sensory regions that combine several senses, built a model of
the animal's *own* simulating brain: a model of its intentions and knowledge. Run on others, the same model gives theory
of mind; run forward on oneself, it lets an animal anticipate needs it does not yet feel, such as gathering food while
not hungry; and it supports learning by watching others. This is a hypothesis linking real anatomical differences to
real behaviours, not an established mechanism.`,
    },
    {
      kind: 'text',
      md: `**The social brain hypothesis.** Why would primates need to model minds? Robin Dunbar's answer is social life:
tracking allies and rivals in a group is computationally hard, so bigger groups need bigger brains. He measured the
**neocortex ratio** $C_R$ (neocortex volume divided by the rest of the brain) and the mean group size $N$ for 36 primate
genera, and fitted

$$\\log_{10} N = ${DUNBAR_A} + ${DUNBAR_B}\\,\\log_{10} C_R \\qquad (r^2 = 0.764).$$

For humans, $C_R = ${HUMAN_CR}$, about 50% above any other primate, which gives $N \\approx ${fmt(dunbarN(HUMAN_CR))}$ (his 95% limits:
100 to 231). Rounded, that is **Dunbar's number**, 150. Primates bond by grooming, and on his second fit
($G = -0.772 + 0.287N$, percent of the day) a group of 148 would need about ${fmt(groomingPct(dunbarN(HUMAN_CR)), 2)}% of the day grooming, more than
double any monkey or ape. Dunbar suggested that language evolved partly as a cheaper way to bond, talking to several
people at once.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Dunbar's number is **debated**. Lindenfors, Wartel and Lind (2021) re-ran the analysis with newer data and methods and
got average predictions ranging from 16 to 109, with 95% intervals running as low as 2 and as high as 520 depending on
the method, and concluded that "specifying any one number is futile". Dunbar replies that they used the wrong kind of regression, and that the right one gives 158. Other comparative
work suggests diet may explain the link between brain size and group size. Treat the social brain idea as plausible and the
number 150 as rough at best.`,
    },
    {
      kind: 'text',
      md: `**And machines?** Large language models (AI systems trained to predict the next word across vast amounts of text) answer many false-belief questions correctly. Whether that is theory of
mind is disputed: Ullman (2023) showed GPT-3.5 failing trivially altered versions of such tests, later models are more
robust, and some researchers describe their abilities as "often superficial and unstable". Bennett argues that
mentalizing matters for safe AI: a system that cannot infer what we *intend*, as opposed to what we literally said,
is the root of thought experiments like the "paperclip maximiser", an AI told to make paperclips that pursues
the literal goal at any cost. That is his argument about the future, not a finding.

| | Status |
|---|---|
| Children pass false-belief tests around age four | well established |
| Apes anticipate others' false beliefs in eye tracking | reported; interpretation debated |
| Humans over-imitate, chimpanzees emulate | well established |
| Granular prefrontal cortex only in primates | argued by Wise from comparative anatomy |
| It evolved to model one's own mind (Bennett) | hypothesis |
| Group size set by neocortex ratio; 150 for humans (Dunbar) | debated |`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Mentalizing is simulation turned on minds: predicting what someone else knows, wants or believes, including
beliefs that are false. It shows in false-belief tests, in anticipatory looking, and in humans' faithful copying of
actions. It is the ground for teaching, deception and, in the next topic, language.`,
    },
  ],
  worked: {
    problem: `Using Dunbar's fit $\\log_{10} N = ${DUNBAR_A} + ${DUNBAR_B}\\log_{10} C_R$: (a) what group size does it predict for a primate with
neocortex ratio $C_R = 2.5$? (b) How much larger is the prediction for humans ($C_R = ${HUMAN_CR}$)? (c) What does a 10% larger
neocortex ratio do to the predicted group size?`,
    steps: [
      `(a) $\\log_{10} 2.5 = ${fmt(Math.log10(2.5), 4)}$, so $\\log_{10} N = ${DUNBAR_A} + ${DUNBAR_B} \\times ${fmt(Math.log10(2.5), 4)} = ${fmt(DUNBAR_A + DUNBAR_B * Math.log10(2.5), 4)}$ and $N = ${fmt(dunbarN(2.5))}$.`,
      `(b) Humans: $N = ${fmt(dunbarN(HUMAN_CR))}$, a factor $${fmt(dunbarN(HUMAN_CR))}/${fmt(dunbarN(2.5))} \\approx ${fmt(dunbarN(HUMAN_CR) / dunbarN(2.5))}$.`,
      `(c) A power law: $N \\propto C_R^{${DUNBAR_B}}$, so $1.1^{${DUNBAR_B}} \\approx ${fmt(1.1 ** DUNBAR_B)}$, about ${fmt((1.1 ** DUNBAR_B - 1) * 100, 2)}% larger.`,
    ],
    answer: `About ${fmt(dunbarN(2.5), 2)} for $C_R = 2.5$ and about ${fmt(dunbarN(HUMAN_CR))} for humans. The exponent of 3.4 makes group size very sensitive to
the ratio, which is also why small changes in data or fitting method move the human prediction so much.`,
  },
  problems: [
    {
      id: 'dunbar-predict',
      make(rng) {
        const cr = rng.pick([1.5, 2, 2.3, 2.8, 3.2, 4.1])
        const n = dunbarN(cr)
        return {
          kind: 'numeric',
          prompt: `Dunbar's fit across primates is $\\log_{10} N = ${DUNBAR_A} + ${DUNBAR_B}\\log_{10} C_R$. What mean group size $N$ does it predict
for neocortex ratio $C_R = ${cr}$?`,
          answer: n,
          unit: 'individuals',
          solution: `$\\log_{10} ${cr} = ${fmt(Math.log10(cr), 4)}$; $\\log_{10} N = ${DUNBAR_A} + ${DUNBAR_B} \\times ${fmt(Math.log10(cr), 4)} = ${fmt(DUNBAR_A + DUNBAR_B * Math.log10(cr), 4)}$; $N \\approx$ ${num(n)}.`,
        }
      },
    },
    {
      id: 'dunbar-invert',
      make(rng) {
        const n = rng.pick([10, 20, 30, 50, 80])
        const cr = 10 ** ((Math.log10(n) - DUNBAR_A) / DUNBAR_B)
        return {
          kind: 'numeric',
          prompt: `Using $\\log_{10} N = ${DUNBAR_A} + ${DUNBAR_B}\\log_{10} C_R$, what neocortex ratio $C_R$ would predict a mean group size of ${n}?`,
          answer: cr,
          hint: `Isolate the logarithm of the ratio first. Undo a base-ten logarithm by raising ten to that power.`,
          solution: `$\\log_{10} C_R = (\\log_{10} ${n} - ${DUNBAR_A}) / ${DUNBAR_B} = (${fmt(Math.log10(n), 4)} - ${DUNBAR_A}) / ${DUNBAR_B} = ${fmt(Math.log10(cr), 4)}$, so $C_R \\approx$ ${num(cr)}.`,
        }
      },
    },
    {
      id: 'dunbar-sensitivity',
      make(rng) {
        const pct = rng.pick([5, 10, 20, 30])
        const factor = (1 + pct / 100) ** DUNBAR_B
        const change = (factor - 1) * 100
        return {
          kind: 'numeric',
          prompt: `In Dunbar's fit, $N \\propto C_R^{${DUNBAR_B}}$. By what percentage does predicted group size rise if the neocortex ratio is ${pct}% larger?`,
          answer: change,
          unit: '%',
          solution: `$${fmt(1 + pct / 100)}^{${DUNBAR_B}} \\approx ${fmt(factor)}$, a rise of ${num(change)}%. Steep power laws amplify any error in the inputs.`,
        }
      },
    },
    {
      id: 'grooming',
      make(rng) {
        const n = rng.pick([20, 40, 60, 100, 148])
        const g = groomingPct(n)
        return {
          kind: 'numeric',
          prompt: `Dunbar's grooming fit is $G = -0.772 + 0.287N$, with $G$ the percentage of the day spent grooming and $N$ the group size. What $G$
does it give for a group of ${n}?`,
          answer: g,
          unit: '%',
          solution: `$G = -0.772 + 0.287 \\times ${n} \\approx$ ${num(g)}%. ${n >= 100 ? 'Dunbar notes that a value near 42% is more than double anything observed in other primates, which is why he proposed that language took over part of the job.' : 'The fit rises by about 2.9 percentage points for every 10 extra group members.'}`,
        }
      },
    },
    {
      id: 'sally-rate',
      make(rng) {
        const g = rng.pick(SALLY_GROUPS)
        const pct = (100 * g.pass) / g.n
        return {
          kind: 'numeric',
          prompt: `In the 1985 Sally-Anne study, ${g.pass} of ${g.n} ${g.group} said Sally would look in her basket. What percentage passed?`,
          answer: pct,
          unit: '%',
          solution: `${g.pass}/${g.n} ≈ ${num(pct)}%.`,
        }
      },
    },
    {
      id: 'false-belief',
      make() {
        return {
          kind: 'choice',
          prompt: 'In the Sally-Anne test, why is "the basket" the answer that shows theory of mind?',
          options: [
            'Because the child must answer from Sally\'s belief, which is false, rather than from where the marble really is.',
            'Because the basket is where the marble really is at the end.',
            'Because the child must remember which puppet owns the basket.',
            'Because the basket is the first container mentioned in the story.',
          ],
          correct: 0,
          solution: `The marble is in Anne's box. Saying "the basket" requires representing Sally's out-of-date belief separately from reality, which
younger children usually cannot yet do.`,
        }
      },
    },
    {
      id: 'imitation',
      make() {
        return {
          kind: 'choice',
          prompt: 'Shown a transparent puzzle box, with useless actions included in the demonstration, what did chimpanzees and children do?',
          options: [
            'Chimpanzees mostly skipped the visibly useless actions; children kept copying them.',
            'Both species skipped the useless actions, since they could see they did nothing.',
            'Children skipped the useless actions; chimpanzees copied them all.',
            'Neither species could open the box after a demonstration.',
          ],
          correct: 0,
          solution: `Chimpanzees emulated (reached the goal efficiently) and children over-imitated (copied the method). Faithful copying of
methods is one foundation of cumulative human culture.`,
        }
      },
    },
    {
      id: 'status',
      make(rng) {
        const c = rng.pick(CLAIMS)
        const labels = ['A well-established finding', 'A hypothesis or interpretation', 'A debated claim, with published challenges to its statistics']
        const correct = c.kind === 'established' ? 0 : c.kind === 'interpretation' ? 1 : 2
        return {
          kind: 'choice',
          prompt: `How should this statement be classed? "${c.text}"`,
          options: labels,
          correct,
          solution: `${labels[correct]}. Behavioural results such as the false-belief test and the transparent-box study are replicated findings;
Bennett's account of why granular prefrontal cortex evolved is a hypothesis; Dunbar's number has been challenged on statistical
grounds and defended by Dunbar.`,
        }
      },
    },
    {
      id: 'sally-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the Sally-Anne test in order.',
          items: [
            'Sally puts her marble in her basket.',
            'Sally leaves the room.',
            'Anne moves the marble into her box.',
            'Sally comes back.',
            'The child is asked where Sally will look for her marble.',
          ],
          solution: 'The key step is that Sally is absent when the marble moves, so her belief becomes false.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Sally-Anne test',
      url: 'https://en.wikipedia.org/wiki/Sally-Anne_test',
      detail:
        'Setup; Baron-Cohen, Leslie & Frith (1985): 23/27 typically developing (85%), 12/14 Down syndrome (86%), 4/20 autistic (20%) passed; children under four generally answer Anne\'s box; criticisms (Tager-Flusberg 2007); LLMs: Ullman (2023) GPT-3.5 failed trivial alterations, later models more robust, abilities "often superficial and unstable" (Chen et al. 2025).',
    },
    {
      title: 'Krupenye, Kano, Hirata, Call & Tomasello (2016), "Great apes anticipate that other individuals will act according to false beliefs", Science 354:110 (PMC5398232)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5398232',
      detail: '41 chimpanzees, bonobos and orangutans; anticipatory looking to where the actor falsely believed the object was; may be implicit understanding; a simpler rule could explain it; apes fail active-choice tests.',
    },
    {
      title: 'Horner & Whiten (2005), "Causal knowledge and imitation/emulation switching in chimpanzees and children", Animal Cognition 8:164',
      url: 'https://www.emory.edu/LIVING_LINKS/publications/articles/Horner_Whiten_2005.pdf',
      detail: '12 chimpanzees aged 2-6; irrelevant actions median 59.05% opaque vs 6.25% clear; 16 children mean age 4 y 1 m (41-59 months), irrelevant actions 70.84% opaque vs 80% clear.',
    },
    {
      title: 'Tennie, Call & Tomasello (2009), "Ratcheting up the ratchet: on the evolution of cumulative culture", Phil. Trans. R. Soc. B 364:2405 (PMC2865079)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2865079',
      detail: 'Human learners focus on the actions performed; apes mainly on outcomes; process copying enables faithful transmission.',
    },
    {
      title: 'Wise (2008), "Forward frontal fields: phylogeny and fundamental function", Trends in Neurosciences 31:599 (PMC2587508)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2587508',
      detail: 'Granular prefrontal areas evolved in primates alone; rodents have only the agranular frontal areas shared with other mammals; opinion piece.',
    },
    {
      title: 'Wikipedia: Primate',
      url: 'https://en.wikipedia.org/wiki/Primate',
      detail: 'Primates arose 74-63 million years ago; some molecular clock studies put the origin around 85 Mya.',
    },
    {
      title: 'Dunbar (1993), "Coevolution of neocortical size, group size and language in humans", Behavioral and Brain Sciences 16:681 (preprint)',
      url: 'https://mnytud.arts.unideb.hu/tananyag/dunbar.htm',
      detail: 'log N = 0.093 + 3.389 log CR (r² = 0.764, 36 genera); human CR = 4.1; N = 147.8 (95% limits 100.2-231.1); grooming G = -0.772 + 0.287N giving about 42%; language as cheap social grooming.',
    },
    {
      title: 'Lindenfors, Wartel & Lind (2021), "\'Dunbar\'s number\' deconstructed", Biology Letters 17:20210158 (PMC8103230)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8103230',
      detail: 'Bayesian and GLS mean estimates 69-109 and 16-42; 95% intervals 4-520 and 2-336; "specifying any one number is futile".',
    },
    {
      title: 'Dunbar (2021), "Dunbar\'s number: why my theory that humans can only maintain 150 friendships has withstood 30 years of scrutiny", The Conversation',
      url: 'https://theconversation.com/dunbars-number-why-my-theory-that-humans-can-only-maintain-150-friendships-has-withstood-30-years-of-scrutiny-160676',
      detail: 'Argues least-squares regression underestimates the slope; reduced major axis regression predicts 158 on the same data.',
    },
    {
      title: 'Wikipedia: Dunbar\'s number',
      url: 'https://en.wikipedia.org/wiki/Dunbar%27s_number',
      detail: 'Prediction 148, 95% CI 100-230; replication gave wildly different numbers; diet may explain the link between group size and brain size.',
    },
    {
      title: 'Bennett (2021), "Five breakthroughs", Frontiers in Neuroanatomy 15:693346',
      url: 'https://frontiersin.org/articles/10.3389/fnana.2021.693346/full',
      detail: 'Mentalizing in early primates: granular prefrontal cortex and polysensory cortex as a generative model of one\'s own ACC-sensory network; theory of mind, anticipating future needs (Bischof-Köhler), learning by observation.',
    },
    {
      title: 'Bennett, "What brains of the past teach us about the AI of the future", Next Big Idea Club (2023)',
      url: 'https://nextbigideaclub.com/magazine/brains-past-teach-us-ai-future-bookbite/46510/',
      detail: 'Mentalizing in early primates; safe AI requires inferring the intent of requests (paperclip problem).',
    },
    {
      title: 'Bennett, A Brief History of Intelligence (Mariner Books, 2023)',
      detail: 'Breakthrough 4: mentalizing. General framing.',
    },
  ],
}
