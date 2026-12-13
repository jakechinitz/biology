import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** The eight Drosophila Hox genes in chromosome order, front-acting first (Wikipedia, "Hox gene"). */
const FLY_HOX = [
  'labial (lab)',
  'proboscipedia (pb)',
  'Deformed (Dfd)',
  'Sex combs reduced (Scr)',
  'Antennapedia (Antp)',
  'Ultrabithorax (Ubx)',
  'abdominal-A (abd-A)',
  'Abdominal-B (Abd-B)',
]

/** Binomial coefficient. */
function choose(n: number, k: number): number {
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return r
}

export const hox: Topic = {
  id: 'l6-hox',
  level: 6,
  unit: 'patterns',
  title: 'Hox genes and evolution of body plans',
  summary:
    'A row of homeobox genes, laid out on the chromosome in the same order as the body parts they label, tells each segment what to become. The same kit works in flies and humans; bodies evolve mostly by changing where and when it is switched on.',
  prereqs: ['l6-development'],
  minutes: 22,
  why: `The segmentation cascade divides a fly into fourteen units but does not say which one should grow antennae, legs
or wings. Hox genes do. They are the clearest case of a single gene acting as a switch for a whole body part, they are
shared across almost all animals, and changes in where they are expressed are written into the differences between a
fly, a shrimp, a snake and you.`,
  body: [
    {
      kind: 'text',
      md: `**A fly with legs on its head.** In one famous mutant fly, a pair of legs grows out of the head where the antennae
should be. In another, the small balancing knobs behind the wings (the *halteres*, reduced hindwings) become a second
full pair of wings, giving a four-winged fly. Nothing is missing and nothing is malformed; a whole body part has been built
perfectly, in the wrong place. Mutations that swap one body part for another are called **homeotic**.

A fly's body is a head, a thorax of three segments that each carry a pair of legs (the second also carries the wings,
the third the halteres), and an abdomen. Two genes are responsible for the mutants above. ***Antennapedia*** (*Antp*) normally says "build legs" in the thorax; a gain-of-function
mutation that switches it on in the head converts antennae into legs, and losing it in the thorax turns the second pair of
legs into antennae. ***Ultrabithorax*** (*Ubx*) normally says "you are the third thoracic segment" and does so mainly by
repressing wing genes; without it, that segment copies the one in front and makes wings.`,
    },
    {
      kind: 'text',
      md: `**Lewis and the gene complex.** Edward Lewis studied the *bithorax* mutants. In 1978 he described a cluster
of genes that, between them, set the identity of the thoracic and abdominal segments, and he noticed something
remarkable: **the order of the genes along the chromosome matched the order of the body regions they control**. Genes at
one end of the cluster acted toward the front of the body, genes at the other end toward the back. This is
**colinearity**.

He also found that the cluster is kept off where it is not needed by a repressor, *Polycomb* (the
silencing proteins of Level 4's chromatin topic), and that some of his mutations hit regulatory DNA rather than the genes
themselves.

Flies have eight Hox genes in two clusters. Reading along the chromosome:

| Cluster | Genes, in chromosome order | Act roughly in |
|---|---|---|
| Antennapedia complex | *labial*, *proboscipedia*, *Deformed*, *Sex combs reduced*, *Antennapedia* | head, then thorax |
| Bithorax complex | *Ultrabithorax*, *abdominal-A*, *Abdominal-B* | back of the thorax, then abdomen |

Lewis counted at least eight genes in the bithorax complex from his mutants; when the DNA was cloned it held three
protein-coding genes. He shared the 1995 Nobel Prize with Nüsslein-Volhard and Wieschaus.`,
    },
    {
      kind: 'text',
      md: `**The homeobox.** In 1984 McGinnis, Gehring and colleagues found a stretch of DNA shared by *Antennapedia*,
*Ultrabithorax* and the pair-rule gene *fushi tarazu*: the **homeobox**, 180 base pairs long. It encodes a 60-amino-acid
**homeodomain** that folds into three helices, two of which form a helix-turn-helix that sits in the groove of DNA. Hox
proteins are therefore transcription factors (Level 4): each one switches on and off a large set of target genes, and a
whole body part follows. That is how a single gene can act as a master switch for a leg or a wing.`,
    },
    {
      kind: 'check',
      prompt: `A fly has the usual number of segments, but one bears the wrong appendage. Which part of the construction
process would you suspect first?`,
      explanation: `The boundaries are in place. The clue is what the cells built inside a boundary. That points to the
instructions giving a segment its identity, the job of the Hox genes.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Hox genes do not make segments; they tell each segment **which one it is**. A cell reads its position along
the head-to-tail axis from the gap and pair-rule genes, and the combination of Hox genes it then expresses gives it an
address. Changing the address changes what the cell builds, all the way up to a whole leg.`,
    },
    {
      kind: 'text',
      md: `**The same kit in a mouse.** The homeobox turned out to be present, little changed, in vertebrates too. Mice and humans have
**39 Hox genes in four clusters**, *HOXA* to *HOXD*, on chromosomes 7, 17, 12 and 2. They arose from two rounds of
duplication of a single ancestral cluster in the ancestor of vertebrates; the lancelet amphioxus, a small invertebrate
relative, still has one cluster of 15.

Colinearity survives: in each cluster the order of the genes along the chromosome matches the
order of their expression from head to tail. Vertebrates add a time rule as well: the front-acting genes are switched
on first and the back-acting ones later (*temporal colinearity*, Duboule).

The conservation is functional, not just a resemblance. A mouse Hox gene (*Hox-2.2*) switched on in fly embryos produced
the same transformations as *Antennapedia*, including legs in place of antennae. A fly can function to a large degree with a chicken Hox
protein in place of its own. Hox genes date back more than 550 million years, to before the split between the ancestors of
flies and of vertebrates.`,
    },
    {
      kind: 'text',
      md: `**What Hox genes do in vertebrates.** In mouse embryos, the *Hox10* genes stop ribs growing on the vertebrae of
the lower back; knock them out and the lumbar vertebrae grow ribs. In snakes, whose ribs run nearly the whole body, the
*Hox10* genes have lost that rib-blocking ability. In people, expanding a run of the amino acid alanine in *HOXD13* causes
**synpolydactyly**, fused and extra fingers, with bones of the hand transformed toward the shape of wrist bones.`,
    },
    {
      kind: 'text',
      md: `**Evo-devo: changing where, not what.** If flies and humans share the toolkit, how do bodies become so different?
The field of evolutionary developmental biology (*evo-devo*) gave a striking answer: often by changing **where and when**
the same proteins are made, through mutations in the enhancers that control them.

- **Crustaceans.** Averof and Patel (1997) found that in crustaceans whose front thoracic legs have become feeding
  appendages, the expression of *Ubx* and *abd-A* has retreated from those segments. The body plan changed with the Hox
  expression boundary.
- **Sticklebacks.** Freshwater stickleback fish have repeatedly lost the spiny pelvic fins of their marine ancestors. Chan
  and colleagues (2010) traced this to deletions of a hindlimb enhancer of the gene *Pitx1*; the protein-coding sequence is
  unchanged. Losing the whole gene is lethal, because *Pitx1* is also needed in the jaw and the pituitary gland, but losing
  one enhancer removes it only from the pelvis. Nine of 13 pelvic-reduced populations carried such deletions, none of 21
  pelvic-complete ones did, and the deletions differed: the same solution evolved again and again.

Sean Carroll (2008) summed this up as a theory: form evolves largely by changing the expression of conserved proteins,
through changes in the regulatory DNA of developmental genes. The reason is **pleiotropy** (one gene having several jobs):
an enhancer is a module that can change one job without breaking the others.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Regulation, not proteins" is a tendency, not a law. Hoekstra and Coyne (2007) argued that many adaptations
are changes in proteins, that the best-known enhancer examples are mostly losses of a trait, and that gene duplication
lets proteins change safely. Hox proteins themselves have changed: Ronshaugen, McGinnis and McGinnis (2002) linked an
alteration in the Ubx protein, which gave it the power to repress legs, to the origin of the six-legged insect body
about 400 million years ago. Both kinds of change matter; how much each contributes is still argued.`,
    },
    {
      kind: 'text',
      md: `**Looking ahead.** Hox codes give cells a lasting sense of position along the body. Aggregates of mouse stem cells
switch their Hox genes on in colinear order as they elongate (organoids topic), and regenerating limbs must remember which
part of the limb they came from (regeneration topic).`,
    },
  ],
  worked: {
    problem: `In Chan and colleagues' survey, 9 of 13 pelvic-reduced stickleback populations carried a deletion of the
*Pitx1* pelvic enhancer, and none of 21 pelvic-complete populations did. If the 9 deletion-carrying populations had been
scattered at random among all 34 populations, what is the probability that all 9 would fall among the 13 reduced ones?`,
    steps: [
      'Choose which 9 of the 34 populations carry deletions. All choices are equally likely under the "random" hypothesis, and there are $\\binom{34}{9} = 52{,}451{,}256$ of them.',
      'The choices with all 9 among the 13 reduced populations number $\\binom{13}{9} = 715$.',
      'Probability $= 715 / 52{,}451{,}256 \\approx 1.4 \\times 10^{-5}$, about 1 in 73,000.',
    ],
    answer: `About $1.4 \\times 10^{-5}$. The association between enhancer loss and pelvic loss is far too strong to be chance,
and because the deletions differ between populations, they arose independently: evolution found the same regulatory
switch many times.`,
  },
  problems: [
    {
      id: 'homeobox-length',
      make(rng) {
        const forward = rng.next() < 0.5
        const bp = rng.pick([180, 150, 240, 300])
        const aa = bp / 3
        return forward
          ? {
              kind: 'numeric',
              prompt: `A protein domain is encoded by a ${bp}-base-pair stretch of DNA, read three bases per amino acid. How many amino acids long is the domain? (The homeobox is the classic case.)`,
              answer: aa,
              unit: 'amino acids',
              tolerance: 0.001,
              solution: `One codon is 3 bases, so ${bp} / 3 = ${aa} amino acids. For the homeobox, 180 bp gives the 60-amino-acid homeodomain.`,
            }
          : {
              kind: 'numeric',
              prompt: `A DNA-binding domain is ${aa} amino acids long. How many base pairs of DNA encode it, at three bases per amino acid?`,
              answer: bp,
              unit: 'bp',
              tolerance: 0.001,
              solution: `${aa} × 3 = ${bp} bp.`,
            }
      },
    },
    {
      id: 'duplications',
      make(rng) {
        const ancestral = rng.pick([13, 14, 15])
        const rounds = rng.pick([2, 3])
        const clusters = 2 ** rounds
        const noLoss = ancestral * clusters
        const observed = rounds === 2 ? 39 : null
        const prompt =
          rounds === 2
            ? `Suppose the vertebrate ancestor had one Hox cluster of ${ancestral} genes, and the whole cluster was duplicated twice. With no losses, how many Hox genes would there be? Mice and humans actually have 39; how many genes have been lost? Give the number lost.`
            : `Suppose an ancestral Hox cluster of ${ancestral} genes went through three rounds of whole-cluster duplication (as in the ancestors of teleost fish). With no losses, how many Hox genes would there be?`
        const answer = observed ? noLoss - observed : noLoss
        return {
          kind: 'numeric',
          prompt,
          answer,
          unit: 'genes',
          tolerance: 0.001,
          solution: observed
            ? `Two duplications give $2^2 = 4$ clusters, so $4 \\times ${ancestral} = ${noLoss}$ genes. With 39 remaining, ${noLoss} − 39 = ${answer} were lost. (Real clusters have indeed lost different members: four clusters, 39 genes.)`
            : `Three duplications give $2^3 = 8$ clusters, so $8 \\times ${ancestral} = ${noLoss}$ genes. Most teleosts have seven or eight clusters, each missing some genes, so the real number is lower.`,
          hint: 'Each round doubles the number of clusters.',
        }
      },
    },
    {
      id: 'chance-association',
      make(rng) {
        const reduced = rng.pick([10, 12, 13, 15])
        const complete = rng.pick([15, 21, 25])
        const carriers = rng.pick([5, 6, 7, 8, 9].filter((d) => d <= reduced))
        const p = choose(reduced, carriers) / choose(reduced + complete, carriers)
        return {
          kind: 'numeric',
          prompt: `A survey finds an enhancer deletion in ${carriers} fish populations, all of them among the ${reduced} populations
that have lost a fin, and in none of ${complete} populations that kept it. If the ${carriers} carriers had been placed at random among
all ${reduced + complete} populations, what is the probability that all of them would land among the ${reduced} fin-less ones?`,
          answer: p,
          solution: `$\\binom{${reduced}}{${carriers}} / \\binom{${reduced + complete}}{${carriers}} = ${fmt(choose(reduced, carriers))} / ${fmt(choose(reduced + complete, carriers))} \\approx$ ${num(p)}.`,
          hint: 'Count the ways to choose the carriers from the fin-less group, and divide by the ways to choose them from all populations.',
        }
      },
    },
    {
      id: 'homeotic-phenotype',
      make(rng) {
        const cases = [
          {
            prompt: 'A mutation switches *Antennapedia* on in the head of a fly, where it is normally off. What do you expect?',
            options: [
              'Legs grow where the antennae should be.',
              'The head is missing entirely.',
              'Extra antennae grow on the thorax.',
              'The fly develops normally, because Hox genes act only in the thorax.',
            ],
          },
          {
            prompt: 'A fly lacks *Ultrabithorax* in its third thoracic segment. What do you expect?',
            options: [
              'That segment copies the one in front, so the halteres become a second pair of wings.',
              'The third thoracic segment is missing entirely, leaving a gap.',
              'The wings become halteres, giving a fly with no wings.',
              'Legs grow on the head in place of antennae.',
            ],
          },
          {
            prompt: 'A mutation removes *Antennapedia* activity from the thorax. What do you expect?',
            options: [
              'The second pair of legs turns into antennae.',
              'Legs grow in place of the antennae.',
              'The thorax becomes abdomen with no legs at all.',
              'Nothing visible changes, because another Hox gene always compensates.',
            ],
          },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: c.prompt,
          options: c.options,
          correct: 0,
          solution: 'Homeotic mutations swap identities: the body part is built well but according to the wrong address. *Antp* says "leg-bearing thorax", *Ubx* says "third thoracic segment" (by repressing wing genes). Gaining a Hox gene imposes its identity; losing one usually lets the segment fall back to the identity of a more anterior segment.',
        }
      },
    },
    {
      id: 'colinear-order',
      make(rng) {
        const start = rng.int(0, FLY_HOX.length - 5)
        const items = FLY_HOX.slice(start, start + 5)
        return {
          kind: 'order',
          prompt: 'Put these fly Hox genes in the order they lie along the chromosome, starting from the end that acts furthest toward the head.',
          items,
          solution: `Colinearity: chromosome order matches body order. The full order is ${FLY_HOX.join(', ')}.`,
        }
      },
    },
    {
      id: 'rescue-meaning',
      make() {
        return {
          kind: 'choice',
          prompt: 'A mouse Hox gene, switched on in a fly embryo, turns the fly\'s antennae into legs just as the fly\'s own *Antennapedia* does. What does this show?',
          options: [
            'The mouse protein still recognises the fly\'s target genes: the Hox switch has been conserved in function for over 500 million years.',
            'Mice and flies have the same body plan, so any mouse gene works in a fly.',
            'The mouse gene mutated the fly\'s Antennapedia gene so that it switched on in the head.',
            'Hox proteins have no specific targets; any transcription factor would do the same.',
          ],
          correct: 0,
          solution: 'Malicki and colleagues (1990) found the transformations did not depend on the fly\'s own *Antp*, so the mouse protein must be regulating the same downstream genes itself. Shared function, not shared anatomy.',
        }
      },
    },
    {
      id: 'why-enhancer',
      make() {
        return {
          kind: 'choice',
          prompt: 'Freshwater sticklebacks lost their pelvic spines by deleting one enhancer of *Pitx1*, not by breaking the *Pitx1* protein. Why would evolution favour the enhancer route here?',
          options: [
            '*Pitx1* is also needed in the jaw and pituitary; losing one enhancer removes it from the pelvis only, while losing the protein would be lethal.',
            'Enhancers mutate faster than coding sequence, so any change is always regulatory.',
            'The Pitx1 protein cannot change, because all proteins are identical across vertebrates.',
            'Deleting an enhancer increases the amount of Pitx1 made everywhere in the body.',
          ],
          correct: 0,
          solution: 'This is the pleiotropy argument: an enhancer is a module controlling one place and time, so it can change without disturbing the gene\'s other jobs. Losing the gene outright is lethal in laboratory animals.',
        }
      },
    },
    {
      id: 'ribs',
      make() {
        return {
          kind: 'choice',
          prompt: 'In mice, the *Hox10* genes stop ribs from forming on the vertebrae of the lower back. Which observation fits this?',
          options: [
            'Mice lacking the *Hox10* genes grow ribs on their lumbar vertebrae, and in snakes, with ribs along most of the body, *Hox10* has lost its rib-blocking ability.',
            'Snakes have no *Hox10* genes at all, which is why they have no legs.',
            'Mice lacking *Hox10* have no ribs anywhere, because Hox genes make ribs.',
            'Adding *Hox10* to the chest of a mouse makes extra ribs there.',
          ],
          correct: 0,
          solution: 'A Hox gene gives a region its identity, here "lumbar, no ribs". Remove it and the region takes a more anterior, rib-bearing identity; in snakes the same genes are present but no longer block ribs.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Hox gene"',
      url: 'https://en.wikipedia.org/wiki/Hox_gene',
      detail: 'Homeodomain 60 amino acids, homeobox 180 bp; Drosophila has eight Hox genes (ANT-C: lab, pb, Dfd, Scr, Antp; BX-C: Ubx, abd-A, Abd-B); mice and humans 39 genes in four clusters (HOXA-D on chromosomes 7, 17, 12, 2) from two duplications; amphioxus one cluster of 15; most teleosts seven or eight clusters; Ubx represses wing genes in T3, loss gives four-winged flies; a fly functions with a chicken Hox protein; Hox10 blocks lumbar ribs in mice, lost in snakes; Hox genes arose over 550 million years ago.',
    },
    {
      title: 'Wikipedia, "Antennapedia"',
      url: 'https://en.wikipedia.org/wiki/Antennapedia',
      detail: 'Gain-of-function alleles convert antennae into ectopic legs; regulatory loss-of-function turns the second leg pair into antennae.',
    },
    {
      title: 'Lewis (1978), "A gene complex controlling segmentation in Drosophila", Nature 276:565',
      url: 'https://doi.org/10.1038/276565a0',
      detail: 'Bithorax complex of a minimum of eight genes controlling thoracic and abdominal development; cis-regulatory elements; Polycomb as a repressor of the complex; gradient along the chromosome.',
    },
    {
      title: 'NobelPrize.org, press release for the 1995 Nobel Prize in Physiology or Medicine',
      url: 'https://www.nobelprize.org/prizes/medicine/1995/press-release/',
      detail: 'Lewis: genes at the beginning of the bithorax complex control anterior segments (colinearity); human HOX genes can restore some functions of mutant fly genes.',
    },
    {
      title: 'McGinnis, Levine, Hafen, Kuroiwa & Gehring (1984), "A conserved DNA sequence in homoeotic genes of the Drosophila Antennapedia and bithorax complexes", Nature 308:428',
      url: 'https://doi.org/10.1038/308428a0',
      detail: 'Shared sequence (the homeobox) found in Antennapedia, Ultrabithorax and fushi tarazu.',
    },
    {
      title: 'Wikipedia, "Homeobox"',
      url: 'https://en.wikipedia.org/wiki/Homeobox',
      detail: 'Helix 2 and helix 3 form a helix-turn-helix; well conserved in vertebrates.',
    },
    {
      title: 'Malicki, Schughart & McGinnis (1990), "Mouse Hox-2.2 specifies thoracic segmental identity in Drosophila embryos and larvae", Cell 63:961',
      url: 'https://doi.org/10.1016/0092-8674(90)90499-5',
      detail: 'Mouse Hox-2.2 expressed in flies gives transformations nearly identical to ectopic Antp, including thoracic legs in place of antennae, independent of the endogenous Antp.',
    },
    {
      title: 'Duboule (1994), "Temporal colinearity and the phylotypic progression", Development Supplement',
      url: 'https://doi.org/10.1242/dev.1994.supplement.135',
      detail: 'Vertebrate Hox genes are activated in a temporal sequence colinear with their position: anterior genes earlier than posterior ones.',
    },
    {
      title: 'Muragaki, Mundlos, Upton & Olsen (1996), "Altered growth and branching patterns in synpolydactyly caused by mutations in HOXD13", Science 272:548',
      url: 'https://doi.org/10.1126/science.272.5261.548',
      detail: 'Polyalanine expansions in HOXD13 cause synpolydactyly; metacarpals and metatarsals transformed toward carpal- and tarsal-like bones.',
    },
    {
      title: 'Averof & Patel (1997), "Crustacean appendage evolution associated with changes in Hox gene expression", Nature 388:682',
      url: 'https://doi.org/10.1038/41786',
      detail: 'Changes in Ubx and AbdA expression correlate with modification of anterior thoracic limbs into feeding appendages (maxillipeds).',
    },
    {
      title: 'Chan et al. (2010), "Adaptive evolution of pelvic reduction in sticklebacks by recurrent deletion of a Pitx1 enhancer", Science 327:302',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3109066',
      detail: 'Deletions of a pelvic enhancer (overlapping 488 bp core); 9 of 13 pelvic-reduced populations carry deletions, 0 of 21 complete; nine distinct deletion haplotypes; coding sequence unchanged; Pitx1 null mutations lethal; also expressed in jaw and pituitary.',
    },
    {
      title: 'Carroll (2008), "Evo-devo and an expanding evolutionary synthesis: a genetic theory of morphological evolution", Cell 134:25',
      url: 'https://doi.org/10.1016/j.cell.2008.06.030',
      detail: 'Form evolves largely by altering the expression of conserved proteins, mainly through cis-regulatory mutations in pleiotropic developmental loci.',
    },
    {
      title: 'Hoekstra & Coyne (2007), "The locus of evolution: evo devo and the genetics of adaptation", Evolution 61:995',
      url: 'https://doi.org/10.1111/j.1558-5646.2007.00105.x',
      detail: 'Critique: no basis for a predominance of cis-regulatory mutations; cited examples are mostly trait losses; many adaptive structural mutations are verified.',
    },
    {
      title: 'Ronshaugen, McGinnis & McGinnis (2002), "Hox protein mutation and macroevolution of the insect body plan", Nature 415:914',
      url: 'https://doi.org/10.1038/nature716',
      detail: 'Alteration of the Ubx protein linked to the transition to the hexapod limb pattern, about 400 million years ago.',
    },
  ],
  media: ['isoview-drosophila-time-lapse'],
}
