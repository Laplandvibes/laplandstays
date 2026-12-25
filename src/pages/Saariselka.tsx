import DestinationPage, { type DestinationBody } from '../components/DestinationPage'
import { HOTEL_SEARCH_FOR, CARS_FOR } from '../lib/affiliate'

const en: DestinationBody = {
  tagline: "Glass igloos, cabins and ski tracks on the edge of Urho Kekkonen National Park, more than 200 km north of the Arctic Circle.",
  description: `Saariselkä is in the municipality of Inari, more than 200 km north of the Arctic Circle, where the forest gives way to open fell. Urho Kekkonen National Park begins on the eastern side of the village, 2,550 square kilometres of fells, rivers and old forest.

The village is small, and its hotels, restaurants and ski slope are close to each other. There are also cabins and glass igloos along the road to Ivalo and on the edge of the national park. By day you can set off on a husky ride from the village, and in the evening watch the northern lights after your own sauna.`,
  facts: [
    { label: 'Urho Kekkonen NP', value: '2,550 km²' },
    { label: 'Fell viewpoint', value: 'Kaunispää' },
    { label: 'Aurora nights', value: 'Every second clear night' },
    { label: 'Nearest airport', value: 'IVL 25 min' },
  ],
  highlights: [
    { title: 'The national park starts at the village', body: "Urho Kekkonen National Park is the second largest in Finland. There are about 200 km of marked trails around Saariselkä and Kiilopää. Further out in the wilderness the trails are not marked, and you need a map and compass." },
    { title: 'The view from Kaunispää', body: 'You can reach the top of the fell above the village by car or lift. From there you see the northern lights in winter and the midnight sun in summer.' },
    { title: 'Husky kennels and reindeer farms', body: 'Within about 20 minutes of the village there are farms that run rides of a couple of hours or half a day.' },
    { title: 'Northern lights more often', body: 'The further north you go, the more often you see the northern lights. At the latitude of Saariselkä they appear on about every second clear night, in Kuusamo less often.' },
    { title: 'Tankavaara gold village', body: 'A 30-minute drive south. The Gold Museum is there, and in summer you can pan for gold yourself.' },
    { title: '200 km of ski tracks', body: 'There are 200 km of maintained ski tracks around Saariselkä, Kiilopää and Kakslauttanen, so there is plenty of room.' },
  ],
  whenToGo: `You can see the northern lights from late August to early April when the sky is clear. The Finnish Meteorological Institute recommends March, because spring is less cloudy on average.
December to March is full winter. In December the days are short and blue, and in March the sun already shines for a long time.
The nightless night lasts from late May to about 20 July. July and August are for hiking and canoeing, and by September the mosquitoes are gone.`,
  howToGet: `Fly into Ivalo (IVL). Saariselkä is about 25 minutes from the airport. There are daily flights from Helsinki, and in winter direct flights from the UK and Central Europe as well.
You can also take the night train from Helsinki to Rovaniemi and drive three hours from there.
A rental car is handy, because the darkest places to stay are a short drive from the village.`,
  stayTypes: [
    'Glass-roofed cabins for 2–4 on the edge of the national park. There are few lights around, so the sky is dark.',
    'Log villas on the Kakslauttanen side for 6–10 guests. A private sauna, a fireplace and a quiet forest.',
    'Apartments and cabins in the village. Restaurants and the Kaunispää lift are within walking distance, so they suit families.',
    'Larger villas towards Ivalo, with their own yard and the neighbours further away.',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: 'Further north on the shore of a big lake, the centre of Sámi culture.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: "The capital of Lapland, Santa Claus Village and more services." },
    { name: 'Levi', href: '/destinations/levi', blurb: 'A big ski village that is easy to reach.' },
    { name: 'Glass igloos compared', href: '/glass-igloos', blurb: '11 glass igloo resorts by area and airport.' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: 'A big igloo village 10 km south of Saariselkä. Book winter nights early.' },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'On Kaunispää fell, with glass-roofed rooms and a view over Saariselkä village.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: 'Rooms, log cabins and glass-roofed Aurora Cabins in the forest by a river. The hotel also runs safaris.' },
    { name: 'All Saariselkä accommodation', href: HOTEL_SEARCH_FOR('en').saariselka, sid: 'destination_saariselka_all_search', note: 'Browse all Saariselkä hotels and cabins on Sembo or Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'From Ivalo Airport (IVL)', detail: 'Flights from Helsinki all year, in winter also from London Gatwick and Paris, for example. Saariselkä village is 25 km to the south, about 25 minutes by car.' },
    { mode: 'bus', label: 'IVL airport bus', detail: '€15 to Saariselkä, €19 to Kakslauttanen and €20 to Kiilopää, one way. The ride to Saariselkä takes about 30 minutes. The bus runs to match the flights, and you do not need to reserve a seat.' },
    { mode: 'car', label: 'Taxi or pre-booked transfer', detail: 'About €80–90 to Saariselkä. At Kakslauttanen a transfer comes only with the most expensive igloo type and at Muotka with some packages, so check when you book.' },
    { mode: 'train', label: 'Helsinki–Rovaniemi sleeper', detail: 'VR night train to Rovaniemi, your own cabin from €59. From there it is 3–4 hours by bus or three hours by rental car. Slower than flying to Ivalo.' },
  ],
  carRental: {
    href: CARS_FOR('en').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: 'Pickup at Ivalo Airport (IVL)',
    blurb: '25 min to Saariselkä, handy for a trip to Inari too',
  },
  dayPlan: [
    { day: '01', title: 'Arrival at a glass igloo', body: 'Your flight lands at Ivalo in the afternoon, and you are there in half an hour. Check in at Kakslauttanen, Star Arctic or Muotka. Sauna, dinner, and switch on the northern lights alert.' },
    { day: '02', title: 'Snowshoeing in Urho Kekkonen National Park', body: 'A guided half-day snowshoe trip in Urho Kekkonen National Park. Lunch at the hotel and the rest of the day is free.' },
    { day: '03', title: 'Huskies and reindeer', body: 'A husky safari in the morning and a reindeer ride at a farm in the afternoon. In the evening, the sauna and a dip in the ice hole, and out to look for the northern lights if the sky is clear.' },
    { day: '04', title: 'Home by way of Inari', body: 'In the morning, drive to Lake Inari, about 50 minutes north, and visit the Siida museum. In the evening, fly from Ivalo or spend one more night in Inari.' },
  ],
  heroH1: 'Saariselkä Glass Igloos & Accommodation',
  seoTitle: 'Saariselkä Glass Igloos & Accommodation',
  seoDescription: 'Where to stay in Saariselkä, Lapland. Kakslauttanen glass igloos, Star Arctic on Kaunispää fell and Wilderness Hotel Muotka, by Urho Kekkonen National Park.',
}

const fi: DestinationBody = {
  tagline: 'Lasi-igluja, mökkejä ja latuja Urho Kekkosen kansallispuiston reunalla, yli 200 km napapiiriltä pohjoiseen.',
  description: `Saariselkä on Inarin kunnassa, yli 200 km napapiirin pohjoispuolella, siinä missä metsä vaihtuu tunturiksi. Kylän itäpuolella alkaa Urho Kekkosen kansallispuisto, 2 550 neliökilometriä tuntureita, jokia ja vanhaa metsää.

Kylä on pieni, ja hotellit, ravintolat ja rinne ovat lähellä toisiaan. Mökkejä ja lasi-igluja on myös Ivalon tien varrella ja kansallispuiston reunalla. Päivällä voit lähteä huskyajelulle kylästä ja illalla katsoa revontulia oman saunan jälkeen.`,
  facts: [
    { label: 'UKK-puisto', value: '2 550 km²' },
    { label: 'Näköala\u00ADtunturi', value: 'Kaunispää' },
    { label: 'Revontuli\u00ADyöt', value: 'Joka toinen selkeä yö' },
    { label: 'Lähin lentoasema', value: 'IVL 25 min' },
  ],
  highlights: [
    { title: 'Kansallispuisto alkaa kylästä', body: 'Urho Kekkosen kansallispuisto on Suomen toiseksi suurin. Saariselän ja Kiilopään ympärillä on noin 200 kilometriä merkittyjä reittejä. Kauempana erämaassa reittejä ei ole merkitty, ja siellä tarvitset kartan ja kompassin.' },
    { title: 'Näköala Kaunispäältä', body: 'Kylän yläpuolella olevan tunturin laelle pääsee autolla ja hissillä. Sieltä näkee revontulet talvella ja keskiyön auringon kesällä.' },
    { title: 'Husky- ja porotilat', body: 'Parinkymmenen minuutin päässä kylästä on tiloja, joilta lähdetään parin tunnin tai puolen päivän ajeluille.' },
    { title: 'Revontulia useammin kuin etelämpänä', body: 'Mitä pohjoisemmas menet, sitä useammin revontulia näkyy. Saariselän korkeudella niitä näkyy noin joka toisena selkeänä yönä, Kuusamossa harvemmin.' },
    { title: 'Tankavaaran Kultakylä', body: '30 minuuttia etelään. Siellä on Kultamuseo, ja kesällä saa huuhtoa itse kultaa.' },
    { title: 'Latuja 200 kilometriä', body: 'Saariselän, Kiilopään ja Kakslauttasen alueella on 200 kilometriä huollettuja latuja, joten tilaa riittää.' },
  ],
  whenToGo: `Revontulia näkee elokuun lopusta huhtikuun alkuun, kun taivas on selkeä. Ilmatieteen laitos suosittelee maaliskuuta, koska kevät on keskimäärin vähäpilvistä.
Joulukuusta maaliskuuhun on täysi talvi. Joulukuussa päivä on lyhyt ja sininen, maaliskuussa aurinko paistaa jo pitkään.
Yötön yö kestää toukokuun lopusta noin heinäkuun 20. päivään. Heinä- ja elokuu ovat vaelluksen ja melonnan aikaa, ja syyskuussa hyttyset ovat poissa.`,
  howToGet: `Lennä Ivaloon (IVL). Kentältä Saariselälle on noin 25 minuuttia. Helsingistä lennetään joka päivä, talvella myös suoraan Britanniasta ja Keski-Euroopasta.
Toinen vaihtoehto on yöjuna Helsingistä Rovaniemelle ja sieltä kolmen tunnin ajo.
Vuokra-auto on kätevä, koska pimeimmät mökkipaikat ovat lyhyen ajomatkan päässä kylästä.`,
  stayTypes: [
    'Lasikattoiset mökit kansallispuiston reunalla 2–4 hengelle. Ympärillä on vain vähän valoja, joten taivas on pimeä.',
    'Hirsihuvilat Kakslauttasen suunnalla 6–10 hengelle. Oma sauna, takka ja metsän hiljaisuus.',
    'Huoneistot ja mökit kylässä. Ravintolat ja Kaunispään hissi ovat kävelymatkan päässä, joten ne sopivat perheille.',
    'Isommat huvilat Ivalon suunnalla. Oma piha, ja naapurit ovat kauempana.',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: 'Pohjoisempana ison järven rannalla, saamelaiskulttuurin keskus.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapin pääkaupunki, Joulupukin Pajakylä ja enemmän palveluja.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Iso hiihtokylä, jonne on helppo tulla.' },
    { name: 'Iglumajoitus Lapissa', href: '/iglumajoitus', blurb: 'Miten lasi-iglu, lumi-iglu ja igluhotelli eroavat ja missä iglut ovat.' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: 'Iso iglukylä 10 km Saariselän kylästä etelään. Varaa talven yöt ajoissa.' },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'Kaunispään tunturilla. Lasikattoisia huoneita ja näkymä Saariselän kylään.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: 'Huoneita, hirsimökkejä ja lasikattoisia Aurora Cabineja metsässä joen varrella. Hotelli järjestää myös safarit.' },
    { name: 'Kaikki Saariselän majoitukset', href: HOTEL_SEARCH_FOR('fi').saariselka, sid: 'destination_saariselka_all_search', note: 'Selaa kaikkia Saariselän hotelleja ja mökkejä Sembossa.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ivalon lentokentältä (IVL)', detail: 'Lentoja Helsingistä ympäri vuoden, talvella myös esimerkiksi Lontoosta (Gatwick) ja Pariisista. Saariselän kylään on 25 km etelään, autolla noin 25 minuuttia.' },
    { mode: 'bus', label: 'Lentokenttäbussi Ivalosta', detail: 'Saariselälle 15 €, Kakslauttaseen 19 € ja Kiilopäälle 20 € suuntaansa. Matka Saariselälle kestää noin 30 minuuttia. Bussi kulkee lentojen mukaan, eikä paikkaa tarvitse varata.' },
    { mode: 'car', label: 'Taksi tai esivarattu kuljetus', detail: 'Noin 80–90 € Saariselälle. Kakslauttasessa kuljetus sisältyy vain kalleimpaan iglutyyppiin ja Muotkassa osaan paketeista, joten tarkista asia varatessasi.' },
    { mode: 'train', label: 'Yöjuna Helsinki–Rovaniemi', detail: 'VR:n yöjuna Rovaniemelle, oma hytti alkaen 59 €. Sieltä on bussilla 3–4 tuntia ja vuokra-autolla kolme. Hitaampi kuin lento Ivaloon.' },
  ],
  carRental: {
    href: CARS_FOR('fi').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: 'Nouto Ivalon lentokentältä (IVL)',
    blurb: '25 min Saariselälle, kätevä myös Inarin-retkelle',
  },
  dayPlan: [
    { day: '01', title: 'Saapuminen lasi-igluun', body: 'Lento laskeutuu Ivaloon iltapäivällä, ja perille on puoli tuntia. Kirjaudu Kakslauttaseen, Star Arcticiin tai Muotkaan. Sauna, illallinen ja revontulihälytys päälle.' },
    { day: '02', title: 'Lumikengillä kansallispuistoon', body: 'Opastettu puolen päivän lumikenkäretki Urho Kekkosen kansallispuistoon. Lounas hotellilla ja loppupäivä vapaata.' },
    { day: '03', title: 'Huskyja ja poroja', body: 'Aamulla huskysafari, iltapäivällä poroajelu tilalla. Illalla sauna ja avanto, ja revontulia katsomaan, jos taivas on selkeä.' },
    { day: '04', title: 'Inarin kautta kotiin', body: 'Aamulla ajo Inarijärvelle, noin 50 minuuttia pohjoiseen, ja Siida-museoon. Illalla lento Ivalosta tai vielä yksi yö Inarissa.' },
  ],
  heroH1: 'Saariselän lasi-iglut ja majoitus',
  seoTitle: 'Saariselän lasi-iglut ja majoitus',
  seoDescription: 'Missä yöpyä Saariselällä. Kakslauttasen lasi-iglut, Star Arctic Kaunispään tunturilla ja Wilderness Hotel Muotka. Urho Kekkosen kansallispuiston reunalla.',
}

const de: DestinationBody = {
  tagline: 'Glasiglus, Hütten und Loipen am Rand des Urho-Kekkonen-Nationalparks, mehr als 200 km nördlich des Polarkreises.',
  description: `Saariselkä liegt in der Gemeinde Inari, mehr als 200 km nördlich des Polarkreises, dort, wo der Wald in offenes Fjäll übergeht. Östlich des Dorfes beginnt der Urho-Kekkonen-Nationalpark. Er umfasst 2.550 Quadratkilometer mit Fjälls, Flüssen und altem Wald.

Das Dorf ist klein, und Hotels, Restaurants und Skipiste liegen nah beieinander. Hütten und Glasiglus finden Sie auch an der Straße nach Ivalo und am Rand des Nationalparks. Tagsüber können Sie vom Dorf aus zu einer Husky-Tour aufbrechen und abends, nach einem Gang in die eigene Sauna, Polarlichter beobachten.`,
  facts: [
    { label: 'Urho-Kekkonen-Nationalpark', value: '2.550 km²' },
    { label: 'Aussichts\u00ADpunkt', value: 'Kaunispää' },
    { label: 'Polarlicht-Nächte', value: 'Jede zweite klare Nacht' },
    { label: 'Nächster Flughafen', value: 'IVL 25 min' },
  ],
  highlights: [
    { title: 'Der Nationalpark beginnt am Dorf', body: 'Der Urho-Kekkonen-Nationalpark ist der zweitgrößte in Finnland. Rund um Saariselkä und Kiilopää gibt es etwa 200 km markierte Wege. Weiter draußen in der Wildnis sind die Wege nicht markiert, dort brauchen Sie Karte und Kompass.' },
    { title: 'Die Aussicht vom Kaunispää', body: 'Auf den Gipfel des Fjälls oberhalb des Dorfes kommen Sie mit dem Auto oder dem Lift. Von dort sehen Sie im Winter Polarlichter und im Sommer die Mitternachtssonne.' },
    { title: 'Huskyfarmen und Rentierhöfe', body: 'Im Umkreis von etwa 20 Minuten um das Dorf liegen Farmen, die Fahrten von ein paar Stunden oder einem halben Tag anbieten.' },
    { title: 'Öfter Polarlichter', body: 'Je weiter Sie nach Norden reisen, desto öfter sehen Sie Polarlichter. Auf der Höhe von Saariselkä zeigen sie sich etwa in jeder zweiten klaren Nacht, in Kuusamo seltener.' },
    { title: 'Goldgräberdorf Tankavaara', body: '30 Autominuten südlich. Dort ist das Goldmuseum, und im Sommer können Sie selbst Gold waschen.' },
    { title: '200 km Loipen', body: 'Rund um Saariselkä, Kiilopää und Kakslauttanen gibt es 200 km gepflegte Loipen, Platz ist also reichlich vorhanden.' },
  ],
  whenToGo: `Von Ende August bis Anfang April können Sie bei klarem Himmel Polarlichter sehen. Das Finnische Meteorologische Institut empfiehlt den März, weil der Frühling im Durchschnitt weniger bewölkt ist.\nDezember bis März ist tiefer Winter. Im Dezember sind die Tage kurz und das Licht ist blau, im März scheint die Sonne schon lange.\nDie Mitternachtssonne scheint von Ende Mai bis etwa zum 20. Juli. Juli und August sind die Zeit zum Wandern und Kanufahren, und im September sind die Mücken verschwunden.`,
  howToGet: `Fliegen Sie nach Ivalo (IVL). Vom Flughafen sind es etwa 25 Minuten nach Saariselkä. Flüge ab Helsinki gibt es täglich, im Winter auch direkt aus Großbritannien und Mitteleuropa.\nSie können auch den Nachtzug von Helsinki nach Rovaniemi nehmen und von dort drei Stunden mit dem Auto fahren.\nEin Mietwagen ist praktisch, denn die Unterkünfte mit dem dunkelsten Himmel liegen eine kurze Fahrt vom Dorf entfernt.`,
  stayTypes: [
    'Hütten mit Glasdach für 2–4 Personen am Rand des Nationalparks. Ringsum gibt es nur wenige Lichter, deshalb ist der Himmel dunkel.',
    'Blockhausvillen bei Kakslauttanen für 6–10 Gäste. Eigene Sauna, Kamin und ein stiller Wald.',
    'Apartments und Hütten im Dorf. Restaurants und der Kaunispää-Lift sind zu Fuß erreichbar, deshalb eignen sie sich gut für Familien.',
    'Größere Villen in Richtung Ivalo, mit eigenem Grundstück und mehr Abstand zu den Nachbarn.',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: 'Weiter nördlich am Ufer eines großen Sees, das Zentrum der Sámi-Kultur.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapplands Hauptstadt, das Weihnachtsmanndorf und mehr Angebote.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Ein großes Skidorf, das leicht zu erreichen ist.' },
    { name: 'Glasiglus im Vergleich', href: '/glass-igloos', blurb: '11 Glasiglu-Resorts nach Region und Flughafen.' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: 'Ein großes Igludorf 10 km südlich von Saariselkä. Buchen Sie Winternächte früh.' },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'Auf dem Fjäll Kaunispää, mit Zimmern unter Glasdächern und Blick auf das Dorf Saariselkä.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: 'Zimmer, Blockhütten und Aurora Cabins mit Glasdach, im Wald an einem Fluss. Das Hotel bietet auch Safaris an.' },
    { name: 'Alle Saariselkä-Unterkünfte', href: HOTEL_SEARCH_FOR('de').saariselka, sid: 'destination_saariselka_all_search', note: 'Sehen Sie sich alle Hotels und Hütten in Saariselkä bei Sembo an.' },
  ],
  transport: [
    { mode: 'plane', label: 'Ab Flughafen Ivalo (IVL)', detail: 'Flüge ab Helsinki das ganze Jahr, im Winter zum Beispiel auch aus London-Gatwick und Paris. Das Dorf Saariselkä liegt 25 km südlich, mit dem Auto etwa 25 Minuten.' },
    { mode: 'bus', label: 'IVL-Flughafenbus', detail: '15 € nach Saariselkä, 19 € nach Kakslauttanen und 20 € nach Kiilopää, jeweils einfache Fahrt. Bis Saariselkä dauert es etwa 30 Minuten. Der Bus ist auf die Flüge abgestimmt, einen Platz müssen Sie nicht reservieren.' },
    { mode: 'car', label: 'Taxi oder vorgebuchter Transfer', detail: 'Etwa 80–90 € nach Saariselkä. In Kakslauttanen ist der Transfer nur beim teuersten Iglu-Typ enthalten, in Muotka nur bei einigen Paketen. Prüfen Sie das bei der Buchung.' },
    { mode: 'train', label: 'Nachtzug Helsinki–Rovaniemi', detail: 'Nachtzug von VR nach Rovaniemi, eigenes Abteil ab 59 €. Von dort sind es 3–4 Stunden mit dem Bus oder drei Stunden mit dem Mietwagen. Langsamer als der Flug nach Ivalo.' },
  ],
  carRental: {
    href: CARS_FOR('de').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: 'Abholung am Flughafen Ivalo (IVL)',
    blurb: '25 Min. nach Saariselkä, praktisch auch für einen Ausflug nach Inari',
  },
  dayPlan: [
    { day: '01', title: 'Ankunft im Glasiglu', body: 'Ihr Flug landet am Nachmittag in Ivalo, und in einer halben Stunde sind Sie da. Checken Sie bei Kakslauttanen, Star Arctic oder Muotka ein. Sauna, Abendessen, dann den Polarlicht-Alarm einschalten.' },
    { day: '02', title: 'Schneeschuhwanderung im Urho-Kekkonen-Nationalpark', body: 'Eine geführte halbtägige Schneeschuhtour im Urho-Kekkonen-Nationalpark. Mittagessen im Hotel, der Rest des Tages ist frei.' },
    { day: '03', title: 'Huskys und Rentiere', body: 'Morgens eine Husky-Safari, nachmittags eine Rentierfahrt auf einer Farm. Abends geht es in die Sauna und ins Eisloch. Bei klarem Himmel halten Sie danach draußen nach Polarlichtern Ausschau.' },
    { day: '04', title: 'Über Inari nach Hause', body: 'Am Morgen fahren Sie zum Inarisee, etwa 50 Minuten nach Norden, und besuchen das Siida-Museum. Am Abend fliegen Sie ab Ivalo oder bleiben noch eine Nacht in Inari.' },
  ],
  heroH1: 'Saariselkä-Glasiglus & Unterkünfte',
  seoTitle: 'Saariselkä-Glasiglus & Unterkünfte',
  seoDescription: 'Wo Sie in Saariselkä übernachten. Kakslauttanen-Glasiglus, Star Arctic auf dem Fjäll Kaunispää und Wilderness Hotel Muotka, am Urho-Kekkonen-Nationalpark.',
}

const ko: DestinationBody = {
  tagline: '우르호 케코넨 국립공원 가장자리의 글래스 이글루와 캐빈, 크로스컨트리 스키 코스. 북극권에서 북쪽으로 200km 넘게 떨어져 있습니다.',
  description: `사리셀카는 이나리 자치체에 속하며, 북극권에서 북쪽으로 200km 넘게 떨어져 있습니다. 숲이 끝나고 탁 트인 산지가 시작되는 곳입니다. 마을 동쪽에서는 우르호 케코넨 국립공원이 시작되어 산과 강, 오래된 숲이 2,550km²에 걸쳐 펼쳐집니다.

마을이 작아 호텔과 레스토랑, 스키 슬로프가 서로 가깝습니다. 이발로로 가는 길가와 국립공원 가장자리에도 캐빈과 글래스 이글루가 있습니다. 낮에는 마을에서 허스키 썰매를 타러 나가고, 저녁에는 전용 사우나를 한 뒤 오로라를 볼 수 있습니다.`,
  facts: [
    { label: '우르호 케코넨 국립공원', value: '2,550 km²' },
    { label: '전망 봉우리', value: 'Kaunispää' },
    { label: '오로라를 볼 수 있는 밤', value: '맑은 밤 이틀에 한 번' },
    { label: '가장 가까운 공항', value: 'IVL 25분' },
  ],
  highlights: [
    { title: '국립공원은 마을에서 시작됩니다', body: '우르호 케코넨 국립공원은 핀란드에서 두 번째로 큰 국립공원입니다. 사리셀카와 Kiilopää 주변에는 표지가 있는 코스가 약 200km 있습니다. 더 깊은 야생으로 들어가면 표지가 없으므로 지도와 나침반이 필요합니다.' },
    { title: 'Kaunispää에서 보는 전망', body: '마을 위에 있는 산 정상까지 차나 리프트로 올라갈 수 있습니다. 그곳에서 겨울에는 오로라를, 여름에는 한밤의 태양을 볼 수 있습니다.' },
    { title: '허스키와 순록 농장', body: '마을에서 약 20분 이내에 두어 시간이나 반나절 동안 썰매를 탈 수 있는 농장들이 있습니다.' },
    { title: '오로라가 보이는 빈도', body: '북쪽으로 갈수록 오로라를 더 자주 볼 수 있습니다. 사리셀카의 위도에서는 맑은 밤이면 이틀에 한 번꼴로 나타나고, 쿠사모에서는 그보다 드뭅니다.' },
    { title: '탕카바라 골드 빌리지', body: '차로 남쪽으로 30분. 황금 박물관이 있고, 여름에는 직접 사금을 캘 수 있습니다.' },
    { title: '크로스컨트리 스키 코스 200km', body: '사리셀카와 Kiilopää, Kakslauttanen 일대에는 정비된 스키 코스가 200km 있어 여유롭게 탈 수 있습니다.' },
  ],
  whenToGo: `하늘이 맑으면 8월 말부터 4월 초까지 오로라를 볼 수 있습니다. 핀란드 기상연구소는 3월을 권합니다. 봄이 평균적으로 구름이 적기 때문입니다.\n12월부터 3월까지는 한겨울입니다. 12월의 낮은 짧고 푸르며, 3월에는 벌써 해가 오래 떠 있습니다.\n백야는 5월 말부터 7월 20일경까지 이어집니다. 7월과 8월은 하이킹과 카누의 계절이고, 9월이면 모기가 사라집니다.`,
  howToGet: `비행기로 이발로(IVL)까지 갑니다. 공항에서 사리셀카까지는 약 25분입니다. 헬싱키에서 매일 항공편이 있고, 겨울에는 영국과 중부 유럽에서도 직항편이 다닙니다.\n헬싱키에서 로바니에미까지 야간열차를 타고, 그곳에서 차로 세 시간 가는 방법도 있습니다.\n하늘이 가장 어두운 숙소들은 마을에서 차로 조금 떨어져 있어 렌터카가 편합니다.`,
  stayTypes: [
    '국립공원 가장자리에 있는 2–4인용 유리 지붕 캐빈. 주변에 불빛이 적어 하늘이 어둡습니다.',
    'Kakslauttanen 쪽의 6–10인용 통나무 빌라. 전용 사우나와 벽난로, 조용한 숲이 있습니다.',
    '마을 안의 아파트와 캐빈. 레스토랑과 Kaunispää 리프트까지 걸어갈 수 있어 가족에게 잘 맞습니다.',
    '이발로 방면의 더 큰 빌라. 전용 마당이 있고 이웃은 더 멀리 있습니다.',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: '더 북쪽 큰 호숫가에 있는 사미 문화의 중심지.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '라플란드의 중심 도시. 산타클로스 마을이 있고 편의시설도 더 많습니다.' },
    { name: 'Levi', href: '/destinations/levi', blurb: '라플란드의 큰 스키 마을로, 찾아가기 쉽습니다.' },
    { name: '글래스 이글루 비교', href: '/glass-igloos', blurb: '글래스 이글루 숙소 11곳, 지역별, 공항별 안내.' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: '사리셀카에서 남쪽으로 10km 떨어진 큰 이글루 마을입니다. 겨울 숙박은 일찍 예약하세요.' },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'Kaunispää 봉우리에 있습니다. 유리 지붕 객실이 있고, 사리셀카 마을이 내려다보입니다.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: '강가 숲속에 객실과 통나무 캐빈, 유리 지붕을 얹은 Aurora Cabin이 있습니다. 호텔에서 사파리도 운영합니다.' },
    { name: '사리셀카 전체 숙소', href: HOTEL_SEARCH_FOR('ko').saariselka, sid: 'destination_saariselka_all_search', note: 'Trip.com에서 사리셀카의 호텔과 캐빈을 모두 둘러보세요.' },
  ],
  transport: [
    { mode: 'plane', label: '이발로 공항(IVL)에서', detail: '헬싱키 노선은 연중 운항하고, 겨울에는 런던 개트윅과 파리 등에서도 항공편이 있습니다. 사리셀카 마을은 남쪽으로 25km, 차로 약 25분 거리입니다.' },
    { mode: 'bus', label: 'IVL 공항버스', detail: '편도 요금은 사리셀카까지 15€, Kakslauttanen까지 19€, Kiilopää까지 20€입니다. 사리셀카까지는 약 30분 걸립니다. 버스는 항공편에 맞춰 운행하며, 좌석을 예약할 필요가 없습니다.' },
    { mode: 'car', label: '택시 또는 사전 예약 트랜스퍼', detail: '사리셀카까지 약 80–90€입니다. 트랜스퍼는 Kakslauttanen의 경우 가장 비싼 이글루 유형에만, Muotka의 경우 일부 패키지에만 포함되므로 예약할 때 확인하세요.' },
    { mode: 'train', label: '헬싱키–로바니에미 침대 열차', detail: 'VR 야간열차로 로바니에미까지 가며, 전용 객실은 59€부터입니다. 로바니에미에서는 버스로 3–4시간, 렌터카로 3시간 걸립니다. 이발로까지 비행기로 가는 것보다 느립니다.' },
  ],
  carRental: {
    href: CARS_FOR('ko').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: '이발로 공항(IVL)에서 차량 수령',
    blurb: '사리셀카까지 25분, 이나리에 다녀오기에도 편리',
  },
  dayPlan: [
    { day: '01', title: '글래스 이글루에 도착', body: '오후에 비행기가 이발로에 내리고, 30분이면 숙소에 닿습니다. Kakslauttanen, Star Arctic, Muotka 중 한 곳에 체크인하세요. 사우나와 저녁 식사 뒤에 오로라 알림을 켜 두세요.' },
    { day: '02', title: '우르호 케코넨 국립공원 스노슈', body: '우르호 케코넨 국립공원에서 가이드와 함께하는 반나절 스노슈 투어. 점심은 호텔에서 먹고, 남은 시간은 자유입니다.' },
    { day: '03', title: '허스키와 순록', body: '오전에는 허스키 사파리, 오후에는 농장에서 순록 썰매를 탑니다. 저녁에는 사우나를 하고 얼음 구멍에 몸을 담근 뒤, 하늘이 맑으면 오로라를 보러 나갑니다.' },
    { day: '04', title: '이나리를 거쳐 집으로', body: '아침에 북쪽으로 약 50분 운전해 이나리 호수로 가서 Siida 박물관을 둘러보세요. 저녁에 이발로에서 비행기를 타거나 이나리에서 하룻밤 더 묵으세요.' },
  ],
  heroH1: '사리셀카 글래스 이글루와 숙박',
  seoTitle: '사리셀카 글래스 이글루와 숙박',
  seoDescription: '핀란드 라플란드 사리셀카 숙박 가이드. Kakslauttanen 글래스 이글루, Kaunispää 봉우리 위의 Star Arctic, Wilderness Hotel Muotka. 우르호 케코넨 국립공원 가장자리. 전용 사우나, 다크 스카이.',
}

const fr: DestinationBody = {
  tagline: "Igloos de verre, chalets et pistes de fond en lisière du parc national Urho Kekkonen, à plus de 200 km au nord du cercle polaire arctique.",
  description: `Saariselkä se trouve dans la commune d'Inari, à plus de 200 km au nord du cercle polaire arctique, là où la forêt laisse place au fjäll ouvert. À l'est du village commence le parc national Urho Kekkonen, 2 550 kilomètres carrés de fjälls, de rivières et de vieilles forêts.

Le village est petit, et ses hôtels, ses restaurants et sa piste de ski sont proches les uns des autres. On trouve aussi des chalets et des igloos de verre le long de la route d'Ivalo et en lisière du parc national. Le jour, vous pouvez partir du village pour une sortie en traîneau de huskies et, le soir, regarder les aurores après un sauna rien que pour vous.`,
  facts: [
    { label: 'Parc national Urho Kekkonen', value: '2 550 km²' },
    { label: 'Belvédère', value: 'Kaunispää' },
    { label: 'Nuits d\'aurores', value: 'Une nuit dégagée sur deux' },
    { label: 'Aéroport le plus proche', value: 'IVL 25 min' },
  ],
  highlights: [
    { title: 'Le parc national commence au village', body: 'Le parc national Urho Kekkonen est le deuxième plus grand de Finlande. Autour de Saariselkä et de Kiilopää, il y a environ 200 km de sentiers balisés. Plus loin dans la nature sauvage, les itinéraires ne sont pas balisés et il vous faut une carte et une boussole.' },
    { title: 'La vue depuis le Kaunispää', body: 'On monte au sommet du fjäll au-dessus du village en voiture ou par la remontée. De là, vous voyez les aurores boréales en hiver et le soleil de minuit en été.' },
    { title: 'Fermes de huskys et de rennes', body: 'À environ 20 minutes du village, des élevages proposent des sorties de deux heures ou d\'une demi-journée.' },
    { title: 'Aurores plus fréquentes', body: "Plus vous allez vers le nord, plus vous voyez d'aurores boréales. À la latitude de Saariselkä, elles apparaissent environ une nuit dégagée sur deux, et moins souvent à Kuusamo." },
    { title: 'Village d\'orpaillage de Tankavaara', body: "À 30 minutes de route au sud. On y trouve le musée de l'Or et, en été, vous pouvez chercher de l'or vous-même." },
    { title: '200 km de pistes de fond', body: 'Le secteur de Saariselkä, Kiilopää et Kakslauttanen compte 200 km de pistes de fond entretenues, il y a donc de la place.' },
  ],
  whenToGo: `Les aurores boréales sont visibles de fin août à début avril, quand le ciel est dégagé. L'Institut météorologique finlandais recommande le mois de mars, car le printemps est en moyenne moins nuageux.\nDe décembre à mars, c'est le cœur de l'hiver. En décembre, les journées sont courtes et bleutées et, en mars, le soleil brille déjà longtemps.\nLe soleil ne se couche pas de fin mai au 20 juillet environ. Juillet et août sont faits pour la randonnée et le canoë et, en septembre, les moustiques ont disparu.`,
  howToGet: `Prenez l'avion pour Ivalo (IVL). Saariselkä est à environ 25 minutes de l'aéroport. Il y a des vols quotidiens depuis Helsinki et, en hiver, des vols directs depuis le Royaume-Uni et l'Europe centrale.\nVous pouvez aussi prendre le train de nuit d'Helsinki à Rovaniemi, puis rouler trois heures.\nUne voiture de location est pratique, car les hébergements au ciel le plus sombre sont à un court trajet en voiture du village.`,
  stayTypes: [
    'Des chalets à toit vitré pour 2 à 4 personnes, en lisière du parc national. Il y a peu de lumières alentour, le ciel est donc bien noir.',
    'Villas en rondins du côté de Kakslauttanen pour 6 à 10 personnes. Un sauna privatif, une cheminée et une forêt silencieuse.',
    'Appartements et chalets au village. Les restaurants et la remontée du Kaunispää sont accessibles à pied, ce qui convient bien aux familles.',
    'Des villas plus grandes vers Ivalo, avec leur propre terrain et des voisins plus éloignés.',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: 'Plus au nord, au bord d\'un grand lac, le centre de la culture sámi.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'La capitale de la Laponie, le Village du Père Noël et plus de services.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Un grand village de ski, facile d\'accès.' },
    { name: 'Igloos de verre comparés', href: '/glass-igloos', blurb: '11 resorts à igloos de verre, par région et aéroport.' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: "Un grand village d'igloos à 10 km au sud de Saariselkä. Réservez tôt vos nuits d'hiver." },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'Sur le fjäll Kaunispää, avec des chambres à toit vitré et une vue sur le village de Saariselkä.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: 'Des chambres, des chalets en rondins et des Aurora Cabins à toit vitré, dans la forêt au bord d\'une rivière. L\'hôtel organise aussi des safaris.' },
    { name: 'Tous les hébergements de Saariselkä', href: HOTEL_SEARCH_FOR('fr').saariselka, sid: 'destination_saariselka_all_search', note: 'Parcourez tous les hôtels et chalets de Saariselkä sur Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Depuis l\'aéroport d\'Ivalo (IVL)', detail: 'Vols depuis Helsinki toute l\'année et, en hiver, aussi depuis Londres-Gatwick et Paris, par exemple. Le village de Saariselkä est à 25 km au sud, soit environ 25 minutes en voiture.' },
    { mode: 'bus', label: 'Bus aéroport IVL', detail: 'L\'aller coûte 15 € pour Saariselkä, 19 € pour Kakslauttanen et 20 € pour Kiilopää. Le trajet jusqu\'à Saariselkä dure environ 30 minutes. Le bus circule en fonction des vols et il n\'est pas nécessaire de réserver sa place.' },
    { mode: 'car', label: 'Taxi ou transfert pré-réservé', detail: 'Environ 80 à 90 € jusqu\'à Saariselkä. À Kakslauttanen, le transfert n\'est compris qu\'avec le type d\'igloo le plus cher et, à Muotka, avec certains forfaits. Vérifiez ce point en réservant.' },
    { mode: 'train', label: 'Train de nuit Helsinki–Rovaniemi', detail: 'Train de nuit VR jusqu\'à Rovaniemi, votre propre cabine à partir de 59 €. De là, comptez 3 à 4 heures en bus ou trois heures en voiture de location. C\'est plus lent que l\'avion jusqu\'à Ivalo.' },
  ],
  carRental: {
    href: CARS_FOR('fr').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: 'Prise en charge à l\'aéroport d\'Ivalo (IVL)',
    blurb: '25 min jusqu\'à Saariselkä, pratique aussi pour une excursion à Inari',
  },
  dayPlan: [
    { day: '01', title: 'Arrivée dans un igloo de verre', body: "Votre vol atterrit à Ivalo dans l'après-midi, et vous êtes à votre hébergement une demi-heure plus tard. Installez-vous à Kakslauttanen, Star Arctic ou Muotka. Sauna, dîner, puis activez l'alerte aurores boréales." },
    { day: '02', title: 'Raquettes dans le parc Urho Kekkonen', body: "Une sortie guidée en raquettes d'une demi-journée dans le parc national Urho Kekkonen. Déjeuner à l'hôtel, et le reste de la journée est libre." },
    { day: '03', title: 'Huskies et rennes', body: 'Safari en traîneau de huskies le matin et balade en traîneau à rennes dans une ferme l\'après-midi. Le soir, sauna et plongeon dans le trou creusé dans la glace, puis guettez les aurores si le ciel est dégagé.' },
    { day: '04', title: 'Retour en passant par Inari', body: 'Le matin, roulez jusqu\'au lac Inari, à environ 50 minutes au nord, et visitez le musée Siida. Le soir, prenez l\'avion à Ivalo ou passez une nuit de plus à Inari.' },
  ],
  heroH1: 'Igloos de verre et hébergements à Saariselkä',
  seoTitle: 'Igloos de verre et hébergements à Saariselkä',
  seoDescription: 'Où loger à Saariselkä. Igloos de verre de Kakslauttanen, Star Arctic sur le fjäll Kaunispää et Wilderness Hotel Muotka, au bord du parc national Urho Kekkonen.',
}

const it: DestinationBody = {
  tagline: "Igloo di vetro, chalet e piste da fondo ai margini del parco nazionale Urho Kekkonen, oltre 200 km a nord del Circolo Polare.",
  description: `Saariselkä è nel comune di Inari, oltre 200 km a nord del Circolo Polare, dove la foresta lascia il posto al fjäll aperto. Sul lato est del paese comincia il parco nazionale Urho Kekkonen, 2.550 chilometri quadrati di fjäll, fiumi e foreste antiche.

Il paese è piccolo, e hotel, ristoranti e pista da sci sono vicini tra loro. Ci sono chalet e igloo di vetro anche lungo la strada per Ivalo e ai margini del parco nazionale. Di giorno si può partire dal paese per un giro in slitta con gli husky, e la sera guardare l'aurora dopo una sauna privata.`,
  facts: [
    { label: 'Parco nazionale Urho Kekkonen', value: '2.550 km²' },
    { label: 'Belvedere', value: 'Kaunispää' },
    { label: 'Notti di aurora boreale', value: 'Una notte serena su due' },
    { label: 'Aeroporto più vicino', value: 'IVL 25 min' },
  ],
  highlights: [
    { title: 'Il parco nazionale comincia dal paese', body: 'Il parco nazionale Urho Kekkonen è il secondo più grande della Finlandia. Intorno a Saariselkä e Kiilopää ci sono circa 200 km di sentieri segnalati. Più lontano, nella natura selvaggia, i sentieri non sono segnalati e servono mappa e bussola.' },
    { title: 'La vista dal Kaunispää', body: "In cima al fjäll sopra il paese si arriva in auto o con l'impianto di risalita. Da lì si vedono l'aurora boreale in inverno e il sole di mezzanotte in estate." },
    { title: 'Allevamenti di husky e renne', body: 'A circa 20 minuti dal paese ci sono allevamenti che propongono uscite di un paio d\'ore o di mezza giornata.' },
    { title: 'Aurora boreale più frequente', body: "Più si va a nord, più spesso si vede l'aurora boreale. Alla latitudine di Saariselkä appare all'incirca in una notte serena su due, a Kuusamo più di rado." },
    { title: 'Villaggio dei cercatori d\'oro di Tankavaara', body: "A 30 minuti d'auto verso sud. Lì c'è il Museo dell'Oro, e in estate può cercare l'oro anche Lei." },
    { title: '200 km di piste da fondo', body: 'Intorno a Saariselkä, Kiilopää e Kakslauttanen ci sono 200 km di piste da fondo battute, quindi lo spazio non manca.' },
  ],
  whenToGo: `L'aurora boreale si vede da fine agosto a inizio aprile, quando il cielo è sereno. L'Istituto meteorologico finlandese consiglia marzo, perché la primavera è in media meno nuvolosa.\nDa dicembre a marzo è pieno inverno. A dicembre le giornate sono brevi e la luce è blu, a marzo il sole splende già a lungo.\nIl sole di mezzanotte dura da fine maggio al 20 luglio circa. Luglio e agosto sono i mesi per le escursioni e la canoa, e a settembre le zanzare non ci sono più.`,
  howToGet: `Si vola su Ivalo (IVL). Saariselkä è a circa 25 minuti dall'aeroporto. Ci sono voli quotidiani da Helsinki e, in inverno, anche voli diretti dal Regno Unito e dall'Europa centrale.\nPuò anche prendere il treno notturno da Helsinki a Rovaniemi e da lì guidare per tre ore.\nUn'auto a noleggio è comoda, perché gli alloggi con più buio intorno sono a breve distanza in auto dal paese.`,
  stayTypes: [
    'Chalet con tetto di vetro per 2–4 persone, ai margini del parco nazionale. Intorno ci sono poche luci, quindi il cielo è buio.',
    'Ville in tronchi dalle parti di Kakslauttanen per 6–10 ospiti. Sauna privata, camino e un bosco silenzioso.',
    "Appartamenti e chalet in paese. I ristoranti e l'impianto di risalita del Kaunispää si raggiungono a piedi, quindi sono adatti alle famiglie.",
    'Ville più grandi verso Ivalo, con un terreno proprio e i vicini più lontani.',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: 'Più a nord, in riva a un grande lago, il centro della cultura sámi.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'La capitale della Lapponia, il Villaggio di Babbo Natale e più servizi.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Un grande paese sciistico, facile da raggiungere.' },
    { name: 'Igloo di vetro a confronto', href: '/glass-igloos', blurb: '11 resort con igloo di vetro, per zona e aeroporto.' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: "Un grande villaggio di igloo 10 km a sud di Saariselkä. Prenoti presto le notti d'inverno." },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'Sul fjäll Kaunispää, con camere dal tetto di vetro e vista sul paese di Saariselkä.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: 'Camere, chalet in tronchi e Aurora Cabins con tetto di vetro, nel bosco lungo un fiume. L\'hotel organizza anche safari.' },
    { name: 'Tutti gli alloggi di Saariselkä', href: HOTEL_SEARCH_FOR('it').saariselka, sid: 'destination_saariselka_all_search', note: 'Sfogli tutti gli hotel e gli chalet di Saariselkä su Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Dall\'aeroporto di Ivalo (IVL)', detail: 'Voli da Helsinki tutto l\'anno, in inverno per esempio anche da Londra Gatwick e Parigi. Il paese di Saariselkä è a 25 km verso sud, circa 25 minuti d\'auto.' },
    { mode: 'bus', label: 'Bus aeroporto IVL', detail: '15 € per Saariselkä, 19 € per Kakslauttanen e 20 € per Kiilopää, sola andata. Fino a Saariselkä ci vogliono circa 30 minuti. Il bus segue gli orari dei voli, e non serve prenotare il posto.' },
    { mode: 'car', label: 'Taxi o transfer su prenotazione', detail: 'Circa 80–90 € per Saariselkä. A Kakslauttanen il transfer è compreso solo con il tipo di igloo più caro, a Muotka con alcuni pacchetti, quindi verifichi quando prenota.' },
    { mode: 'train', label: 'Treno notturno Helsinki–Rovaniemi', detail: 'Treno notturno VR per Rovaniemi, cabina privata da 59 €. Da lì ci vogliono 3–4 ore in bus o tre ore con un\'auto a noleggio. È più lento che volare a Ivalo.' },
  ],
  carRental: {
    href: CARS_FOR('it').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: 'Ritiro all\'aeroporto di Ivalo (IVL)',
    blurb: '25 min fino a Saariselkä, comodo anche per una gita a Inari',
  },
  dayPlan: [
    { day: '01', title: 'Arrivo in un igloo di vetro', body: "Il volo atterra a Ivalo nel pomeriggio, e in mezz'ora è sul posto. Faccia il check-in a Kakslauttanen, Star Arctic o Muotka. Sauna, cena, poi attivi l'avviso per l'aurora boreale." },
    { day: '02', title: 'Ciaspolata nel parco Urho Kekkonen', body: "Un'escursione guidata di mezza giornata con le ciaspole nel parco nazionale Urho Kekkonen. Pranzo in hotel e resto della giornata libero." },
    { day: '03', title: 'Husky e renne', body: 'Safari con gli husky al mattino e giro in slitta con le renne in un allevamento nel pomeriggio. La sera, sauna e tuffo nell\'acqua gelata, poi fuori a cercare l\'aurora se il cielo è sereno.' },
    { day: '04', title: 'A casa passando da Inari', body: "La mattina guidi fino al lago Inari, circa 50 minuti a nord, e visiti il museo Siida. La sera prenda il volo da Ivalo o si fermi un'altra notte a Inari." },
  ],
  heroH1: 'Igloo di vetro e alloggi a Saariselkä',
  seoTitle: 'Igloo di vetro e alloggi a Saariselkä',
  seoDescription: 'Dove soggiornare a Saariselkä. Igloo di vetro di Kakslauttanen, Star Arctic sul fjäll Kaunispää e Wilderness Hotel Muotka, al parco nazionale Urho Kekkonen.',
}

const nl: DestinationBody = {
  tagline: 'Glazen iglo\'s, huisjes en loipes aan de rand van het nationaal park Urho Kekkonen, meer dan 200 km ten noorden van de poolcirkel.',
  description: `Saariselkä ligt in de gemeente Inari, meer dan 200 km ten noorden van de poolcirkel, waar het bos plaatsmaakt voor open fjäll. Aan de oostkant van het dorp begint het nationaal park Urho Kekkonen, 2.550 vierkante kilometer fjälls, rivieren en oud bos.

Het dorp is klein, en de hotels, de restaurants en de skipiste liggen dicht bij elkaar. Er zijn ook huisjes en glazen iglo's langs de weg naar Ivalo en aan de rand van het nationaal park. Overdag kunt u vanuit het dorp op huskytocht, en 's avonds kijkt u na een bezoek aan uw eigen sauna naar het noorderlicht.`,
  facts: [
    { label: 'Nationaal park Urho Kekkonen', value: '2.550 km²' },
    { label: 'Uitzicht\u00ADpunt', value: 'Kaunispää' },
    { label: 'Noorderlicht\u00ADnachten', value: 'Eén op de twee heldere nachten' },
    { label: 'Dichtst\u00ADbij\u00ADzijnde luchthaven', value: 'IVL 25 min' },
  ],
  highlights: [
    { title: 'Het nationaal park begint bij het dorp', body: 'Urho Kekkonen is het op een na grootste nationale park van Finland. Rond Saariselkä en Kiilopää ligt ongeveer 200 km aan gemarkeerde routes. Verder de wildernis in zijn de routes niet gemarkeerd en hebt u een kaart en een kompas nodig.' },
    { title: 'Het uitzicht vanaf Kaunispää', body: 'U komt met de auto of de lift op de top van de fjäll boven het dorp. Daar ziet u in de winter het noorderlicht en in de zomer de middernachtzon.' },
    { title: 'Huskykennels en rendierboerderijen', body: 'Binnen ongeveer 20 minuten van het dorp liggen kennels die tochten van een paar uur of een halve dag aanbieden.' },
    { title: 'Vaker noorderlicht', body: 'Hoe noordelijker u gaat, hoe vaker u het noorderlicht ziet. Op de hoogte van Saariselkä verschijnt het in ongeveer één op de twee heldere nachten, in Kuusamo minder vaak.' },
    { title: 'Gouddorp Tankavaara', body: '30 minuten rijden naar het zuiden. Daar is het Goudmuseum, en in de zomer kunt u er zelf goud wassen.' },
    { title: '200 km loipes', body: 'Rond Saariselkä, Kiilopää en Kakslauttanen ligt 200 km aan onderhouden loipes, dus er is ruimte genoeg.' },
  ],
  whenToGo: `Bij een heldere hemel is het noorderlicht te zien van eind augustus tot begin april. Het Fins Meteorologisch Instituut raadt maart aan, omdat het voorjaar gemiddeld minder bewolkt is.
Van december tot en met maart is het volop winter. In december zijn de dagen kort en blauw, in maart schijnt de zon al lang.
De zon gaat niet onder van eind mei tot ongeveer 20 juli. Juli en augustus zijn voor wandelen en kanoën, en in september zijn de muggen weg.`,
  howToGet: `Vlieg naar Ivalo (IVL). Saariselkä ligt op ongeveer 25 minuten van de luchthaven. Er zijn dagelijks vluchten vanuit Helsinki en in de winter ook rechtstreekse vluchten vanuit het Verenigd Koninkrijk en Centraal-Europa.\nU kunt ook de nachttrein van Helsinki naar Rovaniemi nemen en vandaar drie uur rijden.\nEen huurauto is handig, want de plekken met de donkerste hemel liggen op korte rijafstand van het dorp.`,
  stayTypes: [
    'Huisjes met glazen dak voor 2–4 personen aan de rand van het nationaal park. Er is weinig licht in de omgeving, dus de hemel is donker.',
    "Villa's in blokhutstijl in de buurt van Kakslauttanen voor 6–10 gasten. Een eigen sauna, een open haard en een stil bos.",
    'Appartementen en huisjes in het dorp. Restaurants en de Kaunispää-lift liggen op loopafstand, dus ze zijn geschikt voor gezinnen.',
    'Grotere villa\'s richting Ivalo, met een eigen erf en de buren op wat meer afstand.',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: 'Verder naar het noorden aan een groot meer, het centrum van de Sámi-cultuur.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'De hoofdstad van Lapland, het Kerstmandorp en meer voorzieningen.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Een groot skidorp dat makkelijk te bereiken is.' },
    { name: 'Glazen iglo’s vergeleken', href: '/glass-igloos', blurb: "11 resorts met glazen iglo's, per gebied en luchthaven." },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: 'Een groot iglodorp 10 km ten zuiden van Saariselkä. Boek winternachten op tijd.' },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'Op de fjäll Kaunispää, met kamers onder een glazen dak en uitzicht over het dorp Saariselkä.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: 'Kamers, blokhutten en Aurora Cabins met glazen dak, in het bos aan een rivier. Het hotel organiseert ook safari\'s.' },
    { name: 'Alle Saariselkä-accommodaties', href: HOTEL_SEARCH_FOR('nl').saariselka, sid: 'destination_saariselka_all_search', note: 'Bekijk alle hotels en huisjes in Saariselkä op Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Vanaf luchthaven Ivalo (IVL)', detail: 'Het hele jaar vluchten vanuit Helsinki, in de winter bijvoorbeeld ook vanuit Londen Gatwick en Parijs. Het dorp Saariselkä ligt 25 km naar het zuiden, ongeveer 25 minuten met de auto.' },
    { mode: 'bus', label: 'IVL-luchthavenbus', detail: 'Een enkele reis kost € 15 naar Saariselkä, € 19 naar Kakslauttanen en € 20 naar Kiilopää. De rit naar Saariselkä duurt ongeveer 30 minuten. De bus rijdt volgens de vluchttijden en u hoeft geen plaats te reserveren.' },
    { mode: 'car', label: 'Taxi of vooraf geboekte transfer', detail: 'Ongeveer € 80–90 naar Saariselkä. Bij Kakslauttanen hoort een transfer alleen bij het duurste type iglo en bij Muotka bij sommige pakketten, dus kijk dit na als u boekt.' },
    { mode: 'train', label: 'Nachttrein Helsinki–Rovaniemi', detail: 'Nachttrein van VR naar Rovaniemi, een eigen slaapcabine vanaf € 59. Daarvandaan is het 3–4 uur met de bus of drie uur met een huurauto. Dat is langzamer dan vliegen naar Ivalo.' },
  ],
  carRental: {
    href: CARS_FOR('nl').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: 'Ophalen op luchthaven Ivalo (IVL)',
    blurb: '25 min naar Saariselkä, ook handig voor een uitstapje naar Inari',
  },
  dayPlan: [
    { day: '01', title: 'Aankomst bij een glazen iglo', body: "Uw vlucht landt 's middags in Ivalo, en binnen een half uur bent u er. Check in bij Kakslauttanen, Star Arctic of Muotka. Sauna, diner, en zet het noorderlichtalarm aan." },
    { day: '02', title: 'Sneeuwschoenwandeling in nationaal park Urho Kekkonen', body: 'Een begeleide sneeuwschoentocht van een halve dag in het nationaal park Urho Kekkonen. Lunch in het hotel, en de rest van de dag is vrij.' },
    { day: '03', title: "Husky's en rendieren", body: '\'s Ochtends een huskysafari en \'s middags een rit met de rendierslee op een boerderij. \'s Avonds de sauna en een duik in het wak, en bij heldere hemel naar buiten voor het noorderlicht.' },
    { day: '04', title: 'Via Inari naar huis', body: 'Rijd \'s ochtends naar het Inarimeer, ongeveer 50 minuten naar het noorden, en bezoek het Siida-museum. Vlieg \'s avonds vanuit Ivalo of blijf nog een nacht in Inari.' },
  ],
  heroH1: 'Glasiglo\'s en accommodaties in Saariselkä',
  seoTitle: "Glasiglo's en accommodaties in Saariselkä",
  seoDescription: "Waar te verblijven in Saariselkä. Glasiglo's van Kakslauttanen, Star Arctic op het Kaunispää-fjäll en Wilderness Hotel Muotka, bij het Urho Kekkonen-park.",
}

const ja: DestinationBody = {
  tagline: 'ガラスイグルー、キャビン、クロスカントリーコース。北極圏の境界線から200km以上北、ウルホ・ケッコネン国立公園のすぐそばです。',
  description: `サーリセルカはイナリ自治体にある村です。北極圏の境界線から200km以上北、森が開けたフェルに変わるあたりに位置します。村の東側からはウルホ・ケッコネン国立公園が始まり、2,550平方kmにわたってフェル、川、古い森が広がります。

村は小さく、ホテル、レストラン、ゲレンデが近くに集まっています。イヴァロへ向かう道沿いと国立公園の縁にも、キャビンやガラスイグルーがあります。昼は村からハスキーぞりに出かけ、夜は専用サウナのあとでオーロラを眺められます。`,
  facts: [
    { label: 'ウルホ・ケッコネン国立公園', value: '2,550平方km' },
    { label: '展望スポット', value: 'カウニスパー山' },
    { label: 'オーロラの見える夜', value: '晴れた夜は2日に1度' },
    { label: '最寄り空港', value: 'IVL 25分' },
  ],
  highlights: [
    { title: '国立公園は村から始まる', body: 'ウルホ・ケッコネン国立公園は、フィンランドで2番目に大きな国立公園です。サーリセルカとキーロパーの周辺には、標識のあるルートが約200kmあります。その先の原野には標識がなく、地図とコンパスが必要です。' },
    { title: 'カウニスパーからの眺め', body: '村の上にある山の頂上へは、車かリフトで上がれます。冬はそこからオーロラが、夏は白夜の太陽が見えます。' },
    { title: 'ハスキーとトナカイの飼育場', body: '村から20分ほどの範囲に飼育場があり、約2時間または半日のそりツアーに参加できます。' },
    { title: 'オーロラが見える頻度', body: '北へ行くほど、オーロラは見えやすくなります。サーリセルカの緯度では、晴れた夜なら、およそ2日に1度の割合で現れます。クーサモではもっと少なくなります。' },
    { title: 'タンカヴァーラ・ゴールドビレッジ', body: '南へ車で30分。ゴールド博物館があり、夏は自分で砂金採りができます。' },
    { title: '200kmのクロスカントリーコース', body: 'サーリセルカ、キーロパー、カクスラウッタネンの一帯には整備されたコースが200kmあり、ゆったり滑れます。' },
  ],
  whenToGo: `8月下旬から4月初めまで、空が晴れていればオーロラが見られます。フィンランド気象研究所は3月をすすめています。春は平均して雲が少ないためです。\n12月から3月までは真冬です。12月の昼は短く青い光に包まれますが、3月にはもう長い時間、日が差します。\n白夜は5月下旬から7月20日ごろまで続きます。7月と8月はハイキングとカヌーの季節で、9月には蚊がいなくなります。`,
  howToGet: `飛行機でイヴァロ（IVL）へ。空港からサーリセルカまでは約25分です。ヘルシンキからは毎日便があり、冬にはイギリスや中央ヨーロッパからの直行便もあります。\nヘルシンキから夜行列車でロヴァニエミまで行き、そこから車で3時間という方法もあります。\nいちばん暗い場所にある宿は村から車で少し走った先なので、レンタカーがあると便利です。`,
  stayTypes: [
    '国立公園の縁に建つ、2〜4名用のガラス屋根のキャビン。周囲の明かりは少なく、夜空は暗いままです。',
    'Kakslauttanen方面にある6〜10名用のログヴィラ。専用サウナ、暖炉、静かな森があります。',
    '村の中のアパートメントとキャビン。レストランもカウニスパーのリフトも徒歩圏内なので、家族連れに向いています。',
    'イヴァロ方面にある大きめのヴィラ。専用の庭があり、隣家とも離れています。',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: 'さらに北、大きな湖のほとりにあるサーミ文化の中心地。' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'ラップランドの中心都市。サンタクロース村があり、店や施設も多くそろいます。' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'ラップランドの大きなスキー村で、アクセスも便利です。' },
    // ja-only: /ja/glass-igloos on olemassa vain ja-lokaalissa (GlassIgloos.tsx)
    { name: 'ガラスイグルー比較', href: '/glass-igloos', blurb: 'ガラスイグルーのある11施設をエリアと空港別に紹介。' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: 'サーリセルカから南へ10kmの大きなイグルー村です。冬の宿泊は早めに予約してください。' },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'カウニスパー山にあります。ガラス屋根の客室があり、サーリセルカ村を見渡せます。' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: '川沿いの森の中に、客室、ログキャビン、ガラス屋根のAurora Cabinsがあります。ホテルが催行するサファリもあります。' },
    { name: 'サーリセルカのすべての宿泊施設', href: HOTEL_SEARCH_FOR('ja').saariselka, sid: 'destination_saariselka_all_search', note: 'Trip.comでサーリセルカのホテルとキャビンをすべて見られます。' },
  ],
  transport: [
    { mode: 'plane', label: 'イヴァロ空港（IVL）から', detail: 'ヘルシンキからは通年、冬はロンドン（ガトウィック）やパリなどからも便があります。サーリセルカ村は南へ25km、車で約25分です。' },
    { mode: 'bus', label: 'IVL空港バス', detail: '片道でサーリセルカまで15ユーロ、カクスラウッタネンまで19ユーロ、キーロパーまで20ユーロです。サーリセルカまでは約30分。バスはフライトに合わせて運行し、座席の予約は要りません。' },
    { mode: 'car', label: 'タクシーまたは事前予約送迎', detail: 'サーリセルカまで約80〜90ユーロ。送迎が付くのは、カクスラウッタネンでは最も高いタイプのイグルーだけ、ムオトカでは一部のパッケージだけです。予約時に確認してください。' },
    { mode: 'train', label: 'ヘルシンキ〜ロヴァニエミ夜行列車', detail: 'フィンランド国鉄（VR）の夜行列車でロヴァニエミへ。個室は59ユーロからです。そこからバスで3〜4時間、レンタカーなら3時間。イヴァロへ飛ぶより時間はかかります。' },
  ],
  carRental: {
    href: CARS_FOR('ja').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: 'イヴァロ空港（IVL）で受け取り',
    blurb: 'サーリセルカまで25分、イナリへ足を延ばすのにも便利',
  },
  dayPlan: [
    { day: '01', title: 'ガラスイグルーに到着', body: '午後にイヴァロに到着し、30分で宿に着きます。Kakslauttanen、Star Arctic、Muotkaのいずれかにチェックイン。サウナと夕食のあとは、オーロラアラートをオンにしておきます。' },
    { day: '02', title: 'ウルホ・ケッコネン国立公園でスノーシュー', body: 'ウルホ・ケッコネン国立公園で、ガイド付きの半日スノーシューツアー。昼食はホテルで、そのあとは自由時間です。' },
    { day: '03', title: 'ハスキーとトナカイ', body: '午前はハスキーサファリ、午後は牧場でトナカイぞりを体験します。夜はサウナで温まって氷の穴に入り、晴れていればオーロラを探しに出かけます。' },
    { day: '04', title: 'イナリに寄って帰る', body: '朝、北へ約50分のイナリ湖まで車で走り、Siida博物館を訪れます。夜はイヴァロから飛行機に乗るか、イナリでもう1泊します。' },
  ],
  heroH1: 'サーリセルカのガラスイグルー&宿泊',
  seoTitle: 'サーリセルカのガラスイグルー&宿泊',
  seoDescription: 'ラップランド・サーリセルカの宿選び。カクスラウッタネンのガラスイグルー、カウニスパー山のStar Arctic、ウィルダネスホテル・ムオトカ。UKK国立公園のそば。',
}

const es: DestinationBody = {
  tagline: 'Iglús de cristal, cabañas y pistas de fondo al borde del Parque Nacional Urho Kekkonen, a más de 200 km al norte del Círculo Polar Ártico.',
  description: `Saariselkä está en el municipio de Inari, a más de 200 km al norte del Círculo Polar Ártico, donde el bosque da paso al fjäll abierto. Al este del pueblo empieza el Parque Nacional Urho Kekkonen, 2.550 kilómetros cuadrados de fjäll, ríos y bosque antiguo.

El pueblo es pequeño, y los hoteles, los restaurantes y la pista de esquí están cerca unos de otros. También hay cabañas e iglús de cristal a lo largo de la carretera a Ivalo y al borde del parque nacional. De día puede salir del pueblo a dar un paseo en trineo de huskys y, por la noche, ver auroras después de una sauna privada.`,
  facts: [
    { label: 'Parque Nacional Urho Kekkonen', value: '2.550 km²' },
    { label: 'Mirador', value: 'Kaunispää' },
    { label: 'Noches de aurora boreal', value: 'Una de cada dos noches despejadas' },
    { label: 'Aeropuerto más cercano', value: 'IVL 25 min' },
  ],
  highlights: [
    { title: 'El parque nacional empieza en el pueblo', body: 'El Parque Nacional Urho Kekkonen es el segundo más grande de Finlandia. Alrededor de Saariselkä y Kiilopää hay unos 200 km de senderos señalizados. Más lejos, en la naturaleza salvaje, los senderos no están señalizados y hacen falta mapa y brújula.' },
    { title: 'Las vistas desde el Kaunispää', body: 'A la cima del fjäll que se alza sobre el pueblo se sube en coche o en remonte. Desde allí se ven auroras boreales en invierno y el sol de medianoche en verano.' },
    { title: 'Granjas de huskys y renos', body: 'A unos 20 minutos del pueblo hay granjas que organizan paseos de un par de horas o de medio día.' },
    { title: 'Auroras boreales más frecuentes', body: 'Cuanto más al norte, más a menudo se ven las auroras boreales. A la latitud de Saariselkä aparecen más o menos una de cada dos noches despejadas, y en Kuusamo menos.' },
    { title: 'Aldea del oro de Tankavaara', body: 'A 30 minutos en coche hacia el sur. Allí está el Museo del Oro, y en verano puede probar a batear oro.' },
    { title: '200 km de pistas de fondo', body: 'Alrededor de Saariselkä, Kiilopää y Kakslauttanen hay 200 km de pistas de fondo preparadas, así que espacio no falta.' },
  ],
  whenToGo: `Las auroras boreales se ven de finales de agosto a principios de abril, cuando el cielo está despejado. El Instituto Meteorológico de Finlandia recomienda marzo, porque la primavera es, de media, menos nubosa.\nDe diciembre a marzo es pleno invierno. En diciembre los días son cortos y azules, y en marzo el sol ya brilla muchas horas.\nEl sol de medianoche dura desde finales de mayo hasta el 20 de julio, aproximadamente. Julio y agosto son meses de senderismo y canoa, y en septiembre ya no hay mosquitos.`,
  howToGet: `Vuele a Ivalo (IVL). Saariselkä está a unos 25 minutos del aeropuerto. Hay vuelos diarios desde Helsinki y, en invierno, también directos desde el Reino Unido y Europa central.\nTambién puede tomar el tren nocturno de Helsinki a Rovaniemi y conducir tres horas desde allí.\nUn coche de alquiler es práctico, porque los alojamientos con el cielo más oscuro están a un trayecto corto del pueblo.`,
  stayTypes: [
    'Cabañas con techo de cristal para 2–4 personas, al borde del parque nacional. Alrededor hay pocas luces, así que el cielo es oscuro.',
    'Villas de troncos en la zona de Kakslauttanen para 6–10 huéspedes. Sauna privada, chimenea y un bosque silencioso.',
    'Apartamentos y cabañas en el pueblo. A los restaurantes y al remonte del Kaunispää se llega a pie, así que van bien para familias.',
    'Villas más grandes hacia Ivalo, con terreno propio y los vecinos más lejos.',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: 'Más al norte, a orillas de un gran lago, el centro de la cultura sami.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'La capital de Laponia, el Pueblo de Papá Noel y más servicios.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Un gran pueblo de esquí al que es fácil llegar.' },
    { name: 'Hoteles iglú comparados', href: '/glass-igloos', blurb: '11 complejos con iglús de cristal, por zona y aeropuerto.' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: 'Un gran pueblo de iglús a 10 km al sur de Saariselkä. Reserve pronto las noches de invierno.' },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'En el fjäll Kaunispää. Habitaciones con techo de cristal y vistas al pueblo de Saariselkä.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: 'Habitaciones, cabañas de troncos y Aurora Cabins con techo de cristal, en el bosque junto a un río. El hotel también organiza safaris.' },
    { name: 'Todos los alojamientos de Saariselkä', href: HOTEL_SEARCH_FOR('es').saariselka, sid: 'destination_saariselka_all_search', note: 'Consulte todos los hoteles y cabañas de Saariselkä en Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Desde el aeropuerto de Ivalo (IVL)', detail: 'Vuelos desde Helsinki todo el año y, en invierno, también desde Londres-Gatwick y París, por ejemplo. El pueblo de Saariselkä está a 25 km al sur, unos 25 minutos en coche.' },
    { mode: 'bus', label: 'Autobús del aeropuerto IVL', detail: '15 € a Saariselkä, 19 € a Kakslauttanen y 20 € a Kiilopää, por trayecto. Hasta Saariselkä se tardan unos 30 minutos. El autobús se adapta a los vuelos, y no hace falta reservar plaza.' },
    { mode: 'car', label: 'Taxi o traslado reservado', detail: 'Unos 80–90 € a Saariselkä. En Kakslauttanen el traslado solo está incluido con el tipo de iglú más caro, y en Muotka con algunos paquetes, así que compruébelo al reservar.' },
    { mode: 'train', label: 'Tren nocturno Helsinki–Rovaniemi', detail: 'Tren nocturno de VR a Rovaniemi, cabina privada desde 59 €. Desde allí son 3–4 horas en autobús o tres horas en coche de alquiler. Es más lento que volar a Ivalo.' },
  ],
  carRental: {
    href: CARS_FOR('es').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: 'Recogida en el aeropuerto de Ivalo (IVL)',
    blurb: '25 min a Saariselkä, práctico también para una excursión a Inari',
  },
  dayPlan: [
    { day: '01', title: 'Llegada a un iglú de cristal', body: 'Su vuelo aterriza en Ivalo por la tarde y en media hora llega a su alojamiento. Regístrese en Kakslauttanen, Star Arctic o Muotka. Sauna, cena y a activar la alerta de auroras boreales.' },
    { day: '02', title: 'Raquetas en el Parque Nacional Urho Kekkonen', body: 'Una excursión guiada de medio día con raquetas de nieve en el Parque Nacional Urho Kekkonen. Comida en el hotel y el resto del día libre.' },
    { day: '03', title: 'Huskies y renos', body: 'Safari de huskys por la mañana y paseo en trineo de renos en una granja por la tarde. Por la noche, sauna y chapuzón en el agujero del hielo, y a buscar auroras si el cielo está despejado.' },
    { day: '04', title: 'A casa pasando por Inari', body: 'Por la mañana, conduzca hasta el lago Inari, a unos 50 minutos al norte, y visite el museo Siida. Por la noche, vuele desde Ivalo o pase una noche más en Inari.' },
  ],
  heroH1: 'Iglús de cristal y alojamiento en Saariselkä',
  seoTitle: 'Iglús de cristal y alojamiento en Saariselkä',
  seoDescription: 'Dónde alojarse en Saariselkä. Iglús de cristal de Kakslauttanen, Star Arctic en el fjäll Kaunispää y Wilderness Hotel Muotka, junto al Parque Urho Kekkonen.',
}

const ptBR: DestinationBody = {
  tagline: 'Iglus de vidro, cabanas e pistas de cross-country na borda do Parque Nacional Urho Kekkonen, mais de 200 km ao norte do Círculo Polar Ártico.',
  description: `Saariselkä fica no município de Inari, mais de 200 km ao norte do Círculo Polar Ártico, onde a floresta dá lugar ao fjäll aberto. No lado leste da vila começa o Parque Nacional Urho Kekkonen, com 2.550 quilômetros quadrados de fjäll, rios e floresta antiga.

A vila é pequena, e os hotéis, os restaurantes e a pista de esqui ficam perto uns dos outros. Também há cabanas e iglus de vidro ao longo da estrada para Ivalo e na borda do parque nacional. De dia você pode sair da vila num trenó puxado por huskies e, à noite, ver a aurora depois de uma sauna só sua.`,
  facts: [
    { label: 'Parque Nacional Urho Kekkonen', value: '2.550 km²' },
    { label: 'Mirante', value: 'Kaunispää' },
    { label: 'Noites de aurora boreal', value: 'Uma em cada duas noites de céu limpo' },
    { label: 'Aeroporto mais próximo', value: 'IVL 25 min' },
  ],
  highlights: [
    { title: 'O parque nacional começa no vilarejo', body: 'O Urho Kekkonen é o segundo maior parque nacional da Finlândia. Em torno de Saariselkä e Kiilopää há cerca de 200 km de trilhas sinalizadas. Mais para dentro da natureza selvagem as trilhas não são sinalizadas, e você precisa de mapa e bússola.' },
    { title: 'A vista do Kaunispää', body: 'Dá para subir de carro ou de teleférico ao topo do fjäll acima do vilarejo. De lá você vê a aurora boreal no inverno e o sol da meia-noite no verão.' },
    { title: 'Fazendas de huskies e renas', body: 'Num raio de cerca de 20 minutos da vila há fazendas que oferecem passeios de umas duas horas ou de meio dia.' },
    { title: 'Aurora boreal com mais frequência', body: 'Quanto mais ao norte você for, mais vezes verá a aurora boreal. Na latitude de Saariselkä ela aparece em cerca de uma a cada duas noites de céu limpo, e em Kuusamo com menos frequência.' },
    { title: 'Vila do ouro de Tankavaara', body: 'A 30 minutos de carro ao sul. Lá fica o Museu do Ouro, e no verão dá para garimpar ouro por conta própria.' },
    { title: '200 km de pistas de cross-country', body: 'Em torno de Saariselkä, Kiilopää e Kakslauttanen há 200 km de pistas preparadas, então espaço não falta.' },
  ],
  whenToGo: `Com céu limpo, a aurora boreal pode ser vista do fim de agosto ao início de abril. O Instituto Meteorológico da Finlândia recomenda março, porque a primavera tem, em média, menos nuvens.\nDe dezembro a março é pleno inverno. Em dezembro os dias são curtos e azulados, e em março o sol já brilha por muitas horas.\nO sol da meia-noite vai do fim de maio até por volta de 20 de julho. Julho e agosto são meses de caminhada e canoagem, e em setembro os mosquitos já se foram.`,
  howToGet: `Voe até Ivalo (IVL). Saariselkä fica a cerca de 25 minutos do aeroporto. Há voos diários de Helsinque e, no inverno, também voos diretos do Reino Unido e da Europa Central.\nVocê também pode pegar o trem noturno de Helsinque a Rovaniemi e dirigir três horas de lá.\nUm carro alugado é prático, porque as hospedagens com o céu mais escuro ficam a um trajeto curto do vilarejo.`,
  stayTypes: [
    'Cabanas com teto de vidro para 2–4 pessoas, na borda do parque nacional. Há poucas luzes em volta, então o céu é escuro.',
    'Villas de troncos para os lados do Kakslauttanen, para 6–10 hóspedes. Sauna privativa, lareira e uma floresta silenciosa.',
    'Apartamentos e cabanas no vilarejo. Dá para ir a pé aos restaurantes e ao teleférico do Kaunispää, então são bons para famílias.',
    'Villas maiores na direção de Ivalo, com quintal próprio e vizinhos mais distantes.',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: 'Mais ao norte, à beira de um grande lago, o centro da cultura sámi.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'A capital da Lapônia, a Vila do Papai Noel e mais serviços.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'Uma grande vila de esqui, fácil de alcançar.' },
    { name: 'Iglus de vidro comparados', href: '/glass-igloos', blurb: '11 hotéis com iglus de vidro, por região e aeroporto.' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: 'Um grande vilarejo de iglus 10 km ao sul de Saariselkä. Reserve cedo as noites de inverno.' },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'No fjäll Kaunispää, com quartos de teto de vidro e vista para a vila de Saariselkä.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: 'Quartos, cabanas de tronco e Aurora Cabins com teto de vidro, na floresta à beira de um rio. O hotel também organiza safáris.' },
    { name: 'Todas as hospedagens de Saariselkä', href: HOTEL_SEARCH_FOR('pt-BR').saariselka, sid: 'destination_saariselka_all_search', note: 'Veja todos os hotéis e cabanas de Saariselkä no Trip.com.' },
  ],
  transport: [
    { mode: 'plane', label: 'Do Aeroporto de Ivalo (IVL)', detail: 'Voos de Helsinque o ano todo e, no inverno, também de Londres (Gatwick) e Paris, por exemplo. O vilarejo de Saariselkä fica 25 km ao sul, cerca de 25 minutos de carro.' },
    { mode: 'bus', label: 'Ônibus do aeroporto IVL', detail: '€ 15 até Saariselkä, € 19 até Kakslauttanen e € 20 até Kiilopää, só ida. A viagem até Saariselkä leva cerca de 30 minutos. O ônibus segue os horários dos voos, e não é preciso reservar lugar.' },
    { mode: 'car', label: 'Táxi ou traslado pré-agendado', detail: 'Cerca de € 80–90 até Saariselkä. No Kakslauttanen o traslado só vem com o tipo de iglu mais caro e, no Muotka, com alguns pacotes, então confira ao reservar.' },
    { mode: 'train', label: 'Trem noturno Helsinque–Rovaniemi', detail: 'Trem noturno da VR até Rovaniemi, com cabine privativa a partir de € 59. De lá são 3–4 horas de ônibus ou três horas de carro alugado. Mais demorado do que voar até Ivalo.' },
  ],
  carRental: {
    href: CARS_FOR('pt-BR').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: 'Retirada no Aeroporto de Ivalo (IVL)',
    blurb: '25 min até Saariselkä, prático também para um passeio a Inari',
  },
  dayPlan: [
    { day: '01', title: 'Chegada a um iglu de vidro', body: 'Seu voo pousa em Ivalo à tarde, e em meia hora você chega. Faça o check-in no Kakslauttanen, no Star Arctic ou em Muotka. Sauna, jantar e alerta de aurora boreal ligado.' },
    { day: '02', title: 'Raquetes de neve no Parque Nacional Urho Kekkonen', body: 'Um passeio guiado de meio dia com raquetes de neve no Parque Nacional Urho Kekkonen. Almoço no hotel, e o resto do dia é livre.' },
    { day: '03', title: 'Huskies e renas', body: 'Safári de huskies pela manhã e passeio de trenó com renas numa fazenda à tarde. À noite, sauna, mergulho no buraco no gelo e, se o céu estiver limpo, saída em busca da aurora.' },
    { day: '04', title: 'Para casa passando por Inari', body: 'De manhã, dirija até o lago Inari, cerca de 50 minutos ao norte, e visite o museu Siida. À noite, pegue o voo em Ivalo ou passe mais uma noite em Inari.' },
  ],
  heroH1: 'Iglus de vidro e hospedagem em Saariselkä',
  seoTitle: 'Iglus de vidro e hospedagem em Saariselkä',
  seoDescription: 'Onde ficar em Saariselkä. Iglus de vidro do Kakslauttanen, Star Arctic no fjäll Kaunispää e Wilderness Hotel Muotka, junto ao Parque Urho Kekkonen.',
}

const zhCN: DestinationBody = {
  tagline: '玻璃屋、小屋和越野雪道，就在烏爾霍·凱科寧國家公園邊緣，北極圈以北200多公里。',
  description: `薩利色爾卡位於伊納里境內，在北極圈以北200多公里，森林在這裡逐漸轉為開闊的山地。烏爾霍·凱科寧國家公園從村莊東側開始，涵蓋2,550平方公里的山嶺、河流和古老森林。

村莊很小，飯店、餐廳和雪道彼此都很近。通往伊瓦洛的公路沿線和國家公園邊緣也有小屋與玻璃屋。白天可以從村裡出發體驗哈士奇雪橇，晚上享受完自己的桑拿，再欣賞極光。`,
  facts: [
    { label: '烏爾霍·凱科寧國家公園', value: '2,550平方公里' },
    { label: '觀景臺', value: 'Kaunispää山' },
    { label: '極光夜', value: '每兩個晴朗夜晚就有一晚' },
    { label: '最近機場', value: 'IVL 25分鐘' },
  ],
  highlights: [
    { title: '國家公園就從村莊開始', body: '烏爾霍·凱科寧國家公園是芬蘭第二大國家公園。薩利色爾卡和Kiilopää周邊約有200公里有標示的步道。更深入荒野就沒有標示了，需要地圖和指南針。' },
    { title: '從Kaunispää山眺望', body: '開車或搭纜車就能到村莊上方的山頂。冬天在那裡看得到極光，夏天看得到午夜陽光。' },
    { title: '哈士奇與馴鹿農場', body: '村莊約20分鐘車程內就有農場，提供約兩小時或半天的雪橇行程。' },
    { title: '更常看到極光', body: '越往北走，越常看到極光。在薩利色爾卡的緯度，晴朗的夜晚大約每兩晚就有一晚出現極光，庫薩莫則較少。' },
    { title: 'Tankavaara黃金村', body: '往南開車30分鐘。黃金博物館就在那裡，夏天還能自己淘金。' },
    { title: '200公里越野雪道', body: '薩利色爾卡、Kiilopää和Kakslauttanen一帶有200公里經過維護的越野雪道，滑起來空間充裕。' },
  ],
  whenToGo: `8月下旬至4月初，天空晴朗時看得到極光。芬蘭氣象研究所推薦3月，因為春天平均雲量較少。\n隆冬從12月持續到3月。12月白晝短暫、天色泛藍，3月的日照時間已經很長。\n午夜陽光從5月下旬持續到7月20日左右。7月和8月是健行和獨木舟的季節，到了9月就沒有蚊子了。`,
  howToGet: `飛往伊瓦洛（IVL）。從機場到薩利色爾卡約25分鐘。每天都有赫爾辛基航班，冬季還有來自英國和中歐的直飛航班。\n也可以從赫爾辛基搭夜車到羅瓦涅米，再從那裡開車三小時。\n租車很方便，因為夜空最暗的住宿地點距村莊有一小段車程。`,
  stayTypes: [
    '國家公園邊緣的玻璃屋頂小屋，可住2–4人。周圍燈光稀少，天空夠暗。',
    'Kakslauttanen一帶的原木別墅，可住6–10人。有私人桑拿、壁爐和安靜的森林。',
    '村裡的公寓和小屋。餐廳和Kaunispää纜車都在步行範圍內，適合家庭。',
    '伊瓦洛方向較大的別墅，有自己的院子，與鄰居的距離也更遠。',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: '在更北邊的大湖畔，薩米文化的中心。' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: '拉普蘭首府，有聖誕老人村和更多服務。' },
    { name: 'Levi', href: '/destinations/levi', blurb: '拉普蘭的大型滑雪村，交通方便。' },
    { name: '玻璃屋比較', href: '/glass-igloos', blurb: '11間玻璃屋度假村，依地區與機場介紹。' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: '位於薩利色爾卡以南10公里的大型玻璃屋村。冬季房間請提早預訂。' },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: '位於Kaunispää山上，有玻璃屋頂客房，可俯瞰薩利色爾卡村。' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: '河畔森林裡有客房、原木小屋和玻璃屋頂的Aurora Cabins。飯店也舉辦探險行程。' },
    { name: '薩利色爾卡全部住宿', href: HOTEL_SEARCH_FOR('zh-CN').saariselka, sid: 'destination_saariselka_all_search', note: '在Trip.com瀏覽薩利色爾卡的所有飯店與小屋。' },
  ],
  transport: [
    { mode: 'plane', label: '從伊瓦洛機場(IVL)出發', detail: '全年都有赫爾辛基航班，冬季還有倫敦蓋特威克、巴黎等地的航班。往南25公里就是薩利色爾卡村，開車約25分鐘。' },
    { mode: 'bus', label: 'IVL機場巴士', detail: '單程到薩利色爾卡15歐元，到Kakslauttanen 19歐元，到Kiilopää 20歐元。到薩利色爾卡約30分鐘。巴士配合航班時間行駛，不必預約座位。' },
    { mode: 'car', label: '計程車或預訂接送', detail: '到薩利色爾卡約80–90歐元。Kakslauttanen只有最貴的玻璃屋房型包含接送，Muotka則只有部分套裝方案包含，預訂時請確認。' },
    { mode: 'train', label: '赫爾辛基–羅瓦涅米臥鋪夜車', detail: '搭芬蘭國鐵（VR）夜車到羅瓦涅米，獨立臥鋪包廂59歐元起。從那裡搭巴士要3–4小時，租車則要3小時。比直接飛往伊瓦洛慢。' },
  ],
  carRental: {
    href: CARS_FOR('zh-CN').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: '伊瓦洛機場(IVL)取車',
    blurb: '至薩利色爾卡25分鐘，去伊納里走走也方便',
  },
  dayPlan: [
    { day: '01', title: '抵達玻璃屋', body: '班機下午降落在伊瓦洛，半小時就到。在Kakslauttanen、Star Arctic或Muotka辦理入住。洗桑拿、吃晚餐，再打開極光提醒。' },
    { day: '02', title: '烏爾霍·凱科寧國家公園雪鞋健行', body: '由嚮導帶領，在烏爾霍·凱科寧國家公園進行半日雪鞋健行。在飯店吃午餐，之後自由活動。' },
    { day: '03', title: '哈士奇和馴鹿', body: '上午參加哈士奇探險，下午到農場搭馴鹿雪橇。晚上享受桑拿，再到冰洞裡泡一下，天空晴朗就出門找極光。' },
    { day: '04', title: '經伊納里回家', body: '早上往北開車約50分鐘到伊納里湖，參觀Siida博物館。晚上從伊瓦洛搭機，或在伊納里再住一晚。' },
  ],
  heroH1: '薩利色爾卡住宿',
  seoTitle: '薩利色爾卡住宿，極光玻璃屋與荒野飯店',
  seoDescription: '芬蘭拉普蘭薩利色爾卡住宿指南。Kakslauttanen玻璃屋、Kaunispää山上的Star Arctic與Muotka荒野飯店。緊鄰烏爾霍·凱科寧國家公園。',
}

const sv: DestinationBody = {
  tagline: 'Glasigloor, stugor och längdspår i kanten av Urho Kekkonens nationalpark, över 200 km norr om polcirkeln.',
  description: `Saariselkä ligger i Inari kommun, över 200 km norr om polcirkeln, där skogen övergår i kalfjäll. På byns östra sida börjar Urho Kekkonens nationalpark, 2 550 kvadratkilometer med fjäll, älvar och gammal skog.

Byn är liten, och hotellen, restaurangerna och skidbacken ligger nära varandra. Det finns också stugor och glasigloor längs vägen mot Ivalo och i kanten av nationalparken. På dagen kan du åka hundspann från byn, och på kvällen kan du titta på norrskenet efter en stund i egen bastu.`,
  facts: [
    { label: 'Urho Kekkonens nationalpark', value: '2 550 km²' },
    { label: 'Utsikts\u00ADplats', value: 'Kaunispää' },
    { label: 'Norrskens\u00ADnätter', value: 'Varannan klar natt' },
    { label: 'Närmaste flygplats', value: 'IVL 25 min' },
  ],
  highlights: [
    { title: 'Nationalparken börjar i byn', body: 'Urho Kekkonens nationalpark är den näst största i Finland. Runt Saariselkä och Kiilopää finns omkring 200 km markerade leder. Längre ut i vildmarken är lederna inte markerade, och där behöver du karta och kompass.' },
    { title: 'Utsikten från Kaunispää', body: 'Till toppen av fjället ovanför byn kommer du med bil eller lift. Därifrån ser du norrsken på vintern och midnattssol på sommaren.' },
    { title: 'Huskygårdar och rengårdar', body: 'Inom omkring 20 minuter från byn finns gårdar som ordnar turer på ett par timmar eller en halv dag.' },
    { title: 'Oftare norrsken', body: 'Ju längre norrut du åker, desto oftare ser du norrsken. På Saariselkäs breddgrad syns det ungefär varannan klar natt, i Kuusamo mer sällan.' },
    { title: 'Guldbyn i Tankavaara', body: '30 minuter söderut med bil. Där finns Guldmuseet, och på sommaren kan du själv vaska guld.' },
    { title: '200 km längdspår', body: 'Runt Saariselkä, Kiilopää och Kakslauttanen finns 200 km preparerade längdspår, så det är gott om plats.' },
  ],
  whenToGo: `Från slutet av augusti till början av april kan du se norrsken när himlen är klar. Meteorologiska institutet i Finland rekommenderar mars, för våren är i genomsnitt mindre molnig.\nFrån december till mars är det full vinter. I december är dagarna korta och blå, och i mars skiner solen redan länge.\nMidnattssolen varar från slutet av maj till omkring den 20 juli. Juli och augusti är tiden för vandring och kanotpaddling, och i september är myggen borta.`,
  howToGet: `Flyg till Ivalo (IVL). Från flygplatsen är det ungefär 25 minuter till Saariselkä. Det går flyg från Helsingfors varje dag, och på vintern även direktflyg från Storbritannien och Centraleuropa.\nDu kan också ta nattåget från Helsingfors till Rovaniemi och köra tre timmar därifrån.\nEn hyrbil är praktisk, för boendena med den mörkaste himlen ligger en kort bilresa från byn.`,
  stayTypes: [
    'Stugor med glastak för 2–4 personer i kanten av nationalparken. Det finns få ljus runt omkring, så himlen är mörk.',
    'Timmervillor i trakten av Kakslauttanen för 6–10 gäster. Egen bastu, öppen spis och en tyst skog.',
    'Lägenheter och stugor i byn. Restauranger och liften på Kaunispää ligger på gångavstånd, så de passar familjer.',
    'Större villor åt Ivalohållet, med egen tomt och längre till grannarna.',
  ],
  siblings: [
    { name: 'Inari', href: '/destinations/inari', blurb: 'Längre norrut vid en stor sjö, centrum för den samiska kulturen.' },
    { name: 'Rovaniemi', href: '/destinations/rovaniemi', blurb: 'Lapplands huvudstad, Jultomtens by och mer service.' },
    { name: 'Levi', href: '/destinations/levi', blurb: 'En stor skidby som är lätt att ta sig till.' },
    { name: 'Glasigloor jämförda', href: '/glass-igloos', blurb: '11 anläggningar med glasigloor efter område och flygplats.' },
  ],
  anchorProperties: [
    { name: 'Kakslauttanen Arctic Resort', propertyQuery: 'Kakslauttanen Arctic Resort', sid: 'destination_saariselka_kakslauttanen', note: 'En stor iglooby 10 km söder om Saariselkä. Boka vinternätterna i god tid.' },
    { name: 'Star Arctic Hotel', propertyQuery: 'Star Arctic Hotel', sid: 'destination_saariselka_star_arctic', note: 'På fjället Kaunispää, med rum under glastak och utsikt över Saariselkä by.' },
    { name: 'Wilderness Hotel Muotka', propertyQuery: 'Wilderness Hotel Muotka', sid: 'destination_saariselka_muotka', note: 'Rum, timmerstugor och Aurora Cabins med glastak, i skogen vid en älv. Hotellet ordnar också safarier.' },
    { name: 'Alla boenden i Saariselkä', href: HOTEL_SEARCH_FOR('sv').saariselka, sid: 'destination_saariselka_all_search', note: 'Se alla hotell och stugor i Saariselkä på Sembo.' },
  ],
  transport: [
    { mode: 'plane', label: 'Från Ivalo flygplats (IVL)', detail: 'Flyg från Helsingfors året runt, på vintern även från till exempel London Gatwick och Paris. Saariselkä by ligger 25 km söderut, ungefär 25 minuter med bil.' },
    { mode: 'bus', label: 'Flygbussen från IVL', detail: '15 € till Saariselkä, 19 € till Kakslauttanen och 20 € till Kiilopää, enkel resa. Resan till Saariselkä tar ungefär 30 minuter. Bussen är anpassad till flygen, och du behöver inte boka plats.' },
    { mode: 'car', label: 'Taxi eller förbokad transfer', detail: 'Cirka 80–90 € till Saariselkä. På Kakslauttanen ingår transfer bara i den dyraste iglootypen och på Muotka bara i vissa paket, så kolla när du bokar.' },
    { mode: 'train', label: 'Nattåg Helsingfors–Rovaniemi', detail: 'Nattåg med VR till Rovaniemi, egen sovkupé från 59 €. Därifrån är det 3–4 timmar med buss eller tre timmar med hyrbil. Långsammare än att flyga till Ivalo.' },
  ],
  carRental: {
    href: CARS_FOR('sv').fromIvalo,
    sid: 'destination_saariselka_cars_ivl',
    airport: 'Upphämtning på Ivalo flygplats (IVL)',
    blurb: '25 min till Saariselkä, praktiskt även för en utflykt till Inari',
  },
  dayPlan: [
    { day: '01', title: 'Ankomst till en glasigloo', body: 'Flyget landar i Ivalo på eftermiddagen, och du är framme på en halvtimme. Checka in på Kakslauttanen, Star Arctic eller Muotka. Bastu, middag, och slå på norrskenslarmet.' },
    { day: '02', title: 'Snöskovandring i Urho Kekkonens nationalpark', body: 'En guidad snöskotur på en halv dag i Urho Kekkonens nationalpark. Lunch på hotellet, och resten av dagen är ledig.' },
    { day: '03', title: 'Huskyer och renar', body: 'Hundspannssafari på morgonen och renåkning på en gård på eftermiddagen. På kvällen bastu och ett dopp i isvaken, och sedan ut för att spana efter norrsken om himlen är klar.' },
    { day: '04', title: 'Hem via Inari', body: 'På morgonen kör du till Inarisjön, ungefär 50 minuter norrut, och besöker museet Siida. På kvällen flyger du från Ivalo eller stannar en natt till i Inari.' },
  ],
  heroH1: 'Glasigloor och boende i Saariselkä',
  seoTitle: 'Glasigloor och boende i Saariselkä',
  seoDescription: 'Var du ska bo i Saariselkä, Lappland. Kakslauttanens glasigloor, Star Arctic på Kaunispääfjället och Wilderness Hotel Muotka, vid Urho Kekkonens nationalpark.',
}

export default function Saariselka() {
  return (
    <DestinationPage
      slug="saariselka"
      name="Saariselkä"
      hero="saariselka"
      seoKeywords={['saariselka accommodation', 'saariselkä glass igloo', 'kakslauttanen', 'star arctic hotel', 'muotka wilderness lodge', 'where to stay in saariselkä', 'ukk park accommodation', 'ivalo cabin']}
      body={{ en, fi, de, ja, es, 'pt-BR': ptBR, 'zh-CN': zhCN, ko, fr, it, nl, sv }}
      highlightLinks={{
        3: { base: 'https://laplandvibes.com', path: '/northern-lights/' },
        5: { base: 'https://laplandskiresorts.com', path: '/resort/saariselka/' },
      }}
    />
  )
}
