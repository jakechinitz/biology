import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')
/** An exact count with thousands separators, for plain text (outside math). */
const count = (value: number) => value.toLocaleString('en-US')

export const semTem: Topic = {
  id: 'l2-sem-tem',
  level: 2,
  unit: 'electrons',
  title: 'SEM and TEM: shining through versus scanning across',
  summary:
    'A transmission microscope sends electrons through a slice thinner than 100 nm and records a shadow of the stain; a scanning microscope rasters a fine probe over a surface and counts what comes back. One gives projections of the inside, the other landscapes of the outside.',
  prereqs: ['l2-em-samples'],
  minutes: 18,
  why: `Almost every picture of the inside of a cell you have ever seen, from the folded inner membrane of a mitochondrion to
ribosomes studding the endoplasmic reticulum (a maze of membrane sheets and tubes where many proteins are made), was
made with an electron microscope. There are two basic designs, and
they answer different questions: one shows a projection through a thin slice, the other a surface lit from the side.
Reading either kind of image correctly depends on knowing which one made it, and both become 3D methods in the next topics.`,
  body: [
    {
      kind: 'text',
      md: `Two famous kinds of electron picture look nothing alike. One is a flat grey slice through a cell, like an X-ray
of a loaf, with dark lines tracing the membranes inside. The other is a ghostly three-dimensional landscape, like a
photograph of a moonscape: bacteria lying like sausages on a plate, every bump in sharp relief. They come from two
different machines.

The previous topics gave electrons a wavelength of a few picometres and showed how to fix, stain and embed a cell
so that it survives a vacuum. There are two ways to turn a beam of those electrons into a picture.

- The **transmission electron microscope (TEM)** works like a slide projector. A broad beam, accelerated through
  typically 100-300 kV, passes *through* a specimen thinner than 100 nm. Magnetic lenses below the specimen form a
  magnified image on a camera, all pixels at once.
- The **scanning electron microscope (SEM)** works like a torch swept across a dark room. Lenses focus the beam to a spot under 10 nm
  wide, at 0.1-30 kV, and coils sweep it across the specimen line by line (a **raster**, as an old television painted
its picture). At each point a detector counts the electrons
  that come back out, and the image is assembled one pixel at a time.`,
    },
    {
      kind: 'text',
      md: `Max Knoll and Ernst Ruska made the first TEM images in 1931, and by 1933 their instrument beat the resolution of
the best light microscope; the first commercial TEM followed in 1939. Ruska received half the 1986 Nobel Prize in Physics
for it. Manfred von Ardenne built a high-resolution scanning instrument in 1937, but the first commercial SEM, the
Cambridge "Stereoscan", only reached the market in 1965.`,
    },
    {
      kind: 'text',
      md: `**What makes a TEM image dark.** Biological material is built of light atoms (carbon, hydrogen, oxygen, nitrogen)
that barely deflect a 100 kV electron, so an unstained section is nearly invisible. Heavy metals do deflect them.
The stains from the previous topic (compounds of osmium, uranium and lead, which bind membranes, proteins and nucleic
acids) scatter electrons to large angles, an **objective aperture** below the specimen blocks those scattered electrons, and so stained regions
arrive at the camera with fewer electrons and look dark. This is called **mass-thickness contrast**: darkness measures
how much heavy atom lies along each path.

So a conventional TEM picture of a cell is really a map of where the stain went.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A TEM image is a **projection**. Each pixel sums the scattering along the whole path of the beam through the slice,
so everything in a 70 nm thick section is flattened onto one plane. Features smaller than the section thickness overlap,
and the image cannot tell you which one is on top. Depth information is simply gone.`,
    },
    {
      kind: 'media',
      id: 'mitochondria-tem-howard',
      caption: 'A real TEM micrograph: a stained thin section of lung tissue with two mitochondria. It is a flat projection through the slice. The dark lines are stained membranes; notice the folded inner membranes.',
    },
    {
      kind: 'text',
      md: `The micrograph above is the classic case: thin sections through mitochondria, each showing the outer membrane
and the folded inner membranes, the **cristae**, as dark lines. (A mitochondrion has two membranes: a smooth outer skin
and an inner one folded inward many times, where the cell's fuel is burned.) George Palade's sections in the early 1950s gave the
"baffle" picture of cristae as broad folds open to the space between the membranes, and that picture filled textbooks for
decades. When electron tomography (3D reconstruction from tilted views, covered later in this level) was applied in the
mid-1990s, it showed that cristae connect to the inner boundary membrane through narrow tubes, the **crista
junctions**. Single projections of slices had hidden the 3D connections.

Palade's EM work also showed ribosomes on the endoplasmic reticulum, first described in 1955, and he shared the 1974
Nobel Prize in Physiology or Medicine for it.`,
    },
    {
      kind: 'text',
      md: `**What an SEM measures.** When the focused beam enters a solid, its electrons scatter through an *interaction volume*
reaching about a micrometre deep, a pear-shaped region where the beam's electrons bounce around. Two signals come back out:

| Signal | Energy | Comes from | Image shows |
|---|---|---|---|
| Secondary electrons (SE) | around 50 eV or less | knocked out of the top few nanometres | surface shape: slopes and edges facing the detector glow |
| Backscattered electrons (BSE) | close to the beam energy | beam electrons bounced back from deeper | composition: brightness rises with atomic number |

Because only the top few nanometres can release secondary electrons, a secondary-electron image is a map of the
**surface**, shaded as if lit from one side. That is why SEM pictures look like landscapes. Backscattered imaging picks
out heavy atoms instead, for example **colloidal gold** labels (tiny gold particles) 5 or 10 nm across bound to
**antibodies**, immune-system proteins that each grip one particular target, so the gold marks where that target sits.`,
    },
    {
      kind: 'media',
      id: 'ecoli-sem-niaid',
      caption: 'A real scanning electron micrograph of E. coli on a glass surface. This is a surface image: the rods look solid and lit from one side because edges facing the detector release more electrons. Any colour is added afterwards.',
    },
    {
      kind: 'text',
      md: `For surface imaging, cells are fixed, dehydrated, dried by *critical point drying* (removing liquid carbon dioxide
above its critical point so that no surface tension crushes them) and **sputter-coated**, sprayed with a thin film of
metal atoms (gold, or gold mixed with palladium) knocked off a metal target. The coating conducts away the electric charge
that the beam would otherwise pile up on the sample, which would deflect the beam and distort the image.

An SEM also keeps a tall specimen in focus. The beam is a very narrow cone, so its spot stays nearly the same size over a
large height range: a cone of half-angle $\\alpha$ widens by about $2\\alpha z$ over a height $z$, so a spot of width
$d$ stays sharp over a depth of roughly $d/\\alpha$. For a half-angle of 1 milliradian that depth is a thousand times the
spot size. A high-aperture light objective accepts a cone tens of degrees wide instead, and its focal depth is under a
micrometre (the diffraction-limit topic). That is why whole bacteria in an SEM image are sharp from top to bottom.`,
    },
    {
      kind: 'text',
      md: `**Resolution in practice.** The optics are rarely what limits a biological image:

| Instrument | Best resolution reported |
|---|---|
| Light microscope | about 200 nm |
| SEM | below 1 nm to 20 nm depending on the instrument; 0.4 nm best (2009) |
| TEM, no aberration corrector | about 0.2 nm |
| TEM, aberration-corrected | below 0.05 nm (50 pm) |

For a stained plastic section, the sample sets the limit long before the lenses do: the stain coats structures in
grains rather than outlining atoms, the section is 50-100 nm thick, and the beam damages organic material. Thick-section
**tomograms** (3D reconstructions, covered later in this level) of **mitotic spindles**, the scaffold of protein tubes
(**microtubules**) that pulls the cell's copied DNA, packed into chromosomes, apart when a cell divides, reach about 2.3 nm,
enough to count individual microtubules. Seeing proteins themselves
needs the cryo methods at the end of this level.`,
    },
    {
      kind: 'text',
      md: `**An SEM image is a grid of measurements.** Its pixel size is the field width divided by the number of pixels per
line, and it must be at most half the size of the smallest detail you want (the **sampling rule**, or Nyquist
criterion, from signal processing: to capture a wave you need at least two samples per cycle, one on a crest and one in
a trough).
Every pixel costs a *dwell time* while the beam sits there collecting electrons, so

$$t_{\\text{image}} = N_{\\text{pixels}} \\times t_{\\text{dwell}}$$

Halving the pixel size over the same field quadruples the number of pixels and the time. This arithmetic dominates the
next topic, where whole brains are imaged pixel by pixel.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Brightness means different things in the two microscopes. In a TEM, dark means "heavy metal along this path", not
"dense biology". In an SEM, bright means "many secondary electrons escaped here", which depends on slope and edges. The
vivid colours in published SEM images are added afterwards (false colour); electrons carry no colour.`,
    },
  ],
  worked: {
    problem: `You want an SEM image of a 50 µm × 50 µm patch of a tissue block with 5 nm pixels, and the beam dwells 100 ns on
each pixel. How many pixels is that, and how long does one image take? What happens if you switch to 2.5 nm pixels?`,
    steps: [
      'Pixels per line: $50\\,\\mu\\text{m} / 5\\,\\text{nm} = 50{,}000 / 5 = 10{,}000$.',
      'Pixels per image: $10{,}000^2 = 10^8$.',
      'Time: $10^8 \\times 100 \\times 10^{-9}\\,\\text{s} = 10$ s.',
      'At 2.5 nm pixels, each line has twice as many pixels and there are twice as many lines: $4 \\times 10^8$ pixels and 40 s.',
    ],
    answer: `About $10^8$ pixels and 10 seconds; halving the pixel size makes it 40 seconds. One image is quick, but a block
imaged slice by slice needs thousands of them, which is why volume EM is limited by imaging time and data.`,
  },
  problems: [
    {
      id: 'scan-time',
      make(rng) {
        const field = rng.pick([20, 40, 50, 80, 100])
        const pixel = rng.pick([2, 4, 5, 8, 10])
        const dwell = rng.pick([50, 100, 200, 500])
        const perLine = (field * 1000) / pixel
        const pixels = perLine * perLine
        const t = pixels * dwell * 1e-9
        return {
          kind: 'numeric',
          prompt: `An SEM scans a square field ${field} µm wide with ${pixel} nm pixels and dwells ${dwell} ns on each pixel.
How many seconds does one image take?`,
          answer: t,
          unit: 's',
          solution: `Pixels per line: ${field * 1000} nm / ${pixel} nm = ${num(perLine)}. Pixels: ${num(perLine)}² = ${num(pixels)}.
Time: ${num(pixels)} × ${dwell} ns = ${num(t)} s.`,
          hint: 'Count pixels per line, square it, multiply by the dwell time.',
        }
      },
    },
    {
      id: 'sampling',
      make(rng) {
        const detail = rng.pick([4, 6, 8, 10, 20])
        const field = rng.pick([10, 20, 30, 50])
        const pixel = detail / 2
        const perLine = (field * 1000) / pixel
        return {
          kind: 'numeric',
          prompt: `To resolve details ${detail} nm apart, pixels may be at most half that size. With pixels of exactly that
size, how many pixels does each line of a ${field} µm wide field need?`,
          answer: perLine,
          unit: 'pixels',
          solution: `Pixel size: ${detail} / 2 = ${pixel} nm. Pixels per line: ${field * 1000} nm / ${pixel} nm = ${num(perLine)}.`,
        }
      },
    },
    {
      id: 'camera-pixel',
      make(rng) {
        const cameraUm = rng.pick([5, 6.5, 14, 15])
        const mag = rng.pick([5000, 10000, 20000, 50000, 100000])
        const specimenNm = (cameraUm * 1000) / mag
        return {
          kind: 'numeric',
          prompt: `A TEM camera has pixels ${cameraUm} µm wide, and the microscope magnifies the specimen ${count(mag)} times
onto the camera. What width of specimen, in nm, does each camera pixel cover?`,
          answer: specimenNm,
          unit: 'nm',
          solution: `Divide the camera pixel by the magnification: ${count(cameraUm * 1000)} nm / ${count(mag)} = ${num(specimenNm)} nm.`,
          hint: 'A specimen length is magnified onto the camera, so go backwards by dividing.',
        }
      },
    },
    {
      id: 'sections-through-cell',
      make(rng) {
        const cell = rng.pick([1, 2, 10, 15, 20])
        const thick = rng.pick([40, 50, 70, 100])
        const n = (cell * 1000) / thick
        return {
          kind: 'numeric',
          prompt: `How many consecutive sections ${thick} nm thick would it take to cut all the way through a cell
${cell} µm deep?`,
          answer: n,
          unit: 'sections',
          solution: `${cell} µm = ${cell * 1000} nm, and ${cell * 1000} / ${thick} = ${num(n)} sections. One TEM image shows one of them,
which is why reconstructing whole cells needs serial sections.`,
        }
      },
    },
    {
      id: 'depth-of-field',
      make(rng) {
        const spot = rng.pick([2, 5, 10, 20])
        const mrad = rng.pick([1, 2, 5, 10])
        const depthUm = spot / (mrad / 1000) / 1000
        return {
          kind: 'numeric',
          prompt: `An SEM beam forms a spot ${spot} nm wide and converges with a half-angle of ${mrad} mrad. Using depth of field
$\\approx d/\\alpha$, over roughly how many µm of height does the specimen stay in focus?`,
          answer: depthUm,
          unit: 'µm',
          solution: `$d/\\alpha = ${spot}\\,\\text{nm} / ${fmt(mrad / 1000)} = ${fmt(spot / (mrad / 1000))}$ nm $=$ ${num(depthUm)} µm.`,
          hint: '1 mrad = 0.001 rad.',
        }
      },
    },
    {
      id: 'which-microscope',
      make(rng) {
        const cases = [
          {
            q: 'You want to see how the cristae inside a mitochondrion are arranged in a fixed (chemically preserved) liver cell.',
            options: [
              'TEM of a thin stained section, because the cristae are inside the organelle',
              'SEM with secondary electrons, because it shows surfaces in sharp relief',
              'SEM with backscattered electrons of the intact, coated cell',
              'A light microscope with oil immersion, because cristae are about 200 nm apart',
            ],
            correct: 0,
            why: 'Cristae are internal membranes. Only a thin section imaged in transmission shows them; SEM of an intact coated cell sees the outside.',
          },
          {
            q: 'You want to see the shape of bacteria and the pili (fine hair-like fibres) on their surface as they sit on a glass slip.',
            options: [
              'SEM with secondary electrons of the dried, coated sample',
              'TEM of a thin section cut across the bacteria',
              'TEM of an unstained section, so the surface is not hidden by stain',
              'Backscattered SEM, because the surface is made of heavy atoms',
            ],
            correct: 0,
            why: 'Secondary electrons escape only from the top few nanometres, so they map surface shape: whole cells and their appendages in relief.',
          },
          {
            q: 'You want to find where 10 nm gold particles bound to an antibody sit on a cell surface.',
            options: [
              'SEM with backscattered electrons, whose signal rises steeply with atomic number',
              'SEM with secondary electrons only, since gold is coated anyway',
              'TEM of a 100 nm section, because transmission sees through the gold',
              'A light microscope, since gold particles are bright',
            ],
            correct: 0,
            why: 'Gold (atomic number 79) backscatters far more strongly than the carbon-rich cell, so the labels light up in a backscattered image.',
          },
        ]
        const c = rng.pick(cases)
        return {
          kind: 'choice',
          prompt: c.q + ' Which approach fits best?',
          options: c.options,
          correct: c.correct,
          solution: c.why,
        }
      },
    },
    {
      id: 'dark-membranes',
      make() {
        return {
          kind: 'choice',
          prompt: 'In a TEM image of an osmium-stained section, membranes appear as dark lines. Why?',
          options: [
            'Osmium bound to the lipids scatters electrons to large angles, and the objective aperture blocks them.',
            'Membranes are the densest biological material, so they absorb the electrons.',
            'Membranes emit fewer secondary electrons than the cytoplasm around them.',
            'The electron wavelength is longer than a membrane, so membranes diffract the beam.',
          ],
          correct: 0,
          solution: `TEM contrast in stained sections is mass-thickness contrast. Light atoms barely scatter; the heavy osmium sends
electrons outside the aperture, so fewer reach the camera at those points.`,
        }
      },
    },
    {
      id: 'projection-explain',
      make() {
        return {
          kind: 'explain',
          prompt: `Thin-section TEM led to the "baffle" model of mitochondrial cristae, which tomography later replaced with narrow
crista junctions. In two or three sentences, explain how images of thin sections could mislead in this way.`,
          modelAnswer: `A TEM image is a projection of a slice tens of nanometres thick, and each slice cuts the folded inner membrane at
some angle, so one sees only cross-sections of a 3D shape. Narrow tubular connections are easily missed or look like
broad openings in individual slices, and the image cannot say what lies above or below. Tomography records the same
region from many tilt angles and reconstructs it in 3D, which revealed the junctions.`,
          rubric: [
            'Says a TEM image is a 2D projection of a slab, losing depth',
            'Explains that a slice shows only cross-sections, so 3D connectivity is ambiguous',
            'Notes that 3D reconstruction (tomography or serial sections) resolved it',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Transmission electron microscopy"',
      url: 'https://en.wikipedia.org/wiki/Transmission_electron_microscopy',
      detail:
        'Specimen an ultrathin section < 100 nm; gun typically ~100-300 kV; first TEM 1931 (Knoll and Ruska), resolution beyond light 1933, first commercial 1939; mass-thickness contrast with objective aperture; heavy-metal stains (osmium, lead, uranium, gold); aberration-corrected resolution below 50 pm, about 200 pm uncorrected.',
    },
    {
      title: 'Wikipedia, "Scanning electron microscope"',
      url: 'https://en.wikipedia.org/wiki/Scanning_electron_microscope',
      detail:
        'Beam 0.1-30 keV focused to < 10 nm; interaction depth about 1 µm; secondary electrons ~50 eV from the top few nm; BSE signal strongly related to atomic number; colloidal gold 5 or 10 nm; resolution < 1 nm to 20 nm, 0.4 nm best (2009); von Ardenne 1937; Stereoscan 1965; critical point drying and gold or gold-palladium sputter coating.',
    },
    {
      title: 'Wikipedia, "Electron microscope"',
      url: 'https://en.wikipedia.org/wiki/Electron_microscope',
      detail: 'Light microscope about 200 nm; 1931 Knoll and Ruska images, 1933 first EM beating optical resolution.',
    },
    {
      title: 'Nobel Prize in Physics 1986, summary',
      url: 'https://www.nobelprize.org/prizes/physics/1986/summary/',
      detail: 'Ernst Ruska, one half, "for his fundamental work in electron optics, and for the design of the first electron microscope".',
    },
    {
      title: 'Wikipedia, "Crista"',
      url: 'https://en.wikipedia.org/wiki/Crista',
      detail: 'Baffle model (Palade 1953) entered most textbooks; crista junction model (Daems and Wisse 1966) rediscovered by EM tomography in the mid-1990s, now widely accepted.',
    },
    {
      title: 'Wikipedia, "George Emil Palade"',
      url: 'https://en.wikipedia.org/wiki/George_Emil_Palade',
      detail: '1974 Nobel Prize in Physiology or Medicine with Claude and de Duve for EM and cell fractionation; ribosomes of the ER first described 1955.',
    },
    {
      title: 'Peddie et al. (2022), "Volume electron microscopy", Nature Reviews Methods Primers 2:51',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7614724/',
      detail: 'ssTEM sections generally 50-100 nm; serial-section tomography of spindles at 2.3 nm resolution, enough to count microtubules.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell, 7th ed.', detail: 'Ch. 9, Visualizing cells and molecules (electron microscopy)' },
  ],
}
