import type { PhotoEntry } from './photoCredits'

/**
 * Uuden ilmeen kuvat (24.12.2026, public/images/uusi): tekijä, paikka, lisenssi ja kuitti. Avain on tiedoston nimi ilman kokoa.
 * Omat kuvat ja vapaan lisenssin kuvat, ei tekoälykuvia. Näkyvä luettelo on alaosassa (components/KuvienTekijat.tsx).
 * Tarkistusten muistiinpanot ovat kuvarekisterissä, koska tämä tiedosto latautuu jokaisen kävijän selaimeen.
 */
export const UUDET_KUVAT: Record<string, PhotoEntry> = {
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
    credit: { author: "Tevfik Teker", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Midnight_Sun_in_Inari_-_panoramio_(2).jpg" },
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
  'mukavuus-palju': {
    place: { latin: "Karjalohja, Lohja" },
    receipt: {
      source: "Unsplash", id: "DMV8OT6YzQM", url: "https://unsplash.com/photos/a-small-cabin-with-a-hot-tub-in-the-snow-DMV8OT6YzQM", license: "Unsplash License", author: "Artturi Jalli", date: "julkaistu 2022-03-12",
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
    credit: { author: "Tevfik Teker", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Inari,_Finland_-_panoramio_(9).jpg" },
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
  'tyyppi-rinne': {
    credit: { author: "Timo Newton-Syms", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ruka_Cottage_(6636501879).jpg" },
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Wikimedia Commons", id: "Ruka Cottage (6636501879).jpg", url: "https://commons.wikimedia.org/wiki/File:Ruka_Cottage_(6636501879).jpg", license: "CC BY-SA 2.0", author: "Timo Newton-Syms", date: "2012-01-04",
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
    place: { latin: "Pyhä-Luosto, Lappi" },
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
    credit: { author: "Ninara", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Riisitunturi,_Finland_-_49651957241.jpg" },
    place: { latin: "Riisitunturi, Posio" },
    receipt: {
      source: "Wikimedia Commons", id: "Riisitunturi, Finland - 49651957241.jpg", url: "https://commons.wikimedia.org/wiki/File:Riisitunturi,_Finland_-_49651957241.jpg", license: "CC BY 2.0", author: "Ninara", date: "2020-02-20",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'alue-kittila-talvi': {
    credit: { author: "Juha Kinnunen", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Lainio_tunturi_(49687498277).jpg" },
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
    credit: { author: "Ninara from Helsinki, Finland", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Y1A9684_Lapland_(15620709279).jpg" },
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
    credit: { author: "Richard Mortel", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rovaniemi,_Finland_(6)_(36547217671).jpg" },
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Wikimedia Commons", id: "Rovaniemi, Finland (6) (36547217671).jpg", url: "https://commons.wikimedia.org/wiki/File:Rovaniemi,_Finland_(6)_(36547217671).jpg", license: "CC BY 2.0", author: "Richard Mortel", date: "2017-07-16",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
}
