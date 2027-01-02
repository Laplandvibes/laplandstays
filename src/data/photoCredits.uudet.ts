import type { PhotoEntry } from './photoCredits'

/**
 * Uuden ilmeen kuvat (24.12.2026, public/images/uusi): tekijä, paikka, lisenssi ja kuitti. Avain on tiedoston nimi ilman kokoa.
 * Omat kuvat ja vapaan lisenssin kuvat, ei tekoälykuvia. Näkyvä luettelo on alaosassa (components/KuvienTekijat.tsx).
 * Tarkistusten muistiinpanot ovat kuvarekisterissä, koska tämä tiedosto latautuu jokaisen kävijän selaimeen.
 */
export const UUDET_KUVAT: Record<string, PhotoEntry> = {
  // Yläkuvat 2.1.2027 (Vesa: yläkuva näyttää majoituksen, ei revontulta). Kohteiden omat kuvat Sembon hotellisivulta, ei rajausta tiedostossa.
  'yla-jaahotellit': {
    place: { latin: 'SnowVillage, Lainio, Kittilä', ja: 'SnowVillage、ライニオ、キッティラ', ko: 'SnowVillage, 라이니오, 키틸래', 'zh-CN': 'SnowVillage、Lainio、基蒂萊' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Lainio Snow Village Kittilä 20190417 02.jpg', url: 'https://commons.wikimedia.org/wiki/File:Lainio_Snow_Village_Kittil%C3%A4_20190417_02.jpg',
      license: 'CC0 1.0', author: 'Estormiz', date: '2019-04-17', retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'mukavuus-palju': {
    partnerCredit: 'Sembo',
    place: { latin: 'Pyhä Igloos, Pyhätunturi', ja: 'Pyhä Igloos、ピュハトゥントゥリ' },
    receipt: {
      source: 'Sembo', id: 'i.travelapi.com/lodging/29000000/28930000/28927700/28927628/9bdf30e3.jpg', url: 'https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/901011', license: 'Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois', author: 'Pyhä Igloos / Sembo', date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-inari': {
    partnerCredit: 'Sembo',
    place: { latin: "Wilderness Hotel Nellim & Igloos, Inari", ja: "Wilderness Hotel Nellim & Igloos、イナリ", ko: "Wilderness Hotel Nellim & Igloos, 이나리", 'zh-CN': "Wilderness Hotel Nellim & Igloos、伊納里" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/25000000/24050000/24043900/24043818/ec4374b2.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/754136", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Wilderness Hotel Nellim & Igloos / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-levi': {
    partnerCredit: 'Sembo',
    place: { latin: "Northern Lights Village Levi, Levi", ja: "Northern Lights Village Levi、レヴィ", ko: "Northern Lights Village Levi, 레비", 'zh-CN': "Northern Lights Village Levi、萊維" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/32000000/31370000/31367700/31367688/4e4a960b.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/1000377", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Northern Lights Village Levi / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-rovaniemi': {
    partnerCredit: 'Sembo',
    place: { latin: "Villa Happy Fox, Rovaniemi", ja: "Villa Happy Fox、ロヴァニエミ", ko: "Villa Happy Fox, 로바니에미", 'zh-CN': "Villa Happy Fox、羅瓦涅米" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/47000000/46290000/46288600/46288575/79b4bd46.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/1845516", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Villa Happy Fox / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-saariselka': {
    partnerCredit: 'Sembo',
    place: { latin: "Aurora Collection Saariselkä, Saariselkä", ja: "Aurora Collection Saariselkä、サーリセルカ", ko: "Aurora Collection Saariselkä, 사리셀카", 'zh-CN': "Aurora Collection Saariselkä、薩利色爾卡" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/74000000/73530000/73527000/73526981/3fd0eab2.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/3228607", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Aurora Collection Saariselkä / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-yllas': {
    partnerCredit: 'Sembo',
    place: { latin: "Holiday Club Ylläs, Ylläs", ja: "Holiday Club Ylläs、ユッラス" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/46000000/45170000/45160300/45160255/9c169dce.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/1813210", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Holiday Club Ylläs / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-ruka': {
    partnerCredit: 'Sembo',
    place: { latin: "Ski-Inn RukaValley, Ruka, Kuusamo" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/43000000/42700000/42692200/42692152/33d614c0.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/1782098", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Ski-Inn RukaValley / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-pyha': {
    partnerCredit: 'Sembo',
    place: { latin: "Hotel Pyhätunturi, Pyhätunturi" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/3000000/2470000/2469100/2469006/9c75c20d.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/480856", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Hotel Pyhatunturi / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-levi': {
    partnerCredit: 'Sembo',
    place: { latin: "Villa Mäkitupa, Levi", ja: "Villa Mäkitupa、レヴィ", ko: "Villa Mäkitupa, 레비", 'zh-CN': "Villa Mäkitupa、萊維" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/135000000/134350000/134343600/134343564/e386659c.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/28914218", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Villa Mäkitupa / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-saariselka': {
    partnerCredit: 'Sembo',
    place: { latin: "Sielikkö Aurora Log Villas, Saariselkä", ja: "Sielikkö Aurora Log Villas、サーリセルカ", ko: "Sielikkö Aurora Log Villas, 사리셀카", 'zh-CN': "Sielikkö Aurora Log Villas、薩利色爾卡" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/120000000/120000000/119994700/119994696/dd6dc20f.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/18297095", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Sielikkö Aurora Log Villas / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-inari': {
    partnerCredit: 'Sembo',
    place: { latin: "Wilderness Hotel Nangu & Igloos, Inari", ja: "Wilderness Hotel Nangu & Igloos、イナリ", ko: "Wilderness Hotel Nangu & Igloos, 이나리", 'zh-CN': "Wilderness Hotel Nangu & Igloos、伊納里" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/25000000/24050000/24043800/24043777/1b854762.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/766612", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Wilderness Hotel Nangu & Igloos / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-utsjoki': {
    partnerCredit: 'Sembo',
    place: { latin: "Napakettu Holiday Village, Utsjoki" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/125000000/124570000/124563200/124563193/40953211.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/25203833", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Napakettu Holiday Village / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-muonio': {
    partnerCredit: 'Sembo',
    place: { latin: "Arctic Skylight Lodge, Muonio" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/54000000/53310000/53308500/53308460/25d770ea.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/1915742", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Arctic Skylight Lodge / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-kittila': {
    partnerCredit: 'Sembo',
    place: { latin: "Atlantis Village, Kittilä" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/31000000/30090000/30084700/30084679/b8954dfd.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/923244", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Atlantis Village / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-sodankyla': {
    partnerCredit: 'Sembo',
    place: { latin: "Wilderness Hotel Muotka & Igloos, Sodankylä" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/25000000/24050000/24043800/24043751/7c42fcc1.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/766605", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Wilderness Hotel Muotka & Igloos / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-salla': {
    partnerCredit: 'Sembo',
    place: { latin: "Sallatunturin Tuvat, Salla" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/24000000/23330000/23326800/23326749/74c9daa1.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/798910", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Sallatunturin Tuvat / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-kemijarvi': {
    partnerCredit: 'Sembo',
    place: { latin: "Hotelli Suomutunturi, Kemijärvi" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/15000000/14740000/14733300/14733239/bd854903.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/302568", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Hotelli Suomutunturi / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-posio': {
    partnerCredit: 'Sembo',
    place: { latin: "Livo Arctic, Posio" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/105000000/104090000/104084600/104084568/8f12cfc4.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/11426617", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Livo Arctic / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-mokit-pello': {
    partnerCredit: 'Sembo',
    place: { latin: "North Resort, Pello" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/140000000/139160000/139157900/139157804/f6528530.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/31022216", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "North Resort / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-etusivu': {
    partnerCredit: 'Sembo',
    place: { latin: "Wilderness Hotel Muotka & Igloos, Saariselkä" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/25000000/24050000/24043800/24043751/377c4d2b.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/766605", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Wilderness Hotel Muotka & Igloos / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-tyypit': {
    partnerCredit: 'Sembo',
    place: { latin: "Arctic Nook, Rovaniemi" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/120000000/119810000/119804800/119804775/4fe0c1f3.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/25359857", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Arctic Nook / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'yla-milloin': {
    partnerCredit: 'Sembo',
    place: { latin: "Nova Skyland Hotel, Rovaniemi" },
    receipt: {
      source: 'Sembo', id: "i.travelapi.com/lodging/22000000/21040000/21030200/21030116/309124b2.jpg", url: "https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/905083", license: "Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois", author: "Nova Skyland Hotel / Sembo", date: 'ei tiedossa',
      retrieved: '2027-01-02', priceEur: 0,
    },
  },
  'levi-talvi': {
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "Pixabay", id: "pixabay:2315082", url: "https://pixabay.com/photos/winter-levi-lapland-snow-cold-2315082/", license: "Pixabay Content License", author: "Jeesala", date: "julkaistu 2017-05-15",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'levi-kesa': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260720_165523_70b0c7a7", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-20",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-enontekio': {
    credit: { author: "Tadeáš Gregor", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Poroj%C3%A4rvi_wilderness_hut.jpg" },
    place: { latin: "Porojärvi, Enontekiö" },
    receipt: {
      source: "Wikimedia Commons", id: "Porojärvi wilderness hut.jpg", url: "https://commons.wikimedia.org/wiki/File:Poroj%C3%A4rvi_wilderness_hut.jpg", license: "CC BY-SA 4.0", author: "Tadeáš Gregor", date: "2010-03-14",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-utsjoki': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Utsjoki" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261013_135316", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-13",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-muonio': {
    credit: { author: "Ximonic (Simo Räsänen)", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:A_snowy_landscape_on_Lommoltunturi,_Muonio,_Finland,_2019_January_-_2.jpg" },
    place: { latin: "Lommoltunturi, Muonio" },
    receipt: {
      source: "Wikimedia Commons", id: "A snowy landscape on Lommoltunturi, Muonio, Finland, 2019 January - 2.jpg", url: "https://commons.wikimedia.org/wiki/File:A_snowy_landscape_on_Lommoltunturi,_Muonio,_Finland,_2019_January_-_2.jpg", license: "CC BY-SA 3.0", author: "Ximonic (Simo Räsänen)", date: "2019-01-17",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-kittila': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Levitunturi, Kittilä" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260720_203634_e3f096a0", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-20",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-sodankyla': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Sodankylä" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261011_161256", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-11",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-salla': {
    place: { latin: "Kylmähede, Salla" },
    receipt: {
      source: "Wikimedia Commons", id: "Kylmäheteen tuvan viereinen suolampi Sallassa.JPG", url: "https://commons.wikimedia.org/wiki/File:Kylm%C3%A4heteen_tuvan_viereinen_suolampi_Sallassa.JPG", license: "Public domain", author: "MKFI", date: "2023-09-05",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-kemijarvi': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Kemijärvi" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260718_211725_b674a7f6", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-18",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-kemijarvi-talvi': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Kemijärvi" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:IMG_5399", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-16",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-posio': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Livojärvi, Posio" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261010_134149", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-10",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-pello': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Turtola, Pello" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260721_180152_13f74d97", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-21",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'toimitus-hero': {
    partnerCredit: 'LaplandVibes',
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261013_152942", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-13",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-levi': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260720_172515", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-20",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-ruka': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260717_174915", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-17",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-pyha-luosto': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Pyhätunturi" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260719_160540_b0f38852", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-19",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-rovaniemi-talvi': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:olli_k07", url: "", license: "oma", author: "LaplandVibes", date: "2026-11-30",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kausi-ruska': {
    place: { latin: "Muonio" },
    receipt: {
      source: "Pexels", id: "pexels:15884204", url: "https://www.pexels.com/photo/15884204/", license: "Pexels License", author: "Veli-Jussi Lietsala", date: "kuvattu 2021-09-20, julkaistu 2023-03-10",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kausi-keskiyo': {
    credit: { author: "Tevfik Teker", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Midnight_Sun_in_Inari_-_panoramio_(2).jpg", cropped: true },
    place: { latin: "Inari" },
    receipt: {
      source: "Wikimedia Commons", id: "Midnight Sun in Inari - panoramio (2).jpg", url: "https://commons.wikimedia.org/wiki/File:Midnight_Sun_in_Inari_-_panoramio_(2).jpg", license: "CC BY 3.0", author: "Tevfik Teker", date: "2013-06-13",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mukavuus-rinne': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260720_173655", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-20",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mukavuus-keittio': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Inari" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261012_192634", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-12",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mukavuus-sauna': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Inari" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261012_192815", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-12",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'iglut-hero': {
    credit: { author: "Macro Monster", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:%E8%8A%AC%E8%98%AD%E7%8E%BB%E7%92%83%E5%B1%8B%E5%8C%97%E6%A5%B5_(49529994982).jpg" },
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Wikimedia Commons", id: "芬蘭玻璃屋北極 (49529994982).jpg", url: "https://commons.wikimedia.org/wiki/File:%E8%8A%AC%E8%98%AD%E7%8E%BB%E7%92%83%E5%B1%8B%E5%8C%97%E6%A5%B5_(49529994982).jpg", license: "CC BY-SA 2.0", author: "Macro Monster", date: "2020-01-29",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'etusivu-kesa': {
    credit: { author: "Tevfik Teker", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Inari,_Finland_-_panoramio_(9).jpg", cropped: true },
    place: { latin: "Inari" },
    receipt: {
      source: "Wikimedia Commons", id: "Inari, Finland - panoramio (9).jpg", url: "https://commons.wikimedia.org/wiki/File:Inari,_Finland_-_panoramio_(9).jpg", license: "CC BY 3.0", author: "Tevfik Teker", date: "2013-06-13",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'tyyppi-rantamokki': {
    receipt: {
      source: "Pexels", id: "pexels:35728990", url: "https://www.pexels.com/photo/35728990/", license: "Pexels License", author: "Ivan Dražić", date: "kuvattu 2026-01-18, julkaistu 2026-01-18",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'tyyppi-puumaja': {
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Pexels", id: "pexels:37131466", url: "https://www.pexels.com/photo/37131466/", license: "Pexels License", author: "Mingyang LIU", date: "kuvattu 2026-03-28, julkaistu 2026-04-17",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mukavuus-revontuli': {
    credit: { author: "Timo Newton-Syms", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Northern_Lights_(40234785864).jpg" },
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Wikimedia Commons", id: "Northern Lights (40234785864).jpg", url: "https://commons.wikimedia.org/wiki/File:Northern_Lights_(40234785864).jpg", license: "CC BY-SA 2.0", author: "Timo Newton-Syms", date: "2018-02-22",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'muisto-hiljaisuus': {
    place: { latin: "Kolari" },
    receipt: {
      source: "Pexels", id: "pexels:20519069", url: "https://www.pexels.com/photo/20519069/", license: "Pexels License", author: "Peter Meyer", date: "kuvattu 2024-01-24, julkaistu 2024-03-05",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'muisto-sauna': {
    credit: { author: "johanleijon", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://www.flickr.com/photos/30981697@N03/4206093873/" },
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Flickr", id: "flickr:4206093873", url: "https://www.flickr.com/photos/30981697@N03/4206093873/", license: "CC BY-SA 2.0", author: "johanleijon", date: "2009-12-20",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'muisto-taivas': {
    credit: { author: "Javier Casado Tirado", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Aurora_boreal_cerca_de_Enontekio_-_panoramio.jpg" },
    place: { latin: "Hetta, Enontekiö" },
    receipt: {
      source: "Wikimedia Commons", id: "Aurora boreal cerca de Enontekio - panoramio.jpg", url: "https://commons.wikimedia.org/wiki/File:Aurora_boreal_cerca_de_Enontekio_-_panoramio.jpg", license: "CC BY-SA 3.0", author: "Javier Casado Tirado", date: "2011-03-12",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'varaus-tupa': {
    credit: { author: "Timo Newton-Syms", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ruka_Log_Cabin_(2166656897).jpg" },
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Wikimedia Commons", id: "Ruka Log Cabin (2166656897).jpg", url: "https://commons.wikimedia.org/wiki/File:Ruka_Log_Cabin_(2166656897).jpg", license: "CC BY-SA 2.0", author: "Timo Newton-Syms", date: "2007-12-31",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kausi-revontuli': {
    credit: { author: "Timo Newton-Syms", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Boxing_Day_Aurora_(38531273465).jpg" },
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Wikimedia Commons", id: "Boxing Day Aurora (38531273465).jpg", url: "https://commons.wikimedia.org/wiki/File:Boxing_Day_Aurora_(38531273465).jpg", license: "CC BY-SA 2.0", author: "Timo Newton-Syms", date: "2017-12-26",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kausi-hiihto': {
    credit: { author: "Tadeáš Gregor", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pitsusk%C3%B6ngas_Canyon_-_panoramio.jpg" },
    place: { latin: "Pihtsusköngäs, Enontekiö" },
    receipt: {
      source: "Wikimedia Commons", id: "Pitsusköngas Canyon - panoramio.jpg", url: "https://commons.wikimedia.org/wiki/File:Pitsusk%C3%B6ngas_Canyon_-_panoramio.jpg", license: "CC BY-SA 3.0", author: "Tadeáš Gregor", date: "2010-03-09",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'yllas-talvi': {
    place: { latin: "Äkäslompolo, Kolari" },
    receipt: {
      source: "Pixabay", id: "pixabay:3436068", url: "https://pixabay.com/photos/snow-winter-landscape-%C3%A4k%C3%A4slompolo-3436068/", license: "Pixabay Content License", author: "emmakara", date: "julkaistu 2018-05-28",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'rovaniemi-pajakyla': {
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Pexels", id: "pexels:36211684", url: "https://www.pexels.com/photo/36211684/", license: "Pexels License", author: "Julias Torten und Törtchen", date: "2026-02-18 (julkaisupäivä)",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'inari-talvi': {
    place: { latin: "Inari" },
    receipt: {
      source: "Pixabay", id: "pixabay:2163331", url: "https://pixabay.com/photos/aurora-borealis-finland-inari-2163331/", license: "Pixabay Content License", author: "giulianabencovich", date: "julkaistu 2017-03-22",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-yllas-talvi': {
    place: { latin: "Ylläsjärvi, Kolari" },
    receipt: {
      source: "Pexels", id: "pexels:19896939", url: "https://www.pexels.com/photo/19896939/", license: "Pexels License", author: "Fanny Hagan-Södervall", date: "kuvattu 2023-12-28, julkaistu 2024-01-17",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-levi-talvi': {
    place: { latin: "Levi, Sirkka, Kittilä" },
    receipt: {
      source: "Pexels", id: "pexels:19142430", url: "https://www.pexels.com/photo/ski-slope-and-clear-sky-19142430/", license: "Pexels License", author: "Kristin Lis", date: "kuvattu 2023-03-28, julkaistu 2023-11-15",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-ruka-talvi': {
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Pexels", id: "pexels:28857870", url: "https://www.pexels.com/photo/28857870/", license: "Pexels License", author: "Rob Mowe", date: "julkaistu 2024-10-09 (kuvausaikaa sivulla ei ole)",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-pyha-luosto-talvi': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Pyhä-Luosto" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:IMG_3488@7.5s", url: "", license: "oma", author: "LaplandVibes", date: "2026-02-23T14:56:52+02:00",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-inari-talvi': {
    place: { latin: "Inari" },
    receipt: {
      source: "Pexels", id: "pexels:4993192", url: "https://www.pexels.com/photo/4993192/", license: "Pexels License", author: "Francesco Ungaro", date: "kuvattu 2020-01-31, julkaistu 2020-07-31",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-saariselka-talvi': {
    credit: { author: "Nicolas Buffler", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Village_de_Saariselk%C3%A4_Laponie_2019_(46535194454).jpg" },
    place: { latin: "Saariselkä, Inari" },
    receipt: {
      source: "Wikimedia Commons", id: "Village de Saariselkä Laponie 2019 (46535194454).jpg", url: "https://commons.wikimedia.org/wiki/File:Village_de_Saariselk%C3%A4_Laponie_2019_(46535194454).jpg", license: "CC BY-SA 2.0", author: "Nicolas Buffler", date: "2019-02-23",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-posio-talvi': {
    credit: { author: "Ninara", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Riisitunturi,_Finland_-_49651957241.jpg", cropped: true },
    place: { latin: "Riisitunturi, Posio" },
    receipt: {
      source: "Wikimedia Commons", id: "Riisitunturi, Finland - 49651957241.jpg", url: "https://commons.wikimedia.org/wiki/File:Riisitunturi,_Finland_-_49651957241.jpg", license: "CC BY 2.0", author: "Ninara", date: "2020-02-20",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-kittila-talvi': {
    credit: { author: "Juha Kinnunen", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Lainio_tunturi_(49687498277).jpg", cropped: true },
    place: { latin: "Lainiotunturi, Kittilä" },
    receipt: {
      source: "Wikimedia Commons", id: "Lainio tunturi (49687498277).jpg", url: "https://commons.wikimedia.org/wiki/File:Lainio_tunturi_(49687498277).jpg", license: "CC BY 2.0", author: "Juha Kinnunen", date: "2020-03-20",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'ruka-talvi': {
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Pixabay", id: "pixabay:583806", url: "https://pixabay.com/photos/ski-resort-slopes-winter-kuusamo-583806/", license: "Pixabay Content License", author: "annamaril", date: "julkaistu 2014-12-30",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mokit-levi': {
    credit: { author: "Alexius Manfelt", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sikkola_sunset_20070208.jpg" },
    place: { latin: "Sikkola, Kittilä" },
    receipt: {
      source: "Wikimedia Commons", id: "Sikkola sunset 20070208.jpg", url: "https://commons.wikimedia.org/wiki/File:Sikkola_sunset_20070208.jpg", license: "CC BY-SA 3.0", author: "Alexius Manfelt", date: "2007-02-08",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mokit-yllas': {
    place: { latin: "Ylläs, Kolari" },
    receipt: {
      source: "Pixabay", id: "pixabay:7698851", url: "https://pixabay.com/photos/cabin-hut-snow-winter-snowy-7698851/", license: "Pixabay Content License", author: "kerttu", date: "2023-01-06 (julkaisupäivä)",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mokit-ruka': {
    credit: { author: "Timo Newton-Syms", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Satellite_Dishes_(25221918615).jpg" },
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Wikimedia Commons", id: "Satellite Dishes (25221918615).jpg", url: "https://commons.wikimedia.org/wiki/File:Satellite_Dishes_(25221918615).jpg", license: "CC BY-SA 2.0", author: "Timo Newton-Syms", date: "2016-02-23",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mokit-saariselka': {
    credit: { author: "Nicolas Buffler from Guilherand Granges, France", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Village_de_Saariselk%C3%A4_Laponie_2019_(47258681321).jpg" },
    place: { latin: "Saariselkä, Inari" },
    receipt: {
      source: "Wikimedia Commons", id: "Village de Saariselkä Laponie 2019 (47258681321).jpg", url: "https://commons.wikimedia.org/wiki/File:Village_de_Saariselk%C3%A4_Laponie_2019_(47258681321).jpg", license: "CC BY-SA 2.0", author: "Nicolas Buffler from Guilherand Granges, France", date: "2019-02-22",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mokit-pyha-luosto': {
    place: { latin: "Pelkosenniemi" },
    receipt: {
      source: "Pexels", id: "pexels:39974691", url: "https://www.pexels.com/photo/snowy-landscape-in-pelkosenniemi-finland-39974691/", license: "Pexels License", author: "Michelle Chadwick", date: "2023-12-05",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mokit-rovaniemi': {
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Pexels", id: "pexels:34705105", url: "https://www.pexels.com/photo/34705105/", license: "Pexels License", author: "Manish Jain", date: "2025-03-06",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mokit-inari': {
    credit: { author: "Ninara from Helsinki, Finland", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Y1A9684_Lapland_(15620709279).jpg", cropped: true },
    place: { latin: "Inari" },
    receipt: {
      source: "Wikimedia Commons", id: "Y1A9684 Lapland (15620709279).jpg", url: "https://commons.wikimedia.org/wiki/File:Y1A9684_Lapland_(15620709279).jpg", license: "CC BY 2.0", author: "Ninara from Helsinki, Finland", date: "2014-11-12",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'eksynyt': {
    place: { latin: "Pallas" },
    receipt: {
      source: "Pixabay", id: "pixabay:742188", url: "https://pixabay.com/photos/mountain-in-lapland-lapland-finland-742188/", license: "Pixabay Content License", author: "ssaratuulia", date: "julkaistu 2015-05-01",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kohde-rovaniemi': {
    credit: { author: "Richard Mortel", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rovaniemi,_Finland_(6)_(36547217671).jpg", cropped: true },
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Wikimedia Commons", id: "Rovaniemi, Finland (6) (36547217671).jpg", url: "https://commons.wikimedia.org/wiki/File:Rovaniemi,_Finland_(6)_(36547217671).jpg", license: "CC BY 2.0", author: "Richard Mortel", date: "2017-07-16",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
}
