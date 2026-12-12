import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Rayleigh lateral resolution, nm. */
const rayleigh = (nm: number, NA: number) => (0.61 * nm) / NA

export const expansion: Topic = {
  id: 'l2-expansion',
  level: 2,
  unit: 'beyond-the-limit',
  title: 'Expansion microscopy',
  summary: 'Anchor the labels to a swellable gel, digest the tissue and add water: the specimen grows about 4.5-fold (or about 16 to 20-fold in rounds), so an ordinary microscope resolves 70 nm, then 20 nm.',
  prereqs: ['l2-super-resolution'],
  minutes: 18,
  why: `Super-resolution microscopes beat diffraction with clever photophysics and expensive optics. Expansion microscopy
leaves the microscope alone and makes the specimen bigger instead, pulling labelled molecules apart until an ordinary
microscope can resolve them. It has become one of the main routes to nanoscale images of whole tissues, and now a
candidate for tracing every wire in a piece of brain, the **connectomics** problem (mapping every connection between
nerve cells) of Levels 2 and 7.`,
  body: [
    {
      kind: 'text',
      md: `Draw two dots close together on a deflated balloon with a felt pen, then blow the balloon up: the dots move apart,
and a pattern too fine to make out becomes easy to read. Expansion microscopy does this to a piece of tissue.

The diffraction limit is a limit on the *spacing* of things in the specimen. If two molecules 60 nm apart could be
moved 270 nm apart without changing anything else, a conventional microscope would show them as two. In 2015 Fei Chen,
Paul Tillberg and Edward Boyden at MIT did exactly that, by building a swellable polymer inside a fixed (chemically
preserved) specimen and letting it swell. The polymer is a **gel**: a sparse net of long chains holding a great deal of
water, like the absorbent crystals in a disposable nappy, which swell to many times their size when wet.`,
    },
    {
      kind: 'text',
      md: `The recipe has four steps:

1. **Label.** Stain the fixed cells or tissue with fluorescent antibodies or dyes, as for any fluorescence image.
2. **Link.** Soak the specimen in monomers (sodium acrylate, the water-loving salt in nappy gel, with acrylamide and a
   **crosslinker**, a molecule that ties neighbouring chains together into a net) and polymerise them (join them into long
   chains) into a dense gel that fills every space, with the labels chemically anchored to the polymer chains.
3. **Digest.** Break down the tissue with a protease, so it no longer holds itself together.
4. **Expand.** Put the gel in pure water. It swells evenly in all directions, carrying the anchored labels apart.

The gel swells because it is a **polyelectrolyte**: each acrylate unit carries a negative charge balanced by a sodium ion.
In pure water electrical neutrality keeps those ions inside with the fixed charges, so the gel holds far more dissolved
particles than the water around it, and water flows in by **osmosis** (water's net movement across a barrier toward the
side with more dissolved particles, the same entropy-driven spreading as in Level 0) until the stretched network pushes
back.`,
    },
    {
      kind: 'text',
      md: `The original gels expanded about **4.5-fold** in each linear dimension (about 4-fold for brain slices). The
optics are unchanged, so the resolution referred back to the original specimen is

$$d_\\text{effective} = \\frac{d_\\text{optical}}{\\text{expansion factor}}$$

With a **confocal** microscope (a standard fluorescence microscope that uses a pinhole to block out-of-focus light, so it
gives sharp slices of thick samples) the 2015 paper reported about **70 nm** lateral resolution. It imaged a slab of mouse
**hippocampus** (a brain region needed for forming memories) in three colours and resolved the proteins on the two sides
of **synapses**, the junctions where one nerve cell passes a signal to the next: the sending (presynaptic) side and the
receiving (postsynaptic) side, either side of a gap about 20 nm wide.`,
    },
    {
      kind: 'text',
      md: `Two expansions can be stacked. In **iterative** expansion (Chang and colleagues, 2017) the first gel is made with a
crosslinker that can be cut chemically. After it swells, a second gel is formed inside the space the first one opened,
the first is dissolved, and the second expands again: about 4.5 × 4.5, close to **20-fold** overall (16 to 22 in practice),
giving about **25 nm** resolution on an ordinary microscope. Later variants label the proteins *after* expansion, when
the crowded tissue has been pulled apart and antibodies can reach sites they could not before; one, introduced in 2022,
expands about 20-fold.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Linear expansion $x$ multiplies volume by $x^3$: about **90-fold** for 4.5×, **8000-fold** for 20×. Every
consequence follows from that cube. The same cells fill $x^3$ times more **voxels** (the 3D pixels of an image stack) to
image and store, and the labels are spread
through $x^3$ times more water, so each voxel is dimmer. Polymerisation also bleaches some dyes, and even those that survive
it well, such as the commercial dyes Alexa 488 and Atto 565, can lose about half their brightness.`,
    },
    {
      kind: 'text',
      md: `**Is the expansion faithful?** Swelling can tear or bend, and a distorted image at 20 nm is worse than an honest one
at 200 nm. The check is to image the same cells before expansion (with a super-resolution method such as SIM) and after,
then find the smooth deformation that best maps one onto the other and measure what is left over:

| Expansion | Root-mean-square length error |
|---|---|
| About 4.5×, cultured cells (cells grown in a dish) | Less than 1% of the distance measured |
| About 4×, brain slices | 2 to 4% |
| Iterative, about 20× | About 2.5% over several micrometres; about 9 nm (cells) and 13 nm (tissue) at the nanoscale |

The expansion factor itself must be measured for each sample, from the gel's size before and after or from structures of
known size, because a 10% error in the factor is a 10% error in every distance.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Expansion moves the labels, not the molecules. What expands is the map of where the anchored fluorophores were,
and anything not labelled, or not anchored, is invisible or lost. A failed digestion leaves the tissue resisting the gel,
which gives uneven expansion and cracks: the distortion check is not optional.`,
    },
    {
      kind: 'text',
      md: `**Connectomics.** A nerve cell (neuron) has a body, many short branching input wires called **dendrites**, and
one long output wire, the **axon**; together these branches are its **neurites**. Mapping a neural circuit means
following every axon and dendrite through tissue and finding every synapse. Thin neurites and **synaptic vesicles** (the
tiny bubbles of signalling chemical waiting at a synapse, 40 to 50 nm across) are far below the light-microscope limit, so complete wiring
diagrams have so far come from electron microscopy (EM, which images with a beam of electrons; later in this level).
In 2025 Tavakoli, Danzl and colleagues reported **LICONN**: about 16-fold expansion with a three-gel scheme, imaged on a
standard **spinning-disk confocal** (a confocal that uses thousands of pinholes at once, so it is fast). The optics alone resolved about 280 nm laterally and 730 nm in depth; after expansion that became about **20 nm
and 50 nm**.`,
    },
    {
      kind: 'text',
      md: `They imaged about $10^6$ µm³ of mouse brain tissue (396 × 109 × 22 µm) in about 6.5 hours, with effective voxels of
about 10 × 10 × 26 nm, and traced neurites densely; in tests against independently labelled neurons, one axon in 37 was
misrouted and 90% of **spines** (the tiny knobs on dendrites where most synapses on them sit) were assigned correctly. Unlike EM, the same sample carries antibody labels, so each synapse
can be typed by its proteins. The authors still describe EM as the only technology for dense connectomics at present, and
the largest EM volumes span a full cubic millimetre, far deeper than this one.`,
    },
    {
      kind: 'text',
      md: `The method keeps moving. A June 2026 **preprint** (a paper posted publicly on the bioRxiv server before other
scientists have checked it) from the Boyden, Rizzoli and Shaib labs reports about **1000-fold** expansion in four rounds
and the shape of GFP at 1.16 nm (11.6 Å, where an ångström is a tenth of a nanometre) resolution, far from atomic detail;
as of December 2026 it is not yet **peer reviewed** (checked by independent experts for a journal), and the claims should be treated as provisional. Expansion also combines
with the methods of the previous topic: an expanded sample can be imaged by STED or STORM, multiplying the two gains.`,
    },
  ],
  worked: {
    problem: `LICONN imaged brain tissue expanded 15.44-fold on a spinning-disk confocal that resolves about 280 nm laterally and
730 nm axially. Find the effective resolution, the volume expansion, and the number of effective voxels (9.7 × 9.7 × 25.9 nm)
in the 396 × 109 × 22 µm volume they imaged.`,
    steps: [
      'Lateral: $280/15.44 \\approx 18$ nm. Axial: $730/15.44 \\approx 47$ nm. (The paper quotes about 20 and 50 nm.)',
      'Volume factor: $15.44^3 \\approx 3700$. The original $9.5 \\times 10^5$ µm³ became about $3.5 \\times 10^9$ µm³, 3.5 mm³ of gel.',
      'One effective voxel is $0.0097 \\times 0.0097 \\times 0.0259 \\approx 2.4 \\times 10^{-6}$ µm³.',
      'Voxels: $9.5 \\times 10^5 / 2.4 \\times 10^{-6} \\approx 3.9 \\times 10^{11}$, about 0.4 trillion.',
    ],
    answer: `About 18 nm by 47 nm, 3700-fold in volume, and about $4 \\times 10^{11}$ voxels for a block of tissue under a
millionth of a cubic centimetre (the paper reports 0.47 teravoxels including the overlap between image tiles). Data volume, not optics, becomes the limit, which is the central problem of connectomics.`,
  },
  problems: [
    {
      id: 'effective-resolution',
      make(rng) {
        const optical = rng.pick([220, 250, 280, 300])
        const x = rng.pick([4, 4.5, 10, 16, 20])
        const answer = optical / x
        return {
          kind: 'numeric',
          prompt: `A confocal resolves ${optical} nm. The specimen is expanded ${x}-fold in each dimension. What is the effective
resolution in the original specimen, in nm?`,
          answer,
          unit: 'nm',
          solution: `$${optical}/${x} \\approx$ ${num(answer)} nm. The optics did not change; the labels are ${x} times farther apart.`,
        }
      },
    },
    {
      id: 'factor-needed',
      make(rng) {
        const nm = rng.pick([510, 520, 580, 670])
        const NA = rng.pick([1.0, 1.15, 1.27])
        const target = rng.pick([15, 25, 40, 60])
        const opt = rayleigh(nm, NA)
        const answer = opt / target
        return {
          kind: 'numeric',
          prompt: `A water-immersion objective of NA ${NA} images ${nm} nm emission. Using the Rayleigh limit $0.61\\lambda/\\text{NA}$,
by what linear factor must the sample expand to resolve ${target} nm?`,
          answer,
          unit: '×',
          solution: `Optical resolution $= 0.61 \\times ${nm}/${NA} \\approx ${fmt(opt)}$ nm. Factor $= ${fmt(opt)}/${target} \\approx$ ${num(
            answer,
          )}. ${answer > 5 ? 'That is beyond one round of about 4.5×, so it needs iterative expansion.' : 'One round of about 4.5× is close to enough.'}`,
        }
      },
    },
    {
      id: 'volume-and-time',
      make(rng) {
        const x = rng.pick([4, 4.5, 10, 16, 20])
        const hours = rng.pick([0.5, 1, 2])
        const answer = hours * x ** 3
        return {
          kind: 'numeric',
          prompt: `Imaging a block of tissue at a fixed voxel size takes ${hours} h before expansion. If the microscope records voxels
at the same rate, how many hours does the same block take after ${x}-fold linear expansion?`,
          answer,
          unit: 'h',
          solution: `Volume grows as $x^3 = ${x}^3 = ${fmt(x ** 3, 5)}$, so time grows to ${hours} × ${fmt(x ** 3, 5)} ≈ ${num(answer, 4)} h.
${answer > 200 ? 'That is why large expanded volumes need fast microscopes, such as spinning-disk confocals that record many points at once.' : ''}`,
        }
      },
    },
    {
      id: 'dilution',
      make(rng) {
        const x = rng.pick([3, 4, 4.5, 10])
        const answer = 100 / x ** 3
        return {
          kind: 'numeric',
          prompt: `After ${x}-fold linear expansion, with every label kept and none bleached, what percentage of the original
number of labels lies in a voxel of fixed size?`,
          answer,
          unit: '%',
          solution: `The labels now occupy $${x}^3 = ${fmt(x ** 3)}$ times the volume, so a fixed voxel holds $1/${fmt(x ** 3)}$ of them:
${num(answer)}%. Each voxel is that much dimmer, before any bleaching during polymerisation.`,
        }
      },
    },
    {
      id: 'measure-back',
      make(rng) {
        const d0 = rng.pick([8, 10, 12])
        const x = rng.pick([3.8, 4.2, 4.5])
        const d1 = Number((d0 * x).toPrecision(3))
        const measured = rng.pick([0.4, 0.6, 0.9, 1.2, 1.5])
        const answer = (measured * 1000 * d0) / d1
        return {
          kind: 'numeric',
          prompt: `A gel was ${d0} mm across when cast and ${d1} mm after expansion. In the expanded image, two synaptic proteins
are ${measured} µm apart. How far apart were they in the original tissue, in nm?`,
          answer,
          unit: 'nm',
          solution: `Expansion factor $= ${d1}/${d0} = ${fmt(d1 / d0)}$. Original distance $= ${measured * 1000}/${fmt(d1 / d0)} \\approx$ ${num(
            answer,
          )} nm.`,
          hint: 'Get the expansion factor from the gel, then divide.',
        }
      },
    },
    {
      id: 'distortion',
      make(rng) {
        const pct = rng.pick([1, 2, 2.5, 4])
        const L = rng.pick([1, 3, 5, 10])
        const answer = (pct / 100) * L * 1000
        return {
          kind: 'numeric',
          prompt: `An expansion protocol has a root-mean-square length error of ${pct}% of the distance measured. What error, in nm of
original tissue, should you expect on a ${L} µm measurement?`,
          answer,
          unit: 'nm',
          solution: `${pct}% of ${L * 1000} nm is ${num(answer)} nm. ${
            answer > 50 ? 'Larger than the resolution expansion provides, so long distances deserve extra caution.' : 'Small next to the distance measured.'
          }`,
        }
      },
    },
    {
      id: 'iterative-total',
      make(rng) {
        const f1 = rng.pick([4, 4.5, 5])
        const f2 = rng.pick([3.5, 4, 4.5])
        const optical = rng.pick([250, 280, 300])
        const answer = optical / (f1 * f2)
        return {
          kind: 'numeric',
          prompt: `An iterative protocol expands ${f1}-fold in the first gel and ${f2}-fold in the second. With optics resolving
${optical} nm, what effective resolution do you get, in nm?`,
          answer,
          unit: 'nm',
          solution: `Factors multiply: ${f1} × ${f2} = ${fmt(f1 * f2)}. Then ${optical}/${fmt(f1 * f2)} ≈ ${num(answer)} nm.`,
        }
      },
    },
    {
      id: 'why-digest',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does expansion microscopy digest the tissue with a protease before adding water?',
          options: [
            'So the tissue no longer resists the gel: intact, it would swell unevenly or crack, distorting the image.',
            'To remove the fluorescent labels that are not anchored, lowering the background.',
            'Because proteases make the gel absorb more water by adding charge to it.',
            'To destroy the proteins so that only nucleic acids are imaged.',
          ],
          correct: 0,
          solution: `The labels are anchored to the gel, so the tissue's job is done once polymerisation is complete. Left intact,
its crosslinked proteins hold parts of the sample together against the swelling.`,
        }
      },
    },
    {
      id: 'what-changes',
      make() {
        return {
          kind: 'choice',
          prompt: 'After 4.5-fold expansion, a confocal resolves features about 70 nm apart in the original tissue. What changed?',
          options: [
            'The labelled points are 4.5 times farther apart, while the microscope still resolves the same distance as before.',
            'The microscope\'s diffraction limit fell 4.5-fold because the gel has a high refractive index.',
            'The fluorophores became 4.5 times brighter, so their centres can be located more precisely.',
            'Each molecule swelled to 4.5 times its size, making its shape visible.',
          ],
          correct: 0,
          solution: `Expansion is magnification of the specimen itself. The gel is mostly water (refractive index close to 1.33),
the optics are unchanged, and the labels are dimmer per voxel, not brighter.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'BioNumbers BNID 100721: typical synaptic cleft distance',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100721',
      detail: '20-40 nm; about 20 nm at central synapses (the gap between the two sides of a synapse).',
    },
    {
      title: 'Chen, Tillberg & Boyden, "Expansion microscopy", Science 347, 543 (2015)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4312537',
      detail: 'Sodium acrylate polyelectrolyte gel with acrylamide and bisacrylamide; ~4.5-fold linear (brain ~4×); ~70 nm lateral with a confocal; RMS length error <1% (cells), 2–4% (brain slices) by pre-ExM SR-SIM vs post-ExM confocal registration; three-colour imaging of mouse hippocampus.',
    },
    {
      title: 'Chang et al., "Iterative expansion microscopy", Nat. Methods 14, 593 (2017)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5560071',
      detail: '~4.5 × 4.5 ≈ 20× (16–22× in practice); ~25 nm resolution; cleavable crosslinker in the first gel; RMS error ~2.5% over several microns, 9 nm (cells) and 13 nm (tissue) at the nanoscale.',
    },
    {
      title: 'Tavakoli et al., "Light-microscopy-based connectomic reconstruction of mammalian brain tissue", Nature 642, 398 (2025)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12158774',
      detail: 'LICONN: expansion 15.44 ± 1.68 with triple hydrogel; spinning-disk confocal, NA 1.15 water; ~20 nm lateral, ~50 nm axial vs ~280/730 nm optical; voxel 9.7 × 9.7 × 25.9 nm; 396 × 109 × 22 µm (~10⁶ µm³), 0.47 teravoxels including tile overlap, in ~6.5 h; 1 of 37 axons misrouted, 259/289 spines correct; EM "the only technology that allows dense connectomic analysis" at present; largest EM volumes ~1 mm³.',
    },
    {
      title: 'Wikipedia, "Expansion microscopy"',
      url: 'https://en.wikipedia.org/wiki/Expansion_microscopy',
      detail: 'Stain, link, digest, expand; synaptic vesicles 40–50 nm; expansion-revealing microscopy (2022) up to 20×; Alexa 488 and Atto 565 survive polymerisation at about 50%; failed digestion causes uneven expansion or cracks; bioRxiv preprint dated 1 June 2026 (Boyden, Rizzoli, Shaib labs) ~1000× in four rounds, GFP at 11.6 Å.',
    },
    {
      title: 'Wikipedia, "Properties of water"',
      url: 'https://en.wikipedia.org/wiki/Properties_of_water',
      detail: 'Refractive index 1.3330 at 20 °C.',
    },
  ],
}
