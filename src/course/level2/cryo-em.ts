import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')

export const cryoEm: Topic = {
  id: 'l2-cryo-em',
  level: 2,
  unit: 'structures',
  title: 'Single-particle cryo-EM: averaging away the noise',
  summary:
    'Freeze copies of a molecule in thin ice, image them with the few electrons they can survive, and average tens of thousands of aligned images: noise falls as the square root of their number, and since 2013 the result routinely reaches side-chain detail without any crystal.',
  prereqs: ['l2-em-samples', 'l2-crystallography'],
  minutes: 20,
  why: `Crystallography needs a crystal, and many of the most interesting molecules (channels that let ions through
membranes, huge flexible machines, groups of proteins that only stick together briefly) will not crystallise. Single-particle cryo-EM images the molecules one
by one instead and recovers their structure by averaging. Since about 2013 it has gone from blobs to atoms, won the 2017
Nobel Prize in Chemistry, and now supplies a large share of new structures, including many drug targets in Levels 8 and 9.`,
  body: [
    {
      kind: 'text',
      md: `Take a photograph of a face in near darkness and you get a grainy, speckled mess. Take a thousand such photos of
a thousand identical faces, line them up eye to eye, and average them, and a clean portrait emerges: the speckle is
different in every photo and cancels, while the face is the same in every photo and adds. Single-particle cryo-EM does
exactly this with protein molecules, which, unlike faces, really are identical copies.

The previous topics set the constraints. Vitrified in a thin film of ice, a protein keeps its **native** shape (the shape
it has in the living cell) in the vacuum, but it can only take a limited dose of electrons before the beam breaks its bonds. A typical exposure is a
few tens of electrons per Å²: the 2013 structure of the TRPV1 ion channel (the protein in pain-sensing nerves that opens in
response to heat and to capsaicin, the hot chemical in chilli peppers) used 41 electrons per Å² in total. The protein
is made of light atoms embedded in ice, so its contrast against the surroundings is weak. A single image of a single
molecule is therefore mostly noise.`,
    },
    {
      kind: 'text',
      md: `Part of that noise is pure counting. Electrons arrive at random, so the count $N_e$ in any pixel fluctuates by about
$\\sqrt{N_e}$ (Poisson statistics, met in the previous topic on dose). At 41 electrons per Å², a pixel 1.2 Å across (1.44 Å²) catches about 59
electrons, give or take $\\sqrt{59} \\approx 7.7$: a 13% flicker from pixel to pixel, on top of the protein's faint
contrast. Turning up the dose is not allowed, so the only way forward is to use many molecules.`,
    },
    {
      kind: 'text',
      md: `**Why averaging works.** Take $N$ images of identical molecules, aligned so that each one is in register. In every
pixel the true signal $s$ is the same in all of them, so the sum contains $Ns$. The noise is random and independent from
image to image, so its variance adds: the summed noise has standard deviation $\\sqrt{N}\\,\\sigma$. The ratio is

$$\\text{SNR}_N = \\frac{Ns}{\\sqrt{N}\\,\\sigma} = \\sqrt{N}\\;\\text{SNR}_1$$`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Averaging $N$ aligned copies improves the signal-to-noise ratio by $\\sqrt{N}$. A hundredfold improvement needs ten
thousand particles; a further tenfold needs a hundred times more again. Richard Henderson estimated in 1995 that about
10,000 particle images could in principle give an atomic-resolution structure, for molecules of about 100 kDa and larger.`,
    },
    {
      kind: 'text',
      md: `The catch is the word *aligned*. Each molecule lies in the ice at an unknown position and orientation, so software
must work out, from the noisy image alone, how each particle is turned. Big particles carry enough signal to be aligned;
small ones do not. In practice proteins smaller than about 50 kDa remain hard, though haemoglobin at 64 kDa was solved
to 3.2 Å in 2017.

Two ideas are needed for the pipeline.

The first is the **Fourier transform**, the continuous cousin of the Fourier
series from the crystallography topic. Any image can be broken down into a sum of plain stripe patterns (waves) of
different spacings, directions, strengths and offsets, just as a sound can be broken into pure notes.

Coarse stripes
carry the overall shape, fine stripes the fine detail. The **spatial frequency** of a stripe pattern is how many stripes
fit per unit length (one over its spacing), and **Fourier space** is the map that lists every stripe pattern by its
spacing and direction, with its strength and offset. A crystal's spots are samples of this map; a single molecule's
Fourier transform is a continuous smear rather than spots.

The second is that an electron image is a **projection**: the beam passes all the way through, so each image is like a
shadow or an X-ray of the molecule seen from one direction, with depth flattened.

The pipeline runs:

1. Record **movies** of many fields of particles.
2. **Correct motion**: the beam makes the ice bulge and drift, so frames are shifted back into register.
3. Estimate the **contrast transfer function** of each image (the lens and the deliberate slight defocus imprint a known
   pattern of reinforced, weakened and reversed spatial frequencies; see the electron-optics topic) and correct for it.
4. **Pick particles**, tens of thousands to millions.
5. **Classify in 2D**: sort particles by view, average each class, and discard junk.
6. **Reconstruct in 3D**: each 2D image is a projection, and the Fourier transform of a projection is a flat slice
   through the centre of the 3D Fourier transform of the molecule (the *projection-slice theorem*). Picture the 3D
   Fourier space as a ball: each view of the molecule fills in one flat disc through the middle of the ball, tilted the
   same way as the view. Enough views at known angles fill the whole ball, like the segments of an orange, and an
   inverse transform (adding the stripe patterns back up) gives the 3D map.
7. **Refine** orientations against the map and iterate; then build an atomic model into the density.`,
    },
    {
      kind: 'text',
      md: `**How resolution is measured.** The particles are split into two halves, each refined independently into its own map
("gold standard"), as two people might independently copy a faded manuscript and then compare where they agree. The two
maps are compared shell by shell in Fourier space, each shell holding the stripe patterns of one spacing: the *Fourier
shell correlation* (FSC), a correlation coefficient between the two maps at that spacing, is near 1 at coarse detail,
where both maps agree, and falls toward 0 at fine detail, where each is mostly noise. The
reported resolution is where the FSC drops to 0.143. Because a camera pixel cannot record detail finer than two pixels
(the sampling limit), the pixel size $p$ caps the resolution at $2p$.`,
    },
    {
      kind: 'text',
      md: `**The resolution revolution.** For decades most single-particle maps showed shapes rather than atoms (a kinase complex,
a group of proteins built around an enzyme that adds phosphate groups to other proteins, at 24 Å in 2007, for example),
and near-atomic detail came first for highly symmetric viruses (whose shells are built of many identical copies of one
protein, so each image already contains many copies to average). What changed around 2012-2013
was mainly the camera, together with better software. **Direct electron detectors** register each electron directly, with far less added noise than film or
the **scintillators** (coatings that turn each electron into a flash of light for an ordinary camera chip to see), and they read out fast enough to record an exposure as a movie.

The TRPV1 channel (Liao, Cao, Julius and Cheng, 2013) shows the change in one paper:

| | Older setup | Direct detector |
|---|---|---|
| Camera | scintillator in front of a CMOS chip (the same kind of light sensor as in a phone camera), 200 kV microscope | K2 direct detector, 300 kV |
| Particles | 10,357 | 35,645 |
| Exposure | single image | 41 e⁻/Å² split into 30 frames of 0.2 s |
| Resolution | 8.8 Å: helices visible | 3.4 Å: side chains resolved |

Dropping the first two frames (most beam-induced motion) and the last ones (most damage) and keeping frames 3-16 improved
the map from 3.6 to 3.4 Å. It was the first membrane protein solved to side-chain detail without a crystal.`,
    },
    {
      kind: 'media',
      id: 'henderson-cryo-em-serious-science',
      caption: 'A lecture (talking-head explainer): Richard Henderson, one of the method\'s founders, explains electron cryomicroscopy and how its resolution improved.',
    },
    {
      kind: 'text',
      md: `The 2017 Nobel Prize in Chemistry went to the three people whose work made this possible: **Jacques Dubochet**, who
in the early 1980s vitrified water around biomolecules; **Joachim Frank**, who between 1975 and 1986 developed the image
processing that merges fuzzy 2D images into a sharp 3D structure; and **Richard Henderson**, who in 1990 produced an
atomic-resolution 3D image of a protein, the breakthrough that showed what the method could do. In 2020 two groups
reached about 1.2 Å on the protein apoferritin, with density for individual atoms and even for hydrogens.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Cryo-EM as of 11 December 2026 (EMDB):** ${fmtPlain(55651)} single-particle maps. About 28% are at 3 Å or better and
about 73% at 4 Å or better, the range where atomic models can be built. The best maps, of apoferritin, are near 1.1 Å.
In the PDB, ${fmtPlain(7197)} EM structures were released in 2025, against ${fmtPlain(10081)} from crystals.`,
    },
    {
      kind: 'text',
      md: `**What it is good at.** No crystal is needed, so membrane proteins can be imaged in detergent or small membrane
patches, and very large complexes (ribosomes; spliceosomes, the RNA-and-protein machines that cut and rejoin RNA
messages; viruses) are actually easier than small proteins, because big particles align well. A sample that is a mixture of states is not a failure but an opportunity: **3D classification**
sorts particles into several maps, and newer methods such as cryoDRGN (2021) use neural networks (machine-learning
software) to recover a continuous range of shapes, for example large-scale motions of the spliceosome and half-built
ribosomes caught partway through assembly. Crystals,
by contrast, select one packing and one state.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A reported resolution is a global number, an average over the whole map. Rigid cores are usually sharper than the
headline figure; flexible loops, outer domains and bound partners present on only some of the particles (**partial
occupancy**) can be far worse. Look at the *local* resolution map before trusting
a side chain at the edge of a structure.`,
    },
    {
      kind: 'text',
      md: `Single-particle cryo-EM still needs purified molecules. The next topic, cryo-electron tomography, keeps the cell
intact and finds the molecules where they work.`,
    },
  ],
  worked: {
    problem: `A cryo-EM exposure delivers 40 electrons per Å². (a) In a 1 Å² area, what is the relative counting noise? (b) If
10,000 aligned particle images are averaged, by how much does that relative noise fall?`,
    steps: [
      'Mean count: 40 electrons. Poisson fluctuation: $\\sqrt{40} \\approx 6.3$.',
      'Relative noise: $6.3 / 40 \\approx 16\\%$, comparable to or larger than the contrast of a protein in ice.',
      'Averaging $N = 10{,}000$ images improves the signal-to-noise ratio by $\\sqrt{10{,}000} = 100$.',
      'So the relative counting noise drops to about $16\\% / 100 \\approx 0.16\\%$.',
    ],
    answer: `About 16% for one image, and about 0.16% for the average of 10,000. The dose cannot be raised without destroying
the molecule, but the number of molecules can be raised almost freely, and that is the whole idea of single-particle
analysis.`,
  },
  problems: [
    {
      id: 'particles-needed',
      make(rng) {
        const snr1 = rng.pick([0.02, 0.05, 0.1, 0.2])
        const target = rng.pick([2, 5, 10, 20])
        const n = Math.pow(target / snr1, 2)
        return {
          kind: 'numeric',
          prompt: `Each aligned particle image has a signal-to-noise ratio of ${snr1}. How many images must be averaged to reach a
signal-to-noise ratio of ${target}?`,
          answer: n,
          unit: 'images',
          solution: `SNR grows as $\\sqrt{N}$, so $N = (${target} / ${snr1})^2 = ${fmt(target / snr1)}^2 =$ ${num(n)}.`,
          hint: 'Solve $\\sqrt{N}\\,\\text{SNR}_1 = \\text{target}$ for $N$.',
        }
      },
    },
    {
      id: 'more-particles',
      make(rng) {
        const n1 = rng.pick([1e4, 2e4, 5e4])
        const mult = rng.pick([4, 9, 16, 25, 100])
        const gain = Math.sqrt(mult)
        return {
          kind: 'numeric',
          prompt: `A data set of ${num(n1)} particles is enlarged to ${num(n1 * mult)} particles. By what factor does the
signal-to-noise ratio of the average improve, if nothing else changes?`,
          answer: gain,
          unit: '×',
          solution: `$\\sqrt{${fmt(n1 * mult)} / ${fmt(n1)}} = \\sqrt{${mult}} =$ ${num(gain)}. Data grows much faster than quality.`,
        }
      },
    },
    {
      id: 'shot-noise',
      make(rng) {
        const dose = rng.pick([20, 30, 40, 50, 60])
        const pixel = rng.pick([0.8, 1, 1.2, 1.5])
        const electrons = dose * pixel * pixel
        const rel = 100 / Math.sqrt(electrons)
        return {
          kind: 'numeric',
          prompt: `An exposure of ${dose} electrons per Å² is recorded with pixels ${pixel} Å wide. What is the relative
counting noise per pixel, $\\sqrt{N_e}/N_e$, in percent?`,
          answer: rel,
          unit: '%',
          solution: `Electrons per pixel: ${dose} × ${pixel}² = ${num(electrons)}. Relative noise: $1/\\sqrt{${fmt(electrons)}} =$ ${num(rel)}%.`,
        }
      },
    },
    {
      id: 'pixel-limit',
      make(rng) {
        const flip = rng.pick([true, false])
        if (flip) {
          const pixel = rng.pick([0.5, 0.65, 0.83, 1.06, 1.2, 1.5])
          return {
            kind: 'numeric',
            prompt: `Images are recorded at ${pixel} Å per pixel. What is the best resolution, in Å, that the sampling limit allows?`,
            answer: 2 * pixel,
            unit: 'Å',
            solution: `Detail finer than two pixels cannot be recorded: $2 \\times ${pixel} =$ ${num(2 * pixel)} Å. Real maps stop
short of this limit.`,
          }
        }
        const target = rng.pick([1.5, 2, 2.5, 3, 3.5])
        return {
          kind: 'numeric',
          prompt: `You hope to reach ${target} Å resolution. What is the largest pixel size, in Å, that could possibly record it?`,
          answer: target / 2,
          unit: 'Å',
          solution: `The pixel must be at most half the finest detail: ${target} / 2 = ${num(target / 2)} Å. In practice people choose
smaller pixels still.`,
        }
      },
    },
    {
      id: 'dose-fractions',
      make(rng) {
        const total = rng.pick([40, 41, 50, 60])
        const frames = rng.pick([30, 40, 50])
        const first = rng.pick([3, 4])
        const last = rng.pick([16, 20, 25])
        const kept = last - first + 1
        const keptDose = (total / frames) * kept
        return {
          kind: 'numeric',
          prompt: `A movie delivers ${total} e⁻/Å² evenly over ${frames} frames. If only frames ${first} to ${last} are kept, what total
dose, in e⁻/Å², do the kept frames contain?`,
          answer: keptDose,
          unit: 'e⁻/Å²',
          solution: `Per frame: ${total} / ${frames} = ${num(total / frames)} e⁻/Å². Frames ${first}-${last} are ${kept} frames:
${kept} × ${fmt(total / frames)} = ${num(keptDose)} e⁻/Å². Early frames blur from motion, late ones from damage.`,
        }
      },
    },
    {
      id: 'fsc',
      make() {
        return {
          kind: 'choice',
          prompt: 'A map is reported at "3.2 Å (gold-standard FSC = 0.143)". What does this mean?',
          options: [
            'Two maps built independently from halves of the data agree well down to about 3.2 Å, and below that their agreement falls off.',
            'Every atom in the map is placed within 0.143 Å of its true position.',
            'The pixel size was 3.2 Å, and 14.3% of the particles were kept.',
            'The map matches a crystal structure of the same protein at 3.2 Å with 0.143 correlation.',
          ],
          correct: 0,
          solution: `The Fourier shell correlation compares the two half-maps at each spatial frequency; the resolution is quoted where
it falls to 0.143. Independent halves guard against the refinement fitting its own noise.`,
        }
      },
    },
    {
      id: 'small-proteins',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why are proteins smaller than about 50 kDa still hard to solve by single-particle cryo-EM?',
          options: [
            'A small particle scatters too few electrons for its orientation to be found reliably in a dose-limited, noisy image.',
            'Small proteins melt the ice faster, so they cannot be vitrified.',
            'Electrons have too long a wavelength to resolve small proteins.',
            'Small proteins always form crystals in the ice, which ruins the images.',
          ],
          correct: 0,
          solution: `Averaging only helps if each particle is aligned correctly, and alignment needs signal. The wavelength (picometres)
is not the issue; the dose budget and weak contrast are.`,
        }
      },
    },
    {
      id: 'pipeline',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of a single-particle cryo-EM project in order.',
          items: [
            'Purify the protein and vitrify it in a thin film of ice',
            'Record dose-fractionated movies (the exposure split across many frames) with a direct electron detector',
            'Correct beam-induced motion and estimate the contrast transfer function',
            'Pick particles and sort them by 2D classification',
            'Reconstruct and refine a 3D map, splitting the data into half-sets',
            'Build an atomic model into the density',
          ],
          solution: 'Sample, data collection, image correction, particle selection, 3D reconstruction with FSC validation, then the model.',
        }
      },
    },
    {
      id: 'heterogeneity-explain',
      make() {
        return {
          kind: 'explain',
          prompt: `A complex switches between several shapes in solution. In two or three sentences, explain why single-particle
cryo-EM can describe this better than crystallography.`,
          modelAnswer: `Each particle is imaged individually, frozen in whatever shape it had, so the data set is a sample of the whole
population. Classification (or continuous methods such as cryoDRGN) sorts the particles by shape and reconstructs a map
for each state, and the class sizes even say how common each state is. A crystal usually traps one conformation in its
lattice, and flexible molecules may not crystallise at all.`,
          rubric: [
            'Says each particle is imaged separately, so different states are all present in the data',
            'Mentions classification or heterogeneity analysis giving separate maps or a continuum',
            'Contrasts with a crystal selecting one state or failing for flexible molecules',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  media: ['henderson-nobel-lecture'],
  sources: [
    {
      title: 'Wikipedia, "TRPV1"',
      url: 'https://en.wikipedia.org/wiki/TRPV1',
      detail: 'Nonselective cation channel found mainly in pain-sensing (nociceptive) neurons; best-known activators are temperatures above 43 °C, acidic conditions and capsaicin.',
    },
    {
      title: 'Nobel Prize in Chemistry 2017, press release',
      url: 'https://www.nobelprize.org/prizes/chemistry/2017/press-release/',
      detail: 'Dubochet (vitrified water, early 1980s), Frank (image processing 1975-1986, fuzzy 2D images merged into sharp 3D), Henderson (1990 atomic-resolution 3D image of a protein); desired atomic resolution reached in 2013.',
    },
    {
      title: 'Liao, Cao, Julius & Cheng (2013), "Structure of the TRPV1 ion channel determined by electron cryo-microscopy", Nature 504:107',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4078027/',
      detail:
        '3.4 Å, side-chain resolution for a membrane protein without crystallisation; K2 Summit, 300 kV; 41 e⁻/Å² over 30 subframes of 0.2 s (6 s); 35,645 particles; frames 3-16 improved 3.6 to 3.4 Å (first 16 frames 21 e⁻/Å²); gold-standard FSC = 0.143; scintillator-based TF20 data: 10,357 particles, 8.8 Å; 1.2 Å pixels after binning.',
    },
    {
      title: 'Henderson (1995), "The potential and limitations of neutrons, electrons and X-rays for atomic resolution microscopy of unstained biological molecules", Q. Rev. Biophys. 28:171',
      url: 'https://doi.org/10.1017/s003358350000305x',
      detail: 'Radiation damage is the main limit; for molecules of ≈ 10⁵ molecular weight and above, ≈ 10,000 particle images are required in theory for atomic resolution.',
    },
    {
      title: 'Cheng (2015), "Single-particle cryo-EM at crystallographic resolution", Cell 161:450',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4409662/',
      detail: 'Dose per molecule set very low, giving very poor SNR; direct detectors have higher DQE than film and scintillator cameras; fast readout allows dose fractionation and motion correction.',
    },
    {
      title: 'Wikipedia, "Cryogenic electron microscopy"',
      url: 'https://en.wikipedia.org/wiki/Cryogenic_electron_microscopy',
      detail: 'Direct electron detectors and better algorithms from 2012; proteins under ≈ 50 kDa generally too low SNR; record 1.22 Å (2020); Method of the Year 2015.',
    },
    {
      title: 'Khoshouei, Radjainia, Baumeister & Danev (2017), "Cryo-EM structure of haemoglobin at 3.2 Å determined with the Volta phase plate", Nat. Commun. 8:16099',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5497076',
      detail: 'Human haemoglobin, 64 kDa, 3.2 Å; published 30 June 2017.',
    },
    {
      title: 'Wikipedia, "Single particle analysis"',
      url: 'https://en.wikipedia.org/wiki/Single_particle_analysis',
      detail: 'Alignment by cross-correlation and averaging to raise SNR; classification; 3D reconstruction via the projection-slice theorem; CTF correction; near-atomic resolution first for highly symmetric viruses; SYK kinase complex at 24 Å (2007).',
    },
    {
      title: 'Yip et al. (2020), "Atomic-resolution protein structure determination by cryo-EM", Nature 587:157',
      url: 'https://www.nature.com/articles/s41586-020-2833-4',
      detail: '1.25 Å human apoferritin on a monochromated Krios; individual atoms and hydrogen density visible.',
    },
    {
      title: 'Nakane et al. (2020), "Single-particle cryo-EM at atomic resolution", Nature 587:152',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611073/',
      detail: '1.22 Å mouse apoferritin; 1.7 Å GABA-A receptor; cold field-emission gun, new energy filter, Falcon 4 camera.',
    },
    {
      title: 'Zhong, Bepler, Berger & Davis (2021), "CryoDRGN: reconstruction of heterogeneous cryo-EM structures using neural networks", Nature Methods 18:176',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8183613/',
      detail: 'Continuous distributions of 3D maps; new assembling 50S state; large-scale continuous motions of a spliceosome.',
    },
    {
      title: 'EMDB REST API (ebi.ac.uk/emdb/api), facet counts queried 11 Dec 2026',
      url: 'https://www.ebi.ac.uk/emdb/api/facet/*%3A*?field=structure_determination_method',
      detail:
        'Single particle 55,651 entries; of 55,595 with a resolution, 15,744 at ≤ 3 Å and 40,604 at ≤ 4 Å; best apoferritin maps 1.09-1.12 Å (EMD-57470, EMD-19436, EMD-100952).',
    },
    {
      title: 'RCSB PDB Search API (search.rcsb.org), entries released in 2025 by method, queried 11 Dec 2026',
      url: 'https://search.rcsb.org/',
      detail: 'X-ray 10,081; EM 7,197; solution NMR 224.',
    },
  ],
}
