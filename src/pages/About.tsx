import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import ReviewedBy from '../components/ReviewedBy'
import { REVIEWED_DATE } from '../lib/reviewDates'
import Newsletter from '../components/Newsletter'
import PageBreadcrumb from '../components/PageBreadcrumb'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import type { PageCopy } from './About.copy.types'
import enCopy from './About.copy.en'
import { Askeleet, Nuoli, Osio, Paneeli, Ylaosa } from '../components/osat/osat'
import { sido, sidoLuvut } from '../components/osat/apu'
import { kentat } from '../lib/kentat'

const aboutPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About LaplandStays',
  url: 'https://laplandstays.com/about',
  description:
    'LaplandStays is an accommodation guide to Finnish Lapland, published by the Finnish company LaPeso Oy.',
  publisher: {
    '@type': 'Organization',
    name: 'LaPeso Oy',
    url: 'https://laplandstays.com',
    address: { '@type': 'PostalAddress', addressCountry: 'FI', addressLocality: 'Pori' },
    email: 'info@laplandvibes.com',
  },
}

// ---------- copy (lazy-loaded per locale) ----------

const cache: Partial<Record<Lang, PageCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: PageCopy }>> = {
  en: () => import('./About.copy.en'),
  fi: () => import('./About.copy.fi'),
  de: () => import('./About.copy.de'),
  ja: () => import('./About.copy.ja'),
  es: () => import('./About.copy.es'),
  'pt-BR': () => import('./About.copy.ptBR'),
  'zh-CN': () => import('./About.copy.zhCN'),
  ko: () => import('./About.copy.ko'),
  fr: () => import('./About.copy.fr'),
  it: () => import('./About.copy.it'),
  nl: () => import('./About.copy.nl'),
  sv: () => import('./About.copy.sv'),
}
preloadLazyCopy(cache, loaders)

function usePageCopy(): PageCopy {
  const lang = useLang()
  const copy: PageCopy = useLazyCopy(lang, cache, loaders)
  return copy
}

export default function About() {
  const to = useLocalePath()
  const lang = useLang()
  const copy = usePageCopy()
  const { seo, ui } = copy

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath="/about"
        ogImage="https://laplandstays.com/og-default.jpg"
        keywords={['about laplandstays', 'lapeso oy', 'lapland accommodation guide', 'who runs laplandstays']}
        jsonLd={[aboutPageJsonLd]}
      />

      <div className="st-sivu">
        <Ylaosa kuva="tietoa" alt={ui.heroAlt} sijainti="50% 55%" murut={<PageBreadcrumb />} otsikko={sido(ui.h1)} johdanto={ui.intro}>
          <Link to={to('/property-types')} className="ev-nappi ev-nappi--teko">{ui.ctaPrimary}<Nuoli /></Link>
        </Ylaosa>

        <Paneeli otsikko={ui.missionH2} pikku={ui.missionEyebrow}>
          <div className="st-teksti st-teksti--palstat"><p>{sidoLuvut(ui.missionP1)}</p><p>{sidoLuvut(ui.missionP2)}</p></div>
        </Paneeli>

        <Paneeli otsikko={ui.opH2} pikku={ui.opEyebrow}>
          <ul className="st-pallot st-palstat">
            {ui.opCards.map((card) => (
              <li key={card.title}>
                <strong>{card.title}</strong><br />
                {'body' in card ? (
                  kentat(card.body, lang)
                ) : 'emailNote' in card ? (
                  <>{card.bodyPre} <a href="mailto:info@laplandvibes.com">info@laplandvibes.com</a>, {card.emailNote}</>
                ) : (
                  <>{card.bodyPre}{card.codeWord}{card.bodyMid}<Link to={to('/terms')}>{card.termsLink}</Link>{card.bodyEnd}</>
                )}
              </li>
            ))}
          </ul>
        </Paneeli>

        <Paneeli otsikko={ui.principlesH2} pikku={ui.principlesEyebrow}><Askeleet kohdat={ui.principles} /></Paneeli>

        <Osio>
          <div className="st-paneeli st-kehotus">
            <div>
              <h2>{sido(ui.ctaH2)}</h2>
              <p>{sidoLuvut(ui.ctaLead)}</p>
            </div>
            <div className="st-napit">
              <Link to={to('/property-types')} className="ev-nappi ev-nappi--teko">{ui.ctaPrimary}<Nuoli /></Link>
              <Link to={to('/when-to-go')} className="ev-nappi ev-nappi--toinen">{ui.ctaSecondary}<Nuoli /></Link>
            </div>
          </div>
          {/* E-E-A-T byline at the end of the page (never in the hero) */}
          <div className="mt-4"><ReviewedBy date={REVIEWED_DATE.december2026[lang]} /></div>
        </Osio>

        <Newsletter />
      </div>
    </>
  )
}
