import { HOTEL_SEARCH_FOR, buildHotelSearch } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import AffiliateDisclosure from './AffiliateDisclosure'
import { useLang, type Lang } from '../i18n/useLang'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import type { PriceGuideCopy } from './PriceGuide.copy.en'
import enCopy from './PriceGuide.copy.en'
import { Nuoli, Osio, Pari, Vinkki } from './osat/osat'
import { luettelo, sidoLuvut } from './osat/apu'

// Non-translatable per-tier data. Order matches `tiers` in PriceGuide.copy.*.
//
// 2026-09-24 (Vesa: "luvut pois, ohjeet jäävät"): the tiers no longer carry euro
// figures. A rate typed into the page is out of date the week after, and this
// site had one in five surfaces at once. What survives is what does not go
// stale: the ORDER of the categories and how far apart they sit. Each tier is a
// band on a 0–100 price-level axis, drawn against the same track, so the section
// still answers "which of these is the expensive one" by shape. The rate itself
// is on the booking page the row links to.
// Per language, not per module load: locale decides Sembo (fi) vs Trip.com.
const tierMetaFor = (lang: Lang) => [
  { from: 11, to: 100, cta: HOTEL_SEARCH_FOR(lang).auroraGlass, campaign: 'price-glass-igloo' },
  { from: 4, to: 43, cta: HOTEL_SEARCH_FOR(lang).lakesideCabin, campaign: 'price-aurora-cabin' },
  { from: 4, to: 21, cta: buildHotelSearch('Kittilä, Finland', 'property_snow_hotel', lang), campaign: 'price-snow-hotel' },
  { from: 7, to: 36, cta: HOTEL_SEARCH_FOR(lang).designerLodge, campaign: 'price-wilderness-lodge' },
  { from: 0, to: 18, cta: HOTEL_SEARCH_FOR(lang).hotel, campaign: 'price-hotel-chain' },
]

// ---------- copy (lazy-loaded per locale, same pattern as Transport.tsx) ----------

const cache: Partial<Record<Lang, PriceGuideCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: PriceGuideCopy }>> = {
  en: () => import('./PriceGuide.copy.en'),
  fi: () => import('./PriceGuide.copy.fi'),
  de: () => import('./PriceGuide.copy.de'),
  ja: () => import('./PriceGuide.copy.ja'),
  es: () => import('./PriceGuide.copy.es'),
  'pt-BR': () => import('./PriceGuide.copy.ptBR'),
  'zh-CN': () => import('./PriceGuide.copy.zhCN'),
  ko: () => import('./PriceGuide.copy.ko'),
  fr: () => import('./PriceGuide.copy.fr'),
  it: () => import('./PriceGuide.copy.it'),
  nl: () => import('./PriceGuide.copy.nl'),
  sv: () => import('./PriceGuide.copy.sv'),
}
preloadLazyCopy(cache, loaders)

function usePriceGuideCopy(): PriceGuideCopy {
  const lang = useLang()
  const copy: PriceGuideCopy = useLazyCopy(lang, cache, loaders)
  return copy
}

export default function PriceGuide() {
  const lang = useLang()
  const copy = usePriceGuideCopy()
  const meta = tierMetaFor(lang)

  // A price ladder rather than a list of five identical rows: every category sits on one shared level axis, so the section
  // answers "which of these is the expensive one" by shape (Vesa 2026-07-24; amounts removed 2026-09-24).
  return (
    <Osio id="price-guide" yla="lumi" ala="lumi">
      <div className="st-paneeli">
        <div className="st-hintapaneeli">
          <div>
            <h2><Pari aihe={copy.eyebrow} lause={copy.heading} /></h2>
            <div className="st-teksti mt-4"><p>{sidoLuvut(copy.lead)}</p></div>
            <Vinkki otsikko={copy.tip.label}>{copy.tip.pre}<strong>{copy.tip.strong}</strong>{copy.tip.post}</Vinkki>
          </div>
          <div className="st-rivikortti">
            <p className="st-hinta-asteikko"><span>{copy.scale.low}</span><span>{copy.scale.high}</span></p>
            {copy.tiers.map((tier, i) => (
              <a key={tier.name} href={meta[i].cta} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', meta[i].campaign, meta[i].cta)} aria-label={`${tier.name}: ${tier.ctaLabel}`} className="st-rivi st-hintarivi">
                <span>
                  <b>{tier.name}</b>
                  <small>{luettelo(tier.examples.slice(0, 3), lang)}</small>
                </span>
                <span className="st-hintajana" aria-hidden="true"><i style={{ left: `${meta[i].from}%`, right: `${100 - meta[i].to}%` }} /></span>
                <Nuoli suunta="ulos" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <AffiliateDisclosure variant="compact" className="mt-4" />
    </Osio>
  )
}
