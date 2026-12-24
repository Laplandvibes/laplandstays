import ProductRail, { type RailLang } from '../shared/ads/ProductRail'
import finlaysonRail from '../shared/ads/rails/finlayson'
import finlaysonPicks from '../shared/ads/data/finlaysonPicks'
import Hero from '../components/Hero'
import PropertyTypes from '../components/PropertyTypes'
import PriceGuide from '../components/PriceGuide'
import WhyBookWithUs from '../components/FeaturedProperties'
import AmenitiesShowcase from '../components/AmenitiesShowcase'
import Locations from '../components/Locations'
import Reviews from '../components/Reviews'
import BookingCTA from '../components/BookingCTA'
import ActivitiesCrossSell from '../components/ActivitiesCrossSell'
import FAQSection, { type FAQItem } from '../components/FAQSection'
import CabinCarAd from '../components/CabinCarAd'
import HomeCabinShowcase from '../components/HomeCabinShowcase'
import HomeAdSlots, { MainPartnerBanner } from '../shared/HomeAdSlots'
import FeaturedPartnerCard from '../components/FeaturedPartnerCard'
import { adSlotsCopy } from '../shared/adSlotsCopy'
import { AD_SLOTS } from '../data/adSlots'
import Newsletter from '../components/Newsletter'
import SEO from '../components/SEO'
import { useLang, type Lang } from '../i18n/useLang'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import type { PageCopy } from './Home.copy.types'
import enCopy from './Home.copy.en'
import { AppPromoHero } from '../components/AppPromo';
import { taustat } from '../components/osat/apu'

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'LaplandStays',
  url: 'https://laplandstays.com',
  logo: 'https://laplandstays.com/favicon.svg',
  sameAs: [
    'https://youtube.com/@laplandvibes',
    'https://instagram.com/laplandvibesofficial',
    'https://tiktok.com/@laplandvibes',
    'https://facebook.com/LaplandVibes',
  ],
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'LaplandStays',
  url: 'https://laplandstays.com',
}

// ---------- copy (lazy-loaded per locale) ----------

const cache: Partial<Record<Lang, PageCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: PageCopy }>> = {
  en: () => import('./Home.copy.en'),
  fi: () => import('./Home.copy.fi'),
  de: () => import('./Home.copy.de'),
  ja: () => import('./Home.copy.ja'),
  es: () => import('./Home.copy.es'),
  'pt-BR': () => import('./Home.copy.ptBR'),
  'zh-CN': () => import('./Home.copy.zhCN'),
  ko: () => import('./Home.copy.ko'),
  fr: () => import('./Home.copy.fr'),
  it: () => import('./Home.copy.it'),
  nl: () => import('./Home.copy.nl'),
  sv: () => import('./Home.copy.sv'),
}
preloadLazyCopy(cache, loaders)

function usePageCopy(): PageCopy {
  const lang = useLang()
  const copy: PageCopy = useLazyCopy(lang, cache, loaders)
  return copy
}

export default function Home() {
  const lang = useLang()
  const copy = usePageCopy()
  const { seo, faq } = copy
  // Sivusto on opas eikä majoitusliike, joten LodgingBusiness-merkintää ei ole (se väitti sivustolla olevan oma sauna ja lasikatto).
  const jsonLd: Record<string, unknown>[] = [organizationJsonLd, websiteJsonLd]
  if (faq) jsonLd.push(faq)
  // Visible FAQ derives from the same localized FAQPage schema block, so the
  // on-page accordion and the JSON-LD can never drift apart.
  const faqItems: FAQItem[] = (
    ((faq?.mainEntity as { name?: string; acceptedAnswer?: { text?: string } }[] | undefined) ?? [])
  )
    .map((e) => ({ q: e.name ?? '', a: e.acceptedAnswer?.text ?? '' }))
    .filter((it) => it.q && it.a)
  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath="/"
        keywords={[
          'lapland accommodation',
          'where to stay in lapland',
          'glass igloo lapland',
          'glass igloo finland',
          'lapland hotel',
          'lapland cabin',
          'northern lights cabin',
          'kakslauttanen',
          'arctic treehouse hotel',
          'luxury lapland accommodation',
        ]}
        jsonLd={jsonLd}
      />
      {/* Isolla näytöllä yläosan kuva jatkuu tämän kääreen sisällä hakukortin ja ensimmäisen otsikon taakse ja loppuu ennen
          mökkikortteja (st.css, .st-kaari--haku). Real, bookable cabins with live weekly prices come FIRST, straight under the
          search (Vesa 17.9.2026, audit item 3). The same band runs on /cabins. */}
      <div className="st-kaari st-kaari--haku">
        <Hero />
        <HomeCabinShowcase />
      </div>
      <PropertyTypes />
      {/* PÄÄKUMPPANI-banneri (LV Media; tyhjä → verkoston oma mainos) vasta ensimmäisen majoitussisällön jälkeen, ei heron alla
          (Vesa 17.9.2026). */}
      <div className="st-mainokset"><MainPartnerBanner config={AD_SLOTS} locale={lang} surface="light" /></div>
      <PriceGuide />
      {/* App launch block below the first accommodation sections (Vesa 17.9.2026): the site's own inventory comes before the
          network's announcement. */}
      <section className="ev-osio ev-sovellus" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus"><AppPromoHero /></div>
      </section>
      <WhyBookWithUs />
      {/* LV Media -kumppaniosio. Yksi kumppanikortti (Aurora Holidays) samaan kuvavetoiseen korttiin kuin kohdesivun
          esittelykumppani. Kaksi korttia tai tyhjä paikka = jaettu HomeAdSlots. */}
      {AD_SLOTS.cards?.[0] && !AD_SLOTS.cards?.[1] ? (
        <section className="ev-osio" style={taustat('jaa', 'jaa')}>
          <div className="ev-sisus"><FeaturedPartnerCard partner={AD_SLOTS.cards[0]} locale={lang} marker={[adSlotsCopy(lang).badge]} /></div>
        </section>
      ) : (
        <div className="st-mainokset st-mainokset--jaa"><HomeAdSlots config={AD_SLOTS} locale={lang} surface="light" /></div>
      )}
      {/* Majoitushaku heti esiteltyjen kohteiden ja maksetun kumppanin jälkeen (Vesa 13.11.2026: "nosta ylemmäksi"). Maksetun
          kumppanin alapuolella, jotta se ei vie kumppanin paikkaa. */}
      <BookingCTA />
      {/* Oikea tuoterivi tyhjän house-ad-kortin tilalle (Vesa 4.9.) ja autonvuokraus mökkiläisen tilanteesta (sääntö 14.9.). */}
      <section className="ev-osio" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus st-ads"><ProductRail partner={finlaysonRail} snapshot={finlaysonPicks} lang={lang as RailLang} sid="home_bed_linen" variant="light" /></div>
      </section>
      <section className="ev-osio" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus"><CabinCarAd /></div>
      </section>
      {/* Kaksi ILMAISTA nimettyjen kohteiden pintaa (mukavuuskorttien kohdelinkit + kohdekortit) saivat kärkeensä myytävän
          Esittelykumppani-paikan, Vesa 2026-07-26. Ks. src/data/adSlots.ts. */}
      <AmenitiesShowcase placement="home_amenities" />
      <Locations placement="home_locations" />
      <Reviews />
      <ActivitiesCrossSell />
      <FAQSection items={faqItems} />
      <Newsletter />
    </>
  )
}
