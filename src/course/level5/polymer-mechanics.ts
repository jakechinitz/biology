import { fmt, num } from '../answers'
import { ROOM_TEMPERATURE, kT_pNnm } from '../constants'
import type { Topic } from '../types'

/** kT at room temperature (25 °C), where the stretching and imaging experiments were done, rounded as shown in prompts: 4.1 pN·nm. */
const KT = Number(kT_pNnm(ROOM_TEMPERATURE).toFixed(1))

/** Rise per base pair of B-DNA, nm (3.38 Å, used by Smith, Cui & Bustamante 1996 for the contour length of λ DNA). */
const RISE = 0.338

/** Marko-Siggia interpolation for the worm-like chain: force (pN) at fractional extension z = x/L. */
const markoSiggia = (z: number, lp: number) => (KT / lp) * (0.25 / (1 - z) ** 2 - 0.25 + z)

export const polymerMechanics: Topic = {
  id: 'l5-polymer-mechanics',
  level: 5,
  unit: 'filaments',
  title: 'Floppy and stiff: persistence length',
  summary: 'Thermal kicks bend every filament; the persistence length κ/kT says over what distance. DNA (50 nm) is a coil, actin (10-18 µm) a gentle curve, a microtubule (millimetres) a rod, and a coiled chain pulls back like a spring made of entropy.',
  prereqs: ['l0-thermal-motion', 'l1-polymers'],
  minutes: 22,
  why: `A cell is built from long chains: DNA, actin filaments, microtubules. Whether a chain is a floppy coil or a stiff
rod decides what it can do: push, carry a load, pack into a nucleus or wrap around a protein. One length, the
persistence length, captures it, and it comes straight from equipartition. The same physics explains why stretched DNA
pulls back with a force that grows with temperature, like a rubber band, and it is the base for everything in this level
about filaments that push and motors that walk.`,
  body: [
    {
      kind: 'text',
      md: `Inside every cell run long, thin chains. **DNA** is one. Two others are protein fibres that make up the cell's
internal scaffolding (the next topic): **actin filaments**, chains of the protein actin about 7 nm wide, and
**microtubules**, hollow tubes of the protein tubulin about 25 nm wide. The painting below shows a microtubule, an
intermediate filament and actin filaments in a crowded patch of cytoplasm. Over a cell's width some of these chains
wander like cooked spaghetti and some stay ruler-straight, and this topic asks why.`,
    },
    { kind: 'media', id: 'goodsell-biosites-cytoplasm' },
    {
      kind: 'text',
      md: `The picture is a painting by the scientist-artist David Goodsell, not a photograph. Forces
in this topic are in piconewtons (1 pN $= 10^{-12}$ N) and energies in pN·nm (1 pN·nm $= 10^{-21}$ J); thermal energy
$kT$ is about 4.1 pN·nm at room temperature.

**Bending costs energy.** Picture a thin elastic rod. Bending it into an arc stores energy in the same way a
compressed spring does: the outer side is stretched and the inner side squeezed. If a length $L$ of rod is bent
uniformly so that its end turns through an angle $\\theta$ (in radians), the energy is

$$E = \\frac{\\kappa\\,\\theta^2}{2L}.$$

$\\kappa$ (kappa) is the **bending stiffness** or *flexural rigidity*, in units of energy × length (N·m², or more
conveniently pN·nm²). Bending the same angle over a shorter length costs more, because the curvature $\\theta/L$ is
sharper.`,
    },
    {
      kind: 'text',
      md: `**Heat bends everything.** The energy is quadratic in the angle, so equipartition (Level 0) applies: each way of
bending holds $\\tfrac12 kT$ on average. A filament in water can bend in two independent planes, so a segment of length
$s$ has

$$\\tfrac12\\frac{\\kappa}{s}\\langle\\theta_x^2\\rangle = \\tfrac12 kT \\quad\\Rightarrow\\quad \\langle\\theta^2\\rangle = \\langle\\theta_x^2\\rangle + \\langle\\theta_y^2\\rangle = \\frac{2s\\,kT}{\\kappa}.$$

The ratio $\\kappa/kT$ is a length, and it is the one that matters:

$$\\ell_p = \\frac{\\kappa}{kT}.$$

This is the **persistence length**. Over a stretch much shorter than $\\ell_p$, the filament barely bends; over a stretch
much longer, its direction is scrambled.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The direction of a filament is forgotten exponentially along its length:
$\\langle \\cos\\theta(s) \\rangle = e^{-s/\\ell_p}$, where $\\theta(s)$ is the angle between the tangents at two points a
distance $s$ apart. For small $s$ this is $1 - s/\\ell_p$, matching $\\langle\\theta^2\\rangle = 2s/\\ell_p$ above.`,
    },
    {
      kind: 'text',
      md: `**Three filaments, three worlds.** Compare each persistence length with the size of a cell, about 10-20 µm:

| Filament | Persistence length | On the scale of a cell |
|---|---|---|
| Double-stranded DNA | about 50 nm (about 150 base pairs) | A tangled coil |
| Actin filament | about 10-18 µm | Gently curved, bends over a cell's width |
| Microtubule | about 1-10 mm | A nearly straight rod |

Jonathon Howard's group measured the last two in 1993 by filming single filaments, made to glow with a fluorescent dye,
flexing in solution, and applying exactly this equipartition argument to their shapes. To stop the filaments falling apart
during filming they added drugs that lock them together: phalloidin, a mushroom toxin that binds actin, and taxol, a cancer
drug that binds microtubules. They found $\\kappa = 7.3 \\times 10^{-26}$ N·m² for actin and $2.2 \\times 10^{-23}$ N·m²
for microtubules, giving persistence
lengths of about 18 µm and 5.2 mm. Later measurements on microtubules range from about 1 to 10 mm, depending on how
they were grown and stabilised.`,
    },
    {
      kind: 'check',
      prompt: `Cut a long flexible chain into pieces much shorter than its persistence length. Has each piece become a
stiffer material? How will it look?`,
      explanation: `The material retains its bending stiffness. A short piece looks straight because there is too little
length for many small changes of direction to build up. Compare the length you observe with the
persistence length.`,
    },
    {
      kind: 'text',
      md: `**Why the huge range?** For a solid rod of radius $r$ made of material with stiffness (Young's modulus) $Y$, the
bending stiffness is $\\kappa = Y\\pi r^4/4$. The fourth power is the point: a microtubule is 25 nm across and hollow, an
actin filament about 7 nm, and DNA is thinner still. Treating a microtubule as a uniform tube, Gittes and colleagues worked out
$Y \\approx 1.2$ GPa, similar to Plexiglas. The proteins are not exotic materials; the microtubule is stiff because it is
wide. Engineers use the same trick in bicycle frames.`,
    },
    {
      kind: 'text',
      md: `**A floppy chain is a random walk.** When the chain is much longer than $\\ell_p$, it breaks into nearly independent
segments and its shape is a random walk (Level 0). In the **worm-like chain** model, a smooth chain with bending
stiffness and nothing else, the mean-square distance between the ends is

$$\\langle R^2 \\rangle = 2\\ell_p L \\left[1 - \\frac{\\ell_p}{L}\\left(1 - e^{-L/\\ell_p}\\right)\\right],$$

where $L$ is the **contour length**, the length along the chain. For $L \\ll \\ell_p$ this gives $R \\approx L$, a rod.
For $L \\gg \\ell_p$ it gives $\\langle R^2 \\rangle \\approx 2\\ell_p L$: a random walk of steps $2\\ell_p$ long (the
*Kuhn length*). The genome of phage λ (a virus that infects the gut bacterium
*E. coli*, and a standard test molecule for DNA physics) is 48.5 thousand base pairs, 16.4 µm of DNA, but it balls up into a coil whose
ends are only about $\\sqrt{2 \\times 0.05 \\times 16.4} \\approx 1.3$ µm apart.`,
    },
    { kind: 'sim', sim: 'random-walk', caption: 'A long floppy polymer has the shape of a random walk: each Kuhn segment (2ℓp) points in a fresh direction. The end-to-end distance grows only as the square root of the length.' },
    {
      kind: 'text',
      md: `**Entropic springs.** Pull the ends of a coil apart and there are fewer shapes the chain can take. Fewer shapes
means lower entropy, and the free energy $F = E - TS$ rises even though no bond is stretched. For a long chain at
small extension $x$ this gives a linear spring,

$$f = \\frac{3kT}{\\langle R^2\\rangle}\\,x = \\frac{3kT}{2\\ell_p L}\\,x.$$

For λ DNA the spring constant is $3 \\times 4.1 / (2 \\times 50 \\times 16{,}400) \\approx 7.5 \\times 10^{-6}$ pN/nm: pulling
the ends 1 µm further apart takes about 0.008 pN, a few femtonewtons. The force is proportional to $T$: heat a rubber band
(also an entropic spring) and it contracts, the opposite of a metal spring.`,
    },
    {
      kind: 'text',
      md: `**Stretching DNA to the end.** To pull on one molecule, experimenters tie its ends to micron-sized beads. In 1992
Smith, Finzi and Bustamante stretched single λ DNA molecules this way, pulling on magnetic beads with magnets and fluid flow,
and in 1994 Bustamante, Marko, Siggia and Smith showed that the worm-like chain fits those measurements closely. Later
experiments hold a bead in an **optical trap**, a tightly focused laser beam that grips the bead like a spring and reads out
the force from how far the bead is displaced (Level 2). Marko and Siggia's interpolation formula captures the curve:

$$\\frac{f\\,\\ell_p}{kT} = \\frac{1}{4\\left(1 - x/L\\right)^2} - \\frac14 + \\frac{x}{L}.$$

With $\\ell_p = 50$ nm and $kT = 4.1$ pN·nm, $kT/\\ell_p \\approx 0.08$ pN. Half extension costs about 0.1 pN, 90% about
2 pN, 97% about 23 pN. Most of the length comes out at sub-piconewton forces; the last few percent fight the shortest,
fastest wiggles and the force diverges. Above about 10 pN the double helix itself begins to stretch (a stretch modulus of
about 1000 pN), and at about 65 pN DNA suddenly **overstretches**, lengthening by about 70% as the helix unwinds (Smith, Cui
and Bustamante, 1996, using an optical trap).`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `$kT \\approx 4.1$ pN·nm at room temperature. Persistence lengths: DNA ≈ 50 nm, actin ≈ 10-18 µm, microtubule
≈ 1-10 mm. DNA's entropic regime: tenths of a pN; overstretching: ≈ 65 pN.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Persistence length is not a filament's length or its strength. A 1 µm piece of DNA is twenty persistence lengths
long and floppy; a 1 µm microtubule is a thousandth of one and straight. And the force in an entropic spring is not
stored in bonds: it comes from the shapes the chain is denied.`,
    },
    {
      kind: 'text',
      md: `The next topics use these numbers: actin is stiff enough to push a membrane over a fraction of a micron but soft
enough to bend around a cell's edge, while a microtubule can bear compression like a strut. Membranes have a bending
stiffness too (*Bending membranes*), and DNA's 50 nm stiffness is why wrapping it tightly around histones (the protein
spools that DNA winds around in our chromosomes) costs energy.`,
    },
  ],
  worked: {
    problem: `The genome of phage λ (48,500 base pairs, 3.38 Å per base pair) is held at its ends in an optical trap at
room temperature ($kT = 4.1$ pN·nm, $\\ell_p = 50$ nm). How long is it, how far apart are its ends when free, what is its
spring constant for small pulls, and what force holds it at 90% of its full length?`,
    steps: [
      'Contour length: $L = 48{,}500 \\times 0.338$ nm $\\approx 16{,}400$ nm $= 16.4$ µm.',
      '$L/\\ell_p \\approx 330 \\gg 1$, so $\\langle R^2 \\rangle \\approx 2\\ell_p L = 2 \\times 50 \\times 16{,}400 = 1.64 \\times 10^6$ nm², and $R_{rms} \\approx 1{,}280$ nm $\\approx 1.3$ µm.',
      'Spring constant: $k = 3kT/\\langle R^2\\rangle = 12.3 / (1.64 \\times 10^6) \\approx 7.5 \\times 10^{-6}$ pN/nm.',
      'At $x/L = 0.9$: $\\frac{1}{4(0.1)^2} - \\frac14 + 0.9 = 25 - 0.25 + 0.9 = 25.65$. So $f = 25.65 \\times 4.1/50 \\approx 2.1$ pN.',
    ],
    answer: `16.4 µm of DNA coils up with its ends about 1.3 µm apart. It resists small pulls with only femtonewtons, but
holding it at 90% extension takes about 2 pN, roughly the force of a single motor protein.`,
  },
  problems: [
    {
      id: 'lp-from-rigidity',
      make(rng) {
        const f = rng.pick([
          { name: 'an actin filament', kappa: 7.3e-26 },
          { name: 'a taxol-stabilised microtubule', kappa: 2.2e-23 },
          ...[3, 10, 20].map((n) => ({ name: `a loose bundle of ${n} actin filaments that bend independently (so their stiffnesses add)`, kappa: n * 7.3e-26 })),
        ])
        const lpMicron = f.kappa / (KT * 1e-21) * 1e6
        return {
          kind: 'numeric',
          prompt: `The bending stiffness of ${f.name} is $\\kappa = ${fmt(f.kappa)}$ N·m². What is its persistence length at
room temperature, in µm? Use $kT = ${KT}$ pN·nm $= ${KT} \\times 10^{-21}$ J.`,
          answer: lpMicron,
          unit: 'µm',
          solution: `$\\ell_p = \\kappa/kT = ${fmt(f.kappa)} / (${KT} \\times 10^{-21}) = ${fmt(lpMicron * 1e-6)}$ m $=$ ${num(lpMicron)} µm.`,
          hint: 'ℓp = κ/kT; keep everything in joules and metres, then convert.',
        }
      },
    },
    {
      id: 'bend-energy',
      make(rng) {
        const L = rng.pick([0.5, 1, 2, 5])
        const deg = rng.pick([30, 45, 90, 180])
        const lp = 17.7
        const theta = (deg * Math.PI) / 180
        const E = (lp * theta * theta) / (2 * L)
        return {
          kind: 'numeric',
          prompt: `An actin filament has $\\ell_p = ${lp}$ µm. How much energy, in units of $kT$, does it take to bend a
${L} µm length of it uniformly so that its end turns through ${deg}°? Use $E = \\kappa\\theta^2/2L$ with $\\kappa = \\ell_p kT$.`,
          answer: E,
          unit: 'kT',
          solution: `$\\theta = ${deg}° = ${fmt(theta)}$ rad. $E/kT = \\ell_p\\theta^2/2L = ${lp} \\times ${fmt(theta * theta)} / (2 \\times ${L}) \\approx$ ${num(E)} $kT$. ${
            E > 10 ? 'Far above kT: thermal kicks alone rarely bend it this much.' : 'Comparable to a few kT: thermal motion does this routinely.'
          }`,
          hint: 'Convert degrees to radians; κ/kT is just ℓp.',
        }
      },
    },
    {
      id: 'tangent-memory',
      make(rng) {
        const f = rng.pick([
          { name: 'DNA', lp: 50, unit: 'nm', s: rng.pick([10, 25, 50, 100, 150]) },
          { name: 'an actin filament', lp: 17.7, unit: 'µm', s: rng.pick([1, 5, 10, 20]) },
        ])
        const c = Math.exp(-f.s / f.lp)
        return {
          kind: 'numeric',
          prompt: `For ${f.name} ($\\ell_p = ${f.lp}$ ${f.unit}), what is the average of $\\cos\\theta$, where $\\theta$ is the angle
between the chain's direction at two points ${f.s} ${f.unit} apart along it?`,
          answer: c,
          tolerance: 0.02,
          solution: `$\\langle\\cos\\theta\\rangle = e^{-s/\\ell_p} = e^{-${f.s}/${f.lp}} \\approx$ ${num(c)}. ${
            c > 0.8 ? 'Still pointing almost the same way.' : c < 0.2 ? 'Direction almost completely forgotten.' : 'Partly remembered.'
          }`,
        }
      },
    },
    {
      id: 'coil-size',
      make(rng) {
        const kbp = rng.pick([5, 10, 48.5, 100, 166])
        const L = kbp * 1000 * RISE
        const R = Math.sqrt(2 * 50 * L)
        return {
          kind: 'numeric',
          prompt: `A DNA molecule of ${kbp} thousand base pairs (0.338 nm per base pair, $\\ell_p = 50$ nm) floats free in
solution. Treating it as a long worm-like chain ($\\langle R^2\\rangle \\approx 2\\ell_p L$), what is its root-mean-square
end-to-end distance, in nm?`,
          answer: R,
          unit: 'nm',
          solution: `$L = ${fmt(kbp * 1000)} \\times 0.338 = ${fmt(L)}$ nm. $R_{rms} = \\sqrt{2 \\times 50 \\times ${fmt(L)}} \\approx$ ${num(R)} nm,
${fmt(L / R)} times shorter than the stretched-out molecule.`,
        }
      },
    },
    {
      id: 'entropic-spring',
      make(rng) {
        const Lum = rng.pick([1, 5, 10, 16.4, 30])
        // Keep the pull within 10% of the contour length, where the linear (small-extension) spring applies.
        const x = rng.pick([100, 200, 500].filter((v) => v <= 0.1 * Lum * 1000))
        const k = (3 * KT) / (2 * 50 * Lum * 1000)
        const f = k * x * 1000 // fN
        return {
          kind: 'numeric',
          prompt: `A DNA molecule ${Lum} µm long ($\\ell_p = 50$ nm, $kT = ${KT}$ pN·nm) behaves at small extension as a spring
with $k = 3kT/(2\\ell_p L)$. What force, in femtonewtons (1 fN $= 10^{-3}$ pN), pulls its ends ${x} nm further apart?`,
          answer: f,
          unit: 'fN',
          solution: `$k = 3 \\times ${KT} / (2 \\times 50 \\times ${fmt(Lum * 1000)}) = ${fmt(k)}$ pN/nm. $f = kx = ${fmt(k)} \\times ${x}
= ${fmt(k * x)}$ pN $=$ ${num(f)} fN. Longer chains are softer springs.`,
        }
      },
    },
    {
      id: 'stretch-force',
      make(rng) {
        const z = rng.pick([0.5, 0.7, 0.8, 0.9, 0.95])
        const f = markoSiggia(z, 50)
        const bracket = 0.25 / (1 - z) ** 2 - 0.25 + z
        return {
          kind: 'numeric',
          prompt: `Using the Marko-Siggia formula $f\\ell_p/kT = \\tfrac{1}{4}(1-x/L)^{-2} - \\tfrac14 + x/L$, what force in pN holds
DNA ($\\ell_p = 50$ nm, $kT = ${KT}$ pN·nm) at ${Math.round(z * 100)}% of its contour length?`,
          answer: f,
          unit: 'pN',
          solution: `Bracket: $\\tfrac14(${fmt(1 - z)})^{-2} - 0.25 + ${z} = ${fmt(bracket)}$. Force $= ${fmt(bracket)} \\times ${KT}/50 \\approx$ ${num(f)} pN.`,
          hint: 'kT/ℓp ≈ 0.08 pN sets the scale.',
        }
      },
    },
    {
      id: 'radius-scaling',
      make(rng) {
        const k = rng.pick([2, 3, 4])
        return {
          kind: 'numeric',
          prompt: `Two solid rods are made of the same material. One has ${k} times the radius of the other. By what factor
is its persistence length larger? (Bending stiffness $\\kappa = Y\\pi r^4/4$.)`,
          answer: k ** 4,
          unit: '×',
          solution: `$\\ell_p = \\kappa/kT \\propto r^4$, so the factor is $${k}^4 = ${k ** 4}$. Width, not material, is why a microtubule is
so much stiffer than an actin filament.`,
        }
      },
    },
    {
      id: 'which-regime',
      make() {
        return {
          kind: 'choice',
          prompt: 'A 10 µm cell contains a 10 µm microtubule, a 10 µm actin filament and 10 µm of DNA. Which description fits?',
          options: [
            'The microtubule is nearly straight, the actin filament gently curved, and the DNA a tangled coil about 1 µm across.',
            'All three are tangled coils, because every filament is bent by thermal motion over 10 µm.',
            'All three are straight, because thermal energy is far too small to bend proteins or DNA.',
            'The DNA is straightest, because it is the thinnest and so feels the fewest thermal kicks.',
          ],
          correct: 0,
          solution: `Compare 10 µm with each persistence length: about $2 \\times 10^{-3}$ of a microtubule's (straight), about one actin
$\\ell_p$ (curved), and 200 DNA $\\ell_p$ (a coil with $R \\approx \\sqrt{2 \\times 0.05 \\times 10} \\approx 1$ µm). Thin chains are
floppier, not straighter: stiffness grows as $r^4$.`,
        }
      },
    },
    {
      id: 'hot-rubber',
      make() {
        return {
          kind: 'choice',
          prompt: 'You hold a DNA molecule at a fixed extension of half its contour length and warm the solution from 20 °C to 40 °C. What happens to the force on your trap (ignore any change in ℓp)?',
          options: [
            'It rises, because the restoring force of an entropic spring is proportional to the temperature.',
            'It falls, because warmer DNA is softer, like warm metal.',
            'It stays the same, because no chemical bonds are stretched at this extension.',
            'It drops to zero, because the extra thermal energy breaks the base pairs.',
          ],
          correct: 0,
          solution: `At this extension the force is entropic: $f = (kT/\\ell_p) \\times g(x/L)$. At fixed shape it scales with $T$ in kelvin,
up by about $313/293 \\approx 7\\%$. A rubber band does the same, which is why it contracts when heated.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Gittes, Mickey, Nettleton & Howard, "Flexural rigidity of microtubules and actin filaments measured from thermal fluctuations in shape", J. Cell Biol. 120, 923 (1993)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2200075',
      detail: 'Taxol-stabilised microtubules κ = 2.2 × 10⁻²³ N·m² (persistence length ≈ 5,200 µm); rhodamine-phalloidin actin 7.3 × 10⁻²⁶ N·m² (≈ 17.7 µm); microtubule Young’s modulus ≈ 1.2 GPa if homogeneous, like Plexiglas.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big are the cell’s filaments?"',
      url: 'https://book.bionumbers.org/what-are-the-sizes-of-the-cells-filaments/',
      detail: 'Persistence length ≈ 10 µm for actin (BNID 106830) and 1-10 mm for microtubules (BNID 105534); microtubule ≈ 25 nm, actin ≈ 6 nm across.',
    },
    {
      title: 'BioNumbers BNID 105534: persistence length of microtubule',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105534',
      detail: '1.4 ± 0.3 mm from force-extension of single microtubules (van Mameren et al. 2009), with fitted EI varying over about a decade.',
    },
    {
      title: 'BioNumbers BNID 103112: persistence length of DNA',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=103112',
      detail: '≈ 50 nm (≈ 150 bp) (Garcia et al., Biopolymers 2007).',
    },
    {
      title: 'Wikipedia: Worm-like chain',
      url: 'https://en.wikipedia.org/wiki/Worm-like_chain',
      detail: '⟨t(s)·t(0)⟩ = e^(−s/P); ⟨R²⟩ = 2PL₀[1 − (P/L₀)(1 − e^(−L₀/P))], → 2PL₀ for long chains (Kuhn length 2P); Marko-Siggia interpolation formula; stretch modulus ≈ 1000 pN; low-force regime below ≈ 10 pN; dsDNA ℓp 40-50 nm.',
    },
    {
      title: 'Smith, Cui & Bustamante, "Overstretching B-DNA", Science 271, 795 (1996)',
      url: 'https://ouci.dntb.gov.ua/works/45mBOrv4',
      detail: 'Abstract: at ≈ 65 pN dsDNA overstretches to 5.8 Å per base pair, 70% longer than B-form.',
    },
    {
      title: 'Bustamante, Marko, Siggia & Smith, "Entropic elasticity of λ-phage DNA", Science 265, 1599 (1994)',
      url: 'https://doi.org/10.1126/science.8079175',
      detail: 'The worm-like chain fits the force-extension of λ DNA (cited in the Worm-like chain article, which gives the interpolation formula).',
    },
    {
      title: 'Bustamante, Bryant & Smith, "Ten years of tension: single-molecule DNA mechanics", Nature 421, 423 (2003)',
      url: 'https://swap.stanford.edu/was/20151211033644mp_/https:/web.stanford.edu/group/bryant/papers/nature2003_review.pdf',
      detail: 'DNA first stretched on beads with magnets and fluid flow (Smith, Finzi & Bustamante, Science 258, 1122, 1992), later with optical traps (1996, 1997); the entropic force-extension agrees closely with the WLC (Bustamante et al. 1994); overstretching transition at 65 pN.',
    },
    {
      title: 'Smith, Cui & Bustamante, "Overstretching B-DNA" (PDF hosted by LMU Munich, filed as "Bustamante_1994_Science.pdf")',
      url: 'https://www.biophysik.physik.uni-muenchen.de/download/biopheinf/seminar/Bustamante_1994_Science.pdf',
      detail: 'Dual-beam optical trap; Fig. 2: λ DNA compared with an inextensible worm-like chain with P = 53 nm and contour length 16.4 µm (3.38 Å per base pair); accepted ℓp ≈ 150 bp.',
    },
    { title: 'Phillips, Kondev, Theriot & Garcia, Physical Biology of the Cell, 2nd ed.', detail: 'Ch. 10, Beam theory: architecture for cells and skeletons (persistence length, κ = EI); Ch. 8, Random walks and the structure of macromolecules (entropic springs, λ DNA).' },
    { title: 'Nelson, Biological Physics: Energy, Information, Life', detail: 'Ch. 9, Cooperative transitions in macromolecules (elastic rod model, DNA stretching, worm-like chain).' },
  ],
}
