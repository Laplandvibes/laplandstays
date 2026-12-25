import { eriKuvatEnsin } from '../lib/eriKuvat'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { buildLomarengasUrl, CABINS_API, type LomarengasArea } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import type { Lang } from '../i18n/useLang'
import { useValinta } from '../lib/matkapaivat'
import MokkiKortti, { type Mokki } from './MokkiKortti'
import { Nuoli } from './osat/osat'
import { sido, taustat } from './osat/apu'

// Live cabin cards with REAL Lomarengas photos, served by the affiliate
// Worker's /_cabins endpoint (Adtraction product feed pfid 375, cached in KV,
// refreshed every 24h so delisted cabins drop off automatically). Photo use is
// explicitly allowed by the Lomarengas programme (unlike hotel partners); the
// Lomarengas wordmark stays visible in the band header (programme term).
// Every CTA routes through go/lomarengas so clicks land in D1 with an epi
// placement tag. If the fetch fails (adblock, offline), the band hides itself.

type ApiKey = 'levi' | 'yllas' | 'ruka' | 'saariselka'
/** Areas the live /_cabins feed does not group (it knows four resorts): served from the site's own
 *  per-area snapshot, the same file the /cabins/<area> page lists (Vesa 24.10.2026: "lomarenkaasta puuttuu
 *  uudet kaupungit"). No weekly price there: the snapshot is up to a week old and a stale price is worse than none. */
type StaticKey = 'pyha-luosto' | 'rovaniemi' | 'inari'
type GroupKey = ApiKey | StaticKey

type StaticFile = { count: number; generated: string; cabins: { id: string; name: string; img: string; slug: string; place: string; muni: string; guests: number; sqm: number | null; br: number | null; stars: number | null }[] }
const STATIC_LOADERS: Record<StaticKey, () => Promise<{ default: StaticFile }>> = {
  'pyha-luosto': () => import('../data/cabins/pyha-luosto.json') as Promise<{ default: StaticFile }>,
  rovaniemi: () => import('../data/cabins/rovaniemi.json') as Promise<{ default: StaticFile }>,
  inari: () => import('../data/cabins/inari.json') as Promise<{ default: StaticFile }>,
}
/** Lomarengas search behind "browse all": Pyhä–Luosto has no Lomarengas area of its own (CabinArea PARTNER_AREA). */
const MORE_AREA: Record<GroupKey, LomarengasArea> = {
  levi: 'levi', yllas: 'yllas', ruka: 'ruka', saariselka: 'saariselka', 'pyha-luosto': 'lapland', rovaniemi: 'rovaniemi', inari: 'inari',
}
const isStatic = (k: GroupKey): k is StaticKey => k in STATIC_LOADERS

type ApiData = {
  updatedAt: string
  totals: Record<string, number>
  groups: Record<string, Mokki[]>
}

export type ShowcaseCopy = {
  eyebrow: string
  h2: string
  lead: string
  weekFrom: string
  guestsLabel: string
  bedroomsLabel: string
  sizeLabel: string
  viewCabin: string
  browseAll: string
  dataNote: string
}

/** Linkki kumppanin sivulle, kun oma mökkilista on jo vieressä. Ei lukumäärää: päivittäisen syötteen ja oman listan luvut eroavat muutamalla. */
const LOMARENKAALLA: Record<Lang, string> = {
  fi: 'Alueen mökit Lomarenkaalla', en: 'The area on Lomarengas', de: 'Die Region bei Lomarengas', sv: 'Området hos Lomarengas', nl: 'Het gebied bij Lomarengas',
  fr: 'La région chez Lomarengas', it: 'La zona su Lomarengas', es: 'La zona en Lomarengas', 'pt-BR': 'A região na Lomarengas',
  ja: 'Lomarengasでこのエリアを見る', ko: 'Lomarengas에서 이 지역 보기', 'zh-CN': '在Lomarengas查看此地區',
}
/** Saman talon asunnot (Levi Star West A ja B) ovat samalla kuvalla: nostoihin niistä vain yksi. */
const talo = (nimi: string) => nimi.replace(/(\s+(?:[a-zåäö]{1,2}\s?\d*|\d+[a-z]?))+$/i, '').toLowerCase()
const eriTalot = (mokit: Mokki[], n: number) => {
  const nahty = new Set<string>()
  const eri = mokit.filter((m) => { const t = talo(m.name); if (nahty.has(t)) return false; nahty.add(t); return true })
  return eriKuvatEnsin([...eri, ...mokit.filter((m) => !eri.includes(m))], (m) => m.img).slice(0, n)
}

const TABS: ApiKey[] = ['levi', 'yllas', 'ruka', 'saariselka']
const CARDS_SHOWN = 6

let cabinsCache: ApiData | null = null
let cabinsPromise: Promise<ApiData | null> | null = null
function loadCabins(): Promise<ApiData | null> {
  if (cabinsCache) return Promise.resolve(cabinsCache)
  if (!cabinsPromise) {
    cabinsPromise = fetch(CABINS_API)
      .then((r) => (r.ok ? (r.json() as Promise<ApiData>) : null))
      .then((d) => {
        if (d && d.groups && d.totals) cabinsCache = d
        return cabinsCache
      })
      .catch(() => null)
  }
  return cabinsPromise
}

/** Internal /cabins/<area> pages exist in every site language (fi/en/de 16.9.2026, the other nine
 *  19.10.2026); callers pass localized hrefs + a label so the band links to the crawlable inventory page too. */
export default function CabinShowcase({ copy, areaNames, lang, areaHrefs, areaLinkLabel, extraTabs = [], staticNote }: { copy: ShowcaseCopy; areaNames: string[]; lang: Lang; areaHrefs?: Partial<Record<GroupKey, string>>; areaLinkLabel?: string; extraTabs?: { key: StaticKey; name: string }[]; /** Data note for snapshot tabs, `{date}` = list date. */ staticNote?: string }) {
  const [data, setData] = useState<ApiData | null>(cabinsCache)
  const [failed, setFailed] = useState(false)
  const [tab, setTab] = useValinta<GroupKey>('mokkialue', () => 'levi')
  const [staticGroups, setStaticGroups] = useState<Partial<Record<StaticKey, { total: number; generated: string; cabins: Mokki[] }>>>({})

  useEffect(() => {
    if (!isStatic(tab) || staticGroups[tab]) return
    let alive = true
    STATIC_LOADERS[tab]().then((m) => {
      if (!alive) return
      const cabins: Mokki[] = m.default.cabins.map((c) => ({
        id: c.id, name: c.name, img: c.img, slug: c.slug, place: c.place, muni: c.muni,
        p: c.guests ?? null, pe: 0, sqm: c.sqm ?? null, br: c.br ?? null, stars: c.stars ?? null, weeklyFrom: null,
      }))
      setStaticGroups((g) => ({ ...g, [tab]: { total: m.default.count, generated: m.default.generated, cabins } }))
    }).catch(() => {})
    return () => { alive = false }
  }, [tab, staticGroups])

  useEffect(() => {
    let alive = true
    loadCabins().then((d) => {
      if (!alive) return
      if (d) setData(d)
      else setFailed(true)
    })
    return () => {
      alive = false
    }
  }, [])

  const nf = useMemo(() => {
    try {
      return new Intl.NumberFormat(lang, { maximumFractionDigits: 0 })
    } catch {
      return new Intl.NumberFormat('en', { maximumFractionDigits: 0 })
    }
  }, [lang])

  if (failed) return null

  const sidTab = tab.replace(/-/g, '_')
  const group = isStatic(tab) ? staticGroups[tab] : undefined
  const cabins = isStatic(tab)
    ? eriTalot(group?.cabins ?? [], CARDS_SHOWN)
    : data ? eriTalot(data.groups[tab] ?? [], CARDS_SHOWN) : []
  const total = isStatic(tab) ? group?.total ?? 0 : data?.totals[tab] ?? 0
  const ready = isStatic(tab) ? !!group : !!data
  const moreHref = buildLomarengasUrl(MORE_AREA[tab], `cabin_more_${sidTab}`, lang)
  const tabs: { key: GroupKey; name: string }[] = [...TABS.map((key, i) => ({ key, name: areaNames[i] ?? key })), ...extraTabs]

  return (
    <section id="mokit" className="ev-osio st-osa" style={taustat('jaa', 'jaa')}>
      <div className="ev-sisus">
        <div className="st-mokit-otsake">
          <div>
            <h2 className="ev-h2">{sido(copy.h2)}</h2>
            <p>{copy.lead}</p>
          </div>
          {/* Lomarengas wordmark visible at the placement (programme term) */}
          <img src="/images/partners/lomarengas.png" alt="Lomarengas" width={472} height={150} loading="lazy" decoding="async" />
        </div>

        <div className="st-valilehdet st-valilehdet--kohteet" role="tablist" aria-label={copy.eyebrow}>
          {tabs.map(({ key, name }) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)}>{name}</button>
          ))}
        </div>

        <div className="st-mokit st-mokit--rivi">
          {!ready
            ? Array.from({ length: CARDS_SHOWN }).map((_, i) => <div key={i} className="st-mokki--odottaa" />)
            : cabins.map((m) => <MokkiKortti key={m.id} m={m} sid={`cabin_card_${sidTab}`} lang={lang} t={copy} nf={nf} />)}
        </div>

        {ready && total > 0 && (
          <div className="st-mokit-ala">
            {areaHrefs?.[tab] && areaLinkLabel && <Link to={areaHrefs[tab]!} className="ev-nappi">{areaLinkLabel}<Nuoli /></Link>}
            <a href={moreHref} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lomarengas', `cabin_more_${sidTab}`, moreHref)} className={areaHrefs?.[tab] && areaLinkLabel ? 'ev-linkki' : 'ev-nappi ev-nappi--toinen'}>
              {areaHrefs?.[tab] && areaLinkLabel ? LOMARENKAALLA[lang] : copy.browseAll.replace('{count}', nf.format(total))}<Nuoli suunta="ulos" />
            </a>
            <p className="st-pieni">
              {group && staticNote
                ? staticNote.replace('{date}', new Date(group.generated + 'T12:00:00Z').toLocaleDateString(lang, { day: 'numeric', month: 'numeric', year: 'numeric' }))
                : copy.dataNote}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
