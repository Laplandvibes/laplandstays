import DestinationPage, { type DestinationBody } from '../components/DestinationPage'
import { HOTEL_SEARCH_FOR, CARS_FOR } from '../lib/affiliate'

const en: DestinationBody = {
  tagline: "Finland’s longest ski runs, two small villages and cabins in a quiet forest. Ylläs suits those who come to Lapland for peace.",
  description: `Ylläs has the biggest vertical drop of any ski resort in Finland, 464 metres, and the longest downhill slopes in the country. It is in the municipality of Kolari, about 115 km north of the Arctic Circle, on the edge of Pallas-Yllästunturi National Park.

Ylläsjärvi is on the south side of the fell and Äkäslompolo on the north. There is no shared centre, and the cabins are spread through the forest and along the lakes. That makes Ylläs calmer than Levi.`,
  facts: [
    { label: 'Longest run', value: '3 km' },
    { label: 'Cross-country tracks', value: '330 km' },
    { label: 'Nearest airport', value: 'KTT 50 min' },
    { label: 'Vertical drop', value: '464 m' },
  ],
  highlights: [
    { title: "Finland's longest downhill runs", body: 'The 3 km run drops from the treeless top through the forest to the valley. Levi’s longest slope is 2.5 km and Ruka’s 1.3 km.' },
    { title: '330 km of cross-country tracks', body: 'Tracks for classic and skating run through the national park and link Ylläsjärvi, Äkäslompolo and Pallas.' },
    { title: 'Pallas-Yllästunturi National Park', body: "Finland’s third-largest national park, with bare fells and old forest." },
    { title: 'Cabins in a quiet forest', body: 'Cabins here are spread out in the forest. The distance to the neighbours varies, so check it on the cabin’s map.' },
    { title: 'Northern lights from the ice of Lake Äkäslompolo', body: 'The lake opens to the north and the village lights stay behind you, so the northern lights show well from the ice.' },
    { title: 'Summer fell hiking', body: 'The hiking trail between Ylläs and Pallas is about 70 km long. It climbs three fells and crosses wide forests in between. In July it is light all night, and in September you see the autumn colours and the northern lights.' },
  ],
  whenToGo: `December to March is full winter. There is plenty of snow, and the northern lights show on clear nights.
In early April it is still winter, but with spring sunshine. The days are long, the snow is bright and the slopes are still in good condition.
September brings the autumn colours. From early summer to mid-July the sun does not set, and you can hike on the fells through the night.`,
  howToGet: `Fly into Kittilä (KTT). From the airport it is about 35 minutes to Ylläsjärvi and about 50 minutes to Äkäslompolo.
Rovaniemi airport (RVN) also works, about 175 km or two and a half hours by car.
Kolari railway station is about half an hour away by car. You can also take your car on the night train from Helsinki.`,
  stayTypes: [
    'Log cabins at the foot of the fell for 4–8 guests. A wood-fired sauna, a fireplace and often a hot tub.',
    'Villas on the shores of Äkäslompolo and Kesänkijärvi. A private shore, and an ice hole in winter.',
    'Cabins and apartments next to the ski centre on the Ylläsjärvi side, with smaller crowds than Levi. From both villages the slopes are about 4 km away.',
    'Architect-designed lodges on the edge of the national park. It is quiet outside, and inside you have every comfort.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'A bigger village with more restaurants, 50 minutes away by car.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Further north, on the edge of Urho Kekkonen National Park.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'The regional capital and Santa Claus Village.' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: 'A spa hotel in Ylläsjärvi, on the side of the southern slopes. The gondola is 300 m away.' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: 'In Äkäslompolo village. Every room has its own sauna, and the restaurant looks out on the fells. The slopes are 4.5 km away.' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: 'Family-run since 1945 on the north shore of Lake Äkäslompolo, looking across to the village and fells.' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: 'In Muonio, 58 km or just under an hour by car from Äkäslompolo. Husky safaris and cabins by the river.' },
    { name: 'All Ylläs accommodation', href: HOTEL_SEARCH_FOR('en').yllas, sid: 'destination_yllas_all_search', note: 'Browse all Ylläs hotels and cabins on Sembo or Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'From Kittilä Airport (KTT)', detail: 'The same airport as for Levi. Äkäslompolo is 50 km away, about 50 minutes, and Ylläsjärvi 35 km, about 35 minutes.' },
    { mode: 'bus', label: 'KTT airport bus to Ylläs', detail: '€22–26 one way, about 50 minutes. In winter the bus leaves to match the flights.' },
    { mode: 'train', label: 'Overnight train to Kolari', detail: 'You can book your own cabin on VR\'s night train, from €59. From Kolari it is 40 km to Äkäslompolo, and you can get there by bus or taxi.' },
    { mode: 'car', label: 'Taxi from KTT', detail: 'About €100–120 to Ylläsjärvi and €140–150 to Äkäslompolo. The price is the same for one to four people.' },
  ],
  carRental: {
    href: CARS_FOR('en').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: 'Pickup at Kittilä Airport (KTT)',
    blurb: '50 min to Äkäslompolo · 35 min to Ylläsjärvi',
  },
  dayPlan: [
    { day: '01', title: 'Arrival and sauna', body: 'A transfer from Kittilä or Kolari to Äkäslompolo or Ylläsjärvi. A light dinner at the cabin and a sauna. You do not need any other plans.' },
    { day: '02', title: 'A day on the tracks or the slopes', body: "There are 330 km of cross-country tracks. Ski the track around Aakenustunturi fell, or take the gondola up Yllästunturi for downhill. Pack a thermos." },
    { day: '03', title: 'National park and reindeer', body: "In the morning, snowshoe into Pallas-Yllästunturi National Park. In the afternoon, visit a reindeer farm. In the evening, look for the northern lights from the north side of the cabin." },
    { day: '04', title: 'A slow morning and home', body: 'A last sauna, breakfast and the transfer back. At Easter it is worth staying a day longer to ski in the spring sun.' },
  ],
  heroH1: 'Ylläs Accommodation',
  seoTitle: 'Ylläs Accommodation. Log Cabins & Chalets',
  seoDescription: 'Where to stay in Ylläs, Lapland. Log cabins, lakeside villas and ski-in chalets in Äkäslompolo and Ylläsjärvi, by Pallas-Yllästunturi National Park.',
}

const fi: DestinationBody = {
  tagline: 'Suomen pisimmät rinteet, kaksi pientä kylää ja mökkejä hiljaisessa metsässä. Ylläs sopii niille, jotka hakevat Lapista rauhaa.',
  description: `Yllästunturilla on Suomen hiihtokeskusten suurin korkeusero, 464 metriä, ja maan pisimmät rinteet. Se on Kolarin kunnassa, noin 115 km napapiirin pohjoispuolella, Pallas-Yllästunturin kansallispuiston vieressä.

Tunturin eteläpuolella on Ylläsjärvi ja pohjoispuolella Äkäslompolo. Yhteistä keskustaa ei ole, vaan mökit ovat metsässä ja järvien rannoilla. Siksi Ylläs on rauhallisempi kuin Levi.`,
  facts: [
    { label: 'Pisin rinne', value: '3 km' },
    { label: 'Latuverkko', value: '330 km' },
    { label: 'Lähin lentoasema', value: 'KTT 50 min' },
    { label: 'Korkeusero', value: '464 m' },
  ],
  highlights: [
    { title: 'Suomen pisimmät rinteet', body: 'Kolmen kilometrin rinne laskee avoimelta huipulta metsän läpi laaksoon. Levin pisin rinne on 2,5 km ja Rukan 1,3 km.' },
    { title: '330 km latuja', body: 'Perinteisen ja vapaan ladut kulkevat kansallispuiston läpi ja yhdistävät Ylläsjärven, Äkäslompolon ja Pallaksen.' },
    { title: 'Pallas-Yllästunturin kansallispuisto', body: 'Suomen kolmanneksi suurin kansallispuisto. Avotuntureita ja vanhaa metsää.' },
    { title: 'Mökkejä hiljaisessa metsässä', body: 'Mökit on rakennettu väljästi. Etäisyys naapuriin vaihtelee, joten katso se mökin kartalta.' },
    { title: 'Revontulet Äkäslompolojärven jäältä', body: 'Järvi avautuu pohjoiseen, ja kylän valot jäävät selän taakse, joten jäältä näkee revontulet hyvin.' },
    { title: 'Kesällä tunturipolut', body: 'Ylläksen ja Pallaksen välinen vaellusreitti on noin 70 km. Se nousee kolmen tunturin laelle ja kulkee välillä laajojen metsien halki. Heinäkuussa on valoisaa koko yön, syyskuussa näet ruskan ja revontulet.' },
  ],
  whenToGo: `Joulukuusta maaliskuuhun on täysi talvi. Lunta on hyvin, ja revontulia näkyy selkeinä öinä.
Huhtikuun alku on kevättalvea. Päivät ovat pitkiä, hanget kirkkaita ja rinteet vielä hyvässä kunnossa.
Syyskuussa näet ruskan. Alkukesästä heinäkuun puoliväliin aurinko ei laske, ja tuntureilla voi vaeltaa läpi yön.`,
  howToGet: `Lennä Kittilään (KTT). Kentältä on Ylläsjärvelle noin 35 minuuttia ja Äkäslompoloon noin 50 minuuttia.
Myös Rovaniemen kenttä (RVN) käy, ajomatka on noin 175 km eli kaksi ja puoli tuntia.
Kolarin juna-asemalta on noin puolen tunnin ajomatka. Helsingistä tulevaan yöjunaan voi ottaa mukaan myös auton.`,
  stayTypes: [
    'Hirsimökit tunturin juurella 4–8 hengelle. Puusauna, takka ja usein palju.',
    'Huvilat Äkäslompolon ja Kesänkijärven rannalla. Oma ranta ja talvella avanto.',
    'Mökkejä ja huoneistoja hiihtokeskuksen vieressä Ylläsjärven puolella. Väkeä on vähemmän kuin Levillä. Kylistä rinteille on noin 4 km.',
    'Arkkitehtien suunnittelemat erämaakohteet kansallispuiston reunalla. Ympärillä on hiljaista, ja sisällä on kaikki mukavuudet.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Isompi kylä ja enemmän ravintoloita, 50 minuutin ajomatkan päässä.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Pohjoisempana, Urho Kekkosen kansallispuiston reunalla.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapin pääkaupunki ja Joulupukin Pajakylä.' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: 'Kylpylähotelli Ylläsjärvellä etelärinteiden puolella. Gondolille on 300 m.' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: 'Äkäslompolon kylässä. Jokaisessa huoneessa on oma sauna, ja ravintolasta näkee tunturille. Rinteille on 4,5 km.' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: 'Perheen pyörittämä hotelli vuodesta 1945 Äkäslompolon pohjoisrannalla. Pihalta näkyy järven yli kylään ja tuntureille.' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: 'Muoniossa, 58 km eli vajaan tunnin ajomatkan päässä Äkäslompolosta. Huskysafareita ja mökkejä joen rannalla.' },
    { name: 'Kaikki Ylläksen majoitukset', href: HOTEL_SEARCH_FOR('fi').yllas, sid: 'destination_yllas_all_search', note: 'Selaa kaikkia Ylläksen hotelleja ja mökkejä Sembossa.' },
  ],
  transport: [
    { mode: 'plane', label: 'Kittilän lentokentältä (KTT)', detail: 'Sama kenttä kuin Levillä. Äkäslompoloon on 50 km eli noin 50 minuuttia ja Ylläsjärvelle 35 km eli noin 35 minuuttia.' },
    { mode: 'bus', label: 'Lentokenttäbussi Ylläkselle', detail: '22–26 € suuntaansa, noin 50 minuuttia. Talvella bussi lähtee lentojen mukaan.' },
    { mode: 'train', label: 'Yöjuna Kolariin', detail: 'VR:n yöjunasta voi varata oman hytin, ja se maksaa alkaen 59 €. Kolarista on Äkäslompoloon 40 km, ja perille pääsee bussilla tai taksilla.' },
    { mode: 'car', label: 'Taksi Kittilän kentältä', detail: 'Noin 100–120 € Ylläsjärvelle ja 140–150 € Äkäslompoloon. Hinta on sama 1–4 hengelle.' },
  ],
  carRental: {
    href: CARS_FOR('fi').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: 'Nouto Kittilän lentokentältä (KTT)',
    blurb: '50 min Äkäslompoloon · 35 min Ylläsjärvelle',
  },
  dayPlan: [
    { day: '01', title: 'Saapuminen ja sauna', body: 'Kittilästä tai Kolarista kuljetus Äkäslompoloon tai Ylläsjärvelle. Kevyt illallinen mökillä ja sauna. Muuta ohjelmaa ei tarvita.' },
    { day: '02', title: 'Päivä ladulla tai rinteessä', body: 'Latuja on 330 km. Hiihdä Aakenustunturin kiertävää latua tai nouse gondolilla Yllästunturille laskettelemaan. Ota termospullo mukaan.' },
    { day: '03', title: 'Kansallispuisto ja porot', body: 'Aamulla lumikengillä Pallas-Yllästunturin kansallispuistoon, iltapäivällä porotilalle. Illalla katso revontulia mökin pohjoispuolelta.' },
    { day: '04', title: 'Rauhallinen lähtöaamu', body: 'Viimeinen sauna, aamiainen ja kuljetus takaisin. Pääsiäisenä kannattaa jäädä päivää pidempään laskettelemaan kevätaurinkoon.' },
  ],
  heroH1: 'Ylläksen majoitus',
  seoTitle: 'Ylläksen majoitus. Hirsimökit ja chaletit',
  seoDescription: 'Missä yöpyä Ylläksellä. Hirsimökit, rantavillat ja rinneasunnot Äkäslompolossa ja Ylläsjärvellä, Pallas-Yllästunturin kansallispuiston kupeessa.',
}

const de: DestinationBody = {
  tagline: 'Finnlands längste Skipisten, zwei kleine Dörfer und Hütten im stillen Wald. Ylläs passt zu allen, die in Lappland Ruhe suchen.',
  description: `Ylläs hat mit 464 Metern den größten Höhenunterschied aller finnischen Skigebiete und die längsten Abfahrten des Landes. Es liegt in der Gemeinde Kolari, rund 115 km nördlich des Polarkreises, am Rand des Pallas-Yllästunturi-Nationalparks.

Ylläsjärvi liegt auf der Südseite des Fjälls, Äkäslompolo auf der Nordseite. Ein gemeinsames Zentrum gibt es nicht, die Hütten liegen verteilt im Wald und an den Seen. Deshalb ist es in Ylläs ruhiger als in Levi.`,
  facts: [
    { label: 'Längste Abfahrt', value: '3 km' },
    { label: 'Loipennetz', value: '330 km' },
    { label: 'Nächster Flughafen', value: 'KTT 50 min' },
    { label: 'Höhen\u00ADunterschied', value: '464 m' },
  ],
  highlights: [
    { title: 'Finnlands längste Abfahrten', body: 'Die 3 km lange Abfahrt führt vom baumlosen Gipfel durch den Wald bis ins Tal. In Levi ist die längste Piste 2,5 km lang, in Ruka 1,3 km.' },
    { title: '330 km Langlaufloipen', body: 'Loipen für klassischen Stil und Skating führen durch den Nationalpark und verbinden Ylläsjärvi, Äkäslompolo und Pallas.' },
    { title: 'Pallas-Yllästunturi-Nationalpark', body: 'Der drittgrößte Nationalpark Finnlands, mit kahlen Fjälls und altem Wald.' },
    { title: 'Hütten in einem stillen Wald', body: 'Die Hütten liegen hier weit verteilt im Wald. Wie nah die Nachbarn sind, ist unterschiedlich. Sehen Sie deshalb auf der Karte der jeweiligen Hütte nach.' },
    { title: 'Polarlichter vom Eis des Sees Äkäslompolo', body: 'Der See öffnet sich nach Norden, und die Lichter des Dorfes liegen hinter Ihnen. Vom Eis aus sind Polarlichter deshalb gut zu sehen.' },
    { title: 'Fjällwandern im Sommer', body: 'Der Wanderweg zwischen Ylläs und Pallas ist rund 70 km lang. Er führt auf drei Fjälls hinauf und dazwischen durch weite Wälder. Im Juli ist es die ganze Nacht hell, im September sehen Sie Herbstfarben und Polarlichter.' },
  ],
  whenToGo: `Von Dezember bis März ist tiefer Winter. Es liegt viel Schnee, und in klaren Nächten zeigen sich Polarlichter.
Anfang April herrscht Frühlingswinter. Die Tage sind lang, der Schnee strahlt hell, und die Pisten sind noch in gutem Zustand.
Im September kommen die Herbstfarben. Vom Frühsommer bis Mitte Juli geht die Sonne nicht unter, und Sie können die ganze Nacht auf den Fjälls wandern.`,
  howToGet: `Fliegen Sie nach Kittilä (KTT). Vom Flughafen sind es etwa 35 Minuten nach Ylläsjärvi und etwa 50 Minuten nach Äkäslompolo.\nAuch der Flughafen Rovaniemi (RVN) ist möglich, von dort sind es mit dem Auto rund 175 km oder zweieinhalb Stunden.\nVom Bahnhof Kolari ist es etwa eine halbe Stunde mit dem Auto. Im Nachtzug aus Helsinki können Sie auch Ihr Auto mitnehmen.`,
  stayTypes: [
    'Blockhütten am Fuß des Fjälls für 4–8 Gäste. Holzbeheizte Sauna, Kamin und oft ein Hot Tub.',
    'Villen an den Seen Äkäslompolo und Kesänkijärvi. Eigenes Ufer und im Winter ein Eisloch.',
    'Hütten und Apartments direkt am Skigebiet auf der Seite von Ylläsjärvi, mit weniger Andrang als in Levi. Von beiden Dörfern sind es etwa 4 km bis zu den Pisten.',
    'Von Architekten entworfene Lodges am Rand des Nationalparks. Draußen ist es still, drinnen haben Sie allen Komfort.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Ein größeres Dorf mit mehr Restaurants, 50 Autominuten entfernt.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Weiter nördlich, am Rand des Urho-Kekkonen-Nationalparks.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Die Regionalhauptstadt und das Weihnachtsmanndorf.' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: 'Ein Spa-Hotel in Ylläsjärvi, auf der Seite der südlichen Pisten. Die Gondelbahn ist 300 m entfernt.' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: 'Im Dorf Äkäslompolo. Jedes Zimmer hat eine eigene Sauna, und vom Restaurant blicken Sie auf die Fjälls. Zu den Pisten sind es 4,5 km.' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: 'Familiengeführt seit 1945 am Nordufer des Äkäslompolo-Sees, mit Blick über den See auf Dorf und Fjälls.' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: 'In Muonio, 58 km oder knapp eine Autostunde von Äkäslompolo entfernt. Husky-Safaris und Hütten am Fluss.' },
    { name: 'Alle Ylläs-Unterkünfte', href: HOTEL_SEARCH_FOR('de').yllas, sid: 'destination_yllas_all_search', note: 'Sehen Sie sich alle Hotels und Hütten in Ylläs bei Sembo an.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ab Flughafen Kittilä (KTT)', detail: 'Derselbe Flughafen wie für Levi. Nach Äkäslompolo sind es 50 km, etwa 50 Minuten, und nach Ylläsjärvi 35 km, etwa 35 Minuten.' },
    { mode: 'bus', label: 'KTT-Flughafenbus nach Ylläs', detail: '22–26 € für die einfache Fahrt, etwa 50 Minuten. Im Winter fährt der Bus passend zu den Flügen.' },
    { mode: 'train', label: 'Nachtzug nach Kolari', detail: 'Im Nachtzug der VR können Sie ein eigenes Abteil buchen, ab 59 €. Von Kolari sind es 40 km nach Äkäslompolo, und Sie kommen mit dem Bus oder dem Taxi hin.' },
    { mode: 'car', label: 'Taxi ab KTT', detail: 'Etwa 100–120 € nach Ylläsjärvi und 140–150 € nach Äkäslompolo. Der Preis ist für eine bis vier Personen gleich.' },
  ],
  carRental: {
    href: CARS_FOR('de').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: 'Abholung am Flughafen Kittilä (KTT)',
    blurb: '50 min nach Äkäslompolo · 35 min nach Ylläsjärvi',
  },
  dayPlan: [
    { day: '01', title: 'Ankunft und Sauna', body: 'Transfer von Kittilä oder Kolari nach Äkäslompolo oder Ylläsjärvi. Ein leichtes Abendessen in der Hütte und Sauna. Mehr müssen Sie nicht planen.' },
    { day: '02', title: 'Ein Tag auf der Loipe oder der Piste', body: 'Das Loipennetz ist 330 km lang. Laufen Sie die Loipe rund um das Fjäll Aakenustunturi oder fahren Sie mit der Gondel auf den Yllästunturi und dort die Pisten hinunter. Nehmen Sie eine Thermoskanne mit.' },
    { day: '03', title: 'Nationalpark und Rentiere', body: 'Am Vormittag geht es auf Schneeschuhen in den Pallas-Yllästunturi-Nationalpark, am Nachmittag auf eine Rentierfarm. Abends halten Sie auf der Nordseite der Hütte nach Polarlichtern Ausschau.' },
    { day: '04', title: 'Ruhiger Morgen und Heimreise', body: 'Eine letzte Sauna, Frühstück und der Transfer zurück. An Ostern lohnt es sich, einen Tag länger zu bleiben und in der Frühlingssonne Ski zu fahren.' },
  ],
  heroH1: 'Ylläs-Unterkünfte',
  seoTitle: 'Ylläs-Unterkünfte. Blockhütten & Chalets',
  seoDescription: 'Wo Sie in Ylläs übernachten. Blockhütten, See-Villen und Ski-in-Chalets in Äkäslompolo und Ylläsjärvi, am Rande des Pallas-Yllästunturi-Nationalparks.',
}

const ko: DestinationBody = {
  tagline: '핀란드에서 가장 긴 슬로프, 작은 마을 두 곳, 조용한 숲속 캐빈. 윌래스는 고요함을 찾아 라플란드에 오는 분께 어울립니다.',
  description: `윌래스는 표고차가 464m로 핀란드 스키 리조트 가운데 가장 크고, 핀란드에서 가장 긴 다운힐 슬로프가 있습니다. 콜라리 자치체에 속하며, 북극권에서 북쪽으로 약 115km 떨어진 팔라스-윌래스툰투리 국립공원 가장자리에 있습니다.

산 남쪽에는 윌래스야르비(Ylläsjärvi), 북쪽에는 애캐슬롬폴로(Äkäslompolo) 마을이 있습니다. 두 마을이 함께 쓰는 중심가는 없고, 캐빈은 숲과 호숫가에 흩어져 있습니다. 그래서 윌래스는 레비보다 조용합니다.`,
  facts: [
    { label: '가장 긴 슬로프', value: '3km' },
    { label: '크로스컨트리 코스', value: '330km' },
    { label: '가장 가까운 공항', value: 'KTT 50분' },
    { label: '표고차', value: '464m' },
  ],
  highlights: [
    { title: '핀란드에서 가장 긴 다운힐 코스', body: '3km 길이의 슬로프가 나무 없는 정상에서 숲을 지나 계곡까지 내려갑니다. 레비에서 가장 긴 슬로프는 2.5km, 루카에서 가장 긴 슬로프는 1.3km입니다.' },
    { title: '330km 크로스컨트리 트랙', body: '클래식과 스케이팅 코스가 국립공원을 지나며 윌래스야르비, 애캐슬롬폴로, 팔라스를 잇습니다.' },
    { title: '팔라스-윌래스툰투리 국립공원', body: '핀란드에서 세 번째로 큰 국립공원입니다. 나무 없는 산과 오래된 숲이 이어집니다.' },
    { title: '조용한 숲속의 캐빈', body: '이곳의 캐빈은 숲속에 띄엄띄엄 흩어져 있습니다. 이웃과의 거리는 저마다 다르니 캐빈 지도에서 확인하세요.' },
    { title: '애캐슬롬폴로 호수 얼음 위에서 보는 오로라', body: '호수가 북쪽으로 트여 있고 마을 불빛은 등 뒤에 있어, 얼음 위에서 오로라가 잘 보입니다.' },
    { title: '여름의 봉우리 트레킹', body: '윌래스와 팔라스를 잇는 하이킹 코스는 길이가 약 70km입니다. 산 세 곳을 오르고 그 사이의 넓은 숲을 가로지릅니다. 7월에는 밤새 환하고, 9월에는 단풍과 오로라를 볼 수 있습니다.' },
  ],
  whenToGo: `12월부터 3월까지는 한겨울입니다. 눈이 넉넉하고, 맑은 밤이면 오로라가 나타납니다.
4월 초는 겨울과 봄이 겹치는 때입니다. 낮이 길고 눈은 환하게 빛나며, 슬로프 상태도 아직 좋습니다.
9월에는 단풍이 듭니다. 초여름부터 7월 중순까지는 해가 지지 않아 밤새 산을 걸을 수 있습니다.`,
  howToGet: `키틸래(KTT)로 가는 항공편을 이용하세요. 공항에서 윌래스야르비까지는 약 35분, 애캐슬롬폴로까지는 약 50분입니다.\n로바니에미 공항(RVN)을 이용해도 됩니다. 거리는 약 175km이고 차로 두 시간 반 걸립니다.\n콜라리 기차역에서는 차로 약 30분입니다. 헬싱키에서 오는 야간열차에는 자동차도 실을 수 있습니다.`,
  stayTypes: [
    '산기슭의 4–8인용 통나무 캐빈. 장작 사우나와 벽난로가 있고, 핫텁이 있는 곳도 많습니다.',
    '애캐슬롬폴로와 Kesänkijärvi 호숫가의 빌라. 전용 호숫가가 있고, 겨울에는 얼음 구멍이 있습니다.',
    '윌래스야르비 쪽 스키장 바로 옆의 캐빈과 아파트. 레비보다 한산합니다. 두 마을에서 슬로프까지는 약 4km입니다.',
    '국립공원 가장자리에 있는, 건축가가 설계한 로지. 밖은 조용하고 안에는 필요한 것이 다 갖춰져 있습니다.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: '레스토랑이 더 많은 큰 마을, 차로 50분 거리.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '더 북쪽, 우르호 케코넨 국립공원 가장자리.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '라플란드의 중심 도시이자 산타클로스 마을.' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: '윌래스야르비의 스파 호텔로, 남쪽 슬로프 쪽에 있습니다. 곤돌라까지 300m입니다.' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: '애캐슬롬폴로 마을에 있습니다. 모든 객실에 전용 사우나가 있고, 레스토랑에서 산이 보입니다. 슬로프까지는 4.5km입니다.' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: '1945년부터 한 가족이 운영해 온 애캐슬롬폴로 호수 북쪽 기슭의 호텔. 호수 건너로 마을과 산이 보입니다.' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: '무오니오에 있습니다. 애캐슬롬폴로에서 58km, 차로 한 시간이 조금 안 되는 거리입니다. 허스키 사파리와 강가 캐빈이 있습니다.' },
    { name: '윌래스 전체 숙소', href: HOTEL_SEARCH_FOR('ko').yllas, sid: 'destination_yllas_all_search', note: 'Trip.com에서 윌래스의 호텔과 캐빈을 모두 둘러보세요.' },
  ],
  transport: [
    { mode: 'plane', label: '키틸래 공항(KTT)에서', detail: '레비와 같은 공항을 이용합니다. 애캐슬롬폴로까지는 50km로 약 50분, 윌래스야르비까지는 35km로 약 35분 걸립니다.' },
    { mode: 'bus', label: 'KTT 공항버스(윌래스행)', detail: '편도 22–26€, 약 50분. 겨울에는 항공편 시간에 맞춰 버스가 출발합니다.' },
    { mode: 'train', label: '콜라리행 야간열차', detail: 'VR 야간열차에서 개인 객실을 예약할 수 있으며, 요금은 59€부터입니다. 콜라리에서 애캐슬롬폴로까지는 40km이고, 버스나 택시로 갈 수 있습니다.' },
    { mode: 'car', label: 'KTT 택시', detail: '윌래스야르비까지 약 100–120€, 애캐슬롬폴로까지 약 140–150€입니다. 한 명부터 네 명까지 요금이 같습니다.' },
  ],
  carRental: {
    href: CARS_FOR('ko').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: '키틸래 공항(KTT)에서 차량 수령',
    blurb: '애캐슬롬폴로까지 50분 · 윌래스야르비까지 35분',
  },
  dayPlan: [
    { day: '01', title: '도착과 사우나', body: '키틸래나 콜라리에서 애캐슬롬폴로나 윌래스야르비로 이동합니다. 캐빈에서 가벼운 저녁을 먹고 사우나를 하세요. 다른 계획은 필요 없습니다.' },
    { day: '02', title: '크로스컨트리 코스나 슬로프에서 보내는 하루', body: '크로스컨트리 코스가 330km에 이릅니다. Aakenustunturi 산을 도는 코스를 달리거나, 곤돌라로 Yllästunturi에 올라 다운힐을 즐기세요. 보온병도 챙기세요.' },
    { day: '03', title: '국립공원과 순록', body: '오전에는 스노슈를 신고 팔라스-윌래스툰투리 국립공원으로 들어갑니다. 오후에는 순록 농장을 방문하고, 저녁에는 캐빈 북쪽에서 오로라를 찾아보세요.' },
    { day: '04', title: '느긋한 아침과 귀가', body: '마지막 사우나와 아침 식사를 하고 돌아갑니다. 부활절이라면 하루 더 머물며 봄 햇살 속에서 스키를 탈 만합니다.' },
  ],
  heroH1: '윌래스 숙박',
  seoTitle: '윌래스 숙박, 통나무 캐빈과 샬레',
  seoDescription: '핀란드 라플란드 윌래스 숙박 가이드. 애캐슬롬폴로와 윌래스야르비의 통나무 캐빈, 호숫가 빌라, 스키 인 샬레. 팔라스-윌래스툰투리 국립공원 자락. 전용 사우나, 오로라가 보이는 호반.',
}

const fr: DestinationBody = {
  tagline: "Les plus longues pistes de Finlande, deux petits villages et des chalets dans une forêt silencieuse. Ylläs convient à ceux qui viennent chercher le calme en Laponie.",
  description: `Ylläs a le plus grand dénivelé de toutes les stations de ski de Finlande, 464 mètres, et les plus longues pistes de descente du pays. La station se trouve dans la commune de Kolari, à environ 115 km au nord du cercle polaire arctique, en lisière du parc national Pallas-Yllästunturi.

Ylläsjärvi se trouve au sud du fjäll et Äkäslompolo au nord. Il n'y a pas de centre commun, et les chalets sont dispersés dans la forêt et le long des lacs. C'est pourquoi Ylläs est plus calme que Levi.`,
  facts: [
    { label: 'Plus longue piste', value: '3 km' },
    { label: 'Réseau de ski de fond', value: '330 km' },
    { label: 'Aéroport le plus proche', value: 'KTT 50 min' },
    { label: 'Dénivelé', value: '464 m' },
  ],
  highlights: [
    { title: 'Les pistes les plus longues de Finlande', body: 'La piste de 3 km part du sommet nu, traverse la forêt et descend jusqu\'à la vallée. La plus longue de Levi mesure 2,5 km et celle de Ruka 1,3 km.' },
    { title: '330 km de pistes de ski de fond', body: 'Des pistes de classique et de skating traversent le parc national et relient Ylläsjärvi, Äkäslompolo et Pallas.' },
    { title: 'Parc national Pallas-Yllästunturi', body: 'Le troisième plus grand parc national de Finlande, avec des fjälls dénudés et de vieilles forêts.' },
    { title: 'Des chalets dans une forêt calme', body: 'Ici, les chalets sont dispersés dans la forêt. La distance jusqu\'aux voisins varie, alors vérifiez-la sur la carte du chalet.' },
    { title: 'Aurores boréales depuis la glace du lac Äkäslompolo', body: 'Le lac s\'ouvre vers le nord et les lumières du village restent derrière vous. Depuis la glace, on voit donc bien les aurores.' },
    { title: 'Randonnée d\'été sur les fjälls', body: 'Le sentier de randonnée entre Ylläs et Pallas fait environ 70 km. Il gravit trois fjälls et, entre les sommets, traverse de vastes forêts. En juillet, il fait clair toute la nuit et, en septembre, vous voyez les couleurs d\'automne et les aurores.' },
  ],
  whenToGo: `De décembre à mars, c'est le plein hiver. La neige est abondante et les aurores se montrent par nuit claire.
Début avril, l'hiver prend des airs de printemps. Les journées sont longues, la neige est éclatante et les pistes sont encore en bon état.
Septembre apporte les couleurs d'automne. Du début de l'été à la mi-juillet, le soleil ne se couche pas et vous pouvez randonner sur les fjälls toute la nuit.`,
  howToGet: `Prenez l'avion pour Kittilä (KTT). De l'aéroport, comptez environ 35 minutes jusqu'à Ylläsjärvi et environ 50 minutes jusqu'à Äkäslompolo.\nL'aéroport de Rovaniemi (RVN) convient aussi, à environ 175 km, soit deux heures et demie en voiture.\nLa gare de Kolari est à environ une demi-heure en voiture. Vous pouvez aussi embarquer votre voiture à bord du train de nuit depuis Helsinki.`,
  stayTypes: [
    'Chalets en rondins au pied du fjäll pour 4 à 8 personnes. Un sauna au bois, une cheminée et souvent un bain nordique.',
    'Villas au bord des lacs Äkäslompolo et Kesänkijärvi. Une rive privée et, en hiver, un trou dans la glace.',
    'Chalets et appartements à côté du domaine skiable, côté Ylläsjärvi, avec moins de monde qu\'à Levi. Depuis les deux villages, les pistes sont à environ 4 km.',
    "Des lodges conçus par des architectes, en bordure du parc national. Dehors, c'est le calme et, à l'intérieur, vous avez tout le confort.",
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Un village plus grand, avec plus de restaurants, à 50 minutes en voiture.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Plus au nord, en bordure du parc national Urho Kekkonen.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'La capitale régionale et le Village du Père Noël.' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: 'Un hôtel spa à Ylläsjärvi, du côté des pistes sud. La télécabine est à 300 m.' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: "Au village d'Äkäslompolo. Chaque chambre a son propre sauna et le restaurant donne sur les fjälls. Les pistes sont à 4,5 km." },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: 'Tenu par la même famille depuis 1945, sur la rive nord du lac Äkäslompolo, face au village et aux fjälls.' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: 'À Muonio, à 58 km d\'Äkäslompolo, soit un peu moins d\'une heure en voiture. Safaris en traîneau de huskies et chalets au bord de la rivière.' },
    { name: 'Tous les hébergements d\'Ylläs', href: HOTEL_SEARCH_FOR('fr').yllas, sid: 'destination_yllas_all_search', note: 'Parcourez tous les hôtels et chalets d\'Ylläs sur Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: "Depuis l'aéroport de Kittilä (KTT)", detail: 'Le même aéroport que pour Levi. Äkäslompolo est à 50 km, soit environ 50 minutes, et Ylläsjärvi à 35 km, soit environ 35 minutes.' },
    { mode: 'bus', label: 'Bus aéroport KTT vers Ylläs', detail: "22 à 26 € l'aller, environ 50 minutes. En hiver, le bus part en fonction des vols." },
    { mode: 'train', label: 'Train de nuit pour Kolari', detail: "Vous pouvez réserver votre propre cabine dans le train de nuit de VR, à partir de 59 €. De Kolari, il reste 40 km jusqu'à Äkäslompolo, en bus ou en taxi." },
    { mode: 'car', label: 'Taxi depuis KTT', detail: 'Environ 100 à 120 € jusqu\'à Ylläsjärvi et 140 à 150 € jusqu\'à Äkäslompolo. Le prix est le même pour une à quatre personnes.' },
  ],
  carRental: {
    href: CARS_FOR('fr').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: 'Prise en charge à l\'aéroport de Kittilä (KTT)',
    blurb: '50 min jusqu\'à Äkäslompolo · 35 min jusqu\'à Ylläsjärvi',
  },
  dayPlan: [
    { day: '01', title: 'Arrivée et sauna', body: "Un transfert de Kittilä ou de Kolari à Äkäslompolo ou Ylläsjärvi. Un dîner léger au chalet et un sauna. Pas besoin d'autre programme." },
    { day: '02', title: 'Une journée sur les pistes de fond ou de ski alpin', body: 'Le réseau compte 330 km de pistes de fond. Faites à skis le tour du fjäll Aakenustunturi, ou prenez la télécabine jusqu\'au sommet de l\'Yllästunturi pour la descente. Emportez un thermos.' },
    { day: '03', title: 'Parc national et rennes', body: 'Le matin, partez en raquettes dans le parc national Pallas-Yllästunturi. L\'après-midi, visitez une ferme de rennes. Le soir, guettez les aurores du côté nord du chalet.' },
    { day: '04', title: 'Matinée tranquille et retour', body: 'Un dernier sauna, le petit-déjeuner et le transfert retour. À Pâques, cela vaut la peine de rester un jour de plus pour skier au soleil de printemps.' },
  ],
  heroH1: 'Hébergements à Ylläs',
  seoTitle: 'Hébergements à Ylläs. Chalets et villas',
  seoDescription: 'Où loger à Ylläs. Chalets en rondins, villas au bord du lac et chalets ski-in à Äkäslompolo et Ylläsjärvi, en lisière du parc national Pallas-Yllästunturi.',
}

const it: DestinationBody = {
  tagline: 'Le piste più lunghe della Finlandia, due piccoli paesi e chalet in un bosco silenzioso. Ylläs è per chi viene in Lapponia in cerca di tranquillità.',
  description: `Ylläs ha il dislivello più grande di tutte le stazioni sciistiche finlandesi, 464 metri, e le piste da discesa più lunghe del Paese. Si trova nel comune di Kolari, circa 115 km a nord del Circolo Polare, ai margini del parco nazionale Pallas-Yllästunturi.

Ylläsjärvi si trova a sud del fjäll e Äkäslompolo a nord. Non c'è un centro comune, e gli chalet sono sparsi nel bosco e lungo i laghi. Per questo Ylläs è più tranquilla di Levi.`,
  facts: [
    { label: 'Pista più lunga', value: '3 km' },
    { label: 'Piste da fondo', value: '330 km' },
    { label: 'Aeroporto più vicino', value: 'KTT 50 min' },
    { label: 'Dislivello', value: '464 m' },
  ],
  highlights: [
    { title: 'Le piste da discesa più lunghe della Finlandia', body: 'La pista di 3 km scende dalla cima senza alberi attraverso il bosco, fino a valle. La più lunga di Levi misura 2,5 km, quella di Ruka 1,3 km.' },
    { title: '330 km di tracciati di sci di fondo', body: 'Le piste per tecnica classica e skating attraversano il parco nazionale e collegano Ylläsjärvi, Äkäslompolo e Pallas.' },
    { title: 'Parco nazionale Pallas-Yllästunturi', body: 'Il terzo parco nazionale della Finlandia per estensione, con fjäll spogli e foreste antiche.' },
    { title: 'Chalet in un bosco silenzioso', body: 'Qui gli chalet sono sparsi nel bosco. La distanza dai vicini varia, meglio controllarla sulla mappa dello chalet.' },
    { title: "L'aurora boreale dal ghiaccio del lago Äkäslompolo", body: 'Il lago si apre verso nord e le luci del paese restano alle spalle, così dal ghiaccio l\'aurora si vede bene.' },
    { title: 'Trekking estivo sui fjäll', body: 'Il sentiero tra Ylläs e Pallas è lungo circa 70 km. Sale su tre fjäll e tra l\'uno e l\'altro attraversa vaste foreste. A luglio c\'è luce tutta la notte, a settembre si vedono i colori dell\'autunno e l\'aurora.' },
  ],
  whenToGo: `Da dicembre a marzo è pieno inverno. C'è neve in abbondanza, e nelle notti serene si vede l'aurora.
A inizio aprile l'inverno sa già di primavera. Le giornate sono lunghe, la neve brilla e le piste sono ancora in buone condizioni.
Settembre porta i colori dell'autunno. Da inizio estate a metà luglio il sole non tramonta, e sui fjäll si può camminare tutta la notte.`,
  howToGet: `Si vola su Kittilä (KTT). Dall'aeroporto ci vogliono circa 35 minuti per Ylläsjärvi e circa 50 minuti per Äkäslompolo.\nVa bene anche l'aeroporto di Rovaniemi (RVN), a circa 175 km, cioè due ore e mezza d'auto.\nLa stazione ferroviaria di Kolari è a circa mezz'ora d'auto. Può anche portare l'auto sul treno notturno da Helsinki.`,
  stayTypes: [
    'Chalet in tronchi ai piedi del fjäll per 4–8 ospiti. Sauna a legna, camino e spesso una vasca esterna riscaldata.',
    'Ville in riva ai laghi Äkäslompolo e Kesänkijärvi. Riva privata e, in inverno, un buco nel ghiaccio.',
    'Chalet e appartamenti accanto al comprensorio sciistico, dal lato di Ylläsjärvi, con meno gente che a Levi. Da entrambi i paesi le piste distano circa 4 km.',
    "Lodge progettati da architetti ai margini del parco nazionale. Fuori c'è silenzio, dentro ha ogni comodità.",
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Un paese più grande, con più ristoranti, a 50 minuti d\'auto.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Più a nord, ai margini del parco nazionale Urho Kekkonen.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'La capitale regionale e il Villaggio di Babbo Natale.' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: 'Un hotel spa a Ylläsjärvi, sul lato delle piste sud. La cabinovia è a 300 m.' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: 'Nel paese di Äkäslompolo. Ogni camera ha la propria sauna, e il ristorante guarda sui fjäll. Le piste sono a 4,5 km.' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: 'Gestito dalla stessa famiglia dal 1945, sulla riva nord del lago Äkäslompolo, con vista sul villaggio e sui fjäll.' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: 'A Muonio, a 58 km da Äkäslompolo, poco meno di un\'ora d\'auto. Safari con gli husky e chalet in riva al fiume.' },
    { name: 'Tutti gli alloggi di Ylläs', href: HOTEL_SEARCH_FOR('it').yllas, sid: 'destination_yllas_all_search', note: 'Sfogli tutti gli hotel e gli chalet di Ylläs su Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Dall\'aeroporto di Kittilä (KTT)', detail: 'Lo stesso aeroporto di Levi. Äkäslompolo è a 50 km, circa 50 minuti, e Ylläsjärvi a 35 km, circa 35 minuti.' },
    { mode: 'bus', label: 'Bus aeroporto KTT per Ylläs', detail: '22–26 € sola andata, circa 50 minuti. In inverno il bus parte secondo gli orari dei voli.' },
    { mode: 'train', label: 'Treno notturno per Kolari', detail: 'Sul treno notturno di VR può prenotare una cabina tutta Sua, da 59 €. Da Kolari ad Äkäslompolo sono 40 km, e ci si arriva in bus o in taxi.' },
    { mode: 'car', label: 'Taxi da KTT', detail: 'Circa 100–120 € per Ylläsjärvi e 140–150 € per Äkäslompolo. Il prezzo è lo stesso da una a quattro persone.' },
  ],
  carRental: {
    href: CARS_FOR('it').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: 'Ritiro all\'aeroporto di Kittilä (KTT)',
    blurb: '50 min per Äkäslompolo · 35 min per Ylläsjärvi',
  },
  dayPlan: [
    { day: '01', title: 'Arrivo e sauna', body: 'Transfer da Kittilä o Kolari ad Äkäslompolo o Ylläsjärvi. Una cena leggera nello chalet e la sauna. Non servono altri programmi.' },
    { day: '02', title: 'Un giorno sulle piste da fondo o da discesa', body: 'Le piste da fondo coprono 330 km. Si può fare il giro dell\'Aakenustunturi sugli sci da fondo o salire in cabinovia sullo Yllästunturi per la discesa. Porti con sé un thermos.' },
    { day: '03', title: 'Parco nazionale e renne', body: 'Al mattino ciaspolata nel parco nazionale Pallas-Yllästunturi. Nel pomeriggio visita a un allevamento di renne. La sera cerchi l\'aurora dal lato nord dello chalet.' },
    { day: '04', title: 'Una mattina tranquilla e il ritorno', body: "Un'ultima sauna, la colazione e il transfer di ritorno. A Pasqua vale la pena fermarsi un giorno in più per sciare al sole di primavera." },
  ],
  heroH1: 'Alloggi a Ylläs',
  seoTitle: 'Alloggi a Ylläs. Chalet in tronchi e ville',
  seoDescription: 'Dove soggiornare a Ylläs. Chalet in tronchi, ville sul lago e chalet ski-in ad Äkäslompolo e Ylläsjärvi, ai margini del parco nazionale Pallas-Yllästunturi.',
}

const nl: DestinationBody = {
  tagline: "De langste pistes van Finland, twee kleine dorpen en huisjes in een stil bos. Ylläs past bij wie voor de rust naar Lapland komt.",
  description: `Ylläs heeft met 464 meter het grootste hoogteverschil van alle skigebieden in Finland, en ook de langste afdalingen van het land. Het ligt in de gemeente Kolari, ongeveer 115 km ten noorden van de poolcirkel, aan de rand van het nationaal park Pallas-Yllästunturi.

Ylläsjärvi ligt aan de zuidkant van de fjäll en Äkäslompolo aan de noordkant. Een gezamenlijk centrum is er niet, en de huisjes liggen verspreid in het bos en langs de meren. Daarom is Ylläs rustiger dan Levi.`,
  facts: [
    { label: 'Langste afdaling', value: '3 km' },
    { label: 'Loipes', value: '330 km' },
    { label: 'Dichtst\u00ADbij\u00ADzijnde luchthaven', value: 'KTT 50 min' },
    { label: 'Hoogte\u00ADverschil', value: '464 m' },
  ],
  highlights: [
    { title: "De langste afdalingen van Finland", body: 'De piste van 3 km daalt van de kale top door het bos naar het dal. De langste piste van Levi is 2,5 km, die van Ruka 1,3 km.' },
    { title: '330 km langlaufloipes', body: 'Loipes voor klassiek en skating lopen door het nationaal park en verbinden Ylläsjärvi, Äkäslompolo en Pallas.' },
    { title: 'Nationaal park Pallas-Yllästunturi', body: 'Het op twee na grootste nationale park van Finland, met kale fjälls en oude bossen.' },
    { title: 'Huisjes in een stil bos', body: 'De huisjes liggen hier verspreid in het bos. De afstand tot de buren verschilt, dus bekijk die op de kaart van het huisje.' },
    { title: 'Noorderlicht vanaf het ijs van het meer Äkäslompolo', body: 'Het meer opent zich naar het noorden en de lichten van het dorp blijven achter u. Vanaf het ijs is het noorderlicht daarom goed te zien.' },
    { title: 'Zomerwandelingen op de fjäll', body: 'De wandelroute tussen Ylläs en Pallas is ongeveer 70 km lang. Die gaat over drie fjälls en daartussen door uitgestrekte bossen. In juli is het de hele nacht licht, in september ziet u de herfstkleuren en het noorderlicht.' },
  ],
  whenToGo: `Van december tot en met maart is het volop winter. Er ligt veel sneeuw en in heldere nachten is het noorderlicht te zien.
Begin april gaat de winter over in de lente. De dagen zijn lang, de sneeuw schittert en de pistes zijn nog in goede staat.
September brengt de herfstkleuren. Van het begin van de zomer tot half juli gaat de zon niet onder en kunt u de hele nacht door op de fjälls wandelen.`,
  howToGet: `Vlieg naar Kittilä (KTT). Vanaf de luchthaven is het ongeveer 35 minuten naar Ylläsjärvi en ongeveer 50 minuten naar Äkäslompolo.\nOok de luchthaven van Rovaniemi (RVN) is een mogelijkheid, op ongeveer 175 km of tweeënhalf uur rijden.\nHet station van Kolari ligt op ongeveer een half uur rijden. U kunt uw auto ook meenemen op de nachttrein vanuit Helsinki.`,
  stayTypes: [
    'Blokhutten aan de voet van de fjäll voor 4–8 gasten. Een houtgestookte sauna, een open haard en vaak een hottub.',
    "Villa's aan de meren Äkäslompolo en Kesänkijärvi. Een eigen oever en in de winter een ijswak.",
    'Huisjes en appartementen naast het skigebied aan de kant van Ylläsjärvi, met minder drukte dan in Levi. Vanuit beide dorpen is het ongeveer 4 km naar de pistes.',
    'Door architecten ontworpen lodges aan de rand van het nationaal park. Buiten is het stil en binnen hebt u alle comfort.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Een groter dorp met meer restaurants, op 50 minuten rijden.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Verder naar het noorden, aan de rand van het nationaal park Urho Kekkonen.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'De regionale hoofdstad en het Kerstmandorp.' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: 'Een spahotel in Ylläsjärvi, aan de kant van de zuidelijke pistes. De gondel is 300 m verderop.' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: 'In het dorp Äkäslompolo. Elke kamer heeft een eigen sauna en het restaurant kijkt uit op de fjälls. De pistes liggen op 4,5 km.' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: 'Familiebedrijf sinds 1945 aan de noordoever van het Äkäslompolo-meer, met uitzicht op het dorp en de fjälls.' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: 'In Muonio, 58 km of iets minder dan een uur rijden van Äkäslompolo. Huskysafari\'s en huisjes aan de rivier.' },
    { name: 'Alle Ylläs-accommodaties', href: HOTEL_SEARCH_FOR('nl').yllas, sid: 'destination_yllas_all_search', note: 'Bekijk alle hotels en huisjes in Ylläs op Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Vanaf luchthaven Kittilä (KTT)', detail: 'Dezelfde luchthaven als voor Levi. Äkäslompolo ligt op 50 km, ongeveer 50 minuten, en Ylläsjärvi op 35 km, ongeveer 35 minuten.' },
    { mode: 'bus', label: 'KTT-luchthavenbus naar Ylläs', detail: '€ 22–26 enkele reis, ongeveer 50 minuten. In de winter sluit de bus aan op de vluchten.' },
    { mode: 'train', label: 'Nachttrein naar Kolari', detail: 'In de nachttrein van VR kunt u een eigen slaapcabine boeken, vanaf € 59. Vanaf Kolari is het 40 km naar Äkäslompolo, en u komt er met de bus of een taxi.' },
    { mode: 'car', label: 'Taxi vanaf KTT', detail: 'Ongeveer € 100–120 naar Ylläsjärvi en € 140–150 naar Äkäslompolo. De prijs is hetzelfde voor één tot vier personen.' },
  ],
  carRental: {
    href: CARS_FOR('nl').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: 'Ophalen op luchthaven Kittilä (KTT)',
    blurb: '50 min naar Äkäslompolo · 35 min naar Ylläsjärvi',
  },
  dayPlan: [
    { day: '01', title: 'Aankomst en sauna', body: 'Een transfer van Kittilä of Kolari naar Äkäslompolo of Ylläsjärvi. Een licht diner in het huisje en een sauna. Meer hoeft u niet te plannen.' },
    { day: '02', title: 'Een dag op de loipes of de pistes', body: 'Er ligt 330 km aan loipes. Ski de loipe rond de fjäll Aakenustunturi, of neem de gondel de Yllästunturi op om af te dalen. Neem een thermosfles mee.' },
    { day: '03', title: 'Nationaal park en rendieren', body: 'Loop \'s ochtends op sneeuwschoenen het nationaal park Pallas-Yllästunturi in. Bezoek \'s middags een rendierboerderij. Kijk \'s avonds aan de noordkant van het huisje uit naar het noorderlicht.' },
    { day: '04', title: 'Een rustige ochtend en naar huis', body: 'Een laatste sauna, ontbijt en de transfer terug. Met Pasen is het de moeite waard om een dag langer te blijven en in de voorjaarszon te skiën.' },
  ],
  heroH1: 'Ylläs-accommodatie',
  seoTitle: 'Ylläs-accommodatie. Hutten en chalets',
  seoDescription: "Waar te verblijven in Ylläs. Houten hutten, villa's aan het meer en ski-in chalets in Äkäslompolo en Ylläsjärvi, aan de rand van het Pallas-Yllästunturi-park.",
}

const ja: DestinationBody = {
  tagline: 'フィンランド最長のコース、二つの小さな村、静かな森のキャビン。ユッラスは、安らぎを求めてラップランドを訪れる人に向いています。',
  description: `ユッラスの標高差は464mで、フィンランドのスキー場のなかで最大です。国内で最も長いダウンヒルコースもここにあります。所在地はコラリ自治体で、北極圏の境界線から約115km北、パッラス・ユッラストゥントゥリ国立公園のすぐそばです。

フェルの南側にユッラスヤルヴィ、北側にアカスロンポロがあります。共通の中心街はなく、キャビンは森の中や湖畔に点在しています。そのため、ユッラスはレヴィより静かです。`,
  facts: [
    { label: '最長ゲレンデ', value: '3km' },
    { label: 'クロスカントリーコース', value: '330km' },
    { label: '最寄り空港', value: 'KTT 50分' },
    { label: '標高差', value: '464m' },
  ],
  highlights: [
    { title: 'フィンランド最長のダウンヒルコース', body: '全長3kmのコースは、木のない山頂から森を抜けて谷まで下ります。レヴィの最長コースは2.5km、ルカは1.3kmです。' },
    { title: '330kmのクロスカントリーコース', body: 'クラシックとスケーティングのコースが国立公園を通り、ユッラスヤルヴィ、アカスロンポロ、パッラスを結びます。' },
    { title: 'パッラス・ユッラストゥントゥリ国立公園', body: 'フィンランドで3番目に大きな国立公園です。木のないフェルと古い森が広がっています。' },
    { title: '静かな森のキャビン', body: 'ここではキャビンが森の中に点在しています。隣との距離は物件ごとに違うので、それぞれの地図で確かめてください。' },
    { title: 'アカスロンポロ湖の氷の上から見るオーロラ', body: '湖は北に向かって開け、村の明かりは背後になります。そのため、氷の上からオーロラがよく見えます。' },
    { title: '夏の山岳ハイキング', body: 'ユッラスとパッラスを結ぶハイキングルートは、全長約70kmです。三つのフェルの頂に登り、その間は広い森を抜けていきます。7月は夜通し明るく、9月にはルスカの紅葉とオーロラが見られます。' },
  ],
  whenToGo: `12月から3月は冬本番です。雪は十分にあり、晴れた夜にはオーロラが見えます。
4月初めは「kevättalvi（春の冬）」と呼ばれる季節です。日が長く、雪はまぶしく、ゲレンデの状態もまだ良好です。
9月にはルスカの紅葉が見られます。初夏から7月中旬までは太陽が沈まず、夜通しフェルを歩くこともできます。`,
  howToGet: `空路ならキッティラ（KTT）へ。空港からユッラスヤルヴィまでは約35分、アカスロンポロまでは約50分です。\nロヴァニエミ空港（RVN）も利用できます。車で約175km、2時間半です。\nコラリの鉄道駅からは車で約30分です。ヘルシンキからの夜行列車には車も載せられます。`,
  stayTypes: [
    '山の麓にある4〜8名用のログキャビン。薪サウナと暖炉があり、ホットタブが付くことも多くあります。',
    'アカスロンポロ湖とケサンキ湖のほとりのヴィラ。専用の湖岸があり、冬は湖の氷に開けた穴もあります。',
    'ユッラスヤルヴィ側のスキー場に隣接するコテージとアパートメント。レヴィよりも空いています。どちらの村からもゲレンデまでは約4kmです。',
    '国立公園の縁にある、建築家が設計したロッジ。外は静かで、中は快適な設備がひととおりそろっています。',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'レストランが多い、より大きな村。車で50分。' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'さらに北、ウルホ・ケッコネン国立公園のすぐそば。' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '地方の中心都市、サンタクロース村。' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: 'ユッラスヤルヴィのスパホテルで、南側のゲレンデの近くにあります。ゴンドラまで300mです。' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: 'アカスロンポロ村にあります。全室に専用サウナが付き、レストランからはフェルを望めます。ゲレンデまでは4.5kmです。' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: '1945年から家族経営、アカスロンポロ湖の北岸に建つホテル。湖越しに村とフェルを望みます。' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: 'アカスロンポロから58km、車で1時間弱のムオニオにあります。ハスキーサファリがあり、川辺のキャビンに泊まれます。' },
    { name: 'ユッラスのすべての宿泊施設', href: HOTEL_SEARCH_FOR('ja').yllas, sid: 'destination_yllas_all_search', note: 'Trip.comでユッラスのホテルとキャビンをすべて見られます。' },
  ],
  transport: [
    { mode: 'plane', label: 'キッティラ空港（KTT）から', detail: 'レヴィと同じ空港です。アカスロンポロまでは50km、約50分。ユッラスヤルヴィまでは35km、約35分です。' },
    { mode: 'bus', label: 'KTT空港バス（ユッラス行き）', detail: '片道22〜26ユーロ、約50分。冬はフライトに合わせて発車します。' },
    { mode: 'train', label: 'コラリ行き夜行列車', detail: 'VRの夜行列車では、個室を59ユーロから予約できます。コラリからアカスロンポロまでは40kmで、バスかタクシーで行けます。' },
    { mode: 'car', label: 'KTTからタクシー', detail: 'ユッラスヤルヴィまで約100〜120ユーロ、アカスロンポロまで約140〜150ユーロ。1〜4人なら料金は同じです。' },
  ],
  carRental: {
    href: CARS_FOR('ja').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: 'キッティラ空港（KTT）で受け取り',
    blurb: 'アカスロンポロまで50分 · ユッラスヤルヴィまで35分',
  },
  dayPlan: [
    { day: '01', title: '到着とサウナ', body: 'キッティラまたはコラリから、アカスロンポロかユッラスヤルヴィへ送迎。キャビンで軽い夕食とサウナ。ほかの予定はいりません。' },
    { day: '02', title: 'クロスカントリーコースかゲレンデで過ごす一日', body: 'クロスカントリーコースは全部で330kmあります。アーケヌストゥントゥリを一周するコースを滑るか、ゴンドラでユッラストゥントゥリに上がってダウンヒルを楽しみましょう。魔法瓶もお忘れなく。' },
    { day: '03', title: '国立公園とトナカイ', body: '午前はスノーシューでパッラス・ユッラストゥントゥリ国立公園へ。午後はトナカイ牧場を訪ねます。夜はキャビンの北側からオーロラを探しましょう。' },
    { day: '04', title: 'ゆっくりした朝と帰路', body: '最後のサウナ、朝食、帰りの送迎。イースターなら、もう1日残って春の日差しの中で滑るのもおすすめです。' },
  ],
  heroH1: 'ユッラスの宿泊',
  seoTitle: 'ユッラスの宿泊｜ログキャビン&シャレー',
  seoDescription: 'ラップランドのユッラスでの宿選び。アカスロンポロとユッラスヤルヴィのログキャビン、湖畔ヴィラ、スキーインシャレー。パッラス・ユッラストゥントゥリ国立公園のそば。',
}

const es: DestinationBody = {
  tagline: 'Las pistas más largas de Finlandia, dos pueblos pequeños y cabañas en un bosque silencioso. Ylläs es para quien viene a Laponia en busca de tranquilidad.',
  description: `Ylläs tiene el mayor desnivel de todas las estaciones de esquí de Finlandia, 464 metros, y las pistas de descenso más largas del país. Está en el municipio de Kolari, a unos 115 km al norte del Círculo Polar Ártico, al borde del Parque Nacional Pallas-Yllästunturi.

Ylläsjärvi está al sur del fjäll y Äkäslompolo, al norte. No hay un centro común, y las cabañas se reparten por el bosque y junto a los lagos. Por eso Ylläs es más tranquilo que Levi.`,
  facts: [
    { label: 'Pista más larga', value: '3 km' },
    { label: 'Pistas de fondo', value: '330 km' },
    { label: 'Aeropuerto más cercano', value: 'KTT 50 min' },
    { label: 'Desnivel', value: '464 m' },
  ],
  highlights: [
    { title: 'Las pistas de descenso más largas de Finlandia', body: 'La pista de 3 km baja desde la cima sin árboles, a través del bosque, hasta el valle. La más larga de Levi mide 2,5 km y la de Ruka, 1,3 km.' },
    { title: '330 km de circuitos de esquí de fondo', body: 'Las pistas para estilo clásico y skating atraviesan el parque nacional y unen Ylläsjärvi, Äkäslompolo y Pallas.' },
    { title: 'Parque Nacional Pallas-Yllästunturi', body: 'El tercer parque nacional más grande de Finlandia, con fjäll desnudos y bosque antiguo.' },
    { title: 'Cabañas en un bosque tranquilo', body: 'Aquí las cabañas están repartidas por el bosque. La distancia a los vecinos varía, así que compruébela en el mapa de la cabaña.' },
    { title: 'Auroras boreales desde el hielo del lago Äkäslompolo', body: 'El lago se abre al norte y las luces del pueblo quedan a la espalda, así que desde el hielo las auroras se ven bien.' },
    { title: 'Senderismo de verano en los fjäll', body: 'El sendero entre Ylläs y Pallas mide unos 70 km. Sube a tres fjäll y, entre uno y otro, atraviesa grandes bosques. En julio hay luz toda la noche, y en septiembre se ven los colores del otoño y las auroras.' },
  ],
  whenToGo: `De diciembre a marzo es pleno invierno. Hay nieve abundante y, en las noches despejadas, se ven auroras.
A principios de abril el invierno ya huele a primavera. Los días son largos, la nieve brilla y las pistas siguen en buen estado.
Septiembre trae los colores del otoño. Desde principios del verano hasta mediados de julio el sol no se pone, y se puede caminar por los fjäll durante toda la noche.`,
  howToGet: `Vuele a Kittilä (KTT). Desde el aeropuerto se tardan unos 35 minutos en llegar a Ylläsjärvi y unos 50 minutos a Äkäslompolo.\nTambién sirve el aeropuerto de Rovaniemi (RVN), a unos 175 km, es decir, dos horas y media en coche.\nLa estación de tren de Kolari está a una media hora en coche. También puede llevar su coche en el tren nocturno desde Helsinki.`,
  stayTypes: [
    'Cabañas de troncos al pie del fjäll para 4–8 huéspedes. Sauna de leña, chimenea y, a menudo, bañera nórdica.',
    'Villas a orillas de los lagos Äkäslompolo y Kesänkijärvi. Orilla privada y, en invierno, un agujero en el hielo.',
    'Cabañas y apartamentos junto a la estación de esquí, en el lado de Ylläsjärvi, con menos gente que en Levi. Desde ambos pueblos hay unos 4 km hasta las pistas.',
    'Lodges diseñados por arquitectos al borde del parque nacional. Fuera hay silencio y dentro tiene todas las comodidades.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Un pueblo más grande, con más restaurantes, a 50 minutos en coche.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Más al norte, al borde del Parque Nacional Urho Kekkonen.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Capital regional y Pueblo de Papá Noel.' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: 'Un hotel spa en Ylläsjärvi, en el lado de las pistas del sur. La telecabina está a 300 m.' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: 'En el pueblo de Äkäslompolo. Cada habitación tiene su propia sauna, y el restaurante da a los fjäll. Las pistas están a 4,5 km.' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: 'Negocio familiar desde 1945 en la orilla norte del lago Äkäslompolo, con vistas al pueblo y a los fjäll.' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: 'En Muonio, a 58 km de Äkäslompolo, algo menos de una hora en coche. Safaris de huskys y cabañas junto al río.' },
    { name: 'Todos los alojamientos de Ylläs', href: HOTEL_SEARCH_FOR('es').yllas, sid: 'destination_yllas_all_search', note: 'Consulte todos los hoteles y cabañas de Ylläs en Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Desde el aeropuerto de Kittilä (KTT)', detail: 'El mismo aeropuerto que para Levi. Ylläsjärvi está a 35 km, unos 35 minutos, y Äkäslompolo a 50 km, unos 50 minutos.' },
    { mode: 'bus', label: 'Autobús de KTT a Ylläs', detail: '22–26 € por trayecto, unos 50 minutos. En invierno el autobús sale según el horario de los vuelos.' },
    { mode: 'train', label: 'Tren nocturno a Kolari', detail: 'Puede reservar su propia cabina en el tren nocturno de VR, desde 59 €. De Kolari a Äkäslompolo hay 40 km, y se llega en autobús o en taxi.' },
    { mode: 'car', label: 'Taxi desde KTT', detail: 'Unos 100–120 € a Ylläsjärvi y 140–150 € a Äkäslompolo. El precio es el mismo de una a cuatro personas.' },
  ],
  carRental: {
    href: CARS_FOR('es').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: 'Recogida en el aeropuerto de Kittilä (KTT)',
    blurb: '50 min a Äkäslompolo · 35 min a Ylläsjärvi',
  },
  dayPlan: [
    { day: '01', title: 'Llegada y sauna', body: 'Traslado de Kittilä o Kolari a Äkäslompolo o Ylläsjärvi. Una cena ligera en la cabaña y sauna. No hace falta ningún otro plan.' },
    { day: '02', title: 'Un día en las pistas de fondo o de esquí alpino', body: 'Hay 330 km de pistas de fondo. Recorra la que rodea el Aakenustunturi o suba en telecabina al Yllästunturi para hacer descenso. Llévese un termo.' },
    { day: '03', title: 'Parque nacional y renos', body: 'Por la mañana, paseo con raquetas de nieve por el Parque Nacional Pallas-Yllästunturi. Por la tarde, visita a una granja de renos. Por la noche, busque auroras desde el lado norte de la cabaña.' },
    { day: '04', title: 'Mañana tranquila y a casa', body: 'Una última sauna, el desayuno y el traslado de vuelta. En Semana Santa merece la pena quedarse un día más para esquiar al sol de primavera.' },
  ],
  heroH1: 'Alojamiento en Ylläs',
  seoTitle: 'Alojamiento en Ylläs. Cabañas y chalets',
  seoDescription: 'Dónde alojarse en Ylläs. Cabañas de troncos, villas junto al lago y chalets ski-in en Äkäslompolo y Ylläsjärvi, junto al Parque Nacional Pallas-Yllästunturi.',
}

const ptBR: DestinationBody = {
  tagline: 'As pistas de esqui mais longas da Finlândia, duas pequenas vilas e cabanas numa floresta silenciosa. Ylläs combina com quem vai à Lapônia em busca de sossego.',
  description: `Ylläs tem o maior desnível entre as estações de esqui da Finlândia, 464 metros, e as pistas de descida mais longas do país. Fica no município de Kolari, cerca de 115 km ao norte do Círculo Polar Ártico, na borda do Parque Nacional Pallas-Yllästunturi.

Ylläsjärvi fica ao sul do fjäll e Äkäslompolo, ao norte. Não há um centro em comum, e as cabanas se espalham pela floresta e à beira dos lagos. Por isso Ylläs é mais tranquila do que Levi.`,
  facts: [
    { label: 'Pista mais longa', value: '3 km' },
    { label: 'Pistas de esqui cross-country', value: '330 km' },
    { label: 'Aeroporto mais próximo', value: 'KTT 50 min' },
    { label: 'Desnível', value: '464 m' },
  ],
  highlights: [
    { title: 'As pistas de descida mais longas da Finlândia', body: 'A pista de 3 km desce do topo sem árvores, atravessa a floresta e chega ao vale. A mais longa de Levi tem 2,5 km, e a de Ruka, 1,3 km.' },
    { title: '330 km de pistas de esqui cross-country', body: 'Trilhas para o estilo clássico e o skating atravessam o parque nacional e ligam Ylläsjärvi, Äkäslompolo e Pallas.' },
    { title: 'Parque Nacional Pallas-Yllästunturi', body: 'O terceiro maior parque nacional da Finlândia, com fjäll sem árvores e floresta antiga.' },
    { title: 'Cabanas em uma floresta tranquila', body: 'Aqui as cabanas ficam espalhadas pela floresta. A distância até os vizinhos varia, então confira no mapa de cada cabana.' },
    { title: 'Aurora boreal vista do gelo do lago Äkäslompolo', body: 'O lago se abre para o norte e as luzes da vila ficam às suas costas, por isso a vista da aurora é boa de cima do gelo.' },
    { title: 'Caminhadas de verão nos fjäll', body: 'A trilha entre Ylläs e Pallas tem cerca de 70 km. Ela sobe três fjäll e, entre eles, atravessa florestas extensas. Em julho há luz a noite toda, e em setembro você vê as cores do outono e a aurora.' },
  ],
  whenToGo: `De dezembro a março é pleno inverno. Há bastante neve, e a aurora aparece nas noites de céu limpo.
O início de abril é um inverno com cara de primavera. Os dias são longos, a neve brilha e as pistas ainda estão em boas condições.
Setembro traz as cores do outono. Do começo do verão a meados de julho o sol não se põe, e você pode caminhar pelos fjäll a noite toda.`,
  howToGet: `Voe até Kittilä (KTT). Do aeroporto, são cerca de 35 minutos até Ylläsjärvi e cerca de 50 minutos até Äkäslompolo.\nO aeroporto de Rovaniemi (RVN) também serve, a cerca de 175 km, ou duas horas e meia de carro.\nA estação ferroviária de Kolari fica a cerca de meia hora de carro. Você também pode levar o seu carro no trem noturno de Helsinque.`,
  stayTypes: [
    'Cabanas de troncos ao pé do fjäll para 4–8 hóspedes. Sauna a lenha, lareira e, muitas vezes, banheira externa.',
    'Villas às margens dos lagos Äkäslompolo e Kesänkijärvi. Margem privativa e, no inverno, um buraco no gelo.',
    'Cabanas e apartamentos ao lado da estação de esqui, no lado de Ylläsjärvi, com menos gente que em Levi. Das duas vilas são cerca de 4 km até as pistas.',
    'Lodges projetados por arquitetos na borda do parque nacional. Lá fora há silêncio, e dentro você tem todo o conforto.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'Vila maior, com mais restaurantes, a 50 minutos de carro.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Mais ao norte, na borda do Parque Nacional Urho Kekkonen.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'A capital regional e a Vila do Papai Noel.' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: 'Um hotel spa em Ylläsjärvi, no lado das pistas do sul. A gôndola fica a 300 m.' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: 'Na vila de Äkäslompolo. Todos os quartos têm sauna própria, e o restaurante tem vista para os fjäll. As pistas ficam a 4,5 km.' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: 'Administrado pela mesma família desde 1945, na margem norte do lago Äkäslompolo, com vista para a vila e os fjäll.' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: 'Em Muonio, a 58 km de Äkäslompolo, pouco menos de uma hora de carro. Safáris de huskies e cabanas à beira do rio.' },
    { name: 'Todas as hospedagens de Ylläs', href: HOTEL_SEARCH_FOR('pt-BR').yllas, sid: 'destination_yllas_all_search', note: 'Veja todos os hotéis e cabanas de Ylläs no Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Do Aeroporto de Kittilä (KTT)', detail: 'O mesmo aeroporto de Levi. Äkäslompolo fica a 50 km, cerca de 50 minutos, e Ylläsjärvi, a 35 km, cerca de 35 minutos.' },
    { mode: 'bus', label: 'Ônibus do aeroporto KTT para Ylläs', detail: '€ 22–26 só ida, cerca de 50 minutos. No inverno o ônibus sai de acordo com os voos.' },
    { mode: 'train', label: 'Trem noturno para Kolari', detail: 'No trem noturno da VR você pode reservar uma cabine só sua, a partir de € 59. De Kolari são 40 km até Äkäslompolo, e dá para ir de ônibus ou táxi.' },
    { mode: 'car', label: 'Táxi a partir de KTT', detail: 'Cerca de € 100–120 até Ylläsjärvi e € 140–150 até Äkäslompolo. O preço é o mesmo de uma a quatro pessoas.' },
  ],
  carRental: {
    href: CARS_FOR('pt-BR').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: 'Retirada no Aeroporto de Kittilä (KTT)',
    blurb: '50 min até Äkäslompolo · 35 min até Ylläsjärvi',
  },
  dayPlan: [
    { day: '01', title: 'Chegada e sauna', body: 'Um traslado de Kittilä ou Kolari até Äkäslompolo ou Ylläsjärvi. Um jantar leve na cabana e sauna. Você não precisa de mais nenhum plano.' },
    { day: '02', title: 'Um dia nas trilhas de esqui ou nas pistas', body: 'São 330 km de pistas de cross-country. Siga a pista que contorna o fjäll Aakenustunturi ou suba o Yllästunturi de gôndola e desça esquiando. Leve uma garrafa térmica.' },
    { day: '03', title: 'Parque nacional e renas', body: 'Pela manhã, entre com raquetes de neve no Parque Nacional Pallas-Yllästunturi. À tarde, visite uma fazenda de renas. À noite, procure a aurora do lado norte da cabana.' },
    { day: '04', title: 'Manhã sem pressa e volta para casa', body: 'Uma última sauna, café da manhã e o traslado de volta. Na Páscoa vale a pena ficar um dia a mais para esquiar no sol da primavera.' },
  ],
  heroH1: 'Hospedagem em Ylläs',
  seoTitle: 'Hospedagem em Ylläs. Cabanas e chalés',
  seoDescription: 'Onde ficar em Ylläs. Cabanas de tronco, vilas à beira do lago e chalés ski-in em Äkäslompolo e Ylläsjärvi, junto ao Parque Nacional Pallas-Yllästunturi.',
}

const zhCN: DestinationBody = {
  tagline: '芬蘭最長的雪道、兩座小村莊，還有靜謐森林中的小屋。如果您來拉普蘭是為了尋求寧靜，於拉斯很適合您。',
  description: `於拉斯的垂直落差為464公尺，是芬蘭所有滑雪度假區中最大的，全國最長的下山雪道也在這裡。它位於科拉里境內，在北極圈以北約115公里，緊鄰帕拉斯-於拉斯通圖里國家公園。

於拉斯耶爾維在山的南側，阿卡斯隆波洛在北側。兩村之間沒有共同的中心，小屋散佈在森林裡和湖畔。因此於拉斯比萊維更安靜。`,
  facts: [
    { label: '最長雪道', value: '3公里' },
    { label: '越野雪道', value: '330公里' },
    { label: '最近機場', value: 'KTT 50分鐘' },
    { label: '落差', value: '464米' },
  ],
  highlights: [
    { title: '芬蘭最長的下山雪道', body: '這條3公里長的雪道從沒有樹木的山頂穿過森林，一路滑到山谷。萊維最長的雪道是2.5公里，魯卡是1.3公里。' },
    { title: '330公里越野滑雪道', body: '傳統式和自由式的越野雪道穿過國家公園，連接於拉斯耶爾維、阿卡斯隆波洛和帕拉斯。' },
    { title: '帕拉斯-於拉斯通圖里國家公園', body: '芬蘭第三大國家公園，有光禿的山峰和古老的森林。' },
    { title: '安靜森林裡的小屋', body: '這裡的小屋散佈在森林中。與鄰居的距離各有不同，請在小屋的地圖上確認。' },
    { title: '在阿卡斯隆波洛湖的冰面上看極光', body: '湖面朝北敞開，村莊燈光落在身後，在冰面上就能清楚看到極光。' },
    { title: '夏季山嶽健行', body: '於拉斯與帕拉斯之間的健行步道長約70公里，途中登上三座山頂，山與山之間則穿過廣闊的森林。7月整夜天色明亮，9月可以看到秋色和極光。' },
  ],
  whenToGo: `12月至3月是隆冬。積雪充足，晴朗的夜晚看得到極光。
4月初是「kevättalvi」（春冬）。白天長，雪地明亮，雪道狀況依然很好。
9月可以看到ruska秋色。從初夏到7月中旬太陽不落，整夜都能在山上健行。`,
  howToGet: `搭機前往基蒂萊（KTT）。從機場到於拉斯耶爾維約35分鐘，到阿卡斯隆波洛約50分鐘。\n羅瓦涅米機場（RVN）也可以考慮，開車約175公里，需要兩個半小時。\n科拉里火車站距離約半小時車程。從赫爾辛基出發的夜車也可以帶上自己的車。`,
  stayTypes: [
    '山腳下的原木小屋，可住4–8人。有柴燒桑拿和壁爐，常有熱水浴缸。',
    '阿卡斯隆波洛與Kesänkijärvi湖畔的別墅。有私人湖岸，冬天湖冰上鑿有水洞。',
    '緊鄰滑雪場、位於於拉斯耶爾維一側的小屋與公寓，人潮比萊維少。從兩座村莊到雪道都約4公里。',
    '國家公園邊緣由建築師設計的旅館。外面很安靜，室內設備一應俱全。',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: '更大的村莊，餐廳更多，開車50分鐘。' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '在更北邊，位於烏爾霍·凱科寧國家公園邊緣。' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '地區首府與聖誕老人村。' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: '於拉斯耶爾維的水療飯店，位於南側雪道這一邊。距纜車300公尺。' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: '位於阿卡斯隆波洛村。每間客房都有私人桑拿，從餐廳可眺望群山。距雪道4.5公里。' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: '自1945年起由家族經營，位於阿卡斯隆波洛湖北岸，可隔湖眺望村莊與群山。' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: '位於Muonio，距阿卡斯隆波洛58公里，開車不到一小時。有哈士奇探險，小屋就在河畔。' },
    { name: '於拉斯全部住宿', href: HOTEL_SEARCH_FOR('zh-CN').yllas, sid: 'destination_yllas_all_search', note: '在Trip.com瀏覽於拉斯的所有飯店與小屋。' },
  ],
  transport: [
    { mode: 'plane', label: '從基蒂萊機場(KTT)出發', detail: '與萊維共用同一座機場。到阿卡斯隆波洛50公里，約50分鐘。到於拉斯耶爾維35公里，約35分鐘。' },
    { mode: 'bus', label: '至於拉斯的KTT機場巴士', detail: '單程22–26歐元，約50分鐘。冬天巴士配合航班時間發車。' },
    { mode: 'train', label: '至科拉里的夜班列車', detail: '您可以在VR的夜車上預訂自己的包廂，59歐元起。從科拉里到阿卡斯隆波洛40公里，可搭巴士或計程車前往。' },
    { mode: 'car', label: 'KTT計程車', detail: '到於拉斯耶爾維約100–120歐元，到阿卡斯隆波洛約140–150歐元。一至四人價格相同。' },
  ],
  carRental: {
    href: CARS_FOR('zh-CN').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: '基蒂萊機場(KTT)取車',
    blurb: '到阿卡斯隆波洛50分鐘 · 到於拉斯耶爾維35分鐘',
  },
  dayPlan: [
    { day: '01', title: '抵達與桑拿', body: '從基蒂萊或科拉里接送至阿卡斯隆波洛或於拉斯耶爾維。在小屋簡單吃頓晚餐，再洗桑拿。不需要其他安排。' },
    { day: '02', title: '在越野雪道或滑雪道上度過一天', body: '這裡有330公里越野雪道。可以沿著環繞Aakenustunturi山的雪道滑行，或搭纜車登上於拉斯通圖里滑降。記得帶保溫瓶。' },
    { day: '03', title: '國家公園和馴鹿', body: '早上穿雪鞋走進帕拉斯-於拉斯通圖里國家公園，下午參觀馴鹿農場。晚上到小屋北側尋找極光。' },
    { day: '04', title: '悠閒的早晨，然後回家', body: '最後一次桑拿、早餐，然後接送返程。復活節期間值得多留一天，在春天的陽光下滑雪。' },
  ],
  heroH1: '於拉斯住宿',
  seoTitle: '於拉斯住宿，原木小屋與滑雪木屋',
  seoDescription: '芬蘭拉普蘭於拉斯住宿指南。阿卡斯隆波洛與於拉斯耶爾維的原木小屋、湖畔別墅與滑入式木屋，緊鄰帕拉斯-於拉斯通圖里國家公園。私人桑拿、面向極光的湖岸。',
}

const sv: DestinationBody = {
  tagline: 'Finlands längsta nedfarter, två små byar och stugor i en tyst skog. Ylläs passar dig som åker till Lappland för lugnet.',
  description: `Ylläs har den största fallhöjden av alla skidorter i Finland, 464 meter, och landets längsta nedfarter. Orten ligger i Kolari kommun, omkring 115 km norr om polcirkeln, i kanten av Pallas-Yllästunturi nationalpark.

På fjällets södra sida ligger Ylläsjärvi och på den norra Äkäslompolo. Något gemensamt centrum finns inte, utan stugorna ligger utspridda i skogen och längs sjöarna. Därför är Ylläs lugnare än Levi.`,
  facts: [
    { label: 'Längsta nedfarten', value: '3 km' },
    { label: 'Längdspår', value: '330 km' },
    { label: 'Närmaste flygplats', value: 'KTT 50 min' },
    { label: 'Fallhöjd', value: '464 m' },
  ],
  highlights: [
    { title: 'Finlands längsta nedfarter', body: 'Den 3 km långa nedfarten går från den trädlösa toppen genom skogen ner till dalen. Levis längsta backe är 2,5 km och Rukas 1,3 km.' },
    { title: '330 km längdspår', body: 'Spår för klassisk stil och skate går genom nationalparken och binder ihop Ylläsjärvi, Äkäslompolo och Pallas.' },
    { title: 'Pallas-Yllästunturi nationalpark', body: 'Finlands tredje största nationalpark, med kala fjäll och gammal skog.' },
    { title: 'Stugor i en tyst skog', body: 'Stugorna ligger utspridda i skogen. Hur långt det är till grannarna varierar, så kolla det på stugans karta.' },
    { title: 'Norrsken från isen på sjön Äkäslompolo', body: 'Sjön öppnar sig mot norr, och byns ljus har du bakom dig, så norrskenet syns bra från isen.' },
    { title: 'Fjällvandring på sommaren', body: 'Vandringsleden mellan Ylläs och Pallas är omkring 70 km lång. Den går upp på tre fjäll och genom vidsträckta skogar däremellan. I juli är det ljust hela natten, och i september ser du höstfärger och norrsken.' },
  ],
  whenToGo: `Från december till mars är det full vinter. Det finns gott om snö, och norrskenet syns under klara nätter.
I början av april är det vårvinter. Dagarna är långa, snön lyser vit och backarna är fortfarande i bra skick.
I september kommer höstfärgerna. Från försommaren till mitten av juli går solen inte ner, och du kan vandra på fjället hela natten.`,
  howToGet: `Flyg till Kittilä (KTT). Från flygplatsen är det ungefär 35 minuter till Ylläsjärvi och ungefär 50 minuter till Äkäslompolo.\nRovaniemi flygplats (RVN) fungerar också, därifrån är det omkring 175 km eller två och en halv timme med bil.\nKolari järnvägsstation ligger ungefär en halvtimme bort med bil. Du kan också ta med bilen på nattåget från Helsingfors.`,
  stayTypes: [
    'Timmerstugor vid fjällets fot för 4–8 gäster. Vedeldad bastu, öppen spis och ofta badtunna.',
    'Villor vid sjöarna Äkäslompolo och Kesänkijärvi. Egen strand och en isvak på vintern.',
    'Stugor och lägenheter intill skidanläggningen på Ylläsjärvi-sidan, med mindre folk än i Levi. Från båda byarna är det ungefär 4 km till backarna.',
    'Arkitektritade vildmarkshotell i utkanten av nationalparken. Ute är det tyst, och inne finns alla bekvämligheter.',
  ],
  siblings: [
    { name: 'Levi', href: '/destinations/levi', blurb: 'En större by med fler restauranger, 50 minuter bort med bil.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Längre norrut, i utkanten av Urho Kekkonens nationalpark.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Regionens huvudstad och Jultomtens by.' },
  ],
  anchorProperties: [
    { name: 'Lapland Hotels Saaga', propertyQuery: 'Lapland Hotels Saaga', sid: 'destination_yllas_saaga', note: 'Ett spahotell i Ylläsjärvi, på samma sida som de södra backarna. Till gondolen är det 300 m.' },
    { name: 'Lapland Hotels Ylläskaltio', propertyQuery: 'Lapland Hotels Ylläskaltio', sid: 'destination_yllas_yllaskaltio', note: 'I byn Äkäslompolo. Alla rum har egen bastu, och från restaurangen ser du ut över fjällen. Till backarna är det 4,5 km.' },
    { name: 'Hotel Ylläshumina', propertyQuery: 'Hotel Ylläshumina', sid: 'destination_yllas_yllashumina', note: 'Familjedrivet sedan 1945 vid Äkäslompolosjöns norra strand, med utsikt över sjön mot byn och fjällen.' },
    { name: 'Harriniva (Muonio)', propertyQuery: 'Harriniva', sid: 'destination_yllas_harriniva', note: 'I Muonio, 58 km eller knappt en timme med bil från Äkäslompolo. Hundspannssafarier och stugor vid älven.' },
    { name: 'Alla boenden i Ylläs', href: HOTEL_SEARCH_FOR('sv').yllas, sid: 'destination_yllas_all_search', note: 'Se alla hotell och stugor i Ylläs på Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Från Kittilä flygplats (KTT)', detail: 'Samma flygplats som för Levi. Till Äkäslompolo är det 50 km, ungefär 50 minuter, och till Ylläsjärvi 35 km, ungefär 35 minuter.' },
    { mode: 'bus', label: 'Flygbussen från KTT till Ylläs', detail: '22–26 € enkel resa, ungefär 50 minuter. På vintern går bussen i anslutning till flygen.' },
    { mode: 'train', label: 'Nattåg till Kolari', detail: 'På VR:s nattåg kan du boka en egen kupé, från 59 €. Från Kolari är det 40 km till Äkäslompolo, och du kommer dit med buss eller taxi.' },
    { mode: 'car', label: 'Taxi från KTT', detail: 'Cirka 100–120 € till Ylläsjärvi och 140–150 € till Äkäslompolo. Priset är detsamma för en till fyra personer.' },
  ],
  carRental: {
    href: CARS_FOR('sv').fromKittila,
    sid: 'destination_yllas_cars_ktt',
    airport: 'Upphämtning på Kittilä flygplats (KTT)',
    blurb: '50 min till Äkäslompolo · 35 min till Ylläsjärvi',
  },
  dayPlan: [
    { day: '01', title: 'Ankomst och bastu', body: 'Transfer från Kittilä eller Kolari till Äkäslompolo eller Ylläsjärvi. En lätt middag i stugan och bastu. Mer än så behöver du inte planera.' },
    { day: '02', title: 'En dag i spåret eller backen', body: 'Det finns 330 km längdspår. Åk spåret runt fjället Aakenustunturi eller ta gondolen upp på Yllästunturi för utförsåkning. Ta med en termos.' },
    { day: '03', title: 'Nationalpark och renar', body: 'På förmiddagen går du på snöskor in i Pallas-Yllästunturi nationalpark, och på eftermiddagen besöker du en rengård. På kvällen spanar du efter norrsken från stugans norrsida.' },
    { day: '04', title: 'En lugn morgon och hemresa', body: 'En sista bastu, frukost och transfer tillbaka. Under påsken är det värt att stanna en dag till och åka skidor i vårsolen.' },
  ],
  heroH1: 'Boende i Ylläs',
  seoTitle: 'Boende i Ylläs. Timmerstugor och chalets',
  seoDescription: 'Var du ska bo i Ylläs, Lappland. Timmerstugor, sjövillor och ski-in-stugor i Äkäslompolo och Ylläsjärvi, i kanten av Pallas-Yllästunturi nationalpark.',
}

export default function Yllas() {
  return (
    <DestinationPage
      slug="yllas"
      name="Ylläs"
      hero="yllas"
      seoKeywords={['yllas accommodation', 'ylläs cabin', 'ylläs log cabin', 'ylläs hotel', 'äkäslompolo villa', 'pallas-yllästunturi accommodation', 'ylläs chalet', 'where to stay in ylläs']}
      body={{ en, fi, de, ja, es, 'pt-BR': ptBR, 'zh-CN': zhCN, ko, fr, it, nl, sv }}
      highlightLinks={{
        0: { base: 'https://laplandskiresorts.com', path: '/resort/yllas/' },
        4: { base: 'https://laplandvibes.com', path: '/northern-lights/' },
      }}
    />
  )
}
