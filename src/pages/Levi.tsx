import DestinationPage, { type DestinationBody } from '../components/DestinationPage'
import { HOTEL_SEARCH_FOR, CARS_FOR } from '../lib/affiliate'
import { isSummerSeason } from '../lib/seasonal'

const en: DestinationBody = {
  tagline: 'One of the biggest ski resorts in Finland. Restaurants and safaris are in the village, and the aurora cabins are a short drive from the slopes.',
  description: `Levi is in the municipality of Kittilä, about 140 km north of the Arctic Circle. A single lift in the 1960s grew into one of the biggest ski resorts in Finland. There are 44 slopes, and at the foot of them is a compact village where everything is within walking distance.\n\nLevi is an easy place to start a Lapland holiday. Kittilä airport is 15 minutes away, the World Cup slalom season starts on Levi Black every November, and there are cabins both at the edge of the village and behind the fell. You can walk to dinner, and a short drive takes you into the dark for the northern lights.`,
  facts: [
    { label: 'North of the Arctic Circle', value: '~140 km' },
    { label: 'Nearest airport', value: 'KTT 15 min' },
    { label: 'Slopes', value: '44' },
    { label: 'World Cup slalom', value: 'Every November' },
  ],
  highlights: [
    { title: 'Ski-in cabins on Levitunturi', body: 'You step from the apartment straight to the gondola and the long blue and red slopes that run round the fell.' },
    { title: 'A village where you do not need a car', body: 'Restaurants, cafés and shops are within walking distance of each other in the centre. Levi has more than 60 restaurants.' },
    { title: 'Safaris leave from the village', body: 'Husky rides, snowmobiles, reindeer, northern lights trips and ice swimming all leave from pickup points inside the village.' },
    { title: 'Dark skies 15 minutes away', body: 'Drive 15 minutes out of the village and the lights stay behind you. Levin Iglut, for example, sits on a fellside about 10 km from the lights of the centre.' },
    { title: 'Summer biking in the midnight sun', body: 'From late May to mid-July the sun does not set. The gondola runs, and there are trails for downhill and cross-country mountain biking.' },
    { title: 'World Cup slalom every November', body: 'The slalom season of the FIS Alpine Ski World Cup starts on Levi Black. Rooms are in demand during race week, so book early.' },
  ],
  whenToGo: `December to March is peak season, with dark nights for the northern lights. Slopes open from October on stored snow, and husky safaris start once there is enough natural snow.
From late August to October you see the autumn colours and the first northern lights, without the crowds.
From late May to mid-July the sun does not set, and a cabin holiday feels completely different.`,
  howToGet: `Fly into Kittilä (KTT). There are flights from Helsinki all year, and in winter also direct from London, Paris, Amsterdam, Frankfurt and Zurich.
Levi village is 15 km from the airport. You get there by bus, taxi or rental car.
You can also take the night train from Helsinki to Kolari, about an hour from Levi.`,
  stayTypes: [
    'Glass-roofed igloos and villas where you see the northern lights from bed. Usually for 2–4 guests.',
    'Slope-side apartments on the fell for 6–10 guests. A private sauna, often an outdoor hot tub, and a drying room for your gear.',
    'Lakeside cabins on Immeljärvi. A quiet forest setting a few minutes by car from the village.',
    'Apartments in the village centre. You can walk to restaurants, so they suit a first visit well.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: "A quieter neighbour with Finland’s longest ski runs." },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'On the edge of Urho Kekkonen National Park.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'A big lake, Sámi culture and a dark sky.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Glass igloos on the fell. For Christmas and New Year many guests book months, sometimes a year, ahead.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'On the slope of Levi fell. The gondola stops at the door, and you can start skiing from the yard.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Hotel rooms and apartments of different sizes, each with its own sauna. The slopes are about 500 m away.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Design villas in Taalovaara. The concierge is on call round the clock, and you can book a chef for your villa.' },
    { name: 'All Levi accommodation', href: HOTEL_SEARCH_FOR('en').levi, sid: 'destination_levi_all_search', note: 'Compare Levi hotels and chalets on Sembo or Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'From Kittilä Airport (KTT)', detail: 'Flights from Helsinki all year, in winter also direct from London, Paris, Amsterdam, Frankfurt and Zurich. Levi village is 15 km away, about 15 minutes.' },
    { mode: 'bus', label: 'KTT airport bus', detail: '€13 one way, about 25 minutes. The bus runs to match the flights. Between 22:00 and 08:00 it runs only if you have ordered it in advance.' },
    { mode: 'car', label: 'Taxi or pre-booked transfer', detail: 'About €55–90 to the village, depending on the company. Ask your accommodation whether a transfer is included.' },
    { mode: 'train', label: 'Overnight train to Kolari', detail: 'You can book your own cabin on VR\'s night train, from €59. From Kolari it is about an hour to Levi.' },
  ],
  carRental: {
    href: CARS_FOR('en').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Pickup at Kittilä Airport (KTT)',
    blurb: '15 min to Levi village · winter tyres included',
  },
  dayPlan: [
    { day: '01', title: 'Arrival and a first run', body: 'Your flight lands at Kittilä in the afternoon, and the bus takes you to the village. Rent your gear at Zero Point and ski one easy slope before the evening.' },
    { day: '02', title: 'A ski day and an evening sauna', body: 'The lifts open at 09:30. Lunch at Tuikku on top of Levi, down by 15:00 and the sauna at the cabin. Set a northern lights alert before you go to bed.' },
    { day: '03', title: 'Husky safari and dinner in the village', body: 'Start with a husky safari, booked well in advance. Spend the afternoon in the village and have reindeer for dinner at Restaurant Ämmilä. On a clear night, watch for the northern lights from the top of Levi.' },
    { day: '04', title: 'Last night in a glass igloo', body: 'Drive 15 minutes to Utsuvaara and spend the last night in a glass igloo. Sauna and rest during the day, then an early flight home the next morning.' },
  ],
  heroH1: 'Levi Accommodation',
  seoTitle: 'Levi Accommodation. Hotels, Cabins & Igloos',
  seoDescription: 'Where to stay in Levi, Lapland. Levin Iglut glass igloos on the fell, Lapland Hotels in the village and ski-in chalets. 15 min from Kittilä airport.',
}

const fi: DestinationBody = {
  tagline: 'Yksi Suomen suurimmista hiihtokeskuksista. Ravintolat ja safarit ovat kylässä ja revontulimökit lyhyen ajomatkan päässä rinteistä.',
  description: `Levi sijaitsee Kittilän kunnassa, noin 140 km napapiirin pohjoispuolella. Yhdestä 1960-luvun hissistä kasvoi yksi Suomen suurimmista hiihtokeskuksista. Rinteitä on 44, ja niiden juurella on tiivis kylä, jossa kaikki on kävelymatkan päässä.\n\nLevillä on helppo aloittaa Lapin-loma. Kittilän lentokentälle on 15 minuuttia, alppihiihdon maailmancupin pujottelukausi alkaa Levi Blackissa joka marraskuu, ja mökkejä on sekä kylän laidalla että tunturin takana. Illalliselle pääsee kävellen, ja revontulia varten riittää lyhyt ajomatka pimeään.`,
  facts: [
    { label: 'Napa\u00ADpiiriltä', value: '~140 km' },
    { label: 'Lähin lentoasema', value: 'KTT 15 min' },
    { label: 'Rinteitä', value: '44' },
    { label: 'Pujottelun maailmancup', value: 'Joka marraskuu' },
  ],
  highlights: [
    { title: 'Rinneasunnot Levitunturilla', body: 'Asunnosta pääsee suoraan gondoliin ja pitkille sinisille ja punaisille rinteille, jotka kiertävät tunturia.' },
    { title: 'Kylä, jossa pärjää ilman autoa', body: 'Ravintolat, kahvilat ja kaupat ovat keskustassa kävelymatkan päässä toisistaan. Levillä on yli 60 ravintolaa.' },
    { title: 'Safarit lähtevät kylästä', body: 'Huskyt, moottorikelkat, porot, revontuliretket ja avantouinti lähtevät noutopisteistä kylän sisältä.' },
    { title: 'Pimeää taivasta vartin päässä', body: 'Aja 15 minuuttia pois kylästä, niin valot jäävät taakse. Esimerkiksi Levin Iglut on tunturin rinteessä noin 10 kilometrin päässä keskustan valoista.' },
    { title: 'Kesällä pyöräillään yöttömässä yössä', body: 'Toukokuun lopusta heinäkuun puoliväliin aurinko ei laske. Gondoli kulkee, ja alamäki- ja maastopyöräreitit ovat auki.' },
    { title: 'Maailmancup joka marraskuu', body: 'Alppihiihdon maailmancupin pujottelukausi alkaa Levi Black -rinteessä. Kisaviikolla majoituksella on kysyntää, joten varaa ajoissa.' },
  ],
  whenToGo: `Joulukuusta maaliskuuhun on huippukausi, ja yöllä on tarpeeksi pimeää revontulille. Rinteitä avataan lokakuusta alkaen säilölumella, ja huskysafarit alkavat, kun luonnonlunta on tarpeeksi.
Elokuun lopusta lokakuuhun näet ruskan ja syksyn ensimmäiset revontulet ilman ruuhkaa.
Toukokuun lopusta heinäkuun puoliväliin aurinko ei laske, ja mökkiloma on ihan toisenlainen.`,
  howToGet: `Lennä Kittilään (KTT). Helsingistä lennetään ympäri vuoden, talvella suoraan myös Lontoosta, Pariisista, Amsterdamista, Frankfurtista ja Zürichistä.
Kentältä Levin kylään on 15 km, ja perille pääsee bussilla, taksilla tai vuokra-autolla.
Helsingistä voi tulla myös yöjunalla Kolariin, josta on tunnin matka Leville.`,
  stayTypes: [
    'Lasikattoiset iglut ja villat, joissa näet revontulet sängystä. Yleensä 2–4 hengelle.',
    'Rinneasunnot tunturilla 6–10 hengelle. Oma sauna, usein ulkopalju ja kuivaushuone varusteille.',
    'Rantamökit Immeljärvellä. Rauhallinen metsän reuna muutaman minuutin ajomatkan päässä kylästä.',
    'Huoneistot kylän keskustassa. Ravintoloihin kävellään, joten ne sopivat hyvin ensikertalaisille.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Rauhallisempi naapuri, jossa on Suomen pisimmät rinteet.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Urho Kekkosen kansallispuiston reunalla.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Iso järvi, saamelaiskulttuuri ja pimeä taivas.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Lasi-iglut tunturilla. Jouluksi ja uudeksivuodeksi moni varaa kuukausia, joskus vuotta etukäteen.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'Levitunturin rinteessä. Gondoli pysähtyy ovelle, ja hiihtämään pääsee pihasta.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Hotellihuoneita ja erikokoisia huoneistoja, joissa jokaisessa on oma sauna. Rinteille on noin 500 m.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Designhuviloita Taalovaarassa. Concierge palvelee ympäri vuorokauden, ja kokin voi tilata huvilalle.' },
    { name: 'Kaikki Levin majoitukset', href: HOTEL_SEARCH_FOR('fi').levi, sid: 'destination_levi_all_search', note: 'Vertaa kaikkia Levin hotelleja ja mökkejä Sembossa.' },
  ],
  transport: [
    { mode: 'plane', label: 'Kittilän lentokentältä (KTT)', detail: 'Helsingistä lennetään ympäri vuoden, talvella suoraan myös Lontoosta, Pariisista, Amsterdamista, Frankfurtista ja Zürichistä. Kentältä Levin kylään on 15 km eli noin 15 minuuttia.' },
    { mode: 'bus', label: 'Lentokenttäbussi Kittilästä', detail: '13 € suuntaansa, noin 25 minuuttia. Bussi kulkee lentojen mukaan. Kello 22–08 se ajetaan vain, jos olet tilannut sen etukäteen.' },
    { mode: 'car', label: 'Taksi tai esivarattu kuljetus', detail: 'Noin 55–90 € kylälle yhtiöstä riippuen. Kysy majoituksestasi, kuuluuko kuljetus hintaan.' },
    { mode: 'train', label: 'Yöjuna Kolariin', detail: 'VR:n yöjunasta voi varata oman hytin, ja se maksaa alkaen 59 €. Kolarista on noin tunnin matka Leville.' },
  ],
  carRental: {
    href: CARS_FOR('fi').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Nouto Kittilän lentokentältä (KTT)',
    blurb: '15 min Levin kylään · talvirenkaat valmiina',
  },
  dayPlan: [
    { day: '01', title: 'Saapuminen ja ensimmäinen lasku', body: 'Lento laskeutuu Kittilään iltapäivällä, ja kylään pääsee bussilla. Vuokraa varusteet Zero Pointista ja laske yksi helppo rinne ennen iltaa.' },
    { day: '02', title: 'Laskettelupäivä ja iltasauna', body: 'Hissit aukeavat klo 9.30. Lounas Tuikussa Levin huipulla, alas klo 15 ja sauna mökillä. Laita revontulihälytys päälle ennen nukkumaanmenoa.' },
    { day: '03', title: 'Huskysafari ja illallinen kylässä', body: 'Aamulla huskysafari, joka kannattaa varata hyvissä ajoin. Iltapäivä kylällä ja illalliseksi poroa Ravintola Ämmilässä. Selkeänä iltana revontulia voi katsella Levin huipulta.' },
    { day: '04', title: 'Viimeinen yö lasi-iglussa', body: 'Aja vartti Utsuvaaraan ja vietä viimeinen yö lasi-iglussa. Päivällä saunaa ja lepoa, seuraavana aamuna aikaisella lennolla kotiin.' },
  ],
  heroH1: 'Levin majoitus',
  seoTitle: 'Levin majoitus. Hotellit, mökit ja iglut',
  seoDescription: 'Missä yöpyä Levillä. Levin Iglutin lasi-iglut tunturilla, Lapland Hotels -hotellit kylässä ja rinneasunnot. 15 min Kittilän lentokentältä.',
}

const de: DestinationBody = {
  tagline: 'Eines der größten Skigebiete Finnlands. Restaurants und Safaris sind im Dorf, und die Polarlicht-Hütten liegen eine kurze Fahrt von den Pisten entfernt.',
  description: `Levi liegt in der Gemeinde Kittilä, rund 140 km nördlich des Polarkreises. Aus einem einzigen Lift in den 1960er-Jahren ist eines der größten Skigebiete Finnlands geworden. Es gibt 44 Pisten, und an ihrem Fuß liegt ein kompaktes Dorf, in dem alles zu Fuß erreichbar ist.\n\nIn Levi fällt der Einstieg in einen Lappland-Urlaub leicht. Der Flughafen Kittilä ist 15 Minuten entfernt, die Slalomsaison des Weltcups beginnt jeden November auf der Levi Black, und Hütten gibt es sowohl am Dorfrand als auch hinter dem Fjäll. Zum Abendessen gehen Sie zu Fuß, und für die Polarlichter genügt eine kurze Fahrt ins Dunkle.`,
  facts: [
    { label: 'Nördlich des Polar\u00ADkreises', value: '~140 km' },
    { label: 'Nächster Flughafen', value: 'KTT 15 min' },
    { label: 'Pisten', value: '44' },
    { label: 'Weltcup-Slalom', value: 'Jeden November' },
  ],
  highlights: [
    { title: 'Ski-in-Chalets am Levitunturi', body: 'Vom Apartment kommen Sie direkt zur Gondelbahn und zu den langen blauen und roten Pisten, die rund um das Fjäll führen.' },
    { title: 'Ein Dorf, in dem Sie kein Auto brauchen', body: 'Restaurants, Cafés und Geschäfte liegen im Zentrum nah beieinander und sind zu Fuß erreichbar. Levi hat mehr als 60 Restaurants.' },
    { title: 'Safaris starten im Dorf', body: 'Touren mit Huskys, Schneemobilen und Rentieren, Polarlichttouren und Eisbaden starten alle an Treffpunkten im Dorf.' },
    { title: 'Dunkler Himmel, 15 Minuten entfernt', body: 'Fahren Sie 15 Minuten aus dem Dorf hinaus, dann haben Sie die Lichter hinter sich. Levin Iglut zum Beispiel liegt an einem Fjällhang, etwa 10 km von den Lichtern des Zentrums entfernt.' },
    { title: 'Radfahren unter der Mitternachtssonne', body: 'Von Ende Mai bis Mitte Juli geht die Sonne nicht unter. Die Gondelbahn fährt, und es gibt Strecken für Downhill und Cross-Country mit dem Mountainbike.' },
    { title: 'Weltcup-Slalom jeden November', body: 'Die Slalomsaison des alpinen FIS-Weltcups beginnt auf der Piste Levi Black. In der Rennwoche sind Zimmer gefragt, buchen Sie also früh.' },
  ],
  whenToGo: `Hauptsaison ist von Dezember bis März, dann sind die Nächte dunkel genug für Polarlichter. Ab Oktober öffnen erste Pisten auf eingelagertem Schnee, und Husky-Safaris beginnen, sobald genug Naturschnee liegt.
Von Ende August bis Oktober sehen Sie die Herbstfarben und die ersten Polarlichter, und das ohne Gedränge.
Zwischen Ende Mai und Mitte Juli geht die Sonne nicht unter, und ein Hüttenurlaub fühlt sich ganz anders an.`,
  howToGet: `Fliegen Sie nach Kittilä (KTT). Ab Helsinki gibt es ganzjährig Flüge, im Winter auch Direktflüge aus London, Paris, Amsterdam, Frankfurt und Zürich.
Das Dorf Levi liegt 15 km vom Flughafen entfernt. Sie erreichen es mit Bus, Taxi oder Mietwagen.
Sie können auch den Nachtzug von Helsinki nach Kolari nehmen. Von dort ist es etwa eine Stunde bis Levi.`,
  stayTypes: [
    'Iglus und Villen mit Glasdach, in denen Sie die Polarlichter vom Bett aus sehen. Meist für 2–4 Gäste.',
    'Apartments an der Piste auf dem Fjäll für 6–10 Gäste. Eigene Sauna, oft ein Hot Tub im Freien und ein Trockenraum für die Ausrüstung.',
    'Hütten am See Immeljärvi. Ruhig am Waldrand, wenige Autominuten vom Dorf.',
    'Apartments im Dorfzentrum. Zu den Restaurants gehen Sie zu Fuß, deshalb eignen sie sich gut für den ersten Besuch.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Der ruhigere Nachbar mit den längsten Skipisten Finnlands.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Am Rand des Urho-Kekkonen-Nationalparks.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Ein großer See, Sámi-Kultur und ein dunkler Himmel.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Glasiglus auf dem Fjäll. Für Weihnachten und Neujahr buchen viele Gäste Monate, manchmal ein Jahr im Voraus.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'Am Hang des Levi-Fjälls. Die Gondelbahn hält vor der Tür, und Sie können direkt vom Hof aus auf Skiern losfahren.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Hotelzimmer und Apartments in verschiedenen Größen, alle mit eigener Sauna. Die Pisten sind etwa 500 m entfernt.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Designvillen in Taalovaara. Der Concierge ist rund um die Uhr erreichbar, und Sie können einen Koch für Ihre Villa buchen.' },
    { name: 'Alle Levi-Unterkünfte', href: HOTEL_SEARCH_FOR('de').levi, sid: 'destination_levi_all_search', note: 'Vergleichen Sie Levi-Hotels und Chalets bei Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ab Flughafen Kittilä (KTT)', detail: 'Flüge ab Helsinki das ganze Jahr, im Winter auch direkt aus London, Paris, Amsterdam, Frankfurt und Zürich. Bis ins Dorf Levi sind es 15 km, etwa 15 Minuten.' },
    { mode: 'bus', label: 'KTT-Flughafenbus', detail: '13 € für die einfache Fahrt, etwa 25 Minuten. Der Bus fährt passend zu den Flügen. Zwischen 22 und 8 Uhr fährt er nur, wenn Sie ihn vorher bestellt haben.' },
    { mode: 'car', label: 'Taxi oder vorgebuchter Transfer', detail: 'Etwa 55–90 € bis ins Dorf, je nach Anbieter. Fragen Sie in Ihrer Unterkunft nach, ob ein Transfer inbegriffen ist.' },
    { mode: 'train', label: 'Nachtzug nach Kolari', detail: 'Im Nachtzug der VR können Sie ein eigenes Abteil buchen, ab 59 €. Von Kolari ist es etwa eine Stunde bis Levi.' },
  ],
  carRental: {
    href: CARS_FOR('de').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Abholung am Flughafen Kittilä (KTT)',
    blurb: '15 min bis ins Dorf Levi · Winterreifen inklusive',
  },
  dayPlan: [
    { day: '01', title: 'Ankunft und erste Abfahrt', body: 'Ihr Flug landet am Nachmittag in Kittilä, und der Bus bringt Sie ins Dorf. Leihen Sie die Ausrüstung bei Zero Point und fahren Sie vor dem Abend noch eine leichte Piste.' },
    { day: '02', title: 'Skitag und Sauna am Abend', body: 'Die Lifte öffnen um 09:30 Uhr. Mittagessen im Tuikku auf dem Gipfel von Levi, bis 15:00 Uhr wieder unten, danach Sauna in der Hütte. Schalten Sie vor dem Schlafengehen einen Polarlicht-Alarm ein.' },
    { day: '03', title: 'Husky-Safari und Abendessen im Dorf', body: 'Morgens eine Husky-Safari, die Sie rechtzeitig buchen sollten. Der Nachmittag gehört dem Dorf, zum Abendessen gibt es Rentier im Restaurant Ämmilä. In einer klaren Nacht halten Sie auf dem Gipfel von Levi nach Polarlichtern Ausschau.' },
    { day: '04', title: 'Letzte Nacht im Glasiglu', body: 'Fahren Sie 15 Minuten nach Utsuvaara und verbringen Sie die letzte Nacht in einem Glasiglu. Tagsüber Sauna und Ausruhen, am nächsten Morgen geht es mit einem frühen Flug nach Hause.' },
  ],
  heroH1: 'Levi-Unterkünfte',
  seoTitle: 'Levi-Unterkünfte. Hotels, Hütten & Iglus',
  seoDescription: 'Wo Sie in Levi übernachten. Glasiglus von Levin Iglut am Fjäll, Lapland Hotels im Ortskern und Pisten-Chalets. 15 min vom Flughafen Kittilä.',
}

const ko: DestinationBody = {
  tagline: '핀란드에서 손꼽히는 스키 리조트입니다. 레스토랑과 사파리는 마을에 있고, 오로라 캐빈은 슬로프에서 차로 금방입니다.',
  description: `레비는 키틸래에 있으며 북극권 경계선에서 약 140km 북쪽입니다. 1960년대에 리프트 하나로 시작해 핀란드에서 손꼽히는 스키 리조트가 되었습니다. 슬로프는 44개이고, 그 아래에 어디든 걸어서 갈 수 있는 아담한 마을이 있습니다.\n\n레비는 라플란드 여행을 시작하기에 무난한 곳입니다. 키틸래 공항까지 15분이고, 월드컵 슬랄롬 시즌이 매년 11월 Levi Black에서 시작됩니다. 캐빈은 마을 가장자리에도, 산 뒤쪽에도 있습니다. 저녁은 걸어가서 먹을 수 있고, 차로 조금만 가면 오로라를 볼 수 있는 어두운 곳이 나옵니다.`,
  facts: [
    { label: '북극권 북쪽', value: '약 140km' },
    { label: '가장 가까운 공항', value: 'KTT 15분' },
    { label: '슬로프', value: '44개' },
    { label: '월드컵 슬랄롬', value: '매년 11월' },
  ],
  highlights: [
    { title: 'Levitunturi 스키 인 캐빈', body: '아파트에서 나서면 바로 곤돌라와 산을 빙 도는 긴 초급과 중급 코스로 이어집니다.' },
    { title: '차가 필요 없는 마을', body: '중심부에는 레스토랑과 카페, 상점이 서로 걸어서 갈 수 있는 거리에 모여 있습니다. 레비에는 레스토랑이 60곳 넘게 있습니다.' },
    { title: '사파리는 마을에서 출발', body: '허스키 썰매, 스노모빌, 순록, 오로라 투어, 얼음물 수영이 모두 마을 안 픽업 장소에서 출발합니다.' },
    { title: '15분 거리의 어두운 밤하늘', body: '마을에서 차로 15분만 나가면 불빛을 벗어납니다. 예를 들어 Levin Iglut은 중심부 불빛에서 약 10km 떨어진 산비탈에 있습니다.' },
    { title: '백야 아래에서 즐기는 여름 자전거', body: '5월 말부터 7월 중순까지는 해가 지지 않습니다. 곤돌라가 운행하고, 다운힐과 크로스컨트리 산악자전거 코스가 있습니다.' },
    { title: '매년 11월 월드컵 슬랄롬', body: 'FIS 알파인 스키 월드컵의 슬랄롬 시즌이 Levi Black 슬로프에서 시작됩니다. 대회 주간에는 객실 수요가 많으니 일찍 예약하세요.' },
  ],
  whenToGo: `성수기는 12월부터 3월까지로, 오로라를 보기 좋은 어두운 밤이 이어집니다. 슬로프는 저장해 둔 눈으로 10월부터 열리고, 허스키 사파리는 자연설이 충분히 쌓이면 시작됩니다.
8월 말부터 10월까지는 인파 없이 단풍과 첫 오로라를 볼 수 있습니다.
해가 지지 않는 5월 말부터 7월 중순까지는 캐빈 휴가의 느낌이 전혀 다릅니다.`,
  howToGet: `키틸래(KTT)로 가는 항공편을 이용하세요. 헬싱키에서는 연중 운항하고, 겨울에는 런던, 파리, 암스테르담, 프랑크푸르트, 취리히에서도 직항편이 있습니다.
레비 마을은 공항에서 15km 거리이며, 버스나 택시, 렌터카로 갈 수 있습니다.
헬싱키에서 콜라리(Kolari)까지 야간열차를 타는 방법도 있습니다. 콜라리에서 레비까지는 약 1시간입니다.`,
  stayTypes: [
    '침대에서 오로라가 보이는 유리 지붕 이글루와 빌라. 보통 2–4인용입니다.',
    '산 위 슬로프 옆의 6–10인용 아파트. 전용 사우나와 장비 건조실이 있고, 야외 핫텁이 있는 곳도 많습니다.',
    'Immeljärvi 호숫가의 캐빈. 조용한 숲속이며 마을에서 차로 몇 분 거리입니다.',
    '마을 중심가의 아파트. 레스토랑까지 걸어갈 수 있어 처음 오는 분에게 잘 맞습니다.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: '핀란드에서 가장 긴 슬로프가 있는, 더 조용한 이웃 지역.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '우르호 케코넨 국립공원 가장자리.' },
    { name: 'Inari', href: '/destinations/inari', blurb: '큰 호수, 사미 문화, 어두운 하늘.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: '산자락의 글래스 이글루. 크리스마스와 새해 숙박은 몇 달 전, 때로는 1년 전에 예약하는 손님이 많습니다.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: '레비산 비탈에 있습니다. 곤돌라가 문 앞에 서고, 마당에서 바로 스키를 탈 수 있습니다.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: '호텔 객실과 여러 크기의 아파트가 있으며, 모두 전용 사우나가 있습니다. 슬로프까지는 약 500m입니다.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: '탈로바라의 디자인 빌라입니다. 컨시어지가 24시간 응대하고, 빌라로 요리사를 부를 수 있습니다.' },
    { name: '레비 전체 숙소', href: HOTEL_SEARCH_FOR('ko').levi, sid: 'destination_levi_all_search', note: 'Trip.com에서 레비의 모든 호텔과 샬레를 한 번에 비교하세요.' },
  ],
  transport: [
    { mode: 'plane', label: '키틸래 공항(KTT)에서', detail: '헬싱키 노선은 연중 운항하고, 겨울에는 런던, 파리, 암스테르담, 프랑크푸르트, 취리히에서도 직항편이 있습니다. 레비 마을까지는 15km로 약 15분 걸립니다.' },
    { mode: 'bus', label: 'KTT 공항버스', detail: '편도 13€, 약 25분 걸립니다. 버스는 항공편 시간에 맞춰 운행합니다. 22시부터 다음 날 8시까지는 미리 예약한 경우에만 운행합니다.' },
    { mode: 'car', label: '택시 또는 사전 예약 트랜스퍼', detail: '마을까지 업체에 따라 약 55–90€입니다. 숙소 요금에 트랜스퍼가 포함되는지 문의하세요.' },
    { mode: 'train', label: '콜라리행 야간열차', detail: 'VR 야간열차에서 개인 객실을 예약할 수 있으며, 요금은 59€부터입니다. 콜라리에서 레비까지는 약 1시간 걸립니다.' },
  ],
  carRental: {
    href: CARS_FOR('ko').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: '키틸래 공항(KTT)에서 차량 수령',
    blurb: '레비 마을까지 15분 · 겨울용 타이어 포함',
  },
  dayPlan: [
    { day: '01', title: '도착과 첫 활강', body: '오후에 비행기가 키틸래에 내리면 버스를 타고 마을로 갑니다. Zero Point에서 장비를 빌려 저녁이 되기 전에 쉬운 코스를 한 번 타세요.' },
    { day: '02', title: '스키 타는 하루와 저녁 사우나', body: '리프트는 오전 9시 30분에 운행을 시작합니다. 레비 정상의 Tuikku에서 점심을 먹고, 오후 3시까지 내려와 캐빈에서 사우나를 즐기세요. 잠자리에 들기 전에 오로라 알림을 켜 두세요.' },
    { day: '03', title: '허스키 사파리와 마을에서의 저녁 식사', body: '오전에는 허스키 사파리를 합니다. 여유 있게 미리 예약해 두세요. 오후는 마을에서 보내고, 저녁에는 레스토랑 Ämmilä에서 순록 요리를 맛봅니다. 맑은 밤이면 레비 정상에서 오로라를 기다려 보세요.' },
    { day: '04', title: '글래스 이글루에서 보내는 마지막 밤', body: '차로 15분 거리의 Utsuvaara로 이동해 마지막 밤을 글래스 이글루에서 보냅니다. 낮에는 사우나를 하며 쉬고, 다음 날 아침 이른 항공편으로 돌아갑니다.' },
  ],
  heroH1: '레비 숙박',
  seoTitle: '레비 숙박 | 호텔, 캐빈, 이글루',
  seoDescription: '레비에서 어디에 묵을까. 산자락의 Levin Iglut 글래스 이글루, 마을 안의 Lapland Hotels, 슬로프 옆 스키 인 샬레. 키틸래 공항에서 15분.',
}

const fr: DestinationBody = {
  tagline: "L'une des plus grandes stations de ski de Finlande. Les restaurants et les safaris sont au village, et les chalets pour voir les aurores boréales sont à un court trajet en voiture des pistes.",
  description: `Levi se situe dans la commune de Kittilä, à environ 140 km au nord du cercle polaire arctique. Partie d'une seule remontée dans les années 1960, elle est devenue l'une des plus grandes stations de ski de Finlande. Elle compte 44 pistes, et à leur pied se trouve un village compact où tout se fait à pied.\n\nLevi est un endroit facile pour commencer des vacances en Laponie. L'aéroport de Kittilä est à 15 minutes, la saison de slalom de la Coupe du monde commence sur Levi Black chaque novembre, et il y a des chalets en bordure du village comme derrière le fjäll. Vous allez dîner à pied, et un court trajet en voiture suffit pour rejoindre un endroit sombre et guetter les aurores boréales.`,
  facts: [
    { label: 'Au nord du cercle polaire', value: '~140 km' },
    { label: 'Aéroport le plus proche', value: 'KTT 15 min' },
    { label: 'Pistes', value: '44' },
    { label: 'Slalom de Coupe du monde', value: 'Chaque novembre' },
  ],
  highlights: [
    { title: 'Chalets skis aux pieds sur le Levitunturi', body: "De l'appartement, vous rejoignez directement la télécabine et les longues pistes bleues et rouges qui font le tour du fjäll." },
    { title: 'Un village où l\'on se passe de voiture', body: 'Dans le centre, restaurants, cafés et boutiques se rejoignent à pied. Levi compte plus de 60 restaurants.' },
    { title: 'Les safaris partent du village', body: 'Les sorties en traîneau à huskies, en motoneige, avec des rennes, pour les aurores boréales ou pour un bain glacé partent toutes de points de rendez-vous dans le village.' },
    { title: 'Un ciel noir à 15 minutes', body: 'En 15 minutes de voiture, vous laissez les lumières du village derrière vous. Levin Iglut, par exemple, se trouve à flanc de fjäll, à environ 10 km du centre et de ses lumières.' },
    { title: 'Du vélo en été sous le soleil de minuit', body: 'De fin mai à la mi-juillet, le soleil ne se couche pas. La télécabine fonctionne, et il y a des parcours de VTT pour la descente et le cross-country.' },
    { title: 'Slalom de Coupe du monde chaque novembre', body: 'C\'est sur la piste Levi Black que commence la saison de slalom de la Coupe du monde FIS de ski alpin. Pendant la semaine de course, les chambres sont très demandées, alors réservez tôt.' },
  ],
  whenToGo: `La haute saison va de décembre à mars, avec des nuits assez sombres pour voir les aurores. Dès octobre, des pistes ouvrent sur de la neige stockée. Les safaris en traîneau de huskies commencent quand il y a assez de neige naturelle.
De fin août à octobre, vous voyez les couleurs d'automne et les premières aurores, sans la foule.
Entre fin mai et mi-juillet, le soleil ne se couche pas et les vacances en chalet prennent une tout autre allure.`,
  howToGet: `Prenez l'avion pour Kittilä (KTT). Il y a des vols depuis Helsinki toute l'année et, en hiver, aussi des vols directs depuis Londres, Paris, Amsterdam, Francfort et Zurich.
Le village de Levi est à 15 km de l'aéroport. Vous y allez en bus, en taxi ou en voiture de location.
Vous pouvez aussi prendre le train de nuit d'Helsinki à Kolari, à environ une heure de Levi.`,
  stayTypes: [
    'Des igloos et des villas à toit de verre où vous voyez les aurores boréales depuis le lit. En général pour 2 à 4 personnes.',
    'Appartements au pied des pistes sur le fjäll pour 6 à 10 personnes. Sauna privatif, souvent un bain nordique en plein air et un local de séchage pour le matériel.',
    'Chalets au bord du lac Immeljärvi. Un cadre calme en forêt, à quelques minutes en voiture du village.',
    'Appartements au centre du village. On va au restaurant à pied, ils conviennent donc bien à une première visite.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Un voisin plus calme, avec les plus longues pistes de Finlande.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'En bordure du parc national Urho Kekkonen.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Un grand lac, la culture sámi et un ciel sombre.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Igloos de verre sur le fjäll. Pour Noël et le Nouvel An, beaucoup de clients réservent des mois à l\'avance, parfois un an.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: "Sur les pentes du fjäll de Levi. La télécabine s'arrête devant la porte, et vous pouvez partir à skis dès la sortie de l'hôtel." },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: "Chambres d'hôtel et appartements de différentes tailles, chacun avec son propre sauna. Les pistes sont à environ 500 m." },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Villas design à Taalovaara. Le concierge est joignable jour et nuit, et vous pouvez faire venir un chef dans votre villa.' },
    { name: 'Tous les hébergements de Levi', href: HOTEL_SEARCH_FOR('fr').levi, sid: 'destination_levi_all_search', note: 'Comparez tous les hôtels et chalets de Levi sur Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: "Depuis l'aéroport de Kittilä (KTT)", detail: 'Vols depuis Helsinki toute l\'année et, en hiver, aussi des vols directs depuis Londres, Paris, Amsterdam, Francfort et Zurich. Le village de Levi est à 15 km, soit environ 15 minutes.' },
    { mode: 'bus', label: 'Bus aéroport KTT', detail: "13 € l'aller, environ 25 minutes. Le bus circule en fonction des vols. Entre 22 h et 8 h, il ne roule que si vous l'avez réservé à l'avance." },
    { mode: 'car', label: 'Taxi ou transfert pré-réservé', detail: 'Environ 55 à 90 € jusqu\'au village, selon la compagnie. Demandez à votre hébergement si un transfert est compris.' },
    { mode: 'train', label: 'Train de nuit vers Kolari', detail: "Vous pouvez réserver votre propre cabine dans le train de nuit de VR, à partir de 59 €. De Kolari, comptez environ une heure jusqu'à Levi." },
  ],
  carRental: {
    href: CARS_FOR('fr').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Prise en charge à l\'aéroport de Kittilä (KTT)',
    blurb: '15 min jusqu\'au village de Levi · pneus hiver compris',
  },
  dayPlan: [
    { day: '01', title: 'Arrivée et première descente', body: "Votre vol atterrit à Kittilä dans l'après-midi, et le bus vous emmène au village. Louez votre matériel chez Zero Point et descendez une piste facile avant le soir." },
    { day: '02', title: 'Une journée de ski et un sauna le soir', body: 'Les remontées ouvrent à 9 h 30. Déjeuner au Tuikku, au sommet de Levi, retour en bas pour 15 h et sauna au chalet. Activez une alerte aurores avant d\'aller vous coucher.' },
    { day: '03', title: 'Safari huskies et dîner au village', body: 'Safari en traîneau de huskies le matin, à réserver bien à l\'avance. Après-midi au village, puis du renne pour le dîner au restaurant Ämmilä. Par nuit claire, guettez les aurores depuis le sommet de Levi.' },
    { day: '04', title: 'Dernière nuit dans un igloo de verre', body: 'Roulez 15 minutes jusqu\'à Utsuvaara et passez la dernière nuit dans un igloo de verre. Sauna et repos dans la journée, puis un vol matinal pour rentrer le lendemain.' },
  ],
  heroH1: 'Hébergements à Levi',
  seoTitle: 'Hébergements à Levi. Hôtels et igloos',
  seoDescription: "Où loger à Levi. Igloos de verre de Levin Iglut sur le fjäll, Lapland Hotels au village et chalets ski-in. À 15 min de l'aéroport de Kittilä.",
}

const it: DestinationBody = {
  tagline: "Una delle più grandi stazioni sciistiche della Finlandia. Ristoranti e safari sono in paese, e gli chalet per l'aurora boreale sono a breve distanza in auto dalle piste.",
  description: `Levi si trova nel comune di Kittilä, circa 140 km a nord del Circolo Polare Artico. Da un solo impianto di risalita negli anni 1960 è nata una delle più grandi stazioni sciistiche della Finlandia. Le piste sono 44, e ai loro piedi c'è un paese compatto dove tutto si raggiunge a piedi.\n\nLevi è un posto facile da cui cominciare una vacanza in Lapponia. L'aeroporto di Kittilä è a 15 minuti, la stagione dello slalom di Coppa del Mondo comincia ogni novembre sulla Levi Black, e ci sono chalet sia ai margini del paese sia dietro il fjäll. A cena si va a piedi, e basta un breve tragitto in auto per cercare l'aurora boreale lontano dalle luci.`,
  facts: [
    { label: 'A nord del Circolo Polare', value: '~140 km' },
    { label: 'Aeroporto più vicino', value: 'KTT 15 min' },
    { label: 'Piste', value: '44' },
    { label: 'Slalom di Coppa del Mondo', value: 'Ogni novembre' },
  ],
  highlights: [
    { title: 'Chalet sulle piste del Levitunturi', body: "Dall'appartamento si va direttamente alla cabinovia e alle lunghe piste blu e rosse che girano intorno al fjäll." },
    { title: 'Un paese dove l\'auto non serve', body: 'In centro ci si sposta a piedi tra ristoranti, caffè e negozi. Levi ha più di 60 ristoranti.' },
    { title: 'I safari partono dal paese', body: "Le uscite con gli husky, in motoslitta, con le renne, per l'aurora boreale e per il bagno nell'acqua ghiacciata partono tutte da punti di ritrovo in paese." },
    { title: 'Cielo buio a 15 minuti', body: 'Bastano 15 minuti d\'auto e le luci del paese restano alle spalle. Levin Iglut, per esempio, si trova sul pendio di un fjäll, a circa 10 km dalle luci del centro.' },
    { title: 'In bici sotto il sole di mezzanotte', body: 'Da fine maggio a metà luglio il sole non tramonta. La cabinovia è in funzione e ci sono percorsi per mountain bike, sia downhill sia cross-country.' },
    { title: 'Slalom di Coppa del Mondo ogni novembre', body: 'La stagione di slalom della Coppa del Mondo FIS di sci alpino comincia sulla pista Levi Black. Nella settimana delle gare le camere sono molto richieste, quindi prenoti presto.' },
  ],
  whenToGo: `Da dicembre a marzo è alta stagione, con notti abbastanza buie per vedere l'aurora. Le piste aprono da ottobre con la neve conservata dall'inverno precedente, e i safari con gli husky cominciano quando c'è abbastanza neve naturale.
Tra fine agosto e ottobre si vedono i colori dell'autunno e le prime aurore, senza folla.
Da fine maggio a metà luglio il sole non tramonta, e una vacanza in chalet è tutta un'altra cosa.`,
  howToGet: `Si vola su Kittilä (KTT). Da Helsinki ci sono voli tutto l'anno, e in inverno ce ne sono di diretti anche da Londra, Parigi, Amsterdam, Francoforte e Zurigo.
Il paese di Levi è a 15 km dall'aeroporto. Ci si arriva in bus, in taxi o con un'auto a noleggio.
Da Helsinki si può prendere anche il treno notturno per Kolari, a circa un'ora da Levi.`,
  stayTypes: [
    "Igloo e ville con tetto di vetro da cui vede l'aurora boreale stando a letto. Di solito per 2–4 ospiti.",
    "Appartamenti accanto alle piste sul fjäll per 6–10 ospiti. Sauna privata, spesso una vasca esterna riscaldata e un locale per asciugare l'attrezzatura.",
    "Chalet sul lago Immeljärvi. Un angolo tranquillo nel bosco, a pochi minuti d'auto dal paese.",
    'Appartamenti nel centro del paese. Ai ristoranti si va a piedi, quindi sono adatti a una prima visita.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Un vicino più tranquillo, con le piste più lunghe della Finlandia.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Ai margini del parco nazionale Urho Kekkonen.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Un grande lago, la cultura sámi e un cielo buio.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Igloo di vetro sul fjäll. Per Natale e Capodanno molti ospiti prenotano con mesi di anticipo, a volte un anno prima.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'Sulle pendici del fjäll di Levi. La cabinovia si ferma davanti alla porta, e può mettere gli sci appena fuori.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: "Camere d'albergo e appartamenti di varie dimensioni, ciascuno con la propria sauna. Le piste sono a circa 500 m." },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Ville di design a Taalovaara. Il concierge è disponibile giorno e notte, e si può prenotare uno chef per la villa.' },
    { name: 'Tutti gli alloggi di Levi', href: HOTEL_SEARCH_FOR('it').levi, sid: 'destination_levi_all_search', note: 'Confronti tutti gli hotel e gli chalet di Levi su Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Dall\'aeroporto di Kittilä (KTT)', detail: 'Voli da Helsinki tutto l\'anno, in inverno anche diretti da Londra, Parigi, Amsterdam, Francoforte e Zurigo. Il paese di Levi è a 15 km, circa 15 minuti.' },
    { mode: 'bus', label: 'Bus aeroporto KTT', detail: '13 € sola andata, circa 25 minuti. Il bus segue gli orari dei voli. Tra le 22 e le 8 viaggia solo se lo ha prenotato in anticipo.' },
    { mode: 'car', label: 'Taxi o transfer su prenotazione', detail: 'Circa 55–90 € fino al paese, a seconda della compagnia. Chieda alla struttura se il transfer è incluso.' },
    { mode: 'train', label: 'Treno notturno per Kolari', detail: "Sul treno notturno di VR può prenotare una cabina tutta Sua, da 59 €. Da Kolari a Levi ci vuole circa un'ora." },
  ],
  carRental: {
    href: CARS_FOR('it').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Ritiro all\'aeroporto di Kittilä (KTT)',
    blurb: '15 min fino al paese di Levi · pneumatici invernali inclusi',
  },
  dayPlan: [
    { day: '01', title: 'Arrivo e prima discesa', body: "Il volo atterra a Kittilä nel pomeriggio, e il bus La porta in paese. Noleggi l'attrezzatura da Zero Point e scenda una pista facile prima di sera." },
    { day: '02', title: 'Una giornata di sci e la sauna la sera', body: 'Gli impianti aprono alle 9:30. Pranzo al Tuikku, in cima a Levi, discesa entro le 15 e sauna nello chalet. Prima di andare a letto imposti un avviso per l\'aurora.' },
    { day: '03', title: 'Safari con gli husky e cena in paese', body: 'Al mattino safari con gli husky, da prenotare con largo anticipo. Pomeriggio in paese e renna per cena al ristorante Ämmilä. Se la notte è serena, si può cercare l\'aurora dalla cima di Levi.' },
    { day: '04', title: 'Ultima notte in un igloo di vetro', body: 'In 15 minuti d\'auto si arriva a Utsuvaara, dove passare l\'ultima notte in un igloo di vetro. Di giorno sauna e riposo, la mattina dopo volo di rientro di buon\'ora.' },
  ],
  heroH1: 'Alloggi a Levi',
  seoTitle: 'Alloggi a Levi. Hotel, chalet e igloo',
  seoDescription: "Dove soggiornare a Levi. Igloo di vetro di Levin Iglut sul fjäll, Lapland Hotels in paese e chalet ski-in. A 15 min dall'aeroporto di Kittilä.",
}

const nl: DestinationBody = {
  tagline: "Een van de grootste skigebieden van Finland. Restaurants en safari's zijn in het dorp, en de noorderlichthuisjes liggen op korte rijafstand van de pistes.",
  description: `Levi ligt in de gemeente Kittilä, ongeveer 140 km ten noorden van de poolcirkel. Van één lift in de jaren 1960 groeide het uit tot een van de grootste skigebieden van Finland. Er zijn 44 pistes, en aan de voet ervan ligt een compact dorp waar alles op loopafstand is.\n\nLevi is een makkelijke plek om een vakantie in Lapland te beginnen. De luchthaven van Kittilä ligt op 15 minuten, het slalomseizoen van de wereldbeker begint elke november op de Levi Black, en er zijn huisjes zowel aan de rand van het dorp als achter de fjäll. U kunt te voet uit eten gaan, en voor het noorderlicht is een korte rit naar het donker genoeg.`,
  facts: [
    { label: 'Ten noorden van de poolcirkel', value: '~140 km' },
    { label: 'Dichtst\u00ADbij\u00ADzijnde luchthaven', value: 'KTT 15 min' },
    { label: 'Pistes', value: '44' },
    { label: 'Wereldbeker\u00ADslalom', value: 'Elke november' },
  ],
  highlights: [
    { title: 'Ski-in huisjes op de Levitunturi', body: 'Vanuit het appartement stapt u zo naar de gondel en de lange blauwe en rode pistes die rond de fjäll lopen.' },
    { title: 'Een dorp waar u geen auto nodig hebt', body: 'In het centrum liggen restaurants, cafés en winkels op loopafstand van elkaar. Levi telt meer dan 60 restaurants.' },
    { title: "Safari's vertrekken uit het dorp", body: "Tochten met husky's, sneeuwscooters en rendieren, noorderlichttochten en ijszwemmen vertrekken allemaal vanaf ophaalpunten in het dorp." },
    { title: 'Donkere hemel op 15 minuten rijden', body: 'Rijd 15 minuten het dorp uit en u laat de lichten achter u. Levin Iglut ligt bijvoorbeeld op een fjällhelling, ongeveer 10 km van de lichten van het centrum.' },
    { title: 'Fietsen onder de middernachtzon', body: 'Van eind mei tot half juli gaat de zon niet onder. De gondel draait en er zijn mountainbikeroutes voor downhill en crosscountry.' },
    { title: 'Wereldbekerslalom elke november', body: 'Op Levi Black begint het slalomseizoen van de FIS-wereldbeker alpineskiën. In de wedstrijdweek is er veel vraag naar kamers, dus boek op tijd.' },
  ],
  whenToGo: `Het hoogseizoen loopt van december tot en met maart, met nachten die donker genoeg zijn voor het noorderlicht. Vanaf oktober gaan de eerste pistes open met opgeslagen sneeuw, en de huskysafari's beginnen zodra er genoeg natuursneeuw ligt.
Van eind augustus tot in oktober ziet u de herfstkleuren en het eerste noorderlicht, zonder de drukte.
Tussen eind mei en half juli gaat de zon niet onder. Een vakantie in een huisje voelt dan heel anders.`,
  howToGet: `Vlieg naar Kittilä (KTT). Vanuit Helsinki zijn er het hele jaar vluchten, en in de winter vliegt u ook rechtstreeks vanuit Londen, Parijs, Amsterdam, Frankfurt en Zürich.
Het dorp Levi ligt 15 km van de luchthaven. U komt er met de bus, een taxi of een huurauto.
U kunt ook de nachttrein van Helsinki naar Kolari nemen, ongeveer een uur van Levi.`,
  stayTypes: [
    'Iglo\'s en villa\'s met een glazen dak waar u het noorderlicht vanuit bed ziet. Meestal voor 2–4 gasten.',
    'Appartementen aan de piste op de fjäll voor 6–10 gasten. Een eigen sauna, vaak een hottub buiten en een droogruimte voor uw spullen.',
    'Huisjes aan het meer Immeljärvi. Een rustige plek in het bos, op een paar minuten rijden van het dorp.',
    'Appartementen in het dorpscentrum. Naar de restaurants kunt u lopen, dus ze zijn geschikt voor een eerste bezoek.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Een rustigere buur met de langste pistes van Finland.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Aan de rand van het nationaal park Urho Kekkonen.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Een groot meer, Sámi-cultuur en een donkere hemel.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Glazen iglo\'s op de fjäll. Voor Kerst en Nieuwjaar boeken veel gasten maanden vooruit, soms zelfs een jaar.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: "Op de helling van de Levi-fjäll. De gondel stopt voor de deur, en u kunt bij de deur op de ski's stappen." },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Hotelkamers en appartementen in verschillende groottes, elk met een eigen sauna. De pistes liggen op ongeveer 500 m.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: "Designvilla's in Taalovaara. De concierge staat dag en nacht klaar, en u kunt een kok voor uw villa boeken." },
    { name: 'Alle Levi-accommodaties', href: HOTEL_SEARCH_FOR('nl').levi, sid: 'destination_levi_all_search', note: 'Vergelijk alle Levi-hotels en chalets op Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Vanaf luchthaven Kittilä (KTT)', detail: 'Het hele jaar vluchten vanuit Helsinki, in de winter ook rechtstreeks vanuit Londen, Parijs, Amsterdam, Frankfurt en Zürich. Het dorp Levi ligt op 15 km, ongeveer 15 minuten.' },
    { mode: 'bus', label: 'KTT-luchthavenbus', detail: '€ 13 enkele reis, ongeveer 25 minuten. De bus sluit aan op de vluchten. Tussen 22 en 8 uur rijdt hij alleen als u hem vooraf hebt besteld.' },
    { mode: 'car', label: 'Taxi of vooraf geboekte transfer', detail: 'Ongeveer € 55–90 naar het dorp, afhankelijk van het bedrijf. Vraag bij uw accommodatie na of een transfer is inbegrepen.' },
    { mode: 'train', label: 'Nachttrein naar Kolari', detail: 'In de nachttrein van VR kunt u een eigen slaapcabine boeken, vanaf € 59. Vanaf Kolari is het ongeveer een uur naar Levi.' },
  ],
  carRental: {
    href: CARS_FOR('nl').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Ophalen op luchthaven Kittilä (KTT)',
    blurb: '15 min naar het dorp Levi · winterbanden inbegrepen',
  },
  dayPlan: [
    { day: '01', title: 'Aankomst en een eerste afdaling', body: "Uw vlucht landt 's middags in Kittilä en de bus brengt u naar het dorp. Huur uw materiaal bij Zero Point en ski nog één makkelijke piste voor de avond." },
    { day: '02', title: 'Een skidag en een avondsauna', body: 'De liften gaan om 09:30 uur open. Lunch bij Tuikku op de top van Levi, om 15:00 uur weer beneden en dan de sauna in het huisje. Zet een noorderlichtalarm aan voordat u gaat slapen.' },
    { day: '03', title: 'Huskysafari en diner in het dorp', body: '\'s Ochtends een huskysafari, die u het best ruim van tevoren boekt. De middag in het dorp en \'s avonds rendier bij restaurant Ämmilä. Kijk in een heldere nacht vanaf de top van Levi uit naar het noorderlicht.' },
    { day: '04', title: 'Laatste nacht in een glazen iglo', body: 'Rijd in 15 minuten naar Utsuvaara en breng de laatste nacht door in een glazen iglo. Overdag sauna en rust, de volgende ochtend een vroege vlucht naar huis.' },
  ],
  heroH1: 'Levi-accommodatie',
  seoTitle: 'Levi-accommodatie. Hotels, hutten en iglo\'s',
  seoDescription: "Waar te verblijven in Levi. Glasiglo's van Levin Iglut op het fjäll, Lapland Hotels in het dorp en ski-in chalets. 15 min van luchthaven Kittilä.",
}

const ja: DestinationBody = {
  tagline: 'フィンランド有数のスキーリゾートです。レストランとサファリは村にあり、オーロラキャビンへはゲレンデから車ですぐです。',
  description: `レヴィはキッティラにあり、北極圏の境界線から約140km北です。1960年代に1基のリフトから始まり、フィンランド有数のスキーリゾートになりました。コースは44本あり、その麓に、何でも徒歩圏内にそろうコンパクトな村があります。\n\nレヴィは、ラップランド旅行を気軽に始められる場所です。キッティラ空港までは15分で、毎年11月にはワールドカップのスラロームのシーズンがLevi Blackで始まります。キャビンは村の端にも山の裏側にもあります。夕食には歩いて出かけられ、オーロラを見る暗い場所へは車ですぐです。`,
  facts: [
    { label: '北極圏から北へ', value: '約140km' },
    { label: '最寄り空港', value: 'KTT 15分' },
    { label: 'コース', value: '44本' },
    { label: 'ワールドカップ・スラローム', value: '毎年11月' },
  ],
  highlights: [
    { title: 'レヴィトゥントゥリのスキーインキャビン', body: 'アパートメントを出ると、そのままゴンドラにも、山をぐるりと回る長い初級・中級コースにも出られます。' },
    { title: '車がなくても過ごせる村', body: '中心部では、レストラン、カフェ、店が互いに歩いて行ける距離にあります。レヴィのレストランは60軒を超えます。' },
    { title: 'サファリは村から出発', body: 'ハスキー、スノーモービル、トナカイ、オーロラツアー、アイススイミングは、すべて村の中の集合場所から出発します。' },
    { title: '車で15分、暗い夜空へ', body: '村から車で15分も走れば、明かりは背後に遠ざかります。たとえばLevin Iglutは、中心部の明かりから約10km離れたフェルの斜面にあります。' },
    { title: '白夜の夏のサイクリング', body: '5月下旬から7月中旬まで、太陽は沈みません。ゴンドラが動き、ダウンヒルとクロスカントリーのマウンテンバイクコースもあります。' },
    { title: '毎年11月のワールドカップ・スラローム', body: 'FISアルパインスキー・ワールドカップのスラロームは、Levi Blackのコースでシーズンの幕を開けます。大会の週は宿の需要が高まるので、早めに予約しましょう。' },
  ],
  whenToGo: `ハイシーズンは12月から3月で、夜はオーロラを見るのに十分な暗さです。ゲレンデは保存しておいた雪を使って10月から順次オープンし、ハスキーサファリは自然の雪が十分に積もると始まります。
8月下旬から10月は、混雑を避けながら、ルスカ（紅葉）とシーズン最初のオーロラを楽しめます。
太陽が沈まない5月下旬から7月中旬は、キャビンで過ごす休暇もまったく違ったものになります。`,
  howToGet: `飛行機でキッティラ（KTT）へ向かいます。ヘルシンキからは通年、冬はロンドン、パリ、アムステルダム、フランクフルト、チューリッヒからも直行便があります。
レヴィ村は空港から15kmです。バス、タクシー、レンタカーで行けます。
ヘルシンキから夜行列車でコラリまで行く方法もあります。コラリからレヴィまでは約1時間です。`,
  stayTypes: [
    'ベッドからオーロラが見えるガラス屋根のイグルーとヴィラ。たいてい2〜4名用です。',
    '山の上、ゲレンデ脇にある6〜10名用のアパートメント。専用サウナと用具の乾燥室があり、屋外のホットタブが付くことも多くあります。',
    'インメル湖畔のキャビン。静かな森の中で、村から車で数分です。',
    '村の中心部のアパートメント。レストランまで歩いて行けるので、初めての方に向いています。',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'フィンランド最長のコースがある、より静かなお隣のフェル。' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'ウルホ・ケッコネン国立公園のすぐそば。' },
    { name: 'Inari', href: '/destinations/inari', blurb: '大きな湖、サーミ文化、暗い空。' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'フェルに建つガラスイグルー。クリスマスと年末年始は、数か月前、ときには1年前に予約する人も多くいます。' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'レヴィの山の斜面にあります。ゴンドラが玄関前に停まり、宿の前から滑り出せます。' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'ホテルの客室とさまざまな広さのアパートメントで、どれも専用サウナ付きです。ゲレンデまでは約500mです。' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'ターロヴァーラのデザインヴィラです。コンシェルジュは24時間対応で、ヴィラにシェフを呼ぶこともできます。' },
    { name: 'レヴィのすべての宿泊施設', href: HOTEL_SEARCH_FOR('ja').levi, sid: 'destination_levi_all_search', note: 'Trip.comでレヴィのホテルとシャレーをまとめて比較できます。' },
  ],
  transport: [
    { mode: 'plane', label: 'キッティラ空港（KTT）から', detail: 'ヘルシンキからは通年、冬はロンドン、パリ、アムステルダム、フランクフルト、チューリッヒからも直行便があります。レヴィ村までは15km、約15分です。' },
    { mode: 'bus', label: 'KTT空港バス', detail: '片道13ユーロ、約25分。バスはフライトに合わせて運行します。22時から8時までは、事前に予約した場合だけ運行します。' },
    { mode: 'car', label: 'タクシーまたは事前予約送迎', detail: '村まで約55〜90ユーロ。料金は会社によって異なります。送迎が宿泊料金に含まれるかどうかは、宿に確認してください。' },
    { mode: 'train', label: 'コラリ行き夜行列車', detail: 'VRの夜行列車では、個室を59ユーロから予約できます。コラリからレヴィまでは約1時間です。' },
  ],
  carRental: {
    href: CARS_FOR('ja').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'キッティラ空港（KTT）で受け取り',
    blurb: 'レヴィ村まで15分 · 冬タイヤ付き',
  },
  dayPlan: [
    { day: '01', title: '到着と最初の一本', body: '午後にキッティラに到着し、バスで村へ。Zero Pointで用具を借りて、夕方までにやさしいコースを一本滑ります。' },
    { day: '02', title: 'スキーの一日と夜のサウナ', body: 'リフトは9:30に動き始めます。昼食はレヴィ山頂のTuikkuでとり、15:00までに下りてキャビンでサウナ。寝る前にオーロラアラートを設定しておきましょう。' },
    { day: '03', title: 'ハスキーサファリと村での夕食', body: '午前はハスキーサファリへ。早めに予約しておきましょう。午後は村で過ごし、夕食はレストランÄmmiläでトナカイ料理を。晴れた夜は、レヴィの山頂でオーロラを待ちます。' },
    { day: '04', title: 'ガラスイグルーで最後の夜', body: '車で15分のUtsuvaaraへ移動し、最後の夜はガラスイグルーに泊まります。日中はサウナと休息にあて、翌朝の早い便で帰路につきます。' },
  ],
  heroH1: 'レヴィの宿泊',
  seoTitle: 'レヴィの宿泊｜ホテル、キャビン、イグルー',
  seoDescription: 'ラップランドのレヴィでの宿選び：山上のLevin Iglutのガラスイグルー、村のLapland Hotels、スキーインシャレー。キッティラ空港から15分。',
}

const es: DestinationBody = {
  tagline: 'Una de las mayores estaciones de esquí de Finlandia. Los restaurantes y los safaris están en el pueblo, y las cabañas para ver auroras boreales, a un trayecto corto en coche de las pistas.',
  description: `Levi está en el municipio de Kittilä, a unos 140 km al norte del Círculo Polar Ártico. Lo que en la década de 1960 era un solo remonte se convirtió en una de las mayores estaciones de esquí de Finlandia. Tiene 44 pistas, y a sus pies hay un pueblo compacto donde a todo se llega a pie.\n\nLevi es un lugar fácil para empezar unas vacaciones en Laponia. El aeropuerto de Kittilä está a 15 minutos, la temporada de eslalon de la Copa del Mundo empieza cada noviembre en Levi Black, y hay cabañas tanto a las afueras del pueblo como detrás del fjäll. A cenar se va a pie, y con un trayecto corto en coche llega a un lugar oscuro para ver auroras boreales.`,
  facts: [
    { label: 'Al norte del Círculo Polar', value: '~140 km' },
    { label: 'Aeropuerto más cercano', value: 'KTT 15 min' },
    { label: 'Pistas', value: '44' },
    { label: 'Eslalon de Copa del Mundo', value: 'Cada noviembre' },
  ],
  highlights: [
    { title: 'Cabañas a pie de pista en Levitunturi', body: 'Desde el apartamento sale directamente a la telecabina y a las largas pistas azules y rojas que rodean el fjäll.' },
    { title: 'Un pueblo donde no hace falta coche', body: 'Por el centro se va andando entre restaurantes, cafeterías y tiendas. Levi tiene más de 60 restaurantes.' },
    { title: 'Los safaris salen del pueblo', body: 'Las salidas con huskies, las motonieves, los renos, las excursiones para ver auroras boreales y el baño en agua helada parten de puntos de recogida dentro del pueblo.' },
    { title: 'Cielo oscuro a 15 minutos', body: 'A 15 minutos en coche del pueblo, las luces ya quedan atrás. Levin Iglut, por ejemplo, está en la ladera de un fjäll, a unos 10 km de las luces del centro.' },
    { title: 'Bicicleta en verano bajo el sol de medianoche', body: 'De finales de mayo a mediados de julio el sol no se pone. La telecabina funciona y hay senderos para bicicleta de montaña, tanto de descenso como a campo través.' },
    { title: 'Eslalon de la Copa del Mundo cada noviembre', body: 'La temporada de eslalon de la Copa del Mundo FIS de esquí alpino empieza en la pista Levi Black. Durante la semana de competición hay mucha demanda de habitaciones, así que reserve pronto.' },
  ],
  whenToGo: `De diciembre a marzo es temporada alta, con noches lo bastante oscuras para ver auroras. Las pistas abren desde octubre con nieve guardada del invierno anterior, y los safaris de huskys empiezan cuando hay suficiente nieve natural.
Entre finales de agosto y octubre se ven los colores del otoño y las primeras auroras, sin aglomeraciones.
Desde finales de mayo hasta mediados de julio el sol no se pone, y unas vacaciones en cabaña son algo completamente distinto.`,
  howToGet: `Vuele a Kittilä (KTT). Hay vuelos desde Helsinki todo el año y, en invierno, también directos desde Londres, París, Ámsterdam, Frankfurt y Zúrich.
El pueblo de Levi está a 15 km del aeropuerto. Se llega en autobús, en taxi o en coche de alquiler.
También puede tomar el tren nocturno de Helsinki a Kolari, a cerca de una hora de Levi.`,
  stayTypes: [
    'Iglús y villas con techo de cristal donde ve las auroras boreales desde la cama. Normalmente para 2–4 huéspedes.',
    'Apartamentos a pie de pista en el fjäll para 6–10 huéspedes. Sauna privada, a menudo bañera nórdica exterior y un cuarto para secar el equipo.',
    'Cabañas junto al lago Immeljärvi. Un entorno tranquilo en el bosque, a pocos minutos en coche del pueblo.',
    'Apartamentos en el centro del pueblo. A los restaurantes se va a pie, así que van muy bien para una primera visita.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Un vecino más tranquilo, con las pistas más largas de Finlandia.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Al borde del Parque Nacional Urho Kekkonen.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Un gran lago, cultura sami y un cielo oscuro.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Iglús de cristal en el fjäll. Para Navidad y Año Nuevo muchos huéspedes reservan con meses de antelación, a veces un año antes.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'En la ladera del fjäll de Levi. La telecabina para en la puerta, y puede empezar a esquiar desde la misma puerta.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Habitaciones de hotel y apartamentos de distintos tamaños, todos con sauna propia. Las pistas están a unos 500 m.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Villas de diseño en Taalovaara. El conserje atiende a cualquier hora, y puede contratar a un chef para su villa.' },
    { name: 'Todos los alojamientos de Levi', href: HOTEL_SEARCH_FOR('es').levi, sid: 'destination_levi_all_search', note: 'Compare todos los hoteles y chalets de Levi en Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Desde el aeropuerto de Kittilä (KTT)', detail: 'Vuelos desde Helsinki todo el año y, en invierno, también directos desde Londres, París, Ámsterdam, Frankfurt y Zúrich. El pueblo de Levi está a 15 km, unos 15 minutos.' },
    { mode: 'bus', label: 'Autobús del aeropuerto KTT', detail: '13 € por trayecto, unos 25 minutos. El autobús circula según el horario de los vuelos. Entre las 22 y las 8 h solo sale si lo ha pedido con antelación.' },
    { mode: 'car', label: 'Taxi o traslado reservado', detail: 'Unos 55–90 € hasta el pueblo, según la compañía. Pregunte en su alojamiento si el traslado está incluido.' },
    { mode: 'train', label: 'Tren nocturno a Kolari', detail: 'Puede reservar su propia cabina en el tren nocturno de VR, desde 59 €. De Kolari a Levi se tarda cerca de una hora.' },
  ],
  carRental: {
    href: CARS_FOR('es').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Recogida en el aeropuerto de Kittilä (KTT)',
    blurb: '15 min al pueblo de Levi · neumáticos de invierno incluidos',
  },
  dayPlan: [
    { day: '01', title: 'Llegada y primera bajada', body: 'Su vuelo aterriza en Kittilä por la tarde y el autobús le lleva al pueblo. Alquile el equipo en Zero Point y baje una pista fácil antes de que anochezca.' },
    { day: '02', title: 'Un día de esquí y sauna por la noche', body: 'Los remontes abren a las 9:30. Comida en Tuikku, en lo alto de Levi, bajada antes de las 15:00 y sauna en la cabaña. Active una alerta de auroras antes de acostarse.' },
    { day: '03', title: 'Safari con huskies y cena en el pueblo', body: 'Safari de huskys por la mañana, que conviene reservar con mucha antelación. Tarde en el pueblo y reno para cenar en el restaurante Ämmilä. Si la noche está despejada, busque auroras desde la cima de Levi.' },
    { day: '04', title: 'Última noche en un iglú de cristal', body: 'Conduzca 15 minutos hasta Utsuvaara y pase la última noche en un iglú de cristal. De día, sauna y descanso. A la mañana siguiente, vuelo de vuelta a primera hora.' },
  ],
  heroH1: 'Alojamiento en Levi',
  seoTitle: 'Alojamiento en Levi. Hoteles, cabañas e iglús',
  seoDescription: 'Dónde alojarse en Levi. Iglús de cristal de Levin Iglut en el fjäll, Lapland Hotels en el pueblo y chalets ski-in. A 15 min del aeropuerto de Kittilä.',
}

const ptBR: DestinationBody = {
  tagline: 'Uma das maiores estações de esqui da Finlândia. Os restaurantes e os safáris ficam no vilarejo, e as cabanas para ver a aurora boreal, a um trajeto curto de carro das pistas.',
  description: `Levi fica no município de Kittilä, cerca de 140 km ao norte do Círculo Polar Ártico. De um só teleférico nos anos 1960, cresceu até se tornar uma das maiores estações de esqui da Finlândia. São 44 pistas e, ao pé delas, um vilarejo compacto onde tudo se faz a pé.\n\nLevi é um lugar fácil para começar as férias na Lapônia. O aeroporto de Kittilä fica a 15 minutos, a temporada de slalom da Copa do Mundo começa todo novembro na Levi Black, e há cabanas tanto na borda do vilarejo quanto atrás do fjäll. Dá para ir jantar a pé, e um trajeto curto de carro leva você a um lugar escuro para ver a aurora boreal.`,
  facts: [
    { label: 'Ao norte do Círculo Polar', value: '~140 km' },
    { label: 'Aeroporto mais próximo', value: 'KTT 15 min' },
    { label: 'Pistas', value: '44' },
    { label: 'Slalom da Copa do Mundo', value: 'Todo novembro' },
  ],
  highlights: [
    { title: 'Cabanas ao pé das pistas em Levitunturi', body: 'Do apartamento você vai direto para a gôndola e para as longas pistas azuis e vermelhas que contornam o fjäll.' },
    { title: 'Uma vila onde você não precisa de carro', body: 'No centro, restaurantes, cafés e lojas ficam a uma curta caminhada uns dos outros. Levi tem mais de 60 restaurantes.' },
    { title: 'Os safáris saem do vilarejo', body: 'Os passeios com huskies, de snowmobile, com renas, para ver a aurora boreal e para o banho na água gelada partem todos de pontos de encontro dentro do vilarejo.' },
    { title: 'Céu escuro a 15 minutos', body: 'Dirija 15 minutos para fora da vila e as luzes ficam para trás. O Levin Iglut, por exemplo, está na encosta de um fjäll, a cerca de 10 km das luzes do centro.' },
    { title: 'De bicicleta sob o sol da meia-noite', body: 'Do fim de maio a meados de julho, o sol não se põe. A gôndola funciona, e há trilhas de mountain bike para downhill e cross-country.' },
    { title: 'Slalom da Copa do Mundo todo novembro', body: 'A temporada de slalom da Copa do Mundo FIS de Esqui Alpino começa na pista Levi Black. Na semana das provas os quartos são muito procurados, então reserve cedo.' },
  ],
  whenToGo: `A alta temporada vai de dezembro a março, com noites escuras o bastante para a aurora. As pistas abrem a partir de outubro com neve armazenada, e os safáris de huskies começam assim que há neve natural suficiente.
Do fim de agosto a outubro, você vê as cores do outono e as primeiras auroras, sem multidão.
O sol não se põe do fim de maio a meados de julho, e as férias numa cabana ganham um clima completamente diferente.`,
  howToGet: `Voe até Kittilä (KTT). Há voos de Helsinque o ano todo e, no inverno, também voos diretos de Londres, Paris, Amsterdã, Frankfurt e Zurique.
A vila de Levi fica a 15 km do aeroporto. Dá para ir de ônibus, táxi ou carro alugado.
Outra opção é o trem noturno de Helsinque até Kolari, a cerca de uma hora de Levi.`,
  stayTypes: [
    'Iglus e villas com teto de vidro para ver a aurora boreal sem sair da cama. Em geral para 2–4 hóspedes.',
    'Apartamentos junto às pistas no fjäll para 6–10 hóspedes. Sauna privativa, muitas vezes uma banheira externa e uma sala para secar o equipamento.',
    'Cabanas à beira do lago Immeljärvi. Um canto tranquilo na floresta, a poucos minutos de carro do vilarejo.',
    'Apartamentos no centro do vilarejo. Dá para ir a pé aos restaurantes, então são uma boa escolha para uma primeira visita.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Vizinha mais tranquila, com as pistas mais longas da Finlândia.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Na borda do Parque Nacional Urho Kekkonen.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Um grande lago, cultura sámi e um céu escuro.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Iglus de vidro no fjäll. Para o Natal e o Ano Novo, muitos hóspedes reservam com meses, às vezes um ano, de antecedência.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'Na encosta do fjäll de Levi. A gôndola para na porta, e você pode começar a esquiar do pátio.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Quartos de hotel e apartamentos de vários tamanhos, todos com sauna própria. As pistas ficam a cerca de 500 m.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Villas de design em Taalovaara. O concierge atende a qualquer hora, e você pode contratar um chef para a sua villa.' },
    { name: 'Todas as hospedagens de Levi', href: HOTEL_SEARCH_FOR('pt-BR').levi, sid: 'destination_levi_all_search', note: 'Compare todos os hotéis e chalés de Levi no Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Do Aeroporto de Kittilä (KTT)', detail: 'Voos de Helsinque o ano todo e, no inverno, também diretos de Londres, Paris, Amsterdã, Frankfurt e Zurique. A vila de Levi fica a 15 km, cerca de 15 minutos.' },
    { mode: 'bus', label: 'Ônibus do aeroporto KTT', detail: '€ 13 só ida, cerca de 25 minutos. O ônibus circula de acordo com os voos. Entre 22h e 8h, ele só sai se você tiver reservado antes.' },
    { mode: 'car', label: 'Táxi ou traslado pré-agendado', detail: 'Cerca de € 55–90 até a vila, dependendo da empresa. Pergunte à hospedagem se o traslado está incluído.' },
    { mode: 'train', label: 'Trem noturno para Kolari', detail: 'No trem noturno da VR você pode reservar uma cabine só sua, a partir de € 59. De Kolari a Levi leva cerca de uma hora.' },
  ],
  carRental: {
    href: CARS_FOR('pt-BR').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Retirada no Aeroporto de Kittilä (KTT)',
    blurb: '15 min até a vila de Levi · pneus de inverno incluídos',
  },
  dayPlan: [
    { day: '01', title: 'Chegada e primeira descida', body: 'Seu voo pousa em Kittilä à tarde, e o ônibus leva você ao vilarejo. Alugue o equipamento na Zero Point e desça uma pista fácil antes da noite.' },
    { day: '02', title: 'Um dia de esqui e sauna à noite', body: 'Os teleféricos abrem às 9h30. Almoço no Tuikku, no topo de Levi, descida até as 15h e sauna na cabana. Ative um alerta de aurora antes de dormir.' },
    { day: '03', title: 'Safári com huskies e jantar no vilarejo', body: 'Safári de huskies pela manhã, que vale reservar com bastante antecedência. Tarde na vila e, no jantar, rena no restaurante Ämmilä. Em noite de céu limpo, procure a aurora do topo de Levi.' },
    { day: '04', title: 'Última noite em um iglu de vidro', body: 'Dirija 15 minutos até Utsuvaara e passe a última noite num iglu de vidro. Durante o dia, sauna e descanso. Na manhã seguinte, um voo cedo para casa.' },
  ],
  heroH1: 'Hospedagem em Levi',
  seoTitle: 'Hospedagem em Levi. Hotéis, cabanas e iglus',
  seoDescription: 'Onde ficar em Levi. Iglus de vidro da Levin Iglut no fjäll, Lapland Hotels na vila e chalés ski-in. A 15 min do aeroporto de Kittilä.',
}

const zhCN: DestinationBody = {
  tagline: '芬蘭數一數二的滑雪度假區。餐廳和極地活動都在村裡，極光小屋距雪道只有一小段車程。',
  description: `萊維位於基蒂萊，大約在北極圈以北140公里。1960年代只有一部纜車，如今已發展為芬蘭數一數二的大型滑雪度假區。這裡有44條雪道，山腳下是一座小巧的村莊，去哪裡都走路就到。\n\n想在拉普蘭度假，從萊維開始很容易。基蒂萊機場15分鐘可達，世界盃迴轉賽季每年11月在Levi Black開始，村莊邊緣和山的後面都有小屋。走路就能去吃晚餐，開一小段車就能到黑暗的地方看極光。`,
  facts: [
    { label: '北極圈以北', value: '約140公里' },
    { label: '最近機場', value: 'KTT 15分鐘' },
    { label: '雪道', value: '44條' },
    { label: '世界盃迴轉賽', value: '每年11月' },
  ],
  highlights: [
    { title: 'Levitunturi山雪道旁的小屋', body: '走出公寓就是纜車，以及繞著整座山的長距離初級和中級雪道。' },
    { title: '沒有車也方便的村莊', body: '村中心的餐廳、咖啡館和商店彼此都在步行距離內。萊維有60多家餐廳。' },
    { title: '極地活動從村裡出發', body: '哈士奇雪橇、雪上摩托車、馴鹿、極光行程和冰泳，全部從村內的接送點出發。' },
    { title: '15分鐘車程外的黑暗夜空', body: '從村裡開車15分鐘，燈光就被拋在身後。以Levin Iglut為例，它位於山坡上，距離村中心的燈光約10公里。' },
    { title: '夏天在午夜陽光下騎單車', body: '5月下旬至7月中旬，太陽不會落下。纜車仍然運行，也有下坡與越野登山車路線。' },
    { title: '每年11月的世界盃迴轉賽', body: 'FIS高山滑雪世界盃的迴轉賽季在Levi Black雪道揭開序幕。比賽週住宿需求很高，請提早預訂。' },
  ],
  whenToGo: `12月至3月是旺季，夜晚夠暗，適合看極光。雪道從10月起利用儲存的雪陸續開放，哈士奇探險則要等天然積雪足夠後才開始。
8月下旬至10月可以欣賞ruska（秋色）和入秋後的第一批極光，又能避開人潮。
到了5月下旬至7月中旬，太陽整天不落，小屋假期的感覺完全不同。`,
  howToGet: `搭機前往基蒂萊（KTT）。赫爾辛基全年都有航班，冬季還有倫敦、巴黎、阿姆斯特丹、法蘭克福和蘇黎世的直飛航班。
萊維村距機場15公里，可搭巴士、計程車或租車前往。
也可以從赫爾辛基搭夜車到科拉里，從那裡到萊維約1小時。`,
  stayTypes: [
    '躺在床上就能看到極光的玻璃屋和玻璃屋頂別墅。通常入住2–4人。',
    '山上雪道旁的公寓，可住6–10人。有私人桑拿和裝備烘乾室，常有戶外熱水浴缸。',
    'Immeljärvi湖畔的小屋。位於安靜的森林中，距村莊幾分鐘車程。',
    '村中心的公寓。餐廳走路就到，很適合第一次造訪。',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: '更安靜的鄰居，擁有芬蘭最長的雪道。' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '位於烏爾霍·凱科寧國家公園邊緣。' },
    { name: 'Inari', href: '/destinations/inari', blurb: '大湖、薩米文化和黑暗的天空。' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: '山上的玻璃屋。聖誕節和新年期間，許多客人會提前數月、有時甚至一年預訂。' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: '位於萊維山坡。纜車停在門前，從院子就能開始滑雪。' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: '飯店客房和大小不一的公寓，每間都有私人桑拿。距雪道約500公尺。' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: '塔洛瓦拉的設計別墅。禮賓人員24小時待命，也可以預訂廚師到別墅。' },
    { name: '萊維所有住宿', href: HOTEL_SEARCH_FOR('zh-CN').levi, sid: 'destination_levi_all_search', note: '在Trip.com比較萊維所有飯店與木屋。' },
  ],
  transport: [
    { mode: 'plane', label: '從基蒂萊機場(KTT)出發', detail: '全年都有航班從赫爾辛基飛來，冬季還可從倫敦、巴黎、阿姆斯特丹、法蘭克福和蘇黎世直飛。距萊維村15公里，約15分鐘。' },
    { mode: 'bus', label: 'KTT機場巴士', detail: '單程13歐元，約25分鐘。巴士配合航班時間行駛。22點到8點之間，只有事先預訂才會發車。' },
    { mode: 'car', label: '計程車或預訂接送', detail: '到村裡約55–90歐元，各家公司價格不同。請向住宿業者確認是否包含接送。' },
    { mode: 'train', label: '至科拉里的夜班列車', detail: '您可以在VR的夜車上預訂自己的包廂，59歐元起。從科拉里到萊維約1小時。' },
  ],
  carRental: {
    href: CARS_FOR('zh-CN').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: '基蒂萊機場(KTT)取車',
    blurb: '距萊維村15分鐘 · 含冬季輪胎',
  },
  dayPlan: [
    { day: '01', title: '抵達，滑第一趟', body: '班機下午降落在基蒂萊，巴士會載您到村裡。在Zero Point租裝備，趁傍晚前滑一條簡單的雪道。' },
    { day: '02', title: '滑雪一天，晚上洗桑拿', body: '纜車9:30開放。在萊維山頂的Tuikku吃午餐，15:00前下山，再回小屋享受桑拿。睡前別忘了設定極光警報。' },
    { day: '03', title: '哈士奇雪橇之旅和村裡的晚餐', body: '上午參加哈士奇探險，記得及早預訂。下午在村裡度過，晚餐到Ämmilä餐廳吃馴鹿料理。晴朗的夜晚，可以到萊維山頂守候極光。' },
    { day: '04', title: '最後一晚住玻璃屋', body: '開車15分鐘到Utsuvaara，最後一晚住進玻璃屋。白天享受桑拿、好好休息，隔天早上搭早班機返家。' },
  ],
  heroH1: '萊維住宿',
  seoTitle: '萊維住宿，飯店、小木屋與極光玻璃屋',
  seoDescription: '拉普蘭萊維住宿指南。山上的Levin Iglut玻璃屋、村裡的Lapland Hotels與滑入式木屋。聖誕節和新年特別熱門，請及早預訂。距基蒂萊機場15分鐘。',
}

const sv: DestinationBody = {
  tagline: 'En av Finlands största skidorter. Restauranger och safarier finns i byn, och norrskensstugorna ligger en kort bilresa från backarna.',
  description: `Levi ligger i Kittilä kommun, omkring 140 km norr om polcirkeln. En enda lift på 1960-talet har vuxit till en av Finlands största skidorter. Det finns 44 backar, och vid foten av dem ligger en kompakt by där allt är på gångavstånd.\n\nDet är lätt att börja en Lapplandssemester i Levi. Kittilä flygplats ligger 15 minuter bort, världscupens slalomsäsong börjar på Levi Black varje november, och det finns stugor både i utkanten av byn och bakom fjället. Till middagen går du, och för norrskenet räcker det med en kort bilresa ut i mörkret.`,
  facts: [
    { label: 'Norr om polcirkeln', value: 'ca 140 km' },
    { label: 'Närmaste flygplats', value: 'KTT 15 min' },
    { label: 'Nedfarter', value: '44' },
    { label: 'Slalom i världscupen', value: 'Varje november' },
  ],
  highlights: [
    { title: 'Ski in-stugor på Levitunturi', body: 'Från lägenheten kommer du direkt till gondolen och de långa blå och röda nedfarterna som går runt fjället.' },
    { title: 'En by där du inte behöver bil', body: 'I centrum ligger restauranger, kaféer och butiker på gångavstånd från varandra. Levi har över 60 restauranger.' },
    { title: 'Safarierna startar i byn', body: 'Turer med hundspann, snöskoter och renar, norrskensturer och isvaksbad startar alla från upphämtningsplatser inne i byn.' },
    { title: 'Mörk himmel 15 minuter bort', body: 'Kör 15 minuter ut från byn, så har du ljusen bakom dig. Levin Iglut ligger till exempel på en fjällsluttning, omkring 10 km från ljusen i centrum.' },
    { title: 'Sommarcykling i midnattssol', body: 'Från slutet av maj till mitten av juli går solen inte ner. Gondolen är i gång, och det finns leder för både downhill och cross country på mountainbike.' },
    { title: 'Världscupslalom varje november', body: 'Slalomsäsongen i FIS alpina världscup börjar på Levi Black. Under tävlingsveckan är efterfrågan på rum stor, så boka tidigt.' },
  ],
  whenToGo: `Högsäsong är det från december till mars, och då är nätterna mörka nog för norrsken. Från oktober öppnar de första backarna på sparad snö, och hundspannssafarierna börjar när det finns tillräckligt med natursnö.
Från slutet av augusti till oktober ser du höstfärgerna och säsongens första norrsken, utan trängsel.
Mellan slutet av maj och mitten av juli går solen inte ner, och stugsemestern blir en helt annan upplevelse.`,
  howToGet: `Flyg till Kittilä (KTT). Från Helsingfors går det flyg året runt, och på vintern även direkt från London, Paris, Amsterdam, Frankfurt och Zürich.
Levi by ligger 15 km från flygplatsen. Du tar dig dit med buss, taxi eller hyrbil.
Du kan också ta nattåget från Helsingfors till Kolari, ungefär en timme från Levi.`,
  stayTypes: [
    'Igloor och villor med glastak där du ser norrskenet från sängen. Oftast för 2–4 gäster.',
    'Lägenheter vid backen på fjället för 6–10 gäster. Egen bastu, ofta badtunna utomhus och ett torkrum för utrustningen.',
    'Stugor vid sjön Immeljärvi. Lugnt i skogskanten, några minuter med bil från byn.',
    'Lägenheter i byns centrum. Till restaurangerna går du, så de passar bra för ett första besök.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'En lugnare granne med Finlands längsta nedfarter.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'I utkanten av Urho Kekkonens nationalpark.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'En stor sjö, samisk kultur och en mörk himmel.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Glasigloor på fjället. Till jul och nyår bokar många gäster flera månader i förväg, ibland ett år.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'I Levifjällets sluttning. Gondolen stannar vid dörren, och du kan börja åka från gården.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Hotellrum och lägenheter i olika storlekar, alla med egen bastu. Backarna ligger cirka 500 m bort.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Designvillor i Taalovaara. Conciergen finns till hands dygnet runt, och du kan boka en kock till villan.' },
    { name: 'Alla boenden i Levi', href: HOTEL_SEARCH_FOR('sv').levi, sid: 'destination_levi_all_search', note: 'Jämför hotell och stugor i Levi på Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Från Kittilä flygplats (KTT)', detail: 'Flyg från Helsingfors året runt, på vintern även direkt från London, Paris, Amsterdam, Frankfurt och Zürich. Till Levi by är det 15 km, ungefär 15 minuter.' },
    { mode: 'bus', label: 'Flygbussen från KTT', detail: '13 € enkel resa, ungefär 25 minuter. Bussen går i anslutning till flygen. Mellan kl. 22 och 8 går den bara om du har beställt den i förväg.' },
    { mode: 'car', label: 'Taxi eller förbokad transfer', detail: 'Cirka 55–90 € till byn, beroende på bolag. Fråga ditt boende om transfer ingår.' },
    { mode: 'train', label: 'Nattåg till Kolari', detail: 'På VR:s nattåg kan du boka en egen kupé, från 59 €. Från Kolari är det ungefär en timme till Levi.' },
  ],
  carRental: {
    href: CARS_FOR('sv').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Upphämtning på Kittilä flygplats (KTT)',
    blurb: '15 min till Levi by · vinterdäck ingår',
  },
  dayPlan: [
    { day: '01', title: 'Ankomst och första åket', body: 'Flyget landar i Kittilä på eftermiddagen, och bussen tar dig till byn. Hyr utrustning på Zero Point och åk en lätt backe före kvällen.' },
    { day: '02', title: 'En dag i backen och bastu på kvällen', body: 'Liftarna öppnar kl. 9.30. Lunch på Tuikku uppe på Levitoppen, nere igen till kl. 15 och sedan bastu i stugan. Slå på ett norrskenslarm innan du går och lägger dig.' },
    { day: '03', title: 'Huskysafari och middag i byn', body: 'Hundspannssafari på morgonen, boka den i god tid. Eftermiddagen tillbringar du i byn, och till middag blir det ren på restaurang Ämmilä. En klar natt kan du spana efter norrsken från Levitoppen.' },
    { day: '04', title: 'Sista natten i en glasigloo', body: 'Kör 15 minuter till Utsuvaara och tillbringa den sista natten i en glasigloo. Bastu och vila under dagen, sedan ett tidigt flyg hem nästa morgon.' },
  ],
  heroH1: 'Boende i Levi',
  seoTitle: 'Boende i Levi. Hotell, stugor och igloor',
  seoDescription: 'Var du ska bo i Levi, Lappland. Glasigloor på Levin Iglut uppe på fjället, Lapland Hotels i byn och ski-in-stugor. 15 min från Kittilä flygplats.',
}

export default function Levi() {
  return (
    <DestinationPage
      slug="levi"
      name="Levi"
      hero={isSummerSeason() ? 'levi-kesa' : 'levi-talvi'}
      seoKeywords={['levi accommodation', 'levi hotel', 'levi cabin rental', 'levi glass igloo', 'levin iglut', 'levi ski chalet', 'kittilä cabin', 'luxury levi accommodation']}
      body={{ en, fi, de, ja, es, 'pt-BR': ptBR, 'zh-CN': zhCN, ko, fr, it, nl, sv }}
      highlightLinks={{
        0: { base: 'https://laplandskiresorts.com', path: '/resort/levi/' },
        3: { base: 'https://laplandvibes.com', path: '/northern-lights/' },
      }}
    />
  )
}
