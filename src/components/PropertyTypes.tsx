import { Sparkles, TreePine, Mountain, Gem, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HOTEL_SEARCH_FOR } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { PAGE_CLUSTERS } from '../i18n/pageClusters'
import { useCopy } from '../i18n/useCopy'
import { preloadLazyCopy } from '../i18n/lazyCopy'
import enCopy from './PropertyTypes.copy.en'
import type { Copy } from './PropertyTypes.copy.types'


// Per language, not per module load: `locale` decides Sembo (fi) vs Trip.com.
// Lasi-iglut-kortti vie 21.12.2026 alkaen omalle iglumajoitussivulle, jossa jokainen
// kortti on oikea nimetty lasi-iglukohde. Ennen kortti avasi 13 tavallisen hotellin
// listan Saariselältä valmiiksi valitulla päivällä.
const metaFor = (lang: Lang, iglooPath: string) => [
  { icon: Sparkles, image: '/images/aurora-villas.webp', href: iglooPath, internal: true, campaign: 'aurora-glass' },
  { icon: TreePine, image: '/images/lakeside-cabins.webp', href: HOTEL_SEARCH_FOR(lang).lakesideCabin, internal: false, campaign: 'lakeside-cabin' },
  { icon: Mountain, image: '/images/mountain-chalets.webp', href: HOTEL_SEARCH_FOR(lang).mountainChalet, internal: false, campaign: 'mountain-chalet' },
  { icon: Gem, image: '/images/designer-lodges.webp', href: HOTEL_SEARCH_FOR(lang).designerLodge, internal: false, campaign: 'designer-lodge' },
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
  const META = metaFor(lang, iglooPath)
  const types = c.types.map((t, i) => ({ ...t, ...META[i] }))

  const onClick = (campaign: string, href: string) => () => {
    trackAffiliateClick('lodging', `property_type_${campaign.replace(/-/g, '_')}`, href)
  }

  return (
    <section id="property-types" className="py-20 sm:py-28 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* lg:max-w-5xl (3.10.2026): at 60 px the 768 px column broke "FOUR TYPES OF LAPLAND /
            ACCOMMODATION" (en/de/nl) before the last word, with 1232 px of section beside it. The heading
            gets the width; the lead keeps its 768 px measure. */}
        <div className="text-center mb-14 max-w-3xl lg:max-w-5xl mx-auto">
          <p className="text-pink uppercase tracking-[0.3em] text-sm font-semibold mb-3">{c.eyebrow}</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading text-night tracking-wide">
            {c.h2}
          </h2>
          <p className="mt-5 text-charcoal/70 text-lg leading-relaxed max-w-3xl mx-auto max-lg:w-fit max-lg:text-left">
            {c.lead}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {types.map((type) => {
            const Icon = type.icon
            const className = "group relative rounded-2xl overflow-hidden cursor-pointer flex flex-col bg-night"
            const content = (
              <>
                {/* Image */}
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <img
                    src={type.image}
                    alt={type.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                   decoding="async" width="1920" height="1080" fetchPriority="high"/>
                  <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-pink/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Copy band, text fully BELOW the image */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl sm:text-2xl font-heading text-white tracking-wide mb-1.5">
                    {type.title}
                  </h3>
                  <p className="text-pink/90 text-sm font-semibold mb-3">{type.short}</p>
                  <p className="text-white/70 text-sm leading-relaxed mb-4 flex-1">{type.body}</p>
                  {/* No from-price line (removed 2026-09-18): a hard-coded price goes stale
                      and the 22.8.2026 price rule bans it. A price may return only as a live,
                      dated figure from a partner feed, like the cabin cards' weekly price. */}
                  <span className="inline-flex items-center gap-2 text-white text-sm font-semibold uppercase tracking-wider group-hover:text-pink transition-colors">
                    {c.checkAvailability}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </>
            )
            if (type.internal) {
              return (
                <Link key={type.title} to={type.href} className={className}>
                  {content}
                </Link>
              )
            }
            return (
              <a
                key={type.title}
                href={type.href}
                target="_blank"
                rel="sponsored nofollow noopener"
                onClick={onClick(type.campaign, type.href)}
                className={className}
              >
                {content}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
