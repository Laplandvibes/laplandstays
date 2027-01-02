import type { ReactNode } from 'react'
import SEO from '../components/SEO'
import { localizeArticle } from '../lib/jsonLd'
import { Link } from 'react-router-dom'
import Newsletter from '../components/Newsletter'
import PageBreadcrumb from '../components/PageBreadcrumb'
import { HOTEL_SEARCH_FOR, hakuPaivilla } from '../lib/affiliate'
import { useMatkapaivat } from '../lib/matkapaivat'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import type { IceHotelsCopy, IceStayCopy } from './IceHotels.copy.types'
import enCopy from './IceHotels.copy.en'
import { Nuoli, Osio, OsionOtsikko, Paneeli, RikasTeksti, Vertailu, Ylaosa } from '../components/osat/osat'
import { pilkuin, sido, sidoLuvut } from '../components/osat/apu'

/**
 * Ice and snow hotels in Finnish Lapland, /ice-hotels in all 12 languages (tehtävä C, 22.10.2026).
 *
 * Demand: ice hotel lapland / hôtel de glace laponie / ijshotel lapland / eishotel finnland … (OpenSEO
 * 22.10.2026, LAPLANDSTAYS-AUDIT §10). Part of that demand is the ICEHOTEL in Sweden, so the page says
 * where that is instead of pretending it is here. Facts from each property's own website (22.10.2026).
 *
 * SnowVillage's single snow suite and Lucky Ranch's igloos are sold by the properties themselves and get no link
 * (no unpaid referrals, Vesa 11.9.2026). Under each one the page links to warm rooms in the same area, with the
 * reader's dates, and to the area guide. The places are text sections, not cards: a card without an image of
 * the place is not publishable (Vesa 20.10.2026). The hero is SnowVillage itself (CC0, data/photoCredits.ts).
 */

const cache: Partial<Record<Lang, IceHotelsCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: IceHotelsCopy }>> = {
  en: () => import('./IceHotels.copy.en'),
  fi: () => import('./IceHotels.copy.fi'),
  de: () => import('./IceHotels.copy.de'),
  ja: () => import('./IceHotels.copy.ja'),
  sv: () => import('./IceHotels.copy.sv'),
  es: () => import('./IceHotels.copy.es'),
  'pt-BR': () => import('./IceHotels.copy.ptBR'),
  ko: () => import('./IceHotels.copy.ko'),
  fr: () => import('./IceHotels.copy.fr'),
  it: () => import('./IceHotels.copy.it'),
  nl: () => import('./IceHotels.copy.nl'),
  'zh-CN': () => import('./IceHotels.copy.zhCN'),
}
preloadLazyCopy(cache, loaders)

const PAGE_PATH = '/ice-hotels'
const SITE = 'https://laplandstays.com'
/** Yksi paikka, jossa voi nukkua lumessa. Alla on linkit lähialueen lämpimiin majoituksiin. */
function Paikka({ id, s, children }: { id: string; s: IceStayCopy; children?: ReactNode }) {
  return (
    <article id={id} className="st-paneeli st-osa">
      <h3 className="st-paikan-nimi" translate="no">{s.name}</h3>
      <p className="st-kausi mb-4">{sidoLuvut(s.place)}</p>
      <ul className="st-pallot st-palstat">{s.facts.map((f) => <li key={f}>{sidoLuvut(f)}</li>)}</ul>
      {children}
    </article>
  )
}

export default function IceHotels() {
  const lang = useLang()
  const to = useLocalePath()
  const c = useLazyCopy(lang, cache, loaders)

  const pageUrl = `${SITE}${to(PAGE_PATH)}/`
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    author: {
      '@type': 'Person',
      name: 'Vesa Pesola',
      jobTitle: 'Editor / operator',
      worksFor: { '@type': 'Organization', name: 'LaPeso Oy' },
      url: 'https://laplandstays.com/editorial-policy',
    },
    publisher: { '@type': 'Organization', name: 'LaplandStays' },
    datePublished: '2026-10-22',
    dateModified: '2027-01-02',
    mainEntityOfPage: pageUrl,
    image: `${SITE}/images/uusi/yla-jaahotellit.webp`,
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: c.breadcrumbHome, item: `${SITE}${to('/')}${lang === 'en' ? '' : '/'}` },
      { '@type': 'ListItem', position: 2, name: c.breadcrumbPage, item: pageUrl },
    ],
  }

  const [, , paivat] = useMatkapaivat()
  const haut = HOTEL_SEARCH_FOR(lang)
  const lahella = (alue: 'yllas' | 'pyha', opas: string) => {
    const sid = `ice_${alue}_all`
    const href = hakuPaivilla(haut[alue], paivat)
    return (
      <>
        <p className="st-kausi mt-5">{c.nearby.title}</p>
        <div className="st-kohdat-linkit">
          <a href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', sid, href)} className="ev-nappi ev-nappi--teko">{c.nearby[alue]}<Nuoli suunta="ulos" /></a>
          <Link to={to(opas)} className="ev-linkki"><span>{alue === 'yllas' ? c.nearby.yllasGuide : c.nearby.pyhaGuide}</span><Nuoli /></Link>
        </div>
      </>
    )
  }

  return (
    <>
      <SEO
        title={c.seo.title}
        description={c.seo.description}
        canonicalPath={PAGE_PATH}
        keywords={c.keywords}
        jsonLd={[localizeArticle(articleJsonLd, c.seo), breadcrumbJsonLd]}
      />

      <div className="st-sivu">
        <Ylaosa kuva="jaahotellit" alt={c.heroAlt} murut={<PageBreadcrumb nimi={c.breadcrumbPage} />} ylarivi={pilkuin(c.adBadge, lang)} otsikko={sido(c.h1)} johdanto={c.lead}>
          <a href="#snowvillage" className="ev-nappi ev-nappi--teko">{c.staysH2}<Nuoli suunta="alas" /></a>
        </Ylaosa>

        <section className="ev-osio st-etu">
          <div className="ev-sisus">
            <div className="st-etukortti">
              <h2 className="st-etukortti-otsake">{c.staysEyebrow}</h2>
              <nav className="st-valinnat st-valinnat--pitka st-valinnat--rivi" aria-label={c.staysEyebrow}>
                {[{ id: 'snowvillage', s: c.snowVillage }, { id: 'lucky-ranch', s: c.luckyRanch }].map((p) => <a key={p.id} href={`#${p.id}`}>{p.s.name}<Nuoli suunta="alas" /></a>)}
              </nav>
            </div>
          </div>
        </section>

        <Osio>
          <div className="st-otsake"><OsionOtsikko otsikko={c.staysH2} johdanto={c.staysIntro} /></div>
          <div className="st-opas">
            <Paikka id="snowvillage" s={c.snowVillage}>{lahella('yllas', '/destinations/yllas')}</Paikka>
            <Paikka id="lucky-ranch" s={c.luckyRanch}>{lahella('pyha', '/destinations/pyha-luosto')}</Paikka>
          </div>
        </Osio>

        <Paneeli otsikko={c.nightH2} pikku={c.nightEyebrow}>
          <ul className="st-pallot st-pallot--sini st-palstat">{c.night.map((p) => <li key={p.title}><strong>{p.title}</strong><br />{sidoLuvut(p.body)}</li>)}</ul>
        </Paneeli>

        <Osio otsikko={c.visitsH2} johdanto={c.visitsIntro}>
          <Vertailu
            otsikot={[c.visitHeaders.name, c.visitHeaders.place, c.visitHeaders.season, c.visitHeaders.what]}
            palstat="1.1fr 1fr 1.1fr 2fr"
            rivit={c.visits.map((v) => ({ nimi: v.name, solut: [v.place, sidoLuvut(v.season), v.what] }))}
          />
        </Osio>

        <Paneeli otsikko={c.swedenH2} pikku={c.swedenEyebrow}>
          <div className="st-teksti st-teksti--palstat">{c.swedenBody.map((p) => <p key={p}>{sidoLuvut(p)}</p>)}</div>
        </Paneeli>

        <Paneeli otsikko={c.nextH2} pikku={c.nextEyebrow}>
          <div className="st-teksti st-teksti--palstat">{c.next.map((parts, i) => <p key={i}><RikasTeksti osat={parts} to={to} /></p>)}</div>
          <p className="st-pieni mt-5">{c.checkedNote}</p>
        </Paneeli>

        <Newsletter />
      </div>
    </>
  )
}
