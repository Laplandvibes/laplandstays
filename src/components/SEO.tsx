import { useEffect } from 'react'
import { dedupeHeadLinks } from '../shared/seo/dedupeHeadLinks'
import { useLang } from '../i18n/useLang'

const SITE_URL = 'https://laplandstays.com'

/**
 * Sivun oma jakokortti lukijan kielellä. Nimet ovat samat, jotka rakennuksen viimeinen vaihe (scripts/og-jako.mjs) kirjoittaa
 * valmiille sivuille: /og/<polku viivoilla>[-kieli].jpg, ja sivustokortti /og.jpg tai /og/etusivu-<kieli>.jpg. Kauden valitsee
 * functions/og. Tätä käytetään, kun lukija siirtyy sivulta toiselle. Avatulla osoitteella voittaa valmiin sivun oma arvo (LANDED).
 */
const SIVUSTOKORTTI = new Set(['/', '/privacy', '/terms', '/cookie-policy', '/404'])
function jakokortti(polku: string, lang: string): string {
  const kieli = lang === 'en' ? '' : `-${lang.toLowerCase()}`
  const p = polku.replace(/\/+$/, '') || '/'
  if (SIVUSTOKORTTI.has(p)) return kieli ? `${SITE_URL}/og/etusivu${kieli}.jpg` : `${SITE_URL}/og.jpg`
  return `${SITE_URL}/og/${p.slice(1).replace(/\//g, '-')}${kieli}.jpg`
}

interface SEOProps {
  title: string
  description: string
  canonicalPath: string
  keywords?: string[]
  jsonLd?: object | object[]
  /**
   * Restrict the emitted hreflang alternates to these langs (e.g. ['fi'] for a
   * Finnish-market-only page whose route exists ONLY under /fi). Default:
   * every supported locale. Must mirror the route's "locales" restriction in
   * scripts/routes.json, or hydration would advertise ghost locale URLs the
   * prerenderer (and the router) do not serve. Pass a MODULE-LEVEL const, not
   * an inline array literal — this is an effect dependency.
   */
  hreflangLangs?: string[]
  /**
   * Language → path (without the language prefix) for a page whose versions live at DIFFERENT
   * paths (src/i18n/pageClusters.ts, e.g. /fi/iglumajoitus ↔ /glass-igloos). Overrides
   * hreflangLangs; must match the route's "hreflangCluster" in scripts/routes.json, which the
   * prerenderer reads. Pass a MODULE-LEVEL object, not an inline literal (effect dependency).
   */
  hreflangPaths?: Partial<Record<string, string>>
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

// 🔴 The share card the PRERENDERER wrote for the URL the visitor landed on.
// Since 2026-09-21 the prerenderer gives key pages their own card
// (routes.json ogImage -> /og/<slug>.jpg, summer/winter), with a content hash
// in ?v=. Captured at module load, before any effect runs: on the landed URL
// the prerendered value wins; after a client-side navigation the name comes
// from jakokortti() above.
const LANDED =
  typeof document === 'undefined'
    ? null
    : {
        path: window.location.pathname,
        og: document.head.querySelector('meta[property="og:image"]')?.getAttribute('content') || null,
      }

// Clone + inject inLanguage on every typed node so each locale URL signals the
// right language.
function injectInLanguage(node: unknown, bcp47: string): unknown {
  if (Array.isArray(node)) return node.map((n) => injectInLanguage(n, bcp47))
  if (node && typeof node === 'object') {
    const o = node as Record<string, unknown>
    if (o['@type'] && o.inLanguage === undefined) o.inLanguage = bcp47
    if (Array.isArray(o['@graph'])) o['@graph'] = (o['@graph'] as unknown[]).map((n) => injectInLanguage(n, bcp47))
    return o
  }
  return node
}

// Murupolun osoitteet sivun omalla kielellä ja kauttaviivalla. Sivut kirjoittavat BreadcrumbListinsä
// englanninkielisillä osoitteilla (https://laplandstays.com/destinations/levi), joten /fi/-sivu kertoi
// Googlelle olevansa englanninkielinen osoite ilman kauttaviivaa (mitattu livestä 20.10.2026). Sivun oma
// muru (viimeinen) = tämän sivun canonical, myös kun kielellä on eri polku (/fi/iglumajoitus); muut
// saman sivuston murut saavat kielen etuliitteen.
const LOCALE_PATH_RE = /^\/(fi|de|ja|es|br|cn|kr|fr|it|nl|sv)(?=\/|$)/
function localizeCrumbs(node: unknown, localePrefix: string, pageUrl: string): unknown {
  if (Array.isArray(node)) return node.map((n) => localizeCrumbs(n, localePrefix, pageUrl))
  const o = node as { '@type'?: string; itemListElement?: { item?: unknown }[] } | null
  if (!o || o['@type'] !== 'BreadcrumbList' || !Array.isArray(o.itemListElement)) return node
  const list = o.itemListElement
  list.forEach((it, i) => {
    if (typeof it.item !== 'string' || !it.item.startsWith(SITE_URL)) return
    if (i === list.length - 1) { it.item = pageUrl; return }
    const path = it.item.slice(SITE_URL.length).replace(LOCALE_PATH_RE, '') || '/'
    it.item = `${SITE_URL}${localePrefix}${path === '/' ? '' : path}`.replace(/\/?$/, '/')
  })
  return node
}

// Muiden schema-olioiden (Article.mainEntityOfPage, TouristDestination/City.url, Person.url) sisäiset osoitteet
// samaan muotoon kuin kanoninen, hreflang ja sivukartta: sivun OMA kieliversio ja loppukauttaviiva. Ne olivat
// englannin kauttaviivattomia (https://laplandstays.com/about, joka ohjautuu 308) joka kielellä; murupolku oli jo
// korjattu 20.10. (localizeCrumbs). Mitattu 12.–13.11.2026, mittari lv-ops scripts/audit_jsonld_osoitteet.mjs.
// - sivun oma osoite (canonicalPath tai jokin hreflangPaths-poluista, esim. /glass-igloos ↔ /iglumajoitus) → pageUrl
// - muu polullinen osoite → sivun kieliversio + kauttaviiva; juuri → https://laplandstays.com/
// - tiedostot (.jpg), ankkurit ja ulkoiset osoitteet jäävät ennalleen; BreadcrumbList hoidetaan localizeCrumbsissa
const INTERNAL_URL = /^https:\/\/laplandstays\.com((?:\/[A-Za-z0-9_-]+)*)\/?$/
function localizeUrls(node: unknown, localePrefix: string, pageUrl: string, ownPaths: Set<string>, key = ''): unknown {
  if (typeof node === 'string') {
    const m = INTERNAL_URL.exec(node)
    if (!m) return node
    const raw = m[1] || '/'
    if (raw === '/' && key !== 'item') return `${SITE_URL}/`
    const path = raw.replace(LOCALE_PATH_RE, '') || '/'
    if (ownPaths.has(path)) return pageUrl
    return `${SITE_URL}${localePrefix}${path === '/' ? '' : path}/`
  }
  if (Array.isArray(node)) return node.map((n) => localizeUrls(n, localePrefix, pageUrl, ownPaths, key))
  if (node && typeof node === 'object') {
    if ((node as { '@type'?: unknown })['@type'] === 'BreadcrumbList') return node
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) out[k] = localizeUrls(v, localePrefix, pageUrl, ownPaths, k)
    return out
  }
  return node
}

export default function SEO({
  title,
  description,
  canonicalPath,
  keywords,
  jsonLd,
  hreflangLangs,
  hreflangPaths,
}: SEOProps) {
  const lang = useLang()
  // URL prefix uses the path token (/kr for ko, /br for pt-BR, /cn for zh-CN); other locales = lang code.
  const PATH_PREFIX: Record<string, string> = { en: '', fi: '/fi', de: '/de', ja: '/ja', es: '/es', 'pt-BR': '/br', 'zh-CN': '/cn', ko: '/kr', fr: '/fr', it: '/it', nl: '/nl', sv: '/sv' }
  const OG_LOCALE: Record<string, string> = { en: 'en_US', fi: 'fi_FI', de: 'de_DE', ja: 'ja_JP', es: 'es_ES', 'pt-BR': 'pt_BR', 'zh-CN': 'zh_TW', ko: 'ko_KR', fr: 'fr_FR', it: 'it_IT', nl: 'nl_NL', sv: 'sv_SE' }
  const BCP47: Record<string, string> = { en: 'en-US', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR', 'zh-CN': 'zh-Hant', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE' }
  const localePrefix = PATH_PREFIX[lang] ?? ''
  const ogLocale = OG_LOCALE[lang] ?? 'en_US'
  const bcp47 = BCP47[lang] ?? 'en-US'

  // JSON-LD is rendered as real <script> elements below (React 19 hoists them to
  // <head>) so the schema lands in the prerendered static HTML, a useEffect
  // injection does not run during SSG/prerender.
  const pageUrl = `${SITE_URL}${localePrefix}${canonicalPath}`.replace(/\/?$/, '/')
  const jsonLdItems = jsonLd
    ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).map(
        (obj) => localizeUrls(
          localizeCrumbs(injectInLanguage(JSON.parse(JSON.stringify(obj)), bcp47), localePrefix, pageUrl),
          localePrefix,
          pageUrl,
          new Set([canonicalPath, ...Object.values(hreflangPaths ?? {})].filter((p): p is string => !!p).map((p) => p.replace(/\/+$/, '') || '/')),
        ) as object,
      )
    : []

  useEffect(() => {
    document.title = title

    // Trailing-slash form matches the prerendered static HTML (Cloudflare Pages
    // serves /path/index.html at /path/ with 200; the no-slash form 308-redirects).
    const canonical = `${SITE_URL}${localePrefix}${canonicalPath}`.replace(/\/?$/, '/')

    upsertMeta('meta[name="description"]', 'name', 'description', description)
    if (keywords?.length) {
      upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords.join(', '))
    }

    upsertLink('canonical', canonical)

    // Reflect language on <html lang> for screen readers and crawlers.
    document.documentElement.lang = bcp47

    // hreflang alternates, one per supported locale + x-default.
    // Short codes (en, fi, pt-BR, …) + trailing-slash hrefs: must match the
    // prerenderer (_prerender_routes.mjs) and sitemap.xml exactly so hydration
    // doesn't disagree with the static HTML.
    const oldAlts = document.head.querySelectorAll('link[rel="alternate"][data-seo-hreflang]')
    oldAlts.forEach((el) => el.remove())
    // Cross-path page (pageClusters.ts): the languages are the cluster's, in PATH_PREFIX order
    // (= the prerenderer's locale order), each at its own path.
    const HREFLANGS = (hreflangPaths ? Object.keys(PATH_PREFIX).filter((l) => hreflangPaths[l]) : hreflangLangs ?? Object.keys(PATH_PREFIX)).filter(
      (l): l is keyof typeof PATH_PREFIX => l in PATH_PREFIX,
    )
    const pathOf = (l: string) => hreflangPaths?.[l] ?? canonicalPath
    // zh-CN-avain julkaistaan koodeilla zh-Hant + zh (Taiwanin perinteinen, 17.9.2026) — sama pari
    // kuin prerenderissä ja sitemapissa, muuten hydraatio riitelisi staattisen HTML:n kanssa.
    const HREFLANG_CODES: Record<string, string[]> = { 'zh-CN': ['zh-Hant', 'zh'] }
    HREFLANGS.forEach((l) => {
      for (const code of HREFLANG_CODES[l] ?? [l]) {
        const link = document.createElement('link')
        link.setAttribute('rel', 'alternate')
        link.setAttribute('hreflang', code)
        link.setAttribute('href', `${SITE_URL}${PATH_PREFIX[l]}${pathOf(l)}`.replace(/\/?$/, '/'))
        link.setAttribute('data-seo-hreflang', 'true')
        document.head.appendChild(link)
      }
    })
    // x-default mirrors the prerenderer: the EN URL when EN is among the
    // alternates, otherwise the first restricted locale's own URL.
    const xDefaultLang = HREFLANGS.includes('en') || HREFLANGS.length === 0 ? 'en' : HREFLANGS[0]
    const xDefaultPrefix = PATH_PREFIX[xDefaultLang] ?? ''
    const xDefault = document.createElement('link')
    xDefault.setAttribute('rel', 'alternate')
    xDefault.setAttribute('hreflang', 'x-default')
    xDefault.setAttribute('href', `${SITE_URL}${xDefaultPrefix}${pathOf(xDefaultLang)}`.replace(/\/?$/, '/'))
    xDefault.setAttribute('data-seo-hreflang', 'true')
    document.head.appendChild(xDefault)

    // 🔴 Esirenderöijä kirjoitti samat kanoniset ja hreflangit staattiseen HTML:ään, ja yllä oleva
    // poisto koskee vain tämän komponentin omia (data-seo-hreflang) ⇒ renderöidyssä sivussa oli
    // 28 hreflangia ja 14 kaksoiskappaletta (mitattu livenä 25.9.2026). Arvot ovat identtiset,
    // joten tämä ei ollut hakukonevirhe, mutta tupla peittää alleen sen vian joka olisi:
    // sama kieli osoittamassa kahteen ERI osoitteeseen. Poistaa vain TARKAT kaksoiskappaleet.
    dedupeHeadLinks()

    // Open Graph
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'LaplandStays')
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical)
    const ogImageV = LANDED?.og && LANDED.path === window.location.pathname ? LANDED.og : jakokortti(canonicalPath, lang)
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImageV)
    upsertMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200')
    upsertMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630')
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', ogLocale)

    // Twitter Card
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageV)
    upsertMeta('meta[name="twitter:site"]', 'name', 'twitter:site', '@laplandvibes')
  }, [title, description, canonicalPath, lang, keywords, localePrefix, ogLocale, bcp47, hreflangLangs, hreflangPaths])

  return (
    <>
      {jsonLdItems.map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}
    </>
  )
}

export { SITE_URL, DEFAULT_OG }
