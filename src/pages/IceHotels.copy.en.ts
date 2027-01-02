import type { IceHotelsCopy } from './IceHotels.copy.types'

/**
 * English ice- and snow-hotel page, /ice-hotels (22.10.2026). Demand measured with OpenSEO, UK market,
 * 22.10.2026: ice hotel finland 590/month, ice hotel lapland 480, snow village
 * finland 320, ice hotel rovaniemi 320 (LAPLANDSTAYS-AUDIT-2026-09-16.md §10). The SERP for "ice hotel
 * lapland" is mostly Finnish hotels; "ice hotel" alone (5,400) is the ICEHOTEL in Sweden.
 *
 * Every fact was read on the property's own website on 22.10.2026 (airport times and distances too).
 * Not on the page on purpose: the SnowCastle of Kemi as a place to sleep (no snow hotel at the moment),
 * Snowman World as a hotel (no overnight stays), any "ice castle" or "ice gallery" in Levi (none exists
 * this season), prices.
 */
const en: IceHotelsCopy = {
  seo: {
    title: 'Ice Hotels in Finnish Lapland. Where to Sleep in the Snow',
    description:
      'Places to sleep in the snow in Finnish Lapland, such as SnowVillage near Ylläs and snow igloos near Pyhä. What a night includes and what you can visit by day.',
  },
  breadcrumbHome: 'Home',
  breadcrumbPage: 'Ice hotels in Finnish Lapland',
  keywords: ['ice hotel finland', 'ice hotel lapland', 'snow village finland', 'lapland snow village', 'ice hotel rovaniemi', 'snow hotel lapland'],
  adBadge: 'Contains affiliate links',
  h1: 'Ice Hotels in Finnish Lapland',
  lead:
    'In winter 2026–27 you can sleep in a room built of snow at places such as SnowVillage near Ylläs and the snow igloos of Lucky Ranch near Pyhä. The best-known ice hotel, ICEHOTEL, is in Sweden. This page explains what each night includes and which places you can visit without staying the night.',
  heroAlt: "A snow building with an arched doorway at SnowVillage in Lainio, near Ylläs, under a blue sky",

  staysEyebrow: 'Snow hotels in Lapland',
  staysH2: 'Where you can sleep in the snow',
  staysIntro:
    'Here are two places in Finnish Lapland. Both are rebuilt every winter, so the rooms, themes and dates change from year to year. Below is what each place says on its own website about the coming season.',
  snowVillage: {
    name: 'Lapland Hotels SnowVillage',
    place: 'Lainio, Kittilä, near Ylläs',
    facts: [
      'Open from 25 December 2026 to 4 April 2027, daily 10:00–22:00.',
      'Built from scratch out of snow and natural ice every year since 2001. The theme for winter 2026–27 is Ice Age, after the film series.',
      'The only place to stay overnight is one snow suite for two, sold as a package with a guided tour, dinner in the Ice Restaurant, a kota cabin with a sauna and hot tub, and breakfast in a warm restaurant. You book it with SnowVillage by email, and its web page still describes winter 2025–26.',
      'A bus runs daily from Levi and Ylläs during opening hours.',
    ],
  },
  luckyRanch: {
    name: 'Lucky Ranch snow igloos',
    place: 'Pyhäjärvi village, Pelkosenniemi, about 10 km from Pyhä',
    facts: [
      'The snow igloos are rebuilt every December, and the temperature inside is always below 0 °C.',
      'You sleep in a normal bed with a warm sleeping bag and a hot water bottle, and a light breakfast is included.',
      'A warm basecamp stands next to the igloos, and the toilets and showers in the ranch’s saloon are open all night for igloo guests.',
      'The ranch recommends the igloos for healthy adults and children, and sells the nights on its own website.',
    ],
  },

  nearby: { title: "A warm room nearby", yllas: "All Ylläs accommodation", pyha: "All Pyhä accommodation", yllasGuide: "Guide to Ylläs", pyhaGuide: "Guide to Pyhä and Luosto" },

  nightEyebrow: 'Before you book',
  nightH2: 'What a night in the snow is like',
  night: [
    { title: 'It stays below zero', body: "The snow igloos at Lucky Ranch are always below 0 °C. The cold is part of the night. If you want a heated room, choose a glass igloo." },
    { title: 'The sleeping bag does the work', body: "Lucky Ranch provides warm sleeping bags and hot water bottles. You do not need to bring your own." },
    { title: 'A warm room is next door', body: "Lucky Ranch has a warm basecamp beside the igloos. If the night gets too cold, you have somewhere to go." },
    { title: 'Children', body: "Lucky Ranch recommends its igloos for healthy adults and children. SnowVillage does not state an age rule, so ask before you book." },
  ],

  visitsEyebrow: 'Without staying the night',
  visitsH2: 'Snow and ice you can visit by day',
  visitsIntro:
    'You can also walk through rooms of snow and ice without sleeping there. SnowVillage sells day tickets. Snowman World and the SnowCastle of Kemi are for day visits only.',
  visitHeaders: { name: 'Place', place: 'Where', season: 'Season', what: 'What you see' },
  visits: [
    {
      name: 'Lapland Hotels SnowVillage',
      place: 'Lainio, Kittilä',
      season: '25 December 2026 – 4 April 2027, daily 10:00–22:00',
      what: 'Snow and ice art, the ice bar, a space for weddings, a snow suite, a cinema and an ice slide. Tickets are sold only at reception, and guided tours must be booked in advance.',
    },
    {
      name: 'Snowman World',
      place: 'Santa Claus Village, 8 km from Rovaniemi centre',
      season: '6 December 2026 – 17 March 2027',
      what: 'A snow and ice park with activities, food and drinks. It does not sell overnight stays.',
    },
    {
      name: 'SnowCastle of Kemi',
      place: 'Kemi, 8 km from Kemi-Tornio Airport',
      season: 'Winter park January – early April (2027 dates not yet published), SnowExperience all year',
      what: 'The snow castle itself has not been built for years, and there is no snow hotel at the moment. The indoor SnowExperience is kept at −5 °C all year.',
    },
  ],

  swedenEyebrow: 'Good to know',
  swedenH2: 'The ICEHOTEL is in Sweden',
  swedenBody: [
    'When people say “ice hotel”, they often mean the ICEHOTEL in Jukkasjärvi, near Kiruna in Swedish Lapland. Its winter hotel is open from December to April, and ICEHOTEL 365 has rooms of ice and snow all year.',
    'It is not in Finland, so it is not on the list above. This site covers Finnish Lapland.',
  ],

  nextEyebrow: 'Warmer options',
  nextH2: 'If one cold night is enough',
  next: [
    [
      'A glass igloo is a heated room with the sky above the bed. We compare 10 glass igloo resorts on the ',
      { to: '/glass-igloos', label: 'glass igloo page' },
      '.',
    ],
    [
      'For the rest of the week, the ',
      { to: '/cabins', label: 'cabin pages' },
      ' list rental cabins in each area of Lapland, with the distance to the nearest village.',
    ],
  ],

  checkedNote:
    'Details checked on each place’s own website on 22 October 2026. Snow hotels are rebuilt every winter, so dates and what a night includes can change. Check the property’s own page before you book.',
}

export default en
