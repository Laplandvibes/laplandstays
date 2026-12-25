import { eriKuvatEnsin, eriKuvia } from '../lib/eriKuvat'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import NotFound from './NotFound'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import { buildLomarengasUrl, CABINS_API, type LomarengasArea } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import type { CabinAreaPageCopy, CabinAreaSlug } from './CabinArea.copy.types'
import enCopy from './CabinArea.copy.en'
import REFS from '../data/cabins/refs.json'
import MokkiKortti from '../components/MokkiKortti'
import { YLAKUVAT, type YlakuvaTunnus } from '../data/kuvat'
import { kuvanPaikka } from '../data/photoCredits'
import { Nuoli, Osio, OsionOtsikko, Ylaosa } from '../components/osat/osat'
import { sido, sidoLuvut } from '../components/osat/apu'

/**
 * /cabins/<area> — one page per resort or municipality listing the real Lomarengas rental cabins.
 *
 * WHY (Vesa 16.9.2026: "tarvitset sitä että sisältö vastaa hakuja"). OpenSEO measured
 * levi majoitus 8 100 searches/month, ruka mökit 3 600, ylläs majoitus 3 600, saariselkä
 * majoitus 3 600, levi mökit 1 900, mökki levi 1 600, ylläs mökit 1 600 — difficulty 0–12 —
 * and this site had no page that answered any of them: its only inventory was fetched in
 * the browser, invisible to Google. These pages are built from a committed feed dump
 * (scripts/gen-cabin-areas.mjs) and the prerender prints the first 60 cabins into the
 * crawlable body via routes.json `harvestRecord`, so the answer is in the HTML.
 *
 * Every site language has copy since 19.10.2026 (Vesa 18.10.: a reader who came for a hotel
 * and browses the site in Swedish or Japanese must find the cabins too, not a dead end).
 * Until then only fi/en/de existed and the other nine redirected to /cabins. OpenSEO
 * demand per market chose the words of each title (19.10.), not whether the page exists.
 * Lomarengas itself is only in Finnish and English: every other language links to the
 * English Lomarengas site and says so (dataNote, browseAll).
 *
 * 🔴 No stored prices. The dump's weekly prices go stale (Vesa removed "from" prices from
 * this site 22.8.2026). The daily Worker feed (/_cabins) is overlaid at runtime for the
 * cabins it covers; every other card says "price and free weeks on Lomarengas".
 */

const AREAS: CabinAreaSlug[] = [
  'levi', 'yllas', 'ruka', 'saariselka', 'pyha-luosto', 'rovaniemi',
  'inari', 'enontekio', 'utsjoki', 'muonio', 'kittila', 'sodankyla', 'salla', 'kemijarvi', 'posio', 'pello',
]

const cache: Partial<Record<Lang, CabinAreaPageCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: CabinAreaPageCopy }>> = {
  en: () => import('./CabinArea.copy.en'),
  fi: () => import('./CabinArea.copy.fi'),
  de: () => import('./CabinArea.copy.de'),
  ja: () => import('./CabinArea.copy.ja'),
  es: () => import('./CabinArea.copy.es'),
  'pt-BR': () => import('./CabinArea.copy.ptBR'),
  'zh-CN': () => import('./CabinArea.copy.zhCN'),
  ko: () => import('./CabinArea.copy.ko'),
  fr: () => import('./CabinArea.copy.fr'),
  it: () => import('./CabinArea.copy.it'),
  nl: () => import('./CabinArea.copy.nl'),
  sv: () => import('./CabinArea.copy.sv'),
}
preloadLazyCopy(cache, loaders)

/** Lomarengas search for the "browse all" button: the resort search where Lomarengas has one,
 *  else the municipality search (verified by page title 17.10.2026). Pyhä-Luosto spans two resorts,
 *  so it keeps the Lapland-wide search. */
const PARTNER_AREA: Record<CabinAreaSlug, LomarengasArea> = {
  levi: 'levi', yllas: 'yllas', ruka: 'ruka', saariselka: 'saariselka', 'pyha-luosto': 'lapland', rovaniemi: 'rovaniemi',
  enontekio: 'enontekio', inari: 'inari', utsjoki: 'utsjoki', salla: 'salla', kemijarvi: 'kemijarvi', posio: 'posio',
  kittila: 'kittila', pello: 'pello', sodankyla: 'sodankyla', muonio: 'muonio',
}

/** Destination guide on this site, when one exists. */
const DESTINATION: Partial<Record<CabinAreaSlug, string>> = {
  levi: '/destinations/levi', yllas: '/destinations/yllas', saariselka: '/destinations/saariselka', rovaniemi: '/destinations/rovaniemi',
  inari: '/destinations/inari', ruka: '/destinations/ruka', 'pyha-luosto': '/destinations/pyha-luosto',
}

/** Alueen oma yläkuva (data/kuvat.ts). Mökkisivulla on mökkikuva ja kohdesivulla maisema, joten sama kuva ei toistu (SAANNOT 135). */
const YLAKUVA: Record<CabinAreaSlug, YlakuvaTunnus> = {
  levi: 'mokit-levi', yllas: 'mokit-yllas', ruka: 'mokit-ruka', saariselka: 'mokit-saariselka', 'pyha-luosto': 'mokit-pyha-luosto', rovaniemi: 'mokit-rovaniemi', inari: 'mokit-inari',
  enontekio: 'alue-enontekio', utsjoki: 'alue-utsjoki', muonio: 'alue-muonio', kittila: 'alue-kittila', sodankyla: 'alue-sodankyla', salla: 'alue-salla',
  kemijarvi: 'alue-kemijarvi', posio: 'alue-posio', pello: 'alue-pello',
}

interface Cabin {
  id: string
  name: string
  slug: string
  place: string
  muni: string
  guests: number
  sqm: number
  br: number
  stars: number
  img: string
  /** Straight-line km to the nearest village or resort of the area (`ref`, a key of refs.json). */
  km?: number
  ref?: string
  /** 'near' | 'far' (JSON imports type it as string) */
  section?: string
}
interface AreaData {
  area: string; place: string; count: number; generated: string | null; cabins: Cabin[]
  split?: { near: number; far: number; nearKm: number }
}

const LOADERS: Record<CabinAreaSlug, () => Promise<{ default: AreaData }>> = {
  levi: () => import('../data/cabins/levi.json'),
  yllas: () => import('../data/cabins/yllas.json'),
  ruka: () => import('../data/cabins/ruka.json'),
  saariselka: () => import('../data/cabins/saariselka.json'),
  'pyha-luosto': () => import('../data/cabins/pyha-luosto.json'),
  rovaniemi: () => import('../data/cabins/rovaniemi.json'),
  enontekio: () => import('../data/cabins/enontekio.json'),
  inari: () => import('../data/cabins/inari.json'),
  utsjoki: () => import('../data/cabins/utsjoki.json'),
  salla: () => import('../data/cabins/salla.json'),
  kemijarvi: () => import('../data/cabins/kemijarvi.json'),
  posio: () => import('../data/cabins/posio.json'),
  kittila: () => import('../data/cabins/kittila.json'),
  pello: () => import('../data/cabins/pello.json'),
  sodankyla: () => import('../data/cabins/sodankyla.json'),
  muonio: () => import('../data/cabins/muonio.json'),
}

// refs.json keys a phrase by the copy-file ident (ptBR, zhCN), like the copy files.
const REF_KEY: Record<Lang, string> = { en: 'en', fi: 'fi', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'ptBR', 'zh-CN': 'zhCN', ko: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv' }
const refPhrase = (ref: string | undefined, lang: Lang): string | null => {
  const r = ref ? (REFS as unknown as Record<string, Record<string, string>>)[ref] : undefined
  if (!r) return null
  return r[REF_KEY[lang]] ?? r.en
}

/** Yhden luettelon mökkisivun (ei lähi- ja kaukoryhmää) väliotsikko luettelon yllä. Muilla alueilla otsikot tulevat ryhmistä (split). */
const LISTAN_OTSIKKO: Record<Lang, Partial<Record<string, string>>> = {
  en: { levi: 'Cabins to rent in Levi', 'pyha-luosto': 'Cabins to rent in Pyhä and Luosto', sodankyla: 'Cabins to rent in Sodankylä', pello: 'Cabins to rent in Pello' },
  fi: { levi: 'Levin vuokramökit', 'pyha-luosto': 'Vuokramökit Pyhällä ja Luostolla', sodankyla: 'Sodankylän vuokramökit', pello: 'Pellon vuokramökit' },
  de: { levi: 'Ferienhaus in Levi mieten', 'pyha-luosto': 'Ferienhaus in Pyhä und Luosto mieten', sodankyla: 'Ferienhaus in Sodankylä mieten', pello: 'Ferienhaus in Pello mieten' },
  ja: { levi: 'レヴィの貸別荘一覧', 'pyha-luosto': 'ピュハとルオストの貸別荘一覧', sodankyla: 'ソダンキュラの貸別荘一覧', pello: 'ペッロの貸別荘一覧' },
  es: { levi: 'Cabañas de alquiler en Levi', 'pyha-luosto': 'Cabañas de alquiler en Pyhä y Luosto', sodankyla: 'Cabañas de alquiler en Sodankylä', pello: 'Cabañas de alquiler en Pello' },
  'pt-BR': { levi: 'Cabanas para alugar em Levi', 'pyha-luosto': 'Cabanas para alugar em Pyhä e Luosto', sodankyla: 'Cabanas para alugar em Sodankylä', pello: 'Cabanas para alugar em Pello' },
  'zh-CN': { levi: '萊維出租木屋', 'pyha-luosto': '皮哈與盧奧斯托出租木屋', sodankyla: '索丹屈萊出租木屋', pello: '佩洛出租木屋' },
  ko: { levi: '레비 숙소 목록', 'pyha-luosto': '퓌해·루오스토 숙소 목록', sodankyla: '소단퀼래 숙소 목록', pello: '펠로 숙소 목록' },
  fr: { levi: 'Chalets à louer à Levi', 'pyha-luosto': 'Chalets à louer à Pyhä et à Luosto', sodankyla: 'Chalets à louer à Sodankylä', pello: 'Chalets à louer à Pello' },
  it: { levi: 'Chalet in affitto a Levi', 'pyha-luosto': 'Chalet in affitto a Pyhä e Luosto', sodankyla: 'Chalet in affitto a Sodankylä', pello: 'Chalet in affitto a Pello' },
  nl: { levi: 'Huisjes te huur in Levi', 'pyha-luosto': 'Huisjes te huur in Pyhä en Luosto', sodankyla: 'Huisjes te huur in Sodankylä', pello: 'Huisjes te huur in Pello' },
  sv: { levi: 'Hyr stuga i Levi', 'pyha-luosto': 'Hyr stuga i Pyhä och Luosto', sodankyla: 'Hyr stuga i Sodankylä', pello: 'Hyr stuga i Pello' },
}

/** Yläosan päänappi vie omaan listaan samalla sivulla. Lomarenkaalle siirrytään mökin kortista tai listan lopusta (SAANNOT 137). */
const NAYTA: Record<Lang, string> = {
  en: 'See {count} cabins', fi: 'Katso {count} mökkiä', de: '{count} Hütten ansehen', ja: '{count}件のコテージを見る', es: 'Ver {count} cabañas', 'pt-BR': 'Ver {count} cabanas',
  'zh-CN': '查看{count}棟木屋', ko: '코티지 {count}곳 보기', fr: 'Voir {count} chalets', it: 'Vedi {count} chalet', nl: 'Bekijk {count} huisjes', sv: 'Se {count} stugor',
}

/** Yläosaan jää johdannon alku (noin kolme riviä), loput ovat listan jälkeen. Viimeinen virke kertoo kortin tiedot (japanissa kaksi viimeistä). */
function jaaJohdanto(teksti: string, lang: Lang): [string, string] {
  const virkkeet = teksti.match(/[^.。!?]+[.。!?]+\s*/g) ?? [teksti]
  const tavoite = lang === 'ja' || lang === 'zh-CN' || lang === 'ko' ? 50 : 100
  const enintaan = virkkeet.length - (lang === 'ja' ? 2 : 1)
  let n = 1
  while (n < enintaan && virkkeet.slice(0, n).join('').length < tavoite) n++
  return [virkkeet.slice(0, n).join('').trim(), virkkeet.slice(n).join('').trim()]
}

/** Muiden alueiden linkeissä pitkästä otsikosta vain alku: "Rukan mökit ja Kuusamon järviseudun vuokramökit" on "Rukan mökit". Pyhän ja Luoston nimessä on kaksi paikkaa. */
const linkinNimi = (alue: CabinAreaSlug, h1: string) => (h1.length > 34 && alue !== 'pyha-luosto' ? h1.split(/ (?:ja|och|en bij|utanför) /)[0] : h1)

const PAGE = 24
/** Puhelimella ensin kahdeksan mökkiä: 24 korttia allekkain olisi yli kymmenen ruutua (SAANNOT 53). */
const alkuun = () => (window.matchMedia('(max-width: 639.98px)').matches ? 8 : PAGE)
/** Korttien palstat ruudulla (ls.css .st-mokit--lista): vajaata riviä ei näytetä, kun listasta näkyy vain osa. */
const PALSTOJA = () => (window.matchMedia('(min-width: 1440px)').matches ? 4 : window.matchMedia('(min-width: 1024px)').matches ? 3 : window.matchMedia('(min-width: 640px)').matches ? 2 : 1)

// Daily "week from" price for EVERY cabin (Worker /_cabins?prices=1, 2026-09-17), not only
// the 12/group of the showcase feed. The dated note under the grid says when the prices were
// read, so a reader never mistakes a Tuesday price for a promise. Falls back to the showcase
// feed if the price endpoint is unavailable.
type LiveFeed = { groups: Record<string, { id: string; weeklyFrom: number | null }[]> }
type PriceFeed = { updatedAt: string | null; prices: Record<string, number> }
let liveCache: Map<string, number> | null = null
let liveUpdatedAt: string | null = null
let livePromise: Promise<Map<string, number>> | null = null
function loadLivePrices(): Promise<Map<string, number>> {
  if (liveCache) return Promise.resolve(liveCache)
  if (!livePromise) {
    livePromise = fetch(CABINS_API + '?prices=1')
      .then((r) => (r.ok ? (r.json() as Promise<PriceFeed>) : null))
      .then(async (p) => {
        const m = new Map<string, number>()
        if (p && p.prices && Object.keys(p.prices).length > 0) {
          for (const [id, price] of Object.entries(p.prices)) if (price >= 100 && price <= 20000) m.set(String(id), price)
          liveUpdatedAt = p.updatedAt
        } else {
          const d = await fetch(CABINS_API).then((r) => (r.ok ? (r.json() as Promise<LiveFeed>) : null)).catch(() => null)
          if (d && d.groups) for (const arr of Object.values(d.groups)) for (const c of arr) if (c.weeklyFrom) m.set(String(c.id), c.weeklyFrom)
        }
        liveCache = m
        return m
      })
      .catch(() => new Map<string, number>())
  }
  return livePromise
}

// Today's photo for each card from the Worker's daily feed index (/_cabins?ids=, at most 24 ids
// a call, cached 30 min). The committed data file carries a photo URL too, but Channable
// re-issues every templated image: measured 17.10.2026, all 1 259 stored photos answered 404
// and every card showed the empty gradient. id → today's URL; null = the Worker does not list
// the cabin (Kuusamo outside Ruka village), so the stored URL is the only one there is.
const freshImg = new Map<string, string | null>()
let freshFailed = false
const freshInFlight = new Set<string>()
/** Kortissa näkyvä kuva: päivän osoite, muuten listan oma. Ennen vastausta kuvaa ei ole. */
const kuvaNyt = (x: { id: string; img: string | null }) => (freshImg.has(x.id) ? freshImg.get(x.id) || x.img : freshFailed ? x.img : null)
/** Palauttaa true, kun uusia kuvia saapui (muuten sivua ei piirretä uudelleen). */
async function loadFreshImages(ids: string[]): Promise<boolean> {
  const want = ids.filter((id) => !freshImg.has(id) && !freshInFlight.has(id))
  if (!want.length || freshFailed) return false
  want.forEach((id) => freshInFlight.add(id))
  const batches: string[][] = []
  for (let i = 0; i < want.length; i += 24) batches.push(want.slice(i, i + 24))
  await Promise.all(batches.map(async (batch) => {
    try {
      const r = await fetch(`${CABINS_API}?ids=${batch.join(',')}`)
      if (!r.ok) throw new Error(String(r.status))
      const d = (await r.json()) as { cabins?: { id: string; img?: string }[] }
      const got = new Map((d.cabins || []).map((c) => [String(c.id), c.img || null]))
      for (const id of batch) freshImg.set(id, got.get(id) ?? null)
    } catch {
      freshFailed = true
    } finally {
      batch.forEach((id) => freshInFlight.delete(id))
    }
  }))
  return true
}

const SITE_URL = 'https://laplandstays.com'

/** Montako mökkiä lukija on avannut alueittain (lähellä, kauempana): lista on sama, kun hän palaa sivulle. */
const avattu = new Map<CabinAreaSlug, [number, number]>()

export default function CabinArea() {
  const { area } = useParams<{ area: string }>()
  const lang = useLang()
  const to = useLocalePath()
  const copy = useLazyCopy(lang, cache, loaders)
  const slug = (AREAS as string[]).includes(area || '') ? (area as CabinAreaSlug) : null

  const [data, setData] = useState<AreaData | null>(null)
  const [live, setLive] = useState<Map<string, number> | null>(liveCache)
  const [shown, setShown] = useState(() => (slug && avattu.get(slug)?.[0]) || alkuun())
  const [shownFar, setShownFar] = useState(() => (slug && avattu.get(slug)?.[1]) || alkuun())
  const [tuoreita, setFreshTick] = useState(0)

  // A split area (Ruka) shows two lists, each with its own "show more".
  const groups = useMemo(() => {
    if (!data) return null
    if (!data.split) return { near: eriKuvatEnsin(data.cabins, kuvaNyt), far: [] as Cabin[] }
    return { near: eriKuvatEnsin(data.cabins.filter((x) => x.section !== 'far'), kuvaNyt), far: eriKuvatEnsin(data.cabins.filter((x) => x.section === 'far'), kuvaNyt) }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- kuvat ovat moduulin välimuistissa, tuoreita kertoo niiden saapuneen
  }, [data, tuoreita])

  useEffect(() => {
    if (!groups) return
    const ids = [...groups.near.slice(0, shown), ...groups.far.slice(0, shownFar)].map((c) => c.id)
    // Vain uusista kuvista piirretään uudelleen: järjestys riippuu kuvista, joten muuten tämä kutsuisi itseään.
    loadFreshImages(ids).then((uusia) => { if (uusia) setFreshTick((t) => t + 1) })
  }, [groups, shown, shownFar])

  useEffect(() => {
    if (!slug) return
    let alive = true
    setData(null)
    setShown(avattu.get(slug)?.[0] ?? alkuun())
    setShownFar(avattu.get(slug)?.[1] ?? alkuun())
    LOADERS[slug]().then((mod) => { if (alive) setData(mod.default) })
    loadLivePrices().then((m) => { if (alive) setLive(m) })
    return () => { alive = false }
  }, [slug])

  const nf = useMemo(() => {
    try { return new Intl.NumberFormat(lang, { maximumFractionDigits: 0 }) } catch { return new Intl.NumberFormat('en', { maximumFractionDigits: 0 }) }
  }, [lang])
  const priceDate = useMemo(() => {
    if (!live || !liveUpdatedAt) return null
    try { return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'numeric', year: 'numeric' }).format(new Date(liveUpdatedAt)) } catch { return liveUpdatedAt.slice(0, 10) }
  }, [lang, live])

  if (!slug) return <NotFound />

  const naytaLisaa = (kauempaa = false) => {
    const maara: [number, number] = kauempaa ? [shown, shownFar + PAGE] : [shown + PAGE, shownFar]
    avattu.set(slug, maara)
    setShown(maara[0])
    setShownFar(maara[1])
  }

  const c = copy.areas[slug]
  const count = data?.count ?? 0
  const luvut = (t: string) => t
    .replace('{count}', nf.format(count))
    .replace('{near}', nf.format(data?.split?.near ?? 0))
    .replace('{far}', nf.format(data?.split?.far ?? 0))
  const [alku, loput] = jaaJohdanto(c.intro, lang).map(luvut)
  const browseHref = buildLomarengasUrl(PARTNER_AREA[slug], `cabinpage_${slug}_all`, lang)
  const destination = DESTINATION[slug]
  const split = data?.split && c.split ? c.split : null
  const sentenceGap = lang === 'ja' || lang === 'zh-CN' ? '' : ' '

  const card = (cabin: Cabin) => {
    const from = refPhrase(cabin.ref, lang)
    // Until the index answers, no <img>: the stored URL is likely dead and would flash the empty card first.
    const img = kuvaNyt(cabin)
    return (
      <MokkiKortti
        key={cabin.id}
        m={{ id: cabin.id, name: cabin.name, img, slug: cabin.slug, place: cabin.place, muni: cabin.muni, p: cabin.guests, pe: 0, sqm: cabin.sqm, br: cabin.br, stars: cabin.stars, weeklyFrom: live?.get(cabin.id) ?? null }}
        sid={`cabinpage_${slug}`}
        lang={lang}
        t={copy}
        nf={nf}
        otsikko="h3"
        etaisyys={from && cabin.km != null ? (cabin.km < 1 ? copy.distanceUnder1 : copy.distance.replace('{km}', nf.format(cabin.km))).replace('{from}', from) : undefined}
        eiHintaa={copy.priceOnPartner}
        tahdet={copy.starsLabel}
      />
    )
  }

  const grid = (list: Cabin[], pyydetty: number, more: () => void) => {
    // Aluksi vain mökit, joilla on oma kuva: saman pihapiirin samakuvaiset tulevat näkyviin Näytä lisää -napista.
    const eri = eriKuvia(list, kuvaNyt)
    const n = pyydetty === alkuun() && eri < Math.min(pyydetty, list.length) ? Math.max(PALSTOJA(), eri - (eri % PALSTOJA())) : pyydetty
    return (
    <>
      <div className="st-mokit st-mokit--lista">{list.slice(0, n).map(card)}</div>
      {n < list.length && (
        <button type="button" onClick={more} className="ev-nappi ev-nappi--toinen st-lisaa">
          {sentenceGap ? `${copy.showMore} (${nf.format(n)}/${nf.format(list.length)})` : `${copy.showMore}（${nf.format(n)}/${nf.format(list.length)}）`}<Nuoli suunta="alas" />
        </button>
      )}
    </>
    )
  }

  const crumbs = [
    { '@type': 'ListItem', position: 1, name: copy.breadcrumbHome, item: `${SITE_URL}${to('/')}`.replace(/\/?$/, '/') },
    { '@type': 'ListItem', position: 2, name: copy.breadcrumbCabins, item: `${SITE_URL}${to('/cabins')}/` },
    { '@type': 'ListItem', position: 3, name: c.h1, item: `${SITE_URL}${to(`/cabins/${slug}`)}/` },
  ]

  return (
    <>
      <SEO
        title={c.seo.title}
        description={c.seo.description}
        canonicalPath={`/cabins/${slug}`}
        ogImage="https://laplandstays.com/og-default.jpg"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs }}
      />

      <div className="st-sivu" data-lataa={data ? undefined : ''}>
        <Ylaosa
          kuva={YLAKUVA[slug]}
          alt={kuvanPaikka(YLAKUVAT[YLAKUVA[slug]].src, lang) ?? c.h1}
          murut={(
            <nav aria-label={copy.breadcrumbCabins}>
              <ol className="flex flex-wrap items-center gap-x-2">
                <li><Link to={to('/')} className="inline-flex items-center">{copy.breadcrumbHome}</Link></li>
                <li className="flex items-center gap-x-2"><span aria-hidden="true">›</span><Link to={to('/cabins')} className="inline-flex items-center">{copy.breadcrumbCabins}</Link></li>
              </ol>
            </nav>
          )}
          otsikko={sido(c.h1)}
          johdanto={alku}
        >
          <a href="#mokit" className="ev-nappi ev-nappi--teko">{NAYTA[lang].replace('{count}', nf.format(count))}<Nuoli suunta="alas" /></a>
          {destination && <Link to={to(destination)} className="ev-nappi st-nappi-reuna">{copy.destinationLink}<Nuoli /></Link>}
        </Ylaosa>

        <Osio id="mokit">
          {!c.split && LISTAN_OTSIKKO[lang][slug] && <div className="st-otsake"><OsionOtsikko otsikko={LISTAN_OTSIKKO[lang][slug]!} /></div>}
          {!groups ? (
            <div className="st-mokit st-mokit--lista">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="st-mokki--odottaa" />)}</div>
          ) : split ? (
            <>
              <div className="st-otsake"><OsionOtsikko otsikko={split.nearH2} johdanto={split.nearNote} /></div>
              {grid(groups.near, shown, () => naytaLisaa())}
              {groups.far.length > 0 && (
                <div className="mt-14">
                  <div className="st-otsake"><OsionOtsikko otsikko={split.farH2} johdanto={split.farNote} /></div>
                  {grid(groups.far, shownFar, () => naytaLisaa(true))}
                </div>
              )}
            </>
          ) : (
            // One list: the area has no far cabins, or no section headings in this language.
            grid([...groups.near, ...groups.far], shown, () => naytaLisaa())
          )}

          <div className="st-lista-loppu">
            {loput && <p>{sidoLuvut(loput)}</p>}
            <a href={browseHref} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lomarengas', `cabinpage_${slug}_all`, browseHref)} className="ev-linkki">{copy.browseAll}<Nuoli suunta="ulos" /></a>
          </div>
          {/* Japanese and Chinese sentences end in 。 and run on without a space. */}
          <p className="st-pieni mt-6 max-w-[110ch]">
            {copy.dataNote}
            {data?.cabins.some((x) => x.km != null) ? sentenceGap + copy.distanceNote : ''}
            {priceDate ? sentenceGap + copy.pricesDated.replace('{date}', priceDate) : ''}
          </p>
        </Osio>

        <Osio otsikko={copy.otherAreasH2}>
          <div className="st-valinnat st-valinnat--muut">
            {AREAS.filter((a) => a !== slug).map((a) => <Link key={a} to={to(`/cabins/${a}`)}>{linkinNimi(a, copy.areas[a].h1)}<Nuoli /></Link>)}
          </div>
        </Osio>
      </div>
    </>
  )
}
