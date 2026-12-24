import type { PhotoEntry } from './photoCredits'

/**
 * Uuden ilmeen kuvat (24.12.2026, public/images/uusi): tekijä, paikka, lisenssi ja kuitti. Avain on tiedoston nimi ilman kokoa.
 * Omat kuvat ja vapaan lisenssin kuvat, ei tekoälykuvia. Näkyvä luettelo on alaosassa (components/KuvienTekijat.tsx).
 */
export const UUDET_KUVAT: Record<string, PhotoEntry> = {
  'alue-utsjoki': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Tenojoen varsi, tie 970, Utsjoki" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261013_135316", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-13",
      retrieved: '2026-12-24', priceEur: 0, changes: "Koko ruutu 16:9 (4000x2250), pienennykset 2560/1920/768; puhelin 960x837 keskeltä. Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: terävä, horisontti suora, ei ihmisiä, kylttejä eikä roskia. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±2 min sisällä. Vastaranta ja lumihuippu ovat Norjan puolella.",
    },
  },
  'alue-posio': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Livojärvi, Posio" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261010_134149", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-10",
      retrieved: '2026-12-24', priceEur: 0, changes: "Horisontti suoristettu (kierto 0,85 astetta), rajaus 3792x2133 (16:9), pienennykset 2560/1920/768; puhelin 960x837 oikealta (px 0.75). Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: terävä, horisontti suora, ei ihmisiä, kylttejä eikä roskia. claim check VAPAA ja VARATTU 24.12.2026. Lähin käytetty ruutu 20261010_134515 on 3 min 26 s myöhemmin (hubin Livojärven kortti, sama ranta-alue).",
    },
  },
  'kohde-levi': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260720_172515", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-20",
      retrieved: '2026-12-24', priceEur: 0, changes: "Rajaus 2182x1455 (3:2) pystykuvan keskeltä, x 818-3000, y 750-2205; koot 1200x800 ja 400x267. Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: terävä, ei ihmisiä, ei luettavia kylttejä (liikekyltti ja autot rajattu pois). claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±2 min sisällä.",
    },
  },
  'kohde-ruka': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260717_174915", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-17",
      retrieved: '2026-12-24', priceEur: 0, changes: "Rajaus 2490x1660 (3:2), x 300-2790, y 260-1920, etualan lumivaraston peite rajattu pois; koot 1200x800 ja 400x267. Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: terävä, horisontti suora, ei ihmisiä, kyltit eivät ole luettavissa. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±2 min sisällä.",
    },
  },
  'mukavuus-rinne': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260720_173655", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-20",
      retrieved: '2026-12-24', priceEur: 0, changes: "Rajaus 3000x2000 (3:2) pystykuvasta, y 640-2640; koot 1200x800 ja 400x267. Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: terävä, pylväät suorassa, ei ihmisiä eikä kylttejä. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±2 min sisällä.",
    },
  },
  'iglut-hero': {
    place: { latin: "Inari, Inarijärven ranta" },
    receipt: {
      source: "Unsplash", id: "hjpbZ9h6KmU", url: "https://unsplash.com/photos/an-aerial-view-of-a-snow-covered-town-hjpbZ9h6KmU", license: "Unsplash License", author: "Mayur Arvind", date: "julkaistu 2024-03-04",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'An aerial shot of aurora cabins at the shores of the frozen Lake Inari, Finland', paikka Inari, Finland, kamera DJI FC3682, 1/80 s, f/1,7, ISO 100. Julkaistu 2024, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 6947 x 5210 katsottu isona ja 100 %: yhdeksän lasikattoista iglumökkiä ja viisi lasipäätyistä mökkiä, autojen kilvet eivät erotu, ei kasvoja. claim: VAPAA, varattu.",
    },
  },
  'levi-talvi': {
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "Unsplash", id: "FR5oNZ1aJVI", url: "https://unsplash.com/photos/a-forest-covered-in-snow-next-to-a-mountain-FR5oNZ1aJVI", license: "Unsplash License", author: "Janosch Jost", date: "julkaistu 2025-01-29",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan merkitsemä paikka Levi, Kittilä, avainsanat levi ja drone, kamera Hasselblad L2D-20c, 1/400 s, f/2,8, ISO 100. Julkaistu 2025, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 5272 x 3948 katsottu isona ja 100 %: rinteet, hissit ja yksi mökki, laskettelijat vain pisteinä, ei kasvoja, kilpiä eikä kylttejä. claim: VAPAA, varattu.",
    },
  },
  'tyyppi-iglu': {
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "Unsplash", id: "leaml6425xU", url: "https://unsplash.com/photos/a-night-time-scene-of-a-cabin-in-the-woods-leaml6425xU", license: "Unsplash License", author: "Illia Panasenko", date: "julkaistu 2022-01-13",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, paikka Levi, Kittilä, avainsanat igloo, glass igloo ja levi, kamera Sony ILCE-7C, 1/10 s, f/1,8, ISO 2500. Alkuperäinen 4000 x 6000 katsottu isona: ei ihmisiä, kilpiä eikä yrityskylttiä (seinällä ilmalämpöpumppu ja pieni valmistajan merkki). claim: VAPAA, varattu.",
    },
  },
  'tyyppi-rantamokki': {
    place: { latin: "Ylläsjärvi, Kolari" },
    receipt: {
      source: "Unsplash", id: "GnIGPt3sCR0", url: "https://unsplash.com/photos/brown-wooden-house-on-snow-covered-ground-during-daytime-GnIGPt3sCR0", license: "Unsplash License", author: "Tania Malréchauffé", date: "julkaistu 2020-01-28",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, kuvaajan oma kuvaus 'Ylläsjärvi', paikka Ylläsjärvi, kamera Canon EOS Rebel T3i, 1/320 s, f/3,5, ISO 200. Alkuperäinen 3456 x 2304 (valmiiksi 3:2) katsottu isona: ei ihmisiä eikä kylttejä. Järvi näkyy vain kapeana kaistana oikeassa reunassa, joten rantaa ei voi todistaa pelkästä kuvasta. claim: VAPAA, varattu.",
    },
  },
  'tyyppi-rinne': {
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Unsplash", id: "HceE_AJ7GoE", url: "https://unsplash.com/photos/snow-covered-trees-and-a-ski-lift-in-the-background-HceE_AJ7GoE", license: "Unsplash License", author: "Henniina Salomäki", date: "julkaistu 2025-01-24",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), paikka Ruka, Finland, avainsanat hotel, lapland ja ruka, kamera Apple iPhone 13 Pro, 1/99 s, f/2,8, ISO 40. Julkaistu 2025, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 3024 x 4032 katsottu isona ja 100 %: ei ihmisiä, kilpiä eikä kylttejä. claim: VAPAA, varattu.",
    },
  },
  'mukavuus-revontuli': {
    place: { latin: "Hetta–Pallas-reitti, Lappi" },
    receipt: {
      source: "Unsplash", id: "InET0AwCX48", url: "https://unsplash.com/photos/a-cabin-in-the-snow-under-a-green-aurora-bore-InET0AwCX48", license: "Unsplash License", author: "Hendrik Morkel", date: "julkaistu 2022-01-31",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, kuvaajan oma kuvaus 'Watching the Northern Lights along the Hetta - Pallas Trail.', paikka Hetta - Pallas Trail, Finland, kamera Sony ILCE-6500, 13 s, f/1,4, ISO 100. Alkuperäinen 5888 x 3925 katsottu isona: ei ihmisiä eikä kylttejä. Rakennus on reitin tupa, ei vuokramökki. claim: VAPAA, varattu.",
    },
  },
  'muisto-hiljaisuus': {
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "Unsplash", id: "UgUPOVcMSXM", url: "https://unsplash.com/photos/an-aerial-view-of-a-parking-lot-at-night-UgUPOVcMSXM", license: "Unsplash License", author: "Janosch Jost", date: "julkaistu 2025-01-29",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), paikka Levi, Kittilä, avainsanat levi ja drone, kamera Hasselblad L2D-20c, 1/15 s, f/2,8, ISO 400. Julkaistu 2025, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 5272 x 3948 katsottu isona: pihoilla muutama auto ylhäältä, kilvet eivät näy, ei tunnistettavia ihmisiä. Sama kuvaaja kuin levi-talvi, eri kohde. claim: VAPAA, varattu.",
    },
  },
  'muisto-sauna': {
    place: { latin: "Muonio" },
    receipt: {
      source: "Unsplash", id: "j9H1arwi_ao", url: "https://unsplash.com/photos/cozy-cabin-with-wood-stove-overlooking-a-serene-lake-j9H1arwi_ao", license: "Unsplash License", author: "Hendrik Morkel", date: "julkaistu 2025-09-26",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Inside a Sauna, watching the sunset over the lake.', paikka Muonio, Finland, kuvaaja asuu Suomessa, kamera Sony ILCE-7CR, 1/125 s, f/2,8, ISO 160. Julkaistu 2025, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 8448 x 6336 katsottu isona ja 100 %: ei ihmisiä eikä heijastuksia, kiukaassa valmistajan pieni laatta. Lauteita ei näy, ja vuodenaika on loppukesä. claim: VAPAA, varattu.",
    },
  },
  'muisto-taivas': {
    place: { latin: "Kittilä" },
    receipt: {
      source: "Unsplash", id: "pNwf0vjFMRo", url: "https://unsplash.com/photos/a-green-and-red-aurora-bore-in-the-night-sky-pNwf0vjFMRo", license: "Unsplash License", author: "Christian Ruehmer", date: "julkaistu 2022-12-26",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, paikka Kittilä, Finland, avainsanat lapland ja aurora borealis, kamera Canon EOS R6, 15 s, f/2,8, ISO 800. Alkuperäinen 5472 x 2982 katsottu isona: metsän reuna, lumi ja kaksi venettä, ei ihmisiä. claim: VAPAA, varattu.",
    },
  },
  'varaus-tupa': {
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Unsplash", id: "_eBT8KCpOOg", url: "https://unsplash.com/photos/white-and-brown-window-curtain-_eBT8KCpOOg", license: "Unsplash License", author: "Robert Tjalondo", date: "julkaistu 2020-03-16",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, kuvaajan oma kuvaus 'view, snow. finland, rovaniemi', paikka Rovaniemi, Finland. Kameratietoja sivulla ei ole. Alkuperäinen 4500 x 3000 (valmiiksi 3:2) katsottu isona: hirsirakennuksen pää, huurteisia koivuja ja aita, ei ihmisiä eikä kylttejä. Takkaa ei näy. claim: VAPAA, varattu.",
    },
  },
  'kausi-revontuli': {
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "Unsplash", id: "kV7NcU7oiV4", url: "https://unsplash.com/photos/a-snowy-landscape-with-a-tree-covered-in-snow-and-an-aurora-light-in-the-background-kV7NcU7oiV4", license: "Unsplash License", author: "Janosch Jost", date: "julkaistu 2025-01-29",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), paikka Levi, Kittilä, Finland, avainsanat northern lights, levi ja lappland, kamera Canon EOS R5, 30 s, f/2,5, ISO 400. Julkaistu 2025, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 5464 x 8192 katsottu: ei ihmisiä eikä kylttejä, taivaanrannassa valonkajo. claim: VAPAA, varattu.",
    },
  },
}
