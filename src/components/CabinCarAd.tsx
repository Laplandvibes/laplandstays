import { useLang, type Lang } from '../i18n/useLang'
import { buildAffiliateUrl } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import AffiliateDisclosure from './AffiliateDisclosure'
import { BrandBand } from '../shared/ads/AdUnit'
import { DISCOVERCARS_BAND } from '../shared/ads/advertisers/cars'
import { erotinOsat } from '../shared/Erotin'
import { KuvanTekija } from './KuvienTekijat'
import { Nuoli } from './osat/osat'

/**
 * CabinCarAd — car rental built from the CABIN reader's situation, not from the product.
 *
 * Replaced the generic Lomarengas card on the front page 2026-09-17 (Vesa: the card was
 * "aika turha" once the real cabin band moved directly under the hero; D1 showed 0 clicks
 * on it in 60 days). Rule 2026-09-14 (Vesa, skiresorts map ad): the headline is the reason
 * THIS page's reader needs the product right now, the options are shown as separate
 * measurable clicks, and the context (airport by resort) is carried into the Worker link.
 *
 * Four airport pills → go.laplandvibes.com/go/discovercars?pickup_location=<IATA> (DiscoverCars
 * since 29.11.2026, Vesa: every car-rental button; the airport page in the reader's language,
 * lib/discoverCars.ts), each with its own sid (home_cars_ktt …), so the click log tells which
 * resort's readers rent cars. ENF (Enontekiö) is not offered: DiscoverCars has no page for it
 * (the Worker sends it to KTT). No prices in copy: they are on DiscoverCars before booking.
 * DiscoverCarsin oma kaista ja virallinen logo (BrandBand + DISCOVERCARS_BAND, sama kuin verkoston yhteisessä
 * automainoksessa, Vesa 10.12.2026). Logo on sallittu sivuston sisällössä; ohjelma kieltää sen vain maksetuissa
 * hakusanamainoksissa (ehdot luettu Travelpayoutsista 3.12.2026).
 */

type Copy = {
  adLabel: string
  eyebrow: string
  h2: string
  body: string
  pick: string
  airports: [string, string, string, string]
  note: string
}

const AIRPORTS = ['KTT', 'RVN', 'IVL', 'KAO'] as const

const COPY: Record<Lang, Copy> = {
  fi: {
    adLabel: 'Mainos',
    eyebrow: 'Mökkilomalle tarvitaan auto',
    h2: 'Mökki on harvoin kylän keskellä',
    body: 'Moni Lomarenkaan mökki on tunturin kupeessa tai järven rannalla, ja kauppa, rinne ja ravintola ovat automatkan päässä. Nouda auto lentokentältä ja palauta samaan paikkaan.',
    pick: 'Nouto lentokentältä:',
    airports: ['Kittilä · Levi ja Ylläs', 'Rovaniemi · Pyhä ja Luosto', 'Ivalo · Saariselkä', 'Kuusamo · Ruka'],
    note: 'Vuokraamojen hinnat vertailussa, lopullinen hinta näkyy ennen varausta.',
  },
  en: {
    adLabel: 'Ad',
    eyebrow: 'A cabin holiday needs a car',
    h2: 'Cabins are rarely in the village centre',
    body: 'Many Lomarengas cabins sit on a fellside or a lakeshore, and the shop, the ski slopes and the restaurant are a drive away. Pick the car up at the airport and return it to the same place.',
    pick: 'Pick up at the airport:',
    airports: ['Kittilä · Levi and Ylläs', 'Rovaniemi · Pyhä and Luosto', 'Ivalo · Saariselkä', 'Kuusamo · Ruka'],
    note: 'You compare the rental companies side by side and see the final price before you book.',
  },
  sv: {
    adLabel: 'Annons',
    eyebrow: 'Till stugan behövs en bil',
    h2: 'Stugan ligger sällan mitt i byn',
    body: 'Många av Lomarengas stugor ligger på en fjällsluttning eller vid en sjöstrand, och affären, backen och restaurangen ligger en bilresa bort. Hämta bilen på flygplatsen och lämna den på samma ställe.',
    pick: 'Hämta på flygplatsen:',
    airports: ['Kittilä · Levi och Ylläs', 'Rovaniemi · Pyhä och Luosto', 'Ivalo · Saariselkä', 'Kuusamo · Ruka'],
    note: 'Du jämför biluthyrarna sida vid sida och ser slutpriset innan du bokar.',
  },
  de: {
    adLabel: 'Anzeige',
    eyebrow: 'Zum Hüttenurlaub gehört ein Auto',
    h2: 'Die Hütte liegt selten im Dorfzentrum',
    body: 'Viele Lomarengas-Hütten stehen am Fjällhang oder am Seeufer, und Laden, Piste und Restaurant sind eine Autofahrt entfernt. Auto am Flughafen abholen und dort wieder abgeben.',
    pick: 'Abholung am Flughafen:',
    airports: ['Kittilä · Levi und Ylläs', 'Rovaniemi · Pyhä und Luosto', 'Ivalo · Saariselkä', 'Kuusamo · Ruka'],
    note: 'Sie vergleichen die Autovermieter direkt miteinander und sehen den Endpreis, bevor Sie buchen.',
  },
  fr: {
    adLabel: 'Publicité',
    eyebrow: 'Un séjour en chalet demande une voiture',
    h2: 'Le chalet est rarement au centre du village',
    body: "Beaucoup de chalets Lomarengas sont à flanc de fjäll ou au bord d'un lac, et il faut prendre la voiture pour aller au magasin, aux pistes ou au restaurant. Récupérez la voiture à l'aéroport et rendez-la au même endroit.",
    pick: "Retrait à l'aéroport :",
    airports: ['Kittilä · Levi et Ylläs', 'Rovaniemi · Pyhä et Luosto', 'Ivalo · Saariselkä', 'Kuusamo · Ruka'],
    note: "Vous comparez les loueurs côte à côte et vous voyez le prix final avant de réserver.",
  },
  it: {
    adLabel: 'Pubblicità',
    eyebrow: "Per una vacanza in chalet serve un'auto",
    h2: 'Lo chalet è raramente nel centro del villaggio',
    body: "Molti chalet Lomarengas sono sulle pendici di un fjäll o in riva a un lago, e per andare al negozio, alle piste e al ristorante serve l'auto. Ritiri l'auto in aeroporto e la riconsegni nello stesso posto.",
    pick: 'Ritiro in aeroporto:',
    airports: ['Kittilä · Levi e Ylläs', 'Rovaniemi · Pyhä e Luosto', 'Ivalo · Saariselkä', 'Kuusamo · Ruka'],
    note: "Confronta i noleggiatori uno accanto all'altro e vede il prezzo finale prima di prenotare.",
  },
  es: {
    adLabel: 'Publicidad',
    eyebrow: 'Para unas vacaciones en cabaña hace falta coche',
    h2: 'La cabaña rara vez está en el centro del pueblo',
    body: 'Muchas cabañas de Lomarengas están en la ladera de un fjäll o a orillas de un lago, y a la tienda, a las pistas y al restaurante hay que ir en coche. Recoja el coche en el aeropuerto y devuélvalo en el mismo sitio.',
    pick: 'Recogida en el aeropuerto:',
    airports: ['Kittilä · Levi e Ylläs', 'Rovaniemi · Pyhä y Luosto', 'Ivalo · Saariselkä', 'Kuusamo · Ruka'],
    note: 'Compare las empresas de alquiler una al lado de otra y vea el precio final antes de reservar.',
  },
  nl: {
    adLabel: 'Advertentie',
    eyebrow: 'Voor een huisjesvakantie hebt u een auto nodig',
    h2: 'Huisjes liggen zelden in het dorpscentrum',
    body: 'Veel huisjes van Lomarengas staan op een fjällhelling of aan een meer, en de winkel, de piste en het restaurant zijn een stukje rijden. Haal de auto op het vliegveld op en lever hem op dezelfde plek weer in.',
    pick: 'Ophalen op het vliegveld:',
    airports: ['Kittilä · Levi en Ylläs', 'Rovaniemi · Pyhä en Luosto', 'Ivalo · Saariselkä', 'Kuusamo · Ruka'],
    note: 'U vergelijkt de autoverhuurders naast elkaar en ziet de eindprijs voordat u boekt.',
  },
  'pt-BR': {
    adLabel: 'Anúncio',
    eyebrow: 'Férias em cabana pedem um carro',
    h2: 'A cabana raramente fica no centro do vilarejo',
    body: 'Muitas cabanas da Lomarengas ficam na encosta de um monte ou à beira de um lago, e o mercado, as pistas de esqui e o restaurante ficam a uma curta viagem de carro. Retire o carro no aeroporto e devolva no mesmo lugar.',
    pick: 'Retirada no aeroporto:',
    airports: ['Kittilä · Levi e Ylläs', 'Rovaniemi · Pyhä e Luosto', 'Ivalo · Saariselkä', 'Kuusamo · Ruka'],
    note: 'Você compara as locadoras lado a lado e vê o preço final antes de reservar.',
  },
  ja: {
    adLabel: '広告',
    eyebrow: 'コテージ滞在には車が必要',
    h2: 'コテージは村の中心にはほとんどありません',
    body: 'Lomarengasのコテージの多くは山の斜面や湖畔にあり、店・ゲレンデ・レストランへは車で移動します。空港で借りて、同じ場所に返却できます。',
    pick: '空港で受け取り：',
    airports: ['キッティラ · レヴィ、ユッラス', 'ロヴァニエミ · ピュハ、ルオスト', 'イヴァロ · サーリセルカ', 'クーサモ · ルカ'],
    note: 'レンタカー会社を並べて比較し、予約前に最終料金を確認できます。',
  },
  ko: {
    adLabel: '광고',
    eyebrow: '캐빈 휴가에는 차가 필요합니다',
    h2: '캐빈은 마을 중심에 있는 경우가 드뭅니다',
    body: 'Lomarengas 캐빈 상당수는 산비탈이나 호숫가에 있어 상점, 슬로프, 식당까지 차로 이동합니다. 공항에서 차를 받고 같은 곳에 반납하세요.',
    pick: '공항에서 차량 수령:',
    airports: ['키틸래 · 레비, 윌래스', '로바니에미 · 퓌해, 루오스토', '이발로 · 사리셀카', '쿠사모 · 루카'],
    note: '렌터카 업체를 나란히 비교하고, 예약하기 전에 최종 요금을 확인할 수 있습니다.',
  },
  'zh-CN': {
    adLabel: '廣告',
    eyebrow: '小木屋度假需要一輛車',
    h2: '小木屋很少在村中心',
    body: 'Lomarengas 的許多小木屋位於山坡或湖畔，去商店、雪道和餐廳都要開車。在機場取車，同一地點還車。',
    pick: '機場取車：',
    airports: ['基蒂萊 · 萊維、於拉斯', '羅瓦涅米 · 皮哈、盧奧斯托', '伊瓦洛 · 薩利色爾卡', '庫薩莫 · 魯卡'],
    note: '並排比較各家租車公司，預訂前就能看到最終價格。',
  },
}

const KUVA = '/images/ads/road-saariselka-ivalo-fells-1600.webp'

export default function CabinCarAd() {
  const lang = useLang()
  const c = COPY[lang] ?? COPY.en
  return (
    <aside className="st-automainos st-ads" aria-label={c.h2}>
      <BrandBand band={DISCOVERCARS_BAND} brand="DiscoverCars" eyebrow={c.eyebrow} headline={c.h2} adLabel={c.adLabel} />
      <div className="st-automainos-sisus">
        {/* Photo column (Vesa 24.10.2026: "etusivulla on myös economy booking ilman kuvaa"): own photo from the
            October trip, road between Saariselkä and Ivalo with the fells behind; no people, no plates. */}
        <div className="st-osakuva">
          <img src={KUVA} srcSet={`/images/ads/road-saariselka-ivalo-fells-900.webp 900w, ${KUVA} 1600w`} sizes="(min-width: 1024px) 560px, 100vw" alt="" loading="lazy" decoding="async" style={{ objectPosition: '40% 50%' }} />
          <KuvanTekija src={KUVA} />
        </div>
        <div>
          <div className="st-teksti"><p>{c.body}</p></div>
          <p className="st-valiotsikko">{c.pick.replace(/\s*[:：]\s*$/, '')}</p>
          {/* One measurable click per airport: the resort is the context the Worker link carries. */}
          <div className="st-valinnat st-lentoasemat">
            {AIRPORTS.map((iata, i) => {
              const sid = `home_cars_${iata.toLowerCase()}`
              const href = buildAffiliateUrl({ partner: 'discovercars', sid, destination: iata, lang })
              const [asema, kohteet] = erotinOsat(c.airports[i])
              return (
                <a key={iata} href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('discovercars', `stay_ad:${sid}`, href)}>
                  <span>{asema}{kohteet && <small>{kohteet}</small>}</span><Nuoli suunta="ulos" />
                </a>
              )
            })}
          </div>
          <p className="st-pieni mt-3">{c.note}</p>
          <AffiliateDisclosure variant="compact" className="mt-1" />
        </div>
      </div>
    </aside>
  )
}
