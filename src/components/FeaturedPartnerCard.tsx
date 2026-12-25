import { sidoLuvut } from './osat/apu'
import { Nuoli } from './osat/osat'
import type { Partner } from '../shared/PartnerSlot'
import { normalizeAdLocale } from '../shared/adSlotsCopy'

/**
 * Myyty Esittelykumppani-paikka isona korttina (Visit Inari kohdesivulla 24.10.2026, Aurora Holidays etusivulla).
 * Tummansininen tekstipuoli ja kumppanin hyväksymä kuva vierekkäin, joten kortti erottuu vaaleasta sivusta (Vesa 24.10.2026:
 * "valkoinen valkoista taustaa vasten?"). Kumppanin logo on omissa väreissään valkoisella pohjalla (SAANNOT 131), ja mainosmerkintä on
 * kortissa kerran, samalla rivillä logon kanssa. Tekstit, kuva, logo ja linkit ovat kumppanin hyväksymät kentät, valittu kielen mukaan
 * samoin kuin shared/PartnerSlotissa (ensin i18n, sitten fi/en/sv-kentät).
 */
const pickLocalized = (locale: string, base?: string, en?: string, sv?: string) => {
  const l = locale.slice(0, 2).toLowerCase()
  if (l === 'sv') return sv ?? en ?? base
  if (l === 'fi') return base ?? en
  return en ?? base
}

export default function FeaturedPartnerCard({ partner, locale, marker }: { partner: Partner; locale: string; /** Mainosmerkintä (KKV), osat omilla riveillään. */ marker: readonly string[] }) {
  const t = partner.i18n?.[normalizeAdLocale(locale)]
  const href = t?.url ?? (locale.slice(0, 2).toLowerCase() === 'fi' && partner.urlFi ? partner.urlFi : partner.url)
  const tagline = t?.tagline ?? pickLocalized(locale, partner.tagline, partner.taglineEn, partner.taglineSv)
  const description = t?.description ?? pickLocalized(locale, partner.description, partner.descriptionEn, partner.descriptionSv)
  const cta = t?.cta ?? pickLocalized(locale, partner.ctaLabel, partner.ctaLabelEn, partner.ctaLabelSv)
  const articleLabel = t?.articleLabel ?? pickLocalized(locale, partner.articleLabel, partner.articleLabelEn, partner.articleLabelSv)
  const articleUrl = t?.articleUrl ?? pickLocalized(locale, partner.articleUrl, partner.articleUrlEn, partner.articleUrlSv)

  return (
    <article data-partner-slot="card" className="st-kumppani">
      <div className="st-kumppani-teksti">
        <div className="st-kumppani-yla">
          {partner.logoSrc && <img src={partner.logoSrc} alt={partner.logoAlt ?? `${partner.name} logo`} decoding="async" />}
          <span>{marker.map((m) => <span key={m}>{m}</span>)}</span>
        </div>
        <h3>{partner.name}</h3>
        {tagline && <p className="st-kumppani-lause">{tagline}</p>}
        {description && <p>{sidoLuvut(description)}</p>}
        <div className="st-napit">
          <a href={href} target="_blank" rel="sponsored nofollow noopener" className="ev-nappi ev-nappi--teko">{cta}<Nuoli suunta="ulos" /></a>
          {/* Editorial link to the partner article: no sponsored attributes, no Worker (Partner.articleUrl). */}
          {articleUrl && articleLabel && <a href={articleUrl} target="_blank" rel="noopener" className="ev-nappi st-nappi-tumma">{articleLabel}</a>}
        </div>
      </div>
      {partner.imageSrc && (
        <a href={href} target="_blank" rel="sponsored nofollow noopener" tabIndex={-1} aria-hidden="true" className="st-kumppani-kuva">
          <img src={partner.imageSrc} alt="" loading="lazy" decoding="async" />
        </a>
      )}
    </article>
  )
}
