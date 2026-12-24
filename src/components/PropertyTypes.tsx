import { HOTEL_SEARCH_FOR } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { PAGE_CLUSTERS } from '../i18n/pageClusters'
import { useCopy } from '../i18n/useCopy'
import { preloadLazyCopy } from '../i18n/lazyCopy'
import enCopy from './PropertyTypes.copy.en'
import type { Copy } from './PropertyTypes.copy.types'
import { korttikuva, type KorttiTunnus } from '../data/kuvat'
import { kuvanPaikka } from '../data/photoCredits'
import { KuvaLinkki, Osio } from './osat/osat'


// Per language, not per module load: `locale` decides Sembo (fi) vs Trip.com.
// Lasi-iglut-kortti vie 21.12.2026 alkaen omalle iglumajoitussivulle, jossa jokainen
// kortti on oikea nimetty lasi-iglukohde. Ennen kortti avasi 13 tavallisen hotellin
// listan Saariselältä valmiiksi valitulla päivällä.
const metaFor = (lang: Lang, iglooPath: string): { kuva: KorttiTunnus; to?: string; href?: string; campaign?: string }[] => [
  { kuva: 'tyyppi-iglu', to: iglooPath },
  { kuva: 'tyyppi-rantamokki', href: HOTEL_SEARCH_FOR(lang).lakesideCabin, campaign: 'lakeside_cabin' },
  { kuva: 'tyyppi-rinne', href: HOTEL_SEARCH_FOR(lang).mountainChalet, campaign: 'mountain_chalet' },
  { kuva: 'tyyppi-puumaja', href: HOTEL_SEARCH_FOR(lang).designerLodge, campaign: 'designer_lodge' },
]


const loaders: Record<Lang, () => Promise<{ default: Copy }>> = {
  'en': () => import('./PropertyTypes.copy.en'),
  'fi': () => import('./PropertyTypes.copy.fi'),
  'de': () => import('./PropertyTypes.copy.de'),
  'ja': () => import('./PropertyTypes.copy.ja'),
  'es': () => import('./PropertyTypes.copy.es'),
  'pt-BR': () => import('./PropertyTypes.copy.ptBR'),
  'zh-CN': () => import('./PropertyTypes.copy.zhCN'),
  'ko': () => import('./PropertyTypes.copy.ko'),
  'fr': () => import('./PropertyTypes.copy.fr'),
  'it': () => import('./PropertyTypes.copy.it'),
  'nl': () => import('./PropertyTypes.copy.nl'),
  'sv': () => import('./PropertyTypes.copy.sv'),
}

const cache: Partial<Record<Lang, Copy>> = {}
preloadLazyCopy(cache, loaders)

export default function PropertyTypes() {
  const lang = useLang()
  const to = useLocalePath()
  const c = useCopy<Copy>(enCopy, loaders, cache)
  const iglooPath = to(PAGE_CLUSTERS['glass-igloos'].paths[lang] ?? PAGE_CLUSTERS['glass-igloos'].fallback)
  const meta = metaFor(lang, iglooPath)

  // Hintariviä ei ole (18.9.2026): kovakoodattu alkaen-hinta vanhenee. Hinta voi palata vain elävänä kumppanin syötteestä.
  return (
    <Osio id="property-types" yla="jaa" ala="lumi" otsikko={c.h2} johdanto={c.lead}>
      <div className="ev-ruudukko ev-rivit st-kortit st-kortit--isot st-rivit st-rivit--tiiviit">
        {c.types.map((tyyppi, i) => {
          const { kuva, to: polku, href, campaign } = meta[i]
          return (
            <KuvaLinkki
              key={tyyppi.title}
              to={polku}
              href={href}
              onClick={href ? () => trackAffiliateClick('lodging', `property_type_${campaign}`, href) : undefined}
              kuva={korttikuva(kuva)}
              alt={kuvanPaikka(korttikuva(kuva).src, lang) ?? tyyppi.title}
              nimi={tyyppi.title}
              kausi={tyyppi.short}
              teksti={tyyppi.body}
              linkki={c.checkAvailability}
            />
          )
        })}
      </div>
    </Osio>
  )
}
