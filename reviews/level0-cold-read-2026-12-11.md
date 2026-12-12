# Level 0 cold read, 11 Dec 2026

I read each Level 0 topic as if I knew only `l0-first-look` and that topic's prerequisite chain. I explained every
term at its first use and added catalog media where a topic is about something the learner has never seen. I
changed no ids, prereqs, units or problem ids, and no existing numbers. New sources were added only for new facts:
Dalton (unit), HeLa, NCI-H1299 (Cellosaurus), Lac repressor, GFP and CHO cells.

| Topic | Terms explained at first use | Media / opening |
|---|---|---|
| first-look | (read only; it is the new baseline) | |
| scales | dalton, kDa, MDa; HeLa and "cell line" (Henrietta Lacks, 1951); bacteriophage (table and ladder problem); red blood cell; eukaryotic; metabolites (worked answer) | Concrete opening from E. coli in first-look; Goodsell E. coli painting at the crowding paragraph |
| counting | residue; metabolite; transcription factor, LacI (lactose switch); repressor; fg, pg, pM; gene-expression noise; budding yeast and HeLa in problem prompts | Opening question ("10 nM: millions or a handful?") |
| exponentials | E. coli; mRNA; histones; noradrenaline, morphine, diazepam; H1299 cell line; first-order kinetics (problem) | |
| steady-state | gene switched on; cell cycle; promoter; transcribed (problem); protease (model answer) | |
| energy-scales | kelvin; mole and Avogadro (no counting prereq); piconewton; covalent bond, hydrogen bond, ATP and hydrolysis, standard conditions, photon (list before the ladder); enzyme; molecular motor; free energy (worked); DNA as two strands; "redox" replaced by plain words | Concrete opening question |
| thermal-motion | viscosity; ångström; mean-square displacement; spring stiffness κ; Rubisco; MDa in problems | Opens with real Brownian-motion footage (milk and graphite) |
| boltzmann | ion channel; ion (body and problem prompt) | |
| entropy | solute; side chain (worked) | Opens with dye spreading in water |
| free-energy | 1 M (molar); pH 7; ATP/ADP/phosphate and hydrolysis; magnesium binding; glycolysis; cytosol (worked); 10 mM; metabolic pathway (problem) | |
| atoms-bonds | DNA bases; k_BT notation; transition-state theory; OMP decarboxylase; cysteine; reducing agents; peptide bond and protease (problem); "uncatalysed" reworded | |
| weak-bonds | complex; side chains (aspartate, glutamate, lysine, arginine rewritten in plain words); dipole; gas phase; ligand; DNA double helix, bases, A-T and G-C pairs, duplex; proofreading; receptor and ligand in problem prompts | Concrete opening (partners let go; DNA unzips) |
| water | debye; lone pairs; H₂S; ion; Na⁺/Cl⁻ named; pm; fixed "hydrolysis of the last topic" (it was atoms-and-bonds); "formula unit" in a prompt | |
| hydrophobic | free energy (not a prereq here); detergent, micelle, sodium alkyl sulfates, SDS, counter-ions; heat capacity; soluble proteins | Opens with oil and vinegar; Goodsell E. coli painting at the membranes bullet (bilayers at the cell edge) |
| ph | proton (bare hydrogen nucleus); chemiosmosis; hydroxide; cytoplasm, Golgi, lysosome, vacuole, yeast (list before the table); protonated; enzyme active site; glycolysis; mV equivalence pointer; ATP synthase; matrix; free energy in a prompt | Opens with lemon juice, coffee and blood |
| electrostatics | DNA backbone phosphates; Mg²⁺; cytoplasm | Opens with a salt grain dissolving |
| random-walk | tracer particle; "channel" changed to "narrow tube" (avoids clash with ion channels) | Opens with real fluorescent-bead Brownian footage |
| diffusion | neuron; axon; motor proteins and tracks; complexes; synapse, neurotransmitter, synaptic cleft, receptor (worked problem); cytoplasm (problem) | Kinesin walking animation after the motor-protein paragraph |
| stokes-einstein | GFP; Stokes radius; CHO cells; cytoplasm; metabolites; macromolecules; globular protein; mammalian; dilute buffer (problem) | Spoon-in-honey opening; Goodsell cytoplasm painting at the crowding paragraph |
| fick | ions, K⁺ and Na⁺; mammalian; sodium-potassium pump as a membrane protein; protons | Opens with an unstirred sugar cube in tea |
| low-reynolds | flagella and their rotary motor; cilia; Edward Purcell | Opens with real E. coli swimming tracks; G. I. Taylor reversibility footage after the scallop theorem |
| charge-voltage | proton; ion and the four main ions by name; ion channel; monovalent; neurons, skeletal muscle, E. coli's two membranes, mitochondrial matrix (table); cation | Neuron action-potential animation after the voltage table |
| membrane-capacitor | conductor, insulator; farad, µF, pF, fF; lipid bilayer (hydrophobic is not a prereq here); relative permittivity; cultured cell; nerve impulse; cytoplasm | |
| nernst | anions; mammalian; mM; permeable | |
| electrochemical | transporters; squid giant axon; matrix; ATP synthase | Mitochondrion electron micrograph before the proton-motive force |
| light | chlorophyll (in the table); UVA, UVB, UVC bands (before the table); k_BT notation; rhodopsin, retina, retinal; femtosecond; photosynthesis, "excited"; DNA bases, pyrimidines; lesions; ozone | Opens with sunburn as UV damage to DNA |

Checks: `npx tsc --noEmit` (no errors outside level 3-6), `vitest run src/course/course.test.ts -t "l0-"` (235 passed),
`vitest run src/course/render.test.ts` (passed). Every embedded media id is in the catalog.
