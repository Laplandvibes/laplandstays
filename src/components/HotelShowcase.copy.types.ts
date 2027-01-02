import type { HotelliAvain, HotelliPaikka } from '../data/etusivunHotellit'

export type HotelShowcaseCopy = {
  h2: string
  lead: string
  /** Ensimmäinen välilehti: poiminnat eri paikkakunnilta. */
  picks: string
  /** Nappi, joka avaa hotellin sivun kumppanin varauspalvelussa. */
  cta: string
  notes: Record<HotelliAvain, string>
  /** Paikkakunnan kaikki majoitukset: hakulinkin avain (HOTEL_SEARCH_FOR) ja linkin nimi. */
  all: Record<HotelliPaikka, { haku: 'levi' | 'yllas' | 'saariselka' | 'inari' | 'ruka' | 'pyha' | 'luosto' | 'rovaniemi'; nimi: string }[]>
  /** Kahden hotellin paikan hakukortin teksti (Ylläs). */
  allNote: string
  /** Linkki paikkakunnan omalle sivulle. */
  guide: Record<HotelliPaikka, string>
}
