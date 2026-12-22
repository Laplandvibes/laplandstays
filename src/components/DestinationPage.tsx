import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Thermometer, Bell, Snowflake, Plane, Bus, Car as CarIcon, Train } from 'lucide-react'
import SEO from './SEO'
import Newsletter from './Newsletter'
import PageBreadcrumb from './PageBreadcrumb'
import AffiliateDisclosure from './AffiliateDisclosure'
import PartnerStayAd from './PartnerStayAd'
import OtsoMainos from './HahmoMainos'
import FeaturedPartnerSlot from './FeaturedPartnerSlot'
import EditorsPickChip from './EditorsPickChip'
import GoogleRatingRow from './GoogleRatingRow'
import { DESTINATION_PLACEMENT, FEATURED_PARTNERS } from '../data/adSlots'
import { propertyForQuery, bestGoogleRated, editorialPickNote } from '../data/properties'
import { bookingForQuery } from '../data/propertyBooking'
import { useCopy as useChrome } from '../locales/copy'
import { buildHotelSearchWithDates, buildAffiliateUrl, propertyLodgingLink, CABINS_API, type LomarengasArea, type StayDates } from '../lib/affiliate'
import StayDateBar, { defaultStayDates } from './StayDateBar'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath, pick, type Lang } from '../i18n/useLang'
import { useCopy } from '../i18n/useCopy'
import { preloadLazyCopy } from '../i18n/lazyCopy'
import enCopy from './DestinationPage.copy.en'
import type { Copy } from './DestinationPage.copy.types'
import PhotoMark, { PICTURED } from './PhotoMark'
import SemboUkCodeStrip from './SemboUkCodeStrip'
import { Erotinrivi, erotinOsat } from '../shared/Erotin';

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
  heroImage: string
  /** Kokoversiot (-800/-1200/-2560) srcsetinä; puuttuessa vain heroImage. */
  heroSrcSet?: string
  /** Avain PHOTO_CREDITS-taulussa: näyttää "Kuvassa" + tekijä + lisenssi kuvan päällä. */
  heroPhotoId?: string
  ogImage?: string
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
const nb = (t: string) => t.replace(NB_GROUP, '$1\u00A0').replace(NB_UNIT, '$1\u00A0')

const transportIcon: Record<NonNullable<TransportRow['mode']>, typeof Plane> = {
  plane: Plane,
  bus: Bus,
  car: CarIcon,
  train: Train,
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
  fi: 'Kaikki alueen vuokramökit tällä sivustolla',
  en: 'All rental cabins in the area on this site',
  de: 'Alle Ferienhäuser der Region auf dieser Website',
  ja: 'このエリアの全コテージを当サイトで見る',
  es: 'Todas las cabañas de la zona en este sitio',
  'pt-BR': 'Todas as cabanas da região neste site',
  'zh-CN': '本站該地區全部木屋',
  ko: '이 사이트의 지역 코티지 전체 목록',
  fr: 'Tous les chalets de la région sur ce site',
  it: 'Tutti gli chalet della zona su questo sito',
  nl: 'Alle huisjes in het gebied op deze website',
  sv: 'Alla stugor i området här på sajten',
}
const CABIN_PAGE_AREA: Partial<Record<string, string>> = { levi: 'levi', yllas: 'yllas', saariselka: 'saariselka', rovaniemi: 'rovaniemi', inari: 'inari', ruka: 'ruka', 'pyha-luosto': 'pyha-luosto' }

export default function DestinationPage(p: DestinationPageProps) {
  const lang = useLang()
  const to = useLocalePath()
  // /cabins/<area> inventory pages: every site language since 19.10.2026 (fi/en/de 16.9.2026, Inari 17.10.).
  const cabinPageHref = CABIN_PAGE_LABEL[lang] && CABIN_PAGE_AREA[p.slug] ? to(`/cabins/${CABIN_PAGE_AREA[p.slug]}`) : null
  const ui = useCopy<Copy>(enCopy, loaders, cache)
  // One real cabin of this destination from the site's Lomarengas list (same file as /cabins/<area>), for the cabin ad.
  // 🔴 The photo comes from the Worker's daily index (/_cabins?ids=), not from the stored URL: Channable re-issues every
  // templated image, and on 1.11.2026 the stored 17.10. URLs answered 404 on all 7 destination pages (broken image in
  // the ad). Same source as /cabins/<area> (CabinArea.tsx). No fresh photo ⇒ the card renders without the photo column.
  const [cabinPhoto, setCabinPhoto] = useState<{ src: string; place: string; by: string; supplied: boolean } | null>(null)
  const [stayDates, setStayDates] = useState<StayDates>(() => defaultStayDates())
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
      if (alive && best) setCabinPhoto({ src: fresh.get(String(best.id))!, place: `${best.name}, ${best.place}`, by: 'Lomarengas', supplied: true })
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
  const editorsPick = bestGoogleRated(
    [...(b.anchorGroups ?? []).flatMap((g) => g.items), ...(b.anchorProperties ?? [])]
      .map((a) => propertyForQuery(a.propertyQuery ?? a.name)),
  )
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
    image: p.heroImage,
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

  /** One named-property row of the "where to stay" panel (flat list and area groups share it). */
  const renderAnchor = (a: DestinationAnchor) => {
                    // A named property gets its OWN booking page via the
                    // partner's property id; `?ss=` carries the TOWN. Rows with
                    // an explicit `href` are the city-search row, and a query
                    // that is not in the registry keeps the old city behaviour
                    // rather than guessing an id.
                    const booking = a.href ? null : bookingForQuery(a.propertyQuery ?? a.name)
                    const finalHref = a.href ?? (booking
                      ? propertyLodgingLink(booking, a.sid, lang, stayDates)
                      : buildAffiliateUrl({
                        partner: 'hotels',
                        sid: a.sid,
                        destination: a.propertyQuery ?? a.name,
                        lang,
                        query: { checkin: stayDates.checkin, checkout: stayDates.checkout, adults: stayDates.adults },
                      }))
                    // Registry lookup by the affiliate search string the card
                    // already carries. `null` for city-search rows ("All Levi
                    // accommodation") and for names that do not identify a
                    // single business — those simply show no rating.
                    const prop = propertyForQuery(a.propertyQuery ?? a.name)
                    const isPick = editorsPick !== null && prop === editorsPick
                    return (
                    <li
                      key={a.name}
                      className="rounded-xl bg-white/[0.05] border border-white/10 hover:border-pink/40 hover:bg-white/[0.09] focus-within:border-pink/40 transition-all"
                    >
                      {/* Rating + pick chip at the card's TOP RIGHT (Vesa
                          2026-08-09: arvion paikka on ylälaidassa valinnan
                          kanssa, ei kuvauksen alla). The strip stays OUTSIDE
                          the booking link on purpose: GoogleRatingRow is its
                          own link to Google's review list (an <a> cannot
                          nest), and it renders on EVERY rated card, not only
                          the winner — "highest rated on this page" is
                          checkable only if the reader sees the numbers it
                          beat. */}
                      {(prop || isPick) && (
                        <div className="px-5 pt-3 -mb-1 flex flex-wrap items-start justify-end gap-x-2 gap-y-1.5">
                          {isPick && (
                            <EditorsPickChip
                              label={chrome.editorial.pickLabel}
                              reason={chrome.editorial.pickReason}
                              note={pickNote}
                            />
                          )}
                          <GoogleRatingRow property={prop} tone="dark" />
                        </div>
                      )}
                      <a
                        href={finalHref}
                        target="_blank"
                        rel="sponsored nofollow noopener"
                        onClick={() => trackAffiliateClick('lodging', a.sid, finalHref)}
                        className="group flex items-center justify-between gap-4 px-5 py-4"
                      >
                        <div className="min-w-0">
                          <p className="font-heading text-lg text-white tracking-wide group-hover:text-pink transition-colors">{a.name}</p>
                          {a.note && <p className="text-sm text-white/55 leading-snug mt-0.5">{nb(a.note)}</p>}
                        </div>
                        <ArrowRight className="w-4 h-4 text-pink shrink-0 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </li>
                    )
  }

  return (
    <>
      <SEO
        title={b.seoTitle}
        description={b.seoDescription}
        canonicalPath={`/destinations/${p.slug}`}
        ogImage={p.ogImage ?? p.heroImage}
        keywords={p.seoKeywords}
        jsonLd={[breadcrumbJsonLd, touristDestinationJsonLd, cityJsonLd]}
      />

      {/* HERO — kuva puhtaana puhelimessa ja tabletilla, teksti sen alla; lg+ teksti kuvan päällä vaakaliukuman
          varassa (feedback_hero_kuva_puhtaana_otsikko_alle 3.10. + 17.10., malli skiresorts Hero.tsx). Vesa 24.10.2026
          Inarin sivusta puhelimella: "eikö hero osalle joku overlay joka peittää kuvan … mielestäni se on väärin". */}
      <section className="relative overflow-hidden bg-night lg:min-h-[62vh] lg:flex lg:items-center">
        <div className="relative h-[42svh] min-h-[240px] sm:h-[380px] md:h-[440px] lg:absolute lg:inset-0 lg:h-auto lg:min-h-0" data-lv-tp-tausta="hero">
          <img src={p.heroImage} srcSet={p.heroSrcSet} sizes={p.heroSrcSet ? '(max-width: 1023px) 160vw, 100vw' : undefined} alt={`${p.name}, ${regionLabel}`} className="absolute inset-0 w-full h-full object-cover object-[center_45%]" loading="eager" fetchPriority="high" decoding="async" width="1920" height="1080"/>
          <div aria-hidden="true" className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0F172A]/85 via-[#0F172A]/70 via-55% to-transparent" />
          <div aria-hidden="true" className="hidden lg:block absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#0F172A]/60" />
          {p.heroPhotoId && <PhotoMark id={p.heroPhotoId} className="absolute bottom-3 right-3 z-10" />}
        </div>
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-7 pb-9 sm:pt-9 sm:pb-11 lg:py-20 text-white max-lg:text-center">
          <p className="text-[#F9A8D4] uppercase tracking-[0.3em] text-xs sm:text-sm font-semibold mb-4 flex items-center gap-2 max-lg:justify-center lg:[text-shadow:0_2px_12px_rgba(0,0,0,0.9),0_0_24px_rgba(0,0,0,0.6)]">
            <MapPin className="w-4 h-4" /> {regionLabel}
          </p>
          <h1 className={`font-heading tracking-wide mb-4 text-balance lg:[text-shadow:0_3px_28px_rgba(0,0,0,0.85),0_1px_4px_rgba(0,0,0,0.6)] ${b.heroH1 ? 'text-4xl sm:text-6xl md:text-7xl' : 'text-5xl sm:text-7xl md:text-8xl'}`}>{b.heroH1 ?? p.name}</h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-white/90 max-w-3xl max-lg:mx-auto max-lg:w-fit max-lg:text-left leading-snug text-pretty lg:[text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">{nb(b.tagline)}</p>
        </div>
      </section>

      {/* Ecosystem breadcrumb (network trail), below the hero. This is the ONLY
          visible breadcrumb — a second local "Home / Destinations / {name}" nav
          used to render right under it (double breadcrumb, removed 2026-07-25);
          the shared 2-level trail also matches the BreadcrumbList JSON-LD. */}
      <PageBreadcrumb />

      {/* OVERVIEW */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-pink uppercase tracking-[0.3em] text-sm font-semibold mb-3 max-lg:text-center">{ui.overviewEyebrow}</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-night tracking-wide mb-6 max-lg:text-center text-balance">{ui.overviewH2(p.name)}</h2>
          <p className="text-charcoal/75 text-lg leading-relaxed whitespace-pre-line">{nb(b.description)}</p>

          {/* Fact strip. Two things were wrong here until 2026-08-23 (Vesa: "niin
              kamala kun olla ja voi"):
              1. bg-pink/5 + border-pink/20 on a white section is barely visible —
                 four ghost outlines, not cards. Cream fill + a solid pink top rule
                 reads as designed and keeps the accent.
              2. Bebas at text-2xl was applied to EVERY value, but only two of the
                 four are numbers. "Kulkee kaupungin lapi" and "Auki ympari vuoden"
                 are sentences: in a display face they shout, they wrap to two
                 lines, and the tiles stop matching each other. A value longer than
                 a dozen characters is prose, so it gets body type — the rule is on
                 the data, not on the locale, so it holds in all twelve.
              Added 2026-09-18: a single long word overflowed its tile. de
                 WEIHNACHTSMANNDORF scrolled the whole page sideways at 360 px, nl
                 NOORDERLICHTNACHTEN spilled 19–45 px from 360 to 768 px. Long compound
                 labels carry a soft hyphen (\u00AD in the page files) at the word
                 seam, wrap-anywhere is the last resort, and the display value steps
                 down to 26 px under 360 px. Not hyphens-auto: it split words that
                 fit on the next line (NÄCHS-TER FLUGHAFEN, TEN NOOR-DEN). */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10 items-stretch">
            {b.facts.map((f) => {
              const isPhrase = f.value.length > 12
              return (
                <div
                  key={f.label}
                  className="rounded-xl bg-[#FAFAF8] border border-night/10 border-t-2 border-t-pink p-4 sm:p-5 flex flex-col gap-2"
                >
                  <p className="text-[11px] uppercase tracking-[0.16em] text-charcoal/60 font-semibold leading-tight wrap-anywhere">{f.label}</p>
                  <p
                    className={
                      isPhrase
                        ? 'text-charcoal text-[15px] leading-snug font-medium text-pretty mt-auto'
                        : 'font-heading text-[26px] min-[360px]:text-3xl text-night tracking-wide leading-none mt-auto'
                    }
                  >
                    {nb(f.value)}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Alle 1024 px nappi keskelle kuten otsikot (Vesa 18.10.2026, keskityssääntö). */}
          <div className="mt-8 max-lg:text-center">
            <a
              href={searchUrl}
              target="_blank"
              rel="sponsored nofollow noopener"
              onClick={() => trackAffiliateClick('lodging', `destination_overview_${sidSlug}`, searchUrl)}
              className="inline-flex items-center gap-3 bg-[#DB2777] hover:bg-[#BE185D] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 text-sm uppercase tracking-widest shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              {ui.seePricesIn(p.name)}
              <ArrowRight className="w-4 h-4" />
            </a>
            <AffiliateDisclosure variant="compact" className="mt-4 justify-start max-lg:justify-center" />
          </div>
          <SemboUkCodeStrip lang={lang} surface={`destination_${sidSlug}`} className="mt-6 max-w-xl max-lg:mx-auto" />
        </div>
      </section>

      {/* GUIDE — optional per-locale long-form buying guide (2026-08-15).
          Renders only when the active locale's body provides `guide`; other
          locales are untouched. Links resolve via to() for own-site paths and
          plain hrefs for absolute network URLs. CTAs route through the Worker
          via buildAffiliateUrl exactly like every other paid link here. */}
      {b.guide && (
        <section className="py-14 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-pink/5 to-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-pink uppercase tracking-[0.3em] text-sm font-semibold mb-3 max-lg:text-center">{b.guide.eyebrow}</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-night tracking-wide mb-5 max-lg:text-center text-balance">{b.guide.h2}</h2>
            <p className="text-charcoal/75 text-lg leading-relaxed whitespace-pre-line mb-10">{b.guide.intro}</p>

            <div className="space-y-10">
              {b.guide.sections.map((s) => (
                <div key={s.h3}>
                  <h3 className="font-heading text-2xl sm:text-3xl text-night tracking-wide mb-3">{s.h3}</h3>
                  {s.paras.map((para, i) => (
                    <p key={i} className="text-charcoal/75 leading-relaxed mb-3">{nb(para)}</p>
                  ))}
                  {s.bullets && (
                    <ul className="space-y-2 mb-3">
                      {s.bullets.map((bl) => (
                        <li key={bl} className="flex items-start gap-3">
                          <Snowflake className="w-4 h-4 text-pink shrink-0 mt-1" aria-hidden="true" />
                          <span className="text-charcoal/75 leading-relaxed">{nb(bl)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.table && (
                    <figure className="mb-3">
                      <div className="overflow-x-auto rounded-2xl border border-pink/20">
                        <table className="w-full text-left text-[14px] sm:text-[15px]">
                          <thead>
                            <tr className="bg-pink/5">
                              {s.table.head.map((h) => (
                                <th key={h} className="px-4 py-3 font-semibold text-night whitespace-nowrap">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {s.table.rows.map((r, ri) => (
                              <tr key={ri} className="border-t border-pink/10 bg-white">
                                {r.map((c, ci) => (
                                  <td key={ci} className={`px-4 py-3 leading-relaxed ${ci === 0 ? 'font-semibold text-night' : 'text-charcoal/75'}`}>{c}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {/* Lähdehuomautus on täysi virke ⇒ leipätekstiä: 16 px ja muste /75 kuten
                          sivun muu teksti, ei 12 px /55 (§33, Vesa 20.9.2026). */}
                      {s.table.note && (
                        <figcaption className="mt-2 text-base text-charcoal/75 leading-relaxed">{s.table.note}</figcaption>
                      )}
                    </figure>
                  )}
                  {s.links && s.links.length > 0 && (
                    <p className="text-[15px] text-charcoal/70 leading-relaxed">
                      {s.links.map((l, li) => (
                        <span key={l.href}>
                          {li > 0 && ' · '}
                          {l.external ? (
                            <a href={l.href} target="_blank" rel="noopener" className="text-[#DB2777] font-semibold underline decoration-dotted underline-offset-2 hover:no-underline">{l.label}</a>
                          ) : (
                            <Link to={to(l.href)} className="text-[#DB2777] font-semibold underline decoration-dotted underline-offset-2 hover:no-underline">{l.label}</Link>
                          )}
                        </span>
                      ))}
                    </p>
                  )}
                  {s.cta && (() => {
                    const ctaHref = buildAffiliateUrl({
                      partner: s.cta.kind === 'cars' ? 'discovercars' : 'hotels',
                      sid: s.cta.sid,
                      destination: s.cta.destination,
                      lang,
                    })
                    return (
                      <div className="mt-4">
                        <a
                          href={ctaHref}
                          target="_blank"
                          rel="sponsored nofollow noopener"
                          onClick={() => trackAffiliateClick(s.cta!.kind === 'cars' ? 'discovercars' : 'lodging', s.cta!.sid, ctaHref)}
                          className="inline-flex items-center gap-2 bg-[#DB2777] hover:bg-[#BE185D] text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 text-sm uppercase tracking-widest shadow-md hover:shadow-lg hover:-translate-y-0.5"
                        >
                          {s.cta.label}
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                        {s.cta.note && <p className="mt-2 text-xs text-charcoal/55">{s.cta.note}</p>}
                      </div>
                    )
                  })()}
                </div>
              ))}
            </div>

            {b.guide.footnote && (
              <p className="mt-10 text-xs text-charcoal/55 leading-relaxed border-t border-pink/10 pt-4">{b.guide.footnote}</p>
            )}
          </div>
        </section>
      )}

      {/* MYYTY Esittelykumppani johdannon jälkeen (23.10.2026, Visit Inari). Maksettu mainos ei saa
          jäädä seitsemän näytöllisen syvyyteen (feedback_oma_mainos_nakyvaan_kohtaan 20.10.): sama
          paikka, eri kohta sivua. Tyhjä house-ad pysyy Missä yöpyä -listan alla (Vesa 2026-08-09). */}
      {soldFeatured && (
        <section className="pt-2 pb-8 px-4 sm:px-6 bg-white">
          {/* Vaalea kortti, ei tummaa paneelia (Vesa 23.10.: "liian tummaa … tunkkasen näköinen"). */}
          <div className="max-w-6xl mx-auto">
            <FeaturedPartnerSlot placement={featuredPlacement} locale={lang} surface="light" cardLayout className="!mb-0" />
          </div>
        </section>
      )}

      {/* HIGHLIGHTS */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-white to-pink/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-pink uppercase tracking-[0.3em] text-sm font-semibold mb-3">{ui.highlightsEyebrow}</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-night tracking-wide">{ui.highlightsH2(p.name)}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {b.highlights.map((h, i) => {
              const hl = p.highlightLinks?.[i]
              return (
                <div key={h.title} className="bg-white border border-night/10 rounded-2xl p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
                  {/* Was <Sparkles/> on every card — the same icon six times in a
                      row is decoration that says nothing (2026-08-23). A running
                      number gives the grid rhythm and tells the reader how far
                      down the list they are. */}
                  <span aria-hidden="true" className="font-heading text-pink text-xl tracking-[0.14em] block mb-2 leading-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-heading text-2xl text-night tracking-wide mb-2">{h.title}</h3>
                  <p className="text-charcoal/70 leading-relaxed text-[15px]">{nb(h.body)}</p>
                  {hl && (
                    <a
                      href={`${hl.base}${pfx}${hl.path ?? '/'}`}
                      target="_blank"
                      rel="noopener"
                      className="lv-tap inline-flex items-center gap-1 text-pink text-sm font-semibold mt-3 hover:underline"
                    >
                      {ui.readMore} <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* MÖKKIMAINOS kohokohtien perään, ei enää autoilmoituksen kanssa sivun alaosassa (Vesa 24.10.2026: "voisiko
          ne olla vähän ylempänä ettei ne olisi perästysten … jokin taustakuva, jotain eloa"). Funktio: lukija joka
          vertaa hotelleja näkee, että saman paikan saa koko mökkinä; kuva on oikea mökki tämän kohteen syötteestä. */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 bg-gradient-to-b from-pink/5 to-white">
        <div className="max-w-6xl mx-auto">
          {p.slug === 'levi' ? (
            <OtsoMainos sid={`destination_${sidSlug}_lomarengas`} area="levi" />
          ) : (
            <PartnerStayAd
              partner="lomarengas"
              sid={`destination_${sidSlug}_lomarengas`}
              lomarengasArea={LOMARENGAS_AREA_FOR[p.slug] ?? 'lapland'}
              photo={cabinPhoto ?? undefined}
            />
          )}
        </div>
      </section>

      {/* WHEN / HOW */}
      {/* Contained dark panel, not a full-bleed stripe — on wide desktops the
          edge-to-edge night bands cut the cream page into slabs (Vesa
          2026-08-09: "leventää nää palkit koko sivun mittaisiksi"). */}
      <section className="py-12 sm:py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto rounded-3xl bg-night text-white px-6 sm:px-10 lg:px-14 py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <p className="text-pink uppercase tracking-[0.3em] text-sm font-semibold mb-3">{ui.whenToGoEyebrow}</p>
              <h3 className="font-heading text-3xl sm:text-4xl tracking-wide mb-4 flex items-center gap-3">
                <Thermometer className="w-7 h-7 text-pink" /> {ui.seasonsH3}
              </h3>
              <p className="text-white/75 leading-relaxed whitespace-pre-line">{nb(b.whenToGo)}</p>
            </div>
            <div>
              <p className="text-pink uppercase tracking-[0.3em] text-sm font-semibold mb-3">{ui.gettingThereEyebrow}</p>
              <h3 className="font-heading text-3xl sm:text-4xl tracking-wide mb-4 flex items-center gap-3">
                <Bell className="w-7 h-7 text-pink" /> {ui.travelH3}
              </h3>
              <p className="text-white/75 leading-relaxed whitespace-pre-line">{nb(b.howToGet)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* AUTOMAINOS saapumisohjeen perään: lukija on juuri lukenut miten kohteeseen pääsee. Kuva on oma
          (tie 4 Inarin pohjoispuolella 13.10.2026), ei tekoälyautoa eikä kilpiä (CLAUDE.md, mainos sivun aiheesta). */}
      <section className="pb-10 sm:pb-12 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <PartnerStayAd
            partner="cars"
            sid={`destination_${sidSlug}_cars`}
            carsPickup={CARS_PICKUP_FOR[p.slug] ?? 'RVN'}
            photo={{
              src: '/images/ads/road-4-utsjoki-frost-1600.webp',
              srcSet: '/images/ads/road-4-utsjoki-frost-900.webp 900w, /images/ads/road-4-utsjoki-frost-1600.webp 1600w',
              place: lang === 'ja' ? 'E75、イナリ' : lang === 'ko' ? 'E75, 이나리' : lang === 'zh-CN' ? 'E75，伊納里' : 'E75, Inari',
              by: 'LaplandVibes',
              position: 'object-[48%_center]',
            }}
          />
        </div>
      </section>

      {/* WHAT TO BOOK */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-pink uppercase tracking-[0.3em] text-sm font-semibold mb-3 max-lg:text-center">{ui.staysInEyebrow(p.name)}</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-night tracking-wide mb-8 max-lg:text-center">{ui.whatToBookH2}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {b.stayTypes.map((s) => (
              <div key={s} className="flex items-start gap-3 bg-pink/5 border border-pink/20 rounded-2xl p-5">
                <Snowflake className="w-5 h-5 text-pink shrink-0 mt-0.5" />
                <p className="text-charcoal/80 leading-relaxed">{nb(s)}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-night rounded-2xl p-8 sm:p-10 text-center">
            <h3 className="font-heading text-3xl sm:text-4xl text-white tracking-wide mb-3">
              {ui.findCabinH3(p.name)}
            </h3>
            <p className="text-white/65 mb-6 max-lg:mx-auto max-lg:w-fit max-lg:text-left">{ui.findCabinLead}</p>
            <a
              href={searchUrl}
              target="_blank"
              rel="sponsored nofollow noopener"
              onClick={() => trackAffiliateClick('lodging', `destination_book_${sidSlug}`, searchUrl)}
              className="inline-flex items-center gap-2 bg-[#DB2777] hover:bg-[#BE185D] text-white font-semibold px-8 py-4 rounded-xl transition-colors uppercase tracking-widest text-sm"
            >
              {ui.checkAvailability} <ArrowRight className="w-4 h-4" />
            </a>
            {cabinPageHref && (
              <p className="mt-4 max-lg:mx-auto max-lg:w-fit max-lg:text-left">
                <Link to={cabinPageHref} className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-pink font-semibold min-h-11">
                  {CABIN_PAGE_LABEL[lang]} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ANCHOR PROPERTIES & TRANSPORT */}
      {(b.anchorProperties || b.transport) && (
        <section className="py-12 sm:py-14 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto rounded-3xl bg-night text-white px-6 sm:px-10 lg:px-14 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {((b.anchorGroups?.length ?? 0) > 0 || (b.anchorProperties?.length ?? 0) > 0) && (
              <div>
                <p className="text-pink uppercase tracking-[0.3em] text-sm font-semibold mb-3">{ui.anchorEyebrow}</p>
                <h2 className="font-heading text-3xl sm:text-4xl tracking-wide mb-4">{ui.whereToStayH2(p.name)}</h2>
                <p className="text-white/70 text-base leading-relaxed mb-6">
                  {b.anchorIntro ?? ui.anchorLead}
                </p>
                <div className="mb-6 max-w-xl">
                  <StayDateBar value={stayDates} onChange={setStayDates} />
                </div>

                {/* Hotellit alueittain (Rovaniemi 22.10.2026, tehtävä D): ryhmän otsikko + samat rivit. */}
                {b.anchorGroups?.map((g) => (
                  <div key={g.title} className="mb-7">
                    <h3 className="font-heading text-xl sm:text-2xl text-white tracking-wide mb-3">{g.title}</h3>
                    <ul className="space-y-3">{g.items.map(renderAnchor)}</ul>
                  </div>
                ))}

                {/* Toimituksen valinta johtaa listaa (Vesa 2026-08-09: "jos
                    toimituksen valinta on tehty, miksi se ei ole ekana?") —
                    muu järjestys ja "kaikki majoitukset" -häntärivi ennallaan. */}
                <ul className="space-y-3">
                  {(() => {
                    const list = b.anchorProperties ?? []
                    if (!editorsPick) return list
                    const i = list.findIndex((x) => propertyForQuery(x.propertyQuery ?? x.name) === editorsPick)
                    return i > 0 ? [list[i], ...list.slice(0, i), ...list.slice(i + 1)] : list
                  })().map(renderAnchor)}
                </ul>

                {/* Myytävä Esittelykumppani-paikka (KKV: merkitty mainokseksi)
                    SIIRRETTY listan kärjestä sen alle — tyhjä house-ad listan
                    ensimmäisenä teki koko osiosta puuroa (Vesa 2026-08-09).
                    Tyhjänä = kanoninen vaalea house-ad; muilla kuin fi/en/sv ei
                    renderöidy mitään eikä listaan jää aukkoa. */}
                {!soldFeatured && (
                  <FeaturedPartnerSlot
                    placement={DESTINATION_PLACEMENT[p.slug]}
                    locale={lang}
                    surface="dark"
                    className="mt-6"
                  />
                )}
              </div>
            )}

            {b.transport && b.transport.length > 0 && (
              <div>
                <p className="text-pink uppercase tracking-[0.3em] text-sm font-semibold mb-3">{ui.gettingThereEyebrow}</p>
                <h2 className="font-heading text-3xl sm:text-4xl tracking-wide mb-4">{ui.gettingThereH2(p.name)}</h2>
                <p className="text-white/65 text-base leading-relaxed mb-6">
                  {ui.transportLead}
                </p>
                <ul className="space-y-3">
                  {b.transport.map((t, i) => {
                    const Icon = transportIcon[t.mode ?? 'bus']
                    return (
                      <li key={i} className="flex items-start gap-4 px-5 py-4 rounded-xl bg-white/[0.05] border border-white/10">
                        <div className="w-10 h-10 rounded-lg bg-pink/15 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-pink" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-widest text-white/55 font-semibold mb-1">{t.label}</p>
                          <Erotinrivi className="text-white text-[15px] leading-snug" osat={erotinOsat(nb(t.detail))} />
                        </div>
                      </li>
                    )
                  })}
                </ul>

                {b.carRental && (
                  <a
                    href={b.carRental.href}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    onClick={() => trackAffiliateClick('discovercars', b.carRental!.sid, b.carRental!.href)}
                    className="mt-6 group flex items-center justify-between gap-4 px-5 py-4 rounded-xl bg-gradient-to-r from-pink/15 to-pink/5 border border-pink/30 hover:border-pink/60 hover:from-pink/25 hover:to-pink/15 transition-all"
                  >
                    <div className="min-w-0">
                      <Erotinrivi className="text-[11px] uppercase tracking-widest text-pink font-semibold mb-1" osat={erotinOsat(ui.rentCarLabel)} />
                      <Erotinrivi className="text-white text-[15px] leading-snug" osat={[nb(b.carRental.airport), ...(b.carRental.blurb ? erotinOsat(nb(b.carRental.blurb)) : [])]} />
                    </div>
                    <ArrowRight className="w-4 h-4 text-pink shrink-0 group-hover:translate-x-1 transition-transform" />
                  </a>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* DAY PLAN */}
      {b.dayPlan && b.dayPlan.length > 0 && (
        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <p className="text-pink uppercase tracking-[0.3em] text-xs font-semibold mb-3 max-lg:text-center">{ui.sampleItinerary}</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-night tracking-wide mb-3 max-lg:text-center text-balance">{ui.dayPlanH2(b.dayPlan.length, p.name)}</h2>
            <p className="text-charcoal/65 text-base leading-relaxed mb-10 max-w-2xl">
              {ui.dayPlanLead}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {b.dayPlan.map((d) => (
                <div key={d.day} className="flex gap-4 items-start bg-gradient-to-b from-pink/5 to-white border border-pink/10 rounded-2xl p-5">
                  <span className="font-heading text-3xl text-pink shrink-0 leading-none w-12">{d.day}</span>
                  <div>
                    <h3 className="font-heading text-xl text-night tracking-wide mb-1.5"><Erotinrivi as="span" osat={erotinOsat(d.title)} /></h3>
                    <p className="text-charcoal/70 leading-relaxed text-[15px]">{nb(d.body)}</p>
                  </div>
                </div>
              ))}
            </div>

            {p.dayPlanStory && (() => {
              const st = p.dayPlanStory
              const t = st.text[lang]
              const storyHref = `https://laplandvibes.com${pfx}${st.path}`
              return (
                <a
                  href={storyHref}
                  target="_blank"
                  rel="noopener"
                  className="group mt-8 grid overflow-hidden rounded-2xl bg-night text-white shadow-[0_24px_48px_-28px_rgba(15,23,42,0.6)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                >
                  <div className="relative aspect-[3/2] md:aspect-auto overflow-hidden">
                    <img src={st.image} srcSet={st.srcSet} sizes="(min-width: 768px) 40vw, 100vw" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    <span className="absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-[3px] text-[10px] leading-tight text-white">{PICTURED[lang] + st.place}</span>
                  </div>
                  <div className="p-6 sm:p-8 md:py-9">
                    <p className="text-[#F9A8D4] uppercase tracking-[0.24em] text-xs font-semibold mb-3">{t.eyebrow}</p>
                    <h3 className="font-heading text-3xl sm:text-4xl tracking-wide leading-tight text-balance">{t.title}</h3>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 group-hover:decoration-white">
                      {t.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                    {t.note && <p className="mt-4 text-sm text-white/65 leading-relaxed">{t.note}</p>}
                  </div>
                </a>
              )
            })()}
          </div>
        </section>
      )}

      {/* SIBLINGS — compact router rows, not a full band of near-empty cards
          (Vesa 2026-08-09: "miten vie näin paljon tilaa tällainen osio") */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 bg-gradient-to-b from-white to-pink/5">
        <div className="max-w-5xl mx-auto">
          <p className="text-pink uppercase tracking-[0.3em] text-xs font-semibold mb-2 text-center">{ui.moreLapland}</p>
          <h2 className="font-heading text-3xl sm:text-4xl text-night tracking-wide mb-6 text-center">
            {ui.otherDestinations}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {b.siblings.map((s) => (
              <Link
                key={s.href}
                to={to(s.href)}
                className="group bg-white border border-gray-100 rounded-2xl p-5 hover:border-pink/40 hover:shadow-lg transition-all"
              >
                <h3 className="font-heading text-xl text-night tracking-wide mb-1.5 group-hover:text-pink transition-colors">
                  {s.name}
                </h3>
                <p className="text-charcoal/60 text-sm leading-snug mb-3">{nb(s.blurb)}</p>
                <span className="inline-flex items-center gap-1 text-[#DB2777] text-sm font-semibold">
                  {ui.seeStays} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
          {/* Every other destination of the site (24.10.2026: Ruka and Pyhä–Luosto came 22.10. and no page linked them
              here). The three cards above keep their hand-written blurbs; the rest are name chips from the nav copy. */}
          {(() => {
            const all = [
              { slug: 'levi', label: chrome.nav.levi }, { slug: 'yllas', label: chrome.nav.yllas }, { slug: 'ruka', label: chrome.nav.ruka },
              { slug: 'pyha-luosto', label: chrome.nav.pyhaLuosto }, { slug: 'rovaniemi', label: chrome.nav.rovaniemi },
              { slug: 'saariselka', label: chrome.nav.saariselka }, { slug: 'inari', label: chrome.nav.inari },
            ]
            const shown = new Set(b.siblings.map((x) => x.href.replace(/\/+$/, '').split('/').pop()))
            const rest = all.filter((d) => d.slug !== p.slug && !shown.has(d.slug))
            if (rest.length === 0) return null
            return (
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                {rest.map((d) => (
                  <Link
                    key={d.slug}
                    to={to(`/destinations/${d.slug}`)}
                    className="inline-flex items-center gap-1.5 min-h-11 rounded-full bg-white border border-night/10 px-4 py-2 text-sm font-semibold text-night hover:border-pink/50 hover:text-[#DB2777] transition-colors"
                  >
                    {d.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )
          })()}
        </div>
      </section>

      {/* PLAN THE WHOLE TRIP, ecosystem sister sites (own network, no affiliate attrs) */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-pink uppercase tracking-[0.3em] text-xs font-semibold mb-2 text-center">{ui.planTripEyebrow}</p>
          <h2 className="font-heading text-3xl sm:text-4xl text-night tracking-wide mb-6 text-center">{ui.planTripH2}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                label: ui.planActivities,
                host: 'laplandactivities.fi',
                href: `https://laplandactivities.fi${pfx}${activitiesDestSlug[p.slug] ? `/destinations/${activitiesDestSlug[p.slug]}/` : '/'}`,
              },
              {
                label: ui.planSkiResorts,
                host: 'laplandskiresorts.com',
                href: `https://laplandskiresorts.com${pfx}${skiResortSlug[p.slug] ? `/resort/${skiResortSlug[p.slug]}/` : '/'}`,
              },
              { label: ui.planTransfers, host: 'laplandtransport.com', href: `https://laplandtransport.com${pfx}/` },
              { label: ui.planCarRental, host: 'laplandcarrental.com', href: `https://laplandcarrental.com${pfx}/` },
            ].map((l) => (
              <a
                key={l.host}
                href={l.href}
                target="_blank"
                rel="noopener"
                className="group flex items-center justify-between gap-4 px-4 py-3.5 rounded-xl bg-pink/5 border border-pink/20 hover:border-pink/50 hover:bg-pink/10 transition-all"
              >
                <div className="min-w-0">
                  <p className="font-heading text-lg text-night tracking-wide group-hover:text-pink transition-colors">{l.label}</p>
                  <p className="text-charcoal/55 text-xs mt-0.5">{l.host}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-pink shrink-0 group-hover:translate-x-1 transition-transform" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
