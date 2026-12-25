import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { localizeArticle } from '../lib/jsonLd'
import AffiliateDisclosure from '../components/AffiliateDisclosure'
import ReviewedBy from '../components/ReviewedBy'
import { REVIEWED_DATE } from '../lib/reviewDates'
import Newsletter from '../components/Newsletter'
import PageBreadcrumb from '../components/PageBreadcrumb'
import TripCTA from '../components/TripCTA'
import { CARS_FOR, HOTEL_SEARCH_FOR, buildAffiliateUrl } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import AdUnit, { type AdSpec } from '../shared/ads/AdUnit'
import semboAd from '../shared/ads/advertisers/sembo'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import type { PageCopy } from './Transport.copy.types'
import enCopy from './Transport.copy.en'
import { Jaksot, Nuoli, Osio, Pari, Paneeli, Vinkki, Ylaosa } from '../components/osat/osat'
import { pilkuin, sido, sidoLuvut } from '../components/osat/apu'
import { kentat } from '../lib/kentat'
import { erotinOsat } from '../shared/Erotin'

/** Sembon ilmoitus sellaisenaan, mutta sana loma-asunto pysyy samalla rivillä. */
const SEMBO: AdSpec = { ...semboAd, copy: { ...semboAd.copy, fi: semboAd.copy.fi && { ...semboAd.copy.fi, headline: semboAd.copy.fi.headline.replace('loma-asunto', 'loma-\u2060asunto') } } }

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to Get to Finnish Lapland, Flights, Trains, Buses, Car Rental',
  description:
    'Compare Finnish Lapland transport options: which airport for which destination, real bus and taxi prices from KTT/RVN/IVL/ENF, the Helsinki overnight train, and when renting a car is worth it.',
  author: {
    '@type': 'Person',
    name: 'Vesa Pesola',
    jobTitle: 'Editor / operator',
    worksFor: { '@type': 'Organization', name: 'LaPeso Oy' },
    url: 'https://laplandstays.com/editorial-policy',
  },
  publisher: { '@type': 'Organization', name: 'LaplandStays' },
  datePublished: '2026-04-26',
  dateModified: '2026-04-26',
  mainEntityOfPage: 'https://laplandstays.com/transport',

  image: "https://laplandstays.com/og/transport-1200x630.jpg",
}

// ---------- copy (lazy-loaded per locale) ----------

const cache: Partial<Record<Lang, PageCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: PageCopy }>> = {
  en: () => import('./Transport.copy.en'),
  fi: () => import('./Transport.copy.fi'),
  de: () => import('./Transport.copy.de'),
  ja: () => import('./Transport.copy.ja'),
  es: () => import('./Transport.copy.es'),
  'pt-BR': () => import('./Transport.copy.ptBR'),
  'zh-CN': () => import('./Transport.copy.zhCN'),
  ko: () => import('./Transport.copy.ko'),
  fr: () => import('./Transport.copy.fr'),
  it: () => import('./Transport.copy.it'),
  nl: () => import('./Transport.copy.nl'),
  sv: () => import('./Transport.copy.sv'),
}
preloadLazyCopy(cache, loaders)

function usePageCopy(): PageCopy {
  const lang = useLang()
  const copy: PageCopy = useLazyCopy(lang, cache, loaders)
  return copy
}


/** Kaksi kohdetta samassa solussa ("25–35 € Leville · 100–120 € Ylläkselle") omille riveilleen, lyhyt tieto ("8 € · 15 min") pilkulla. */
const hinnat = (teksti: string, lang: Lang) => {
  const osat = erotinOsat(teksti)
  return osat.length > 1 && osat.every((o) => o.length > 8)
    ? osat.map((o) => <span key={o} className="block">{sidoLuvut(o)}</span>)
    : sidoLuvut(pilkuin(teksti, lang))
}

// Per language, not per module load (see lib/affiliate.ts).
const airportMetaFor = (lang: Lang) => [
  { iata: 'rvn', carsHref: CARS_FOR(lang).fromRovaniemi, carsSid: 'transport_cars_rvn', flightSid: 'transport_flight_hel_rvn' },
  { iata: 'ktt', carsHref: CARS_FOR(lang).fromKittila, carsSid: 'transport_cars_ktt', flightSid: 'transport_flight_hel_ktt' },
  { iata: 'ivl', carsHref: CARS_FOR(lang).fromIvalo, carsSid: 'transport_cars_ivl', flightSid: 'transport_flight_hel_ivl' },
  { iata: 'enf', carsHref: CARS_FOR(lang).fromEnontekio, carsSid: 'transport_cars_enf', flightSid: 'transport_flight_hel_enf' },
]

export default function Transport() {
  const to = useLocalePath()
  const lang = useLang()
  const copy = usePageCopy()
  const { seo, ui } = copy
  const onClick = (sid: string, href: string) => () => trackAffiliateClick('discovercars', sid, href)
  const onHotels = (sid: string, href: string) => () => trackAffiliateClick('lodging', sid, href)

  const carsFromHelsinki = CARS_FOR(lang).fromHelsinki
  const carsRovaniemiOneWay = buildAffiliateUrl({ partner: 'discovercars', sid: 'transport_cars_rvn_oneway', destination: 'RVN', lang })

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath="/transport"
        ogImage="https://laplandstays.com/og-default.jpg"
        keywords={['how to get to lapland', 'flights to lapland', 'kittila airport', 'rovaniemi airport', 'ivalo airport', 'helsinki rovaniemi train', 'lapland car rental', 'lapland transport']}
        jsonLd={[localizeArticle(articleJsonLd, seo)]}
      />

      <div className="st-sivu">
        <Ylaosa kuva="liikenne" alt={ui.heroAlt} sijainti="50% 58%" murut={<PageBreadcrumb />} otsikko={sido(ui.h1)} johdanto={ui.lead}>
          <a href="#airports" className="ev-nappi ev-nappi--teko">{ui.airportsEyebrow}<Nuoli suunta="alas" /></a>
        </Ylaosa>

        <section className="ev-osio st-etu">
          <div className="ev-sisus">
            <nav className="st-etukortti" aria-label={ui.airportsEyebrow}>
              <div className="st-valinnat st-valinnat--nelja st-lentoasemat">
                {ui.airports.map((a) => <a key={a.code} href={`#${a.code.toLowerCase()}`}><span>{a.name}<small>{pilkuin(a.serves, lang)}</small></span><Nuoli suunta="alas" /></a>)}
              </div>
            </nav>
          </div>
        </section>

        {/* Lentoasemat samalla kortilla kuin laplandtransport.comissa (SAANNOT 111): nauha, tiedot omilla riveillään ja kaksi linkkiä. */}
        <Osio id="airports" otsikko={<Pari aihe={ui.airportsH2} lause={ui.airportsEyebrow} />} johdanto={ui.airportsLead}>
          <div className="st-kaksi">
            {ui.airports.map((a, i) => {
              const meta = airportMetaFor(lang)[i]
              return (
                <article key={a.code} id={a.code.toLowerCase()} className="st-rivikortti st-osa st-kentta-kortti">
                  <h3 className="st-rivikortti-nauha">{a.name} ({a.code})</h3>
                  <dl>
                    <div><dt>{ui.servesLabel}</dt><dd>{sidoLuvut(pilkuin(a.serves, lang))}</dd></div>
                    <div><dt>{ui.routesLabel}</dt><dd>{pilkuin(kentat(a.routes, lang), lang)}</dd></div>
                    <div><dt>{ui.busLabel}</dt><dd>{hinnat(a.busPrice, lang)}</dd></div>
                    <div><dt>{ui.taxiLabel}</dt><dd>{hinnat(a.taxiPrice, lang)}</dd></div>
                  </dl>
                  <div className="st-rivi-pari">
                    <TripCTA kind="flight" from="hel" to={meta.iata} sid={meta.flightSid}>{kentat(ui.compareFlights(a.name), lang)}<Nuoli suunta="ulos" /></TripCTA>
                    <a href={meta.carsHref} target="_blank" rel="sponsored nofollow noopener" onClick={onClick(meta.carsSid, meta.carsHref)}>{ui.rentCarAt(a.name)}<Nuoli suunta="ulos" /></a>
                  </div>
                </article>
              )
            })}
          </div>
          <AffiliateDisclosure variant="compact" className="mt-4" />
        </Osio>

        <Osio>
          <div className="st-paneeli st-paneeli--jako st-paneeli--juna">
            <div>
              <h2><Pari aihe={ui.railH2} lause={ui.railEyebrow} /></h2>
              <div className="st-teksti mt-5">
                <p>{sidoLuvut(ui.railP1)}</p>
                <ul className="st-pallot">
                  {ui.railBullets.map((b, i) => (
                    <li key={b}><strong>{ui.railBulletStrong[i]}</strong>{sidoLuvut(b.startsWith(ui.railBulletStrong[i]) ? b.slice(ui.railBulletStrong[i].length) : `, ${b}`)}</li>
                  ))}
                </ul>
                <p>
                  {ui.railP2Pre}
                  {/* Operator's own site (no affiliate program) → UTM so the referral shows up in VR's analytics as LaplandVibes. */}
                  <a href="https://www.vr.fi/?utm_source=laplandvibes&utm_medium=referral&utm_campaign=laplandstays_transport" target="_blank" rel="noopener">vr.fi</a>
                  {ui.railP2Mid}
                </p>
              </div>
            </div>
            <div className="st-rivikortti">
              <TripCTA kind="train" fromCity="Helsinki" toCity="Rovaniemi" sid="transport_train_hel_rvn" className="st-rivi"><b>{kentat(ui.compareTrains, lang)}</b><Nuoli suunta="ulos" /></TripCTA>
              <TripCTA kind="bus" fromCity="Helsinki" toCity="Rovaniemi" sid="transport_bus_hel_rvn" className="st-rivi"><b>{kentat(ui.orCoach, lang)}</b><Nuoli suunta="ulos" /></TripCTA>
              <div className="st-rivi st-rivi--tieto st-yhdistelma">
                <span><b>{ui.comboKicker}</b>{ui.comboBody}</span>
                <a href={carsRovaniemiOneWay} target="_blank" rel="sponsored nofollow noopener" onClick={onClick('transport_cars_rvn_oneway', carsRovaniemiOneWay)} className="ev-nappi">{ui.carAtRvn}<Nuoli suunta="ulos" /></a>
                <small>{ui.carsVia}</small>
              </div>
            </div>
          </div>
        </Osio>

        <Osio otsikko={<Pari aihe={ui.carH2} lause={ui.carEyebrow} />}>
          <div className="st-kaksi">
            <div className="st-paneeli">
              <h3 className="st-valiotsikko mt-0">{ui.yesTitle}</h3>
              <ul className="st-pallot">{ui.yesList.map((l) => <li key={l}>{sidoLuvut(l)}</li>)}</ul>
              <div className="st-kohdat-linkit">
                <a href={carsFromHelsinki} target="_blank" rel="sponsored nofollow noopener" onClick={onClick('transport_cars_helsinki', carsFromHelsinki)} className="ev-nappi">{ui.compareHelsinki}<Nuoli suunta="ulos" /></a>
              </div>
            </div>
            <div className="st-paneeli">
              <h3 className="st-valiotsikko mt-0">{ui.noTitle}</h3>
              <ul className="st-pallot st-pallot--sini">{ui.noList.map((l) => <li key={l}>{sidoLuvut(l)}</li>)}</ul>
              <Vinkki>{sidoLuvut(ui.studdedTip)}</Vinkki>
            </div>
          </div>
        </Osio>

        <Paneeli otsikko={ui.withinH2} pikku={ui.withinEyebrow}>
          <Jaksot rivit={ui.distances.map((d) => ({ period: `${d.from} → ${d.to}`, body: pilkuin(kentat(d.dist, lang), lang) }))} />
        </Paneeli>

        {/* Sembo ad — FI-only spec (do.sembo.fi storefront): bundle stay + flight + car into one booking. Renders only on /fi. */}
        {lang === 'fi' && (
          <Osio luokka="st-ads">
            <AdUnit spec={SEMBO} imageSrc="/images/ruka-hero-1200.webp" imageAlt="Rukan kylän aukio ja majoitustaloja ensilumen jälkeen" sid="transport_bundle_sembo" lang={lang} variant="light" onCtaClick={(specKey, sid, url) => trackAffiliateClick(specKey, `ad_unit:${sid}`, url)} />
          </Osio>
        )}

        <Osio>
          <div className="st-paneeli st-kehotus">
            <div>
              <h2>{sido(ui.ctaH2)}</h2>
              <p>{sidoLuvut(ui.ctaLead)}</p>
            </div>
            <div className="st-napit">
              <a href={HOTEL_SEARCH_FOR(lang).lapland} target="_blank" rel="sponsored nofollow noopener" onClick={onHotels('transport_cta_lapland', HOTEL_SEARCH_FOR(lang).lapland)} className="ev-nappi ev-nappi--teko">{ui.ctaPrimary}<Nuoli suunta="ulos" /></a>
              <Link to={to('/when-to-go')} className="ev-nappi ev-nappi--toinen">{ui.ctaSecondary}<Nuoli /></Link>
            </div>
          </div>
          {/* E-E-A-T byline at the end of the page (never in the hero); pairs with the Article JSON-LD author entity above */}
          <div className="mt-4"><ReviewedBy date={REVIEWED_DATE.december2026[lang]} /></div>
        </Osio>

        <Newsletter />
      </div>
    </>
  )
}
