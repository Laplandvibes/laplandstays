import { useEffect, useSyncExternalStore } from 'react'
import { PROPERTIES } from './properties'

/**
 * Googlen arvosanat sovelluksen viikkotiedoista (1.1.2027). Ensin näkyy tiedoston luku, jonka scripts/paivita-arviot.mjs päivittää jokaisessa
 * rakennuksessa. Kun sivu on auki, /api/arviot-nyt antaa saman lähteen uusimman version. Luku vaihtuu vain, jos viikkotieto on uudistunut
 * rakennuksen jälkeen. Kortit ja sivun parhaan arvion merkki lukevat saman rekisterin, joten ne eivät voi olla ristiriidassa.
 */
interface Viikkotieto { generatedAt: string; places: Record<string, { r: number; rc: number }> }

let rekisteri = PROPERTIES
let haku: Promise<void> | null = null
const kuulijat = new Set<() => void>()

function hae(): void {
  haku ??= fetch('/api/arviot-nyt', { headers: { accept: 'application/json' } })
    .then((r) => (r.ok ? (r.json() as Promise<Viikkotieto>) : null))
    .catch(() => null)
    .then((v) => {
      if (!v?.places || typeof v.generatedAt !== 'string') return
      const paiva = v.generatedAt.slice(0, 10)
      const uusi = { ...rekisteri }
      let muuttui = false
      for (const k of Object.keys(uusi) as (keyof typeof uusi)[]) {
        const p = uusi[k]
        const u = p.googlePlaceId ? v.places[p.googlePlaceId] : undefined
        if (!u || (p.lastVerified ?? '') >= paiva) continue
        uusi[k] = { ...p, rating: u.r, reviewCount: u.rc, lastVerified: paiva }
        muuttui = true
      }
      if (!muuttui) return
      rekisteri = uusi
      kuulijat.forEach((f) => f())
    })
}

const kuuntele = (f: () => void) => { kuulijat.add(f); return () => { kuulijat.delete(f) } }

/** Rekisteri, jossa on tuoreimmat arvosanat. Anna se funktiolle propertyForQuery. */
export function useArviot(): typeof PROPERTIES {
  useEffect(hae, [])
  return useSyncExternalStore(kuuntele, () => rekisteri, () => rekisteri)
}
