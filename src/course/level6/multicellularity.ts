import { fmt, num } from '../answers'
import type { Topic } from '../types'

export const multicellularity: Topic = {
  id: 'l6-multicellularity',
  level: 6,
  unit: 'together',
  title: 'Why become multicellular?',
  summary:
    'Multicellularity evolved at least 25 times. Staying together brings size and division of labour, but every group is open to cheaters; passing through a single cell each generation is the main defence.',
  prereqs: ['l4-cell-fate', 'l6-quorum'],
  minutes: 24,
  why: `A body is a society of cells in which almost all members give up reproducing so that a few germ cells can. That is
an extraordinary arrangement, and it only holds because of how bodies are built: from one cell, every generation. The
game theory of cooperators and cheaters explains why, and it explains how bodies fail, since cancer is a cell lineage
that defects. It also sets up the later question of how a collective comes to pursue goals no single cell has.`,
  body: [
    {
      kind: 'text',
      md: `**Ways to be many.** A bacterium in a biofilm cooperates with its neighbours but stays an individual: each cell
reproduces on its own account. A **multicellular organism** is different. Its cells stay attached, specialise, and
reproduce as one unit, so that natural selection acts on the group as a whole.

There are two ways to make such a group:

- **Clonal**: daughter cells fail to separate after dividing, so the group is one family descended from a single cell.
  Animals, plants and the green alga *Volvox* grow this way.
- **Aggregative**: free-living cells that may be unrelated crawl together to form a group. The social amoeba
  *Dictyostelium* does this.

Multicellularity has evolved independently **at least 25 times** among eukaryotes (cells with a nucleus). Complex
multicellularity, with many cell types arranged in tissues, arose in only six groups: animals, fungi, brown algae, red
algae, green algae and land plants.`,
    },
    {
      kind: 'text',
      md: `**What the first step needs.** Grosberg and Strathmann (2007) point out that most of the parts were already present
in single-celled ancestors: proteins that make cells stick, signals passed between cells (as in quorum sensing), and
programmed cell death (a cell dismantling itself in an orderly way). Becoming multicellular was mostly a matter of using old parts in a new way.

The closest living relatives of animals show this. **Choanoflagellates** are single cells, each with one whip-like
flagellum ringed by a collar, that eat bacteria. One species, *Salpingoeca rosetta*, can grow into a rosette-shaped
colony of cells that stay joined after dividing. Alegado and colleagues (2012) found what triggers it: a fat-like
molecule (a sulfonolipid, named RIF-1) made by the bacteria it eats. It works at femtomolar concentrations
($10^{-15}$ M) and the cells respond over nine orders of magnitude of concentration.`,
    },
    { kind: 'media', id: 'chlamydomonas-cryo-et-foerster' },
    {
      kind: 'media',
      id: 'volvox-aureus-herron',
      caption:
        'A light micrograph (a photograph down a microscope) of one *Volvox* colony: a hollow ball whose surface is tiled with small green cells, with several dark daughter colonies growing inside it.',
    },
    {
      kind: 'text',
      md: `**Volvox: a body plan in a sphere.** The two images above are the single-celled and the multicellular form of the
same group of algae. The clip is a real 3D reconstruction, made with an electron microscope, of the inside of
*Chlamydomonas reinhardtii*, a single-celled green alga that swims with flagella; the photograph is a whole colony of its
cousin *Volvox*. *Volvox carteri* is a hollow ball of 2,000 to 6,000 small *Chlamydomonas*-like cells with flagella on the surface,
plus 12 to 16 large cells inside called **gonidia**. The two kinds are completely divided:

- The small **somatic** cells (body cells) swim and steer the ball but cannot divide, so they die with it.
- The **gonidia** do not swim; they divide to make the next generation of balls.

This is the split between **soma** and **germ line** that our own bodies have: our skin, gut and brain cells leave no
descendants, and only eggs and sperm carry genes forward. In *Volvox* a gene called *regA*, which encodes a
DNA-binding protein, keeps somatic cells from turning into reproductive ones. Herron and colleagues (2009) dated the
divergence of this lineage from its single-celled ancestors to at least 200 million years ago.`,
    },
    {
      kind: 'text',
      md: `**It can happen fast: snowflake yeast.** Ratcliff and colleagues (2012) took ordinary brewer's yeast, a
single-celled fungus, and each day let the culture stand for 45 minutes, keeping only what sank to the bottom. Clusters
sink faster than single cells, so this selects for sticking together. Within 60 days, all 15 replicate populations (in
two experiments) had evolved branching "snowflake" clusters.

The clusters form because mother and daughter cells stay attached after division, so each cluster is one clone. Later
strains evolved more programmed cell death (still at most about 2% of cells): dead cells act as weak links where a
cluster breaks into smaller pieces, so the group makes more offspring. A first, crude division of labour, in which some
cells die for the group, appeared in weeks.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Staying together brings **size** (escaping predators, sinking or swimming better) and **division of labour**
(some cells move, others reproduce). It also creates a conflict: a cell that takes the group's benefits without paying
its share does better than its neighbours. Every multicellular lineage needed a way to keep such cheaters down.`,
    },
    {
      kind: 'text',
      md: `**The cheater problem as a game.** Model a group of $N$ cells. Each **cooperator** pays a cost $c$ (energy spent on
something for the group) and produces a benefit $b$ that is shared equally among all $N$ cells. A **cheater** pays
nothing. With $k$ cooperators in the group,

$$\\text{cooperator payoff} = \\frac{bk}{N} - c, \\qquad \\text{cheater payoff} = \\frac{bk}{N}.$$

Inside any one group the cheater is always ahead by exactly $c$. Switching from cooperating to cheating changes a cell's
own payoff by $c - b/N$, which is positive whenever $b/N < c$: in a big group, a cell's own contribution barely helps
itself. Yet a group of all cooperators earns $b - c$ each, far more than a group of cheaters, which earns nothing. This is
a **public goods game**: selection *within* groups favours cheaters, selection *between* groups favours cooperators.`,
    },
    {
      kind: 'check',
      prompt: `A group can form when daughters stay together or when unrelated cells gather. If a cell gives up
reproduction to help its neighbours, in which group are copies of its genes more likely to benefit?`,
      explanation: `Among daughters that stayed together. Close relatives are more likely to carry the same inherited
variants. That gives a costly act a way to increase the number of copies of the variant behind it.`,
    },
    {
      kind: 'text',
      md: `**Relatedness tips the balance.** Hamilton (1964) showed that a costly act spreads if $rb > c$, where $r$ is the
**relatedness** between helper and helped: the probability that they share the gene in question by descent (0.5 for
siblings, 0.125 for cousins). Cells of one clone have $r$ close to 1, so cooperation pays whenever $b > c$.

That is the deep reason bodies start from **a single cell**. Grosberg and Strathmann call it a unicellular bottleneck. A
new organism grown from one cell is one clone, so a cheater can only arise by a new mutation during that organism's life,
and its descendants die with the body unless they reach the germ line. Separating the germ line early narrows that door
further.`,
    },
    {
      kind: 'media',
      id: 'dictyostelium-fruiting-bodies',
      caption:
        'A photograph down a microscope of what the next paragraph describes: *Dictyostelium* fruiting bodies, each a thin stalk of dead cells holding a ball of spores clear of the surface.',
    },
    {
      kind: 'text',
      md: `**Aggregation invites cheating.** *Dictyostelium discoideum* lives as single amoebae (crawling cells) that eat
bacteria in soil. When food runs out, $10^4$ to $10^5$ of them stream together into a slug. The front 20% of the slug
become a stalk and die; the rest climb it and become spores that are carried away to new food. Strassmann, Zhu and Queller
(2000) mixed genetically different wild clones and found that they readily formed mixed slugs, and in half of the
mixtures one clone clearly cheated, putting fewer of its cells into the stalk.

Cheating need not take over. Gore, Youk and van Oudenaarden (2009) studied yeast that secrete invertase, an enzyme that
splits sucrose outside the cell. About 99% of the sugar it frees diffuses away to neighbours, so making it is a public
good. Cheaters that do not make it invade a population of cooperators, but cooperators also invade a population of
cheaters, and the two settle into coexistence because whichever strategy is rare does better. Game theorists call this the
**snowdrift game**.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Cheater" describes payoffs, not intentions. A cheater is any genotype that gains from a shared good without paying
its share, often through a simple loss-of-function mutation. In an animal body the same logic applies to a cell lineage
that escapes the controls on division: that is one way to see cancer (later in this level).`,
    },
  ],
  worked: {
    problem: `In a population of a clonal alga, 2% of cells carry a cheater mutation. A new colony is started either from a
single cell or from a clump of 20 cells drawn at random. What fraction of new colonies is completely free of cheaters in
each case?`,
    steps: [
      'Each cell drawn is a cooperator with probability $1 - p = 0.98$, independently.',
      'Single-cell start: the colony is cheater-free with probability $0.98$, and the other 2% are entirely cheaters, so selection between colonies sees them clearly.',
      'Clump of 20: all 20 must be cooperators, probability $0.98^{20} = e^{20 \\ln 0.98} \\approx 0.668$.',
      'So with clumps, about a third of colonies contain cheaters mixed with cooperators, where cheaters win inside the colony while hiding behind the cooperators\' public good.',
    ],
    answer: `98% versus about 67%. The single-cell bottleneck sorts cheaters into colonies of their own, where they cannot
exploit anyone, so selection between colonies removes them.`,
  },
  problems: [
    {
      id: 'public-goods',
      make(rng) {
        const N = rng.pick([4, 5, 8, 10, 20])
        const k = rng.int(1, N - 1)
        const b = rng.pick([2, 3, 4, 5])
        const c = rng.pick([0.5, 1])
        const coop = (b * k) / N - c
        const cheat = (b * k) / N
        const askCheat = coop === 0 ? true : rng.pick([true, false])
        const answer = askCheat ? cheat : coop
        return {
          kind: 'numeric',
          prompt: `In a public goods game, each cooperator pays $c = ${c}$ and makes a benefit $b = ${b}$ shared equally among all $N = ${N}$
cells of the group. The group has ${k} cooperator${k === 1 ? '' : 's'} and ${N - k} cheater${N - k === 1 ? '' : 's'}. What is the payoff of one ${askCheat ? 'cheater' : 'cooperator'}?`,
          answer,
          tolerance: 0.02,
          hint: `First split the total benefit among everyone. Then ask whether the particular cell you are following paid a cost.`,
          solution: `Shared benefit per cell: $bk/N = ${b} \\times ${k}/${N} = ${fmt(cheat)}$. ${askCheat ? 'A cheater pays nothing, so its payoff is' : `A cooperator also pays $c = ${c}$, so its payoff is ${fmt(cheat)} − ${c} =`} ${num(answer)}.`,
        }
      },
    },
    {
      id: 'hamilton',
      make(rng) {
        const b = rng.pick([2, 3, 4, 5, 8, 10])
        const c = rng.pick([0.5, 1, 1.5])
        const r = c / b
        return {
          kind: 'numeric',
          prompt: `A cell can help a neighbour at a cost $c = ${c}$ to its own reproduction, giving the neighbour a benefit $b = ${b}$. By
Hamilton's rule, what is the smallest relatedness $r$ for which helping spreads?`,
          answer: r,
          solution: `Helping spreads when $rb > c$, so $r > c/b = ${c}/${b} =$ ${num(r)}. Clonal cells ($r \\approx 1$) clear this easily; for
comparison, siblings have $r = 0.5$.`,
        }
      },
    },
    {
      id: 'bottleneck',
      make(rng) {
        const p = rng.pick([0.01, 0.02, 0.05, 0.1])
        const n = rng.pick([5, 10, 20, 50])
        const pure = (1 - p) ** n
        return {
          kind: 'numeric',
          prompt: `A fraction ${p} of cells in a population are cheaters. New groups are founded by ${n} cells drawn at random. What fraction
of new groups contain no cheaters at all? (A single-cell founder would give ${num(1 - p)}.)`,
          answer: pure,
          solution: `All ${n} founders must be cooperators: $(1 - ${p})^{${n}} = ${fmt(1 - p)}^{${n}} \\approx$ ${num(pure)}.`,
        }
      },
    },
    {
      id: 'dicty-chimera',
      make(rng) {
        const stalk = 0.2
        const cheaterShare = rng.pick([0.25, 0.3, 0.35, 0.4])
        // 50:50 chimera; the stalk is 20% of all cells. The cheater supplies cheaterShare of the stalk cells.
        const cheaterStalk = stalk * cheaterShare
        const victimStalk = stalk - cheaterStalk
        const cheaterSpores = 0.5 - cheaterStalk
        const victimSpores = 0.5 - victimStalk
        const ratio = cheaterSpores / victimSpores
        return {
          kind: 'numeric',
          prompt: `Two *Dictyostelium* clones, A and B, aggregate in a 50:50 mix. As usual, 20% of all the cells in the slug become stalk and die;
the rest become spores. Clone A cheats and supplies only ${cheaterShare * 100}% of the stalk cells. How many spores does A make for each spore of B?`,
          answer: ratio,
          solution: `Stalk = 0.20 of all cells: A gives $0.20 \\times ${cheaterShare} = ${fmt(cheaterStalk)}$, B gives ${fmt(victimStalk)}. Spores: A $0.5 - ${fmt(cheaterStalk)} = ${fmt(cheaterSpores)}$,
B $0.5 - ${fmt(victimStalk)} = ${fmt(victimSpores)}$. Ratio ${num(ratio)}. A fair share (50% of the stalk) would give 1.`,
        }
      },
    },
    {
      id: 'cheater-spread',
      make(rng) {
        const s = rng.pick([0.05, 0.1, 0.2])
        const g = rng.pick([10, 20, 30, 40])
        const growth = (1 + s) ** g
        return {
          kind: 'numeric',
          prompt: `Inside a growing body, a mutant cell lineage stops paying a cost and so divides slightly faster: per generation its numbers grow
by a factor $(1 + s)$ relative to its neighbours, with $s = ${s}$. By what factor has its share of the body grown after ${g} generations
(while it is still rare)?`,
          answer: growth,
          solution: `$(1 + ${s})^{${g}} \\approx$ ${num(growth)}. A small advantage compounds, which is why a body needs controls on
cell division and why starting each generation from one cell, so the lineage cannot be inherited, matters.`,
        }
      },
    },
    {
      id: 'why-bottleneck',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does developing from a single cell help a multicellular organism keep cheating cells under control?',
          options: [
            'Every organism starts as one clone, so cheaters can only arise anew in each body and die with it unless they reach the germ line.',
            'A single cell cannot mutate, so the body never contains a mutant cell.',
            'Single-celled starts make bodies smaller, and small bodies have no public goods to exploit.',
            'Cells from one founder cannot divide at different rates, so none can outgrow the others.',
          ],
          correct: 0,
          solution: `Mutations still happen in every body, but the bottleneck resets relatedness to $r \\approx 1$ each generation and keeps
cheater lineages from being passed on, so selection between organisms can remove them.`,
        }
      },
    },
    {
      id: 'dicty-cycle',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the social life of *Dictyostelium discoideum* in order.',
          items: [
            'Single amoebae crawl through soil eating bacteria and dividing.',
            'Food runs out and the cells starve.',
            'Tens of thousands of amoebae stream together into a slug.',
            'The front fifth of the slug becomes a stalk and dies.',
            'The remaining cells become spores held up on the stalk and are dispersed.',
          ],
          solution: 'Because the group forms by aggregation, cells from different clones can end up in one slug, which opens the door to cheating on the stalk.',
        }
      },
    },
    {
      id: 'snowdrift',
      make() {
        return {
          kind: 'choice',
          prompt: 'In Gore and colleagues\' yeast experiments, invertase-making cooperators and non-making cheaters coexisted at a stable mix. What explains the coexistence?',
          options: [
            'Whichever strategy is rare does better: cheaters gain when cooperators are common, cooperators gain when sugar is scarce because cheaters are common.',
            'Cheaters always win but grow so slowly that the experiment ended before they took over.',
            'Cooperators keep all the sugar they free, so cheaters get nothing and survive only by mutation.',
            'The two strains do not interact because invertase cannot leave the cell.',
          ],
          correct: 0,
          solution: `About 99% of the sugar invertase frees diffuses away, so it is a public good. But each cooperator keeps a little of its own
product, which makes cooperating worthwhile when few others do it: the snowdrift game, in which rare strategies outperform common ones.`,
        }
      },
    },
    {
      id: 'germ-soma',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain why separating a germ line from the soma, as in *Volvox* and in animals, reduces conflict between cells.',
          modelAnswer: `Only germ cells pass genes to the next generation, so a mutant somatic cell that grows at the others' expense gains nothing in the
long run: its lineage ends when the body dies. Cheaters can only be inherited if they arise in, or get into, the germ line, which is a
small, set-aside group of cells. Together with starting each generation from a single cell, this keeps the cells of a body nearly
identical and their interests aligned with the whole.`,
          rubric: [
            'States that only germ cells transmit genes to offspring',
            'Explains that somatic cheaters die with the body',
            'Connects this to aligning cells\' interests with the organism (with or without the single-cell bottleneck)',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Multicellular organism',
      url: 'https://en.wikipedia.org/wiki/Multicellular_organism',
      detail: 'Multicellularity evolved independently at least 25 times in eukaryotes; complex multicellularity in six groups (animals, fungi, brown algae, red algae, green algae, land plants); Volvox species 500 to 50,000 cells.',
    },
    {
      title: 'Grosberg & Strathmann (2007), "The evolution of multicellularity: a minor major transition?", Annu. Rev. Ecol. Evol. Syst. 38:621',
      url: 'https://www.annualreviews.org/doi/10.1146/annurev.ecolsys.36.102403.114735',
      detail: 'Adhesion, signalling and programmed cell death predate multicellularity; development from a single cell (unicellular bottleneck) limits conflict among cell lineages; aggregation and chimeras give defectors more chances.',
    },
    {
      title: 'Alegado et al. (2012), "A bacterial sulfonolipid triggers multicellular development in the closest living relatives of animals", eLife 1:e00013 (PMID 23066504)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/23066504/',
      detail: 'Salpingoeca rosetta rosettes induced by RIF-1 from Algoriphagus; femtomolar (10⁻¹⁵ M) potency; response over nine orders of magnitude.',
    },
    {
      title: 'Wikipedia: Volvox carteri',
      url: 'https://en.wikipedia.org/wiki/Volvox_carteri',
      detail: '2000-6000 Chlamydomonas-type somatic cells and 12-16 large gonidia; somatic cells cannot divide; regA encodes a DNA-binding protein.',
    },
    {
      title: 'Herron, Hackett, Aylward & Michod (2009), "Triassic origin and early radiation of multicellular volvocine algae", PNAS 106:3254 (PMID 19223580)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19223580/',
      detail: 'Volvox diverged from unicellular ancestors at least 200 million years ago.',
    },
    {
      title: 'Ratcliff, Denison, Borrello & Travisano (2012), "Experimental evolution of multicellularity", PNAS 109:1595 (PMC3277146)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3277146/',
      detail: '45 min settling before transfer; snowflake yeast in all 15 replicate populations within 60 days; clusters by incomplete separation of mother and daughter, uniclonal; apoptosis never beyond 2%; apoptosis increases propagule production.',
    },
    {
      title: 'Wikipedia: Kin selection',
      url: 'https://en.wikipedia.org/wiki/Kin_selection',
      detail: 'Hamilton 1964; Hamilton\'s rule rB > C; siblings 50% and cousins 12.5% identical by descent.',
    },
    {
      title: 'Strassmann, Zhu & Queller (2000), "Altruism and social cheating in the social amoeba Dictyostelium discoideum", Nature 408:965 (PMID 11140681)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11140681/',
      detail: '10⁴-10⁵ starving cells aggregate into a slug; the anterior 20% becomes non-viable stalk; wild clones mix readily; half of chimeric mixtures show a clear cheater and victim.',
    },
    {
      title: 'Gore, Youk & van Oudenaarden (2009), "Snowdrift game dynamics and facultative cheating in yeast", Nature 459:253 (PMID 19349960)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19349960/',
      detail: 'About 99% of monosaccharides from invertase diffuse away; cheaters invade cooperators and vice versa; stable coexistence, rare strategies outperform common ones.',
    },
  ],
}
