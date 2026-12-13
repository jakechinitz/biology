import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Secretory rate constants for VSVG-GFP in COS cells, per minute (Hirschberg et al. 1998). */
const ER_EXIT = 0.0284
const GOLGI_EXIT = 0.0303
/** Nuclear pores counted in the HeLa nuclei used by Ribbeck & Görlich (2001). */
const PORES_HELA = 2770

export const intracellularTransport: Topic = {
  id: 'l5-intracellular-transport',
  level: 5,
  unit: 'cells-move',
  title: 'Shipping inside the cell',
  summary:
    'Proteins made in the ER reach the surface in about an hour, riding vesicles that SNARE proteins fuse at the right address; nuclear pores pass about 1000 cargoes a second each; and in a metre-long axon only motors make delivery possible.',
  prereqs: ['l5-kinesin', 'l5-membrane-mechanics'],
  minutes: 22,
  why: `A eukaryotic cell is a city of compartments, and most proteins are made far from where they work. Insulin has to
leave the cell, a receptor has to reach the surface, a transcription factor (a protein that switches genes on) has to get
into the nucleus, and a neuron has to supply a synapse (its junction with the next cell) a metre away. This topic follows the main shipping routes, the machines that make sure parcels
are delivered to the right door, and the numbers that show why diffusion alone could never do the job.`,
  body: [
    {
      kind: 'text',
      md: `**What the roads look like.** Long-distance traffic in animal cells runs on microtubules, carried by kinesin outward
and dynein inward (the previous topics). The clip below is real microscopy: single kinesin molecules tagged with green
fluorescent protein moving along microtubules. Each moving spot is one motor of the kind that hauls vesicles in cells.`,
    },
    { kind: 'media', id: 'kinesin-gfp-tirf' },
    {
      kind: 'text',
      md: `**The secretory pathway.** Proteins destined for the surface or for export are made by ribosomes (the protein-building
machines) sitting on the **endoplasmic reticulum** (ER), a network of membrane sheets and tubes that fills much of the
cytoplasm. From there they travel:

1. **ER to Golgi**, in small vesicles. The **Golgi apparatus** is a stack of flattened membrane sacs that modifies and sorts
   proteins.
2. **Through the Golgi**, from one face of the stack to the other.
3. **Golgi to plasma membrane** (the cell's outer membrane), in carriers that ride microtubules and then fuse with it.

Watching a viral membrane protein tagged with green fluorescent protein (VSVG-GFP) in COS cells (a cell line from monkey
kidney), Hirschberg and colleagues measured each
step as a first-order process: the protein left the ER at about **2.8% per minute** and left the Golgi for the surface at
about **3.0% per minute**. A first-order process with rate $k$ has a mean waiting time $1/k$, so each stage holds a
protein for roughly **35 minutes** on average. The carriers leaving the Golgi moved along microtubules at up to
**2.7 µm/s**.`,
    },
    {
      kind: 'text',
      md: `**Finding the right door: SNAREs.** A vesicle fuses only with its intended target, and the core of that specificity
and of fusion itself is the **SNARE** proteins. A v-SNARE on the vesicle and t-SNAREs on the target membrane each carry
a helix of 60-70 amino acids; matching partners twist together into a **four-helix bundle**, zipping from their tips toward
the two membranes and hauling them together until they merge. Mammals have dozens of SNAREs, which together with other
targeting proteins help label each compartment.

Single-molecule pulling measurements put numbers on it:

- one SNARE complex releases about **65 kT** as it zips completely;
- its final stage delivers about **36 kT** to the fusing membranes, against a fusion barrier estimated at over 40 kT;
- the zippering bundle can pull with an average of about **14-17 pN**.

After fusion an ATP-driven machine (NSF with its partner α-SNAP) pulls the spent complex apart so its parts can be reused.
Botulinum and tetanus toxins are enzymes that cut specific SNAREs; at a nerve ending that stops transmitter release, which
is why they paralyse.

Randy Schekman (who found yeast mutants and genes for each step of the secretory pathway), James Rothman (who worked out the
molecular machinery of vesicle fusion; he is an author of the SNARE pulling study above) and Thomas Südhof (who identified
synaptotagmin, the calcium sensor that triggers fusion at nerve endings) shared the **2013 Nobel Prize** "for their discoveries of machinery
regulating vesicle traffic".`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `ER exit about **3% per minute**, Golgi exit about **3% per minute**: an hour or so from ER to surface. Post-Golgi
carriers up to **2.7 µm/s**. One SNARE complex: about **65 kT** released, about **15 pN** of pull.`,
    },
    {
      kind: 'check',
      prompt: `A fluorescent pulse marks a batch of cargo. Half has left a compartment after one interval. If each
remaining parcel has the same constant chance per minute of leaving, how much is left after another equal
interval?`,
      explanation: `Half of the remaining half, or a quarter of the original pulse. A constant chance of exit removes a fixed
fraction of what is still there. The second interval starts with fewer parcels.`,
    },
    {
      kind: 'text',
      md: `**The nuclear border crossing.** The nucleus is wrapped in a double membrane pierced by **nuclear pore complexes**
(NPCs), huge channels about **120 nm** across, made in mammals of about 1000 protein molecules of about 30 kinds, with a
mass around 120 MDa (a dalton is the mass of a hydrogen atom). A vertebrate nucleus has a few thousand of them: Ribbeck and
Görlich counted about **2770** in the HeLa nuclei they used (HeLa, a human cancer cell line grown in labs since 1951), in
line with 2000-4000 expected as a nucleus doubles its pores between one division and the next.

The pore is filled with disordered protein chains rich in phenylalanine-glycine (FG) repeats, which form a selective mesh.
Small molecules pass freely, but objects above roughly 20-40 kDa are held back unless a **transport receptor** (an
importin or exportin) that can dissolve into the FG mesh carries them through. Using purified receptors, Ribbeck and
Görlich found a single pore can pass on the order of **1000 translocations per second** (about 800 transportin receptors or
2500 dimers of the small carrier NTF2 per second), a mass flow approaching **100 MDa per second**.`,
    },
    {
      kind: 'text',
      md: `**Why motors, not diffusion, over long distances.** From Level 0, diffusion time grows with the square of distance.
A vesicle with $D \\approx 1$ µm²/s, a typical value for large objects in cytoplasm, needs $L^2/2D$ to diffuse a distance
$L$ in one dimension. Some axons are on the order of a metre long:

| Mode | Speed | Time to cover 1 m |
|---|---|---|
| Diffusion, $D = 1$ µm²/s | none (time $\\propto L^2$) | about ${fmt(1e12 / 2 / 3.156e7, 2)} years |
| Slow axonal transport (cytoskeleton proteins) | 0.1-8 mm/day | about 4 months to 27 years |
| Fast axonal transport (vesicles) | 50-400 mm/day | 2.5-20 days |
| Fast retrograde (dynein, toward the cell body) | about 2 µm/s | about 6 days |

Only motors make a metre-long cell possible, and even then the slowest components take years to arrive. Defects in axonal
transport, from mutations in kinesin or dynein, cause rare neurodegenerative diseases.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Transport inside a cell is three problems solved by three kinds of machine: **motors** for distance, **SNAREs** (with
other targeting proteins) for address and fusion, and **gated pores** for crossing into the nucleus. Diffusion handles
everything under a few microns; beyond that, something has to carry the cargo.`,
    },
    {
      kind: 'text',
      md: `The animation below (a drawing, much less crowded than a real cell) shows kinesin carrying a vesicle along a
microtubule inside a white blood cell. The same release and fusion of vesicles, triggered by calcium, is how neurons talk
(*The chemical synapse*, Level 7).`,
    },
    { kind: 'media', id: 'inner-life-of-the-cell' },
  ],
  worked: {
    problem: `Suppose a motor neuron's axon is 1 m long, running from the spinal cord to the foot. How long would a vesicle take to get there
by diffusion ($D = 1$ µm²/s, one dimension), by fast axonal transport at 400 mm/day, and by slow transport at 1 mm/day?`,
    steps: [
      `Diffusion: $t = L^2/2D = (10^6\\ \\text{µm})^2 / (2 \\times 1) = 5 \\times 10^{11}$ s. A year is about $3.16 \\times 10^7$ s, so this is about ${fmt(5e11 / 3.156e7, 2)} years.`,
      'Fast transport: $1000$ mm $/ 400$ mm per day $= 2.5$ days.',
      'Slow transport: $1000$ mm $/ 1$ mm per day $= 1000$ days, about 2.7 years.',
    ],
    answer: `About sixteen thousand years by diffusion, two and a half days by fast transport, nearly three years for slowly
carried cytoskeletal proteins. This is why nerve cells depend on motors, and why the slow component limits how quickly a
damaged axon can be rebuilt.`,
  },
  problems: [
    {
      id: 'axon-transport-time',
      make(rng) {
        const L = rng.pick([0.1, 0.5, 1])
        const speed = rng.pick([0.5, 2, 50, 200, 400])
        const days = (L * 1000) / speed
        return {
          kind: 'numeric',
          prompt: `Cargo moves down an axon ${L} m long at ${speed} mm per day. How many days does it take to reach the end?`,
          answer: days,
          unit: 'days',
          solution: `${L} m $= ${L * 1000}$ mm; $${L * 1000} / ${speed} =$ ${num(days)} days.`,
        }
      },
    },
    {
      id: 'diffusion-vs-motor',
      make(rng) {
        const L = rng.pick([10, 100, 1000])
        const D = rng.pick([0.1, 1, 10])
        const v = rng.pick([0.5, 1, 2])
        const ratio = (L * L) / (2 * D) / (L / v)
        return {
          kind: 'numeric',
          prompt: `A vesicle must travel ${L} µm. By diffusion in one dimension with $D = ${D}$ µm²/s it takes about $L^2/2D$; carried by a
motor at ${v} µm/s it takes $L/v$. How many times longer does diffusion take?`,
          answer: ratio,
          unit: '×',
          solution: `Diffusion: $${L}^2/(2 \\times ${D}) = ${fmt((L * L) / (2 * D))}$ s. Motor: $${L}/${v} = ${fmt(L / v)}$ s. Ratio ${num(ratio)}.
The ratio is $Lv/2D$: it grows in proportion to distance, so diffusion wins only over short trips.`,
        }
      },
    },
    {
      id: 'er-residence',
      make(rng) {
        const which = rng.pick(['ER', 'Golgi'] as const)
        const k = which === 'ER' ? ER_EXIT : GOLGI_EXIT
        const t = rng.pick([10, 20, 30, 60])
        const remaining = 100 * Math.exp(-k * t)
        return {
          kind: 'numeric',
          prompt: `A secretory protein leaves the ${which} as a first-order process at ${fmt(k * 100)}% per minute ($k = ${k}$ per min).
What percentage of a pulse of it is still in the ${which} after ${t} minutes? (Fraction remaining $= e^{-kt}$.)`,
          answer: remaining,
          unit: '%',
          tolerance: 0.03,
          hint: `Start with a fraction of 1. Apply the exponential decay, then convert the remaining fraction to a percentage.`,
          solution: `$e^{-${k} \\times ${t}} = e^{-${fmt(k * t)}} \\approx ${fmt(remaining / 100)}$, so ${num(remaining)}% remains. The mean time spent there is $1/k \\approx ${fmt(1 / k)}$ min.`,
        }
      },
    },
    {
      id: 'mean-residence',
      make(rng) {
        const pct = rng.pick([1.5, 2.8, 3, 5])
        const t = 100 / pct
        return {
          kind: 'numeric',
          prompt: `A protein leaves a compartment at ${pct}% per minute, as a first-order process. What is its mean residence time there,
in minutes?`,
          answer: t,
          unit: 'min',
          solution: `$k = ${fmt(pct / 100)}$ per min; mean time $= 1/k \\approx$ ${num(t)} min.`,
        }
      },
    },
    {
      id: 'nuclear-flux',
      make(rng) {
        const pores = rng.pick([2000, PORES_HELA, 4000])
        const rate = rng.pick([100, 500, 1000])
        const total = pores * rate
        return {
          kind: 'numeric',
          prompt: `A nucleus has ${pores} pores, each passing ${rate} cargo-carrying receptors per second. How many translocations per
second is that for the whole nucleus?`,
          answer: total,
          unit: 'per s',
          solution: `$${pores} \\times ${rate} =$ ${num(total)} per second.`,
        }
      },
    },
    {
      id: 'snare-count',
      make(rng) {
        const barrier = rng.pick([40, 60, 80, 100])
        const perComplex = 36
        const n = barrier / perComplex
        return {
          kind: 'numeric',
          prompt: `Suppose each SNARE complex delivers about ${perComplex} kT to a fusing pair of membranes in its final zippering
stage. If a fusion barrier were ${barrier} kT, how many complexes' worth of energy would it take (as a decimal)?`,
          answer: n,
          unit: 'complexes',
          solution: `$${barrier} / ${perComplex} \\approx$ ${num(n)}. In reality more than one complex often assembles at a fusion site, but a single one supplies energy of the right order.`,
        }
      },
    },
    {
      id: 'size-limit',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does a 100 kDa protein need an importin to enter the nucleus while a small metabolite does not?',
          options: [
            'The FG-repeat mesh in the pore lets small molecules through but holds back objects above roughly 20-40 kDa unless a receptor that can dissolve into the mesh carries them.',
            'The nuclear membrane is a lipid bilayer that only small molecules can cross by dissolving in it.',
            'Large proteins are too slow to diffuse to the pores without a motor.',
            'Importins pump proteins against their concentration gradient using ATP at the pore.',
          ],
          correct: 0,
          solution: 'The pore is the only way through. Its disordered FG mesh acts as a selective filter that transport receptors can enter and leave.',
        }
      },
    },
    {
      id: 'toxin',
      make() {
        return {
          kind: 'choice',
          prompt: 'Botulinum toxin paralyses muscles. What does it do?',
          options: [
            'It cuts SNARE proteins in nerve endings, so vesicles of transmitter cannot fuse and nothing is released.',
            'It blocks the receptors on muscle cells so that transmitter cannot bind.',
            'It stops kinesin carrying vesicles down the axon.',
            'It dissolves the lipid membranes of synaptic vesicles.',
          ],
          correct: 0,
          solution: 'Botulinum and tetanus toxins are proteases that cleave particular SNAREs, blocking fusion of transmitter vesicles.',
        }
      },
    },
    {
      id: 'secretory-route',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the route of a secreted protein in order.',
          items: [
            'Made by ribosomes on the endoplasmic reticulum',
            'Carried in vesicles from the ER to the Golgi',
            'Modified and sorted through the Golgi stack',
            'Carried along microtubules to the plasma membrane',
            'v-SNAREs and t-SNAREs zip together and the carrier fuses',
          ],
          solution: 'ER → Golgi → carrier → fusion with the plasma membrane. Each stage holds the protein for tens of minutes.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Hirschberg et al., "Kinetic analysis of secretory protein traffic and characterization of Golgi to plasma membrane transport intermediates in living cells", J. Cell Biol. 143:1485 (1998)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2132993',
      detail: 'VSVG-GFP in COS cells: ER exit 2.84 ± 0.20% per minute; Golgi to plasma membrane 3.03 ± 0.26% per minute; post-Golgi carriers up to 2.7 µm/s along microtubules.',
    },
    {
      title: 'Wikipedia, "SNARE (protein)"',
      url: 'https://en.wikipedia.org/wiki/SNARE_(protein)',
      detail: 'SNARE motif of 60-70 amino acids; trans-SNARE complex a four-helix bundle; more than 60 members in mammals and plants; NSF and α-SNAP disassemble using ATP; botulinum and tetanus toxins cleave SNAREs.',
    },
    {
      title: 'Gao et al., "Single reconstituted neuronal SNARE complexes zipper in three distinct stages", Science 337:1340 (2012)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3677750',
      detail: 'SNARE assembly outputs 65 ± 6 kBT; final stage delivers 36 kBT to fusion; fusion barrier estimated over 40 kBT; equilibrium force 17 pN; average force ≈14 pN during fusion.',
    },
    {
      title: 'Nobel Prize in Physiology or Medicine 2013, summary',
      url: 'https://www.nobelprize.org/prizes/medicine/2013/summary/',
      detail: 'Rothman, Schekman and Südhof, "for their discoveries of machinery regulating vesicle traffic, a major transport system in our cells".',
    },
    {
      title: 'Ribbeck & Görlich, "Kinetic analysis of translocation through nuclear pore complexes", EMBO J. 20:1320 (2001)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC145537/',
      detail: 'Rates of the order of 10³ translocations per NPC per second; ≈800 transportin or 2500 NTF2 dimers per second; mass flow nearly 100 MDa/s; HeLa nuclei with ≈2770 NPCs (2000 in G1, 4000 in G2); passive diffusion restricted above 20-40 kDa.',
    },
    {
      title: 'Wikipedia, "Nuclear pore"',
      url: 'https://en.wikipedia.org/wiki/Nuclear_pore',
      detail: 'Mammalian NPC ≈120-124 MDa, ≈30 distinct proteins, ≈1000 protein molecules; ≈120 nm diameter; ≈2000 NPCs in a vertebrate nucleus; FG repeats; up to 1000 translocations per second.',
    },
    {
      title: 'Wikipedia, "Axonal transport"',
      url: 'https://en.wikipedia.org/wiki/Axonal_transport',
      detail: 'Fast vesicular transport 50-400 mm/day; slow transport below 8 mm/day (slow component a 0.1-1 mm/day); fast retrograde ≈2 µm/s; some axons on the order of metres; transport defects in neurodegenerative disease.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "What are the time scales for diffusion in cells?"',
      url: 'https://book.bionumbers.org/what-are-the-time-scales-for-diffusion-in-cells/',
      detail: 'Large proteins and complexes in cytoplasm ≈1 µm²/s.',
    },
    {
      title: 'Wikipedia, "HeLa"',
      url: 'https://en.wikipedia.org/wiki/HeLa',
      detail: 'Human cell line derived in 1951 from cervical cancer cells of Henrietta Lacks.',
    },
    {
      title: 'Wikipedia, "COS cells"',
      url: 'https://en.wikipedia.org/wiki/COS_cells',
      detail: 'Fibroblast-like cell lines from African green monkey kidney.',
    },
    {
      title: 'Wikipedia: "Randy Schekman", "Thomas C. Südhof", "James Rothman"',
      url: 'https://en.wikipedia.org/wiki/Randy_Schekman',
      detail: 'Schekman: yeast sec mutants and genes of the secretory pathway, COPII coat; Südhof: synaptotagmin as the calcium sensor for vesicle fusion; Rothman: Kavli Prize 2010 for the molecular basis of neurotransmitter release.',
    },
  ],
  media: ['kinesin-gfp-tirf', 'inner-life-of-the-cell'],
}
