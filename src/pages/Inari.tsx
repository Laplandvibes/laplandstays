import DestinationPage, { type DestinationBody } from '../components/DestinationPage'
import { HOTEL_SEARCH_FOR, CARS_FOR } from '../lib/affiliate'

const en: DestinationBody = {
  tagline: "Sámi capital, Finland's third-largest lake, and the most remote cabins in Finnish Lapland.",
  description: `Inari is the capital of Finnish Sámi culture and the largest municipality in Finland by area. Lake Inari, Inarijärvi, is 1,040 km² dotted with 3,000 islands, the third-largest lake in the country and one of the clearest bodies of water in Europe.

This is the deep north. Cabins here are genuinely remote: a ten-minute drive from the village can put you on a shore with no other lights visible for 180° of horizon. The Siida museum in Inari village anchors Sámi heritage, and the surrounding wilderness reaches into the tundra plateaus of the Utsjoki border.`,
  facts: [
    { label: 'Lake size', value: '1,040 km²' },
    { label: 'Islands in Lake Inari', value: '3,000' },
    { label: 'Sámi museum', value: 'Siida' },
    { label: 'Nearest airport', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Lake Inari exclusivity', body: 'Properties on the lake shore are far apart by design. Private docks, ice-fishing holes in winter, summer boat cruises past the sacred island Ukonkivi (landings are no longer permitted).' },
    { title: 'Siida Sámi museum and nature centre', body: 'One of the best introductions to Sámi culture in the Nordic countries, indigenous history, language and the ecology of Sápmi, all in one building.' },
    { title: 'Aurora over open water', body: 'The lake shore gives a rare 180° unobstructed sky. In winter, aurora reflections on the frozen surface make viewing unusually dramatic.' },
    { title: 'Sámi food traditions', body: 'Local kitchens serve poronkäristys (sautéed reindeer), cold-smoked Arctic char, cloudberry desserts, ingredients from the land around you.' },
    { title: 'Tundra fjäll hiking', body: 'North of Inari the treeline thins into open Lapland fell. Summer hiking across Kevo and Utsjoki is as remote as Europe gets.' },
    { title: 'Winter husky and snowmobile access', body: 'Kennels around Inari run lake-ice sled routes on frozen Inarijärvi, wide open, no trees, unusually fast and silent.' },
  ],
  whenToGo: `Late September – early April is aurora season; at this latitude the aurora oval regularly sits directly overhead.
Late May – late July is midnight sun: the sun never sets for roughly two months.
Early September brings the short, intense ruska (autumn colour), reds and oranges across the fjäll.`,
  howToGet: `Fly into Ivalo (IVL), 40 min transfer. Direct Helsinki – Ivalo daily, seasonal charter routes from UK and Central Europe.
Rent a car, the best cabins are on lake-shore side-roads and require private transport.
For extended wilderness trips, the road continues to Utsjoki and the Norwegian border.`,
  stayTypes: [
    'Lakeside log cabins on Inarijärvi, 4–6 guests, private shore, wood-fired sauna, ice-fishing gear.',
    'Remote wilderness villas, off-grid-feel with full comfort, hours of untouched forest in every direction.',
    'Sámi-family-run cabins, small, personal, often with reindeer-herding heritage and on-site storytelling.',
    'Aurora glass retreats north of Inari village, designed specifically for sky viewing at high latitude.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Gateway to UKK wilderness, 50 min south.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: "Lapland's capital and main arrival point." },
    { name: 'Levi', href: '/destinations/levi', blurb: 'The big ski village with a walkable centre.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'On the quiet eastern shore of Lake Inari, far from village lights. Fishing, saunas and aurora trips out on the lake ice.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '20 min from Ivalo airport, glass-roofed cabins, aurora wake-up service.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Architect-designed all-suite lodge between Inari and Saariselkä.' },
    { name: 'All Inari accommodation', href: HOTEL_SEARCH_FOR('en').inari, sid: 'destination_inari_all_search', note: 'Browse Inari properties on Sembo or Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'From Ivalo Airport (IVL)', detail: 'Direct flights from Helsinki year-round; seasonal winter routes from e.g. London Gatwick and Paris. 50 km / 40 min north to Inari village.' },
    { mode: 'bus', label: 'Airport transfer to Inari', detail: 'Pre-booked charter or taxi from IVL (~40 min). The walk-on airport bus only runs towards Saariselkä.' },
    { mode: 'car', label: 'Taxi or pre-booked transfer', detail: '€60–80 from IVL to Inari village. Most premium properties offer private transfer.' },
    { mode: 'car', label: 'Drive from Saariselkä', detail: '50 min along E75. Easy day-trip if your base is Saariselkä, many travellers split nights.' },
  ],
  carRental: {
    href: CARS_FOR('en').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Pickup at Ivalo Airport (IVL)',
    blurb: '40 min to Inari village · essential for Nellim and Lake Inari shore cabins',
  },
  dayPlan: [
    { day: '01', title: 'Land · lakeside cabin', body: 'IVL midday flight, drive north to Inari village or further to Nellim. Settle, sauna, lake-edge walk. The Inari quiet sets in by hour two.' },
    { day: '02', title: 'Sámi culture · Siida museum', body: 'Morning at Siida (the indigenous Sámi museum, the most complete Sámi collection in the Nordics). Lunch in Inari village. Afternoon ice-fishing or a guided forest walk.' },
    { day: '03', title: 'Lake Inari by snowmobile', body: 'Head out onto frozen Inarijärvi by snowmobile with a guide, open ice with the sacred island Ukonkivi on the horizon (the island itself is off-limits). Dark by 14:30 in winter, back at the cabin for the long aurora window.' },
    { day: '04', title: 'Slow departure', body: 'Reindeer farm visit, last sauna, drive back to IVL. Extend by 2 days if you can, Inari rewards slow.' },
  ],
  heroH1: 'Inari Accommodation',
  seoTitle: 'Inari Accommodation. Lakeside Cabins & Aurora Villas',
  seoDescription: 'Where to stay in Inari, Lapland. Lakeside log cabins with private shores on Lake Inari, Aurora Village and Wilderness Hotel Nellim. The Sámi capital.',
}

const fi: DestinationBody = {
  tagline: 'Saamelaisten pääkaupunki, Suomen kolmanneksi suurin järvi ja koko Lapin syrjäisimmät mökit.',
  description: `Inari on Suomen saamelaiskulttuurin pääkaupunki ja pinta-alaltaan Suomen suurin kunta. Inarijärvi on 1 040 km², jolla on 3 000 saarta, maan kolmanneksi suurin järvi ja yksi Euroopan kirkkaimmista vesistöistä.

Tämä on syvä pohjoinen. Mökit täällä ovat aidosti syrjäisiä. Kymmenen minuutin ajomatka kylästä voi viedä sinut rannalle, jossa muita valoja ei näy 180 asteen horisontissa. SIIDA-museo Inarin kylässä ankkuroi saamelaisperinnön, ja ympäröivä erämaa ulottuu Utsjoen rajan tundraylängöille.`,
  facts: [
    { label: 'Järven koko', value: '1 040 km²' },
    { label: 'Saaria Inari\u00ADjärvessä', value: '3 000' },
    { label: 'Saamelais\u00ADmuseo', value: 'Siida' },
    { label: 'Lähin lentokenttä', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Inarijärven eksklusiivisuus', body: 'Järven rannan kohteet on suunniteltu kauas toisistaan. Yksityiset laiturit, pilkkireiät talvella, kesällä veneristeilyt pyhän Ukonkiven ohi (saarelle ei enää saa nousta maihin).' },
    { title: 'SIIDA-saamelaismuseo ja luontokeskus', body: 'Paras johdatus saamelaiskulttuuriin Pohjoismaissa, alkuperäiskansan historia, kieli ja Sápmin ekologia, kaikki yhdessä rakennuksessa.' },
    { title: 'Revontulet avovedellä', body: 'Järvenranta tarjoaa harvinaisen 180 asteen esteettömän taivaan. Talvella revontulien heijastukset jäätyneellä pinnalla tekevät katselusta epätavallisen dramaattista.' },
    { title: 'Saamelaiset ruokaperinteet', body: 'Paikalliset keittiöt tarjoavat poronkäristystä, kylmäsavustettua nieriää, hillajälkiruokia, raaka-aineet ympäröivästä maasta.' },
    { title: 'Tundratuntureiden patikointi', body: 'Inarista pohjoiseen puuraja ohenee avoimeen Lapin tunturiin. Kevon ja Utsjoen kesäpatikointi on niin syrjäistä kuin Euroopassa pääsee.' },
    { title: 'Talvinen husky- ja moottorikelkkapääsy', body: 'Inarin ympärillä toimivat tarhat järjestävät järvijää-valjakkoreittejä Inarijärvelle, avara, ei puita, epätavallisen nopea ja hiljainen.' },
  ],
  whenToGo: `Syyskuun loppu–huhtikuun alku on revontulisesonki. Tällä leveysasteella revontuliovaali sijaitsee säännöllisesti suoraan pään yllä.
Kesäkuun puoliväli–heinäkuun loppu on keskiyön auringon aikaa, eikä aurinko laske noin kuuteen viikkoon.
Elokuun puoliväli tuo lyhyen, intensiivisen ruskan, punaiset ja oranssit värit tunturilla.`,
  howToGet: `Lennä Ivaloon (IVL), 40 min kuljetus. Suora Helsinki–Ivalo päivittäin, kausittaisia charter-reittejä Iso-Britanniasta ja Keski-Euroopasta.
Vuokraa auto, parhaat mökit ovat järven rannan sivuteillä ja vaativat yksityistä kulkua.
Pidemmille erämaamatkoille tie jatkuu Utsjoelle ja Norjan rajalle.`,
  stayTypes: [
    'Rantamökit Inarijärvellä, 4–6 vierasta, yksityinen ranta, puulla lämpiävä sauna, pilkkivälineet.',
    'Syrjäiset erämaavillat, off-grid-tunnelma täydellä mukavuudella, tunteja koskematonta metsää joka suuntaan.',
    'Saamelaisperheen pyörittämät mökit, pieniä, henkilökohtaisia, usein poronhoitoperinnöllä ja paikan päällä tarinointia.',
    'Aurora-lasiretriitit Inarin kylän pohjoispuolella, suunniteltu nimenomaan taivaan katseluun korkealla leveysasteella.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Portti UKK-erämaahan, 50 min etelään.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapin pääkaupunki ja pääsaapumispiste.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Iso hiihtokylä, jonka palvelut ovat kävelymatkan päässä.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Inarijärven itärannalla, kaukana taajamien valoista. Kalastusta, saunoja ja revontuliretkiä järven jäällä.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '20 min Ivalon lentokentältä, lasikattoiset mökit, revontulien herätys.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Arkkitehtien suunnittelema sviittikohde Inarin ja Saariselän välillä.' },
    { name: 'Kaikki Inarin majoitukset', href: HOTEL_SEARCH_FOR('fi').inari, sid: 'destination_inari_all_search', note: 'Selaa kaikki Inarin kohteet Sembossa.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ivalon lentokentältä (IVL)', detail: 'Suorat lennot Helsingistä ympäri vuoden. Talvikaudella kausireittejä mm. Lontoosta (Gatwick) ja Pariisista. 50 km / 40 min pohjoiseen Inarin kylälle.' },
    { mode: 'bus', label: 'Kenttäkuljetus Inariin', detail: 'Esivarattava tilausajo tai taksi Ivalon kentältä (~40 min). Ilman varausta kenttäbussi kulkee vain Saariselän suuntaan.' },
    { mode: 'car', label: 'Taksi tai esivarattu kuljetus', detail: '60–80 € Ivalon kentältä Inarin kylälle. Useimmat premium-kohteet tarjoavat yksityiskuljetuksen.' },
    { mode: 'car', label: 'Ajo Saariselältä', detail: '50 min E75:llä. Helppo päiväretki jos tukikohtana on Saariselkä, moni matkailija jakaa yöt.' },
  ],
  carRental: {
    href: CARS_FOR('fi').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Nouto Ivalon lentokentältä (IVL)',
    blurb: '40 min Inarin kylälle · välttämätön Nellimiin ja Inarijärven rantamökeille',
  },
  dayPlan: [
    { day: '01', title: 'Lasku · rantamökki', body: 'Keskipäivän lento Ivaloon, ajo pohjoiseen Inarin kylälle tai Nellimiin. Asettuminen, sauna, rannankäynti. Inarin hiljaisuus asettuu tunnin kahden kuluttua.' },
    { day: '02', title: 'Saamelaiskulttuuri · Siida-museo', body: 'Aamu Siidassa (alkuperäinen saamelaismuseo, hiljainen huippuluokan kokoelma). Lounas Inarin kylällä. Iltapäivällä pilkki tai opastettu metsäkävely.' },
    { day: '03', title: 'Inarijärvi moottorikelkalla', body: 'Lähde oppaan kanssa moottorikelkkaretkelle Inarijärven jäälle, pyhä Ukonsaari siintää horisontissa (saarelle ei nousta maihin). Pimeää klo 14.30 talvella, takaisin mökille pitkään revontuli-ikkunaan.' },
    { day: '04', title: 'Rauhallinen lähtö', body: 'Porotilakäynti, viimeinen sauna, ajo takaisin Ivalon kentälle. Pidennä kahdella päivällä jos voit, Inari palkitsee hitaasti.' },
  ],
  heroH1: 'Inarin majoitus',
  seoTitle: 'Inarin majoitus. Rantamökit ja revontuli-villat',
  seoDescription: 'Missä yöpyä Inarissa. Inarijärven hirsimökit omine rantoineen, Aurora Village ja Wilderness Hotel Nellim. Saamelaisten pääkaupunki.',
}

const de: DestinationBody = {
  tagline: 'Hauptstadt der Sámi, Finnlands drittgrößter See und die abgelegensten Hütten in Finnisch-Lappland.',
  description: `Inari ist die Hauptstadt der finnischen Sámi-Kultur und flächenmäßig die größte Gemeinde Finnlands. Der Inarisee, Inarijärvi, ist 1.040 km² groß, übersät mit 3.000 Inseln, der drittgrößte See des Landes und eines der klarsten Gewässer Europas.

Das ist der tiefe Norden. Hütten hier sind wirklich abgelegen: Eine zehnminütige Fahrt aus dem Dorf kann Sie an ein Ufer bringen, an dem 180° des Horizonts keine anderen Lichter zeigen. Das SIIDA-Museum im Dorf Inari verankert das Sámi-Erbe, und die umliegende Wildnis erstreckt sich bis in die Tundra-Hochebenen an der Grenze zu Utsjoki.`,
  facts: [
    { label: 'Seegröße', value: '1.040 km²' },
    { label: 'Inseln im Inarisee', value: '3.000' },
    { label: 'Sámi-Museum', value: 'Siida' },
    { label: 'Nächster Flughafen', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Exklusivität am Inarisee', body: 'Unterkünfte am See-Ufer liegen bewusst weit auseinander. Private Stege, Eislöcher im Winter, im Sommer Bootsfahrten vorbei an der heiligen Insel Ukonkivi (Anlandungen sind nicht mehr erlaubt).' },
    { title: 'SIIDA Sámi-Museum und Naturzentrum', body: 'Die beste Einführung in die Sámi-Kultur in den nordischen Ländern, indigene Geschichte, Sprache und die Ökologie Sápmis, alles in einem Gebäude.' },
    { title: 'Polarlicht über offenem Wasser', body: 'Das Seeufer bietet einen seltenen 180°-Blick ohne Hindernisse. Im Winter machen Polarlicht-Reflexionen auf der gefrorenen Fläche die Beobachtung außergewöhnlich dramatisch.' },
    { title: 'Sámi-Esstraditionen', body: 'Lokale Küchen servieren poronkäristys (geschmortes Rentier), kaltgeräucherten Saibling, Moltebeer-Desserts, Zutaten aus dem Land um Sie herum.' },
    { title: 'Tundra-Fjäll-Wandern', body: 'Nördlich von Inari lichtet sich die Baumgrenze zur offenen Lappland-Fjäll-Landschaft. Sommer-Wandern in Kevo und Utsjoki ist so abgelegen, wie Europa es zulässt.' },
    { title: 'Winter-Husky- und Schneemobil-Zugang', body: 'Huskyfarmen rund um Inari bieten Schlittenrouten über das Eis des Inarijärvi, weit offen, keine Bäume, ungewöhnlich schnell und still.' },
  ],
  whenToGo: `Ende September – Anfang April ist Polarlicht-Saison; auf dieser Breite liegt das Polarlichtoval regelmäßig direkt über dem Kopf.
Mitte Juni – Ende Juli ist Mitternachtssonne: Die Sonne geht rund sechs Wochen lang nicht unter.
Mitte August bringt die kurze, intensive Ruska (Herbstfarben), Rot und Orange über das Fjäll.`,
  howToGet: `Fliegen Sie nach Ivalo (IVL), 40 min Transfer. Direkt Helsinki – Ivalo täglich, saisonale Charterrouten aus dem UK und Mitteleuropa.
Mietwagen, die besten Hütten liegen an Seitenstraßen am Seeufer und brauchen einen privaten Wagen.
Für ausgedehnte Wildnisreisen führt die Straße weiter nach Utsjoki und zur norwegischen Grenze.`,
  stayTypes: [
    'Blockhütten am Ufer des Inarijärvi, 4–6 Gäste, privates Ufer, holzbeheizte Sauna, Eisfischer-Ausrüstung.',
    'Abgelegene Wildnis-Villen, Off-grid-Gefühl mit vollem Komfort, in jede Richtung Stunden unberührter Wald.',
    'Von Sámi-Familien geführte Hütten, klein, persönlich, oft mit Rentierhirten-Erbe und vor Ort erzählten Geschichten.',
    'Polarlicht-Glas-Refugien nördlich von Inari, speziell für die Himmelsbeobachtung auf hoher Breite gebaut.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Tor zur UKK-Wildnis, 50 min südlich.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapplands Hauptstadt und Hauptankunftspunkt.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Das große Skidorf mit fußläufigem Zentrum.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Am stillen Ostufer des Inarisees, fern der Dorflichter. Angeln, Saunen und Polarlicht-Touren auf dem Seeeis.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '20 min vom Flughafen Ivalo, Hütten mit Glasdach, Polarlicht-Weckdienst.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Architektonisch gestaltete Suiten-Lodge zwischen Inari und Saariselkä.' },
    { name: 'Alle Inari-Unterkünfte', href: HOTEL_SEARCH_FOR('de').inari, sid: 'destination_inari_all_search', note: 'Stöbern Sie in den Inari-Unterkünften bei Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ab Flughafen Ivalo (IVL)', detail: 'Direktflüge ab Helsinki ganzjährig; im Winter Saisonrouten u. a. ab London-Gatwick und Paris. 50 km / 40 min nordwärts ins Dorf Inari.' },
    { mode: 'bus', label: 'Flughafentransfer nach Inari', detail: 'Vorab gebuchter Transfer oder Taxi ab IVL (~40 min). Der Flughafenbus ohne Reservierung fährt nur Richtung Saariselkä.' },
    { mode: 'car', label: 'Taxi oder vorgebuchter Transfer', detail: '60–80 € von IVL ins Dorf Inari. Die meisten Premium-Unterkünfte bieten privaten Transfer.' },
    { mode: 'car', label: 'Anfahrt aus Saariselkä', detail: '50 min auf der E75. Leichter Tagesausflug, wenn Saariselkä Ihre Basis ist, viele Reisende teilen die Nächte.' },
  ],
  carRental: {
    href: CARS_FOR('de').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Abholung am Flughafen Ivalo (IVL)',
    blurb: '40 min ins Dorf Inari · unverzichtbar für Nellim und Hütten am Inarisee',
  },
  dayPlan: [
    { day: '01', title: 'Landung · Seehütte', body: 'IVL-Mittagsflug, Fahrt nordwärts ins Dorf Inari oder weiter nach Nellim. Einrichten, Sauna, Spaziergang am Ufer. Die Inari-Stille setzt nach zwei Stunden ein.' },
    { day: '02', title: 'Sámi-Kultur · Siida-Museum', body: 'Vormittag im Siida (das indigene Sámi-Museum, die umfassendste Sámi-Sammlung der nordischen Länder). Mittag im Dorf Inari. Nachmittags Eisfischen oder geführter Waldspaziergang.' },
    { day: '03', title: 'Inarisee per Schneemobil', body: 'Geführte Schneemobiltour über das Eis des Inarisees, mit Blick auf die heilige Insel Ukonkivi (die Insel selbst darf nicht betreten werden). Dunkelheit ab 14:30 im Winter, zurück in der Hütte für das lange Polarlicht-Fenster.' },
    { day: '04', title: 'Ruhige Abreise', body: 'Besuch einer Rentierfarm, letzte Sauna, Rückfahrt nach IVL. Verlängern Sie um 2 Tage, wenn möglich, Inari belohnt Entschleunigung.' },
  ],
  heroH1: 'Inari-Unterkünfte',
  seoTitle: 'Inari-Unterkünfte. Seehütten & Polarlicht-Villen',
  seoDescription: 'Wo Sie in Inari übernachten. Blockhütten mit eigenem Ufer am Inarisee, Aurora Village und Wilderness Hotel Nellim. Die Hauptstadt der Sámi.',
}

const ko: DestinationBody = {
  tagline: '사미 문화의 중심, 핀란드에서 세 번째로 큰 호수, 그리고 핀란드 라플란드에서 가장 외딴 캐빈.',
  description: `이나리는 핀란드 사미 문화의 중심지이자 면적 기준 핀란드에서 가장 큰 자치체입니다. 이나리 호수(Inarijärvi)는 1,040km² 면적에 3,000개의 섬이 흩어진 핀란드 제3의 호수로, 유럽에서 가장 맑은 수역 중 하나로 꼽힙니다.

이곳은 깊은 북쪽입니다. 캐빈들은 진정한 의미로 외져 있습니다. 마을에서 차로 10분만 달려도 180° 지평선 전체에 다른 불빛이라곤 보이지 않는 호반에 닿을 수 있습니다. 이나리 마을의 SIIDA 박물관이 사미의 유산을 단단히 지키며, 주변 야생은 Utsjoki 국경의 툰드라 고원까지 이어집니다.`,
  facts: [
    { label: '호수 면적', value: '1,040 km²' },
    { label: '이나리 호수의 섬', value: '3,000개' },
    { label: '사미 박물관', value: 'Siida' },
    { label: '가장 가까운 공항', value: 'IVL 40분' },
  ],
  highlights: [
    { title: '이나리 호수의 독점성', body: '호반의 숙소는 의도적으로 멀찍이 떨어져 있습니다. 전용 부두, 겨울철 얼음 낚시 구멍, 여름에는 신성한 우코 섬(Ukonkivi) 옆을 지나는 보트 크루즈를 즐길 수 있습니다(섬 상륙은 더 이상 허용되지 않습니다).' },
    { title: 'SIIDA 사미 박물관과 자연센터', body: '북유럽에서 사미 문화를 만나는 최고의 입문지. 원주민의 역사, 언어, Sápmi의 생태가 한 건물 안에 모여 있습니다.' },
    { title: '열린 수면 위의 오로라', body: '호반은 180° 시야가 막힘 없이 트인 드문 장소입니다. 겨울에는 얼어붙은 수면에 반사되는 오로라가 관측을 더욱 극적으로 만듭니다.' },
    { title: '사미 식문화 전통', body: 'poronkäristys(볶은 순록), 차갑게 훈제한 북극 곤들매기, 클라우드베리 디저트 등. 주변 자연에서 얻은 재료가 그대로 식탁에 오릅니다.' },
    { title: '툰드라 산악 트레킹', body: '이나리 북쪽으로는 수목한계선이 옅어지며 라플란드 봉우리 지대가 펼쳐집니다. Kevo와 Utsjoki를 가로지르는 여름 트레킹은 유럽에서 가장 외딴 영역에 가깝습니다.' },
    { title: '겨울 허스키와 스노모빌 접근성', body: '이나리 인근 켄넬들은 얼어붙은 Inarijärvi 위로 호수 빙판 썰매 코스를 운영합니다. 광활하고 나무 없는 평원에서 유난히 빠르고 고요합니다.' },
  ],
  whenToGo: `9월 말–4월 초가 오로라 시즌입니다. 이 위도에서는 오로라 오벌이 정수리 위에 자주 머무릅니다.
6월 중순–7월 말은 백야 시기로, 약 6주 동안 해가 지지 않습니다.
8월 중순에는 짧고 강렬한 ruska(가을 단풍). 산자락 전체가 붉은빛과 주황빛으로 물듭니다.`,
  howToGet: `이발로(IVL)로 비행, 40분 트랜스퍼. 헬싱키–이발로 매일 직항, 영국·중부 유럽발 시즌 차터편이 있습니다.
렌터카를 권장합니다. 가장 좋은 캐빈은 호반의 좁은 길 끝에 있어 개인 차량이 필요합니다.
더 긴 야생 여행을 원하시면 도로는 Utsjoki와 노르웨이 국경까지 이어집니다.`,
  stayTypes: [
    'Inarijärvi 호숫가의 통나무 캐빈. 4–6인용, 전용 호반, 장작 사우나, 얼음 낚시 장비.',
    '깊숙한 윌더니스 빌라. 오프그리드 감성에 완벽한 편의, 사방으로 손길 닿지 않은 숲이 몇 시간 거리.',
    '사미 가족이 운영하는 캐빈. 작고 따뜻하며, 종종 순록 사육 유산과 직접 들려주는 이야기가 함께합니다.',
    '이나리 마을 북쪽의 오로라 글래스 리트리트. 고위도에서 하늘을 바라보기 위해 특별히 설계되었습니다.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'UKK 야생으로 향하는 관문, 남쪽으로 50분.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '라플란드의 중심 도시이자 주요 입국 거점.' },
    { name: 'Levi', href: '/destinations/levi', blurb: '도보 거리의 마을 중심을 갖춘 큰 스키 마을.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: '이나리 호수 동쪽 기슭, 마을 불빛에서 멀리. 낚시, 사우나, 호수 얼음 위 오로라 투어.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '이발로 공항에서 20분. 유리 천장 캐빈과 오로라 모닝콜 서비스.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: '이나리와 사리셀카 사이에 자리한 건축가 설계 전 객실 스위트 로지.' },
    { name: '이나리 전체 숙소', href: HOTEL_SEARCH_FOR('ko').inari, sid: 'destination_inari_all_search', note: 'Trip.com에서 이나리의 모든 숙소를 둘러보세요.' },
  ],
  transport: [
    { mode: 'plane', label: '이발로 공항(IVL)에서', detail: '헬싱키발 직항은 연중 운항, 겨울에는 런던 개트윅·파리 등 시즌 노선. 이나리 마을까지 북쪽으로 50km / 40분.' },
    { mode: 'bus', label: '이나리행 공항 교통', detail: 'IVL에서 사전 예약 셔틀 또는 택시(약 40분). 예약 없이 타는 공항버스는 사리셀카 방면만 운행합니다.' },
    { mode: 'car', label: '택시 또는 사전 예약 트랜스퍼', detail: 'IVL에서 이나리 마을까지 60–80€. 대부분의 프리미엄 숙소는 프라이빗 트랜스퍼를 제공합니다.' },
    { mode: 'car', label: '사리셀카에서 차로', detail: 'E75 도로로 50분. 사리셀카가 베이스라면 손쉬운 당일치기. 많은 여행자가 두 곳에 나누어 묵습니다.' },
  ],
  carRental: {
    href: CARS_FOR('ko').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: '이발로 공항(IVL) 픽업',
    blurb: '이나리 마을까지 40분 · Nellim과 이나리 호수 캐빈 방문에 필수',
  },
  dayPlan: [
    { day: '01', title: '도착 · 호숫가 캐빈', body: 'IVL 정오 항공편, 북쪽으로 운전해 이나리 마을 또는 Nellim까지. 짐 정리, 사우나, 호반 산책. 두 시간이면 이나리의 고요가 몸에 스며듭니다.' },
    { day: '02', title: '사미 문화 · Siida 박물관', body: '오전 Siida에서 시간 보내기(사미 토착 박물관, 북유럽에서 가장 충실한 사미 컬렉션). 이나리 마을에서 점심. 오후는 얼음 낚시 또는 가이드 숲 산책.' },
    { day: '03', title: '이나리 호수 스노모빌 투어', body: '가이드와 함께 스노모빌로 얼어붙은 호수 위를 달립니다. 신성한 우코 섬이 수평선 위로 보입니다(섬에는 오르지 않습니다). 겨울에는 14:30이면 어두워지므로 캐빈으로 돌아와 긴 오로라 관측 시간대를 누리세요.' },
    { day: '04', title: '느긋한 출발', body: '순록 농장 방문, 마지막 사우나, IVL로 귀로. 가능하면 이틀 더 머무세요. 이나리는 천천히 보는 분께 보답합니다.' },
  ],
  heroH1: '이나리 숙박',
  seoTitle: '이나리 숙박, 호숫가 캐빈과 오로라 빌라',
  seoDescription: '핀란드 라플란드 이나리 숙박 가이드. 전용 호반을 갖춘 이나리 호숫가 통나무 캐빈, Aurora Village, Wilderness Hotel Nellim. 사미 문화의 중심, 다크 스카이.',
}

const fr: DestinationBody = {
  tagline: "Capitale sámi, troisième plus grand lac de Finlande et les chalets les plus reculés de Laponie finlandaise.",
  description: `Inari est la capitale de la culture sámi finlandaise et la commune la plus vaste du pays. Le lac Inari, Inarijärvi, couvre 1 040 km² parsemés de 3 000 îles, troisième lac du pays et l'une des étendues d'eau les plus pures d'Europe.

C'est le grand Nord. Les chalets y sont réellement reculés : dix minutes de voiture depuis le village suffisent pour atteindre une rive où, sur 180° d'horizon, aucune autre lumière ne brille. Le musée SIIDA au village d'Inari ancre l'héritage sámi, et la nature autour s'étire jusqu'aux plateaux de toundra de la frontière d'Utsjoki.`,
  facts: [
    { label: 'Surface du lac', value: '1 040 km²' },
    { label: 'Îles du lac Inari', value: '3 000' },
    { label: 'Musée sámi', value: 'Siida' },
    { label: 'Aéroport le plus proche', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Exclusivité du lac Inari', body: 'Les hébergements sur la rive sont voulus éloignés les uns des autres. Pontons privés, trous de pêche sur glace en hiver, en été, croisières en bateau longeant l\'île sacrée d\'Ukonkivi (le débarquement n\'y est plus autorisé).' },
    { title: 'Musée et centre nature SIIDA', body: 'La meilleure introduction à la culture sámi des pays nordiques, histoire indigène, langue et écologie du Sápmi, le tout dans un même bâtiment.' },
    { title: 'Aurores au-dessus du grand large', body: 'La rive du lac offre 180° de ciel sans obstacle, rare. En hiver, les reflets aurores sur la glace rendent l\'observation singulièrement spectaculaire.' },
    { title: 'Traditions culinaires sámi', body: 'Les cuisines locales proposent du poronkäristys (renne sauté), de l\'omble chevalier fumé à froid, des desserts à la mûre arctique, les ingrédients sortent du paysage qui vous entoure.' },
    { title: 'Randonnée sur les fjälls de toundra', body: 'Au nord d\'Inari, la limite des arbres s\'efface vers le fjäll ouvert. Les randonnées d\'été à Kevo et Utsjoki touchent à ce que l\'Europe offre de plus reculé.' },
    { title: 'Accès huskys et motoneige en hiver', body: 'Les chenils autour d\'Inari exploitent des itinéraires sur la glace de l\'Inarijärvi, grand ouvert, sans arbres, étonnamment rapide et silencieux.' },
  ],
  whenToGo: `Fin septembre à début avril, c\'est la saison des aurores ; à cette latitude, l\'ovale auroral passe régulièrement à la verticale.
Mi-juin à fin juillet, c\'est le soleil de minuit : il ne se couche pas pendant environ six semaines.
Mi-août apporte la ruska, brève et intense, rouges et orangés sur les fjälls.`,
  howToGet: `Vol vers Ivalo (IVL), 40 min de transfert. Direct Helsinki – Ivalo quotidien, routes charter saisonnières depuis le Royaume-Uni et l\'Europe centrale.
Voiture de location, les meilleurs chalets se trouvent sur des chemins latéraux au bord du lac et exigent un véhicule.
Pour une virée plus longue dans la nature, la route continue jusqu\'à Utsjoki et la frontière norvégienne.`,
  stayTypes: [
    'Chalets en rondins au bord de l\'Inarijärvi, 4 à 6 voyageurs, rive privée, sauna au bois, équipement de pêche sur glace.',
    'Villas isolées en pleine nature, sensation off-grid avec confort complet, des heures de forêt vierge dans toutes les directions.',
    'Chalets tenus par des familles sámi, petits, personnels, souvent porteurs d\'un héritage d\'élevage de rennes et de récits sur place.',
    'Refuges en verre aurores au nord d\'Inari, conçus spécifiquement pour observer le ciel à haute latitude.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porte de la nature UKK, à 50 min au sud.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Capitale de la Laponie et principal point d\'arrivée.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Le grand village de ski avec son centre à pied.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Sur la rive est du lac Inari, loin des lumières des villages. Pêche, saunas et sorties aurores sur le lac gelé.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'À 20 min de l\'aéroport d\'Ivalo, chalets à toit de verre, service de réveil aurores.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Lodge signé tout-suites entre Inari et Saariselkä.' },
    { name: 'Tous les hébergements d\'Inari', href: HOTEL_SEARCH_FOR('fr').inari, sid: 'destination_inari_all_search', note: 'Parcourez chaque adresse d\'Inari sur Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: "Depuis l'aéroport d'Ivalo (IVL)", detail: 'Vols directs depuis Helsinki toute l\'année ; en hiver, liaisons saisonnières depuis Londres-Gatwick et Paris notamment. 50 km / 40 min vers le nord jusqu\'au village d\'Inari.' },
    { mode: 'bus', label: 'Transfert aéroport vers Inari', detail: 'Navette à réserver ou taxi depuis IVL (~40 min). Le bus sans réservation ne dessert que la direction de Saariselkä.' },
    { mode: 'car', label: 'Taxi ou transfert pré-réservé', detail: '60 à 80 € depuis IVL jusqu\'au village d\'Inari. La plupart des adresses premium incluent un transfert privé.' },
    { mode: 'car', label: 'Route depuis Saariselkä', detail: '50 min par la E75. Excursion facile si Saariselkä sert de base, beaucoup de voyageurs partagent les nuits.' },
  ],
  carRental: {
    href: CARS_FOR('fr').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Prise en charge à l\'aéroport d\'Ivalo (IVL)',
    blurb: '40 min jusqu\'au village d\'Inari · indispensable pour Nellim et les rives du lac',
  },
  dayPlan: [
    { day: '01', title: 'Atterrissage · chalet au bord du lac', body: 'Vol IVL en début d\'après-midi, route vers le nord jusqu\'au village d\'Inari ou plus loin vers Nellim. Installation, sauna, marche au bord de l\'eau. Le silence d\'Inari s\'installe au bout de deux heures.' },
    { day: '02', title: 'Culture sámi · musée Siida', body: 'Matinée au Siida (musée sámi indigène, la collection sámi la plus complète des pays nordiques). Déjeuner au village d\'Inari. Après-midi pêche sur glace ou balade guidée en forêt.' },
    { day: '03', title: 'Motoneige sur le lac Inari', body: 'Sortie guidée en motoneige sur le lac gelé, avec vue sur l\'île sacrée d\'Ukonkivi (on n\'y débarque pas). Nuit dès 14h30 en hiver, retour au chalet pour la longue fenêtre aurores.' },
    { day: '04', title: 'Départ tranquille', body: 'Visite d\'une ferme à rennes, dernier sauna, route retour vers IVL. Prolongez de deux jours si possible, Inari récompense la lenteur.' },
  ],
  heroH1: 'Hébergements à Inari',
  seoTitle: "Hébergements à Inari. Chalets au lac et villas aurores",
  seoDescription: 'Où loger à Inari. Chalets en rondins avec rive privée sur le lac Inari, Aurora Village et Wilderness Hotel Nellim. La capitale sámi.',
}

const it: DestinationBody = {
  tagline: 'Capitale sámi, terzo lago più grande della Finlandia e gli chalet più remoti della Lapponia finlandese.',
  description: `Inari è la capitale della cultura sámi finlandese ed è il comune più esteso del Paese per superficie. Il lago Inari, Inarijärvi, copre 1.040 km² punteggiati da 3.000 isole, terzo lago della Finlandia e uno degli specchi d\'acqua più puri d\'Europa.

Questo è il profondo Nord. Gli chalet sono davvero isolati: dieci minuti d\'auto dal paese La portano su una sponda dove, su 180° di orizzonte, non si vede nessun\'altra luce. Il museo SIIDA, in paese, custodisce l\'eredità sámi e la natura circostante si spinge fino agli altipiani di tundra al confine con Utsjoki.`,
  facts: [
    { label: 'Superficie del lago', value: '1.040 km²' },
    { label: 'Isole del lago Inari', value: '3.000' },
    { label: 'Museo sámi', value: 'Siida' },
    { label: 'Aeroporto più vicino', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Esclusività del lago Inari', body: 'Le strutture sulla riva sono volutamente distanti. Pontili privati, fori per la pesca sul ghiaccio in inverno, in estate crociere in barca lungo l\'isola sacra di Ukonkivi (lo sbarco non è più consentito).' },
    { title: 'Museo e centro natura SIIDA', body: 'La migliore introduzione alla cultura sámi nei Paesi nordici, storia indigena, lingua ed ecologia del Sápmi, in un solo edificio.' },
    { title: 'Aurora su acqua aperta', body: 'La sponda del lago offre una rara fascia di 180° senza ostacoli. In inverno i riflessi dell\'aurora sul ghiaccio rendono l\'osservazione inusualmente teatrale.' },
    { title: 'Tradizioni gastronomiche sámi', body: 'Le cucine locali servono poronkäristys (renna saltata), salmerino affumicato a freddo, dolci alla mora artica, ingredienti dal territorio intorno a Lei.' },
    { title: 'Trekking sui fjäll della tundra', body: 'A nord di Inari il limite del bosco si dirada nei fjäll aperti della Lapponia. I trekking estivi attraverso Kevo e Utsjoki sono fra i più remoti d\'Europa.' },
    { title: 'Husky e motoslitta in inverno', body: 'Gli allevamenti attorno a Inari propongono percorsi su slitta sul ghiaccio dell\'Inarijärvi, distesa aperta, niente alberi, sorprendentemente rapidi e silenziosi.' },
  ],
  whenToGo: `Fine settembre–inizio aprile è la stagione delle aurore; a questa latitudine l\'ovale aurorale si trova spesso direttamente sopra la testa.
Metà giugno–fine luglio è sole di mezzanotte: per circa sei settimane il sole non tramonta.
Metà agosto porta la ruska, breve e intensa, rossi e arancioni sui fjäll.`,
  howToGet: `Voli per Ivalo (IVL), 40 min di transfer. Diretto Helsinki–Ivalo ogni giorno, rotte charter stagionali da Regno Unito ed Europa centrale.
Auto a noleggio, gli chalet migliori si trovano su strade laterali in riva al lago e richiedono mezzi propri.
Per viaggi più lunghi nella natura, la strada prosegue fino a Utsjoki e al confine norvegese.`,
  stayTypes: [
    'Chalet in tronchi sulla riva dell\'Inarijärvi, 4–6 ospiti, riva privata, sauna a legna, attrezzatura per la pesca sul ghiaccio.',
    'Ville isolate nella natura, atmosfera off-grid con comfort pieno, ore di foresta intatta in ogni direzione.',
    'Chalet gestiti da famiglie sámi, piccoli, personali, spesso legati alla pastorizia delle renne e a racconti in casa.',
    'Rifugi in vetro per l\'aurora a nord del paese di Inari, pensati per osservare il cielo ad alta latitudine.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porta verso la natura UKK, a 50 min verso sud.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Capitale della Lapponia e principale punto d\'arrivo.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Il grande paese sciistico con centro a piedi.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Sulla riva orientale del lago Inari, lontano dalle luci dei paesi. Pesca, saune e uscite per l\'aurora sul lago ghiacciato.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'A 20 min dall\'aeroporto di Ivalo, chalet con tetto di vetro, sveglia dedicata all\'aurora.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Lodge firmato, solo suite, tra Inari e Saariselkä.' },
    { name: 'Tutti gli alloggi di Inari', href: HOTEL_SEARCH_FOR('it').inari, sid: 'destination_inari_all_search', note: 'Esplori ogni struttura di Inari su Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Dall\'aeroporto di Ivalo (IVL)', detail: 'Voli diretti da Helsinki tutto l\'anno; in inverno rotte stagionali ad es. da Londra Gatwick e Parigi. 50 km / 40 min verso nord fino al paese di Inari.' },
    { mode: 'bus', label: 'Transfer aeroporto–Inari', detail: 'Navetta su prenotazione o taxi da IVL (~40 min). Il bus senza prenotazione serve solo la direzione di Saariselkä.' },
    { mode: 'car', label: 'Taxi o transfer pre-prenotato', detail: '60–80 € da IVL fino al paese di Inari. La maggior parte delle strutture premium offre il transfer privato.' },
    { mode: 'car', label: 'Auto da Saariselkä', detail: '50 min lungo la E75. Gita semplice se la base è Saariselkä, molti viaggiatori dividono le notti.' },
  ],
  carRental: {
    href: CARS_FOR('it').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Ritiro all\'aeroporto di Ivalo (IVL)',
    blurb: '40 min fino al paese di Inari · indispensabile per Nellim e per gli chalet in riva al lago',
  },
  dayPlan: [
    { day: '01', title: 'Atterraggio · chalet sul lago', body: 'Volo IVL a metà giornata, auto verso nord fino al paese di Inari o oltre, a Nellim. Sistemazione, sauna, passeggiata sulla riva. Dopo due ore il silenzio di Inari fa il Suo lavoro.' },
    { day: '02', title: 'Cultura sámi · museo Siida', body: 'Mattina al Siida (museo sámi indigeno, la collezione sámi più completa dei Paesi nordici). Pranzo in paese. Pomeriggio sul ghiaccio per la pesca o passeggiata guidata nel bosco.' },
    { day: '03', title: 'In motoslitta sul lago Inari', body: 'Escursione guidata in motoslitta sul ghiaccio del lago, con vista sull\'isola sacra di Ukonkivi (senza sbarcare sull\'isola). In inverno è buio dalle 14:30, ritorno in chalet per la lunga finestra dell\'aurora.' },
    { day: '04', title: 'Partenza lenta', body: 'Visita a una fattoria di renne, ultima sauna, ritorno verso IVL. Se può, prolunghi di due giorni, Inari premia la lentezza.' },
  ],
  heroH1: 'Alloggi a Inari',
  seoTitle: 'Alloggi a Inari. Chalet sul lago e ville aurora',
  seoDescription: 'Dove soggiornare a Inari. Chalet in tronchi con riva privata sul lago Inari, Aurora Village e Wilderness Hotel Nellim. La capitale sámi.',
}

const nl: DestinationBody = {
  tagline: 'Sámi-hoofdstad, het op twee na grootste meer van Finland en de meest afgelegen hutten van Fins Lapland.',
  description: `Inari is de hoofdstad van de Finse Sámi-cultuur en in oppervlakte de grootste gemeente van Finland. Het Inari-meer (Inarijärvi) beslaat 1.040 km² met 3.000 eilanden, het op twee na grootste meer van het land en een van de helderste wateren van Europa.

Dit is het diepe noorden. Hutten liggen hier oprecht afgelegen: tien minuten rijden vanaf het dorp brengt u op een oever waar 180° horizon geen ander licht laat zien. Het SIIDA-museum in het dorp Inari verankert het Sámi-erfgoed, en de wildernis eromheen reikt tot de toendrahoogvlaktes bij de grens van Utsjoki.`,
  facts: [
    { label: 'Oppervlakte van het meer', value: '1.040 km²' },
    { label: 'Eilanden in het Inarimeer', value: '3.000' },
    { label: 'Sámi-museum', value: 'Siida' },
    { label: 'Dichtst\u00ADbij\u00ADzijnde luchthaven', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Exclusiviteit van het Inari-meer', body: 'Accommodaties aan de oever liggen bewust ver uit elkaar. Eigen steigers, ijsvisgaten in de winter, in de zomer boottochten langs het heilige eiland Ukonkivi (aan land gaan is niet meer toegestaan).' },
    { title: 'SIIDA Sámi-museum en natuurcentrum', body: 'Een van de beste inleidingen tot de Sámi-cultuur in de Noord-Europese landen, inheemse geschiedenis, taal en ecologie van Sápmi, alles in één gebouw.' },
    { title: 'Noorderlicht boven open water', body: 'De meeroever biedt 180° onbelemmerde hemel, zeldzaam. \'s Winters maken noorderlichtspiegelingen op het ijs de waarneming buitengewoon dramatisch.' },
    { title: 'Sámi-eettradities', body: 'Lokale keukens serveren poronkäristys (gebakken rendier), koudgerookte beekridder, kruipbraamdesserts, ingrediënten uit het land om u heen.' },
    { title: 'Wandelen op toendra-fjäll', body: 'Ten noorden van Inari dunt de boomgrens uit tot open Laplands fjäll. Zomerwandelingen door Kevo en Utsjoki zijn zo afgelegen als Europa toelaat.' },
    { title: 'Husky\'s en sneeuwscooter in de winter', body: 'Kennels rondom Inari verzorgen sledetochten over het ijs van de Inarijärvi, open vlakte, geen bomen, ongebruikelijk snel en stil.' },
  ],
  whenToGo: `Eind september–begin april is noorderlichtseizoen; op deze breedte staat het noorderlicht-ovaal regelmatig recht boven u.
Half juni–eind juli is middernachtzon: zes weken lang gaat de zon niet onder.
Half augustus brengt de korte, intense ruska, rood en oranje over de fjälls.`,
  howToGet: `Vlieg naar Ivalo (IVL), 40 min transfer. Directe Helsinki–Ivalo dagelijks, seizoensgebonden charters vanuit het VK en Centraal-Europa.
Huur een auto, de mooiste hutten liggen op zijwegen aan de oever en vragen om eigen vervoer.
Voor langere wildernisritten gaat de weg verder naar Utsjoki en de Noorse grens.`,
  stayTypes: [
    'Houten hutten aan de Inarijärvi, 4–6 gasten, privé-oever, houtgestookte sauna, ijsvistuig.',
    'Afgelegen wildernis-villa\'s, off-grid gevoel met volledig comfort, uren ongerept bos in elke richting.',
    'Hutten van Sámi-families, klein, persoonlijk, vaak met rendierherderserfgoed en verhalen ter plekke.',
    'Noorderlichtglasretreats ten noorden van Inari, speciaal ontworpen om de hemel op hoge breedte te bekijken.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Poort naar de UKK-wildernis, 50 min zuidwaarts.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Hoofdstad van Lapland en belangrijkste aankomstpunt.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Het grote skidorp met een beloopbaar centrum.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Aan de stille oostoever van het Inari-meer, ver van dorpslichten. Vissen, sauna\'s en noorderlichttochten op het meerijs.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '20 min van luchthaven Ivalo, hutten met glazen dak, noorderlichtwekservice.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Door architecten ontworpen all-suite lodge tussen Inari en Saariselkä.' },
    { name: 'Alle Inari-accommodaties', href: HOTEL_SEARCH_FOR('nl').inari, sid: 'destination_inari_all_search', note: 'Bekijk elke Inari-accommodatie op Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Vanaf luchthaven Ivalo (IVL)', detail: 'Directe vluchten vanaf Helsinki het hele jaar; in de winter seizoensroutes vanaf o.a. Londen Gatwick en Parijs. 50 km / 40 min noordwaarts naar het dorp Inari.' },
    { mode: 'bus', label: 'Luchthaventransfer naar Inari', detail: 'Vooraf geboekte shuttle of taxi vanaf IVL (~40 min). De bus zonder reservering rijdt alleen richting Saariselkä.' },
    { mode: 'car', label: 'Taxi of vooraf geboekte transfer', detail: '€60–80 van IVL naar het dorp Inari. De meeste premium adressen bieden privétransfer.' },
    { mode: 'car', label: 'Rijden vanuit Saariselkä', detail: '50 min via de E75. Eenvoudige dagtrip als Saariselkä uw uitvalsbasis is, veel reizigers verdelen de nachten.' },
  ],
  carRental: {
    href: CARS_FOR('nl').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Ophalen op luchthaven Ivalo (IVL)',
    blurb: '40 min naar het dorp Inari · onmisbaar voor Nellim en hutten aan het meer',
  },
  dayPlan: [
    { day: '01', title: 'Landing · hut aan het meer', body: 'IVL-vlucht rond het middaguur, noordwaarts naar het dorp Inari of door naar Nellim. Installeren, sauna, wandeling langs het water. Na twee uur is de Inari-stilte tot u doorgedrongen.' },
    { day: '02', title: 'Sámi-cultuur · Siida-museum', body: 'Ochtend in Siida (het inheemse Sámi-museum, de meest complete Sámi-collectie van Noord-Europa). Lunch in het dorp Inari. Middag ijsvissen of een begeleide boswandeling.' },
    { day: '03', title: 'Sneeuwscootertocht op het Inari-meer', body: 'Met gids per sneeuwscooter het bevroren meer op, met zicht op het heilige eiland Ukonkivi (het eiland zelf betreedt u niet). \'s Winters al donker om 14:30, terug in de hut voor het lange noorderlichtvenster.' },
    { day: '04', title: 'Rustige vertrekdag', body: 'Bezoek rendierboerderij, laatste sauna, terug naar IVL. Verleng zo mogelijk met twee dagen, Inari beloont traagheid.' },
  ],
  heroH1: 'Inari-accommodatie',
  seoTitle: 'Inari-accommodatie. Hutten aan het meer en aurora-villa\'s',
  seoDescription: 'Waar te verblijven in Inari. Houten hutten met privé-oever aan het Inarimeer, Aurora Village en Wilderness Hotel Nellim. De Sámi-hoofdstad.',
}

const ja: DestinationBody = {
  tagline: 'サーミ文化の中心、フィンランドで3番目に大きな湖、そしてフィンランド領ラップランドでもっとも辺鄙なキャビン。',
  description: `イナリはフィンランドのサーミ文化の中心地であり、面積では同国最大の自治体です。イナリ湖(Inarijärvi)は1,040平方km、3,000の島々が点在し、国内3番目に大きく、ヨーロッパでも有数の澄んだ湖です。

ここは深北です。キャビンは文字どおりの僻地に建ち、村から車で10分も走れば、180度の地平線に他の灯りひとつ見えない湖岸に立てます。イナリ村のSIIDA博物館がサーミの伝統を支え、周囲の原野はウツヨキ国境のツンドラ台地へとつながっています。`,
  facts: [
    { label: '湖の面積', value: '1,040平方km' },
    { label: 'イナリ湖の島', value: '3,000島' },
    { label: 'サーミ博物館', value: 'Siida' },
    { label: '最寄り空港', value: 'IVL 40分' },
  ],
  highlights: [
    { title: 'イナリ湖の独占感', body: '湖畔の宿は意図的に離して配置されています。プライベート桟橋、冬はアイスフィッシング、夏は聖なるウコンキヴィ島のそばを巡るボートクルーズが楽しめます（島への上陸は現在認められていません）。' },
    { title: 'SIIDAサーミ博物館・自然センター', body: '北欧諸国でもっともすぐれたサーミ文化への入り口。先住民の歴史、言語、サープミの生態系がひとつの建物に集約されています。' },
    { title: '湖面に広がるオーロラ', body: '湖岸からは180度の遮るもののない空が望めます。冬は凍った湖面に映るオーロラがとくに劇的です。' },
    { title: 'サーミの食文化', body: '地元の厨房はポロンカリスティス（炒めトナカイ）、コールドスモークの北極イワナ、クラウドベリーのデザートを供します。周囲の大地から採れた素材です。' },
    { title: 'ツンドラの山岳ハイキング', body: 'イナリの北で樹林は薄まり、開けたラップランドの山岳へと続きます。ケヴォとウツヨキを横断する夏のハイキングは、ヨーロッパで最も遠く感じられます。' },
    { title: '冬のハスキー&スノーモービル', body: 'イナリ周辺の犬舎は凍ったイナリ湖の氷上をそりで巡るルートを運行します。広々として木がなく、速く、静かです。' },
  ],
  whenToGo: `9月下旬〜4月初旬がオーロラ・シーズン。この緯度ではオーロラ帯がしばしば真上に位置します。
6月中旬〜7月下旬は白夜：およそ6週間、太陽は沈みません。
8月中旬には短く濃密なルスカ（紅葉）が訪れ、山岳一面が赤と橙に染まります。`,
  howToGet: `イヴァロ（IVL）へ。送迎は40分。ヘルシンキ〜イヴァロは毎日運航、冬季には英国・中央ヨーロッパからの季節チャーター便があります。
レンタカーを。最高のキャビンは湖畔の側道沿いにあり、自前の移動手段が必要です。
原野へのロングトリップでは、道路はウツヨキとノルウェー国境まで続きます。`,
  stayTypes: [
    'イナリ湖畔のログキャビン。4〜6名、専用の湖岸、薪サウナ、氷釣り装備付き。',
    '遠隔のウィルダネスヴィラ。オフグリッド感と完全な快適性。どの方角を見ても、何時間分もの手つかずの森。',
    'サーミ家族経営のキャビン。小ぶりで個人的、しばしばトナカイ放牧の伝統と現地の語りが付随します。',
    'イナリ村北のオーロラ・グラスリトリート。高緯度での空の観賞専用に設計されています。',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '南へ50分、UKK原野への玄関口。' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'ラップランドの首府、主要な到着拠点。' },
    { name: 'Levi', href: '/destinations/levi', blurb: '徒歩で回れる中心部のある大きなスキー村。' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'イナリ湖の静かな東岸、集落の明かりから離れて。釣り、サウナ、氷上のオーロラツアー。' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'イヴァロ空港から20分。ガラス屋根のキャビン、オーロラ・ウェイクアップサービス。' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'イナリとサーリセルカの間にある、建築家設計のオールスイートロッジ。' },
    { name: 'イナリのすべての宿泊施設', href: HOTEL_SEARCH_FOR('ja').inari, sid: 'destination_inari_all_search', note: 'Trip.comでイナリの全宿を閲覧できます。' },
  ],
  transport: [
    { mode: 'plane', label: 'イヴァロ空港（IVL）から', detail: 'ヘルシンキからは通年直行便。冬季はロンドン（ガトウィック）やパリなどから季節便。北へ50km / 40分でイナリ村。' },
    { mode: 'bus', label: 'イナリへの空港送迎', detail: 'IVLから要予約シャトルまたはタクシー（約40分）。予約不要の空港バスはサーリセルカ方面のみ。' },
    { mode: 'car', label: 'タクシーまたは事前予約送迎', detail: 'IVLからイナリ村まで60〜80ユーロ。多くの上級宿は専用送迎を用意しています。' },
    { mode: 'car', label: 'サーリセルカからの運転', detail: 'E75を50分。サーリセルカ拠点なら気軽な日帰り。多くの旅行者は両所で宿泊を分けます。' },
  ],
  carRental: {
    href: CARS_FOR('ja').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'イヴァロ空港（IVL）で受け取り',
    blurb: 'イナリ村まで40分・ネリムとイナリ湖畔キャビンには必須',
  },
  dayPlan: [
    { day: '01', title: '到着・湖畔キャビン', body: 'IVL昼便、北へ走りイナリ村またはネリムへ。落ち着き、サウナ、湖岸を散策。2時間目にはイナリの静けさが身体に染みます。' },
    { day: '02', title: 'サーミ文化・Siida博物館', body: '午前はSiida（サーミの先住民博物館。北欧でもっとも充実したサーミ・コレクション）。昼はイナリ村で。午後は氷釣りまたはガイド付きの森歩き。' },
    { day: '03', title: 'イナリ湖のスノーモービル', body: 'ガイド付きスノーモービルで凍ったイナリ湖の氷上へ。聖なるウコンキヴィ島を遠くに望みます（島への上陸はできません）。冬は14:30には暗くなります。キャビンに戻り、長いオーロラ・ウィンドウへ。' },
    { day: '04', title: 'ゆっくり出発', body: 'トナカイ農場訪問、最後のサウナ、IVLへ運転。可能なら2日延ばしてください。イナリはゆっくり過ごすほど報われます。' },
  ],
  heroH1: 'イナリの宿泊',
  seoTitle: 'イナリの宿泊｜湖畔キャビン&オーロラ・ヴィラ',
  seoDescription: 'フィンランド領ラップランド・イナリでの宿選び。専用の湖岸をもつイナリ湖畔のログキャビン、Aurora Village、ウィルダネスホテル・ネリム。サーミ文化の中心。',
}

const es: DestinationBody = {
  tagline: 'Capital sami, el tercer lago más grande de Finlandia y las cabañas más remotas de la Laponia finlandesa.',
  description: `Inari es la capital de la cultura sami finlandesa y el mayor municipio de Finlandia por superficie. El lago Inari, Inarijärvi, tiene 1.040 km² salpicados con 3.000 islas, es el tercer lago más grande del país y una de las masas de agua más cristalinas de Europa.

Esto es el norte profundo. Las cabañas aquí son genuinamente remotas: diez minutos en coche desde el pueblo le pueden dejar en una orilla sin ninguna otra luz visible en 180° de horizonte. El museo SIIDA en el pueblo de Inari ancla el patrimonio sami, y la naturaleza circundante se adentra en las mesetas de tundra de la frontera de Utsjoki.`,
  facts: [
    { label: 'Tamaño del lago', value: '1.040 km²' },
    { label: 'Islas del lago Inari', value: '3.000' },
    { label: 'Museo sami', value: 'Siida' },
    { label: 'Aeropuerto más cercano', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Exclusividad del lago Inari', body: 'Los alojamientos en la orilla están separados a propósito. Embarcaderos privados, agujeros para pesca en hielo en invierno, en verano, paseos en barco junto a la isla sagrada de Ukonkivi (ya no se permite desembarcar en ella).' },
    { title: 'Museo sami y centro natural SIIDA', body: 'La mejor introducción a la cultura sami en los países nórdicos, historia indígena, lengua y ecología de Sápmi, todo en un edificio.' },
    { title: 'Aurora sobre aguas abiertas', body: 'La orilla del lago ofrece un raro cielo despejado a 180°. En invierno, los reflejos de la aurora sobre la superficie helada hacen la observación inusualmente espectacular.' },
    { title: 'Tradiciones culinarias sami', body: 'Las cocinas locales sirven poronkäristys (reno salteado), trucha alpina ahumada en frío, postres de mora ártica, ingredientes de la tierra a su alrededor.' },
    { title: 'Senderismo en la tundra', body: 'Al norte de Inari, el bosque se va abriendo a la tundra abierta de Laponia. Las caminatas estivales por Kevo y Utsjoki son lo más remoto que ofrece Europa.' },
    { title: 'Acceso a huskys y motonieves en invierno', body: 'Las granjas en torno a Inari operan rutas en trineo sobre el hielo del Inarijärvi, abierto, sin árboles, sorprendentemente rápido y silencioso.' },
  ],
  whenToGo: `Finales de septiembre – principios de abril es temporada de aurora; en esta latitud, el óvalo auroral se sitúa con frecuencia justo sobre la vertical.
Mediados de junio – finales de julio es sol de medianoche: el sol no se pone durante unas seis semanas.
A mediados de agosto llega la ruska (color otoñal) corta e intensa, rojos y naranjas por la tundra.`,
  howToGet: `Vuele a Ivalo (IVL), traslado de 40 min. Diario directo Helsinki – Ivalo, rutas chárter estacionales desde Reino Unido y Europa central.
Alquile coche, las mejores cabañas están en caminos secundarios junto al lago y requieren transporte propio.
Para viajes prolongados al territorio salvaje, la carretera continúa a Utsjoki y a la frontera con Noruega.`,
  stayTypes: [
    'Cabañas de troncos a orillas del Inarijärvi, 4–6 huéspedes, costa privada, sauna de leña, equipo para pescar en el hielo.',
    'Villas remotas en la naturaleza, sensación off-grid con confort total, horas de bosque virgen en cualquier dirección.',
    'Cabañas regentadas por familias sami, pequeñas, personales, a menudo con tradición de pastoreo de renos y narración in situ.',
    'Refugios aurora de cristal al norte del pueblo de Inari, diseñados específicamente para observar el cielo en latitudes altas.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Puerta a la naturaleza UKK, 50 min al sur.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'La capital de Laponia y principal punto de llegada.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'El gran pueblo de esquí con centro peatonal.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'En la tranquila orilla oriental del lago Inari, lejos de las luces de los pueblos. Pesca, saunas y salidas de auroras sobre el hielo del lago.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'A 20 min del aeropuerto de Ivalo, cabañas con techo de cristal, servicio de aviso por aurora.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Lodge de diseño de arquitectos, todo suites, entre Inari y Saariselkä.' },
    { name: 'Todos los alojamientos de Inari', href: HOTEL_SEARCH_FOR('es').inari, sid: 'destination_inari_all_search', note: 'Consulte todas las propiedades de Inari en Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Desde el aeropuerto de Ivalo (IVL)', detail: 'Vuelos directos desde Helsinki todo el año; en invierno rutas estacionales desde Londres-Gatwick y París, entre otras. 50 km / 40 min al norte hasta el pueblo de Inari.' },
    { mode: 'bus', label: 'Traslado del aeropuerto a Inari', detail: 'Traslado reservado o taxi desde IVL (~40 min). El bus sin reserva solo va hacia Saariselkä.' },
    { mode: 'car', label: 'Taxi o traslado pre-reservado', detail: '60–80 € de IVL al pueblo de Inari. La mayoría de las propiedades premium ofrecen traslado privado.' },
    { mode: 'car', label: 'Conducir desde Saariselkä', detail: '50 min por la E75. Excursión fácil si su base es Saariselkä, muchos viajeros reparten las noches.' },
  ],
  carRental: {
    href: CARS_FOR('es').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Recogida en el aeropuerto de Ivalo (IVL)',
    blurb: '40 min al pueblo de Inari · imprescindible para las cabañas de Nellim y la orilla del lago',
  },
  dayPlan: [
    { day: '01', title: 'Aterrizaje · cabaña junto al lago', body: 'Vuelo al mediodía a IVL, conducir al norte hasta el pueblo de Inari o más lejos hasta Nellim. Acomodarse, sauna, paseo por la orilla. El silencio de Inari se asienta a la segunda hora.' },
    { day: '02', title: 'Cultura sami · museo Siida', body: 'Mañana en Siida (el museo sami indígena, la colección sami más completa de los países nórdicos). Almuerzo en el pueblo. Por la tarde, pesca en hielo o paseo guiado por el bosque.' },
    { day: '03', title: 'Motonieve en el lago Inari', body: 'Salida guiada en motonieve por el lago helado, con vistas a la isla sagrada de Ukonkivi (no se desembarca en ella). En invierno oscurece a las 14:30, vuelta a la cabaña para la larga ventana de aurora.' },
    { day: '04', title: 'Salida pausada', body: 'Visita a una granja de renos, última sauna, vuelta a IVL. Amplíe 2 días si puede, Inari recompensa la calma.' },
  ],
  heroH1: 'Alojamiento en Inari',
  seoTitle: 'Alojamiento en Inari. Cabañas junto al lago y villas aurora',
  seoDescription: 'Dónde alojarse en Inari. Cabañas de troncos con orilla privada en el lago Inari, Aurora Village y Wilderness Hotel Nellim. La capital sami.',
}

const ptBR: DestinationBody = {
  tagline: 'Capital sámi, o terceiro maior lago da Finlândia e as cabanas mais remotas da Lapônia finlandesa.',
  description: `Inari é a capital da cultura sámi finlandesa e o maior município da Finlândia em área. O Lago Inari, Inarijärvi, tem 1.040 km² salpicados por 3.000 ilhas, é o terceiro maior lago do país e um dos corpos d'água mais cristalinos da Europa.

Este é o norte profundo. As cabanas aqui são genuinamente remotas: dez minutos de carro a partir da vila podem deixar você em uma margem sem nenhuma outra luz visível em 180° de horizonte. O museu SIIDA na vila de Inari ancora o patrimônio sámi, e a natureza ao redor se estende para os platôs de tundra da fronteira de Utsjoki.`,
  facts: [
    { label: 'Tamanho do lago', value: '1.040 km²' },
    { label: 'Ilhas do Lago Inari', value: '3.000' },
    { label: 'Museu sámi', value: 'Siida' },
    { label: 'Aeroporto mais próximo', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Exclusividade do Lago Inari', body: 'As propriedades na margem do lago ficam propositalmente afastadas. Cais privativos, buracos para pesca no gelo no inverno, no verão, passeios de barco contornando a ilha sagrada Ukonkivi (desembarques não são mais permitidos).' },
    { title: 'Museu sámi e centro de natureza SIIDA', body: 'A melhor introdução à cultura sámi nos países nórdicos, história indígena, língua e ecologia de Sápmi, tudo em um único edifício.' },
    { title: 'Aurora sobre águas abertas', body: 'A margem do lago oferece um raro céu desimpedido em 180°. No inverno, os reflexos da aurora na superfície congelada tornam a observação especialmente dramática.' },
    { title: 'Tradições alimentares sámi', body: 'As cozinhas locais servem poronkäristys (rena salteada), salvelino defumado a frio, sobremesas de amora-ártica, ingredientes da terra ao seu redor.' },
    { title: 'Caminhadas na tundra', body: 'Ao norte de Inari, a linha das árvores se afina até a tundra aberta da Lapônia. As caminhadas de verão por Kevo e Utsjoki são o que a Europa oferece de mais remoto.' },
    { title: 'Acesso a huskies e snowmobile no inverno', body: 'Canis em torno de Inari operam rotas de trenó sobre o gelo do Inarijärvi, aberto, sem árvores, surpreendentemente rápido e silencioso.' },
  ],
  whenToGo: `Fim de setembro a início de abril é temporada de aurora; nesta latitude, o oval auroral fica frequentemente sobre o céu.
Meados de junho a fim de julho é sol da meia-noite: o sol não se põe por cerca de seis semanas.
Meados de agosto traz a ruska (cor de outono) curta e intensa, vermelhos e laranjas pela tundra.`,
  howToGet: `Voe até Ivalo (IVL), traslado de 40 min. Voos diários diretos Helsinque – Ivalo, rotas charter sazonais do Reino Unido e da Europa central.
Alugue um carro, as melhores cabanas ficam em estradas secundárias à beira do lago e exigem transporte próprio.
Para viagens prolongadas na natureza, a estrada continua até Utsjoki e a fronteira com a Noruega.`,
  stayTypes: [
    'Cabanas de tronco à beira do Inarijärvi, 4–6 hóspedes, costa privativa, sauna a lenha, equipamento para pesca no gelo.',
    'Vilas remotas no mato, sensação off-grid com conforto total, horas de floresta intocada em qualquer direção.',
    'Cabanas administradas por famílias sámi, pequenas, pessoais, frequentemente com herança de pastoreio de renas e narração no local.',
    'Refúgios aurora de vidro ao norte da vila de Inari, projetados especificamente para observação do céu em alta latitude.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Portal para a natureza UKK, 50 min ao sul.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'A capital da Lapônia e principal ponto de chegada.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'A grande vila de esqui com centro a pé.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Na tranquila margem leste do Lago Inari, longe das luzes dos vilarejos. Pesca, saunas e passeios de aurora sobre o gelo do lago.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: 'A 20 min do aeroporto de Ivalo, cabanas com teto de vidro, serviço de despertar por aurora.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Lodge projetado por arquitetos, todo em suítes, entre Inari e Saariselkä.' },
    { name: 'Todas as hospedagens de Inari', href: HOTEL_SEARCH_FOR('pt-BR').inari, sid: 'destination_inari_all_search', note: 'Veja todas as propriedades de Inari no Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Do Aeroporto de Ivalo (IVL)', detail: 'Voos diretos de Helsinque o ano todo; no inverno, rotas sazonais de Londres-Gatwick e Paris, entre outras. 50 km / 40 min ao norte até a vila de Inari.' },
    { mode: 'bus', label: 'Transfer do aeroporto até Inari', detail: 'Transfer reservado ou táxi do IVL (~40 min). O ônibus sem reserva vai apenas na direção de Saariselkä.' },
    { mode: 'car', label: 'Táxi ou traslado pré-agendado', detail: '€60–80 de IVL até a vila de Inari. A maioria das propriedades premium oferece traslado privativo.' },
    { mode: 'car', label: 'Dirigir a partir de Saariselkä', detail: '50 min pela E75. Bate-volta fácil se sua base for Saariselkä, muitos viajantes dividem as noites.' },
  ],
  carRental: {
    href: CARS_FOR('pt-BR').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: 'Retirada no Aeroporto de Ivalo (IVL)',
    blurb: '40 min até a vila de Inari · essencial para Nellim e cabanas à beira do Lago Inari',
  },
  dayPlan: [
    { day: '01', title: 'Pouso · cabana à beira do lago', body: 'Voo do meio-dia para IVL, dirigir ao norte até a vila de Inari ou mais adiante até Nellim. Acomodar-se, sauna, caminhada à beira do lago. O silêncio de Inari se instala já na segunda hora.' },
    { day: '02', title: 'Cultura sámi · museu Siida', body: 'Manhã no Siida (o museu indígena sámi, a coleção sámi mais completa dos países nórdicos). Almoço na vila. À tarde, pesca no gelo ou caminhada guiada pela floresta.' },
    { day: '03', title: 'Snowmobile no Lago Inari', body: 'Passeio guiado de snowmobile pelo lago congelado, com vista para a ilha sagrada Ukonkivi (sem desembarcar nela). No inverno escurece às 14:30, de volta à cabana para a longa janela de aurora.' },
    { day: '04', title: 'Partida lenta', body: 'Visita a uma fazenda de renas, última sauna, retorno a IVL. Estenda 2 dias se possível, Inari recompensa quem fica devagar.' },
  ],
  heroH1: 'Hospedagem em Inari',
  seoTitle: 'Hospedagem em Inari. Cabanas à beira do lago e vilas aurora',
  seoDescription: 'Onde ficar em Inari. Cabanas de tronco com margem privativa no Lago Inari, Aurora Village e Wilderness Hotel Nellim. A capital sámi.',
}

const zhCN: DestinationBody = {
  tagline: '薩米文化首府、芬蘭第三大湖，以及芬蘭拉普蘭最偏遠的小屋。',
  description: `伊納里是芬蘭薩米文化的首府，也是芬蘭面積最大的市鎮。伊納里湖(Inarijärvi)面積1,040平方公里，點綴著3,000座小島，是芬蘭第三大湖，也是歐洲最清澈的水體之一。

這裡是深北。這裡的小屋是真正意義上的偏遠：從村莊驅車十分鐘，就可置身於180°地平線上看不到其他燈光的湖岸。伊納里村中的SIIDA博物館是薩米文化的核心，周圍的荒野延伸至烏茨約基邊境的苔原高原。`,
  facts: [
    { label: '湖面面積', value: '1,040平方公里' },
    { label: '伊納里湖島嶼', value: '3,000座' },
    { label: '薩米博物館', value: 'Siida' },
    { label: '最近機場', value: 'IVL 40分鐘' },
  ],
  highlights: [
    { title: '伊納里湖的獨享感', body: '湖岸住宿刻意彼此疏遠。私人碼頭、冬季冰釣孔、夏季可乘船巡遊，途經神聖的Ukonkivi島（現已禁止登島）。' },
    { title: 'SIIDA薩米博物館與自然中心', body: '在北歐最好的薩米文化入門。原住民歷史、語言、Sápmi的生態，集合於一棟建築。' },
    { title: '開闊水面上的極光', body: '湖岸提供罕見的180°無遮擋天空。冬季，極光在冰面上的倒影使觀賞格外震撼。' },
    { title: '薩米飲食傳統', body: '當地廚房供應poronkäristys（炒馴鹿）、冷燻北極紅點鮭、雲莓甜點。食材都來自周邊土地。' },
    { title: '苔原山地健行', body: '伊納里以北樹線漸稀，過渡到開闊的拉普蘭苔原。穿越Kevo與烏茨約基的夏季健行，是歐洲最偏遠的體驗之一。' },
    { title: '冬季哈士奇與雪上摩托車', body: '伊納里周邊犬舍在凍結的Inarijärvi湖面上開闢雪橇路線。開闊、無樹，出奇地快且寂靜。' },
  ],
  whenToGo: `9月下旬至4月初是極光季；此緯度上，極光橢圓帶常常正懸頭頂。
6月中旬至7月下旬是午夜陽光季：大約六週時間太陽不落。
8月中旬迎來短暫而濃烈的ruska（秋色）。苔原一片紅橙。`,
  howToGet: `飛往伊瓦洛(IVL)，接送40分鐘。每日有赫爾辛基。伊瓦洛直飛，冬季還有來自英國與中歐的季節包機。
租車。最棒的小屋位於湖畔小路，需要私人車輛。
若進行長途荒野旅行，公路繼續通往Utsjoki及挪威邊境。`,
  stayTypes: [
    '伊納里湖畔原木小屋。可住4–6人，私人湖岸、柴燒桑拿、冰釣裝備。',
    '偏遠荒野別墅。脫網般的體驗與完整舒適，任何方向都是幾小時的未受干擾森林。',
    '薩米家庭經營的小屋。小巧而具個性，常伴有馴鹿放牧傳統與現場講述。',
    '伊納里村以北的極光玻璃靜修屋。專為高緯度觀星而設計。',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '通往UKK荒野的入口，南行50分鐘。' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '拉普蘭首府，主要的抵達地點。' },
    { name: 'Levi', href: '/destinations/levi', blurb: '大型滑雪村莊，可步行的中心區。' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: '位於伊納里湖靜謐的東岸，遠離村鎮燈光。冰湖上的垂釣、桑拿與極光之旅。' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '距伊瓦洛機場20分鐘。玻璃屋頂小屋，提供極光喚醒服務。' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: '位於伊納里與薩利色爾卡之間，由建築師設計的全套房小屋。' },
    { name: '伊納里全部住宿', href: HOTEL_SEARCH_FOR('zh-CN').inari, sid: 'destination_inari_all_search', note: '在Trip.com瀏覽伊納里所有房源。' },
  ],
  transport: [
    { mode: 'plane', label: '從伊瓦洛機場(IVL)出發', detail: '赫爾辛基直飛全年營運；冬季有倫敦蓋特威克、巴黎等季節性航線。北行50公里 / 40分鐘抵達伊納里村。' },
    { mode: 'bus', label: '機場至伊納里接駁', detail: '需預訂接駁車或從IVL乘計程車（約40分鐘）。免預訂機場巴士僅開往薩利色爾卡方向。' },
    { mode: 'car', label: '計程車或預訂接送', detail: '從IVL至伊納里村60–80歐元。大多數高檔房源提供私人接送。' },
    { mode: 'car', label: '從薩利色爾卡自駕', detail: '沿E75行駛50分鐘。如以薩利色爾卡為基地，日遊輕鬆。許多旅客分宿兩地。' },
  ],
  carRental: {
    href: CARS_FOR('zh-CN').fromIvalo,
    sid: 'destination_inari_cars_ivl',
    airport: '伊瓦洛機場(IVL)取車',
    blurb: '至伊納里村40分鐘 · Nellim與伊納里湖畔小屋必備',
  },
  dayPlan: [
    { day: '01', title: '抵達 · 湖畔小屋', body: '中午抵達IVL，向北驅車至伊納里村或更遠的Nellim。安頓、桑拿、湖邊散步。第二個小時，伊納里的寂靜就會沉下來。' },
    { day: '02', title: '薩米文化 · Siida博物館', body: '上午在Siida（薩米原住民博物館，北歐最完整的薩米館藏）。在伊納里村午餐。下午冰釣或隨導遊森林漫步。' },
    { day: '03', title: '伊納里湖雪上摩托車', body: '由導遊帶領，乘雪上摩托車馳騁於凍結的湖面，遠眺神聖的Ukonkivi島（不可登島）。冬季14:30天即暗。回到小屋，迎接漫長的極光時段。' },
    { day: '04', title: '緩慢啟程', body: '馴鹿農場參觀、最後一次桑拿、驅車返回IVL。條件允許就多加兩天。伊納里慢遊回報最豐。' },
  ],
  heroH1: '伊納里住宿',
  seoTitle: '伊納里住宿，湖畔小木屋與極光別墅',
  seoDescription: '芬蘭拉普蘭伊納里住宿指南。擁有私人湖岸的伊納里湖畔原木小屋、Aurora Village與Wilderness Hotel Nellim。薩米文化首府、暗空。',
}

const sv: DestinationBody = {
  tagline: 'Samisk huvudort, Finlands tredje största sjö och de mest avlägsna stugorna i finska Lappland.',
  description: `Inari är huvudorten för den finska samiska kulturen och Finlands största kommun till ytan. Inarisjön, Inarijärvi, är 1 040 km² med 3 000 öar, landets tredje största sjö och ett av Europas klaraste vatten.

Det här är djupa norr. Stugorna är på riktigt avlägsna: tio minuters bilresa från byn kan sätta dig på en strand där inga andra ljus syns över 180° av horisonten. Museet SIIDA i Inari by är navet för det samiska kulturarvet, och vildmarken runtom sträcker sig upp mot tundraplatåerna vid gränsen mot Utsjoki.`,
  facts: [
    { label: 'Sjöns yta', value: '1 040 km²' },
    { label: 'Öar i Inarisjön', value: '3 000' },
    { label: 'Samiskt museum', value: 'Siida' },
    { label: 'Närmaste flygplats', value: 'IVL 40 min' },
  ],
  highlights: [
    { title: 'Utrymme vid Inarisjön', body: 'Boendena vid sjöstranden ligger medvetet långt från varandra. Egen brygga, pimpelhål på vintern och båtturer på sommaren förbi den heliga ön Ukonkivi (det är inte längre tillåtet att gå i land).' },
    { title: 'SIIDA, samiskt museum och naturum', body: 'Den bästa introduktionen till samisk kultur i Norden: urfolkets historia, språket och Sápmis ekologi, allt i samma byggnad.' },
    { title: 'Norrsken över öppet vatten', body: 'Sjöstranden ger en ovanligt fri himmel över 180°. På vintern speglas norrskenet i den frusna ytan, vilket gör upplevelsen ovanligt stark.' },
    { title: 'Samiska mattraditioner', body: 'Köken här serverar poronkäristys (stekt renskav), kallrökt röding och desserter på hjortron, med råvaror från marken runt omkring dig.' },
    { title: 'Vandring på kalfjället', body: 'Norr om Inari tynar trädgränsen ut i öppet lappländskt fjäll. Sommarvandring över Kevo och Utsjoki är så avlägsen som Europa blir.' },
    { title: 'Hundspann och snöskoter på vintern', body: 'Hundgårdarna runt Inari kör slädleder ut på Inarisjöns is: vidöppet, inga träd, ovanligt snabbt och tyst.' },
  ],
  whenToGo: `Slutet av september–början av april är norrskenssäsong; på den här breddgraden ligger norrskensovalen regelbundet rakt över huvudet.
Mitten av juni–slutet av juli är midnattssol: solen går inte ner på ungefär sex veckor.
Mitten av augusti ger den korta, intensiva ruskan (höstfärgerna), rött och orange över fjället.`,
  howToGet: `Flyg till Ivalo (IVL), 40 min transfer. Direkt Helsingfors–Ivalo dagligen, säsongsvisa charterlinjer från Storbritannien och Centraleuropa.
Hyr bil: de bästa stugorna ligger vid sidovägar längs sjöstranden och kräver egen transport.
För längre vildmarksresor fortsätter vägen till Utsjoki och norska gränsen.`,
  stayTypes: [
    'Timmerstugor vid Inarisjön, 4–6 gäster, egen strand, vedeldad bastu och pimpelutrustning.',
    'Avlägsna vildmarksvillor, känslan av att vara utanför nätet men med full komfort, timmar av orörd skog i alla riktningar.',
    'Stugor som drivs av samiska familjer, små och personliga, ofta med renskötsel i släkten och berättande på plats.',
    'Norrskensboenden i glas norr om Inari by, byggda just för att titta på himlen så här långt norrut.',
  ],
  siblings: [
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porten till UKK-vildmarken, 50 min söderut.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapplands huvudstad och främsta ankomstort.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Den stora skidbyn med ett centrum du går runt i.' },
  ],
  anchorProperties: [
    { name: 'Wilderness Hotel Nellim', propertyQuery: 'Wilderness Hotel Nellim', sid: 'destination_inari_nellim', note: 'Vid Inarisjöns stilla östra strand, långt från byarnas ljus. Fiske, bastur och norrskensturer ute på sjöisen.' },
    { name: 'Aurora Village Ivalo', propertyQuery: 'Aurora Village Ivalo', sid: 'destination_inari_aurora_village', note: '20 min från Ivalo flygplats, stugor med glastak och väckning när norrskenet kommer.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_inari_muotka', note: 'Arkitektritad lodge med bara sviter, mellan Inari och Saariselkä.' },
    { name: 'Alla boenden i Inari', href: HOTEL_SEARCH_FOR('sv').inari, sid: 'destination_inari_all_search', note: 'Bläddra bland boenden i Inari på Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Från Ivalo flygplats (IVL)', detail: 'Direktflyg från Helsingfors året runt; vintertid säsongsrutter från bl.a. London Gatwick och Paris. 50 km / 40 min norrut till Inari by.' },
    { mode: 'bus', label: 'Flygplatstransfer till Inari', detail: 'Förbokad transfer eller taxi från IVL (~40 min). Bussen utan bokning går bara mot Saariselkä.' },
    { mode: 'car', label: 'Taxi eller förbokad transfer', detail: '60–80 € från IVL till Inari by. De flesta premiumboenden erbjuder privat transfer.' },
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
    { day: '02', title: 'Samisk kultur · museet Siida', body: 'Förmiddag på Siida (samernas eget museum, med Nordens mest kompletta samiska samling). Lunch i Inari by. Pimpelfiske eller en guidad skogsvandring på eftermiddagen.' },
    { day: '03', title: 'Inarisjön med snöskoter', body: 'Ut på Inarisjöns is med snöskoter och guide, öppen is med den heliga ön Ukonkivi vid horisonten (själva ön är stängd för besök). Mörkt vid 14:30 på vintern, tillbaka i stugan i tid för det långa norrskensfönstret.' },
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
          nl: { eyebrow: 'We waren in oktober in Inari', title: 'Lunch in Ivalo, een nacht in Holiday Village Inari en een ochtend aan het Inarimeer', cta: 'Lees hoe Inari voelde', note: 'Het artikel is gemaakt in samenwerking met Visit Inari.' },
          sv: { eyebrow: 'Vi var i Inari i oktober', title: 'Lunch i Ivalo, en natt på Holiday Village Inari och en morgon vid Enare träsk', cta: 'Läs hur det kändes i Inari', note: 'Artikeln är gjord i samarbete med Visit Inari.' },
        },
      }}
    />
  )
}
