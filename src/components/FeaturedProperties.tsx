import { HOTEL_SEARCH_FOR } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, pick } from '../i18n/useLang'
import { Nuoli, Osio } from './osat/osat'
import { sido } from './osat/apu'

const COPY = {
  en: {
    eyebrow: 'Why Lapland, why now',
    h2: 'A stay you will remember',
    lead: 'Most travellers only get one shot at the Arctic. The right cabin turns it into the trip you talk about for a decade. Here is how we help you pick it.',
    cta: 'See available stays',
    reasons: [
      {
        title: 'Editorially curated',
        body: 'We leave out the forgettable properties. What is left are the cabins, villas and lodges worth the flight.',
      },
      {
        title: 'The right kind of room',
        body: 'Glass cabin for the aurora, ski-in chalet for Levi, lakeside cottage for silence, matched to what the trip actually calls for.',
      },
      {
        title: 'Booked on trusted platforms',
        body: 'Every search opens directly with a trusted booking partner. Clear prices, free cancellation on many bookings, and the protections you already know.',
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
        body: 'Unohdettavat paikat on jätetty pois. Jäljellä ovat mökit, villat ja erämaakohteet, joiden takia kannattaa lentää Lappiin.',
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
    lead: 'ほとんどの旅行者にとって、北極圏を訪れる機会は一度きりです。ぴったりのコテージを選べば、10年後も語り続けたい旅になります。私たちがそのお手伝いをいたします。',
    cta: '空室のある宿泊施設を見る',
    reasons: [
      {
        title: '編集者が厳選',
        body: '印象に残らない施設は除外し、わざわざ飛行機で訪れる価値のあるコテージ、ヴィラ、ロッジだけをご紹介します。',
      },
      {
        title: '旅に合った客室',
        body: 'オーロラを見るならガラスのキャビン、レヴィならスキーイン・シャレー、静けさを求めるなら湖畔のコテージ。旅の目的に合わせてご提案します。',
      },
      {
        title: '信頼の予約プラットフォーム',
        body: 'すべての検索は信頼できる予約パートナーのサイトで直接開きます。わかりやすい料金、期限までの無料キャンセル、使い慣れた予約サイトの安心があります。',
      },
    ],
  },
  es: {
    eyebrow: 'Por qué Laponia, por qué ahora',
    h2: 'Un alojamiento que merece recordarse',
    lead: 'La mayoría de los viajeros solo va una vez al Ártico. La cabaña adecuada convierte ese viaje en uno del que hablará durante una década. Así le ayudamos a elegirla.',
    cta: 'Ver alojamientos disponibles',
    reasons: [
      { title: 'Selección editorial', body: 'Los alojamientos olvidables quedan fuera. Solo permanecen las cabañas, villas y lodges que merecen el viaje.' },
      { title: 'El tipo correcto de habitación', body: 'Cabaña de cristal para la aurora, chalet a pie de pista para Levi, cabaña junto al lago para el silencio, según lo que el viaje realmente pida.' },
      { title: 'Reservas en plataformas de confianza', body: 'Cada búsqueda se abre directamente en la web de un socio de reservas de confianza. Precios transparentes, cancelación gratuita hasta una fecha determinada y las protecciones que ya conoce.' },
    ],
  },
  'pt-BR': {
    eyebrow: 'Por que a Lapônia, por que agora',
    h2: 'Uma hospedagem que merece ser lembrada',
    lead: 'A maioria dos viajantes vai ao Ártico uma única vez. A cabana certa transforma essa viagem em uma da qual você falará por uma década. Veja como ajudamos você a escolher.',
    cta: 'Ver hospedagens disponíveis',
    reasons: [
      { title: 'Curadoria editorial', body: 'As hospedagens esquecíveis ficam de fora. Sobram as cabanas, villas e lodges que valem a viagem.' },
      { title: 'O tipo certo de quarto', body: 'Cabana de vidro para a aurora, chalé ao pé da pista para Levi, cabana à beira do lago para o silêncio, conforme o que a viagem realmente pede.' },
      { title: 'Reservado em plataformas confiáveis', body: 'Cada busca abre direto no site de um parceiro de reservas confiável. Preço transparente, cancelamento grátis até uma certa data e as proteções que você já conhece.' },
    ],
  },
  'zh-CN': {
    eyebrow: '為何拉普蘭、為何現在',
    h2: '留下回憶的住宿',
    lead: '大多數旅行者只有一次北極之旅的機會。合適的小屋會讓它成為您往後十年都津津樂道的旅程。以下是我們如何幫您挑選。',
    cta: '檢視可訂住宿',
    reasons: [
      { title: '編輯精選', body: '讓人過目即忘的住宿不列入，留下的是值得專程飛一趟的小屋、別墅和旅館。' },
      { title: '合適的房型', body: '看極光選玻璃小屋，去萊維選雪道旁木屋，想要寧靜就選湖畔小屋，依旅程的實際需求挑選。' },
      { title: '在可信平臺預訂', body: '每次搜尋都直接開啟可信的預訂合作夥伴。價格透明、期限前可免費取消，並享有您已熟知的保障。' },
    ],
  },
  de: {
    eyebrow: 'Warum Lappland, warum jetzt',
    h2: 'Ein Aufenthalt, an den Sie sich erinnern werden',
    lead: 'Die meisten Reisenden kommen nur einmal im Leben in die Arktis. Die richtige Hütte macht daraus die Reise, von der Sie ein Jahrzehnt lang erzählen. So helfen wir Ihnen, sie zu wählen.',
    cta: 'Freie Unterkünfte ansehen',
    reasons: [
      {
        title: 'Redaktionell kuratiert',
        body: 'Austauschbare Häuser lassen wir weg. Übrig bleiben die Hütten, Villen und Lodges, die den Flug wert sind.',
      },
      {
        title: 'Die richtige Art von Zimmer',
        body: 'Glashütte fürs Polarlicht, Pisten-Chalet für Levi, Hütte am See für Stille, abgestimmt auf das, was die Reise tatsächlich verlangt.',
      },
      {
        title: 'Buchung auf vertrauenswürdigen Plattformen',
        body: 'Jede Suche öffnet sich direkt bei einem vertrauenswürdigen Buchungspartner. Transparente Preise, kostenlose Stornierung bis zu einem bestimmten Datum und der Schutz, den Sie bereits kennen.',
      },
    ],
  },
  ko: {
    eyebrow: '왜 라플란드, 왜 지금인가',
    h2: '오랫동안 기억되는 숙박',
    lead: '대부분의 여행자에게 북극권 여행은 단 한 번의 기회입니다. 알맞은 캐빈을 만나면 10년 뒤에도 이야기하게 될 여행이 됩니다. 그 선택을 저희가 돕습니다.',
    cta: '예약 가능한 숙소 보기',
    reasons: [
      { title: '에디터 직접 큐레이션', body: '기억에 남지 않는 숙소는 걸러내고, 비행기 값을 치를 가치가 있는 캐빈과 빌라, 로지만 남깁니다.' },
      { title: '여행에 꼭 맞는 객실', body: '오로라를 위한 글래스 캐빈, 레비의 스키 인 샬레, 호숫가의 고요한 코티지. 이번 여행이 진짜로 필요로 하는 형태를 골라드립니다.' },
      { title: '신뢰할 수 있는 플랫폼 예약', body: '모든 검색은 신뢰할 수 있는 예약 파트너에서 바로 열립니다. 투명한 가격, 무료 취소 가능 기간, 익숙한 보호 정책 그대로입니다.' },
    ],
  },
  fr: {
    eyebrow: 'Pourquoi la Laponie, pourquoi maintenant',
    h2: 'Un séjour dont on se souvient',
    lead: "La plupart des voyageurs n'auront qu'une seule chance dans l'Arctique. Le bon chalet en fait le voyage dont on parle pendant dix ans. Voici comment nous vous aidons à le choisir.",
    cta: 'Voir les séjours disponibles',
    reasons: [
      { title: 'Sélection éditoriale', body: 'Les adresses oubliables sont écartées. Il reste les chalets, villas et lodges qui valent vraiment le voyage.' },
      { title: 'La bonne chambre pour le voyage', body: "Chalet en verre pour les aurores, chalet skis aux pieds pour Levi, chalet au bord du lac pour le silence, choisi selon ce que votre séjour demande vraiment.", },
      { title: 'Réservé sur des plateformes de confiance', body: "Chaque recherche s'ouvre directement chez un partenaire de réservation reconnu. Prix transparents, annulation gratuite jusqu'à une certaine date et les protections que vous connaissez déjà.", },
    ],
  },
  it: {
    eyebrow: 'Perché la Lapponia, perché ora',
    h2: 'Un soggiorno da ricordare',
    lead: "La maggior parte dei viaggiatori ha una sola occasione in Artico. Lo chalet giusto trasforma quel viaggio in un racconto che durerà dieci anni. Le mostriamo come sceglierlo.",
    cta: 'Vedi i soggiorni disponibili',
    reasons: [
      { title: 'Selezione editoriale', body: 'Le strutture dimenticabili vengono escluse. Restano chalet, ville e lodge che valgono il volo.' },
      { title: 'Il tipo giusto di camera', body: "Chalet di vetro per l'aurora, chalet sulle piste a Levi, chalet in riva al lago per il silenzio, scelto in base a ciò che il viaggio richiede davvero.", },
      { title: 'Prenotato su piattaforme affidabili', body: 'Ogni ricerca si apre direttamente presso un partner di prenotazione affidabile. Prezzi trasparenti, cancellazione gratuita entro una certa data e le tutele che già conosce.' },
    ],
  },
  nl: {
    eyebrow: 'Waarom Lapland, waarom nu',
    h2: 'Een verblijf om niet te vergeten',
    lead: 'De meeste reizigers krijgen maar één kans op het Noordpoolgebied. Het juiste huisje maakt er de reis van waar u tien jaar over praat. Zo helpen wij u kiezen.',
    cta: 'Beschikbare verblijven bekijken',
    reasons: [
      { title: 'Redactioneel samengesteld', body: 'De vergeetbare adressen vallen af. Wat overblijft, zijn de huisjes, villa\'s en lodges die de reis waard zijn.' },
      { title: 'De juiste kamer voor de reis', body: 'Een glazen huisje voor het noorderlicht, een ski-in chalet voor Levi, een huisje aan het meer voor de stilte, afgestemd op wat de reis werkelijk vraagt.' },
      { title: 'Geboekt op vertrouwde platforms', body: 'Elke zoekopdracht opent direct bij een vertrouwde boekingspartner. Transparante prijzen, gratis annuleren tot een bepaalde datum en de bescherming die u al kent.' },
    ],
  },
  sv: {
    eyebrow: 'Varför Lappland, varför nu',
    h2: 'Ett boende som blir ett minne i sig',
    lead: 'De flesta resenärer får bara en chans att uppleva Arktis. Med rätt stuga blir det resan du berättar om i tio år. Så här hjälper vi dig att välja den.',
    cta: 'Se lediga boenden',
    reasons: [
      { title: 'Redaktionellt utvalt', body: 'Boenden som man glömmer direkt sållas bort. Kvar blir stugorna, villorna och lodgerna som är värda flygresan.' },
      { title: 'Rätt sorts rum för resan', body: 'Glasstuga för norrskenet, ski-in-stuga för Levi, sjöstuga för tystnaden, vald efter vad resan faktiskt kräver.' },
      { title: 'Bokat hos pålitliga plattformar', body: 'Varje sökning öppnas direkt hos en pålitlig bokningspartner. Transparenta priser, gratis avbokning fram till ett visst datum och skyddet du redan känner till.' },
    ],
  },
}

export default function WhyBookWithUs() {
  const lang = useLang()
  const c = pick(lang, COPY.en, COPY.fi, COPY.de, COPY.ja, COPY.es, COPY['pt-BR'], COPY['zh-CN'], COPY.ko, COPY.fr, COPY.it, COPY.nl, COPY.sv)
  const href = HOTEL_SEARCH_FOR(lang).lapland

  // Kolme perustelua yhdessä paneelissa: pelkkää vakuuttelua, joten se ei saa viedä puhelimella kolmea ruutua (Vesa 9.8.2026).
  return (
    <Osio yla="lumi" ala="jaa">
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
