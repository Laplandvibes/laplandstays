import type { PhotoEntry } from './photoCredits'

/**
 * Uuden ilmeen kuvat (24.12.2026, public/images/uusi): tekijä, paikka, lisenssi ja kuitti. Avain on tiedoston nimi ilman kokoa.
 * Omat kuvat ja vapaan lisenssin kuvat, ei tekoälykuvia. Näkyvä luettelo on alaosassa (components/KuvienTekijat.tsx).
 */
export const UUDET_KUVAT: Record<string, PhotoEntry> = {
  'levi-talvi': {
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "Unsplash", id: "FR5oNZ1aJVI", url: "https://unsplash.com/photos/a-forest-covered-in-snow-next-to-a-mountain-FR5oNZ1aJVI", license: "Unsplash License", author: "Janosch Jost", date: "julkaistu 2025-01-29",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan merkitsemä paikka Levi, Kittilä, avainsanat levi ja drone, kamera Hasselblad L2D-20c, 1/400 s, f/2,8, ISO 100. Julkaistu 2025, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 5272 x 3948 katsottu isona ja 100 %: rinteet, hissit ja yksi mökki, laskettelijat vain pisteinä, ei kasvoja, kilpiä eikä kylttejä. claim: VAPAA, varattu.",
    },
  },
  'levi-kesa': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260720_165523_70b0c7a7", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-20",
      retrieved: '2026-12-24', priceEur: 0, changes: "Pystykuva 3024x4032: rajaus 3024x1701 (16:9, y 0.1416), pienennykset 2560/1920/768; puhelin 960x837 (py 0.2, mukana pitkospuut). Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: terävä, horisontti suora, ei ihmisiä, kylttejä eikä kilpiä. claim check VAPAA ja VARATTU 24.12.2026. Lähin käytetty ruutu 20260720_165254 on 2 min 29 s aiemmin.",
    },
  },
  'alue-enontekio': {
    place: { latin: "Kuohkimajärvi, Kilpisjärvi, Enontekiö" },
    receipt: {
      source: "Unsplash", id: "ZuR0IkHqjko", url: "https://unsplash.com/photos/a-lone-tree-in-the-middle-of-a-snowy-field-ZuR0IkHqjko", license: "Unsplash License", author: "Harri P", date: "julkaistu 2023-05-08",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Lonely tree in tundra.', paikka Kuohkimajärvi Open Wilderness Hut, Enontekiö, Finland (69.0603, 20.5572), kuvaaja asuu Suomessa, kamera Fujifilm X100V, 1/480 s, f/2,8, ISO 160. Julkaistu 2023, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 6240 x 4160 katsottu isona: ei ihmisiä, rakennuksia eikä kylttejä. Valo on pilvinen ja sinertävä. claim: VAPAA, varattu.",
    },
  },
  'alue-utsjoki': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Tenojoen varsi, tie 970, Utsjoki" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261013_135316", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-13",
      retrieved: '2026-12-24', priceEur: 0, changes: "Koko ruutu 16:9 (4000x2250), pienennykset 2560/1920/768; puhelin 960x837 keskeltä. Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: terävä, horisontti suora, ei ihmisiä, kylttejä eikä roskia. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±2 min sisällä. Vastaranta on Norjan puolella, todennäköisesti myös lumihuippu.",
    },
  },
  'alue-muonio': {
    place: { latin: "Olos, Muonio" },
    receipt: {
      source: "Unsplash", id: "V3gicYepyLw", url: "https://unsplash.com/photos/winter-sunset-over-a-snowy-landscape-V3gicYepyLw", license: "Unsplash License", author: "Oscar Brouchot", date: "julkaistu 2025-03-19",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Lever de soleil en Laponie Finlandaise' (auringonnousu Suomen Lapissa), paikka Oloshotellintie, 99300 Muonio, Finland, kamera Nikon Z 6, 1/60 s, f/14, ISO 200. Julkaistu 2025, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 6048 x 4024 katsottu isona: ei ihmisiä, rakennuksia eikä kylttejä. claim: VAPAA, varattu.",
    },
  },
  'alue-kittila': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Levitunturi, Kittilä" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260720_203634_e3f096a0", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-20",
      retrieved: '2026-12-24', priceEur: 0, changes: "Pystykuva 2798x3732: rajaus 2600x1462 (16:9), x 0-2600, y 1000-2462, kypärän visiiri ja moottorikelkkamerkki rajattu pois; pienennykset 2560/1920/768; puhelin 960x837 keskeltä. Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: ei ihmisiä, kylttejä eikä kilpiä. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±10 min sisällä. Kylää ei näy; kuva on tunturin laelta, ei muualta Kittilästä. Sijainti: lähikuvissa 203743 ja 203812 näkyy ravintola Tuikku tunturin laella. 2560 px:n versio on täydessä koossa hieman pehmeä (Meta-lasit).",
    },
  },
  'alue-sodankyla': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Valtatie 4 Sodankylän ja Vuotson välillä, Sodankylä" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261011_161256", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-11",
      retrieved: '2026-12-24', priceEur: 0, changes: "Kierto -0,35 astetta, rajaus 3080x1732 (16:9), puukaide rajattu pois; pienennykset 2560/1920/768; puhelin 960x837 oikealta (px 0.8). Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: horisontti suora, ei ihmisiä, kylttejä eikä roskia. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±2 min sisällä. PAIKAT.tsv:n varmuus tieosuudelle on keskitaso, mutta koko osuus on Sodankylän kuntaa (13 min ennen Vuotson kylttikuvaa 162550). Järven nimeä ei ole varmistettu, joten sitä ei nimetä. 2560 px:n versio on täydessä koossa hieman pehmeä (digitaalinen zoom 1,59).",
    },
  },
  'alue-salla': {
    place: { latin: "Kylmähede, Salla" },
    receipt: {
      source: "Wikimedia Commons", id: "Kylmäheteen tuvan viereinen suolampi Sallassa.JPG", url: "https://commons.wikimedia.org/wiki/File:Kylm%C3%A4heteen_tuvan_viereinen_suolampi_Sallassa.JPG", license: "Public domain", author: "MKFI", date: "2023-09-05",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Commonsin rajapinnasta luettu 24.12.2026: tekijä MKFI on luovuttanut oman kuvansa public domainiin (PD-self), kuvattu 5.9.2023 klo 17.59, kuvaus 'Swamp pond next to Kylmähede hiking camp in Salla.', luokat Nature of Salla ja Lakes of Lapland, Finland, kamera Canon EOS 80D. Alkuperäinen 6000 x 4000 katsottu isona: ei ihmisiä eikä kylttejä. Kuva on alkusyksyltä, ei talvelta: Sallan vapaat talvikuvat ovat jo laplandvibes- ja laplandskiresorts-sivustoilla. claim: VAPAA, varattu.",
    },
  },
  'alue-kemijarvi': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Kemijärvi" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260718_211725_b674a7f6", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-18",
      retrieved: '2026-12-24', priceEur: 0, changes: "Pystykuva 2732x3644: rajaus 2640x1485 (16:9), y 520-2005, tienkaide rajattu pois; pienennykset 2560/1920/768; puhelin 960x837 (px 0.6). Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: horisontti suora, ei ihmisiä eikä kylttejä. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±10 min sisällä. Sama laituri näkyy kausi-keskiyo-kortissa (eri aika ja valo).",
    },
  },
  'alue-kemijarvi-talvi': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Kemijärvi" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:IMG_5399", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-16",
      retrieved: '2026-12-24', priceEur: 0, changes: "Rajaus 16:9 (y 0,125-0,875), puhelin 960x837; koot 2560, 1920, 768 ja puhelin. Ei sävymuutoksia, EXIF pois.",
      checks: "Lisätty 24.12.2026 vapaiden kuvien haun yhteydessä, koska vapaata talvikuvaa Kemijärveltä ei löytynyt. Lähde Juuson kuvarekisteristä (JUUSO-KUVAKAYTTO.md): otettu 16.10.2026 klo 22.07, paikka kansion mukaan Kemijärvi, täysi käyttöoikeus, rekisterissä käyttämätön. Katsottu isona ja 100 %: ei ihmisiä, ei luettavia kylttejä; yökuva puhelimella, joten valot ovat hieman pehmeitä ja taivas rakeinen. Saman illan IMG_5392 (klo 21.57) on apin etusivulla, eri näkymä ja 10 minuuttia aiemmin. EI LUNTA: avain on talvi, mutta kuva on lokakuulta, joten älä kirjoita talvea tai lunta. claim check VAPAA ja VARATTU 24.12.2026. JUUSO-KUVAKAYTTO.md:n riviä en ole merkinnyt.",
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
  'alue-pello': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Turtola, Pello" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260721_180152_13f74d97", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-21",
      retrieved: '2026-12-24', priceEur: 0, changes: "Pystykuva 2800x3735: rajaus 2800x1575 (16:9), kypärän visiiri, tienkaide ja pöytä rajattu pois; pienennykset 2560/1920/768; puhelin 960x837 oikealta (px 0.9). Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: horisontti suora, ei ihmisiä, kylttejä eikä roskia. Paikka varmistettu saman pysähdyksen kuvasta 20260721_180145, jossa opastaulu 'Turtola, Kirkonkylä'. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±10 min sisällä.",
    },
  },
  'toimitus-hero': {
    partnerCredit: 'LaplandVibes',
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261013_152942", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-13",
      retrieved: '2026-12-24', priceEur: 0, changes: "Horisontti suoristettu (kierto 0,36 astetta), rajaus 3940x2216 (16:9), pienennykset 2560/1920/768; puhelin 960x837 oikealta (px 0.78). Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: horisontti suora, ei ihmisiä, kylttejä eikä roskia. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±2 min sisällä. Paikka on tien 92 varrella Karigasniemen ja Inarin välillä (PAIKAT.tsv: keskitaso), joten paikkaa ei nimetä.",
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
  'kohde-pyha-luosto': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Pyhätunturi" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20260719_160540_b0f38852", url: "", license: "oma", author: "LaplandVibes", date: "2026-07-19",
      retrieved: '2026-12-24', priceEur: 0, changes: "Horisontti suoristettu (kierto 0,95 astetta), rajaus 2660x1773 (3:2) pystykuvasta; koot 1200x800 ja 400x267. Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu valmiina: horisontti suora, ei ihmisiä, kylttejä eikä roskia. Kuva on Meta-laseilla otettu, joten hienoimmat yksityiskohdat ovat hieman pehmeitä. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±2 min sisällä.",
    },
  },
  'kohde-rovaniemi-talvi': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Joulupukin pajakylä, Rovaniemi" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:olli_k07", url: "", license: "oma", author: "LaplandVibes", date: "2026-11-30",
      retrieved: '2026-12-24', priceEur: 0, changes: "Rajaus 1200x800 (3:2) pystykuvasta 1200x1600, y 560-1360, ei suurennosta; koot 1200x800 ja 400x267. Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu valmiina: ei ihmisiä. Lähde on WhatsAppin pakkaama (1200 px), joten kuva on pimeässä hieman rakeinen. claim check VAPAA ja VARATTU 24.12.2026. EPÄVARMAA: tiedostossa ei ole kuvausaikaa, joten ±2 min -sääntöä ei voi todentaa. Saman illan kuvat k01, k04, k09 ja k11 ovat laplandvibes.com:lla, eri näkymiä. Sama kuva on ajastettu somekaruselliin 7.12.2026 (IG ja FB). Kuva on talvelta: se ei käy kesäkorttiin. SIIRRETTY 24.12.2026: rivi oli avaimella kohde-rovaniemi, tiedostot kopioitu nimille kohde-rovaniemi-talvi.webp ja -400.webp.",
    },
  },
  'kausi-ruska': {
    place: { latin: "Saana, Enontekiö" },
    receipt: {
      source: "Unsplash", id: "8hdJ32q-V5A", url: "https://unsplash.com/photos/red-flower-field-under-blue-sky-during-daytime-8hdJ32q-V5A", license: "Unsplash License", author: "Hendrik Morkel", date: "julkaistu 2021-09-10",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu 10.9.2021, kuvaajan oma kuvaus 'Saana and blueberries in autumn.', paikka Enontekiö, Finland, kuvaaja asuu Suomessa, kamera Sony ILCE-7RM4, 1/4000 s, f/1,8, ISO 100. Alkuperäinen 9504 x 6336 (valmiiksi 3:2) katsottu isona: ei ihmisiä eikä kylttejä. Korvaa oman kuvan own:20261012_162439, vanhat webp-tiedostot tallessa kansiossa haku/vanhat-omat/. claim: VAPAA, varattu.",
    },
  },
  'kausi-keskiyo': {
    credit: { author: "Tevfik Teker", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Midnight_Sun_in_Inari_-_panoramio_(2).jpg" },
    place: { latin: "Inari" },
    receipt: {
      source: "Wikimedia Commons", id: "Midnight Sun in Inari - panoramio (2).jpg", url: "https://commons.wikimedia.org/wiki/File:Midnight_Sun_in_Inari_-_panoramio_(2).jpg", license: "CC BY 3.0", author: "Tevfik Teker", date: "2013-06-13",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Commonsin rajapinnasta luettu 24.12.2026: CC BY 3.0, tekijä Tevfik Teker, kuvaajan oma nimi ja kuvaus 'Midnight Sun in Inari', kuvattu 13.6.2013, kameran kello 01.44 (kesäajassa aurinko on Inarissa alimmillaan noin klo 1.10), koordinaatit 68.9070, 27.0251, lisenssi tarkistettu Panoramiosta (Panoramio upload bot, 24.2.2017). Tiedosto sama kuin Commonsissa (sha1 täsmää). Alkuperäinen 3888 x 2592 katsottu isona ja 100 %: aurinko näkyy kirkkaana taivaanrannan yllä, ei ihmisiä. Rajattu kohtaan x 0,18-1,0, y 0-0,82, jolloin ruostunut teline jää pois. Sama kuvaaja ja sama yö kuin etusivu-kesa-kuvassa, 79 sekuntia myöhemmin mutta eri suuntaan ja eri aiheesta. Muut keskiyön aurinko -kuvat olivat VARATTU (Jätkänkynttilä 2020 laplandwellness ja laplandweddings, Inari nro 3 laplanddining, nro 5 laplandweddings). Korvaa oman kuvan own:20260719_000009_818ed61c, vanhat webp-tiedostot tallessa kansiossa haku/vanhat-omat/. claim: VAPAA, varattu.",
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
  'mukavuus-keittio': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Inari" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261012_192634", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-12",
      retrieved: '2026-12-24', priceEur: 0, changes: "Rajaus 1290x860 (3:2) pystykuvasta, x 375-1665, y 1640-2500, ei suurennosta; koot 1200x800 ja 400x267. Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: siisti, ei ihmisiä eikä luettavia merkkejä. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±15 min sisällä. Sama mökki kuin saunakuvassa (Visit Inari): älä liitä sitä toisen majoituksen tietoihin.",
    },
  },
  'mukavuus-sauna': {
    partnerCredit: 'LaplandVibes',
    place: { latin: "Inari" },
    receipt: {
      source: "LaplandVibes (oma kuva)", id: "own:20261012_192815", url: "", license: "oma", author: "LaplandVibes", date: "2026-10-12",
      retrieved: '2026-12-24', priceEur: 0, changes: "Rajaus 2900x1933 (3:2), x 700-3600, y 319-2252; koot 1200x800 ja 400x267. Ei sävymuutoksia, EXIF pois.",
      checks: "Katsottu isona ja valmiina: siisti, ei ihmisiä eikä kylttejä. claim check VAPAA ja VARATTU 24.12.2026. Ei käytettyjä ruutuja ±15 min sisällä. Kuva on kumppanimme Visit Inarin mökistä: älä liitä sitä toisen majoituksen tietoihin.",
    },
  },
  'mukavuus-palju': {
    place: { latin: "Karjalohja, Lohja (ei Lappi)" },
    receipt: {
      source: "Unsplash", id: "DMV8OT6YzQM", url: "https://unsplash.com/photos/a-small-cabin-with-a-hot-tub-in-the-snow-DMV8OT6YzQM", license: "Unsplash License", author: "Artturi Jalli", date: "julkaistu 2022-03-12",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu 12.3.2022, kuvaajan oma kuvaus 'Traditional beautiful rental cottage, Villa Valosa in Finland', paikka Karjalohja, Suomi (60.24, 23.72), kuvaaja asuu Suomessa, kamera iPhone 12 mini. Kuva on Etelä-Suomesta, ei Lapista: kortissa tai kuvatekstissä ei saa väittää Lappia eikä tiettyä majoituskohdetta. Alkuperäinen 4032 x 3024 katsottu isona ja 100 %: ikkunan takana kaksi pientä hahmoa, kasvot eivät erotu, auton kilpeä ei näy. Polttopuusäkki ja laidat rajattu pois. Omaa kuvaa ei ollut (LUETTELO-OMAT: puuttuu). claim: VAPAA, varattu.",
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
  'etusivu-kesa': {
    credit: { author: "Tevfik Teker", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Inari,_Finland_-_panoramio_(9).jpg" },
    place: { latin: "Inarin kirkonkylä" },
    receipt: {
      source: "Wikimedia Commons", id: "Inari, Finland - panoramio (9).jpg", url: "https://commons.wikimedia.org/wiki/File:Inari,_Finland_-_panoramio_(9).jpg", license: "CC BY 3.0", author: "Tevfik Teker", date: "2013-06-13",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Commonsin rajapinnasta luettu 24.12.2026: CC BY 3.0, tekijä Tevfik Teker, kuvattu 13.6.2013, kuvaus 'Inari, Finland', luokat Inari (village) ja Buildings in Inari, koordinaatit 68.9077, 27.0288, lisenssi tarkistettu Panoramiosta (Panoramio upload bot, 24.2.2017). Kamera Canon EOS 400D, 1/200 s, f/9, ISO 400, kameran kello 01.43. Tiedosto sama kuin Commonsissa (sha1 täsmää). Alkuperäinen 3888 x 2592 katsottu isona ja 100 %: ei ihmisiä, ei kylttejä eikä tunnuksia. Vaihdettu 24.12. klo 22: ensin valittu 'The Red Wooden House Near Lake of Inari - panoramio.jpg' (klo 00.48) on 64 sekunnin päässä apin /events/inariviikot-kuvasta 'Lake Inari - panoramio (10).jpg', sama talo ja sama ranta, eli sisarruutu. Tässä kuvassa on sama rakennus läheltä, eri suunnasta ja 54 minuuttia myöhemmin. Rakennus on yksityinen, sen käyttöä vuokramökkinä ei tiedetä. Jakokuvana tekijä ja lisenssi pitää näkyä sivuston kuvatiedoissa. claim: VAPAA, varattu.",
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
    place: { latin: "Oulangan kansallispuisto, Kuusamo" },
    receipt: {
      source: "Unsplash", id: "vYpiHdqzMhg", url: "https://unsplash.com/photos/snowy-forest-with-a-cabin-by-a-frozen-lake-vYpiHdqzMhg", license: "Unsplash License", author: "Himmel S", date: "julkaistu 2026-02-05",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'A small cabin with forest and a lake in winter Lapland.', paikka Oulanka National Park, Kuusamo, Finland, kamera Sony ILCE-7RM4A, 1/160 s, f/7,1, ISO 800. Julkaistu 2026, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 9504 x 6336 katsottu isona ja 100 %: ei ihmisiä eikä kylttejä. Vaihdettu 24.12. klo 21.36: entinen kuva (Ylläsjärven punainen talo) siirtyi yläkuvaksi mokit-yllas, jotta sama kuva ei toistu. claim: VAPAA, varattu.",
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
  'tyyppi-puumaja': {
    place: { latin: "Lappi" },
    receipt: {
      source: "Unsplash", id: "WC8ct970OSc", url: "https://unsplash.com/photos/aurora-borealis-over-snowy-cabin-WC8ct970OSc", license: "Unsplash License", author: "Regard Vrai IDF", date: "julkaistu 2026-10-19",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Glass-fronted cabin beneath vivid northern lights in Finnish Lapland, surrounded by snow-covered pine trees on a clear night.', paikka Lapland, Finland (tarkempaa paikkaa ei kerrota), kamera Sony ILCE-7M3, 13 s, f/2,8, ISO 3200. Julkaistu 2026, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 6000 x 4000 katsottu isona ja 100 %: ikkunassa metsän ja kuun heijastus, ei ihmisiä eikä kylttejä. Ei ole puumaja vaan moderni mökki: ensin valittu Arctic TreeHouse Hotelin kuva (Pexels 37131465) oli VARATTU sivustolle laplandluxuryvillas. claim: VAPAA, varattu.",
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
    place: { latin: "Saariselkä, Inari" },
    receipt: {
      source: "Unsplash", id: "TCMrNdd-MxQ", url: "https://unsplash.com/photos/snow-covered-trees-and-landscape-under-a-purple-blue-sky-TCMrNdd-MxQ", license: "Unsplash License", author: "Himmel S", date: "julkaistu 2026-05-19",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Snow-laden trees stand silently beneath a soft Arctic twilight in a frozen winter land.', paikka Saariselkä, Finland, kamera Sony ILCE-7RM4A, 1/100 s, f/8, ISO 800. Julkaistu 2026, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 9504 x 6336 (valmiiksi 3:2) katsottu isona: ei ihmisiä eikä kylttejä. Vaihdettu 24.12. klo 21.38: entinen kuva (Levin mökit ylhäältä) siirtyi yläkuvaksi mokit-levi, jotta sama kuva ei toistu. claim: VAPAA, varattu.",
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
  'kausi-hiihto': {
    place: { latin: "Kilpisjärvi, Enontekiö" },
    receipt: {
      source: "Unsplash", id: "55utip-GkRQ", url: "https://unsplash.com/photos/a-man-riding-skis-down-a-snow-covered-slope-55utip-GkRQ", license: "Unsplash License", author: "Taneli Kantanen", date: "julkaistu 2023-08-22",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Ski hiking at Kilpisjärvi', paikka Kilpisjärvi, Finland, kuvaaja asuu Suomessa, kamera Sony ILCE-7M4, 1/3200 s, f/2,8, ISO 50. Julkaistu 2023, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 7008 x 4672 (valmiiksi 3:2) katsottu isona ja 100 %: hiihtäjä on selin, kasvoja ei näy, vetovyössä pieni varustemerkin nimi. Hiihtäjä on kuvassa lähellä, ei kaukana. Ylläksen aurinkoinen rinne (Commons, CC0) oli VARATTU sivustolle laplandactivities. claim: VAPAA, varattu.",
    },
  },
  'yllas-talvi': {
    place: { latin: "Ylläsjärvi, Kolari" },
    receipt: {
      source: "Unsplash", id: "yWgwVwjXC8c", url: "https://unsplash.com/photos/yWgwVwjXC8c", license: "Unsplash License", author: "Taneli Kantanen", date: "julkaistu 2023-08-20",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Bike to ski trip in Ylläs area, Finland', paikka Ylläsjärvi, Finland, kuvaaja asuu Suomessa, kamera Sony ILCE-7M4, 1/1600 s, f/4,5, ISO 50. Julkaistu 2023, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 6544 x 4363 katsottu isona ja 100 %: etualan hiihtäjä (kasvot osin näkyvissä) ja kaksi muuta hiihtäjää on rajattu kokonaan pois. Tunturin nimeä kuvaaja ei kerro. claim: VAPAA, varattu.",
    },
  },
  'rovaniemi-pajakyla': {
    place: { latin: "Joulupukin Pajakylä, napapiiri, Rovaniemi" },
    receipt: {
      source: "Unsplash", id: "h0dtzZLRJBs", url: "https://unsplash.com/photos/brown-wooden-bench-on-snow-covered-ground-h0dtzZLRJBs", license: "Unsplash License", author: "66 north", date: "julkaistu 2020-05-09",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu 9.5.2020, paikka Napapiiri, Rovaniemi, Finland (66.5440, 25.8443 eli Joulupukin Pajakylä), kamera Canon EOS 6D Mark II, 1/40 s, f/4,5, ISO 200. Paikka varmistettu rakennuksesta: sama A-mallinen mökki tähtineen, kartiokattoineen ja riukuaitoineen näkyy omassa Pajakylän videossamme 30.11.2026 (olli_v09). Alkuperäinen 6240 x 4160 katsottu isona ja 100 %: ei ihmisiä, ei yrityksen kylttiä, ovessa pieni paperi, jota ei voi lukea julkaisukoossa. Mökki on kuvan vasemmassa yläosassa ja lyhdyt keskellä ja oikealla: otsikko mahtuu mökin alapuolelle, kun se on kuvan keskikorkeudella tai alempana. Kuvateksti ei väitä päärakennusta. Pajakylän päärakennuksen vapaat talvikuvat olivat VARATTU (Pexels 30301008 laplandchristmas, Rovaniemi pajakyla 1 ja 2 laplandnightlife ja laplandchristmas, Santa Claus Village 20120209 laplandluxuryvillas ja laplandweddings). claim: VAPAA, varattu.",
    },
  },
  'rovaniemi-talvi': {
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Unsplash", id: "94uGO6XrHcc", url: "https://unsplash.com/photos/a-green-aurora-bore-in-the-sky-above-a-forest-94uGO6XrHcc", license: "Unsplash License", author: "Dylan Shaw", date: "julkaistu 2024-12-29",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'The best show on earth.', paikka Rovaniemi, Finland, avainsanat northern lights, finland ja lapland, kamera Canon EOS 5D Mark IV, 13 s, f/4, ISO 5000. Julkaistu 2024, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 6720 x 4480 katsottu isona ja 100 %: taustalla kaksi moottorikelkkaa ja yksi tumma ihmishahmo, ei tunnistettavissa, ei kylttejä. Jätkänkynttilän talvikuva (Commons) oli VARATTU sivustolle laplandflights ja apille. claim: VAPAA, varattu.",
    },
  },
  'inari-talvi': {
    place: { latin: "Jäniskoski, Juutuanjoki, Inari" },
    receipt: {
      source: "Unsplash", id: "OpzGtC3xhF4", url: "https://unsplash.com/photos/a-river-running-through-a-snow-covered-forest-OpzGtC3xhF4", license: "Unsplash License", author: "Mayur Arvind", date: "julkaistu 2023-11-23",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Suspension bridge over the Jäniskoski rapids, reachable by the Juutua ...', paikka Inari, Finland, kamera DJI FC3682, 1/500 s, f/1,7, ISO 100. Julkaistu 2023, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 4000 x 3000 katsottu isona: vasemmassa reunassa katoksen vieressä kaksi pientä ihmishahmoa, ei tunnistettavissa, ei kilpiä eikä kylttejä. claim: VAPAA, varattu.",
    },
  },
  'kohde-yllas-talvi': {
    place: { latin: "Ylläs, Kolari" },
    receipt: {
      source: "Unsplash", id: "c1NuIqhh8rg", url: "https://unsplash.com/photos/a-sign-on-a-snowy-mountain-c1NuIqhh8rg", license: "Unsplash License", author: "Yves Scheuber", date: "julkaistu 2022-11-20",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, kuvaajan oma kuvaus 'Ylläs Ski Resort located in Finland', paikka Ylläs Ski Resort, North, Kolari, Finland, kamera Pentax K-30, 1/250 s, f/16, ISO 3200. Alkuperäinen 4928 x 3264 katsottu isona: ei ihmisiä, kyltissä vain numero 28. claim: VAPAA, varattu.",
    },
  },
  'kohde-levi-talvi': {
    place: { latin: "Levi, Sirkka, Kittilä" },
    receipt: {
      source: "Pexels", id: "pexels:19142430", url: "https://www.pexels.com/photo/ski-slope-and-clear-sky-19142430/", license: "Pexels License", author: "Kristin Lis", date: "kuvattu 2023-03-28, julkaistu 2023-11-15",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pexelsin kuvasivu luettu 24.12.2026: ilmainen kuva, kuvaajan merkitsemä paikka 'Sirkka, Lapland, Soome' (Sirkka on Levin kylä), kuvausaika 28.3.2023, kamera Google Pixel 6. Julkaistu 2023, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 3072 x 4080 katsottu isona: rajattu niin, että hissituolin iso mainos jää pois; jäljellä hissinvalmistajan pieni nimi. Laskettelijat kaukana, kasvoja ei tunnista. Commonsin Levi-kuvat (mm. Sirkka from Levi) olivat VARATTU muille sivustoille. claim: VAPAA, varattu.",
    },
  },
  'kohde-ruka-talvi': {
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Unsplash", id: "kHKeMXKK6nA", url: "https://unsplash.com/photos/people-walking-on-snow-covered-field-during-daytime-kHKeMXKK6nA", license: "Unsplash License", author: "Ilya Shishikhin", date: "julkaistu 2020-05-26",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, paikka Ruka, Finland, avainsanat skiing, lapland ja finland, kamera Canon EOS 77D, 1/200 s, f/4, ISO 200. Alkuperäinen 5995 x 3779 katsottu isona: laskettelijat vain pisteinä, ei luettavia yrityskylttejä. claim: VAPAA, varattu.",
    },
  },
  'kohde-pyha-luosto-talvi': {
    place: { latin: "Pyhätunturi, Pelkosenniemi" },
    receipt: {
      source: "Unsplash", id: "AFWqmU8QtVg", url: "https://unsplash.com/photos/a-man-riding-skis-down-the-side-of-a-snow-covered-slope-AFWqmU8QtVg", license: "Unsplash License", author: "Taneli Kantanen", date: "julkaistu 2023-09-03",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Ski hiking in Pyhätunturi, Finland', paikka Pyhätunturi, Pelkosenniemi, Finland, kuvaaja asuu Suomessa, kamera Sony ILCE-7M4, 1/5000 s, f/2,8, ISO 50. Julkaistu 2023, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 6806 x 4537 katsottu isona ja 100 %: hiihtäjä on selin, kasvoja ei tunnista. claim: VAPAA, varattu.",
    },
  },
  'kohde-inari-talvi': {
    place: { latin: "Inari" },
    receipt: {
      source: "Unsplash", id: "zjTv9EMRGTs", url: "https://unsplash.com/photos/green-leaf-trees-under-aurora-lights-during-nighttime-zjTv9EMRGTs", license: "Unsplash License", author: "Ozgu Ozden", date: "julkaistu 2018-01-12",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, paikka Inari, Finland, avainsanat northern lights, winter ja lapland, kamera Canon EOS 5D Mark III, 8 s, f/1,4, ISO 200. Alkuperäinen 5760 x 3840 (valmiiksi 3:2) katsottu isona: ei ihmisiä eikä luettavia kylttejä. Se, että etuala on järven jäätä, on oma tulkinta kuvasta. claim: VAPAA, varattu.",
    },
  },
  'kohde-saariselka-talvi': {
    place: { latin: "Saariselkä, Inari" },
    receipt: {
      source: "Unsplash", id: "249eztzqpog", url: "https://unsplash.com/photos/a-person-riding-a-snow-bike-on-a-snowy-surface-249eztzqpog", license: "Unsplash License", author: "Hendrik Morkel", date: "julkaistu 2023-01-02",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Riding a Fatbike on winter trails in Lapland.', paikka Saariselkä, Finland, kuvaaja asuu Suomessa, kamera Sony ILCE-7M3, 1/400 s, f/2,8, ISO 100. Julkaistu 2.1.2023, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 5916 x 3328 katsottu isona ja 100 %: pyöräilijän kasvot näkyvät alkuperäisessä, joten hänet on rajattu kokonaan pois. claim: VAPAA, varattu.",
    },
  },
  'alue-posio-talvi': {
    credit: { author: "Ninara", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Riisitunturi,_Finland_-_49651957241.jpg" },
    place: { latin: "Riisitunturi, Posio" },
    receipt: {
      source: "Wikimedia Commons", id: "Riisitunturi, Finland - 49651957241.jpg", url: "https://commons.wikimedia.org/wiki/File:Riisitunturi,_Finland_-_49651957241.jpg", license: "CC BY 2.0", author: "Ninara", date: "2020-02-20",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Commonsin rajapinnasta luettu 24.12.2026: CC BY 2.0, tekijä Ninara, kuvattu 20.2.2020 klo 16.00, kuvaus 'Posio, Lapland', luokat Riisitunturi National Park ja February 2020 in Lapland, Finland, Flickr-lisenssi tarkistettu (FlickreviewR 2), kamera Canon EOS 5D Mark IV. Alkuperäinen 4939 x 3036 katsottu isona: ei ihmisiä eikä kylttejä. Hubissa on saman kuvaajan muita Riisitunturin kuvia, tämä näkymä ei ole muualla. claim: VAPAA, varattu.",
    },
  },
  'alue-kittila-talvi': {
    credit: { author: "Juha Kinnunen", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Lainio_tunturi_(49687498277).jpg" },
    place: { latin: "Lainiotunturi, Kittilä" },
    receipt: {
      source: "Wikimedia Commons", id: "Lainio tunturi (49687498277).jpg", url: "https://commons.wikimedia.org/wiki/File:Lainio_tunturi_(49687498277).jpg", license: "CC BY 2.0", author: "Juha Kinnunen", date: "2020-03-20",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Commonsin rajapinnasta luettu 24.12.2026: CC BY 2.0, tekijä Juha Kinnunen, kuvattu 20.3.2020 klo 14.12, kuvaajan nimi kuvalle 'Lainio tunturi', luokka Lainiotunturi, Flickr-lisenssi tarkistettu (FlickreviewR 2), kamera Nikon D750. Tiedosto sama kuin Commonsissa (sha1 täsmää). Kunta: Lainiotunturin huippu (67.642, 24.293) on OpenStreetMapin mukaan Kittilän kunnassa, tunturin rinne ulottuu myös Muonion puolelle. Kuvauspaikkaa ei ole kerrottu, se voi olla Kolarin puolella. Alkuperäinen panoraama 20946 x 5890 purettu puolikokona, siitä rajattu 16:9-osa (noin x 0,205-0,70), katsottu isona ja 100 %: erittäin terävä, ei ihmisiä, ei kylttejä. claim: VAPAA, varattu.",
    },
  },
  'alue-sodankyla-talvi': {
    place: { latin: "Sodankylä" },
    receipt: {
      source: "Unsplash", id: "5cBwhll98Nk", url: "https://unsplash.com/photos/green-trees-covered-with-snow-under-blue-sky-during-night-time-5cBwhll98Nk", license: "Unsplash License", author: "Stas Haas", date: "julkaistu 2020-02-12",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu 12.2.2020, kuvaajan oma kuvaus ja paikka 'Sodankylä, Finnland' (67.416, 26.589, kunnan keskipiste), kamera Canon EOS 6D, 30 s, f/3,5, ISO 100. Tarkempaa paikkaa kunnan sisällä ei ole kerrottu, joten kylää tai tunturia ei saa nimetä. Alkuperäinen 5472 x 3648 katsottu isona ja 100 %: ei ihmisiä eikä kylttejä, etualan lumi on epätarkka. Rakennuksen käyttöä ei tiedetä. claim: VAPAA, varattu.",
    },
  },
  'ruka-talvi': {
    place: { latin: "Rukatunturi, Kuusamo" },
    receipt: {
      source: "Unsplash", id: "J9xcr74KCj4", url: "https://unsplash.com/photos/snow-covered-trees-illuminated-by-soft-sunrise-light-J9xcr74KCj4", license: "Unsplash License", author: "Wolfgang Hasselmann", date: "julkaistu 2026-02-16",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus kertoo talvisesta Suomesta, 27 asteen pakkasesta ja auringonlaskusta, paikka Rukatunturi, Kuusamo, kamera Sony ILCE-7M4, 1/125 s, f/5,6, ISO 100. Julkaistu 2026, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 6924 x 4616 katsottu isona: ei ihmisiä eikä kylttejä. claim: VAPAA, varattu.",
    },
  },
  'mokit-levi': {
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "Unsplash", id: "UgUPOVcMSXM", url: "https://unsplash.com/photos/an-aerial-view-of-a-parking-lot-at-night-UgUPOVcMSXM", license: "Unsplash License", author: "Janosch Jost", date: "julkaistu 2025-01-29",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), paikka Levi, Kittilä, avainsanat levi ja drone, kamera Hasselblad L2D-20c, 1/15 s, f/2,8, ISO 400. Julkaistu 2025, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 5272 x 3948 katsottu isona: pihoilla muutama auto ylhäältä, kilvet eivät näy, ei tunnistettavia ihmisiä. Oli ensin kortissa muisto-hiljaisuus, joka sai uuden kuvan. claim: varattu laplandstaysille 24.12.2026.",
    },
  },
  'mokit-yllas': {
    place: { latin: "Ylläsjärvi, Kolari" },
    receipt: {
      source: "Unsplash", id: "GnIGPt3sCR0", url: "https://unsplash.com/photos/brown-wooden-house-on-snow-covered-ground-during-daytime-GnIGPt3sCR0", license: "Unsplash License", author: "Tania Malréchauffé", date: "julkaistu 2020-01-28",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, kuvaajan oma kuvaus 'Ylläsjärvi', paikka Ylläsjärvi, kamera Canon EOS Rebel T3i, 1/320 s, f/3,5, ISO 200. Alkuperäinen 3456 x 2304 katsottu isona: ei ihmisiä eikä kylttejä. Talo on kuvan vasemmassa puoliskossa, valaistu ikkuna lähellä keskikohtaa. Oli ensin kortissa tyyppi-rantamokki, joka sai uuden kuvan. Äkäslompolon punaiset talot (Pexels 17648895) ja Ylläsjärven ilmakuva (Pexels 19896963) olivat VARATTU sivustolle stayinlapland. claim: varattu laplandstaysille 24.12.2026.",
    },
  },
  'mokit-ruka': {
    place: { latin: "Oulangan kansallispuisto, Kuusamo" },
    receipt: {
      source: "Unsplash", id: "mFRlF0eFBWQ", url: "https://unsplash.com/photos/small-wooden-cabin-on-snowy-cliff-overlooking-river-mFRlF0eFBWQ", license: "Unsplash License", author: "Himmel S", date: "julkaistu 2026-02-05",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'A small wooden cabin by a river in a winter forest in Lapland.', paikka Oulanka National Park, Kuusamo, Finland, kamera Sony ILCE-7RM4A, 1/125 s, f/5, ISO 800. Julkaistu 2026, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 8623 x 5749 katsottu isona: ei ihmisiä eikä kylttejä. Rakennus on kansallispuiston vanha rakennus, ei vuokramökki. claim: VAPAA, varattu.",
    },
  },
  'mokit-saariselka': {
    place: { latin: "Suomunruoktu, Urho Kekkosen kansallispuisto, Saariselän seutu" },
    receipt: {
      source: "Unsplash", id: "i4sLkFU0MFQ", url: "https://unsplash.com/photos/a-log-cabin-in-the-middle-of-a-snowy-forest-i4sLkFU0MFQ", license: "Unsplash License", author: "Harri P", date: "julkaistu 2023-01-29",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Suomunruoktu old cottage.', paikka Urho Kekkonen National Park Customer Service Kiehinen, Saariselkä, Finland, kuvaaja asuu Suomessa, kamera Apple iPhone 12 Pro, 1/25 s, f/1,6, ISO 1000. Julkaistu 29.1.2023, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 4032 x 2268 (valmiiksi 16:9) katsottu isona: ei ihmisiä eikä kylttejä. Rakennus on kansallispuiston vanha tupa, ei vuokramökki. claim: VAPAA, varattu.",
    },
  },
  'mokit-pyha-luosto': {
    place: { latin: "Kierinki, Sodankylä" },
    receipt: {
      source: "Unsplash", id: "rwsI-UleTxo", url: "https://unsplash.com/photos/a-small-red-house-with-a-porch-and-a-door-in-the-snow-rwsI-UleTxo", license: "Unsplash License", author: "Roman Protsyshyn", date: "julkaistu 2022-02-16",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, paikka Kierinki, Finland (67.269, 25.531; kylä Sodankylän kunnassa), avainsanat cottage, cabin ja finland, kamera Nikon D3200, 1/25 s, f/3,5, ISO 200. Alkuperäinen 6016 x 4000 katsottu isona: vasemmassa reunassa osa autosta, kilpi ei näy, ei ihmisiä. Talo on kuvan vasemmassa puoliskossa. claim: VAPAA, varattu.",
    },
  },
  'mokit-rovaniemi': {
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Unsplash", id: "mK3r6olsK08", url: "https://unsplash.com/photos/a-small-church-in-the-middle-of-a-snowy-field-mK3r6olsK08", license: "Unsplash License", author: "Roman Protsyshyn", date: "julkaistu 2022-02-16",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, paikka Rovaniemi, Finland, kamera Nikon D3200, 1/60 s, f/4, ISO 100. Alkuperäinen 6016 x 4000 katsottu isona ja 100 %: mökeissä numerot, yhdessä pieni pysäköintimerkki, ei yrityskylttiä, ei ihmisiä. Mökkikylän nimeä kuvaaja ei kerro. claim: VAPAA, varattu.",
    },
  },
  'mokit-inari': {
    place: { latin: "Ravadasjärvi, Lemmenjoen kansallispuisto, Inari" },
    receipt: {
      source: "Unsplash", id: "ADCCMKJotHE", url: "https://unsplash.com/photos/a-sign-in-the-snow-near-a-cabin-ADCCMKJotHE", license: "Unsplash License", author: "Harri P", date: "julkaistu 2023-03-07",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), kuvaajan oma kuvaus 'Ravadasjärvi open hut', paikka Lemmenjoki National Park, Inari, Finland, kuvaaja asuu Suomessa, kamera Fujifilm X100V, 1/950 s, f/2,8, ISO 160. Julkaistu 2023, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 6240 x 3512 katsottu isona: Ravadasjärven nimikyltti rajattu pois otsikon alta, ei ihmisiä. Rakennus on autiotupa, ei vuokramökki. Kuun valaisema mökki (ekjJc8b92Vk) oli VARATTU sivustolle laplandchristmas. claim: VAPAA, varattu.",
    },
  },
  'eksynyt': {
    place: { latin: "Hetta–Pallas-reitti, Lappi" },
    receipt: {
      source: "Unsplash", id: "GHFMGTA4K1g", url: "https://unsplash.com/photos/a-pole-with-many-signs-on-it-in-the-snow-GHFMGTA4K1g", license: "Unsplash License", author: "Hendrik Morkel", date: "julkaistu 2022-02-03",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Unsplashin kuvasivun tiedot luettu 24.12.2026: ilmainen kuva (ei Plus), julkaistu ennen vuotta 2023, kuvaajan oma kuvaus 'Sign post along the Hetta-Pallas Trail.', paikka Hetta - Pallas Trail, Finland, kamera Sony ILCE-6500, 1/320 s, f/11, ISO 100. Alkuperäinen 6000 x 4000 katsottu isona: viitoissa reitin tupien nimiä ja kilometrejä, ei yrityskylttejä, ei ihmisiä. claim: VAPAA, varattu.",
    },
  },
  'kohde-rovaniemi': {
    credit: { author: "Richard Mortel", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rovaniemi,_Finland_(6)_(36547217671).jpg" },
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Wikimedia Commons", id: "Rovaniemi, Finland (6) (36547217671).jpg", url: "https://commons.wikimedia.org/wiki/File:Rovaniemi,_Finland_(6)_(36547217671).jpg", license: "CC BY 2.0", author: "Richard Mortel", date: "2017-07-16",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Commonsin rajapinnasta luettu 24.12.2026: CC BY 2.0, tekijä Richard Mortel, kuvattu 16.7.2017 klo 9.22, luokat Summer in Rovaniemi ja 2017 in Rovaniemi, Flickr-lisenssi tarkistettu (FlickreviewR 2), kamera Nikon D7200. Tiedosto sama kuin Commonsissa (sha1 täsmää). Alkuperäinen 5890 x 3828 katsottu isona ja 100 %: rannan pieni kalastaja rajattu pois, ei muita ihmisiä eikä kylttejä. Joen nimeä ei mainita kuvan tiedoissa, joten alt ei nimeä sitä. Tunnetumpi Jätkänkynttilän silta samalta kuvaajalta (36289830220) oli VARATTU laplandvibes.com:lle; tämä on eri päivältä ja eri näkymä. claim: VAPAA, varattu.",
    },
  },
}
