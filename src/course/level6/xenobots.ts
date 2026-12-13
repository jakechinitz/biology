import { num } from '../answers'
import type { Topic } from '../types'

export const xenobots: Topic = {
  id: 'l6-xenobots',
  level: 6,
  unit: 'bioelectric',
  title: 'Xenobots and anthrobots',
  summary:
    'Frog skin cells, taken out of the embryo and left alone, build swimming ciliated bodies about half a millimetre across that heal their own cuts and push loose cells into piles. Human airway cells do something similar. No genes were changed.',
  prereqs: ['l6-collective-intelligence'],
  minutes: 24,
  confidence: 'mainstream',
  why: `Watch a clump of cells travel across a dish. Is its path evidence of a plan, or could the shape of the
clump explain it? The distinction matters when deciding what words like *robot* or *behaviour* mean here.`,
  body: [
    {
      kind: 'text',
      md: `**The starting material.** A frog embryo at the blastula stage is a hollow ball of cells. Its top, the
*animal cap*, is the tissue that would have become skin. Cut it out, break it into single cells, and let them settle
back together, and they re-aggregate into a sphere.

Over about four days that sphere covers its outside with **cilia**: the short beating hairs of Level 5, which on a
tadpole's skin drive fluid across the surface. Here there is no surface to clean, so the beating pushes the sphere
itself. It swims.

That is a **xenobot**, from *Xenopus laevis*, the African clawed frog that developmental biology uses as a standard
animal. Nothing was added: no genes, no motors, no electronics. The cells were simply put somewhere else.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `A xenobot made this way contains about **3,000 cells** (3,026 ± 180) and is **490 to 600 µm** across, about
the width of a grain of coarse sand. It lives about **9 to 10 days** on the yolk the embryo packed into its cells, or
more than 90 days in a medium that feeds it. The designed versions of the 2020 paper were 650 to 750 µm across, a
little smaller than a pinhead.`,
    },
    {
      kind: 'text',
      md: `**What they do.** None of this was engineered in; it was found by watching.

- **Swim and steer.** They move continuously, in circles, straight lines and mixtures of the two.
- **Navigate.** 42% of 12 xenobots tested traversed a 0.58 mm capillary tube from end to end.
- **Heal.** Cut one and it closes the wound. In one test every individual healed within 15 minutes and none died. The
  2020 paper's authors sliced one nearly in half and it stitched itself together and kept going.
- **Work together.** Put several in a dish of loose particles and over about 12 hours they sweep the debris into
  piles.
- **No nervous system.** Staining 24 individuals found no neurons in any of them. Whatever coordinates the behaviour
  is cilia, mechanics and cell-cell signalling, not a brain.`,
    },
    {
      kind: 'text',
      md: `**The designed ones.** The 2020 paper that made the field famous added a design loop. An evolutionary
algorithm searched, inside a physics simulator, for arrangements of two kinds of material (passive skin cells, and
contractile heart-muscle cells taken from the embryo's cardiac progenitors) that would move in a chosen way. The
search was run 100 times independently, and the best designs were then built by hand, sculpting re-aggregated cells
with microsurgery into the shape the computer had proposed.

It is worth being precise about what the computer did and did not do. It chose a shape. It did not write a control
program, because there is nothing in the cells to program: the behaviour comes from cilia and muscle doing what they
do. The simulated and real versions matched only loosely, and concavities had to be at least 100 µm wide to survive
construction.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The genome is unchanged. What changed is the **context**. Cells carrying the instructions for a frog, placed
in a situation no frog embryo provides, build a stable, functional, self-repairing body that is not a frog and not a
part of one. Form is underdetermined by the genome.`,
    },
    {
      kind: 'check',
      prompt: `The same kinds of cells can produce different paths of motion when arranged in different shapes. Does that
observation alone show that the cells learned the paths?`,
      explanation: `Changing the shape changes how the forces from many cells add up. A curved path can emerge that way even
with fixed behaviour in every cell. A learning claim would need evidence that experience changed later
behaviour.`,
    },
    {
      kind: 'text',
      md: `**Kinematic self-replication (2021).** The follow-up is the most over-reported result in the field, so here
is exactly what happened. Twelve xenobots of about 3,000 cells each were put in a 60 mm dish containing about 60,000
loose dissociated stem cells. The swimmers spent roughly 20 hours pushing loose cells into heaps. Heaps of at least
50 cells then matured over about 5 days into new ciliated, swimming xenobots. One full round took about a week, and
the parents lived 10 to 14 days.

Spherical parents managed at most two rounds before stopping (mean 1.2 ± 0.4): the offspring are smaller than the
parents, and after a round or two they are too small to swim. An AI-designed semitoroidal shape, a sphere with a
hollow scooped out of it, raised the number of rounds about 2.5-fold, to a mean of 3 (± 0.8) and a maximum of 4.

What this is: **kinematic** self-replication, copying by moving parts that someone else supplied. What it is not:
growth, cell division into offspring, or genetic replication. The authors describe the behaviour as rudimentary and
the machines as only partly functional, since the ability is lost after a few rounds. It is still a behaviour absent
from the donating frog and from every other known plant or animal.`,
    },
    {
      kind: 'text',
      md: `**Anthrobots (2023): the same trick with adult human cells.** The frog story could be dismissed as
embryonic cells being embryonic. So the group did it with cells from an adult: normal human bronchial epithelial
cells, the ciliated lining of an adult's airway, the tissue whose day job is sweeping mucus up out of the lungs.

Grown in a gel for about 14 days and then released into a low-adhesion dish, the clumps turn themselves inside out:
the cilia, which in the airway point inward into the open channel the air travels down, end up on the **outside**.
They swim at **5 to 50 µm/s**, in sizes from **30 to 500 µm**, and live about **45 to 60 days**.

Their paths sort into four kinds, each of which tends to persist. Measured as the chance that the next 30-second
window keeps the same character: circular 92.1%, linear 80.0%, curvilinear 75.3%, and an erratic "eclectic" type
39.6%. Bodies made by one protocol from one tissue therefore end up with individual and fairly stable styles of
movement, which the paper reports and does not explain.`,
    },
    {
      kind: 'text',
      md: `**Repairing neurons in a dish.** Several anthrobots fused in a small dish make a larger assembly the
authors call a superbot. Laid across a scratch in a sheet of cultured human neurons, these bridges were followed for
three days: of 10 replicates, half stayed attached for all three days, and every one that stayed closed the gap within
72 hours, with the cell density in the healed region not statistically different from the untouched sheet (p = 0.37).
Repair happened only under the bridge. A piece of agarose (an inert jelly made from seaweed) left on a scratch for four
days produced no repair, so mere contact is not the explanation.

This is a dish experiment with ten replicates and no mechanism, and it is a long way from a therapy. Its interest is
conceptual: a construct built from ordinary adult human cells, of a kind a patient could supply, with no genetic
modification, did something useful to a tissue.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Robot" and "organism" are both borrowed words that fit badly. These things are not programmed, so they are
not robots in the usual sense; they do not reproduce by growth, do not have a life cycle, and were not made by
selection, so they are not organisms either. The reported numbers also vary between a paper's abstract, text and
figures (anthrobot sizes, for example, appear as 30-500 µm in one place and about 20-300 µm in another), which is a
useful reminder to read the figures.`,
    },
    {
      kind: 'text',
      md: `**What to take from it.** Three things.

First, cells have **default behaviours** that are not read off the body plan: given a new situation they build
something coherent, not nothing and not noise.

Second, the engineering route into biology may be shape and context rather than sequence. Nothing here needed a gene
edit, which also means nothing here inherits an edit.

Third, this is the strongest kind of evidence for the previous topic's claim about competency, and it is agnostic
about the vocabulary: you can describe a xenobot's self-repair as goal-seeking or as the mechanics of a ciliated
epithelium minimising its free surface, and both descriptions have to predict the same experiment.`,
    },
  ],
  worked: {
    problem: `In the self-replication experiment, 12 parent xenobots of about 3,000 cells each are put in a dish with
about 60,000 loose cells, and a heap of at least 50 cells can mature into an offspring. (a) What is the maximum number
of offspring the loose cells could possibly make? (b) How many cells does an offspring have, as a fraction of a
parent's 3,000, if a heap is exactly 50 cells? (c) Using that ratio, and assuming each generation is the same
fraction of the one before, after how many rounds would an offspring be below 10 cells, and how does that compare
with the observed number of rounds?`,
    steps: [
      '(a) $60{,}000 / 50 = 1{,}200$ offspring, if every loose cell ended up in a heap of exactly the minimum size.',
      '(b) $50/3000 = 1/60$, about 1.7% of a parent.',
      '(c) Sizes would go 3000, 50, 0.83: below 10 cells after two rounds. Observed: spherical parents managed a mean of 1.2 rounds and a maximum of 2.',
    ],
    answer: `Up to about 1,200 offspring in principle, each a sixtieth of a parent's size, and the size ratio alone
predicts the replication stopping after about two rounds, which is what was seen. The semitoroid shape helps for
exactly this reason: a better collector gathers bigger heaps, so the offspring start larger and the series survives
more rounds (a mean of 3 instead of 1.2). This is the arithmetic that stops the headline: the process does not
multiply a population, it divides a fixed pile of supplied cells.`,
  },
  problems: [
    {
      id: 'offspring-count',
      make(rng) {
        const loose = rng.pick([30000, 60000, 90000, 120000])
        const perHeap = rng.pick([50, 75, 100, 150])
        const offspring = loose / perHeap
        return {
          kind: 'numeric',
          prompt: `A dish holds ${loose.toLocaleString('en-US')} loose stem cells, and a heap needs ${perHeap} cells to
mature into a swimming offspring. At most how many offspring could one round produce?`,
          answer: offspring,
          unit: 'offspring',
          solution: `${loose.toLocaleString('en-US')} / ${perHeap} = ${num(offspring)}. In practice far fewer form,
because heaps are swept together unevenly and many cells are never collected.`,
        }
      },
    },
    {
      id: 'rounds-to-extinction',
      make(rng) {
        const parent = rng.pick([3000, 2500, 4000])
        const ratio = rng.pick([10, 20, 60])
        const floor = rng.pick([10, 20, 50])
        const rounds = Math.log(parent / floor) / Math.log(ratio)
        return {
          kind: 'numeric',
          prompt: `A parent of ${parent.toLocaleString('en-US')} cells makes offspring $1/${ratio}$ of its size, and the
same ratio holds each round. After how many rounds would an offspring fall below ${floor} cells (give the number of
rounds as a decimal)?`,
          answer: rounds,
          unit: 'rounds',
          solution: `Size after $n$ rounds is $${parent} / ${ratio}^n$. Setting that equal to ${floor} gives
$n = \\ln(${parent}/${floor})/\\ln ${ratio} \\approx$ ${num(rounds)}. Shrinking offspring, not energy or materials, is
what ends kinematic replication.`,
        }
      },
    },
    {
      id: 'anthrobot-distance',
      make(rng) {
        const speed = rng.pick([5, 10, 25, 50])
        const minutes = rng.pick([10, 30, 60, 120])
        const mm = (speed * minutes * 60) / 1000
        return {
          kind: 'numeric',
          prompt: `An anthrobot swims at ${speed} µm/s. How far does it travel in ${minutes} minutes, in millimetres?`,
          answer: mm,
          unit: 'mm',
          solution: `${speed} µm/s × ${minutes} × 60 s = ${num(speed * minutes * 60)} µm = ${num(mm)} mm.`,
        }
      },
    },
    {
      id: 'body-lengths',
      make(rng) {
        const speed = rng.pick([5, 10, 25, 50])
        const size = rng.pick([50, 100, 300, 500])
        const rate = speed / size
        return {
          kind: 'numeric',
          prompt: `An anthrobot ${size} µm across swims at ${speed} µm/s. What is its speed in body lengths per second?`,
          answer: rate,
          unit: 'body lengths/s',
          hint: `How many copies of the body would fit end to end along the distance travelled in one second?`,
          solution: `${speed}/${size} = ${num(rate)} body lengths per second. For comparison, the bacterium of Level 5
swims at tens of body lengths per second, and a swimming human manages about one.`,
        }
      },
    },
    {
      id: 'round-time',
      make(rng) {
        const sweeping = rng.pick([20, 24])
        const maturing = rng.pick([4, 5, 6])
        const total = sweeping / 24 + maturing
        const days = rng.pick([14, 21, 28])
        const rounds = days / total
        return {
          kind: 'numeric',
          prompt: `One replication round takes ${sweeping} hours of sweeping loose cells into heaps plus ${maturing}
days for a heap to mature into a swimmer. How many complete rounds fit into ${days} days?`,
          answer: rounds,
          unit: 'rounds',
          solution: `One round $= ${sweeping}/24 + ${maturing} =$ ${num(total)} days, so ${days} days allows
${num(rounds)} rounds. Parents live only 10 to 14 days, which is the other limit on the series.`,
        }
      },
    },
    {
      id: 'what-replication-is',
      make() {
        return {
          kind: 'choice',
          prompt: 'In what sense do xenobots "self-replicate"?',
          options: [
            'They push loose cells supplied in the dish into heaps that develop into new swimmers: copying by motion, using parts provided from outside, with no growth or cell division into offspring.',
            'They divide in two like bacteria, each half regrowing to full size.',
            'They copy their DNA into a new sphere, which then develops independently.',
            'They induce nearby frog embryos to produce more xenobots.',
          ],
          correct: 0,
          solution:
            'This is kinematic replication. It stops after one to four rounds because offspring are smaller than parents, and it needs an external supply of cells, so it does not multiply a population indefinitely.',
        }
      },
    },
    {
      id: 'no-genetic-edit',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does it matter that xenobots and anthrobots involve no genetic modification?',
          options: [
            'It shows that these bodies are built from behaviours the cells already have, so the genome does not uniquely determine the form a group of cells will take.',
            'It shows that the genome plays no role in what the cells do.',
            'It proves that cilia are not encoded by genes.',
            'It means the constructs are identical to the tissue they came from.',
          ],
          correct: 0,
          solution:
            'The same genome builds a frog, or a swimming ciliated sphere, depending on context. That is a statement about how much form the genome leaves open, not about the genome being irrelevant.',
        }
      },
    },
    {
      id: 'anthrobot-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the making of an anthrobot in order.',
          items: [
            'Take ciliated epithelial cells from an adult human airway, with no genetic modification',
            'Grow them in a gel for about two weeks so they form small clumps',
            'Release the clumps into a dish they cannot stick to',
            'The clumps turn inside out, so the cilia that would face the airway now face outwards',
            'Beating cilia drive the body through the fluid, in one of a few persistent styles of path',
          ],
          solution:
            'Each step is permissive rather than instructive: nothing tells the cells to make a swimmer, and the inversion of the tissue polarity is what converts a mucus-clearing machine into a means of locomotion.',
        }
      },
    },
  ],
  media: ['michael-levin-ted'],
  sources: [
    {
      title: 'Kriegman, Blackiston, Levin & Bongard (2020), "A scalable pipeline for designing reconfigurable organisms", PNAS 117:1853-1859',
      url: 'https://www.pnas.org/doi/10.1073/pnas.1910837117',
      detail:
        'Designs evolved in a physics engine, 100 independent evolutionary trials; built from pluripotent animal-cap cells of Xenopus laevis blastulae (epidermal lineages) plus cardiac progenitors as contractile tissue; material from five animal caps pooled per aggregate; tasks: locomotion, object manipulation, object transport, collective behaviour; self-repair including automatic closure of lacerations; concavities of 100 µm or greater stable; "days or weeks without additional nutrients".',
    },
    {
      title: 'University of Vermont press release, "Team builds the first living robots" (13 January 2020)',
      url: 'https://www.uvm.edu/news/story/team-builds-first-living-robots',
      detail:
        'Pictured organism 650-750 microns in diameter, "a bit smaller than a pinhead"; thousands of candidate designs over months of processing in a hundred independent runs; Bongard: "We sliced the robot almost in half and it stitches itself back up and keeps going"; "when they\'re done with their job after seven days, they\'re just dead skin cells".',
    },
    {
      title: 'Blackiston et al. (2021), "A cellular platform for the development of synthetic living machines", Science Robotics 6:eabf1571',
      url: 'https://www.gwern.net/doc/biology/2021-blackiston.pdf',
      detail:
        'Spheres of 3,026 ± 180 cells differentiating over 4 days into ciliated epithelium; fully differentiated diameters 487 ± 39 to 602 ± 30 µm; lifespan about 9-10 days, extendable beyond 90 days in Xenopus-specific medium; 42% of xenobots tested (n = 12) traversed a capillary (0.58 mm inner diameter) end to end; all individuals healed a wound within 15 min with no deaths; debris cleared into piles over 12 hours; evolutionary simulations run 500 generations; no neurons found in any of 24 individuals imaged; cilia arise through normal tissue patterning without genomic editing.',
    },
    {
      title: 'Kriegman, Blackiston, Levin & Bongard (2021), "Kinematic self-replication in reconfigurable organisms", PNAS 118:e2112672118',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8670470',
      detail:
        'Parents ≈3,000 cells; 12 organisms in a 60 mm dish with ≈60,000 dissociated stem cells; piles of at least 50 cells develop into ciliated offspring; parents active ≈20 h, piles mature over 5 d, one round ≈1 week, parents live ≈10-14 d; wild-type spheroids a maximum of two rounds (mean 1.2 ± 0.4 SD); AI-designed semitorus increased rounds by 250% (mean 3 ± 0.8 SD, max 4) and offspring diameter by 149%; embryos raised at 14 °C, trials at 20 °C; authors call the behaviour "kinematic self-replication", "absent from the donating organism but from every other known plant or animal", the machines "autonomous but partially functioning" and the behaviours "currently rudimentary".',
    },
    {
      title: 'Gumuskaya et al. (2023), "Motile living biobots self-construct from adult human somatic progenitor seed cells", Advanced Science 11(4), doi:10.1002/advs.202303575',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10811512/',
      detail:
        'Normal human bronchial epithelial cells from adult airway, no genetic editing; grown in Matrigel 14 days at 30,000 cells/mL with retinoic acid, released with dispase into a low-adhesion dish; motility from about day 7; apical-out cilia, motility reduced by ciliobrevin; diameters 30-500 µm (abstract; ≈20-300+ µm in the discussion); speeds 5-50 µm/s; four movement types with 30-second persistence 92.1% circular, 80.0% linear, 75.3% curvilinear, 39.6% eclectic; lifespan 45-60 days (abstract; 4-6 weeks in the discussion); superbots bridging a scratch in a human neuron sheet (scratches 400-1000 µm in the results, 150-500 µm in the Fig. 6 caption) closed the gap within 72 h at the bridge site only, density not different from native tissue (p = 0.37), 50% of 10 bridges stayed connected for all three days and all of those closed the gap; agarose left on scratches for 4 days induced no repair.',
    },
  ],
}
