import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { localizeArticle } from '../lib/jsonLd'
import Newsletter from '../components/Newsletter'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import type { PageCopy } from './EditorialPolicy.copy.types'
import enCopy from './EditorialPolicy.copy.en'
import PageBreadcrumb from '../components/PageBreadcrumb'
import { Askeleet, Nuoli, Osio, Paneeli, Ylaosa } from '../components/osat/osat'
import { pilkuin, sido, sidoLuvut } from '../components/osat/apu'

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'LaplandStays Editorial Policy, How We Test, What We Link To',
  description:
    'How LaplandStays verifies prices, names properties, handles affiliate independence, and corrects mistakes. Editorial standards for the LaplandStays accommodation guide.',
  author: {
    '@type': 'Person',
    name: 'Vesa Pesola',
    jobTitle: 'Editor / operator',
    worksFor: { '@type': 'Organization', name: 'LaPeso Oy' },
  },
  publisher: { '@type': 'Organization', name: 'LaplandStays', url: 'https://laplandstays.com' },
  datePublished: '2026-04-26',
  dateModified: '2026-04-26',
  mainEntityOfPage: 'https://laplandstays.com/editorial-policy',

  image: "https://laplandstays.com/og/editorial-policy-1200x630.jpg",
}

// ---------- copy (lazy-loaded per locale) ----------

const cache: Partial<Record<Lang, PageCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: PageCopy }>> = {
  en: () => import('./EditorialPolicy.copy.en'),
  fi: () => import('./EditorialPolicy.copy.fi'),
  de: () => import('./EditorialPolicy.copy.de'),
  ja: () => import('./EditorialPolicy.copy.ja'),
  es: () => import('./EditorialPolicy.copy.es'),
  'pt-BR': () => import('./EditorialPolicy.copy.ptBR'),
  'zh-CN': () => import('./EditorialPolicy.copy.zhCN'),
  ko: () => import('./EditorialPolicy.copy.ko'),
  fr: () => import('./EditorialPolicy.copy.fr'),
  it: () => import('./EditorialPolicy.copy.it'),
  nl: () => import('./EditorialPolicy.copy.nl'),
  sv: () => import('./EditorialPolicy.copy.sv'),
}
preloadLazyCopy(cache, loaders)

function usePageCopy(): PageCopy {
  const lang = useLang()
  const copy: PageCopy = useLazyCopy(lang, cache, loaders)
  return copy
}

export default function EditorialPolicy() {
  const to = useLocalePath()
  const lang = useLang()
  const copy = usePageCopy()
  const { seo, ui } = copy

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath="/editorial-policy"
        ogImage="https://laplandstays.com/og-default.jpg"
        keywords={['laplandstays editorial policy', 'how laplandstays works', 'lapland accommodation guide standards', 'affiliate independence', 'correction policy']}
        jsonLd={[localizeArticle(articleJsonLd, seo)]}
      />

      <div className="st-sivu">
        <Ylaosa kuva="toimitus" murut={<PageBreadcrumb nimi={ui.eyebrow} />} otsikko={sido(ui.h1)} johdanto={ui.intro}>
          <Link to={to('/property-types')} className="ev-nappi ev-nappi--teko">{ui.propertyLink}<Nuoli /></Link>
        </Ylaosa>

        <Paneeli otsikko={ui.principlesH2} pikku={ui.principlesEyebrow}><Askeleet kohdat={ui.principles} /></Paneeli>

        <Paneeli otsikko={ui.sourcesH2} pikku={ui.sourcesEyebrow} johdanto={ui.sourcesLead}>
          <dl className="st-jaksot st-jaksot--leveat">{ui.sources.map((k) => <div key={k.label}><dt>{k.label}</dt><dd>{k.use}</dd></div>)}</dl>
        </Paneeli>

        <Paneeli otsikko={ui.reviewerH2} pikku={ui.reviewerEyebrow}>
          <h3 className="st-valiotsikko mt-0">Vesa Pesola</h3>
          <p className="st-kausi mb-3">{pilkuin(ui.reviewerRole, lang)}</p>
          <div className="st-teksti"><p>{ui.reviewerBody1} <a href="mailto:info@laplandvibes.com">info@laplandvibes.com</a>{lang === 'ja' || lang === 'zh-CN' ? '。' : '. '}{ui.reviewerBody2.charAt(0).toUpperCase() + ui.reviewerBody2.slice(1)}</p></div>
        </Paneeli>

        <Paneeli otsikko={ui.corrH2} pikku={ui.corrEyebrow}>
          <div className="st-teksti st-teksti--palstat">
            <p>{sidoLuvut(ui.corrP1)}</p>
            <p>{sidoLuvut(ui.corrP2Pre)}<a href="mailto:info@laplandvibes.com">info@laplandvibes.com</a>{sidoLuvut(ui.corrP2Mid)}</p>
            <p>{sidoLuvut(ui.corrP3)}</p>
          </div>
        </Paneeli>

        <Osio otsikko={ui.readOnH2} johdanto={ui.readOnLead}>
          <div className="st-ruudut st-ruudut--sivut">
            <Link to={to('/about')}><span>{ui.aboutLink}</span><Nuoli /></Link>
            <Link to={to('/terms')}><span>{ui.termsLink}</span><Nuoli /></Link>
            <Link to={to('/privacy')}><span>{ui.privacyLink}</span><Nuoli /></Link>
          </div>
        </Osio>

        <Newsletter />
      </div>
    </>
  )
}
