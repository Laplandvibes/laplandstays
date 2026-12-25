import DestinationPage, { type DestinationBody } from '../components/DestinationPage'
import { HOTEL_SEARCH_FOR, CARS_FOR } from '../lib/affiliate'
import { ROVANIEMI_HOTELS } from '../data/rovaniemiHotels'
import type { RovaniemiHotelsCopy } from './Rovaniemi.hotels.types'
import hotelsEn from './Rovaniemi.hotels.en'
import hotelsFi from './Rovaniemi.hotels.fi'
import hotelsDe from './Rovaniemi.hotels.de'
import hotelsKo from './Rovaniemi.hotels.ko'
import hotelsFr from './Rovaniemi.hotels.fr'
import hotelsIt from './Rovaniemi.hotels.it'
import hotelsNl from './Rovaniemi.hotels.nl'
import hotelsJa from './Rovaniemi.hotels.ja'
import hotelsEs from './Rovaniemi.hotels.es'
import hotelsPtBR from './Rovaniemi.hotels.ptBR'
import hotelsZhCN from './Rovaniemi.hotels.zhCN'
import hotelsSv from './Rovaniemi.hotels.sv'

/** Hotel list by area (22.10.2026): names, partner query and sub-id from data, the one-line note per language. */
const hotelGroups = (copy: RovaniemiHotelsCopy) =>
  copy.groups.map((g) => ({
    title: g.title,
    items: g.items.map(({ key, note }) => {
      const h = ROVANIEMI_HOTELS[key]
      return { name: h.name, propertyQuery: h.query, sid: h.sid, note }
    }),
  }))

const en: DestinationBody = {
  tagline: 'The capital of Finnish Lapland, Santa Claus Village and two rivers. Services are close, and the northern lights are a short drive away.',
  description: `Rovaniemi is the capital of Finnish Lapland and the first stop in the north for most visitors. The city lies close to the Arctic Circle, where the Kemijoki and Ounasjoki rivers meet, and has more than 66,000 residents.

Here you find restaurants, the Arktikum science centre and museum, and a library and city hall designed by Alvar Aalto. Santa Claus Village is on the Arctic Circle, about 8 km from the centre, and cabins are a short drive away. If you want the northern lights, wilderness and easy flights on the same trip, Rovaniemi is a good base.`,
  facts: [
    { label: 'Nearest airport', value: 'RVN 10 min' },
    { label: 'Population', value: '~66,000' },
    { label: 'Arctic Circle', value: '8 km from the centre' },
    { label: 'Santa Village', value: 'Open year-round' },
  ],
  highlights: [
    { title: 'Santa Claus Village on the Arctic Circle', body: 'A white line shows where the Arctic Circle crosses the square. Santa receives visitors every day of the year.' },
    { title: 'Arktikum museum', body: "A science centre and the Provincial Museum of Lapland in the same building on the bank of the Ounasjoki. You recognise it by the 172-metre glass corridor that points north." },
    { title: 'Ranua Wildlife Park', body: "80 km to the south. The park has about 50 northern and Arctic species, including polar bears, wolverines and lynx." },
    { title: 'Ounasvaara, right next to the city', body: 'Ski slopes, cross-country tracks and a summer bike park, about 10 minutes by car from the centre. The viewpoint is also a place to watch the northern lights.' },
    { title: 'Direct flights', body: 'Rovaniemi airport has the widest winter network in Lapland. In winter there are direct scheduled flights from up to 36 airports abroad, including London, Paris, Frankfurt and Vienna.' },
    { title: 'Cabins by the rivers', body: 'On the Kemijoki riverside and Ounasvaara, restaurants and shops are 15 minutes away. The darkest sky is further from the city lights.' },
  ],
  whenToGo: `You can see the northern lights from September to the end of March. November to February is the darkest and coldest time.
Rovaniemi has no true polar night. Even around Christmas the sun is up for a couple of hours, and the day is one long blue twilight.
In June and early July the sun does not set. That is the time for river cruises and rafting trips.`,
  howToGet: `Fly into Rovaniemi (RVN). In winter it has the most direct flights of all the Lapland airports.
VR's night train runs from Helsinki straight to Rovaniemi, and you can take your car on the train.
With a rental car you can go on to Levi, Ylläs, Pyhä and Saariselkä.`,
  stayTypes: [
    'Log cabins along the Kemijoki and Ounasjoki rivers for 4–8 guests. A sauna, a fireplace and a view of the river.',
    'Glass-roofed rooms and villas around Santa Claus Village. You can see the northern lights from bed.',
    'Hotels and apartments in the city centre. You can walk to restaurants, and safaris pick you up at the door.',
    'Cabins and hotels on Ounasvaara, five minutes from the centre. Slopes in winter, trails in summer.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'One of the biggest ski resorts in Finland, two hours north by car.' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'A quieter fell resort, 2.5 hours by car to the north-west.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'On the edge of Urho Kekkonen National Park, three hours north by car.' },
    { name: 'Glass igloos compared', href: '/glass-igloos', blurb: '11 glass igloo resorts around Rovaniemi and further north, sorted by area and airport.' },
    { name: 'Ice and snow hotels', href: '/ice-hotels', blurb: 'Arctic SnowHotel near Rovaniemi and two other places to sleep in the snow this winter.' },
  ],
  anchorIntro: hotelsEn.intro,
  anchorGroups: hotelGroups(hotelsEn),
  anchorProperties: [
    { name: 'All Rovaniemi accommodation', href: HOTEL_SEARCH_FOR('en').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Browse Rovaniemi hotels and cabins on Sembo or Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'From Rovaniemi Airport (RVN)', detail: 'Flights from Helsinki all year, in winter also from London, Paris, Barcelona and Madrid. The centre is 10 km away, about 15 minutes.' },
    { mode: 'bus', label: 'RVN airport bus', detail: '€8 one way, about 15 minutes to the centre. The bus meets flights between 9:00 and 21:00. At other times you need a taxi.' },
    { mode: 'car', label: 'Taxi to centre', detail: 'About €35–42 for one to four people. Some hotels arrange transfers, so ask when you book.' },
    { mode: 'train', label: 'Helsinki–Rovaniemi sleeper', detail: 'VR night train from Helsinki, your own cabin from €59. The price covers the whole cabin, and a car space costs from €49.' },
  ],
  carRental: {
    href: CARS_FOR('en').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: 'Pickup at Rovaniemi Airport (RVN)',
    blurb: '10 km to the city · cars available all year',
  },
  dayPlan: [
    { day: '01', title: 'Arrival and Santa Claus Village', body: 'The airport is 10 km from the city. Drop your bags and go straight to Santa Claus Village. Step across the Arctic Circle, post a card and have dinner in the city centre.' },
    { day: '02', title: 'Husky safari and floating in the ice', body: 'Book a husky safari in advance, for example at Apukka. In the afternoon you float in icy water in a dry suit that keeps you warm. In the evening, look for the northern lights from Ounasvaara.' },
    { day: '03', title: 'Arktikum and the city', body: 'Half a day at Arktikum and lunch in the city. The afternoon is free, and in winter you have time for a day visit to the snow hotel at Lehtojärvi, 26 km away.' },
    { day: '04', title: 'A slow morning and onwards', body: 'A last sauna and breakfast. Fly home from Rovaniemi or take a rental car to Levi, two hours away.' },
  ],
  heroH1: 'Rovaniemi Accommodation',
  seoTitle: 'Rovaniemi Accommodation. Hotels and Cabins, Area by Area',
  seoDescription: 'Rovaniemi hotels by area. The city centre, Ounasvaara hill, Santa Claus Village and resorts outside town, plus cabins and glass igloos nearby.',
}

const fi: DestinationBody = {
  tagline: 'Lapin pääkaupunki, Joulupukin Pajakylä ja kaksi jokea. Palvelut ovat lähellä, ja revontulia varten riittää lyhyt ajomatka.',
  description: `Rovaniemi on Lapin pääkaupunki ja useimpien ensimmäinen pysähdys pohjoisessa. Kaupunki on lähellä napapiiriä Kemijoen ja Ounasjoen yhtymäkohdassa, ja asukkaita on yli 66 000.

Täältä löydät ravintolat, Arktikumin sekä Alvar Aallon suunnitteleman kirjaston ja kaupungintalon. Joulupukin Pajakylä on napapiirillä noin 8 km keskustasta, ja mökkejä on lyhyen ajomatkan päässä. Jos haluat samalle matkalle revontulia, erämaata ja helpot lentoyhteydet, Rovaniemi on hyvä tukikohta.`,
  facts: [
    { label: 'Lähin lentoasema', value: 'RVN 10 min' },
    { label: 'Väkiluku', value: '~66 000' },
    { label: 'Napapiiri', value: '8 km keskustasta' },
    { label: 'Pajakylä', value: 'Auki ympäri vuoden' },
  ],
  highlights: [
    { title: 'Joulupukin Pajakylä napapiirillä', body: 'Valkoinen viiva näyttää, missä napapiiri kulkee aukion poikki. Joulupukki ottaa vieraita vastaan vuoden jokaisena päivänä.' },
    { title: 'Arktikum', body: 'Tiedekeskus ja Lapin maakuntamuseo samassa talossa Ounasjoen rannalla. Rakennuksen tunnistaa 172 metrin lasikäytävästä, joka osoittaa pohjoiseen.' },
    { title: 'Ranuan eläinpuisto', body: '80 km etelään. Puistossa on noin 50 pohjoista ja arktista eläinlajia, myös jääkarhuja, ahmoja ja ilveksiä.' },
    { title: 'Ounasvaara kaupungin vieressä', body: 'Laskettelurinteet, ladut ja kesällä pyöräpuisto noin 10 minuutin ajomatkan päässä keskustasta. Näköalapaikalta voi katsella myös revontulia.' },
    { title: 'Suorat lennot', body: 'Rovaniemen lentokentällä on Lapin laajin talviverkosto. Talvella suoria reittilentoja tulee jopa 36 ulkomaan kentältä, muun muassa Lontoosta, Pariisista, Frankfurtista ja Wienistä.' },
    { title: 'Mökit jokivarressa', body: 'Kemijoen varressa ja Ounasvaaralla pääset ravintoloihin ja kauppaan 15 minuutissa. Pimein taivas on kauempana kaupungin valoista.' },
  ],
  whenToGo: `Revontulia näkee syyskuusta maaliskuun loppuun. Marraskuusta helmikuuhun on pimeintä ja kylmintä.
Varsinaista kaamosta Rovaniemellä ei ole. Jouluaikaankin aurinko nousee pariksi tunniksi, ja päivä on pitkää sinistä hämärää.
Kesäkuussa ja heinäkuun alussa aurinko ei laske. Silloin tehdään jokiristeilyjä ja koskenlaskuretkiä.`,
  howToGet: `Lennä Rovaniemelle (RVN). Talvella sinne on Lapin kentistä eniten suoria lentoja.
VR:n yöjuna tulee Helsingistä suoraan Rovaniemelle, ja auton saa mukaan junaan.
Vuokra-autolla pääsee jatkamaan Leville, Ylläkselle, Pyhälle ja Saariselälle.`,
  stayTypes: [
    'Hirsimökit Kemijoen ja Ounasjoen varrella 4–8 hengelle. Sauna, takka ja näkymä joelle.',
    'Lasikattoiset huoneet ja villat Joulupukin Pajakylän ympärillä. Revontulet näkee sängystä.',
    'Hotellit ja huoneistot keskustassa. Ravintoloihin kävellään, ja safarit noutavat ovelta.',
    'Ounasvaaran mökit ja hotellit viiden minuutin päässä keskustasta. Talvella rinteet, kesällä polut.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Yksi Suomen suurimmista hiihtokeskuksista, 2 tunnin ajomatka pohjoiseen.' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Rauhallisempi tunturi, 2,5 tunnin ajomatka luoteeseen.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Urho Kekkosen kansallispuiston reunalla, 3 tunnin ajomatka pohjoiseen.' },
    { name: 'Iglumajoitus Lapissa', href: '/iglumajoitus', blurb: 'Miten lasi-iglu, lumi-iglu ja igluhotelli eroavat ja missä iglut ovat.' },
    { name: 'Jää- ja lumihotellit', href: '/ice-hotels', blurb: 'Arctic SnowHotel Rovaniemen lähellä ja kaksi muuta paikkaa, joissa voi nukkua lumessa tänä talvena.' },
  ],
  anchorIntro: hotelsFi.intro,
  anchorGroups: hotelGroups(hotelsFi),
  anchorProperties: [
    { name: 'Kaikki Rovaniemen majoitukset', href: HOTEL_SEARCH_FOR('fi').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Selaa kaikkia Rovaniemen hotelleja ja mökkejä Sembossa.' },
  ],
  transport: [
    { mode: 'plane', label: 'Rovaniemen lentokentältä (RVN)', detail: 'Lentoja Helsingistä ympäri vuoden, talvella myös Lontoosta, Pariisista, Barcelonasta ja Madridista. Keskustaan on 10 km eli noin 15 minuuttia.' },
    { mode: 'bus', label: 'Lentokenttäbussi', detail: '8 € suuntaansa, keskustaan noin 15 minuuttia. Bussi on lentoja vastassa kello 9–21, muina aikoina tarvitset taksin.' },
    { mode: 'car', label: 'Taksi keskustaan', detail: 'Noin 35–42 € 1–4 hengelle. Osa hotelleista järjestää kuljetuksen, joten kysy sitä varatessasi.' },
    { mode: 'train', label: 'Yöjuna Helsinki–Rovaniemi', detail: 'VR:n yöjuna Helsingistä, oma hytti alkaen 59 €. Hinta koskee koko hyttiä, ja autopaikka maksaa alkaen 49 €.' },
  ],
  carRental: {
    href: CARS_FOR('fi').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: 'Nouto Rovaniemen lentokentältä (RVN)',
    blurb: '10 km kaupunkiin · autoja saa ympäri vuoden',
  },
  dayPlan: [
    { day: '01', title: 'Saapuminen ja Joulupukin Pajakylä', body: 'Kentältä on 10 km kaupunkiin. Jätä laukut ja lähde suoraan Pajakylään. Astu napapiirin yli, lähetä kortti ja syö illalla keskustassa.' },
    { day: '02', title: 'Huskysafari ja kellunta avannossa', body: 'Varaa huskysafari etukäteen esimerkiksi Apukasta. Iltapäivällä kellutaan jäisessä vedessä kuivapuvussa, joka pitää sinut lämpimänä. Illalla revontulia katsomaan Ounasvaaralle.' },
    { day: '03', title: 'Arktikum ja kaupunki', body: 'Puoli päivää Arktikumissa ja lounas kaupungissa. Iltapäivä on vapaa, ja talvella ehtii päiväkäynnille lumihotelliin Lehtojärvelle, jonne on 26 km.' },
    { day: '04', title: 'Rauhallinen aamu ja lähtö', body: 'Viimeinen sauna ja aamiainen. Lennä kotiin Rovaniemeltä tai jatka vuokra-autolla Leville, jonne on kaksi tuntia.' },
  ],
  heroH1: 'Rovaniemen hotellit ja majoitus alueittain',
  seoTitle: 'Rovaniemen hotellit ja majoitus alueittain',
  seoDescription: 'Rovaniemen hotellit alueittain. Keskusta, Ounasvaara, Joulupukin Pajakylä ja lomakohteet kaupungin ulkopuolella. Mukana myös lähiseudun mökit ja lasi-iglut.',
}

const de: DestinationBody = {
  tagline: 'Die Hauptstadt von Finnisch-Lappland, das Weihnachtsmanndorf und zwei Flüsse. Alles ist nah, und für Polarlichter genügt eine kurze Autofahrt.',
  description: `Rovaniemi ist die Hauptstadt von Finnisch-Lappland und für die meisten Reisenden die erste Station im Norden. Die Stadt liegt nahe am Polarkreis, wo Kemijoki und Ounasjoki zusammenfließen, und hat mehr als 66.000 Einwohner.

Hier finden Sie Restaurants, das Wissenschaftszentrum und Museum Arktikum sowie eine Bibliothek und ein Rathaus nach Entwürfen von Alvar Aalto. Das Weihnachtsmanndorf liegt am Polarkreis, etwa 8 km vom Zentrum, und Hütten erreichen Sie nach kurzer Fahrt. Wenn Sie auf einer Reise Polarlichter, Wildnis und bequeme Flüge möchten, ist Rovaniemi eine gute Basis.`,
  facts: [
    { label: 'Nächster Flughafen', value: 'RVN 10 min' },
    { label: 'Einwohner', value: '~66.000' },
    { label: 'Polarkreis', value: '8 km vom Zentrum' },
    { label: 'Weihnachts\u00ADmanndorf', value: 'Ganzjährig geöffnet' },
  ],
  highlights: [
    { title: 'Weihnachtsmanndorf am Polarkreis', body: 'Eine weiße Linie zeigt, wo der Polarkreis über den Platz verläuft. Der Weihnachtsmann empfängt an jedem Tag des Jahres Besucher.' },
    { title: 'Arktikum-Museum', body: 'Ein Wissenschaftszentrum und das Provinzmuseum von Lappland in einem Gebäude am Ufer des Ounasjoki. Sie erkennen es am 172 Meter langen Glasgang, der nach Norden zeigt.' },
    { title: 'Wildpark Ranua', body: '80 km weiter südlich. Im Park leben rund 50 nordische und arktische Tierarten, darunter Eisbären, Vielfraße und Luchse.' },
    { title: 'Ounasvaara, direkt neben der Stadt', body: 'Skipisten, Loipen und im Sommer ein Bikepark, etwa 10 Autominuten vom Zentrum entfernt. Vom Aussichtspunkt lassen sich auch Polarlichter beobachten.' },
    { title: 'Flugverbindungen', body: 'Der Flughafen Rovaniemi hat das größte Winterflugnetz in Lappland. Im Winter gibt es direkte Linienflüge von bis zu 36 Flughäfen im Ausland, darunter London, Paris, Frankfurt und Wien.' },
    { title: 'Hüttengebiete an den Flüssen', body: 'Am Kemijoki und auf dem Ounasvaara sind Restaurants und Geschäfte 15 Minuten entfernt. Am dunkelsten ist der Himmel weiter weg von den Lichtern der Stadt.' },
  ],
  whenToGo: `Polarlichter können Sie von September bis Ende März sehen. Am dunkelsten und kältesten ist es von November bis Februar.
Eine echte Polarnacht gibt es in Rovaniemi nicht. Selbst um Weihnachten steht die Sonne etwa zwei Stunden am Himmel, und der Tag ist eine einzige lange blaue Dämmerung.
Im Juni und Anfang Juli geht die Sonne nicht unter. Das ist die Zeit für Flussfahrten und Rafting-Touren.`,
  howToGet: `Fliegen Sie nach Rovaniemi (RVN), dem Flughafen mit den besten Verbindungen in Lappland.
Die finnische Bahn fährt mit Nachtzügen und Autotransport von Helsinki direkt zum Bahnhof Rovaniemi.
Ein Mietwagen für die Weiterfahrt ist leicht zu bekommen, und die Stadt ist ein guter Ausgangspunkt für Autoreisen ins Innere Lapplands.`,
  stayTypes: [
    'Blockhütten am Ufer des Kemijoki und des Ounasjoki, 4–8 Gäste, Sauna, Kamin, freier Blick auf den Fluss.',
    'Polarlicht-Glasvillen rund um das Weihnachtsmanndorf, gebaut für das Erlebnis am Polarkreis, mit Blick aus dem Schlafzimmer in den Himmel.',
    'Designer-Apartments im Stadtzentrum, Restaurants zu Fuß erreichbar, eine gute Basis für Safaris als Tagesausflug.',
    'Chalets am Hang des Ounasvaara, Ski-in im Winter, Radstrecken im Sommer, freie, dunkle Sicht auf Polarlichter fünf Minuten vom Zentrum.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Eines der größten Skidörfer Finnlands, 2 h nördlich.' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Ein ruhigeres Fjäll-Ziel, 2,5 Autostunden nordwestlich.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Tor zur Wildnis, 3 h weiter nördlich.' },
    { name: 'Glasiglus im Vergleich', href: '/glass-igloos', blurb: '11 Glasiglu-Resorts rund um Rovaniemi und weiter im Norden, nach Region und Flughafen.' },
    { name: 'Eis- und Schneehotels', href: '/ice-hotels', blurb: 'Das Arctic SnowHotel bei Rovaniemi und zwei weitere Orte, an denen Sie diesen Winter im Schnee schlafen können.' },
  ],
  anchorIntro: hotelsDe.intro,
  anchorGroups: hotelGroups(hotelsDe),
  anchorProperties: [
    { name: 'Alle Rovaniemi-Unterkünfte', href: HOTEL_SEARCH_FOR('de').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Stöbern Sie in Rovaniemi-Hotels und Hütten bei Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ab Flughafen Rovaniemi (RVN)', detail: 'Flüge ab Helsinki das ganze Jahr, im Winter auch aus London, Paris, Barcelona und Madrid. Das Zentrum ist 10 km entfernt, etwa 15 Minuten.' },
    { mode: 'bus', label: 'RVN-Flughafenbus', detail: '8 € für die einfache Fahrt, etwa 15 Minuten ins Zentrum. Zwischen 9 und 21 Uhr ist der Bus auf die Flüge abgestimmt. Zu anderen Zeiten brauchen Sie ein Taxi.' },
    { mode: 'car', label: 'Taxi ins Zentrum', detail: 'Etwa 35–42 € für eine bis vier Personen. Manche Hotels organisieren Transfers, fragen Sie bei der Buchung danach.' },
    { mode: 'train', label: 'Nachtzug Helsinki–Rovaniemi', detail: 'Nachtzug von VR ab Helsinki, eigenes Abteil ab 59 €. Der Preis gilt für das ganze Abteil, ein Stellplatz für das Auto kostet ab 49 €.' },
  ],
  carRental: {
    href: CARS_FOR('de').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: 'Abholung am Flughafen Rovaniemi (RVN)',
    blurb: '10 km bis in die Stadt · Mietwagen das ganze Jahr',
  },
  dayPlan: [
    { day: '01', title: 'Ankunft · Weihnachtsmanndorf', body: 'RVN 10 km vom Zentrum. Gepäck abstellen, direkt zum Weihnachtsmanndorf (ganzjährig geöffnet). Polarkreis-Linie überqueren, Postkarte abschicken. Abendessen im Nili in der Stadt.' },
    { day: '02', title: 'Husky + Eisfloating', body: 'Apukka oder ein nahegelegener Hof für eine Husky-Safari (vorbuchen). Nachmittags Eisfloating im Trockenanzug auf dem Ounasjoki, überraschend warm, völlig still. Chance auf Polarlichter vom Fjäll Ounasvaara.' },
    { day: '03', title: 'Arktikum + Stadtkultur', body: 'Ein halber Tag im Arktikum und Mittagessen in der Stadt. Der Nachmittag ist frei, und im Winter bleibt Zeit für einen Tagesbesuch im Schneehotel in Lehtojärvi, 26 km entfernt.' },
    { day: '04', title: 'Ruhiger Morgen · Weiterreise', body: 'Letzte Sauna, Frühstück in der Stadt. Entweder von RVN heimfliegen oder einen Mietwagen nehmen und 2 h nordwärts nach Levi für eine zweite Etappe fahren.' },
  ],
  heroH1: 'Hotels und Unterkünfte in Rovaniemi nach Lage',
  seoTitle: 'Hotels und Unterkünfte in Rovaniemi nach Lage',
  seoDescription: 'Hotels in Rovaniemi nach Lage. Stadtzentrum, Ounasvaara, Weihnachtsmanndorf und Resorts an Seen außerhalb der Stadt, dazu Hütten und Glasiglus in der Nähe.',
}

const ko: DestinationBody = {
  tagline: '핀란드 라플란드의 중심 도시로, 산타클로스 마을과 두 강이 있습니다. 편의시설이 가깝고, 차로 조금만 나가면 오로라를 볼 수 있습니다.',
  description: `로바니에미는 핀란드 라플란드의 중심 도시로, 대부분의 여행자가 북쪽에서 가장 먼저 들르는 곳입니다. 북극권 가까이, Kemijoki 강과 Ounasjoki 강이 만나는 곳에 자리하며 인구는 66,000명이 넘습니다.

이곳에는 레스토랑, 과학관이자 박물관인 Arktikum, 알바 알토가 설계한 도서관과 시청이 있습니다. 산타클로스 마을은 도심에서 약 8km 떨어진 북극권 선 위에 있고, 캐빈은 차로 조금만 가면 나옵니다. 오로라와 야생의 자연, 편리한 항공편을 한 번의 여행에서 모두 원한다면 로바니에미가 좋은 거점입니다.`,
  facts: [
    { label: '가장 가까운 공항', value: 'RVN 10분' },
    { label: '인구', value: '약 66,000명' },
    { label: '북극권', value: '도심에서 8km' },
    { label: '산타클로스 마을', value: '연중무휴' },
  ],
  highlights: [
    { title: '북극권의 산타클로스 마을', body: '광장을 가로지르는 흰 선이 북극권의 위치를 보여 줍니다. 산타클로스는 일 년 내내 매일 방문객을 맞이합니다.' },
    { title: 'Arktikum 박물관', body: 'Ounasjoki 강가의 한 건물 안에 과학관과 라플란드 지역 박물관이 함께 있습니다. 북쪽을 향해 뻗은 172m 길이의 유리 회랑을 보면 알아볼 수 있습니다.' },
    { title: 'Ranua 야생동물원', body: '남쪽으로 80km 떨어져 있습니다. 북극곰, 울버린, 스라소니를 비롯해 북방과 북극의 동물 약 50종이 있습니다.' },
    { title: '도심 바로 옆의 Ounasvaara', body: '스키 슬로프와 크로스컨트리 코스, 여름 바이크 파크가 도심에서 차로 약 10분 거리에 있습니다. 전망대는 오로라를 보는 장소이기도 합니다.' },
    { title: '편리한 항공편', body: '로바니에미 공항은 라플란드에서 겨울 노선망이 가장 넓습니다. 겨울에는 런던, 파리, 프랑크푸르트, 빈을 포함해 최대 36개 해외 공항에서 정기 직항편이 들어옵니다.' },
    { title: '강가의 캐빈 지역', body: 'Kemijoki 강변과 Ounasvaara에서는 레스토랑과 상점이 15분 거리입니다. 가장 어두운 하늘은 도시 불빛에서 더 멀리 떨어진 곳에 있습니다.' },
  ],
  whenToGo: `오로라는 9월부터 3월 말까지 볼 수 있습니다. 가장 어둡고 추운 시기는 11월부터 2월까지입니다.
로바니에미에는 진정한 극야가 없습니다. 크리스마스 무렵에도 해가 두어 시간 떠 있고, 낮 내내 푸른 어스름이 이어집니다.
6월과 7월 초에는 해가 지지 않습니다. 강 크루즈와 래프팅을 즐기는 때입니다.`,
  howToGet: `비행기로 로바니에미(RVN)까지 갑니다. 라플란드에서 항공 노선이 가장 잘 갖춰진 공항입니다.
VR이 헬싱키에서 로바니에미역까지 직행하는 야간열차를 운행하며, 자동차도 함께 실을 수 있습니다.
도착 후 렌터카를 빌리기도 쉽습니다. 로바니에미는 라플란드 내륙 자동차 여행의 거점입니다.`,
  stayTypes: [
    'Kemijoki와 Ounasjoki 강가의 통나무 캐빈. 4–8인용, 사우나, 벽난로, 트인 강 풍경.',
    '산타클로스 마을 주변의 글래스 오로라 빌라. 북극권 체험에 맞춰 설계, 하늘이 보이는 침실.',
    '도심의 디자이너 아파트. 레스토랑까지 도보, 당일치기 사파리 일정을 짜기 좋은 베이스.',
    'Ounasvaara 산비탈의 샬레. 겨울엔 스키 인, 여름엔 자전거 트레일, 도심에서 5분이면 탁 트인 밤하늘.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: '핀란드에서 손꼽히는 스키 마을, 북쪽으로 2시간.' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: '더 조용한 산악 리조트, 북서쪽으로 차로 2.5시간.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '야생 관문, 더 북쪽으로 3시간.' },
    { name: '글래스 이글루 비교', href: '/glass-igloos', blurb: '로바니에미 주변과 더 북쪽의 글래스 이글루 숙소 11곳, 지역·공항별 비교.' },
    { name: '아이스 호텔과 스노호텔', href: '/ice-hotels', blurb: '로바니에미 근교 Arctic SnowHotel 외에, 이번 겨울 눈 속에서 잘 수 있는 두 곳.' },
  ],
  anchorIntro: hotelsKo.intro,
  anchorGroups: hotelGroups(hotelsKo),
  anchorProperties: [
    { name: '로바니에미 전체 숙소', href: HOTEL_SEARCH_FOR('ko').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Trip.com에서 로바니에미의 모든 호텔과 캐빈을 둘러보세요.' },
  ],
  transport: [
    { mode: 'plane', label: '로바니에미 공항(RVN)에서', detail: '헬싱키 노선은 연중 운항하고, 겨울에는 런던, 파리, 바르셀로나, 마드리드에서도 항공편이 있습니다. 도심까지는 10km로 약 15분 걸립니다.' },
    { mode: 'bus', label: 'RVN 공항버스', detail: '편도 8€, 도심까지 약 15분입니다. 버스는 9시부터 21시 사이에 도착하는 항공편에 맞춰 운행합니다. 그 밖의 시간에는 택시를 타야 합니다.' },
    { mode: 'car', label: '도심까지 택시', detail: '한 명부터 네 명까지 약 35–42€입니다. 트랜스퍼를 마련해 주는 호텔도 있으니 예약할 때 문의하세요.' },
    { mode: 'train', label: '헬싱키–로바니에미 침대 열차', detail: '헬싱키에서 출발하는 VR 야간열차로, 전용 객실은 59€부터입니다. 객실 한 칸 전체의 요금이며, 자동차를 싣는 자리는 49€부터입니다.' },
  ],
  carRental: {
    href: CARS_FOR('ko').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: '로바니에미 공항(RVN)에서 차량 수령',
    blurb: '도심까지 10km · 연중 렌터카 이용 가능',
  },
  dayPlan: [
    { day: '01', title: '도착 · 산타클로스 마을', body: 'RVN에서 도심까지 10km. 짐을 두고 곧장 산타클로스 마을로(연중 개방). 북극권 선을 넘어 엽서 한 장 부치고, 저녁은 도심의 Nili에서.' },
    { day: '02', title: '허스키 + 아이스 플로팅', body: 'Apukka 또는 인근 농장에서 허스키 사파리(사전 예약). 오후에는 Ounasjoki 강에서 드라이슈트 아이스 플로팅. 의외로 따뜻하고 완전히 고요합니다. 밤에는 Ounasvaara 봉우리에서 오로라 기다리기.' },
    { day: '03', title: 'Arktikum + 도시 문화', body: 'Arktikum에서 반나절을 보내고 도심에서 점심을 먹습니다. 오후는 자유 시간이며, 겨울에는 26km 떨어진 레흐토야르비(Lehtojärvi)의 스노호텔을 구경하고 올 수 있습니다.' },
    { day: '04', title: '느긋한 아침 · 다음 일정', body: '마지막 사우나, 도심에서 아침. RVN에서 귀국 항공편을 타거나, 렌터카로 북쪽으로 2시간 운전해 여행 후반을 보낼 레비로 이동.' },
  ],
  heroH1: '로바니에미 숙소와 호텔',
  seoTitle: '로바니에미 숙소와 호텔, 지역별 안내',
  seoDescription: '로바니에미 숙소를 도심, Ounasvaara 봉우리, 산타클로스 마을, 시외 호숫가 리조트의 네 지역으로 나눠 소개합니다. 근교의 코티지와 글래스 이글루도 함께 다룹니다.',
}

const fr: DestinationBody = {
  tagline: 'La capitale de la Laponie finlandaise, le Village du Père Noël et deux rivières. Tout est à proximité, et un court trajet en voiture suffit pour voir les aurores.',
  description: `Rovaniemi est la capitale de la Laponie finlandaise et, pour la plupart des visiteurs, la première étape dans le Nord. La ville se trouve près du cercle polaire arctique, là où se rejoignent le Kemijoki et l'Ounasjoki, et compte plus de 66 000 habitants.

Vous y trouvez des restaurants, l'Arktikum, à la fois centre scientifique et musée, ainsi qu'une bibliothèque et un hôtel de ville conçus par Alvar Aalto. Le Village du Père Noël se trouve sur le cercle polaire arctique, à environ 8 km du centre, et des chalets sont à une courte distance en voiture. Si vous voulez réunir les aurores, la nature sauvage et des vols pratiques dans un même voyage, Rovaniemi est une bonne base.`,
  facts: [
    { label: 'Aéroport le plus proche', value: 'RVN 10 min' },
    { label: 'Population', value: '~66 000' },
    { label: 'Cercle polaire', value: 'À 8 km du centre' },
    { label: 'Village du Père Noël', value: 'Ouvert toute l\'année' },
  ],
  highlights: [
    { title: 'Village du Père Noël sur le cercle polaire arctique', body: 'Une ligne blanche montre où le cercle polaire arctique traverse la place. Le Père Noël reçoit des visiteurs tous les jours de l\'année.' },
    { title: 'Musée Arktikum', body: 'Un centre scientifique et le musée provincial de Laponie dans un même bâtiment, au bord de l\'Ounasjoki. Vous le reconnaissez à son couloir de verre de 172 mètres, qui pointe vers le nord.' },
    { title: 'Parc animalier de Ranua', body: 'À 80 km au sud. Le parc abrite environ 50 espèces nordiques et arctiques, dont des ours polaires, des gloutons et des lynx.' },
    { title: 'Ounasvaara, juste à côté de la ville', body: 'Des pistes de ski, des pistes de fond et, en été, un bike park, à environ 10 minutes en voiture du centre. Le belvédère est aussi un endroit où l\'on vient regarder les aurores.' },
    { title: 'Liaisons aériennes', body: 'L\'aéroport de Rovaniemi a le plus vaste réseau hivernal de Laponie. En hiver, jusqu\'à 36 aéroports étrangers proposent des vols réguliers directs, dont Londres, Paris, Francfort et Vienne.' },
    { title: 'Chalets en bord de rivière', body: 'Au bord du Kemijoki et à Ounasvaara, restaurants et commerces sont à 15 minutes. Pour le ciel le plus noir, il faut s\'éloigner davantage des lumières de la ville.' },
  ],
  whenToGo: `Vous pouvez voir des aurores de septembre à fin mars. La période la plus sombre et la plus froide va de novembre à février.
Rovaniemi ne connaît pas de vraie nuit polaire. Même autour de Noël, le soleil se lève pour environ deux heures, et la journée n'est qu'un long crépuscule bleu.
En juin et début juillet, le soleil ne se couche pas. C'est le moment des croisières sur la rivière et des sorties en rafting.`,
  howToGet: `Vol vers Rovaniemi (RVN), l'aéroport le mieux desservi de Laponie.
Les chemins de fer finlandais assurent des trains de nuit depuis Helsinki avec service auto-train direct jusqu'à la gare de Rovaniemi.
La location de voiture est simple ; la ville est un bon point de départ pour parcourir l'intérieur de la Laponie par la route.`,
  stayTypes: [
    'Chalets en rondins en bord de rivière sur le Kemijoki et l\'Ounasjoki, 4 à 8 voyageurs, sauna, cheminée, vues ouvertes sur l\'eau.',
    'Villas aurores en verre autour du Village du Père Noël, conçues pour vivre le cercle polaire arctique, avec des chambres ouvertes sur le ciel.',
    'Appartements design en centre-ville, restaurants accessibles à pied, base idéale pour des safaris à la journée.',
    'Chalets sur les flancs d\'Ounasvaara, skis aux pieds l\'hiver, sentiers VTT l\'été, ciel dégagé pour les aurores à cinq minutes du centre.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'L’un des plus grands villages de ski de Finlande, à 2 h au nord.' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Une station de fjäll plus calme, à 2 h 30 de route au nord-ouest.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porte de la nature sauvage, 3 h plus au nord.' },
    { name: 'Igloos de verre comparés', href: '/glass-igloos', blurb: '11 resorts à igloos de verre autour de Rovaniemi et plus au nord, par région et aéroport.' },
    { name: 'Hôtels de glace et de neige', href: '/ice-hotels', blurb: 'Arctic SnowHotel près de Rovaniemi et deux autres lieux où dormir dans la neige cet hiver.' },
  ],
  anchorIntro: hotelsFr.intro,
  anchorGroups: hotelGroups(hotelsFr),
  anchorProperties: [
    { name: 'Tous les hébergements de Rovaniemi', href: HOTEL_SEARCH_FOR('fr').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Parcourez tous les hôtels et chalets de Rovaniemi sur Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Depuis l\'aéroport de Rovaniemi (RVN)', detail: 'Vols depuis Helsinki toute l\'année et, en hiver, aussi depuis Londres, Paris, Barcelone et Madrid. Le centre est à 10 km, soit environ 15 minutes.' },
    { mode: 'bus', label: 'Bus aéroport RVN', detail: '8 € l\'aller, environ 15 minutes jusqu\'au centre. Le bus assure la correspondance avec les vols entre 9 h et 21 h. En dehors de ces heures, il vous faut un taxi.' },
    { mode: 'car', label: 'Taxi vers le centre', detail: 'Environ 35 à 42 € pour une à quatre personnes. Certains hôtels organisent le transfert, alors renseignez-vous en réservant.' },
    { mode: 'train', label: 'Train de nuit Helsinki–Rovaniemi', detail: 'Train de nuit VR depuis Helsinki, votre propre cabine à partir de 59 €. Ce prix couvre toute la cabine, et une place pour la voiture coûte à partir de 49 €.' },
  ],
  carRental: {
    href: CARS_FOR('fr').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: 'Prise en charge à l\'aéroport de Rovaniemi (RVN)',
    blurb: '10 km jusqu\'à la ville · voitures disponibles toute l\'année',
  },
  dayPlan: [
    { day: '01', title: 'Arrivée · Village du Père Noël', body: 'RVN à 10 km de la ville. Dépose des bagages, cap sur le Village du Père Noël (ouvert toute l\'année). Franchissement de la ligne du cercle polaire arctique, carte postale. Dîner au Nili en ville.' },
    { day: '02', title: 'Husky safari and floating in the ice', body: 'Apukka ou une ferme voisine pour un safari en traîneau de huskies (à réserver). L\'après-midi, flottaison en combinaison étanche dans l\'eau glacée de l\'Ounasjoki, étonnamment au chaud et dans un silence total. Le soir, guettez les aurores depuis le fjäll Ounasvaara.' },
    { day: '03', title: 'Arktikum + culture en ville', body: 'Une demi-journée à l\'Arktikum et un déjeuner en ville. L\'après-midi est libre et, en hiver, vous avez le temps d\'une visite de jour à l\'hôtel de neige de Lehtojärvi, à 26 km.' },
    { day: '04', title: 'Matinée tranquille · suite du voyage', body: 'Dernier sauna, petit-déjeuner en ville. Vol retour depuis RVN ou location de voiture et 2 h de route au nord vers Levi pour une seconde étape.' },
  ],
  heroH1: 'Hôtels à Rovaniemi',
  seoTitle: 'Hôtels à Rovaniemi. Hébergements, secteur par secteur',
  seoDescription: 'Hôtels à Rovaniemi par secteur. Centre-ville, colline d’Ounasvaara, Village du Père Noël et resorts hors de la ville, mais aussi chalets et igloos de verre.',
}

const it: DestinationBody = {
  tagline: 'La capitale della Lapponia finlandese, il Villaggio di Babbo Natale e due fiumi. I servizi sono vicini, e per l\'aurora basta un breve tragitto in auto.',
  description: `Rovaniemi è la capitale della Lapponia finlandese e, per la maggior parte dei visitatori, la prima tappa al nord. La città si trova vicino al Circolo Polare, dove confluiscono i fiumi Kemijoki e Ounasjoki, e ha più di 66.000 abitanti.

Qui ci sono ristoranti, il centro scientifico e museo Arktikum, una biblioteca e un municipio progettati da Alvar Aalto. Il Villaggio di Babbo Natale è sul Circolo Polare, a circa 8 km dal centro, e gli chalet sono a breve distanza in auto. Se vuole l'aurora, la natura selvaggia e voli comodi nello stesso viaggio, Rovaniemi è una buona base.`,
  facts: [
    { label: 'Aeroporto più vicino', value: 'RVN 10 min' },
    { label: 'Popolazione', value: '~66.000' },
    { label: 'Circolo Polare', value: 'A 8 km dal centro' },
    { label: 'Villaggio di Babbo Natale', value: 'Aperto tutto l\'anno' },
  ],
  highlights: [
    { title: 'Villaggio di Babbo Natale sul Circolo Polare', body: 'Una linea bianca segna il punto in cui il Circolo Polare attraversa la piazza. Babbo Natale riceve i visitatori tutti i giorni dell\'anno.' },
    { title: 'Museo Arktikum', body: 'Un centro scientifico e il Museo provinciale della Lapponia nello stesso edificio, sulla riva dell\'Ounasjoki. Si riconosce dal corridoio di vetro di 172 metri che punta a nord.' },
    { title: 'Parco faunistico di Ranua', body: 'A 80 km verso sud. Il parco ospita circa 50 specie boreali e artiche, tra cui orsi polari, ghiottoni e linci.' },
    { title: 'Ounasvaara, proprio accanto alla città', body: 'Piste da discesa, piste da fondo e in estate un bike park, a circa 10 minuti d\'auto dal centro. Dal punto panoramico si guarda anche l\'aurora.' },
    { title: 'Collegamenti aerei', body: 'L\'aeroporto di Rovaniemi ha la rete invernale più ampia della Lapponia. In inverno ci sono voli di linea diretti da un massimo di 36 aeroporti esteri, tra cui Londra, Parigi, Francoforte e Vienna.' },
    { title: 'Chalet lungo i fiumi', body: 'Lungo il Kemijoki e a Ounasvaara, ristoranti e negozi sono a 15 minuti. Per il cielo più buio bisogna allontanarsi dalle luci della città.' },
  ],
  whenToGo: `L'aurora si può vedere da settembre a fine marzo. Il periodo più buio e più freddo va da novembre a febbraio.
Rovaniemi non ha una vera notte polare. Anche intorno a Natale il sole sorge per un paio d'ore, e la giornata è un unico lungo crepuscolo blu.
A giugno e a inizio luglio il sole non tramonta. È il momento delle crociere sul fiume e delle uscite in rafting.`,
  howToGet: `Voli per Rovaniemi (RVN), l'aeroporto meglio collegato della Lapponia.
Le ferrovie finlandesi offrono treni notturni da Helsinki con servizio auto al seguito fino alla stazione di Rovaniemi.
Il noleggio auto è semplice; la città è una buona base per girare in auto l'interno della Lapponia.`,
  stayTypes: [
    'Chalet in tronchi sulle rive di Kemijoki e Ounasjoki, 4–8 ospiti, sauna, camino, viste aperte sul fiume.',
    'Ville aurora in vetro intorno al Villaggio di Babbo Natale, pensate per vivere il Circolo Polare, con camere affacciate sul cielo.',
    'Appartamenti di design in centro città, ristoranti a piedi, base ideale per itinerari safari in giornata.',
    'Chalet sui versanti di Ounasvaara, piste davanti alla porta in inverno, sentieri per bici in estate, cielo aperto per l\'aurora a cinque minuti dal centro.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Uno dei più grandi paesi sciistici della Finlandia, a 2 ore verso nord.' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Una località di fjäll più tranquilla, a 2 ore e mezza d\'auto verso nord-ovest.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porta della natura selvaggia, 3 ore più a nord.' },
    { name: 'Igloo di vetro a confronto', href: '/glass-igloos', blurb: '11 resort con igloo di vetro intorno a Rovaniemi e più a nord, per zona e aeroporto.' },
    { name: 'Hotel di ghiaccio e di neve', href: '/ice-hotels', blurb: 'L\'Arctic SnowHotel vicino a Rovaniemi e altri due posti dove dormire nella neve quest\'inverno.' },
  ],
  anchorIntro: hotelsIt.intro,
  anchorGroups: hotelGroups(hotelsIt),
  anchorProperties: [
    { name: 'Tutti gli alloggi di Rovaniemi', href: HOTEL_SEARCH_FOR('it').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Esplori ogni hotel e chalet di Rovaniemi su Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Dall\'aeroporto di Rovaniemi (RVN)', detail: 'Voli da Helsinki tutto l\'anno, in inverno anche da Londra, Parigi, Barcellona e Madrid. Il centro è a 10 km, circa 15 minuti.' },
    { mode: 'bus', label: 'Bus aeroporto RVN', detail: '8 € sola andata, circa 15 minuti fino al centro. Il bus attende i voli tra le 9 e le 21. In altri orari serve un taxi.' },
    { mode: 'car', label: 'Taxi al centro', detail: 'Circa 35–42 €, da una a quattro persone. Alcuni hotel organizzano il transfer, quindi lo chieda quando prenota.' },
    { mode: 'train', label: 'Treno notturno Helsinki–Rovaniemi', detail: 'Treno notturno VR da Helsinki, cabina privata da 59 €. Il prezzo vale per tutta la cabina, e il posto per l\'auto parte da 49 €.' },
  ],
  carRental: {
    href: CARS_FOR('it').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: 'Ritiro all\'aeroporto di Rovaniemi (RVN)',
    blurb: '10 km fino in città · auto disponibili tutto l\'anno',
  },
  dayPlan: [
    { day: '01', title: 'Arrivo · Villaggio di Babbo Natale', body: 'RVN a 10 km dal centro. Lasci i bagagli e vada subito al Villaggio di Babbo Natale (aperto tutto l\'anno). Attraversi la linea del Circolo Polare e spedisca una cartolina. Cena al Nili in centro.' },
    { day: '02', title: 'Husky safari and floating in the ice', body: 'Apukka o una fattoria vicina per un safari con husky (prenoti in anticipo). Nel pomeriggio, galleggiamento in muta stagna nell\'acqua gelida dell\'Ounasjoki, sorprendentemente caldo e totalmente silenzioso. La sera, caccia all\'aurora dal fjäll Ounasvaara.' },
    { day: '03', title: 'Arktikum + cultura cittadina', body: 'Mezza giornata all\'Arktikum e pranzo in città. Il pomeriggio è libero, e in inverno c\'è tempo per una visita all\'hotel di neve di Lehtojärvi, a 26 km.' },
    { day: '04', title: 'Mattinata tranquilla · si riparte', body: 'Ultima sauna, colazione in centro. Volo da RVN per il ritorno, oppure auto a noleggio e 2 ore di guida a nord verso Levi per una seconda tappa.' },
  ],
  heroH1: 'Hotel a Rovaniemi',
  seoTitle: 'Hotel a Rovaniemi. Dove dormire, zona per zona',
  seoDescription: 'Dove dormire a Rovaniemi. 20 hotel tra centro, Ounasvaara, Villaggio di Babbo Natale e resort sui laghi fuori città, più chalet e igloo di vetro nei dintorni.',
}

const nl: DestinationBody = {
  tagline: 'De hoofdstad van Fins Lapland, het Kerstmandorp en twee rivieren. Alles is dichtbij, en voor het noorderlicht is een korte autorit genoeg.',
  description: `Rovaniemi is de hoofdstad van Fins Lapland en voor de meeste bezoekers de eerste stop in het noorden. De stad ligt dicht bij de poolcirkel, waar de rivieren Kemijoki en Ounasjoki samenkomen, en telt meer dan 66.000 inwoners.

Hier vindt u restaurants, het wetenschapscentrum en museum Arktikum, en een bibliotheek en stadhuis van de hand van Alvar Aalto. Het Kerstmandorp ligt op de poolcirkel, ongeveer 8 km van het centrum, en de huisjes zijn maar een korte rit verderop. Wilt u noorderlicht, wildernis en makkelijke vluchten in één reis combineren, dan is Rovaniemi een goede uitvalsbasis.`,
  facts: [
    { label: 'Dichtst\u00ADbij\u00ADzijnde luchthaven', value: 'RVN 10 min' },
    { label: 'Inwoners', value: '~66.000' },
    { label: 'Poolcirkel', value: '8 km van het centrum' },
    { label: 'Kerstman\u00ADdorp', value: 'Heel jaar open' },
  ],
  highlights: [
    { title: 'Kerstmandorp op de poolcirkel', body: 'Een witte lijn laat zien waar de poolcirkel het plein kruist. De Kerstman ontvangt elke dag van het jaar bezoekers.' },
    { title: 'Arktikum-museum', body: 'Een wetenschapscentrum en het provinciaal museum van Lapland in hetzelfde gebouw aan de oever van de Ounasjoki. U herkent het aan de 172 meter lange glazen gang die naar het noorden wijst.' },
    { title: 'Ranua-wildpark', body: '80 km naar het zuiden. Het park heeft ongeveer 50 noordelijke en arctische diersoorten, waaronder ijsberen, veelvraten en lynxen.' },
    { title: 'Ounasvaara, vlak naast de stad', body: 'Skipistes, loipes en in de zomer een bikepark, ongeveer 10 minuten rijden van het centrum. Het uitkijkpunt is ook een plek om naar het noorderlicht te kijken.' },
    { title: 'Vluchtverbindingen', body: 'De luchthaven van Rovaniemi heeft het grootste winternetwerk van Lapland. In de winter zijn er rechtstreekse lijnvluchten vanaf maximaal 36 buitenlandse luchthavens, waaronder Londen, Parijs, Frankfurt en Wenen.' },
    { title: 'Huisjes langs de rivier', body: 'Langs de Kemijoki en op Ounasvaara bent u in 15 minuten bij restaurants en winkels. De donkerste hemel vindt u verder weg van de stadslichten.' },
  ],
  whenToGo: `Het noorderlicht is te zien van september tot eind maart. De donkerste en koudste tijd is november tot en met februari.
Een echte poolnacht kent Rovaniemi niet. Zelfs rond Kerst komt de zon een uur of twee op, en de dag is één lange blauwe schemering.
In juni en begin juli gaat de zon niet onder. Dat is de tijd voor boottochten op de rivier en raften.`,
  howToGet: `Vlieg naar Rovaniemi (RVN), de luchthaven met de meeste verbindingen in Lapland.
Met de nachttrein van de Finse spoorwegen reist u vanuit Helsinki rechtstreeks naar station Rovaniemi, en uw auto kan mee.
Doorrijden met een huurauto is eenvoudig; de stad is de uitvalsbasis voor roadtrips door het binnenland van Lapland.`,
  stayTypes: [
    'Blokhutten aan de Kemijoki en Ounasjoki, 4–8 gasten, sauna, open haard, vrij uitzicht op de rivier.',
    'Glazen noorderlichtvilla\'s rond het Kerstmandorp, speciaal gebouwd voor een verblijf op de poolcirkel, met slaapkamers met zicht op de hemel.',
    'Designer-appartementen in het centrum, restaurants op loopafstand, basis voor dagsafari\'s.',
    'Chalets op de hellingen van Ounasvaara, ski-in in de winter, fietspaden in de zomer, open zicht op het noorderlicht op vijf minuten van het centrum.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Een van de grootste skidorpen van Finland, 2 uur noordelijker.' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Een rustigere fjällbestemming, 2,5 uur rijden naar het noordwesten.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Poort naar de wildernis, 3 uur verder noordwaarts.' },
    { name: 'Glazen iglo’s vergeleken', href: '/glass-igloos', blurb: '11 resorts met glazen iglo’s rond Rovaniemi en verder naar het noorden, per gebied en luchthaven.' },
    { name: 'IJs- en sneeuwhotels', href: '/ice-hotels', blurb: 'Arctic SnowHotel bij Rovaniemi en nog twee plekken om deze winter in de sneeuw te slapen.' },
  ],
  anchorIntro: hotelsNl.intro,
  anchorGroups: hotelGroups(hotelsNl),
  anchorProperties: [
    { name: 'Alle Rovaniemi-accommodaties', href: HOTEL_SEARCH_FOR('nl').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Bekijk hotels en huisjes in Rovaniemi op Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Vanaf luchthaven Rovaniemi (RVN)', detail: 'Het hele jaar vluchten vanuit Helsinki, in de winter ook vanuit Londen, Parijs, Barcelona en Madrid. Het centrum ligt op 10 km, ongeveer 15 minuten.' },
    { mode: 'bus', label: 'RVN-luchthavenbus', detail: '€ 8 enkele reis, ongeveer 15 minuten naar het centrum. De bus sluit aan op vluchten tussen 9 en 21 uur. Op andere tijden hebt u een taxi nodig.' },
    { mode: 'car', label: 'Taxi naar centrum', detail: 'Ongeveer € 35–42 voor één tot vier personen. Sommige hotels regelen een transfer, dus vraag ernaar als u boekt.' },
    { mode: 'train', label: 'Nachttrein Helsinki–Rovaniemi', detail: 'Nachttrein van VR vanuit Helsinki, een eigen slaapcabine vanaf € 59. Die prijs geldt voor de hele cabine, en een plek voor de auto is er vanaf € 49.' },
  ],
  carRental: {
    href: CARS_FOR('nl').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: 'Ophalen op luchthaven Rovaniemi (RVN)',
    blurb: '10 km naar de stad · het hele jaar auto\'s beschikbaar',
  },
  dayPlan: [
    { day: '01', title: 'Aankomst · Kerstmandorp', body: 'RVN 10 km van het centrum. Tassen wegzetten en direct door naar het Kerstmandorp (heel jaar open). Steek de poolcirkel over, stuur een kaart. Diner in de stad bij Nili.' },
    { day: '02', title: 'Husky safari and floating in the ice', body: 'Naar Apukka of een boerderij in de buurt voor een huskysafari (vooraf boeken). \'s Middags drijven in een droogpak op de Ounasjoki, verrassend warm, volledig stil. Kans op noorderlicht vanaf de fjäll Ounasvaara.' },
    { day: '03', title: 'Arktikum + stadscultuur', body: 'Een halve dag Arktikum en lunch in de stad. De middag is vrij, en in de winter hebt u tijd voor een dagbezoek aan het sneeuwhotel in Lehtojärvi, 26 km verderop.' },
    { day: '04', title: 'Rustige ochtend · verder', body: 'Laatste sauna, ontbijt in de stad. Naar huis vanaf RVN of een huurauto nemen en 2 uur noordwaarts rijden naar Levi voor een tweede etappe.' },
  ],
  heroH1: 'Hotels in Rovaniemi',
  seoTitle: 'Hotels in Rovaniemi. Overnachten per gebied',
  seoDescription: 'Overnachten in Rovaniemi. Hotels in het centrum, op de heuvel Ounasvaara, bij het Kerstmandorp en aan meren buiten de stad, plus huisjes en glazen iglo’s.',
}

const ja: DestinationBody = {
  tagline: 'フィンランド・ラップランドの中心都市、サンタクロース村、そして2本の川。お店やレストランが近く、少し車を走らせればオーロラも狙えます。',
  description: `ロヴァニエミはフィンランド・ラップランドの中心都市で、大半の旅行者が北で最初に立ち寄る街です。北極圏の境界線に近く、ケミ川とオウナス川が合流する場所にあり、人口は66,000人を超えます。

街にはレストランのほか、科学センターと博物館を兼ねたArktikum、アルヴァ・アアルトが設計した図書館と市庁舎があります。サンタクロース村は中心部から約8km、北極圏の境界線上にあり、キャビンへも車ですぐです。オーロラと原野、便利なフライトを一つの旅に求めるなら、ロヴァニエミは良い拠点です。`,
  facts: [
    { label: '最寄り空港', value: 'RVN 10分' },
    { label: '人口', value: '約66,000' },
    { label: '北極圏', value: '中心部から8km' },
    { label: 'サンタクロース村', value: '通年営業' },
  ],
  highlights: [
    { title: '北極圏のサンタクロース村', body: '広場に引かれた白い線が、北極圏の境界を示しています。サンタクロースは一年を通して毎日、訪れる人を迎えてくれます。' },
    { title: 'Arktikum博物館', body: 'オウナス川のほとりに建つ一つの建物に、科学センターとラップランド郷土博物館が入っています。北を指して伸びる172mのガラスの回廊が目印です。' },
    { title: 'Ranua野生動物公園', body: '南へ80km。北方と北極圏の動物が約50種いて、ホッキョクグマ、クズリ、オオヤマネコも見られます。' },
    { title: '街のすぐそばのオウナスヴァーラ', body: 'ゲレンデ、クロスカントリーコース、夏のバイクパークが、中心部から車で約10分のところにあります。展望スポットはオーロラ観賞の場所でもあります。' },
    { title: '便利な航空アクセス', body: 'ロヴァニエミ空港の冬の路線網は、ラップランドで最も充実しています。冬はロンドン、パリ、フランクフルト、ウィーンなど、国外の最大36空港から直行の定期便があります。' },
    { title: '川沿いのキャビンエリア', body: 'ケミ川沿いやオウナスヴァーラに泊まれば、レストランや店まで15分です。夜空が最も暗いのは、街の明かりからもっと離れた場所です。' },
  ],
  whenToGo: `オーロラは9月から3月末まで見られます。最も暗く、最も寒いのは11月から2月です。
ロヴァニエミに本当の極夜はありません。クリスマスの頃でも太陽は2時間ほど昇り、昼の間は青い薄明が長く続きます。
6月と7月初めは太陽が沈みません。リバークルーズやラフティングはこの時期に楽しめます。`,
  howToGet: `飛行機でロヴァニエミ（RVN）へ。ラップランドで最も路線網が充実した空港です。
フィンランド国鉄がヘルシンキからロヴァニエミ駅まで直通の夜行列車を運行しており、車も一緒に運べます。
現地でのレンタカーも簡単です。ロヴァニエミは内陸ラップランドを巡るドライブ旅行の拠点になります。`,
  stayTypes: [
    'ケミ川・オウナス川沿いのログキャビン。4〜8名、サウナと暖炉付き。川の眺めが開けています。',
    'サンタクロース村周辺のオーロラ・ガラスヴィラ。北極圏体験のために作られた、空の見える寝室付き。',
    '市中心部のデザイナーアパートメント。レストランまで徒歩、日帰りサファリの拠点に最適。',
    'オウナスヴァーラ山麓のシャレー。冬はスキーイン、夏は自転車トレイル、中心部から5分で開けた夜空。',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'フィンランド有数のスキー村、北へ2時間。' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'より静かなフェルのリゾート。北西へ車で2時間半。' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '原野への入り口、さらに北へ3時間。' },
    // ja-only: /ja/glass-igloos on olemassa vain ja-lokaalissa (GlassIgloos.tsx)
    { name: 'ガラスイグルー比較', href: '/glass-igloos', blurb: 'ロヴァニエミ周辺とさらに北のガラスイグルー11施設を、エリアと空港別に紹介。' },
    { name: 'アイスホテル・雪のホテル', href: '/ice-hotels', blurb: 'ロヴァニエミ近郊のArctic SnowHotelと、この冬に雪の中で眠れるほかの二か所。' },
  ],
  anchorIntro: hotelsJa.intro,
  anchorGroups: hotelGroups(hotelsJa),
  anchorProperties: [
    { name: 'ロヴァニエミのすべての宿泊施設', href: HOTEL_SEARCH_FOR('ja').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Trip.comでロヴァニエミの全宿を閲覧できます。' },
  ],
  transport: [
    { mode: 'plane', label: 'ロヴァニエミ空港（RVN）から', detail: 'ヘルシンキからは通年、冬はロンドン、パリ、バルセロナ、マドリードからも便があります。中心部までは10km、約15分です。' },
    { mode: 'bus', label: 'RVN空港バス', detail: '片道8ユーロ、中心部まで約15分。バスは9:00〜21:00のフライトに合わせて運行します。それ以外の時間はタクシーを利用してください。' },
    { mode: 'car', label: 'タクシーで中心部へ', detail: '1〜4人で約35〜42ユーロ。送迎を手配するホテルもあるので、予約時に聞いてみてください。' },
    { mode: 'train', label: 'ヘルシンキ〜ロヴァニエミ夜行列車', detail: 'フィンランド国鉄（VR）のヘルシンキ発の夜行列車で、個室は59ユーロから。料金は1室まるごとの金額で、車の積載は49ユーロからです。' },
  ],
  carRental: {
    href: CARS_FOR('ja').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: 'ロヴァニエミ空港（RVN）で受け取り',
    blurb: '市街まで10km · 通年利用可',
  },
  dayPlan: [
    { day: '01', title: '到着・サンタクロース村', body: 'RVNから市中心まで10km。荷物を置いて、まっすぐサンタクロース村へ（通年営業）。北極圏線を越え、絵葉書を出します。夕食は市内のNiliで。' },
    { day: '02', title: 'ハスキー&アイスフローティング', body: 'Apukkaまたは近くの農場でハスキーサファリ（事前予約推奨）。午後はオウナス川でドライスーツを着てアイスフローティング。思いのほか暖かく、完全な静寂。夜はオウナスヴァーラ山でオーロラ待ち。' },
    { day: '03', title: 'Arktikumと街の文化', body: 'Arktikumで半日過ごし、街で昼食をとります。午後は自由時間です。冬なら、26km離れたレヒトヤルヴィの雪のホテルを日帰りで見学する時間もあります。' },
    { day: '04', title: 'ゆっくりした朝・移動', body: '最後のサウナ、市内で朝食。RVNから帰国するか、レンタカーで2時間北のレヴィへ向かい、旅の後半を過ごします。' },
  ],
  heroH1: 'ロヴァニエミのホテル',
  seoTitle: 'ロヴァニエミのホテル｜エリア別に選ぶ宿泊先',
  seoDescription: 'ロヴァニエミのホテルをエリア別にまとめました。市中心部、オウナスヴァーラ山、北極圏線上のサンタクロース村、郊外の湖畔リゾートの4エリア20軒に加え、近郊のコテージやガラスイグルーも紹介しています。',
}

const es: DestinationBody = {
  // ES targets `cabañas en rovaniemi` (brief 187, 2026-08-15): hero H1 override +
  // guide-osio alla. Muut lokaalit renderöityvät ennallaan.
  heroH1: 'Alojamiento en Rovaniemi',
  tagline: 'Qué es un mökki, en qué zona conviene dormir y qué mirar antes de reservar, con el Círculo Polar Ártico y todos los servicios de la capital de Laponia al lado.',
  description: `Rovaniemi es la capital de la Laponia finlandesa y, para la mayoría de los visitantes, la primera parada en el norte. La ciudad está cerca del Círculo Polar Ártico, donde se unen los ríos Kemijoki y Ounasjoki, y tiene más de 66.000 habitantes.

Aquí encontrará restaurantes, el centro de ciencia y museo Arktikum, y una biblioteca y un ayuntamiento diseñados por Alvar Aalto. El Pueblo de Papá Noel está en el Círculo Polar Ártico, a unos 8 km del centro, y hay cabañas a poca distancia en coche. Si quiere auroras, naturaleza salvaje y vuelos cómodos en el mismo viaje, Rovaniemi es una buena base.`,
  facts: [
    { label: 'Aeropuerto más cercano', value: 'RVN 10 min' },
    { label: 'Población', value: '~66.000' },
    { label: 'Círculo Polar Ártico', value: 'A 8 km del centro' },
    { label: 'Pueblo de Papá Noel', value: 'Abierto todo el año' },
  ],
  highlights: [
    { title: 'Pueblo de Papá Noel sobre el Círculo Polar Ártico', body: 'Una línea blanca marca por dónde cruza la plaza el Círculo Polar Ártico. Papá Noel recibe visitas todos los días del año.' },
    { title: 'Museo Arktikum', body: 'Un centro de ciencia y el Museo Provincial de Laponia en el mismo edificio, a orillas del Ounasjoki. Se reconoce por el corredor de cristal de 172 metros que apunta al norte.' },
    { title: 'Parque de fauna Ranua', body: 'A 80 km al sur. El parque tiene unas 50 especies boreales y árticas, entre ellas osos polares, glotones y linces.' },
    { title: 'Ounasvaara, justo al lado de la ciudad', body: 'Pistas de descenso, pistas de fondo y, en verano, un bike park, a unos 10 minutos en coche del centro. Desde el mirador también se ven auroras.' },
    { title: 'Conexiones aéreas', body: 'El aeropuerto de Rovaniemi tiene la red de invierno más amplia de Laponia. En invierno recibe vuelos regulares directos de hasta 36 aeropuertos extranjeros, entre ellos los de Londres, París, Frankfurt y Viena.' },
    { title: 'Zonas de cabañas junto al río', body: 'A orillas del Kemijoki y en Ounasvaara, los restaurantes y las tiendas están a 15 minutos. Para el cielo más oscuro hay que alejarse de las luces de la ciudad.' },
  ],
  whenToGo: `Las auroras se ven de septiembre a finales de marzo. La época más oscura y fría va de noviembre a febrero.
Rovaniemi no tiene una verdadera noche polar. Incluso en torno a Navidad el sol sale un par de horas, y el día es un largo crepúsculo azul.
En junio y a principios de julio el sol no se pone. Es la época de los cruceros por el río y de las salidas de rafting.`,
  howToGet: `Vuele a Rovaniemi (RVN), el aeropuerto mejor conectado de Laponia.
Los ferrocarriles finlandeses operan trenes nocturnos desde Helsinki con servicio de transporte de coches directo a la estación de Rovaniemi.
El alquiler de coche es sencillo; la ciudad es un buen punto de partida para viajes en coche por el interior de Laponia.`,
  stayTypes: [
    'Cabañas de troncos a orillas de los ríos Kemijoki y Ounasjoki, 4–8 huéspedes, sauna, chimenea, vistas abiertas al río.',
    'Villas de cristal para ver auroras en torno al Pueblo de Papá Noel, pensadas para vivir el Círculo Polar Ártico, con dormitorios con vistas al cielo.',
    'Apartamentos de diseño en el centro, restaurantes a pie, base para safaris de un día.',
    'Chalets en la ladera del fjäll Ounasvaara, a pie de pista en invierno, con sendas de bici en verano y horizonte abierto para ver auroras a cinco minutos del centro.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Uno de los mayores pueblos de esquí de Finlandia, 2 h al norte.' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Un destino de fjäll más tranquilo, a 2 horas y media en coche hacia el noroeste.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Puerta a la naturaleza, 3 h más al norte.' },
    { name: 'Hoteles iglú comparados', href: '/glass-igloos', blurb: '11 complejos con iglús de cristal en Rovaniemi y más al norte, por zona y aeropuerto.' },
    { name: 'Hoteles de hielo y nieve', href: '/ice-hotels', blurb: 'El Arctic SnowHotel, cerca de Rovaniemi, y otros dos lugares para dormir en la nieve este invierno.' },
  ],
  anchorIntro: hotelsEs.intro,
  anchorGroups: hotelGroups(hotelsEs),
  anchorProperties: [
    { name: 'Todos los alojamientos de Rovaniemi', href: HOTEL_SEARCH_FOR('es').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Consulte todos los hoteles y cabañas de Rovaniemi en Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Desde el aeropuerto de Rovaniemi (RVN)', detail: 'Vuelos desde Helsinki todo el año y, en invierno, también desde Londres, París, Barcelona y Madrid. El centro está a 10 km, unos 15 minutos.' },
    { mode: 'bus', label: 'Autobús del aeropuerto RVN', detail: '8 € por trayecto, unos 15 minutos hasta el centro. El autobús espera a los vuelos entre las 9:00 y las 21:00. A otras horas necesitará un taxi.' },
    { mode: 'car', label: 'Taxi al centro', detail: 'Unos 35–42 €, de una a cuatro personas. Algunos hoteles organizan el traslado, así que pregunte al reservar.' },
    { mode: 'train', label: 'Tren nocturno Helsinki–Rovaniemi', detail: 'Tren nocturno de VR desde Helsinki, cabina privada desde 59 €. El precio es por la cabina entera, y la plaza para el coche cuesta a partir de 49 €.' },
  ],
  carRental: {
    href: CARS_FOR('es').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: 'Recogida en el aeropuerto de Rovaniemi (RVN)',
    blurb: '10 km a la ciudad · coches disponibles todo el año',
  },
  dayPlan: [
    { day: '01', title: 'Llegada · Pueblo de Papá Noel', body: 'RVN a 10 km del centro. Dejar maletas y al Pueblo de Papá Noel (abierto todo el año). Cruzar el Círculo Polar Ártico y mandar una postal. Cena en Nili.' },
    { day: '02', title: 'Husky + flotación en hielo', body: 'Apukka o granja cercana para safari de huskys (reservar con antelación). Por la tarde, flotación en traje seco por el Ounasjoki, sorprendentemente cálido, completamente silencioso. Por la noche, auroras desde el fjäll Ounasvaara.' },
    { day: '03', title: 'Arktikum + cultura en la ciudad', body: 'Medio día en Arktikum y comida en la ciudad. La tarde queda libre y, en invierno, da tiempo a visitar el hotel de nieve de Lehtojärvi, a 26 km.' },
    { day: '04', title: 'Mañana tranquila · siguiente parada', body: 'Última sauna, desayuno en la ciudad. Volar de vuelta desde RVN o alquilar coche y conducir 2 h al norte hasta Levi para una segunda etapa.' },
  ],
  guide: {
    eyebrow: 'Guía de cabañas',
    h2: 'Cabañas en Rovaniemi, cuál le conviene',
    intro: `Los buscadores le enseñan cientos de "cabañas" en Rovaniemi, pero no le dicen lo único que de verdad decide la estancia: qué tipo de cabaña es, en qué zona está y qué incluye. Esta guía no es un listado, es el criterio de elección: la diferencia entre un mökki y un iglú de cristal, las cuatro zonas de Rovaniemi con sus distancias reales, cuándo hace falta coche y qué preguntar antes de pagar. Distancias y transporte comprobados el 15.8.2026 con fuentes oficiales.`,
    sections: [
      {
        h3: 'Qué es un mökki (y en qué se diferencia de un iglú de cristal)',
        paras: [
          'En Finlandia, la palabra para cabaña es mökki, una construcción independiente, casi siempre de madera, pensada para alojarse por cuenta propia, con cocina, chimenea o estufa y, muy a menudo, sauna propia. Es un alojamiento, no una actividad turística, y se paga por metros, equipamiento y ubicación.',
          'Un iglú de cristal es lo contrario, una habitación con techo de cristal que se vende como experiencia de una o dos noches. Se paga por ver el cielo desde la cama y tiene servicios de hotel. Entre ambos quedan los chalets y villas con servicio hotelero. Si busca una semana con cocina y sauna, busque un mökki. Si busca una noche mirando el cielo desde la cama, eso es otra categoría y otro presupuesto.',
        ],
        links: [
          { label: 'Tipos de alojamiento en Laponia', href: '/property-types' },
          { label: 'Cabañas en Levi, Ylläs, Ruka y Saariselkä', href: '/cabins' },
          { label: 'Las cabañas de cristal, explicadas por categorías', href: 'https://laplandvibes.com/es/blog/lapland-glass-cabin-categories/', external: true },
        ],
      },
      {
        h3: 'Las cuatro zonas: centro, Ounasvaara, Pueblo de Papá Noel y las orillas de los ríos',
        paras: [
          'La elección de zona decide más que la elección de cabaña: fija cuánto conducirá, qué cielo verá por la noche y si la cena es un paseo o un trayecto. Rovaniemi se reparte, a efectos de alojamiento, en cuatro zonas:',
        ],
        table: {
          head: ['Zona', 'Distancia', '¿Coche?', 'Para quién'],
          rows: [
            ['Centro', 'Todo a pie', 'No', 'Restaurantes y servicios al lado; más apartamentos que cabañas propiamente dichas'],
            ['Ounasvaara', '~10 min en coche del centro', 'Útil, no imprescindible', 'Pistas, sendas y horizonte de auroras casi dentro de la ciudad'],
            ['Pueblo de Papá Noel', '8 km al norte del centro', 'No imprescindible: bus urbano 8 todo el año', 'Familias y villas de cristal junto al Círculo Polar Ártico'],
            ['Orillas de los ríos y bosque', '~15 min en coche (Kemijoki / Ounasjoki)', 'Sí, en la práctica', 'Cabañas clásicas con sauna y cielo oscuro para auroras'],
          ],
          note: 'Distancia y bus del Pueblo de Papá Noel: santaclausvillage.info ("8 km al norte del centro"; bus 8 todo el año), comprobado el 15.8.2026. Resto: datos publicados de este sitio. En invierno cuente los trayectos en tiempo, no en kilómetros.',
        },
      },
      {
        h3: '¿Hace falta coche? Distancias y transporte zona por zona',
        paras: [
          'Depende de la zona, y la tabla de arriba es la respuesta corta. La larga es esta. El aeropuerto (RVN) está a 10 km del centro, con autobús de enlace (8 € por trayecto, 15 min) y taxis por unos 35–42 €. Al Pueblo de Papá Noel llega el autobús urbano 8 durante todo el año. Con base en el centro o junto al Pueblo, el día a día se resuelve sin coche.',
          'La cuenta cambia junto a los ríos y en el bosque. Allí la cabaña se elige precisamente por estar lejos de las luces, y eso significa conducir, al supermercado, a los safaris, a cualquier cena que no cocine usted. Si su cabaña está a más de un cuarto de hora del centro, alquile coche desde el aeropuerto y confirme con el propietario que el acceso se mantiene despejado de nieve.',
        ],
        links: [{ label: 'Transporte en Laponia: cómo moverse', href: '/transport' }],
        cta: {
          kind: 'cars',
          label: 'Comparar coches de alquiler',
          sid: 'stays_es_rovcab_car',
          destination: 'RVN',
          note: 'Recogida en el aeropuerto de Rovaniemi. Los coches de alquiler en Laponia llevan neumáticos de invierno en temporada.',
        },
      },
      {
        h3: 'Sauna propia, sauna compartida o sin sauna: lo que cambia de verdad',
        paras: [
          'En una cabaña finlandesa la sauna no es un extra de spa: es parte del tipo de alojamiento. La diferencia práctica es triple. Sauna propia dentro de la cabaña: se calienta cuando usted quiera, tantas veces como quiera, el estándar del mökki clásico. Sauna compartida del complejo: funciona con horarios o turnos reservados, lo habitual en apartamentos y villas. Sin sauna: raro en cabañas, normal en apartamentos de centro.',
          'Dos preguntas concretas al anunciante: ¿la sauna es eléctrica o de leña? La leña es parte del ritual, pero exige encenderla y a veces se cobra por saco. ¿Y está dentro de la cabaña o en un edificio aparte en el patio? Con −15 °C, ese trayecto en toalla importa.',
        ],
      },
      {
        h3: 'Orientación al norte: cuándo una cabaña sirve para ver auroras',
        paras: [
          'Para auroras, lo primero no es la orientación sino la oscuridad. Una cabaña junto al río con cielo abierto gana a cualquier ventanal dentro del resplandor urbano. Lo segundo sí es hacia dónde mira la cabaña. Las auroras aparecen sobre el horizonte norte, así que ventanas o terraza hacia el norte permiten vigilar el cielo desde dentro, con la calefacción puesta.',
          'Y una cuestión de honestidad. La orientación exacta y la vista libre de una cabaña concreta solo las conoce el propietario. Los buscadores no las filtran y las fotos engañan. Si es su prioridad, pregúntelo directamente antes de reservar.',
        ],
        links: [
          { label: 'Auroras boreales en Laponia: cuándo y dónde', href: 'https://laplandvibes.com/es/northern-lights/', external: true },
          { label: 'Guía completa de Rovaniemi', href: 'https://laplandvibes.com/es/destination/rovaniemi/', external: true },
        ],
      },
      {
        h3: 'Lo que no siempre viene incluido: pregúntelo antes',
        paras: [
          'Nada de esto es igual en todas partes. Varía según el alojamiento, y las sorpresas de última hora se evitan con cuatro preguntas al reservar.',
        ],
        bullets: [
          'Ropa de cama y toallas: en cabañas de alquiler pueden cobrarse aparte, o puede que tenga que traerlas usted.',
          'Leña para la estufa o la sauna: a veces incluida, a veces por saco.',
          'Ropa térmica: casi nunca la da el alojamiento. Los operadores de safaris prestan monos y botas para sus salidas, y en la ciudad se alquila equipamiento por días.',
          'Traslados: una cabaña fuera del centro rara vez incluye recogida en el aeropuerto, cuente con taxi o coche de alquiler.',
          'Limpieza final: en alquileres tipo mökki suele ser un cargo aparte o una tarea que se deja hecha.',
        ],
      },
      {
        h3: 'Cabañas en verano: río, mosquitos y otro ritmo de precios',
        paras: [
          'La misma cabaña vive dos vidas. En invierno mandan las auroras y la nieve. De junio a agosto mandan el río y la luz (en Rovaniemi el sol no se pone aproximadamente del 7 de junio al 5 de julio), con remo y pesca en el Kemijoki y la sauna con baño en el río como programa de la tarde.',
          'Los mosquitos son reales desde finales de junio, más en el bosque que en el centro; repelente y mosquiteras resuelven la mayor parte. En precios, el invierno navideño es la temporada alta de la zona: el verano juega en una categoría más tranquila, con más disponibilidad para semanas enteras.',
        ],
        links: [
          { label: 'Cuándo ir: la temporada mes a mes', href: '/when-to-go' },
          { label: 'Mosquitos en Laponia: qué funciona de verdad', href: 'https://laplandvibes.com/es/blog/lapland-mosquitoes-summer-guide/', external: true },
        ],
      },
      {
        h3: 'Qué preguntar antes de reservar',
        paras: [
          'La lista corta para cerrar sin sorpresas, cinco minutos de mensajes al propietario valen más que una hora de fotos:',
        ],
        bullets: [
          '¿A cuántos minutos en coche está el supermercado más cercano, y el acceso se mantiene despejado de nieve en invierno?',
          '¿La sauna es propia o compartida, eléctrica o de leña, dentro de la cabaña o en el patio?',
          '¿Ropa de cama, toallas, leña y limpieza final: incluidas o aparte?',
          '¿Hay vista libre hacia el horizonte norte para las auroras?',
          '¿Hace falta coche para esa ubicación, o hay transporte razonable?',
          '¿Cuáles son las condiciones de cancelación en fechas de diciembre? La semana de Navidad se reserva con meses de antelación.',
        ],
        cta: {
          kind: 'hotels',
          label: 'Ver cabañas y villas en Rovaniemi',
          sid: 'stays_es_rovcab_search',
          destination: 'Rovaniemi, Finland',
        },
      },
    ],
    footnote: 'Distancias y transporte comprobados el 15.8.2026 (santaclausvillage.info y datos publicados de este sitio). Los servicios concretos de cada cabaña (sauna, orientación, extras) son datos del anunciante. Confírmelos en la página del alojamiento antes de reservar.',
  },
  seoTitle: 'Alojamiento en Rovaniemi. Hoteles y cabañas por zona',
  seoDescription: 'Hoteles en Rovaniemi por zona. Centro, Ounasvaara, Pueblo de Papá Noel y complejos junto a lagos fuera de la ciudad, además de cabañas e iglús de cristal.',
}

const ptBR: DestinationBody = {
  tagline: 'A capital da Lapônia finlandesa, a Vila do Papai Noel e dois rios. Os serviços ficam perto, e para ver a aurora basta um trajeto curto de carro.',
  description: `Rovaniemi é a capital da Lapônia finlandesa e, para a maioria dos visitantes, a primeira parada no norte. A cidade fica perto do Círculo Polar Ártico, onde os rios Kemijoki e Ounasjoki se encontram, e tem mais de 66.000 habitantes.

Aqui você encontra restaurantes, o Arktikum, que é museu e centro de ciência, e uma biblioteca e uma prefeitura projetadas por Alvar Aalto. A Vila do Papai Noel fica sobre o Círculo Polar, a cerca de 8 km do centro, e há cabanas a poucos minutos de carro. Se você quer aurora, natureza selvagem e voos práticos na mesma viagem, Rovaniemi é uma boa base.`,
  facts: [
    { label: 'Aeroporto mais próximo', value: 'RVN 10 min' },
    { label: 'População', value: '~66.000' },
    { label: 'Círculo Polar', value: 'A 8 km do centro' },
    { label: 'Vila do Papai Noel', value: 'Aberta o ano todo' },
  ],
  highlights: [
    { title: 'Vila do Papai Noel sobre o Círculo Polar', body: 'Uma linha branca mostra onde o Círculo Polar cruza a praça. O Papai Noel recebe visitantes todos os dias do ano.' },
    { title: 'Museu Arktikum', body: 'Um centro de ciência e o Museu Provincial da Lapônia no mesmo prédio, à margem do Ounasjoki. Você o reconhece pelo corredor de vidro de 172 metros que aponta para o norte.' },
    { title: 'Parque de Vida Selvagem Ranua', body: 'A 80 km ao sul. O parque tem cerca de 50 espécies do norte e do Ártico, entre elas ursos-polares, glutões e linces.' },
    { title: 'Ounasvaara, bem ao lado da cidade', body: 'Pistas de descida, pistas de cross-country e, no verão, um bike park, a cerca de 10 minutos de carro do centro. O mirante também é um lugar para ver a aurora.' },
    { title: 'Ligações aéreas', body: 'O aeroporto de Rovaniemi tem a maior rede de voos de inverno da Lapônia. Nessa época há voos regulares diretos de até 36 aeroportos no exterior, entre eles os de Londres, Paris, Frankfurt e Viena.' },
    { title: 'Áreas de cabanas à beira-rio', body: 'Na beira do Kemijoki e em Ounasvaara, restaurantes e lojas ficam a 15 minutos. O céu mais escuro está mais longe das luzes da cidade.' },
  ],
  whenToGo: `A aurora pode ser vista de setembro ao fim de março. De novembro a fevereiro é a época mais escura e fria.
Rovaniemi não tem noite polar de verdade. Mesmo perto do Natal, o sol fica umas duas horas no céu, e o dia é um longo crepúsculo azul.
Em junho e no início de julho, o sol não se põe. É a época dos cruzeiros pelo rio e do rafting.`,
  howToGet: `Voe até Rovaniemi (RVN), o aeroporto mais bem conectado da Lapônia.
A ferrovia finlandesa opera trens noturnos a partir de Helsinque com serviço de transporte de automóveis direto à estação de Rovaniemi.
Alugar um carro é fácil; a cidade é um bom ponto de partida para viagens de carro pelo interior da Lapônia.`,
  stayTypes: [
    'Cabanas de tronco à beira do Kemijoki e do Ounasjoki, 4–8 hóspedes, sauna, lareira, vista aberta do rio.',
    'Villas de vidro para ver a aurora em torno da Vila do Papai Noel, feitas para viver o Círculo Polar, com quartos com vista para o céu.',
    'Apartamentos de design no centro, restaurantes a pé, base para safáris bate-volta.',
    'Chalés na encosta do fjäll Ounasvaara, ao pé da pista no inverno, trilhas de bike no verão, horizonte aberto para ver a aurora a cinco minutos do centro.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Uma das maiores vilas de esqui da Finlândia, 2 h ao norte.' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Um destino de fjäll mais tranquilo, a 2,5 horas de carro a noroeste.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Portal para a natureza, mais 3 h ao norte.' },
    { name: 'Iglus de vidro comparados', href: '/glass-igloos', blurb: '11 hotéis com iglus de vidro nos arredores de Rovaniemi e mais ao norte, por região e aeroporto.' },
    { name: 'Hotéis de gelo e neve', href: '/ice-hotels', blurb: 'O Arctic SnowHotel, perto de Rovaniemi, e mais dois lugares para dormir na neve neste inverno.' },
  ],
  anchorIntro: hotelsPtBR.intro,
  anchorGroups: hotelGroups(hotelsPtBR),
  anchorProperties: [
    { name: 'Todas as hospedagens de Rovaniemi', href: HOTEL_SEARCH_FOR('pt-BR').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Veja todos os hotéis e cabanas de Rovaniemi no Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Do Aeroporto de Rovaniemi (RVN)', detail: 'Voos de Helsinque o ano todo e, no inverno, também de Londres, Paris, Barcelona e Madri. O centro fica a 10 km, cerca de 15 minutos.' },
    { mode: 'bus', label: 'Ônibus do aeroporto RVN', detail: '€ 8 só ida, cerca de 15 minutos até o centro. O ônibus espera os voos que chegam entre 9h e 21h. Fora desse horário, você precisa de um táxi.' },
    { mode: 'car', label: 'Táxi até o centro', detail: 'Cerca de € 35–42 para uma a quatro pessoas. Alguns hotéis organizam o traslado, então pergunte ao reservar.' },
    { mode: 'train', label: 'Trem noturno Helsinque–Rovaniemi', detail: 'Trem noturno da VR saindo de Helsinque, com cabine privativa a partir de € 59. O preço vale para a cabine inteira, e a vaga para o carro custa a partir de € 49.' },
  ],
  carRental: {
    href: CARS_FOR('pt-BR').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: 'Retirada no Aeroporto de Rovaniemi (RVN)',
    blurb: '10 km até a cidade · carros disponíveis o ano todo',
  },
  dayPlan: [
    { day: '01', title: 'Chegada · Vila do Papai Noel', body: 'RVN a 10 km do centro. Deixe as malas e siga direto para a Vila do Papai Noel (aberta o ano todo). Atravesse a linha do Círculo Polar, envie um cartão. Jantar na cidade no Nili.' },
    { day: '02', title: 'Huskies + flutuação no gelo', body: 'Apukka ou fazenda próxima para safári de huskies (reserve com antecedência). À tarde, flutuação em traje seco no Ounasjoki, surpreendentemente quente, completamente silencioso. À noite, aurora vista do fjäll Ounasvaara.' },
    { day: '03', title: 'Arktikum + cultura na cidade', body: 'Meio dia no Arktikum e almoço na cidade. A tarde é livre e, no inverno, dá tempo de visitar o hotel de neve em Lehtojärvi, a 26 km.' },
    { day: '04', title: 'Manhã tranquila · próxima etapa', body: 'Última sauna, café da manhã na cidade. Voe para casa de RVN ou alugue um carro e dirija 2 h ao norte até Levi para a segunda etapa.' },
  ],
  heroH1: 'Hotéis em Rovaniemi',
  seoTitle: 'Hotéis em Rovaniemi. Onde ficar, por região',
  seoDescription: 'Onde ficar em Rovaniemi. Hotéis no centro, no fjäll Ounasvaara, na Vila do Papai Noel e à beira de lagos fora da cidade, além de cabanas e iglus de vidro.',
}

const zhCN: DestinationBody = {
  tagline: '芬蘭拉普蘭的首府，有聖誕老人村和兩條河流。生活機能完善，開車不遠就能看極光。',
  description: `羅瓦涅米是芬蘭拉普蘭的首府，也是多數旅客在北方的第一站。城市鄰近北極圈，位於克米河與奧納斯河交匯處，居民超過66,000人。

這裡有餐廳、結合科學中心與博物館的Arktikum，以及阿爾瓦·阿爾托設計的圖書館和市政廳。聖誕老人村就在北極圈上，距市中心約8公里，開車不久就能到小屋。如果想在同一趟旅程中兼顧極光、荒野和方便的航班，羅瓦涅米是很好的據點。`,
  facts: [
    { label: '最近機場', value: 'RVN 10分鐘' },
    { label: '人口', value: '約66,000' },
    { label: '北極圈', value: '距市中心8公里' },
    { label: '聖誕老人村', value: '全年開放' },
  ],
  highlights: [
    { title: '北極圈上的聖誕老人村', body: '一條白線標出北極圈穿過廣場的位置。聖誕老人全年每天都接待訪客。' },
    { title: 'Arktikum博物館', body: '科學中心與拉普蘭省博物館位於同一棟建築，就在奧納斯河畔。指向北方的172公尺玻璃長廊是它最好認的標誌。' },
    { title: 'Ranua野生動物園', body: '往南80公里。園內約有50種北方和北極動物，包括北極熊、貂熊和猞猁。' },
    { title: '緊鄰市區的Ounasvaara', body: '這裡有滑雪道、越野雪道和夏季腳踏車公園，距市中心約10分鐘車程。觀景點也是欣賞極光的地方。' },
    { title: '航班選擇', body: '羅瓦涅米機場的冬季航線網是拉普蘭最廣的。冬季有來自多達36座國外機場的直飛定期航班，包括倫敦、巴黎、法蘭克福和維也納。' },
    { title: '河畔小屋區', body: '住在克米河畔或Ounasvaara，到餐廳和商店只要15分鐘。最暗的天空則在離城市燈光更遠的地方。' },
  ],
  whenToGo: `9月到3月底都看得到極光。11月至2月是最暗、最冷的時候。
羅瓦涅米沒有真正的極夜。即使在聖誕節前後，太陽也會升起約兩小時，白天是一段漫長的藍色暮光。
6月和7月初太陽不落，正是搭船遊河和泛舟的時節。`,
  howToGet: `飛往羅瓦涅米(RVN)，這是拉普蘭航線最完善的機場。
芬蘭國鐵有從赫爾辛基直達羅瓦涅米站的夜車，並可託運汽車。
抵達後租車很方便；這座城市是自駕暢遊拉普蘭內陸的據點。`,
  stayTypes: [
    '克米河與奧納斯河畔的原木小屋，可住4–8人，有桑拿、壁爐與開闊河景。',
    '聖誕老人村周邊的玻璃極光別墅，專為北極圈體驗打造，在臥室就能仰望天空。',
    '市中心的設計師公寓，步行可達餐廳，適合當作單日活動行程的據點。',
    'Ounasvaara山麓的木屋，冬季可滑雪直達，夏季有腳踏車道，距市中心五分鐘就有開闊視野可看極光。',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: '芬蘭數一數二的滑雪村，北行2小時。' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: '更安靜的山區度假村，往西北開車2.5小時。' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '通往荒野的入口，再向北3小時。' },
    { name: '玻璃屋比較', href: '/glass-igloos', blurb: '羅瓦涅米周邊與更北方的11間玻璃屋度假村，依地區與機場比較。' },
    { name: '冰雪飯店', href: '/ice-hotels', blurb: '羅瓦涅米附近的Arctic SnowHotel，以及今年冬天另外兩處能在雪屋過夜的地方。' },
  ],
  anchorIntro: hotelsZhCN.intro,
  anchorGroups: hotelGroups(hotelsZhCN),
  anchorProperties: [
    { name: '羅瓦涅米全部住宿', href: HOTEL_SEARCH_FOR('zh-CN').rovaniemi, sid: 'destination_rovaniemi_all_search', note: '在Trip.com瀏覽羅瓦涅米所有飯店與小屋。' },
  ],
  transport: [
    { mode: 'plane', label: '從羅瓦涅米機場(RVN)出發', detail: '全年都有赫爾辛基航班，冬季還有倫敦、巴黎、巴塞隆納和馬德里航班。距市中心10公里，約15分鐘。' },
    { mode: 'bus', label: 'RVN機場巴士', detail: '單程8歐元，到市中心約15分鐘。巴士配合9:00至21:00之間的航班，其他時間需搭計程車。' },
    { mode: 'car', label: '計程車至市中心', detail: '一至四人約35–42歐元。有些飯店會安排接送，訂房時可以詢問。' },
    { mode: 'train', label: '赫爾辛基–羅瓦涅米臥鋪夜車', detail: '從赫爾辛基出發的芬蘭國鐵（VR）夜車，獨立臥鋪包廂59歐元起。價格涵蓋整間包廂，汽車車位49歐元起。' },
  ],
  carRental: {
    href: CARS_FOR('zh-CN').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: '羅瓦涅米機場(RVN)取車',
    blurb: '距市區10公里 · 全年可租車',
  },
  dayPlan: [
    { day: '01', title: '抵達 · 聖誕老人村', body: 'RVN距市中心10公里。放下行李，直奔聖誕老人村（全年開放）。跨越北極圈線，寄出明信片。在市內Nili用晚餐。' },
    { day: '02', title: '哈士奇 + 冰水漂浮', body: '前往Apukka或附近農場參加哈士奇雪橇之旅（提前預訂）。下午穿上防寒乾式衣，在奧納斯河的冰水中漂浮，出奇暖和、完全寂靜。晚上在Ounasvaara山等候極光。' },
    { day: '03', title: 'Arktikum + 城市文化', body: '在Arktikum待半天，然後在市區吃午餐。下午自由活動。冬季還有時間到26公里外的萊赫托耶爾維，白天參觀那裡的冰雪飯店。' },
    { day: '04', title: '悠閒晨光 · 繼續行程', body: '最後一次桑拿、市內早餐。從RVN搭機返家，或租車北行2小時前往萊維，展開後半段旅程。' },
  ],
  heroH1: '羅瓦涅米住宿',
  seoTitle: '羅瓦涅米住宿，飯店依地區整理',
  seoDescription: '羅瓦涅米住宿依地區介紹。市中心、Ounasvaara山、聖誕老人村，以及市區以外的湖畔度假村；周邊的木屋與玻璃屋也一併收錄。',
}

const sv: DestinationBody = {
  tagline: 'Finska Lapplands huvudstad, Jultomtens by och två älvar. Allt finns nära, och för norrskenet räcker det med en kort bilresa.',
  description: `Rovaniemi är finska Lapplands huvudstad och det första stoppet i norr för de flesta besökare. Staden ligger nära polcirkeln, där älvarna Kemijoki och Ounasjoki möts, och har över 66 000 invånare.

Här finns restauranger, vetenskapscentret och museet Arktikum samt ett bibliotek och ett stadshus ritade av Alvar Aalto. Jultomtens by ligger på polcirkeln, omkring 8 km från centrum, och till stugorna är det en kort bilresa. Vill du ha norrsken, vildmark och smidiga flygförbindelser på samma resa är Rovaniemi en bra bas.`,
  facts: [
    { label: 'Närmaste flygplats', value: 'RVN 10 min' },
    { label: 'Invånare', value: 'ca 66 000' },
    { label: 'Polcirkeln', value: '8 km från centrum' },
    { label: 'Jultomtens by', value: 'Öppet året runt' },
  ],
  highlights: [
    { title: 'Jultomtens by på polcirkeln', body: 'En vit linje visar var polcirkeln korsar torget. Tomten tar emot besökare varje dag året runt.' },
    { title: 'Museet Arktikum', body: 'Ett vetenskapscentrum och Lapplands landskapsmuseum i samma byggnad på Ounasjokis strand. Du känner igen den på den 172 meter långa glaskorridoren som pekar mot norr.' },
    { title: 'Ranua djurpark', body: '80 km söderut. Parken har omkring 50 nordliga och arktiska djurarter, bland annat isbjörnar, järvar och lodjur.' },
    { title: 'Ounasvaara, alldeles intill staden', body: 'Skidbackar, längdspår och på sommaren en cykelpark, omkring 10 minuter med bil från centrum. Från utsiktsplatsen kan du också spana efter norrsken.' },
    { title: 'Flygförbindelser', body: 'Rovaniemi flygplats har Lapplands största linjenät på vintern. Då går det direkta reguljärflyg från upp till 36 flygplatser utomlands, bland annat London, Paris, Frankfurt och Wien.' },
    { title: 'Stugområden längs älvarna', body: 'Vid Kemijoki och på Ounasvaara har du 15 minuter till restauranger och butiker. Mörkast är himlen längre bort från stadens ljus.' },
  ],
  whenToGo: `Norrsken kan du se från september till slutet av mars. Mörkast och kallast är det från november till februari.
Rovaniemi har ingen riktig polarnatt. Även kring jul är solen uppe ett par timmar, och dagen är en enda lång blå skymning.
I juni och början av juli går solen inte ner. Det är tiden för båtturer på älven och forsränning.`,
  howToGet: `Flyg till Rovaniemi (RVN), flygplatsen med de bästa förbindelserna i Lappland.
Finska statsjärnvägarna kör nattåg från Helsingfors med bilvagn direkt till Rovaniemi station.
Det är lätt att hyra bil för resan vidare, och staden är en bra utgångspunkt för bilresor i Lapplands inland.`,
  stayTypes: [
    'Timmerstugor vid Kemijoki och Ounasjoki, 4–8 gäster, bastu, öppen spis och fri utsikt över älven.',
    'Norrskensvillor i glas runt Jultomtens by, byggda för polcirkelupplevelsen, med sovrum där du ser himlen.',
    'Designlägenheter i centrum, gångavstånd till restaurangerna, en bra bas för safarier som dagsutflykter.',
    'Stugor på Ounasvaaras sidor, ski in på vintern, cykelleder på sommaren och fri, mörk utsikt för norrsken fem minuter från centrum.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'En av Finlands största skidbyar, 2 timmar norrut.' },
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'En lugnare fjällort, 2,5 timmar med bil åt nordväst.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porten till vildmarken, 3 timmar längre norrut.' },
    { name: 'Glasigloor jämförda', href: '/glass-igloos', blurb: '11 anläggningar med glasigloor runt Rovaniemi och längre norrut, efter område och flygplats.' },
    { name: 'Is- och snöhotell', href: '/ice-hotels', blurb: 'Arctic SnowHotel nära Rovaniemi och ytterligare två ställen där du kan sova i snö i vinter.' },
  ],
  anchorIntro: hotelsSv.intro,
  anchorGroups: hotelGroups(hotelsSv),
  anchorProperties: [
    { name: 'Alla boenden i Rovaniemi', href: HOTEL_SEARCH_FOR('sv').rovaniemi, sid: 'destination_rovaniemi_all_search', note: 'Bläddra bland hotell och stugor i Rovaniemi på Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Från Rovaniemi flygplats (RVN)', detail: 'Flyg från Helsingfors året runt, på vintern även från London, Paris, Barcelona och Madrid. Centrum ligger 10 km bort, ungefär 15 minuter.' },
    { mode: 'bus', label: 'Flygbussen från RVN', detail: '8 € enkel resa, ungefär 15 minuter till centrum. Bussen möter flygen mellan kl. 9 och 21. Övriga tider behöver du ta taxi.' },
    { mode: 'car', label: 'Taxi till centrum', detail: 'Cirka 35–42 € för en till fyra personer. En del hotell ordnar transfer, så fråga när du bokar.' },
    { mode: 'train', label: 'Nattåg Helsingfors–Rovaniemi', detail: 'Nattåg med VR från Helsingfors, egen sovkupé från 59 €. Priset gäller hela kupén, och en bilplats kostar från 49 €.' },
  ],
  carRental: {
    href: CARS_FOR('sv').fromRovaniemi,
    sid: 'destination_rovaniemi_cars_rvn',
    airport: 'Upphämtning på Rovaniemi flygplats (RVN)',
    blurb: '10 km till staden · hyrbilar året runt',
  },
  dayPlan: [
    { day: '01', title: 'Ankomst · Jultomtens by', body: 'RVN ligger 10 km från staden. Lämna väskorna och åk direkt till Jultomtens by (öppet året runt). Kliv över polcirkellinjen och posta ett kort. Middag i stan på Nili.' },
    { day: '02', title: 'Hundspann + isflytning', body: 'Apukka eller en gård i närheten för en hundspannssafari (boka i förväg). På eftermiddagen isflytning i torrdräkt på Ounasjoki, förvånansvärt varmt och helt tyst. Chans att se norrsken från Ounasvaara.' },
    { day: '03', title: 'Arktikum + stadens kultur', body: 'En halvdag på Arktikum och lunch i stan. Eftermiddagen är fri, och på vintern hinner du med ett dagsbesök på snöhotellet i Lehtojärvi, 26 km bort.' },
    { day: '04', title: 'Långsam morgon · vidare', body: 'Sista bastun, frukost i stan. Antingen flyger du hem från RVN eller hyr bil och kör 2 timmar norrut till Levi för en andra etapp.' },
  ],
  heroH1: 'Hotell och boende i Rovaniemi',
  seoTitle: 'Hotell och boende i Rovaniemi, område för område',
  seoDescription: 'Hotell och boende i Rovaniemi efter område. Centrum, Ounasvaara, Jultomtens by och sjönära anläggningar utanför staden, samt stugor och glasigloor i närheten.',
}

export default function Rovaniemi() {
  return (
    <DestinationPage
      slug="rovaniemi"
      name="Rovaniemi"
      hero="rovaniemi"
      ogImage="https://laplandstays.com/og-rovaniemi.jpg"
      seoKeywords={['Rovaniemi cabin', 'Santa Claus Village accommodation', 'Rovaniemi aurora villa', 'Arctic Circle cabin', 'Ounasvaara chalet', 'Rovaniemi holiday']}
      body={{ en, fi, de, ja, es, 'pt-BR': ptBR, 'zh-CN': zhCN, ko, fr, it, nl, sv }}
      highlightLinks={{
        0: { base: 'https://laplandchristmas.com', path: '/santa-village/' },
        1: { base: 'https://laplandvisit.com' },
        2: { base: 'https://laplandkids.com' },
      }}
    />
  )
}
