import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import { prefetchCourse } from './course/content'
import { registerServiceWorker } from './app/serviceWorker'
import { reloadForUpdate } from './shared/lazy'
import { requestPersistentStorage } from './shared/storage/files'
import './app/theme.css'
import './app/app.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// A page left open across a deploy may ask for code files that were replaced; Vite reports it here.
window.addEventListener('vite:preloadError', (event) => {
  if (reloadForUpdate()) event.preventDefault()
})

registerServiceWorker()
void requestPersistentStorage()

// The app starts on the course map's metadata alone; fetch the levels themselves afterwards, so a topic opened for
// the first time while offline is already there.
setTimeout(() => prefetchCourse(), 6000)
