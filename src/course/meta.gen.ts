// Generated from the topic files by `npm run gen:meta`. Do not edit by hand.
import type { TopicMeta } from './types'

/** Every written topic's metadata, in course order, with none of its content. */
export const topicMetas: TopicMeta[] = [
  {
    "id": "l0-first-look",
    "level": 0,
    "unit": "scale",
    "title": "A first look: what a cell is made of",
    "summary": "Before measuring anything, meet the cast: cells, membranes, DNA, proteins, ribosomes, viruses, molecules and atoms.",
    "prereqs": [],
    "minutes": 15
  },
  {
    "id": "l0-scales",
    "level": 0,
    "unit": "scale",
    "title": "Sizes in biology: from atoms to cells",
    "summary": "Between five and six powers of ten separate an atom from a human cell, and volumes grow with the cube of size.",
    "prereqs": [
      "l0-first-look"
    ],
    "minutes": 15
  },
  {
    "id": "l0-counting",
    "level": 0,
    "unit": "scale",
    "title": "Counting molecules: from concentration to copy number",
    "summary": "Avogadro turns molar concentrations into molecule counts; in a bacterium, 1 nM is about one molecule.",
    "prereqs": [
      "l0-scales"
    ],
    "minutes": 15
  },
  {
    "id": "l0-exponentials",
    "level": 0,
    "unit": "scale",
    "title": "Exponentials and logarithms: doubling, half-life and log plots",
    "summary": "Anything that grows or decays in proportion to itself is exponential; logs turn it into a straight line.",
    "prereqs": [],
    "minutes": 18
  },
  {
    "id": "l0-steady-state",
    "level": 0,
    "unit": "scale",
    "title": "Rates and steady state: making, removing, and the level in between",
    "summary": "Constant production against proportional removal settles at production ÷ removal rate, with a response time set by removal alone.",
    "prereqs": [
      "l0-exponentials",
      "l0-counting"
    ],
    "minutes": 18
  },
  {
    "id": "l0-energy-scales",
    "level": 0,
    "unit": "energy",
    "title": "Energy scales: kT as the yardstick",
    "summary": "Thermal energy kT is the natural unit: weak bonds are a few kT, ATP about 20, covalent bonds over 100.",
    "prereqs": [
      "l0-scales"
    ],
    "minutes": 15
  },
  {
    "id": "l0-thermal-motion",
    "level": 0,
    "unit": "energy",
    "title": "Temperature is motion: equipartition and Brownian motion",
    "summary": "Every degree of freedom holds ½kT on average, so molecules move fast but are knocked off course a trillion times a second.",
    "prereqs": [
      "l0-energy-scales"
    ],
    "minutes": 15
  },
  {
    "id": "l0-boltzmann",
    "level": 0,
    "unit": "energy",
    "title": "The Boltzmann factor: how likely is a higher-energy state?",
    "summary": "Probability falls as e^(−E/kT): a 1 kT gap is crossed constantly, a 20 kT gap essentially never.",
    "prereqs": [
      "l0-thermal-motion",
      "l0-exponentials"
    ],
    "minutes": 18
  },
  {
    "id": "l0-entropy",
    "level": 0,
    "unit": "energy",
    "title": "Entropy: counting the ways",
    "summary": "Entropy is the logarithm of the number of microscopic arrangements; the outcome with the most arrangements wins overwhelmingly.",
    "prereqs": [
      "l0-boltzmann"
    ],
    "minutes": 18
  },
  {
    "id": "l0-free-energy",
    "level": 0,
    "unit": "energy",
    "title": "Free energy: what happens on its own",
    "summary": "ΔG = ΔH − TΔS decides direction; ΔG = ΔG° + RT ln Q shows how concentrations push, and cells live far from equilibrium.",
    "prereqs": [
      "l0-entropy",
      "l0-boltzmann"
    ],
    "minutes": 20
  },
  {
    "id": "l0-atoms-bonds",
    "level": 0,
    "unit": "chemistry",
    "title": "Atoms and covalent bonds: a skeleton that heat cannot break",
    "summary": "Six elements, shared electrons, and bonds worth over 100 kT, so only enzymes decide which ones change.",
    "prereqs": [
      "l0-energy-scales"
    ],
    "minutes": 15
  },
  {
    "id": "l0-weak-bonds",
    "level": 0,
    "unit": "chemistry",
    "title": "Weak bonds: a few kT each, strong in crowds",
    "summary": "Hydrogen bonds, salt bridges and van der Waals contacts break constantly; many together hold molecules in place.",
    "prereqs": [
      "l0-atoms-bonds",
      "l0-boltzmann"
    ],
    "minutes": 15
  },
  {
    "id": "l0-water",
    "level": 0,
    "unit": "chemistry",
    "title": "Water: a crowded, polar, restless medium",
    "summary": "Bent and polar, 55 molar, hydrogen-bonded in a network that rearranges every few picoseconds, and an 80-fold weakener of charges.",
    "prereqs": [
      "l0-weak-bonds"
    ],
    "minutes": 15
  },
  {
    "id": "l0-hydrophobic",
    "level": 0,
    "unit": "chemistry",
    "title": "The hydrophobic effect: oil and water part for water's sake",
    "summary": "Water loses freedom next to nonpolar surfaces, about 4 kT per nm², so oily parts gather together: membranes and folded proteins assemble themselves.",
    "prereqs": [
      "l0-water",
      "l0-entropy"
    ],
    "minutes": 15,
    "confidence": "mainstream"
  },
  {
    "id": "l0-ph",
    "level": 0,
    "unit": "chemistry",
    "title": "pH: counting the protons",
    "summary": "pH is a logarithm of a tiny number: a bacterium at pH 7 holds about 60 free protons, a mitochondrion about two, while buffers hold millions in reserve.",
    "prereqs": [
      "l0-water",
      "l0-exponentials",
      "l0-counting"
    ],
    "minutes": 18
  },
  {
    "id": "l0-electrostatics",
    "level": 0,
    "unit": "chemistry",
    "title": "Charges in water: a nanometre of reach",
    "summary": "Water weakens charges 80-fold and salt hides them beyond about 0.8 nm, so in a cell charges only feel their near neighbours.",
    "prereqs": [
      "l0-water",
      "l0-energy-scales"
    ],
    "minutes": 18
  },
  {
    "id": "l0-random-walk",
    "level": 0,
    "unit": "motion",
    "title": "Random walks: going nowhere, spreading anyway",
    "summary": "Random steps cancel on average, yet the mean-square distance grows in proportion to the number of steps.",
    "prereqs": [
      "l0-thermal-motion"
    ],
    "minutes": 15
  },
  {
    "id": "l0-diffusion",
    "level": 0,
    "unit": "motion",
    "title": "Diffusion: fast over a micron, hopeless over a metre",
    "summary": "Spread grows with the square root of time, which sets the size of cells and the design of neurons.",
    "prereqs": [
      "l0-random-walk",
      "l0-scales"
    ],
    "minutes": 15
  },
  {
    "id": "l0-stokes-einstein",
    "level": 0,
    "unit": "motion",
    "title": "Friction and the Stokes–Einstein relation",
    "summary": "The drag that slows a molecule and the kicks that make it wander are one phenomenon: D = kT/γ.",
    "prereqs": [
      "l0-diffusion",
      "l0-energy-scales"
    ],
    "minutes": 18
  },
  {
    "id": "l0-fick",
    "level": 0,
    "unit": "motion",
    "title": "Concentration gradients and Fick's law",
    "summary": "Molecules flow down a concentration gradient at a rate D times its steepness, so every gradient decays unless something pays to keep it.",
    "prereqs": [
      "l0-diffusion",
      "l0-counting"
    ],
    "minutes": 15
  },
  {
    "id": "l0-low-reynolds",
    "level": 0,
    "unit": "motion",
    "title": "Life at low Reynolds number",
    "summary": "For a bacterium, inertia is irrelevant: it stops within a fraction of an atom, and reciprocal strokes get it nowhere.",
    "prereqs": [
      "l0-stokes-einstein",
      "l0-scales"
    ],
    "minutes": 16
  },
  {
    "id": "l0-charge-voltage",
    "level": 0,
    "unit": "electricity",
    "title": "Charge, voltage, current and energy",
    "summary": "Voltage is energy per charge; a membrane holds about a tenth of a volt across 4 nm, a field of about 10⁷ V/m.",
    "prereqs": [
      "l0-energy-scales"
    ],
    "minutes": 15
  },
  {
    "id": "l0-membrane-capacitor",
    "level": 0,
    "unit": "electricity",
    "title": "The membrane as a capacitor",
    "summary": "About 1 µF/cm²: a few thousand ions per square micron set a membrane at 100 mV, a negligible share of the ions in the cell.",
    "prereqs": [
      "l0-charge-voltage",
      "l0-counting"
    ],
    "minutes": 15
  },
  {
    "id": "l0-nernst",
    "level": 0,
    "unit": "electricity",
    "title": "The Nernst potential",
    "summary": "The voltage that exactly balances an ion's concentration ratio: about 61.5 mV per tenfold ratio at 37 °C.",
    "prereqs": [
      "l0-boltzmann",
      "l0-charge-voltage"
    ],
    "minutes": 18
  },
  {
    "id": "l0-electrochemical",
    "level": 0,
    "unit": "electricity",
    "title": "The electrochemical gradient",
    "summary": "An ion feels concentration and voltage together; the driving force V_m − E sets its direction and its free energy, and the same idea gives the proton-motive force.",
    "prereqs": [
      "l0-nernst",
      "l0-free-energy",
      "l0-ph"
    ],
    "minutes": 20
  },
  {
    "id": "l0-light",
    "level": 0,
    "unit": "light",
    "title": "Light: photons worth about a hundred kT",
    "summary": "Light comes in photons of energy hc/λ: 60 to 120 kT for visible light, enough to drive chemistry that heat never could, and in UV enough to break DNA.",
    "prereqs": [
      "l0-energy-scales"
    ],
    "minutes": 15
  },
  {
    "id": "l1-polymers",
    "level": 1,
    "unit": "building-blocks",
    "title": "Monomers and polymers: the four families",
    "summary": "Cells are built from four kinds of small parts; three are strung into chains by removing water, which is uphill in water, so every link is paid for with an activated monomer.",
    "prereqs": [
      "l0-atoms-bonds",
      "l0-free-energy"
    ],
    "minutes": 18
  },
  {
    "id": "l1-amino-acids",
    "level": 1,
    "unit": "proteins",
    "title": "Amino acids and the peptide bond",
    "summary": "Twenty side chains on one backbone: their charges follow pKa and pH, the peptide link is flat and stiff, and the chain bends at only two angles per residue.",
    "prereqs": [
      "l1-polymers",
      "l0-ph"
    ],
    "minutes": 18
  },
  {
    "id": "l1-protein-structure",
    "level": 1,
    "unit": "proteins",
    "title": "Protein structure: helix, sheet, fold, complex",
    "summary": "Sequence, then helices and sheets held by backbone hydrogen bonds, then a compact fold, then assemblies of chains; a 50 kDa protein is about 5 nm across.",
    "prereqs": [
      "l1-amino-acids",
      "l0-weak-bonds"
    ],
    "minutes": 18
  },
  {
    "id": "l1-protein-folding",
    "level": 1,
    "unit": "proteins",
    "title": "Folding: from chain to shape",
    "summary": "A chain finds one shape among about 10⁹⁵ by sliding down a funnelled landscape in microseconds to seconds; the result is stable by only 5-15 kcal/mol, a small difference of large terms.",
    "prereqs": [
      "l1-protein-structure",
      "l0-hydrophobic"
    ],
    "minutes": 20
  },
  {
    "id": "l1-protein-dynamics",
    "level": 1,
    "unit": "proteins",
    "title": "Proteins move: shapes, switches and disorder",
    "summary": "A folded protein is a population of shapes weighted by Boltzmann factors, moving on every timescale from femtoseconds to seconds; a third of eukaryotic proteins have long stretches with no fixed shape at all.",
    "prereqs": [
      "l1-protein-folding",
      "l0-boltzmann"
    ],
    "minutes": 18
  },
  {
    "id": "l1-nucleotides",
    "level": 1,
    "unit": "nucleic-acids",
    "title": "Nucleotides and the double helix",
    "summary": "A base, a sugar and a phosphate; two strands pair A with T and G with C and stack into a 2 nm helix rising 0.34 nm per pair, and a human cell must fit 2 m of it into a 10 µm nucleus.",
    "prereqs": [
      "l1-polymers",
      "l0-weak-bonds"
    ],
    "minutes": 18
  },
  {
    "id": "l1-dna-replication",
    "level": 1,
    "unit": "nucleic-acids",
    "title": "Copying DNA",
    "summary": "Replication forks run at hundreds of bases a second in bacteria and a few dozen in human cells, and three checks in series bring errors down to about one in ten billion.",
    "prereqs": [
      "l1-nucleotides",
      "l1-enzymes"
    ],
    "minutes": 20
  },
  {
    "id": "l1-transcription",
    "level": 1,
    "unit": "nucleic-acids",
    "title": "Transcription: DNA to RNA",
    "summary": "RNA polymerase starts at promoters picked out by sigma factors, reads at tens of bases a second, and its messages last minutes in bacteria and hours in human cells.",
    "prereqs": [
      "l1-nucleotides",
      "l1-binding"
    ],
    "minutes": 20
  },
  {
    "id": "l1-translation",
    "level": 1,
    "unit": "nucleic-acids",
    "title": "Translation: the ribosome and the code",
    "summary": "Ribosomes read three-letter codons at about 20 amino acids a second in bacteria, spend four high-energy phosphates per residue, and err about once in a thousand to ten thousand.",
    "prereqs": [
      "l1-transcription",
      "l1-amino-acids"
    ],
    "minutes": 20
  },
  {
    "id": "l1-rna-worlds",
    "level": 1,
    "unit": "nucleic-acids",
    "title": "RNA that does things",
    "summary": "RNA folds into shapes that bind and catalyse: the heart of the ribosome is RNA, riboswitches sense metabolites, and that versatility is the case for an early RNA world.",
    "prereqs": [
      "l1-translation"
    ],
    "minutes": 20,
    "confidence": "mainstream"
  },
  {
    "id": "l1-lipids",
    "level": 1,
    "unit": "membranes",
    "title": "Lipids and self-assembly",
    "summary": "Amphiphiles assemble by shape: one tail makes micelles, two tails make bilayers, about a million lipids per µm² per leaflet, and a sheet closes into a vesicle to hide its edge.",
    "prereqs": [
      "l0-hydrophobic",
      "l1-polymers"
    ],
    "minutes": 18
  },
  {
    "id": "l1-bilayer",
    "level": 1,
    "unit": "membranes",
    "title": "The bilayer: a two-dimensional fluid",
    "summary": "A 4 nm oily film: lipids race sideways at about 1 µm²/s, flip between leaflets only every few hours, and let water through about a billion times faster than ions.",
    "prereqs": [
      "l1-lipids",
      "l0-membrane-capacitor"
    ],
    "minutes": 18
  },
  {
    "id": "l1-membrane-proteins",
    "level": 1,
    "unit": "membranes",
    "title": "Channels, carriers and pumps",
    "summary": "Channels pass about 10⁷ ions per second down their gradient, carriers about 10² molecules by changing shape, pumps about 10² by spending ATP to go uphill.",
    "prereqs": [
      "l1-bilayer",
      "l1-protein-structure",
      "l0-electrochemical"
    ],
    "minutes": 20
  },
  {
    "id": "l1-binding",
    "level": 1,
    "unit": "binding",
    "title": "Binding: Kd and occupancy",
    "summary": "Occupancy is c/(c + Kd), whether derived from Boltzmann counting or from on and off rates; every 5.9 kJ/mol of binding energy buys a tenfold tighter Kd.",
    "prereqs": [
      "l0-boltzmann",
      "l0-counting",
      "l0-free-energy"
    ],
    "minutes": 20
  },
  {
    "id": "l1-cooperativity",
    "level": 1,
    "unit": "binding",
    "title": "Cooperativity: sharp switches from soft parts",
    "summary": "When binding at one site helps the next, occupancy rises as cⁿ/(cⁿ + Kⁿ): haemoglobin (n ≈ 2.8) goes from 10% to 90% full over a 5-fold change in oxygen instead of 81-fold.",
    "prereqs": [
      "l1-binding"
    ],
    "minutes": 18
  },
  {
    "id": "l1-allostery",
    "level": 1,
    "unit": "binding",
    "title": "Allostery: action at a distance",
    "summary": "A protein flickers between shapes; a ligand that prefers one shape shifts the balance, changing what happens at a site nanometres away. The MWC model turns this into cooperativity and control.",
    "prereqs": [
      "l1-cooperativity",
      "l1-protein-dynamics"
    ],
    "minutes": 20
  },
  {
    "id": "l1-enzymes",
    "level": 1,
    "unit": "binding",
    "title": "Enzymes: lowering the barrier",
    "summary": "Enzymes bind the transition state more tightly than the substrate, speeding reactions up to 10¹⁷-fold; Michaelis-Menten kinetics follow, with a median kcat near 10 per second and a ceiling set by diffusion.",
    "prereqs": [
      "l1-binding",
      "l0-diffusion"
    ],
    "minutes": 22
  },
  {
    "id": "l1-enzyme-regulation",
    "level": 1,
    "unit": "binding",
    "title": "Turning enzymes up and down",
    "summary": "Competitive inhibitors raise Km, noncompetitive ones lower Vmax; IC50 depends on substrate while Ki does not; end products throttle the first step of their pathway; phosphorylation flips enzymes in seconds.",
    "prereqs": [
      "l1-enzymes",
      "l1-allostery"
    ],
    "minutes": 20
  },
  {
    "id": "l1-cell-crowding",
    "level": 1,
    "unit": "cell",
    "title": "The crowded cell: an inventory",
    "summary": "An E. coli cell packs about three million proteins into a cubic micron, so macromolecules fill a fifth to a third of the space, sit a few nanometres apart, and diffuse ten times slower than in water.",
    "prereqs": [
      "l1-translation",
      "l1-bilayer"
    ],
    "minutes": 18
  },
  {
    "id": "l1-cell-tour",
    "level": 1,
    "unit": "cell",
    "title": "A tour of the cell",
    "summary": "Eukaryotic cells are a thousand or more times bigger than bacteria and divided into membrane-bound compartments, which take up nearly half the volume of a liver cell.",
    "prereqs": [
      "l1-cell-crowding",
      "l1-membrane-proteins"
    ],
    "minutes": 20
  },
  {
    "id": "l2-lenses",
    "level": 2,
    "unit": "light-microscopy",
    "title": "Lenses and magnification",
    "summary": "Light slows in glass and bends at curved surfaces; two lenses in series magnify a thousandfold, but magnification alone adds no detail.",
    "prereqs": [
      "l0-light"
    ],
    "minutes": 15
  },
  {
    "id": "l2-diffraction-limit",
    "level": 2,
    "unit": "light-microscopy",
    "title": "The diffraction limit",
    "summary": "A lens images a point as a blurred disk about half a wavelength across, so light microscopes resolve about 200 nm sideways and 500 to 800 nm in depth.",
    "prereqs": [
      "l2-lenses"
    ],
    "minutes": 18
  },
  {
    "id": "l2-contrast",
    "level": 2,
    "unit": "light-microscopy",
    "title": "Seeing transparent cells: phase and DIC",
    "summary": "Living cells barely absorb light but delay it; phase contrast and DIC turn that delay into brightness, so cells can be watched alive without stains.",
    "prereqs": [
      "l2-lenses"
    ],
    "minutes": 16
  },
  {
    "id": "l2-fluorescence",
    "level": 2,
    "unit": "fluorescence",
    "title": "Fluorescence",
    "summary": "A molecule absorbs a photon, loses a little energy in picoseconds, and re-emits a redder photon nanoseconds later; filters keep only that glow, so labelled molecules shine on black.",
    "prereqs": [
      "l0-light",
      "l0-energy-scales"
    ],
    "minutes": 18
  },
  {
    "id": "l2-gfp",
    "level": 2,
    "unit": "fluorescence",
    "title": "GFP and fluorescent proteins",
    "summary": "A jellyfish protein folds into a barrel that builds its own fluorophore from three amino acids; fused to any gene, it makes that protein glow in a living cell.",
    "prereqs": [
      "l2-fluorescence",
      "l1-protein-folding"
    ],
    "minutes": 16
  },
  {
    "id": "l2-confocal",
    "level": 2,
    "unit": "fluorescence",
    "title": "Optical sectioning: confocal and two-photon",
    "summary": "A pinhole, or excitation that needs two photons at once, keeps only light from the focal plane, so thick living samples can be imaged slice by slice.",
    "prereqs": [
      "l2-fluorescence",
      "l2-diffraction-limit"
    ],
    "minutes": 18
  },
  {
    "id": "l2-light-sheet",
    "level": 2,
    "unit": "fluorescence",
    "title": "Light-sheet microscopy",
    "summary": "Light only the plane being imaged, from the side, and record it with a camera: fast, gentle enough to film embryos developing for days.",
    "prereqs": [
      "l2-confocal"
    ],
    "minutes": 16
  },
  {
    "id": "l2-live-imaging",
    "level": 2,
    "unit": "fluorescence",
    "title": "Watching molecules move: tracking and FRAP",
    "summary": "Follow single molecules and read their motion from the mean-square displacement, time how fast a bleached spot refills to get D, and use FRET as a ruler for the last few nanometres.",
    "prereqs": [
      "l2-gfp",
      "l0-diffusion"
    ],
    "minutes": 20
  },
  {
    "id": "l2-super-resolution",
    "level": 2,
    "unit": "beyond-the-limit",
    "title": "Super-resolution: STED, PALM and STORM",
    "summary": "Switch fluorophores so neighbours never glow together: then each can be located to a few nanometres (PALM, STORM) or squeezed into a tiny spot (STED), reaching about 20 to 50 nm.",
    "prereqs": [
      "l2-diffraction-limit",
      "l2-gfp"
    ],
    "minutes": 22
  },
  {
    "id": "l2-expansion",
    "level": 2,
    "unit": "beyond-the-limit",
    "title": "Expansion microscopy",
    "summary": "Anchor the labels to a swellable gel, digest the tissue and add water: the specimen grows about 4.5-fold (or about 16 to 20-fold in rounds), so an ordinary microscope resolves 70 nm, then 20 nm.",
    "prereqs": [
      "l2-super-resolution"
    ],
    "minutes": 18
  },
  {
    "id": "l2-single-molecule",
    "level": 2,
    "unit": "beyond-the-limit",
    "title": "Single-molecule mechanics: tweezers and traps",
    "summary": "A focused laser holds a bead like a spring of about 0.1 pN/nm; its thermal jiggling calibrates the spring, and its displacement measures piconewton forces and nanometre steps of single motors.",
    "prereqs": [
      "l0-thermal-motion",
      "l2-fluorescence"
    ],
    "minutes": 20
  },
  {
    "id": "l2-electron-optics",
    "level": 2,
    "unit": "electrons",
    "title": "Electrons as waves",
    "summary": "An electron accelerated through 300 kV has a wavelength of about 2 pm, 250,000 times shorter than green light; magnetic lenses and their unavoidable aberrations, not the wavelength, set what an electron microscope resolves.",
    "prereqs": [
      "l2-diffraction-limit"
    ],
    "minutes": 18
  },
  {
    "id": "l2-em-samples",
    "level": 2,
    "unit": "electrons",
    "title": "Getting a cell into a vacuum",
    "summary": "Electrons need a vacuum, thin samples and contrast, and they destroy what they hit: either fix, stain and slice the cell in plastic, or freeze it into glass faster than ice can form and image it with a few tens of electrons per Å².",
    "prereqs": [
      "l2-electron-optics"
    ],
    "minutes": 20
  },
  {
    "id": "l2-sem-tem",
    "level": 2,
    "unit": "electrons",
    "title": "SEM and TEM: shining through versus scanning across",
    "summary": "A transmission microscope sends electrons through a slice thinner than 100 nm and records a shadow of the stain; a scanning microscope rasters a fine probe over a surface and counts what comes back. One gives projections of the inside, the other landscapes of the outside.",
    "prereqs": [
      "l2-em-samples"
    ],
    "minutes": 18
  },
  {
    "id": "l2-volume-em",
    "level": 2,
    "unit": "electrons",
    "title": "Volume EM and connectomics",
    "summary": "Cut or mill a stained block into thousands of slices 5-50 nm thick, image each with an electron beam, and stack them: a cubic millimetre of brain becomes about a petabyte of images, from which networks and humans trace every neuron and synapse.",
    "prereqs": [
      "l2-sem-tem"
    ],
    "minutes": 20
  },
  {
    "id": "l2-crystallography",
    "level": 2,
    "unit": "structures",
    "title": "X-ray crystallography: structures from spots",
    "summary": "A crystal turns trillions of identical molecules into one diffraction pattern; Bragg's law converts spot angles into spacings, but the detector loses the phases, and solving that phase problem is what turns spots into an atomic model.",
    "prereqs": [
      "l2-electron-optics",
      "l1-protein-structure"
    ],
    "minutes": 20
  },
  {
    "id": "l2-cryo-em",
    "level": 2,
    "unit": "structures",
    "title": "Single-particle cryo-EM: averaging away the noise",
    "summary": "Freeze copies of a molecule in thin ice, image them with the few electrons they can survive, and average tens of thousands of aligned images: noise falls as the square root of their number, and since 2013 the result routinely reaches side-chain detail without any crystal.",
    "prereqs": [
      "l2-em-samples",
      "l2-crystallography"
    ],
    "minutes": 20
  },
  {
    "id": "l2-cryo-et",
    "level": 2,
    "unit": "structures",
    "title": "Cryo-electron tomography: molecules in place",
    "summary": "Tilt a frozen cell, or a 100-200 nm slice milled from one, through about ±60° and image it at each step: the tilt series becomes a 3D tomogram in which ribosomes and other large machines can be seen, counted and averaged inside the cell, now to about 3 Å.",
    "prereqs": [
      "l2-cryo-em"
    ],
    "minutes": 20
  },
  {
    "id": "l2-mass-spec",
    "level": 2,
    "unit": "structures",
    "title": "Mass spectrometry: weighing molecules",
    "summary": "Turn molecules into ions without breaking them, sort them by mass-to-charge ratio, then smash selected ions to read their sequence: one half-hour run now identifies about 10,000 human proteins, though abundances spanning seven or more orders of magnitude hide the rarest.",
    "prereqs": [
      "l1-amino-acids"
    ],
    "minutes": 20
  },
  {
    "id": "l3-redox",
    "level": 3,
    "unit": "energy-currency",
    "title": "Redox: electrons falling downhill",
    "summary": "Every couple has a reduction potential; electrons flow toward the more positive one, releasing ΔG = −nFΔE. From NADH (−0.32 V) to oxygen (+0.82 V) is a 1.14 V drop worth about 220 kJ/mol.",
    "prereqs": [
      "l0-electrochemical",
      "l0-free-energy"
    ],
    "minutes": 22
  },
  {
    "id": "l3-atp-currency",
    "level": 3,
    "unit": "energy-currency",
    "title": "ATP: the cell's currency",
    "summary": "ATP hydrolysis is worth about −30 kJ/mol on paper and about −50 in cells, because the pool is held far from equilibrium; a cell spends and remakes its whole ATP pool within seconds, and a human turns over roughly a body weight of ATP a day.",
    "prereqs": [
      "l0-free-energy",
      "l1-enzymes"
    ],
    "minutes": 20
  },
  {
    "id": "l3-carriers",
    "level": 3,
    "unit": "energy-currency",
    "title": "Electron carriers: NADH and FADH₂",
    "summary": "NAD⁺ picks up electrons as a hydride and carries them through water; FAD stays bound to its enzyme. NAD is kept oxidised for burning and NADP kept reduced for building, so the two pools sit about 160 mV apart in the same cytosol.",
    "prereqs": [
      "l3-redox"
    ],
    "minutes": 20
  },
  {
    "id": "l3-glycolysis",
    "level": 3,
    "unit": "burning-sugar",
    "title": "Glycolysis",
    "summary": "Ten enzymes in the cytosol split glucose into two pyruvates: invest 2 ATP, then harvest 4 ATP and 2 NADH. Three steps are far from equilibrium and PFK-1 is the main valve.",
    "prereqs": [
      "l3-atp-currency",
      "l3-carriers"
    ],
    "minutes": 25
  },
  {
    "id": "l3-fermentation",
    "level": 3,
    "unit": "burning-sugar",
    "title": "Fermentation: life without oxygen",
    "summary": "Without an outside electron acceptor, cells dump glycolysis's electrons back onto pyruvate to free NAD⁺, making lactate or ethanol: 2 ATP per glucose instead of about 32, but fast. Lactate is then burned elsewhere.",
    "prereqs": [
      "l3-glycolysis"
    ],
    "minutes": 20
  },
  {
    "id": "l3-krebs",
    "level": 3,
    "unit": "burning-sugar",
    "title": "The Krebs cycle",
    "summary": "Pyruvate dehydrogenase turns pyruvate into acetyl-CoA and CO₂; each turn of the cycle then strips an acetyl group of its eight electrons: 3 NADH, 1 FADH₂, 1 GTP or ATP and 2 CO₂. It is also the hub that supplies building blocks.",
    "prereqs": [
      "l3-glycolysis"
    ],
    "minutes": 25
  },
  {
    "id": "l3-mitochondria",
    "level": 3,
    "unit": "chemiosmosis",
    "title": "Mitochondria",
    "summary": "Two membranes, four compartments: a leaky outer coat, a sealed and folded inner membrane that carries the machinery, and a matrix with its own small genome.",
    "prereqs": [
      "l1-cell-tour",
      "l1-bilayer"
    ],
    "minutes": 20
  },
  {
    "id": "l3-electron-transport",
    "level": 3,
    "unit": "chemiosmosis",
    "title": "The electron transport chain",
    "summary": "Electrons from NADH tunnel down a chain of metal centres to oxygen; three of the four complexes spend each drop in energy pushing protons out, ten per NADH.",
    "prereqs": [
      "l3-carriers",
      "l3-mitochondria",
      "l1-membrane-proteins"
    ],
    "minutes": 25
  },
  {
    "id": "l3-chemiosmosis",
    "level": 3,
    "unit": "chemiosmosis",
    "title": "Chemiosmosis: the proton-motive force",
    "summary": "Respiration charges the inner membrane like a battery, about 200 mV across 4 nm; each proton flowing back is worth about 20 kJ/mol, and that is the currency ATP synthase spends.",
    "prereqs": [
      "l3-electron-transport",
      "l0-electrochemical"
    ],
    "minutes": 25
  },
  {
    "id": "l3-atp-synthase",
    "level": 3,
    "unit": "chemiosmosis",
    "title": "ATP synthase: a rotary motor",
    "summary": "Protons flowing through a ring of 8 subunits turn a shaft inside a three-site catalytic head; each full turn makes 3 ATP at close to 100% efficiency.",
    "prereqs": [
      "l3-chemiosmosis"
    ],
    "minutes": 25
  },
  {
    "id": "l3-yield",
    "level": 3,
    "unit": "chemiosmosis",
    "title": "Counting the ATP: about 32 per glucose",
    "summary": "112 protons at about 4 per ATP gives 28 ATP from the synthase plus 4 made directly: about 32 per glucose, honestly 30-34, not the 36-38 of older books.",
    "prereqs": [
      "l3-atp-synthase",
      "l3-krebs"
    ],
    "minutes": 20
  },
  {
    "id": "l3-fat-protein",
    "level": 3,
    "unit": "burning-sugar",
    "title": "Burning fat and protein",
    "summary": "Beta-oxidation cuts fatty acids into acetyl-CoA two carbons at a time, making FADH₂ and NADH: about 106 ATP per palmitate. Fat stores 37 kJ/g against 17 for sugar; amino acids feed the Krebs cycle once their nitrogen is shipped out as urea.",
    "prereqs": [
      "l3-krebs"
    ],
    "minutes": 22
  },
  {
    "id": "l3-metabolic-control",
    "level": 3,
    "unit": "burning-sugar",
    "title": "Who controls the flux?",
    "summary": "Control of a pathway is shared among its enzymes (the coefficients sum to one); in energy metabolism demand sets the rate, supply holds ATP steady, and AMPK and mTOR read the balance.",
    "prereqs": [
      "l3-yield",
      "l1-enzyme-regulation"
    ],
    "minutes": 25
  },
  {
    "id": "l3-photosynthesis",
    "level": 3,
    "unit": "light-energy",
    "title": "Photosynthesis: the light reactions",
    "summary": "Light pushes electrons uphill from water to NADPH: 1.14 V per electron, more than one red photon can span with the losses needed to make it stick, so two photosystems work in series and at least 8 photons go into every O₂.",
    "prereqs": [
      "l3-chemiosmosis",
      "l0-light"
    ],
    "minutes": 25
  },
  {
    "id": "l3-carbon-fixation",
    "level": 3,
    "unit": "light-energy",
    "title": "Fixing carbon: RuBisCO and the Calvin cycle",
    "summary": "One slow, confusable enzyme turns CO₂ into sugar for the whole biosphere: about 3 reactions per second, one O₂ grabbed by mistake for every three or four CO₂, and so much of it that it is a few percent of all leaf mass.",
    "prereqs": [
      "l3-photosynthesis"
    ],
    "minutes": 20
  },
  {
    "id": "l3-origin-life",
    "level": 3,
    "unit": "origins",
    "title": "The origin of life: energy first?",
    "summary": "Every cell runs on proton gradients. Lane and Martin argue that is because life began in alkaline vents, where natural pH gradients across thin mineral walls could drive H₂ to reduce CO₂. Gradient-driven CO₂ reduction works in the lab at micromolar yields; whether it happened is open.",
    "prereqs": [
      "l3-chemiosmosis",
      "l1-rna-worlds"
    ],
    "minutes": 30,
    "confidence": "contested"
  },
  {
    "id": "l3-luca",
    "level": 3,
    "unit": "origins",
    "title": "LUCA and the two great domains",
    "summary": "All life descends from one population that lived about 4.2 billion years ago: a prokaryote-grade cell with a ribosome, the genetic code and an ATP synthase, living on H₂ and CO₂. Its two descendant lines, bacteria and archaea, built their membranes in unrelated ways.",
    "prereqs": [
      "l3-origin-life"
    ],
    "minutes": 20,
    "confidence": "mainstream"
  },
  {
    "id": "l3-eukaryogenesis",
    "level": 3,
    "unit": "origins",
    "title": "Why complex life needed mitochondria",
    "summary": "Every complex cell descends from one merger: an Asgard archaeon that took in a bacterium. Lane and Martin argue the merger was the key, because internal mitochondria gave each gene thousands of times more energy; Lynch and others argue the numbers show no such barrier.",
    "prereqs": [
      "l3-luca",
      "l3-yield"
    ],
    "minutes": 30,
    "confidence": "contested"
  },
  {
    "id": "l3-ros-aging",
    "level": 3,
    "unit": "origins",
    "title": "Reactive oxygen and mitochondrial quality control",
    "summary": "A small fraction of electrons escape the chain and make superoxide. Cells mop it up in microseconds, cull damaged mitochondria, and pay for failures with mtDNA disease. The idea that this leak simply causes ageing made clear predictions, and most of them failed.",
    "prereqs": [
      "l3-electron-transport"
    ],
    "minutes": 25,
    "confidence": "mainstream"
  },
  {
    "id": "l4-gene-regulation",
    "level": 4,
    "unit": "genes",
    "title": "Turning genes on and off",
    "summary": "Transcription factors bind short DNA sites near promoters; how often a site is occupied sets how often the gene is read. About 300 such proteins run E. coli and about 1600 run a human cell.",
    "prereqs": [
      "l1-transcription",
      "l1-binding"
    ],
    "minutes": 18
  },
  {
    "id": "l4-lac-operon",
    "level": 4,
    "unit": "genes",
    "title": "The lac operon: a cell that does logic",
    "summary": "E. coli makes its lactose enzymes only when lactose is present and glucose is not; a model that counts where about ten repressors sit predicts the measured repression over nearly four orders of magnitude.",
    "prereqs": [
      "l4-gene-regulation"
    ],
    "minutes": 22
  },
  {
    "id": "l4-input-functions",
    "level": 4,
    "unit": "genes",
    "title": "Input functions: Hill curves and logic gates",
    "summary": "A promoter turns the activities of its transcription factors into a rate: a Hill curve for one input, AND- or OR-like surfaces for two. Steep curves can be idealised as on/off switches.",
    "prereqs": [
      "l4-gene-regulation",
      "l1-cooperativity"
    ],
    "minutes": 18
  },
  {
    "id": "l4-dynamics",
    "level": 4,
    "unit": "circuits",
    "title": "How fast genes respond",
    "summary": "After a signal, a protein rises or falls exponentially with half-time ln 2/α, where α is its degradation plus dilution rate; for a stable bacterial protein that is one cell cycle.",
    "prereqs": [
      "l4-gene-regulation",
      "l0-steady-state"
    ],
    "minutes": 16
  },
  {
    "id": "l4-autoregulation",
    "level": 4,
    "unit": "circuits",
    "title": "Autoregulation: negative and positive feedback",
    "summary": "A repressor that represses its own gene reaches its level about five times faster than an unregulated gene and holds it steadier; an activator of itself does the opposite and can lock on.",
    "prereqs": [
      "l4-dynamics"
    ],
    "minutes": 20
  },
  {
    "id": "l4-motifs",
    "level": 4,
    "unit": "circuits",
    "title": "Network motifs: the feed-forward loop",
    "summary": "Some small wiring patterns occur far more often in real gene networks than chance predicts. The feed-forward loop is the best studied: one version ignores brief signals, another speeds up and pulses.",
    "prereqs": [
      "l4-autoregulation",
      "l4-input-functions"
    ],
    "minutes": 22
  },
  {
    "id": "l4-bistability",
    "level": 4,
    "unit": "circuits",
    "title": "Switches and memory: bistability",
    "summary": "Positive feedback that is strong and steep enough gives a circuit two stable states. A brief signal flips it, and it stays flipped: the basis of the synthetic toggle switch, of phage lambda's choice and of cell memory.",
    "prereqs": [
      "l4-autoregulation"
    ],
    "minutes": 24
  },
  {
    "id": "l4-oscillators",
    "level": 4,
    "unit": "circuits",
    "title": "Oscillators and clocks",
    "summary": "Negative feedback that arrives late overshoots and keeps cycling: the repressilator (period about 150 min), the 24-hour clock, and a clock built from three proteins and ATP.",
    "prereqs": [
      "l4-bistability"
    ],
    "minutes": 22
  },
  {
    "id": "l4-noise",
    "level": 4,
    "unit": "circuits",
    "title": "Noise: why identical cells differ",
    "summary": "Molecules made and destroyed one at a time give Poisson noise, CV = 1/√n; bursts, and cell-to-cell differences in the shared machinery, add more. Cells live with it and sometimes use it.",
    "prereqs": [
      "l4-dynamics",
      "l0-counting"
    ],
    "minutes": 22
  },
  {
    "id": "l4-signalling",
    "level": 4,
    "unit": "signals",
    "title": "Receptors and second messengers",
    "summary": "A hormone outside the cell changes a receptor's shape; the receptor sets off G proteins or kinases that make many small messengers inside. About 800 human GPCRs are the targets of about a third of approved drugs.",
    "prereqs": [
      "l1-membrane-proteins",
      "l1-binding"
    ],
    "minutes": 22
  },
  {
    "id": "l4-kinase-cascades",
    "level": 4,
    "unit": "signals",
    "title": "Kinase cascades and ultrasensitivity",
    "summary": "A protein flipped by a kinase and flipped back by a phosphatase can switch far more sharply than simple binding when both enzymes are saturated; three such cycles in a row give the MAP kinase cascade a Hill coefficient of about 5.",
    "prereqs": [
      "l4-signalling",
      "l1-cooperativity"
    ],
    "minutes": 22
  },
  {
    "id": "l4-adaptation",
    "level": 4,
    "unit": "signals",
    "title": "Adaptation: responding to change, not level",
    "summary": "A sensor that resets itself under a steady stimulus can stay sensitive across a vast range. Integral feedback makes the reset exact, as in bacterial chemotaxis, and responding to fold change gives Weber's law.",
    "prereqs": [
      "l4-kinase-cascades",
      "l4-motifs"
    ],
    "minutes": 22
  },
  {
    "id": "l4-information-limits",
    "level": 4,
    "unit": "signals",
    "title": "How precisely can a cell sense?",
    "summary": "A cell measures concentration by counting molecules that happen to arrive, so precision is at best about 1/√(DacT). Bacteria come close to that limit, and fly embryos read position to about 1% using a few bits per gene.",
    "prereqs": [
      "l4-noise",
      "l0-diffusion"
    ],
    "minutes": 22
  },
  {
    "id": "l4-rna-regulation",
    "level": 4,
    "unit": "fate",
    "title": "Control after transcription: splicing and small RNAs",
    "summary": "A gene's output is edited after it is copied: about 95% of multi-exon human genes are spliced in more than one way, message lifetimes set both level and speed, and 22-nucleotide RNAs tune or destroy specific messages.",
    "prereqs": [
      "l4-gene-regulation",
      "l1-rna-worlds"
    ],
    "minutes": 22
  },
  {
    "id": "l4-protein-degradation",
    "level": 4,
    "unit": "fate",
    "title": "Destroying proteins on purpose",
    "summary": "Ubiquitin tags, more than 600 E3 ligases that choose the targets, and a 2 MDa shredder: the cell sets protein lifetimes from minutes to years, and drugs can now hijack the system.",
    "prereqs": [
      "l4-dynamics",
      "l1-enzymes"
    ],
    "minutes": 20
  },
  {
    "id": "l4-epigenetics",
    "level": 4,
    "unit": "fate",
    "title": "Chromatin and epigenetic memory",
    "summary": "DNA is wound on 30 million nucleosomes per human cell; marks on histones and on DNA, copied by enzymes that read what they write, let a cell remember which genes to keep off through many divisions.",
    "prereqs": [
      "l4-bistability",
      "l1-nucleotides"
    ],
    "minutes": 20
  },
  {
    "id": "l4-genome-3d",
    "level": 4,
    "unit": "fate",
    "title": "The genome in 3D: loops, domains and metadomains",
    "summary": "Two metres of DNA folds into loops pulled out by cohesin and stopped at CTCF, into domains and compartments, and, as recent work on T cells shows, into contacts that span tens of megabases and even join chromosomes.",
    "prereqs": [
      "l4-epigenetics"
    ],
    "minutes": 25
  },
  {
    "id": "l4-cell-cycle",
    "level": 4,
    "unit": "fate",
    "title": "The cell cycle: a decision clock",
    "summary": "Cyclins rise and are destroyed, driving CDK kinases through G1, S, G2 and M; positive feedback turns the key transitions into one-way switches, and the restriction point (Rb-E2F) is where a cell commits to divide.",
    "prereqs": [
      "l4-bistability",
      "l4-oscillators"
    ],
    "minutes": 20
  },
  {
    "id": "l4-apoptosis",
    "level": 4,
    "unit": "fate",
    "title": "Deciding to die",
    "summary": "Tens of billions of your cells kill themselves every day by apoptosis; the BCL-2 family sets a threshold, mitochondria release the trigger in minutes, and a caspase cascade makes the outcome all-or-none. Venetoclax pushes cancer cells over that threshold.",
    "prereqs": [
      "l4-bistability",
      "l4-signalling"
    ],
    "minutes": 20
  },
  {
    "id": "l4-cell-fate",
    "level": 4,
    "unit": "fate",
    "title": "Cell fate: the epigenetic landscape",
    "summary": "Hundreds of cell types share one genome; each is a stable attractor of the gene network, a valley in Waddington's landscape. A few transcription factors can push a cell over the ridges: four make skin cells pluripotent, rarely, and a pulse of them may make old cells act younger.",
    "prereqs": [
      "l4-epigenetics",
      "l4-bistability"
    ],
    "minutes": 20
  },
  {
    "id": "l5-polymer-mechanics",
    "level": 5,
    "unit": "filaments",
    "title": "Floppy and stiff: persistence length",
    "summary": "Thermal kicks bend every filament; the persistence length κ/kT says over what distance. DNA (50 nm) is a coil, actin (10-18 µm) a gentle curve, a microtubule (millimetres) a rod, and a coiled chain pulls back like a spring made of entropy.",
    "prereqs": [
      "l0-thermal-motion",
      "l1-polymers"
    ],
    "minutes": 22
  },
  {
    "id": "l5-cytoskeleton",
    "level": 5,
    "unit": "filaments",
    "title": "The cytoskeleton",
    "summary": "Three filament systems built from small subunits: actin (7 nm), microtubules (25 nm hollow tubes of 13 protofilaments) and intermediate filaments (10 nm ropes). Two are polar tracks for motors; actin alone can reach 100 µM, enough for half a metre of filament in one cell.",
    "prereqs": [
      "l5-polymer-mechanics",
      "l1-protein-structure"
    ],
    "minutes": 18
  },
  {
    "id": "l5-treadmilling",
    "level": 5,
    "unit": "filaments",
    "title": "Growing and shrinking: polymerisation dynamics",
    "summary": "A filament end grows when the free subunit concentration exceeds koff/kon. Because actin and tubulin spend ATP and GTP after joining, the two ends differ: actin can treadmill, and microtubules switch abruptly between growing at about 1-4 µm/min and collapsing at about 30 µm/min.",
    "prereqs": [
      "l5-cytoskeleton",
      "l3-atp-currency"
    ],
    "minutes": 22
  },
  {
    "id": "l5-polymerization-force",
    "level": 5,
    "unit": "filaments",
    "title": "Pushing by growing: the Brownian ratchet",
    "summary": "A filament growing against a load can add a subunit only when thermal motion opens a gap; the load makes that exponentially rare, so growth stalls at F = (kT/δ) ln(c/cc), a few piconewtons per filament. This is how actin pushes the front of a cell and propels Listeria.",
    "prereqs": [
      "l5-treadmilling",
      "l0-boltzmann"
    ],
    "minutes": 20
  },
  {
    "id": "l5-motor-principles",
    "level": 5,
    "unit": "motors",
    "title": "How a molecular motor works",
    "summary": "A motor is an ATPase whose shape changes are tied to a track: one ATP (about 80 pN·nm) per step caps the force at ΔG/step. Processive motors keep one foot down (duty ratio above ½); non-processive ones work in teams. At low Reynolds number nothing coasts, so every nanometre is paid for as it happens.",
    "prereqs": [
      "l3-atp-currency",
      "l0-energy-scales",
      "l0-low-reynolds"
    ],
    "minutes": 22
  },
  {
    "id": "l5-kinesin",
    "level": 5,
    "unit": "motors",
    "title": "Kinesin: walking on microtubules",
    "summary": "Kinesin-1 walks hand over hand toward the plus end of a microtubule: 8 nm per ATP, about 100 steps a second (0.8 µm/s), about 100 steps per run, stalling near 6 pN. It is how a nerve cell supplies an axon a metre long.",
    "prereqs": [
      "l5-motor-principles",
      "l5-cytoskeleton"
    ],
    "minutes": 22
  },
  {
    "id": "l5-myosin",
    "level": 5,
    "unit": "motors",
    "title": "Myosin: pulling on actin",
    "summary": "Myosins swing a lever arm against actin. Muscle myosin II binds, strokes about 10 nm with a few pN and lets go almost at once (duty ratio a few percent), so it works in teams; myosin V has a lever three times longer, walks hand over hand in 36 nm steps and carries cargo alone.",
    "prereqs": [
      "l5-motor-principles",
      "l5-cytoskeleton"
    ],
    "minutes": 22
  },
  {
    "id": "l5-muscle",
    "level": 5,
    "unit": "motors",
    "title": "Muscle: motors in their billions",
    "summary": "A muscle is myosin teams in sarcomeres about 2 µm long, stacked in series for speed and in parallel for force. Calcium unlocks the actin; filaments slide without changing length; Hill’s hyperbola trades force for speed, with peak power near a third of both maxima. Heart drugs now tune the number of working heads.",
    "prereqs": [
      "l5-myosin"
    ],
    "minutes": 25
  },
  {
    "id": "l5-dynein-cilia",
    "level": 5,
    "unit": "motors",
    "title": "Dynein, cilia and flagella of our cells",
    "summary": "Dynein is the big motor that walks to the minus end of microtubules. Bolted in rows inside a cilium, thousands of them slide microtubule doublets past each other, and links between the doublets turn that sliding into a beat of 10-50 Hz.",
    "prereqs": [
      "l5-kinesin"
    ],
    "minutes": 22
  },
  {
    "id": "l5-flagellar-motor",
    "level": 5,
    "unit": "swimming",
    "title": "The bacterial flagellar motor",
    "summary": "A wheel 45 nm across, turned by protons crossing the membrane: about 1260 pN·nm of torque, a few hundred revolutions per second, 26 steps per turn, and a gearbox that reverses when CheY-P binds.",
    "prereqs": [
      "l5-motor-principles",
      "l3-chemiosmosis"
    ],
    "minutes": 25
  },
  {
    "id": "l5-chemotaxis",
    "level": 5,
    "unit": "swimming",
    "title": "Chemotaxis: a bacterium that steers",
    "summary": "E. coli cannot steer, so it runs for about a second, tumbles, and runs again, lengthening runs that happen to go uphill. A random walk with a bias, read out in time rather than across a 2 µm body, carries it toward food.",
    "prereqs": [
      "l5-flagellar-motor",
      "l4-adaptation"
    ],
    "minutes": 25
  },
  {
    "id": "l5-membrane-mechanics",
    "level": 5,
    "unit": "cells-move",
    "title": "Bending membranes: vesicles and endocytosis",
    "summary": "A lipid bilayer resists bending with a stiffness of about 20 kT, and closing any sphere costs 8πκ, about 500 kT, whatever its size. Clathrin, curved proteins and dynamin pay that bill to pinch off a vesicle every few seconds.",
    "prereqs": [
      "l1-bilayer",
      "l5-polymer-mechanics"
    ],
    "minutes": 22
  },
  {
    "id": "l5-intracellular-transport",
    "level": 5,
    "unit": "cells-move",
    "title": "Shipping inside the cell",
    "summary": "Proteins made in the ER reach the surface in about an hour, riding vesicles that SNARE proteins fuse at the right address; nuclear pores pass about 1000 cargoes a second each; and in a metre-long axon only motors make delivery possible.",
    "prereqs": [
      "l5-kinesin",
      "l5-membrane-mechanics"
    ],
    "minutes": 22
  },
  {
    "id": "l5-cell-crawling",
    "level": 5,
    "unit": "cells-move",
    "title": "How a cell crawls",
    "summary": "A crawling cell pushes its front forward by growing actin, grips the surface, and pulls its body after it with myosin: protrude, adhere, contract. Fish skin cells do it at 10-20 µm per minute, white blood cells at about 10, fibroblasts at well under 1.",
    "prereqs": [
      "l5-polymerization-force",
      "l5-myosin"
    ],
    "minutes": 22
  },
  {
    "id": "l5-mitosis-mechanics",
    "level": 5,
    "unit": "cells-move",
    "title": "Pulling chromosomes apart: the spindle",
    "summary": "A spindle of microtubules captures every chromosome, checks that each pair is pulled from opposite poles by sensing tension, and then drags the copies apart at about 1 µm per minute, with thousands of times more force than the drag requires.",
    "prereqs": [
      "l5-dynein-cilia",
      "l4-cell-cycle"
    ],
    "minutes": 24
  },
  {
    "id": "l5-mechanotransduction",
    "level": 5,
    "unit": "cells-move",
    "title": "Cells that feel force",
    "summary": "Cells turn force into chemistry: Piezo channels open when the membrane is stretched by a few mN/m, talin unfolds at about 5 pN to expose binding sites, and stem cells choose nerve, muscle or bone depending on whether their surface is as soft as brain or as stiff as bone.",
    "prereqs": [
      "l5-cell-crawling",
      "l4-signalling"
    ],
    "minutes": 24
  },
  {
    "id": "l6-quorum",
    "level": 6,
    "unit": "together",
    "title": "Bacteria that count: quorum sensing and biofilms",
    "summary": "Each bacterium leaks a small signal molecule; its concentration tracks how many cells are nearby. Past a threshold, positive feedback flips the whole population into group behaviour: light, toxins, biofilms, even electrical waves.",
    "prereqs": [
      "l4-signalling",
      "l4-bistability"
    ],
    "minutes": 24
  },
  {
    "id": "l6-multicellularity",
    "level": 6,
    "unit": "together",
    "title": "Why become multicellular?",
    "summary": "Multicellularity evolved at least 25 times. Staying together brings size and division of labour, but every group is open to cheaters; passing through a single cell each generation is the main defence.",
    "prereqs": [
      "l4-cell-fate",
      "l6-quorum"
    ],
    "minutes": 24
  },
  {
    "id": "l6-adhesion",
    "level": 6,
    "unit": "together",
    "title": "Sticking together: adhesion and junctions",
    "summary": "Cells hold on to each other with a handful of junction types, each a protein bridge tied to a different part of the skeleton. Because like sticks to like, mixed cells sort themselves out the way oil and water separate.",
    "prereqs": [
      "l5-mechanotransduction",
      "l1-membrane-proteins"
    ],
    "minutes": 22
  },
  {
    "id": "l6-cell-communication",
    "level": 6,
    "unit": "together",
    "title": "Cells talking to cells",
    "summary": "Cells signal by touch, through shared channels, by local secreted molecules and by hormones in the blood. A secreted signal reaches about √(D/k): it diffuses for one lifetime and is gone.",
    "prereqs": [
      "l4-signalling",
      "l6-adhesion"
    ],
    "minutes": 22
  },
  {
    "id": "l6-corals-symbiosis",
    "level": 6,
    "unit": "together",
    "title": "Corals and symbiosis",
    "summary": "A reef-building coral is a colony of clonal animals, each housing algae that hand over almost all the sugar they make. A few weeks of water just 1 °C hotter than usual breaks the partnership, and the coral bleaches.",
    "prereqs": [
      "l6-multicellularity",
      "l3-photosynthesis"
    ],
    "minutes": 22
  },
  {
    "id": "l6-morphogens",
    "level": 6,
    "unit": "patterns",
    "title": "Morphogen gradients: positional information",
    "summary": "A molecule made at one end of a tissue, spreading and decaying, forms an exponential gradient with length λ = √(D/k). Cells read their position from the local concentration, as in the fly embryo's Bicoid gradient.",
    "prereqs": [
      "l0-fick",
      "l4-input-functions"
    ],
    "minutes": 26
  },
  {
    "id": "l6-turing",
    "level": 6,
    "unit": "patterns",
    "title": "Turing patterns: spots and stripes from nothing",
    "summary": "Two interacting substances, a self-enhancing activator and a faster-spreading inhibitor, turn a uniform tissue into evenly spaced spots or stripes. The spacing is set by the chemistry, not by the size of the tissue.",
    "prereqs": [
      "l6-morphogens",
      "l4-bistability"
    ],
    "minutes": 28
  },
  {
    "id": "l6-development",
    "level": 6,
    "unit": "patterns",
    "title": "From egg to body plan",
    "summary": "One cell becomes a patterned body: cleavage, gastrulation into three germ layers, axes, and in the fly a four-tier cascade of transcription factors that turns smooth gradients into fourteen sharp segments.",
    "prereqs": [
      "l6-morphogens",
      "l4-cell-fate"
    ],
    "minutes": 25
  },
  {
    "id": "l6-hox",
    "level": 6,
    "unit": "patterns",
    "title": "Hox genes and evolution of body plans",
    "summary": "A row of homeobox genes, laid out on the chromosome in the same order as the body parts they label, tells each segment what to become. The same kit works in flies and humans; bodies evolve mostly by changing where and when it is switched on.",
    "prereqs": [
      "l6-development"
    ],
    "minutes": 22
  },
  {
    "id": "l6-stem-cells",
    "level": 6,
    "unit": "patterns",
    "title": "Stem cells and tissue upkeep",
    "summary": "An adult replaces about 330 billion cells a day, from a gut lining renewed every few days to neurons kept for life. Stem cells balance copying themselves against making specialised cells, held in place by niches, and in the gut they compete by neutral drift.",
    "prereqs": [
      "l6-development"
    ],
    "minutes": 22
  },
  {
    "id": "l6-organoids",
    "level": 6,
    "unit": "patterns",
    "title": "Organoids: tissues that build themselves",
    "summary": "Given a gel and a few signals, a single gut stem cell builds a crypt-and-villus structure with every cell type of the gut lining. Human stem cells make brain-like tissue and embryo-like bodies; patients' organoids now help test drugs, within clear limits.",
    "prereqs": [
      "l6-stem-cells"
    ],
    "minutes": 22
  },
  {
    "id": "l6-bioelectric",
    "level": 6,
    "unit": "bioelectric",
    "title": "Bioelectric signals beyond nerves",
    "summary": "Every cell has a resting voltage, and in non-neural cells it tracks state: dividing cells sit depolarised, specialised ones hyperpolarised. Gap junctions couple these voltages across tissues, and changing them with ion channels changes anatomy: extra eyes in frogs, malformed faces, longer fins.",
    "prereqs": [
      "l0-electrochemical",
      "l6-cell-communication"
    ],
    "minutes": 26,
    "confidence": "mainstream"
  },
  {
    "id": "l6-regeneration",
    "level": 6,
    "unit": "bioelectric",
    "title": "Regeneration: planaria and axolotls",
    "summary": "A flatworm cut into pieces regrows a whole worm from each, using stem cells that can make every cell type; one such cell can rebuild a dying worm. A brief block of the junctions that couple cells electrically can make worms that regrow two heads, cut after cut. Axolotls regrow limbs from tissue-restricted cells; mammals mostly scar.",
    "prereqs": [
      "l6-bioelectric",
      "l6-stem-cells"
    ],
    "minutes": 25
  },
  {
    "id": "l6-collective-intelligence",
    "level": 6,
    "unit": "bioelectric",
    "title": "Cells with goals: Levin's collective intelligence",
    "summary": "Tadpoles whose faces are scrambled rebuild roughly normal faces by unusual routes, and a tail eye can feed a brain that never expected one. Michael Levin reads this as goal-seeking at the tissue level; the experiments are solid, the vocabulary is contested.",
    "prereqs": [
      "l6-regeneration"
    ],
    "minutes": 25,
    "confidence": "contested"
  },
  {
    "id": "l6-xenobots",
    "level": 6,
    "unit": "bioelectric",
    "title": "Xenobots and anthrobots",
    "summary": "Frog skin cells, taken out of the embryo and left alone, build swimming ciliated bodies about half a millimetre across that heal their own cuts and push loose cells into piles. Human airway cells do something similar. No genes were changed.",
    "prereqs": [
      "l6-collective-intelligence"
    ],
    "minutes": 24,
    "confidence": "mainstream"
  },
  {
    "id": "l6-immune",
    "level": 6,
    "unit": "breakdown",
    "title": "The immune system: a distributed decision",
    "summary": "No cell knows what the infection is. Each lymphocyte carries one randomly built receptor, and the few that happen to fit are amplified fifty-thousand-fold in a week: a search run by selection, inside the body, in days.",
    "prereqs": [
      "l6-cell-communication",
      "l1-binding"
    ],
    "minutes": 25
  },
  {
    "id": "l6-treg-identity",
    "level": 6,
    "unit": "breakdown",
    "title": "Making a cell type versus keeping it: Foxp3 and regulatory T cells",
    "summary": "Foxp3 defines the immune system's brake cells, and losing the gene is fatal. Destroying the protein on command in adult mice changed almost nothing at rest, broke newly made cells completely, and shrank tumours: establishing an identity and maintaining it are different jobs.",
    "prereqs": [
      "l6-immune",
      "l4-cell-fate",
      "l4-protein-degradation"
    ],
    "minutes": 25
  },
  {
    "id": "l6-cancer",
    "level": 6,
    "unit": "breakdown",
    "title": "Cancer: cells defecting from the collective",
    "summary": "Cancer is evolution running inside a body on a timescale of decades: a typical tumour carries 2 to 8 driver mutations among 33 to 66 altered genes, and incidence rising with about the sixth power of age is the fingerprint of needing several hits in one lineage.",
    "prereqs": [
      "l6-stem-cells",
      "l4-apoptosis",
      "l6-bioelectric"
    ],
    "minutes": 25,
    "confidence": "mainstream"
  },
  {
    "id": "l6-aging",
    "level": 6,
    "unit": "breakdown",
    "title": "Ageing: losing coordination over time",
    "summary": "The chance of dying doubles about every eight years of adult life, so whatever ageing is, it compounds. Twelve hallmarks, a methylation clock accurate to 3.6 years, and senescent cells that cause frailty when transplanted are the best handles on it; which of them are causes is still open.",
    "prereqs": [
      "l6-cancer",
      "l4-epigenetics"
    ],
    "minutes": 25,
    "confidence": "contested"
  },
  {
    "id": "l7-action-potential",
    "level": 7,
    "unit": "neuron",
    "title": "The action potential",
    "summary": "A nerve impulse is a voltage spike of about 100 mV lasting about a millisecond: sodium channels open, sodium rushes in, potassium follows out, and only a few thousand ions per square micron need to cross.",
    "prereqs": [
      "l0-nernst",
      "l0-membrane-capacitor",
      "l1-membrane-proteins"
    ],
    "minutes": 22
  },
  {
    "id": "l7-hodgkin-huxley",
    "level": 7,
    "unit": "neuron",
    "title": "Hodgkin and Huxley: the spike as a circuit",
    "summary": "A capacitor in parallel with three voltage-dependent resistors and batteries, plus three gating variables that relax toward voltage-dependent targets, reproduces the action potential and predicted its speed to within 12%.",
    "prereqs": [
      "l7-action-potential"
    ],
    "minutes": 25
  },
  {
    "id": "l7-cable",
    "level": 7,
    "unit": "neuron",
    "title": "Propagation and myelin",
    "summary": "An axon is a leaky cable: passive voltage fades over a length constant of a fraction of a millimetre, so the spike must be rebuilt as it goes. Speed grows as the square root of diameter in bare axons and in proportion to diameter in myelinated ones, from 0.5 to 120 m/s.",
    "prereqs": [
      "l7-action-potential",
      "l0-diffusion"
    ],
    "minutes": 22
  },
  {
    "id": "l7-synapse",
    "level": 7,
    "unit": "synapses",
    "title": "The chemical synapse",
    "summary": "A spike arriving at a nerve terminal lets calcium in, and calcium makes vesicles of a few thousand transmitter molecules fuse with the membrane. Release comes in whole packets, each with a probability well below one, which makes synapses statistical machines.",
    "prereqs": [
      "l7-action-potential",
      "l5-membrane-mechanics"
    ],
    "minutes": 22
  },
  {
    "id": "l7-receptors-transmitters",
    "level": 7,
    "unit": "synapses",
    "title": "Transmitters and receptors",
    "summary": "Whether a synapse excites or inhibits is set by the receptor's channel and its reversal potential, not by the transmitter. Glutamate and GABA do the fast work through ion channels; dopamine, serotonin and others reset the state of whole circuits through slower G-protein receptors.",
    "prereqs": [
      "l7-synapse",
      "l4-signalling"
    ],
    "minutes": 22
  },
  {
    "id": "l7-plasticity",
    "level": 7,
    "unit": "synapses",
    "title": "Learning in synapses: plasticity",
    "summary": "Synapses strengthen when the sending cell helps make the receiving cell fire. The NMDA receptor detects that coincidence, calcium sets off kinases such as CaMKII, and the timing rule is sharp: within about 20 ms, before strengthens and after weakens.",
    "prereqs": [
      "l7-receptors-transmitters",
      "l4-kinase-cascades"
    ],
    "minutes": 24
  },
  {
    "id": "l7-neuron-computation",
    "level": 7,
    "unit": "synapses",
    "title": "What a single neuron computes",
    "summary": "A neuron adds up thousands of small synaptic inputs over a few tens of milliseconds and fires when they cross threshold, but its dendrites add nonlinear spikes of their own: a detailed cortical neuron needs a five-to-eight-layer deep network to imitate. Every spike and synapse costs energy, which shapes how brains code.",
    "prereqs": [
      "l7-cable",
      "l7-synapse"
    ],
    "minutes": 25
  },
  {
    "id": "l7-nerve-nets",
    "level": 7,
    "unit": "history",
    "title": "The first nervous systems",
    "summary": "Sponges and placozoans coordinate without neurons. Cnidarians such as Hydra and jellyfish have a diffuse nerve net that fires in a few body-wide patterns. Comb jellies have a nerve net so strange that neurons may have evolved twice.",
    "prereqs": [
      "l7-synapse",
      "l6-multicellularity"
    ],
    "minutes": 22
  },
  {
    "id": "l7-steering",
    "level": 7,
    "unit": "history",
    "title": "Breakthrough 1: steering",
    "summary": "The first bilaterians had a front and a back, so they could turn toward good things and away from bad ones. The worm C. elegans, with 302 neurons, shows how: sensory neurons that label things good or bad, and a small brain that turns those labels into turns.",
    "prereqs": [
      "l7-nerve-nets",
      "l5-chemotaxis"
    ],
    "minutes": 25
  },
  {
    "id": "l7-dopamine-valence",
    "level": 7,
    "unit": "history",
    "title": "Valence, affect and dopamine",
    "summary": "A hungry worm treats the same food differently from a well-fed one. Neuromodulators such as dopamine and serotonin broadcast states (food nearby, hungry, stressed) that persist for minutes and tune every circuit. In mammals dopamine drives wanting, not liking.",
    "prereqs": [
      "l7-steering",
      "l7-receptors-transmitters"
    ],
    "minutes": 24
  },
  {
    "id": "l7-reinforcement",
    "level": 7,
    "unit": "history",
    "title": "Breakthrough 2: reinforcing",
    "summary": "Early vertebrates learned by trial and error. Dopamine neurons fire not for reward but for reward that is better than predicted, exactly the temporal-difference error δ = r + γV(s′) − V(s) that reinforcement-learning algorithms use, and the basal ganglia turn it into choices.",
    "prereqs": [
      "l7-dopamine-valence",
      "l7-plasticity"
    ],
    "minutes": 30
  },
  {
    "id": "l7-simulating",
    "level": 7,
    "unit": "history",
    "title": "Breakthrough 3: simulating",
    "summary": "A rat pausing at a junction replays possible paths in its hippocampus before choosing. Place cells and grid cells give mammals a map, replay runs it forward and backward at high speed, and Bennett argues the neocortex made this learning by imagining possible.",
    "prereqs": [
      "l7-reinforcement",
      "l7-neuron-computation"
    ],
    "minutes": 30
  },
  {
    "id": "l7-mentalizing",
    "level": 7,
    "unit": "history",
    "title": "Breakthrough 4: mentalizing",
    "summary": "Primates model minds, their own and other people's. Children pass false-belief tests by about four, apes show hints of it, and humans copy actions faithfully. Bennett ties this to the primate granular prefrontal cortex; Dunbar ties brain size to group size, a link that is debated.",
    "prereqs": [
      "l7-simulating"
    ],
    "minutes": 28,
    "confidence": "mainstream"
  },
  {
    "id": "l7-speaking",
    "level": 7,
    "unit": "history",
    "title": "Breakthrough 5: speaking",
    "summary": "Language lets one brain change the simulation running in another, at about 39 bits per second in every language measured. Humans have unusual control of the voice, the FOXP2 story is more modest than its headlines, and faithful transmission lets culture accumulate. Bennett argues language models learned the words without the simulation beneath.",
    "prereqs": [
      "l7-mentalizing"
    ],
    "minutes": 28,
    "confidence": "mainstream"
  },
  {
    "id": "l7-recording",
    "level": 7,
    "unit": "brains",
    "title": "Recording the brain",
    "summary": "Electrodes hear the spikes of neurons near them; silicon probes now carry about a thousand sites and record hundreds to thousands of neurons at once. Calcium imaging watches whole populations, even a whole fish brain, but slowly; fMRI sees the living human brain, but through blood flow. Optogenetics turns neurons on and off with light to test cause.",
    "prereqs": [
      "l7-action-potential",
      "l2-fluorescence"
    ],
    "minutes": 25
  },
  {
    "id": "l7-connectomics",
    "level": 7,
    "unit": "brains",
    "title": "Connectomes: wiring diagrams",
    "summary": "A connectome is a matrix of who synapses onto whom. A simple model wired like a whole fly brain correctly predicted which neurons respond to taste, but wiring leaves out synapse signs, electrical contacts, neuromodulators and learned strengths. As of 2026 the largest maps are whole insect nervous systems and cubic millimetres of mammal cortex.",
    "prereqs": [
      "l7-neuron-computation",
      "l2-volume-em"
    ],
    "minutes": 25
  },
  {
    "id": "l7-neural-codes",
    "level": 7,
    "unit": "brains",
    "title": "Neural codes and population dynamics",
    "summary": "Neurons signal with how often they fire, sometimes with exactly when, and above all as populations: a weighted sum of broadly tuned motor cortex cells points in the direction of the arm. Population activity is often confined to a few dimensions, and decoders built on it now let paralysed people speak through a computer at 30-80 words a minute.",
    "prereqs": [
      "l7-recording"
    ],
    "minutes": 28,
    "confidence": "mainstream"
  },
  {
    "id": "l7-brains-and-ai",
    "level": 7,
    "unit": "brains",
    "title": "Brains and artificial neural networks",
    "summary": "Deep networks borrowed the neuron as a weighted sum and threshold, layered hierarchies from the visual cortex, and learning by error. Networks trained to recognise objects predict monkey visual neurons better than models designed by hand. But brains learn with local rules, run on about 20 W and need far less data, and whether they do anything like backpropagation is open.",
    "prereqs": [
      "l7-neural-codes",
      "l7-reinforcement"
    ],
    "minutes": 30,
    "confidence": "mainstream"
  },
  {
    "id": "l8-pcr-cloning",
    "level": 8,
    "unit": "reading",
    "title": "PCR and cloning",
    "summary": "Two short primers and a heat-proof polymerase double a chosen stretch of DNA every cycle, so 30 cycles turn one molecule into a billion; restriction enzymes and plasmids put a chosen gene into a bacterium that will make its protein.",
    "prereqs": [
      "l1-dna-replication",
      "l1-enzymes"
    ],
    "minutes": 20
  },
  {
    "id": "l8-sequencing",
    "level": 8,
    "unit": "reading",
    "title": "Sequencing DNA",
    "summary": "Three generations of machines read DNA: chain termination gives 600 accurate bases, sequencing by synthesis gives billions of short reads for a few hundred dollars a genome, and nanopores and circular consensus give reads tens of kilobases long.",
    "prereqs": [
      "l8-pcr-cloning"
    ],
    "minutes": 22
  },
  {
    "id": "l8-genomes",
    "level": 8,
    "unit": "reading",
    "title": "Reading a genome",
    "summary": "Three billion letters, about 20,000 protein-coding genes and only a per cent or two of coding sequence; any two people differ at four to five million sites, and the rare variants that break a gene outright are the most useful evidence in drug discovery.",
    "prereqs": [
      "l8-sequencing"
    ],
    "minutes": 22
  },
  {
    "id": "l8-single-cell",
    "level": 8,
    "unit": "reading",
    "title": "Single-cell RNA sequencing",
    "summary": "Barcode every cell in its own droplet and the sequencer reports each cell separately: thousands of genes per cell, mostly zeros, which is sampling noise rather than biology, and tens of millions of cells now sit in public atlases.",
    "prereqs": [
      "l8-sequencing",
      "l4-cell-fate"
    ],
    "minutes": 22
  },
  {
    "id": "l8-spatial",
    "level": 8,
    "unit": "reading",
    "title": "Spatial omics",
    "summary": "Two ways to keep the map: image thousands of genes in place by reading a binary barcode over rounds of hybridisation, or capture RNA onto a grid of barcoded spots and sequence it, trading gene coverage against resolution.",
    "prereqs": [
      "l8-single-cell",
      "l2-fluorescence"
    ],
    "minutes": 20
  },
  {
    "id": "l8-crispr",
    "level": 8,
    "unit": "writing",
    "title": "CRISPR: a programmable cutter",
    "summary": "Bacteria keep a file of virus sequences and use RNA copies of it to aim a nuclease; swap the RNA and the nuclease cuts whatever 20-letter address you choose, after which the cell's own repair of the break does the editing.",
    "prereqs": [
      "l1-binding",
      "l8-pcr-cloning"
    ],
    "minutes": 25
  },
  {
    "id": "l8-base-prime-editing",
    "level": 8,
    "unit": "writing",
    "title": "Base and prime editing",
    "summary": "Fuse a deaminase to a disabled Cas9 and it changes one letter chemically, no break required: C to T or A to G, which covers the four transitions. Fuse a reverse transcriptase instead and a guide that carries the new sequence writes any change in.",
    "prereqs": [
      "l8-crispr"
    ],
    "minutes": 25
  },
  {
    "id": "l8-gene-delivery",
    "level": 8,
    "unit": "writing",
    "title": "Delivery: getting the cargo in",
    "summary": "Editing is solved on the bench; delivery is not. AAV carries 4.7 kb and goes to the liver, lipid nanoparticles leak a percent or two of their cargo out of the endosome, and a sugar handle gets a single RNA into a hepatocyte.",
    "prereqs": [
      "l8-crispr",
      "l1-bilayer"
    ],
    "minutes": 20
  },
  {
    "id": "l8-perturb-seq",
    "level": 8,
    "unit": "writing",
    "title": "Perturb-seq and CRISPR screens",
    "summary": "Knock down every gene in a pool of cells and read each cell's whole transcriptome: 2.5 million cells, 9,866 genes, and a phenotype rich enough to group genes by what they do.",
    "prereqs": [
      "l8-single-cell",
      "l8-crispr"
    ],
    "minutes": 20
  },
  {
    "id": "l8-synthetic-biology",
    "level": 8,
    "unit": "writing",
    "title": "Synthetic biology: engineering circuits",
    "summary": "Two papers in 2000 built a memory switch and a clock out of ordinary repressors; since then yeast has been rewired to make an antimalarial at 25 g/L and a bacterium reduced to 473 genes, 149 of which nobody understands.",
    "prereqs": [
      "l4-motifs",
      "l8-crispr"
    ],
    "minutes": 20
  },
  {
    "id": "l8-small-molecules",
    "level": 8,
    "unit": "drugs",
    "title": "Small-molecule drugs",
    "summary": "A 500-dalton molecule that dissolves in water, crosses a bilayer and still fits one pocket: the rule of five, potency and occupancy, imatinib as the model, and what \"undruggable\" really means.",
    "prereqs": [
      "l1-enzyme-regulation",
      "l1-binding"
    ],
    "minutes": 20
  },
  {
    "id": "l8-antibodies-biologics",
    "level": 8,
    "unit": "drugs",
    "title": "Antibodies and biologics",
    "summary": "A 150 kDa Y-shaped protein with picomolar grip and a three-week half-life, made in hamster cells at a few grams per litre: why antibody drugs are injected, why they last so long, and what the Fc stem is really for.",
    "prereqs": [
      "l6-immune",
      "l1-binding"
    ],
    "minutes": 20
  },
  {
    "id": "l8-mrna",
    "level": 8,
    "unit": "drugs",
    "title": "mRNA medicines",
    "summary": "Inject the message, not the protein: a chemically modified mRNA that the innate immune system ignores, wrapped in a lipid nanoparticle, makes protein for a few days and leaves no trace in the genome.",
    "prereqs": [
      "l1-translation",
      "l8-gene-delivery",
      "l6-immune"
    ],
    "minutes": 22
  },
  {
    "id": "l8-cell-therapy",
    "level": 8,
    "unit": "drugs",
    "title": "Cell therapy: CAR-T and beyond",
    "summary": "Take a patient's T cells, give them a synthetic receptor with a lentivirus, grow them and put them back: a drug that divides inside the patient, with 81% remissions, 77% cytokine release syndrome and a half-million-dollar price.",
    "prereqs": [
      "l8-gene-delivery",
      "l6-immune"
    ],
    "minutes": 22
  },
  {
    "id": "l8-alphafold",
    "level": 8,
    "unit": "ai",
    "title": "AlphaFold: structure from sequence",
    "summary": "Evolution has already run the experiment: a family of related sequences records which residue pairs must stay in contact, and a network trained to read that record plus the structures we have measured now predicts most single proteins to about the width of an atom.",
    "prereqs": [
      "l1-protein-folding",
      "l2-crystallography"
    ],
    "minutes": 28
  },
  {
    "id": "l8-protein-design",
    "level": 8,
    "unit": "ai",
    "title": "Designing new proteins",
    "summary": "Run structure prediction backwards: draw a shape, find a sequence that folds into it, and check the sequence by predicting its structure. The step that changed was generating the shape, and the honest measure of the field is designs ordered per design that works.",
    "prereqs": [
      "l8-alphafold"
    ],
    "minutes": 28
  },
  {
    "id": "l8-protein-language-models",
    "level": 8,
    "unit": "ai",
    "title": "Protein language models",
    "summary": "Hide letters of a protein sequence and train a network to guess them. Do that over a hundred million sequences and contacts, folds and the fitness cost of a mutation fall out of a model that was never shown a structure or an experiment.",
    "prereqs": [
      "l8-alphafold",
      "l8-genomes"
    ],
    "minutes": 26
  },
  {
    "id": "l8-dna-models",
    "level": 8,
    "unit": "ai",
    "title": "Genome language models: Evo 2 and AlphaGenome",
    "summary": "Two ways to read DNA with a model: Evo 2 learns to predict the next nucleotide across 9 trillion of them, AlphaGenome is trained on measured molecular activity across 1 Mb windows. What each one measured, and where a simpler method still wins.",
    "prereqs": [
      "l8-protein-language-models"
    ],
    "minutes": 24,
    "confidence": "mainstream"
  },
  {
    "id": "l8-virtual-cell",
    "level": 8,
    "unit": "ai",
    "title": "Virtual cells: Arc's State and Stack",
    "summary": "Predict what a cell does when you perturb it, without doing the experiment. Arc trained State on 167 million observational and 100 million perturbed cells, and the honest finding across independent benchmarks is that predicting the average response is still very hard to beat.",
    "prereqs": [
      "l8-perturb-seq",
      "l8-dna-models"
    ],
    "minutes": 26,
    "confidence": "contested"
  },
  {
    "id": "l8-ai-scientists",
    "level": 8,
    "unit": "ai",
    "title": "AI science models: what the new OpenAI and Google systems do",
    "summary": "GPT-Rosalind, the AI co-scientist, C2S-Scale and CellGemma: what each one takes in, what it puts out, what was measured against what baseline, and which of the headline numbers has ever been checked by anybody outside the company that published it.",
    "prereqs": [
      "l8-virtual-cell"
    ],
    "minutes": 26,
    "confidence": "contested"
  },
  {
    "id": "l9-disease-mechanism",
    "level": 9,
    "unit": "mechanism",
    "title": "What a disease mechanism is",
    "summary": "A disease is a causal chain from a gene or an exposure down to a symptom, and a drug acts on exactly one link of it; naming that link is the whole of drug design.",
    "prereqs": [
      "l4-signalling",
      "l8-genomes"
    ],
    "minutes": 20
  },
  {
    "id": "l9-target-validation",
    "level": 9,
    "unit": "mechanism",
    "title": "Choosing a target: human genetics",
    "summary": "A person born with a broken copy of a gene is a completed human experiment; mechanisms with that evidence reach approval about 2.6 times as often as those without.",
    "prereqs": [
      "l9-disease-mechanism"
    ],
    "minutes": 22
  },
  {
    "id": "l9-pharmacology",
    "level": 9,
    "unit": "pharmacology",
    "title": "Dose, exposure and occupancy",
    "summary": "A dose in milligrams becomes a free concentration in nanomolar becomes a fraction of target occupied; potency only matters through that chain, and the therapeutic window is where the chain has to land.",
    "prereqs": [
      "l8-small-molecules",
      "l1-binding"
    ],
    "minutes": 22
  },
  {
    "id": "l9-pk",
    "level": 9,
    "unit": "pharmacology",
    "title": "Pharmacokinetics: where the drug goes and how long it stays",
    "summary": "Absorption, distribution, metabolism and excretion set one curve; its half-life sets the dosing interval, and four to five half-lives of dosing set the steady level.",
    "prereqs": [
      "l9-pharmacology",
      "l0-exponentials"
    ],
    "minutes": 22
  },
  {
    "id": "l9-transport",
    "level": 9,
    "unit": "pharmacology",
    "title": "Transport: getting to the right tissue",
    "summary": "Barriers multiply: gut wall, liver, capillary endothelium, cell membrane, endosome. Each is a fraction, and the product is why most good molecules never become drugs.",
    "prereqs": [
      "l9-pk",
      "l8-gene-delivery"
    ],
    "minutes": 22
  },
  {
    "id": "l9-identify",
    "level": 9,
    "unit": "pharmacology",
    "title": "Identify: selectivity and off-target effects",
    "summary": "Selectivity is a ratio, it only bites through occupancy, and it is a statement about a concentration; change the exposure and a safe drug becomes a lethal one.",
    "prereqs": [
      "l9-pharmacology"
    ],
    "minutes": 22
  },
  {
    "id": "l9-modalities",
    "level": 9,
    "unit": "fix",
    "title": "Modalities compared",
    "summary": "Seven ways to build a medicine, compared on what they can target, where they reach, how long they last, how they are dosed, what they cost to make, and whether you can stop them.",
    "prereqs": [
      "l8-mrna",
      "l8-antibodies-biologics",
      "l8-small-molecules",
      "l8-cell-therapy",
      "l8-gene-delivery"
    ],
    "minutes": 22
  },
  {
    "id": "l9-degraders-sirna",
    "level": 9,
    "unit": "fix",
    "title": "Lowering a protein: siRNA, antisense and degraders",
    "summary": "Destroy the message or destroy the protein instead of blocking it: catalytic mechanisms, dosing measured in months, and the cases where removing beats inhibiting.",
    "prereqs": [
      "l4-protein-degradation",
      "l4-rna-regulation",
      "l9-modalities"
    ],
    "minutes": 24
  },
  {
    "id": "l9-fix",
    "level": 9,
    "unit": "fix",
    "title": "Root versus product: what a drug actually changes",
    "summary": "Six rungs between the gene and the symptom, each with real medicines on it; how far up you go decides durability, cost and whether you can change your mind.",
    "prereqs": [
      "l9-disease-mechanism",
      "l9-modalities"
    ],
    "minutes": 24
  },
  {
    "id": "l9-biomarkers",
    "level": 9,
    "unit": "evidence",
    "title": "Biomarkers and surrogate endpoints",
    "summary": "Why trials measure cholesterol instead of heart attacks, what a surrogate has to satisfy to be trusted, and four cases where the marker moved and the patients did not benefit.",
    "prereqs": [
      "l9-fix"
    ],
    "minutes": 22
  },
  {
    "id": "l9-trials",
    "level": 9,
    "unit": "evidence",
    "title": "Clinical trials",
    "summary": "Why randomisation and blinding exist, what each phase is actually testing, the arithmetic that fixes how many patients you need, and where the 86% of drugs that fail drop out.",
    "prereqs": [
      "l9-biomarkers"
    ],
    "minutes": 24
  },
  {
    "id": "l9-statistics",
    "level": 9,
    "unit": "evidence",
    "title": "Reading a trial result",
    "summary": "Absolute against relative risk, number needed to treat, hazard ratios and survival curves, what a confidence interval and a p-value each mean, and the two traps that catch careful people: subgroups and base rates.",
    "prereqs": [
      "l9-trials"
    ],
    "minutes": 24
  },
  {
    "id": "l9-case-glp1",
    "level": 9,
    "unit": "cases",
    "title": "Case: GLP-1 drugs",
    "summary": "A gut hormone that lasts two minutes, turned into a once-weekly drug by two chemical changes, and what its trials established about weight, about cardiovascular events, and about the difference between the two.",
    "prereqs": [
      "l9-fix",
      "l9-pk"
    ],
    "minutes": 24
  },
  {
    "id": "l9-case-sickle",
    "level": 9,
    "unit": "cases",
    "title": "Case: sickle cell gene editing",
    "summary": "One wrong letter in beta-globin, and a cure that does not touch it: disrupt the switch that silences fetal haemoglobin, and read what a single-arm trial of 44 patients can and cannot prove.",
    "prereqs": [
      "l8-base-prime-editing",
      "l9-fix"
    ],
    "minutes": 24
  },
  {
    "id": "l9-case-ttr",
    "level": 9,
    "unit": "cases",
    "title": "Case: TTR amyloidosis, four ways",
    "summary": "One protein, four modalities attacking it at different points: a stabiliser, an siRNA, an antisense oligo and a single-shot gene editor, with the evidence each has and what it costs to take.",
    "prereqs": [
      "l9-degraders-sirna",
      "l8-gene-delivery"
    ],
    "minutes": 24
  },
  {
    "id": "l9-case-oncology",
    "level": 9,
    "unit": "cases",
    "title": "Case: targeted cancer therapy and resistance",
    "summary": "Imatinib turned a fatal leukaemia into a managed condition; everything since has had to fight evolution. The arithmetic of pre-existing resistant clones, why combinations work, and who actually responds to checkpoint inhibitors.",
    "prereqs": [
      "l6-cancer",
      "l9-statistics"
    ],
    "minutes": 26
  },
  {
    "id": "l9-case-alzheimers",
    "level": 9,
    "unit": "cases",
    "title": "Case: Alzheimer's antibodies",
    "summary": "Two antibodies clear amyloid from the brain and slow decline by a fraction of a point on an 18-point scale. What that establishes about the amyloid hypothesis, and why clinicians disagree about whether it helps patients.",
    "prereqs": [
      "l9-biomarkers",
      "l9-transport"
    ],
    "minutes": 26,
    "confidence": "contested"
  },
  {
    "id": "l9-ai-drug-discovery",
    "level": 9,
    "unit": "cases",
    "title": "What AI changes in drug discovery",
    "summary": "Where the eight years and the billion dollars actually go, which of those steps machine learning has already compressed, what the first clinical data on AI-discovered molecules show, and why phase 2 is still the wall.",
    "prereqs": [
      "l8-ai-scientists",
      "l9-trials"
    ],
    "minutes": 24,
    "confidence": "mainstream"
  }
]
