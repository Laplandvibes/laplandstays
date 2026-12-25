import { HOTEL_SEARCH_FOR } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, pick } from '../i18n/useLang'
import { Nuoli, Osio } from './osat/osat'
import { sido } from './osat/apu'

const COPY = {
  en: {
    eyebrow: 'Why Lapland, why now',
    h2: 'A stay you will remember',
    lead: 'Many people visit Lapland only once. A good place to stay makes it a trip you still talk about years later. This is how we help you choose.',
    cta: 'See available stays',
    reasons: [
      {
        title: 'Picked by our editors',
        body: 'We write about the cabins, villas and lodges that are worth the flight. We leave the ordinary ones out.',
      },
      {
        title: 'A place that suits your trip',
        body: 'A glass cabin for the northern lights, a slope-side apartment for skiers and a lakeside cabin for peace and quiet. We tell you who each one suits.',
      },
      {
        title: 'Book with a service you know',
        body: 'The search opens on our booking partner\'s site. You see the price and the cancellation terms there before you pay.',
      },
    ],
  },
  fi: {
    eyebrow: 'Miksi Lappi, miksi nyt',
    h2: 'Yöpyminen, joka jää mieleen',
    lead: 'Moni käy Lapissa vain kerran. Hyvä majoitus tekee matkasta sellaisen, jota muistelee vielä vuosien päästä. Näin autamme valinnassa.',
    cta: 'Katso vapaat majoitukset',
    reasons: [
      {
        title: 'Toimituksen poiminta',
        body: 'Kerromme mökeistä, villoista ja erämaakohteista, joiden takia kannattaa lentää Lappiin. Tavalliset paikat jätämme pois.',
      },
      {
        title: 'Paikka, joka sopii sinun matkaasi',
        body: 'Lasimökki revontulille, rinneasunto laskettelijalle ja rantamökki hiljaisuutta kaipaavalle. Kerromme, mikä sopii kenellekin.',
      },
      {
        title: 'Varaus tutussa palvelussa',
        body: 'Haku aukeaa suoraan varauskumppanimme sivulle. Näet siellä hinnan ja peruutusehdot, ennen kuin maksat.',
      },
    ],
  },
  ja: {
    eyebrow: 'なぜラップランド、なぜ今',
    h2: '記憶に残る滞在を',
    lead: 'ラップランドを訪れるのは一度だけという方も多くいます。よい宿に泊まれば、何年たっても話したくなる旅になります。宿選びをこのようにお手伝いします。',
    cta: '空室のある宿泊施設を見る',
    reasons: [
      {
        title: '編集部が選んだ宿',
        body: 'わざわざ飛行機で行く価値のあるコテージ、ヴィラ、ロッジについて書いています。ごく普通の宿は載せません。',
      },
      {
        title: 'ご自分の旅に合う宿',
        body: 'オーロラにはガラスのキャビン、スキーにはゲレンデ脇のアパートメント、静かに過ごすなら湖畔のコテージ。どの宿がどんな方に向くかをお伝えします。',
      },
      {
        title: '使い慣れたサービスで予約',
        body: '検索は予約パートナーのサイトで開きます。支払いの前に、料金とキャンセル条件をそこで確認できます。',
      },
    ],
  },
  es: {
    eyebrow: 'Por qué Laponia, por qué ahora',
    h2: 'Un alojamiento que merece recordarse',
    lead: 'Muchas personas viajan a Laponia una sola vez. Un buen alojamiento hace que se siga hablando de ese viaje años después. Así le ayudamos a elegir.',
    cta: 'Ver alojamientos disponibles',
    reasons: [
      { title: 'Elegidos por la redacción', body: 'Escribimos sobre las cabañas, villas y lodges por los que merece la pena volar hasta aquí. Los corrientes los dejamos fuera.' },
      { title: 'Un lugar que encaja con su viaje', body: 'Una cabaña de cristal para las auroras boreales, un apartamento a pie de pista para quien esquía y una cabaña junto a un lago para quien busca calma. Le decimos para quién es cada uno.' },
      { title: 'Reserve en un servicio que ya conoce', body: 'La búsqueda se abre en la web de nuestro socio de reservas. Allí ve el precio y las condiciones de cancelación antes de pagar.' },
    ],
  },
  'pt-BR': {
    eyebrow: 'Por que a Lapônia, por que agora',
    h2: 'Uma hospedagem que merece ser lembrada',
    lead: 'Muita gente vai à Lapônia só uma vez. Uma boa hospedagem faz dela uma viagem de que você ainda fala anos depois. É assim que ajudamos você a escolher.',
    cta: 'Ver hospedagens disponíveis',
    reasons: [
      { title: 'Escolhidas pela redação', body: 'Escrevemos sobre as cabanas, villas e lodges que valem o voo. As comuns ficam de fora.' },
      { title: 'Um lugar que combina com a sua viagem', body: 'Uma cabana de vidro para a aurora boreal, um apartamento junto à pista para quem esquia e uma cabana à beira do lago para quem quer sossego. Contamos para quem cada opção serve.' },
      { title: 'Reserve em um serviço que você conhece', body: 'A busca abre no site do nosso parceiro de reservas. Lá você vê o preço e as condições de cancelamento antes de pagar.' },
    ],
  },
  'zh-CN': {
    eyebrow: '為何拉普蘭、為何現在',
    h2: '留下回憶的住宿',
    lead: '許多人一生只去一次拉普蘭。住得好，這趟旅程多年後仍會讓您津津樂道。我們就是這樣幫您挑選的。',
    cta: '檢視可訂住宿',
    reasons: [
      { title: '編輯精選', body: '我們介紹值得專程飛一趟的木屋、別墅和旅館。平凡的住宿就不列入。' },
      { title: '適合您這趟旅程的地方', body: '看極光有玻璃小屋，滑雪有雪道旁的公寓，想要安靜則有湖畔小屋。我們會告訴您每一種適合誰。' },
      { title: '使用您熟悉的服務預訂', body: '搜尋會在我們的訂房合作夥伴網站開啟。付款前，您可以在那裡看到價格和取消條款。' },
    ],
  },
  de: {
    eyebrow: 'Warum Lappland, warum jetzt',
    h2: 'Ein Aufenthalt, an den Sie sich erinnern werden',
    lead: 'Viele Menschen reisen nur einmal nach Lappland. Eine gute Unterkunft macht daraus eine Reise, von der Sie noch Jahre später erzählen. So helfen wir Ihnen bei der Auswahl.',
    cta: 'Freie Unterkünfte ansehen',
    reasons: [
      {
        title: 'Von der Redaktion ausgewählt',
        body: 'Wir schreiben über die Hütten, Villen und Lodges, für die sich der Flug lohnt. Die gewöhnlichen lassen wir weg.',
      },
      {
        title: 'Eine Unterkunft, die zu Ihrer Reise passt',
        body: 'Eine Glashütte für die Polarlichter, ein Apartment an der Piste für Skifahrer und eine Hütte am See für alle, die Ruhe suchen. Wir sagen Ihnen, zu wem was passt.',
      },
      {
        title: 'Buchen bei einem Anbieter, den Sie kennen',
        body: 'Die Suche öffnet sich auf der Seite unseres Buchungspartners. Dort sehen Sie Preis und Stornobedingungen, bevor Sie bezahlen.',
      },
    ],
  },
  ko: {
    eyebrow: '왜 라플란드, 왜 지금인가',
    h2: '오랫동안 기억되는 숙박',
    lead: '라플란드를 한 번만 찾는 분이 많습니다. 숙소가 좋으면 몇 년이 지나도 이야기하게 되는 여행이 됩니다. 숙소 고르는 일을 이렇게 도와드립니다.',
    cta: '예약 가능한 숙소 보기',
    reasons: [
      { title: '편집팀이 고른 숙소', body: '비행기를 타고 갈 만한 캐빈과 빌라, 로지를 소개합니다. 평범한 곳은 싣지 않습니다.' },
      { title: '내 여행에 맞는 숙소', body: '오로라를 보려면 글래스 캐빈, 스키를 타려면 슬로프 옆 아파트, 조용히 쉬려면 호숫가 캐빈이 있습니다. 어떤 숙소가 누구에게 맞는지 알려 드립니다.' },
      { title: '익숙한 서비스에서 예약', body: '검색은 예약 파트너 사이트에서 열립니다. 결제하기 전에 그곳에서 요금과 취소 조건을 확인할 수 있습니다.' },
    ],
  },
  fr: {
    eyebrow: 'Pourquoi la Laponie, pourquoi maintenant',
    h2: 'Un séjour dont on se souvient',
    lead: "Beaucoup de gens ne vont en Laponie qu'une seule fois. Un bon hébergement fait de ce séjour un voyage dont on parle encore des années plus tard. Voici comment nous vous aidons à choisir.",
    cta: 'Voir les séjours disponibles',
    reasons: [
      { title: 'Choisi par la rédaction', body: "Nous parlons des chalets, villas et lodges qui valent le voyage. Nous laissons de côté ceux qui n'ont rien de particulier." },
      { title: 'Un endroit qui convient à votre voyage', body: "Un chalet de verre pour les aurores boréales, un appartement au pied des pistes pour les skieurs et un chalet au bord d'un lac pour le calme. Nous vous disons à qui chacun convient.", },
      { title: "Réservez auprès d'un service que vous connaissez", body: "La recherche s'ouvre sur le site de notre partenaire de réservation. Vous y voyez le prix et les conditions d'annulation avant de payer.", },
    ],
  },
  it: {
    eyebrow: 'Perché la Lapponia, perché ora',
    h2: 'Un soggiorno da ricordare',
    lead: "Molti vanno in Lapponia una volta sola. Un buon alloggio ne fa un viaggio di cui si parla ancora anni dopo. Ecco come La aiutiamo a scegliere.",
    cta: 'Vedi i soggiorni disponibili',
    reasons: [
      { title: 'Scelti dalla redazione', body: 'Raccontiamo gli chalet, le ville e i lodge che valgono il volo. Quelli ordinari li lasciamo fuori.' },
      { title: 'Un posto adatto al Suo viaggio', body: "Uno chalet di vetro per l'aurora boreale, un appartamento accanto alla pista per chi scia e uno chalet sul lago per chi cerca tranquillità. Le diciamo a chi è adatto ciascuno.", },
      { title: 'Prenoti con un servizio che conosce', body: 'La ricerca si apre sul sito del nostro partner di prenotazione. Lì vede il prezzo e le condizioni di cancellazione prima di pagare.' },
    ],
  },
  nl: {
    eyebrow: 'Waarom Lapland, waarom nu',
    h2: 'Een verblijf om niet te vergeten',
    lead: 'Veel mensen gaan maar één keer naar Lapland. Een goede plek om te slapen maakt er een reis van waar u jaren later nog over praat. Zo helpen we u kiezen.',
    cta: 'Beschikbare verblijven bekijken',
    reasons: [
      { title: 'Gekozen door de redactie', body: "We schrijven over de huisjes, villa's en lodges die de vlucht waard zijn. De gewone laten we weg." },
      { title: 'Een plek die bij uw reis past', body: 'Een glazen huisje voor het noorderlicht, een appartement aan de piste voor wie skiet en een huisje aan het meer voor wie rust zoekt. We vertellen bij wie elke plek past.' },
      { title: 'Boek bij een dienst die u kent', body: 'De zoekopdracht opent op de site van onze boekingspartner. Daar ziet u de prijs en de annuleringsvoorwaarden voordat u betaalt.' },
    ],
  },
  sv: {
    eyebrow: 'Varför Lappland, varför nu',
    h2: 'Ett boende som blir ett minne i sig',
    lead: 'Många åker till Lappland bara en gång. Ett bra boende gör det till en resa som du pratar om flera år senare. Så här hjälper vi dig att välja.',
    cta: 'Se lediga boenden',
    reasons: [
      { title: 'Redaktionens urval', body: 'Vi skriver om stugorna, villorna och vildmarkshotellen som är värda flygresan. De vanliga ställena lämnar vi utanför.' },
      { title: 'Ett ställe som passar din resa', body: 'En glasstuga för norrskenet, en lägenhet vid backen för den som åker skidor och en stuga vid sjön för den som vill ha lugn och ro. Vi berättar vem varje ställe passar för.' },
      { title: 'Boka hos en tjänst du känner till', body: 'Sökningen öppnas hos vår bokningspartner. Där ser du priset och avbokningsvillkoren innan du betalar.' },
    ],
  },
}

export default function WhyBookWithUs() {
  const lang = useLang()
  const c = pick(lang, COPY.en, COPY.fi, COPY.de, COPY.ja, COPY.es, COPY['pt-BR'], COPY['zh-CN'], COPY.ko, COPY.fr, COPY.it, COPY.nl, COPY.sv)
  const href = HOTEL_SEARCH_FOR(lang).lapland

  // Kolme perustelua yhdessä paneelissa: pelkkää vakuuttelua, joten se ei saa viedä puhelimella kolmea ruutua (Vesa 9.8.2026).
  return (
    <Osio yla="lumi" ala="jaa" luokka="st-vain-iso">
      <div className="st-paneeli">
        <div className="st-paneeli-otsake">
          <h2>{sido(c.h2)}</h2>
          <p className="st-teksti st-vain-iso">{c.lead}</p>
        </div>
        <ul className="st-pallot st-palstat">
          {c.reasons.map((r) => <li key={r.title}><strong>{r.title}</strong><br /><span className="st-vain-iso">{r.body}</span></li>)}
        </ul>
        <div className="st-napit mt-6">
          <a href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', 'why_book_cta', href)} className="ev-nappi ev-nappi--teko">{c.cta}<Nuoli suunta="ulos" /></a>
        </div>
      </div>
    </Osio>
  )
}
