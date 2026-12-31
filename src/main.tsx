import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './shared/uusiIlme/fontti.css'
import './shared/uusiIlme/osat.css'
import './st.css'
import './components/arvosana.css'
import './ls.css'
import App from './App'
import { loadCopy } from './locales/copy'
import { langFromPath } from './i18n/useLang'
import { lataaKerranUudelleen } from './lib/lataus'

// Päätyylitiedosto ei latautunut (palvelimen hetkellinen virhe): ilman sitä sivua ei voi lukea, joten se ladataan kerran uudelleen.
// Selain antaa myös 500-virheeseen tyhjän tyylitiedoston, joten pelkkä olemassaolo ei riitä, vauhdissa pitää olla sääntöjä.
if ([...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href^="/assets/"]')].some((l) => {
  try { return !l.sheet || l.sheet.cssRules.length === 0 } catch { return false }
})) lataaKerranUudelleen()

// Start the reader's locale chunk now, not after the first render: the page
// waits for it (useCopy suspends), so it should download alongside the page chunk.
void loadCopy(langFromPath(window.location.pathname))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
