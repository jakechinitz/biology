import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Synthetic biology: engineering circuits.
 *
 * Local constants with sources (full citations in `sources`):
 * - Gardner, Cantor & Collins 2000: toggle switch from two mutually repressible promoters, flipped by transient
 *   chemical or thermal induction, "a synthetic, addressable cellular memory unit", with theory for bistability.
 * - Elowitz & Leibler 2000: repressilator from three repressors not part of any natural clock; periods of hours,
 *   slower than the cell-division cycle; noisy.
 * - Paddon et al. 2013: yeast fermentation titres of 25 g/L artemisinic acid against 1.6 g/L previously;
 *   chemical conversion to artemisinin with a chemical source of singlet oxygen; >200 million malaria cases and
 *   at least 655,000 deaths in 2010.
 * - Hutchison et al. 2016: JCVI-syn3.0, 531 kbp and 473 genes, from the 1,079 kbp JCVI-syn1.0; 149 genes of unknown
 *   function. JCVI-syn3A: 493 genes on 543 kbp.
 * - BioBricks: Tom Knight, MIT, 2003; Registry of over 20,000 parts; 8 bp scar on assembly.
 */
const SYN3_GENES = 473
const SYN3_BP = 531560
const SYN1_BP = 1079000
const ARTEMISINIC_ACID_G_PER_L = 25

export const syntheticBiology: Topic = {
  id: 'l8-synthetic-biology',
  level: 8,
  unit: 'writing',
  title: 'Synthetic biology: engineering circuits',
  summary:
    'Two papers in 2000 built a memory switch and a clock out of ordinary repressors; since then yeast has been rewired to make an antimalarial at 25 g/L and a bacterium reduced to 473 genes, 149 of which nobody understands.',
  prereqs: ['l4-motifs', 'l8-crispr'],
  minutes: 20,
  why: `A graph of a whole population can hide a rhythm in every cell. How would you recognise a biological clock
in the data? Revisit the switches and oscillations from Level 4, this time as claims about real cells.`,
  body: [
    {
      kind: 'text',
      md: `Three things that exist because of this field.

A steel tank of engineered yeast makes a precursor of **artemisinin**, the front-line antimalarial, at 25 grams per
litre of broth, so the supply no longer depends entirely on a harvest of *Artemisia annua*.

A bacterium divides on a plate whose genome was designed in a computer, synthesised chemically, and put into a
recipient cell of a related species in place of that cell's own genome: **473 genes**, the smallest genome of any
autonomously replicating cell known.

A circular piece of DNA in *E. coli* holds a two-gene circuit that remembers which of two chemicals it last saw, long
after the chemical is gone.

The claim of synthetic biology is that biology can be engineered: parts, circuits, and a host to run them in.`,
    },
    {
      kind: 'text',
      md: `## The two founding circuits, both from 2000

**The toggle switch** (Gardner, Cantor and Collins). Take any two promoters, each repressible by the protein the
other one makes, and wire them to repress each other. From Level 4's bistability topic you know what that gives:
two stable states, and hysteresis. The paper did exactly this in *E. coli*, provided a simple theory predicting the
conditions needed for bistability, and flipped the circuit between states with a brief pulse of a chemical inducer or
of heat. Afterwards, with the inducer gone, the cell stayed in its new state: **a synthetic, addressable cellular
memory unit**, in their words, built from parts that belong to no natural switch.

**The repressilator** (Elowitz and Leibler). Three repressors in a ring, each shutting off the next, with green
fluorescent protein as a readout. Negative feedback with delay oscillates, as Level 4 derived. The observed periods
were **hours**, slower than the cell-division cycle, so the state of the oscillator had to be handed from mother to
daughter cells. And it was **noisy**: individual cells drifted out of phase, which the authors attributed to
stochastic fluctuations in the components, the same single-molecule noise as in Level 4.

Play with both in the simulation: the toggle switch holds a state, the repressilator will not sit still.`,
    },
    {
      kind: 'sim',
      sim: 'gene-circuit',
      caption:
        'Select "toggle switch" and then "repressilator". The first stays where you put it; the second oscillates with a period set by production, degradation and delay.',
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `What made those two papers found a field was not the devices but the method: predict the behaviour from a
few rate equations, build it from non-specialised parts, and measure whether the prediction held. That is
engineering, and it was new in biology.`,
    },
    {
      kind: 'check',
      prompt: `A graph shows the average signal across a population staying flat. Can you rule out rhythmic changes
inside individual cells?`,
      explanation: `Imagine cells at different points in the same cycle. As some signals rise, others fall, so the average can
be steady. The individual histories distinguish a quiet population from one whose rhythms are out of step.`,
    },
    {
      kind: 'text',
      md: `## Parts, and why standardisation is hard

If circuits are to be designed rather than discovered, the pieces need to be interchangeable. The **BioBrick**
standard, introduced by Tom Knight at MIT in 2003, does this physically: every part (a promoter, a ribosome binding
site, a coding sequence, a terminator) is flanked by the same prefix and suffix carrying the same restriction sites,
so any two parts can be joined with the same two cuts and a ligation, leaving an 8 base-pair scar that neither enzyme
recognises. The result is a new composite part with the same prefix and suffix, ready for the next round: assembly is
*idempotent*. The associated Registry holds over **20,000** parts, most of them submitted by student teams in the
annual iGEM competition.

The honest caveat is that physical standardisation did not deliver functional standardisation. A promoter's output
depends on its neighbours, the plasmid copy number, the host's growth rate and how loaded the ribosomes are, so
circuits assembled from characterised parts routinely need empirical tuning. This is the same lesson as Level 4's
caution about motifs: the wiring diagram does not fix the behaviour, the parameters do.`,
    },
    {
      kind: 'text',
      md: `## Metabolic engineering: the artemisinin project

Artemisinin is the compound at the centre of the artemisinin-based combination therapies that the World Health
Organization recommends for uncomplicated malaria, a disease with more than **200 million cases** and at least
**655,000 deaths** in 2010. It came from a plant, *Artemisia annua*, so supply and price swung with harvests.

The engineering problem was to make its precursor, **artemisinic acid**, in baker's yeast. The number a bioprocess is
judged by is its **titre**, the grams of product per litre of broth at the end of a run. Earlier attempts reached
**1.6 g/L**, far too little. The 2013 paper reconstructed the complete biosynthetic route, including a plant
dehydrogenase and a second cytochrome that the authors identified, and reached fermentation titres of
**25 g/L**, about sixteen times better. They also developed a scalable chemical step to convert the acid to
artemisinin using a chemical source of singlet oxygen, avoiding specialised photochemical equipment, and released
the intellectual property free of charge.

Why titre is the number that matters: a tank of fixed volume and fixed running cost yields product in proportion to
grams per litre, exactly as with the antibody bioreactors of the drugs unit. A 100,000-litre run at 25 g/L is
2,500 kg of product; at 1.6 g/L it is 160 kg from the same tank.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Artemisinic acid in engineered yeast: 1.6 g/L before, 25 g/L after.** Titre, not cleverness, is what makes
a bioprocess an industry.`,
    },
    {
      kind: 'text',
      md: `## Writing a genome: the minimal cell

The other arm of the field asks how little a cell needs. The programme ran in stages: first a bacterial genome of
**1,079 kilobase pairs** was chemically synthesised and transplanted into a recipient cell of a related species in
place of its own genome (JCVI-syn1.0), proving that a written genome can boot a cell. Then genes were removed.

The first minimised design did not work, which is itself the interesting result: knocking out genes one at a time
identified them as dispensable, but removing them together was lethal, because of **quasi-essential** genes needed
for robust growth rather than for survival. Three cycles of design, synthesis and testing produced **JCVI-syn3.0**:
**531,560 base pairs, 473 genes**, the smallest genome of any autonomously replicating cell.

Here is the part worth sitting with. Of those 473 genes, **149 have no known biological function**. A cell has been
stripped to the bone and nearly a third of what is left is unexplained.`,
    },
    {
      kind: 'media',
      id: 'goodsell-jcvi-syn3a',
      caption:
        'An illustration (a painting from measured genome, proteome and structural data, not a photograph) of the synthetic minimal cell JCVI-syn3A, the 493-gene version. Every molecule shown is drawn to scale; this is roughly the least cell that still works.',
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"We can build it" is not "we understand it". The minimal cell was reached by iteration, not by derivation,
and 149 of its 473 genes remain unexplained. Similarly, a circuit that works in one strain under one growth condition
often fails in another, which is why synthetic biology still looks more like tuning than like designing a bridge.`,
    },
    {
      kind: 'text',
      md: `## Doing without the cell

The last step in this direction is to remove the organism. In **cell-free** systems, the machinery is extracted
(ribosomes, polymerases, tRNAs, energy regeneration) and a DNA or mRNA template added in a tube. Nothing has to grow,
so there is no competition between making the product and keeping the host alive, and no safety containment problem;
what you lose is the cell's self-repair and energy economy. Yields are real but modest: a recent optimised
*E. coli* extract made 0.61 mg/mL of a spider-silk protein, a hard target that is toxic and aggregation-prone in
living cells.

Cell-free systems are mostly used where their speed matters: prototyping a circuit in hours instead of days, or
running a biosensor reaction on paper in the field.`,
    },
    {
      kind: 'text',
      md: `## How this connects to the rest of the level

Every modality in the drugs unit is a synthetic-biology product in disguise. An antibody is made by an engineered
CHO cell line. A CAR-T cell is a designed receptor installed in a human cell: one synthetic protein wired into an
existing signalling network, which is exactly the toggle-switch exercise with higher stakes. And the next unit's
models of cells are trained on the kind of perturbation data the previous topic produces.

The constraint shared by all of it: in a living chassis, the engineered function competes with the host's own
priorities. Yeast would rather grow than make artemisinic acid, and a T cell would rather become exhausted than kill
indefinitely. That competition, not the cloning, is the engineering problem.`,
    },
  ],
  worked: {
    problem: `JCVI-syn3.0 has 473 genes in 531,560 base pairs, reduced from the 1,079,000 base pairs of JCVI-syn1.0.
(a) How many base pairs per gene is that? (b) By what percentage was the genome reduced? (c) If a gene's average
coding sequence is 900 base pairs, what fraction of the minimal genome is coding?`,
    steps: [
      '(a) $531{,}560 / 473 = 1124$ base pairs per gene.',
      '(b) Reduction: $1 - 531{,}560/1{,}079{,}000 = 0.507$, about 51%.',
      '(c) Coding: $473 \\times 900 = 425{,}700$ bp, which is $425{,}700/531{,}560 = 0.80$.',
    ],
    answer: `About 1,124 base pairs per gene, a 51% reduction in genome size, and roughly 80% of the minimal genome
coding for protein. Compare the human genome from the reading unit, which is about 1.5% coding: a minimal cell is
almost all instructions and almost no regulation, which is part of why it is a poor model for human biology even
though it is a triumph of construction.`,
  },
  problems: [
    {
      id: 'bp-per-gene',
      make(rng) {
        const genome = rng.pick([
          { genes: SYN3_GENES, bp: SYN3_BP },
          { genes: 493, bp: 543000 },
          { genes: 600, bp: 700000 },
          { genes: 800, bp: 1000000 },
        ])
        const genes = genome.genes
        const bp = genome.bp
        const perGene = bp / genes
        return {
          kind: 'numeric',
          prompt: `A genome of ${bp.toLocaleString('en-US')} base pairs contains ${genes} genes. How many base pairs are there per gene, on average?`,
          answer: perGene,
          unit: 'bp per gene',
          tolerance: 0.02,
          solution: `${bp.toLocaleString('en-US')} / ${genes} = ${num(perGene)} base pairs per gene.`,
        }
      },
    },
    {
      id: 'genome-reduction',
      make(rng) {
        const start = rng.pick([SYN1_BP, 900000, 1200000])
        const end = rng.pick([SYN3_BP, 543000, 600000])
        const reduction = (1 - end / start) * 100
        return {
          kind: 'numeric',
          prompt: `A genome is reduced from ${start.toLocaleString('en-US')} base pairs to ${end.toLocaleString('en-US')} base pairs. By what percentage was it reduced?`,
          answer: reduction,
          unit: '%',
          tolerance: 0.03,
          solution: `$\\left(1 - \\dfrac{${end}}{${start}}\\right) \\times 100 = ${fmt(reduction)}\\%$.`,
        }
      },
    },
    {
      id: 'coding-fraction',
      make(rng) {
        const genome = rng.pick([
          { genes: SYN3_GENES, bp: SYN3_BP },
          { genes: 493, bp: 543000 },
          { genes: 600, bp: 700000 },
        ])
        const genes = genome.genes
        const bp = genome.bp
        const codingPerGene = rng.pick([800, 900, 1000])
        const fraction = ((genes * codingPerGene) / bp) * 100
        return {
          kind: 'numeric',
          prompt: `A genome of ${bp.toLocaleString('en-US')} base pairs has ${genes} genes whose coding sequences average ${codingPerGene} base pairs. What
percentage of the genome codes for protein?`,
          answer: fraction,
          unit: '%',
          tolerance: 0.03,
          hint: `Estimate the total length of all coding sequences before comparing with the full length.`,
          solution: `Coding: $${genes} \\times ${codingPerGene} = ${fmt(genes * codingPerGene)}$ bp.
Fraction: $${genes * codingPerGene}/${bp} = ${fmt(fraction / 100)}$, i.e. ${num(fraction)}%.`,
        }
      },
    },
    {
      id: 'unknown-genes',
      make(rng) {
        const unknown = rng.pick([91, 149])
        const total = unknown === 149 ? SYN3_GENES : 493
        const percent = (unknown / total) * 100
        return {
          kind: 'numeric',
          prompt: `A minimal bacterial genome has ${total} genes, of which ${unknown} have no known biological function. What percentage of
its genes are unexplained?`,
          answer: percent,
          unit: '%',
          tolerance: 0.02,
          solution: `$${unknown}/${total} = ${fmt(unknown / total)}$, i.e. ${num(percent)}%.`,
        }
      },
    },
    {
      id: 'titre-output',
      make(rng) {
        const titre = rng.pick([1.6, 5, ARTEMISINIC_ACID_G_PER_L])
        const litres = rng.pick([1000, 50000, 100000])
        const kg = (titre * litres) / 1000
        return {
          kind: 'numeric',
          prompt: `An engineered yeast fermentation reaches ${titre} grams per litre of product. How many kilograms does a ${litres.toLocaleString('en-US')}-litre
run produce?`,
          answer: kg,
          unit: 'kg',
          tolerance: 0.02,
          solution: `$${titre} \\times ${litres} = ${fmt(titre * litres)}$ g $= ${fmt(kg)}$ kg.`,
        }
      },
    },
    {
      id: 'titre-fold',
      make(rng) {
        const before = rng.pick([0.5, 1.6, 4])
        const after = rng.pick([12, ARTEMISINIC_ACID_G_PER_L, 40])
        const fold = after / before
        return {
          kind: 'numeric',
          prompt: `A strain-engineering campaign raises a titre from ${before} g/L to ${after} g/L. By what factor did the titre improve?`,
          answer: fold,
          unit: 'fold',
          tolerance: 0.02,
          solution: `$${after}/${before} = ${fmt(fold)}$-fold.`,
        }
      },
    },
    {
      id: 'repressilator-generations',
      make(rng) {
        const periodMinutes = rng.pick([120, 150, 180, 240])
        const divisionMinutes = rng.pick([30, 40, 60])
        const divisions = periodMinutes / divisionMinutes
        return {
          kind: 'numeric',
          prompt: `A synthetic oscillator has a period of ${periodMinutes} minutes in cells that divide every ${divisionMinutes} minutes. How many cell
divisions happen in one period of the oscillator?`,
          answer: divisions,
          unit: 'divisions',
          tolerance: 0.02,
          solution: `$${periodMinutes}/${divisionMinutes} = ${fmt(divisions)}$ divisions per period. Because the clock is slower than division, its
state has to be inherited, which is one reason the repressilator drifts out of phase between cells.`,
        }
      },
    },
    {
      id: 'cell-free-yield',
      make(rng) {
        const mgPerMl = rng.pick([0.3, 0.52, 0.61, 1.2])
        const ml = rng.pick([0.05, 1, 10, 100])
        const mg = mgPerMl * ml
        return {
          kind: 'numeric',
          prompt: `A cell-free protein synthesis reaction yields ${mgPerMl} mg of protein per millilitre. How many milligrams does a ${ml} mL
reaction produce?`,
          answer: mg,
          unit: 'mg',
          tolerance: 0.02,
          solution: `$${mgPerMl} \\times ${ml} = ${fmt(mg)}$ mg.`,
        }
      },
    },
    {
      id: 'circuit-function',
      make(rng) {
        const circuits = [
          {
            name: 'A toggle switch: two promoters, each repressed by the other\'s product',
            behaviour: 'holds one of two stable states after a brief pulse of inducer, acting as a memory',
          },
          {
            name: 'A repressilator: three repressors in a ring, each silencing the next',
            behaviour: 'oscillates with a period of hours, noisily, and hands its phase on to daughter cells',
          },
          {
            name: 'Negative autoregulation: a protein repressing its own gene',
            behaviour: 'reaches its steady level faster and with less cell-to-cell variation',
          },
          {
            name: 'A coherent feed-forward loop with AND logic',
            behaviour: 'ignores brief inputs and only switches on when the signal persists',
          },
        ]
        const index = rng.int(0, circuits.length - 1)
        const target = circuits[index]
        const others = rng.shuffle(circuits.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `Which circuit ${target.behaviour}?`,
          options: options.map((option) => option.name),
          correct: options.indexOf(target),
          solution: `${target.name} ${target.behaviour}. The first two were built in 2000 and founded synthetic biology; the other two are natural motifs from Level 4.`,
        }
      },
    },
    {
      id: 'quasi-essential',
      make() {
        return {
          kind: 'choice',
          prompt:
            'The first minimised genome design failed to produce a viable cell even though every gene removed had been shown individually to be dispensable. Why?',
          options: [
            'Some genes are quasi-essential: not required for survival one at a time, but needed together for robust growth, so removing the set is lethal even though removing each alone is not.',
            'The chemical synthesis of the DNA introduced too many errors to boot a cell.',
            'Single-gene knockouts are unreliable, so the dispensability data were simply wrong.',
            'The recipient cell rejected foreign DNA, which only became apparent at smaller genome sizes.',
          ],
          correct: 0,
          solution:
            'Improved transposon mutagenesis revealed a class of quasi-essential genes needed for robust growth. Keeping them produced JCVI-syn3.0 (531 kbp, 473 genes) after three design-build-test cycles.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Gardner, Cantor & Collins (2000), "Construction of a genetic toggle switch in Escherichia coli", Nature 403:339',
      url: 'https://doi.org/10.1038/35002131',
      detail:
        'Bistable gene-regulatory network built from any two repressible promoters in a mutually inhibitory arrangement, with a simple theory predicting the conditions for bistability; flipped between stable states by transient chemical or thermal induction; a nearly ideal switching threshold; described as a synthetic, addressable cellular memory unit.',
    },
    {
      title: 'Elowitz & Leibler (2000), "A synthetic oscillatory network of transcriptional regulators", Nature 403:335',
      url: 'https://doi.org/10.1038/35002125',
      detail:
        'Three transcriptional repressor systems not part of any natural clock, wired into a ring in E. coli with GFP as readout; oscillations with typical periods of hours, slower than the cell-division cycle so the state is transmitted between generations; noisy behaviour attributed to stochastic fluctuations of components.',
    },
    {
      title: 'Wikipedia, "BioBrick"',
      url: 'https://en.wikipedia.org/wiki/BioBrick',
      detail:
        'Standardised DNA parts introduced by Tom Knight at MIT in 2003; standard prefix and suffix with restriction sites, idempotent assembly leaving an 8 bp scar; Registry of over 20,000 BioBrick parts, most submitted by iGEM student teams.',
    },
    {
      title: 'Paddon et al. (2013), "High-level semi-synthetic production of the potent antimalarial artemisinin", Nature 496:528',
      url: 'https://doi.org/10.1038/nature12051',
      detail:
        'More than 200 million malaria cases and at least 655,000 deaths in 2010; engineered Saccharomyces cerevisiae with the complete biosynthetic pathway, including a newly discovered plant dehydrogenase and a second cytochrome, reaching fermentation titres of 25 g/L artemisinic acid against 1.6 g/L in previous attempts; scalable chemical conversion to artemisinin using a chemical source of singlet oxygen; intellectual property provided free of charge.',
    },
    {
      title: 'Hutchison et al. (2016), "Design and synthesis of a minimal bacterial genome", Science 351:aad6253',
      url: 'https://doi.org/10.1126/science.aad6253',
      detail:
        'Minimisation of the 1,079 kbp synthetic genome of JCVI-syn1.0; the initial design failed, revealing quasi-essential genes needed for robust growth; three cycles of design, synthesis and testing produced JCVI-syn3.0 (531 kbp, 473 genes), smaller than any autonomously replicating cell in nature, containing 149 genes of unknown biological function.',
    },
    {
      title: 'Wikipedia, "Mycoplasma laboratorium" (JCVI-syn strains)',
      url: 'https://en.wikipedia.org/wiki/Mycoplasma_laboratorium',
      detail: 'JCVI-syn3.0 (2016): 473 genes on 531,560 bp, 149 of unknown function; JCVI-syn3A (2017): 493 genes (452 proteins, 38 RNAs) on 543 kbp, 91 of unknown function as of 2019.',
    },
    {
      title: 'Huang et al. (2025), "Developing an E. coli-based cell-free protein synthesis system for artificial spidroin production and characterization", ACS Synthetic Biology',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12090345/',
      detail: 'Optimised E. coli cell-free system produced 0.61 mg/mL of the 69 kDa spidroin MaSp1 and 0.52 mg/mL of the 73 kDa MaSp2, proteins that are hard to make in living cells.',
    },
  ],
}
