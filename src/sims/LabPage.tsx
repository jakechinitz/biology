import { Suspense, useState } from 'react'
import { Tabs } from '@/shared/ui'
import { Page } from '@/shared/ui/Page'
import { sims } from './registry'

/** Every simulation in one place, to play with outside a lesson. */
export default function LabPage() {
  const ids = Object.keys(sims)
  const [id, setId] = useState(ids[0])
  const sim = sims[id]
  return (
    <Page title="Lab" subtitle="The simulations from the lessons, to play with freely.">
      <div style={{ marginBottom: 14 }}>
        <Tabs value={id} tabs={ids.map((value) => ({ value, label: sims[value].title }))} onChange={setId} />
      </div>
      <p className="muted" style={{ marginBottom: 12 }}>
        {sim.summary}
      </p>
      <Suspense fallback={<p className="muted">Loading…</p>}>
        <sim.Component key={id} />
      </Suspense>
    </Page>
  )
}
