import { Link } from 'react-router-dom'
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
import StayDateBar from '../components/StayDateBar'
import { useMatkapaivat } from '../lib/matkapaivat'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { PAGE_CLUSTERS } from '../i18n/pageClusters'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import type { PageCopy } from './PropertyTypesPage.copy.types'
import enCopy from './PropertyTypesPage.copy.en'
import { korttikuva, ylakuvaKortissa } from '../data/kuvat'
import { kuvanPaikka } from '../data/photoCredits'
import { Nuoli, OsaKuva, Osio, Ylaosa } from '../components/osat/osat'
import { sido, sidoLuvut } from '../components/osat/apu'

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Property Types in Finnish Lapland, Aurora Villas, Log Cabins, Ski Chalets, Designer Lodges',
  description:
    'A guide to the four main types of accommodation in Finnish Lapland, with examples of each type and help in choosing the right one for your trip.',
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
/**
 * One named anchor property: the booking link plus, when the Places sync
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
function AnchorRow({ name, propertyQuery, sid, dates }: Anchor & { dates: StayDates }) {
  const lang = useLang()
  // Deep-link to the property's own page when the registry knows it; a query
  // that resolves to nothing keeps the old city search rather than an invented id.
  const booking = bookingForQuery(propertyQuery)
  const href = booking
    ? propertyLodgingLink(booking, sid, lang, dates)
    : buildAffiliateUrl({ partner: 'hotels', sid, destination: propertyQuery, lang, query: { checkin: dates.checkin, checkout: dates.checkout, adults: dates.adults } })
  const prop = propertyForQuery(propertyQuery)
  return (
    <li className="st-hotelli">
      <a href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', sid, href)}><b>{name}</b><Nuoli suunta="ulos" /></a>
      <GoogleRatingRow property={prop} />
    </li>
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
    anchors: [
      { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'property_aurora_kakslauttanen' },
      { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'property_aurora_levin_iglut' },
      { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'property_aurora_star_arctic' },
      { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'property_aurora_village' },
      { name: 'Santa’s Igloos Arctic Circle', propertyQuery: "Santa's Igloos Arctic Circle", sid: 'property_aurora_santas_igloos' },
      { name: 'Northern Lights Ranch', propertyQuery: 'Northern Lights Ranch Köngäs', sid: 'property_aurora_nlr' },
      { name: 'Arctic SnowHotel & Glass Igloos', propertyQuery: 'Arctic Snow Hotel', sid: 'property_aurora_arctic_snow' },
    ],
    concentratedSlugs: ['saariselka', 'levi', 'inari', 'rovaniemi'],
    ctaHref: HOTEL_SEARCH_FOR(lang).auroraGlass,
    ctaSid: 'property_aurora_glass_section_cta',
    kuva: ylakuvaKortissa('iglut'),
  },
  {
    id: 'lakeside-cabins',
    anchors: [
      { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'property_lakeside_nellim' },
      { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'property_lakeside_muotka' },
      { name: 'Apukka Resort', propertyQuery: 'Apukka Resort Rovaniemi', sid: 'property_lakeside_apukka' },
      { name: 'Wilderness Hotel Inari', propertyQuery: 'Wilderness Hotel Inari', sid: 'property_lakeside_wilderness_inari' },
      { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'property_lakeside_harriniva' },
    ],
    concentratedSlugs: ['inari', 'rovaniemi', 'saariselka'],
    ctaHref: HOTEL_SEARCH_FOR(lang).lakesideCabin,
    ctaSid: 'property_lakeside_cabin_section_cta',
    kuva: korttikuva('kohde-inari'),
  },
  {
    id: 'mountain-chalets',
    anchors: [
      { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'property_chalet_levi_panorama' },
      { name: 'Levi Hotel Spa', propertyQuery: 'Levi Hotel Spa', sid: 'property_chalet_levi_spa' },
      { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'property_chalet_sirkantahti' },
      { name: 'K5 Levi', propertyQuery: 'K5 Levi', sid: 'property_chalet_k5_levi' },
      { name: 'Lapland Hotels Saaga (Ylläs)', propertyQuery: 'Lapland Hotels Saaga', sid: 'property_chalet_saaga' },
      { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'property_chalet_yllaskaltio' },
      { name: 'Lapland Hotels Ounasvaara', propertyQuery: 'Lapland Hotels Ounasvaara', sid: 'property_chalet_ounasvaara' },
    ],
    concentratedSlugs: ['levi', 'yllas'],
    ctaHref: HOTEL_SEARCH_FOR(lang).mountainChalet,
    ctaSid: 'property_mountain_chalet_section_cta',
    kuva: korttikuva('kohde-ruka-talvi'),
  },
  {
    id: 'designer-lodges',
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
    kuva: korttikuva('muisto-hiljaisuus'),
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
  'zh-CN': '芬蘭拉普蘭於拉斯耶爾維，綠色極光垂落在漆黑的雲杉林和一道被映成紅色的圍欄上空',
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
  fi: { lead: 'Iglumajoitusta vertaillaan tarkemmin omalla sivullaan. ', label: 'Iglumajoitus Lapissa. Lasi-iglu, lumi-iglu vai igluhotelli' },
  de: { lead: 'Für diese Kategorie gibt es eine eigene Vergleichsseite: ', label: 'Glasiglus in Finnland, 11 Resorts nach Region, Flughafen und Zimmertyp' },
  ja: { lead: 'このカテゴリーだけを深掘りした比較ページがあります：', label: 'フィンランドのガラスイグルー11施設をエリア・空港・部屋タイプで比較' },
  sv: { lead: 'Den här kategorin har en egen jämförelsesida: ', label: 'Glasigloor i Finland, 11 anläggningar efter område, flygplats och rumstyp' },
  es: { lead: 'Esta categoría tiene su propia página comparativa: ', label: 'Hoteles iglú en Finlandia, 11 complejos por zona, aeropuerto y tipo de habitación' },
  'pt-BR': { lead: 'Esta categoria tem uma página de comparação própria: ', label: 'Iglus de vidro na Finlândia, 11 hotéis por região, aeroporto e tipo de quarto' },
  ko: { lead: '이 유형만 따로 비교한 페이지가 있습니다: ', label: '핀란드 글래스 이글루 리조트 11곳, 지역·공항·객실 유형별 비교' },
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
  const [valitutPaivat, setStayDates, stayDates] = useMatkapaivat()
  const meta = categoryMetaFor(lang)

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

      <div className="st-sivu">
        <Ylaosa
          kuva="majoitustyypit"
          alt={HERO_ALT[lang]}
          murut={<PageBreadcrumb />}
          ylarivi={`4 ${lang === 'de' ? ui.statCategories : ui.statCategories.toLocaleLowerCase(lang)}, 12+ ${lang === 'de' ? ui.statAnchors : ui.statAnchors.toLocaleLowerCase(lang)}`}
          otsikko={sido(ui.h1)}
          johdanto={ui.lead}
        />

        <section className="ev-osio st-etu">
          <div className="ev-sisus">
            <nav className="st-etukortti" aria-label={ui.eyebrow}>
              <div className="st-valinnat st-valinnat--pitka st-valinnat--tyypit">
                {cats.map((cat, i) => <a key={meta[i].id} href={`#${meta[i].id}`}>{cat.title}<Nuoli suunta="alas" /></a>)}
              </div>
            </nav>
          </div>
        </section>

        {/* Pikavalinta: kortit vievät suoraan hakuun, joten kumppanuusmerkintä on heti niiden alla. */}
        <PropertyTypes />
        <Osio luokka="st-tiivis"><AffiliateDisclosure variant="compact" /></Osio>

        {/* Myytävä Esittelykumppani-paikka ennen nimettyjä kohteita (Vesa 2026-07-26). Tyhjänä vaalea oma mainos. */}
        <Osio><FeaturedPartnerSlot placement="property_types" locale={lang} /></Osio>

        <Osio luokka="st-tiivis"><div className="st-hotellikortti"><StayDateBar value={valitutPaivat} onChange={setStayDates} /></div></Osio>

        {cats.map((cat, i) => {
          const m = meta[i]
          return (
            <Osio key={m.id} id={m.id}>
              <div className="st-paneeli st-paneeli--jako st-paneeli--tyyppi">
                <OsaKuva kuva={m.kuva} alt={kuvanPaikka(m.kuva.src, lang) ?? cat.title} />
                <div>
                  <h2>{sido(cat.title)}</h2>
                  <div className="st-teksti mt-4"><p>{sidoLuvut(cat.body)}</p></div>
                  <div className="st-puntit">
                    <div>
                      <h3>{ui.bestForLabel}</h3>
                      <ul className="st-pallot">{cat.bestFor.map((t) => <li key={t}>{sidoLuvut(t)}</li>)}</ul>
                    </div>
                    <div>
                      <h3>{ui.avoidIfLabel}</h3>
                      <ul className="st-pallot st-pallot--sini">{cat.avoidIf.map((t) => <li key={t}>{sidoLuvut(t)}</li>)}</ul>
                    </div>
                  </div>
                  <div className="st-kohdat-linkit">
                    <a href={m.ctaHref} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', m.ctaSid, m.ctaHref)} className="ev-nappi ev-nappi--teko">{cat.ctaLabel}<Nuoli suunta="ulos" /></a>
                  </div>
                </div>
                <div className="st-ankkurilista">
                  <h3>{ui.anchorLabel}</h3>
                  <ul className="st-hotellit">{m.anchors.map((a) => <AnchorRow key={a.name} {...a} dates={stayDates} />)}</ul>
                  <p className="st-pieni st-keskittynyt">
                    <span>{ui.concentratedLabel.replace(/\s*[:：]\s*$/, '')}</span>
                    {m.concentratedSlugs.map((slug) => <Link key={slug} to={to(`/destinations/${slug}`)} className="st-linkki">{SLUG_NAME[slug][lang]}</Link>)}
                  </p>
                  {/* Syvempi lasi-iglusivu niillä kielillä, joilla se on (src/i18n/pageClusters.ts): fi /fi/iglumajoitus, muut 11 kieltä
                      /glass-igloos. Linkki renderöidään vain kielelle, jolla on sekä sivu että linkkiteksti. */}
                  {m.id === 'aurora-villas' && IGLOO_DEEP_LINK[lang] && IGLOO_PATHS[lang] && (
                    <p className="st-pieni st-keskittynyt"><span>{IGLOO_DEEP_LINK[lang]!.lead}<Link to={to(IGLOO_PATHS[lang]!)} className="st-linkki">{IGLOO_DEEP_LINK[lang]!.label}</Link></span></p>
                  )}
                </div>
              </div>
            </Osio>
          )
        })}

        <AmenitiesShowcase />

        {/* E-E-A-T byline, bottom-of-page placement; pairs with the Article JSON-LD author entity above */}
        <Osio luokka="st-tiivis"><ReviewedBy date={REVIEWED_DATE.december2026[lang]} /></Osio>

        <Newsletter />
      </div>
    </>
  )
}
