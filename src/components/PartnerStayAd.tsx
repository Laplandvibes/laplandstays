import type { CSSProperties } from 'react'
import { useLang, type Lang } from '../i18n/useLang'
import { trackAffiliateClick } from '../lib/analytics'
import { buildAffiliateUrl, buildLomarengasUrl, type LomarengasArea } from '../lib/affiliate'
import AffiliateDisclosure from './AffiliateDisclosure'
import { BrandBand, type AdBand } from '../shared/ads/AdUnit'
import carsAd, { DISCOVERCARS_BAND } from '../shared/ads/advertisers/cars'
import { Nuoli } from './osat/osat'
import { KuvanTekija } from './KuvienTekijat'

// ─────────────────────────────────────────────────────────────────────────────
// PartnerStayAd, a brand-skinned affiliate ad card for LaplandStays' booking
// partners. Two advertisers, each in their OWN brand skin:
//   • Lomarengas (Home / yellow + navy), Finland's biggest holiday-cottage agency,
//     direct Adtraction deep-link (channel as=2086870803; no client SID slot).
//   • Car rental (DiscoverCarsin oma kaista ja sininen), DiscoverCars via go.laplandvibes.com/go/discovercars.
// Direct links come from _affiliate/affiliate-links.json.
//
// Retired units — restore from git history if a slot ever calls for them:
//   • hotels (fi=Sembo / other locales=Trip.com): never mounted on any page;
//     every page already funnels to those same partners through the site's own
//     hotel CTAs, so the card only duplicated them. Removed 2026-07-25.
//   • ekta travel insurance: Vesa ruled it off-topic for an accommodation site
//     (see the note in Home.tsx, 2026-07-03). Config + copy removed 2026-07-25.
//
// premium_design_standard §6 + affiliate_ad_creative_process: each ad adopts the
// ADVERTISER's own brand (real logo + their accent colour) as a clearly-labelled
// "Mainos / Ad" unit (SAANNOT 131). The card itself is the site's white card with the
// advertiser's accent as a top rule. Offers are EVERGREEN and accurate (no time-limited promos
// hardcoded, no invented stats), per the affiliate creative rule.
//
// Required affiliate attributes (LV spec): target="_blank"
// rel="sponsored nofollow noopener", NO noreferrer (the Worker / affiliate
// attribution reads Referer; we keep it consistent across every affiliate <a>).
// ─────────────────────────────────────────────────────────────────────────────

type PartnerKey = 'lomarengas' | 'cars'

interface PartnerConfig {
  brand: string
  /** Optional: a category advertiser (car rental) has no single brand logo, so
   *  the card renders the brand name as a wordmark instead. */
  logo?: string
  /** Advertiser brand accent, border rule, icon, trust dots, CTA pill. */
  accent: string
  accentDark: string
  /** CTA text colour on the accent pill (the brand's own ink, measured ≥ 4.5:1). */
  accentInk: string
  trackKey: string
  /** Mainostajan oma kaista (BrandBand): kun se on, kortti ei piirrä omaa logoriviä eikä yläviivaa. */
  band?: AdBand
}

const CONFIG: Record<PartnerKey, PartnerConfig> = {
  // Lomarengas, Finland's largest holiday-cottage agency. Its own yellow + navy,
  // measured from the logo and lomarengas.fi 2026-11-01 (the green #10B981 here was
  // a guess, and white on it was 2.5:1). Navy on the yellow pill 6.3:1, on white 10.2:1.
  lomarengas: {
    brand: 'Lomarengas',
    logo: '/images/partners/lomarengas.png',
    accent: '#FDC300',
    accentDark: '#153D8A',
    accentInk: '#153D8A',
    trackKey: 'lomarengas',
  },
  // Car rental: DiscoverCars via the go.laplandvibes.com/go/discovercars Worker
  // (Vesa 29.11.2026: every car-rental button to DiscoverCars; EconomyBookings
  // stays only on social posts). Replaced the Kiwitaxi transfer ad 2026-07-09:
  // Kiwitaxi doesn't serve Lapland airports (Vesa tested it). DiscoverCarsin oma kaista, logo ja värit verkoston
  // yhteisestä automainoksesta (Vesa 10.12.2026: "eikö tämä pitänyt olla yhtenäinen komponentti?"); logo on sallittu
  // sivuston sisällössä, ohjelma kieltää sen vain maksetuissa hakusanamainoksissa (ehdot luettu 3.12.2026).
  cars: {
    brand: 'DiscoverCars',
    band: DISCOVERCARS_BAND,
    accent: carsAd.accent,
    accentDark: carsAd.accentDark,
    accentInk: '#FFFFFF',
    trackKey: 'discovercars',
  },
}

interface AdCopy {
  adLabel: string
  eyebrow: string
  headline: string
  sub: string
  trust: [string, string, string]
  cta: string
  poweredBy: string
}

// ── Lomarengas copy (11 langs). Angle: rent a WHOLE cabin, own sauna, room for
// the group, more than a thousand across Lapland (own list 22.12.2026: 1 208 without Ruka), book direct. ──────
const LOMARENGAS_COPY: Record<Lang, AdCopy> = {
  fi: {
    adLabel: 'Mainos',
    eyebrow: 'Oma mökki, ei hotellihuone',
    headline: 'Vuokraa koko mökki Lapista, oma sauna ja tilaa koko porukalle',
    sub: 'Suomen suurin mökkivuokraaja. Yli tuhat mökkiä ympäri Lappia, monessa oma rantasauna ja takka, varaat suoraan ja saat koko paikan itsellesi, et vain yhtä huonetta. Kun haluatte tilaa, rauhaa ja oman keittiön, mökki voittaa hotellin.',
    trust: ['Oma sauna useimmissa', 'Koko mökki, ei jaettu', 'Mökkejä ympäri Lappia'],
    cta: 'Katso vapaat mökit',
    poweredBy: 'Varaus Lomarenkaan kautta',
  },
  en: {
    adLabel: 'Ad',
    eyebrow: 'A whole cabin, not a hotel room',
    headline: 'Rent a whole Lapland cabin, with your own sauna and room for everyone',
    sub: "Finland's biggest cottage-rental agency. More than a thousand cabins across Lapland, many with a private lakeside sauna and fireplace. You book direct and get the whole place to yourselves, not just a room. When you want space, quiet and your own kitchen, a cabin beats a hotel.",
    trust: ['Private sauna in most', 'The whole cabin, not shared', 'Cabins all across Lapland'],
    cta: 'See available cabins',
    poweredBy: 'Booking via Lomarengas',
  },
  de: {
    adLabel: 'Anzeige',
    eyebrow: 'Ein ganzes Haus, kein Hotelzimmer',
    headline: 'Ein ganzes Ferienhaus in Lappland mieten, mit eigener Sauna und Platz für alle',
    sub: 'Finnlands größter Ferienhaus-Vermittler. Über tausend Hütten in ganz Lappland, viele mit eigener Seesauna und Kamin. Sie buchen direkt und haben das ganze Haus für sich, nicht nur ein Zimmer. Wenn Sie Platz, Ruhe und eine eigene Küche wollen, schlägt die Hütte das Hotel.',
    trust: ['Eigene Sauna in den meisten', 'Das ganze Haus, nicht geteilt', 'Hütten in ganz Lappland'],
    cta: 'Freie Hütten ansehen',
    poweredBy: 'Buchung über Lomarengas',
  },
  ja: {
    adLabel: '広告',
    eyebrow: 'ホテルの一室ではなく一棟貸し',
    headline: 'ラップランドのコテージを一棟まるごと。専用サウナと、みんなで泊まれる広さ',
    sub: 'フィンランド最大のコテージ予約サービス。ラップランド各地に1,000棟以上、多くに湖畔の専用サウナと暖炉つき。直接予約で、一室ではなく一棟をまるごと使えます。広さと静けさ、自分たちのキッチンが欲しいなら、コテージはホテルに勝ります。',
    trust: ['多くに専用サウナ', '一棟貸し、相部屋なし', 'ラップランド各地に点在'],
    cta: '空きコテージを見る',
    poweredBy: '予約はLomarengas経由',
  },
  es: {
    adLabel: 'Anuncio',
    eyebrow: 'Una cabaña entera, no una habitación',
    headline: 'Alquile una cabaña entera en Laponia, con sauna propia y sitio para todos',
    sub: 'La mayor agencia de alquiler de cabañas de Finlandia. Más de mil cabañas por toda Laponia, muchas con sauna privada junto al lago y chimenea. Reserve directamente y tendrá todo el sitio para usted, no solo una habitación. Cuando quiere espacio, calma y su propia cocina, la cabaña gana al hotel.',
    trust: ['Sauna privada en la mayoría', 'La cabaña entera, sin compartir', 'Cabañas por toda Laponia'],
    cta: 'Ver cabañas disponibles',
    poweredBy: 'Reserva con Lomarengas',
  },
  'pt-BR': {
    adLabel: 'Anúncio',
    eyebrow: 'Uma cabana inteira, não um quarto',
    headline: 'Alugue uma cabana inteira na Lapônia, com sauna própria e espaço para todos',
    sub: 'A maior agência de aluguel de cabanas da Finlândia. Mais de mil cabanas por toda a Lapônia, muitas com sauna privativa à beira do lago e lareira. Você reserva direto e fica com o lugar inteiro só para vocês, não só um quarto. Quando você quer espaço, silêncio e cozinha própria, a cabana ganha do hotel.',
    trust: ['Sauna privativa na maioria', 'A cabana inteira, sem dividir', 'Cabanas por toda a Lapônia'],
    cta: 'Ver cabanas disponíveis',
    poweredBy: 'Reserva pela Lomarengas',
  },
  'zh-CN': {
    adLabel: '廣告',
    eyebrow: '整棟小屋，而非一間客房',
    headline: '在拉普蘭整棟租下一座小屋，帶專屬桑拿，全家都住得下',
    sub: '芬蘭最大的度假小屋租賃機構。拉普蘭各地有一千多座小屋，許多帶湖畔專屬桑拿和壁爐。直接預訂，整座小屋歸你們，而不只是一間房。想要空間、安靜和自己的廚房時，小屋勝過飯店。',
    trust: ['多數帶專屬桑拿', '整棟租下，不與人共用', '小屋遍佈拉普蘭各地'],
    cta: '檢視可訂小屋',
    poweredBy: '由 Lomarengas 提供預訂',
  },
  ko: {
    adLabel: '광고',
    eyebrow: '객실이 아니라 통째로 빌리는 오두막',
    headline: 'Lomarengas: 라플란드 오두막을 통째로, 전용 사우나와 모두가 묵을 공간까지',
    sub: '핀란드 최대 오두막 대여 업체입니다. 라플란드 곳곳에 1,000채 이상, 상당수가 호숫가 전용 사우나와 벽난로를 갖췄습니다. 직접 예약하면 방 하나가 아니라 집 전체를 통째로 쓸 수 있습니다. 공간과 고요함, 나만의 주방을 원한다면 오두막이 호텔보다 낫습니다.',
    trust: ['대부분 전용 사우나', '집 전체, 공유 아님', '라플란드 전역에 분포'],
    cta: '예약 가능한 오두막 보기',
    poweredBy: 'Lomarengas를 통한 예약',
  },
  fr: {
    adLabel: 'Annonce',
    eyebrow: 'Un chalet entier, pas une chambre',
    headline: 'Louez un chalet entier en Laponie, avec votre sauna et de la place pour tous',
    sub: "La plus grande agence de location de chalets de Finlande. Plus de mille chalets partout en Laponie, beaucoup avec sauna privé au bord du lac et cheminée. Vous réservez en direct et avez tout le chalet pour vous, pas seulement une chambre. Quand vous voulez de l'espace, du calme et votre cuisine, le chalet l'emporte sur l'hôtel.",
    trust: ['Sauna privé dans la plupart', "Le chalet entier, sans partage", 'Des chalets partout en Laponie'],
    cta: 'Voir les chalets libres',
    poweredBy: 'Réservation via Lomarengas',
  },
  it: {
    adLabel: 'Annuncio',
    eyebrow: 'Una baita intera, non una stanza',
    headline: 'Affitti una baita intera in Lapponia, con sauna privata e spazio per tutti',
    sub: "La più grande agenzia di affitto baite della Finlandia. Più di mille baite in tutta la Lapponia, molte con sauna privata sul lago e camino. Prenoti diretto e ha tutta la baita per sé, non solo una stanza. Quando vuole spazio, silenzio e una cucina propria, la baita batte l'hotel.",
    trust: ['Sauna privata nella maggior parte', "L'intera baita, non condivisa", 'Baite in tutta la Lapponia'],
    cta: 'Vedi baite disponibili',
    poweredBy: 'Prenotazione con Lomarengas',
  },
  nl: {
    adLabel: 'Advertentie',
    eyebrow: 'Een heel huisje, geen hotelkamer',
    headline: 'Huur een heel Lapland-huisje, met eigen sauna en plek voor iedereen',
    sub: "Finlands grootste verhuurder van vakantiehuisjes. Meer dan duizend huisjes door heel Lapland, veel met een eigen sauna aan het meer en een open haard. U boekt rechtstreeks en hebt het hele huisje voor uzelf, niet alleen een kamer. Wilt u ruimte, rust en uw eigen keuken, dan wint het huisje het van het hotel.",
    trust: ['Eigen sauna in de meeste', 'Het hele huisje, niet gedeeld', 'Huisjes door heel Lapland'],
    cta: 'Bekijk vrije huisjes',
    poweredBy: 'Boeking via Lomarengas',
  },
  sv: {
    adLabel: 'Annons',
    eyebrow: 'En hel stuga, inte ett hotellrum',
    headline: 'Hyr en hel stuga i Lappland, med egen bastu och plats för alla',
    sub: 'Finlands största stuguthyrare. Över tusen stugor runt om i Lappland, många med egen bastu vid sjön och öppen spis. Du bokar direkt och får hela stället för er själva, inte bara ett rum. När du vill ha plats, lugn och eget kök vinner stugan över hotellet.',
    trust: ['Egen bastu i de flesta', 'Hela stugan, inte delad', 'Stugor i hela Lappland'],
    cta: 'Se lediga stugor',
    poweredBy: 'Bokning via Lomarengas',
  },
}

// ── Car-rental copy (11 langs). Angle: Lapland distances are long + buses
// sparse → your own car reaches the ski resort, husky farm and aurora spots on
// your schedule. Pick up at the airport, winter tyres standard. Evergreen. ────
const CARS_COPY: Record<Lang, AdCopy> = {
  fi: {
    adLabel: 'Mainos',
    eyebrow: 'Omaan tahtiin Lapissa',
    headline: 'Vuokra-autolla lentokentältä tuntureille ja revontulille silloin, kun itse haluat',
    sub: 'Lapissa välimatkat ovat pitkät ja julkista liikennettä on vähän. Omalla autolla ehdit hotellilta hiihtokeskukseen, huskytilalle ja parhaille revontulipaikoille ilman aikatauluja. Nouto suoraan lentokentältä, ja talvirenkaat ovat Suomessa vakiona.',
    trust: ['Nouto lentokentältä', 'Talvirenkaat vakiona', 'Vertaa vuokraamoja'],
    cta: 'Katso vuokra-autot',
    poweredBy: 'Autovuokraus DiscoverCarsin kautta',
  },
  en: {
    adLabel: 'Ad',
    eyebrow: 'Your own pace in Lapland',
    headline: 'A rental car from the airport takes you to the fells and the aurora on your own schedule',
    sub: 'Distances in Lapland are long and public transport is sparse. With your own car you get from the hotel to the ski resort, the husky farm and the best aurora spots without waiting for a bus. Pick up right at the airport, and winter tyres come as standard in Finland.',
    trust: ['Pick up at the airport', 'Winter tyres included', 'Compare rental companies'],
    cta: 'See rental cars',
    poweredBy: 'Car rental via DiscoverCars',
  },
  de: {
    adLabel: 'Anzeige',
    eyebrow: 'Ihr eigenes Tempo in Lappland',
    headline: 'Ein Mietwagen ab dem Flughafen, zu den Fjälls und Nordlichtern, wann Sie wollen',
    sub: 'In Lappland sind die Entfernungen groß und öffentliche Verkehrsmittel selten. Mit dem eigenen Auto kommen Sie ohne Fahrplan vom Hotel zum Skigebiet, zur Huskyfarm und zu den besten Nordlicht-Plätzen. Abholung direkt am Flughafen, Winterreifen sind in Finnland Standard.',
    trust: ['Abholung am Flughafen', 'Winterreifen inklusive', 'Autovermietungen vergleichen'],
    cta: 'Mietwagen ansehen',
    poweredBy: 'Autovermietung über DiscoverCars',
  },
  ja: {
    adLabel: '広告',
    eyebrow: 'ラップランドを自分のペースで',
    headline: '空港からレンタカーで、山々やオーロラへ好きな時間に',
    sub: 'ラップランドは距離が長く、公共交通は限られています。自分の車があれば、ホテルからスキー場、ハスキー牧場、オーロラの名所まで時刻表を気にせず移動できます。空港で直接受け取り、フィンランドでは冬用タイヤが標準装備です。',
    trust: ['空港で受け取り', '冬用タイヤ標準装備', 'レンタカー会社を比較'],
    cta: 'レンタカーを見る',
    poweredBy: 'レンタカーはDiscoverCars経由',
  },
  es: {
    adLabel: 'Anuncio',
    eyebrow: 'Su propio ritmo en Laponia',
    headline: 'Un coche de alquiler desde el aeropuerto, a los montes y las auroras cuando quiera',
    sub: 'En Laponia las distancias son largas y el transporte público escaso. Con su propio coche va del hotel a la estación de esquí, a la granja de huskies y a los mejores puntos para ver auroras sin esperar el autobús. Recogida en el aeropuerto y neumáticos de invierno de serie en Finlandia.',
    trust: ['Recogida en el aeropuerto', 'Neumáticos de invierno incluidos', 'Compare empresas de alquiler'],
    cta: 'Ver coches de alquiler',
    poweredBy: 'Alquiler de coches vía DiscoverCars',
  },
  'pt-BR': {
    adLabel: 'Anúncio',
    eyebrow: 'Seu próprio ritmo na Lapônia',
    headline: 'Um carro alugado no aeroporto, para chegar aos fjäll e à aurora no seu horário',
    sub: 'Na Lapônia as distâncias são longas e o transporte público é escasso. Com o seu carro você vai do hotel à estação de esqui, à fazenda de huskies e aos melhores pontos de aurora sem esperar ônibus. Retirada no aeroporto e pneus de inverno de série na Finlândia.',
    trust: ['Retirada no aeroporto', 'Pneus de inverno incluídos', 'Compare locadoras'],
    cta: 'Ver carros para alugar',
    poweredBy: 'Aluguel de carro via DiscoverCars',
  },
  'zh-CN': {
    adLabel: '廣告',
    eyebrow: '以自己的步調遊拉普蘭',
    headline: '機場租車，依自己的行程前往山區、追尋極光',
    sub: '拉普蘭地廣人稀，大眾運輸班次很少。自駕就能隨時從飯店前往滑雪場、哈士奇農場和最佳極光地點，不必等巴士。機場直接取車，芬蘭的租車標配冬季輪胎。',
    trust: ['機場取車', '標配冬季輪胎', '比較租車公司'],
    cta: '檢視租車',
    poweredBy: '租車服務由 DiscoverCars 提供',
  },
  ko: {
    adLabel: '광고',
    eyebrow: '라플란드를 내 속도로',
    headline: '공항에서 렌터카로, 원할 때 언제든 산과 오로라로',
    sub: '라플란드는 이동 거리가 길고 대중교통이 드뭅니다. 렌터카가 있으면 버스를 기다리지 않고 호텔에서 스키장, 허스키 농장, 최고의 오로라 명소까지 갈 수 있습니다. 차는 공항에서 바로 받고, 핀란드에서는 겨울용 타이어가 기본입니다.',
    trust: ['공항에서 차량 수령', '겨울용 타이어 기본', '렌터카 업체 비교'],
    cta: '렌터카 보기',
    poweredBy: '렌터카는 DiscoverCars 제공',
  },
  fr: {
    adLabel: 'Annonce',
    eyebrow: 'Votre rythme en Laponie',
    headline: 'Une voiture de location à l’aéroport, vers les fjälls et les aurores quand vous voulez',
    sub: "En Laponie les distances sont longues et les transports en commun rares. Avec votre propre voiture, vous allez de l'hôtel à la station de ski, à la ferme de huskies et aux meilleurs spots d'aurores sans attendre le bus. Retrait directement à l'aéroport, pneus hiver de série en Finlande.",
    trust: ['Retrait à l’aéroport', 'Pneus hiver inclus', 'Comparez les loueurs'],
    cta: 'Voir les voitures',
    poweredBy: 'Location de voiture via DiscoverCars',
  },
  it: {
    adLabel: 'Annuncio',
    eyebrow: 'Il Suo ritmo in Lapponia',
    headline: 'Un’auto a noleggio dall’aeroporto, verso i fjäll e l’aurora quando vuole Lei',
    sub: "In Lapponia le distanze sono lunghe e i mezzi pubblici scarsi. Con un’auto propria raggiunge dall'hotel la stazione sciistica, la fattoria degli husky e i punti migliori per l'aurora senza aspettare il bus. Ritiro direttamente in aeroporto, pneumatici invernali di serie in Finlandia.",
    trust: ['Ritiro in aeroporto', 'Pneumatici invernali inclusi', 'Confronti gli autonoleggi'],
    cta: 'Vedi le auto a noleggio',
    poweredBy: 'Autonoleggio tramite DiscoverCars',
  },
  nl: {
    adLabel: 'Advertentie',
    eyebrow: 'Uw eigen tempo in Lapland',
    headline: 'Een huurauto vanaf de luchthaven, naar de fjälls en het noorderlicht wanneer u wilt',
    sub: 'In Lapland zijn de afstanden groot en het openbaar vervoer schaars. Met uw eigen auto rijdt u van het hotel naar het skigebied, de huskyfarm en de beste noorderlichtplekken zonder op de bus te wachten. Ophalen direct op de luchthaven, en winterbanden zijn in Finland standaard.',
    trust: ['Ophalen op de luchthaven', 'Winterbanden inbegrepen', 'Vergelijk verhuurbedrijven'],
    cta: 'Bekijk huurauto’s',
    poweredBy: 'Autohuur via DiscoverCars',
  },
  sv: {
    adLabel: 'Annons',
    eyebrow: 'Din egen takt i Lappland',
    headline: 'En hyrbil från flygplatsen, nå fjällen och norrskenet när det passar dig',
    sub: 'Avstånden i Lappland är långa och kollektivtrafiken gles. Med egen bil tar du dig från hotellet till skidorten, huskygården och de bästa norrskensplatserna utan att vänta på bussen. Hämta direkt på flygplatsen, och vinterdäck ingår som standard i Finland.',
    trust: ['Hämta på flygplatsen', 'Vinterdäck ingår', 'Jämför biluthyrare'],
    cta: 'Se hyrbilar',
    poweredBy: 'Biluthyrning via DiscoverCars',
  },
}

const COPY: Record<PartnerKey, Record<Lang, AdCopy>> = {
  lomarengas: LOMARENGAS_COPY,
  cars: CARS_COPY,
}

interface PartnerStayAdProps {
  partner: PartnerKey
  /** snake_case GA4/attribution SID. */
  sid: string
  /** cars: IATA pick-up airport for the DiscoverCars airport page. NEVER omit
   *  into a generic search — Rovaniemi is the floor default (Vesa 2026-08-09: the
   *  ad landed on a partner front page with an empty pickup field, "aivan kamala
   *  suoritus"). */
  carsPickup?: string
  /** lomarengas: cottage-search area for the deep link (default: all Lapland).
   *  Same rule — the ad must never land on lomarengas.fi's front page. */
  lomarengasArea?: LomarengasArea
  /** Kortin kuva (Vesa 24.10.2026: "jokin taustakuva … jotain eloa"). Oman kuvan tekijä on alaosan luettelossa, Lomarenkaan syötteen
   *  kuva on kumppanin oma. */
  photo?: { src: string; srcSet?: string; position?: string }
}

export default function PartnerStayAd({ partner, sid, carsPickup = 'RVN', lomarengasArea = 'lapland', photo }: PartnerStayAdProps) {
  const lang = useLang()
  const cfg = CONFIG[partner]
  const c = COPY[partner][lang] ?? COPY[partner].en
  // Deep links only: cars → the airport's DiscoverCars page (pickup preselected),
  // lomarengas → the area's cottage-search listing, both locale-aware and
  // carrying the REAL placement sid (the old fixed 'stays_partner' blended
  // every placement into one attribution row).
  const href = partner === 'lomarengas'
    ? buildLomarengasUrl(lomarengasArea, sid, lang)
    : buildAffiliateUrl({ partner: 'discovercars', sid, destination: carsPickup, lang })

  return (
    <aside className="st-automainos st-ads" style={cfg.band ? undefined : { borderTop: `6px solid ${cfg.accent}` }} aria-label={c.headline}>
      {cfg.band && <BrandBand band={cfg.band} brand={cfg.brand} eyebrow={c.eyebrow} headline={c.headline} adLabel={c.adLabel} />}
      <div className={photo ? 'st-automainos-sisus' : 'st-automainos-sisus st-automainos-sisus--yksi'}>
        {photo && (
          <a href={href} target="_blank" rel="sponsored nofollow noopener" tabIndex={-1} aria-hidden="true" className="st-osakuva">
            <img src={photo.src} srcSet={photo.srcSet} sizes={photo.srcSet ? '(min-width: 1024px) 560px, 100vw' : undefined} alt="" loading="lazy" decoding="async" style={photo.position ? { objectPosition: photo.position } : undefined} />
            <KuvanTekija src={photo.src} />
          </a>
        )}
        <div>
          {!cfg.band && (
            <>
              <div className="st-mainos-yla">
                {cfg.logo && <img src={cfg.logo} alt={cfg.brand} width={472} height={150} loading="lazy" decoding="async" />}
                <span>{c.adLabel}</span>
              </div>
              <h3 className="st-mainos-otsikko">{c.headline}</h3>
            </>
          )}
          <div className="st-teksti"><p>{c.sub}</p></div>
          <ul className="st-mainos-edut" style={{ '--mainos': cfg.accentDark } as CSSProperties}>
            {c.trust.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <div className="st-napit mt-5">
            <a href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick(cfg.trackKey, `stay_ad:${sid}`, href)} className="ev-nappi" style={{ backgroundColor: cfg.accent, color: cfg.accentInk, boxShadow: 'none' }}>{c.cta}<Nuoli suunta="ulos" /></a>
          </div>
          {/* Attribution under the CTA, not beside it (Vesa 2026-07-07). */}
          <p className="st-pieni mt-3">{c.poweredBy}</p>
          <AffiliateDisclosure variant="compact" />
        </div>
      </div>
    </aside>
  )
}
