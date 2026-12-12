import { useState } from 'react'
import { mediaById, NATURE_LABEL, type Media } from './catalog'
import './media.css'

/**
 * A video or image with what it is labelled up front: real footage or a drawing, and how much
 * time is compressed. Videos load only when played (nothing is sent to YouTube until then).
 */
export function MediaCard(props: { media: Media; caption?: string }) {
  const { media, caption } = props
  const [playing, setPlaying] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <figure className="media">
      {media.kind === 'youtube' ? (
        playing ? (
          <div className="media__frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${media.videoId}?autoplay=1&rel=0`}
              title={media.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        ) : (
          <button type="button" className="media__frame media__poster" onClick={() => setPlaying(true)} aria-label={`Play ${media.title}`}>
            <img src={`https://i.ytimg.com/vi/${media.videoId}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="media__play">▶</span>
          </button>
        )
      ) : (
        <a href={media.page} target="_blank" rel="noreferrer" className="media__image">
          {imageFailed ? (
            // The picture is hosted by the museum, archive or encyclopaedia that owns it; if their server is
            // unreachable, say so rather than showing a broken frame.
            <span className="media__missing">Picture did not load. Tap to open it at {new URL(media.page).hostname}.</span>
          ) : (
            <img src={media.url} alt={media.shows} loading="lazy" onError={() => setImageFailed(true)} />
          )}
        </a>
      )}
      <figcaption>
        <div className="media__tags">
          <span className={`media__tag media__tag--${media.nature}`}>{NATURE_LABEL[media.nature]}</span>
          {media.kind === 'youtube' && media.timescale && media.timescale !== 'not stated' && (
            <span className="media__tag">{media.timescale}</span>
          )}
        </div>
        {caption && <div className="media__caption">{caption}</div>}
        <div className="media__title">{media.title}</div>
        <div className="media__shows">{media.shows}</div>
        <div className="media__credit">
          {media.kind === 'youtube' ? (
            <a href={`https://www.youtube.com/watch?v=${media.videoId}`} target="_blank" rel="noreferrer">
              {media.channel} on YouTube
            </a>
          ) : (
            <>
              {media.credit} · {media.license}
            </>
          )}
        </div>
      </figcaption>
    </figure>
  )
}

export function MediaById(props: { id: string; caption?: string }) {
  const media = mediaById(props.id)
  return media ? <MediaCard media={media} caption={props.caption} /> : null
}
