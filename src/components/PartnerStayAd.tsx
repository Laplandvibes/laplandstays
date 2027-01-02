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
    eyebrow: 'Koko mökki omaan käyttöön',
    headline: 'Vuokraa koko mökki Lapista, oma sauna ja tilaa koko porukalle',
    sub: 'Lomarengas vuokraa mökkejä ympäri Lappia. Useimmissa on oma sauna, monessa myös takka ja oma ranta. Saat koko mökin itsellesi, ja keittiössä voi tehdä ruoat omaan tahtiin.',
    trust: ['Oma sauna useimmissa', 'Koko mökki vain teille', 'Mökkejä ympäri Lappia'],
    cta: 'Katso vapaat mökit',
    poweredBy: 'Varaus Lomarenkaan kautta',
  },
  en: {
    adLabel: 'Ad',
    eyebrow: 'A whole cabin to yourselves',
    headline: 'Rent a whole Lapland cabin, with your own sauna and room for everyone',
    sub: "Lomarengas rents out cabins all over Lapland. Most have their own sauna, and many also have a fireplace and a private shore. You get the whole cabin to yourselves, and you can cook in your own kitchen at your own pace.",
    trust: ['Private sauna in most', 'The whole cabin just for you', 'Cabins all across Lapland'],
    cta: 'See available cabins',
    poweredBy: 'Booking via Lomarengas',
  },
  de: {
    adLabel: 'Anzeige',
    eyebrow: 'Ein ganzes Haus für Sie allein',
    headline: 'Ein ganzes Ferienhaus in Lappland mieten, mit eigener Sauna und Platz für alle',
    sub: 'Lomarengas vermietet Hütten in ganz Lappland. Die meisten haben eine eigene Sauna, viele auch einen Kamin und ein eigenes Ufer. Sie haben die ganze Hütte für sich und kochen in der eigenen Küche, wann Sie möchten.',
    trust: ['Eigene Sauna in den meisten', 'Das ganze Haus nur für Sie', 'Hütten in ganz Lappland'],
    cta: 'Freie Hütten ansehen',
    poweredBy: 'Buchung über Lomarengas',
  },
  ja: {
    adLabel: '広告',
    eyebrow: 'コテージを一棟貸し切り',
    headline: 'ラップランドのコテージを一棟まるごと。専用サウナと、みんなで泊まれる広さ',
    sub: 'Lomarengasはラップランド各地のコテージを貸し出しています。ほとんどに専用サウナがあり、暖炉や専用の岸辺がつくコテージも多くあります。一棟をまるごと使い、自分たちのキッチンで好きな時間に料理ができます。',
    trust: ['多くに専用サウナ', '一棟まるごと貸し切り', 'ラップランド各地に点在'],
    cta: '空きコテージを見る',
    poweredBy: '予約はLomarengas経由',
  },
  es: {
    adLabel: 'Anuncio',
    eyebrow: 'Una cabaña entera solo para usted',
    headline: 'Alquile una cabaña entera en Laponia, con sauna propia y sitio para todos',
    sub: 'Lomarengas alquila cabañas por toda Laponia. La mayoría tiene sauna propia, y muchas también chimenea y orilla privada. Tiene toda la cabaña para usted y cocina allí mismo, a su ritmo.',
    trust: ['Sauna privada en la mayoría', 'Toda la cabaña para usted', 'Cabañas por toda Laponia'],
    cta: 'Ver cabañas disponibles',
    poweredBy: 'Reserva con Lomarengas',
  },
  'pt-BR': {
    adLabel: 'Anúncio',
    eyebrow: 'Uma cabana inteira só para vocês',
    headline: 'Alugue uma cabana inteira na Lapônia, com sauna própria e espaço para todos',
    sub: 'A Lomarengas aluga cabanas por toda a Lapônia. A maioria tem sauna própria, e muitas também têm lareira e margem privativa. Vocês ficam com a cabana inteira e cozinham na própria cozinha, no seu ritmo.',
    trust: ['Sauna privativa na maioria', 'A cabana inteira só para vocês', 'Cabanas por toda a Lapônia'],
    cta: 'Ver cabanas disponíveis',
    poweredBy: 'Reserva pela Lomarengas',
  },
  'zh-CN': {
    adLabel: '廣告',
    eyebrow: '獨享整棟小屋',
    headline: '在拉普蘭整棟租下一座小屋，帶專屬桑拿，全家都住得下',
    sub: 'Lomarengas出租拉普蘭各地的度假小屋。大多數都有私人桑拿，許多還有壁爐和私人湖岸。整棟小屋都歸你們使用，也可以在自己的廚房裡慢慢下廚。',
    trust: ['多數帶專屬桑拿', '整棟小屋只屬於你們', '小屋遍佈拉普蘭各地'],
    cta: '檢視可訂小屋',
    poweredBy: '由 Lomarengas 提供預訂',
  },
  ko: {
    adLabel: '광고',
    eyebrow: '통째로 쓰는 오두막 한 채',
    headline: '라플란드 오두막을 통째로, 전용 사우나와 모두가 묵을 공간까지',
    sub: 'Lomarengas는 라플란드 곳곳의 오두막을 빌려줍니다. 대부분 전용 사우나가 있고, 벽난로와 전용 호숫가가 딸린 곳도 많습니다. 집 한 채를 통째로 쓰면서 전용 주방에서 여유롭게 요리할 수 있습니다.',
    trust: ['대부분 전용 사우나', '집 전체 단독 사용', '라플란드 전역에 분포'],
    cta: '예약 가능한 오두막 보기',
    poweredBy: 'Lomarengas를 통한 예약',
  },
  fr: {
    adLabel: 'Annonce',
    eyebrow: 'Un chalet entier rien que pour vous',
    headline: 'Louez un chalet entier en Laponie, avec votre sauna et de la place pour tous',
    sub: "Lomarengas loue des chalets partout en Laponie. La plupart ont leur propre sauna, et beaucoup ont aussi une cheminée et une rive privée. Vous avez tout le chalet pour vous et vous cuisinez sur place, à votre rythme.",
    trust: ['Sauna privé dans la plupart', "Tout le chalet pour vous", 'Des chalets partout en Laponie'],
    cta: 'Voir les chalets libres',
    poweredBy: 'Réservation via Lomarengas',
  },
  it: {
    adLabel: 'Annuncio',
    eyebrow: 'Una baita tutta per Lei',
    headline: 'Affitti una baita intera in Lapponia, con sauna privata e spazio per tutti',
    sub: "Lomarengas affitta baite in tutta la Lapponia. La maggior parte ha una sauna propria, e molte anche un camino e una riva privata. Ha tutta la baita per sé e può cucinare nella Sua cucina, con i Suoi tempi.",
    trust: ['Sauna privata nella maggior parte', "L'intera baita solo per Lei", 'Baite in tutta la Lapponia'],
    cta: 'Vedi baite disponibili',
    poweredBy: 'Prenotazione con Lomarengas',
  },
  nl: {
    adLabel: 'Advertentie',
    eyebrow: 'Een heel huisje voor uzelf',
    headline: 'Huur een heel Lapland-huisje, met eigen sauna en plek voor iedereen',
    sub: "Lomarengas verhuurt huisjes in heel Lapland. De meeste hebben een eigen sauna, en veel hebben ook een open haard en een eigen oever. U hebt het hele huisje voor uzelf en kookt in uw eigen keuken, in uw eigen tempo.",
    trust: ['Eigen sauna in de meeste', 'Het hele huisje alleen voor u', 'Huisjes door heel Lapland'],
    cta: 'Bekijk vrije huisjes',
    poweredBy: 'Boeking via Lomarengas',
  },
  sv: {
    adLabel: 'Annons',
    eyebrow: 'En hel stuga för er själva',
    headline: 'Hyr en hel stuga i Lappland, med egen bastu och plats för alla',
    sub: 'Lomarengas hyr ut stugor i hela Lappland. De flesta har egen bastu, och många har också öppen spis och egen strand. Ni får hela stugan för er själva och kan laga mat i eget kök i er egen takt.',
    trust: ['Egen bastu i de flesta', 'Hela stugan bara för er', 'Stugor i hela Lappland'],
    cta: 'Se lediga stugor',
    poweredBy: 'Bokning via Lomarengas',
  },
}

// ── Car-rental copy (11 langs). Angle: Lapland distances are long + buses
// sparse → your own car reaches the ski resort, husky farm and aurora spots on
// your schedule. Pick up at the airport. Evergreen. ────
const CARS_COPY: Record<Lang, AdCopy> = {
  fi: {
    adLabel: 'Mainos',
    eyebrow: 'Omaan tahtiin Lapissa',
    headline: 'Vuokra-autolla lentokentältä tuntureille ja revontulille silloin, kun itse haluat',
    sub: 'Lapissa välimatkat ovat pitkät ja busseja on vähän. Omalla autolla pääset hotellilta hiihtokeskukseen, huskytilalle ja pimeään paikkaan katsomaan revontulia silloin, kun haluat. Auton voi noutaa lentokentältä. Tarkista varauksesta, että autossa on talvirenkaat.',
    trust: ['Nouto lentokentältä', 'Kysy talvirenkaista', 'Vertaa vuokraamoja'],
    cta: 'Katso vuokra-autot',
    poweredBy: 'Autovuokraus DiscoverCarsin kautta',
  },
  en: {
    adLabel: 'Ad',
    eyebrow: 'Your own pace in Lapland',
    headline: 'A rental car from the airport takes you to the fells and the aurora on your own schedule',
    sub: 'Distances in Lapland are long and there are few buses. With your own car you can go from the hotel to the ski resort, the husky farm or a dark spot for the northern lights whenever you like. You can pick the car up at the airport. Check your booking to make sure the car has winter tyres.',
    trust: ['Pick up at the airport', 'Ask about winter tyres', 'Compare rental companies'],
    cta: 'See rental cars',
    poweredBy: 'Car rental via DiscoverCars',
  },
  de: {
    adLabel: 'Anzeige',
    eyebrow: 'Ihr eigenes Tempo in Lappland',
    headline: 'Ein Mietwagen ab dem Flughafen, zu den Fjälls und Nordlichtern, wann Sie wollen',
    sub: 'In Lappland sind die Entfernungen groß, und Busse fahren selten. Mit dem eigenen Auto kommen Sie vom Hotel zum Skigebiet, zur Huskyfarm oder an einen dunklen Ort für Polarlichter, wann immer Sie möchten. Sie können den Wagen am Flughafen abholen. Prüfen Sie in der Buchung, ob das Auto Winterreifen hat.',
    trust: ['Abholung am Flughafen', 'Nach Winterreifen fragen', 'Autovermietungen vergleichen'],
    cta: 'Mietwagen ansehen',
    poweredBy: 'Autovermietung über DiscoverCars',
  },
  ja: {
    adLabel: '広告',
    eyebrow: 'ラップランドを自分のペースで',
    headline: '空港からレンタカーで、山々やオーロラへ好きな時間に',
    sub: 'ラップランドは距離が長く、バスは多くありません。自分の車があれば、ホテルからスキー場、ハスキー牧場、オーロラを見られる暗い場所へ、好きなときに行けます。車は空港で受け取れます。冬用タイヤが付いているか、予約内容でご確認ください。',
    trust: ['空港で受け取り', '冬用タイヤは要確認', 'レンタカー会社を比較'],
    cta: 'レンタカーを見る',
    poweredBy: 'レンタカーはDiscoverCars経由',
  },
  es: {
    adLabel: 'Anuncio',
    eyebrow: 'Su propio ritmo en Laponia',
    headline: 'Un coche de alquiler desde el aeropuerto, a los montes y las auroras boreales cuando quiera',
    sub: 'En Laponia las distancias son largas y hay pocos autobuses. Con su propio coche puede ir cuando quiera del hotel a la estación de esquí, a la granja de huskys o a un lugar oscuro para ver auroras. Puede recoger el coche en el aeropuerto. Compruebe en la reserva que el coche lleva neumáticos de invierno.',
    trust: ['Recogida en el aeropuerto', 'Pregunte por los neumáticos de invierno', 'Compare empresas de alquiler'],
    cta: 'Ver coches de alquiler',
    poweredBy: 'Alquiler de coches vía DiscoverCars',
  },
  'pt-BR': {
    adLabel: 'Anúncio',
    eyebrow: 'Seu próprio ritmo na Lapônia',
    headline: 'Um carro alugado no aeroporto, para chegar aos fjäll e à aurora boreal no seu horário',
    sub: 'Na Lapônia as distâncias são longas e há poucos ônibus. Com o seu carro você vai, na hora que quiser, do hotel à estação de esqui, à fazenda de huskies ou a um lugar escuro para ver a aurora. Você retira o carro no aeroporto. Confira na reserva se o carro tem pneus de inverno.',
    trust: ['Retirada no aeroporto', 'Pergunte sobre pneus de inverno', 'Compare locadoras'],
    cta: 'Ver carros para alugar',
    poweredBy: 'Aluguel de carro via DiscoverCars',
  },
  'zh-CN': {
    adLabel: '廣告',
    eyebrow: '以自己的步調遊拉普蘭',
    headline: '機場租車，依自己的行程前往山區、追尋極光',
    sub: '拉普蘭各地相距很遠，巴士班次很少。自駕就能隨時從飯店前往滑雪場、哈士奇農場，或到暗處看極光。您可以在機場取車。請在預訂資訊中確認車輛配有冬季輪胎。',
    trust: ['機場取車', '詢問冬季輪胎', '比較租車公司'],
    cta: '檢視租車',
    poweredBy: '租車服務由 DiscoverCars 提供',
  },
  ko: {
    adLabel: '광고',
    eyebrow: '라플란드를 내 속도로',
    headline: '공항에서 렌터카로, 원할 때 언제든 산과 오로라로',
    sub: '라플란드는 이동 거리가 길고 버스가 적습니다. 렌터카가 있으면 호텔에서 스키장이나 허스키 농장, 오로라를 보기 좋은 어두운 곳까지 원하는 때에 갈 수 있습니다. 차는 공항에서 받을 수 있습니다. 겨울용 타이어가 장착되어 있는지 예약 내용에서 확인하세요.',
    trust: ['공항에서 차량 수령', '겨울용 타이어 문의', '렌터카 업체 비교'],
    cta: '렌터카 보기',
    poweredBy: '렌터카는 DiscoverCars 제공',
  },
  fr: {
    adLabel: 'Annonce',
    eyebrow: 'Votre rythme en Laponie',
    headline: 'Une voiture de location à l’aéroport, vers les fjälls et les aurores quand vous voulez',
    sub: "En Laponie, les distances sont longues et les bus sont rares. Avec votre propre voiture, vous allez quand vous voulez de l'hôtel à la station de ski, à la ferme de huskies ou dans un endroit sombre pour voir les aurores. Vous pouvez prendre la voiture à l'aéroport. Vérifiez dans votre réservation que la voiture a des pneus hiver.",
    trust: ['Retrait à l’aéroport', 'Demandez des pneus d’hiver', 'Comparez les loueurs'],
    cta: 'Voir les voitures',
    poweredBy: 'Location de voiture via DiscoverCars',
  },
  it: {
    adLabel: 'Annuncio',
    eyebrow: 'Il Suo ritmo in Lapponia',
    headline: 'Un’auto a noleggio dall’aeroporto, verso i fjäll e l’aurora boreale quando vuole Lei',
    sub: "In Lapponia le distanze sono lunghe e gli autobus sono pochi. Con un’auto propria va dall’hotel alla stazione sciistica, alla fattoria degli husky o in un posto buio per l’aurora quando vuole. Può ritirare l’auto in aeroporto. Verifichi nella prenotazione che l’auto abbia pneumatici invernali.",
    trust: ['Ritiro in aeroporto', 'Chieda degli pneumatici invernali', 'Confronti gli autonoleggi'],
    cta: 'Vedi le auto a noleggio',
    poweredBy: 'Autonoleggio tramite DiscoverCars',
  },
  nl: {
    adLabel: 'Advertentie',
    eyebrow: 'Uw eigen tempo in Lapland',
    headline: 'Een huurauto vanaf de luchthaven, naar de fjälls en het noorderlicht wanneer u wilt',
    sub: 'In Lapland zijn de afstanden groot en rijden er weinig bussen. Met een eigen auto gaat u wanneer u wilt van het hotel naar het skigebied, de huskyfarm of een donkere plek voor het noorderlicht. U kunt de auto op de luchthaven ophalen. Controleer in uw boeking of de auto winterbanden heeft.',
    trust: ['Ophalen op de luchthaven', 'Vraag naar winterbanden', 'Vergelijk verhuurbedrijven'],
    cta: 'Bekijk huurauto’s',
    poweredBy: 'Autohuur via DiscoverCars',
  },
  sv: {
    adLabel: 'Annons',
    eyebrow: 'Din egen takt i Lappland',
    headline: 'En hyrbil från flygplatsen, nå fjällen och norrskenet när det passar dig',
    sub: 'Avstånden i Lappland är långa och bussarna få. Med egen bil kan du åka från hotellet till skidorten, huskygården eller en mörk plats för norrskenet precis när du vill. Du kan hämta bilen på flygplatsen. Kontrollera i bokningen att bilen har vinterdäck.',
    trust: ['Hämta på flygplatsen', 'Fråga om vinterdäck', 'Jämför biluthyrare'],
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
