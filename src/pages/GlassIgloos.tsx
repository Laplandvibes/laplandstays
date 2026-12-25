import { Link, Navigate } from 'react-router-dom'
import SEO from '../components/SEO'
import { localizeArticle } from '../lib/jsonLd'
import AffiliateDisclosure from '../components/AffiliateDisclosure'
import Newsletter from '../components/Newsletter'
import PageBreadcrumb from '../components/PageBreadcrumb'
import { buildAffiliateUrl, propertyLodgingLink } from '../lib/affiliate'
import StayDateBar from '../components/StayDateBar'
import { useMatkapaivat } from '../lib/matkapaivat'
import { PROPERTY_BOOKING } from '../data/propertyBooking'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import { PAGE_CLUSTERS } from '../i18n/pageClusters'
import type { GlassIgloosCopy, IglooRowKey } from './GlassIgloos.copy.types'
import enCopy from './GlassIgloos.copy.en'
import { Askeleet, Jaksot, Nuoli, OsaKuva, Osio, Paneeli, Pari, RikasTeksti, Vertailu, Ylaosa } from '../components/osat/osat'
import { pilkuin, sido, sidoLuvut } from '../components/osat/apu'
import { korttikuva } from '../data/kuvat'
import { kuvanPaikka } from '../data/photoCredits'

/**
 * Glass-igloo comparison: /glass-igloos in en and ten more languages (/de, /ja since 18.10.2026,
 * /sv /es /br /kr /fr /it /nl /cn since 22.10.2026).
 *
 * Until 18.10.2026 a Japanese-only page with its copy inline. Now one component, copy per
 * language in GlassIgloos.copy.<lang>.ts, loaded per language like the cabin pages. Finnish has
 * its own page at /fi/iglumajoitus (Igloos.tsx); together they are one hreflang group
 * (src/i18n/pageClusters.ts, routes.json "hreflangCluster", public/sitemap.xml). A Finnish reader
 * reaching this route is sent to the Finnish page, never shown English on a localized URL.
 *
 * Rows, booking ids and sub-ids are data and live here; text lives in the copy files. Every
 * row opens the property's own page at the booking partner through the Worker
 * (propertyLodgingLink): en/de/sv → Sembo, the other languages → Trip.com (CLAUDE.md,
 * Affiliate Links); each copy file's tableNote names that partner.
 * 🔴 SID: <prefix>_<booking slug>, ≤ 33 chars (scripts/check-sids.mjs). The ja prefix
 * `stays_ja_igloos` predates this file; keep it so the click history stays one series.
 * Per-row CTA on purpose: one shared "search" button would drop the reader on the partner's
 * front page (mainos-CTA-auditti 9.8.2026).
 */

const cache: Partial<Record<Lang, GlassIgloosCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: GlassIgloosCopy }>> = {
  en: () => import('./GlassIgloos.copy.en'),
  // Finnish never renders this page (redirected to /fi/iglumajoitus below); the loader only
  // keeps the map complete.
  fi: () => import('./GlassIgloos.copy.en'),
  de: () => import('./GlassIgloos.copy.de'),
  ja: () => import('./GlassIgloos.copy.ja'),
  sv: () => import('./GlassIgloos.copy.sv'),
  es: () => import('./GlassIgloos.copy.es'),
  'pt-BR': () => import('./GlassIgloos.copy.ptBR'),
  ko: () => import('./GlassIgloos.copy.ko'),
  fr: () => import('./GlassIgloos.copy.fr'),
  it: () => import('./GlassIgloos.copy.it'),
  nl: () => import('./GlassIgloos.copy.nl'),
  'zh-CN': () => import('./GlassIgloos.copy.zhCN'),
}
preloadLazyCopy(cache, loaders)

const SID_PREFIX: Partial<Record<Lang, string>> = {
  en: 'igloos_en', de: 'igloos_de', ja: 'stays_ja_igloos', sv: 'igloos_sv', es: 'igloos_es',
  'pt-BR': 'igloos_pt', ko: 'igloos_ko', fr: 'igloos_fr', it: 'igloos_it', nl: 'igloos_nl', 'zh-CN': 'igloos_zh',
}
const CLUSTER = PAGE_CLUSTERS['glass-igloos']
const PAGE_PATH = '/glass-igloos'
const SITE = 'https://laplandstays.com'

/** Table order. A language lists the rows it has copy for. */
const ROWS: IglooRowKey[] = [
  'kakslauttanen', 'starArctic', 'muotka', 'auroraVillage', 'nellim', 'wildernessInari',
  'arcticSnowHotel', 'apukka', 'santasIgloosArcticCircle', 'levinIglut', 'northernLightsRanch',
]

const AREA_SEARCH = {
  rovaniemi: { slug: 'rovaniemi', destination: 'Rovaniemi, Finland', kuva: 'kohde-rovaniemi-talvi' },
  north: { slug: 'saariselka', destination: 'Saariselkä, Finland', kuva: 'kohde-saariselka' },
  levi: { slug: 'levi', destination: 'Levi, Finland', kuva: 'kohde-levi-talvi' },
} as const

/** Link from the snow-hotel type card to /ice-hotels (all 12 languages since 22.10.2026, tehtävä C). */
const ICE_LINK: Partial<Record<Lang, { lead: string; label: string }>> = {
  en: { lead: 'Where to sleep in the snow this winter: ', label: 'ice and snow hotels in Finnish Lapland' },
  de: { lead: 'Wo Sie diesen Winter im Schnee schlafen können: ', label: 'Eis- und Schneehotels in Finnisch-Lappland' },
  ja: { lead: 'この冬、雪の中で眠れる場所：', label: 'フィンランド・ラップランドのアイスホテルと雪のホテル' },
  sv: { lead: 'Här kan du sova i snö i vinter: ', label: 'is- och snöhotell i finska Lappland' },
  es: { lead: 'Dónde se puede dormir en la nieve este invierno: ', label: 'hoteles de hielo y nieve en la Laponia finlandesa' },
  'pt-BR': { lead: 'Onde dá para dormir na neve neste inverno: ', label: 'hotéis de gelo e neve na Lapônia finlandesa' },
  ko: { lead: '이번 겨울 눈 속에서 잘 수 있는 곳: ', label: '핀란드 라플란드의 아이스 호텔과 스노호텔' },
  fr: { lead: 'Où dormir dans la neige cet hiver : ', label: 'hôtels de glace et de neige en Laponie finlandaise' },
  it: { lead: 'Dove si può dormire nella neve quest\'inverno: ', label: 'hotel di ghiaccio e di neve nella Lapponia finlandese' },
  nl: { lead: 'Waar u deze winter in de sneeuw kunt slapen: ', label: 'ijs- en sneeuwhotels in Fins Lapland' },
  'zh-CN': { lead: '今年冬天哪裡能在雪屋過夜：', label: '芬蘭拉普蘭的冰雪飯店' },
}

/** "Check dates: <resort>" for screen readers, with the reader's own colon: full-width in ja/zh,
 *  a non-breaking space before it in French (natiivikaannos rule 19: punctuation comes from the
 *  reader's language, not from the code). */
const NBSP = String.fromCharCode(160)
function bookAria(lang: Lang, label: string, name: string): string {
  if (lang === 'ja' || lang === 'zh-CN') return `${label}：${name}`
  if (lang === 'fr') return `${label}${NBSP}: ${name}`
  return `${label}: ${name}`
}

export default function GlassIgloos() {
  const lang = useLang()
  const to = useLocalePath()
  const c = useLazyCopy(lang, cache, loaders)
  const sidPrefix = SID_PREFIX[lang]
  const [valitutPaivat, setDates, dates] = useMatkapaivat()

  // A language without its own version here (fi): its own page if it has one, else the fallback.
  if (!sidPrefix) {
    const own = CLUSTER.paths[lang]
    return <Navigate to={to(own && own !== PAGE_PATH ? own : CLUSTER.fallback)} replace />
  }

  const pageUrl = `${SITE}${to(PAGE_PATH)}/`
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    author: {
      '@type': 'Person',
      name: 'Vesa Pesola',
      jobTitle: 'Editor / operator',
      worksFor: { '@type': 'Organization', name: 'LaPeso Oy' },
      url: 'https://laplandstays.com/editorial-policy',
    },
    publisher: { '@type': 'Organization', name: 'LaplandStays' },
    datePublished: '2026-08-15',
    dateModified: '2026-10-18',
    mainEntityOfPage: pageUrl,
    image: `${SITE}/images/hero-glass-igloos-1920.webp`,
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: c.breadcrumbHome, item: `${SITE}${to('/')}${lang === 'en' ? '' : '/'}` },
      { '@type': 'ListItem', position: 2, name: c.breadcrumbPage, item: pageUrl },
    ],
  }

  const rows = ROWS.filter((k) => c.rows[k] && PROPERTY_BOOKING[k])
  const hasPrice = Boolean(c.priceHeader)

  return (
    <>
      <SEO
        title={c.seo.title}
        description={c.seo.description}
        canonicalPath={PAGE_PATH}
        ogImage="https://laplandstays.com/og-default.jpg"
        keywords={c.keywords}
        jsonLd={[localizeArticle(articleJsonLd, c.seo), breadcrumbJsonLd]}
        hreflangPaths={CLUSTER.paths}
      />

      <div className="st-sivu">
        {/* The resort's own photograph from its booking-partner page (receipt in data/photoCredits.ts). */}
        <Ylaosa kuva="lasi-iglut" alt={c.heroAlt} sijainti="50% 60%" murut={<PageBreadcrumb nimi={c.breadcrumbPage} />} ylarivi={pilkuin(c.adBadge, lang)} otsikko={sido(c.h1)} johdanto={c.lead}>
          <a href="#resorts" className="ev-nappi ev-nappi--teko">{c.bookLabel}<Nuoli suunta="alas" /></a>
        </Ylaosa>

        {/* Kohteet heti yläosan alla: päivät, sijainti, lentoasema ja huonetyyppi, ja jokaisella rivillä linkki kohteen omaan sivuun. */}
        <section id="resorts" className="ev-osio st-etu st-osa">
          <div className="ev-sisus">
            <div className="st-hotellikortti">
              <div className="st-hotellikortti-otsake">
                <h2>{sido(c.tableH2)}</h2>
                <p>{c.tableIntro}</p>
              </div>
              <StayDateBar value={valitutPaivat} onChange={setDates} />
              <Vertailu
                otsikot={[c.tableHeaders.name, c.tableHeaders.area, c.tableHeaders.airport, c.tableHeaders.feature, ...(hasPrice ? [c.priceHeader!] : [])]}
                palstat={hasPrice ? '1.15fr 1fr 1fr 1.4fr .8fr auto' : '1.15fr 1fr 1fr 1.6fr auto'}
                rivit={rows.map((key) => {
                  const r = c.rows[key]!
                  const b = PROPERTY_BOOKING[key]!
                  const sid = `${sidPrefix}_${b.slug}`
                  const href = propertyLodgingLink(b, sid, lang, dates)
                  return {
                    nimi: r.name,
                    solut: [r.area, r.airport, r.feature, ...(hasPrice ? [r.price] : [])],
                    linkki: <a href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', sid, href)} aria-label={bookAria(lang, c.bookLabel, r.name)}>{c.bookLabel}<Nuoli suunta="ulos" /></a>,
                  }
                })}
              />
            </div>
            <p className="st-pieni mt-3">{c.tableNote}</p>
            <AffiliateDisclosure variant="compact" className="mt-1" />
          </div>
        </section>

        <Osio otsikko={c.typesH2} johdanto={c.typesIntro}>
          <div className="st-ruudukko st-tekstikortit">
            {c.typeCards.map((card) => (
              <article key={card.title} className="ev-kortti">
                <div className="ev-kortti-teksti">
                  <h3>{card.title}</h3>
                  <p className="st-kausi">{card.tagline}</p>
                  <p>{sidoLuvut(card.body)}</p>
                  <p className="st-kortti-tieto">{sidoLuvut(card.forWho)}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="st-paneeli mt-3 sm:mt-5">
            <div className="st-teksti">
              <p><RikasTeksti osat={c.typesNote} to={to} /></p>
              <p>{sidoLuvut(c.kidsNote)}</p>
              {ICE_LINK[lang] && <p>{ICE_LINK[lang]!.lead}<Link to={to('/ice-hotels')}>{ICE_LINK[lang]!.label}</Link></p>}
            </div>
          </div>
        </Osio>

        <Paneeli otsikko={c.seasonEyebrow} pikku={c.seasonH2}>
          <div className="st-teksti st-teksti--palstat">{c.seasonBody.map((p) => <p key={p}>{sidoLuvut(p)}</p>)}</div>
        </Paneeli>

        {(Object.keys(AREA_SEARCH) as (keyof typeof AREA_SEARCH)[]).map((id) => {
          const area = c.areas[id]
          const ctaSid = `${sidPrefix}_${AREA_SEARCH[id].slug}`
          const ctaHref = buildAffiliateUrl({
            partner: 'hotels',
            sid: ctaSid,
            destination: AREA_SEARCH[id].destination,
            lang,
            query: { checkin: dates.checkin, checkout: dates.checkout, adults: dates.adults },
          })
          const kuva = korttikuva(AREA_SEARCH[id].kuva)
          return (
            <Osio key={id}>
              <div className="st-paneeli st-paneeli--jako st-paneeli--kuva">
                <div>
                  <div className="st-paneeli-otsake">
                    <h2><Pari aihe={area.title} lause={area.eyebrow} /></h2>
                    <p className="st-teksti">{sidoLuvut(area.intro)}</p>
                  </div>
                  <ul className="st-pallot">{area.properties.map((p) => <li key={p.name}><strong>{p.name}</strong><br />{sidoLuvut(p.body)}</li>)}</ul>
                  {area.outro && <div className="st-teksti mt-5"><p>{sidoLuvut(area.outro)}</p></div>}
                  <div className="st-kohdat-linkit">
                    <a href={ctaHref} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', ctaSid, ctaHref)} className="ev-nappi">{area.ctaLabel}<Nuoli suunta="ulos" /></a>
                    {area.guideLinks.map((g) => <Link key={g.to} to={to(g.to)} className="ev-linkki">{g.label}<Nuoli /></Link>)}
                  </div>
                </div>
                <OsaKuva kuva={kuva} alt={kuvanPaikka(kuva.src, lang) ?? area.title} />
              </div>
            </Osio>
          )
        })}

        <Paneeli otsikko={c.questionsH2} pikku={c.questionsEyebrow} johdanto={c.questionsIntro}><Askeleet kohdat={c.questions} /></Paneeli>

        {/* Igloo nights + a cabin week (en/de) */}
        {c.cabinCombo && (
          <Paneeli otsikko={c.cabinCombo.h2} pikku={c.cabinCombo.eyebrow} johdanto={c.cabinCombo.body}>
            <Link to={to('/cabins')} className="ev-nappi">{c.cabinCombo.linkLabel}<Nuoli /></Link>
          </Paneeli>
        )}

        <Paneeli otsikko={c.accessH2} pikku={c.accessEyebrow}>
          <div className="st-teksti st-teksti--palstat">{c.access.map((p, i) => <p key={i}><RikasTeksti osat={p} to={to} /></p>)}</div>
        </Paneeli>

        <Paneeli otsikko={c.itinerariesH2} pikku={c.itinerariesEyebrow} johdanto={c.itinerariesIntro}>
          <ul className="st-pallot st-palstat">{c.itineraries.map((m) => <li key={m.title}><strong>{m.title}</strong><br />{m.body}</li>)}</ul>
        </Paneeli>

        <Paneeli otsikko={c.inclusionsH2} pikku={c.inclusionsEyebrow}>
          <div className="st-teksti">{c.inclusionsBody.map((p) => <p key={p}>{sidoLuvut(p)}</p>)}</div>
          <Askeleet kohdat={c.inclusions} />
          <div className="st-teksti"><p>{c.inclusionsNote}</p></div>
        </Paneeli>

        <Paneeli otsikko={c.bookingH2} pikku={c.bookingEyebrow} johdanto={c.bookingIntro}>
          <Jaksot rivit={c.bookingRows} />
          <div className="st-teksti"><p><RikasTeksti osat={c.bookingOutro} to={to} /></p></div>
        </Paneeli>

        <Paneeli otsikko={c.cloudyH2} pikku={c.cloudyEyebrow} johdanto={c.cloudyIntro}>
          <Askeleet kohdat={c.cloudy} />
          <div className="st-teksti"><p><RikasTeksti osat={c.cloudyOutro} to={to} /></p></div>
        </Paneeli>

        <Osio>
          <div className="st-paneeli st-kehotus">
            <div>
              <h2>{sido(c.ctaH2)}</h2>
              <p>{c.ctaBody}</p>
            </div>
            <div className="st-napit">
              <Link to={to('/when-to-go')} className="ev-nappi ev-nappi--teko">{c.ctaPrimary}<Nuoli /></Link>
              <Link to={to('/property-types')} className="ev-nappi ev-nappi--toinen">{c.ctaSecondary}<Nuoli /></Link>
            </div>
          </div>
          <p className="st-pieni mt-4">{c.checkedNote}</p>
        </Osio>

        <Newsletter />
      </div>
    </>
  )
}
