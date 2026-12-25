import DestinationPage, { type DestinationBody } from '../components/DestinationPage'
import { HOTEL_SEARCH_FOR, CARS_FOR } from '../lib/affiliate'
import { isSummerSeason } from '../lib/seasonal'

const en: DestinationBody = {
  tagline: 'One of the biggest ski resorts in Finland. Restaurants and safaris are in the village, and the aurora cabins are a short drive from the slopes.',
  description: `Levi is in the municipality of Kittilä, about 140 km north of the Arctic Circle. A single lift in the 1960s grew into one of the biggest ski resorts in Finland. There are 44 slopes and 28 lifts, and at the foot of them is a compact village where everything is within walking distance.

Levi is an easy place to start a Lapland holiday. Kittilä airport is 15 minutes away, the World Cup slalom season starts on Levi Black every November, and there are cabins both at the edge of the village and behind the fell. You can walk to dinner, and a short drive takes you into the dark for the northern lights.`,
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
  description: `Levi sijaitsee Kittilän kunnassa, noin 140 km napapiirin pohjoispuolella. Yhdestä 1960-luvun hissistä kasvoi yksi Suomen suurimmista hiihtokeskuksista. Rinteitä on 44 ja hissejä 28, ja niiden juurella on tiivis kylä, jossa kaikki on kävelymatkan päässä.

Levillä on helppo aloittaa Lapin-loma. Kittilän lentokentälle on 15 minuuttia, alppihiihdon maailmancupin pujottelukausi alkaa Levi Blackissa joka marraskuu, ja mökkejä on sekä kylän laidalla että tunturin takana. Illalliselle pääsee kävellen, ja revontulia varten riittää lyhyt ajomatka pimeään.`,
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
  tagline: 'Eines der größten Skizentren Finnlands mit Restaurants, Safaris und Polarlicht-Hütten wenige Autominuten von den Liften entfernt.',
  description: `Levi liegt in der Gemeinde Kittilä, rund 140 km nördlich des Polarkreises. Aus einem einzigen Lift in den 1960er Jahren ist eines der größten Skizentren Finnlands gewachsen, mit 44 Pisten, 28 Liften und einem kompakten Dorfkern, in dem alles zu Fuß erreichbar ist.

Levi ist ein einfacher Einstieg in Luxusreisen nach Lappland. Der Flughafen Kittilä ist 15 Minuten entfernt, die Slalomsaison des FIS-Weltcups beginnt jedes Jahr im November auf der Levi Black, und Premium-Hütten verteilen sich über die umliegende Fjäll-Landschaft, nah genug für ein Abendessen im Dorf, weit genug für Stille und Polarlicht-Beobachtung bei dunklem Himmel.`,
  facts: [
    { label: 'Nördlich des Polar\u00ADkreises', value: '~140 km' },
    { label: 'Nächster Flughafen', value: 'KTT 15 min' },
    { label: 'Pisten', value: '44' },
    { label: 'Weltcup-Slalom', value: 'Jeden November' },
  ],
  highlights: [
    { title: 'Ski-in-Chalets am Levitunturi', body: 'Chalets an den Hängen des Levifjälls bieten direkten Zugang zur Gondel und zu den langen blauen und roten Abfahrten rund um den Berg.' },
    { title: 'Ein Dorf, in dem Sie kein Auto brauchen', body: 'Restaurants, Cafés und Geschäfte liegen im Zentrum nah beieinander und sind zu Fuß erreichbar. Levi hat mehr als 60 Restaurants.' },
    { title: 'Große Auswahl an Safaris', body: 'Huskys, Schneemobile, Rentier-Schlitten, Polarlicht-Fototouren und Eisloch-Schwimmen starten alle von Abholpunkten im Dorf.' },
    { title: 'Dunkler Himmel, 15 Minuten entfernt', body: 'Fahren Sie 15 Minuten aus dem Dorf hinaus, dann haben Sie die Lichter hinter sich. Levin Iglut zum Beispiel liegt an einem Fjällhang, etwa 10 km von den Lichtern des Zentrums entfernt.' },
    { title: 'Fjällbiken im Sommer und Mitternachtssonne', body: 'Von Ende Mai bis Mitte Juli geht die Sonne nicht unter. Die Gondelbahn fährt, und es gibt Strecken für Downhill und Cross-Country mit dem Mountainbike.' },
    { title: 'Weltcup-Slalom-Auftakt', body: 'Die Slalomsaison des alpinen FIS-Weltcups beginnt auf der Piste Levi Black. In der Rennwoche sind Zimmer gefragt, buchen Sie also früh.' },
  ],
  whenToGo: `Hauptsaison ist von Dezember bis März, dann sind die Nächte dunkel genug für Polarlichter. Ab Oktober öffnen erste Pisten auf eingelagertem Schnee, und Husky-Safaris beginnen, sobald genug Naturschnee liegt.
Von Ende August bis Oktober sehen Sie die Herbstfarben und die ersten Polarlichter, und das ohne Gedränge.
Zwischen Ende Mai und Mitte Juli geht die Sonne nicht unter, und ein Hüttenurlaub fühlt sich ganz anders an.`,
  howToGet: `Fliegen Sie nach Kittilä (KTT). Ab Helsinki gibt es ganzjährig Flüge, im Winter auch Direktflüge aus London, Paris, Amsterdam, Frankfurt und Zürich.
Das Dorf Levi liegt 15 km vom Flughafen entfernt. Sie erreichen es mit Bus, Taxi oder Mietwagen.
Sie können auch den Nachtzug von Helsinki nach Kolari nehmen. Von dort ist es etwa eine Stunde bis Levi.`,
  stayTypes: [
    'Polarlicht-Glasvillen, Schlafzimmer mit Glasdach und Blick auf den Himmel von Horizont zu Horizont, meist für 2–4 Gäste.',
    'Ski-in-Chalets am Fjäll, 6–10 Gäste, eigene Sauna, oft mit Außenwhirlpool und Trockenraum.',
    'Blockhütten am Immeljärvi-See, ruhigere Waldlage, wenige Minuten Fahrt vom Dorf.',
    'Designer-Apartments im Dorfkern, Restaurants zu Fuß erreichbar, gut für Erstbesucher in Lappland.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Der ruhigere Nachbar mit den längsten Skipisten Finnlands.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Tor zur Wildnis des Urho-Kekkonen-Nationalparks.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Abgelegener See, Sámi-Kultur und der Himmel des hohen Nordens.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Glasiglus auf dem Fjäll. Für Weihnachten und Neujahr buchen viele Gäste Monate, manchmal ein Jahr im Voraus.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'Am Hang des Levifjälls: Die Gondel hält vor der Tür, Skifahren beginnt im Hof.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Zimmer und Apartments in Levi, jedes mit eigener Sauna, rund 500 m von den Pisten.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Designvillen in Taalovaara bei Levi, mit Concierge rund um die Uhr und Privatkoch auf Wunsch.' },
    { name: 'Alle Levi-Unterkünfte', href: HOTEL_SEARCH_FOR('de').levi, sid: 'destination_levi_all_search', note: 'Vergleichen Sie Levi-Hotels und Chalets bei Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ab Flughafen Kittilä (KTT)', detail: 'Flüge ab Helsinki das ganze Jahr, im Winter auch direkt aus London, Paris, Amsterdam, Frankfurt und Zürich. Bis ins Dorf Levi sind es 15 km, etwa 15 Minuten.' },
    { mode: 'bus', label: 'KTT-Flughafenbus', detail: '13 € für die einfache Fahrt, etwa 25 Minuten. Der Bus fährt passend zu den Flügen. Zwischen 22 und 8 Uhr fährt er nur, wenn Sie ihn vorher bestellt haben.' },
    { mode: 'car', label: 'Taxi oder vorgebuchter Transfer', detail: 'Etwa 55–90 € bis ins Dorf, je nach Anbieter. Fragen Sie in Ihrer Unterkunft nach, ob ein Transfer inbegriffen ist.' },
    { mode: 'train', label: 'Nachtzug nach Kolari', detail: 'VR verkauft im Nachtzug ganze Abteile, ab 59 €. Von Kolari ist es etwa eine Stunde bis Levi. Eine schöne Art, im Winter zu reisen.' },
  ],
  carRental: {
    href: CARS_FOR('de').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Abholung am Flughafen Kittilä (KTT)',
    blurb: '15 min bis ins Dorf Levi · Winterreifen inklusive',
  },
  dayPlan: [
    { day: '01', title: 'Ankunft · auspacken · kurze Abfahrt', body: 'Landung in KTT am Nachmittag, Transfer ins Dorf, Verleih bei Zero Point. Eine leichte Abfahrt vor Sonnenuntergang, um Ausrüstung und Beine zu testen.' },
    { day: '02', title: 'Voller Skitag · Abendsauna', body: 'Die Lifte öffnen um 09:30 Uhr. Mittagessen im Tuikku auf dem Gipfel von Levi, bis 15:00 Uhr wieder unten, danach Sauna in der Hütte. Schalten Sie vor dem Schlafengehen einen Polarlicht-Alarm ein.' },
    { day: '03', title: 'Husky-Safari + Abendessen im Dorf', body: 'Morgens eine Husky-Safari, die Sie rechtzeitig buchen sollten. Der Nachmittag gehört dem Dorf, zum Abendessen gibt es Rentier im Restaurant Ämmilä. In einer klaren Nacht halten Sie auf dem Gipfel von Levi nach Polarlichtern Ausschau.' },
    { day: '04', title: 'Nacht in der Polarlicht-Hütte · ruhiger Tag', body: 'Fahren Sie 15 Minuten nach Utsuvaara und verbringen Sie die letzte Nacht in einem Glasiglu. Tagsüber Sauna und Ausruhen, am nächsten Morgen geht es mit einem frühen Flug nach Hause.' },
  ],
  heroH1: 'Levi-Unterkünfte',
  seoTitle: 'Levi-Unterkünfte. Hotels, Hütten & Iglus',
  seoDescription: 'Wo Sie in Levi übernachten. Glasiglus von Levin Iglut am Fjäll, Lapland Hotels im Ortskern und Pisten-Chalets. 15 min vom Flughafen Kittilä.',
}

const ko: DestinationBody = {
  tagline: '리프트에서 가까운 거리에 레스토랑, 사파리, 오로라 캐빈이 어우러진, 핀란드에서 손꼽히는 스키 리조트.',
  description: `레비는 키틸래에 있으며 북극권 경계선에서 약 140km 북쪽입니다. 1960년대에 리프트 하나로 시작해 지금은 슬로프 44개, 리프트 28기를 갖춘 핀란드에서 손꼽히는 스키 리조트가 되었습니다. 마을 중심은 아담해서 걸어서 다닐 수 있습니다.

라플란드 럭셔리 여행을 시작하기 쉬운 곳입니다. 키틸래 공항까지 15분이면 가고, FIS 월드컵 회전 시즌이 매년 11월 Levi Black에서 개막합니다. 프리미엄 캐빈은 주변 산자락에 흩어져 있어, 마을에서 저녁을 먹을 만큼 가까우면서도 조용하고 어두운 하늘에서 오로라를 볼 수 있습니다.`,
  facts: [
    { label: '북극권 북쪽', value: '약 140km' },
    { label: '가장 가까운 공항', value: 'KTT 15분' },
    { label: '슬로프', value: '44개' },
    { label: '월드컵 슬랄롬', value: '매년 11월' },
  ],
  highlights: [
    { title: 'Levitunturi 스키 인 캐빈', body: '레비산 비탈에 자리한 샬레는 곤돌라와 산을 둘러싼 긴 초·중급 코스로 바로 연결됩니다.' },
    { title: '차가 필요 없는 마을', body: '중심부에는 레스토랑과 카페, 상점이 서로 걸어서 갈 수 있는 거리에 모여 있습니다. 레비에는 레스토랑이 60곳 넘게 있습니다.' },
    { title: '다양한 사파리', body: '허스키, 스노모빌, 순록 썰매, 오로라 사진 투어, 얼음 구멍 입수까지 모두 마을 안 픽업 포인트에서 출발합니다.' },
    { title: '15분 거리의 어두운 밤하늘', body: '마을에서 차로 15분만 나가면 불빛을 벗어납니다. 예를 들어 Levin Iglut은 중심부 불빛에서 약 10km 떨어진 산비탈에 있습니다.' },
    { title: '여름 산악자전거와 백야', body: '5월 말부터 7월 중순까지는 해가 지지 않습니다. 곤돌라가 운행하고, 다운힐과 크로스컨트리 산악자전거 코스가 있습니다.' },
    { title: '월드컵 슬랄롬 개막', body: 'FIS 알파인 스키 월드컵의 슬랄롬 시즌이 Levi Black 슬로프에서 시작됩니다. 대회 주간에는 객실 수요가 많으니 일찍 예약하세요.' },
  ],
  whenToGo: `성수기는 12월부터 3월까지로, 오로라를 보기 좋은 어두운 밤이 이어집니다. 슬로프는 저장해 둔 눈으로 10월부터 열리고, 허스키 사파리는 자연설이 충분히 쌓이면 시작됩니다.
8월 말부터 10월까지는 인파 없이 단풍과 첫 오로라를 볼 수 있습니다.
해가 지지 않는 5월 말부터 7월 중순까지는 캐빈 휴가의 느낌이 전혀 다릅니다.`,
  howToGet: `키틸래(KTT)로 가는 항공편을 이용하세요. 헬싱키에서는 연중 운항하고, 겨울에는 런던, 파리, 암스테르담, 프랑크푸르트, 취리히에서도 직항편이 있습니다.
레비 마을은 공항에서 15km 거리이며, 버스나 택시, 렌터카로 갈 수 있습니다.
헬싱키에서 콜라리(Kolari)까지 야간열차를 타는 방법도 있습니다. 콜라리에서 레비까지는 약 1시간입니다.`,
  stayTypes: [
    '오로라 글래스 빌라. 지평선에서 지평선까지 하늘을 담는 유리 천장 침실, 보통 2–4인용입니다.',
    '산 위의 스키 인 샬레. 6–10인용, 전용 사우나. 야외 핫텁과 스키 장비 건조실을 갖춘 곳도 많습니다.',
    'Immeljärvi 호숫가 통나무 캐빈. 더 조용하고 숲에 둘러싸인 위치로, 마을에서 차로 몇 분 거리입니다.',
    '마을 중심부 디자이너 아파트. 레스토랑까지 도보, 라플란드를 처음 찾는 분께 권합니다.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: '핀란드에서 가장 긴 슬로프가 있는, 더 조용한 이웃 지역.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '우르호 케코넨 국립공원의 야생으로 이어지는 관문.' },
    { name: 'Inari', href: '/destinations/inari', blurb: '외딴 호수, 사미 유산, 그리고 극북의 하늘.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: '산자락의 글래스 이글루. 크리스마스와 새해 숙박은 몇 달 전, 때로는 1년 전에 예약하는 손님이 많습니다.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: '레비산 비탈에 위치. 곤돌라가 문 앞에 서고, 마당에서 바로 스키를 탈 수 있습니다.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: '레비의 객실과 다양한 크기의 아파트. 전 객실 전용 사우나, 슬로프까지 약 500m.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: '레비 탈로바라의 디자인 빌라. 24시간 컨시어지가 있고, 요청하면 전속 셰프도 부를 수 있습니다.' },
    { name: '레비 전체 숙소', href: HOTEL_SEARCH_FOR('ko').levi, sid: 'destination_levi_all_search', note: 'Trip.com에서 레비의 모든 호텔과 샬레를 한 번에 비교하세요.' },
  ],
  transport: [
    { mode: 'plane', label: '키틸래 공항(KTT)에서', detail: '헬싱키 노선은 연중 운항하고, 겨울에는 런던, 파리, 암스테르담, 프랑크푸르트, 취리히에서도 직항편이 있습니다. 레비 마을까지는 15km로 약 15분 걸립니다.' },
    { mode: 'bus', label: 'KTT 공항버스', detail: '편도 13€, 약 25분 걸립니다. 버스는 항공편 시간에 맞춰 운행합니다. 밤 10시부터 아침 8시까지는 미리 예약한 경우에만 운행합니다.' },
    { mode: 'car', label: '택시 또는 사전 예약 트랜스퍼', detail: '마을까지 업체에 따라 약 55–90€입니다. 숙소 요금에 트랜스퍼가 포함되는지 문의하세요.' },
    { mode: 'train', label: '콜라리행 야간열차', detail: 'VR은 야간열차 객실을 한 칸 단위로 판매하며, 요금은 59€부터입니다. 콜라리에서 레비까지는 약 1시간 걸립니다. 겨울에 타기 좋은 아름다운 여정입니다.' },
  ],
  carRental: {
    href: CARS_FOR('ko').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: '키틸래 공항(KTT)에서 차량 수령',
    blurb: '레비 마을까지 15분 · 겨울용 타이어 포함',
  },
  dayPlan: [
    { day: '01', title: '도착 · 짐 정리 · 가벼운 활강', body: '오후에 KTT 도착, 마을로 트랜스퍼, Zero Point에서 장비를 빌리세요. 해가 지기 전 쉬운 코스 한 번으로 컨디션과 장비를 점검합니다.' },
    { day: '02', title: '하루 종일 스키 · 저녁 사우나', body: '리프트는 오전 9시 30분에 운행을 시작합니다. 레비 정상의 Tuikku에서 점심을 먹고, 오후 3시까지 내려와 캐빈에서 사우나를 즐기세요. 잠자리에 들기 전에 오로라 알림을 켜 두세요.' },
    { day: '03', title: '허스키 사파리 + 마을 디너', body: '오전에는 허스키 사파리를 합니다. 여유 있게 미리 예약해 두세요. 오후는 마을에서 보내고, 저녁에는 레스토랑 Ämmilä에서 순록 요리를 맛봅니다. 맑은 밤이면 레비 정상에서 오로라를 기다려 보세요.' },
    { day: '04', title: '오로라 캐빈의 밤 · 여유로운 하루', body: '차로 15분 거리의 Utsuvaara로 이동해 마지막 밤을 글래스 이글루에서 보냅니다. 낮에는 사우나를 하며 쉬고, 다음 날 아침 이른 항공편으로 돌아갑니다.' },
  ],
  heroH1: '레비 숙박',
  seoTitle: '레비 숙박 | 호텔, 캐빈, 이글루',
  seoDescription: '레비에서 어디에 묵을까. 산자락의 Levin Iglut 글래스 이글루, 마을 안의 Lapland Hotels, 슬로프 옆 스키 인 샬레. 키틸래 공항에서 15분.',
}

const fr: DestinationBody = {
  tagline: "L'une des plus grandes stations de ski de Finlande, avec restaurants, safaris et chalets pour voir les aurores à quelques minutes des remontées.",
  description: `Levi se situe dans la commune de Kittilä, à environ 140 km au nord du cercle polaire arctique. Partie d'une seule remontée dans les années 1960, la station est devenue l'une des plus grandes du pays, avec 44 pistes, 28 remontées et un cœur de village compact, qui se parcourt à pied.

C'est une porte d'entrée facile vers la Laponie haut de gamme. L'aéroport de Kittilä est à 15 minutes, la saison de slalom de la Coupe du monde FIS s'ouvre chaque novembre sur Levi Black, et les chalets premium se dispersent dans le paysage de fjälls environnant, assez près du village pour y dîner, assez loin pour le silence et l'observation des aurores sous un ciel noir.`,
  facts: [
    { label: 'Au nord du cercle polaire', value: '~140 km' },
    { label: 'Aéroport le plus proche', value: 'KTT 15 min' },
    { label: 'Pistes', value: '44' },
    { label: 'Slalom de Coupe du monde', value: 'Chaque novembre' },
  ],
  highlights: [
    { title: 'Chalets skis aux pieds sur le Levitunturi', body: 'Les chalets posés sur les flancs du Levifjäll donnent un accès direct à la télécabine et aux longues pistes bleues et rouges qui ceinturent la montagne.' },
    { title: 'Un village où l\'on se passe de voiture', body: 'Dans le centre, restaurants, cafés et boutiques se rejoignent à pied. Levi compte plus de 60 restaurants.' },
    { title: 'Grand choix de safaris', body: 'Safaris en traîneau à chiens ou à rennes, motoneige, sorties photo d\'aurores et baignade dans un trou de glace, tout part du village même.' },
    { title: 'Un ciel noir à 15 minutes', body: 'En 15 minutes de voiture, vous laissez les lumières du village derrière vous. Levin Iglut, par exemple, se trouve à flanc de fjäll, à environ 10 km du centre et de ses lumières.' },
    { title: 'VTT de fjäll et soleil de minuit', body: 'De fin mai à la mi-juillet, le soleil ne se couche pas. La télécabine fonctionne, et il y a des parcours de VTT pour la descente et le cross-country.' },
    { title: 'Ouverture du slalom de Coupe du monde', body: 'C\'est sur la piste Levi Black que commence la saison de slalom de la Coupe du monde FIS de ski alpin. Pendant la semaine de course, les chambres sont très demandées, alors réservez tôt.' },
  ],
  whenToGo: `La haute saison va de décembre à mars, avec des nuits assez sombres pour voir les aurores. Dès octobre, des pistes ouvrent sur de la neige stockée. Les safaris en traîneau de huskies commencent quand il y a assez de neige naturelle.
De fin août à octobre, vous voyez les couleurs d'automne et les premières aurores, sans la foule.
Entre fin mai et mi-juillet, le soleil ne se couche pas et les vacances en chalet prennent une tout autre allure.`,
  howToGet: `Prenez l'avion pour Kittilä (KTT). Il y a des vols depuis Helsinki toute l'année et, en hiver, aussi des vols directs depuis Londres, Paris, Amsterdam, Francfort et Zurich.
Le village de Levi est à 15 km de l'aéroport. Vous y allez en bus, en taxi ou en voiture de location.
Vous pouvez aussi prendre le train de nuit d'Helsinki à Kolari, à environ une heure de Levi.`,
  stayTypes: [
    'Villas aurores en verre, chambres à toit de verre avec vue sur tout le ciel, généralement 2 à 4 voyageurs.',
    'Chalets skis aux pieds sur le fjäll, 6 à 10 voyageurs, sauna privatif, souvent bain nordique extérieur et local de séchage.',
    'Chalets en rondins au bord du lac Immeljärvi, cadre forestier plus calme, à quelques minutes en voiture du village.',
    'Appartements design au cœur du village, restaurants à pied, parfaits pour une première fois en Laponie.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Un voisin plus calme, avec les plus longues pistes de Finlande.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porte de la nature sauvage du parc national Urho Kekkonen.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Lac reculé, héritage sámi et ciels du Grand Nord.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Igloos de verre sur le fjäll. Pour Noël et le Nouvel An, beaucoup de clients réservent des mois à l\'avance, parfois un an.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'Sur les pentes du fjäll de Levi : télécabine devant la porte et ski dès la cour.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Chambres et appartements à Levi, chacun avec son sauna privé, à environ 500 m des pistes.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Villas design à Taalovaara, Levi, avec conciergerie 24 h/24 et chef privé sur demande.' },
    { name: 'Tous les hébergements de Levi', href: HOTEL_SEARCH_FOR('fr').levi, sid: 'destination_levi_all_search', note: 'Comparez tous les hôtels et chalets de Levi sur Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: "Depuis l'aéroport de Kittilä (KTT)", detail: 'Vols depuis Helsinki toute l\'année et, en hiver, aussi des vols directs depuis Londres, Paris, Amsterdam, Francfort et Zurich. Le village de Levi est à 15 km, soit environ 15 minutes.' },
    { mode: 'bus', label: 'Bus aéroport KTT', detail: '13 € l\'aller, environ 25 minutes. Le bus circule selon l\'horaire des vols. Entre 22 h et 8 h, il ne roule que si vous l\'avez réservé à l\'avance.' },
    { mode: 'car', label: 'Taxi ou transfert pré-réservé', detail: 'Environ 55 à 90 € jusqu\'au village, selon la compagnie. Demandez à votre hébergement si un transfert est compris.' },
    { mode: 'train', label: 'Train de nuit vers Kolari', detail: 'VR vend des cabines entières dans le train de nuit, à partir de 59 €. De Kolari, comptez environ une heure jusqu\'à Levi. Une belle façon de voyager en hiver.' },
  ],
  carRental: {
    href: CARS_FOR('fr').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Prise en charge à l\'aéroport de Kittilä (KTT)',
    blurb: '15 min jusqu\'au village de Levi · pneus hiver compris',
  },
  dayPlan: [
    { day: '01', title: 'Arrivée · installation · descente courte', body: 'Atterrissage à KTT en milieu d\'après-midi, transfert au village, location chez Zero Point. Une piste facile avant le coucher du soleil pour tester matériel et jambes.' },
    { day: '02', title: 'Journée ski complète · sauna en soirée', body: 'Les remontées ouvrent à 9 h 30. Déjeuner au Tuikku, au sommet de Levi, retour en bas pour 15 h et sauna au chalet. Activez une alerte aurores avant d\'aller vous coucher.' },
    { day: '03', title: 'Safari en traîneau de huskies + dîner au village', body: 'Safari en traîneau de huskies le matin, à réserver bien à l\'avance. Après-midi au village, puis du renne pour le dîner au restaurant Ämmilä. Par nuit claire, guettez les aurores depuis le sommet de Levi.' },
    { day: '04', title: 'Nuit en chalet aurores · journée tranquille', body: 'Roulez 15 minutes jusqu\'à Utsuvaara et passez la dernière nuit dans un igloo de verre. Sauna et repos dans la journée, puis un vol matinal pour rentrer le lendemain.' },
  ],
  heroH1: 'Hébergements à Levi',
  seoTitle: 'Hébergements à Levi. Hôtels et igloos',
  seoDescription: "Où loger à Levi. Igloos de verre de Levin Iglut sur le fjäll, Lapland Hotels au village et chalets ski-in. À 15 min de l'aéroport de Kittilä.",
}

const it: DestinationBody = {
  tagline: 'Una delle più grandi stazioni sciistiche della Finlandia, con ristoranti, safari e chalet per vedere l\'aurora a pochi minuti dagli impianti.',
  description: `Levi si trova nel comune di Kittilä, circa 140 km a nord del Circolo Polare. Nata con un solo impianto negli anni Sessanta, è diventata una delle più grandi stazioni sciistiche del Paese, con 44 piste, 28 impianti e un centro compatto che si gira a piedi.

È un modo semplice per scoprire il turismo di lusso in Lapponia. L'aeroporto di Kittilä è a 15 minuti, la stagione dello slalom della Coppa del Mondo FIS si apre ogni novembre sulla Levi Black e gli chalet premium sono sparsi nel paesaggio dei fjäll, abbastanza vicini al paese per cenare, abbastanza lontani per il silenzio e per vedere l'aurora sotto un cielo scuro.`,
  facts: [
    { label: 'A nord del Circolo Polare', value: '~140 km' },
    { label: 'Aeroporto più vicino', value: 'KTT 15 min' },
    { label: 'Piste', value: '44' },
    { label: 'Slalom di Coppa del Mondo', value: 'Ogni novembre' },
  ],
  highlights: [
    { title: 'Chalet sulle piste del Levitunturi', body: 'Gli chalet sui pendii del Levifjäll consentono l\'accesso diretto alla cabinovia e alle lunghe piste blu e rosse che circondano la montagna.' },
    { title: 'Un paese dove l\'auto non serve', body: 'In centro ci si sposta a piedi tra ristoranti, caffè e negozi. Levi ha più di 60 ristoranti.' },
    { title: 'Grande scelta di safari', body: 'Husky, motoslitte, slitte trainate da renne, tour fotografici dell\'aurora e bagni nell\'acqua ghiacciata partono tutti da punti di raccolta in paese.' },
    { title: 'Cielo buio a 15 minuti', body: 'Bastano 15 minuti d\'auto e le luci del paese restano alle spalle. Levin Iglut, per esempio, si trova sul pendio di un fjäll, a circa 10 km dalle luci del centro.' },
    { title: 'Mountain bike sul fjäll e sole di mezzanotte', body: 'Da fine maggio a metà luglio il sole non tramonta. La cabinovia è in funzione e ci sono percorsi per mountain bike, sia downhill sia cross-country.' },
    { title: 'Inaugurazione dello slalom di Coppa del Mondo', body: 'La stagione di slalom della Coppa del Mondo FIS di sci alpino comincia sulla pista Levi Black. Nella settimana delle gare le camere sono molto richieste, quindi prenoti presto.' },
  ],
  whenToGo: `Da dicembre a marzo è alta stagione, con notti abbastanza buie per vedere l'aurora. Le piste aprono da ottobre con la neve conservata dall'inverno precedente, e i safari con gli husky cominciano quando c'è abbastanza neve naturale.
Tra fine agosto e ottobre si vedono i colori dell'autunno e le prime aurore, senza folla.
Da fine maggio a metà luglio il sole non tramonta, e una vacanza in chalet è tutta un'altra cosa.`,
  howToGet: `Si vola su Kittilä (KTT). Da Helsinki ci sono voli tutto l'anno, e in inverno ce ne sono di diretti anche da Londra, Parigi, Amsterdam, Francoforte e Zurigo.
Il paese di Levi è a 15 km dall'aeroporto. Ci si arriva in bus, in taxi o con un'auto a noleggio.
Da Helsinki si può prendere anche il treno notturno per Kolari, a circa un'ora da Levi.`,
  stayTypes: [
    'Ville aurora in vetro, camere con tetto vetrato e vista su tutto il cielo, in genere per 2–4 ospiti.',
    'Chalet sulle piste del fjäll, 6–10 ospiti, sauna privata, spesso vasca esterna e locale asciugatura attrezzature.',
    'Chalet in tronchi sul lago Immeljärvi, contesto più tranquillo, immerso nel bosco, a pochi minuti d\'auto dal paese.',
    'Appartamenti di design nel cuore del paese, ristoranti a piedi, ideali per chi visita la Lapponia per la prima volta.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Un vicino più tranquillo, con le piste più lunghe della Finlandia.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porta verso il parco nazionale Urho Kekkonen e la sua natura selvaggia.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Lago remoto, eredità sámi e cieli del profondo Nord.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Igloo di vetro sul fjäll. Per Natale e Capodanno molti ospiti prenotano con mesi di anticipo, a volte un anno prima.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'Sulle pendici del fjäll di Levi: cabinovia davanti alla porta e sci dal cortile.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Camere e appartamenti a Levi, ciascuno con sauna privata, a circa 500 m dalle piste.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Ville di design a Taalovaara, Levi, con concierge 24 ore su 24 e chef privato su richiesta.' },
    { name: 'Tutti gli alloggi di Levi', href: HOTEL_SEARCH_FOR('it').levi, sid: 'destination_levi_all_search', note: 'Confronti tutti gli hotel e gli chalet di Levi su Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Dall\'aeroporto di Kittilä (KTT)', detail: 'Voli da Helsinki tutto l\'anno, in inverno anche diretti da Londra, Parigi, Amsterdam, Francoforte e Zurigo. Il paese di Levi è a 15 km, circa 15 minuti.' },
    { mode: 'bus', label: 'Bus aeroporto KTT', detail: '13 € sola andata, circa 25 minuti. Il bus segue gli orari dei voli. Tra le 22 e le 8 viaggia solo se lo ha prenotato in anticipo.' },
    { mode: 'car', label: 'Taxi o transfer su prenotazione', detail: 'Circa 55–90 € fino al paese, a seconda della compagnia. Chieda alla struttura se il transfer è incluso.' },
    { mode: 'train', label: 'Treno notturno per Kolari', detail: 'VR vende cabine intere sul treno notturno, a partire da 59 €. Da Kolari a Levi ci vuole circa un\'ora. È un bel modo di viaggiare in inverno.' },
  ],
  carRental: {
    href: CARS_FOR('it').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Ritiro all\'aeroporto di Kittilä (KTT)',
    blurb: '15 min fino al paese di Levi · pneumatici invernali inclusi',
  },
  dayPlan: [
    { day: '01', title: 'Arrivo · sistemazione · sciata breve', body: 'Atterraggio a KTT nel pomeriggio, transfer in paese, ritiro dell\'attrezzatura allo Zero Point. Una pista facile prima del tramonto per provare sci e gambe.' },
    { day: '02', title: 'Giornata piena di sci · sauna serale', body: 'Gli impianti aprono alle 9:30. Pranzo al Tuikku, in cima a Levi, discesa entro le 15 e sauna nello chalet. Prima di andare a letto imposti un avviso per l\'aurora.' },
    { day: '03', title: 'Safari con husky + cena in paese', body: 'Al mattino safari con gli husky, da prenotare con largo anticipo. Pomeriggio in paese e renna per cena al ristorante Ämmilä. Se la notte è serena, si può cercare l\'aurora dalla cima di Levi.' },
    { day: '04', title: 'Notte in chalet aurora · giornata leggera', body: 'In 15 minuti d\'auto si arriva a Utsuvaara, dove passare l\'ultima notte in un igloo di vetro. Di giorno sauna e riposo, la mattina dopo volo di rientro di buon\'ora.' },
  ],
  heroH1: 'Alloggi a Levi',
  seoTitle: 'Alloggi a Levi. Hotel, chalet e igloo',
  seoDescription: "Dove soggiornare a Levi. Igloo di vetro di Levin Iglut sul fjäll, Lapland Hotels in paese e chalet ski-in. A 15 min dall'aeroporto di Kittilä.",
}

const nl: DestinationBody = {
  tagline: 'Een van de grootste skigebieden van Finland, met restaurants, safari\'s en huisjes om het noorderlicht te zien op korte afstand van de liften.',
  description: `Levi ligt in de gemeente Kittilä, ongeveer 140 km ten noorden van de poolcirkel. Van één lift in de jaren zestig groeide het uit tot een van de grootste skigebieden van Finland, met 44 pistes, 28 liften en een compact centrum waar alles op loopafstand ligt.

Levi is een makkelijk startpunt voor een luxe reis door Lapland. De luchthaven van Kittilä ligt op 15 minuten, het slalomseizoen van de FIS-wereldbeker begint elk jaar in november op de Levi Black, en luxe huisjes liggen verspreid in het fjälllandschap eromheen, dicht genoeg bij het dorp om er te eten, ver genoeg voor stilte en noorderlicht onder een donkere hemel.`,
  facts: [
    { label: 'Ten noorden van de poolcirkel', value: '~140 km' },
    { label: 'Dichtst\u00ADbij\u00ADzijnde luchthaven', value: 'KTT 15 min' },
    { label: 'Pistes', value: '44' },
    { label: 'Wereldbeker\u00ADslalom', value: 'Elke november' },
  ],
  highlights: [
    { title: 'Ski-in huisjes op de Levitunturi', body: 'Chalets op de hellingen van de Levifjäll geven directe toegang tot de gondel en de lange blauwe en rode pistes rond de berg.' },
    { title: 'Een dorp waar u geen auto nodig hebt', body: 'In het centrum liggen restaurants, cafés en winkels op loopafstand van elkaar. Levi telt meer dan 60 restaurants.' },
    { title: 'Volledig safari-aanbod', body: 'Husky\'s, sneeuwscooters, rendiersleden, noorderlichtfotografietours en ijszwemmen vertrekken allemaal vanaf ophaalpunten in het dorp.' },
    { title: 'Donkere hemel op 15 minuten rijden', body: 'Rijd 15 minuten het dorp uit en u laat de lichten achter u. Levin Iglut ligt bijvoorbeeld op een fjällhelling, ongeveer 10 km van de lichten van het centrum.' },
    { title: 'Mountainbiken in de zomer en middernachtzon', body: 'Van eind mei tot half juli gaat de zon niet onder. De gondel draait en er zijn mountainbikeroutes voor downhill en crosscountry.' },
    { title: 'Opening van de wereldbekerslalom', body: 'Op Levi Black begint het slalomseizoen van de FIS-wereldbeker alpineskiën. In de wedstrijdweek is er veel vraag naar kamers, dus boek op tijd.' },
  ],
  whenToGo: `Het hoogseizoen loopt van december tot en met maart, met nachten die donker genoeg zijn voor het noorderlicht. Vanaf oktober gaan de eerste pistes open met opgeslagen sneeuw, en de huskysafari's beginnen zodra er genoeg natuursneeuw ligt.
Van eind augustus tot in oktober ziet u de herfstkleuren en het eerste noorderlicht, zonder de drukte.
Tussen eind mei en half juli gaat de zon niet onder. Een vakantie in een huisje voelt dan heel anders.`,
  howToGet: `Vlieg naar Kittilä (KTT). Vanuit Helsinki zijn er het hele jaar vluchten, en in de winter vliegt u ook rechtstreeks vanuit Londen, Parijs, Amsterdam, Frankfurt en Zürich.
Het dorp Levi ligt 15 km van de luchthaven. U komt er met de bus, een taxi of een huurauto.
U kunt ook de nachttrein van Helsinki naar Kolari nemen, ongeveer een uur van Levi.`,
  stayTypes: [
    'Glazen noorderlichtvilla\'s, slaapkamers met een glazen dak en vrij zicht op de hele hemel, doorgaans voor 2–4 gasten.',
    'Ski-in chalets op de fjäll, 6–10 gasten, eigen sauna, vaak met een hottub buiten en een droogruimte voor materiaal.',
    'Blokhutten aan het Immeljärvi-meer, rustiger, in het bos, op enkele minuten rijden van het dorp.',
    'Designer-appartementen in de dorpskern, restaurants op loopafstand, ideaal voor wie voor het eerst naar Lapland komt.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Een rustigere buur met de langste pistes van Finland.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Poort naar de wildernis van het nationaal park Urho Kekkonen.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Afgelegen meer, Sámi-erfgoed en de hemel van het hoge noorden.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Glazen iglo\'s op de fjäll. Voor Kerst en Nieuwjaar boeken veel gasten maanden vooruit, soms zelfs een jaar.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'Op de helling van de Levi-fjäll: de gondel stopt voor de deur en skiën begint op het erf.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Kamers en appartementen in Levi, elk met eigen sauna, op ongeveer 500 m van de pistes.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Designvilla\'s in Taalovaara bij Levi, met 24/7 conciërge en op verzoek een privékok.' },
    { name: 'Alle Levi-accommodaties', href: HOTEL_SEARCH_FOR('nl').levi, sid: 'destination_levi_all_search', note: 'Vergelijk alle Levi-hotels en chalets op Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Vanaf luchthaven Kittilä (KTT)', detail: 'Het hele jaar vluchten vanuit Helsinki, in de winter ook rechtstreeks vanuit Londen, Parijs, Amsterdam, Frankfurt en Zürich. Het dorp Levi ligt op 15 km, ongeveer 15 minuten.' },
    { mode: 'bus', label: 'KTT-luchthavenbus', detail: '€ 13 enkele reis, ongeveer 25 minuten. De bus rijdt op de tijden van de vluchten. Tussen 22.00 en 8.00 uur rijdt hij alleen als u hem vooraf hebt besteld.' },
    { mode: 'car', label: 'Taxi of vooraf geboekte transfer', detail: 'Ongeveer € 55–90 naar het dorp, afhankelijk van het bedrijf. Vraag bij uw accommodatie na of een transfer is inbegrepen.' },
    { mode: 'train', label: 'Nachttrein naar Kolari', detail: 'VR verkoopt hele slaapcabines in de nachttrein, vanaf € 59. Vanaf Kolari is het ongeveer een uur naar Levi. Een mooie manier om in de winter te reizen.' },
  ],
  carRental: {
    href: CARS_FOR('nl').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Ophalen op luchthaven Kittilä (KTT)',
    blurb: '15 min naar het dorp Levi · winterbanden inbegrepen',
  },
  dayPlan: [
    { day: '01', title: 'Aankomst · installeren · korte afdaling', body: 'Land in de namiddag op KTT, transfer naar het dorp, materiaal halen bij Zero Point. Eén makkelijke piste voor zonsondergang om materiaal en benen te testen.' },
    { day: '02', title: 'Volle skidag · saunaavond', body: 'De liften gaan om 09:30 uur open. Lunch bij Tuikku op de top van Levi, om 15:00 uur weer beneden en dan de sauna in het huisje. Zet een noorderlichtalarm aan voordat u gaat slapen.' },
    { day: '03', title: 'Huskysafari + diner in het dorp', body: '\'s Ochtends een huskysafari, die u het best ruim van tevoren boekt. De middag in het dorp en \'s avonds rendier bij restaurant Ämmilä. Kijk in een heldere nacht vanaf de top van Levi uit naar het noorderlicht.' },
    { day: '04', title: 'Nacht in een noorderlichthuisje · rustige dag', body: 'Rijd in 15 minuten naar Utsuvaara en breng de laatste nacht door in een glazen iglo. Overdag sauna en rust, de volgende ochtend een vroege vlucht naar huis.' },
  ],
  heroH1: 'Levi-accommodatie',
  seoTitle: 'Levi-accommodatie. Hotels, hutten en iglo\'s',
  seoDescription: "Waar te verblijven in Levi. Glasiglo's van Levin Iglut op het fjäll, Lapland Hotels in het dorp en ski-in chalets. 15 min van luchthaven Kittilä.",
}

const ja: DestinationBody = {
  tagline: 'リフトからわずかな距離にレストラン、サファリ、オーロラキャビンが集まる、フィンランド有数のスキーリゾートです。',
  description: `レヴィは北極圏の境界線から約140km北、キッティラにあります。1960年代に1基のリフトから始まり、いまではコース44本、リフト28基のフィンランド有数のスキーリゾートになりました。村の中心はコンパクトで、歩いて回れます。

ラップランドの上質な旅を気軽に始められる場所です。キッティラ空港まで15分、FISワールドカップのスラロームは毎年11月にLevi Blackで開幕します。プレミアムな宿は周囲のフェルに点在しています。村へ夕食に出かけられる近さでありながら、静けさと暗い空のオーロラを楽しめます。`,
  facts: [
    { label: '北極圏から北へ', value: '約140km' },
    { label: '最寄り空港', value: 'KTT 15分' },
    { label: 'コース', value: '44本' },
    { label: 'ワールドカップ・スラローム', value: '毎年11月' },
  ],
  highlights: [
    { title: 'レヴィトゥントゥリのスキーインキャビン', body: 'レヴィの山の斜面に立つシャレーからは、ゴンドラにも、山を取り囲む長い初級・中級コースにもすぐに出られます。' },
    { title: '車がなくても過ごせる村', body: '中心部では、レストラン、カフェ、店が互いに歩いて行ける距離にあります。レヴィのレストランは60軒を超えます。' },
    { title: '多彩なサファリ', body: 'ハスキー、スノーモービル、トナカイぞり、オーロラ撮影ツアー、アイススイミングまで、すべて村内のピックアップポイントから出発します。' },
    { title: '車で15分、暗い夜空へ', body: '村から車で15分も走れば、明かりは背後に遠ざかります。たとえばLevin Iglutは、中心部の明かりから約10km離れたフェルの斜面にあります。' },
    { title: '夏のマウンテンバイクと白夜', body: '5月下旬から7月中旬まで、太陽は沈みません。ゴンドラが動き、ダウンヒルとクロスカントリーのマウンテンバイクコースもあります。' },
    { title: 'ワールドカップ・スラロームの開幕', body: 'FISアルパインスキー・ワールドカップのスラロームは、Levi Blackのコースでシーズンの幕を開けます。大会の週は宿の需要が高まるので、早めに予約しましょう。' },
  ],
  whenToGo: `ハイシーズンは12月から3月で、夜はオーロラを見るのに十分な暗さです。ゲレンデは保存しておいた雪を使って10月から順次オープンし、ハスキーサファリは自然の雪が十分に積もると始まります。
8月下旬から10月は、混雑を避けながら、ルスカ（紅葉）とシーズン最初のオーロラを楽しめます。
太陽が沈まない5月下旬から7月中旬は、キャビンで過ごす休暇もまったく違ったものになります。`,
  howToGet: `飛行機でキッティラ（KTT）へ向かいます。ヘルシンキからは通年、冬はロンドン、パリ、アムステルダム、フランクフルト、チューリッヒからも直行便があります。
レヴィ村は空港から15kmです。バス、タクシー、レンタカーで行けます。
ヘルシンキから夜行列車でコラリまで行く方法もあります。コラリからレヴィまでは約1時間です。`,
  stayTypes: [
    'オーロラ・ガラスヴィラ。地平線から地平線まで空を見渡せるガラス屋根の寝室。通常2〜4名利用です。',
    '山上のスキーインシャレー。6〜10名利用。専用サウナを備え、屋外ホットタブやスキー用品の乾燥室が付いた宿も多くあります。',
    'インメル湖畔のログキャビン。より静かな森の立地で、村から車で数分の距離です。',
    '村中心部のデザイナーアパートメント。レストランまで徒歩。ラップランド初訪問の方に適しています。',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'フィンランド最長のコースがある、より静かなお隣のフェル。' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'ウルホ・ケッコネン国立公園の原野への入り口。' },
    { name: 'Inari', href: '/destinations/inari', blurb: '人里離れた湖、サーミの伝統、極北の空。' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'フェルに建つガラスイグルー。クリスマスと年末年始は、数か月前、ときには1年前に予約する人も多くいます。' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'レヴィ・フェルの斜面に立地。ゴンドラが玄関前に停まり、宿の前からそのまま滑り出せます。' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'レヴィの客室とさまざまな広さのアパートメント。全室に専用サウナ、ゲレンデまで約500m。' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'レヴィのタアロヴァーラに建つデザインヴィラ。24時間対応のコンシェルジュがいて、希望すればプライベートシェフも頼めます。' },
    { name: 'レヴィのすべての宿泊施設', href: HOTEL_SEARCH_FOR('ja').levi, sid: 'destination_levi_all_search', note: 'Trip.comでレヴィのホテルとシャレーをまとめて比較できます。' },
  ],
  transport: [
    { mode: 'plane', label: 'キッティラ空港（KTT）から', detail: 'ヘルシンキからは通年、冬はロンドン、パリ、アムステルダム、フランクフルト、チューリッヒからも直行便があります。レヴィ村までは15km、約15分です。' },
    { mode: 'bus', label: 'KTT空港バス', detail: '片道13ユーロ、約25分。バスはフライトに合わせて運行します。22時から8時までは、事前に予約した場合だけ運行します。' },
    { mode: 'car', label: 'タクシーまたは事前予約送迎', detail: '村まで約55〜90ユーロ。料金は会社によって異なります。送迎が宿泊料金に含まれるかどうかは、宿に確認してください。' },
    { mode: 'train', label: 'コラリ行き夜行列車', detail: 'フィンランド国鉄（VR）の夜行列車は個室単位の販売で、59ユーロからです。コラリからレヴィまでは約1時間。冬なら、移動そのものが美しい旅になります。' },
  ],
  carRental: {
    href: CARS_FOR('ja').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'キッティラ空港（KTT）で受け取り',
    blurb: 'レヴィ村まで15分 · 冬タイヤ付き',
  },
  dayPlan: [
    { day: '01', title: '到着・くつろぎ・軽く一本', body: '午後にKTT着、村へ送迎、Zero Pointでレンタル受け取り。日没前にやさしいコースを一本滑り、装備と脚を確かめます。' },
    { day: '02', title: '一日スキー・夜のサウナ', body: 'リフトは9:30に動き始めます。昼食はレヴィ山頂のTuikkuでとり、15:00までに下りてキャビンでサウナ。寝る前にオーロラアラートを設定しておきましょう。' },
    { day: '03', title: 'ハスキーサファリと村のディナー', body: '午前はハスキーサファリへ。早めに予約しておきましょう。午後は村で過ごし、夕食はレストランÄmmiläでトナカイ料理を。晴れた夜は、レヴィの山頂でオーロラを待ちます。' },
    { day: '04', title: 'オーロラキャビンの夜・ゆったりした一日', body: '車で15分のUtsuvaaraへ移動し、最後の夜はガラスイグルーに泊まります。日中はサウナと休息にあて、翌朝の早い便で帰路につきます。' },
  ],
  heroH1: 'レヴィの宿泊',
  seoTitle: 'レヴィの宿泊｜ホテル、キャビン、イグルー',
  seoDescription: 'ラップランドのレヴィでの宿選び：山上のLevin Iglutのガラスイグルー、村のLapland Hotels、スキーインシャレー。キッティラ空港から15分。',
}

const es: DestinationBody = {
  tagline: 'Una de las estaciones de esquí más grandes de Finlandia, con restaurantes, safaris y cabañas para ver auroras a pocos minutos en coche de los remontes.',
  description: `Levi se encuentra en el municipio de Kittilä, a unos 140 km al norte del Círculo Polar Ártico. De un único remonte en los años sesenta creció hasta convertirse en una de las mayores estaciones de esquí de Finlandia, con 44 pistas, 28 remontes y un centro compacto que se recorre a pie.

Es una puerta de entrada sencilla al turismo de lujo en Laponia. El aeropuerto de Kittilä queda a 15 minutos, la temporada de eslalon de la Copa del Mundo FIS se abre cada noviembre en Levi Black y las cabañas premium se reparten por el paisaje de fjäll, lo bastante cerca del pueblo para cenar, lo bastante lejos para disfrutar del silencio y ver la aurora bajo un cielo oscuro.`,
  facts: [
    { label: 'Al norte del Círculo Polar', value: '~140 km' },
    { label: 'Aeropuerto más cercano', value: 'KTT 15 min' },
    { label: 'Pistas', value: '44' },
    { label: 'Eslalon de Copa del Mundo', value: 'Cada noviembre' },
  ],
  highlights: [
    { title: 'Cabañas a pie de pista en Levitunturi', body: 'Los chalets en las laderas del Levifjäll dan acceso directo a la telecabina y a las largas pistas azules y rojas que rodean la montaña.' },
    { title: 'Un pueblo donde no hace falta coche', body: 'Por el centro se va andando entre restaurantes, cafeterías y tiendas. Levi tiene más de 60 restaurantes.' },
    { title: 'Todo tipo de safaris', body: 'Los safaris con huskys, en motonieve y en trineo de renos, las salidas para fotografiar auroras y el baño en un agujero en el hielo parten de puntos de recogida dentro del pueblo.' },
    { title: 'Cielo oscuro a 15 minutos', body: 'A 15 minutos en coche del pueblo, las luces ya quedan atrás. Levin Iglut, por ejemplo, está en la ladera de un fjäll, a unos 10 km de las luces del centro.' },
    { title: 'Bicicleta de montaña y sol de medianoche', body: 'De finales de mayo a mediados de julio el sol no se pone. La telecabina funciona y hay senderos para bicicleta de montaña, tanto de descenso como a campo través.' },
    { title: 'Apertura del eslalon de Copa del Mundo', body: 'La temporada de eslalon de la Copa del Mundo FIS de esquí alpino empieza en la pista Levi Black. Durante la semana de competición hay mucha demanda de habitaciones, así que reserve pronto.' },
  ],
  whenToGo: `De diciembre a marzo es temporada alta, con noches lo bastante oscuras para ver auroras. Las pistas abren desde octubre con nieve guardada del invierno anterior, y los safaris de huskys empiezan cuando hay suficiente nieve natural.
Entre finales de agosto y octubre se ven los colores del otoño y las primeras auroras, sin aglomeraciones.
Desde finales de mayo hasta mediados de julio el sol no se pone, y unas vacaciones en cabaña son algo completamente distinto.`,
  howToGet: `Vuele a Kittilä (KTT). Hay vuelos desde Helsinki todo el año y, en invierno, también directos desde Londres, París, Ámsterdam, Frankfurt y Zúrich.
El pueblo de Levi está a 15 km del aeropuerto. Se llega en autobús, en taxi o en coche de alquiler.
También puede tomar el tren nocturno de Helsinki a Kolari, a cerca de una hora de Levi.`,
  stayTypes: [
    'Villas de cristal para ver auroras, dormitorios con techo de cristal y vistas del cielo de horizonte a horizonte, normalmente para 2–4 huéspedes.',
    'Chalets a pie de pista en el fjäll, para 6–10 huéspedes, sauna privada y, a menudo, jacuzzi exterior y secadero de equipo.',
    'Cabañas de troncos junto al lago Immeljärvi, entorno forestal más tranquilo, a pocos minutos en coche del pueblo.',
    'Apartamentos de diseño en el centro del pueblo, restaurantes a pie, ideales para una primera vez en Laponia.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Un vecino más tranquilo, con las pistas más largas de Finlandia.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Puerta de entrada a la naturaleza salvaje del Parque Nacional Urho Kekkonen.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Lago remoto, herencia sami y cielos del norte profundo.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Iglús de cristal en el fjäll. Para Navidad y Año Nuevo muchos huéspedes reservan con meses de antelación, a veces un año antes.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'En la ladera del fjäll de Levi. La telecabina para en la puerta y desde allí mismo se sale esquiando.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Habitaciones y apartamentos en Levi, todos con sauna privada, a unos 500 m de las pistas.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Villas de diseño en Taalovaara, Levi, con conserjería 24/7 y chef privado bajo petición.' },
    { name: 'Todos los alojamientos de Levi', href: HOTEL_SEARCH_FOR('es').levi, sid: 'destination_levi_all_search', note: 'Compare todos los hoteles y chalets de Levi en Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Desde el aeropuerto de Kittilä (KTT)', detail: 'Vuelos desde Helsinki todo el año y, en invierno, también directos desde Londres, París, Ámsterdam, Frankfurt y Zúrich. El pueblo de Levi está a 15 km, unos 15 minutos.' },
    { mode: 'bus', label: 'Autobús del aeropuerto KTT', detail: '13 € por trayecto, unos 25 minutos. El autobús circula según el horario de los vuelos. Entre las 22:00 y las 8:00 solo sale si lo ha reservado antes.' },
    { mode: 'car', label: 'Taxi o traslado reservado', detail: 'Unos 55–90 € hasta el pueblo, según la compañía. Pregunte en su alojamiento si el traslado está incluido.' },
    { mode: 'train', label: 'Tren nocturno a Kolari', detail: 'VR vende cabinas enteras en el tren nocturno, desde 59 €. De Kolari a Levi se tarda cerca de una hora. Es una forma bonita de viajar en invierno.' },
  ],
  carRental: {
    href: CARS_FOR('es').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Recogida en el aeropuerto de Kittilä (KTT)',
    blurb: '15 min al pueblo de Levi · neumáticos de invierno incluidos',
  },
  dayPlan: [
    { day: '01', title: 'Llegada · alojamiento · un poco de esquí', body: 'Aterrizaje en KTT a media tarde, traslado al pueblo, recogida del material en Zero Point. Una pista fácil antes del ocaso para probar equipo y piernas.' },
    { day: '02', title: 'Día completo de esquí · sauna nocturna', body: 'Los remontes abren a las 9:30. Comida en Tuikku, en lo alto de Levi, bajada antes de las 15:00 y sauna en la cabaña. Active una alerta de auroras antes de acostarse.' },
    { day: '03', title: 'Safari de huskys + cena en el pueblo', body: 'Safari de huskys por la mañana, que conviene reservar con mucha antelación. Tarde en el pueblo y reno para cenar en el restaurante Ämmilä. Si la noche está despejada, busque auroras desde la cima de Levi.' },
    { day: '04', title: 'Noche en cabaña de aurora · día tranquilo', body: 'Conduzca 15 minutos hasta Utsuvaara y pase la última noche en un iglú de cristal. De día, sauna y descanso. A la mañana siguiente, vuelo de vuelta a primera hora.' },
  ],
  heroH1: 'Alojamiento en Levi',
  seoTitle: 'Alojamiento en Levi. Hoteles, cabañas e iglús',
  seoDescription: 'Dónde alojarse en Levi. Iglús de cristal de Levin Iglut en el fjäll, Lapland Hotels en el pueblo y chalets ski-in. A 15 min del aeropuerto de Kittilä.',
}

const ptBR: DestinationBody = {
  tagline: 'Uma das maiores estações de esqui da Finlândia, com restaurantes, safáris e cabanas para ver a aurora a poucos minutos de carro dos teleféricos.',
  description: `Levi fica no município de Kittilä, cerca de 140 km ao norte do Círculo Polar Ártico. De um único teleférico nos anos 1960, cresceu até se tornar uma das maiores estações de esqui da Finlândia, com 44 pistas, 28 teleféricos e um centro compacto, que se percorre a pé.

É uma porta de entrada simples para o turismo de luxo na Lapônia. O aeroporto de Kittilä fica a 15 minutos, a temporada de slalom da Copa do Mundo FIS começa todo novembro na Levi Black e as cabanas premium estão espalhadas pela paisagem dos fjäll, perto o bastante da vila para jantar, longe o bastante para o silêncio e para ver a aurora sob céu escuro.`,
  facts: [
    { label: 'Ao norte do Círculo Polar', value: '~140 km' },
    { label: 'Aeroporto mais próximo', value: 'KTT 15 min' },
    { label: 'Pistas', value: '44' },
    { label: 'Slalom da Copa do Mundo', value: 'Todo novembro' },
  ],
  highlights: [
    { title: 'Cabanas ao pé das pistas em Levitunturi', body: 'Os chalés nas encostas do Levifjäll dão acesso direto à gôndola e às longas pistas azuis e vermelhas que contornam a montanha.' },
    { title: 'Uma vila onde você não precisa de carro', body: 'No centro, restaurantes, cafés e lojas ficam a uma curta caminhada uns dos outros. Levi tem mais de 60 restaurantes.' },
    { title: 'Safáris de todo tipo', body: 'Huskies, snowmobiles, trenós puxados por renas, passeios fotográficos de aurora e mergulho em buraco no gelo partem todos de pontos de embarque dentro da vila.' },
    { title: 'Céu escuro a 15 minutos', body: 'Dirija 15 minutos para fora da vila e as luzes ficam para trás. O Levin Iglut, por exemplo, está na encosta de um fjäll, a cerca de 10 km das luzes do centro.' },
    { title: 'Mountain bike no fjäll e sol da meia-noite', body: 'Do fim de maio a meados de julho, o sol não se põe. A gôndola funciona, e há trilhas de mountain bike para downhill e cross-country.' },
    { title: 'Abertura do slalom da Copa do Mundo', body: 'A temporada de slalom da Copa do Mundo FIS de Esqui Alpino começa na pista Levi Black. Na semana das provas os quartos são muito procurados, então reserve cedo.' },
  ],
  whenToGo: `A alta temporada vai de dezembro a março, com noites escuras o bastante para a aurora. As pistas abrem a partir de outubro com neve armazenada, e os safáris de huskies começam assim que há neve natural suficiente.
Do fim de agosto a outubro, você vê as cores do outono e as primeiras auroras, sem multidão.
O sol não se põe do fim de maio a meados de julho, e as férias numa cabana ganham um clima completamente diferente.`,
  howToGet: `Voe até Kittilä (KTT). Há voos de Helsinque o ano todo e, no inverno, também voos diretos de Londres, Paris, Amsterdã, Frankfurt e Zurique.
A vila de Levi fica a 15 km do aeroporto. Dá para ir de ônibus, táxi ou carro alugado.
Outra opção é o trem noturno de Helsinque até Kolari, a cerca de uma hora de Levi.`,
  stayTypes: [
    'Villas de vidro para ver a aurora, quartos com teto de vidro e vista do céu de horizonte a horizonte, em geral para 2–4 hóspedes.',
    'Chalés ao pé das pistas no fjäll, para 6–10 hóspedes, sauna privativa e, com frequência, banheira externa e sala de secagem de equipamentos.',
    'Cabanas de tronco à beira do lago Immeljärvi, ambiente florestal mais tranquilo, a poucos minutos de carro da vila.',
    'Apartamentos de design no núcleo da vila, restaurantes a pé, ideais para quem visita a Lapônia pela primeira vez.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'Vizinha mais tranquila, com as pistas mais longas da Finlândia.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porta de entrada para a natureza selvagem do Parque Nacional Urho Kekkonen.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Lago remoto, herança sámi e céus do norte profundo.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Iglus de vidro no fjäll. Para o Natal e o Ano Novo, muitos hóspedes reservam com meses, às vezes um ano, de antecedência.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'Na encosta do fjäll de Levi: o teleférico para na porta e a esquiada começa no pátio.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Quartos e apartamentos em Levi, todos com sauna privativa, a cerca de 500 m das pistas.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Villas de design em Taalovaara, Levi, com concierge 24 horas e chef particular sob pedido.' },
    { name: 'Todas as hospedagens de Levi', href: HOTEL_SEARCH_FOR('pt-BR').levi, sid: 'destination_levi_all_search', note: 'Compare todos os hotéis e chalés de Levi no Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Do Aeroporto de Kittilä (KTT)', detail: 'Voos de Helsinque o ano todo e, no inverno, também diretos de Londres, Paris, Amsterdã, Frankfurt e Zurique. A vila de Levi fica a 15 km, cerca de 15 minutos.' },
    { mode: 'bus', label: 'Ônibus do aeroporto KTT', detail: '€ 13 só ida, cerca de 25 minutos. O ônibus circula de acordo com os voos. Entre 22h e 8h, ele só sai se você tiver reservado antes.' },
    { mode: 'car', label: 'Táxi ou traslado pré-agendado', detail: 'Cerca de € 55–90 até a vila, dependendo da empresa. Pergunte à hospedagem se o traslado está incluído.' },
    { mode: 'train', label: 'Trem noturno para Kolari', detail: 'A VR vende cabines inteiras no trem noturno, a partir de € 59. De Kolari a Levi leva cerca de uma hora. Um jeito bonito de viajar no inverno.' },
  ],
  carRental: {
    href: CARS_FOR('pt-BR').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Retirada no Aeroporto de Kittilä (KTT)',
    blurb: '15 min até a vila de Levi · pneus de inverno incluídos',
  },
  dayPlan: [
    { day: '01', title: 'Chegada · acomodação · descida curta', body: 'Pouso em KTT no meio da tarde, traslado para a vila, retirada de equipamento na Zero Point. Uma pista fácil antes do pôr do sol para testar equipamento e pernas.' },
    { day: '02', title: 'Dia inteiro de esqui · sauna à noite', body: 'Os teleféricos abrem às 9h30. Almoço no Tuikku, no topo de Levi, descida até as 15h e sauna na cabana. Ative um alerta de aurora antes de dormir.' },
    { day: '03', title: 'Safári de huskies + jantar na vila', body: 'Safári de huskies pela manhã, que vale reservar com bastante antecedência. Tarde na vila e, no jantar, rena no restaurante Ämmilä. Em noite de céu limpo, procure a aurora do topo de Levi.' },
    { day: '04', title: 'Noite em cabana com aurora · dia leve', body: 'Dirija 15 minutos até Utsuvaara e passe a última noite num iglu de vidro. Durante o dia, sauna e descanso. Na manhã seguinte, um voo cedo para casa.' },
  ],
  heroH1: 'Hospedagem em Levi',
  seoTitle: 'Hospedagem em Levi. Hotéis, cabanas e iglus',
  seoDescription: 'Onde ficar em Levi. Iglus de vidro da Levin Iglut no fjäll, Lapland Hotels na vila e chalés ski-in. A 15 min do aeroporto de Kittilä.',
}

const zhCN: DestinationBody = {
  tagline: '芬蘭數一數二的滑雪度假區，餐廳、雪地探險和極光小屋距纜車僅數分鐘車程。',
  description: `萊維位於基蒂萊，大約在北極圈以北140公里。從1960年代的一部纜車起步，如今已發展為芬蘭數一數二的大型滑雪度假區，擁有44條雪道和28部纜車，村中心小巧，步行就能逛遍。

想體驗拉普蘭的高檔旅行，從這裡開始很方便。基蒂萊機場15分鐘可達，FIS世界盃迴轉賽每年11月在Levi Black揭幕，周圍山地散佈著高檔小屋，離村中心近得可以去吃晚餐，又遠得足以享受寧靜與暗空中的極光。`,
  facts: [
    { label: '北極圈以北', value: '約140公里' },
    { label: '最近機場', value: 'KTT 15分鐘' },
    { label: '雪道', value: '44條' },
    { label: '世界盃迴轉賽', value: '每年11月' },
  ],
  highlights: [
    { title: 'Levitunturi山雪道旁的小屋', body: '萊維山坡上的木屋可直接通往纜車，以及環山的長距離藍、紅色雪道。' },
    { title: '沒有車也方便的村莊', body: '村中心的餐廳、咖啡館和商店彼此都在步行距離內。萊維有60多家餐廳。' },
    { title: '豐富的極地活動', body: '哈士奇、雪上摩托車、馴鹿雪橇、極光攝影團和冰洞游泳，全部從村內接送點出發。' },
    { title: '15分鐘車程外的黑暗夜空', body: '從村裡開車15分鐘，燈光就被拋在身後。以Levin Iglut為例，它位於山坡上，距離村中心的燈光約10公里。' },
    { title: '夏季登山車與午夜陽光', body: '5月下旬至7月中旬，太陽不會落下。纜車仍然運行，也有下坡與越野登山車路線。' },
    { title: '世界盃迴轉賽揭幕', body: 'FIS高山滑雪世界盃的迴轉賽季在Levi Black雪道揭開序幕。比賽週住宿需求很高，請提早預訂。' },
  ],
  whenToGo: `12月至3月是旺季，夜晚夠暗，適合看極光。雪道從10月起利用儲存的雪陸續開放，哈士奇探險則要等天然積雪足夠後才開始。
8月下旬至10月可以欣賞ruska（秋色）和入秋後的第一批極光，又能避開人潮。
到了5月下旬至7月中旬，太陽整天不落，小屋假期的感覺完全不同。`,
  howToGet: `搭機前往基蒂萊（KTT）。赫爾辛基全年都有航班，冬季還有倫敦、巴黎、阿姆斯特丹、法蘭克福和蘇黎世的直飛航班。
萊維村距機場15公里，可搭巴士、計程車或租車前往。
也可以從赫爾辛基搭夜車到科拉里，從那裡到萊維約1小時。`,
  stayTypes: [
    '極光玻璃別墅，躺在玻璃屋頂的臥室就能將整片天空盡收眼底，通常入住2–4人。',
    '山上雪道旁的木屋，可住6–10人，配私人桑拿，常有戶外熱水浴缸和裝備烘乾室。',
    'Immeljärvi湖畔的原木小屋，位於更安靜的森林中，距村中心數分鐘車程。',
    '村中心的設計師公寓，步行可達餐廳，適合首次造訪拉普蘭的旅客。',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: '更安靜的鄰居，擁有芬蘭最長的雪道。' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: '烏爾霍·凱科寧國家公園荒野的入口。' },
    { name: 'Inari', href: '/destinations/inari', blurb: '偏遠湖泊、薩米傳統與深遠的北方天空。' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: '山上的玻璃屋。聖誕節和新年期間，許多客人會提前數月、有時甚至一年預訂。' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: '坐落於萊維山坡，纜車停在門前，從院子即可滑雪出發。' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: '萊維的客房與公寓，每間都有私人桑拿，距雪道約500公尺。' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: '萊維塔洛瓦拉的設計別墅，提供24小時禮賓服務，也可應要求安排私人主廚。' },
    { name: '萊維所有住宿', href: HOTEL_SEARCH_FOR('zh-CN').levi, sid: 'destination_levi_all_search', note: '在Trip.com比較萊維所有飯店與木屋。' },
  ],
  transport: [
    { mode: 'plane', label: '從基蒂萊機場(KTT)出發', detail: '全年都有航班從赫爾辛基飛來，冬季還可從倫敦、巴黎、阿姆斯特丹、法蘭克福和蘇黎世直飛。距萊維村15公里，約15分鐘。' },
    { mode: 'bus', label: 'KTT機場巴士', detail: '單程13歐元，約25分鐘。巴士配合航班時間行駛。晚上10點到早上8點，只有事先預訂才會發車。' },
    { mode: 'car', label: '計程車或預訂接送', detail: '到村裡約55–90歐元，各家公司價格不同。請向住宿業者確認是否包含接送。' },
    { mode: 'train', label: '至科拉里的夜班列車', detail: '芬蘭國鐵（VR）夜車的臥鋪包廂以整間出售，59歐元起。從科拉里到萊維約1小時。冬季搭火車前往，是很美的旅行方式。' },
  ],
  carRental: {
    href: CARS_FOR('zh-CN').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: '基蒂萊機場(KTT)取車',
    blurb: '距萊維村15分鐘 · 含冬季輪胎',
  },
  dayPlan: [
    { day: '01', title: '抵達 · 安頓 · 短滑一段', body: '下午抵達KTT，接送至村，Zero Point領取裝備。日落前滑一條簡單雪道，檢查裝備與狀態。' },
    { day: '02', title: '全天滑雪 · 夜晚桑拿', body: '纜車9:30開放。在萊維山頂的Tuikku吃午餐，15:00前下山，再回小屋享受桑拿。睡前別忘了設定極光警報。' },
    { day: '03', title: '哈士奇雪橇 + 村中晚餐', body: '上午參加哈士奇探險，記得及早預訂。下午在村裡度過，晚餐到Ämmilä餐廳吃馴鹿料理。晴朗的夜晚，可以到萊維山頂守候極光。' },
    { day: '04', title: '極光小屋夜 · 悠閒一日', body: '開車15分鐘到Utsuvaara，最後一晚住進玻璃屋。白天享受桑拿、好好休息，隔天早上搭早班機返家。' },
  ],
  heroH1: '萊維住宿',
  seoTitle: '萊維住宿，飯店、小木屋與極光玻璃屋',
  seoDescription: '拉普蘭萊維住宿指南。山上的Levin Iglut玻璃屋、村裡的Lapland Hotels與滑入式木屋。聖誕節和新年特別熱門，請及早預訂。距基蒂萊機場15分鐘。',
}

const sv: DestinationBody = {
  tagline: 'En av Finlands största skidorter, med restauranger, safarier och norrskensstugor en kort bilresa från liftarna.',
  description: `Levi ligger i Kittilä kommun, omkring 140 km norr om polcirkeln. Från en enda lift på 1960-talet har orten vuxit till en av Finlands största skidorter, med 44 nedfarter, 28 liftar och ett kompakt centrum där allt ligger på gångavstånd.

Levi är ett enkelt val för en lyxigare resa till Lappland. Kittilä flygplats ligger 15 minuter bort, FIS-världscupens slalom öppnar säsongen varje november på Levi Black, och premiumstugorna ligger utspridda i fjällandskapet runtom, tillräckligt nära byn för en middag, tillräckligt långt bort för tystnad och norrsken under mörk himmel.`,
  facts: [
    { label: 'Norr om polcirkeln', value: 'ca 140 km' },
    { label: 'Närmaste flygplats', value: 'KTT 15 min' },
    { label: 'Nedfarter', value: '44' },
    { label: 'Slalom i världscupen', value: 'Varje november' },
  ],
  highlights: [
    { title: 'Ski in-stugor på Levitunturi', body: 'Stugorna på Levifjällets sidor ger direkt tillgång till gondolen och till de långa blå och röda nedfarterna som ringar in fjället.' },
    { title: 'En by där du inte behöver bil', body: 'I centrum ligger restauranger, kaféer och butiker på gångavstånd från varandra. Levi har över 60 restauranger.' },
    { title: 'Hela safariutbudet', body: 'Hundspann, snöskotrar, renslädar, fototurer efter norrsken och bad i isvak startar alla från upphämtningsplatser inne i byn.' },
    { title: 'Mörk himmel 15 minuter bort', body: 'Kör 15 minuter ut från byn, så har du ljusen bakom dig. Levin Iglut ligger till exempel på en fjällsluttning, omkring 10 km från ljusen i centrum.' },
    { title: 'Fjällcykling på sommaren och midnattssol', body: 'Från slutet av maj till mitten av juli går solen inte ner. Gondolen är i gång, och det finns leder för både downhill och cross country på mountainbike.' },
    { title: 'Världscupens slalompremiär', body: 'Slalomsäsongen i FIS alpina världscup börjar på Levi Black. Under tävlingsveckan är efterfrågan på rum stor, så boka tidigt.' },
  ],
  whenToGo: `Högsäsong är det från december till mars, och då är nätterna mörka nog för norrsken. Från oktober öppnar de första backarna på sparad snö, och hundspannssafarierna börjar när det finns tillräckligt med natursnö.
Från slutet av augusti till oktober ser du höstfärgerna och säsongens första norrsken, utan trängsel.
Mellan slutet av maj och mitten av juli går solen inte ner, och stugsemestern blir en helt annan upplevelse.`,
  howToGet: `Flyg till Kittilä (KTT). Från Helsingfors går det flyg året runt, och på vintern även direkt från London, Paris, Amsterdam, Frankfurt och Zürich.
Levi by ligger 15 km från flygplatsen. Du tar dig dit med buss, taxi eller hyrbil.
Du kan också ta nattåget från Helsingfors till Kolari, ungefär en timme från Levi.`,
  stayTypes: [
    'Norrskensvillor i glas, sovrum med glastak för utsikt från horisont till horisont, oftast för 2–4 gäster.',
    'Ski in-stugor på fjället, 6–10 gäster, egen bastu, ofta med badtunna utomhus och torkrum för utrustningen.',
    'Timmerstugor vid Immeljärvi, lugnare, i skogen, några minuters bilresa från byn.',
    'Designlägenheter i bykärnan, gångavstånd till restaurangerna, bra för dig som besöker Lappland första gången.',
  ],
  siblings: [
    { name: 'Ylläs', href: '/destinations/yllas', blurb: 'En lugnare granne med Finlands längsta nedfarter.' },
    { name: 'Saariselkä', href: '/destinations/saariselka', blurb: 'Porten till vildmarken i Urho Kekkonens nationalpark.' },
    { name: 'Inari', href: '/destinations/inari', blurb: 'Avlägsen sjö, samiskt arv och himlen i höga norr.' },
  ],
  anchorProperties: [
    { name: 'Levin Iglut', propertyQuery: 'Levin Iglut', sid: 'destination_levi_levin_iglut', note: 'Glasigloor på fjället. Till jul och nyår bokar många gäster flera månader i förväg, ibland ett år.' },
    { name: 'Hotel Levi Panorama', propertyQuery: 'Hotel Levi Panorama', sid: 'destination_levi_panorama', note: 'I Levifjällets sluttning: gondolen stannar vid dörren och skidåkningen börjar på gården.' },
    { name: 'Lapland Hotels Sirkantähti', propertyQuery: 'Lapland Hotels Sirkantähti', sid: 'destination_levi_sirkantahti', note: 'Rum och lägenheter i Levi, alla med egen bastu, cirka 500 m från backarna.' },
    { name: 'Levi Spirit', propertyQuery: 'Levi Spirit', sid: 'destination_levi_levi_spirit', note: 'Designvillor i Taalovaara i Levi, med concierge dygnet runt och privatkock på begäran.' },
    { name: 'Alla boenden i Levi', href: HOTEL_SEARCH_FOR('sv').levi, sid: 'destination_levi_all_search', note: 'Jämför hotell och stugor i Levi på Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Från Kittilä flygplats (KTT)', detail: 'Flyg från Helsingfors året runt, på vintern även direkt från London, Paris, Amsterdam, Frankfurt och Zürich. Till Levi by är det 15 km, ungefär 15 minuter.' },
    { mode: 'bus', label: 'Flygbussen från KTT', detail: '13 € enkel resa, ungefär 25 minuter. Bussen går i anslutning till flygen. Mellan klockan 22 och 8 går den bara om du har beställt den i förväg.' },
    { mode: 'car', label: 'Taxi eller förbokad transfer', detail: 'Cirka 55–90 € till byn, beroende på bolag. Fråga ditt boende om transfer ingår.' },
    { mode: 'train', label: 'Nattåg till Kolari', detail: 'VR säljer hela sovkupéer på nattåget, från 59 €. Från Kolari är det ungefär en timme till Levi. Ett vackert sätt att resa på vintern.' },
  ],
  carRental: {
    href: CARS_FOR('sv').fromKittila,
    sid: 'destination_levi_cars_ktt',
    airport: 'Upphämtning på Kittilä flygplats (KTT)',
    blurb: '15 min till Levi by · vinterdäck ingår',
  },
  dayPlan: [
    { day: '01', title: 'Ankomst · landa in · en kort tur', body: 'Landning på KTT mitt på eftermiddagen, transfer till byn, hämta hyrutrustning på Zero Point. En lätt nedfart innan solnedgången för att testa utrustning och ben.' },
    { day: '02', title: 'Full skiddag · bastu på kvällen', body: 'Liftarna öppnar kl. 9.30. Lunch på Tuikku uppe på Levitoppen, nere igen till kl. 15 och sedan bastu i stugan. Slå på ett norrskenslarm innan du går och lägger dig.' },
    { day: '03', title: 'Hundspannssafari + middag i byn', body: 'Hundspannssafari på morgonen, boka den i god tid. Eftermiddagen tillbringar du i byn, och till middag blir det ren på restaurang Ämmilä. En klar natt kan du spana efter norrsken från Levitoppen.' },
    { day: '04', title: 'Natt i norrskensstuga · en lugn dag', body: 'Kör 15 minuter till Utsuvaara och tillbringa den sista natten i en glasigloo. Bastu och vila under dagen, sedan ett tidigt flyg hem nästa morgon.' },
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
      ogImage="https://laplandstays.com/og-levi.jpg"
      seoKeywords={['levi accommodation', 'levi hotel', 'levi cabin rental', 'levi glass igloo', 'levin iglut', 'levi ski chalet', 'kittilä cabin', 'luxury levi accommodation']}
      body={{ en, fi, de, ja, es, 'pt-BR': ptBR, 'zh-CN': zhCN, ko, fr, it, nl, sv }}
      highlightLinks={{
        0: { base: 'https://laplandskiresorts.com', path: '/resort/levi/' },
        3: { base: 'https://laplandvibes.com', path: '/northern-lights/' },
      }}
    />
  )
}
