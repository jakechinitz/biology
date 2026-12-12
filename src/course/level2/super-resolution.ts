import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Gaussian standard deviation of a PSF whose FWHM is Abbe's λ/(2NA); FWHM = 2.355σ (Wikipedia, "Super-resolution microscopy"). */
const psfSigma = (nm: number, NA: number) => nm / (2 * NA) / 2.355

/** Localisation precision with pixel size a and background b photons per pixel (Thompson et al., refined by Mortensen et al.). */
const thompson = (s: number, a: number, N: number, b: number) => {
  const sa2 = s * s + (a * a) / 12
  return Math.sqrt((sa2 / N) * (16 / 9 + (8 * Math.PI * b * sa2) / (N * a * a)))
}

export const superResolution: Topic = {
  id: 'l2-super-resolution',
  level: 2,
  unit: 'beyond-the-limit',
  title: 'Super-resolution: STED, PALM and STORM',
  summary: 'Switch fluorophores so neighbours never glow together: then each can be located to a few nanometres (PALM, STORM) or squeezed into a tiny spot (STED), reaching about 20 to 50 nm.',
  prereqs: ['l2-diffraction-limit', 'l2-gfp'],
  minutes: 22,
  why: `For a century the diffraction limit looked like a law of nature: nothing closer than about 200 nm could be told
apart with light. Around 2000 to 2006 it was beaten, not by better lenses but by controlling which molecules glow, and
fluorescence images reached 20 nm, the scale of the junctions between nerve cells, the pores in the nucleus's
membrane and the cell's protein filaments. The trick (switch molecules on and off) and the statistics behind it (a
centre located to $\\sigma/\\sqrt{N}$) recur in expansion microscopy, single-molecule tracking and the averaging of
cryo-electron microscopy later in this level.`,
  body: [
    {
      kind: 'text',
      md: `Picture a stadium at night, photographed from a helicopter, with every one of fifty thousand fans holding up
a lit phone. The photo shows a smooth glowing bowl: no single phone can be picked out. Now ask the fans to switch their
phones on a few at a time, at random, and take thousands of photos. In each one a handful of isolated dots shine, each
easy to pinpoint, and adding up the dot positions from all the photos maps every seat. That is the idea of this topic.

Read the diffraction limit carefully. It says that two molecules glowing **at the same time** within about
200 nm blur into one spot. It says nothing against two other things:

1. Locating a **single, isolated** molecule far more precisely than the width of its spot.
2. Telling neighbours apart if they are made to **differ**, for example if one is dark while the other glows.

Every **far-field** super-resolution method (one that, like an ordinary microscope, collects light with a lens from
a distance, rather than poking a probe right up against the sample) uses both: it switches fluorophores between a bright state and a dark state so
that, within any diffraction-limited region, only one is bright at the moment it is measured. The 2014 Nobel Prize in
Chemistry went to Eric Betzig, Stefan Hell and W. E. Moerner "for the development of super-resolved fluorescence
microscopy".`,
    },
    {
      kind: 'sim',
      sim: 'diffraction',
      caption:
        'Bring two sources to 50 nm apart: whatever the wavelength or NA, they merge. Super-resolution never fights this; it makes sure the two are never bright together.',
    },
    {
      kind: 'text',
      md: `**How precisely can one molecule be located?** Each detected photon lands on the camera at a random position
drawn from the spot's intensity profile, roughly a **Gaussian** (a bell curve) of standard deviation $s$. The best estimate of the molecule's
position is the average of the $N$ photon positions. The average of $N$ independent draws has a standard deviation
$\\sqrt{N}$ times smaller than one draw, so

$$\\sigma_\\text{loc} \\approx \\frac{s}{\\sqrt{N}}$$

A diffraction-limited spot has a **full width at half maximum** (its width measured where the brightness is half the
peak) near Abbe's $\\lambda/(2\\,\\text{NA})$, and a Gaussian's full width
is $2.355\\,s$. For 670 nm light and NA 1.4, the width is 239 nm and $s \\approx 102$ nm. With 100 photons
$\\sigma_\\text{loc} \\approx 10$ nm; with 1000 photons, about 3 nm.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Precision improves only as the **square root** of the photon count: ten times more photons buys about three
times finer localisation. That is why super-resolution is a contest for photons, and why the brightness and **photostability** (how many photons
it gives before bleaching) of the label decide what is possible.`,
    },
    {
      kind: 'text',
      md: `Real cameras add two penalties. Pixels of width $a$ blur the spot a little more, and background light adds
noise. A widely used formula (Thompson and colleagues, refined by Mortensen and colleagues) is

$$\\sigma^2 = \\frac{s^2 + a^2/12}{N}\\left(\\frac{16}{9} + \\frac{8\\pi b\\,(s^2 + a^2/12)}{N a^2}\\right)$$

where $b$ is the background in photons per pixel. With no background the bracket is $16/9$, so even then the precision
is $4/3$ of the ideal $s/\\sqrt{N}$. With background, the second term falls as $1/N^2$ rather than $1/N$, so dim
molecules on a bright background lose precision fast.`,
    },
    {
      kind: 'text',
      md: `**PALM and STORM** turn localisation into an image. The history runs through single molecules:

- 1989: Moerner, at the computer company IBM's research lab, measures the light absorption of a single molecule, the
  first time anyone had.
- 1997: Moerner shows a GFP variant can be switched: 488 nm light makes it glow until it goes dark, and 405 nm light
  brings it back.
- 2006: Betzig and colleagues image the membranes of lysosomes (small bags inside the cell that break down worn-out
  material) with **photoactivatable** fluorescent proteins, ones that stay dark until a flash of violet light switches
  them on (**PALM**, photoactivated localisation microscopy); Hess and colleagues publish the same idea (**FPALM**);
  Rust, Bates and Zhuang do it with pairs of switchable synthetic dyes called cyanines (**STORM**, stochastic optical
  reconstruction microscopy, "stochastic" meaning random).

The recipe: keep almost every label dark; switch on a sparse random subset; image it until each molecule switches off
or bleaches (typically 10 to 100 ms); fit each spot to find its centre; repeat for thousands of frames. The final picture
is a map of all the centres, a pointillist drawing made of molecules.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Switchable fluorescent proteins and common switchable dyes typically give **on the order of $10^3$ detected
photons per switching event**; synthetic (organic) dyes are generally brighter than fluorescent proteins. Localisation precision is
typically **a few to tens of nanometres**, and 3D STORM has reached **about 20 nm laterally and 50 nm in depth**.`,
    },
    {
      kind: 'text',
      md: `Precision is not yet resolution. A structure is only drawn where there are labels, like a picture drawn by
joining dots, and the **sampling theorem** (also called the Nyquist criterion, the same rule that sets how often a
music recording must sample sound) says features of size $d$ need samples no farther apart than $d/2$. In a plane that means at least $(2/d)^2$ labels per unit area:
for 20 nm resolution, one label every 10 nm, or $10^4$ per µm². Sparse labelling gives a dotted outline however precise
each dot is. The label itself also counts: a dye attached through **antibodies** (Y-shaped immune-system proteins
that grip one target protein; the dye rides on the antibody) sits some nanometres away from the protein it
marks.`,
    },
    {
      kind: 'text',
      md: `**STED** (stimulated emission depletion) uses the dark state differently. Hell proposed it with Jan Wichmann in
1994 and demonstrated it with Thomas Klar in 1999; in 2000 his group imaged *E. coli* about three times sharper than a
conventional microscope.

A focused excitation spot excites molecules as usual. Right after it, a second, red-shifted beam
(of a longer, redder wavelength) shaped like a doughnut, dark only at its very centre, forces excited molecules back to the
ground state before they can fluoresce.

It does so by **stimulated emission**: a passing photon of the right colour
makes an excited molecule shed its energy at once as an identical photon, the process that powers lasers. Those
photons have the doughnut's colour, so a filter throws them away.`,
    },
    {
      kind: 'text',
      md: `The depletion **saturates**: once the doughnut's intensity $I$ is well above a **saturation intensity** $I_s$
(the intensity that switches off half the molecules it reaches), nearly every molecule it touches is switched off. Turning up the power widens the region that is "off" and shrinks the central
region still allowed to glow:

$$\\Delta r \\approx \\frac{\\Delta}{\\sqrt{1 + I/I_s}}$$

where $\\Delta$ is the ordinary diffraction-limited width. For $\\Delta = 250$ nm, $I = 24\\,I_s$ gives 50 nm. Scanning this
shrunken spot across the sample builds the image directly, with no fitting. Typical STED images reach 30 to 80 nm laterally,
about 100 nm in depth, and small fields have been recorded at 80 frames per second. The cost is intensity: the depletion
beam is strong, which bleaches dyes and can harm live cells. (In the table below, **fixed** samples are cells killed and
preserved with chemicals, so nothing moves during a long recording.)`,
    },
    {
      kind: 'text',
      md: `The two families compared, with structured illumination (SIM), which only doubles resolution but is gentle and
fast, for reference. SIM lights the sample with a fine pattern of stripes; the stripes beat against fine detail in the
sample to make coarser **moiré** fringes (the shimmering pattern you see when two fine fabrics overlap), which the lens
can pass, and a computer works back to the detail.


| Method | How neighbours are kept apart | Typical resolution | Best for |
|---|---|---|---|
| SIM | Patterned light, no switching | Up to about 2× better than diffraction | Live cells, many colours |
| STED | Doughnut forces all but the centre off | 30 to 80 nm | Scanning live or fixed samples, small fields fast |
| PALM / STORM | Random sparse switching, then fitting | About 20 nm | Fixed samples, nanoscale architecture |
| MINFLUX | Doughnut zero walked onto one molecule | About 1 nm precision; molecules 6 nm apart resolved | Positions within single **complexes** (several proteins bound together into one machine) |`,
    },
    {
      kind: 'text',
      md: `**MINFLUX** combines both ideas. Instead of collecting photons spread over a 250 nm spot, Francisco Balzarotti and
colleagues in Hell's lab (reported in 2016) probe one switched-on molecule with a doughnut whose dark centre is placed
close to it. Near the zero the emitted signal changes steeply with position, so each photon carries far more information:
for the same precision they needed about 22 times fewer photons than fitting a camera spot, reached about 1 nm precision,
and resolved molecules 6 nm apart.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"20 nm resolution" in a paper may mean localisation precision, a measured width of a known structure, or a
statistical estimate from the data, and these differ. Ask which, and whether the labelling was dense enough to support
it. A fluorescence image also shows only what was labelled: everything else in the cell is invisible.`,
    },
    {
      kind: 'text',
      md: `The next topic gets super-resolution a different way, by physically swelling the specimen. Later, cryo-electron
microscopy (imaging frozen molecules with a beam of electrons) uses the same $1/\\sqrt{N}$ statistics in reverse:
averaging thousands of noisy images of identical molecules.`,
    },
  ],
  worked: {
    problem: `A dye emitting at 670 nm is imaged through an NA 1.4 objective onto a camera whose pixels are 100 nm wide in the
specimen. One switching event gives $N = 1000$ detected photons on a background of $b = 10$ photons per pixel. Find the
ideal precision $s/\\sqrt{N}$, the precision with pixels and background, and the label spacing needed to make the most of it.`,
    steps: [
      'Spot width: $\\lambda/(2\\,\\text{NA}) = 670/2.8 \\approx 239.3$ nm, so $s = 239.3/2.355 \\approx 101.6$ nm.',
      'Ideal: $101.6/\\sqrt{1000} \\approx 3.2$ nm.',
      'Pixel term: $s^2 + a^2/12 = 10{,}324 + 833 \\approx 11{,}158$ nm². Background term: $8\\pi \\times 10 \\times 11{,}158 / (1000 \\times 100^2) \\approx 0.28$.',
      '$\\sigma^2 = (11{,}158/1000) \\times (1.78 + 0.28) \\approx 23$ nm², so $\\sigma \\approx 4.8$ nm.',
      'As a full width, $2.355 \\times 4.8 \\approx 11$ nm. Sampling at half that calls for a label every 5.6 nm or so, about $3 \\times 10^4$ per µm².',
    ],
    answer: `About 3 nm ideally and about 5 nm in practice, an 11 nm full width. Labels, not photons, usually limit the final
image: few structures can be labelled every 5 to 6 nm, which is one reason published images land near 20 nm.`,
  },
  problems: [
    {
      id: 'loc-precision',
      make(rng) {
        const nm = rng.pick([520, 580, 610, 670])
        const NA = rng.pick([1.3, 1.4, 1.49])
        const N = rng.pick([100, 300, 1000, 3000, 10000])
        const s = psfSigma(nm, NA)
        const answer = s / Math.sqrt(N)
        return {
          kind: 'numeric',
          prompt: `A single molecule emitting at ${nm} nm is imaged with an NA ${NA} objective and ${N.toLocaleString('en-US')} photons are
detected. Take the spot's full width as $\\lambda/(2\\,\\text{NA})$ and its Gaussian $s$ as that width divided by 2.355. What is the
ideal localisation precision $s/\\sqrt{N}$, in nm?`,
          answer,
          unit: 'nm',
          solution: `Width $= ${nm}/(2 \\times ${NA}) = ${fmt(nm / (2 * NA))}$ nm, so $s = ${fmt(s)}$ nm. Then
$${fmt(s)}/\\sqrt{${N}} \\approx$ ${num(answer)} nm.`,
        }
      },
    },
    {
      id: 'photons-needed',
      make(rng) {
        const s = rng.pick([90, 100, 110, 125])
        const target = rng.pick([2, 5, 10, 20])
        const answer = (s / target) ** 2
        return {
          kind: 'numeric',
          prompt: `A microscope's spot has Gaussian width $s = ${s}$ nm. Ignoring background and pixels ($\\sigma = s/\\sqrt{N}$), how
many photons must you detect from a molecule to locate it to ${target} nm?`,
          answer,
          unit: 'photons',
          solution: `$N = (s/\\sigma)^2 = (${s}/${target})^2 =$ ${num(answer)} photons. Halving the target error would need four times as many.`,
          hint: 'Square both sides of σ = s/√N.',
        }
      },
    },
    {
      id: 'sted-resolution',
      make(rng) {
        const delta = rng.pick([220, 250, 280])
        const ratio = rng.pick([3, 10, 24, 50, 100])
        const answer = delta / Math.sqrt(1 + ratio)
        return {
          kind: 'numeric',
          prompt: `A laser focused to a diffraction-limited spot gives a glowing region ${delta} nm wide. The STED doughnut's peak intensity is ${ratio} times the saturation intensity.
Using $\\Delta r \\approx \\Delta/\\sqrt{1 + I/I_s}$, how wide is the effective spot, in nm?`,
          answer,
          unit: 'nm',
          solution: `$${delta}/\\sqrt{1 + ${ratio}} = ${delta}/${fmt(Math.sqrt(1 + ratio))} \\approx$ ${num(answer)} nm.`,
        }
      },
    },
    {
      id: 'sted-intensity',
      make(rng) {
        const delta = rng.pick([200, 240, 300])
        const target = rng.pick([20, 30, 40, 60])
        const answer = (delta / target) ** 2 - 1
        return {
          kind: 'numeric',
          prompt: `To shrink a ${delta} nm spot to ${target} nm with STED, what ratio $I/I_s$ of depletion intensity to saturation
intensity is needed?`,
          answer,
          unit: '× I_s',
          solution: `$1 + I/I_s = (${delta}/${target})^2 = ${fmt((delta / target) ** 2)}$, so $I/I_s \\approx$ ${num(answer)}. Resolution
improves only as the square root of intensity, which is why STED needs strong beams.`,
        }
      },
    },
    {
      id: 'nyquist',
      make(rng) {
        const d = rng.pick([10, 20, 30, 50])
        const answer = (2 / d) ** 2 * 1e6
        return {
          kind: 'numeric',
          prompt: `To support a resolution of ${d} nm, labels must be no more than $d/2$ apart. In a membrane, how many labels per
µm² does that require at least?`,
          answer,
          unit: 'per µm²',
          solution: `Spacing $${d}/2 = ${d / 2}$ nm, so one label per $${d / 2}^2 = ${(d / 2) ** 2}$ nm². One µm² is $10^6$ nm², giving
${num(answer)} labels per µm².`,
        }
      },
    },
    {
      id: 'full-formula',
      make(rng) {
        const s = rng.pick([90, 100, 110])
        const a = rng.pick([80, 100, 130])
        const N = rng.pick([500, 1000, 2000, 5000])
        const b = rng.pick([1, 5, 10, 20])
        const answer = thompson(s, a, N, b)
        const sa2 = s * s + (a * a) / 12
        const bg = (8 * Math.PI * b * sa2) / (N * a * a)
        return {
          kind: 'numeric',
          prompt: `Use $\\sigma^2 = \\dfrac{s^2 + a^2/12}{N}\\left(\\dfrac{16}{9} + \\dfrac{8\\pi b\\,(s^2 + a^2/12)}{N a^2}\\right)$ with
$s = ${s}$ nm, pixel $a = ${a}$ nm, $N = ${N}$ photons and background $b = ${b}$ photons per pixel. What is $\\sigma$, in nm?`,
          answer,
          unit: 'nm',
          tolerance: 0.07,
          solution: `$s^2 + a^2/12 = ${fmt(sa2, 4)}$ nm². Background term $= 8\\pi \\times ${b} \\times ${fmt(sa2, 4)}/(${N} \\times ${a}^2) \\approx ${fmt(
            bg,
          )}$. So $\\sigma^2 = (${fmt(sa2, 4)}/${N})(1.778 + ${fmt(bg)}) \\approx ${fmt(answer * answer)}$ nm² and $\\sigma \\approx$ ${num(answer)} nm,
against the ideal $s/\\sqrt{N} = ${fmt(s / Math.sqrt(N))}$ nm.`,
        }
      },
    },
    {
      id: 'acquisition-time',
      make(rng) {
        const side = rng.pick([5, 10, 20])
        const density = rng.pick([2000, 5000, 10000])
        const perFrame = rng.pick([50, 100, 200])
        const frameMs = rng.pick([10, 30, 50])
        const molecules = side * side * density
        const frames = molecules / perFrame
        const answer = (frames * frameMs) / 1000 / 60
        return {
          kind: 'numeric',
          prompt: `A ${side} × ${side} µm field carries ${density.toLocaleString('en-US')} labels per µm². If you keep about ${perFrame}
molecules switched on per frame, each localised once, with ${frameMs} ms frames, how many minutes does it take to record every
label?`,
          answer,
          unit: 'min',
          solution: `${side * side} µm² × ${density} = ${num(molecules)} molecules; ÷ ${perFrame} per frame = ${num(frames)} frames;
× ${frameMs} ms = ${num((frames * frameMs) / 1000)} s ≈ ${num(answer)} min. Sparse switching trades time for resolution: minutes per
image, too slow for structures that move, which is why localisation microscopy is mostly used on fixed cells.`,
        }
      },
    },
    {
      id: 'palm-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put one cycle of a PALM or STORM acquisition in order.',
          items: [
            'Switch on a sparse random subset of labels with weak activation light',
            'Excite the active molecules and record a camera frame',
            'Let the active molecules switch off or bleach',
            'Fit each isolated spot to find its centre',
            'After thousands of cycles, plot all the centres as the image',
          ],
          solution: `Activation must leave active molecules farther apart than the diffraction limit, so each spot can be fitted
alone; the image is assembled only at the end from all the localisations.`,
        }
      },
    },
    {
      id: 'precision-not-resolution',
      make() {
        return {
          kind: 'choice',
          prompt: `A STORM image of a filament has 3 nm localisation precision, but only one label every 60 nm along the
filament. What resolution can it support along the filament?`,
          options: [
            'About 120 nm: by the sampling theorem, features need labels no farther apart than half their size.',
            'About 3 nm: resolution equals localisation precision.',
            'About 7 nm: the full width of the precision, 2.355 × 3 nm.',
            'About 60 nm: one label spacing is the smallest feature that can be drawn.',
          ],
          correct: 0,
          solution: `Precision says how well each dot is placed; resolution also needs enough dots. With samples 60 nm apart,
features smaller than about twice that spacing (120 nm) cannot be reconstructed.`,
        }
      },
    },
    {
      id: 'why-switch',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why must PALM and STORM keep only a sparse subset of molecules fluorescent in each frame?',
          options: [
            'So that each glowing molecule is farther than the diffraction limit from the next, and its spot can be fitted alone.',
            'To reduce phototoxicity, since activating all labels at once would kill the cell.',
            'Because fluorophores can only emit when their neighbours are dark.',
            'So that the camera is not saturated by too many photons.',
          ],
          correct: 0,
          solution: `Two molecules glowing together within about 200 nm make one blurred spot whose centre is neither molecule. Kept
sparse, each spot is a single molecule, located to a few nanometres.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'The Nobel Prize in Chemistry 2014, press release (nobelprize.org)',
      url: 'https://www.nobelprize.org/prizes/chemistry/2014/press-release/',
      detail: 'Betzig, Hell, Moerner "for the development of super-resolved fluorescence microscopy"; Abbe limit 0.2 µm; STED 2000; single-molecule microscopy 2006.',
    },
    {
      title: 'The Nobel Prize in Chemistry 2014, popular information (nobelprize.org)',
      url: 'https://www.nobelprize.org/prizes/chemistry/2014/popular-information/',
      detail: 'Moerner 1989 first single-molecule absorption; 1997 GFP variant switched by 488 and 405 nm; Hell 1994 proposal, 2000 E. coli three times better; Betzig 2006 lysosome membranes (Science 313:1642).',
    },
    {
      title: 'Wikipedia, "Super-resolution microscopy"',
      url: 'https://en.wikipedia.org/wiki/Super-resolution_microscopy',
      detail: 'STED Δr ≈ Δ/√(1 + Imax/Is); Δloc ≈ Δ/√N; Thompson–Mortensen formula with 16/9 term; FWHM ≈ 2.355σ; PSF ~250 nm; switching off in 10–100 ms; thousands of cycles; Nyquist labelling; STORM with Cy3/Cy5 pairs; 3D STORM ~20 nm lateral, ~50 nm axial; SIM up to about 2×; STED up to 80 frames/s.',
    },
    {
      title: 'Wikipedia, "STED microscopy"',
      url: 'https://en.wikipedia.org/wiki/STED_microscopy',
      detail: 'Hell and Wichmann 1994; Hell and Klar 1999; lateral typically 30–80 nm (down to 2.4 nm reported), axial ~100 nm; doughnut depletion beam; high intensity causes bleaching.',
    },
    {
      title: 'Wikipedia, "Photoactivated localization microscopy"',
      url: 'https://en.wikipedia.org/wiki/Photoactivated_localization_microscopy',
      detail: 'Betzig et al. 2006 (Science), Hess et al. 2006 (Biophys. J.), Rust, Bates & Zhuang 2006 (Nat. Methods); precision a few to tens of nm; error ∝ 1/√N; dyes brighter than fluorescent proteins; live imaging over seconds to tens of seconds.',
    },
    {
      title: 'Vaughan, Jia & Zhuang, "Ultra-bright photoactivatable fluorophores created by reductive caging", Nat. Methods 9, 1181 (2012)',
      url: 'https://dash.harvard.edu/server/api/core/bitstreams/7312037c-ff90-6bd4-e053-0100007fdf3b/content',
      detail: 'Existing photoactivatable probes, including fluorescent proteins, typically give on the order of 10³ detected photons per switching event.',
    },
    {
      title: 'Balzarotti et al., "Nanometer resolution imaging and tracking of fluorescent molecules with minimal photon fluxes" (arXiv:1611.03401, 2016; Science 2017)',
      url: 'https://arxiv.org/abs/1611.03401',
      detail: 'MINFLUX: about 22 times fewer detected photons than centroid localisation for the same precision; ~1 nm precision; molecules 6 nm apart resolved.',
    },
    {
      title: 'Thompson, Larson & Webb, "Precise nanometer localization analysis for individual fluorescent probes", Biophys. J. 82, 2775 (2002)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1302065/',
      detail: 'Precision scales as 1/√N when photon-limited and as 1/N when background-limited; pixel size near the PSF standard deviation.',
    },
  ],
}
