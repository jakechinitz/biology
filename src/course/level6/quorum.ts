import { fmt, num } from '../answers'
import { AVOGADRO } from '../constants'
import type { Topic } from '../types'

/** Molecules per millilitre in a 1 nM solution: 1e-9 mol/L × N_A / 1000 mL/L ≈ 6.0 × 10¹¹. */
const PER_ML_PER_NM = 1e-9 * AVOGADRO * 1e-3

export const quorum: Topic = {
  id: 'l6-quorum',
  level: 6,
  unit: 'together',
  title: 'Bacteria that count: quorum sensing and biofilms',
  summary:
    'Each bacterium leaks a small signal molecule; its concentration tracks how many cells are nearby. Past a threshold, positive feedback flips the whole population into group behaviour: light, toxins, biofilms, even electrical waves.',
  prereqs: ['l4-signalling', 'l4-bistability'],
  minutes: 24,
  why: `This is the simplest case of cells acting as a group. Bacteria have no nervous system and no body, yet they
measure how many of them there are and switch on behaviours that only pay when many cells do them at once. The
physics is a steady state of production and loss, and the decision is a bistable switch from Level 4. The same
ingredients, a shared signal, a threshold and feedback, reappear in every collective that follows, from embryos to
corals.`,
  body: [
    {
      kind: 'text',
      md: `**A squid with a flashlight.** The Hawaiian bobtail squid (*Euprymna scolopes*) hunts at night in shallow water.
Moonlight from above would cast its shadow on the sea floor, so it glows from its underside to match the light and hide
its outline. The glow is not made by the squid. It comes from bacteria, *Vibrio fischeri* (also called *Aliivibrio
fischeri*), that live packed inside a pouch on its belly called the **light organ**. The squid feeds them; they make
light. Every morning the squid squirts about 90% of them out into the sea, and the rest regrow during the day.

A single *V. fischeri* swimming in open seawater does not glow. Light made by one cell is invisible and wasted, and
making it costs energy. The bacteria glow only when they are crowded, as in the light organ. So each cell must somehow
know how many others are around it.`,
    },
    {
      kind: 'text',
      md: `**The trick: everyone leaks the same molecule.** Each cell makes a small molecule called an **autoinducer** and
lets it out. In *V. fischeri* it is an *acyl-homoserine lactone* (AHL for short: a ring-shaped head attached to a fatty
tail), specifically 3-oxo-C6-HSL. It is small and greasy enough to cross the membrane by itself: Kaplan and Greenberg
(1985) showed that labelled autoinducer added outside cells reached the same concentration inside within 20 seconds.

So every cell bathes in the same pool, filled by all its neighbours. Few cells, little signal; many cells, a lot. A
receptor protein inside each cell, **LuxR**, binds the autoinducer, and the bound complex acts as a **transcription
factor** (a protein that switches genes on or off by binding DNA near them). It switches on the light genes. This way
of measuring population density is called **quorum sensing**, after the minimum number of members a meeting needs before
it can take decisions.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**How little signal it takes.** Kaplan and Greenberg found that 10 nM of autoinducer, equivalent to only 1 or 2
molecules per cell, was enough to start induction, and that the response was maximal at about 200 nM. In the squid's
light organ the light genes switch on when the population reaches about $10^{11}$ cells per millilitre.`,
    },
    {
      kind: 'text',
      md: `**The physics: concentration reports density.** Let $\\rho$ be the number of cells per volume, $s$ the number of
autoinducer molecules each cell makes per second, and $k$ the rate (per second) at which the molecule is lost, by
breaking down, being washed out or being destroyed by other organisms. The concentration $A$ obeys

$$\\frac{dA}{dt} = s\\rho - kA \\quad\\Rightarrow\\quad A^* = \\frac{s\\rho}{k}.$$

This is the steady state of production against removal from Level 0, with all the cells as one shared source. The
signal settles at a level **proportional to the density**. If cells respond when $A$ passes a threshold $A_T$, they
switch at a critical density

$$\\rho_c = \\frac{k A_T}{s}.$$

Notice that $k$ is in there. The same cells in a stagnant pocket (small $k$) reach the threshold at lower density than
in flowing water (large $k$). The signal really measures "how much autoinducer accumulates here", which mixes crowding
with confinement and flow.`,
    },
    {
      kind: 'check',
      prompt: `Imagine two equally crowded pools. Signal washes out of one twice as quickly. Would a cell using the
steady signal level judge them equally crowded?`,
      explanation: `With the same production per cell, twice the loss rate halves the steady concentration. A cell in the
faster flow could read the pool as less crowded. Signal concentration reflects both neighbours and
surroundings.`,
    },
    {
      kind: 'text',
      md: `**Why it is a switch: the signal makes more of itself.** In *V. fischeri* the light genes sit in an **operon**
(a row of genes copied together from one promoter) called *luxICDABE*. The first gene, *luxI*, encodes the enzyme that
makes the autoinducer. So LuxR bound to autoinducer switches on more autoinducer production: **positive feedback**, which
is why the signal is called *auto*-inducer.

Write the production per cell as a basal leak plus a Hill function of $A$ (Level 4): $s(A) = s_0 + s_1 A^n/(K^n + A^n)$.
With the leak ignored and $n = 2$, in units where $A$ is measured in multiples of $K$, steady states satisfy

$$\\tilde\\rho\\,\\frac{a^2}{1 + a^2} = a, \\qquad \\tilde\\rho = \\frac{s_1 \\rho}{kK}.$$

This is the self-activating gene of the bistability topic with density in the role of $\\beta$. Besides the off state
$a = 0$, an on state $a_+ = (\\tilde\\rho + \\sqrt{\\tilde\\rho^2 - 4})/2$ exists only when $\\tilde\\rho > 2$, that is
above the density $\\rho_{\\min} = 2kK/s_1$.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Quorum sensing = shared signal + threshold + positive feedback.** The concentration of a freely diffusing signal
tracks density ($A^* = s\\rho/k$). Feedback through the signal's own synthase turns a graded rise into an all-or-none switch,
so the whole population flips together, and once lit it stays lit over a range of densities (hysteresis), which keeps the
group from flickering when density wobbles.`,
    },
    {
      kind: 'text',
      md: `**Many species, many languages.** Bonnie Bassler and others showed in the late 1990s that quorum sensing is
everywhere in bacteria, not a curiosity of glowing ones. Bacteria are split into two big groups by their outer wall
(named after the Gram stain, which colours them differently):

| Group | Signal | How it is read |
|---|---|---|
| Gram-negative (two membranes, e.g. *Vibrio*, *Pseudomonas*) | AHLs, made by LuxI-type enzymes | Diffuse in and bind a LuxR-type transcription factor |
| Gram-positive (one membrane and a thick wall, e.g. *Staphylococcus*, *Bacillus*) | Short peptides | Bind a receptor in the membrane that phosphorylates a transcription factor (a *two-component system*) |
| Many species | AI-2, made by the enzyme LuxS | A shared "interspecies" signal |

The behaviours switched on include light, toxins and other **virulence factors** (the tools a pathogen uses to damage its
host), the uptake of DNA, swarming and biofilm formation. The logic can also run the other way: in *Vibrio cholerae*,
the cholera bacterium, high density *represses* toxin production and promotes leaving a biofilm. Blocking signals,
called **quorum quenching**, is being explored as a way to disarm pathogens without killing them.`,
    },
    {
      kind: 'media',
      id: 'mixed-culture-biofilm-sem',
      caption:
        'A scanning electron micrograph (an electron-microscope photograph of a surface) of a biofilm grown on stainless steel: rod- and ball-shaped bacteria of several species held together in the slime they secrete. The scale bar is 10 µm, so each cell is about a micrometre across.',
    },
    {
      kind: 'text',
      md: `**Biofilms: bacteria building a city.** Most bacteria in nature do not swim alone. They settle on a surface and
encase themselves in a self-made slime called the **matrix**, made of **extracellular polymeric substances** (EPS):
polysaccharides, proteins, DNA released by the cells, and lipids. The result, a **biofilm**, is the plaque on teeth and
the slime in a drain. The matrix holds water, traps nutrients, keeps secreted enzymes close and shields the cells.

Biofilms are hard to kill. Using a device that grows 96 identical biofilms on pegs, Ceri and colleagues (1999) found
that for *E. coli* (the gut bacterium biology uses as its standard cell), *Pseudomonas aeruginosa* (a hospital pathogen
that colonises catheters and lungs) and *Staphylococcus aureus* (a skin bacterium, the cause of many wound
infections), biofilms often needed **100 to 1,000 times** the
concentration of an antibiotic that kills the same bacteria swimming freely, although some antibiotics still worked at
normal doses. The reasons are several and differ between biofilms: slow growth deep inside, stress responses, a matrix
that keeps some drugs out, and dormant **persister** cells.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `This is **tolerance**, not **resistance**. Resistance is a genetic change that the bacteria pass on. In Ceri's
comparison the very same strains, grown free-swimming, were killed at the normal dose: the protection comes from living in
the group, not from a new gene.`,
    },
    {
      kind: 'text',
      md: `**Electrical signalling in biofilms.** Gürol Süel's lab found that colonies of *Bacillus subtilis* (a soil
bacterium) coordinate with something like a nerve impulse. Cells hold potassium ions at about 300 mM inside, roughly 40
times the level in their surroundings. Prindle and colleagues (2015) showed that when interior cells run short of the
amino acid glutamate, they open a potassium channel, **YugO**, and let potassium out. The extra potassium outside
depolarises their neighbours (makes the inside of their membrane less negative), which triggers them to release
potassium in turn. A wave of depolarisation travels across the biofilm, tracked over about 1.5 mm; deleting the channel
abolished it.

The wave tells cells at the edge to slow down. Liu and colleagues (2015) found that once a colony grows beyond about
580 µm across (about a million cells), growth at its rim stops and starts with a period of about 2.5 hours. Pausing the
rim lets glutamate from the medium reach the starving, sheltered interior. Distant cells, even of another species
(*P. aeruginosa*), are attracted towards the electrical signal of a *B. subtilis* biofilm (Humphries et al. 2017).`,
    },
    {
      kind: 'text',
      md: `**Why a relay and not plain diffusion?** A molecule released at one spot spreads a distance that grows as
$\\sqrt{t}$, so it slows down and thins out as it goes. In the potassium wave each cell that receives the signal
regenerates it at full strength, the positive feedback again, so the wave keeps its size and travels at a constant
speed: Prindle and colleagues saw a constant rate of propagation. A neuron's action potential (Level 7) works on the same
principle.

Quorum sensing is the start of a theme. Signals let cells act together, but acting together raises a new problem:
a cell that reads the signal yet skips the costly work still gets the benefit. That is the cheater problem of the next
topic.`,
    },
  ],
  worked: {
    problem: `Suppose that in the light organ the autoinducer reaches 200 nM, the level that gives the maximal response,
when the bacteria are at $10^{11}$ cells per millilitre. Assume no feedback, so $A^* = s\\rho/k$. (a) At what density does
the autoinducer first reach the 10 nM needed to start induction? (b) A host enzyme that destroys AHLs triples the loss
rate $k$. What is the new threshold density?`,
    steps: [
      'With $A^* = s\\rho/k$ and $s$, $k$ fixed, concentration is proportional to density: $A^*/\\rho = 200\\ \\text{nM} / 10^{11}$ per mL.',
      '(a) Solve $10\\ \\text{nM} = (200\\ \\text{nM}/10^{11})\\,\\rho$: $\\rho = 10^{11} \\times 10/200 = 5 \\times 10^{9}$ cells per mL.',
      '(b) $\\rho_c = kA_T/s$ is proportional to $k$, so tripling $k$ triples it: $3 \\times 5 \\times 10^9 = 1.5 \\times 10^{10}$ cells per mL.',
    ],
    answer: `About $5 \\times 10^9$ cells per mL, a twentieth of the full density; with the AHL-destroying enzyme, $1.5 \\times
10^{10}$. Faster loss of the signal makes a population look smaller than it is, which is how quorum quenching works. (The
numbers combine two separate measurements, so treat them as an illustration of the scaling, not a measured threshold.)`,
  },
  problems: [
    {
      id: 'critical-density',
      make(rng) {
        const s = rng.pick([0.5, 1, 2, 5, 10])
        const kPerS = rng.pick([1e-4, 2e-4, 5e-4, 1e-3, 2e-3])
        const threshold = rng.pick([5, 10, 20, 50])
        const thresholdPerMl = threshold * PER_ML_PER_NM
        const rho = (kPerS * thresholdPerMl) / s
        return {
          kind: 'numeric',
          prompt: `Suppose each bacterium makes ${s} autoinducer molecules per second, and the autoinducer is lost at rate
$k = ${fmt(kPerS)}$ per second. Cells respond when it reaches ${threshold} nM. Using $A^* = s\\rho/k$, at what density (cells per
millilitre) do they switch? (1 nM = ${num(PER_ML_PER_NM)} molecules per mL.)`,
          answer: rho,
          unit: 'cells/mL',
          solution: `$A_T = ${threshold} \\times ${fmt(PER_ML_PER_NM)} = ${fmt(thresholdPerMl)}$ molecules/mL. Then
$\\rho_c = kA_T/s = ${fmt(kPerS)} \\times ${fmt(thresholdPerMl)} / ${s} \\approx$ ${num(rho)} cells/mL.`,
          hint: 'Set $s\\rho/k$ equal to the threshold and solve for $\\rho$, with the threshold in molecules per mL.',
        }
      },
    },
    {
      id: 'scaling',
      make(rng) {
        const densityFactor = rng.pick([2, 3, 4, 5, 10])
        const lossFactor = rng.pick([1.5, 2, 4, 5, 8])
        const ratio = densityFactor / lossFactor
        return {
          kind: 'numeric',
          prompt: `A population's autoinducer is at steady state, $A^* = s\\rho/k$. The density then rises ${densityFactor}-fold while
a competing species starts secreting an enzyme that raises the loss rate $k$ ${lossFactor}-fold. By what factor does the
steady-state autoinducer concentration change? (Below 1 means it falls.)`,
          answer: ratio,
          solution: `$A^*$ is proportional to $\\rho/k$: the factor is ${densityFactor}/${lossFactor} = ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'feedback-density',
      make(rng) {
        const kPerS = rng.pick([2e-4, 5e-4, 1e-3])
        const KnM = rng.pick([5, 10, 20, 50])
        const s1 = rng.pick([1, 2, 5, 10, 20])
        const K = KnM * PER_ML_PER_NM
        const rhoMin = (2 * kPerS * K) / s1
        return {
          kind: 'numeric',
          prompt: `With positive feedback, each cell makes autoinducer at rate $s_1 A^2/(K^2 + A^2)$ (no leak), so the "lit" state exists
only when $\\tilde\\rho = s_1\\rho/(kK) > 2$. Take $s_1 = ${s1}$ molecules per cell per second, $K = ${KnM}$ nM and
$k = ${fmt(kPerS)}$ per second. What is the lowest density, in cells per mL, at which a lit population can stay lit? (1 nM =
${num(PER_ML_PER_NM)} molecules per mL.)`,
          answer: rhoMin,
          unit: 'cells/mL',
          solution: `$K = ${KnM} \\times ${fmt(PER_ML_PER_NM)} = ${fmt(K)}$ per mL. $\\rho_{\\min} = 2kK/s_1 = 2 \\times ${fmt(kPerS)} \\times
${fmt(K)} / ${s1} \\approx$ ${num(rhoMin)} cells/mL. Below it, only the dark state exists.`,
        }
      },
    },
    {
      id: 'lit-level',
      make(rng) {
        const r = rng.pick([2.5, 3, 4, 5, 6, 10])
        const lit = (r + Math.sqrt(r * r - 4)) / 2
        const thresh = (r - Math.sqrt(r * r - 4)) / 2
        const askThreshold = rng.pick([true, false])
        return {
          kind: 'numeric',
          prompt: `A quorum-sensing population follows $da/d\\tau = \\tilde\\rho\\,a^2/(1+a^2) - a$, where $a$ is the autoinducer level in units of
the half-activation constant $K$ and $\\tilde\\rho = ${r}$ is its scaled density. What is ${askThreshold ? 'the unstable threshold level of $a$: a population pushed above it lights up and stays lit' : 'the autoinducer level $a$ in the stable lit state'}?`,
          answer: askThreshold ? thresh : lit,
          solution: `Non-zero steady states solve $a^2 - ${r}a + 1 = 0$: $a = (${r} \\pm \\sqrt{${fmt(r * r)} - 4})/2$, that is
${num(lit)} (stable, lit) and ${num(thresh)} (unstable threshold).`,
          hint: 'Divide the steady-state equation by $a$ and solve the quadratic.',
        }
      },
    },
    {
      id: 'squid-cycle',
      make() {
        return {
          kind: 'order',
          prompt: 'Put one day of the squid light organ in order, starting just after the morning venting.',
          items: [
            'About 10% of the bacteria remain in the light organ and keep dividing.',
            'Autoinducer accumulates as the population becomes dense.',
            'Autoinducer passes the threshold and binds LuxR in each cell.',
            'LuxR switches on the lux operon, including luxI, so autoinducer production rises further.',
            'The packed population glows through the night, hiding the squid\'s shadow.',
            'At dawn the squid expels about 90% of the bacteria.',
          ],
          solution: `Density first, signal second, switch third. Because luxI is in the induced operon, the switch reinforces itself, so the
whole population lights up together.`,
        }
      },
    },
    {
      id: 'tolerance',
      make(rng) {
        const mic = rng.pick([0.5, 1, 2, 4])
        const factor = rng.pick([100, 300, 1000])
        const dose = mic * factor
        return {
          kind: 'numeric',
          prompt: `An antibiotic kills free-swimming *Pseudomonas* at ${mic} µg/mL (its minimum inhibitory concentration). The same strain
growing as a biofilm on a catheter needs ${factor} times that. What concentration, in µg/mL, does the biofilm need?`,
          answer: dose,
          unit: 'µg/mL',
          solution: `${mic} × ${factor} = ${num(dose)} µg/mL, a level that may be hard to reach safely in a patient. The cells are tolerant, not
resistant: the protection comes from living in the biofilm, not from a mutation they pass on.`,
        }
      },
    },
    {
      id: 'relay',
      make() {
        return {
          kind: 'choice',
          prompt: 'In a *Bacillus subtilis* biofilm, a wave of depolarisation crossed about 1.5 mm at a constant speed. What does the constant speed tell you about the mechanism?',
          options: [
            'Each cell regenerates the signal by releasing its own potassium, so the wave is a relay with positive feedback.',
            'Potassium diffuses passively from the starving centre, and diffusion travels at a constant speed.',
            'The matrix conducts electricity like a wire, so no cell needs to take part.',
            'The cells swim outwards together at a constant speed, carrying the potassium with them.',
          ],
          correct: 0,
          solution: `Passive diffusion covers a distance growing as $\\sqrt{t}$, so a diffusing front slows down and weakens. A relay in which
each depolarised cell opens its own YugO channels and releases potassium keeps the signal strong and moving at constant speed;
deleting the channel abolished the wave.`,
        }
      },
    },
    {
      id: 'cholera-logic',
      make() {
        return {
          kind: 'choice',
          prompt: 'What is unusual about quorum sensing in *Vibrio cholerae*, compared with *V. fischeri*?',
          options: [
            'At high density it turns virulence genes off and promotes leaving the biofilm, so the signal ends the attack rather than starting it.',
            'It uses no autoinducer at all; cells count each other by touch.',
            'Its autoinducer cannot cross membranes, so only one cell responds.',
            'At high density it turns on light, like V. fischeri, and nothing else.',
          ],
          correct: 0,
          solution: `The same kind of circuit can wire density to either outcome. In *V. cholerae* high density produces the regulator HapR, which
represses cholera toxin and the pilus needed for colonising the gut, and helps cells disperse.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Aliivibrio fischeri',
      url: 'https://en.wikipedia.org/wiki/Aliivibrio_fischeri',
      detail: 'Light genes luxCDABEG controlled by luxR and luxI; autoinducer 3OC6-HSL; about 90% of the bacteria ejected by the squid every morning ("venting"), the remaining 10% repopulate.',
    },
    {
      title: 'Wikipedia: Quorum sensing',
      url: 'https://en.wikipedia.org/wiki/Quorum_sensing',
      detail: 'Luciferase induced at about 10¹¹ cells/mL in the light organ; AHLs in Gram-negatives, autoinducing peptides via two-component systems in Gram-positives; AI-2 made by LuxS; Bassler 1998-2001 showed ubiquity; quorum quenching.',
    },
    {
      title: 'Wikipedia: Autoinducer',
      url: 'https://en.wikipedia.org/wiki/Autoinducer',
      detail: 'LuxI makes the autoinducer; LuxR bound to it activates transcription of the luxICDABE operon, giving an exponential increase in autoinducer production and light.',
    },
    {
      title: 'Kaplan & Greenberg (1985), "Diffusion of autoinducer is involved in regulation of the Vibrio fischeri luminescence system", J. Bacteriol. 163:1210 (PMID 3897188)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/3897188/',
      detail: 'Autoinducer equilibrates across the membrane within 20 s; 10 nM (1 or 2 molecules per cell) sufficient for induction; maximal response at about 200 nM.',
    },
    {
      title: 'Miller & Bassler (2001), "Quorum sensing in bacteria", Annu. Rev. Microbiol. 55:165 (PMID 11544353)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11544353/',
      detail: 'Autoinducers rise with cell density; a minimal threshold concentration alters gene expression; AHLs in Gram-negatives, oligopeptides in Gram-positives; processes regulated include symbiosis, virulence, competence, biofilm formation.',
    },
    {
      title: 'Papenfort & Bassler (2016), "Quorum sensing signal-response systems in Gram-negative bacteria", Nat. Rev. Microbiol. 14:576 (PMC5056591)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5056591/',
      detail: 'In V. cholerae, high cell density produces HapR; quorum sensing represses virulence factor production and promotes biofilm dispersal; CAI-1 and AI-2 signals.',
    },
    {
      title: 'Flemming et al. (2023), "The biofilm matrix: multitasking in a shared space", Nat. Rev. Microbiol. 21:70 (PMID 36127518)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36127518/',
      detail: 'Matrix of extracellular polymeric substances: polysaccharides, proteins, amyloids, lipids, extracellular DNA; retains exoenzymes and nutrients.',
    },
    {
      title: 'Ceri et al. (1999), "The Calgary Biofilm Device", J. Clin. Microbiol. 37:1771 (PMID 10325322)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/10325322/',
      detail: '96 equivalent biofilms; for E. coli, P. aeruginosa and S. aureus biofilms, 100 to 1,000 times the antibiotic concentration often required, while other antibiotics were effective at the MIC.',
    },
    {
      title: 'Mah & O\'Toole (2001), "Mechanisms of biofilm resistance to antimicrobial agents", Trends Microbiol. 9:34 (PMID 11166241)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11166241/',
      detail: 'Slow growth, rpoS stress response, exclusion by the matrix and biofilm-specific phenotypes; several mechanisms in one community.',
    },
    {
      title: 'Prindle et al. (2015), "Ion channels enable electrical communication in bacterial communities", Nature 527:59 (PMC4890463)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4890463/',
      detail: 'Potassium waves through B. subtilis biofilms via the channel YugO; positive feedback from a metabolic trigger; propagation tracked over about 1.5 mm at a constant rate; intracellular K⁺ about 300 mM, nearly 40 times the medium; deletion abolishes the response.',
    },
    {
      title: 'Liu et al. (2015), "Metabolic co-dependence gives rise to collective oscillations within biofilms", Nature 523:550 (PMC4862617)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4862617/',
      detail: 'Period 2.5 ± 0.8 h; oscillations emerge above an average colony diameter of 580 ± 85 µm, about one million cells; periphery growth halts so interior cells get nutrients.',
    },
    {
      title: 'Humphries et al. (2017), "Species-independent attraction to biofilms through electrical signaling", Cell 168:200 (PMID 28086091)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28086091/',
      detail: 'Potassium released by a B. subtilis biofilm alters membrane potential of distant cells and attracts them, including P. aeruginosa.',
    },
  ],
}
