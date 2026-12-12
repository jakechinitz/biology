import { fmt as fmtPlain, num as numPlain } from '../answers'
import type { Topic } from '../types'

/** fmt and num with thousands separators braced, so KaTeX does not space them as punctuation ("1{,}400"). */
const fmt = (value: number, figures?: number) => fmtPlain(value, figures).replace(/,/g, '{,}')
const num = (value: number, figures?: number) => numPlain(value, figures).replace(/,/g, '{,}')

/** Degrees to radians and back. */
const rad = (deg: number) => (deg * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI

/** Near point used for angular magnification, 25 cm (Wikipedia, "Magnification"). */
const NEAR_POINT_MM = 250
/** Smallest detail the naked eye resolves at 25 cm: about 1 arcminute, roughly 70 µm (Wikipedia, "Naked eye"). */
const EYE_LIMIT_UM = 70

/** Refractive indices at 589 nm: air, water and window glass (Wikipedia, "Refractive index"); immersion oil (Wikipedia, "Oil immersion"). */
const MEDIA = [
  { name: 'air', n: 1.0 },
  { name: 'water', n: 1.333 },
  { name: 'immersion oil', n: 1.515 },
  { name: 'glass', n: 1.52 },
]

/** Tube-lens focal lengths of infinity-corrected microscopes (MicroscopyU, "Infinity Optical Systems", Table 1). */
const TUBES = [
  { brand: 'Nikon', f: 200 },
  { brand: 'Leica', f: 200 },
  { brand: 'Olympus', f: 180 },
  { brand: 'Zeiss', f: 165 },
]

export const lenses: Topic = {
  id: 'l2-lenses',
  level: 2,
  unit: 'light-microscopy',
  title: 'Lenses and magnification',
  summary: 'Light slows in glass and bends at curved surfaces; two lenses in series magnify a thousandfold, but magnification alone adds no detail.',
  prereqs: ['l0-light'],
  minutes: 15,
  why: `Almost everything in this course was first seen through a lens. Knowing how a lens bends light, how two lenses
multiply their magnification, and why piling on more magnification eventually shows nothing new is the starting point
for every microscope that follows, from phase contrast to light sheets.`,
  body: [
    {
      kind: 'text',
      md: `Picture a school microscope on a bench. At the bottom a lamp shines up through a glass slide carrying the
specimen, usually covered by a **coverslip** (a glass square thinner than a fingernail). Just above the slide is a
short metal barrel with a tiny lens at its tip, the **objective**, which does the real magnifying. At the top you look
into a second lens, the **eyepiece**. Everything a microscope does starts with one fact: glass bends light.

A straw in a glass of water looks broken at the surface for the same reason. Light travels more slowly in matter than
in vacuum. The ratio is the **refractive index**, $n = c/v$: about 1.000 for air, 1.333 for water, 1.52 for ordinary
glass and 1.515 for **immersion oil**, a drop of clear oil placed between the coverslip and the best objectives so
the light never has to pass through air (the next topic shows why that helps).
The frequency of the wave cannot change at a boundary (each crest arriving must leave), so a slower wave has a shorter
wavelength inside the material: $\\lambda_{\\text{medium}} = \\lambda_0 / n$.`,
    },
    {
      kind: 'text',
      md: `Now send a wave into a boundary at an angle $\\theta_1$ from the perpendicular (the *normal*). Along the
boundary, the crests on both sides must line up, so the spacing of crests measured along the surface must match:
$\\lambda_1 / \\sin\\theta_1 = \\lambda_2 / \\sin\\theta_2$. Substituting $\\lambda = \\lambda_0/n$ gives **Snell's law**:

$$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$$

Going into a denser medium, the ray bends toward the normal. Going out into a less dense one it bends away, and beyond
the **critical angle** $\\sin\\theta_c = n_2/n_1$ it cannot leave at all: it is totally reflected. For glass into air that is
about 41°, a fact that will matter for immersion oil in the next topic.`,
    },
    {
      kind: 'text',
      md: `A **lens** is a piece of glass with curved faces. A ray hitting near the edge meets the surface at a steeper
angle than one near the centre, so it is bent more, and for a suitably curved surface all rays parallel to the axis are
bent toward one point, the **focus**. Its distance from the lens is the **focal length** $f$. For a thin lens with surface
radii $R_1$ and $R_2$, $1/f \\approx (n-1)(1/R_1 - 1/R_2)$: more strongly curved glass, or glass of higher index, focuses
closer.`,
    },
    {
      kind: 'text',
      md: `An object at distance $s_o$ from a thin converging lens forms an image at distance $s_i$ on the other side, with

$$\\frac{1}{f} = \\frac{1}{s_o} + \\frac{1}{s_i}, \\qquad m = -\\frac{s_i}{s_o} = -\\frac{f}{s_o - f}$$

Here $m$ is the **magnification**, the image's size divided by the object's. The image is real (it can be caught on
a screen, as a slide projector does) and upside down, hence the minus sign. The second form of $m$ shows the trick
of a microscope objective: put the specimen just outside the focus, so $s_o - f$ is tiny, and the image is enormous and
far away. A lens of focal length 2 mm with the specimen 2.02 mm away gives a 100× image 202 mm behind it.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `To **resolve** a detail is to see it as separate from its neighbours rather than as part of a smudge. The
naked eye resolves about **1 arcminute** (a sixtieth of a degree, 0.0003 rad), the angle a coin subtends from about
80 m away. At the comfortable viewing distance of 25 cm that
is roughly **70 µm**, about the width of a hair. A bacterium 2 µm long is 35 times too small to see.`,
    },
    {
      kind: 'text',
      md: `A single converging lens held close to the eye works as a **magnifier**. It lets you bring the object much
closer than 25 cm and still focus, so the object fills a larger angle. The gain is $M \\approx 250\\ \\text{mm} / f$.

Antonie van Leeuwenhoek pushed this to the limit in the 1670s. His microscopes were single tiny lenses mounted in metal
plates, and the surviving ones magnify up to **275×**, which means a focal length of about 0.9 mm. With them he was
watching moving "little animals" by 1674, reported single-celled organisms to the Royal Society (London's academy of science) in a letter of October
1676, and described bacteria from teeth in 1683. A decade earlier, Robert Hooke's *Micrographia*
(1665) showed the honeycomb of empty boxes in a slice of cork and called them **cells**.`,
    },
    {
      kind: 'text',
      md: `The **compound microscope**, which appeared in Europe around 1620, uses two lenses in series. The **objective**
forms a magnified real image; the **eyepiece** is a magnifier for looking at that image. The magnifications multiply:
a 100× objective with a 10× eyepiece gives 1000×.

Modern objectives are *infinity-corrected*: the specimen sits exactly at the objective's focus, so the light leaves as
parallel beams, and a separate **tube lens** forms the image. The magnification is then the ratio of focal lengths,
$M = f_{\\text{tube}} / f_{\\text{obj}}$. Tube lenses differ by maker:

| Maker | Tube-lens focal length | Focal length of a "100×" objective |
|---|---|---|
| Nikon, Leica | 200 mm | 2.0 mm |
| Olympus | 180 mm | 1.8 mm |
| Zeiss | 165 mm | 1.65 mm |

Older microscopes used a fixed 160 mm tube length, a standard set in the nineteenth century.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Magnification is not resolution. Beyond about **1000 × NA** total magnification (NA, the numerical aperture,
measures how wide a cone of light the objective collects; it is at most about 1.4 to 1.5), extra magnification just
enlarges a blur. This is called **empty magnification**, like zooming into a low-resolution photograph. The useful range is roughly 500 to 1000 × NA,
so about 700× to 1400× for the best oil-immersion objective.`,
    },
    {
      kind: 'text',
      md: `Why should there be a blur at all, if lenses can be made as perfect as we like? Because light is a wave, and a
wave passing through a finite opening spreads. The next topic derives that limit and shows why it sits near 200 nm for
visible light, a tenth of a bacterium and ten times a ribosome.`,
    },
  ],
  worked: {
    problem: `A Nikon microscope (tube lens 200 mm) carries a 100× oil objective with NA 1.40 and a 10× eyepiece. What is
the objective's focal length, the total magnification, and is that magnification useful or empty? How large does a
2 µm *E. coli* cell appear compared with the eye's limit of about 70 µm?`,
    steps: [
      'Objective focal length: $f_{\\text{obj}} = f_{\\text{tube}} / M = 200\\ \\text{mm} / 100 = 2.0$ mm.',
      'Total magnification: $100 \\times 10 = 1000\\times$.',
      'Useful range: $500 \\times 1.40 = 700$ to $1000 \\times 1.40 = 1400$. 1000× sits inside it, so the eye is not the bottleneck and no magnification is wasted.',
      'Apparent size: 2 µm $\\times\\ 1000 = 2000$ µm $= 2$ mm at 25 cm, about $2000/70 \\approx 29$ times the smallest detail the eye resolves.',
    ],
    answer: `$f_{\\text{obj}} = 2$ mm and 1000× total, inside the useful range of 700× to 1400×. The bacterium looks about
2 mm long, easily visible; the limit on what you can see inside it now comes from the optics, not the eye.`,
  },
  problems: [
    {
      id: 'snell',
      make(rng) {
        const pairs = [
          [0, 1],
          [0, 3],
          [1, 3],
          [3, 1],
        ] as const
        const [a, b] = rng.pick(pairs)
        const from = MEDIA[a]
        const to = MEDIA[b]
        const theta1 = rng.pick([20, 30, 40, 50, 60])
        const theta2 = deg(Math.asin((from.n * Math.sin(rad(theta1))) / to.n))
        return {
          kind: 'numeric',
          prompt: `A ray in ${from.name} ($n = ${from.n}$) hits a flat surface of ${to.name} ($n = ${to.n}$) at ${theta1}° from
the normal. At what angle from the normal does it travel inside the ${to.name}, in degrees?`,
          answer: theta2,
          unit: '°',
          solution: `Snell's law: $\\sin\\theta_2 = (n_1/n_2)\\sin\\theta_1 = (${from.n}/${to.n}) \\times \\sin ${theta1}° = ${fmt(
            Math.sin(rad(theta2)),
          )}$, so $\\theta_2 \\approx$ ${num(theta2)}°. ${
            to.n > from.n ? 'Entering the denser medium, the ray bends toward the normal.' : 'Leaving for the less dense medium, it bends away from the normal.'
          }`,
          hint: '$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$.',
        }
      },
    },
    {
      id: 'critical-angle',
      make(rng) {
        const inside = rng.pick([MEDIA[1], MEDIA[2], MEDIA[3]])
        const answer = deg(Math.asin(1 / inside.n))
        return {
          kind: 'numeric',
          prompt: `Light travels from ${inside.name} ($n = ${inside.n}$) toward a boundary with air ($n = 1.00$). Above what
angle from the normal is it totally reflected, in degrees?`,
          answer,
          unit: '°',
          solution: `At the critical angle the ray leaves along the surface ($\\theta_2 = 90°$): $\\sin\\theta_c = 1.00 / ${inside.n} =
${fmt(1 / inside.n)}$, so $\\theta_c \\approx$ ${num(answer)}°. Steeper rays stay trapped, which is why a dry objective
cannot collect the widest-angle light leaving a glass coverslip. (A *dry* objective is one used with air, not oil, between it and the coverslip.)`,
        }
      },
    },
    {
      id: 'thin-lens',
      make(rng) {
        const f = rng.pick([2, 4, 5, 10, 20])
        const gap = rng.pick([0.02, 0.05, 0.1, 0.2]) * f
        const so = f + gap
        const si = 1 / (1 / f - 1 / so)
        const m = si / so
        return {
          kind: 'numeric',
          prompt: `A thin lens has focal length ${f} mm. A specimen sits ${fmt(so, 4)} mm in front of it. By what factor is the
real image magnified (give the size, ignoring the sign that marks inversion)?`,
          answer: m,
          unit: '×',
          solution: `$1/s_i = 1/f - 1/s_o = 1/${f} - 1/${fmt(so, 4)}$, so $s_i \\approx ${fmt(si)}$ mm.
$|m| = s_i/s_o = ${fmt(si)}/${fmt(so, 4)} \\approx$ ${num(m)}. Equivalently $|m| = f/(s_o - f) = ${f}/${fmt(gap, 3)}$.`,
          hint: 'Use $1/f = 1/s_o + 1/s_i$, then $|m| = s_i / s_o$.',
        }
      },
    },
    {
      id: 'infinity-tube',
      make(rng) {
        const home = rng.pick(TUBES.filter((t) => t.brand === 'Nikon' || t.brand === 'Olympus'))
        const away = rng.pick(TUBES.filter((t) => t.f !== home.f))
        const nominal = rng.pick([10, 20, 40, 60, 100])
        const fObj = home.f / nominal
        const answer = away.f / fObj
        return {
          kind: 'numeric',
          prompt: `An infinity-corrected objective is marked ${nominal}× for ${home.brand === 'Olympus' ? 'an' : 'a'} ${home.brand} microscope (tube lens ${home.f} mm).
Mounted on a stand whose tube lens has focal length ${away.f} mm (${away.brand}), what magnification does it actually give?`,
          answer,
          unit: '×',
          solution: `First its focal length: $f_{\\text{obj}} = ${home.f} / ${nominal} = ${fmt(fObj)}$ mm. On the other stand,
$M = ${away.f} / ${fmt(fObj)} \\approx$ ${num(answer)}×. The marking on an objective only holds with its maker's tube lens.`,
        }
      },
    },
    {
      id: 'magnifier',
      make(rng) {
        const forward = rng.next() < 0.5
        if (forward) {
          const f = rng.pick([5, 10, 25, 50])
          const answer = NEAR_POINT_MM / f
          return {
            kind: 'numeric',
            prompt: `Using $M \\approx 250\\ \\text{mm}/f$, what is the magnification of a hand lens with focal length ${f} mm?`,
            answer,
            unit: '×',
            solution: `$M = 250/${f} = $ ${num(answer)}×.`,
          }
        }
        const M = rng.pick([70, 150, 200, 275])
        const answer = NEAR_POINT_MM / M
        return {
          kind: 'numeric',
          prompt: `One of van Leeuwenhoek's single-lens microscopes magnifies about ${M}×. Using $M \\approx 250\\ \\text{mm}/f$,
what is the focal length of its lens, in mm?`,
          answer,
          unit: 'mm',
          solution: `$f = 250/M = 250/${M} \\approx$ ${num(answer)} mm. A lens that strong is tiny and must be held almost against the eye.`,
        }
      },
    },
    {
      id: 'minimum-magnification',
      make(rng) {
        const { name, um } = rng.pick([
          { name: 'a bacterium 2 µm long', um: 2 },
          { name: 'a red blood cell 8 µm across', um: 8 },
          { name: 'a yeast cell (the single-celled fungus used in baking) 5 µm across', um: 5 },
          { name: 'a detail 0.2 µm across', um: 0.2 },
          { name: 'a detail 0.5 µm across', um: 0.5 },
        ])
        const answer = EYE_LIMIT_UM / um
        return {
          kind: 'numeric',
          prompt: `The eye resolves about 70 µm at 25 cm. What is the least magnification that makes ${name} just
reach that size?`,
          answer,
          unit: '×',
          solution: `$M = 70 / ${um} \\approx$ ${num(answer)}×. ${
            um < 1
              ? 'For details this small, whether they are really resolved depends on the objective, not on the magnification.'
              : 'Easy for any microscope, and within reach of a good single lens.'
          }`,
        }
      },
    },
    {
      id: 'useful-or-empty',
      make(rng) {
        const objective = rng.pick([
          { M: 10, NA: 0.25 },
          { M: 20, NA: 0.4 },
          { M: 40, NA: 0.65 },
          { M: 60, NA: 1.4 },
          { M: 100, NA: 1.4 },
        ])
        const eyepiece = rng.pick([10, 15, 20, 25])
        const total = objective.M * eyepiece
        const low = 500 * objective.NA
        const high = 1000 * objective.NA
        const correct = total < low ? 0 : total > high ? 2 : 1
        return {
          kind: 'choice',
          prompt: `A ${objective.M}× objective with NA ${objective.NA} is used with a ${eyepiece}× eyepiece. Using the rule that useful
total magnification is 500 to 1000 × NA, how should this combination be described?`,
          options: [
            'Below the useful range: the objective resolves detail the eye cannot pick out at this magnification.',
            'Within the useful range: what the objective resolves is shown large enough to see, without wasted enlargement.',
            'Empty magnification: the image is enlarged further but no new detail appears, because the objective sets the limit.',
          ],
          correct,
          solution: `Total $= ${objective.M} \\times ${eyepiece} = ${total}\\times$. Useful range: $500 \\times ${objective.NA} = ${fmt(low)}$
to $1000 \\times ${objective.NA} = ${fmt(high)}$. ${
            correct === 0 ? 'It falls below.' : correct === 2 ? 'It is above, so the extra magnification is empty.' : 'It falls inside.'
          }`,
        }
      },
    },
    {
      id: 'history',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these events in the order they happened, earliest first.',
          items: [
            'Compound microscopes appear in Europe (around 1620)',
            "Hooke's *Micrographia* names the boxes in cork \"cells\" (1665)",
            'Van Leeuwenhoek reports single-celled organisms (1676)',
            'Van Leeuwenhoek describes bacteria from teeth (1683)',
          ],
          solution: 'About 1620, 1665, 1676, 1683. Within two generations the microscope went from novelty to the discovery of microbial life.',
        }
      },
    },
    {
      id: 'more-magnification',
      make() {
        return {
          kind: 'choice',
          prompt:
            'A student swaps a 10× eyepiece for a 30× one on a 100× NA 1.4 objective, hoping to see ribosomes. What happens?',
          options: [
            'The image gets three times larger but shows no new detail: the objective, not the eye, limits what is resolved.',
            'Ribosomes become visible, because 3000× makes 25 nm objects about 75 µm across, above the eye\'s limit.',
            'The image gets sharper, because a stronger eyepiece corrects the blur from the objective.',
            'Nothing changes at all, because eyepieces do not magnify.',
          ],
          correct: 0,
          solution: `3000× is more than twice the useful maximum of $1000 \\times 1.4 = 1400\\times$. The objective's image is
already blurred at about 200 nm, so enlarging it further enlarges the blur. Magnification only helps up to the point
where the eye can see everything the objective resolves.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Refractive index"',
      url: 'https://en.wikipedia.org/wiki/Refractive_index',
      detail: 'n = c/v; Snell\'s law n1 sin θ1 = n2 sin θ2; at 589 nm: air 1.000293, water (20 °C) 1.333, window glass 1.52.',
    },
    {
      title: 'Wikipedia, "Oil immersion"',
      url: 'https://en.wikipedia.org/wiki/Oil_immersion',
      detail: 'Typical immersion oils have refractive index about 1.515 (n_D).',
    },
    {
      title: 'Wikipedia, "Thin lens"',
      url: 'https://en.wikipedia.org/wiki/Thin_lens',
      detail: 'Thin-lens (lensmaker) formula 1/f ≈ (n − 1)(1/R1 − 1/R2); sign conventions for real and virtual images; magnification as image over object height.',
    },
    {
      title: 'Wikipedia, "Magnification"',
      url: 'https://en.wikipedia.org/wiki/Magnification',
      detail: 'Magnifying glass angular magnification uses a 25 cm near point; compound microscope magnification = objective × eyepiece; best resolution ~200 nm corresponds to ~1200×, beyond which is "empty magnification".',
    },
    {
      title: 'Wikipedia, "Naked eye"',
      url: 'https://en.wikipedia.org/wiki/Naked_eye',
      detail: 'Angular resolution about 1 arcminute (0.0003 rad); smallest recognizable object about 58–72 µm at 200–250 mm.',
    },
    {
      title: 'MicroscopyU (Nikon), "Useful Magnification Range"',
      url: 'https://www.microscopyu.com/microscopy-basics/useful-magnification-range',
      detail: 'Useful total magnification roughly 500 to 1000 × NA; beyond it, "empty magnification".',
    },
    {
      title: 'MicroscopyU (Nikon), "Infinity Optical Systems"',
      url: 'https://www.microscopyu.com/microscopy-basics/infinity-optical-systems',
      detail: 'Magnification = tube-lens focal length / objective focal length; tube lenses Nikon and Leica 200 mm, Olympus 180 mm, Zeiss 165 mm; finite tube length standardized at 160 mm in the 19th century.',
    },
    {
      title: 'Wikipedia, "Optical microscope"',
      url: 'https://en.wikipedia.org/wiki/Optical_microscope',
      detail: 'Compound microscopes first appeared in Europe around 1620; 10× eyepiece with 100× objective gives 1000×.',
    },
    {
      title: 'Wikipedia, "Antonie van Leeuwenhoek"',
      url: 'https://en.wikipedia.org/wiki/Antonie_van_Leeuwenhoek',
      detail: 'Surviving single-lens microscopes magnify up to 275×; in 1674 concluded the moving objects were little animals; first observations of single-celled organisms sent to the Royal Society dated 9 October 1676; bacteria (from teeth) 1683.',
    },
    {
      title: 'Wikipedia, "Micrographia"',
      url: 'https://en.wikipedia.org/wiki/Micrographia',
      detail: 'Published January 1665; Hooke described cork as porous like a honeycomb and coined "cell".',
    },
  ],
}
