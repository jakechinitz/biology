import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')

/** Two-photon scattering lengths in grey matter (Helmchen & Denk 2005): 50–100 µm at 630 nm (extracted), ~200 µm at 800 nm in vivo. */
const LS_800_UM = 200

export const confocal: Topic = {
  id: 'l2-confocal',
  level: 2,
  unit: 'fluorescence',
  title: 'Optical sectioning: confocal and two-photon',
  summary: 'A pinhole, or excitation that needs two photons at once, keeps only light from the focal plane, so thick living samples can be imaged slice by slice.',
  prereqs: ['l2-fluorescence', 'l2-diffraction-limit'],
  minutes: 18,
  why: `A widefield fluorescence image of anything thicker than a few micrometres is a sharp slice buried in haze from all
the other slices. Confocal and two-photon microscopes remove that haze, so you can take clean optical sections through a
cell, an embryo (a young animal still developing from a single egg cell) or a living brain and stack them into three dimensions. They are the workhorses of tissue and
neuroscience imaging, and their trade-offs between speed, depth and light dose set up the next topic.`,
  body: [
    {
      kind: 'text',
      md: `Put a slice of mouse brain 100 µm thick, with some of its neurons (nerve cells) glowing green, under an
ordinary widefield fluorescence microscope. Focus on one layer and you see a few sharp cells floating in a bright green
fog: the glow of every other layer, out of focus, laid on top. It is like trying to read one page of a book held up to
a window with all the other pages behind it.

Why does widefield fluorescence have no depth discrimination? Follow the excitation light as it converges to a
focus and spreads out again. Ignoring absorption, the full beam power crosses every plane: above the focus it is spread
over a wider disc, at the focus over a tiny one, but the total is the same. With ordinary (one-photon) excitation, the
number of molecules excited in a plane is proportional to the power crossing it, so **every plane glows equally in
total**, the out-of-focus ones merely blurred, and all of it adds to the image.`,
    },
    {
      kind: 'text',
      md: `The **confocal** microscope fixes this at the detector. A **laser** (a source that makes a narrow, intense beam
of a single pure colour) is focused to a diffraction-limited spot in the specimen. The emitted light goes back through
the objective and is focused onto a small **pinhole**, a hole in a metal plate, placed where the image of that spot lands
(the two foci are "con-focal"). Behind the pinhole a sensitive light detector counts the photons that get through.

Light from the focal spot passes through. Light from a plane a
distance $z$ above or below arrives at the pinhole as a defocused disc whose area grows roughly as $z^2$, so only a
fraction falling roughly as $1/z^2$ gets through. The image is built one point (one pixel) at a time by scanning the
spot across the sample with two small tilting mirrors, one sweeping left to right and one stepping down, as an old
television tube painted its picture line by line.`,
    },
    {
      kind: 'text',
      md: `The pinhole is usually set to about **1 Airy unit**, the diameter of the central Airy disk, $1.22\\lambda/\\text{NA}$,
projected to the pinhole plane. That keeps the central spot and blocks the rings. Closing it further sharpens the section
and slightly improves lateral resolution (by up to $\\sqrt{2}$ in the ideal limit), but throws away light the sample paid
for in bleaching. In practice confocal optical sections reach about 0.5 to 0.8 µm with an NA 1.4 objective.`,
    },
    {
      kind: 'text',
      md: `Marvin Minsky built the first confocal scanning microscope in 1955 and filed a patent in 1957; it moved the
**stage** (the platform holding the slide), not the beam, and took about ten seconds per image. Laser scanning came in
1969 to 1971, and in the mid-1980s William Amos and John White at the MRC Laboratory of Molecular Biology in Cambridge,
a British government-funded research institute, built a beam-scanning version that took four
512-line images a second. A single scanned spot still limits speed: about one frame per second is typical, faster with
special scanners. **Spinning-disk** confocals scan thousands of pinholes in parallel onto a camera, gentler on living
cells and faster, at the cost of crosstalk between pinholes in thick samples.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `The pinhole rejects out-of-focus *light*, not out-of-focus *excitation*. Each time the spot is scanned, the whole
cone of laser light above and below the focus excites and bleaches molecules there, and their photons are thrown away.
Recording a 3D stack of 50 planes illuminates the rest of the sample about 50 times over.`,
    },
    {
      kind: 'text',
      md: `Depth is the other limit. Tissue **scatters** light, as fog or milk does: it is white and cloudy because light
bounces off its countless small structures. In brain **grey matter** (the outer layer of the brain, packed with nerve
cell bodies) a visible photon travels on average only 50 to 100 µm before being deflected. Scattered excitation no longer reaches the focus, and scattered emission no longer
reaches the pinhole. High-resolution confocal imaging of tissue is therefore restricted to less than about 100 µm below
the surface.`,
    },
    {
      kind: 'text',
      md: `**Two-photon excitation** moves the sectioning from the detector to the excitation. Maria Göppert Mayer showed in
her 1931 doctoral thesis that a molecule can absorb two photons at the same instant, each carrying half the needed
energy. Two 920 nm **infrared** photons (just beyond red, invisible to the eye) together deliver the energy of one
460 nm blue photon, so a green fluorophore can be
excited by light it cannot absorb one photon at a time. Winfried Denk, James Strickler and Watt Webb built the first
two-photon microscope at Cornell in 1990.`,
    },
    {
      kind: 'text',
      md: `The key is that two photons must arrive together, so the excitation rate goes as the **square** of the intensity,
$I^2$. Redo the plane-by-plane accounting. A plane where the beam is spread over area $A$ has intensity $P/A$, and the
two-photon excitation summed over the plane is

$$\\int I^2\\, dA \\approx \\left(\\frac{P}{A}\\right)^2 A = \\frac{P^2}{A}$$

Away from the focus, $A$ grows as $z^2$, so the excitation per plane falls as $1/z^2$. Almost all excitation happens in a
focal volume of about one femtolitre ($10^{-15}$ litre, a cube about 1 µm on a side). There is nothing out of focus to reject, so **no pinhole is needed**, and every
emitted photon that reaches the detector, scattered or not, belongs to the focal spot.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Confocal: excite everywhere in the cone, then reject out-of-focus light with a pinhole. Two-photon: excite only at
the focus, because the signal goes as intensity squared, and collect everything.`,
    },
    {
      kind: 'text',
      md: `Two-photon absorption is extremely improbable at ordinary intensities, so the light is concentrated in time as well
as space. A titanium-sapphire laser (a laser whose light is made in a sapphire crystal laced with titanium), tunable
over about 700 to 1100 nm, emits **pulses** (brief flashes) about 100 fs long at 80 to 100 MHz (80 to 100 million
flashes per second). Each pulse lasts $\\tau$ and they repeat at frequency $f$, so the light is on only a fraction
$\\tau f \\approx 10^{-5}$ of the time (the **duty cycle**), so for the same average power the peak intensity is
about $10^5$ times higher, and since the signal goes as intensity squared, the time-averaged two-photon signal is about
$10^5$ times what a continuous beam would give.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Infrared light scatters less: in living brain the scattering length at 800 nm is about **200 µm**, against 50 to
100 µm for red-visible light. Two-photon microscopes image **600 to 800 µm** into mouse **neocortex** (the wrinkled
outer sheet of the mammalian brain; also just "cortex") with about 1 W of laser power, and
up to about 1 mm with amplified lasers (which pack more energy into each pulse), versus under 100 µm for high-resolution confocal imaging.`,
    },
    {
      kind: 'text',
      md: `The signal still fades with depth. Only unscattered ("ballistic") excitation light reaches the focus, a fraction
$e^{-z/\\ell_s}$ at depth $z$, where $\\ell_s$ is the scattering length, and the two-photon signal goes as its square, $e^{-2z/\\ell_s}$. Raising the laser power
compensates until heating, or fluorescence excited near the surface, takes over.

| | Widefield | Point-scanning confocal | Spinning disk | Two-photon |
|---|---|---|---|---|
| Optical sectioning | None | Pinhole | Pinholes | Excitation itself |
| Speed | Camera frame rate | About 1 frame/s | Camera rate | About 1 frame/s, faster with fast scanners |
| Depth in tissue | Surface only | Under 100 µm | Under 100 µm | Up to about 1 mm |
| Out-of-focus bleaching | Everywhere | Throughout the cone | Throughout the cone | Mostly confined to the focus |
| Cost | Low | Moderate | Moderate | High (femtosecond laser) |`,
    },
    {
      kind: 'text',
      md: `Two-photon has costs too. Bleaching and damage at the focus also rise as the square (or faster) of the power. The
longer excitation wavelength gives a larger focal spot, so for thin cells on a coverslip (the thin glass square the
sample sits under) a confocal resolves slightly better, and the lasers are expensive.

The next topic takes a third route: light only the focal plane, from the side, and
record the whole plane at once.`,
    },
  ],
  worked: {
    problem: `A two-photon microscope images neurons in mouse cortex, where the scattering length at its 800 nm wavelength is
about 200 µm. (a) What fraction of the surface signal remains at 400 µm depth at the same power? (b) By what factor must the
laser power rise to restore it? (c) The laser gives 100 fs pulses at 80 MHz: what is the two-photon advantage $1/(\\tau f)$
over a continuous beam of the same average power?`,
    steps: [
      'Signal fraction: $e^{-2z/\\ell_s} = e^{-2 \\times 400/200} = e^{-4} \\approx 0.018$, under 2% of the surface signal.',
      'The signal goes as power squared times $e^{-2z/\\ell_s}$, so power must rise by $e^{z/\\ell_s} = e^{2} \\approx 7.4$ to compensate.',
      'Duty cycle: $\\tau f = 100 \\times 10^{-15} \\times 80 \\times 10^6 = 8 \\times 10^{-6}$; advantage $1/(\\tau f) = 1.25 \\times 10^5$.',
    ],
    answer: `About 1.8% of the surface signal remains; power must rise about 7.4-fold; pulsing gives about $10^5$ times more
two-photon excitation than a continuous beam of equal average power.`,
  },
  problems: [
    {
      id: 'pinhole-size',
      make(rng) {
        const nm = rng.pick([450, 520, 600, 680])
        const { M, NA } = rng.pick([
          { M: 40, NA: 1.3 },
          { M: 60, NA: 1.4 },
          { M: 63, NA: 1.4 },
          { M: 100, NA: 1.45 },
          { M: 20, NA: 0.75 },
        ])
        const auSample = (1.22 * nm) / NA
        const answer = (auSample * M) / 1000
        return {
          kind: 'numeric',
          prompt: `A confocal uses a ${M}× objective of NA ${NA} and detects ${nm} nm emission. If the pinhole sits in the image plane
at this magnification, how wide must it be for 1 Airy unit (diameter $1.22\\lambda/\\text{NA}$ in the specimen), in µm?`,
          answer,
          unit: 'µm',
          solution: `In the specimen: $1.22 \\times ${nm}/${NA} \\approx ${fmt(auSample)}$ nm. Magnified ${M}×: $${fmt(auSample * M)}$ nm
$\\approx$ ${num(answer)} µm.`,
        }
      },
    },
    {
      id: 'two-photon-wavelength',
      make(rng) {
        const { name, ex } = rng.pick([
          { name: 'EGFP', ex: 488 },
          { name: 'fluorescein', ex: 494 },
          { name: 'ECFP', ex: 434 },
          { name: 'EYFP', ex: 513 },
          { name: 'mCherry', ex: 587 },
        ])
        const answer = 2 * ex
        return {
          kind: 'numeric',
          prompt: `${name} absorbs one photon best at ${ex} nm. Roughly what wavelength would two photons absorbed together each need to
deliver the same total energy, in nm?`,
          answer,
          unit: 'nm',
          tolerance: 0.02,
          solution: `Each photon carries half the energy, and $E = hc/\\lambda$, so each needs twice the wavelength: $2 \\times ${ex} =$
${answer} nm. ${
            answer > 1100 ? 'That is beyond a titanium-sapphire laser\'s range (about 700 to 1100 nm), so red proteins need other lasers.' : 'Within a titanium-sapphire laser\'s range. Real two-photon spectra are broader and often shifted, so the best wavelength is measured.'
          }`,
        }
      },
    },
    {
      id: 'power-scaling',
      make(rng) {
        const factor = rng.pick([1.5, 2, 3, 0.5])
        const twoPhoton = rng.next() < 0.6
        const answer = twoPhoton ? factor ** 2 : factor
        return {
          kind: 'numeric',
          prompt: `In a ${twoPhoton ? 'two-photon' : 'one-photon confocal'} microscope, the laser power is multiplied by ${factor}. Below
saturation (the point where the fluorophores are excited so often they cannot keep up), by what factor does the fluorescence from the focus change?`,
          answer,
          unit: '×',
          solution: twoPhoton
            ? `Two-photon excitation goes as intensity squared: $${factor}^2 = $ ${num(answer)}. So does bleaching at the focus.`
            : `One-photon excitation is linear in intensity: ${num(answer)}.`,
        }
      },
    },
    {
      id: 'off-focus',
      make(rng) {
        const k = rng.pick([1, 2, 3, 5, 10])
        const answer = (1 / (1 + k * k)) * 100
        return {
          kind: 'numeric',
          prompt: `A focused beam's area grows with distance $z$ from the focus as $A(z) = A_0[1 + (z/z_R)^2]$, where $z_R$ is the
distance over which the area doubles. In a plane at
$z = ${k}\\,z_R$, what is the total two-photon excitation in that plane, as a percentage of that in the focal plane? (One-photon
excitation would be 100%.)`,
          answer,
          unit: '%',
          solution: `Two-photon excitation per plane goes as $P^2/A$, so the ratio is $A_0/A = 1/(1 + ${k}^2) =$ ${num(answer)}%.`,
          hint: 'Per-plane two-photon excitation is proportional to $1/A$.',
        }
      },
    },
    {
      id: 'duty-cycle',
      make(rng) {
        const tauFs = rng.pick([70, 100, 150, 200])
        const fMHz = rng.pick([1, 10, 80, 100])
        const answer = 1 / (tauFs * 1e-15 * fMHz * 1e6)
        return {
          kind: 'numeric',
          prompt: `A laser emits ${tauFs} fs pulses at ${fMHz} MHz. Treating each pulse as a flat-topped burst, how many times more
two-photon excitation does it give than a continuous beam of the same average power? Use $1/(\\tau f)$.`,
          answer,
          unit: '×',
          solution: `$\\tau f = ${tauFs} \\times 10^{-15} \\times ${fMHz} \\times 10^6 = ${fmt(tauFs * 1e-15 * fMHz * 1e6)}$, so the advantage is
${num(answer)}. Peak intensity is higher by $1/(\\tau f)$ for a fraction $\\tau f$ of the time, and $I^2$ averages to $1/(\\tau f)$
times the continuous value.`,
        }
      },
    },
    {
      id: 'depth',
      make(rng) {
        const z = rng.pick([100, 200, 300, 500, 600])
        const askPower = rng.next() < 0.5
        const answer = askPower ? Math.exp(z / LS_800_UM) : Math.exp((-2 * z) / LS_800_UM) * 100
        return {
          kind: 'numeric',
          prompt: askPower
            ? `In living cortex the scattering length at 800 nm is about ${LS_800_UM} µm. To keep the two-photon signal from a neuron
${z} µm deep equal to that at the surface, by what factor must the laser power increase? (Signal $\\propto P^2 e^{-2z/\\ell_s}$.)`
            : `In living cortex the scattering length at 800 nm is about ${LS_800_UM} µm. At fixed power, what percentage of the surface
two-photon signal comes from a neuron ${z} µm deep? (Signal $\\propto e^{-2z/\\ell_s}$.)`,
          answer,
          unit: askPower ? '×' : '%',
          solution: askPower
            ? `Need $P^2 e^{-2z/\\ell_s}$ constant, so $P \\propto e^{z/\\ell_s} = e^{${z}/${LS_800_UM}} \\approx$ ${num(answer)}.`
            : `$e^{-2 \\times ${z}/${LS_800_UM}} = e^{${fmt((-2 * z) / LS_800_UM)}} \\approx$ ${num(answer)}%.`,
        }
      },
    },
    {
      id: 'frame-time',
      make(rng) {
        const px = rng.pick([256, 512, 1024])
        const dwell = rng.pick([0.5, 1, 2, 4])
        const answer = px * px * dwell * 1e-6
        return {
          kind: 'numeric',
          prompt: `A point-scanning confocal records a ${px} × ${px} image, spending ${dwell} µs on each pixel. Ignoring the time to turn
the scan around, how many seconds does one frame take?`,
          answer,
          unit: 's',
          solution: `$${px}^2 \\times ${dwell}$ µs $= ${fmt(px * px * dwell)}$ µs $\\approx$ ${num(answer)} s. A camera records all pixels of a
plane at once, which is why spinning-disk and light-sheet microscopes are faster.`,
        }
      },
    },
    {
      id: 'why-no-pinhole',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does a two-photon microscope give optical sections without a pinhole?',
          options: [
            'Excitation goes as intensity squared, so it is confined to the focus; there is no out-of-focus fluorescence to reject.',
            'Infrared light cannot travel more than a micrometre past the focus before being absorbed.',
            'The detector is gated to record only photons that arrive within 100 fs of each pulse.',
            'Out-of-focus fluorescence is infrared and is removed by the emission filter.',
          ],
          correct: 0,
          solution: `Per plane, two-photon excitation falls as $1/A \\propto 1/z^2$ away from the focus, while one-photon excitation
is the same in every plane. With nothing excited out of focus, even scattered emission photons can be counted.`,
        }
      },
    },
    {
      id: 'confocal-bleach',
      make() {
        return {
          kind: 'choice',
          prompt: 'A researcher records a 60-plane confocal stack of a living embryo (a young animal developing from an egg, here a ball of cells) and finds the deepest planes dim and bleached before they were imaged. Why?',
          options: [
            'Each scan excites the whole cone above and below the focus, so every plane takes a dose from all 60 scans though it is detected only once.',
            'The pinhole focuses laser light onto the deep planes, concentrating the dose there.',
            'Bleaching spreads by diffusion of damaged fluorophores from the imaged plane.',
            'Confocal microscopes only bleach the plane in focus, so the dimming must be biological.',
          ],
          correct: 0,
          solution: `The pinhole filters what is detected, not what is excited. One-photon excitation is the same in every plane
of the cone, so the dose to the whole sample scales with the number of planes. Two-photon and light-sheet microscopes avoid
this.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Confocal microscopy"',
      url: 'https://en.wikipedia.org/wiki/Confocal_microscopy',
      detail: 'Pinhole in a conjugate plane blocks out-of-focus light; pinhole of 1 Airy unit passes the first diffraction order; ideal √2 resolution enhancement; Minsky built 1955, patent filed 1957 (US 3013467, 1961); Davidovits and Egger laser scanning 1969/1971; Amos and White (MRC LMB) mid-1980s, four images/s with 512 lines; spinning-disk pinhole crosstalk in thick samples.',
    },
    {
      title: 'MicroscopyU (Nikon), "Introductory Confocal Concepts"',
      url: 'https://www.microscopyu.com/techniques/confocal/introductory-confocal-concepts',
      detail: 'Widefield haze problematic above about 2 µm thickness; single-beam galvanometer scanning about one frame per second; early stage-scanning confocals about 10 s per image.',
    },
    {
      title: 'Nikon MicroTools, "Resolution Calculator"',
      url: 'https://www.microscope.healthcare.nikon.com/microtools/resolution-calculator/',
      detail: 'Confocal axial resolution 1.43ηλ/NA² for pinholes ≤ 0.3 AU, rising to 2ηλ/NA² for open pinholes (≈ 0.54 to 0.8 µm at NA 1.4, n 1.515, λ 488–520 nm).',
    },
    {
      title: 'Wikipedia, "Two-photon excitation microscopy"',
      url: 'https://en.wikipedia.org/wiki/Two-photon_excitation_microscopy',
      detail: 'Göppert Mayer 1931 thesis; Denk, Strickler and Webb, Cornell, 1990; Ti-sapphire ~700–1100 nm, ~100 fs pulses at ~80 MHz; quadratic dependence; focal volume ~1 fL; no pinhole; tissue up to about 1 mm; bleaching scales with the square of power; confocal better resolution for thin objects; lasers more expensive.',
    },
    {
      title: 'Helmchen & Denk, "Deep tissue two-photon microscopy", Nature Methods 2, 932–940 (2005)',
      url: 'https://labs.pbrc.edu/cellbiology/documents/nature2pmicro.pdf',
      detail: 'Scattering length in grey matter 50–100 µm at 630 nm (extracted tissue), ~200 µm at 800 nm in vivo; 100 fs pulses at ~100 MHz; two-photon advantage 1/(τ f_R) ≈ 10⁵; F ∝ e^{−2z/ls}; ~1 W allows 600–800 µm in neocortex, up to 1 mm with regenerative amplifiers; confocal high-resolution imaging limited to < 100 µm.',
    },
  ],
}
