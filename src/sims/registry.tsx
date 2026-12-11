import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/** Every simulation, by the id topics use in a `sim` block. Add one: a component file and a line here. */
export const sims: Record<string, { title: string; summary: string; Component: LazyExoticComponent<ComponentType<{ caption?: string }>> }> = {
  'random-walk': {
    title: 'Random walk and diffusion',
    summary: 'Release walkers and watch the mean-square distance grow as a straight line in time.',
    Component: lazy(() => import('./RandomWalkSim')),
  },
  'membrane-voltage': {
    title: 'Membrane voltage',
    summary: 'Set ion gradients and permeabilities; read the Nernst and resting potentials.',
    Component: lazy(() => import('./MembraneSim')),
  },
  boltzmann: {
    title: 'The Boltzmann factor',
    summary: 'Molecules hopping between two energy levels; change the gap and the temperature.',
    Component: lazy(() => import('./BoltzmannSim')),
  },
}

export function SimById(props: { id: string; caption?: string }) {
  const sim = sims[props.id]
  if (!sim) return <p className="muted">Simulation “{props.id}” is not available.</p>
  return <sim.Component caption={props.caption} />
}
