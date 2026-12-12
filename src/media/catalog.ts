import raw from './catalog.json'

/**
 * Every video and image the app shows, verified when added (see the `verified` field).
 * Videos are embedded from YouTube on request; images are linked with their licence and credit.
 */
export type MediaNature = 'real' | 'animation' | 'lecture' | 'illustration'

interface MediaBase {
  id: string
  title: string
  nature: MediaNature
  /** One plain sentence on what you see. */
  shows: string
  /** Topic ids this belongs with; ids for levels not written yet are kept for later. */
  topics: string[]
  verified: string
}

export interface VideoMedia extends MediaBase {
  kind: 'youtube'
  videoId: string
  channel: string
  /** How time is compressed: "real time", "sped up about 100x", "not stated". */
  timescale: string
}

export interface ImageMedia extends MediaBase {
  kind: 'image'
  url: string
  /** The page where the licence is stated. */
  page: string
  license: string
  credit: string
  /** The file's own name where it is hosted, kept for attribution. */
  file?: string
}

export type Media = VideoMedia | ImageMedia

export const catalog: Media[] = raw as Media[]

const byId = new Map(catalog.map((item) => [item.id, item]))

export function mediaById(id: string): Media | undefined {
  return byId.get(id)
}

export function mediaForTopic(topicId: string): Media[] {
  return catalog.filter((item) => item.topics.includes(topicId))
}

export const NATURE_LABEL: Record<MediaNature, string> = {
  real: 'Real footage',
  animation: 'Animation',
  lecture: 'Lecture',
  illustration: 'Illustration',
}
