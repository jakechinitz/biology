import type { ComponentType, LazyExoticComponent } from 'react'
import { lazyWithReload } from '@/shared/lazy'

/** Every simulation, by the id topics use in a `sim` block. Add one: a component file and a line here. */
export const sims: Record<string, { title: string; summary: string; Component: LazyExoticComponent<ComponentType<{ caption?: string }>> }> = {
  zoom: {
    title: 'Zoom from a cell to an atom',
    summary: 'A powers-of-ten zoom with cells, viruses, proteins and atoms drawn at their true relative sizes.',
    Component: lazyWithReload(() => import('./ZoomSim')),
  },
  'random-walk': {
    title: 'Random walk and diffusion',
    summary: 'Release walkers and watch the mean-square distance grow as a straight line in time.',
    Component: lazyWithReload(() => import('./RandomWalkSim')),
  },
  'membrane-voltage': {
    title: 'Membrane voltage',
    summary: 'Set ion gradients and permeabilities; read the Nernst and resting potentials.',
    Component: lazyWithReload(() => import('./MembraneSim')),
  },
  boltzmann: {
    title: 'The Boltzmann factor',
    summary: 'Molecules hopping between two energy levels; change the gap and the temperature.',
    Component: lazyWithReload(() => import('./BoltzmannSim')),
  },
  'binding-curve': {
    title: 'Binding curves and cooperativity',
    summary: 'Occupancy against ligand concentration; move Kd and the Hill coefficient.',
    Component: lazyWithReload(() => import('./BindingSim')),
  },
  'michaelis-menten': {
    title: 'Enzyme kinetics',
    summary: 'Rate against substrate, with competitive or noncompetitive inhibitors.',
    Component: lazyWithReload(() => import('./MichaelisSim')),
  },
  'gene-circuit': {
    title: 'Gene circuits',
    summary: 'Simple regulation, negative autoregulation, a toggle switch and the repressilator, running live.',
    Component: lazyWithReload(() => import('./GeneCircuitSim')),
  },
  'action-potential': {
    title: 'The action potential',
    summary: 'The Hodgkin–Huxley neuron: threshold, spike and refractory period.',
    Component: lazyWithReload(() => import('./ActionPotentialSim')),
  },
  turing: {
    title: 'Turing patterns',
    summary: 'Reaction and diffusion making spots, stripes and waves from nothing.',
    Component: lazyWithReload(() => import('./TuringSim')),
  },
  diffraction: {
    title: 'The diffraction limit',
    summary: 'Two points of light through a lens: when do they blur into one?',
    Component: lazyWithReload(() => import('./DiffractionSim')),
  },
  chemotaxis: {
    title: 'Chemotaxis',
    summary: 'Run-and-tumble swimmers finding food by comparing now with a second ago.',
    Component: lazyWithReload(() => import('./ChemotaxisSim')),
  },
}

export function SimById(props: { id: string; caption?: string }) {
  const sim = sims[props.id]
  if (!sim) return <p className="muted">Simulation “{props.id}” is not available.</p>
  return <sim.Component caption={props.caption} />
}
