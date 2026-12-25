import DestinationPage, { type DestinationBody } from '../components/DestinationPage'
import { HOTEL_SEARCH_FOR, CARS_FOR } from '../lib/affiliate'

const en: DestinationBody = {
  tagline: "The centre of Sámi culture, one of Finland’s biggest lakes, and cabins with no neighbours in sight.",
  description: `Inari is the centre of Sámi culture in Finland and the country’s largest municipality by area. Lake Inari is one of Finland’s biggest lakes. It covers 1,083 square kilometres and has more than 3,300 islands.

The cabins are far apart. A ten-minute drive from the village can take you to a shore where you do not see a single light. The Sámi museum Siida is in the village, and to the north the landscape opens into treeless fell towards Utsjoki.`,
  facts: [
    { label: 'Lake size', value: '1,083 km²' },
    { label: 'Islands in Lake Inari', value: '3,318' },
    { label: 'Sámi museum', value: 'Siida' },
    { label: 'Nearest airport', value: 'IVL 45 min' },
  ],
  highlights: [
    { title: 'Your own shore on Lake Inari', body: 'The cabins and hotels on the shore are far apart. In winter you fish through the ice, and in summer boats take you past the sacred island of Ukonkivi. Landing on the island is no longer allowed.' },
    { title: 'Sámi museum and nature centre Siida', body: 'European Museum of the Year 2024. Under one roof you learn about Sámi history, languages and northern nature.' },
    { title: 'Northern lights above the lake', body: 'From the shore you see the sky from one horizon to the other. In autumn the northern lights reflect in the water, and in winter they light up the ice.' },
    { title: 'Sámi food', body: 'Sautéed reindeer, smoked Arctic char and cloudberries for dessert. The ingredients come from nearby.' },
    { title: 'Hiking on the open fells', body: 'North of Inari the forest thins out into open fell. On the trails of Kevo and Utsjoki you can have the landscape to yourself even in summer.' },
    { title: 'Huskies and snowmobiles on the lake ice', body: 'In winter there are husky and snowmobile trips out on the ice of Lake Inari. Out in the open you can see a long way.' },
  ],
  whenToGo: `You can see the northern lights from late August to early April when the sky is clear.
From late May to late July the sun does not set at all.
In early September the fells turn red and orange with the autumn colours.`,
  howToGet: `Fly into Ivalo (IVL). Inari village is about 45 minutes from the airport. There are daily flights from Helsinki, and in winter direct flights from the UK and Central Europe as well.
You will usually need a rental car in Inari, because the cabins are at the end of side roads along the lake.
The same road takes you north to Utsjoki and the Norwegian border.`,
  stayTypes: [
    'Lakeside cabins on Lake Inari for 4–6 guests. A private shore, a wood-fired sauna and a place to fish through the ice in winter.',
    'Villas far from the villages. There is forest in every direction, and inside you have every comfort.',
    'Cabins run by Sámi families. Small places where your hosts are happy to tell you about reindeer herding.',
    'Glass-roofed rooms and cabins around Inari and Ivalo. You watch the sky from your bed.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'On the edge of Urho Kekkonen National Park, 50 minutes south.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: "The capital of Lapland and the first stop for most visitors." },
    { name: 'Levi', href: '/destinations/levi', blurb: 'A big ski village where everything is within walking distance.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'On the quiet eastern shore of Lake Inari, far from village lights. Fishing, saunas and aurora trips out on the lake ice.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '15 minutes from Ivalo airport. Glass-roofed cabins, with northern lights alerts through an app.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'South of Saariselkä, about 45 minutes from Ivalo airport. Rooms, log cabins and glass-roofed Aurora Cabins.' },
    { name: 'All Inari accommodation', href: HOTEL_SEARCH_FOR('en').inari, sid: 'destination_inari_all_search', note: 'Browse all Inari hotels and cabins on Sembo or Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'From Ivalo Airport (IVL)', detail: 'Flights from Helsinki all year, in winter also from London Gatwick and Paris, for example. Inari village is 50 km to the north, about 45 minutes.' },
    { mode: 'bus', label: 'Airport transfer to Inari', detail: 'Book a transfer or taxi in advance. The ride takes about 45 minutes. The airport bus only runs to Saariselkä and further south.' },
    { mode: 'car', label: 'Taxi or pre-booked transfer', detail: 'About €130–140 from Ivalo airport to Inari village. A shared transfer is cheaper for one person, but you need to book it in advance.' },
    { mode: 'car', label: 'Drive from Saariselkä', detail: 'About 50 minutes on the E75. You can visit Inari on a day trip from Saariselkä, or split your nights between the two.' },
  ],
  carRental: {
    href: CARS_FOR('en').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Pickup at Ivalo Airport (IVL)',
    blurb: '45 min to Inari village, you need a car for Nellim and the lakeside cabins',
  },
  dayPlan: [
    { day: '01', title: 'Arrival at a lakeside cabin', body: 'A midday flight to Ivalo and then by car to Inari village or Nellim. Sauna and a walk on the shore. It takes about an hour to get used to the quiet.' },
    { day: '02', title: 'Siida and Sámi culture', body: 'The morning at the Sámi museum Siida and lunch in Inari village. In the afternoon, ice fishing or a guided walk in the forest.' },
    { day: '03', title: 'Onto Lake Inari by snowmobile', body: 'Head out onto the lake ice with a guide. The sacred island of Ukonkivi is on the horizon, but nobody lands there. In midwinter it gets dark in the afternoon, so you are back at the cabin in good time for the northern lights.' },
    { day: '04', title: 'A slow last day', body: 'A visit to a reindeer farm, a last sauna and the drive to Ivalo airport. If you can, stay two more days.' },
  ],
  heroH1: 'Inari Accommodation',
  seoTitle: 'Inari Accommodation. Lakeside Cabins & Aurora Villas',
  seoDescription: 'Where to stay in Inari, Lapland. Lakeside log cabins with private shores on Lake Inari, Aurora Village and Wilderness Hotel Nellim. The Sámi capital.',
}

const fi: DestinationBody = {
  tagline: 'Saamelaiskulttuurin keskus, yksi Suomen suurimmista järvistä ja mökkejä, joista ei näy naapuria.',
  description: `Inari on saamelaiskulttuurin keskus ja pinta-alaltaan Suomen suurin kunta. Inarijärvi on yksi Suomen suurimmista järvistä. Sen pinta-ala on 1 083 neliökilometriä, ja siinä on yli 3 300 saarta.

Mökit ovat kaukana toisistaan. Kymmenen minuutin ajon päässä kylästä voi olla ranta, jolta ei näy yhtään valoa. Kylässä on saamelaismuseo Siida, ja pohjoiseen Utsjoen suuntaan maisema vaihtuu avotunturiksi.`,
  facts: [
    { label: 'Järven koko', value: '1 083 km²' },
    { label: 'Saaria Inari\u00ADjärvessä', value: '3 318' },
    { label: 'Saamelais\u00ADmuseo', value: 'Siida' },
    { label: 'Lähin lentoasema', value: 'IVL 45 min' },
  ],
  highlights: [
    { title: 'Oma ranta Inarijärvellä', body: 'Rannan mökit ja hotellit ovat kaukana toisistaan. Talvella pilkitään, kesällä veneretket kulkevat pyhän Ukonkiven ohi. Saarelle ei enää saa nousta maihin.' },
    { title: 'Saamelaismuseo ja luontokeskus Siida', body: 'Euroopan vuoden museo 2024. Samassa talossa kerrotaan saamelaisten historiasta, kielistä ja pohjoisen luonnosta.' },
    { title: 'Revontulet järven yllä', body: 'Järven rannalta näkee taivaan laidasta laitaan. Syksyllä revontulet heijastuvat vedestä, talvella ne valaisevat jään.' },
    { title: 'Saamelaista ruokaa', body: 'Poronkäristystä, savustettua nieriää ja hillaa jälkiruoaksi. Raaka-aineet tulevat läheltä.' },
    { title: 'Vaellusta avotunturissa', body: 'Inarista pohjoiseen metsä harvenee ja muuttuu avotunturiksi. Kevon ja Utsjoen reiteillä saa olla kesälläkin omissa oloissaan.' },
    { title: 'Huskyt ja moottorikelkat järven jäällä', body: 'Talvella järjestetään husky- ja moottorikelkkaretkiä Inarijärven jäälle. Aukealla näkee kauas.' },
  ],
  whenToGo: `Revontulia näkee elokuun lopusta huhtikuun alkuun, kun taivas on selkeä.
Toukokuun lopusta heinäkuun loppupuolelle aurinko ei laske lainkaan.
Syyskuun alussa on ruska, ja tunturit ovat punaisia ja oransseja.`,
  howToGet: `Lennä Ivaloon (IVL). Kentältä Inarin kylään on noin 45 minuuttia. Helsingistä lennetään joka päivä, talvella myös suoraan Britanniasta ja Keski-Euroopasta.
Tarvitset Inarissa yleensä vuokra-auton, koska mökit ovat järven rannalla sivuteiden päässä.
Samaa tietä pääsee pohjoiseen Utsjoelle ja Norjan rajalle.`,
  stayTypes: [
    'Rantamökit Inarijärvellä 4–6 hengelle. Oma ranta, puusauna ja talvella pilkkipaikka.',
    'Erämaahuvilat kaukana kylistä. Ympärillä on metsää joka suuntaan, ja sisällä on kaikki mukavuudet.',
    'Saamelaisperheiden mökit. Pieniä paikkoja, joissa isäntäväki kertoo mielellään poronhoidosta.',
    'Lasikattoiset huoneet ja mökit Inarin ja Ivalon ympärillä. Taivasta voi katsella sängystä.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Urho Kekkosen kansallispuiston reunalla, 50 minuuttia etelään.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapin pääkaupunki ja useimpien ensimmäinen pysähdys.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Iso hiihtokylä, jonka palvelut ovat kävelymatkan päässä.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Inarijärven itärannalla, kaukana kylien valoista. Kalastusta, sauna ja revontuliretkiä järven jäälle.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '15 minuutin päässä Ivalon lentokentältä. Lasikattoisia mökkejä, ja tieto revontulista tulee sovellukseen.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Saariselän eteläpuolella, noin 45 minuuttia Ivalon kentältä. Huoneita, hirsimökkejä ja lasikattoisia Aurora Cabineja.' },
    { name: 'Kaikki Inarin majoitukset', href: HOTEL_SEARCH_FOR('fi').inari, sid: 'destination_inari_all_search', note: 'Selaa kaikkia Inarin hotelleja ja mökkejä Sembossa.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ivalon lentokentältä (IVL)', detail: 'Lentoja Helsingistä ympäri vuoden, talvella myös esimerkiksi Lontoosta (Gatwick) ja Pariisista. Inarin kylään on 50 km pohjoiseen eli noin 45 minuuttia.' },
    { mode: 'bus', label: 'Kenttäkuljetus Inariin', detail: 'Varaa kuljetus tai taksi etukäteen, matka kestää noin 45 minuuttia. Kenttäbussi kulkee vain Saariselälle ja siitä etelään.' },
    { mode: 'car', label: 'Taksi tai esivarattu kuljetus', detail: 'Noin 130–140 € Ivalon kentältä Inarin kylään. Yksin matkustavalle yhteiskuljetus on halvempi, mutta se pitää varata etukäteen.' },
    { mode: 'car', label: 'Ajo Saariselältä', detail: 'Noin 50 minuuttia E75-tietä. Inariin voi tehdä päiväretken Saariselältä, tai yöt voi jakaa kahteen paikkaan.' },
  ],
  carRental: {
    href: CARS_FOR('fi').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Nouto Ivalon lentokentältä (IVL)',
    blurb: '45 min Inarin kylään, tarvitset auton Nellimiin ja järven rantamökeille',
  },
  dayPlan: [
    { day: '01', title: 'Saapuminen rantamökille', body: 'Keskipäivän lento Ivaloon ja siitä autolla Inarin kylään tai Nellimiin. Saunaan ja rantaan. Hiljaisuuteen tottuu tunnissa.' },
    { day: '02', title: 'Siida ja saamelaiskulttuuri', body: 'Aamu Siidassa ja lounas Inarin kylässä. Iltapäivällä pilkille tai opastetulle metsäkävelylle.' },
    { day: '03', title: 'Moottorikelkalla Inarijärvelle', body: 'Lähde oppaan kanssa järven jäälle. Pyhä Ukonkivi näkyy horisontissa, mutta saarelle ei nousta. Keskitalvella hämärtyy jo iltapäivällä, joten mökille ehtii hyvin katsomaan revontulia.' },
    { day: '04', title: 'Rauhallinen lähtö', body: 'Käynti porotilalla, viimeinen sauna ja ajo Ivalon kentälle. Jos voit, jää vielä kahdeksi päiväksi.' },
  ],
  heroH1: 'Inarin majoitus',
  seoTitle: 'Inarin majoitus. Rantamökit ja revontuli-villat',
  seoDescription: 'Missä yöpyä Inarissa. Inarijärven hirsimökit omine rantoineen, Aurora Village ja Wilderness Hotel Nellim. Saamelaisten pääkaupunki.',
}

const de: DestinationBody = {
  tagline: 'Das Zentrum der Sámi-Kultur, einer der größten Seen Finnlands und Hütten ohne Nachbarn in Sicht.',
  description: `Inari ist das Zentrum der Sámi-Kultur in Finnland und flächenmäßig die größte Gemeinde des Landes. Der Inarisee zählt zu den größten Seen Finnlands. Er ist 1.083 Quadratkilometer groß und hat mehr als 3.300 Inseln.

Die Hütten liegen weit auseinander. Zehn Autominuten vom Dorf können Sie an einem Ufer stehen, an dem kein einziges Licht zu sehen ist. Im Dorf befindet sich das Sámi-Museum Siida, und nach Norden geht die Landschaft Richtung Utsjoki in baumloses Fjäll über.`,
  facts: [
    { label: 'Seegröße', value: '1.083 km²' },
    { label: 'Inseln im Inarisee', value: '3.318' },
    { label: 'Sámi-Museum', value: 'Siida' },
    { label: 'Nächster Flughafen', value: 'IVL 45 min' },
  ],
  highlights: [
    { title: 'Ein eigenes Ufer am Inarisee', body: 'Die Hütten und Hotels am Ufer liegen weit auseinander. Im Winter angeln Sie durch das Eis, im Sommer fahren Boote an der heiligen Insel Ukonkivi vorbei. Die Insel darf nicht mehr betreten werden.' },
    { title: 'Sámi-Museum und Naturzentrum Siida', body: 'Europäisches Museum des Jahres 2024. Unter einem Dach erfahren Sie mehr über die Geschichte und die Sprachen der Sámi und über die Natur des Nordens.' },
    { title: 'Polarlichter über dem See', body: 'Vom Ufer aus sehen Sie den Himmel von Horizont zu Horizont. Im Herbst spiegeln sich die Polarlichter im Wasser, im Winter erhellen sie das Eis.' },
    { title: 'Sámi-Küche', body: 'Rentiergeschnetzeltes, geräucherter Saibling und zum Nachtisch Moltebeeren. Die Zutaten kommen aus der Umgebung.' },
    { title: 'Wandern im offenen Fjäll', body: 'Nördlich von Inari lichtet sich der Wald und geht in offenes Fjäll über. Auf den Wegen von Kevo und Utsjoki können Sie die Landschaft selbst im Sommer für sich allein haben.' },
    { title: 'Huskys und Schneemobile auf dem Eis des Sees', body: 'Im Winter führen Husky- und Schneemobiltouren hinaus auf das Eis des Inarisees. Draußen auf der offenen Fläche sehen Sie weit.' },
  ],
  whenToGo: `Polarlichter sehen Sie von Ende August bis Anfang April, wenn der Himmel klar ist.
Von Ende Mai bis Ende Juli geht die Sonne überhaupt nicht unter.
Anfang September färben sich die Fjälls herbstlich rot und orange.`,
  howToGet: `Fliegen Sie nach Ivalo (IVL). Vom Flughafen sind es etwa 45 Minuten bis ins Dorf Inari. Flüge ab Helsinki gibt es täglich, im Winter auch direkt aus Großbritannien und Mitteleuropa.\nIn Inari brauchen Sie meist einen Mietwagen, denn die Hütten liegen am Ende von Nebenstraßen am See.\nDieselbe Straße führt weiter nach Norden bis Utsjoki und zur norwegischen Grenze.`,
  stayTypes: [
    'Hütten am Inarisee für 4–6 Gäste. Eigenes Ufer, holzbeheizte Sauna und im Winter ein Platz zum Eisangeln.',
    'Villen weit weg von den Dörfern. Ringsum ist Wald, drinnen haben Sie allen Komfort.',
    'Von Sámi-Familien geführte Hütten. Kleine Unterkünfte, deren Gastgeber gern von der Rentierzucht erzählen.',
    'Zimmer und Hütten mit Glasdach rund um Inari und Ivalo. Den Himmel beobachten Sie vom Bett aus.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Am Rand des Urho-Kekkonen-Nationalparks, 50 Minuten südlich.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapplands Hauptstadt und für die meisten der erste Halt.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Ein großes Skidorf, in dem alles zu Fuß erreichbar ist.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Am stillen Ostufer des Inarisees, fern der Dorflichter. Angeln, Saunen und Polarlicht-Touren auf dem Seeeis.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '15 Minuten vom Flughafen Ivalo. Hütten mit Glasdach und Polarlicht-Alarm per App.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Südlich von Saariselkä, etwa 45 Minuten vom Flughafen Ivalo. Zimmer, Blockhütten und Aurora Cabins mit Glasdach.' },
    { name: 'Alle Inari-Unterkünfte', href: HOTEL_SEARCH_FOR('de').inari, sid: 'destination_inari_all_search', note: 'Sehen Sie sich alle Hotels und Hütten in Inari bei Sembo an.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ab Flughafen Ivalo (IVL)', detail: 'Flüge ab Helsinki das ganze Jahr, im Winter zum Beispiel auch aus London-Gatwick und Paris. Das Dorf Inari liegt 50 km nördlich, etwa 45 Minuten.' },
    { mode: 'bus', label: 'Flughafentransfer nach Inari', detail: 'Buchen Sie Transfer oder Taxi im Voraus. Die Fahrt dauert etwa 45 Minuten. Der Flughafenbus fährt nur nach Saariselkä und weiter südlich.' },
    { mode: 'car', label: 'Taxi oder vorgebuchter Transfer', detail: 'Etwa 130–140 € vom Flughafen Ivalo ins Dorf Inari. Für eine Person ist ein Sammeltransfer günstiger, Sie müssen ihn aber im Voraus buchen.' },
    { mode: 'car', label: 'Anfahrt aus Saariselkä', detail: 'Etwa 50 Minuten auf der E75. Sie können Inari als Tagesausflug von Saariselkä aus besuchen oder die Nächte auf beide Orte verteilen.' },
  ],
  carRental: {
    href: CARS_FOR('de').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Abholung am Flughafen Ivalo (IVL)',
    blurb: '45 Min. bis ins Dorf Inari, für Nellim und die Hütten am See brauchen Sie ein Auto',
  },
  dayPlan: [
    { day: '01', title: 'Ankunft in einer Hütte am See', body: 'Mittags fliegen Sie nach Ivalo und fahren dann mit dem Auto ins Dorf Inari oder nach Nellim. Sauna und ein Spaziergang am Ufer. Es dauert etwa eine Stunde, bis man sich an die Stille gewöhnt hat.' },
    { day: '02', title: 'Siida und Sámi-Kultur', body: 'Den Vormittag verbringen Sie im Sámi-Museum Siida, zu Mittag essen Sie im Dorf Inari. Nachmittags geht es zum Eisangeln oder auf einen geführten Spaziergang im Wald.' },
    { day: '03', title: 'Mit dem Schneemobil auf den Inarisee', body: 'Mit einem Guide geht es hinaus auf das Eis des Sees. Am Horizont liegt die heilige Insel Ukonkivi, betreten wird sie nicht. Mitten im Winter wird es schon am Nachmittag dunkel, Sie sind also rechtzeitig für die Polarlichter zurück in der Hütte.' },
    { day: '04', title: 'Ein ruhiger letzter Tag', body: 'Besuch auf einer Rentierfarm, eine letzte Sauna und die Fahrt zum Flughafen Ivalo. Wenn Sie können, bleiben Sie noch zwei Tage.' },
  ],
  heroH1: 'Inari-Unterkünfte',
  seoTitle: 'Inari-Unterkünfte. Seehütten & Polarlicht-Villen',
  seoDescription: 'Wo Sie in Inari übernachten. Blockhütten mit eigenem Ufer am Inarisee, Aurora Village und Wilderness Hotel Nellim. Die Hauptstadt der Sámi.',
}

const ko: DestinationBody = {
  tagline: '사미 문화의 중심지, 핀란드에서 손꼽히게 큰 호수, 이웃이 보이지 않는 캐빈.',
  description: `이나리는 핀란드 사미 문화의 중심지이자 면적 기준으로 핀란드에서 가장 넓은 지자체입니다. 이나리 호수는 핀란드에서 손꼽히게 큰 호수로, 면적이 1,083km²이고 섬이 3,300개가 넘습니다.\n\n캐빈들은 서로 멀리 떨어져 있습니다. 마을에서 차로 10분만 가도 불빛 하나 보이지 않는 호숫가에 닿기도 합니다. 마을에는 사미 박물관 Siida가 있고, 북쪽의 우츠요키 방면으로는 나무 없는 산지가 탁 트여 있습니다.`,
  facts: [
    { label: '호수 면적', value: '1,083 km²' },
    { label: '이나리 호수의 섬', value: '3,318개' },
    { label: '사미 박물관', value: 'Siida' },
    { label: '가장 가까운 공항', value: 'IVL 45분' },
  ],
  highlights: [
    { title: '이나리 호수, 나만의 호숫가', body: '호숫가의 캐빈과 호텔은 서로 멀리 떨어져 있습니다. 겨울에는 얼음낚시를 하고, 여름에는 배를 타고 신성한 우코 섬(Ukonkivi) 옆을 지납니다. 섬에 내리는 것은 더 이상 허용되지 않습니다.' },
    { title: '사미 박물관과 자연센터 Siida', body: '2024년 ‘올해의 유럽 박물관’입니다. 한 건물 안에서 사미의 역사와 언어, 북쪽의 자연을 알아볼 수 있습니다.' },
    { title: '호수 위의 오로라', body: '호숫가에서는 지평선 끝에서 끝까지 하늘이 보입니다. 가을에는 오로라가 물에 비치고, 겨울에는 얼음을 환하게 밝힙니다.' },
    { title: '사미 음식', body: '볶은 순록 고기, 훈제한 북극 곤들매기, 디저트로는 클라우드베리. 재료는 가까운 곳에서 납니다.' },
    { title: '탁 트인 산지 하이킹', body: '이나리 북쪽으로 가면 숲이 점점 성글어지다가 탁 트인 산지로 바뀝니다. Kevo와 Utsjoki의 트레일에서는 여름에도 풍경을 독차지할 수 있습니다.' },
    { title: '호수 얼음 위의 허스키와 스노모빌', body: '겨울에는 이나리 호수의 얼음 위를 달리는 허스키 썰매와 스노모빌 투어가 있습니다. 사방이 트여 있어 멀리까지 보입니다.' },
  ],
  whenToGo: `오로라는 8월 말부터 4월 초까지, 하늘이 맑을 때 볼 수 있습니다.\n5월 말부터 7월 말까지는 해가 전혀 지지 않습니다.\n9월 초에는 단풍으로 산이 붉은빛과 주황빛으로 물듭니다.`,
  howToGet: `이발로(IVL)로 가는 항공편을 이용하세요. 공항에서 이나리 마을까지는 약 45분입니다. 헬싱키에서 매일 항공편이 있고, 겨울에는 영국과 중부 유럽에서도 직항편이 다닙니다.\n이나리에서는 대개 렌터카가 필요합니다. 캐빈이 호숫가 샛길 끝에 있기 때문입니다.\n같은 길을 따라 북쪽으로 가면 우츠요키와 노르웨이 국경에 닿습니다.`,
  stayTypes: [
    '이나리 호숫가의 4–6인용 캐빈. 전용 호숫가와 장작 사우나가 있고, 겨울에는 얼음낚시를 할 수 있습니다.',
    '마을에서 멀리 떨어진 빌라. 사방이 숲이고, 안에는 필요한 것이 다 갖춰져 있습니다.',
    '사미 가족이 운영하는 캐빈. 작은 숙소이고, 주인이 순록 기르는 이야기를 기꺼이 들려줍니다.',
    '이나리와 이발로 주변의 유리 지붕 객실과 캐빈. 침대에 누워 하늘을 봅니다.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '우르호 케코넨 국립공원 가장자리, 남쪽으로 50분.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '라플란드의 중심 도시이자 대부분의 여행자가 처음 들르는 곳.' },
    { name: 'Levi', href: '/destinations/levi', blurb: '어디든 걸어서 갈 수 있는 큰 스키 마을.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: '이나리 호수 동쪽 기슭, 마을 불빛에서 멀리. 낚시, 사우나, 호수 얼음 위 오로라 투어.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '이발로 공항에서 15분 거리입니다. 유리 지붕 캐빈이 있고, 오로라 알림은 앱으로 받습니다.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: '사리셀카 남쪽, 이발로 공항에서 약 45분 거리입니다. 객실과 통나무 캐빈, 유리 지붕을 얹은 Aurora Cabin이 있습니다.' },
    { name: '이나리 전체 숙소', href: HOTEL_SEARCH_FOR('ko').inari, sid: 'destination_inari_all_search', note: 'Trip.com에서 이나리의 호텔과 캐빈을 모두 둘러보세요.' },
  ],
  transport: [
    { mode: 'plane', label: '이발로 공항(IVL)에서', detail: '헬싱키 노선은 연중 운항하고, 겨울에는 런던 개트윅과 파리 등에서도 항공편이 있습니다. 이나리 마을은 북쪽으로 50km, 약 45분 거리입니다.' },
    { mode: 'bus', label: '이나리행 공항 교통', detail: '트랜스퍼나 택시를 미리 예약하세요. 약 45분 걸립니다. 공항버스는 사리셀카와 그 남쪽으로만 운행합니다.' },
    { mode: 'car', label: '택시 또는 사전 예약 트랜스퍼', detail: '이발로 공항에서 이나리 마을까지 약 130–140€입니다. 혼자라면 합승 트랜스퍼가 더 저렴하지만 미리 예약해야 합니다.' },
    { mode: 'car', label: '사리셀카에서 차로', detail: 'E75 도로로 약 50분. 사리셀카에서 당일치기로 이나리에 다녀오거나, 두 곳에 나누어 묵을 수 있습니다.' },
  ],
  carRental: {
    href: CARS_FOR('ko').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: '이발로 공항(IVL)에서 차량 수령',
    blurb: '이나리 마을까지 45분, 넬림(Nellim)과 호숫가 캐빈에 가려면 차가 필요합니다',
  },
  dayPlan: [
    { day: '01', title: '호숫가 캐빈에 도착', body: '한낮 비행기로 이발로에 도착해 차로 이나리 마을이나 넬림(Nellim)으로 갑니다. 사우나를 하고 호숫가를 걸으세요. 고요함에 익숙해지는 데 한 시간쯤 걸립니다.' },
    { day: '02', title: 'Siida와 사미 문화', body: '오전에는 사미 박물관 Siida를 둘러보고 이나리 마을에서 점심을 먹습니다. 오후에는 얼음낚시를 하거나 가이드와 함께 숲을 걷습니다.' },
    { day: '03', title: '스노모빌로 이나리 호수 위로', body: '가이드와 함께 얼어붙은 호수 위로 나갑니다. 지평선에 신성한 우코 섬(Ukonkivi)이 보이지만 섬에는 아무도 오르지 않습니다. 한겨울에는 오후면 어두워지므로, 캐빈으로 돌아와 여유 있게 오로라를 기다릴 수 있습니다.' },
    { day: '04', title: '느긋한 마지막 날', body: '순록 농장을 둘러보고 마지막 사우나를 한 뒤 이발로 공항까지 운전합니다. 가능하면 이틀 더 머무세요.' },
  ],
  heroH1: '이나리 숙박',
  seoTitle: '이나리 숙박, 호숫가 캐빈과 오로라 빌라',
  seoDescription: '핀란드 라플란드 이나리 숙박 가이드. 전용 호반을 갖춘 이나리 호숫가 통나무 캐빈, Aurora Village, Wilderness Hotel Nellim. 사미 문화의 중심, 다크 스카이.',
}

const fr: DestinationBody = {
  tagline: "Le centre de la culture sámi, l'un des plus grands lacs de Finlande et des chalets sans voisin en vue.",
  description: `Inari est le centre de la culture sámi en Finlande et la plus vaste commune du pays. Le lac Inari est l'un des plus grands lacs de Finlande. Il s'étend sur 1 083 kilomètres carrés et compte plus de 3 300 îles.\n\nLes chalets sont loin les uns des autres. À dix minutes de voiture du village, vous pouvez vous retrouver sur une rive d'où l'on ne voit pas une seule lumière. Le musée sámi Siida est au village et, vers le nord, le paysage s'ouvre sur des fjälls sans arbres en direction d'Utsjoki.`,
  facts: [
    { label: 'Surface du lac', value: '1 083 km²' },
    { label: 'Îles du lac Inari', value: '3 318' },
    { label: 'Musée sámi', value: 'Siida' },
    { label: 'Aéroport le plus proche', value: 'IVL 45 min' },
  ],
  highlights: [
    { title: 'Une rive rien qu\'à vous sur le lac Inari', body: 'Les chalets et les hôtels de la rive sont éloignés les uns des autres. En hiver, on pêche à travers la glace et, en été, des bateaux longent l\'île sacrée d\'Ukonkivi. Il n\'est plus permis d\'y débarquer.' },
    { title: 'Siida, musée sámi et centre de la nature', body: 'Musée européen de l\'année 2024. Sous un même toit, vous découvrez l\'histoire et les langues des Sámi ainsi que la nature du Nord.' },
    { title: 'Aurores au-dessus du lac', body: 'Depuis la rive, vous voyez le ciel d\'un horizon à l\'autre. En automne, les aurores se reflètent dans l\'eau et, en hiver, elles illuminent la glace.' },
    { title: 'La cuisine sámi', body: "Du renne sauté, de l'omble chevalier fumé et des mûres arctiques en dessert. Les ingrédients viennent des environs." },
    { title: 'Randonnée sur les fjälls ouverts', body: 'Au nord d\'Inari, la forêt s\'éclaircit et laisse place au fjäll ouvert. Sur les sentiers de Kevo et d\'Utsjoki, vous pouvez avoir le paysage pour vous, même en été.' },
    { title: 'Huskies et motoneiges sur la glace du lac', body: 'En hiver, des sorties en traîneau de huskies et en motoneige partent sur la glace du lac Inari. Dans cet espace ouvert, la vue porte loin.' },
  ],
  whenToGo: `Vous pouvez voir des aurores boréales de fin août à début avril, quand le ciel est dégagé.\nDe fin mai à fin juillet, le soleil ne se couche pas du tout.\nDébut septembre, les couleurs d'automne teintent les fjälls de rouge et d'orange.`,
  howToGet: `Prenez l'avion pour Ivalo (IVL). De l'aéroport, comptez environ 45 minutes jusqu'au village d'Inari. Il y a des vols quotidiens depuis Helsinki et, en hiver, des vols directs depuis le Royaume-Uni et l'Europe centrale.\nÀ Inari, il faut en général une voiture de location, car les chalets se trouvent au bout de petites routes le long du lac.\nLa même route mène au nord, à Utsjoki et à la frontière norvégienne.`,
  stayTypes: [
    'Chalets au bord du lac Inari pour 4 à 6 personnes. Une rive privée, un sauna au bois et, en hiver, un endroit pour pêcher sous la glace.',
    "Villas loin des villages. La forêt s'étend de tous les côtés et, à l'intérieur, vous avez tout le confort.",
    "Chalets tenus par des familles sámi. De petites adresses où vos hôtes parlent volontiers de l'élevage des rennes.",
    'Des chambres et des chalets à toit vitré autour d\'Inari et d\'Ivalo. Vous regardez le ciel depuis votre lit.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'En bordure du parc national Urho Kekkonen, à 50 minutes au sud.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'La capitale de la Laponie et la première étape de la plupart des visiteurs.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Un grand village de ski où tout se fait à pied.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Sur la rive est du lac Inari, loin des lumières des villages. Pêche, saunas et sorties aurores sur le lac gelé.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'À 15 minutes de l\'aéroport d\'Ivalo. Des chalets à toit vitré, avec des alertes aurores via une application.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Au sud de Saariselkä, à environ 45 minutes de l\'aéroport d\'Ivalo. Des chambres, des chalets en rondins et des Aurora Cabins à toit vitré.' },
    { name: 'Tous les hébergements d\'Inari', href: HOTEL_SEARCH_FOR('fr').inari, sid: 'destination_inari_all_search', note: 'Parcourez tous les hôtels et chalets d\'Inari sur Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: "Depuis l'aéroport d'Ivalo (IVL)", detail: 'Vols depuis Helsinki toute l\'année et, en hiver, aussi depuis Londres-Gatwick et Paris, par exemple. Le village d\'Inari est à 50 km au nord, soit environ 45 minutes.' },
    { mode: 'bus', label: 'Transfert aéroport vers Inari', detail: "Réservez un transfert ou un taxi à l'avance. Le trajet dure environ 45 minutes. Le bus de l'aéroport ne va qu'à Saariselkä et plus au sud." },
    { mode: 'car', label: 'Taxi ou transfert pré-réservé', detail: 'Environ 130 à 140 € de l\'aéroport d\'Ivalo au village d\'Inari. Pour une personne seule, un transfert partagé revient moins cher, mais il faut le réserver à l\'avance.' },
    { mode: 'car', label: 'Route depuis Saariselkä', detail: "Environ 50 minutes par l'E75. Vous pouvez visiter Inari en excursion d'une journée depuis Saariselkä ou répartir vos nuits entre les deux." },
  ],
  carRental: {
    href: CARS_FOR('fr').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Prise en charge à l\'aéroport d\'Ivalo (IVL)',
    blurb: '45 min jusqu\'au village d\'Inari, une voiture est nécessaire pour Nellim et les chalets du lac',
  },
  dayPlan: [
    { day: '01', title: 'Arrivée dans un chalet au bord du lac', body: "Un vol en milieu de journée pour Ivalo, puis la voiture jusqu'au village d'Inari ou à Nellim. Sauna et promenade sur la rive. Il faut environ une heure pour s'habituer au silence." },
    { day: '02', title: 'Siida et la culture sámi', body: 'La matinée au musée sámi Siida, puis le déjeuner au village d\'Inari. L\'après-midi, pêche sur glace ou balade guidée en forêt.' },
    { day: '03', title: 'En motoneige sur le lac Inari', body: 'Partez avec un guide sur la glace du lac. L\'île sacrée d\'Ukonkivi se dessine à l\'horizon, mais personne n\'y débarque. En plein hiver, la nuit tombe dès l\'après-midi et vous êtes de retour au chalet bien à temps pour les aurores.' },
    { day: '04', title: 'Une dernière journée tranquille', body: "Une visite dans un élevage de rennes, un dernier sauna et la route jusqu'à l'aéroport d'Ivalo. Si vous le pouvez, restez deux jours de plus." },
  ],
  heroH1: 'Hébergements à Inari',
  seoTitle: "Hébergements à Inari. Chalets au lac et villas aurores",
  seoDescription: 'Où loger à Inari. Chalets en rondins avec rive privée sur le lac Inari, Aurora Village et Wilderness Hotel Nellim. La capitale sámi.',
}

const it: DestinationBody = {
  tagline: 'Il centro della cultura sámi, uno dei laghi più grandi della Finlandia e chalet senza vicini in vista.',
  description: `Inari è il centro della cultura sámi in Finlandia e il comune più esteso del Paese. Il lago Inari è uno dei più grandi della Finlandia. Copre 1.083 chilometri quadrati e conta più di 3.300 isole.

Gli chalet sono lontani l'uno dall'altro. A dieci minuti d'auto dal paese si può arrivare a una riva da cui non si vede nemmeno una luce. In paese c'è il museo sámi Siida, e a nord il paesaggio si apre in fjäll senza alberi, verso Utsjoki.`,
  facts: [
    { label: 'Superficie del lago', value: '1.083 km²' },
    { label: 'Isole del lago Inari', value: '3.318' },
    { label: 'Museo sámi', value: 'Siida' },
    { label: 'Aeroporto più vicino', value: 'IVL 45 min' },
  ],
  highlights: [
    { title: 'Una riva tutta per sé sul lago Inari', body: 'Chalet e hotel sulla riva sono lontani gli uni dagli altri. In inverno si pesca nel ghiaccio, in estate le barche passano accanto all\'isola sacra di Ukonkivi. Sbarcare sull\'isola non è più permesso.' },
    { title: 'Siida, museo sámi e centro naturalistico', body: 'Museo europeo dell\'anno 2024. Sotto lo stesso tetto si scoprono la storia e le lingue sámi e la natura del nord.' },
    { title: "L'aurora boreale sopra il lago", body: 'Dalla riva si vede il cielo da un orizzonte all\'altro. In autunno l\'aurora si riflette nell\'acqua, in inverno illumina il ghiaccio.' },
    { title: 'Cucina sámi', body: 'Renna saltata, salmerino affumicato e more artiche come dolce. Gli ingredienti vengono dai dintorni.' },
    { title: 'Escursioni sui fjäll aperti', body: 'A nord di Inari la foresta si dirada e diventa fjäll aperto. Sui sentieri di Kevo e di Utsjoki si può avere il paesaggio tutto per sé anche in estate.' },
    { title: 'Husky e motoslitte sul ghiaccio del lago', body: 'In inverno si organizzano uscite con gli husky e in motoslitta sul ghiaccio del lago Inari. In quello spazio aperto si vede lontano.' },
  ],
  whenToGo: `L'aurora boreale si può vedere da fine agosto a inizio aprile, quando il cielo è sereno.\nDa fine maggio a fine luglio il sole non tramonta mai.\nA inizio settembre i fjäll si tingono di rosso e arancione con i colori dell'autunno.`,
  howToGet: `Si vola su Ivalo (IVL). Dall'aeroporto ci vogliono circa 45 minuti per il paese di Inari. Ci sono voli quotidiani da Helsinki e, in inverno, anche voli diretti dal Regno Unito e dall'Europa centrale.\nA Inari serve di solito un'auto a noleggio, perché gli chalet si trovano in fondo a strade secondarie lungo il lago.\nLa stessa strada porta a nord, a Utsjoki e al confine norvegese.`,
  stayTypes: [
    'Chalet sul lago Inari per 4–6 ospiti. Riva privata, sauna a legna e, in inverno, un posto per pescare sul ghiaccio.',
    "Ville lontane dai paesi. C'è bosco in ogni direzione, e dentro ha ogni comodità.",
    "Chalet gestiti da famiglie sámi. Posti piccoli dove chi La ospita racconta volentieri dell'allevamento delle renne.",
    'Camere e chalet con tetto di vetro intorno a Inari e Ivalo. Il cielo si guarda dal letto.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Ai margini del parco nazionale Urho Kekkonen, a 50 minuti verso sud.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'La capitale della Lapponia e la prima tappa della maggior parte dei visitatori.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Un grande paese sciistico dove tutto si raggiunge a piedi.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Sulla riva orientale del lago Inari, lontano dalle luci dei paesi. Pesca, saune e uscite per l\'aurora sul lago ghiacciato.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: "A 15 minuti dall'aeroporto di Ivalo. Chalet con tetto di vetro e avvisi per l'aurora boreale tramite app." },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'A sud di Saariselkä, a circa 45 minuti dall\'aeroporto di Ivalo. Camere, chalet in tronchi e Aurora Cabins con tetto di vetro.' },
    { name: 'Tutti gli alloggi di Inari', href: HOTEL_SEARCH_FOR('it').inari, sid: 'destination_inari_all_search', note: 'Sfogli tutti gli hotel e gli chalet di Inari su Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Dall\'aeroporto di Ivalo (IVL)', detail: 'Voli da Helsinki tutto l\'anno, in inverno per esempio anche da Londra Gatwick e Parigi. Il paese di Inari è a 50 km verso nord, circa 45 minuti.' },
    { mode: 'bus', label: 'Transfer aeroporto–Inari', detail: "Prenoti in anticipo un transfer o un taxi. Il tragitto dura circa 45 minuti. Il bus dell'aeroporto va solo a Saariselkä e più a sud." },
    { mode: 'car', label: 'Taxi o transfer su prenotazione', detail: 'Circa 130–140 € dall\'aeroporto di Ivalo al paese di Inari. Per una persona sola il transfer condiviso costa meno, ma va prenotato in anticipo.' },
    { mode: 'car', label: 'Auto da Saariselkä', detail: 'Circa 50 minuti lungo la E75. Può visitare Inari in giornata da Saariselkä o dividere le notti tra i due posti.' },
  ],
  carRental: {
    href: CARS_FOR('it').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Ritiro all\'aeroporto di Ivalo (IVL)',
    blurb: '45 min fino al paese di Inari, per Nellim e gli chalet sul lago serve l\'auto',
  },
  dayPlan: [
    { day: '01', title: 'Arrivo in uno chalet sul lago', body: "Un volo a metà giornata per Ivalo e poi in auto fino al paese di Inari o a Nellim. Sauna e passeggiata sulla riva. Ci vuole circa un'ora per abituarsi al silenzio." },
    { day: '02', title: 'Siida e la cultura sámi', body: 'Mattina al museo sámi Siida e pranzo nel paese di Inari. Nel pomeriggio, pesca nel ghiaccio o una passeggiata guidata nel bosco.' },
    { day: '03', title: 'Sul lago Inari in motoslitta', body: 'Si esce sul ghiaccio del lago con una guida. L\'isola sacra di Ukonkivi si vede all\'orizzonte, ma nessuno ci sbarca. In pieno inverno fa buio già nel pomeriggio, così si torna allo chalet in tempo per l\'aurora.' },
    { day: '04', title: 'Un ultimo giorno tranquillo', body: "Una visita a un allevamento di renne, un'ultima sauna e il tragitto fino all'aeroporto di Ivalo. Se può, si fermi altri due giorni." },
  ],
  heroH1: 'Alloggi a Inari',
  seoTitle: 'Alloggi a Inari. Chalet sul lago e ville aurora',
  seoDescription: 'Dove soggiornare a Inari. Chalet in tronchi con riva privata sul lago Inari, Aurora Village e Wilderness Hotel Nellim. La capitale sámi.',
}

const nl: DestinationBody = {
  tagline: 'Het centrum van de Sámi-cultuur, een van de grootste meren van Finland en huisjes zonder buren in zicht.',
  description: `Inari is het centrum van de Sámi-cultuur in Finland en qua oppervlakte de grootste gemeente van het land. Het Inarimeer is een van de grootste meren van Finland. Het beslaat 1.083 vierkante kilometer en telt meer dan 3.300 eilanden.\n\nDe huisjes liggen ver uit elkaar. Op tien minuten rijden van het dorp kunt u al op een oever staan waar geen enkel licht te zien is. Het Sámi-museum Siida staat in het dorp, en naar het noorden gaat het landschap richting Utsjoki over in boomloze fjäll.`,
  facts: [
    { label: 'Oppervlakte van het meer', value: '1.083 km²' },
    { label: 'Eilanden in het Inarimeer', value: '3.318' },
    { label: 'Sámi-museum', value: 'Siida' },
    { label: 'Dichtst\u00ADbij\u00ADzijnde luchthaven', value: 'IVL 45 min' },
  ],
  highlights: [
    { title: 'Uw eigen oever aan het Inarimeer', body: 'De huisjes en hotels aan de oever liggen ver van elkaar. In de winter vist u door het ijs, in de zomer varen er boten langs het heilige eiland Ukonkivi. Aan land gaan mag daar niet meer.' },
    { title: 'Sámi-museum en natuurcentrum Siida', body: 'Europees Museum van het Jaar 2024. Onder één dak leert u over de geschiedenis en de talen van de Sámi en over de natuur van het noorden.' },
    { title: 'Noorderlicht boven het meer', body: 'Vanaf de oever ziet u de hemel van horizon tot horizon. In de herfst weerspiegelt het noorderlicht in het water, in de winter licht het ijs erdoor op.' },
    { title: 'Sámi-keuken', body: 'Gebakken rendier, gerookte beekridder en kruipbramen als dessert. De ingrediënten komen uit de omgeving.' },
    { title: 'Wandelen op de open fjälls', body: 'Ten noorden van Inari wordt het bos dunner en gaat het over in open fjäll. Op de routes van Kevo en Utsjoki kunt u het landschap zelfs in de zomer voor uzelf hebben.' },
    { title: "Husky's en sneeuwscooters op het ijs van het meer", body: 'In de winter gaan husky- en sneeuwscootertochten het ijs van het Inarimeer op. Op die open vlakte kunt u ver kijken.' },
  ],
  whenToGo: `Van eind augustus tot begin april kunt u bij een heldere hemel het noorderlicht zien.\nVan eind mei tot eind juli gaat de zon helemaal niet onder.\nBegin september kleurt de herfst de fjälls rood en oranje.`,
  howToGet: `Vlieg naar Ivalo (IVL). Vanaf de luchthaven is het ongeveer 45 minuten naar het dorp Inari. Er zijn dagelijks vluchten vanuit Helsinki en in de winter ook rechtstreekse vluchten vanuit het Verenigd Koninkrijk en Centraal-Europa.\nIn Inari hebt u meestal een huurauto nodig, want de huisjes liggen aan het eind van zijwegen langs het meer.\nDezelfde weg brengt u noordwaarts naar Utsjoki en de Noorse grens.`,
  stayTypes: [
    'Huisjes aan het Inarimeer voor 4–6 gasten. Een eigen oever, een houtgestookte sauna en in de winter een plek om te ijsvissen.',
    "Villa's ver van de dorpen. Aan alle kanten is er bos, en binnen hebt u alle comfort.",
    'Huisjes van Sámi-families. Kleine plekken waar uw gastheer of gastvrouw graag over de rendierhouderij vertelt.',
    'Kamers en huisjes met glazen dak rond Inari en Ivalo. U kijkt vanuit bed naar de hemel.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Aan de rand van het nationaal park Urho Kekkonen, 50 minuten naar het zuiden.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'De hoofdstad van Lapland en voor de meeste bezoekers de eerste stop.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Een groot skidorp waar alles op loopafstand ligt.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Aan de stille oostoever van het Inarimeer, ver van dorpslichten. Vissen, sauna\'s en noorderlichttochten op het ijs van het meer.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '15 minuten van de luchthaven van Ivalo. Huisjes met glazen dak en noorderlichtmeldingen via een app.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Ten zuiden van Saariselkä, ongeveer 45 minuten van de luchthaven van Ivalo. Kamers, blokhutten en Aurora Cabins met glazen dak.' },
    { name: 'Alle Inari-accommodaties', href: HOTEL_SEARCH_FOR('nl').inari, sid: 'destination_inari_all_search', note: 'Bekijk alle hotels en huisjes in Inari op Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Vanaf luchthaven Ivalo (IVL)', detail: 'Het hele jaar vluchten vanuit Helsinki, in de winter bijvoorbeeld ook vanuit Londen Gatwick en Parijs. Het dorp Inari ligt 50 km naar het noorden, ongeveer 45 minuten.' },
    { mode: 'bus', label: 'Luchthaventransfer naar Inari', detail: 'Boek vooraf een transfer of taxi. De rit duurt ongeveer 45 minuten. De luchthavenbus rijdt alleen naar Saariselkä en verder zuidelijk.' },
    { mode: 'car', label: 'Taxi of vooraf geboekte transfer', detail: 'Ongeveer € 130–140 van de luchthaven van Ivalo naar het dorp Inari. Voor één persoon is een gedeelde transfer goedkoper, maar die moet u vooraf boeken.' },
    { mode: 'car', label: 'Rijden vanuit Saariselkä', detail: 'Ongeveer 50 minuten via de E75. U kunt Inari vanuit Saariselkä op een dag bezoeken of uw nachten over de twee plaatsen verdelen.' },
  ],
  carRental: {
    href: CARS_FOR('nl').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Ophalen op luchthaven Ivalo (IVL)',
    blurb: '45 min naar het dorp Inari, voor Nellim en de huisjes aan het meer hebt u een auto nodig',
  },
  dayPlan: [
    { day: '01', title: 'Aankomst bij een huisje aan het meer', body: 'Een vlucht rond het middaguur naar Ivalo en dan met de auto naar het dorp Inari of Nellim. Sauna en een wandeling langs de oever. Het duurt ongeveer een uur voordat u aan de stilte gewend bent.' },
    { day: '02', title: 'Siida en Sámi-cultuur', body: 'De ochtend in het Sámi-museum Siida en lunch in het dorp Inari. \'s Middags ijsvissen of een boswandeling met gids.' },
    { day: '03', title: 'Met de sneeuwscooter het Inarimeer op', body: 'Ga met een gids het ijs van het meer op. Het heilige eiland Ukonkivi ligt aan de horizon, maar niemand gaat daar aan land. Midden in de winter wordt het \'s middags al donker, dus u bent ruim op tijd terug in het huisje voor het noorderlicht.' },
    { day: '04', title: 'Een rustige laatste dag', body: 'Een bezoek aan een rendierboerderij, een laatste sauna en de rit naar de luchthaven van Ivalo. Blijf nog twee dagen als u kunt.' },
  ],
  heroH1: 'Inari-accommodatie',
  seoTitle: 'Inari-accommodatie. Hutten aan het meer en aurora-villa\'s',
  seoDescription: 'Waar te verblijven in Inari. Houten hutten met privé-oever aan het Inarimeer, Aurora Village en Wilderness Hotel Nellim. De Sámi-hoofdstad.',
}

const ja: DestinationBody = {
  tagline: 'サーミ文化の中心地、フィンランド有数の大きな湖、そして隣家が見えないキャビン。',
  description: `イナリはフィンランドのサーミ文化の中心地で、面積では国内最大の自治体です。イナリ湖は国内でも有数の大きな湖で、面積は1,083平方キロメートル、島の数は3,300を超えます。\n\nキャビンどうしは遠く離れています。村から車で10分走るだけで、明かりがひとつも見えない岸辺に着くこともあります。村にはサーミ博物館Siidaがあり、北へ進むとウツヨキの方角へ木のないフェルが広がります。`,
  facts: [
    { label: '湖の面積', value: '1,083平方km' },
    { label: 'イナリ湖の島', value: '3,318島' },
    { label: 'サーミ博物館', value: 'Siida' },
    { label: '最寄り空港', value: 'IVL 45分' },
  ],
  highlights: [
    { title: 'イナリ湖に自分だけの岸辺', body: '湖岸のキャビンやホテルは、互いに遠く離れています。冬は氷に穴を開けて釣りをし、夏は船で聖なる島ウコンキヴィのそばを通ります。島への上陸は、今は認められていません。' },
    { title: 'サーミ博物館・自然センターSiida', body: '2024年に欧州年間最優秀博物館賞を受賞しました。サーミの歴史と言語、北の自然を一つの建物で学べます。' },
    { title: '湖の上に広がるオーロラ', body: '湖岸からは、地平線の端から端まで空を見渡せます。秋のオーロラは水面に映り、冬のオーロラは氷を照らします。' },
    { title: 'サーミの料理', body: 'トナカイ肉の炒め煮、北極イワナの燻製、デザートにはクラウドベリー。食材は近くでとれたものです。' },
    { title: '開けたフェルのハイキング', body: 'イナリから北へ行くと、森はまばらになり、開けたフェルへと変わります。ケヴォやウツヨキのトレイルでは、夏でも景色を独り占めできることがあります。' },
    { title: '湖の氷の上を走るハスキーとスノーモービル', body: '冬は、犬ぞりやスノーモービルでイナリ湖の氷上に出るツアーがあります。さえぎるものがなく、遠くまで見渡せます。' },
  ],
  whenToGo: `オーロラは8月下旬から4月初めまで、空が晴れていれば見られます。\n5月下旬から7月下旬までは、太陽がまったく沈みません。\n9月初めには紅葉でフェルが赤やオレンジに染まります。`,
  howToGet: `空路ならイヴァロ（IVL）へ。空港からイナリ村までは約45分です。ヘルシンキからは毎日便があり、冬にはイギリスや中央ヨーロッパからの直行便もあります。\nキャビンは湖沿いの脇道の先にあるため、イナリではたいていレンタカーが必要です。\n同じ道を北へ進むと、ウツヨキとノルウェー国境に着きます。`,
  stayTypes: [
    'イナリ湖畔にある4〜6名用のキャビン。専用の湖岸と薪サウナがあり、冬は氷に穴を開けて釣りができます。',
    '村から遠く離れたヴィラ。どの方角にも森が広がり、中は快適な設備がひととおりそろっています。',
    'サーミの家族が営むキャビン。小さな宿で、宿の人がトナカイ放牧の話を喜んで聞かせてくれます。',
    'イナリとイヴァロの周辺にある、ガラス屋根の客室とキャビン。ベッドから空を眺められます。',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'ウルホ・ケッコネン国立公園のすぐそば。南へ50分です。' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'ラップランドの中心都市で、多くの人が最初に立ち寄る街。' },
    { name: 'Levi', href: '/destinations/levi', blurb: '何でも徒歩圏内にそろう大きなスキー村。' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'イナリ湖の静かな東岸、集落の明かりから離れて。釣り、サウナ、氷上のオーロラツアー。' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'イヴァロ空港から15分。ガラス屋根のキャビンがあり、オーロラが出るとアプリで知らせてくれます。' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'サーリセルカの南にあり、イヴァロ空港から約45分。客室、ログキャビン、ガラス屋根のAurora Cabinsがあります。' },
    { name: 'イナリのすべての宿泊施設', href: HOTEL_SEARCH_FOR('ja').inari, sid: 'destination_inari_all_search', note: 'Trip.comでイナリのホテルとキャビンをすべて見られます。' },
  ],
  transport: [
    { mode: 'plane', label: 'イヴァロ空港（IVL）から', detail: 'ヘルシンキからは通年、冬はロンドン（ガトウィック）やパリなどからも便があります。イナリ村は北へ50km、約45分です。' },
    { mode: 'bus', label: 'イナリへの空港送迎', detail: '送迎またはタクシーを事前に予約してください。所要時間は約45分です。空港バスはサーリセルカとその南の方面だけを走ります。' },
    { mode: 'car', label: 'タクシーまたは事前予約送迎', detail: 'イヴァロ空港からイナリ村まで約130〜140ユーロ。一人なら乗り合いの送迎のほうが安く済みますが、事前の予約が必要です。' },
    { mode: 'car', label: 'サーリセルカから車で', detail: 'E75号線で約50分です。サーリセルカから日帰りで訪れることも、二つの場所に分けて泊まることもできます。' },
  ],
  carRental: {
    href: CARS_FOR('ja').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'イヴァロ空港（IVL）で受け取り',
    blurb: 'イナリ村まで45分、ネリムや湖畔のコテージへは車が必要です',
  },
  dayPlan: [
    { day: '01', title: '湖畔のキャビンに到着', body: '昼の便でイヴァロに着き、車でイナリ村かネリムへ。サウナに入り、湖岸を歩きます。静けさに慣れるまで1時間ほどかかります。' },
    { day: '02', title: 'Siidaとサーミ文化', body: '午前はサーミ博物館Siidaを見学し、イナリ村で昼食をとります。午後は氷釣りか、ガイドと歩く森の散策へ。' },
    { day: '03', title: 'スノーモービルでイナリ湖へ', body: 'ガイドと一緒に、凍った湖の上へ出かけます。聖なる島ウコンキヴィが遠くに見えますが、島には上陸しません。真冬は午後のうちに暗くなるので、余裕をもってキャビンに戻り、オーロラを待てます。' },
    { day: '04', title: 'ゆっくり過ごす最終日', body: 'トナカイ農場を訪れ、最後のサウナに入り、車でイヴァロ空港へ。できれば、あと2日滞在を延ばしてください。' },
  ],
  heroH1: 'イナリの宿泊',
  seoTitle: 'イナリの宿泊｜湖畔キャビン&オーロラ・ヴィラ',
  seoDescription: 'フィンランド領ラップランド・イナリでの宿選び。専用の湖岸をもつイナリ湖畔のログキャビン、Aurora Village、ウィルダネスホテル・ネリム。サーミ文化の中心。',
}

const es: DestinationBody = {
  tagline: 'El centro de la cultura sami, uno de los lagos más grandes de Finlandia y cabañas sin vecinos a la vista.',
  description: `Inari es el centro de la cultura sami en Finlandia y el municipio más extenso del país. El lago Inari es uno de los más grandes de Finlandia. Ocupa 1.083 kilómetros cuadrados y tiene más de 3.300 islas.

Las cabañas están lejos unas de otras. A diez minutos en coche del pueblo puede haber una orilla desde la que no se ve ni una sola luz. El museo sami Siida está en el pueblo, y hacia el norte el paisaje se abre en fjäll sin árboles, en dirección a Utsjoki.`,
  facts: [
    { label: 'Tamaño del lago', value: '1.083 km²' },
    { label: 'Islas del lago Inari', value: '3.318' },
    { label: 'Museo sami', value: 'Siida' },
    { label: 'Aeropuerto más cercano', value: 'IVL 45 min' },
  ],
  highlights: [
    { title: 'Su propia orilla en el lago Inari', body: 'Las cabañas y los hoteles de la orilla están lejos unos de otros. En invierno se pesca en el hielo y en verano los barcos pasan junto a la isla sagrada de Ukonkivi. Ya no está permitido desembarcar en ella.' },
    { title: 'Museo sami y centro de naturaleza Siida', body: 'Museo Europeo del Año 2024. Bajo un mismo techo se descubren la historia y las lenguas sami y la naturaleza del norte.' },
    { title: 'Auroras boreales sobre el lago', body: 'Desde la orilla se ve el cielo de un horizonte a otro. En otoño las auroras se reflejan en el agua y en invierno iluminan el hielo.' },
    { title: 'Cocina sami', body: 'Reno salteado, trucha alpina ahumada y moras árticas de postre. Los ingredientes son de los alrededores.' },
    { title: 'Senderismo en los fjäll abiertos', body: 'Al norte de Inari el bosque se va aclarando hasta dar paso al fjäll abierto. En los senderos de Kevo y Utsjoki puede tener el paisaje para usted solo incluso en verano.' },
    { title: 'Huskies y motonieves sobre el hielo del lago', body: 'En invierno se organizan salidas con huskys y en motonieve por el hielo del lago Inari. En ese espacio abierto se ve muy lejos.' },
  ],
  whenToGo: `Las auroras boreales se ven de finales de agosto a principios de abril, cuando el cielo está despejado.\nDe finales de mayo a finales de julio el sol no se pone en ningún momento.\nA principios de septiembre los fjäll se tiñen de rojo y naranja con los colores del otoño.`,
  howToGet: `Vuele a Ivalo (IVL). El pueblo de Inari está a unos 45 minutos del aeropuerto. Hay vuelos diarios desde Helsinki y, en invierno, también directos desde el Reino Unido y Europa central.\nEn Inari casi siempre hace falta un coche de alquiler, porque las cabañas están al final de caminos secundarios junto al lago.\nLa misma carretera lleva hacia el norte hasta Utsjoki y la frontera con Noruega.`,
  stayTypes: [
    'Cabañas junto al lago Inari para 4–6 huéspedes. Orilla privada, sauna de leña y, en invierno, un sitio para pescar en el hielo.',
    'Villas lejos de los pueblos. Hay bosque en todas direcciones, y dentro tiene todas las comodidades.',
    'Cabañas llevadas por familias sami. Lugares pequeños donde los anfitriones le hablan con gusto del pastoreo de renos.',
    'Habitaciones y cabañas con techo de cristal en torno a Inari e Ivalo. El cielo se mira desde la cama.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Al borde del Parque Nacional Urho Kekkonen, a 50 minutos al sur.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'La capital de Laponia y la primera parada de casi todos los visitantes.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Un gran pueblo de esquí donde a todo se llega a pie.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'En la tranquila orilla oriental del lago Inari, lejos de las luces de los pueblos. Pesca, saunas y salidas de auroras sobre el hielo del lago.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'A 15 minutos del aeropuerto de Ivalo. Cabañas con techo de cristal y avisos de auroras boreales a través de una app.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Al sur de Saariselkä, a unos 45 minutos del aeropuerto de Ivalo. Habitaciones, cabañas de troncos y Aurora Cabins con techo de cristal.' },
    { name: 'Todos los alojamientos de Inari', href: HOTEL_SEARCH_FOR('es').inari, sid: 'destination_inari_all_search', note: 'Consulte todos los hoteles y cabañas de Inari en Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Desde el aeropuerto de Ivalo (IVL)', detail: 'Vuelos desde Helsinki todo el año y, en invierno, también desde Londres-Gatwick y París, por ejemplo. El pueblo de Inari está a 50 km al norte, unos 45 minutos.' },
    { mode: 'bus', label: 'Traslado del aeropuerto a Inari', detail: 'Reserve con antelación un traslado o un taxi. El trayecto dura unos 45 minutos. El autobús del aeropuerto solo va a Saariselkä y más al sur.' },
    { mode: 'car', label: 'Taxi o traslado reservado', detail: 'Unos 130–140 € del aeropuerto de Ivalo al pueblo de Inari. Para una sola persona el traslado compartido sale más barato, pero hay que reservarlo con antelación.' },
    { mode: 'car', label: 'En coche desde Saariselkä', detail: 'Unos 50 minutos por la E75. Puede visitar Inari en una excursión de un día desde Saariselkä o repartir las noches entre los dos lugares.' },
  ],
  carRental: {
    href: CARS_FOR('es').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Recogida en el aeropuerto de Ivalo (IVL)',
    blurb: '45 min al pueblo de Inari, para Nellim y las cabañas del lago necesita coche',
  },
  dayPlan: [
    { day: '01', title: 'Llegada a una cabaña junto al lago', body: 'Un vuelo a mediodía a Ivalo y luego en coche al pueblo de Inari o a Nellim. Sauna y un paseo por la orilla. Se tarda más o menos una hora en acostumbrarse al silencio.' },
    { day: '02', title: 'Siida y la cultura sami', body: 'Mañana en el museo sami Siida y comida en el pueblo de Inari. Por la tarde, pesca en el hielo o un paseo guiado por el bosque.' },
    { day: '03', title: 'En motonieve por el lago Inari', body: 'Salga al hielo del lago con un guía. La isla sagrada de Ukonkivi se ve en el horizonte, pero nadie desembarca en ella. En pleno invierno oscurece ya por la tarde, así que vuelve a la cabaña con tiempo de sobra para las auroras.' },
    { day: '04', title: 'Un último día tranquilo', body: 'Una visita a una granja de renos, una última sauna y el trayecto al aeropuerto de Ivalo. Si puede, quédese dos días más.' },
  ],
  heroH1: 'Alojamiento en Inari',
  seoTitle: 'Alojamiento en Inari. Cabañas junto al lago y villas aurora',
  seoDescription: 'Dónde alojarse en Inari. Cabañas de troncos con orilla privada en el lago Inari, Aurora Village y Wilderness Hotel Nellim. La capital sami.',
}

const ptBR: DestinationBody = {
  tagline: 'O centro da cultura sámi, um dos maiores lagos da Finlândia e cabanas sem nenhum vizinho à vista.',
  description: `Inari é o centro da cultura sámi na Finlândia e o maior município do país em área. O lago Inari é um dos maiores lagos da Finlândia. Tem 1.083 quilômetros quadrados e mais de 3.300 ilhas.\n\nAs cabanas ficam longe umas das outras. Dez minutos de carro a partir do vilarejo podem levar você a uma margem de onde não se vê nenhuma luz. O museu sámi Siida fica no vilarejo e, ao norte, a paisagem se abre em fjäll sem árvores na direção de Utsjoki.`,
  facts: [
    { label: 'Tamanho do lago', value: '1.083 km²' },
    { label: 'Ilhas do Lago Inari', value: '3.318' },
    { label: 'Museu sámi', value: 'Siida' },
    { label: 'Aeroporto mais próximo', value: 'IVL 45 min' },
  ],
  highlights: [
    { title: 'Uma margem só sua no Lago Inari', body: 'As cabanas e os hotéis da margem ficam longe uns dos outros. No inverno você pesca no gelo e, no verão, os barcos passam pela ilha sagrada Ukonkivi. O desembarque na ilha não é mais permitido.' },
    { title: 'Museu sámi e centro de natureza Siida', body: 'Museu Europeu do Ano em 2024. No mesmo prédio você conhece a história e as línguas dos sámi e a natureza do norte.' },
    { title: 'Aurora boreal sobre o lago', body: 'Da margem você vê o céu de um horizonte ao outro. No outono a aurora se reflete na água e, no inverno, ilumina o gelo.' },
    { title: 'Comida sámi', body: 'Rena salteada, truta-ártica defumada e amoras-árticas de sobremesa. Os ingredientes vêm da região.' },
    { title: 'Caminhadas no fjäll aberto', body: 'Ao norte de Inari, a floresta vai rareando até virar fjäll aberto. Nas trilhas de Kevo e Utsjoki, mesmo no verão, dá para ter a paisagem só para você.' },
    { title: 'Huskies e snowmobiles no gelo do lago', body: 'No inverno há passeios com huskies e de snowmobile no gelo do Lago Inari. Em espaço aberto, a vista vai longe.' },
  ],
  whenToGo: `A aurora boreal pode ser vista do fim de agosto ao início de abril, com céu limpo.\nDo fim de maio ao fim de julho, o sol não se põe em momento algum.\nNo início de setembro, os fjäll ficam vermelhos e alaranjados com as cores do outono.`,
  howToGet: `Voe até Ivalo (IVL). Do aeroporto, são cerca de 45 minutos até o vilarejo de Inari. Há voos diários de Helsinque e, no inverno, também voos diretos do Reino Unido e da Europa Central.\nEm Inari, em geral é preciso alugar um carro, porque as cabanas ficam no fim de estradas secundárias à beira do lago.\nA mesma estrada leva para o norte, até Utsjoki e a fronteira com a Noruega.`,
  stayTypes: [
    'Cabanas à beira do lago Inari para 4–6 hóspedes. Margem privativa, sauna a lenha e, no inverno, um lugar para pescar no gelo.',
    'Villas longe dos vilarejos. Há floresta em todas as direções, e dentro você tem todo o conforto.',
    'Cabanas de famílias sámi. Lugares pequenos onde os anfitriões gostam de contar sobre a criação de renas.',
    'Quartos e cabanas com teto de vidro em torno de Inari e Ivalo. Você observa o céu da cama.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Na borda do Parque Nacional Urho Kekkonen, 50 minutos ao sul.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'A capital da Lapônia e a primeira parada da maioria dos visitantes.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Um grande vilarejo de esqui onde tudo se faz a pé.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Na tranquila margem leste do Lago Inari, longe das luzes dos vilarejos. Pesca, saunas e passeios de aurora sobre o gelo do lago.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'A 15 minutos do aeroporto de Ivalo. Cabanas com teto de vidro e alertas de aurora boreal por aplicativo.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Ao sul de Saariselkä, a cerca de 45 minutos do aeroporto de Ivalo. Quartos, cabanas de tronco e Aurora Cabins com teto de vidro.' },
    { name: 'Todas as hospedagens de Inari', href: HOTEL_SEARCH_FOR('pt-BR').inari, sid: 'destination_inari_all_search', note: 'Veja todos os hotéis e cabanas de Inari no Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Do Aeroporto de Ivalo (IVL)', detail: 'Voos de Helsinque o ano todo e, no inverno, também de Londres (Gatwick) e Paris, por exemplo. O vilarejo de Inari fica 50 km ao norte, cerca de 45 minutos.' },
    { mode: 'bus', label: 'Transfer do aeroporto até Inari', detail: 'Reserve um traslado ou táxi com antecedência. O trajeto leva cerca de 45 minutos. O ônibus do aeroporto só vai a Saariselkä e mais ao sul.' },
    { mode: 'car', label: 'Táxi ou traslado pré-agendado', detail: 'Cerca de € 130–140 do aeroporto de Ivalo até a vila de Inari. Para uma pessoa só, o traslado compartilhado sai mais barato, mas é preciso reservar com antecedência.' },
    { mode: 'car', label: 'De carro a partir de Saariselkä', detail: 'Cerca de 50 minutos pela E75. Você pode visitar Inari num bate-volta saindo de Saariselkä ou dividir as noites entre os dois lugares.' },
  ],
  carRental: {
    href: CARS_FOR('pt-BR').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Retirada no Aeroporto de Ivalo (IVL)',
    blurb: '45 min até o vilarejo de Inari, para Nellim e as cabanas do lago você precisa de carro',
  },
  dayPlan: [
    { day: '01', title: 'Chegada a uma cabana à beira do lago', body: 'Um voo por volta do meio-dia para Ivalo e depois de carro até o vilarejo de Inari ou Nellim. Sauna e uma caminhada na margem. Leva cerca de uma hora para se acostumar ao silêncio.' },
    { day: '02', title: 'Siida e cultura sámi', body: 'Manhã no museu sámi Siida e almoço na vila de Inari. À tarde, pesca no gelo ou caminhada guiada pela floresta.' },
    { day: '03', title: 'De snowmobile pelo lago Inari', body: 'Saia com um guia pelo gelo do lago. A ilha sagrada Ukonkivi aparece no horizonte, mas ninguém desembarca nela. No auge do inverno escurece ainda à tarde, então você volta à cabana com tempo de sobra para a aurora.' },
    { day: '04', title: 'Um último dia sem pressa', body: 'Uma visita a uma fazenda de renas, uma última sauna e o caminho até o aeroporto de Ivalo. Se puder, fique mais dois dias.' },
  ],
  heroH1: 'Hospedagem em Inari',
  seoTitle: 'Hospedagem em Inari. Cabanas à beira do lago e vilas aurora',
  seoDescription: 'Onde ficar em Inari. Cabanas de tronco com margem privativa no Lago Inari, Aurora Village e Wilderness Hotel Nellim. A capital sámi.',
}

const zhCN: DestinationBody = {
  tagline: '薩米文化的中心、芬蘭數一數二的大湖，還有看不見鄰居的小屋。',
  description: `伊納里是芬蘭薩米文化的中心，也是全國面積最大的市鎮。伊納里湖是芬蘭最大的湖泊之一，面積1,083平方公里，湖中島嶼超過3,300座。

這裡的小屋彼此相距很遠。從村裡開車十分鐘，就可能來到看不見一點燈光的湖岸。薩米博物館Siida就在村裡，往北朝烏茨約基走，景色逐漸轉為沒有樹木的開闊山地。`,
  facts: [
    { label: '湖面面積', value: '1,083平方公里' },
    { label: '伊納里湖島嶼', value: '3,318座' },
    { label: '薩米博物館', value: 'Siida' },
    { label: '最近機場', value: 'IVL 45分鐘' },
  ],
  highlights: [
    { title: '伊納里湖的專屬湖岸', body: '湖岸的小屋和飯店彼此相距很遠。冬天在冰上垂釣，夏天搭船經過神聖的Ukonkivi島。現在已不允許登島。' },
    { title: '薩米博物館與自然中心Siida', body: '2024年歐洲年度博物館。在同一棟建築裡，就能認識薩米人的歷史、語言和北方的自然。' },
    { title: '湖面上方的極光', body: '站在湖岸，可以看到從一側地平線延伸到另一側的天空。秋天，極光倒映在水中。冬天，極光照亮冰面。' },
    { title: '薩米料理', body: '炒馴鹿肉、煙燻北極紅點鮭，甜點是雲莓。食材都來自附近。' },
    { title: '開闊山地健行', body: '從伊納里往北，森林漸漸稀疏，變成開闊的山地。在Kevo和烏茨約基的步道上，即使是夏天，也可能獨享整片風景。' },
    { title: '湖冰上的哈士奇和雪上摩托車', body: '冬天可以參加哈士奇雪橇或雪上摩托車行程，前往伊納里湖的冰面。湖上開闊，視野很遠。' },
  ],
  whenToGo: `8月下旬至4月初，天空晴朗時看得到極光。\n從5月下旬到7月下旬，太陽完全不落。\n9月初的秋色讓群山轉為紅色和橙色。`,
  howToGet: `搭機前往伊瓦洛（IVL）。從機場到伊納里村約45分鐘。每天都有赫爾辛基航班，冬季還有來自英國和中歐的直飛航班。
在伊納里通常需要租車，因為小屋都在湖邊小路的盡頭。
沿同一條公路往北，可以到烏茨約基和挪威邊境。`,
  stayTypes: [
    '伊納里湖畔的小屋，可住4–6人。有私人湖岸和柴燒桑拿，冬天還有冰釣的地方。',
    '遠離村莊的別墅。四面八方都是森林，室內設備一應俱全。',
    '薩米家庭經營的小屋。地方不大，主人很樂意跟您聊馴鹿放牧。',
    '伊納里和伊瓦洛周邊的玻璃屋頂客房與小屋。躺在床上就能看天空。',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '位於烏爾霍·凱科寧國家公園邊緣，往南50分鐘。' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '拉普蘭首府，也是多數旅客的第一站。' },
    { name: 'Levi', href: '/destinations/levi', blurb: '大型滑雪村，去哪裡都走路就到。' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: '位於伊納里湖靜謐的東岸，遠離村鎮燈光。冰湖上的垂釣、桑拿與極光之旅。' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '距伊瓦洛機場15分鐘。玻璃屋頂小屋，出現極光時會透過App通知。' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: '位於薩利色爾卡以南，距伊瓦洛機場約45分鐘。有客房、原木小屋和玻璃屋頂的Aurora Cabins。' },
    { name: '伊納里全部住宿', href: HOTEL_SEARCH_FOR('zh-CN').inari, sid: 'destination_inari_all_search', note: '在Trip.com瀏覽伊納里的所有飯店與小屋。' },
  ],
  transport: [
    { mode: 'plane', label: '從伊瓦洛機場(IVL)出發', detail: '全年都有赫爾辛基航班，冬季還有倫敦蓋特威克、巴黎等地的航班。往北50公里就是伊納里村，約45分鐘。' },
    { mode: 'bus', label: '機場至伊納里接駁', detail: '請事先預訂接送或計程車。車程約45分鐘。機場巴士只開往薩利色爾卡及更南邊的地方。' },
    { mode: 'car', label: '計程車或預訂接送', detail: '從伊瓦洛機場到伊納里村約130–140歐元。一個人搭共乘接駁比較便宜，但必須事先預約。' },
    { mode: 'car', label: '從薩利色爾卡自駕', detail: '沿E75約50分鐘。您可以從薩利色爾卡當天來回伊納里，也可以在兩地各住幾晚。' },
  ],
  carRental: {
    href: CARS_FOR('zh-CN').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: '伊瓦洛機場(IVL)取車',
    blurb: '到伊納里村45分鐘，前往Nellim和湖畔小屋需要開車',
  },
  dayPlan: [
    { day: '01', title: '抵達湖畔小屋', body: '搭中午的班機到伊瓦洛，再開車到伊納里村或Nellim。洗桑拿，到湖邊走走。大約一小時後，就會習慣這份安靜。' },
    { day: '02', title: 'Siida與薩米文化', body: '上午參觀薩米博物館Siida，在伊納里村吃午餐。下午冰釣，或跟著導遊到森林散步。' },
    { day: '03', title: '騎雪上摩托車到伊納里湖上', body: '跟著導遊走上結冰的湖面。神聖的Ukonkivi島就在遠方的地平線上，但不會登島。隆冬時節下午就天黑，您可以從容回到小屋，等待極光。' },
    { day: '04', title: '悠閒的最後一天', body: '參觀馴鹿農場，洗最後一次桑拿，再開車到伊瓦洛機場。可以的話，請再多留兩天。' },
  ],
  heroH1: '伊納里住宿',
  seoTitle: '伊納里住宿，湖畔小木屋與極光別墅',
  seoDescription: '芬蘭拉普蘭伊納里住宿指南。擁有私人湖岸的伊納里湖畔原木小屋、Aurora Village與Wilderness Hotel Nellim。薩米文化首府、暗空。',
}

const sv: DestinationBody = {
  tagline: 'Centrum för den samiska kulturen, en av Finlands största sjöar och stugor utan en granne i sikte.',
  description: `Inari är centrum för den samiska kulturen i Finland och landets största kommun till ytan. Inarisjön är en av Finlands största sjöar. Den är 1 083 kvadratkilometer stor och har över 3 300 öar.\n\nStugorna ligger långt från varandra. Tio minuter med bil från byn kan du stå på en strand där du inte ser ett enda ljus. I byn finns samemuseet Siida, och norrut mot Utsjoki övergår landskapet i kalfjäll.`,
  facts: [
    { label: 'Sjöns yta', value: '1 083 km²' },
    { label: 'Öar i Inarisjön', value: '3 318' },
    { label: 'Samiskt museum', value: 'Siida' },
    { label: 'Närmaste flygplats', value: 'IVL 45 min' },
  ],
  highlights: [
    { title: 'Egen strand vid Inarisjön', body: 'Stugorna och hotellen vid stranden ligger långt från varandra. På vintern pimplar du genom isen, och på sommaren går båtar förbi den heliga ön Ukonkivi. Det är inte längre tillåtet att gå i land på ön.' },
    { title: 'Samemuseet och naturcentret Siida', body: 'Årets europeiska museum 2024. Under samma tak får du veta mer om samernas historia och språk och om naturen i norr.' },
    { title: 'Norrsken över sjön', body: 'Från stranden ser du himlen från horisont till horisont. På hösten speglas norrskenet i vattnet, och på vintern lyser det upp isen.' },
    { title: 'Samisk mat', body: 'Renskav, rökt röding och hjortron till efterrätt. Råvarorna kommer från trakten.' },
    { title: 'Vandring på kalfjället', body: 'Norr om Inari glesnar skogen och övergår i kalfjäll. På lederna i Kevo och Utsjoki kan du ha landskapet för dig själv även på sommaren.' },
    { title: 'Huskyer och snöskotrar på sjöisen', body: 'På vintern går det turer med hundspann och snöskoter ut på Inarisjöns is. Ute på det öppna ser du långt.' },
  ],
  whenToGo: `Från slutet av augusti till början av april kan du se norrsken när himlen är klar.\nFrån slutet av maj till slutet av juli går solen inte ner alls.\nI början av september blir fjällen röda och orange av höstfärgerna.`,
  howToGet: `Flyg till Ivalo (IVL). Från flygplatsen är det ungefär 45 minuter till Inari by. Det går flyg från Helsingfors varje dag, och på vintern även direktflyg från Storbritannien och Centraleuropa.\nI Inari behöver du oftast en hyrbil, för stugorna ligger i slutet av sidovägar längs sjön.\nSamma väg leder norrut till Utsjoki och norska gränsen.`,
  stayTypes: [
    'Stugor vid Inarisjön för 4–6 gäster. Egen strand, vedeldad bastu och på vintern en plats att pimpla på.',
    'Villor långt från byarna. Det är skog åt alla håll, och inne finns alla bekvämligheter.',
    'Stugor som drivs av samiska familjer. Små ställen där värdfolket gärna berättar om renskötseln.',
    'Rum och stugor med glastak runt Inari och Ivalo. Du ser himlen från sängen.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'I utkanten av Urho Kekkonens nationalpark, 50 minuter söderut.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapplands huvudstad och första stoppet för de flesta.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'En stor skidby där allt ligger på gångavstånd.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Vid Inarisjöns stilla östra strand, långt från byarnas ljus. Fiske, bastur och norrskensturer ute på sjöisen.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '15 minuter från Ivalo flygplats. Stugor med glastak och norrskenslarm via en app.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Söder om Saariselkä, ungefär 45 minuter från Ivalo flygplats. Rum, timmerstugor och Aurora Cabins med glastak.' },
    { name: 'Alla boenden i Inari', href: HOTEL_SEARCH_FOR('sv').inari, sid: 'destination_inari_all_search', note: 'Se alla hotell och stugor i Inari på Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Från Ivalo flygplats (IVL)', detail: 'Flyg från Helsingfors året runt, på vintern även från till exempel London Gatwick och Paris. Inari by ligger 50 km norrut, ungefär 45 minuter.' },
    { mode: 'bus', label: 'Flygplatstransfer till Inari', detail: 'Boka transfer eller taxi i förväg. Resan tar ungefär 45 minuter. Flygbussen går bara till Saariselkä och vidare söderut.' },
    { mode: 'car', label: 'Taxi eller förbokad transfer', detail: 'Cirka 130–140 € från Ivalo flygplats till Inari by. För en ensam resenär är en delad transfer billigare, men den måste bokas i förväg.' },
    { mode: 'car', label: 'Bil från Saariselkä', detail: 'Ungefär 50 minuter längs E75. Du kan besöka Inari på en dagsutflykt från Saariselkä eller dela nätterna mellan de två.' },
  ],
  carRental: {
    href: CARS_FOR('sv').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Upphämtning på Ivalo flygplats (IVL)',
    blurb: '45 min till Inari by, du behöver bil till Nellim och stugorna vid sjön',
  },
  dayPlan: [
    { day: '01', title: 'Ankomst till en stuga vid sjön', body: 'Ett flyg mitt på dagen till Ivalo och sedan bil till Inari by eller Nellim. Bastu och en promenad längs stranden. Det tar ungefär en timme att vänja sig vid tystnaden.' },
    { day: '02', title: 'Siida och samisk kultur', body: 'Förmiddag på samemuseet Siida och lunch i Inari by. På eftermiddagen blir det pimpelfiske eller en guidad promenad i skogen.' },
    { day: '03', title: 'Ut på Inarisjön med snöskoter', body: 'Ge dig ut på sjöns is med en guide. Den heliga ön Ukonkivi syns vid horisonten, men där går ingen i land. Mitt i vintern blir det mörkt redan på eftermiddagen, så du är tillbaka i stugan i god tid för norrskenet.' },
    { day: '04', title: 'En lugn sista dag', body: 'Ett besök på en rengård, en sista bastu och bilresan till Ivalo flygplats. Stanna två dagar till om du kan.' },
  ],
  heroH1: 'Boende i Inari',
  seoTitle: 'Boende i Inari. Stugor vid sjön och norrskensvillor',
  seoDescription: 'Var du ska bo i Inari, den samiska huvudorten. Timmerstugor med egen strand vid Inarisjön, Aurora Village och Wilderness Hotel Nellim.',
}

export default function Inari() {
  return (
    <DestinationPage
      slug="inari"
      name="Inari"
      hero="inari"
      seoKeywords={['inari accommodation', 'inari cabin', 'lake inari villa', 'aurora village ivalo', 'nellim wilderness hotel', 'where to stay in inari', 'sami cabin lapland', 'inarijärvi accommodation']}
      body={{ en, fi, de, ja, es, 'pt-BR': ptBR, 'zh-CN': zhCN, ko, fr, it, nl, sv }}
      highlightLinks={{
        1: { base: 'https://laplandvisit.com' },
        2: { base: 'https://laplandvibes.com', path: '/northern-lights/' },
      }}
      dayPlanStory={{
        // Hub article from our own visit 12.–14.10.2026 (Visit Inari, paid partner: the note says so in every language).
        path: '/blog/visit-inari/',
        image: '/images/ads/inarijarvi-shore-1200.webp',
        srcSet: '/images/ads/inarijarvi-shore-700.webp 700w, /images/ads/inarijarvi-shore-1200.webp 1200w',
        place: 'Inarijärvi',
        text: {
          fi: { eyebrow: 'Kävimme Inarissa lokakuussa', title: 'Lounas Ivalossa, yö Lomakylä Inarissa ja aamu Inarijärven rannalla', cta: 'Lue, miltä Inarissa tuntui', note: 'Juttu on tehty yhteistyössä Visit Inarin kanssa.' },
          en: { eyebrow: 'We visited Inari in October', title: 'Lunch in Ivalo, a night at Holiday Village Inari and a morning on Lake Inari', cta: 'Read how Inari felt', note: 'The article was made in partnership with Visit Inari.' },
          de: { eyebrow: 'Wir waren im Oktober in Inari', title: 'Mittagessen in Ivalo, eine Nacht im Holiday Village Inari und ein Morgen am Inarisee', cta: 'Lesen Sie, wie sich Inari anfühlte', note: 'Der Artikel entstand in Zusammenarbeit mit Visit Inari.' },
          ja: { eyebrow: '10月にイナリを訪ねました', title: 'イヴァロでランチ、Holiday Village Inari で一泊、イナリ湖畔の朝', cta: 'イナリで過ごした時間を読む', note: 'この記事は Visit Inari との協力で制作しました。' },
          es: { eyebrow: 'Visitamos Inari en octubre', title: 'Almuerzo en Ivalo, una noche en el Holiday Village Inari y una mañana a orillas del lago Inari', cta: 'Lea cómo fue estar en Inari', note: 'El artículo se hizo en colaboración con Visit Inari.' },
          'pt-BR': { eyebrow: 'Visitamos Inari em outubro', title: 'Almoço em Ivalo, uma noite no Holiday Village Inari e uma manhã à beira do lago Inari', cta: 'Leia como foi estar em Inari', note: 'A matéria foi feita em parceria com a Visit Inari.' },
          'zh-CN': { eyebrow: '我們十月走訪了伊納里', title: '在伊瓦洛吃午餐、在 Holiday Village Inari 住一晚，在伊納里湖畔迎接早晨', cta: '閱讀我們在伊納里的見聞', note: '本文與 Visit Inari 合作製作。' },
          ko: { eyebrow: '10월에 이나리를 다녀왔습니다', title: '이발로에서 점심, Holiday Village Inari에서 하룻밤, 이나리 호숫가의 아침', cta: '이나리에서 보낸 시간 읽기', note: '이 기사는 Visit Inari와 협력하여 제작했습니다.' },
          fr: { eyebrow: 'Nous sommes allés à Inari en octobre', title: 'Déjeuner à Ivalo, une nuit au Holiday Village Inari et un matin au bord du lac Inari', cta: 'Lire ce que nous avons vécu à Inari', note: 'L’article a été réalisé en partenariat avec Visit Inari.' },
          it: { eyebrow: 'Siamo stati a Inari a ottobre', title: 'Pranzo a Ivalo, una notte all’Holiday Village Inari e una mattina sul lago Inari', cta: 'Legga com’è stato stare a Inari', note: 'L’articolo è stato realizzato in collaborazione con Visit Inari.' },
          nl: { eyebrow: 'We waren in oktober in Inari', title: 'Lunch in Ivalo, een nacht in Holiday Village Inari en een ochtend aan het Inarimeer', cta: 'Lees hoe wij Inari beleefden', note: 'Het artikel is gemaakt in samenwerking met Visit Inari.' },
          sv: { eyebrow: 'Vi var i Inari i oktober', title: 'Lunch i Ivalo, en natt på Holiday Village Inari och en morgon vid Inarisjön', cta: 'Läs hur det kändes i Inari', note: 'Artikeln är gjord i samarbete med Visit Inari.' },
        },
      }}
    />
  )
}
