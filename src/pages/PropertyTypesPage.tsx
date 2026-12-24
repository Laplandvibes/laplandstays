import { Link } from 'react-router-dom'
import { Fragment, useState, type ComponentType, type SVGProps } from 'react'
import { ArrowRight, Sparkles, TreePine, Mountain, Gem, Check, X, MapPin } from 'lucide-react'
import PropertyTypes from '../components/PropertyTypes'
import AmenitiesShowcase from '../components/AmenitiesShowcase'
import Newsletter from '../components/Newsletter'
import SEO from '../components/SEO'
import { localizeArticle } from '../lib/jsonLd'
import PageBreadcrumb from '../components/PageBreadcrumb'
import AffiliateDisclosure from '../components/AffiliateDisclosure'
import ReviewedBy from '../components/ReviewedBy'
import { REVIEWED_DATE } from '../lib/reviewDates'
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot'
import GoogleRatingRow from '../components/GoogleRatingRow'
import { propertyForQuery } from '../data/properties'
import { bookingForQuery } from '../data/propertyBooking'
import { HOTEL_SEARCH_FOR, buildAffiliateUrl, propertyLodgingLink, type StayDates } from '../lib/affiliate'
import StayDateBar, { defaultStayDates } from '../components/StayDateBar'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { PAGE_CLUSTERS } from '../i18n/pageClusters'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import type { PageCopy } from './PropertyTypesPage.copy.types'
import enCopy from './PropertyTypesPage.copy.en'
import PhotoMark from '../components/PhotoMark'
import { Erotinrivi, Pinorivi } from '../shared/Erotin';

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Property Types in Finnish Lapland, Aurora Villas, Log Cabins, Ski Chalets, Designer Lodges',
  description:
    'A guide to the four main accommodation categories in Finnish Lapland: which properties anchor each category, what they cost, and which one suits your trip.',
  author: {
    '@type': 'Person',
    name: 'Vesa Pesola',
    jobTitle: 'Editor / operator',
    worksFor: { '@type': 'Organization', name: 'LaPeso Oy' },
    url: 'https://laplandstays.com/editorial-policy',
  },
  publisher: { '@type': 'Organization', name: 'LaplandStays' },
  datePublished: '2026-01-10',
  dateModified: '2026-04-26',
  mainEntityOfPage: 'https://laplandstays.com/property-types',

  image: "https://laplandstays.com/og/property-types-1200x630.jpg",
}

interface Anchor {
  name: string
  propertyQuery: string
  sid: string
}
interface Concentration { name: string; to: string }

interface CategoryProps {
  id: string
  eyebrow: string
  title: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
  body: string
  bestForLabel: string
  avoidIfLabel: string
  anchorLabel: string
  concentratedLabel: string
  bestFor: string[]
  avoidIf: string[]
  anchors: Anchor[]
  concentratedIn: Concentration[]
  ctaHref: string
  ctaSid: string
  ctaLabel: string
  image: string
  imageAlt: string
  bg: string
  imageSide: 'left' | 'right'
}

/**
 * One named anchor property: the affiliate pill plus, when the Places sync
 * could verify the property beyond doubt, its real Google score as a separate
 * link to Google's own review list.
 *
 * Two links, not one, because an <a> cannot nest — and the second one must
 * stay a link: the whole point of printing the number is that the reader can
 * click through and check it.
 *
 * NO EDITOR'S PICK CHIP ON THIS PAGE, deliberately. The chip is a per-surface
 * claim ("highest rated on this page"), and this page carries four independent
 * ranked fields, one per category. Four "Editor's pick" marks on a single page
 * dilutes the mark into decoration, and this page's editorial job is to explain
 * the categories, not to crown a property inside each. The chip lives on the
 * five destination pages, where there is exactly one field per page. The
 * ratings still render here, because transparency about the numbers costs
 * nothing and is what makes the chip credible elsewhere.
 */
function AnchorPill({ name, propertyQuery, sid, dates }: Anchor & { dates: StayDates }) {
  const lang = useLang()
  // Deep-link to the property's own page when the registry knows it; a query
  // that resolves to nothing keeps the old city search rather than an invented id.
  const booking = bookingForQuery(propertyQuery)
  const href = booking
    ? propertyLodgingLink(booking, sid, lang, dates)
    : buildAffiliateUrl({ partner: 'hotels', sid, destination: propertyQuery, lang, query: { checkin: dates.checkin, checkout: dates.checkout, adults: dates.adults } })
  const prop = propertyForQuery(propertyQuery)
  return (
    <span className="inline-flex items-center gap-1.5">
      <a
        href={href}
        target="_blank"
        rel="sponsored nofollow noopener"
        onClick={() => trackAffiliateClick('lodging', sid, href)}
        className="text-[13px] px-3 py-1.5 rounded-full bg-pink/10 text-pink font-semibold hover:bg-pink hover:text-white transition-colors"
      >
        {name}
      </a>
      <GoogleRatingRow property={prop} tone="light" />
    </span>
  )
}

function CategorySection(p: CategoryProps & { dates: StayDates }) {
  const imageBlock = (
    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
      <img src={p.image} alt={p.imageAlt} loading="lazy" className="w-full h-full object-cover"  decoding="async" width="800" height="600"/>
      <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-pink/95 backdrop-blur-sm flex items-center justify-center shadow-lg">
        <p.Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  )

  const content = (
    <div>
      <p className="text-pink uppercase tracking-[0.3em] text-xs font-semibold mb-3 text-center lg:text-left">{p.eyebrow}</p>
      <h2 className="font-heading text-4xl sm:text-5xl text-night tracking-wide mb-4 text-center lg:text-left">{p.title}</h2>
      <p className="text-charcoal/75 leading-relaxed text-lg mb-6">{p.body}</p>

      {/* No price row since 2026-09-24: a typed-in nightly range goes stale and the
          reader gets the real one on the booking page. Rule of 22.8.2026. */}
      <div className="mb-7 pb-7 border-b border-night/10" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 mb-7">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-night mb-3">{p.bestForLabel}</p>
          <ul className="space-y-2">
            {p.bestFor.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-charcoal/80 leading-relaxed">
                <Check className="w-4 h-4 text-pink shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-night mb-3">{p.avoidIfLabel}</p>
          <ul className="space-y-2">
            {p.avoidIf.map((a) => (
              <li key={a} className="flex items-start gap-2 text-sm text-charcoal/80 leading-relaxed">
                <X className="w-4 h-4 text-charcoal/40 shrink-0 mt-0.5" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-[11px] font-bold uppercase tracking-widest text-charcoal/70 mb-3">{p.anchorLabel}</p>
      <div className="flex flex-wrap gap-2 mb-7">
        {p.anchors.map((a) => (
          <AnchorPill key={a.name} {...a} dates={p.dates} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-7 text-sm">
        <MapPin className="w-4 h-4 text-charcoal/45 shrink-0" />
        <span className="text-charcoal/70 uppercase text-xs tracking-widest font-semibold">{p.concentratedLabel}</span>
        <Erotinrivi as="div" osat={p.concentratedIn.map((c) => (
          <Link key={c.to} to={c.to} className="text-pink font-semibold hover:underline">
                {c.name}
              </Link>
        ))} />
      </div>

      <a
        href={p.ctaHref}
        target="_blank"
        rel="sponsored nofollow noopener"
        onClick={() => trackAffiliateClick('lodging', p.ctaSid, p.ctaHref)}
        className="max-lg:flex max-lg:w-fit max-lg:mx-auto inline-flex items-center gap-2.5 bg-[#DB2777] hover:bg-[#BE185D] text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 text-sm uppercase tracking-widest shadow-md hover:shadow-lg hover:-translate-y-0.5"
      >
        {p.ctaLabel}
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  )

  return (
    <section id={p.id} className={`py-20 sm:py-24 px-4 sm:px-6 ${p.bg}`}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {p.imageSide === 'left' ? (
          <>
            {imageBlock}
            {content}
          </>
        ) : (
          <>
            <div className="lg:order-2">{imageBlock}</div>
            <div className="lg:order-1">{content}</div>
          </>
        )}
      </div>
    </section>
  )
}

// ---------- copy (lazy-loaded per locale) ----------

const cache: Partial<Record<Lang, PageCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: PageCopy }>> = {
  en: () => import('./PropertyTypesPage.copy.en'),
  fi: () => import('./PropertyTypesPage.copy.fi'),
  de: () => import('./PropertyTypesPage.copy.de'),
  ja: () => import('./PropertyTypesPage.copy.ja'),
  es: () => import('./PropertyTypesPage.copy.es'),
  'pt-BR': () => import('./PropertyTypesPage.copy.ptBR'),
  'zh-CN': () => import('./PropertyTypesPage.copy.zhCN'),
  ko: () => import('./PropertyTypesPage.copy.ko'),
  fr: () => import('./PropertyTypesPage.copy.fr'),
  it: () => import('./PropertyTypesPage.copy.it'),
  nl: () => import('./PropertyTypesPage.copy.nl'),
  sv: () => import('./PropertyTypesPage.copy.sv'),
}
preloadLazyCopy(cache, loaders)

function usePageCopy(): PageCopy {
  const lang = useLang()
  const copy: PageCopy = useLazyCopy(lang, cache, loaders)
  return copy
}


// Per language, not per module load: locale decides Sembo (fi) vs Trip.com.
const categoryMetaFor = (lang: Lang) => [
  {
    id: 'aurora-villas',
    Icon: Sparkles,
    priceNoteKey: 'perIgloo',
    anchors: [
      { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'property_aurora_kakslauttanen' },
      { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'property_aurora_levin_iglut' },
      { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'property_aurora_star_arctic' },
      { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'property_aurora_village' },
      { name: 'Nova Skyland', propertyQuery: 'Novasky Land Rovaniemi', sid: 'property_aurora_nova_skyland' },
      { name: 'Northern Lights Ranch', propertyQuery: 'Northern Lights Ranch Köngäs', sid: 'property_aurora_nlr' },
      { name: 'Arctic SnowHotel & Glass Igloos', propertyQuery: 'Arctic Snow Hotel', sid: 'property_aurora_arctic_snow' },
    ],
    concentratedSlugs: ['saariselka', 'levi', 'inari', 'rovaniemi'],
    ctaHref: HOTEL_SEARCH_FOR(lang).auroraGlass,
    ctaSid: 'property_aurora_glass_section_cta',
    image: '/images/aurora-villas.webp',
    bg: 'bg-white',
    imageSide: 'left' as const,
  },
  {
    id: 'lakeside-cabins',
    Icon: TreePine,
    priceNoteKey: 'perCabin',
    anchors: [
      { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'property_lakeside_nellim' },
      { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'property_lakeside_muotka' },
      { name: 'Apukka Resort', propertyQuery: 'Apukka Resort Rovaniemi', sid: 'property_lakeside_apukka' },
      { name: 'Wilderness Hotel Inari', propertyQuery: 'Wilderness Hotel Inari', sid: 'property_lakeside_wilderness_inari' },
      { name: 'Lapland Hotels Ounasvaara', propertyQuery: 'Lapland Hotels Ounasvaara', sid: 'property_lakeside_ounasvaara' },
      { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'property_lakeside_harriniva' },
    ],
    concentratedSlugs: ['inari', 'rovaniemi', 'saariselka'],
    ctaHref: HOTEL_SEARCH_FOR(lang).lakesideCabin,
    ctaSid: 'property_lakeside_cabin_section_cta',
    image: '/images/lakeside-cabins.webp',
    bg: 'bg-gradient-to-b from-white to-pink/5',
    imageSide: 'right' as const,
  },
  {
    id: 'mountain-chalets',
    Icon: Mountain,
    priceNoteKey: 'perRoom',
    anchors: [
      { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'property_chalet_levi_panorama' },
      { name: 'Levi Hotel Spa', propertyQuery: 'Levi Hotel Spa', sid: 'property_chalet_levi_spa' },
      { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'property_chalet_sirkantahti' },
      { name: 'K5 Levi', propertyQuery: 'K5 Levi', sid: 'property_chalet_k5_levi' },
      { name: 'Lapland Hotels Saaga (Ylläs)', propertyQuery: 'Lapland Hotels Saaga', sid: 'property_chalet_saaga' },
      { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'property_chalet_yllaskaltio' },
      { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'property_chalet_harriniva' },
    ],
    concentratedSlugs: ['levi', 'yllas'],
    ctaHref: HOTEL_SEARCH_FOR(lang).mountainChalet,
    ctaSid: 'property_mountain_chalet_section_cta',
    image: '/images/mountain-chalets.webp',
    bg: 'bg-white',
    imageSide: 'left' as const,
  },
  {
    id: 'designer-lodges',
    Icon: Gem,
    priceNoteKey: 'perSuite',
    anchors: [
      { name: 'Arctic TreeHouse Hotel', propertyQuery: 'Arctic TreeHouse Hotel', sid: 'property_designer_arctic_treehouse' },
      { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'property_designer_muotka' },
      { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'property_designer_nellim' },
      { name: 'Northern Lights Ranch', propertyQuery: 'Northern Lights Ranch Köngäs', sid: 'property_designer_nlr' },
      { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'property_designer_star_arctic' },
    ],
    concentratedSlugs: ['rovaniemi', 'inari'],
    ctaHref: HOTEL_SEARCH_FOR(lang).designerLodge,
    ctaSid: 'property_designer_lodge_section_cta',
    image: '/images/designer-lodges.webp',
    bg: 'bg-gradient-to-b from-white to-pink/5',
    imageSide: 'right' as const,
  },
] as const

const SLUG_NAME: Record<string, Record<Lang, string>> = {
  saariselka: { en: 'Saariselkä', fi: 'Saariselkä', de: 'Saariselkä', ja: 'サーリセルカ', es: 'Saariselkä', 'pt-BR': 'Saariselkä', 'zh-CN': '薩利色爾卡', ko: '사리셀카',  fr: 'Saariselkä', it: 'Saariselkä', nl: 'Saariselkä', sv: 'Saariselkä' },
  levi:       { en: 'Levi',       fi: 'Levi',       de: 'Levi',       ja: 'レヴィ',     es: 'Levi',       'pt-BR': 'Levi',       'zh-CN': '萊維',     ko: '레비',      fr: 'Levi',       it: 'Levi',       nl: 'Levi', sv: 'Levi' },
  inari:      { en: 'Inari',      fi: 'Inari',      de: 'Inari',      ja: 'イナリ',     es: 'Inari',      'pt-BR': 'Inari',      'zh-CN': '伊納里',   ko: '이나리',    fr: 'Inari',      it: 'Inari',      nl: 'Inari', sv: 'Inari' },
  rovaniemi:  { en: 'Rovaniemi',  fi: 'Rovaniemi',  de: 'Rovaniemi',  ja: 'ロヴァニエミ', es: 'Rovaniemi',  'pt-BR': 'Rovaniemi',  'zh-CN': '羅瓦涅米', ko: '로바니에미',fr: 'Rovaniemi',  it: 'Rovaniemi',  nl: 'Rovaniemi', sv: 'Rovaniemi' },
  yllas:      { en: 'Ylläs',      fi: 'Ylläs',      de: 'Ylläs',      ja: 'ユッラス',   es: 'Ylläs',      'pt-BR': 'Ylläs',      'zh-CN': '於拉斯',   ko: '윌래스',    fr: 'Ylläs',      it: 'Ylläs',      nl: 'Ylläs', sv: 'Ylläs' },
}

/** Hero-kuvan alt 12 kielellä (kuva: revontulet Ylläsjärven yllä, Pexels). */
const HERO_ALT: Record<Lang, string> = {
  en: 'Green aurora curtains over a dark spruce forest and a fence lit red, Ylläsjärvi in Finnish Lapland',
  fi: 'Vihreät revontulet tumman kuusimetsän ja punaisena hohtavan aidan yllä Ylläsjärvellä Suomen Lapissa',
  de: 'Grüne Polarlicht-Vorhänge über einem dunklen Fichtenwald und einem rot beleuchteten Zaun, Ylläsjärvi in Finnisch-Lappland',
  ja: 'フィンランド・ラップランドのユッラスヤルヴィ、暗いトウヒの森と赤く照らされた柵の上に広がる緑のオーロラ',
  es: 'Cortinas verdes de aurora boreal sobre un oscuro bosque de abetos y una valla iluminada de rojo, Ylläsjärvi, Laponia finlandesa',
  'pt-BR': 'Cortinas verdes de aurora boreal sobre uma floresta escura de abetos e uma cerca iluminada de vermelho, Ylläsjärvi, Lapônia finlandesa',
  'zh-CN': '芬蘭拉普蘭於拉斯湖畔，綠色極光垂落在漆黑的雲杉林和一道被映成紅色的圍欄上空',
  fr: "Rideaux verts d'aurore boréale au-dessus d'une sombre forêt d'épicéas et d'une clôture éclairée en rouge, Ylläsjärvi, Laponie finlandaise",
  ko: '핀란드 라플란드 윌래스야르비, 어두운 가문비나무 숲과 붉게 비친 울타리 위로 펼쳐진 초록빛 오로라',
  it: "Cortine verdi di aurora boreale sopra una scura foresta di abeti e una staccionata illuminata di rosso, Ylläsjärvi, Lapponia finlandese",
  nl: 'Groene noorderlichtgordijnen boven een donker sparrenbos en een rood verlicht hek, Ylläsjärvi in Fins Lapland',
  sv: 'Gröna norrskensdraperier över en mörk granskog och ett rödbelyst staket, Ylläsjärvi i finska Lappland',
}

/** Link from the glass-igloo category to the igloo comparison page, in the languages that have one. */
const IGLOO_PATHS = PAGE_CLUSTERS['glass-igloos'].paths
const IGLOO_DEEP_LINK: Partial<Record<Lang, { lead: string; label: string }>> = {
  en: { lead: 'This category has its own comparison page: ', label: 'Glass igloos in Finland, 11 resorts by area, airport and room type' },
  fi: { lead: 'Iglumajoitusta vertaillaan tarkemmin omalla sivullaan: ', label: 'Iglumajoitus Lapissa: lasi-iglu, lumi-iglu vai igluhotelli' },
  de: { lead: 'Für diese Kategorie gibt es eine eigene Vergleichsseite: ', label: 'Glasiglus in Finnland, 11 Resorts nach Region, Flughafen und Zimmertyp' },
  ja: { lead: 'このカテゴリーだけを深掘りした比較ページがあります：', label: 'ガラスイグルー比較：11施設を料金・場所・予約時期で' },
  sv: { lead: 'Den här kategorin har en egen jämförelsesida: ', label: 'Glasigloor i Finland, 11 anläggningar efter område, flygplats och rumstyp' },
  es: { lead: 'Esta categoría tiene su propia página comparativa: ', label: 'Hoteles iglú en Finlandia, 11 complejos por zona, aeropuerto y tipo de habitación' },
  'pt-BR': { lead: 'Esta categoria tem uma página de comparação própria: ', label: 'Iglus de vidro na Finlândia, 11 hotéis por região, aeroporto e tipo de quarto' },
  ko: { lead: '이 유형만 따로 비교한 페이지가 있습니다: ', label: '핀란드 이글루 호텔 11곳, 지역·공항·객실 유형별 비교' },
  fr: { lead: 'Cette catégorie a sa propre page comparative : ', label: 'Igloos de verre en Laponie, 11 resorts par région, aéroport et type de chambre' },
  it: { lead: 'Questa categoria ha una pagina di confronto dedicata: ', label: 'Igloo di vetro in Lapponia, 11 resort per zona, aeroporto e tipo di camera' },
  nl: { lead: 'Deze categorie heeft een eigen vergelijkingspagina: ', label: 'Glazen iglo’s in Finland, 11 resorts per gebied, luchthaven en kamertype' },
  'zh-CN': { lead: '這個類別另有專門的比較頁面：', label: '芬蘭玻璃屋，依地區、機場與房型比較11間度假村' },
}

export default function PropertyTypesPage() {
  const lang = useLang()
  const to = useLocalePath()
  const copy = usePageCopy()
  const { seo, ui, categories: cats } = copy
  const [stayDates, setStayDates] = useState<StayDates>(() => defaultStayDates())

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath="/property-types"
        ogImage="https://laplandstays.com/og-property-types.jpg"
        keywords={['Lapland aurora villa', 'Finnish log cabin', 'ski-in chalet Finland', 'designer lodge Lapland', 'glass igloo Finland']}
        jsonLd={[localizeArticle(articleJsonLd, seo)]}
      />

      {/* Editorial hero, background image with a soft directional scrim */}
      <section className="relative overflow-hidden bg-night text-white">
        {/* Background image */}
        <picture>
          <source
            type="image/avif"
            srcSet="/images/hero-alt-800.avif 800w, /images/hero-alt-1200.avif 1200w, /images/hero-alt.avif 1920w, /images/hero-alt-2560.avif 2560w"
            sizes="100vw"
          />
          <img
            src="/images/hero-alt-1200.webp"
            srcSet="/images/hero-alt-800.webp 800w, /images/hero-alt-1200.webp 1200w, /images/hero-alt.webp 1920w, /images/hero-alt-2560.webp 2560w"
            sizes="100vw"
            alt={HERO_ALT[lang]}
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            width="1920"
            height="1442"
          />
        </picture>
        <PhotoMark id="hero-alt" className="absolute bottom-3 right-3 z-20" />

        {/* Soft directional scrim: light at top so the image reads, deeper at the
            base where the copy and stat row sit. Replaces the old flat dark band. */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/22 to-night/85" />
        <div aria-hidden="true" className="absolute inset-0 [background:radial-gradient(ellipse_72%_64%_at_50%_52%,rgba(15,23,42,0.86)_0%,rgba(15,23,42,0.62)_58%,rgba(15,23,42,0.10)_100%)]" />
        {/* Warm aurora glow, low opacity, adds depth without hiding the photo */}
        <div
          aria-hidden="true"
          className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[760px] max-w-[120%] h-[320px] bg-pink opacity-[0.18] blur-[130px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 min-h-[70svh] flex items-center justify-center px-4 sm:px-6 pt-24 sm:pt-28 pb-14 sm:pb-16">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-amber uppercase tracking-[0.32em] text-xs sm:text-sm font-semibold mb-5 [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]">
              {ui.eyebrow}
            </p>
            <h1 className="font-heading text-[2.75rem] leading-[1.05] sm:text-6xl md:text-7xl tracking-wide mb-6 [text-shadow:0_3px_30px_rgba(0,0,0,0.7),0_1px_4px_rgba(0,0,0,0.55)]">
              {ui.h1}
            </h1>
            <p className="text-white/90 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-7 max-lg:mx-auto max-lg:w-fit max-lg:text-left [text-shadow:0_2px_16px_rgba(0,0,0,0.8)]">
              {ui.lead}
            </p>

            {/* Single-line editorial stat subtitle, replaces the old boxy stat pill */}
            <p className="text-snow/80 uppercase text-xs sm:text-sm font-medium tracking-[0.18em] [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
              <Pinorivi text={`4 ${ui.statCategories} · 12+ ${ui.statAnchors}`} />
            </p>
          </div>
        </div>
      </section>

      {/* Ecosystem breadcrumb (network trail), below the hero */}
      <PageBreadcrumb />

      {/* Affiliate disclosure, sits with the first CTA section (the quick-pick
          cards below link straight to partner searches) */}
      <div className="bg-white px-4 sm:px-6 pt-8 -mb-12 sm:-mb-16">
        <AffiliateDisclosure variant="compact" className="justify-center" />
      </div>

      {/* Quick-pick cards */}
      <PropertyTypes />

      {/* Myytävä Esittelykumppani-paikka ennen ankkurikohteiden osioita: alla
          nimetään 24 oikeaa kohdetta isolla toimituksellisella painoarvolla,
          ja se pinta oli aiemmin kokonaan ilmainen (Vesa 2026-07-26).
          Tyhjänä = kanoninen vaalea house-ad; muilla kuin fi/en/sv ei
          renderöidy mitään eikä sivuun jää aukkoa. */}
      <div className="bg-white px-4 sm:px-6 pt-16 sm:pt-20 -mb-6">
        <div className="max-w-6xl mx-auto">
          <FeaturedPartnerSlot placement="property_types" locale={lang} surface="light" />
        </div>
      </div>

      <div className="bg-white px-4 sm:px-6 pt-10">
        <div className="max-w-xl mx-auto">
          <StayDateBar value={stayDates} onChange={setStayDates} />
        </div>
      </div>

      {cats.map((cat, i) => {
        const meta = categoryMetaFor(lang)[i]
        return (
          <Fragment key={meta.id}>
          <CategorySection
            dates={stayDates}
            id={meta.id}
            eyebrow={cat.eyebrow}
            title={cat.title}
            Icon={meta.Icon}
            body={cat.body}
            bestForLabel={ui.bestForLabel}
            avoidIfLabel={ui.avoidIfLabel}
            anchorLabel={ui.anchorLabel}
            concentratedLabel={ui.concentratedLabel}
            bestFor={cat.bestFor}
            avoidIf={cat.avoidIf}
            anchors={meta.anchors as unknown as Anchor[]}
            concentratedIn={meta.concentratedSlugs.map((slug) => ({
              name: SLUG_NAME[slug][lang],
              to: to(`/destinations/${slug}`),
            }))}
            ctaHref={meta.ctaHref}
            ctaSid={meta.ctaSid}
            ctaLabel={cat.ctaLabel}
            image={meta.image}
            imageAlt={cat.imageAlt}
            bg={meta.bg}
            imageSide={meta.imageSide}
          />
          {/* Syvempi lasi-iglusivu niillä kielillä joilla se on (src/i18n/pageClusters.ts):
              fi /fi/iglumajoitus, muut 11 kieltä /glass-igloos (22.10.2026 alkaen). Linkki renderöidään vain
              kielelle jolla on sekä sivu että linkkiteksti: aavelokaalilinkkejä ei saa mainostaa. */}
          {meta.id === 'aurora-villas' && IGLOO_DEEP_LINK[lang] && IGLOO_PATHS[lang] && (
            <div className={`px-4 sm:px-6 pb-14 sm:pb-16 -mt-8 sm:-mt-10 ${meta.bg}`}>
              <div className="max-w-6xl mx-auto">
                <p className="text-charcoal/75 text-[15px] leading-relaxed max-w-3xl">
                  {IGLOO_DEEP_LINK[lang]!.lead}
                  <Link to={to(IGLOO_PATHS[lang]!)} className="text-pink font-semibold hover:underline">
                    {IGLOO_DEEP_LINK[lang]!.label}
                  </Link>
                </p>
              </div>
            </div>
          )}
          </Fragment>
        )
      })}

      <AmenitiesShowcase />

      {/* E-E-A-T byline, bottom-of-page placement; pairs with the Article
          JSON-LD author entity above */}
      <section className="bg-[#FAFAF8] py-10 px-4 sm:px-6 flex justify-center">
        <ReviewedBy date={REVIEWED_DATE.june2026[lang]} />
      </section>

      <Newsletter />
    </>
  )
}
