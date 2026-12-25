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
    lead: 'ラップランドを訪れるのは一度だけ、という人は多くいます。よい宿に泊まれば、何年たっても話したくなる旅になります。宿選びを次のようにお手伝いします。',
    cta: '空室のある宿泊施設を見る',
    reasons: [
      {
        title: '編集部が選ぶ宿',
        body: '飛行機で訪れる価値のあるコテージ、ヴィラ、ロッジをご紹介します。ありふれた施設は取り上げていません。',
      },
      {
        title: '旅に合った宿',
        body: 'オーロラを見るならガラスのキャビン、スキーをするならゲレンデ直結アパートメント、静けさを求めるなら湖畔のコテージ。どれがどんな方に向いているかをお伝えします。',
      },
      {
        title: 'おなじみの予約サービス',
        body: '検索は予約パートナーのサイトで開きます。お支払いの前に、料金とキャンセル条件をそこで確認できます。',
      },
    ],
  },
  es: {
    eyebrow: 'Por qué Laponia, por qué ahora',
    h2: 'Un alojamiento que merece recordarse',
    lead: 'Mucha gente va a Laponia una sola vez. Un buen alojamiento convierte ese viaje en uno del que se sigue hablando años después. Así le ayudamos a elegir.',
    cta: 'Ver alojamientos disponibles',
    reasons: [
      { title: 'Elegidos por la redacción', body: 'Escribimos sobre las cabañas, villas y lodges que merecen el viaje. Los alojamientos corrientes los dejamos fuera.' },
      { title: 'Un lugar que encaja con su viaje', body: 'Una cabaña de cristal para las auroras, un apartamento a pie de pista para esquiar y una cabaña junto al lago para quien busca calma. Le decimos qué conviene a cada uno.' },
      { title: 'Reserve en una web que ya conoce', body: 'La búsqueda se abre en la web de nuestro socio de reservas. Allí ve el precio y las condiciones de cancelación antes de pagar.' },
    ],
  },
  'pt-BR': {
    eyebrow: 'Por que a Lapônia, por que agora',
    h2: 'Uma hospedagem que merece ser lembrada',
    lead: 'Muita gente vai à Lapônia uma única vez. Com uma boa hospedagem, você ainda vai falar da viagem anos depois. É assim que ajudamos você a escolher.',
    cta: 'Ver hospedagens disponíveis',
    reasons: [
      { title: 'Seleção da redação', body: 'Escrevemos sobre as cabanas, villas e lodges que valem a viagem. As hospedagens comuns ficam de fora.' },
      { title: 'Combina com a sua viagem', body: 'Cabana de vidro para ver a aurora, apartamento junto às pistas para quem esquia e cabana à beira do lago para quem quer sossego. Contamos para quem cada opção serve.' },
      { title: 'Reserve num serviço que você conhece', body: 'A busca abre no site do nosso parceiro de reservas. Lá você vê o preço e as condições de cancelamento antes de pagar.' },
    ],
  },
  'zh-CN': {
    eyebrow: '為何拉普蘭、為何現在',
    h2: '留下回憶的住宿',
    lead: '許多人只會去拉普蘭一次。住對地方，這趟旅行多年後您還會津津樂道。我們是這樣幫您挑選的。',
    cta: '檢視可訂住宿',
    reasons: [
      { title: '編輯精選', body: '我們介紹值得專程飛一趟的小屋、別墅和旅館，普通的住宿不列入。' },
      { title: '適合您的住宿', body: '看極光選玻璃小屋，滑雪選雪道旁公寓，想要安靜就選湖畔小屋。我們會告訴您哪一種適合誰。' },
      { title: '在熟悉的平臺預訂', body: '搜尋結果會在我們訂房合作夥伴的網站上開啟。付款前，您可以在那裡看到價格和取消條款。' },
    ],
  },
  de: {
    eyebrow: 'Warum Lappland, warum jetzt',
    h2: 'Ein Aufenthalt, an den Sie sich erinnern werden',
    lead: 'Viele kommen nur einmal nach Lappland. Mit einer guten Unterkunft wird daraus eine Reise, von der Sie noch Jahre später erzählen. So helfen wir Ihnen bei der Auswahl.',
    cta: 'Freie Unterkünfte ansehen',
    reasons: [
      {
        title: 'Auswahl der Redaktion',
        body: 'Wir schreiben über Hütten, Villen und Lodges, für die sich der Flug lohnt. Gewöhnliche Unterkünfte lassen wir weg.',
      },
      {
        title: 'Passend zu Ihrer Reise',
        body: 'Eine Hütte mit Glasdach für Polarlichter, ein Pisten-Apartment für Skifahrer und eine Seehütte für alle, die Ruhe suchen. Wir sagen Ihnen, was zu wem passt.',
      },
      {
        title: 'Buchung bei einem bekannten Anbieter',
        body: 'Die Suche öffnet sich auf der Seite unseres Buchungspartners. Dort sehen Sie den Preis und die Stornobedingungen, bevor Sie bezahlen.',
      },
    ],
  },
  ko: {
    eyebrow: '왜 라플란드, 왜 지금인가',
    h2: '오랫동안 기억되는 숙박',
    lead: '라플란드는 한 번만 다녀가는 분이 많습니다. 좋은 숙소에 묵으면 몇 년이 지나도 이야기하게 되는 여행이 됩니다. 저희는 이렇게 선택을 도와드립니다.',
    cta: '예약 가능한 숙소 보기',
    reasons: [
      { title: '에디터가 고른 숙소', body: '비행기를 타고 찾아갈 만한 캐빈과 빌라, 로지를 소개합니다. 평범한 곳은 싣지 않습니다.' },
      { title: '내 여행에 맞는 숙소', body: '오로라를 보려면 글래스 캐빈, 스키를 탄다면 슬로프 옆 아파트, 조용히 쉬려면 호숫가 캐빈이 좋습니다. 어떤 분께 맞는 숙소인지 알려 드립니다.' },
      { title: '잘 아는 서비스에서 예약', body: '검색 결과는 예약 파트너 사이트에서 열립니다. 결제하기 전에 그곳에서 요금과 취소 조건을 확인하실 수 있습니다.' },
    ],
  },
  fr: {
    eyebrow: 'Pourquoi la Laponie, pourquoi maintenant',
    h2: 'Un séjour dont on se souvient',
    lead: "Beaucoup de gens ne viennent en Laponie qu'une seule fois. Un bon hébergement en fait un voyage dont on parle encore des années plus tard. Voici comment nous vous aidons à choisir.",
    cta: 'Voir les séjours disponibles',
    reasons: [
      { title: 'Choisi par la rédaction', body: "Nous parlons des chalets, villas et lodges qui valent le voyage. Nous laissons de côté les adresses ordinaires." },
      { title: 'Un hébergement adapté à votre voyage', body: "Un chalet en verre pour les aurores, un appartement au pied des pistes pour les skieurs et un chalet au bord du lac pour le calme. Nous vous disons à qui chacun convient.", },
      { title: "Réservez sur un site que vous connaissez", body: "La recherche s'ouvre sur le site de notre partenaire de réservation. Vous y voyez le prix et les conditions d'annulation avant de payer.", },
    ],
  },
  it: {
    eyebrow: 'Perché la Lapponia, perché ora',
    h2: 'Un soggiorno da ricordare',
    lead: "Molti vengono in Lapponia una volta sola. Con un buon alloggio diventa un viaggio di cui parlerà ancora dopo anni. Ecco come La aiutiamo a scegliere.",
    cta: 'Vedi i soggiorni disponibili',
    reasons: [
      { title: 'Scelti dalla redazione', body: 'Scriviamo di chalet, ville e lodge che valgono il volo. Le strutture ordinarie le lasciamo fuori.' },
      { title: 'Un posto per il Suo viaggio', body: "Uno chalet di vetro per l'aurora, un appartamento sulle piste per chi scia e uno chalet sul lago per chi cerca tranquillità. Le diciamo a chi è adatto ciascuno.", },
      { title: 'Prenoti con un servizio che conosce', body: 'La ricerca si apre sul sito del nostro partner di prenotazione. Lì vede il prezzo e le condizioni di cancellazione prima di pagare.' },
    ],
  },
  nl: {
    eyebrow: 'Waarom Lapland, waarom nu',
    h2: 'Een verblijf om niet te vergeten',
    lead: 'Veel mensen gaan maar één keer naar Lapland. Met een goed verblijf wordt het een reis waar u jaren later nog over praat. Zo helpen wij u kiezen.',
    cta: 'Beschikbare verblijven bekijken',
    reasons: [
      { title: 'Gekozen door onze redactie', body: "We schrijven over de huisjes, villa's en lodges die de reis waard zijn. Gewone adressen laten we weg." },
      { title: 'Een verblijf dat bij uw reis past', body: 'Een glazen huisje voor het noorderlicht, een appartement aan de piste voor skiërs en een huisje aan het meer voor rust en stilte. We vertellen wat bij wie past.' },
      { title: 'Boek bij een dienst die u kent', body: 'De zoekopdracht opent op de site van onze boekingspartner. Daar ziet u de prijs en de annuleringsvoorwaarden voordat u betaalt.' },
    ],
  },
  sv: {
    eyebrow: 'Varför Lappland, varför nu',
    h2: 'Ett boende som blir ett minne i sig',
    lead: 'Många besöker Lappland bara en gång. Med ett bra boende blir det en resa som du fortfarande pratar om flera år senare. Så här hjälper vi dig att välja.',
    cta: 'Se lediga boenden',
    reasons: [
      { title: 'Utvalt av vår redaktion', body: 'Vi skriver om de stugor, villor och lodger som är värda flygresan. Vanliga boenden tar vi inte med.' },
      { title: 'Boende som passar din resa', body: 'En glasstuga för norrskenet, en lägenhet vid pisten för skidåkare och en sjöstuga för lugn och ro. Vi berättar vad som passar vem.' },
      { title: 'Boka via en tjänst du känner till', body: 'Sökningen öppnas på vår bokningspartners webbplats. Där ser du priset och avbokningsvillkoren innan du betalar.' },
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
