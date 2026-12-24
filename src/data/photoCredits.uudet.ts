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
    place: { latin: "Olos, Muonio" },
    receipt: {
      source: "Unsplash", id: "V3gicYepyLw", url: "https://unsplash.com/photos/winter-sunset-over-a-snowy-landscape-V3gicYepyLw", license: "Unsplash License", author: "Oscar Brouchot", date: "julkaistu 2025-03-19",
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
  'tyyppi-iglu': {
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "Unsplash", id: "leaml6425xU", url: "https://unsplash.com/photos/a-night-time-scene-of-a-cabin-in-the-woods-leaml6425xU", license: "Unsplash License", author: "Illia Panasenko", date: "julkaistu 2022-01-13",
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
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Unsplash", id: "HceE_AJ7GoE", url: "https://unsplash.com/photos/snow-covered-trees-and-a-ski-lift-in-the-background-HceE_AJ7GoE", license: "Unsplash License", author: "Henniina Salomäki", date: "julkaistu 2025-01-24",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'tyyppi-puumaja': {
    receipt: {
      source: "Unsplash", id: "WC8ct970OSc", url: "https://unsplash.com/photos/aurora-borealis-over-snowy-cabin-WC8ct970OSc", license: "Unsplash License", author: "Regard Vrai IDF", date: "julkaistu 2026-10-19",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mukavuus-revontuli': {
    place: { latin: "Pallas" },
    receipt: {
      source: "Unsplash", id: "InET0AwCX48", url: "https://unsplash.com/photos/a-cabin-in-the-snow-under-a-green-aurora-bore-InET0AwCX48", license: "Unsplash License", author: "Hendrik Morkel", date: "julkaistu 2022-01-31",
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
    place: { latin: "Muonio" },
    receipt: {
      source: "Unsplash", id: "j9H1arwi_ao", url: "https://unsplash.com/photos/cozy-cabin-with-wood-stove-overlooking-a-serene-lake-j9H1arwi_ao", license: "Unsplash License", author: "Hendrik Morkel", date: "julkaistu 2025-09-26",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'muisto-taivas': {
    place: { latin: "Kittilä" },
    receipt: {
      source: "Unsplash", id: "pNwf0vjFMRo", url: "https://unsplash.com/photos/a-green-and-red-aurora-bore-in-the-night-sky-pNwf0vjFMRo", license: "Unsplash License", author: "Christian Ruehmer", date: "julkaistu 2022-12-26",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'varaus-tupa': {
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Unsplash", id: "_eBT8KCpOOg", url: "https://unsplash.com/photos/white-and-brown-window-curtain-_eBT8KCpOOg", license: "Unsplash License", author: "Robert Tjalondo", date: "julkaistu 2020-03-16",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kausi-revontuli': {
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "Unsplash", id: "kV7NcU7oiV4", url: "https://unsplash.com/photos/a-snowy-landscape-with-a-tree-covered-in-snow-and-an-aurora-light-in-the-background-kV7NcU7oiV4", license: "Unsplash License", author: "Janosch Jost", date: "julkaistu 2025-01-29",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'kausi-hiihto': {
    place: { latin: "Kilpisjärvi, Enontekiö" },
    receipt: {
      source: "Unsplash", id: "55utip-GkRQ", url: "https://unsplash.com/photos/a-man-riding-skis-down-a-snow-covered-slope-55utip-GkRQ", license: "Unsplash License", author: "Taneli Kantanen", date: "julkaistu 2023-08-22",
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
    place: { latin: "Pyhätunturi, Pelkosenniemi" },
    receipt: {
      source: "Unsplash", id: "AFWqmU8QtVg", url: "https://unsplash.com/photos/a-man-riding-skis-down-the-side-of-a-snow-covered-slope-AFWqmU8QtVg", license: "Unsplash License", author: "Taneli Kantanen", date: "julkaistu 2023-09-03",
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
    place: { latin: "Saariselkä, Inari" },
    receipt: {
      source: "Unsplash", id: "249eztzqpog", url: "https://unsplash.com/photos/a-person-riding-a-snow-bike-on-a-snowy-surface-249eztzqpog", license: "Unsplash License", author: "Hendrik Morkel", date: "julkaistu 2023-01-02",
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
  'alue-sodankyla-talvi': {
    place: { latin: "Sodankylä" },
    receipt: {
      source: "Unsplash", id: "5cBwhll98Nk", url: "https://unsplash.com/photos/green-trees-covered-with-snow-under-blue-sky-during-night-time-5cBwhll98Nk", license: "Unsplash License", author: "Stas Haas", date: "julkaistu 2020-02-12",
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
    place: { latin: "Oulanka, Kuusamo" },
    receipt: {
      source: "Unsplash", id: "mFRlF0eFBWQ", url: "https://unsplash.com/photos/small-wooden-cabin-on-snowy-cliff-overlooking-river-mFRlF0eFBWQ", license: "Unsplash License", author: "Himmel S", date: "julkaistu 2026-02-05",
      retrieved: '2026-12-25', priceEur: 0,
    },
  },
  'mokit-saariselka': {
    place: { latin: "Suomunruoktu, Saariselkä" },
    receipt: {
      source: "Unsplash", id: "i4sLkFU0MFQ", url: "https://unsplash.com/photos/a-log-cabin-in-the-middle-of-a-snowy-forest-i4sLkFU0MFQ", license: "Unsplash License", author: "Harri P", date: "julkaistu 2023-01-29",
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
    place: { latin: "Ravadasjärvi, Inari" },
    receipt: {
      source: "Unsplash", id: "ADCCMKJotHE", url: "https://unsplash.com/photos/a-sign-in-the-snow-near-a-cabin-ADCCMKJotHE", license: "Unsplash License", author: "Harri P", date: "julkaistu 2023-03-07",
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
