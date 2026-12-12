import { lazy, type ComponentType } from 'react'

const RELOAD_KEY = 'biology/reloaded-for-update'

/** True for the errors browsers throw when a code chunk named by an older version of the app no longer exists. */
export function isStaleChunkError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error)
  return /dynamically imported module|Importing a module script failed|error loading dynamically imported module|Failed to fetch|Unable to preload CSS/i.test(message)
}

/**
 * After a new version is deployed, a page still running the old version asks for code files that have been
 * replaced. Reload once to pick up the new version; if that already happened in the last minute, give up and let
 * the error show (it is then a real network problem, e.g. offline with that section never opened before).
 */
export function reloadForUpdate(): boolean {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0)
    if (Date.now() - last < 60_000) return false
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()))
  } catch {
    // Storage unavailable: still try one reload.
  }
  window.location.reload()
  return true
}

/** React.lazy that recovers from stale chunks by reloading the page once. */
export function lazyWithReload<T extends ComponentType<any>>(load: () => Promise<{ default: T }>) {
  return lazy(() =>
    load().catch((error: unknown) => {
      if (isStaleChunkError(error) && reloadForUpdate()) return new Promise<{ default: T }>(() => {})
      throw error
    }),
  )
}

/**
 * A dynamic import that recovers from stale chunks the same way, for data rather than components: after a deploy
 * the page reloads once instead of surfacing "failed to fetch".
 */
export function lazyChunk<T>(load: () => Promise<T>): Promise<T> {
  return load().catch((error: unknown) => {
    if (isStaleChunkError(error) && reloadForUpdate()) return new Promise<T>(() => {})
    throw error
  })
}
