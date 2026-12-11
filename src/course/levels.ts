import type { Level } from './types'

/**
 * The nine levels of the course and their units. A level with no topics yet is
 * shown on the course map as "coming", so the whole path is visible from day one.
 */
export const levels: Level[] = [
  {
    number: 0,
    title: 'Physics of the very small',
    summary: 'Scale, energy and entropy, water and weak bonds, diffusion, and electricity across membranes.',
    units: [
      { id: 'scale', title: 'Scale and counting' },
      { id: 'energy', title: 'Energy, temperature and entropy' },
      { id: 'chemistry', title: 'Bonds, water and charge' },
      { id: 'motion', title: 'Diffusion and the low-Reynolds world' },
      { id: 'electricity', title: 'Electricity across membranes' },
      { id: 'light', title: 'Light' },
    ],
  },
  {
    number: 1,
    title: 'Molecules of life',
    summary: 'Proteins and folding, DNA and RNA, membranes that assemble themselves, binding, allostery and enzymes.',
    units: [],
  },
  {
    number: 2,
    title: 'How we know: seeing cells and molecules',
    summary: 'The diffraction limit, fluorescence and super-resolution, electron microscopy, cryo-EM and tomography.',
    units: [],
  },
  {
    number: 3,
    title: 'Energy: electrons, protons and mitochondria',
    summary: 'Redox, chemiosmosis, ATP synthase, how sugar is burned, and why complex life needed mitochondria.',
    units: [],
  },
  {
    number: 4,
    title: 'Information: how cells decide',
    summary: 'Gene regulation, network motifs, switches and memory, noise, and signalling as computation.',
    units: [],
  },
  {
    number: 5,
    title: 'Mechanics and movement',
    summary: 'The cytoskeleton, motor proteins, the flagellar motor, chemotaxis and crawling cells.',
    units: [],
  },
  {
    number: 6,
    title: 'Collectives: tissues with goals',
    summary: 'Morphogens and Turing patterns, bioelectric networks, regeneration, and cancer as defection.',
    units: [],
  },
  {
    number: 7,
    title: 'Nervous systems and intelligence',
    summary: 'Action potentials, synapses, nerve nets, and the five breakthroughs in the history of intelligence.',
    units: [],
  },
  {
    number: 8,
    title: 'Tools and the frontier',
    summary: 'Sequencing, CRISPR, mRNA, AlphaFold, protein design, virtual-cell models and AI science models.',
    units: [],
  },
  {
    number: 9,
    title: 'Medicine',
    summary: 'Transport, identify and fix; root versus product; trials; reading a result.',
    units: [],
  },
]
