/**
 * FeaturedPartnerSlot — myytävä "Esittelykumppani"-paikka nostopinnan kärjessä.
 *
 * Miksi (Vesa 2026-07-26): sivuston nimetyt kohteet saivat isot toimitukselliset
 * pinnat ilmaiseksi ("Missä yöpyä Levillä", ankkurikohteet, kohdekortit) samalla
 * kun molemmat myydyt mainospaikat olivat tyhjinä. Nyt jokainen sellainen pinta
 * alkaa yhdellä myytävällä paikalla, ja toimituksellinen kärkivalinta on pelkkä
 * ANSAITTU chip normaalikortilla (ks. `bestGoogleRated` / `copy.editorial` —
 * sitä ei myydä; peruste on aito Google-arvio, ei toimituksen mieltymys).
 *
 * Kanoninen malli: laplanddining `/restaurants` → `CityFeaturedSlot`
 * (commit `bdf9b37`), sellaisenaan portattuna laplandhoteldealsin
 * `FeaturedPartnerSlot`ista (commit `f67c6d6`). Sama rakenne, konteksti
 * kaupungin sijasta pinta.
 *
 * KKV: maksettu paikka on merkitty selvästi mainokseksi (pinkki "Mainos"
 * -pilleri + "Esittelykumppani · <pinta>"), samalla muotoilulla kuin verkoston
 * muut maksetut paikat.
 *
 * Tyhjä paikka renderöi kanonisen VAALEAN house-adin `shared/PartnerSlot`ista
 * (bg #F9FAFB, dashed-pinkki reunus, pinkki pilleri-CTA; hehku inline-tyylinä
 * koska arbitrary `shadow-[…]` ei emitoidu kaikissa repoissa).
 *
 * Lokaalirajaus: `adLocaleEnabled` (fi/en/sv) on PAKOLLINEN — ilman sitä
 * fi/en/sv-copy vuotaisi 9 muulle kielelle. Muilla kielillä komponentti ei
 * renderöi mitään, eikä pintaan jää aukkoa: toimituksellinen kortisto on
 * erillään tästä ja renderöityy kaikilla 12 kielellä ennallaan.
 */
import PartnerSlot from '../shared/PartnerSlot'
import FeaturedPartnerCard from './FeaturedPartnerCard'
import { adLocaleEnabled, normalizeAdLocale, type AdLocale } from '../shared/adSlotsCopy'
import {
  AD_SLOTS,
  FEATURED_CONTEXT,
  FEATURED_PARTNERS,
  type FeaturedPlacement,
} from '../data/adSlots'

/**
 * Mainosmerkintä (KKV) jokaisella sivuston kielellä. Myyty kumppanikortti näkyy kaikilla 12 kielellä
 * (Partner.i18n kantaa käännökset, kuten HomeAdSlotsin myydyt kortit); vain tyhjä house-ad on fi/en/sv
 * (Vesa 2026-07-13). 23.10.2026: tämä komponentti piilotti myös myydyn kortin 9 kieleltä.
 */
const MARKER: Record<AdLocale, { ad: string; featured: string }> = {
  fi: { ad: 'Mainos', featured: 'Esittelykumppani' },
  en: { ad: 'Advertisement', featured: 'Featured partner' },
  sv: { ad: 'Annons', featured: 'Utvald partner' },
  de: { ad: 'Anzeige', featured: 'Vorgestellter Partner' },
  fr: { ad: 'Publicité', featured: 'Partenaire à la une' },
  it: { ad: 'Pubblicità', featured: 'Partner in evidenza' },
  es: { ad: 'Anuncio', featured: 'Socio destacado' },
  nl: { ad: 'Advertentie', featured: 'Uitgelichte partner' },
  pt: { ad: 'Anúncio', featured: 'Parceiro em destaque' },
  ja: { ad: '広告', featured: '注目のパートナー' },
  ko: { ad: '광고', featured: '추천 파트너' },
  zh: { ad: '廣告', featured: '精選合作夥伴' },
}

function markerCopy(locale: string) {
  return MARKER[normalizeAdLocale(locale)]
}

function contextLabel(placement: FeaturedPlacement, locale: string): string {
  const l = (locale || 'en').toLowerCase()
  const c = FEATURED_CONTEXT[placement]
  if (l.startsWith('fi')) return c.fi
  if (l.startsWith('sv')) return c.sv
  if (l.startsWith('en')) return c.en
  // Kontekstiotsikot ovat vain fi/en/sv; muilla kielillä merkintä ilman kontekstia, ei englantia.
  return ''
}

export default function FeaturedPartnerSlot({
  placement,
  locale,
  cardLayout = false,
}: {
  /** `undefined` = tuntematon pinta → ei renderöidä mitään (fail closed). */
  placement: FeaturedPlacement | undefined
  locale: string
  /**
   * Myyty paikka isona korttina (kuva, kuvaus, CTA ja juttulinkki) bannerin sijaan.
   * 23.10.2026 Visit Inari: kohdesivun myyty paikka johdannon jälkeen täysleveänä; banneri
   * näytti maksavasta kumppanista vain pikkukuvan ja otsikon. Tyhjä paikka pysyy bannerina.
   */
  cardLayout?: boolean
}) {
  if (!placement) return null
  const partner = FEATURED_PARTNERS[placement]
  // Myyty kortti kaikilla 12 kielellä, tyhjä house-ad vain fi/en/sv (Vesa 2026-07-13).
  if (!partner && !adLocaleEnabled(locale)) return null

  const m = markerCopy(locale)
  const context = contextLabel(placement, locale)

  // Myyty paikka isona korttina: oma kuvavetoinen asettelu, yksi mainosmerkintä (Vesa 24.10.2026: merkintä oli kahdesti).
  if (partner && cardLayout) {
    return (
      <div className="st-kumppanipaikka" data-featured-partner={placement}>
        <FeaturedPartnerCard partner={partner} locale={locale} marker={[m.ad, m.featured]} />
      </div>
    )
  }

  // Bannerissa merkintä on oma rivinsä sen yllä. Tyhjä paikka on verkoston vaalea oma mainos (tyyli st.css .st-mainokset).
  return (
    <div className="st-kumppanipaikka st-mainokset" data-featured-partner={placement}>
      {partner && <p className="st-pieni mb-2"><b>{m.ad}</b> {m.featured}{context ? `, ${context}` : ''}</p>}
      <PartnerSlot
        variant="banner"
        partner={partner ?? null}
        locale={locale}
        surface="light"
        placeholder={partner ? undefined : {
          siteSlug: AD_SLOTS.siteSlug,
          slotId: `featured_${placement}`,
          level: 'premium',
          label: context ? `${m.featured}, ${context}` : m.featured,
        }}
      />
    </div>
  )
}
