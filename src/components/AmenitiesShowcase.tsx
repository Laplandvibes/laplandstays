import { useMemo, useState } from 'react'
import { HOTEL_SEARCH_FOR, PROPERTY_SEARCH_FOR, buildAffiliateUrl } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, type Lang } from '../i18n/useLang'
import { useCopy } from '../i18n/useCopy'
import { preloadLazyCopy } from '../i18n/lazyCopy'
import { useCopy as useChrome } from '../locales/copy'
import FeaturedPartnerSlot from './FeaturedPartnerSlot'
import type { FeaturedPlacement } from '../data/adSlots'
import enCopy from './AmenitiesShowcase.copy.en'
import type { Copy } from './AmenitiesShowcase.copy.types'
import { korttikuva, type Korttikuva } from '../data/kuvat'
import { KuvanTekija } from './KuvienTekijat'
import { Nuoli, Osio, Pari } from './osat/osat'
import { NAYTA_KAIKKI, sido } from './osat/apu'


/** Lokakuun aidot mukavuuskuvat ovat yhtenä 900 px:n kokona. */
const vanhaKuva = (id: string): Korttikuva => ({ src: `/images/amenities/${id}.webp`, srcSet: `/images/amenities/${id}.webp 900w` })

// Built per language: the plain HOTEL_SEARCH / PROPERTY_SEARCH exports are the
// EN-locale maps, so every link from this section sent locale=en_US and a
// Finnish reader was routed to Trip.com instead of Sembo.
function buildMeta(lang: Lang) {
  const H = HOTEL_SEARCH_FOR(lang)
  const P = PROPERTY_SEARCH_FOR(lang)
  return [
    { kuva: vanhaKuva('amenity-sauna'), hrefs: [{ href: H.lakesideCabin, sid: 'amenity_sauna_lakeside_cabin' }, { href: P.nellim, sid: 'amenity_sauna_nellim' }] },
    { kuva: korttikuva('mukavuus-revontuli'), hrefs: [{ href: P.kakslauttanen, sid: 'amenity_aurora_kakslauttanen' }, { href: P.auroraVillage, sid: 'amenity_aurora_aurora_village' }] },
    { kuva: vanhaKuva('amenity-fireplace'), hrefs: [{ href: H.designerLodge, sid: 'amenity_fireplace_designer' }, { href: P.muotka, sid: 'amenity_fireplace_muotka' }] },
    { kuva: vanhaKuva('amenity-kitchen'), hrefs: [{ href: H.lakesideCabin, sid: 'amenity_kitchen_lakeside' }, { href: H.mountainChalet, sid: 'amenity_kitchen_chalet' }] },
    { kuva: vanhaKuva('amenity-hot-tub'), hrefs: [{ href: H.levi, sid: 'amenity_hottub_levi' }, { href: P.apukka, sid: 'amenity_hottub_apukka' }] },
    { kuva: korttikuva('mukavuus-rinne'), hrefs: [{ href: H.levi, sid: 'amenity_ski_levi' }, { href: H.yllas, sid: 'amenity_ski_yllas' }] },
  ]
}

/** "tai valitse kohde:" omana rivinään: iso alkukirjain eikä kaksoispistettä. */
const isoAlku = (t: string) => t.charAt(0).toLocaleUpperCase() + t.slice(1).replace(/\s*[:：]\s*$/, '')

// The five destinations this site covers. Labels come from the chrome copy so
// they are already translated (and transliterated for ja/ko/zh).
const DESTINATIONS = [
  { key: 'levi', query: 'Levi, Finland' },
  { key: 'yllas', query: 'Ylläs, Finland' },
  { key: 'saariselka', query: 'Saariselkä, Finland' },
  { key: 'inari', query: 'Inari, Finland' },
  { key: 'rovaniemi', query: 'Rovaniemi, Finland' },
] as const


const loaders: Record<Lang, () => Promise<{ default: Copy }>> = {
  'en': () => import('./AmenitiesShowcase.copy.en'),
  'fi': () => import('./AmenitiesShowcase.copy.fi'),
  'de': () => import('./AmenitiesShowcase.copy.de'),
  'ja': () => import('./AmenitiesShowcase.copy.ja'),
  'es': () => import('./AmenitiesShowcase.copy.es'),
  'pt-BR': () => import('./AmenitiesShowcase.copy.ptBR'),
  'zh-CN': () => import('./AmenitiesShowcase.copy.zhCN'),
  'ko': () => import('./AmenitiesShowcase.copy.ko'),
  'fr': () => import('./AmenitiesShowcase.copy.fr'),
  'it': () => import('./AmenitiesShowcase.copy.it'),
  'nl': () => import('./AmenitiesShowcase.copy.nl'),
  'sv': () => import('./AmenitiesShowcase.copy.sv'),
}

const cache: Partial<Record<Lang, Copy>> = {}
preloadLazyCopy(cache, loaders)

/**
 * `placement` is opt-in rather than baked in because this section renders on
 * BOTH `/` and `/property-types`. The sellable slot belongs to the home page
 * surface; `/property-types` already opens with its own
 * `property_types` slot, and a second house ad further down the same page
 * would read as broken inventory rather than as available inventory.
 */
export default function AmenitiesShowcase({ placement }: { placement?: FeaturedPlacement } = {}) {
  const c = useCopy<Copy>(enCopy, loaders, cache)
  const lang = useLang()
  const chrome = useChrome()
  const META = useMemo(() => buildMeta(lang), [lang])
  const [kaikki, setKaikki] = useState(false)
  // Dedicated SID: the button used to reuse HOTEL_SEARCH.lapland, whose SID is
  // `hero_cta`, so the partner reported these as hero clicks.
  const allLaplandHref = buildAffiliateUrl({
    partner: 'hotels', sid: 'amenities_cta_all', destination: 'Rovaniemi, Finland', lang,
  })

  // The old single button said "search a cabin with these criteria" but passed no criteria at all and silently pinned the search
  // to Rovaniemi (Vesa 2026-07-24). The reader chooses the town; the amenity filtering that IS real lives in each card's links.
  return (
    <Osio yla="lumi" ala="jaa" otsikko={<Pari aihe={c.eyebrow} lause={c.h2} />} johdanto={c.lead}>
      {/* Myytävä Esittelykumppani-paikka (KKV: merkitty mainokseksi). Tyhjänä vaalea oma mainos, muilla kuin myyntikielillä ei mitään. */}
      <FeaturedPartnerSlot placement={placement} locale={lang} />

      <ul className={`st-ruudukko${kaikki ? '' : ' st-lyhyt'}`}>
        {c.items.map((it, i) => {
          const { kuva, hrefs } = META[i]
          return (
            <li key={it.title}>
              <article className="ev-kortti">
                <div className="ev-kortti-kuva">
                  <img src={kuva.src} srcSet={kuva.srcSet} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 480px" alt={it.title} loading="lazy" decoding="async" />
                  <KuvanTekija src={kuva.src} />
                </div>
                <div className="ev-kortti-teksti">
                  <h3>{sido(it.title)}</h3>
                  <p>{it.body}</p>
                  <p className="st-kortti-tieto"><b>{c.lookForLabel}</b> {it.lookForIn}</p>
                  <div className="st-kortti-linkit">
                    {it.exampleNames.map((nimi, j) => (
                      <a key={nimi} href={hrefs[j].href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', hrefs[j].sid, hrefs[j].href)}>{nimi}<Nuoli suunta="ulos" /></a>
                    ))}
                  </div>
                </div>
              </article>
            </li>
          )
        })}
      </ul>
      {!kaikki && <button type="button" className="ev-nappi ev-nappi--toinen st-nayta" onClick={() => setKaikki(true)}>{NAYTA_KAIKKI[lang]}<Nuoli suunta="alas" /></button>}

      <div className="st-valintarivi">
        <div className="st-napit">
          <a href={allLaplandHref} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', 'amenities_cta_all', allLaplandHref)} className="ev-nappi ev-nappi--teko">{c.cta}<Nuoli suunta="ulos" /></a>
        </div>
        <p>{isoAlku(c.ctaByDestination)}</p>
        <nav className="st-valinnat st-valinnat--kohteet" aria-label={isoAlku(c.ctaByDestination)}>
          {DESTINATIONS.map((d) => {
            const href = buildAffiliateUrl({ partner: 'hotels', sid: `amenities_dest_${d.key}`, destination: d.query, lang })
            return (
              <a key={d.key} href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', `amenities_dest_${d.key}`, href)}>{chrome.nav[d.key]}<Nuoli suunta="ulos" /></a>
            )
          })}
        </nav>
      </div>
    </Osio>
  )
}
