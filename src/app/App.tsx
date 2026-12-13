import { Suspense, useLayoutEffect, useRef } from 'react'
import { navigate, useRoute } from '@/shared/router'
import { ErrorBoundary } from './ErrorBoundary'
import { defaultSection, sections } from './sections'

export function App() {
  const [sectionId, ...path] = useRoute()
  const section = sections.find((candidate) => candidate.id === sectionId) ?? defaultSection
  const main = useRef<HTMLElement>(null)
  const reading = section.id === 'course' ? path[0] : section.id === 'study' && path[0] === 'lesson' ? path[1] : undefined

  // The scroll container survives hash navigation, including a jump straight to a related topic.
  useLayoutEffect(() => {
    if (reading && main.current) main.current.scrollTop = 0
  }, [section.id, reading])

  return (
    <div className="app">
      <nav className="app__nav" aria-label="Sections">
        <div className="app__brand">Biology</div>
        {sections.map(({ id, label, icon }) => (
          <button
            key={id}
            type="button"
            className={id === section.id ? 'app__link app__link--active' : 'app__link'}
            onClick={() => navigate(id)}
          >
            <span className="app__icon" aria-hidden>
              {icon}
            </span>
            {label}
          </button>
        ))}
      </nav>

      <main className="app__main" ref={main}>
        {/* Keyed by section so one section crashing never takes down another. */}
        <ErrorBoundary key={section.id}>
          <Suspense fallback={<p className="muted">Loading…</p>}>
            <section.Page path={path} />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  )
}
