import DestinationPage, { type DestinationBody } from '../components/DestinationPage'
import { HOTEL_SEARCH_FOR, CARS_FOR } from '../lib/affiliate'

const en: DestinationBody = {
  tagline: "The heart of Sámi culture, one of Finland’s largest lakes, and cabins with no neighbours in sight.",
  description: `Inari is the centre of Sámi culture in Finland and the country’s largest municipality by area. Lake Inari is one of Finland’s largest lakes. It covers 1,083 square kilometres and has more than 3,300 islands.

The cabins are genuinely remote. A ten-minute drive from the village can take you to a shore where you do not see a single light. The Sámi museum Siida is in the village, and to the north the landscape opens into treeless fell towards Utsjoki.`,
  facts: [
    { label: 'Lake size', value: '1,083 km²' },
    { label: 'Islands in Lake Inari', value: '3,318' },
    { label: 'Sámi museum', value: 'Siida' },
    { label: 'Nearest airport', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Your own shore on Lake Inari', body: 'The cabins and hotels on the shore are far apart. In winter you fish through the ice, and in summer boats take you past the sacred island of Ukonkivi. Landing on the island is no longer allowed.' },
    { title: 'Siida Sámi museum and nature centre', body: 'European Museum of the Year 2024. Under one roof you learn about Sámi history, languages and northern nature.' },
    { title: 'Northern lights above the lake', body: 'From the shore you see the sky from one horizon to the other. In autumn the northern lights reflect in the water, and in winter they light up the ice.' },
    { title: 'Sámi food traditions', body: 'Local kitchens serve poronkäristys (sautéed reindeer), cold-smoked Arctic char, cloudberry desserts, ingredients from the land around you.' },
    { title: 'Hiking on the open fells', body: 'North of Inari the forest thins out into open fell. On the trails of Kevo and Utsjoki you can have the landscape to yourself even in summer.' },
    { title: 'Husky and snowmobile trips in winter', body: 'In winter there are husky and snowmobile trips out on the ice of Lake Inari. Out in the open you can see a long way.' },
  ],
  whenToGo: `You can see the northern lights from late August to early April. On a clear night they are often straight overhead.
From late May to late July the sun does not set at all.
In early September the fells turn red and orange with the autumn colours.`,
  howToGet: `Fly into Ivalo (IVL), 40 minutes from Inari village. There are daily flights from Helsinki, and in winter direct flights from the UK and Central Europe as well.
Rent a car, because the best cabins are on side roads along the lake and there is no bus to them.
For extended wilderness trips, the road continues to Utsjoki and the Norwegian border.`,
  stayTypes: [
    'Lakeside log cabins on Inarijärvi, 4–6 guests, private shore, wood-fired sauna, ice-fishing gear.',
    'Remote wilderness villas, an off-grid feeling with full comfort, hours of untouched forest in every direction.',
    'Sámi-family-run cabins, small, personal, often with reindeer-herding heritage and stories told by your hosts.',
    'Glass-roofed rooms and cabins around Inari and Ivalo. You watch the sky from your bed.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Gateway to the wilds of Urho Kekkonen National Park, 50 min south.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: "Lapland's capital and main arrival point." },
    { name: 'Levi', href: '/destinations/levi', blurb: 'The big ski village with a walkable centre.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'On the quiet eastern shore of Lake Inari, far from village lights. Fishing, saunas and aurora trips out on the lake ice.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '15 minutes from Ivalo airport. Glass-roofed cabins, with northern lights alerts through an app.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'South of Saariselkä, about 45 minutes from Ivalo airport. Rooms, log cabins and glass-roofed Aurora Cabins.' },
    { name: 'All Inari accommodation', href: HOTEL_SEARCH_FOR('en').inari, sid: 'destination_inari_all_search', note: 'Browse Inari properties on Sembo or Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'From Ivalo Airport (IVL)', detail: 'Direct flights from Helsinki year-round; seasonal winter routes from e.g. London Gatwick and Paris. 50 km / 40 min north to Inari village.' },
    { mode: 'bus', label: 'Airport transfer to Inari', detail: 'Pre-booked transfer or taxi from IVL (~40 min). The airport bus only runs towards Saariselkä.' },
    { mode: 'car', label: 'Taxi or pre-booked transfer', detail: 'About €130–140 from Ivalo airport to Inari village. A shared transfer is cheaper for one person, but you need to book it in advance.' },
    { mode: 'car', label: 'Drive from Saariselkä', detail: '50 min along E75. An easy day trip if you are staying in Saariselkä, and many travellers spend nights in both.' },
  ],
  carRental: {
    href: CARS_FOR('en').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Pickup at Ivalo Airport (IVL)',
    blurb: '40 min to Inari village · essential for Nellim and Lake Inari shore cabins',
  },
  dayPlan: [
    { day: '01', title: 'Arrival · lakeside cabin', body: 'IVL midday flight, drive north to Inari village or further to Nellim. Settle, sauna, lake-edge walk. The Inari quiet sets in by hour two.' },
    { day: '02', title: 'Sámi culture · Siida museum', body: 'The morning at the Sámi museum Siida and lunch in Inari village. In the afternoon, ice fishing or a guided walk in the forest.' },
    { day: '03', title: 'Lake Inari by snowmobile', body: 'Head out onto the lake ice with a guide. The sacred island of Ukonkivi is on the horizon, but nobody lands there. In midwinter it gets dark in the afternoon, so you are back at the cabin in good time for the northern lights.' },
    { day: '04', title: 'Slow departure', body: 'Reindeer farm visit, last sauna, drive back to IVL. Stay 2 days longer if you can. Inari is best without hurry.' },
  ],
  heroH1: 'Inari Accommodation',
  seoTitle: 'Inari Accommodation. Lakeside Cabins & Aurora Villas',
  seoDescription: 'Where to stay in Inari, Lapland. Lakeside log cabins with private shores on Lake Inari, Aurora Village and Wilderness Hotel Nellim. The Sámi capital.',
}

const fi: DestinationBody = {
  tagline: 'Saamelaiskulttuurin keskus, yksi Suomen suurimmista järvistä ja mökkejä, joista ei näy naapuria.',
  description: `Inari on saamelaiskulttuurin keskus ja pinta-alaltaan Suomen suurin kunta. Inarijärvi on yksi Suomen suurimmista järvistä. Sen pinta-ala on 1 083 neliökilometriä, ja siinä on yli 3 300 saarta.

Mökit ovat oikeasti syrjässä. Kymmenen minuutin ajon päässä kylästä voi olla ranta, jolta ei näy yhtään valoa. Kylässä on saamelaismuseo Siida, ja pohjoiseen Utsjoen suuntaan maisema vaihtuu avotunturiksi.`,
  facts: [
    { label: 'Järven koko', value: '1 083 km²' },
    { label: 'Saaria Inari\u00ADjärvessä', value: '3 318' },
    { label: 'Saamelais\u00ADmuseo', value: 'Siida' },
    { label: 'Lähin lentokenttä', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Oma ranta Inarijärvellä', body: 'Rannan mökit ja hotellit ovat kaukana toisistaan. Talvella pilkitään, kesällä veneretket kulkevat pyhän Ukonkiven ohi. Saarelle ei enää saa nousta maihin.' },
    { title: 'Saamelaismuseo ja luontokeskus Siida', body: 'Euroopan vuoden museo 2024. Samassa talossa kerrotaan saamelaisten historiasta, kielistä ja pohjoisen luonnosta.' },
    { title: 'Revontulet järven yllä', body: 'Järven rannalta näkee taivaan laidasta laitaan. Syksyllä revontulet heijastuvat vedestä, talvella ne valaisevat jään.' },
    { title: 'Saamelaista ruokaa', body: 'Poronkäristystä, savustettua nieriää ja hillaa jälkiruoaksi. Raaka-aineet tulevat läheltä.' },
    { title: 'Vaellusta avotunturissa', body: 'Inarista pohjoiseen metsä harvenee ja muuttuu avotunturiksi. Kevon ja Utsjoen reiteillä saa olla kesälläkin omissa oloissaan.' },
    { title: 'Huskyt ja moottorikelkat järven jäällä', body: 'Talvella järjestetään husky- ja moottorikelkkaretkiä Inarijärven jäälle. Aukealla näkee kauas.' },
  ],
  whenToGo: `Revontulia näkee elokuun lopusta huhtikuun alkuun. Selkeänä yönä ne ovat usein suoraan pään yläpuolella.
Toukokuun lopusta heinäkuun loppupuolelle aurinko ei laske lainkaan.
Syyskuun alussa on ruska, ja tunturit ovat punaisia ja oransseja.`,
  howToGet: `Lennä Ivaloon (IVL). Kentältä Inarin kylään on noin 40 minuuttia. Helsingistä lennetään joka päivä, talvella myös suoraan Britanniasta ja Keski-Euroopasta.
Vuokra-auto on Inarissa lähes välttämätön, koska mökit ovat järven rannalla sivuteiden päässä.
Samaa tietä pääsee pohjoiseen Utsjoelle ja Norjan rajalle.`,
  stayTypes: [
    'Rantamökit Inarijärvellä 4–6 hengelle. Oma ranta, puusauna ja talvella pilkkipaikka.',
    'Erämaahuvilat kaukana kylistä. Metsää joka suuntaan, mukavuuksista tinkimättä.',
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
    { mode: 'plane', label: 'Ivalon lentokentältä (IVL)', detail: 'Lentoja Helsingistä ympäri vuoden, talvella myös esimerkiksi Lontoosta (Gatwick) ja Pariisista. Inarin kylään on 50 km pohjoiseen eli 40 minuuttia.' },
    { mode: 'bus', label: 'Kenttäkuljetus Inariin', detail: 'Varaa kuljetus tai taksi etukäteen, matka kestää noin 40 minuuttia. Kenttäbussi ajaa vain Saariselälle.' },
    { mode: 'car', label: 'Taksi tai esivarattu kuljetus', detail: 'Noin 130–140 € Ivalon kentältä Inarin kylään. Yksin matkustavalle yhteiskuljetus on halvempi, mutta se pitää varata etukäteen.' },
    { mode: 'car', label: 'Ajo Saariselältä', detail: 'Noin 50 minuuttia E75-tietä. Inariin voi tehdä päiväretken Saariselältä, tai yöt voi jakaa kahteen paikkaan.' },
  ],
  carRental: {
    href: CARS_FOR('fi').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Nouto Ivalon lentokentältä (IVL)',
    blurb: '40 min Inarin kylään · tarvitset auton Nellimiin ja järven rantamökeille.',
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
  tagline: 'Das Herz der Sámi-Kultur, einer der größten Seen Finnlands und Hütten ohne Nachbarn in Sicht.',
  description: `Inari ist das Zentrum der Sámi-Kultur in Finnland und flächenmäßig die größte Gemeinde des Landes. Der Inarisee zählt zu den größten Seen Finnlands. Er ist 1.083 Quadratkilometer groß und hat mehr als 3.300 Inseln.

Die Hütten liegen wirklich abgeschieden. Zehn Autominuten vom Dorf können Sie an einem Ufer stehen, an dem kein einziges Licht zu sehen ist. Im Dorf befindet sich das Sámi-Museum Siida, und nach Norden geht die Landschaft Richtung Utsjoki in baumloses Fjäll über.`,
  facts: [
    { label: 'Seegröße', value: '1.083 km²' },
    { label: 'Inseln im Inarisee', value: '3.318' },
    { label: 'Sámi-Museum', value: 'Siida' },
    { label: 'Nächster Flughafen', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Ein eigenes Ufer am Inarisee', body: 'Die Hütten und Hotels am Ufer liegen weit auseinander. Im Winter angeln Sie durch das Eis, im Sommer fahren Boote an der heiligen Insel Ukonkivi vorbei. Die Insel darf nicht mehr betreten werden.' },
    { title: 'SIIDA Sámi-Museum und Naturzentrum', body: 'Europäisches Museum des Jahres 2024. Unter einem Dach erfahren Sie mehr über die Geschichte und die Sprachen der Sámi und über die Natur des Nordens.' },
    { title: 'Polarlichter über dem See', body: 'Vom Ufer aus sehen Sie den Himmel von Horizont zu Horizont. Im Herbst spiegeln sich die Polarlichter im Wasser, im Winter erhellen sie das Eis.' },
    { title: 'Sámi-Esstraditionen', body: 'Die Küchen der Region servieren poronkäristys (geschmortes Rentier), kaltgeräucherten Saibling und Moltebeer-Desserts, mit Zutaten aus der Natur ringsum.' },
    { title: 'Wandern im offenen Fjäll', body: 'Nördlich von Inari lichtet sich der Wald und geht in offenes Fjäll über. Auf den Wegen von Kevo und Utsjoki können Sie die Landschaft selbst im Sommer für sich allein haben.' },
    { title: 'Husky- und Schneemobiltouren im Winter', body: 'Im Winter führen Husky- und Schneemobiltouren hinaus auf das Eis des Inarisees. Draußen auf der offenen Fläche sehen Sie weit.' },
  ],
  whenToGo: `Polarlichter sehen Sie von Ende August bis Anfang April. In klaren Nächten stehen sie oft direkt über Ihnen.
Von Ende Mai bis Ende Juli geht die Sonne überhaupt nicht unter.
Anfang September färben sich die Fjälls herbstlich rot und orange.`,
  howToGet: `Fliegen Sie nach Ivalo (IVL), von dort sind es 40 Minuten bis Inari. Täglich Flüge ab Helsinki, im Winter auch Direktflüge aus Großbritannien und Mitteleuropa.
Nehmen Sie einen Mietwagen, denn die besten Hütten liegen an Nebenstraßen am Seeufer und sind nur mit dem Auto erreichbar.
Für ausgedehnte Wildnisreisen führt die Straße weiter nach Utsjoki und zur norwegischen Grenze.`,
  stayTypes: [
    'Blockhütten am Ufer des Inarisees, 4–6 Gäste, eigenes Ufer, holzbeheizte Sauna, Ausrüstung zum Eisangeln.',
    'Abgelegene Wildnis-Villen, ganz für sich und doch mit vollem Komfort, ringsum weiter, unberührter Wald.',
    'Von Sámi-Familien geführte Hütten, klein, persönlich, oft mit Rentierzucht in der Familie und Geschichten, die vor Ort erzählt werden.',
    'Zimmer und Hütten mit Glasdach rund um Inari und Ivalo. Den Himmel beobachten Sie vom Bett aus.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Tor zur Wildnis des Urho-Kekkonen-Nationalparks, 50 min südlich.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapplands Hauptstadt und Hauptankunftspunkt.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Das große Skidorf, im Zentrum ist alles zu Fuß erreichbar.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Am stillen Ostufer des Inarisees, fern der Dorflichter. Angeln, Saunen und Polarlicht-Touren auf dem Seeeis.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '15 Minuten vom Flughafen Ivalo. Hütten mit Glasdach und Polarlicht-Alarm per App.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Südlich von Saariselkä, etwa 45 Minuten vom Flughafen Ivalo. Zimmer, Blockhütten und Aurora Cabins mit Glasdach.' },
    { name: 'Alle Inari-Unterkünfte', href: HOTEL_SEARCH_FOR('de').inari, sid: 'destination_inari_all_search', note: 'Stöbern Sie in den Inari-Unterkünften bei Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ab Flughafen Ivalo (IVL)', detail: 'Direktflüge ab Helsinki ganzjährig; im Winter Saisonrouten u. a. ab London-Gatwick und Paris. 50 km / 40 min nordwärts ins Dorf Inari.' },
    { mode: 'bus', label: 'Flughafentransfer nach Inari', detail: 'Vorab gebuchter Transfer oder Taxi ab IVL (~40 min). Der Flughafenbus ohne Reservierung fährt nur Richtung Saariselkä.' },
    { mode: 'car', label: 'Taxi oder vorgebuchter Transfer', detail: 'Etwa 130–140 € vom Flughafen Ivalo ins Dorf Inari. Für eine Person ist ein Sammeltransfer günstiger, Sie müssen ihn aber im Voraus buchen.' },
    { mode: 'car', label: 'Anfahrt aus Saariselkä', detail: '50 min auf der E75. Ein leichter Tagesausflug ab Saariselkä. Viele Reisende übernachten an beiden Orten.' },
  ],
  carRental: {
    href: CARS_FOR('de').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Abholung am Flughafen Ivalo (IVL)',
    blurb: '40 min ins Dorf Inari · unverzichtbar für Nellim und Hütten am Inarisee',
  },
  dayPlan: [
    { day: '01', title: 'Landung · Seehütte', body: 'Mittagsflug nach IVL, Fahrt nordwärts ins Dorf Inari oder weiter nach Nellim. Auspacken, Sauna, Spaziergang am Ufer. Nach etwa zwei Stunden stellt sich die Ruhe von Inari ein.' },
    { day: '02', title: 'Sámi-Kultur · Siida-Museum', body: 'Den Vormittag verbringen Sie im Sámi-Museum Siida, zu Mittag essen Sie im Dorf Inari. Nachmittags geht es zum Eisangeln oder auf einen geführten Spaziergang im Wald.' },
    { day: '03', title: 'Inarisee per Schneemobil', body: 'Mit einem Guide geht es hinaus auf das Eis des Sees. Am Horizont liegt die heilige Insel Ukonkivi, betreten wird sie nicht. Mitten im Winter wird es schon am Nachmittag dunkel, Sie sind also rechtzeitig für die Polarlichter zurück in der Hütte.' },
    { day: '04', title: 'Ruhige Abreise', body: 'Besuch einer Rentierfarm, letzte Sauna, Rückfahrt nach IVL. Verlängern Sie um 2 Tage, wenn möglich, Inari belohnt Entschleunigung.' },
  ],
  heroH1: 'Inari-Unterkünfte',
  seoTitle: 'Inari-Unterkünfte. Seehütten & Polarlicht-Villen',
  seoDescription: 'Wo Sie in Inari übernachten. Blockhütten mit eigenem Ufer am Inarisee, Aurora Village und Wilderness Hotel Nellim. Die Hauptstadt der Sámi.',
}

const ko: DestinationBody = {
  tagline: '사미 문화의 중심지, 핀란드에서 손꼽히게 큰 호수, 이웃이 보이지 않는 캐빈.',
  description: `이나리는 핀란드 사미 문화의 중심지이자 면적 기준으로 핀란드에서 가장 큰 자치체입니다. 이나리 호수는 핀란드에서 손꼽히게 큰 호수로, 면적이 1,083km²이고 섬이 3,300개가 넘습니다.

이곳의 캐빈은 정말로 외딴곳에 있습니다. 마을에서 차로 10분만 가도 불빛 하나 보이지 않는 호숫가에 닿기도 합니다. 마을에는 사미 박물관 Siida가 있고, 북쪽의 Utsjoki 방면으로는 나무 없는 산지가 탁 트여 있습니다.`,
  facts: [
    { label: '호수 면적', value: '1,083 km²' },
    { label: '이나리 호수의 섬', value: '3,318개' },
    { label: '사미 박물관', value: 'Siida' },
    { label: '가장 가까운 공항', value: 'IVL 40분' },
  ],
  highlights: [
    { title: '이나리 호수, 나만의 호숫가', body: '호숫가의 캐빈과 호텔은 서로 멀리 떨어져 있습니다. 겨울에는 얼음낚시를 하고, 여름에는 배를 타고 신성한 우코 섬(Ukonkivi) 옆을 지납니다. 섬에 내리는 것은 더 이상 허용되지 않습니다.' },
    { title: 'Siida 사미 박물관과 자연센터', body: '2024년 ‘올해의 유럽 박물관’입니다. 한 건물 안에서 사미의 역사와 언어, 북쪽의 자연을 알아볼 수 있습니다.' },
    { title: '호수 위의 오로라', body: '호숫가에서는 지평선 끝에서 끝까지 하늘이 보입니다. 가을에는 오로라가 물에 비치고, 겨울에는 얼음을 환하게 밝힙니다.' },
    { title: '사미 식문화 전통', body: 'poronkäristys(볶은 순록), 차갑게 훈제한 북극 곤들매기, 클라우드베리 디저트 등. 주변 자연에서 얻은 재료가 그대로 식탁에 오릅니다.' },
    { title: '탁 트인 산지 하이킹', body: '이나리 북쪽으로 가면 숲이 점점 성글어지다가 탁 트인 산지로 바뀝니다. Kevo와 Utsjoki의 트레일에서는 여름에도 풍경을 독차지할 수 있습니다.' },
    { title: '겨울 허스키 썰매와 스노모빌', body: '겨울에는 이나리 호수의 얼음 위를 달리는 허스키 썰매와 스노모빌 투어가 있습니다. 사방이 트여 있어 멀리까지 보입니다.' },
  ],
  whenToGo: `오로라는 8월 말부터 4월 초까지 볼 수 있습니다. 맑은 밤에는 머리 바로 위에 나타날 때가 많습니다.
5월 말부터 7월 말까지는 해가 전혀 지지 않습니다.
9월 초에는 단풍이 들어 산이 붉은빛과 주황빛으로 물듭니다.`,
  howToGet: `비행기로 이발로(IVL)까지 간 뒤 공항에서 차로 40분입니다. 헬싱키에서 매일 항공편이 있고, 겨울에는 영국과 중부 유럽에서도 직항편이 다닙니다.
렌터카를 권장합니다. 가장 좋은 캐빈은 호숫가의 좁은 길을 따라 있어 개인 차량이 필요합니다.
더 긴 야생 여행을 원하시면 도로는 우츠요키와 노르웨이 국경까지 이어집니다.`,
  stayTypes: [
    '이나리 호숫가의 통나무 캐빈. 4–6인용, 전용 호반, 장작 사우나, 얼음 낚시 장비.',
    '외딴 자연 속 빌라. 오프그리드 분위기에 편의시설은 완벽하고, 사람 손이 닿지 않은 숲이 사방으로 끝없이 이어집니다.',
    '사미 가족이 운영하는 캐빈. 작고 따뜻하며, 대대로 순록을 길러 온 집이 많아 그 이야기를 직접 들을 수도 있습니다.',
    '이나리와 이발로 주변의 유리 지붕 객실과 캐빈. 침대에 누워 하늘을 봅니다.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '우르호 케코넨 국립공원의 야생으로 향하는 관문, 남쪽으로 50분.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '라플란드의 중심 도시이자 주요 도착지.' },
    { name: 'Levi', href: '/destinations/levi', blurb: '중심부를 걸어서 다닐 수 있는 큰 스키 마을.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: '이나리 호수 동쪽 기슭, 마을 불빛에서 멀리. 낚시, 사우나, 호수 얼음 위 오로라 투어.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '이발로 공항에서 15분 거리입니다. 유리 지붕 캐빈이 있고, 오로라 알림은 앱으로 받습니다.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: '사리셀카 남쪽, 이발로 공항에서 약 45분 거리입니다. 객실과 통나무 캐빈, 유리 지붕을 얹은 Aurora Cabin이 있습니다.' },
    { name: '이나리 전체 숙소', href: HOTEL_SEARCH_FOR('ko').inari, sid: 'destination_inari_all_search', note: 'Trip.com에서 이나리의 모든 숙소를 둘러보세요.' },
  ],
  transport: [
    { mode: 'plane', label: '이발로 공항(IVL)에서', detail: '헬싱키발 직항은 연중 운항, 겨울에는 런던 개트윅·파리 등 시즌 노선. 이나리 마을까지 북쪽으로 50km / 40분.' },
    { mode: 'bus', label: '이나리행 공항 교통', detail: 'IVL에서 사전 예약 트랜스퍼 또는 택시(약 40분). 예약 없이 타는 공항버스는 사리셀카 방면만 운행합니다.' },
    { mode: 'car', label: '택시 또는 사전 예약 트랜스퍼', detail: '이발로 공항에서 이나리 마을까지 약 130–140€입니다. 혼자라면 합승 트랜스퍼가 더 저렴하지만 미리 예약해야 합니다.' },
    { mode: 'car', label: '사리셀카에서 차로', detail: 'E75 도로로 50분. 사리셀카가 베이스라면 손쉬운 당일치기. 많은 여행자가 두 곳에 나누어 묵습니다.' },
  ],
  carRental: {
    href: CARS_FOR('ko').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: '이발로 공항(IVL)에서 차량 수령',
    blurb: '이나리 마을까지 40분 · Nellim과 이나리 호수 캐빈 방문에 필수',
  },
  dayPlan: [
    { day: '01', title: '도착 · 호숫가 캐빈', body: 'IVL 정오 항공편, 북쪽으로 운전해 이나리 마을 또는 Nellim까지. 짐 정리, 사우나, 호반 산책. 두 시간이면 이나리의 고요가 몸에 스며듭니다.' },
    { day: '02', title: '사미 문화 · Siida 박물관', body: '오전에는 사미 박물관 Siida를 둘러보고 이나리 마을에서 점심을 먹습니다. 오후에는 얼음낚시를 하거나 가이드와 함께 숲을 걷습니다.' },
    { day: '03', title: '이나리 호수 스노모빌 투어', body: '가이드와 함께 얼어붙은 호수 위로 나갑니다. 지평선에 신성한 우코 섬(Ukonkivi)이 보이지만 섬에는 아무도 오르지 않습니다. 한겨울에는 오후면 어두워지므로, 캐빈으로 돌아와 여유 있게 오로라를 기다릴 수 있습니다.' },
    { day: '04', title: '느긋한 출발', body: '순록 농장 방문, 마지막 사우나, 차로 IVL까지 이동. 가능하면 이틀 더 머무세요. 이나리는 천천히 볼수록 좋은 곳입니다.' },
  ],
  heroH1: '이나리 숙박',
  seoTitle: '이나리 숙박, 호숫가 캐빈과 오로라 빌라',
  seoDescription: '핀란드 라플란드 이나리 숙박 가이드. 전용 호반을 갖춘 이나리 호숫가 통나무 캐빈, Aurora Village, Wilderness Hotel Nellim. 사미 문화의 중심, 다크 스카이.',
}

const fr: DestinationBody = {
  tagline: "Le cœur de la culture sámi, l'un des plus grands lacs de Finlande et des chalets sans voisin en vue.",
  description: `Inari est le centre de la culture sámi en Finlande et la plus vaste commune du pays. Le lac Inari est l'un des plus grands lacs de Finlande. Il s'étend sur 1 083 kilomètres carrés et compte plus de 3 300 îles.

Les chalets sont vraiment isolés. À dix minutes de voiture du village, vous pouvez vous retrouver sur une rive d'où l'on ne voit pas une seule lumière. Le musée sámi Siida est au village et, vers le nord, le paysage s'ouvre sur des fjälls sans arbres en direction d'Utsjoki.`,
  facts: [
    { label: 'Surface du lac', value: '1 083 km²' },
    { label: 'Îles du lac Inari', value: '3 318' },
    { label: 'Musée sámi', value: 'Siida' },
    { label: 'Aéroport le plus proche', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Une rive rien qu\'à vous sur le lac Inari', body: 'Les chalets et les hôtels de la rive sont éloignés les uns des autres. En hiver, on pêche à travers la glace et, en été, des bateaux longent l\'île sacrée d\'Ukonkivi. Il n\'est plus permis d\'y débarquer.' },
    { title: 'Siida, musée sámi et centre de la nature', body: 'Musée européen de l\'année 2024. Sous un même toit, vous découvrez l\'histoire et les langues des Sámi ainsi que la nature du Nord.' },
    { title: 'Aurores au-dessus du lac', body: 'Depuis la rive, vous voyez le ciel d\'un horizon à l\'autre. En automne, les aurores se reflètent dans l\'eau et, en hiver, elles illuminent la glace.' },
    { title: 'Traditions culinaires sámi', body: 'Les cuisines locales proposent du poronkäristys (renne sauté), de l\'omble chevalier fumé à froid et des desserts à la mûre arctique, avec des ingrédients venus de la nature qui vous entoure.' },
    { title: 'Randonnée sur les fjälls ouverts', body: 'Au nord d\'Inari, la forêt s\'éclaircit et laisse place au fjäll ouvert. Sur les sentiers de Kevo et d\'Utsjoki, vous pouvez avoir le paysage pour vous, même en été.' },
    { title: 'Huskys et motoneige en hiver', body: 'En hiver, des sorties en traîneau de huskies et en motoneige partent sur la glace du lac Inari. Dans cet espace ouvert, la vue porte loin.' },
  ],
  whenToGo: `Vous pouvez voir des aurores de fin août à début avril. Par nuit claire, elles sont souvent juste au-dessus de votre tête.
De fin mai à fin juillet, le soleil ne se couche pas du tout.
Début septembre, l'automne colore les fjälls de rouge et d'orange.`,
  howToGet: `Vol vers Ivalo (IVL), puis 40 min de transfert. Vols quotidiens depuis Helsinki et, en hiver, vols directs depuis le Royaume-Uni et l'Europe centrale.
Louez une voiture, car les meilleurs chalets se trouvent sur de petites routes au bord du lac, accessibles uniquement en voiture.
Pour une virée plus longue dans la nature, la route continue jusqu'à Utsjoki et la frontière norvégienne.`,
  stayTypes: [
    'Chalets en rondins au bord de l\'Inarijärvi, 4 à 6 voyageurs, rive privée, sauna au bois, équipement de pêche sur glace.',
    'Villas isolées en pleine nature, loin de tout mais avec tout le confort, et une forêt vierge à perte de vue dans toutes les directions.',
    'Chalets tenus par des familles sámi, petits, personnels, souvent liés à la tradition de l\'élevage de rennes, avec des récits partagés sur place.',
    'Des chambres et des chalets à toit vitré autour d\'Inari et d\'Ivalo. Vous regardez le ciel depuis votre lit.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porte du parc national Urho Kekkonen, à 50 min au sud.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Capitale de la Laponie et principal point d\'arrivée.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Le grand village de ski avec un centre qui se parcourt à pied.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Sur la rive est du lac Inari, loin des lumières des villages. Pêche, saunas et sorties aurores sur le lac gelé.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'À 15 minutes de l\'aéroport d\'Ivalo. Des chalets à toit vitré, avec des alertes aurores via une application.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Au sud de Saariselkä, à environ 45 minutes de l\'aéroport d\'Ivalo. Des chambres, des chalets en rondins et des Aurora Cabins à toit vitré.' },
    { name: 'Tous les hébergements d\'Inari', href: HOTEL_SEARCH_FOR('fr').inari, sid: 'destination_inari_all_search', note: 'Parcourez chaque adresse d\'Inari sur Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: "Depuis l'aéroport d'Ivalo (IVL)", detail: 'Vols directs depuis Helsinki toute l\'année ; en hiver, liaisons saisonnières depuis Londres-Gatwick et Paris notamment. 50 km / 40 min vers le nord jusqu\'au village d\'Inari.' },
    { mode: 'bus', label: 'Transfert aéroport vers Inari', detail: 'Navette à réserver ou taxi depuis IVL (~40 min). Le bus sans réservation ne dessert que la direction de Saariselkä.' },
    { mode: 'car', label: 'Taxi ou transfert pré-réservé', detail: 'Environ 130 à 140 € de l\'aéroport d\'Ivalo au village d\'Inari. Pour une personne seule, un transfert partagé revient moins cher, mais il faut le réserver à l\'avance.' },
    { mode: 'car', label: 'Route depuis Saariselkä', detail: '50 min par la E75. Excursion facile à la journée depuis Saariselkä, et beaucoup de voyageurs dorment aux deux endroits.' },
  ],
  carRental: {
    href: CARS_FOR('fr').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Prise en charge à l\'aéroport d\'Ivalo (IVL)',
    blurb: '40 min jusqu\'au village d\'Inari · indispensable pour Nellim et les rives du lac',
  },
  dayPlan: [
    { day: '01', title: 'Atterrissage · chalet au bord du lac', body: 'Vol IVL en début d\'après-midi, route vers le nord jusqu\'au village d\'Inari ou plus loin vers Nellim. Installation, sauna, marche au bord de l\'eau. Le silence d\'Inari s\'installe au bout de deux heures.' },
    { day: '02', title: 'Culture sámi · musée Siida', body: 'La matinée au musée sámi Siida, puis le déjeuner au village d\'Inari. L\'après-midi, pêche sur glace ou balade guidée en forêt.' },
    { day: '03', title: 'Motoneige sur le lac Inari', body: 'Partez avec un guide sur la glace du lac. L\'île sacrée d\'Ukonkivi se dessine à l\'horizon, mais personne n\'y débarque. En plein hiver, la nuit tombe dès l\'après-midi et vous êtes de retour au chalet bien à temps pour les aurores.' },
    { day: '04', title: 'Départ tranquille', body: 'Visite d\'une ferme à rennes, dernier sauna, route retour vers IVL. Prolongez de deux jours si possible, Inari récompense la lenteur.' },
  ],
  heroH1: 'Hébergements à Inari',
  seoTitle: "Hébergements à Inari. Chalets au lac et villas aurores",
  seoDescription: 'Où loger à Inari. Chalets en rondins avec rive privée sur le lac Inari, Aurora Village et Wilderness Hotel Nellim. La capitale sámi.',
}

const it: DestinationBody = {
  tagline: 'Il cuore della cultura sámi, uno dei laghi più grandi della Finlandia e chalet senza vicini in vista.',
  description: `Inari è il centro della cultura sámi in Finlandia e il comune più esteso del Paese. Il lago Inari è uno dei più grandi della Finlandia. Copre 1.083 chilometri quadrati e conta più di 3.300 isole.

Gli chalet sono davvero isolati. A dieci minuti d'auto dal paese si può arrivare a una riva da cui non si vede nemmeno una luce. In paese c'è il museo sámi Siida, e a nord il paesaggio si apre in fjäll senza alberi, verso Utsjoki.`,
  facts: [
    { label: 'Superficie del lago', value: '1.083 km²' },
    { label: 'Isole del lago Inari', value: '3.318' },
    { label: 'Museo sámi', value: 'Siida' },
    { label: 'Aeroporto più vicino', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Una riva tutta per sé sul lago Inari', body: 'Chalet e hotel sulla riva sono lontani gli uni dagli altri. In inverno si pesca nel ghiaccio, in estate le barche passano accanto all\'isola sacra di Ukonkivi. Sbarcare sull\'isola non è più permesso.' },
    { title: 'Siida, museo sámi e centro natura', body: 'Museo europeo dell\'anno 2024. Sotto lo stesso tetto si scoprono la storia e le lingue sámi e la natura del nord.' },
    { title: 'L\'aurora sopra il lago', body: 'Dalla riva si vede il cielo da un orizzonte all\'altro. In autunno l\'aurora si riflette nell\'acqua, in inverno illumina il ghiaccio.' },
    { title: 'Tradizioni gastronomiche sámi', body: 'Le cucine locali servono poronkäristys (renna saltata), salmerino affumicato a freddo, dolci alla mora artica, ingredienti dal territorio intorno a Lei.' },
    { title: 'Escursioni sui fjäll aperti', body: 'A nord di Inari la foresta si dirada e diventa fjäll aperto. Sui sentieri di Kevo e di Utsjoki si può avere il paesaggio tutto per sé anche in estate.' },
    { title: 'Husky e motoslitta in inverno', body: 'In inverno si organizzano uscite con gli husky e in motoslitta sul ghiaccio del lago Inari. In quello spazio aperto si vede lontano.' },
  ],
  whenToGo: `L'aurora si può vedere da fine agosto a inizio aprile. Nelle notti serene è spesso proprio sopra la testa.
Da fine maggio a fine luglio il sole non tramonta mai.
A inizio settembre i fjäll si tingono di rosso e arancione con i colori dell'autunno.`,
  howToGet: `Voli per Ivalo (IVL), poi 40 min di transfer. Voli quotidiani da Helsinki e, in inverno, anche voli diretti dal Regno Unito e dall'Europa centrale.
Auto a noleggio, gli chalet migliori si trovano su strade laterali in riva al lago e richiedono mezzi propri.
Per viaggi più lunghi nella natura, la strada prosegue fino a Utsjoki e al confine norvegese.`,
  stayTypes: [
    'Chalet in tronchi sulla riva dell\'Inarijärvi, 4–6 ospiti, riva privata, sauna a legna, attrezzatura per la pesca sul ghiaccio.',
    'Ville isolate nella natura, lontano da tutto ma con ogni comfort, e foresta intatta a perdita d\'occhio in ogni direzione.',
    'Chalet gestiti da famiglie sámi, piccoli, personali, spesso legati all\'allevamento delle renne, con racconti della tradizione sul posto.',
    'Camere e chalet con tetto di vetro intorno a Inari e Ivalo. Il cielo si guarda dal letto.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porta del parco nazionale Urho Kekkonen, a 50 min verso sud.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Capitale della Lapponia e principale punto d\'arrivo.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Il grande paese sciistico con un centro che si gira a piedi.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Sulla riva orientale del lago Inari, lontano dalle luci dei paesi. Pesca, saune e uscite per l\'aurora sul lago ghiacciato.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'A 15 minuti dall\'aeroporto di Ivalo. Chalet con tetto di vetro e avvisi per l\'aurora tramite app.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'A sud di Saariselkä, a circa 45 minuti dall\'aeroporto di Ivalo. Camere, chalet in tronchi e Aurora Cabins con tetto di vetro.' },
    { name: 'Tutti gli alloggi di Inari', href: HOTEL_SEARCH_FOR('it').inari, sid: 'destination_inari_all_search', note: 'Esplori ogni struttura di Inari su Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Dall\'aeroporto di Ivalo (IVL)', detail: 'Voli diretti da Helsinki tutto l\'anno; in inverno rotte stagionali ad es. da Londra Gatwick e Parigi. 50 km / 40 min verso nord fino al paese di Inari.' },
    { mode: 'bus', label: 'Transfer aeroporto–Inari', detail: 'Navetta su prenotazione o taxi da IVL (~40 min). Il bus senza prenotazione serve solo la direzione di Saariselkä.' },
    { mode: 'car', label: 'Taxi o transfer su prenotazione', detail: 'Circa 130–140 € dall\'aeroporto di Ivalo al paese di Inari. Per una persona sola il transfer condiviso costa meno, ma va prenotato in anticipo.' },
    { mode: 'car', label: 'Auto da Saariselkä', detail: '50 min lungo la E75. Gita facile in giornata da Saariselkä, e molti viaggiatori dormono in entrambi i posti.' },
  ],
  carRental: {
    href: CARS_FOR('it').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Ritiro all\'aeroporto di Ivalo (IVL)',
    blurb: '40 min fino al paese di Inari · indispensabile per Nellim e per gli chalet in riva al lago',
  },
  dayPlan: [
    { day: '01', title: 'Atterraggio · chalet sul lago', body: 'Volo IVL a metà giornata, auto verso nord fino al paese di Inari o oltre, a Nellim. Sistemazione, sauna, passeggiata sulla riva. Dopo due ore il silenzio di Inari si fa già sentire.' },
    { day: '02', title: 'Cultura sámi · museo Siida', body: 'Mattina al museo sámi Siida e pranzo nel paese di Inari. Nel pomeriggio, pesca nel ghiaccio o una passeggiata guidata nel bosco.' },
    { day: '03', title: 'In motoslitta sul lago Inari', body: 'Si esce sul ghiaccio del lago con una guida. L\'isola sacra di Ukonkivi si vede all\'orizzonte, ma nessuno ci sbarca. In pieno inverno fa buio già nel pomeriggio, così si torna allo chalet in tempo per l\'aurora.' },
    { day: '04', title: 'Partenza con calma', body: 'Visita a una fattoria di renne, ultima sauna, ritorno verso IVL. Se può, prolunghi di due giorni, Inari premia la lentezza.' },
  ],
  heroH1: 'Alloggi a Inari',
  seoTitle: 'Alloggi a Inari. Chalet sul lago e ville aurora',
  seoDescription: 'Dove soggiornare a Inari. Chalet in tronchi con riva privata sul lago Inari, Aurora Village e Wilderness Hotel Nellim. La capitale sámi.',
}

const nl: DestinationBody = {
  tagline: 'Het hart van de Sámi-cultuur, een van de grootste meren van Finland en huisjes zonder buren in zicht.',
  description: `Inari is het centrum van de Sámi-cultuur in Finland en qua oppervlakte de grootste gemeente van het land. Het Inarimeer is een van de grootste meren van Finland. Het beslaat 1.083 vierkante kilometer en telt meer dan 3.300 eilanden.

De huisjes liggen echt afgelegen. Op tien minuten rijden van het dorp kunt u al op een oever staan waar geen enkel licht te zien is. Het Sámi-museum Siida staat in het dorp, en naar het noorden gaat het landschap richting Utsjoki over in boomloze fjäll.`,
  facts: [
    { label: 'Oppervlakte van het meer', value: '1.083 km²' },
    { label: 'Eilanden in het Inarimeer', value: '3.318' },
    { label: 'Sámi-museum', value: 'Siida' },
    { label: 'Dichtst\u00ADbij\u00ADzijnde luchthaven', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Uw eigen oever aan het Inarimeer', body: 'De huisjes en hotels aan de oever liggen ver van elkaar. In de winter vist u door het ijs, in de zomer varen er boten langs het heilige eiland Ukonkivi. Aan land gaan mag daar niet meer.' },
    { title: 'Sámi-museum en natuurcentrum Siida', body: 'Europees Museum van het Jaar 2024. Onder één dak leert u over de geschiedenis en de talen van de Sámi en over de natuur van het noorden.' },
    { title: 'Noorderlicht boven het meer', body: 'Vanaf de oever ziet u de hemel van horizon tot horizon. In de herfst weerspiegelt het noorderlicht in het water, in de winter licht het ijs erdoor op.' },
    { title: 'Sámi-eettradities', body: 'Lokale keukens serveren poronkäristys (gebakken rendier), koudgerookte beekridder, kruipbraamdesserts, ingrediënten uit het land om u heen.' },
    { title: 'Wandelen op de open fjälls', body: 'Ten noorden van Inari wordt het bos dunner en gaat het over in open fjäll. Op de routes van Kevo en Utsjoki kunt u het landschap zelfs in de zomer voor uzelf hebben.' },
    { title: 'Husky\'s en sneeuwscooter in de winter', body: 'In de winter gaan husky- en sneeuwscootertochten het ijs van het Inarimeer op. Op die open vlakte kunt u ver kijken.' },
  ],
  whenToGo: `Van eind augustus tot begin april kunt u het noorderlicht zien. In een heldere nacht staat het vaak recht boven u.
Tussen eind mei en eind juli gaat de zon helemaal niet onder.
Begin september kleurt de herfst de fjälls rood en oranje.`,
  howToGet: `Vlieg naar Ivalo (IVL), daarna 40 min transfer. Dagelijks vluchten vanuit Helsinki, in de winter ook directe vluchten vanuit het Verenigd Koninkrijk en Centraal-Europa.
Huur een auto, de mooiste huisjes liggen aan zijwegen langs de oever en zijn alleen met eigen vervoer bereikbaar.
Voor langere wildernisreizen gaat de weg verder naar Utsjoki en de Noorse grens.`,
  stayTypes: [
    'Blokhutten aan het Inarimeer, 4–6 gasten, privé-oever, houtgestookte sauna, ijsvistuig.',
    'Afgelegen wildernisvilla\'s, ver van de bewoonde wereld maar met volledig comfort, uren ongerept bos in elke richting.',
    'Huisjes van Sámi-families, klein en persoonlijk, vaak met een traditie van rendierhouderij en verhalen ter plekke.',
    'Kamers en huisjes met glazen dak rond Inari en Ivalo. U kijkt vanuit bed naar de hemel.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Poort naar de wildernis van Urho Kekkonen, 50 min zuidwaarts.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Hoofdstad van Lapland en belangrijkste aankomstpunt.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Het grote skidorp met een centrum waar alles op loopafstand ligt.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Aan de stille oostoever van het Inarimeer, ver van dorpslichten. Vissen, sauna\'s en noorderlichttochten op het ijs van het meer.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '15 minuten van de luchthaven van Ivalo. Huisjes met glazen dak en noorderlichtmeldingen via een app.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Ten zuiden van Saariselkä, ongeveer 45 minuten van de luchthaven van Ivalo. Kamers, blokhutten en Aurora Cabins met glazen dak.' },
    { name: 'Alle Inari-accommodaties', href: HOTEL_SEARCH_FOR('nl').inari, sid: 'destination_inari_all_search', note: 'Bekijk elke Inari-accommodatie op Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Vanaf luchthaven Ivalo (IVL)', detail: 'Directe vluchten vanaf Helsinki het hele jaar; in de winter seizoensroutes vanaf o.a. Londen Gatwick en Parijs. 50 km / 40 min noordwaarts naar het dorp Inari.' },
    { mode: 'bus', label: 'Luchthaventransfer naar Inari', detail: 'Vooraf geboekte shuttle of taxi vanaf IVL (~40 min). De bus zonder reservering rijdt alleen richting Saariselkä.' },
    { mode: 'car', label: 'Taxi of vooraf geboekte transfer', detail: 'Ongeveer € 130–140 van de luchthaven van Ivalo naar het dorp Inari. Voor één persoon is een gedeelde transfer goedkoper, maar die moet u vooraf boeken.' },
    { mode: 'car', label: 'Rijden vanuit Saariselkä', detail: '50 min via de E75. Eenvoudige dagtrip als Saariselkä uw uitvalsbasis is, veel reizigers overnachten in beide plaatsen.' },
  ],
  carRental: {
    href: CARS_FOR('nl').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Ophalen op luchthaven Ivalo (IVL)',
    blurb: '40 min naar het dorp Inari · onmisbaar voor Nellim en huisjes aan het Inarimeer',
  },
  dayPlan: [
    { day: '01', title: 'Aankomst · huisje aan het meer', body: 'IVL-vlucht rond het middaguur, noordwaarts naar het dorp Inari of door naar Nellim. Installeren, sauna, wandeling langs het water. Na twee uur is de Inari-stilte tot u doorgedrongen.' },
    { day: '02', title: 'Sámi-cultuur · Siida-museum', body: 'De ochtend in het Sámi-museum Siida en lunch in het dorp Inari. \'s Middags ijsvissen of een boswandeling met gids.' },
    { day: '03', title: 'Sneeuwscootertocht op het Inarimeer', body: 'Ga met een gids het ijs van het meer op. Het heilige eiland Ukonkivi ligt aan de horizon, maar niemand gaat daar aan land. Midden in de winter wordt het \'s middags al donker, dus u bent ruim op tijd terug in het huisje voor het noorderlicht.' },
    { day: '04', title: 'Rustige vertrekdag', body: 'Bezoek aan een rendierboerderij, laatste sauna, terug naar IVL. Verleng zo mogelijk met twee dagen, voor Inari moet u de tijd nemen.' },
  ],
  heroH1: 'Inari-accommodatie',
  seoTitle: 'Inari-accommodatie. Hutten aan het meer en aurora-villa\'s',
  seoDescription: 'Waar te verblijven in Inari. Houten hutten met privé-oever aan het Inarimeer, Aurora Village en Wilderness Hotel Nellim. De Sámi-hoofdstad.',
}

const ja: DestinationBody = {
  tagline: 'サーミ文化の中心地、フィンランド有数の大きな湖、そして隣家が見えないキャビン。',
  description: `イナリはフィンランドのサーミ文化の中心地で、面積では国内最大の自治体です。イナリ湖は国内でも有数の大きな湖で、面積は1,083平方km、島の数は3,300を超えます。

キャビンは本当に人里離れた場所にあります。村から車で10分走るだけで、明かりがひとつも見えない湖岸に出られることもあります。村にはサーミ博物館Siidaがあり、北のウツヨキ方面へ向かうと、木のないフェルの風景が開けます。`,
  facts: [
    { label: '湖の面積', value: '1,083平方km' },
    { label: 'イナリ湖の島', value: '3,318島' },
    { label: 'サーミ博物館', value: 'Siida' },
    { label: '最寄り空港', value: 'IVL 40分' },
  ],
  highlights: [
    { title: 'イナリ湖に自分だけの岸辺', body: '湖岸のキャビンやホテルは、互いに遠く離れています。冬は氷に穴を開けて釣りをし、夏は船で聖なる島ウコンキヴィのそばを通ります。島への上陸は、今は認められていません。' },
    { title: 'Siidaサーミ博物館・自然センター', body: '2024年に欧州年間最優秀博物館賞を受賞しました。サーミの歴史と言語、北の自然を一つの建物で学べます。' },
    { title: '湖の上に広がるオーロラ', body: '湖岸からは、地平線の端から端まで空を見渡せます。秋のオーロラは水面に映り、冬のオーロラは氷を照らします。' },
    { title: 'サーミの食文化', body: '地元のレストランでは、ポロンカリスティス（トナカイ肉の炒め煮）、北極イワナの冷燻、クラウドベリーのデザートが味わえます。どれも周囲の大地で採れた素材です。' },
    { title: '開けたフェルのハイキング', body: 'イナリから北へ行くと、森はまばらになり、開けたフェルへと変わります。ケヴォやウツヨキのトレイルでは、夏でも景色を独り占めできることがあります。' },
    { title: '冬のハスキー&スノーモービル', body: '冬は、犬ぞりやスノーモービルでイナリ湖の氷上に出るツアーがあります。さえぎるものがなく、遠くまで見渡せます。' },
  ],
  whenToGo: `オーロラは8月下旬から4月初めまで見られます。晴れた夜には、頭の真上に現れることもよくあります。
5月下旬から7月下旬までは、太陽がまったく沈みません。
9月初めにはルスカ（紅葉）が訪れ、フェルが赤やオレンジに染まります。`,
  howToGet: `飛行機でイヴァロ（IVL）へ。空港から送迎で40分です。ヘルシンキから毎日便があり、冬季にはイギリスや中央ヨーロッパからの直行便も運航します。
レンタカーがおすすめです。とっておきのキャビンは湖畔の脇道沿いにあり、車がないと行けません。
原野へさらに足を延ばすなら、道路はウツヨキとノルウェー国境まで続いています。`,
  stayTypes: [
    'イナリ湖畔のログキャビン。4〜6名、専用の湖岸、薪サウナ、氷釣り装備付き。',
    '人里離れた原野のヴィラ。オフグリッドのような雰囲気でありながら、設備は快適そのもの。どの方角にも手つかずの森がどこまでも続きます。',
    'サーミの家族が営むキャビン。小規模でアットホーム。トナカイ放牧を受け継ぐ家も多く、その場で昔ながらの話を聞けることもあります。',
    'イナリとイヴァロの周辺にある、ガラス屋根の客室とキャビン。ベッドから空を眺められます。',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '南へ50分、ウルホ・ケッコネン国立公園の原野への玄関口。' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'ラップランドの中心都市で、主要な到着拠点。' },
    { name: 'Levi', href: '/destinations/levi', blurb: '徒歩で回れる中心部のある大きなスキー村。' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'イナリ湖の静かな東岸、集落の明かりから離れて。釣り、サウナ、氷上のオーロラツアー。' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'イヴァロ空港から15分。ガラス屋根のキャビンがあり、オーロラが出るとアプリで知らせてくれます。' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'サーリセルカの南にあり、イヴァロ空港から約45分。客室、ログキャビン、ガラス屋根のAurora Cabinsがあります。' },
    { name: 'イナリのすべての宿泊施設', href: HOTEL_SEARCH_FOR('ja').inari, sid: 'destination_inari_all_search', note: 'Trip.comでイナリの全宿を閲覧できます。' },
  ],
  transport: [
    { mode: 'plane', label: 'イヴァロ空港（IVL）から', detail: 'ヘルシンキからは通年直行便。冬季はロンドン（ガトウィック）やパリなどから季節便。北へ50km / 40分でイナリ村。' },
    { mode: 'bus', label: 'イナリへの空港送迎', detail: 'IVLから事前予約の送迎またはタクシー（約40分）。予約不要の空港バスはサーリセルカ方面のみ。' },
    { mode: 'car', label: 'タクシーまたは事前予約送迎', detail: 'イヴァロ空港からイナリ村まで約130〜140ユーロ。一人なら乗り合いの送迎のほうが安く済みますが、事前の予約が必要です。' },
    { mode: 'car', label: 'サーリセルカから車で', detail: 'E75号線を50分。サーリセルカに泊まっていれば、気軽に日帰りできます。両方に泊まる旅行者も多くいます。' },
  ],
  carRental: {
    href: CARS_FOR('ja').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'イヴァロ空港（IVL）で受け取り',
    blurb: 'イナリ村まで40分・ネリムとイナリ湖畔キャビンには必須',
  },
  dayPlan: [
    { day: '01', title: '到着・湖畔キャビン', body: '昼の便でIVLに到着し、車で北へ走ってイナリ村またはネリムへ。荷をほどき、サウナに入り、湖岸を散策。2時間もすれば、イナリの静けさが身体に染みてきます。' },
    { day: '02', title: 'サーミ文化・Siida博物館', body: '午前はサーミ博物館Siidaを見学し、イナリ村で昼食をとります。午後は氷釣りか、ガイドと歩く森の散策へ。' },
    { day: '03', title: 'イナリ湖のスノーモービル', body: 'ガイドと一緒に、凍った湖の上へ出かけます。聖なる島ウコンキヴィが遠くに見えますが、島には上陸しません。真冬は午後のうちに暗くなるので、余裕をもってキャビンに戻り、オーロラを待てます。' },
    { day: '04', title: 'ゆっくり出発', body: 'トナカイ農場を訪問し、最後のサウナに入って、車でIVLへ。可能なら2日延ばしてください。イナリはゆっくり過ごすほど良さがわかります。' },
  ],
  heroH1: 'イナリの宿泊',
  seoTitle: 'イナリの宿泊｜湖畔キャビン&オーロラ・ヴィラ',
  seoDescription: 'フィンランド領ラップランド・イナリでの宿選び。専用の湖岸をもつイナリ湖畔のログキャビン、Aurora Village、ウィルダネスホテル・ネリム。サーミ文化の中心。',
}

const es: DestinationBody = {
  tagline: 'El corazón de la cultura sami, uno de los lagos más grandes de Finlandia y cabañas sin vecinos a la vista.',
  description: `Inari es el centro de la cultura sami en Finlandia y el municipio más extenso del país. El lago Inari es uno de los más grandes de Finlandia. Ocupa 1.083 kilómetros cuadrados y tiene más de 3.300 islas.

Las cabañas están realmente apartadas. A diez minutos en coche del pueblo puede haber una orilla desde la que no se ve ni una sola luz. El museo sami Siida está en el pueblo, y hacia el norte el paisaje se abre en fjäll sin árboles, en dirección a Utsjoki.`,
  facts: [
    { label: 'Tamaño del lago', value: '1.083 km²' },
    { label: 'Islas del lago Inari', value: '3.318' },
    { label: 'Museo sami', value: 'Siida' },
    { label: 'Aeropuerto más cercano', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Su propia orilla en el lago Inari', body: 'Las cabañas y los hoteles de la orilla están lejos unos de otros. En invierno se pesca en el hielo y en verano los barcos pasan junto a la isla sagrada de Ukonkivi. Ya no está permitido desembarcar en ella.' },
    { title: 'Museo sami y centro de naturaleza Siida', body: 'Museo Europeo del Año 2024. Bajo un mismo techo se descubren la historia y las lenguas sami y la naturaleza del norte.' },
    { title: 'Auroras sobre el lago', body: 'Desde la orilla se ve el cielo de un horizonte a otro. En otoño las auroras se reflejan en el agua y en invierno iluminan el hielo.' },
    { title: 'Tradiciones culinarias sami', body: 'Las cocinas locales sirven poronkäristys (reno salteado), trucha alpina ahumada en frío y postres de mora ártica, todo con ingredientes de la zona.' },
    { title: 'Senderismo en los fjäll abiertos', body: 'Al norte de Inari el bosque se va aclarando hasta dar paso al fjäll abierto. En los senderos de Kevo y Utsjoki puede tener el paisaje para usted solo incluso en verano.' },
    { title: 'Acceso a huskys y motonieves en invierno', body: 'En invierno se organizan salidas con huskys y en motonieve por el hielo del lago Inari. En ese espacio abierto se ve muy lejos.' },
  ],
  whenToGo: `Las auroras se ven de finales de agosto a principios de abril. En una noche despejada, a menudo están justo encima de la cabeza.
De finales de mayo a finales de julio el sol no se pone en ningún momento.
A principios de septiembre los fjäll se tiñen de rojo y naranja con los colores del otoño.`,
  howToGet: `Vuele a Ivalo (IVL), traslado de 40 min. Hay vuelos diarios desde Helsinki y, en invierno, también vuelos directos desde el Reino Unido y Europa central.
Alquile un coche, las mejores cabañas están en caminos secundarios junto al lago y requieren transporte propio.
Para viajes más largos por la naturaleza, la carretera continúa hasta Utsjoki y la frontera con Noruega.`,
  stayTypes: [
    'Cabañas de troncos junto al Inarijärvi, 4–6 huéspedes, orilla privada, sauna de leña, equipo para pescar en el hielo.',
    'Villas remotas en la naturaleza, sensación de estar lejos de todo sin renunciar al confort, horas de bosque virgen en cualquier dirección.',
    'Cabañas regentadas por familias sami, pequeñas y personales, a menudo con tradición de pastoreo de renos e historias contadas allí mismo.',
    'Habitaciones y cabañas con techo de cristal en torno a Inari e Ivalo. El cielo se mira desde la cama.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Puerta al Parque Nacional Urho Kekkonen, 50 min al sur.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'La capital de Laponia y principal punto de llegada.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'El gran pueblo de esquí, con un centro que se recorre a pie.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'En la tranquila orilla oriental del lago Inari, lejos de las luces de los pueblos. Pesca, saunas y salidas de auroras sobre el hielo del lago.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'A 15 minutos del aeropuerto de Ivalo. Cabañas con techo de cristal y avisos de auroras a través de una app.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Al sur de Saariselkä, a unos 45 minutos del aeropuerto de Ivalo. Habitaciones, cabañas de troncos y Aurora Cabins con techo de cristal.' },
    { name: 'Todos los alojamientos de Inari', href: HOTEL_SEARCH_FOR('es').inari, sid: 'destination_inari_all_search', note: 'Consulte todos los alojamientos de Inari en Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Desde el aeropuerto de Ivalo (IVL)', detail: 'Vuelos directos desde Helsinki todo el año; en invierno rutas estacionales desde Londres-Gatwick y París, entre otras. 50 km / 40 min al norte hasta el pueblo de Inari.' },
    { mode: 'bus', label: 'Traslado del aeropuerto a Inari', detail: 'Traslado reservado o taxi desde IVL (~40 min). El bus sin reserva solo va hacia Saariselkä.' },
    { mode: 'car', label: 'Taxi o traslado reservado', detail: 'Unos 130–140 € del aeropuerto de Ivalo al pueblo de Inari. Para una sola persona el traslado compartido sale más barato, pero hay que reservarlo con antelación.' },
    { mode: 'car', label: 'En coche desde Saariselkä', detail: '50 min por la E75. Excursión fácil si su base es Saariselkä, muchos viajeros reparten las noches entre los dos lugares.' },
  ],
  carRental: {
    href: CARS_FOR('es').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Recogida en el aeropuerto de Ivalo (IVL)',
    blurb: '40 min al pueblo de Inari · imprescindible para las cabañas de Nellim y la orilla del lago',
  },
  dayPlan: [
    { day: '01', title: 'Aterrizaje · cabaña junto al lago', body: 'Vuelo al mediodía a IVL, conducir al norte hasta el pueblo de Inari o más lejos hasta Nellim. Acomodarse, sauna, paseo por la orilla. El silencio de Inari se asienta a la segunda hora.' },
    { day: '02', title: 'Cultura sami · museo Siida', body: 'Mañana en el museo sami Siida y comida en el pueblo de Inari. Por la tarde, pesca en el hielo o un paseo guiado por el bosque.' },
    { day: '03', title: 'Motonieve en el lago Inari', body: 'Salga al hielo del lago con un guía. La isla sagrada de Ukonkivi se ve en el horizonte, pero nadie desembarca en ella. En pleno invierno oscurece ya por la tarde, así que vuelve a la cabaña con tiempo de sobra para las auroras.' },
    { day: '04', title: 'Salida pausada', body: 'Visita a una granja de renos, última sauna, vuelta a IVL. Amplíe 2 días si puede, Inari recompensa la calma.' },
  ],
  heroH1: 'Alojamiento en Inari',
  seoTitle: 'Alojamiento en Inari. Cabañas junto al lago y villas aurora',
  seoDescription: 'Dónde alojarse en Inari. Cabañas de troncos con orilla privada en el lago Inari, Aurora Village y Wilderness Hotel Nellim. La capital sami.',
}

const ptBR: DestinationBody = {
  tagline: 'O coração da cultura sámi, um dos maiores lagos da Finlândia e cabanas sem nenhum vizinho à vista.',
  description: `Inari é o centro da cultura sámi na Finlândia e o maior município do país em área. O Lago Inari é um dos maiores lagos da Finlândia. Tem 1.083 quilômetros quadrados e mais de 3.300 ilhas.

As cabanas são remotas de verdade. Dez minutos de carro a partir da vila podem levar você a uma margem de onde não se vê uma única luz. O museu sámi Siida fica na vila e, ao norte, a paisagem se abre em fjäll sem árvores na direção de Utsjoki.`,
  facts: [
    { label: 'Tamanho do lago', value: '1.083 km²' },
    { label: 'Ilhas do Lago Inari', value: '3.318' },
    { label: 'Museu sámi', value: 'Siida' },
    { label: 'Aeroporto mais próximo', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Uma margem só sua no Lago Inari', body: 'As cabanas e os hotéis da margem ficam longe uns dos outros. No inverno você pesca no gelo e, no verão, os barcos passam pela ilha sagrada Ukonkivi. O desembarque na ilha não é mais permitido.' },
    { title: 'Museu sámi e centro de natureza SIIDA', body: 'Museu Europeu do Ano em 2024. No mesmo prédio você conhece a história e as línguas dos sámi e a natureza do norte.' },
    { title: 'Aurora sobre o lago', body: 'Da margem você vê o céu de um horizonte ao outro. No outono a aurora se reflete na água e, no inverno, ilumina o gelo.' },
    { title: 'Tradições alimentares sámi', body: 'As cozinhas locais servem poronkäristys (rena salteada), truta-ártica defumada a frio e sobremesas de amora-ártica, tudo com ingredientes da região.' },
    { title: 'Caminhadas no fjäll aberto', body: 'Ao norte de Inari, a floresta vai rareando até virar fjäll aberto. Nas trilhas de Kevo e Utsjoki, mesmo no verão, dá para ter a paisagem só para você.' },
    { title: 'Acesso a huskies e snowmobile no inverno', body: 'No inverno há passeios com huskies e de snowmobile no gelo do Lago Inari. Em espaço aberto, a vista vai longe.' },
  ],
  whenToGo: `A aurora pode ser vista do fim de agosto ao início de abril. Em noites de céu limpo, muitas vezes ela está bem acima da sua cabeça.
Do fim de maio ao fim de julho, o sol não se põe em momento algum.
No início de setembro, os fjäll ficam vermelhos e alaranjados com as cores do outono.`,
  howToGet: `Voe até Ivalo (IVL), traslado de 40 min. Há voos diários de Helsinque e, no inverno, também voos diretos do Reino Unido e da Europa central.
Alugue um carro, as melhores cabanas ficam em estradas secundárias à beira do lago e exigem transporte próprio.
Para viagens prolongadas na natureza, a estrada continua até Utsjoki e a fronteira com a Noruega.`,
  stayTypes: [
    'Cabanas de tronco à beira do Inarijärvi, 4–6 hóspedes, margem privativa, sauna a lenha, equipamento para pesca no gelo.',
    'Villas remotas na natureza, sensação de estar longe de tudo com todo o conforto, horas de floresta intocada em qualquer direção.',
    'Cabanas administradas por famílias sámi, pequenas e pessoais, muitas vezes com tradição de pastoreio de renas e histórias contadas ali mesmo.',
    'Quartos e cabanas com teto de vidro em torno de Inari e Ivalo. Você observa o céu da cama.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Portal para o Parque Nacional Urho Kekkonen, 50 min ao sul.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'A capital da Lapônia e principal ponto de chegada.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'A grande vila de esqui, com um centro que se percorre a pé.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Na tranquila margem leste do Lago Inari, longe das luzes dos vilarejos. Pesca, saunas e passeios de aurora sobre o gelo do lago.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'A 15 minutos do aeroporto de Ivalo. Cabanas com teto de vidro e alertas de aurora por aplicativo.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Ao sul de Saariselkä, a cerca de 45 minutos do aeroporto de Ivalo. Quartos, cabanas de tronco e Aurora Cabins com teto de vidro.' },
    { name: 'Todas as hospedagens de Inari', href: HOTEL_SEARCH_FOR('pt-BR').inari, sid: 'destination_inari_all_search', note: 'Veja todas as hospedagens de Inari no Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Do Aeroporto de Ivalo (IVL)', detail: 'Voos diretos de Helsinque o ano todo; no inverno, rotas sazonais de Londres-Gatwick e Paris, entre outras. 50 km / 40 min ao norte até a vila de Inari.' },
    { mode: 'bus', label: 'Transfer do aeroporto até Inari', detail: 'Transfer reservado ou táxi do IVL (~40 min). O ônibus sem reserva vai apenas na direção de Saariselkä.' },
    { mode: 'car', label: 'Táxi ou traslado pré-agendado', detail: 'Cerca de € 130–140 do aeroporto de Ivalo até a vila de Inari. Para uma pessoa só, o traslado compartilhado sai mais barato, mas é preciso reservar com antecedência.' },
    { mode: 'car', label: 'De carro a partir de Saariselkä', detail: '50 min pela E75. Bate-volta fácil se sua base for Saariselkä, muitos viajantes dividem as noites entre os dois lugares.' },
  ],
  carRental: {
    href: CARS_FOR('pt-BR').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Retirada no Aeroporto de Ivalo (IVL)',
    blurb: '40 min até a vila de Inari · essencial para Nellim e cabanas à beira do Lago Inari',
  },
  dayPlan: [
    { day: '01', title: 'Pouso · cabana à beira do lago', body: 'Voo do meio-dia para IVL, dirigir ao norte até a vila de Inari ou mais adiante até Nellim. Acomodar-se, sauna, caminhada à beira do lago. O silêncio de Inari se instala já na segunda hora.' },
    { day: '02', title: 'Cultura sámi · museu Siida', body: 'Manhã no museu sámi Siida e almoço na vila de Inari. À tarde, pesca no gelo ou caminhada guiada pela floresta.' },
    { day: '03', title: 'Snowmobile no Lago Inari', body: 'Saia com um guia pelo gelo do lago. A ilha sagrada Ukonkivi aparece no horizonte, mas ninguém desembarca nela. No auge do inverno escurece ainda à tarde, então você volta à cabana com tempo de sobra para a aurora.' },
    { day: '04', title: 'Partida sem pressa', body: 'Visita a uma fazenda de renas, última sauna, retorno a IVL. Fique mais 2 dias se puder, Inari recompensa quem vai com calma.' },
  ],
  heroH1: 'Hospedagem em Inari',
  seoTitle: 'Hospedagem em Inari. Cabanas à beira do lago e vilas aurora',
  seoDescription: 'Onde ficar em Inari. Cabanas de tronco com margem privativa no Lago Inari, Aurora Village e Wilderness Hotel Nellim. A capital sámi.',
}

const zhCN: DestinationBody = {
  tagline: '薩米文化的中心、芬蘭數一數二的大湖，還有看不見鄰居的小屋。',
  description: `伊納里是芬蘭薩米文化的中心，也是全國面積最大的市鎮。伊納里湖是芬蘭最大的湖泊之一，面積1,083平方公里，湖中島嶼超過3,300座。

這裡的小屋真的很偏遠。從村裡開車十分鐘，就可能來到看不見一點燈光的湖岸。薩米博物館Siida就在村裡，往北朝烏茨約基走，景色逐漸轉為沒有樹木的開闊山地。`,
  facts: [
    { label: '湖面面積', value: '1,083平方公里' },
    { label: '伊納里湖島嶼', value: '3,318座' },
    { label: '薩米博物館', value: 'Siida' },
    { label: '最近機場', value: 'IVL 40分鐘' },
  ],
  highlights: [
    { title: '伊納里湖的專屬湖岸', body: '湖岸的小屋和飯店彼此相距很遠。冬天在冰上垂釣，夏天搭船經過神聖的Ukonkivi島。現在已不允許登島。' },
    { title: 'Siida薩米博物館與自然中心', body: '2024年歐洲年度博物館。在同一棟建築裡，就能認識薩米人的歷史、語言和北方的自然。' },
    { title: '湖面上方的極光', body: '站在湖岸，可以看到從一側地平線延伸到另一側的天空。秋天，極光倒映在水中。冬天，極光照亮冰面。' },
    { title: '薩米飲食傳統', body: '當地廚房供應poronkäristys（炒馴鹿）、冷燻北極紅點鮭、雲莓甜點。食材都來自周邊土地。' },
    { title: '開闊山地健行', body: '從伊納里往北，森林漸漸稀疏，變成開闊的山地。在Kevo和烏茨約基的步道上，即使是夏天，也可能獨享整片風景。' },
    { title: '冬季哈士奇與雪上摩托車', body: '冬天可以參加哈士奇雪橇或雪上摩托車行程，前往伊納里湖的冰面。湖上開闊，視野很遠。' },
  ],
  whenToGo: `8月下旬至4月初看得到極光。晴朗的夜晚，極光常常就在頭頂正上方。
從5月下旬到7月下旬，太陽完全不落。
9月初迎來ruska（秋色），山地轉為紅色和橙色。`,
  howToGet: `飛往伊瓦洛(IVL)，接送40分鐘。每日有赫爾辛基航班，冬季還有來自英國與中歐的直飛航班。
建議租車，最棒的小屋位於湖畔小路旁，需要自行開車前往。
若想深入荒野長途旅行，公路繼續通往烏茨約基及挪威邊境。`,
  stayTypes: [
    '伊納里湖畔的原木小屋，可住4–6人，附私人湖岸、柴燒桑拿和冰釣裝備。',
    '偏遠的荒野別墅，彷彿與世隔絕，卻舒適齊備，四周都是走上幾小時也走不完的原始森林。',
    '薩米家庭經營的小屋，小巧而親切，常承襲馴鹿放牧傳統，還能現場聽主人說故事。',
    '伊納里和伊瓦洛周邊的玻璃屋頂客房與小屋。躺在床上就能看天空。',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '通往烏爾霍·凱科寧荒野的入口，南行50分鐘。' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '拉普蘭首府，主要的抵達地點。' },
    { name: 'Levi', href: '/destinations/levi', blurb: '大型滑雪村，村中心步行就能逛遍。' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: '位於伊納里湖靜謐的東岸，遠離村鎮燈光。冰湖上的垂釣、桑拿與極光之旅。' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '距伊瓦洛機場15分鐘。玻璃屋頂小屋，出現極光時會透過App通知。' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: '位於薩利色爾卡以南，距伊瓦洛機場約45分鐘。有客房、原木小屋和玻璃屋頂的Aurora Cabins。' },
    { name: '伊納里全部住宿', href: HOTEL_SEARCH_FOR('zh-CN').inari, sid: 'destination_inari_all_search', note: '在Trip.com瀏覽伊納里所有住宿。' },
  ],
  transport: [
    { mode: 'plane', label: '從伊瓦洛機場(IVL)出發', detail: '赫爾辛基直飛全年營運；冬季有倫敦蓋特威克、巴黎等季節性航線。北行50公里 / 40分鐘抵達伊納里村。' },
    { mode: 'bus', label: '機場至伊納里接駁', detail: '從IVL搭乘預訂的接駁車或計程車（約40分鐘）。免預訂的機場巴士僅開往薩利色爾卡方向。' },
    { mode: 'car', label: '計程車或預訂接送', detail: '從伊瓦洛機場到伊納里村約130–140歐元。一個人搭共乘接駁比較便宜，但必須事先預約。' },
    { mode: 'car', label: '從薩利色爾卡自駕', detail: '沿E75行駛50分鐘。以薩利色爾卡為據點可輕鬆當日來回，許多旅客會在兩地各住幾晚。' },
  ],
  carRental: {
    href: CARS_FOR('zh-CN').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: '伊瓦洛機場(IVL)取車',
    blurb: '至伊納里村40分鐘 · 前往Nellim與伊納里湖畔小屋必須有車',
  },
  dayPlan: [
    { day: '01', title: '抵達 · 湖畔小屋', body: '中午抵達IVL，向北驅車至伊納里村或更遠的Nellim。安頓、桑拿、湖邊散步。第二個小時，伊納里的寂靜就會沉下來。' },
    { day: '02', title: '薩米文化 · Siida博物館', body: '上午參觀薩米博物館Siida，在伊納里村吃午餐。下午冰釣，或跟著導遊到森林散步。' },
    { day: '03', title: '伊納里湖雪上摩托車', body: '跟著導遊走上結冰的湖面。神聖的Ukonkivi島就在遠方的地平線上，但不會登島。隆冬時節下午就天黑，您可以從容回到小屋，等待極光。' },
    { day: '04', title: '悠閒返程', body: '馴鹿農場參觀、最後一次桑拿、驅車返回IVL。條件允許就多加兩天，伊納里值得慢慢遊。' },
  ],
  heroH1: '伊納里住宿',
  seoTitle: '伊納里住宿，湖畔小木屋與極光別墅',
  seoDescription: '芬蘭拉普蘭伊納里住宿指南。擁有私人湖岸的伊納里湖畔原木小屋、Aurora Village與Wilderness Hotel Nellim。薩米文化首府、暗空。',
}

const sv: DestinationBody = {
  tagline: 'Hjärtat av den samiska kulturen, en av Finlands största sjöar och stugor utan en granne i sikte.',
  description: `Inari är centrum för den samiska kulturen i Finland och landets största kommun till ytan. Inarisjön är en av Finlands största sjöar. Den är 1 083 kvadratkilometer stor och har över 3 300 öar.

Stugorna ligger verkligen avsides. Tio minuter med bil från byn kan du stå på en strand där du inte ser ett enda ljus. I byn finns samemuseet Siida, och norrut öppnar sig landskapet i kalfjäll mot Utsjoki.`,
  facts: [
    { label: 'Sjöns yta', value: '1 083 km²' },
    { label: 'Öar i Inarisjön', value: '3 318' },
    { label: 'Samiskt museum', value: 'Siida' },
    { label: 'Närmaste flygplats', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Egen strand vid Inarisjön', body: 'Stugorna och hotellen vid stranden ligger långt från varandra. På vintern pimplar du genom isen, och på sommaren går båtar förbi den heliga ön Ukonkivi. Det är inte längre tillåtet att gå i land på ön.' },
    { title: 'SIIDA, samiskt museum och naturum', body: 'Årets europeiska museum 2024. Under samma tak får du veta mer om samernas historia och språk och om naturen i norr.' },
    { title: 'Norrsken över sjön', body: 'Från stranden ser du himlen från horisont till horisont. På hösten speglas norrskenet i vattnet, och på vintern lyser det upp isen.' },
    { title: 'Samiska mattraditioner', body: 'Köken här serverar poronkäristys (stekt renskav), kallrökt röding och desserter på hjortron, med råvaror från naturen runt omkring.' },
    { title: 'Vandring på kalfjället', body: 'Norr om Inari glesnar skogen och övergår i kalfjäll. På lederna i Kevo och Utsjoki kan du ha landskapet för dig själv även på sommaren.' },
    { title: 'Hundspann och snöskoter på vintern', body: 'På vintern går det turer med hundspann och snöskoter ut på Inarisjöns is. Ute på det öppna ser du långt.' },
  ],
  whenToGo: `Norrsken kan du se från slutet av augusti till början av april. En klar natt är det ofta rakt ovanför dig.
Från slutet av maj till slutet av juli går solen inte ner alls.
I början av september kommer höstfärgerna, och fjällen blir röda och orange.`,
  howToGet: `Flyg till Ivalo (IVL), sedan 40 min transfer. Dagliga flyg från Helsingfors och på vintern även direktflyg från Storbritannien och Centraleuropa.
Hyr bil: de bästa stugorna ligger vid sidovägar längs sjöstranden och kräver egen transport.
För längre vildmarksresor fortsätter vägen till Utsjoki och norska gränsen.`,
  stayTypes: [
    'Timmerstugor vid Inarisjön, 4–6 gäster, egen strand, vedeldad bastu och pimpelutrustning.',
    'Avlägsna vildmarksvillor, känslan av att vara långt från allt men med full komfort, och orörd skog så långt du ser åt alla håll.',
    'Stugor som drivs av samiska familjer, små och personliga, ofta med renskötsel i släkten och berättande på plats.',
    'Rum och stugor med glastak runt Inari och Ivalo. Du ser himlen från sängen.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porten till vildmarken i Urho Kekkonens nationalpark, 50 min söderut.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapplands huvudstad och främsta ankomstort.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Den stora skidbyn, med allt på gångavstånd i centrum.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Vid Inarisjöns stilla östra strand, långt från byarnas ljus. Fiske, bastur och norrskensturer ute på sjöisen.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '15 minuter från Ivalo flygplats. Stugor med glastak och norrskenslarm via en app.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Söder om Saariselkä, ungefär 45 minuter från Ivalo flygplats. Rum, timmerstugor och Aurora Cabins med glastak.' },
    { name: 'Alla boenden i Inari', href: HOTEL_SEARCH_FOR('sv').inari, sid: 'destination_inari_all_search', note: 'Bläddra bland boenden i Inari på Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Från Ivalo flygplats (IVL)', detail: 'Direktflyg från Helsingfors året runt; vintertid säsongsrutter från bl.a. London Gatwick och Paris. 50 km / 40 min norrut till Inari by.' },
    { mode: 'bus', label: 'Flygplatstransfer till Inari', detail: 'Förbokad transfer eller taxi från IVL (~40 min). Flygbussen går bara mot Saariselkä.' },
    { mode: 'car', label: 'Taxi eller förbokad transfer', detail: 'Cirka 130–140 € från Ivalo flygplats till Inari by. För en ensam resenär är en delad transfer billigare, men den måste bokas i förväg.' },
    { mode: 'car', label: 'Bil från Saariselkä', detail: '50 min längs E75. En enkel dagsutflykt om du bor i Saariselkä, och många delar nätterna mellan orterna.' },
  ],
  carRental: {
    href: CARS_FOR('sv').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Upphämtning på Ivalo flygplats (IVL)',
    blurb: '40 min till Inari by · nödvändigt för Nellim och stugorna vid Inarisjöns strand',
  },
  dayPlan: [
    { day: '01', title: 'Landa · stuga vid sjön', body: 'Flyg till IVL mitt på dagen, kör norrut till Inari by eller vidare till Nellim. Packa upp, basta, gå en runda vid vattnet. Inaris tystnad sätter sig efter ungefär två timmar.' },
    { day: '02', title: 'Samisk kultur · museet Siida', body: 'Förmiddag på samemuseet Siida och lunch i Inari by. På eftermiddagen blir det pimpelfiske eller en guidad promenad i skogen.' },
    { day: '03', title: 'Inarisjön med snöskoter', body: 'Ge dig ut på sjöns is med en guide. Den heliga ön Ukonkivi syns vid horisonten, men där går ingen i land. Mitt i vintern blir det mörkt redan på eftermiddagen, så du är tillbaka i stugan i god tid för norrskenet.' },
    { day: '04', title: 'Långsam hemresa', body: 'Besök på en rengård, sista bastun, kör tillbaka till IVL. Lägg till 2 dagar om du kan, Inari belönar den som tar det långsamt.' },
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
      ogImage="https://laplandstays.com/og-inari.jpg"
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
