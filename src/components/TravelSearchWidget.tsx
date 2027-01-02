import { useMemo } from 'react'
import { BedDouble, Car, Plane } from 'lucide-react'
import { trackAffiliateClick } from '../lib/analytics'
import { buildAffiliateUrl } from '../lib/affiliate'
import { buildTripFlightUrl } from '../lib/tripcom'
import { addDays, isoDay, kelvolliset, useMatkapaivat, useValinta, uusiTulo } from '../lib/matkapaivat'
import { useLang, type Lang } from '../i18n/useLang'
import { useCopy } from '../i18n/useCopy'
import { preloadLazyCopy } from '../i18n/lazyCopy'
import enCopy from './TravelSearchWidget.copy.en'
import type { Copy } from './TravelSearchWidget.copy.types'
import SemboUkCodeStrip from './SemboUkCodeStrip'
import { Kentta, Nuoli } from './osat/osat'


// Hotels search destinations. Values feed the Worker's ss= as-is: the fi
// locale routes to Sembo, whose autosuggest resolves ANY Finnish place, and
// the other locales route to Trip.com, which deep-links the towns in the
// Worker's TRIP_CITY map and falls back to a tracked trip.com front page
// (dates kept) for the rest. "Lapland, Finland" alone Helsinki-snaps, so the
// generic option stays anchored to Rovaniemi (regional capital, deep inventory).
// Values verified 2026-07-24 against Sembo's own place index (the autosuggest
// the Worker resolves ss= through) and its inventory count per polygon. Two
// traps this list now avoids:
//   • a thin namesake polygon — "Ylläs" resolves to a 3-property polygon while
//     the resort's actual village Äkäslompolo has 13;
//   • a "Town, Municipality, Finland" string matching a HOTEL instead of a
//     place, which then silently searches that hotel's home area: "Luosto,
//     Sodankylä, Finland" landed on Vuotso, ~100 km from Luosto.
// Counts in comments are Sembo properties in that polygon.
const HOTEL_RESORTS = [
  { label: 'Rovaniemi', value: 'Rovaniemi, Finland' },            // 81
  { label: 'Levi', value: 'Levi, Finland' },                      // 33
  { label: 'Ylläs (Äkäslompolo)', value: 'Äkäslompolo, Finland' },// 13
  { label: 'Saariselkä', value: 'Saariselkä, Finland' },          // 30
  { label: 'Ruka (Kuusamo)', value: 'Ruka, Finland' },            // 38
  { label: 'Pyhä', value: 'Pyhä, Finland' },                      // 11
  { label: 'Luosto', value: 'Luosto, Finland' },                  // 3
  { label: 'Ivalo', value: 'Ivalo, Finland' },                    // 5
  { label: 'Kilpisjärvi', value: 'Kilpisjärvi, Finland' },        // 4
]
// Every Lapland municipality, so no town is missing from the menu (Vesa
// 2026-07-24). Proper nouns render identically in all 12 locales.
const HOTEL_MUNICIPALITIES = [
  'Inari', 'Sodankylä', 'Kittilä', 'Kolari', 'Muonio', 'Enontekiö', 'Utsjoki',
  'Kemijärvi', 'Salla', 'Posio', 'Ranua', 'Pello', 'Ylitornio', 'Tornio',
  'Kemi', 'Keminmaa', 'Tervola', 'Simo', 'Savukoski', 'Pelkosenniemi',
]
/** Paikat, joista varauskumppani ei löydä majoitusta: haku avaa lähimmän paikan, jossa sitä on, ja valinnan nimi kertoo sen (SAANNOT 135).
 *  Mitattu 24.12.2026 Sembosta kolmelta viikolta (tammi, maalis, heinä): Torniossa ja Tervolassa ei ollut talvella yhtään vapaata
 *  kohdetta, eikä Simolla ja Savukoskella ole Sembossa omaa aluetta. Trip.comin haussa ovat Tornio ja muut paitsi Tervola, Simo ja Savukoski. */
const LAHIN: Record<string, string> = { Tervola: 'Kemi', Simo: 'Kemi', Savukoski: 'Pelkosenniemi' }
const LAHIN_SEMBO: Record<string, string> = { ...LAHIN, Tornio: 'Kemi' }
/** Kielet, joilla hotellihaku voi avautua Semboon (sama jako kuin Workerissa, SEMBO_MARKETS). */
const SEMBO_KIELET: readonly Lang[] = ['fi', 'sv', 'de', 'en']
const kunnatFor = (lang: Lang) => HOTEL_MUNICIPALITIES.map((nimi) => {
  const lahin = (SEMBO_KIELET.includes(lang) ? LAHIN_SEMBO : LAHIN)[nimi]
  return { label: lahin ? `${nimi} (${lahin})` : nimi, value: `${lahin ?? nimi}, Finland` }
})
/** Koko Lapin vaihtoehdon tunnus. Muiden tunnus on valinnan nimi: kahdella valinnalla voi olla sama hakupaikka, eikä valittu nimi saa vaihtua. */
const KOKO_LAPPI = 'lappi'

// Car rental: DiscoverCars (Vesa 29.11.2026, every car-rental button; EconomyBookings
// stays only on social posts). The Worker opens DiscoverCars' page of one airport
// (pickup_location = IATA, plus that page in the reader's language: lib/discoverCars.ts),
// so a town or resort opens the nearest airport the Worker knows, and the note under the
// field says so. DiscoverCars takes no dates in the address: the tab has no date fields
// and the reader picks the dates on DiscoverCars. Enontekiö (ENF) has no DiscoverCars
// page and is not offered. Nearest airport by straight-line distance.
const CAR_AIRPORTS = [
  { id: 'RVN', label: 'Rovaniemi (RVN)', iata: 'RVN' },
  { id: 'KTT', label: 'Kittilä (KTT)', iata: 'KTT' },
  { id: 'IVL', label: 'Ivalo (IVL)', iata: 'IVL' },
  { id: 'KEM', label: 'Kemi-Tornio (KEM)', iata: 'KEM' },
  { id: 'KAO', label: 'Kuusamo (KAO)', iata: 'KAO' },
  { id: 'HEL', label: 'Helsinki-Vantaa (HEL)', iata: 'HEL' },
]
const CAR_TOWNS = [
  { id: 'town-rovaniemi', label: 'Rovaniemi', iata: 'RVN' },
  { id: 'town-levi', label: 'Levi (Sirkka)', iata: 'KTT' },
  { id: 'town-kittila', label: 'Kittilä', iata: 'KTT' },
  { id: 'town-saariselka', label: 'Saariselkä', iata: 'IVL' },
  { id: 'town-ivalo', label: 'Ivalo', iata: 'IVL' },
  { id: 'town-sodankyla', label: 'Sodankylä', iata: 'KTT' },
  { id: 'town-muonio', label: 'Muonio', iata: 'KTT' },
  { id: 'town-kemi', label: 'Kemi', iata: 'KEM' },
  { id: 'town-kemijarvi', label: 'Kemijärvi', iata: 'RVN' },
  { id: 'town-tornio', label: 'Tornio', iata: 'KEM' },
  { id: 'town-pello', label: 'Pello', iata: 'RVN' },
]

// Flights tab (Trip.com): Helsinki → Lapland airport. Trip.com handles the
// fare comparison and booking. SID: snake_case, no domain prefix. Labels are
// proper nouns only, so they read correctly in all 12 locales.
const FLIGHT_DESTINATIONS: { label: string; /** Kylät, joihin kentältä mennään: "Levi ja Ylläs" lukijan kielellä. */ lahella?: string[]; iata: string; sid: string }[] = [
  { label: 'Rovaniemi (RVN)', iata: 'rvn', sid: 'hero_widget_flight_hel_rvn' },
  { label: 'Kittilä (KTT)', lahella: ['Levi', 'Ylläs'], iata: 'ktt', sid: 'hero_widget_flight_hel_ktt' },
  { label: 'Ivalo (IVL)', lahella: ['Saariselkä', 'Inari'], iata: 'ivl', sid: 'hero_widget_flight_hel_ivl' },
  { label: 'Enontekiö (ENF)', iata: 'enf', sid: 'hero_widget_flight_hel_enf' },
  { label: 'Kemi-Tornio (KEM)', iata: 'kem', sid: 'hero_widget_flight_hel_kem' },
]

// Hotels search → go.laplandvibes.com/go/hotels. The locale param makes the
// Worker route fi → Sembo and everything else → Trip.com, which is also what
// the provider chip under the search button claims.
function buildHotelsUrl(dest: string, checkIn: string, checkOut: string, adults: number, lang: Lang): string {
  return buildAffiliateUrl({
    partner: 'hotels',
    sid: 'hero_widget_hotels',
    destination: dest,
    query: { checkin: checkIn, checkout: checkOut, adults },
    lang,
  })
}

type Tab = 'hotels' | 'flights' | 'cars'

interface Props {
  defaultTab?: Tab
  /** Kumppanuuslinkeistä kertova lause hakukortin alareunaan. */
  huomautus?: string
}


const loaders: Record<Lang, () => Promise<{ default: Copy }>> = {
  'en': () => import('./TravelSearchWidget.copy.en'),
  'fi': () => import('./TravelSearchWidget.copy.fi'),
  'de': () => import('./TravelSearchWidget.copy.de'),
  'ja': () => import('./TravelSearchWidget.copy.ja'),
  'es': () => import('./TravelSearchWidget.copy.es'),
  'pt-BR': () => import('./TravelSearchWidget.copy.ptBR'),
  'zh-CN': () => import('./TravelSearchWidget.copy.zhCN'),
  'ko': () => import('./TravelSearchWidget.copy.ko'),
  'fr': () => import('./TravelSearchWidget.copy.fr'),
  'it': () => import('./TravelSearchWidget.copy.it'),
  'nl': () => import('./TravelSearchWidget.copy.nl'),
  'sv': () => import('./TravelSearchWidget.copy.sv'),
}

const cache: Partial<Record<Lang, Copy>> = {}
preloadLazyCopy(cache, loaders)

const KUVAKE: Record<Tab, typeof Car> = { hotels: BedDouble, flights: Plane, cars: Car }

export default function TravelSearchWidget({ defaultTab = 'hotels', huomautus }: Props) {
  // Valinnat säilyvät, kun kävijä käy kohdesivulla ja palaa. Päivät ovat samat hotelleille, lennoille ja kohdesivujen hotellilistoille.
  const [activeTab, setActiveTab] = useValinta<Tab>('haku-valilehti', () => defaultTab)
  const [paivat, setPaivat, hakupaivat] = useMatkapaivat()
  const lang = useLang()
  const wc = useCopy<Copy>(enCopy, loaders, cache)

  const [hotelDest, setHotelDest] = useValinta('haku-kohde', () => KOKO_LAPPI)
  const kunnat = useMemo(() => kunnatFor(lang), [lang])
  const [flightDest, setFlightDest] = useValinta('haku-lento', () => FLIGHT_DESTINATIONS[0].iata)
  const [carLocation, setCarLocation] = useValinta('haku-auto', () => CAR_AIRPORTS[0].id)
  const tanaan = isoDay(new Date())
  const lahtoAikaisintaan = /^\d{4}-\d{2}-\d{2}$/.test(paivat.checkin ?? '') ? addDays(paivat.checkin!, 1) : tanaan
  const korjaa = () => setPaivat(kelvolliset(paivat))

  const handleSearch = () => {
    let url = ''
    let partner = ''
    let type = ''
    if (activeTab === 'hotels') {
      const paikka = [...HOTEL_RESORTS, ...kunnat].find((d) => d.label === hotelDest)?.value ?? HOTEL_RESORTS[0].value
      url = buildHotelsUrl(paikka, hakupaivat.checkin, hakupaivat.checkout, hakupaivat.adults, lang)
      partner = 'lodging'
      type = 'accommodation'
    } else if (activeTab === 'flights') {
      const opt = FLIGHT_DESTINATIONS.find((f) => f.iata === flightDest) ?? FLIGHT_DESTINATIONS[0]
      url = buildTripFlightUrl({
        from: 'hel',
        to: opt.iata,
        sid: opt.sid,
        depart: hakupaivat.checkin,
        returnDate: hakupaivat.checkout,
        triptype: 'rt',
        lang,
      })
      partner = 'tripcom'
      type = `flight:hel_${opt.iata}`
    } else {
      const iata = [...CAR_AIRPORTS, ...CAR_TOWNS].find((l) => l.id === carLocation)?.iata ?? 'RVN'
      url = buildAffiliateUrl({
        partner: 'discovercars',
        sid: 'hero_widget_cars',
        destination: iata,
        lang,
      })
      partner = 'discovercars'
      type = 'car-rental'
    }
    trackAffiliateClick(partner, type, url)
    // `noopener` only, the redirect Worker reads Referer to attribute clicks per-domain;
    // `noreferrer` would strip that and break sub_site tracking.
    window.open(url, '_blank', 'noopener')
  }

  const tabs: { key: Tab; label: string; provider: string }[] = [
    // Hotels brand follows the Worker's locale routing (SEMBO_MARKETS, LV-SEMBO-UK 17.10.2026):
    // fi/sv/de/en → Sembo, the rest → Trip.com.
    { key: 'hotels', label: wc.tabs.hotels, provider: lang === 'en' ? 'Sembo or Trip.com' : ['fi', 'sv', 'de'].includes(lang) ? 'Sembo' : 'Trip.com' },
    { key: 'flights', label: wc.tabs.flights, provider: 'Trip.com' },
    { key: 'cars', label: wc.tabs.cars, provider: 'DiscoverCars' },
  ]
  const nappi = activeTab === 'hotels' ? wc.searchHotels : activeTab === 'flights' ? wc.searchFlights : wc.compareCars

  // Luokka st-rivikortti: isolla näytöllä kortti on yläosan kuvan päällä omalla rivillään (st.css, .st-kaari--haku).
  return (
    <div id="search" className="st-rivikortti st-haku">
      <div className="st-haku-valilehdet" role="tablist">
        {tabs.map(({ key, label }) => {
          const Kuvake = KUVAKE[key]
          return (
            <button key={key} type="button" role="tab" aria-selected={activeTab === key} onClick={() => setActiveTab(key)}><Kuvake aria-hidden="true" /><span>{label}</span></button>
          )
        })}
      </div>

      <div className="st-haku-sisus">
        {activeTab === 'hotels' && (
          <div className="st-kentat">
            <Kentta nimi={wc.destination} valitsin>
              <select value={hotelDest} onChange={(e) => setHotelDest(e.target.value)}>
                <option value={KOKO_LAPPI}>{wc.destOptions.all}</option>
                <optgroup label={wc.groups.resorts}>
                  {HOTEL_RESORTS.map((d) => <option key={d.label}>{d.label}</option>)}
                </optgroup>
                <optgroup label={wc.groups.municipalities}>
                  {kunnat.map((d) => <option key={d.label}>{d.label}</option>)}
                </optgroup>
              </select>
            </Kentta>
            <Kentta nimi={wc.checkIn}>
              <input type="date" value={paivat.checkin} min={tanaan} onChange={(e) => setPaivat(uusiTulo(paivat, e.target.value))} onBlur={korjaa} />
            </Kentta>
            <Kentta nimi={wc.checkOut}>
              <input type="date" value={paivat.checkout} min={lahtoAikaisintaan} onChange={(e) => setPaivat({ ...paivat, checkout: e.target.value })} onBlur={korjaa} />
            </Kentta>
            <Kentta nimi={wc.guests} valitsin>
              <select value={paivat.adults} onChange={(e) => setPaivat({ ...paivat, adults: Number(e.target.value) })}>
                {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? wc.guestSingular : wc.guestPlural}</option>)}
              </select>
            </Kentta>
          </div>
        )}

        {activeTab === 'flights' && (
          <div className="st-kentat st-kentat--3">
            <Kentta nimi={wc.helsinkiTo} valitsin>
              <select value={flightDest} onChange={(e) => setFlightDest(e.target.value)}>
                {FLIGHT_DESTINATIONS.map((d) => <option key={d.iata} value={d.iata}>{d.lahella ? `${d.label}, ${new Intl.ListFormat(lang === 'zh-CN' ? 'zh-Hant' : lang, { type: 'conjunction' }).format(d.lahella)}` : d.label}</option>)}
              </select>
            </Kentta>
            <Kentta nimi={wc.depart}>
              <input type="date" value={paivat.checkin} min={tanaan} onChange={(e) => setPaivat(uusiTulo(paivat, e.target.value))} onBlur={korjaa} />
            </Kentta>
            <Kentta nimi={wc.return}>
              <input type="date" value={paivat.checkout} min={lahtoAikaisintaan} onChange={(e) => setPaivat({ ...paivat, checkout: e.target.value })} onBlur={korjaa} />
            </Kentta>
          </div>
        )}

        {activeTab === 'cars' && (
          <div className="st-kentat st-kentat--1">
            <Kentta nimi={wc.pickUpLocation} valitsin>
              <select value={carLocation} onChange={(e) => setCarLocation(e.target.value)}>
                <optgroup label={wc.groups.airports}>
                  {CAR_AIRPORTS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
                </optgroup>
                <optgroup label={wc.groups.towns}>
                  {CAR_TOWNS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
                </optgroup>
              </select>
            </Kentta>
          </div>
        )}

        <button type="button" onClick={handleSearch} className="ev-nappi ev-nappi--teko st-haku-nappi">{nappi}<Nuoli suunta="ulos" /></button>

        {activeTab === 'cars' && <p className="st-haku-huom">{wc.carsDatesNote}</p>}
        {/* English hotel searches open sembo.co.uk: Sembo UK's code for November bookings. */}
        {activeTab === 'hotels' && <SemboUkCodeStrip lang={lang} surface="hero_widget" />}
      </div>

      <div className="st-haku-ala">
        <p>{wc.poweredBy(tabs.find((t) => t.key === activeTab)?.provider || '')}</p>
        {huomautus && <p>{huomautus}</p>}
      </div>
    </div>
  )
}
