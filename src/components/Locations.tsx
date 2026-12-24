import { Link } from 'react-router-dom'
import { HOTEL_SEARCH_FOR } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { useCopy } from '../i18n/useCopy'
import { preloadLazyCopy } from '../i18n/lazyCopy'
import FeaturedPartnerSlot from './FeaturedPartnerSlot'
import type { FeaturedPlacement } from '../data/adSlots'
import enCopy from './Locations.copy.en'
import type { Copy } from './Locations.copy.types'
import { korttikuva, type Korttikuva } from '../data/kuvat'
import { KuvanTekija } from './KuvienTekijat'
import { useCopy as useChrome } from '../locales/copy'
import { Nuoli, Osio, Pari } from './osat/osat'


const SLUGS = ['levi', 'yllas', 'saariselka', 'inari'] as const
const vanhaKuva = (id: string): Korttikuva => ({ src: `/images/${id}.webp`, srcSet: `/images/${id}.webp 1920w` })
const KUVAT = [korttikuva('kohde-levi'), korttikuva('kohde-yllas'), vanhaKuva('saariselka-card'), vanhaKuva('inari-card')]
/** Kohteet, joista on oma sivu mutta ei korttia tässä osiossa. */
const MUUT = [
  { slug: 'ruka', nimi: 'ruka' }, { slug: 'pyha-luosto', nimi: 'pyhaLuosto' }, { slug: 'rovaniemi', nimi: 'rovaniemi' },
] as const
// Per language, not per module load: `locale` decides Sembo (fi) vs Trip.com.
const searchUrlsFor = (lang: Lang) => {
  const h = HOTEL_SEARCH_FOR(lang)
  return [h.levi, h.yllas, h.saariselka, h.inari]
}


const loaders: Record<Lang, () => Promise<{ default: Copy }>> = {
  'en': () => import('./Locations.copy.en'),
  'fi': () => import('./Locations.copy.fi'),
  'de': () => import('./Locations.copy.de'),
  'ja': () => import('./Locations.copy.ja'),
  'es': () => import('./Locations.copy.es'),
  'pt-BR': () => import('./Locations.copy.ptBR'),
  'zh-CN': () => import('./Locations.copy.zhCN'),
  'ko': () => import('./Locations.copy.ko'),
  'fr': () => import('./Locations.copy.fr'),
  'it': () => import('./Locations.copy.it'),
  'nl': () => import('./Locations.copy.nl'),
  'sv': () => import('./Locations.copy.sv'),
}

const cache: Partial<Record<Lang, Copy>> = {}
preloadLazyCopy(cache, loaders)

export default function Locations({ placement }: { placement?: FeaturedPlacement } = {}) {
  const to = useLocalePath()
  const lang = useLang()
  const c = useCopy<Copy>(enCopy, loaders, cache)
  const nav = useChrome().nav
  const searchUrls = searchUrlsFor(lang)

  // Hintarivi poistettiin 18.9.2026: kovakoodattu yöhinta vanhenee. Kortissa on kaksi linkkiä, joten kortti itse ei ole linkki.
  return (
    <Osio id="destinations" yla="jaa" ala="lumi" otsikko={<Pari aihe={c.eyebrow} lause={c.h2} />} johdanto={c.lead}>
      {/* Myytävä Esittelykumppani-paikka isojen kohdekorttien kärjessä (KKV: merkitty mainokseksi). */}
      <FeaturedPartnerSlot placement={placement} locale={lang} />

      <div className="st-polut st-kohdekortit">
        {c.locations.map((kohde, i) => {
          const slug = SLUGS[i]
          return (
            <article key={slug} className="ev-kortti st-kohdekortti">
              <div className="ev-kortti-kuva">
                <img src={KUVAT[i].src} srcSet={KUVAT[i].srcSet} sizes="(max-width: 639px) 120px, (max-width: 1023px) 50vw, 360px" alt={kohde.name} loading="lazy" decoding="async" />
                <KuvanTekija src={KUVAT[i].src} />
              </div>
              <div className="ev-kortti-teksti">
                <h3>{kohde.name}</h3>
                <p className="st-kausi">{kohde.tagline}</p>
                <p className="st-kohdekuvaus">{kohde.description}</p>
                <div className="st-merkit">{kohde.highlights.map((h) => <span key={h} className="st-merkki">{h}</span>)}</div>
                <div className="st-napit">
                  <a href={searchUrls[i]} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', `locations_${slug}`, searchUrls[i])} className="ev-nappi ev-nappi--teko">{c.checkAvailability}<Nuoli suunta="ulos" /></a>
                  <Link to={to(`/destinations/${slug}`)} className="ev-linkki">{c.guideTo(kohde.name)}<Nuoli /></Link>
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <div className="st-ruudut st-ruudut--sivut mt-3 sm:mt-5">
        {MUUT.map((m) => <Link key={m.slug} to={to(`/destinations/${m.slug}`)}><span>{nav[m.nimi]}</span><Nuoli /></Link>)}
      </div>
    </Osio>
  )
}
