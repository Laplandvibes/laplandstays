import { lazy, type ComponentType } from 'react'

/**
 * Sivun tiedosto ei latautunut: verkkokatkos, palvelimen hetkellinen virhe tai ennen julkaisua avattu välilehti, jonka tiedostoja ei
 * enää ole. Ilman tätä React poistaa koko sivun ja lukija näkee tyhjän valkoisen ruudun (mitattu 25.12.2026: palvelin vastasi kahteen
 * tyylitiedostoon 500 ja uutinen jäi tyhjäksi). Ensin sivu ladataan kerran uudelleen. Jos sekään ei auta, Latausraja näyttää viestin
 * ja napin, ja yläpalkki ja alaosa jäävät paikoilleen.
 */

/** Lataa sivun kerran uudelleen. Jos sivu on jo ladattu uudelleen, palauttaa false, joten se ei jää kiertämään. */
export function lataaKerranUudelleen(): boolean {
  const avaus = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined
  if (!avaus || avaus.type === 'reload') return false
  window.location.reload()
  return true
}

/** Odottaa, kunnes selain vaihtaa sivun. */
export const odotaLatausta = () => new Promise<never>(() => {})

/** Reitin sivu omana tiedostonaan. */
export const sivu = <T extends ComponentType>(lataa: () => Promise<{ default: T }>) =>
  lazy(() => lataa().catch((virhe: unknown) => {
    if (lataaKerranUudelleen()) return odotaLatausta()
    throw virhe
  }))
