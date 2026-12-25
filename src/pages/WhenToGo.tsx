import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { localizeArticle } from '../lib/jsonLd'
import AffiliateDisclosure from '../components/AffiliateDisclosure'
import ReviewedBy from '../components/ReviewedBy'
import { REVIEWED_DATE } from '../lib/reviewDates'
import Newsletter from '../components/Newsletter'
import PageBreadcrumb from '../components/PageBreadcrumb'
import { HOTEL_SEARCH_FOR } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import type { PageCopy } from './WhenToGo.copy.types'
import enCopy from './WhenToGo.copy.en'
import { korttikuva } from '../data/kuvat'
import { KuvanTekija } from '../components/KuvienTekijat'
import { Nuoli, Osio, Pari, Vertailu, Vinkki, Ylaosa } from '../components/osat/osat'
import { pilkuin, sido, sidoLuvut } from '../components/osat/apu'

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'When to Visit Finnish Lapland, Month-by-Month Guide',
  description:
    'A month-by-month guide to Finnish Lapland: aurora season Sep–Apr, peak ski Jan–Mar, midnight sun Jun–Jul. When properties book out, what to expect from each month, what to budget.',
  author: {
    '@type': 'Person',
    name: 'Vesa Pesola',
    jobTitle: 'Editor / operator',
    worksFor: { '@type': 'Organization', name: 'LaPeso Oy' },
    url: 'https://laplandstays.com/editorial-policy',
  },
  publisher: { '@type': 'Organization', name: 'LaplandStays' },
  datePublished: '2026-04-26',
  dateModified: '2026-04-26',
  mainEntityOfPage: 'https://laplandstays.com/when-to-go',

  image: "https://laplandstays.com/og/when-to-go-1200x630.jpg",
}

// ---------- copy (lazy-loaded per locale) ----------

const cache: Partial<Record<Lang, PageCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: PageCopy }>> = {
  en: () => import('./WhenToGo.copy.en'),
  fi: () => import('./WhenToGo.copy.fi'),
  de: () => import('./WhenToGo.copy.de'),
  ja: () => import('./WhenToGo.copy.ja'),
  es: () => import('./WhenToGo.copy.es'),
  'pt-BR': () => import('./WhenToGo.copy.ptBR'),
  'zh-CN': () => import('./WhenToGo.copy.zhCN'),
  ko: () => import('./WhenToGo.copy.ko'),
  fr: () => import('./WhenToGo.copy.fr'),
  it: () => import('./WhenToGo.copy.it'),
  nl: () => import('./WhenToGo.copy.nl'),
  sv: () => import('./WhenToGo.copy.sv'),
}
preloadLazyCopy(cache, loaders)

function usePageCopy(): PageCopy {
  const lang = useLang()
  const copy: PageCopy = useLazyCopy(lang, cache, loaders)
  return copy
}



const KAUSIKUVAT = (['kausi-revontuli', 'kausi-hiihto', 'kausi-keskiyo', 'kausi-ruska'] as const).map(korttikuva)

export default function WhenToGo() {
  const to = useLocalePath()
  const lang = useLang()
  const copy = usePageCopy()
  const { seo, ui } = copy
  const onCta = (cta: string) => () => trackAffiliateClick('lodging', `whentogo_${cta}`, HOTEL_SEARCH_FOR(lang).lapland)

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath="/when-to-go"
        ogImage="https://laplandstays.com/og-default.jpg"
        keywords={['when to visit lapland', 'best time lapland', 'aurora season finland', 'midnight sun lapland', 'lapland weather by month', 'lapland march', 'lapland new year']}
        jsonLd={[localizeArticle(articleJsonLd, seo)]}
      />

      <div className="st-sivu">
        <Ylaosa kuva="milloin" alt={ui.heroAlt} sijainti="50% 45%" murut={<PageBreadcrumb />} otsikko={sido(ui.h1)} johdanto={ui.lead}>
          <a href="#months" className="ev-nappi ev-nappi--teko">{ui.monthH2}<Nuoli suunta="alas" /></a>
        </Ylaosa>

        <section className="ev-osio st-etu">
          <div className="ev-sisus">
            <nav className="st-etukortti" aria-label={ui.monthEyebrow}>
              <p className="st-etukortti-otsake">{ui.monthEyebrow}</p>
              <div className="st-valinnat st-valinnat--kolme st-paikkavalinta">{ui.months.map((m, i) => <a key={m.m} href={`#m${i + 1}`}>{m.m}</a>)}</div>
            </nav>
          </div>
        </section>

        <Osio otsikko={<Pari aihe={ui.seasonsH2} lause={ui.seasonsEyebrow} />}>
          <div className="ev-ruudukko ev-rivit st-kortit st-kortit--isot st-rivit">
            {ui.seasonCards.map((k, i) => (
              <article key={k.title} className="ev-kortti">
                <div className="ev-kortti-kuva" style={{ '--kapea': KAUSIKUVAT[i].kapea } as CSSProperties}>
                  <img src={KAUSIKUVAT[i].src} srcSet={KAUSIKUVAT[i].srcSet} sizes="(max-width: 639px) 420px, (max-width: 1023px) 50vw, 360px" alt="" loading="lazy" decoding="async" />
                  <KuvanTekija src={KAUSIKUVAT[i].src} />
                </div>
                <div className="ev-kortti-teksti"><h3>{sido(k.title)}</h3><p>{sidoLuvut(k.body)}</p></div>
              </article>
            ))}
          </div>
        </Osio>

        <Osio id="months" otsikko={ui.monthH2} johdanto={ui.monthLead}>
          <Vertailu
            otsikot={[ui.th.month, ui.th.daylight, ui.th.aurora, ui.th.snow, ui.th.vibe, ui.th.booking]}
            palstat=".8fr .9fr 1.2fr 1.1fr 1.4fr 1.3fr"
            rivit={ui.months.map((m, i) => ({ id: `m${i + 1}`, nimi: m.m, solut: [m.daylight, pilkuin(m.aurora, lang), pilkuin(m.snow, lang), pilkuin(m.vibe, lang), pilkuin(m.bookingNote, lang)] }))}
          />
        </Osio>

        <Osio>
          <div className="st-paneeli">
            <div className="st-paneeli-otsake">
              <h2><Pari aihe={ui.secretH2} lause={ui.secretEyebrow} /></h2>
              <p className="st-teksti">{ui.secretIntro}</p>
            </div>
            <ul className="st-pallot st-palstat">
              {ui.bullets.map((b, i) => (
                <li key={b}><strong>{ui.bulletStrong[i]}</strong>{b.startsWith(ui.bulletStrong[i]) ? b.slice(ui.bulletStrong[i].length) : `, ${b}`}</li>
              ))}
            </ul>
            <Vinkki>{sidoLuvut(ui.catch)}</Vinkki>
          </div>
        </Osio>

        <Osio>
          <div className="st-paneeli st-kehotus">
            <div>
              <h2>{sido(ui.ctaH2)}</h2>
              <p>{sidoLuvut(ui.ctaLead)}</p>
            </div>
            <div className="st-napit">
              <a href={HOTEL_SEARCH_FOR(lang).lapland} target="_blank" rel="sponsored nofollow noopener" onClick={onCta('lapland_search')} className="ev-nappi ev-nappi--teko">{ui.ctaPrimary}<Nuoli suunta="ulos" /></a>
              <Link to={to('/property-types')} className="ev-nappi ev-nappi--toinen">{ui.ctaSecondary}<Nuoli /></Link>
            </div>
          </div>
          <AffiliateDisclosure variant="compact" className="mt-4" />
          {/* E-E-A-T byline at the end of the page (never in the hero); pairs with the Article JSON-LD author entity above */}
          <ReviewedBy date={REVIEWED_DATE.december2026[lang]} />
        </Osio>

        <Newsletter />
      </div>
    </>
  )
}
