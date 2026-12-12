import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Shen-Orr et al. 2002, E. coli network: coherent and incoherent FFL counts, real vs randomised (mean ± SD). */
const FFL_DATA = [
  { kind: 'coherent', real: 34, mean: 4.4, sd: 3 },
  { kind: 'incoherent', real: 6, mean: 2.5, sd: 2 },
]

const SIGN_WORD = { 1: 'activates', [-1]: 'represses' } as Record<number, string>

export const motifs: Topic = {
  id: 'l4-motifs',
  level: 4,
  unit: 'circuits',
  title: 'Network motifs: the feed-forward loop',
  summary:
    'Some small wiring patterns occur far more often in real gene networks than chance predicts. The feed-forward loop is the best studied: one version ignores brief signals, another speeds up and pulses.',
  prereqs: ['l4-autoregulation', 'l4-input-functions'],
  minutes: 22,
  why: `A gene network with hundreds of factors looks like a hairball. Uri Alon's insight was to ask which small patterns
recur more than chance would produce, on the bet that evolution keeps rediscovering circuits that do a useful job. The
feed-forward loop is the clearest case: two wiring patterns, each with a function you can derive in a few lines and then
see in a real bacterial sugar system. Synthetic biology (Level 8) uses the same patterns as parts.`,
  body: [
    {
      kind: 'text',
      md: `**What is a motif?** Draw the transcription network: each gene is a node, and an arrow from $X$ to $Y$ means the
factor $X$ regulates gene $Y$. A **network motif** is a small pattern of arrows that appears significantly more often in the
real network than in **randomised networks**: copies of the real one with the arrows reshuffled so that every node keeps the
same number of incoming and outgoing arrows. The comparison asks whether a pattern is there because of how the network
was built, or merely because some genes have many connections.

Shen-Orr, Milo, Mangan and Alon (2002) did this for *E. coli*: 424 operons (an **operon** is a group of neighbouring genes read into one message and so
regulated together), 116 transcription factors, 577 interactions.
Besides autoregulation (previous topic), three motifs stood out: the **feed-forward loop**, the **single-input module** (one
factor controlling a group of genes, often a pathway) and **dense overlapping regulons** (layers of factors jointly
controlling many genes).`,
    },
    {
      kind: 'text',
      md: `**The feed-forward loop (FFL).** Three genes: $X$ regulates $Y$, and both $X$ and $Y$ regulate $Z$. So $X$ reaches
$Z$ by two paths, one direct and one through $Y$. Each arrow can be activation or repression, giving 8 types:

- **Coherent**: the direct path has the same overall sign as the indirect one (for example, all three arrows are activations).
- **Incoherent**: the two paths have opposite signs (for example, $X$ activates $Z$ but also activates $Y$, which represses $Z$).

The *E. coli* network had 34 coherent FFLs against $4.4 \\pm 3$ in randomised networks, and 6 incoherent ones against
$2.5 \\pm 2$. Of the 8 types, two dominate in both *E. coli* and yeast: the all-activating **coherent type 1 (C1-FFL)**
and the **incoherent type 1 (I1-FFL)**.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Coherent FFLs in *E. coli*: **34 found, $4.4 \\pm 3$ expected** by chance, about 10 standard deviations above
the random mean. The incoherent count, 6 against $2.5 \\pm 2$, is less than 2 standard deviations above.`,
    },
    {
      kind: 'text',
      md: `**C1-FFL with an AND gate: a persistence detector.** Let $Z$ need both $X^*$ and $Y^*$ (AND), with $Y$ made only
when $X$ is active. A signal switches $X$ on at $t = 0$. Then:

- $Y$ rises as in simple regulation, $Y(t) = Y_{st}(1 - e^{-\\alpha_y t})$.
- $Z$ cannot start until $Y$ crosses its threshold $K_{yz}$ for acting on $Z$. In the logic approximation that takes

$$T_{on} = \\frac{1}{\\alpha_y}\\ln\\frac{1}{1 - K_{yz}/Y_{st}}.$$

- When the signal goes away, $X^*$ vanishes at once and the AND gate shuts $Z$ off immediately.

So the circuit delays switching on but not switching off: a **sign-sensitive delay**. A brief pulse of signal, shorter
than $T_{on}$, never makes any $Z$. The loop responds only to signals that **persist**, filtering out short fluctuations.
With an OR gate instead, the same algebra moves the delay to switching *off*.`,
    },
    {
      kind: 'text',
      md: `**A real one: arabinose.** *E. coli* can eat the sugar arabinose. Its arabinose genes (*araBAD*, here $Z$) are controlled
by CRP ($X$; the same protein as CAP, the activator that switches on when glucose runs out, met in the input-functions topic)
and AraC ($Y$, activated by arabinose), and CRP also activates *araC*.
Mangan, Zaslaver and Alon (2003) measured its response to steps of input and found the sign-sensitive behaviour
predicted: a delay for steps in one direction, a prompt response in the other. A plausible reading: making the arabinose machinery is worthwhile only if glucose stays absent, not if
it disappears for a moment.`,
    },
    {
      kind: 'text',
      md: `**I1-FFL: a pulse generator and accelerator.** Now $X$ activates $Z$ directly but also activates $Y$, which
represses $Z$: $Z$ is "$X$ AND NOT $Y$". After the signal arrives, $Z$ is made at full rate $\\beta_z$ until $Y$ builds up
past its threshold; from then on $Z$ is made at a lower rate $\\beta_z' = \\beta_z/F$, where $F$ is the **repression
factor**. $Z$ shoots up, then settles to a lower level, or makes a pulse if $\\beta_z' = 0$.

The final level is $\\beta_z'/\\alpha_z$, but the early rise is aimed at the much higher $\\beta_z/\\alpha_z$. As with
negative autoregulation, that makes the approach fast. If $Y$'s repression arrives after $Z$ has passed half-way,

$$T_{1/2} = \\frac{1}{\\alpha_z}\\ln\\frac{2F}{2F - 1},$$

compared with $\\ln 2/\\alpha_z$ for simple regulation: about 2.4 times faster for $F = 2$ and 6.6 times for $F = 5$.`,
    },
    {
      kind: 'text',
      md: `**A real one: galactose.** In *E. coli*'s galactose system CRP ($X$) activates both the repressor GalS ($Y$) and the
*galETK* genes ($Z$), and GalS represses *galETK*. Mangan and colleagues (2006) measured the *gal* promoter reaching half its
final activity in about a third of a cell generation, with an overshoot, against about one generation for genes without
this wiring. Deleting the GalS site from the *galE* promoter, or saturating GalS with an inducer, abolished the speed-up.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Same three nodes, different signs, different jobs. **C1-FFL (AND):** delays switching on and ignores brief inputs.
**I1-FFL:** speeds switching on and can make a pulse. Over-representation in real networks is the clue; the dynamics,
derived from simple rate equations and checked experimentally, are the function.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Over-representation is a statistical result and depends on the random model it is compared with. A motif being
common does not prove each instance does the textbook job: parameters (thresholds, logic, degradation rates) decide whether a
given FFL actually filters or pulses, which is why the arabinose and galactose experiments matter.`,
    },
  ],
  worked: {
    problem: `In a C1-FFL with AND logic, $Y$ is a stable protein in *E. coli* dividing every 30 minutes. $Y$'s threshold for
activating $Z$ is half of $Y$'s steady level. How long after the signal appears does $Z$ start being made? Would a 15-minute
pulse of signal produce any $Z$?`,
    steps: [
      'Stable $Y$: $\\alpha_y = \\ln 2/30 = 0.0231$ per min.',
      '$K_{yz}/Y_{st} = 0.5$, so $T_{on} = \\ln(1/(1 - 0.5))/\\alpha_y = 0.693/0.0231 = 30$ min.',
      'A 15-minute pulse lets $Y$ reach only $1 - e^{-0.0231 \\times 15} = 0.29$ of its steady level, below the threshold of 0.5.',
    ],
    answer: `$Z$ starts after 30 minutes (one cell cycle here, because the threshold is exactly half). A 15-minute pulse
produces no $Z$: the loop has filtered it out. Lowering $K_{yz}$ shortens the delay; raising it lengthens it.`,
  },
  problems: [
    {
      id: 'z-score',
      make(rng) {
        const d = rng.pick(FFL_DATA)
        const z = (d.real - d.mean) / d.sd
        return {
          kind: 'numeric',
          prompt: `Shen-Orr et al. found ${d.real} ${d.kind} feed-forward loops in the *E. coli* network, against ${d.mean} ± ${d.sd} (mean ± standard
deviation) in randomised networks. How many standard deviations above the random mean is the real count (the Z-score)?`,
          answer: z,
          solution: `$Z = (${d.real} - ${d.mean})/${d.sd} \\approx$ ${num(z)}.${d.kind === 'coherent' ? ' Far outside chance.' : ' Suggestive but not decisive on its own.'}`,
        }
      },
    },
    {
      id: 'random-expectation',
      make(rng) {
        const N = rng.pick([100, 200, 424, 1000])
        const E = rng.pick([300, 577, 1000, 2000])
        const p = E / (N * (N - 1))
        const expected = N * (N - 1) * (N - 2) * p ** 3
        return {
          kind: 'numeric',
          prompt: `A network has ${N} nodes and ${E} directed edges. In a simple random model each of the $N(N-1)$ possible directed edges is
present independently with probability $p = E/[N(N-1)]$. A feed-forward loop needs three distinct nodes $X, Y, Z$ with edges
$X \\to Y$, $Y \\to Z$ and $X \\to Z$. What is the expected number of FFLs, $N(N-1)(N-2)\\,p^3$?`,
          answer: expected,
          solution: `$p = ${E}/(${N} \\times ${N - 1}) = ${fmt(p)}$. $N(N-1)(N-2) = ${fmt(N * (N - 1) * (N - 2))}$. Expected $= ${fmt(N * (N - 1) * (N - 2))} \\times (${fmt(p)})^3 \\approx$ ${num(expected)}.
(Shen-Orr et al. used a stricter random model that keeps every node's in- and out-degree, which gives somewhat more.)`,
          hint: 'Each ordered triple of distinct nodes is one candidate, and needs three independent edges.',
        }
      },
    },
    {
      id: 'c1-delay',
      make(rng) {
        const tcc = rng.pick([20, 30, 60])
        const q = rng.pick([0.1, 0.25, 0.5, 0.75, 0.9])
        const alpha = Math.LN2 / tcc
        const t = Math.log(1 / (1 - q)) / alpha
        return {
          kind: 'numeric',
          prompt: `In a C1-FFL with AND logic, $Y$ is a stable protein in cells dividing every ${tcc} minutes, and its threshold $K_{yz}$ for
activating $Z$ is ${q} of $Y$'s steady level. In the logic approximation, how many minutes after the signal appears does $Z$
production begin?`,
          answer: t,
          unit: 'min',
          solution: `$\\alpha_y = \\ln 2/${tcc} = ${fmt(alpha)}$ per min. $T_{on} = \\ln(1/(1 - ${q}))/\\alpha_y = ${fmt(Math.log(1 / (1 - q)))}/${fmt(alpha)} \\approx$ ${num(t)} min.`,
        }
      },
    },
    {
      id: 'i1-speedup',
      make(rng) {
        const F = rng.pick([1.5, 2, 3, 5, 10, 20])
        const speed = Math.LN2 / Math.log((2 * F) / (2 * F - 1))
        return {
          kind: 'numeric',
          prompt: `In an I1-FFL, $Y$ cuts $Z$'s production rate by a factor $F = ${F}$ once it passes its threshold. Assume $Y$ acts only after $Z$
is past half its final level, so $T_{1/2} = \\ln[2F/(2F-1)]/\\alpha_z$. How many times faster is this than simple regulation of $Z$
to the same final level, with the same $\\alpha_z$?`,
          answer: speed,
          unit: '×',
          solution: `$\\ln[2F/(2F-1)] = \\ln(${fmt(2 * F)}/${fmt(2 * F - 1)}) = ${fmt(Math.log((2 * F) / (2 * F - 1)))}$. Ratio: $0.693/${fmt(Math.log((2 * F) / (2 * F - 1)))} \\approx$ ${num(speed)}.`,
        }
      },
    },
    {
      id: 'pulse-reaches',
      make(rng) {
        const tcc = rng.pick([30, 60])
        const pulse = rng.pick([5, 10, 20, 40])
        const q = rng.pick([0.3, 0.5, 0.7])
        const alpha = Math.LN2 / tcc
        const reached = 1 - Math.exp(-alpha * pulse)
        const passes = reached > q
        return {
          kind: 'choice',
          prompt: `A C1-FFL with AND logic: $Y$ is stable in cells dividing every ${tcc} min, and its threshold for $Z$ is ${q} of $Y$'s steady level.
A pulse of signal lasts ${pulse} min. Does $Z$ get made during the pulse?`,
          options: [
            `No: $Y$ reaches only ${fmt(reached, 2)} of its steady level, below the threshold of ${q}.`,
            `Yes: $Y$ reaches ${fmt(reached, 2)} of its steady level, above the threshold of ${q}.`,
            'Yes: $X$ alone is enough to make $Z$ as soon as the signal arrives.',
            'No: a C1-FFL never makes $Z$ until a full cell cycle has passed, whatever the threshold.',
          ],
          correct: passes ? 1 : 0,
          solution: `$Y$ after ${pulse} min: $1 - e^{-(\\ln 2/${tcc}) \\times ${pulse}} = ${fmt(reached, 2)}$ of steady level. ${passes ? `That exceeds ${q}, so $Z$ switches on for the rest of the pulse.` : `That is below ${q}, so the AND gate never opens and the pulse is filtered out.`}`,
        }
      },
    },
    {
      id: 'classify',
      make(rng) {
        const xy = rng.pick([1, -1])
        const yz = rng.pick([1, -1])
        const xz = rng.pick([1, -1])
        const coherent = xz === xy * yz
        return {
          kind: 'choice',
          prompt: `In a three-gene loop, $X$ ${SIGN_WORD[xy]} $Y$, $Y$ ${SIGN_WORD[yz]} $Z$, and $X$ ${SIGN_WORD[xz]} $Z$ directly. What kind of feed-forward loop is this?`,
          options: [
            'Coherent: the indirect path through $Y$ has the same overall sign as the direct path.',
            'Incoherent: the indirect path through $Y$ has the opposite overall sign to the direct path.',
            'Not a feed-forward loop, because it contains a repression.',
            'A negative autoregulation loop, because one arrow is a repression.',
          ],
          correct: coherent ? 0 : 1,
          solution: `The indirect path's sign is the product of its two signs: ${xy > 0 ? '+' : '−'} × ${yz > 0 ? '+' : '−'} = ${xy * yz > 0 ? '+' : '−'}. The direct
path is ${xz > 0 ? '+' : '−'}. ${coherent ? 'They match: coherent.' : 'They differ: incoherent.'} Any sign pattern on these three arrows is an FFL.`,
        }
      },
    },
    {
      id: 'i1-sequence',
      make() {
        return {
          kind: 'order',
          prompt: 'An I1-FFL ($X$ activates $Y$ and $Z$; $Y$ represses $Z$) receives a step of signal. Put the events in order.',
          items: [
            'The signal activates $X$.',
            '$Z$ is made at its full rate, while $Y$ starts to accumulate.',
            '$Y$ crosses its threshold for repressing $Z$.',
            '$Z$ production drops, and $Z$ relaxes to a lower steady level (or back to zero, giving a pulse).',
          ],
          solution: 'The direct path acts at once; the indirect, repressing path acts only after $Y$ has built up. The gap between them is what makes the fast rise or pulse.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Shen-Orr, Milo, Mangan & Alon (2002), "Network motifs in the transcriptional regulation network of Escherichia coli", Nat. Genet. 31:64',
      url: 'https://jeti.uni-freiburg.de/studenten_seminar/term_paper_SS_22/ng881.pdf',
      detail: '577 interactions, 424 operons, 116 TFs; motifs: FFL, single-input module, dense overlapping regulons; coherent FFL 34 vs 4.4 ± 3 random, incoherent 6 vs 2.5 ± 2; arabinose system as an FFL with CRP and AraC.',
    },
    {
      title: 'Mangan & Alon (2003), "Structure and function of the feed-forward loop network motif", PNAS 100:11980 (PMC218699)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC218699',
      detail: 'Eight FFL types, four coherent and four incoherent; coherent type 1 and incoherent type 1 the most common in E. coli and yeast; C1-FFL sign-sensitive delay, I1-FFL acceleration and pulses.',
    },
    {
      title: 'Mangan, Zaslaver & Alon (2003), "The coherent feedforward loop serves as a sign-sensitive delay element in transcription networks", J. Mol. Biol. 334:197 (abstract)',
      url: 'https://cris.huji.ac.il/en/publications/the-coherent-feedforward-loop-serves-as-a-sign-sensitive-delay-el/',
      detail: 'The arabinose system displays sign-sensitive delay kinetics: delay for steps in one direction, rapid response in the other.',
    },
    {
      title: 'Mangan, Itzkovitz, Zaslaver & Alon (2006), "The incoherent feed-forward loop accelerates the response-time of the gal system of Escherichia coli", J. Mol. Biol. 356:1073',
      url: 'https://www.weizmann.ac.il/mcb/UriAlon/sites/mcb.UriAlon/files/manganincoherent_0.pdf',
      detail: 'CRP activates galS and galETK; GalS represses galE; galE response time ≈ 0.34 cell generations with overshoot vs ≈ 1 generation without the FFL; acceleration lost with saturating D-fucose or deletion of the GalS site.',
    },
    { title: 'Alon, An Introduction to Systems Biology, 2nd ed.', detail: 'Ch. 4, The feed-forward loop network motif (response-time formulas in the logic approximation)' },
  ],
}
