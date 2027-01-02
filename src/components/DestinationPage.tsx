import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from './SEO'
import Newsletter from './Newsletter'
import PageBreadcrumb from './PageBreadcrumb'
import AffiliateDisclosure from './AffiliateDisclosure'
import PartnerStayAd from './PartnerStayAd'
import OtsoMainos from './HahmoMainos'
import FeaturedPartnerSlot from './FeaturedPartnerSlot'
import EditorsPickChip from './EditorsPickChip'
import GoogleRatingRow from './GoogleRatingRow'
import { KuvanTekija } from './KuvienTekijat'
import { DESTINATION_PLACEMENT, FEATURED_PARTNERS } from '../data/adSlots'
import { useArviot } from '../data/arviot'
import { PROPERTIES, propertyForQuery, bestGoogleRated, editorialPickNote } from '../data/properties'
import { bookingForQuery } from '../data/propertyBooking'
import { kuvanPaikka } from '../data/photoCredits'
import { kohdekuva, YLAKUVAT, ylakuvaKortissa, type Korttikuva, type YlakuvaTunnus } from '../data/kuvat'
import { useCopy as useChrome } from '../locales/copy'
import { buildHotelSearchWithDates, buildAffiliateUrl, propertyLodgingLink, CABINS_API, type LomarengasArea } from '../lib/affiliate'
import StayDateBar from './StayDateBar'
import { useMatkapaivat } from '../lib/matkapaivat'
import { kentanNimi, kentat } from '../lib/kentat'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath, pick, type Lang } from '../i18n/useLang'
import { useCopy } from '../i18n/useCopy'
import { preloadLazyCopy } from '../i18n/lazyCopy'
import enCopy from './DestinationPage.copy.en'
import type { Copy } from './DestinationPage.copy.types'
import SemboUkCodeStrip from './SemboUkCodeStrip'
import { KuvaLinkki, Nuoli, OsaKuva, Osio, Pari, Ylaosa } from './osat/osat'
import { sidoLuvut, luettelo, pilkuin, rivit, sido } from './osat/apu'

export interface DestinationAnchor {
  name: string
  href?: string
  propertyQuery?: string
  sid: string
  note?: string
}

// Ad deep-link targets per destination — the partner ads must never land on a
// partner's generic front page (Vesa 2026-08-09). Cars: the destination's own
// airport results (RVN is the network floor default). Lomarengas: the area's
// cottage-search listing; Inari/Rovaniemi fall back to the all-Lapland search.
const CARS_PICKUP_FOR: Record<string, string> = {
  levi: 'KTT',
  yllas: 'KTT',
  saariselka: 'IVL',
  inari: 'IVL',
  rovaniemi: 'RVN',
  ruka: 'KAO',
  'pyha-luosto': 'RVN',
}
const LOMARENGAS_AREA_FOR: Record<string, LomarengasArea> = {
  levi: 'levi',
  yllas: 'yllas',
  saariselka: 'saariselka',
  ruka: 'ruka',
}

export interface TransportRow {
  mode?: 'plane' | 'bus' | 'car' | 'train'
  label: string
  detail: string
}

/**
 * Ecosystem deep-link rendered as a "Read more" link on a highlight card.
 * Keyed by highlight index (order is identical across locales).
 * The per-locale URL prefix is injected automatically between base and path.
 */
export interface HighlightLink {
  /** Origin without trailing slash, e.g. 'https://laplandchristmas.com' */
  base: string
  /** Path after the locale prefix, e.g. '/santa-village'. Defaults to '/'. */
  path?: string
}

/**
 * Optional long-form buying-guide block, rendered between OVERVIEW and
 * HIGHLIGHTS. Added 2026-08-15 for the ES Rovaniemi cabin expansion (brief
 * `cabañas en rovaniemi`); any locale that provides `guide` gets the section,
 * all others render exactly as before.
 */
export interface GuideSection {
  h3: string
  paras: string[]
  bullets?: string[]
  table?: { head: string[]; rows: string[][]; note?: string }
  links?: { label: string; href: string; external?: boolean }[]
  cta?: { kind: 'hotels' | 'cars'; label: string; sid: string; destination: string; note?: string }
}
export interface DestinationGuide {
  eyebrow: string
  h2: string
  intro: string
  sections: GuideSection[]
  footnote?: string
}

/** Translatable body content per language. */
export interface DestinationBody {
  /**
   * Optional per-locale hero H1 override (defaults to the destination name).
   * Rendered at a reduced size when set — used when a locale targets a longer
   * keyword phrase than the bare city name.
   */
  heroH1?: string
  /** Hero tagline, just under the H1. */
  tagline: string
  /** Overview prose (whitespace-pre-line). */
  description: string
  facts: { label: string; value: string }[]
  highlights: { title: string; body: string }[]
  /** Whitespace-pre-line. */
  whenToGo: string
  /** Whitespace-pre-line. */
  howToGet: string
  stayTypes: string[]
  anchorProperties?: DestinationAnchor[]
  /**
   * Named hotels grouped by area (Rovaniemi since 22.10.2026, tehtävä D). Rendered in the same
   * "where to stay" panel above `anchorProperties`, which then carries only the city-search row.
   */
  anchorGroups?: { title: string; items: DestinationAnchor[] }[]
  /** Lead line of the "where to stay" panel when the page has its own (else the shared chrome line). */
  anchorIntro?: string
  transport?: TransportRow[]
  guide?: DestinationGuide
  dayPlan?: { day: string; title: string; body: string }[]
  carRental?: {
    href: string
    sid: string
    airport: string
    blurb?: string
  }
  siblings: { name: string; href: string; blurb: string }[]
  seoTitle: string
  seoDescription: string
}

export interface DestinationPageProps {
  slug: string
  name: string
  /** Yläosan kuva (data/kuvat.ts). Tekijä ja lisenssi ovat alaosan luettelossa. */
  hero: YlakuvaTunnus
  /**
   * Region line for a destination outside Lapland (Ruka is in Kuusamo, North Ostrobothnia, 22.10.2026): replaces
   * "Finnish Lapland" in the hero, the image alt text and the structured data. `schema` is the English region name.
   */
  region?: { label: Partial<Record<Lang, string>>; schema: string }
  /** Place sent to the hotel search when the page name is not one place (Pyhä–Luosto: the Worker finds no Sembo area for it). */
  searchName?: string
  seoKeywords: string[]
  /** Per-language body content. Locales beyond en/fi fall back to en when omitted. */
  body: {
    en: DestinationBody
    fi: DestinationBody
    de?: DestinationBody
    ja?: DestinationBody
    es?: DestinationBody
    'pt-BR'?: DestinationBody
    'zh-CN'?: DestinationBody
    ko?: DestinationBody
    fr?: DestinationBody
    it?: DestinationBody
    nl?: DestinationBody
    sv?: DestinationBody
  }
  /**
   * Our own story from the place, linked under the sample itinerary (Inari 24.10.2026, Vesa: "eikö tästä voisi olla
   * artikkeliin linkki, lue miltä inarissa tuntui olla"). `path` is the hub blog path; the language prefix is added here.
   */
  dayPlanStory?: {
    path: string
    image: string
    srcSet?: string
    place: string
    text: Record<Lang, { eyebrow: string; title: string; cta: string; note?: string }>
  }
  /** Optional ecosystem cross-links per highlight card, keyed by highlight index. */
  highlightLinks?: Record<number, HighlightLink>
}

/** URL prefix per locale on ecosystem sister sites (en lives at root). */
const ecoPrefix: Record<Lang, string> = {
  'en': '',
  'fi': '/fi',
  'de': '/de',
  'ja': '/ja',
  'es': '/es',
  'pt-BR': '/br',
  'zh-CN': '/cn',
  'ko': '/kr',
  'fr': '/fr',
  'it': '/it',
  'nl': '/nl',
  'sv': '/sv',
}

/**
 * Numbers never break from their thousands group or unit (Vesa 24.10.2026: "1 040 / km²" on two lines made the
 * Inari page look careless). Applied at render to the prose and facts of every destination page in all languages,
 * so the 7 pages × 12 locales do not each need hand-placed no-break spaces. CJK text has no such spaces.
 */
const NB_GROUP = /(\d)[ \u202F](?=\d{3}(?!\d))/g
const NB_UNIT = /(\d) (?=(?:km²|km|m²|m|cm|min|h|kg|°C|°|%|€)(?![A-Za-zÀ-ÿ]))/g
const nb = (t: string) => sidoLuvut(t.replace(NB_GROUP, '$1\u00A0').replace(NB_UNIT, '$1\u00A0'))

/** Kohteen oma korttikuva: johdannon vieressä ja muiden sivujen "Muut kohteet" -korteissa. */
/** Saapumisohjeen rivit, joiden tieto ei ole kulkuvälineiden riveillä: Ylläkselle myös Rovaniemen kautta, autolla eteenpäin, vuokra-auton tarve. */
const OMAT_SAAPUMISRIVIT: Record<string, number[]> = { yllas: [1], rovaniemi: [2], saariselka: [2], inari: [1, 2] }
const KORTTIKUVA: Record<string, Korttikuva> = {
  '/destinations/levi': kohdekuva('levi'),
  '/destinations/yllas': kohdekuva('yllas'),
  '/destinations/ruka': kohdekuva('ruka'),
  '/destinations/pyha-luosto': kohdekuva('pyha-luosto'),
  '/destinations/rovaniemi': kohdekuva('rovaniemi'),
  '/destinations/saariselka': kohdekuva('saariselka'),
  '/destinations/inari': kohdekuva('inari'),
  '/glass-igloos': ylakuvaKortissa('lasi-iglut'),
  '/iglumajoitus': ylakuvaKortissa('iglut'),
  '/ice-hotels': ylakuvaKortissa('jaahotellit'),
}

/**
 * Destination pages that exist on laplandactivities.fi (/destinations/:slug,
 * verified live). Missing slugs fall back to the front page.
 */
const activitiesDestSlug: Record<string, string> = {
  yllas: 'yllas',
  levi: 'levi',
  saariselka: 'saariselka',
  rovaniemi: 'rovaniemi',
  inari: 'inari',
}

/**
 * Matching resort page on laplandskiresorts.com (/resort/:slug, verified live).
 * Rovaniemi maps to Ounasvaara, the city's own resort. Inari has no resort,
 * so it falls back to the front page.
 */
const skiResortSlug: Record<string, string> = {
  yllas: 'yllas',
  levi: 'levi',
  saariselka: 'saariselka',
  rovaniemi: 'ounasvaara',
}



const loaders: Record<Lang, () => Promise<{ default: Copy }>> = {
  'en': () => import('./DestinationPage.copy.en'),
  'fi': () => import('./DestinationPage.copy.fi'),
  'de': () => import('./DestinationPage.copy.de'),
  'ja': () => import('./DestinationPage.copy.ja'),
  'es': () => import('./DestinationPage.copy.es'),
  'pt-BR': () => import('./DestinationPage.copy.ptBR'),
  'zh-CN': () => import('./DestinationPage.copy.zhCN'),
  'ko': () => import('./DestinationPage.copy.ko'),
  'fr': () => import('./DestinationPage.copy.fr'),
  'it': () => import('./DestinationPage.copy.it'),
  'nl': () => import('./DestinationPage.copy.nl'),
  'sv': () => import('./DestinationPage.copy.sv'),
}

const cache: Partial<Record<Lang, Copy>> = {}
preloadLazyCopy(cache, loaders)

const CABIN_PAGE_LABEL: Partial<Record<string, string>> = {
  fi: 'Kaikki alueen vuokramökit',
  en: 'All rental cabins in the area',
  de: 'Alle Ferienhäuser der Region',
  ja: 'このエリアの全コテージ',
  es: 'Todas las cabañas de la zona',
  'pt-BR': 'Todas as cabanas da região',
  'zh-CN': '該地區全部木屋',
  ko: '지역 코티지 전체 목록',
  fr: 'Tous les chalets de la région',
  it: 'Tutti gli chalet della zona',
  nl: 'Alle huisjes in het gebied',
  sv: 'Alla stugor i området',
}
const CABIN_PAGE_AREA: Partial<Record<string, string>> = { levi: 'levi', yllas: 'yllas', saariselka: 'saariselka', rovaniemi: 'rovaniemi', inari: 'inari', ruka: 'ruka', 'pyha-luosto': 'pyha-luosto' }

/** Kohteen nimi japaniksi, koreaksi ja perinteisellä kiinalla, samat kuin otsikoissa (H1). Muilla kielillä nimi on sivun omassa muodossa. */
const NIMI: Partial<Record<Lang, Record<string, string>>> = {
  ja: { levi: 'レヴィ', yllas: 'ユッラス', ruka: 'ルカ', 'pyha-luosto': 'ピュハとルオスト', rovaniemi: 'ロヴァニエミ', saariselka: 'サーリセルカ', inari: 'イナリ' },
  ko: { levi: '레비', yllas: '윌래스', ruka: '루카', 'pyha-luosto': '퓌해·루오스토', rovaniemi: '로바니에미', saariselka: '사리셀카', inari: '이나리' },
  'zh-CN': { levi: '萊維', yllas: '於拉斯', ruka: '魯卡', 'pyha-luosto': '皮哈與盧奧斯托', rovaniemi: '羅瓦涅米', saariselka: '薩利色爾卡', inari: '伊納里' },
}

const NAYTA_KAIKKI: Record<Lang, string> = {
  en: 'Show all {n} places to stay', fi: 'Näytä kaikki {n} majoitusta', de: 'Alle {n} Unterkünfte anzeigen', ja: '全{n}軒を表示', es: 'Ver los {n} alojamientos', 'pt-BR': 'Ver as {n} hospedagens',
  'zh-CN': '顯示全部{n}間住宿', ko: '숙소 {n}곳 모두 보기', fr: 'Voir les {n} hébergements', it: 'Mostra tutti i {n} alloggi', nl: 'Toon alle {n} accommodaties', sv: 'Visa alla {n} boenden',
}
/** Luvun näkyvä muoto: aseman nimi, ja "41 · 22" lukijan kielen ja-sanalla ("41 ja 22"), koska välipistettä ei käytetä teksteissä. */
const luvunMuoto = (arvo: string, lang: Lang) => {
  const osat = arvo.split(' · ')
  const teksti = osat.length > 1 ? new Intl.ListFormat(lang === 'zh-CN' ? 'zh-Hant' : lang, { type: 'conjunction' }).format(osat) : arvo
  return teksti.replace(/^(KTT|RVN|IVL|KAO)(?=[\s\u00a0,，\d])/, (k) => kentanNimi(k, lang))
}

export default function DestinationPage(p: DestinationPageProps) {
  const lang = useLang()
  const tuoreet = useArviot()
  const to = useLocalePath()
  // /cabins/<area> inventory pages: every site language since 19.10.2026 (fi/en/de 16.9.2026, Inari 17.10.).
  const cabinPageHref = CABIN_PAGE_LABEL[lang] && CABIN_PAGE_AREA[p.slug] ? to(`/cabins/${CABIN_PAGE_AREA[p.slug]}`) : null
  const ui = useCopy<Copy>(enCopy, loaders, cache)
  const nimi = NIMI[lang]?.[p.slug] ?? p.name
  // One real cabin of this destination from the site's Lomarengas list (same file as /cabins/<area>), for the cabin ad.
  // 🔴 The photo comes from the Worker's daily index (/_cabins?ids=), not from the stored URL: Channable re-issues every
  // templated image, and on 1.11.2026 the stored 17.10. URLs answered 404 on all 7 destination pages (broken image in
  // the ad). Same source as /cabins/<area> (CabinArea.tsx). No fresh photo ⇒ the card renders without the photo column.
  const [cabinPhoto, setCabinPhoto] = useState<{ src: string } | null>(null)
  const [valitutPaivat, setStayDates, stayDates] = useMatkapaivat()
  const [kaikkiHotellit, setKaikkiHotellit] = useState(false)
  /** Teksti, jossa lentoasema on nimellä eikä koodilla (SAANNOT 129). */
  const kt = (t: string) => nb(kentat(t, lang))
  useEffect(() => {
    const area = CABIN_PAGE_AREA[p.slug]
    if (!area) return
    let alive = true
    import(`../data/cabins/${area}.json`).then(async (m: { default: { cabins: { id: string; name: string; place: string; stars: number | null; section?: string }[] } }) => {
      const all = m.default.cabins
      const pool = [...all.filter((c) => c.section !== 'far' && (c.stars ?? 0) >= 4), ...all].slice(0, 24)
      const r = await fetch(`${CABINS_API}?ids=${pool.map((c) => c.id).join(',')}`)
      if (!r.ok) return
      const d = (await r.json()) as { cabins?: { id: string; img?: string }[] }
      const fresh = new Map((d.cabins || []).map((c) => [String(c.id), c.img]))
      const best = pool.find((c) => fresh.get(String(c.id)))
      if (alive && best) setCabinPhoto({ src: fresh.get(String(best.id))! })
    }).catch(() => {})
    return () => { alive = false }
  }, [p.slug])
  const regionLabel = p.region ? (p.region.label[lang] ?? p.region.label.en ?? ui.finnishLapland) : ui.finnishLapland
  // Sub-ids are snake_case (Worker convention); the URL slug of Pyhä–Luosto has a hyphen.
  const sidSlug = p.slug.replace(/-/g, '_')
  const featuredPlacement = DESTINATION_PLACEMENT[p.slug]
  const soldFeatured = featuredPlacement ? FEATURED_PARTNERS[featuredPlacement] != null : false
  const b = pick(
    lang,
    p.body.en,
    p.body.fi,
    p.body.de ?? p.body.en,
    p.body.ja ?? p.body.en,
    p.body.es ?? p.body.en,
    p.body['pt-BR'] ?? p.body.en,
    p.body['zh-CN'] ?? p.body.en,
    p.body.ko ?? p.body.en,
    p.body.fr ?? p.body.en,
    p.body.it ?? p.body.en,
    p.body.nl ?? p.body.en,
    p.body.sv ?? p.body.en,
  )
  const searchUrl = buildHotelSearchWithDates(
    `${p.searchName ?? p.name}, Finland`,
    `destination_${sidSlug}`,
    lang,
    stayDates.checkin,
    stayDates.checkout,
    stayDates.adults,
  )
  const pfx = ecoPrefix[lang]
  const chrome = useChrome()

  /**
   * The earned editorial pick for this destination's "Where to stay" list.
   * EARNED, NOT FOR SALE — the sellable thing on this surface is the
   * Esittelykumppani slot at the head of the list (`FeaturedPartnerSlot`).
   *
   * Derived from real Google review data (`bestGoogleRated`), so it is `null`
   * — no chip at all — whenever the page names fewer than two properties with
   * a rating that clears both thresholds. If a destination page shows no chip,
   * that is the correct outcome and not a bug to route around: there is no
   * field to be top of. Do not paper over it with a hand-picked winner.
   *
   * Levi and Ylläs were exactly that case until 2026-07-26, for the wrong
   * reason: each named a chain or chain-plus-region label instead of a real
   * hotel, so only one anchor per page resolved to an identifiable business.
   * Fixing the copy (see the exclusion block in `src/data/properties.ts`) gave
   * both pages a real field and the chip returned on its own. The lesson is
   * that a missing chip is worth reading as a signal about the copy.
   *
   * `anchorProperties` also contains city-search rows ("All Levi
   * accommodation"); `propertyForQuery` returns null for those, and
   * `bestGoogleRated` drops them.
   */
  const paras = (registry: typeof PROPERTIES) => bestGoogleRated(
    [...(b.anchorGroups ?? []).flatMap((g) => g.items), ...(b.anchorProperties ?? [])]
      .map((a) => propertyForQuery(a.propertyQuery ?? a.name, registry)),
  )
  // Jos viikkotieto vaihtaisi sivun parhaan, merkki siirtyisi kortista toiseen kesken latauksen. Silloin sivu pitää tiedoston luvut, ja
  // seuraava rakennus tuo uudet luvut ja uuden parhaan yhtä aikaa.
  const arviot = paras(tuoreet)?.name === paras(PROPERTIES)?.name ? tuoreet : PROPERTIES
  const editorsPick = paras(arviot)
  const pickNote = editorialPickNote(chrome.editorial, editorsPick, lang)

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      // No destinations index page exists, so the breadcrumb is 2-level. Google
      // requires `item` on every ListItem except the last, so a middle crumb
      // without `item` is flagged as an error, we drop it instead.
      { '@type': 'ListItem', position: 1, name: ui.breadcrumbHome, item: 'https://laplandstays.com/' },
      { '@type': 'ListItem', position: 2, name: p.name, item: `https://laplandstays.com/destinations/${p.slug}` },
    ],
  }

  const touristDestinationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: `${p.name}, ${regionLabel}`,
    description: b.seoDescription,
    url: `https://laplandstays.com/destinations/${p.slug}`,
    image: `https://laplandstays.com${YLAKUVAT[p.hero].src}`,
    geo: { '@type': 'GeoCoordinates', addressCountry: 'FI' },
    touristType: lang === 'fi'
      ? 'Luksusmajoituksen matkailijat, revontulien metsästäjät, perheet, pariskunnat'
      : lang === 'de'
        ? 'Luxus-Unterkunftsreisende, Polarlicht-Jäger, Familien, Paare'
        : lang === 'ja'
          ? '高級宿泊施設の旅行者、オーロラハンター、家族連れ、カップル'
          : lang === 'ko'
            ? '럭셔리 숙박 여행자, 오로라 헌터, 가족 여행객, 커플'
            : lang === 'fr'
              ? "Voyageurs en hébergement de luxe, chasseurs d'aurores, familles, couples"
              : lang === 'it'
                ? 'Viaggiatori di alloggi di lusso, cacciatori di aurore, famiglie, coppie'
                : lang === 'nl'
                  ? 'Reizigers in luxe accommodaties, aurora-jagers, gezinnen, stellen'
                  : lang === 'sv'
                    ? 'Resenärer på lyxboende, norrskensjägare, familjer, par'
                    : 'Luxury accommodation travellers, aurora hunters, families, couples',
  }

  const cityJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'City',
    name: p.name,
    url: `https://laplandstays.com/destinations/${p.slug}`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'FI',
      addressRegion: p.region?.schema ?? 'Lapland',
      addressLocality: p.name,
    },
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: `${p.region?.schema ?? 'Lapland'}, Finland`,
    },
  }

  /** "Kaikki alueen majoitukset" on valmis hakulinkki: lisää siihen valitut päivät ja vieraat kuten hotellien omiin linkkeihin. */
  const paivilla = (href: string): string => {
    const u = new URL(href)
    if (!u.pathname.endsWith('/go/hotels')) return href
    for (const [avain, arvo] of Object.entries({ checkin: stayDates.checkin, checkout: stayDates.checkout, adults: stayDates.adults })) if (arvo) u.searchParams.set(avain, String(arvo))
    return u.toString()
  }

  /** One named-property row of the "where to stay" list (flat list and area groups share it). */
  const renderAnchor = (a: DestinationAnchor) => {
    // A named property gets its OWN booking page via the partner's property id; `?ss=` carries the TOWN. Rows with an explicit
    // `href` are the city-search row, and a query that is not in the registry keeps the old city behaviour rather than guessing an id.
    const booking = a.href ? null : bookingForQuery(a.propertyQuery ?? a.name)
    const finalHref = a.href ? paivilla(a.href) : (booking
      ? propertyLodgingLink(booking, a.sid, lang, stayDates)
      : buildAffiliateUrl({
        partner: 'hotels',
        sid: a.sid,
        destination: a.propertyQuery ?? a.name,
        lang,
        query: { checkin: stayDates.checkin, checkout: stayDates.checkout, adults: stayDates.adults },
      }))
    // Registry lookup by the affiliate search string the card already carries. `null` for city-search rows ("All Levi accommodation")
    // and for names that do not identify a single business — those simply show no rating.
    const prop = propertyForQuery(a.propertyQuery ?? a.name, arviot)
    const isPick = editorsPick !== null && prop === editorsPick
    // The rating is its own link to Google's review list, so it sits beside the booking link (an <a> cannot nest), right under the name. The booking link covers the whole row. It renders on EVERY
    // rated row, not only the winner: "highest rated on this page" is checkable only if the reader sees the numbers it beat.
    return (
      <li key={a.name} className={a.href ? 'st-hotelli st-hotelli--kaikki' : 'st-hotelli'}>
        <a href={finalHref} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', a.sid, finalHref)}>
          <b>{a.name}</b>
          <Nuoli suunta="ulos" />
        </a>
        <GoogleRatingRow property={prop} />
        {(isPick || a.note) && (
          <div className="st-hotelli-lisa">
            {isPick && <EditorsPickChip label={chrome.editorial.pickLabel} reason={chrome.editorial.pickReason} note={pickNote && pilkuin(pickNote, lang)} />}
            {a.note && <p>{nb(a.note)}</p>}
          </div>
        )}
      </li>
    )
  }
  // Toimituksen valinta johtaa listaa (Vesa 2026-08-09: "jos toimituksen valinta on tehty, miksi se ei ole ekana?").
  const anchors = (() => {
    const list = b.anchorProperties ?? []
    if (!editorsPick) return list
    const i = list.findIndex((x) => propertyForQuery(x.propertyQuery ?? x.name, arviot) === editorsPick)
    return i > 0 ? [list[i], ...list.slice(0, i), ...list.slice(i + 1)] : list
  })()
  const hasAnchors = (b.anchorGroups?.length ?? 0) > 0 || anchors.length > 0
  /** Pitkästä listasta näkyy puhelimella ensin alku, ja nappi avaa loput. Rivit ovat aina sivun koodissa (SAANNOT 53). */
  const hotelleja = [...(b.anchorGroups?.flatMap((g) => g.items) ?? []), ...anchors].filter((a) => !a.href).length
  const pitkaLista = hotelleja > 8 && !kaikkiHotellit
  const overviewPhoto = KORTTIKUVA[`/destinations/${p.slug}`]
  /** Saapumisohjeesta näkyvät vain rivit, joita kulkuvälineiden rivit eivät jo kerro (SAANNOT 78). Rivit ovat samassa järjestyksessä joka kielellä. */
  const saapumisohje = rivit(kt(b.howToGet)).filter((_, i) => (b.transport?.length ?? 0) === 0 || (OMAT_SAAPUMISRIVIT[p.slug] ?? []).includes(i))

  /** Sivun osiot etukortin linkeissä samassa järjestyksessä kuin sivulla. */
  const osiot = [
    hasAnchors && { id: 'stay', nimi: ui.anchorEyebrow },
    { id: 'highlights', nimi: ui.highlightsEyebrow },
    { id: 'when', nimi: ui.whenToGoEyebrow },
    { id: 'getting-there', nimi: ui.gettingThereEyebrow },
    (b.dayPlan?.length ?? 0) > 0 && { id: 'itinerary', nimi: ui.sampleItinerary },
  ].filter((o): o is { id: string; nimi: string } => Boolean(o))

  const muutKohteet = [
    { slug: 'levi', label: chrome.nav.levi }, { slug: 'yllas', label: chrome.nav.yllas }, { slug: 'ruka', label: chrome.nav.ruka },
    { slug: 'pyha-luosto', label: chrome.nav.pyhaLuosto }, { slug: 'rovaniemi', label: chrome.nav.rovaniemi },
    { slug: 'saariselka', label: chrome.nav.saariselka }, { slug: 'inari', label: chrome.nav.inari },
  ].filter((d) => d.slug !== p.slug && !b.siblings.some((x) => x.href.replace(/\/+$/, '').split('/').pop() === d.slug))

  return (
    <>
      <SEO
        title={b.seoTitle}
        description={b.seoDescription}
        canonicalPath={`/destinations/${p.slug}`}
        keywords={p.seoKeywords}
        jsonLd={[breadcrumbJsonLd, touristDestinationJsonLd, cityJsonLd]}
      />

      <div className="st-sivu">
        {/* The shared 2-level trail matches the BreadcrumbList JSON-LD; it is the ONLY visible breadcrumb. */}
        <Ylaosa kuva={p.hero} alt={kuvanPaikka(YLAKUVAT[p.hero].src, lang) ?? `${nimi}, ${regionLabel}`} murut={<PageBreadcrumb />} ylarivi={regionLabel} otsikko={sido(b.heroH1 ?? nimi)} johdanto={nb(b.tagline)}>
          {/* Päänappi vie sivun omaan majoituslistaan, varauspalvelun hintahaku on toisena (SAANNOT 137) */}
          {hasAnchors && <a href="#stay" className="ev-nappi ev-nappi--teko">{ui.findCabinH3(nimi)}<Nuoli suunta="alas" /></a>}
          <a href={searchUrl} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', `destination_overview_${sidSlug}`, searchUrl)} className={hasAnchors ? 'ev-nappi st-nappi-reuna' : 'ev-nappi ev-nappi--teko'}>{ui.seePricesIn(nimi)}<Nuoli suunta="ulos" /></a>
        </Ylaosa>

        {/* ETUKORTTI: kohteen luvut ja sivun osiot. Osa arvoista on lauseita ("Kulkee kaupungin läpi"), joten kaikki neljä ovat samaa,
            rivittyvää kokoa kaikilla 12 kielellä. Lentoasema on nimellä eikä lyhenteellä (SAANNOT 129). */}
        <section className="ev-osio st-etu">
          <div className="ev-sisus">
            <div className="st-etukortti">
              <dl className="st-tunnusluvut st-tunnusluvut--kohde">
                {b.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd className="st-lause">{nb(luvunMuoto(f.value, lang))}</dd>
                  </div>
                ))}
              </dl>
              <nav className="st-valinnat st-valinnat--rivi" aria-label={ui.overviewEyebrow}>
                {osiot.map((o) => <a key={o.id} href={`#${o.id}`}>{o.nimi}<Nuoli suunta="alas" /></a>)}
              </nav>
            </div>
          </div>
        </section>

        {/* MYYTY Esittelykumppani johdannon jälkeen (23.10.2026, Visit Inari). Maksettu mainos ei saa jäädä seitsemän näytöllisen
            syvyyteen (feedback_oma_mainos_nakyvaan_kohtaan 20.10.). Tyhjä paikka on majoituslistan alla (Vesa 2026-08-09). */}
        {soldFeatured && <Osio><FeaturedPartnerSlot placement={featuredPlacement} locale={lang} cardLayout /></Osio>}

        {/* MISSÄ MAJOITTUA: sivuston aihe, joten heti etukortin jälkeen (SAANNOT 137). */}
        {hasAnchors && (
          <Osio id="stay" otsikko={ui.whereToStayH2(nimi)} johdanto={b.anchorIntro ?? ui.anchorLead}>
            <SemboUkCodeStrip lang={lang} surface={`destination_${sidSlug}`} className="mb-5" />
            <div className={`st-hotellikortti${pitkaLista ? ' st-hotellikortti--lyhyt' : ''}`}>
              <StayDateBar value={valitutPaivat} onChange={setStayDates} />
              {/* Hotellit alueittain (Rovaniemi 22.10.2026, tehtävä D): ryhmän otsikko ja samat rivit. */}
              {b.anchorGroups?.map((g) => (
                <div key={g.title}>
                  <h3 className="st-rivikortti-nauha">{g.title}</h3>
                  <ul className="st-hotellit">{g.items.map(renderAnchor)}</ul>
                </div>
              ))}
              {pitkaLista && (
                <button type="button" className="st-nayta-kaikki" onClick={() => setKaikkiHotellit(true)}>{NAYTA_KAIKKI[lang].replace('{n}', String(hotelleja))}<Nuoli suunta="alas" /></button>
              )}
              {anchors.length > 0 && <ul className="st-hotellit">{anchors.map(renderAnchor)}</ul>}
            </div>
            <AffiliateDisclosure variant="compact" className="mt-3" />
            {!soldFeatured && <div className="mt-5"><FeaturedPartnerSlot placement={DESTINATION_PLACEMENT[p.slug]} locale={lang} /></div>}
          </Osio>
        )}

        {/* GUIDE — optional per-locale long-form buying guide (2026-08-15). Renders only when the active locale's body provides `guide`.
            Links resolve via to() for own-site paths and plain hrefs for absolute network URLs. CTAs route through the Worker. */}
        {b.guide && (
          <Osio otsikko={<Pari aihe={b.guide.h2} lause={b.guide.eyebrow} />} johdanto={b.guide.intro}>
            <div className="st-opas">
              {b.guide.sections.map((s) => {
                const cta = s.cta && {
                  ...s.cta,
                  href: buildAffiliateUrl({ partner: s.cta.kind === 'cars' ? 'discovercars' : 'hotels', sid: s.cta.sid, destination: s.cta.destination, lang, ...(s.cta.kind === 'cars' ? {} : { query: { checkin: stayDates.checkin, checkout: stayDates.checkout, adults: stayDates.adults } }) }),
                }
                return (
                  <article key={s.h3} className="st-paneeli st-opaskohta">
                    <h3>{sido(s.h3)}</h3>
                    <div className="st-teksti">
                      {s.paras.map((para) => <p key={para}>{nb(para)}</p>)}
                      {s.bullets && <ul className="st-pallot">{s.bullets.map((bl) => <li key={bl}>{nb(bl)}</li>)}</ul>}
                      {s.table && (
                        <div className="st-taulu st-taulu--teksti">
                          <div className="st-taulu-vieritys">
                            <table>
                              <thead><tr>{s.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                              <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, ci) => <td key={ci} data-label={s.table!.head[ci]}>{c}</td>)}</tr>)}</tbody>
                            </table>
                          </div>
                          {/* Lähdehuomautus on täysi virke, joten se on leipätekstiä (§33, Vesa 20.9.2026). */}
                          {s.table.note && <p className="st-taulu-ala">{s.table.note}</p>}
                        </div>
                      )}
                      {s.links && s.links.length > 0 && (
                        <p className="st-ukk-linkit">
                          {s.links.map((l) => (l.external
                            ? <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label}</a>
                            : <Link key={l.href} to={to(l.href)}>{l.label}</Link>))}
                        </p>
                      )}
                      {cta && (
                        <div>
                          <div className="st-napit">
                            <a href={cta.href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick(cta.kind === 'cars' ? 'discovercars' : 'lodging', cta.sid, cta.href)} className="ev-nappi ev-nappi--teko">{cta.label}<Nuoli suunta="ulos" /></a>
                          </div>
                          {cta.note && <p className="st-pieni mt-2">{cta.note}</p>}
                        </div>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
            {b.guide.footnote && <p className="st-pieni mt-4">{b.guide.footnote}</p>}
          </Osio>
        )}

        {/* MITÄ VARATA: majoitustyypit ja haku samassa paneelissa. Nappi vie hotellihakuun, toinen oman sivuston mökkilistaan. */}
        <Osio>
          <div className="st-paneeli">
            <div className="st-paneeli-otsake"><h2><Pari aihe={ui.staysInEyebrow(nimi)} lause={ui.whatToBookH2} /></h2></div>
            <ul className="st-pallot st-palstat">{b.stayTypes.map((t) => <li key={t}>{nb(t)}</li>)}</ul>
            <div className="st-kehotus st-kehotus--paneeli">
              <div>
                <h3>{sido(ui.findCabinH3(nimi), 18)}</h3>
                <p>{ui.findCabinLead}</p>
              </div>
              <div className="st-napit">
                <a href={searchUrl} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', `destination_book_${sidSlug}`, searchUrl)} className="ev-nappi ev-nappi--teko">{ui.checkAvailability}<Nuoli suunta="ulos" /></a>
                {cabinPageHref && <Link to={cabinPageHref} className="ev-nappi ev-nappi--toinen">{CABIN_PAGE_LABEL[lang]}<Nuoli /></Link>}
              </div>
            </div>
          </div>
        </Osio>

        {/* MÖKKIMAINOS majoituksen perään (Vesa 24.10.2026: ylempänä, ei autoilmoituksen kanssa peräkkäin). Lukija, joka vertaa hotelleja,
            näkee, että saman paikan saa koko mökkinä. Kuva on oikea mökki tämän kohteen syötteestä. */}
        <Osio>
          {p.slug === 'levi' ? (
            <OtsoMainos sid={`destination_${sidSlug}_lomarengas`} area="levi" />
          ) : (
            <PartnerStayAd partner="lomarengas" sid={`destination_${sidSlug}_lomarengas`} lomarengasArea={LOMARENGAS_AREA_FOR[p.slug] ?? 'lapland'} photo={cabinPhoto ?? undefined} />
          )}
        </Osio>

        {/* MIKSI TÄNNE: opas alkaa vasta majoituksen jälkeen (SAANNOT 137, ensin haku ja hinnat, sitten opas). */}
        <Osio>
          <div className="st-paneeli st-paneeli--jako st-paneeli--kuva">
            <div className="st-johdanto">
              <h2>{sido(ui.overviewH2(nimi))}</h2>
              <div className="st-teksti">{rivit(nb(b.description)).map((t) => <p key={t}>{t}</p>)}</div>
            </div>
            <OsaKuva kuva={overviewPhoto} alt={`${nimi}, ${regionLabel}`} />
          </div>
        </Osio>

        <Osio id="highlights">
          <div className="st-paneeli">
            <div className="st-paneeli-otsake"><h2>{sido(ui.highlightsH2(nimi))}</h2></div>
            <ul className="st-pallot st-palstat">
              {b.highlights.map((h, i) => {
                const hl = p.highlightLinks?.[i]
                return (
                  <li key={h.title}>
                    <strong>{h.title}</strong><br />{nb(h.body)}
                    {hl && <> <a href={`${hl.base}${pfx}${hl.path ?? '/'}`} target="_blank" rel="noopener">{ui.readMore}</a></>}
                  </li>
                )
              })}
            </ul>
          </div>
        </Osio>

        <Osio id="when">
          <div className="st-paneeli">
            <div className="st-paneeli-otsake"><h2>{sido(ui.whenToGoH2(nimi))}</h2></div>
            <ul className="st-pallot st-pallot--sini st-palstat">{rivit(nb(b.whenToGo)).map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </Osio>

        {/* SAAPUMINEN: ohje, kulkuvälineet ja vuokra-auto yhdessä paikassa. */}
        <Osio id="getting-there">
          <div className="st-paneeli">
            <div className="st-paneeli-otsake">
              <h2>{sido(ui.gettingThereH2(nimi))}</h2>
              {saapumisohje.length > 0 && <div className="st-teksti">{saapumisohje.map((t) => <p key={t}>{t}</p>)}</div>}
            </div>
            {((b.transport?.length ?? 0) > 0 || b.carRental) && (
              <div className="st-rivikortti st-rivikortti--palstat">
                {b.transport?.map((t) => (
                  <div key={t.label} className="st-rivi st-rivi--tieto"><span><b>{kt(t.label)}</b>{pilkuin(kt(t.detail), lang)}</span></div>
                ))}
                {b.carRental && (
                  <a href={b.carRental.href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('discovercars', b.carRental!.sid, b.carRental!.href)} className="st-rivi st-rivi--tieto">
                    <span><b>{pilkuin(ui.rentCarLabel, lang)}</b>{luettelo([nb(b.carRental.airport), ...(b.carRental.blurb ? [pilkuin(nb(b.carRental.blurb), lang)] : [])], lang)}</span>
                    <Nuoli suunta="ulos" />
                  </a>
                )}
              </div>
            )}
            {(b.transport?.length ?? 0) > 0 && <p className="st-pieni mt-4">{ui.transportLead}</p>}
          </div>
        </Osio>

        {/* AUTOMAINOS saapumisohjeen perään: lukija on juuri lukenut, miten kohteeseen pääsee. Kuva on oma (tie 4 Inarin pohjoispuolella
            13.10.2026), ei tekoälyautoa eikä kilpiä (CLAUDE.md, mainos sivun aiheesta). */}
        <Osio>
          <PartnerStayAd
            partner="cars"
            sid={`destination_${sidSlug}_cars`}
            carsPickup={CARS_PICKUP_FOR[p.slug] ?? 'RVN'}
            photo={{
              src: '/images/ads/road-4-utsjoki-frost-1600.webp',
              srcSet: '/images/ads/road-4-utsjoki-frost-900.webp 900w, /images/ads/road-4-utsjoki-frost-1600.webp 1600w',
              position: '48% 50%',
            }}
          />
        </Osio>

        {b.dayPlan && b.dayPlan.length > 0 && (
          <Osio id="itinerary">
            <div className="st-paneeli">
              <div className="st-paneeli-otsake">
                <h2><Pari aihe={ui.dayPlanH2(b.dayPlan.length, nimi)} lause={ui.sampleItinerary} /></h2>
                <p className="st-teksti">{ui.dayPlanLead}</p>
              </div>
              <ol className="st-askeleet">
                {b.dayPlan.map((d) => (
                  <li key={d.day}>
                    <span className="st-numero" aria-hidden="true">{d.day.replace(/^0+/, '')}</span>
                    <div>
                      <h3>{pilkuin(d.title, lang)}</h3>
                      <p>{kt(d.body)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {p.dayPlanStory && (() => {
              const st = p.dayPlanStory
              const t = st.text[lang]
              return (
                <a href={`https://laplandvibes.com${pfx}${st.path}`} target="_blank" rel="noopener" className="ev-paneeli ev-jako st-juttu">
                  <div className="ev-jako-kuva">
                    <img src={st.image} srcSet={st.srcSet} sizes="(min-width: 1024px) 780px, 100vw" alt={st.place} loading="lazy" decoding="async" />
                    <KuvanTekija src={st.image} />
                  </div>
                  <div className="ev-jako-teksti ev-jako-teksti--vasen">
                    <h3 className="ev-h2">{sido(t.title)}</h3>
                    <p>{t.eyebrow}</p>
                    <span className="ev-nappi">{t.cta}<Nuoli /></span>
                    {t.note && <p className="st-pieni">{t.note}</p>}
                  </div>
                </a>
              )
            })()}
          </Osio>
        )}

        {/* MUUT KOHTEET: kolme käsin kirjoitettua korttia, loput nimillä (24.10.2026: Ruka ja Pyhä–Luosto tulivat 22.10.). */}
        <Osio otsikko={<Pari aihe={ui.otherDestinations} lause={ui.moreLapland} />}>
          <div className="st-ruudukko ev-rivit">
            {b.siblings.map((x) => (
              <KuvaLinkki key={x.href} to={to(x.href)} kuva={KORTTIKUVA[x.href] ?? overviewPhoto} alt={x.name} nimi={x.name} teksti={nb(x.blurb)} linkki={ui.seeStays} />
            ))}
          </div>
          {muutKohteet.length > 0 && (
            <div className={`st-ruudut st-ruudut--sivut mt-3 sm:mt-5${muutKohteet.length === 3 ? ' st-ruudut--kolme' : ''}`}>
              {muutKohteet.map((d) => <Link key={d.slug} to={to(`/destinations/${d.slug}`)}><span>{d.label}</span><Nuoli /></Link>)}
            </div>
          )}
        </Osio>

        {/* PLAN THE WHOLE TRIP, ecosystem sister sites (own network, no affiliate attrs) */}
        <Osio otsikko={<Pari aihe={ui.planTripH2} lause={ui.planTripEyebrow} />}>
          <div className="st-ruudut st-ruudut--sivut st-ruudut--nelja">
            {[
              { label: ui.planActivities, host: 'laplandactivities.fi', href: `https://laplandactivities.fi${pfx}${activitiesDestSlug[p.slug] ? `/destinations/${activitiesDestSlug[p.slug]}/` : '/'}` },
              { label: ui.planSkiResorts, host: 'laplandskiresorts.com', href: `https://laplandskiresorts.com${pfx}${skiResortSlug[p.slug] ? `/resort/${skiResortSlug[p.slug]}/` : '/'}` },
              { label: ui.planTransfers, host: 'laplandtransport.com', href: `https://laplandtransport.com${pfx}/` },
              { label: ui.planCarRental, host: 'laplandcarrental.com', href: `https://laplandcarrental.com${pfx}/` },
            ].map((l) => (
              <a key={l.host} href={l.href} target="_blank" rel="noopener"><span>{l.label}<small>{l.host}</small></span><Nuoli suunta="ulos" /></a>
            ))}
          </div>
        </Osio>

        <Newsletter />
      </div>
    </>
  )
}
