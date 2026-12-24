import { useState } from 'react'
import type { StayDates } from './affiliate'

/**
 * Kävijän valinnat saman käynnin ajan: kohde, päivät, vieraat ja välilehti säilyvät sivulta toiselle ja takaisin-napilla
 * (SAANNOT 135). Ne ovat vain sivun muistissa, eivät evästeessä eikä selaimen tallennustilassa, joten evästeilmoitus ei muutu.
 */
const muisti = new Map<string, unknown>()
export function useValinta<T>(avain: string, oletus: () => T): [T, (uusi: T) => void] {
  const [arvo, aseta] = useState<T>(() => (muisti.has(avain) ? (muisti.get(avain) as T) : oletus()))
  return [arvo, (uusi) => { muisti.set(avain, uusi); aseta(uusi) }]
}

export function isoDay(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  return isoDay(new Date(y, m - 1, d + days))
}

export function defaultStayDates(): Required<StayDates> {
  const tulo = addDays(isoDay(new Date()), 14)
  return { checkin: tulo, checkout: addDays(tulo, 4), adults: 2 }
}

const paiva = (s?: string): s is string => /^\d{4}-\d{2}-\d{2}$/.test(s ?? '')
const oita = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5)

/** Päivät, joilla haku toimii: tulo aikaisintaan tänään ja lähtö tulon jälkeen. Tyhjä tai mennyt päivä ei päädy varauslinkkiin. */
export function kelvolliset(d: StayDates): Required<StayDates> {
  const oletus = defaultStayDates()
  const checkin = paiva(d.checkin) && d.checkin >= isoDay(new Date()) ? d.checkin : oletus.checkin
  const checkout = paiva(d.checkout) && d.checkout > checkin ? d.checkout : addDays(checkin, 4)
  return { checkin, checkout, adults: d.adults ?? 2 }
}

/** Uusi tulopäivä: lähtö siirtyy mukana, kun se jäisi tulon eteen, ja matka pysyy yhtä pitkänä. */
export function uusiTulo(d: StayDates, checkin: string): StayDates {
  if (!paiva(checkin) || (paiva(d.checkout) && d.checkout > checkin)) return { ...d, checkin }
  const kesto = paiva(d.checkin) && paiva(d.checkout) ? Math.max(1, oita(d.checkin, d.checkout)) : 4
  return { ...d, checkin, checkout: addDays(checkin, Math.min(kesto, 60)) }
}

/** Matkapäivät ja aikuiset: kentän arvot, asetin ja varauslinkkeihin kelpaavat päivät. Samat päivät etusivun haussa ja kohdesivuilla. */
export function useMatkapaivat(): [StayDates, (uusi: StayDates) => void, Required<StayDates>] {
  const [arvo, aseta] = useValinta<StayDates>('matkapaivat', defaultStayDates)
  return [arvo, aseta, kelvolliset(arvo)]
}
