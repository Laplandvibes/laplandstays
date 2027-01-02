import type { PropertyKey } from './properties'

/**
 * Etusivun hotellit ja iglut paikkakunnittain (Vesa 2.1.2027 "mallit kyllä", malli 7): heti haun alla, mökit vasta näiden jälkeen.
 * Jokainen on oikea nimetty hotelli, jolla on oma sivu sekä Sembossa että Trip.comissa (data/propertyBooking.ts). Kuva on hotellin oma
 * (data/photoCredits.hotellit.ts), ja kuvaus on sama kuin kohdesivulla (HotelShowcase.copy.*).
 * Kortteja on kolmella jaollinen määrä. Ylläksellä kolmas kortti on kaikkien majoitusten haku.
 */
export const HOTELLIT = {
  arcticTreeHouse: { nimi: "Arctic TreeHouse Hotel", paikka: 'rovaniemi' },
  laplandHotelsSaaga: { nimi: "Lapland Hotels Saaga", paikka: 'yllas' },
  kakslauttanen: { nimi: "Kakslauttanen Arctic Resort", paikka: 'saariselka' },
  hotelLeviPanorama: { nimi: "Hotel Levi Panorama", paikka: 'levi' },
  apukka: { nimi: "Apukka Resort", paikka: 'rovaniemi' },
  starArctic: { nimi: "Star Arctic Hotel", paikka: 'saariselka' },
  santasIgloosArcticCircle: { nimi: "Santa's Igloos Arctic Circle", paikka: 'rovaniemi' },
  novaSkyland: { nimi: "Nova Skyland Hotel", paikka: 'rovaniemi' },
  arcticLight: { nimi: "Arctic Light Hotel", paikka: 'rovaniemi' },
  santaClausHolidayVillage: { nimi: "Santa Claus Holiday Village", paikka: 'rovaniemi' },
  leviSpirit: { nimi: "Levi Spirit", paikka: 'levi' },
  laplandHotelsSirkantahti: { nimi: "Lapland Hotels Sirkantähti", paikka: 'levi' },
  laplandHotelsYllaskaltio: { nimi: "Lapland Hotels Ylläskaltio", paikka: 'yllas' },
  muotka: { nimi: "Wilderness Hotel Muotka", paikka: 'saariselka' },
  scandicRukahovi: { nimi: "Scandic Rukahovi", paikka: 'ruka' },
  skiInnRukaVillage: { nimi: "Ski-Inn RukaVillage", paikka: 'ruka' },
  royalRuka: { nimi: "Hotel Royal Ruka", paikka: 'ruka' },
  skiInnRukaValley: { nimi: "Ski-Inn RukaValley", paikka: 'ruka' },
  northernSenses: { nimi: "House of Northern Senses", paikka: 'ruka' },
  kuusamonTropiikki: { nimi: "Holiday Club Kuusamon Tropiikki", paikka: 'ruka' },
  nellim: { nimi: "Wilderness Hotel Nellim", paikka: 'inari' },
  auroraVillage: { nimi: "Aurora Village Ivalo", paikka: 'inari' },
  wildernessInari: { nimi: "Wilderness Hotel Inari", paikka: 'inari' },
  pyhaIgloos: { nimi: "Pyhä Igloos", paikka: 'pyha-luosto' },
  northernLightsVillagePyha: { nimi: "Northern Lights Village Pyhä", paikka: 'pyha-luosto' },
  santasHotelAurora: { nimi: "Santa's Hotel Aurora & Igloos", paikka: 'pyha-luosto' },
  hotelPyhatunturi: { nimi: "Hotel Pyhätunturi", paikka: 'pyha-luosto' },
  luostotunturi: { nimi: "Lapland Hotels Luostotunturi", paikka: 'pyha-luosto' },
  sundayMorning: { nimi: "Sunday Morning Resort", paikka: 'pyha-luosto' },
} as const satisfies Partial<Record<PropertyKey, { nimi: string; paikka: string }>>

export type HotelliAvain = keyof typeof HOTELLIT
export type HotelliPaikka = (typeof HOTELLIT)[HotelliAvain]['paikka']

export const POIMINNAT: readonly HotelliAvain[] = ['arcticTreeHouse', 'laplandHotelsSaaga', 'kakslauttanen', 'hotelLeviPanorama', 'apukka', 'starArctic']
export const PAIKAT: { paikka: HotelliPaikka; hotellit: readonly HotelliAvain[] }[] = [
  { paikka: 'rovaniemi', hotellit: ['arcticTreeHouse', 'apukka', 'santasIgloosArcticCircle', 'novaSkyland', 'arcticLight', 'santaClausHolidayVillage'] },
  { paikka: 'levi', hotellit: ['hotelLeviPanorama', 'leviSpirit', 'laplandHotelsSirkantahti'] },
  { paikka: 'yllas', hotellit: ['laplandHotelsSaaga', 'laplandHotelsYllaskaltio'] },
  { paikka: 'saariselka', hotellit: ['kakslauttanen', 'starArctic', 'muotka'] },
  { paikka: 'ruka', hotellit: ['scandicRukahovi', 'skiInnRukaVillage', 'royalRuka', 'skiInnRukaValley', 'northernSenses', 'kuusamonTropiikki'] },
  { paikka: 'inari', hotellit: ['nellim', 'auroraVillage', 'wildernessInari'] },
  { paikka: 'pyha-luosto', hotellit: ['pyhaIgloos', 'northernLightsVillagePyha', 'santasHotelAurora', 'hotelPyhatunturi', 'luostotunturi', 'sundayMorning'] },
]
