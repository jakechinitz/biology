import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Free energy of one ATP in a cell, pN·nm (≈ 50 kJ/mol, as in l5-motor-principles). */
const ATP_PNNM = 83

export const kinesin: Topic = {
  id: 'l5-kinesin',
  level: 5,
  unit: 'motors',
  title: 'Kinesin: walking on microtubules',
  summary: 'Kinesin-1 walks hand over hand toward the plus end of a microtubule: 8 nm per ATP, about 100 steps a second (0.8 µm/s), about 100 steps per run, stalling near 6 pN. It is how a nerve cell supplies an axon a metre long.',
  prereqs: ['l5-motor-principles', 'l5-cytoskeleton'],
  minutes: 22,
  why: `Think of a walker filmed from the waist up. You can measure how far they travel and still miss what their
feet do. The same problem faced scientists watching kinesin carry cargo along a protein track.`,
  body: [
    {
      kind: 'text',
      md: `**See it first.** The clip below is real fluorescence footage. Kinesin molecules have been fused to **GFP**, the green
fluorescent protein from a jellyfish, so each molecule glows as a moving dot; the microtubules are stained in another
colour. The microscope uses **TIRF** (total internal reflection fluorescence), which lights only a layer less than about 200 nm
deep next to the glass, so single molecules stand out against a dark background. Each dot travels a few microns along a
microtubule and then lets go.`,
    },
    { kind: 'media', id: 'kinesin-gfp-tirf' },
    {
      kind: 'text',
      md: `**What kinesin is.** Kinesin-1, the founding member of the kinesin family, was discovered in 1985 by Ron Vale, Thomas
Reese and Michael Sheetz in cytoplasm squeezed out of the **squid giant axon**, a nerve fibre so wide (up to about a
millimetre) that its contents can be extruded and watched. The molecule has four chains: two **heavy chains**, each
ending in a motor domain or **head** that binds the microtubule and ATP, and two **light chains** that help grip cargo. The
heads are joined to a long coiled stalk by a short flexible strand of about 15 amino acids, the **neck linker**, and the
far end of the stalk holds the cargo, such as a vesicle (a membrane bubble of supplies). Kinesin-1 walks toward the
microtubule's **plus end**, which in an axon points away from the cell body.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Kinesin-1, single molecules: **8 nm** per step (the length of one tubulin dimer), **one ATP per step**, about
**800 nm/s** in vitro (about 2 µm/s in cells), so about **100 steps per second**; about **100 steps per run** (about 1 µm)
before letting go; stall force about **6 pN** (5-7 pN).`,
    },
    {
      kind: 'text',
      md: `**How it was measured.** Level 2 (*Single-molecule mechanics*) describes the method: one kinesin is attached to a
plastic bead held in an optical trap, a focused laser that acts as a spring of known stiffness. As the motor walks it drags
the bead off-centre, and the bead's position, read to a fraction of a nanometre, gives both the step and the force. In 1993
Svoboda, Schmidt, Schnapp and Block saw the steps: 8 nm, the spacing of tubulin dimers along a protofilament. In 1994
Svoboda and Block found that the motor kept moving against loads of up to 5-6 pN, with its speed falling roughly in a
straight line as the load grew.

Two refinements followed. Schnitzer and Block (1997) used the statistics of the waiting times between steps at low ATP to
show that each 8 nm step consumes exactly one ATP. And a **force clamp**, in which feedback moves the trap to keep the force
constant, let Visscher, Schnitzer and Block (1999) measure speed at fixed loads: the one-ATP-per-step coupling held across
loads, and load slowed a transition just after ATP binds.`,
    },
    {
      kind: 'text',
      md: `**Energy accounting.** At stall, each step does $6 \\times 8 = 48$ pN·nm of work. An ATP in a cell is worth about
83 pN·nm (*How a molecular motor works*), so kinesin converts about 60% of it. The thermodynamic ceiling, $83/8 \\approx
10$ pN, is not reached: pushed above about 7 pN, kinesin starts taking backward steps.`,
    },
    {
      kind: 'check',
      prompt: `A camera follows only the cargo. The cargo advances by equal steps. Can that movie tell you whether the
same motor head always leads? What would you track instead?`,
      explanation: `Both gaits can move the midpoint equally far each time. Follow just one head. If it alternates between
waiting and swinging past its partner, you should see a pause followed by a jump twice the size of a cargo
step.`,
    },
    {
      kind: 'text',
      md: `**Hand over hand, or inchworm?** Two ways to walk with two heads and 8 nm steps:

- **Inchworm:** the same head always leads; each head moves 8 nm every step.
- **Hand over hand:** the heads swap the lead, like feet. The rear head swings past the front one and lands 16 nm ahead,
  so each head moves 16 nm every *other* step and stays put in between, while the middle of the molecule advances 8 nm.

Yildiz, Tomishige, Vale and Selvin settled it in 2004 by attaching a single dye molecule to one head and locating it to
within about 2 nm in each frame. The dye moved in steps of $17.3 \\pm 3.3$ nm, alternating with pauses of 0 nm, while the
molecule's centre advanced 8.3 nm per ATP: hand over hand.`,
    },
    {
      kind: 'text',
      md: `**How the heads take turns.** A rough cycle, starting with one head bound to the microtubule with no nucleotide,
and the other head detached just behind it, holding ADP:

1. The bound head binds ATP. Its neck linker snaps onto the head and points toward the plus end, which swings the detached
   head forward.
2. The swung head is carried toward the next binding site 16 nm ahead partly by the linker and partly by diffusion: a power
   stroke and a ratchet together.
3. It binds the microtubule and releases its ADP. With both heads briefly bound, the head behind hydrolyses its ATP,
   releases phosphate and lets go, keeping its ADP.
4. The molecule is back in the starting state one step further on, with the heads' roles exchanged: the new front head
   waits for the next ATP.

The heads are kept out of step by strain through the linkers: a head cannot finish its cycle until its partner has bound,
which is why kinesin rarely lets go and takes about 100 steps per run.`,
    },
    { kind: 'media', id: 'microtubule-gliding-assay' },
    {
      kind: 'text',
      md: `The clip above is real footage of the opposite arrangement, a **gliding assay**: motors are stuck to a glass slide by
their tails and the microtubules are pushed across them. It was one of the first ways motors were studied, and it shows that
the motor needs nothing but its track and ATP.`,
    },
    {
      kind: 'text',
      md: `**Why axons need it.** A nerve cell's **axon**, the cable that carries its signals, can be a metre or more long,
yet almost all proteins are made in the cell body. Diffusion over a metre would take a protein about 500 years (Level 0).
Instead, vesicles and organelles (membrane-wrapped compartments such as mitochondria) ride on motors:

| Kind of transport | Speed | Time to travel 1 m |
|---|---|---|
| Fast transport of vesicles (kinesin) | 50-400 mm/day | about 2.5-20 days |
| Slow transport of cytoskeleton and soluble proteins | 0.1-8 mm/day | months to decades |
| Diffusion of a protein | | about 500 years |

A single kinesin runs only about a micron before letting go, a millionth of the trip. Cargoes carry several motors and rebind
quickly, so the journey is millions of short runs. Mutations in kinesins and in dynein, the motor that brings cargo back
toward the cell body (next topics), cause rare nerve diseases.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Kinesin" is a family, not a single protein: mammals have over 40, in at least 14 families. Some walk toward the minus
end, some do not walk at all but chew microtubule ends to make them shrink, and some build the spindle. The numbers here are
for kinesin-1, the conventional cargo carrier.`,
    },
  ],
  worked: {
    problem: `A vesicle must travel 1 m down an axon in the sciatic nerve (the nerve that runs from the spine down the leg), carried at kinesin's speed in cells, about 2 µm/s. How long
does the trip take, how many 8 nm steps does it require, and how much energy (in joules) do those steps cost at one ATP
(83 pN·nm) each?`,
    steps: [
      'Time: $1\\ \\text{m} = 10^6$ µm, so $10^6/2 = 5 \\times 10^5$ s, about 5.8 days.',
      'Steps: $10^9\\ \\text{nm}/8\\ \\text{nm} = 1.25 \\times 10^8$, one ATP each.',
      'Energy: $1.25 \\times 10^8 \\times 83 \\times 10^{-21}$ J $\\approx 1.0 \\times 10^{-11}$ J for one motor.',
    ],
    answer: `About six days and 125 million ATP, roughly $10^{-11}$ J: a tiny cost, and a journey that diffusion could never
make. Real cargoes carry several motors, so they use several times as much ATP, still negligible for the cell.`,
  },
  problems: [
    {
      id: 'step-rate',
      make(rng) {
        const v = rng.pick([200, 400, 600, 800, 1000, 2000])
        const n = v / 8
        return {
          kind: 'numeric',
          prompt: `A kinesin moves at ${v} nm/s with 8 nm steps. How many steps, and so how many ATP, does it use per second?`,
          answer: n,
          unit: 'steps/s',
          solution: `$${v}/8 =$ ${num(n)} steps per second, one ATP each.`,
        }
      },
    },
    {
      id: 'run-time',
      make(rng) {
        const steps = rng.pick([50, 100, 150, 200])
        const v = rng.pick([400, 800, 1000])
        const L = (steps * 8) / 1000
        const t = (steps * 8) / v
        return {
          kind: 'numeric',
          prompt: `A kinesin takes ${steps} steps of 8 nm on average before releasing its microtubule, moving at ${v} nm/s. How long
does a typical run last, in seconds?`,
          answer: t,
          unit: 's',
          solution: `Run length $= ${steps} \\times 8 = ${steps * 8}$ nm $= ${fmt(L)}$ µm. Time $= ${steps * 8}/${v} \\approx$ ${num(t)} s.`,
        }
      },
    },
    {
      id: 'axon-trip',
      make(rng) {
        const Lcm = rng.pick([1, 10, 50, 100])
        const mmDay = rng.pick([50, 100, 200, 400])
        const days = (Lcm * 10) / mmDay
        return {
          kind: 'numeric',
          prompt: `Fast axonal transport moves a vesicle at ${mmDay} mm per day. How many days does it take to cover an axon ${Lcm} cm long?`,
          answer: days,
          unit: 'days',
          hint: `Mark off ten millimetres for every centimetre of the journey. Now the daily distance uses the same ruler.`,
          solution: `$${Lcm}$ cm $= ${Lcm * 10}$ mm; $${Lcm * 10}/${mmDay} =$ ${num(days)} days. (In µm/s, ${mmDay} mm/day is $${mmDay} \\times 10^3/86{,}400 \\approx ${fmt((mmDay * 1000) / 86400)}$ µm/s.)`,
        }
      },
    },
    {
      id: 'atp-per-trip',
      make(rng) {
        const Lmm = rng.pick([1, 10, 100, 1000])
        const n = (Lmm * 1e6) / 8
        return {
          kind: 'numeric',
          prompt: `How many ATP does a single kinesin hydrolyse carrying cargo ${Lmm} mm along an axon, at one ATP per 8 nm step?`,
          answer: n,
          unit: 'ATP',
          solution: `$${fmt(Lmm)}$ mm $= ${fmt(Lmm * 1e6)}$ nm; $/8 =$ ${num(n)} ATP.`,
        }
      },
    },
    {
      id: 'loaded-speed',
      make(rng) {
        const v0 = rng.pick([600, 800, 1000])
        const Fs = rng.pick([5, 6, 7])
        const F = rng.pick([1, 2, 3, 4])
        const v = v0 * (1 - F / Fs)
        return {
          kind: 'numeric',
          prompt: `Suppose a kinesin's speed falls in a straight line from ${v0} nm/s with no load to zero at a stall force of ${Fs} pN. How fast
does it walk against ${F} pN, in nm/s?`,
          answer: v,
          unit: 'nm/s',
          solution: `$v = v_0(1 - F/F_s) = ${v0} \\times (1 - ${F}/${Fs}) \\approx$ ${num(v)} nm/s.`,
        }
      },
    },
    {
      id: 'work-fraction',
      make(rng) {
        const F = rng.pick([2, 3, 4, 5, 6])
        const eff = (F * 8) / ATP_PNNM
        return {
          kind: 'numeric',
          prompt: `A kinesin takes 8 nm steps against a ${F} pN load, one ATP (worth ${ATP_PNNM} pN·nm) per step. What percentage of the ATP's free
energy becomes work?`,
          answer: eff * 100,
          unit: '%',
          solution: `$${F} \\times 8 = ${F * 8}$ pN·nm per step; $${F * 8}/${ATP_PNNM} \\approx$ ${num(eff * 100)}%.`,
        }
      },
    },
    {
      id: 'dye-steps',
      make() {
        return {
          kind: 'choice',
          prompt: 'A dye on one head of kinesin is tracked as the molecule takes 8 nm steps. Which record would show hand-over-hand walking?',
          options: [
            'The dye alternately jumps about 16 nm and stays still, while the molecule as a whole advances 8 nm per step.',
            'The dye moves 8 nm at every step, exactly in time with the molecule.',
            'The dye moves 4 nm at every step, half the molecule’s step.',
            'The dye moves backward 8 nm and forward 16 nm on alternate steps.',
          ],
          correct: 0,
          solution: `In hand-over-hand walking the heads swap the lead, so a given head moves twice the centre's step (16 nm) every other step.
An inchworm would show 8 nm steps every time. Yildiz and colleagues saw $17.3 \\pm 3.3$ nm alternating with 0 nm.`,
        }
      },
    },
    {
      id: 'why-many-motors',
      make() {
        return {
          kind: 'choice',
          prompt: 'A single kinesin-1 runs about 1 µm before letting go. How does a vesicle still reach the end of a 1 m axon?',
          options: [
            'Vesicles carry several motors and rebind to microtubules quickly, so the trip is millions of short runs joined together.',
            'After letting go, the vesicle coasts the rest of the way on its momentum.',
            'Diffusion carries the vesicle between runs, which is fast over a metre.',
            'Kinesin runs much farther in axons, about a metre, because axonal microtubules are longer.',
          ],
          correct: 0,
          solution: `At low Reynolds number there is no coasting, and diffusion over a metre takes centuries. Teams of motors and fast rebinding
turn micron-long runs into a metre-long journey.`,
        }
      },
    },
    {
      id: 'cycle-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Order the events in one step of kinesin, starting with one head bound to the microtubule and the other detached behind it.',
          items: [
            'The bound head binds ATP and its neck linker snaps forward',
            'The detached head is swung forward and searches for the next site 16 nm ahead',
            'The new front head binds the microtubule and releases ADP',
            'The head now behind hydrolyses its ATP, releases phosphate and lets go',
          ],
          solution: 'ATP binding docks the neck linker; the trailing head swings and diffuses forward; it binds and releases ADP; the head left behind finishes hydrolysis and detaches, ready for the next cycle.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Kinesin',
      url: 'https://en.wikipedia.org/wiki/Kinesin',
      detail: 'Discovered 1985 (Vale, Reese & Sheetz) from squid giant axon extrusions; kinesin-1 is two heavy and two light chains; one ATP per step; more than 40 kinesins in mammals in at least 14 families; stepping cycle: trailing head releases phosphate and detaches, leading head binds ATP and its neck linker docks, swinging the unbound trailing head forward, which releases ADP and binds as the new leading head.',
    },
    {
      title: 'Svoboda, Schmidt, Schnapp & Block, "Direct observation of kinesin stepping by optical trapping interferometry", Nature 365, 721 (1993)',
      url: 'https://www.nature.com/articles/365721a0',
      detail: 'Discrete 8 nm steps.',
    },
    {
      title: 'Svoboda & Block, "Force and velocity measured for single kinesin molecules", Cell 77, 773 (1994)',
      url: 'https://repository.cshl.edu/id/eprint/31472/',
      detail: 'Moved against loads up to 5-6 pN; velocity decreased linearly with force.',
    },
    {
      title: 'Schnitzer & Block, "Kinesin hydrolyses one ATP per 8-nm step", Nature 388, 386 (1997)',
      url: 'https://ideas.repec.org/a/nat/nature/v388y1997i6640d10.1038_41111.html',
      detail: 'One ATP per 8 nm step from step-interval statistics; ≈ 100 steps before release.',
    },
    {
      title: 'Visscher, Schnitzer & Block, "Single kinesin molecules studied with a molecular force clamp", Nature 400, 184 (1999)',
      url: 'https://ideas.repec.org/a/nat/nature/v400y1999i6740d10.1038_22146.html',
      detail: 'Force clamp; one hydrolysis per 8 nm across loads; stall force depends on ATP; load-dependent transition affecting ATP binding.',
    },
    {
      title: 'Yildiz, Tomishige, Vale & Selvin, "Kinesin walks hand-over-hand", Science 303, 676 (2004)',
      url: 'https://ui.adsabs.harvard.edu/abs/2004Sci...303..676Y/abstract',
      detail: 'Labelled head steps 17.3 ± 3.3 nm alternating with 0 nm; dye localised to within 2 nm; centre of mass 8.3 nm per ATP.',
    },
    {
      title: 'Rice et al., "A structural change in the kinesin motor protein that drives motility", Nature 402, 778 (1999)',
      url: 'https://www.scripps.edu/milligan/abstracts/ra01.html',
      detail: 'Neck linker ≈ 15 amino acids docks toward the plus end when kinesin binds microtubule and ATP; becomes mobile after phosphate release.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do molecular motors move on cytoskeletal filaments?"',
      url: 'https://book.bionumbers.org/how-fast-do-molecular-motors-move-on-cytoskeletal-filaments/',
      detail: 'Kinesin 800 nm/s in vitro, ≈ 2000 nm/s in vivo; 8 nm steps; ≈ 100 steps/s; released after ≈ 100 steps; one ATP per step.',
    },
    {
      title: 'BioNumbers BNID 109127: kinesin stall force',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109127',
      detail: '≈ 6 pN.',
    },
    {
      title: 'BioNumbers BNID 112209: unitary stall forces',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112209',
      detail: 'Kinesins ≈ 5-7 pN.',
    },
    {
      title: 'BioNumbers BNID 112202: load at which kinesin walks backwards',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112202',
      detail: 'Above ≈ 7 pN.',
    },
    {
      title: 'Wikipedia: Axonal transport',
      url: 'https://en.wikipedia.org/wiki/Axonal_transport',
      detail: 'Fast anterograde 50-400 mm/day; slow < 8 mm/day (SCa 0.1-1, SCb up to 6); kinesin anterograde, dynein retrograde; kinesin and dynein mutations cause rare diseases.',
    },
    {
      title: 'Wikipedia: Axon',
      url: 'https://en.wikipedia.org/wiki/Axon',
      detail: 'Some axons extend up to one metre or more; squid giant axon close to 1 mm in diameter.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'Diffusion over the length of long axons is hopeless; used in the Level 0 diffusion topic (≈ 500 years over 1 m at 10 µm²/s).',
    },
    {
      title: 'Wikipedia: Total internal reflection fluorescence microscope',
      url: 'https://en.wikipedia.org/wiki/Total_internal_reflection_fluorescence_microscope',
      detail: 'Observes a thin region, usually less than 200 nm; evanescent field penetrates ≈ 100 nm.',
    },
    {
      title: 'Wikipedia: Green fluorescent protein',
      url: 'https://en.wikipedia.org/wiki/Green_fluorescent_protein',
      detail: 'GFP first isolated from the jellyfish Aequorea victoria.',
    },
  ],
  media: ['kinesin-walking-graham-johnson', 'ron-vale-molecular-motors-1'],
}
