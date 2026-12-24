/**
 * Uutisosion SIVUSTOSOVITIN — laplandstays.com.
 *
 * Osio on kopioitu laplandnature.comista (25.9.2026), joka kopioi sen laplandflights.fi:stä.
 * Kaikki muu src/news/:ssä on tavu tavulta sama: tietomalli, rekisteri, kortit, runko, portti.
 * Vain tämä tiedosto, embeds.tsx ja upotukset.css tuntevat sivuston. Ulkoasu on 24.12.2026 alkaen sama artikkelipohja kuin
 * laplandvibes.comissa ja laplandwork.comissa (SAANNOT 106).
 *
 * Erot naturen versioon, kaikki sivuston omasta rakenteesta:
 *  1. Navi ja alatunniste tulevat App.tsx:stä ⇒ NewsChrome kääriytyy vain omaan juureensa.
 *     Tilan kiinteälle yläpalkille antaa st-main (st.css).
 *  2. Otsikot ja metat menevät sivuston omalla <SEO>-komponentilla, joka on komponentti eikä
 *     hookki ⇒ useNewsHead palauttaa ReactNoden, ei objektilistaa.
 *  3. Murupolun JSON-LD:tä EI latota tässä: esirenderöijä kirjoittaa BreadcrumbListin jokaiselle
 *     reitille kanonisesta polusta (scripts/_prerender_routes.mjs), joten oma lohko tuottaisi
 *     sivulle kaksi BreadcrumbListiä (sama mittaus kuin laplandnaturella 24.9.2026).
 *  4. Jutun alle ei tule mainosruudukkoa.
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useLocalePath } from '../i18n/useLang'
import { useCopy } from '../locales/copy'
import type { NewsBlock, NewsMeta } from './types'
import { renderStaysEmbed } from './embeds'
import { renderFactsEmbed } from './factsEmbeds'
import { renderActionEmbed } from './actionEmbed'
import { renderKuvaEmbed } from './kuvaEmbed'
import './news.css'
import './lisat.css'
import './upotukset.css'

export const SITE = {
  name: 'LaplandStays',
  origin: 'https://laplandstays.com',
  /** Osion polku ilman kieliprefiksiä. Sama arvo scripts/news-prerender.mjs:ssä. */
  path: '/news',
} as const

/** Sivuston omat aihesivut jutun perään — sama linkkijoukko kuin alatunnisteen pilareissa. */
function MorePages({ current }: { current: string }) {
  const to = useLocalePath()
  const c = useCopy()
  const items = [
    { href: '/property-types', label: c.nav.propertyTypes },
    { href: '/when-to-go', label: c.nav.whenToGo },
    { href: '/cabins', label: c.nav.cabins },
    { href: '/transport', label: c.nav.transport },
    { href: '/destinations/levi', label: c.nav.levi },
    { href: '/destinations/inari', label: c.nav.inari },
    { href: '/destinations/rovaniemi', label: c.nav.rovaniemi },
  ].filter((i) => !current.startsWith(i.href))
  return (
    <nav className="nw-morepages" aria-label={SITE.name}>
      <div className="nw-wrap">
        <ul>
          {items.map((i) => (
            <li key={i.href}><Link to={to(i.href)}>{i.label}</Link></li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export function NewsChrome({ current, children }: { current: string; children: ReactNode }) {
  return (
    <div className="nw">
      {children}
      <MorePages current={current} />
    </div>
  )
}

/**
 * Sivun otsikko, metat, kanoninen, hreflang ja JSON-LD. Palauttaa elementin, jonka sivu
 * renderöi: sivuston <SEO> hoitaa headin efektissä ja latoo JSON-LD:n <script>-elementteinä,
 * jotka React 19 nostaa headiin myös esirenderöinnissä.
 *
 * `breadcrumbs` otetaan vastaan mutta EI latota JSON-LD:ksi (ks. tiedoston alun kohta 3).
 * Näkyvä murupolku sivun ylälaidassa on eri asia ja tulee komponenttien omasta markupista.
 */
export function useNewsHead(m: {
  title: string
  description: string
  path: string
  image?: string
  breadcrumbs: { name: string; path: string }[]
  jsonLd?: unknown[]
}): ReactNode {
  return (
    <SEO
      title={m.title}
      description={m.description}
      canonicalPath={m.path}
      ogImage={m.image}
      jsonLd={(m.jsonLd ?? []) as object[]}
    />
  )
}

/** Jutun omat upotukset (viikkokortit, lukupaneeli): src/news/embeds.tsx. Toimintanappi: actionEmbed.tsx. */
export function renderEmbed(block: Extract<NewsBlock, { t: 'embed' }>, meta: NewsMeta): ReactNode {
  return renderActionEmbed(block, meta) ?? renderKuvaEmbed(block, meta) ?? renderFactsEmbed(block, meta) ?? renderStaysEmbed(block, meta)
}

/** Tällä sivustolla ei ole jutun alle tulevaa mainosruudukkoa. */
export function NewsAds(_: { meta: NewsMeta }) {
  return null
}

export function NotFoundPage() {
  return (
    <div className="nw">
      <div className="nwa"><div className="nwa-sailio"><header className="nwa-alku"><h1 className="nwa-otsikko">404</h1></header></div></div>
    </div>
  )
}
