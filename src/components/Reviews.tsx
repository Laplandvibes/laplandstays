import { useLang, pick } from '../i18n/useLang'
import { korttikuva } from '../data/kuvat'
import { KuvanTekija } from './KuvienTekijat'
import { Osio } from './osat/osat'
import { sido } from './osat/apu'

const COPY = {
  en: {
    eyebrow: 'What you come for',
    h2: 'The three things travellers remember',
    lead: 'You may have huskies, skiing and reindeer on the plan, but these are the three things people talk about first when they get home.',
    items: [
      {
        tag: 'The quiet',
        headline: 'No hum. No traffic. No neighbour.',
        body: 'You step onto the terrace after dark, and the snow creaks under your feet. The sky is full of stars, because the street lights are far away. It is so quiet that your ears ring. The first night it almost startles you. By the third you do not want to give it up.',
      },
      {
        tag: 'The warmth',
        headline: 'A sauna, every single night.',
        body: 'You come in from the cold, and the stove is already hot. The chill of the day melts off your shoulders. In cabins a private sauna is normal, so you do not usually pay extra for it. By the second evening you plan the whole day around it.',
      },
      {
        tag: 'The sky',
        headline: 'Aurora alarms and glass ceilings.',
        body: 'An alert wakes you in the middle of the night. You pull the duvet up to your chin and watch the green light move above the glass roof. You can see the northern lights from late August to early April when the sky is clear. Under a glass roof you can watch them from bed.',
      },
    ],
  },
  fi: {
    eyebrow: 'Mitä tulet hakemaan',
    h2: 'Kolme asiaa, jotka matkailijat muistavat',
    lead: 'Ohjelmassa voi olla huskyja, hiihtoa ja poroja, mutta näistä kolmesta kerrotaan kotona ensimmäisenä.',
    items: [
      {
        tag: 'Hiljaisuus',
        headline: 'Ei\u00a0huminaa. Ei\u00a0liikennettä. Ei\u00a0naapuria.',
        body: 'Astut pimeällä terassille, ja lumi narskuu askelten alla. Taivas on täynnä tähtiä, koska katuvalot ovat kaukana. On niin hiljaista, että korvissa soi. Ensimmäisenä iltana sitä melkein säikähtää. Kolmantena et halua siitä enää luopua.',
      },
      {
        tag: 'Lämpö',
        headline: 'Sauna joka ikinen ilta.',
        body: 'Tulet pakkasesta sisään, ja kiuas on jo kuuma. Päivän kylmyys sulaa hartioista. Mökeissä oma sauna on tavallinen asia, joten siitä ei yleensä makseta erikseen. Toisena iltana huomaat suunnittelevasi koko päivän sen ympärille.',
      },
      {
        tag: 'Taivas',
        headline: 'Revontulihälytyksiä ja lasikattoja.',
        body: 'Hälytys herättää keskellä yötä. Vedät peiton leukaan asti ja katsot, kun vihreä valo liikkuu lasikaton yllä. Revontulia voi nähdä elokuun lopusta huhtikuun alkuun, kun taivas on selkeä. Lasikaton alla niitä voi katsoa sängystä.',
      },
    ],
  },
  ja: {
    eyebrow: '訪れる理由',
    h2: '旅行者が覚えている3つのこと',
    lead: 'ハスキーやスキー、トナカイの予定もあるかもしれませんが、家に帰って真っ先に話すのはこの三つです。',
    items: [
      {
        tag: '静けさ',
        headline: '機械音なし。交通音なし。隣人なし。',
        body: '日が暮れてからテラスに出ると、足元で雪がきしみます。街灯が遠いので、空は星でいっぱいです。耳鳴りがするほど静かです。最初の夜は少し驚くほどですが、三日目の夜には手放したくなくなります。',
      },
      {
        tag: '温もり',
        headline: '毎晩、サウナ。',
        body: '寒い外から戻ると、サウナストーブはもう熱くなっています。一日の冷えが肩から溶けていきます。コテージでは専用サウナがあるのが普通なので、追加料金はたいていかかりません。二日目の夜には、一日の予定をサウナに合わせて立てているはずです。',
      },
      {
        tag: '空',
        headline: 'オーロラ通知とガラス天井。',
        body: '真夜中にアラートで目が覚めます。羽毛布団を顎まで引き上げて、ガラス屋根の上を動く緑の光を眺めます。オーロラは8月下旬から4月初めまで、空が晴れていれば見られます。ガラス屋根の下なら、ベッドから見られます。',
      },
    ],
  },
  es: {
    eyebrow: 'A lo que viene',
    h2: 'Las tres cosas que los viajeros recuerdan',
    lead: 'Puede que tenga previstos huskies, esquí y renos, pero estas son las tres cosas que la gente cuenta primero al volver a casa.',
    items: [
      { tag: 'El silencio', headline: 'Sin zumbido. Sin tráfico. Sin vecinos.', body: 'Sale a la terraza cuando ya es de noche y la nieve cruje bajo sus pies. El cielo está lleno de estrellas, porque las farolas quedan lejos. Hay tanto silencio que le zumban los oídos. La primera noche casi asusta. A la tercera ya no quiere renunciar a él.' },
      { tag: 'El calor', headline: 'Una sauna, cada noche.', body: 'Llega del frío y la estufa de la sauna ya está caliente. El frío del día se le va de los hombros. En las cabañas lo normal es tener sauna propia, así que casi nunca se paga aparte. A la segunda noche ya organiza todo el día en torno a ella.' },
      { tag: 'El cielo', headline: 'Avisos de aurora boreal y techos de cristal.', body: 'Una alerta le despierta en plena noche. Se sube el edredón hasta la barbilla y mira cómo la luz verde se mueve sobre el techo de cristal. Las auroras boreales se ven de finales de agosto a principios de abril, cuando el cielo está despejado. Bajo un techo de cristal puede verlas desde la cama.' },
    ],
  },
  'pt-BR': {
    eyebrow: 'O motivo da viagem',
    h2: 'As três coisas que os viajantes lembram',
    lead: 'Talvez você tenha huskies, esqui e renas no roteiro, mas estas são as três coisas que as pessoas contam primeiro quando voltam para casa.',
    items: [
      { tag: 'O silêncio', headline: 'Sem zunido. Sem trânsito. Sem vizinho.', body: 'Você sai para o terraço já no escuro e a neve range sob os pés. O céu está cheio de estrelas, porque os postes de luz ficam longe. É tão silencioso que os ouvidos zumbem. Na primeira noite quase assusta. Na terceira, você já não quer abrir mão disso.' },
      { tag: 'O calor', headline: 'Uma sauna, toda noite.', body: 'Você chega do frio e o forno da sauna já está quente. O frio do dia vai saindo dos ombros. Nas cabanas é normal ter sauna própria, então em geral você não paga a mais por ela. Na segunda noite você já planeja o dia inteiro em função dela.' },
      { tag: 'O céu', headline: 'Alertas de aurora boreal e tetos de vidro.', body: 'Um alerta acorda você no meio da noite. Você puxa o edredom até o queixo e vê a luz verde se mover acima do teto de vidro. A aurora boreal pode ser vista do fim de agosto ao início de abril, com céu limpo. Sob um teto de vidro, você assiste da cama.' },
    ],
  },
  'zh-CN': {
    eyebrow: '您為何而來',
    h2: '旅行者記住的3件事',
    lead: '您的行程裡也許有哈士奇、滑雪和馴鹿，但大家回家後最先說起的是這三件事。',
    items: [
      { tag: '寂靜', headline: '沒有嗡鳴。沒有車流。沒有鄰居。', body: '天黑後走上露臺，腳下的雪咯吱作響。路燈離得很遠，所以滿天都是星星。四周安靜到耳朵嗡嗡作響。第一晚幾乎會被嚇到，到了第三晚就捨不得這份寂靜了。' },
      { tag: '溫暖', headline: '每個晚上，都有桑拿。', body: '您從寒冷的戶外進屋，桑拿爐已經燒熱。一天的寒意從肩頭融化。小屋有私人桑拿是很平常的事，所以通常不必另外付費。到了第二個晚上，您會繞著桑拿安排一整天的行程。' },
      { tag: '天空', headline: '極光提醒與玻璃天花板。', body: '半夜裡，極光提醒把您叫醒。您把被子拉到下巴，看著綠光在玻璃屋頂上方移動。8月下旬至4月初，天空晴朗時看得到極光。在玻璃屋頂下，躺在床上就能看。' },
    ],
  },
  de: {
    eyebrow: 'Weshalb Sie kommen',
    h2: 'Die drei Dinge, an die sich Reisende erinnern',
    lead: 'Vielleicht stehen Huskys, Skifahren und Rentiere auf dem Programm, aber das hier sind die drei Dinge, von denen die meisten zu Hause zuerst erzählen.',
    items: [
      {
        tag: 'Die Stille',
        headline: 'Kein Summen. Kein Verkehr. Kein Nachbar.',
        body: 'Sie treten im Dunkeln auf die Terrasse, und der Schnee knirscht unter Ihren Füßen. Der Himmel ist voller Sterne, weil die Straßenlaternen weit weg sind. Es ist so still, dass Ihnen die Ohren klingen. Am ersten Abend erschrecken Sie fast. Am dritten möchten Sie die Stille nicht mehr hergeben.',
      },
      {
        tag: 'Die Wärme',
        headline: 'Eine Sauna, jeden einzelnen Abend.',
        body: 'Sie kommen aus der Kälte herein, und der Saunaofen ist schon heiß. Die Kälte des Tages schmilzt von den Schultern. In Hütten ist eine eigene Sauna normal, deshalb zahlen Sie dafür meist nicht extra. Spätestens am zweiten Abend planen Sie den ganzen Tag um sie herum.',
      },
      {
        tag: 'Der Himmel',
        headline: 'Polarlicht-Wecker und Glasdecken.',
        body: 'Mitten in der Nacht weckt Sie ein Alarm. Sie ziehen die Decke bis zum Kinn und sehen zu, wie das grüne Licht über das Glasdach zieht. Polarlichter sehen Sie von Ende August bis Anfang April, wenn der Himmel klar ist. Unter einem Glasdach sehen Sie sie vom Bett aus.',
      },
    ],
  },
  ko: {
    eyebrow: '여러분이 찾는 것',
    h2: '여행자들이 가장 오래 기억하는 세 가지',
    lead: '허스키와 스키, 순록도 일정에 있겠지만, 집에 돌아가 가장 먼저 이야기하게 되는 것은 이 세 가지입니다.',
    items: [
      { tag: '고요함', headline: '소음 없음. 차량 없음. 이웃 없음.', body: '어두워진 뒤 테라스로 나서면 발밑에서 눈이 뽀드득거립니다. 가로등이 멀리 있어 하늘에 별이 가득합니다. 귀가 울릴 만큼 조용합니다. 첫날 밤에는 조금 놀랄 정도지만, 사흘째 밤에는 놓치고 싶지 않아집니다.' },
      { tag: '온기', headline: '매일 밤, 사우나.', body: '추운 바깥에서 들어오면 사우나 스토브가 벌써 뜨겁습니다. 하루의 한기가 어깨에서 녹아내립니다. 캐빈에는 전용 사우나가 있는 것이 보통이라 대개 요금을 따로 내지 않습니다. 이틀째 저녁이면 하루 일정을 사우나에 맞춰 짜게 됩니다.' },
      { tag: '하늘', headline: '오로라 알람과 유리 천장.', body: '한밤중에 알림이 울려 잠에서 깹니다. 이불을 턱까지 끌어올리고 유리 지붕 위로 움직이는 초록빛을 바라봅니다. 오로라는 8월 말부터 4월 초까지, 하늘이 맑을 때 볼 수 있습니다. 유리 지붕 아래에서는 침대에 누워 볼 수 있습니다.' },
    ],
  },
  fr: {
    eyebrow: 'Pourquoi vous venez',
    h2: 'Les trois choses dont les voyageurs se souviennent',
    lead: "Vous avez peut-être prévu des huskies, du ski et des rennes, mais ce sont ces trois choses que l'on raconte en premier en rentrant.",
    items: [
      { tag: 'Le silence', headline: 'Pas de ronron. Pas de circulation. Pas de voisin.', body: "Vous sortez sur la terrasse à la nuit tombée, et la neige crisse sous vos pas. Le ciel est plein d'étoiles, car les lampadaires sont loin. Le silence est tel que vos oreilles bourdonnent. Le premier soir, cela vous fait presque sursauter. Le troisième, vous ne voulez plus vous en passer.", },
      { tag: 'La chaleur', headline: 'Un sauna, chaque soir.', body: "Vous rentrez du froid, et le poêle est déjà chaud. Le froid de la journée quitte vos épaules. Dans un chalet, le sauna privatif est la norme, vous ne payez donc généralement pas de supplément. Dès le deuxième soir, vous organisez toute la journée autour du sauna.", },
      { tag: 'Le ciel', headline: 'Réveils aurores et plafonds de verre.', body: "Une alerte vous réveille au milieu de la nuit. Vous remontez la couette jusqu'au menton et regardez la lumière verte bouger au-dessus du toit de verre. Les aurores boréales sont visibles de fin août à début avril, quand le ciel est dégagé. Sous un toit de verre, vous les regardez depuis votre lit.", },
    ],
  },
  it: {
    eyebrow: 'Ciò per cui si parte',
    h2: 'Le tre cose che i viaggiatori ricordano',
    lead: "Forse ha in programma husky, sci e renne, ma le tre cose che si raccontano per prime quando si torna a casa sono queste.",
    items: [
      { tag: 'Il silenzio', headline: 'Niente ronzio. Niente traffico. Niente vicini.', body: "Esce sulla terrazza quando è già buio e la neve scricchiola sotto i piedi. Il cielo è pieno di stelle, perché i lampioni sono lontani. C'è un silenzio tale che le orecchie ronzano. La prima sera quasi spaventa. Alla terza non vorrà più farne a meno." },
      { tag: 'Il calore', headline: 'Una sauna, ogni sera.', body: "Rientra dal freddo e la stufa della sauna è già calda. Il freddo della giornata scivola via dalle spalle. Negli chalet la sauna privata è normale, quindi di solito non si paga a parte. Dalla seconda sera organizza l'intera giornata intorno alla sauna." },
      { tag: 'Il cielo', headline: "Sveglie per l'aurora boreale e tetti di vetro.", body: "Un avviso La sveglia nel cuore della notte. Tira su il piumone fino al mento e guarda la luce verde muoversi sopra il tetto di vetro. L'aurora boreale si vede da fine agosto a inizio aprile, quando il cielo è sereno. Sotto un tetto di vetro può guardarla dal letto.", },
    ],
  },
  nl: {
    eyebrow: 'Waarvoor u komt',
    h2: 'De drie dingen die reizigers onthouden',
    lead: "Misschien staan er husky's, skiën en rendieren op het programma, maar dit zijn de drie dingen waarover mensen thuis het eerst vertellen.",
    items: [
      { tag: 'De stilte', headline: 'Geen gezoem. Geen verkeer. Geen buren.', body: 'U stapt in het donker het terras op en de sneeuw knerpt onder uw voeten. De hemel staat vol sterren, want de straatlantaarns zijn ver weg. Het is zo stil dat uw oren suizen. De eerste avond schrikt u er bijna van. De derde avond wilt u het niet meer missen.' },
      { tag: 'De warmte', headline: 'Een sauna, iedere avond.', body: 'U komt uit de kou naar binnen en de saunakachel is al heet. De kou van de dag smelt van uw schouders. In huisjes is een eigen sauna normaal, dus meestal betaalt u er niet extra voor. Vanaf de tweede avond plant u de hele dag eromheen.' },
      { tag: 'De hemel', headline: 'Noorderlichtwekkers en glazen plafonds.', body: 'Midden in de nacht maakt een melding u wakker. U trekt het dekbed op tot uw kin en kijkt hoe het groene licht boven het glazen dak beweegt. Het noorderlicht is te zien van eind augustus tot begin april, als de hemel helder is. Onder een glazen dak ziet u het vanuit uw bed.' },
    ],
  },
  sv: {
    eyebrow: 'Det du kommer för',
    h2: 'De tre sakerna resenärer minns',
    lead: 'Du kanske har huskyer, skidåkning och renar på programmet, men det här är de tre saker som folk berättar om först när de kommer hem.',
    items: [
      { tag: 'Tystnaden', headline: 'Inget brus. Ingen trafik. Ingen granne.', body: 'Du kliver ut på terrassen när det är mörkt, och snön knarrar under fötterna. Himlen är full av stjärnor, för gatlyktorna är långt borta. Det är så tyst att det ringer i öronen. Första kvällen blir du nästan skrämd. Den tredje vill du inte vara utan det.' },
      { tag: 'Värmen', headline: 'En bastu, varenda kväll.', body: 'Du kommer in från kylan, och bastuaggregatet är redan varmt. Dagens kyla smälter av axlarna. I stugor är egen bastu det normala, så oftast betalar du inget extra för den. Redan andra kvällen planerar du hela dagen runt den.' },
      { tag: 'Himlen', headline: 'Norrskenslarm och glastak.', body: 'Ett larm väcker dig mitt i natten. Du drar täcket upp till hakan och ser det gröna ljuset röra sig ovanför glastaket. Norrsken kan du se från slutet av augusti till början av april när himlen är klar. Under ett glastak ser du det från sängen.' },
    ],
  },
}

// Kuva jokaiselle muistolle, järjestys kuten items: hiljaisuus, lämpö ja taivas. 24.12.2026 alkaen aitoja valokuvia Lapista
// (tekijä ja lisenssi photoCredits.ts:ssä). Kuva kertoo aiheesta (alt on kortin otsikko), se ei nimeä eikä lupaa mitään kohdetta.
const KUVAT = (['muisto-hiljaisuus', 'muisto-sauna', 'muisto-taivas'] as const).map(korttikuva)

export default function Reviews() {
  const lang = useLang()
  const c = pick(lang, COPY.en, COPY.fi, COPY.de, COPY.ja, COPY.es, COPY['pt-BR'], COPY['zh-CN'], COPY.ko, COPY.fr, COPY.it, COPY.nl, COPY.sv)

  return (
    <Osio yla="lumi" ala="jaa" luokka="st-vain-iso" otsikko={c.h2} johdanto={c.lead}>
      <ul className="st-ruudukko st-muistot">
        {c.items.map((v, i) => (
          <li key={v.tag}><article className="ev-kortti">
            <div className="ev-kortti-kuva">
              <img src={KUVAT[i].src} srcSet={KUVAT[i].srcSet} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 480px" alt={v.headline} loading="lazy" decoding="async" />
              <KuvanTekija src={KUVAT[i].src} />
            </div>
            <div className="ev-kortti-teksti">
              <p className="st-kausi">{v.tag}</p>
              <h3>{sido(v.headline)}</h3>
              <p className="st-vain-iso">{v.body}</p>
            </div>
          </article></li>
        ))}
      </ul>
    </Osio>
  )
}
