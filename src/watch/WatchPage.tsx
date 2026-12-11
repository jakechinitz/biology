import { useState } from 'react'
import { catalog, NATURE_LABEL, type MediaNature } from '@/media/catalog'
import { MediaCard } from '@/media/MediaCard'
import { Card, Empty, Stack, Tabs } from '@/shared/ui'
import { Page } from '@/shared/ui/Page'
import { GlucoseAnimation } from './glucose/GlucoseAnimation'
import '@/media/media.css'

type Filter = 'all' | MediaNature

/** The glucose animation, then every verified clip: real footage first. */
export default function WatchPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const natures = (['real', 'animation', 'lecture', 'illustration'] as MediaNature[]).filter((nature) =>
    catalog.some((item) => item.nature === nature),
  )
  const shown = catalog
    .filter((item) => filter === 'all' || item.nature === filter)
    .sort((a, b) => natures.indexOf(a.nature) - natures.indexOf(b.nature))

  return (
    <Page title="Watch" subtitle="Cells and molecules in motion. Every clip says whether it is real footage or a drawing.">
      <Stack>
        <Card title="One glucose molecule, start to finish">
          <GlucoseAnimation />
        </Card>
        <Card
          title="Clips"
          actions={
            natures.length > 1 ? (
              <Tabs
                value={filter}
                tabs={[{ value: 'all' as Filter, label: 'All' }, ...natures.map((nature) => ({ value: nature as Filter, label: NATURE_LABEL[nature] }))]}
                onChange={setFilter}
              />
            ) : undefined
          }
        >
          {shown.length === 0 ? (
            <Empty>No clips yet.</Empty>
          ) : (
            <div className="media-grid">
              {shown.map((item) => (
                <MediaCard key={item.id} media={item} />
              ))}
            </div>
          )}
        </Card>
      </Stack>
    </Page>
  )
}
