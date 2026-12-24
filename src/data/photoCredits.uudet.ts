import type { PhotoEntry } from './photoCredits'

/**
 * Uuden ilmeen kuvat (24.12.2026, public/images/uusi): tekijä, paikka, lisenssi ja kuitti. Avain on tiedoston nimi ilman kokoa.
 * Omat kuvat ja vapaan lisenssin kuvat, ei tekoälykuvia. Näkyvä luettelo on alaosassa (components/KuvienTekijat.tsx).
 */
export const UUDET_KUVAT: Record<string, PhotoEntry> = {
  'levi-talvi': {
    place: { latin: "Levi, Kittilä", ja: "レヴィ、キッティラ", ko: "레비, 키틸래", 'zh-CN': "萊維，基蒂萊" },
    receipt: {
      source: "Pixabay", id: "pixabay:2315082", url: "https://pixabay.com/photos/winter-levi-lapland-snow-cold-2315082/", license: "Pixabay Content License", author: "Jeesala", date: "julkaistu 2017-05-15",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Pixabayn kuvasivu luettu 25.12.2026: otsikko Winter landscape in Levi, Lapland, tunnisteet Winter, Levi, Lapland, Mountain In Lapland, kamera Huawei PLK-L01, 1/1704 s, ISO 64, julkaistu 15.5.2017, ei tekoäly- eikä editorial-merkintää. Alkuperäinen 5152 x 2896, kirjautumatta saa 1920 x 1079, joten -2560-tiedostoa ei ole tehty. Katsottu isona: ei ihmisiä eikä kylttejä. Männyt ovat vasemmalla x 0-60 %, oikea puoli on rauhallinen, joten otsikko tulee puiden päälle, jos kuvaa ei aseteta alkamaan otsikon oikealta puolelta. claim: VAPAA, varattu.",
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
    credit: { author: "Tadeáš Gregor", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Poroj%C3%A4rvi_wilderness_hut.jpg" },
    place: { latin: "Porojärvi, Käsivarren erämaa, Enontekiö" },
    receipt: {
      source: "Wikimedia Commons", id: "Porojärvi wilderness hut.jpg", url: "https://commons.wikimedia.org/wiki/File:Poroj%C3%A4rvi_wilderness_hut.jpg", license: "CC BY-SA 4.0", author: "Tadeáš Gregor", date: "2010-03-14",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Commonsin sivu luettu 25.12.2026: oma työ, tekijä Tadeáš Gregor (käyttäjä Grtek), CC BY-SA 4.0, kuvaus Porojärvi wilderness hut in Käsivarsi wilderness area, Finland, koordinaatit 69.1483, 21.5626 (Enontekiö), luokat Käsivarsi Wilderness Area ja Winter in Enontekiö. Kuvattu 14.3.2010 klo 16.33, Canon PowerShot A710 IS. CC BY-SA, joten kuvaa ei ole rajattu eikä muokattu, vain pienennetty (4:3), eikä puhelinversiota ole: puhelimessa käytetään -768-tiedostoa. Tupa on x 45-83 %, y 61-83 %, joten leveässä yläkuvassa kohdistus alareunaan (object-position noin 60% 85%). Alkuperäinen 3072 x 2304 katsottu isona: ei ihmisiä, ei kylttejä, tuvan edessä lautoja ja polttopuita. Vaihdettu Muotkatakka-kuvan tilalle, koska siinä lukee kodan seinässä SOUVENIRS. Saman kuvaajan Puvrrasjoen tupa 3 on varattu tämän sivuston nykyiselle etusivulle: eri tupa, eri paikka. Tekijä ja lisenssi pitää näkyä kuvatiedoissa. claim: VAPAA, varattu.",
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
    place: { latin: "Muonio" },
    receipt: {
      source: "Pexels", id: "pexels:15884204", url: "https://www.pexels.com/photo/15884204/", license: "Pexels License", author: "Veli-Jussi Lietsala", date: "kuvattu 2021-09-20, julkaistu 2023-03-10",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pexelsin kuvasivu luettu 24.12.2026: ilmainen kuva, kuvaajan merkitsemä paikka 'Muonio, Lappi, Suomi', kuvattu 20.9.2021, kamera Canon EOS R5, 1/100 s, f/3,5, ISO 100. Alkuperäinen 7483 x 5026 katsottu isona: erittäin terävä, ei ihmisiä, kylttejä eikä tunnuksia. Rakennus on vanha tupa, sen käyttöä vuokramökkinä ei tiedetä. Korvaa Unsplash-kuvan 8hdJ32q-V5A ja oman kuvan 20261012_162439. claim: VAPAA, varattu 25.12.2026.",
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
    credit: { author: "Macro Monster", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:%E8%8A%AC%E8%98%AD%E7%8E%BB%E7%92%83%E5%B1%8B%E5%8C%97%E6%A5%B5_(49529994982).jpg" },
    place: { latin: "Rovaniemi" },
    receipt: {
      source: "Wikimedia Commons", id: "芬蘭玻璃屋北極 (49529994982).jpg", url: "https://commons.wikimedia.org/wiki/File:%E8%8A%AC%E8%98%AD%E7%8E%BB%E7%92%83%E5%B1%8B%E5%8C%97%E6%A5%B5_(49529994982).jpg", license: "CC BY-SA 2.0", author: "Macro Monster", date: "2020-01-29",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Commonsin rajapinnasta luettu 25.12.2026: CC BY-SA 2.0, tekijä Macro Monster (Flickr 49529994982), kuvattu 29.1.2020 klo 9.17 kopterilla DJI FC2103, koordinaatit 66.5784, 26.0198 (Rovaniemi, Apukan alue), luokka Aerial photographs of Rovaniemi, kuvaajan otsikko tarkoittaa Suomen lasitaloja arktisella alueella. CC BY-SA, joten kuvaa ei ole rajattu eikä muokattu, vain pienennetty (4:3), eikä puhelinversiota ole: puhelimessa käytetään -768-tiedostoa. Alkuperäinen 4048 x 3032 katsottu isona: yksi pieni ihminen punaisessa takissa selin tai sivuttain, kasvoja ei erotu, ei kylttejä. Majoitusyritystä ei mainita kuvan tiedoissa, joten sitä ei saa nimetä kuvatekstissä. Mökit ovat x 18-64 %, y 23-65 %. Tekijä ja lisenssi pitää näkyä kuvatiedoissa. claim: VAPAA, varattu.",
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
    place: { latin: "Lappi" },
    receipt: {
      source: "Pexels", id: "pexels:35728990", url: "https://www.pexels.com/photo/35728990/", license: "Pexels License", author: "Ivan Dražić", date: "kuvattu 2026-01-18, julkaistu 2026-01-18",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pexelsin kuvasivu luettu 24.12.2026: ilmainen kuva, kuvaajan merkitsemä paikka 'Lapland, Finland' (tarkempaa paikkaa ei kerrota), otsikko 'Winter House in Snowy Lapland Landscape', kuvattu 18.1.2026, kamera Samsung Galaxy S24 Ultra, 7,9 mm, 1/17 s, f/2,4, ISO 800. Ladattu 2026, mutta kamera- ja paikkatiedot ovat sivulla. Alkuperäinen 3060 x 3060 katsottu isona: ei ihmisiä, kylttejä eikä kilpiä; puhelimen zoom tekee täyden koon hieman pehmeäksi, 1200 px:nä siisti. Se, että edessä on joen tai järven jää, on oma tulkinta kuvasta (tasainen aukea ja rantatörmä). Rakennus on lautaverhoiltu, ei hirsipintainen, ja sen käyttöä ei tiedetä. Korvaa Unsplash-kuvan vYpiHdqzMhg. claim: VAPAA, varattu 25.12.2026.",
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
    place: { latin: "Kolari" },
    receipt: {
      source: "Pexels", id: "pexels:20519069", url: "https://www.pexels.com/photo/20519069/", license: "Pexels License", author: "Peter Meyer", date: "kuvattu 2024-01-24, julkaistu 2024-03-05",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pexelsin kuvasivu luettu 24.12.2026: ilmainen kuva, kuvaajan merkitsemä paikka 'Kolari, Lappi, Finland', kuvattu 24.1.2024, kamera iPhone 15 Pro Max, 1/2 s, f/1,8, ISO 3200. Alkuperäinen 3024 x 4032 katsottu isona: ei ihmisiä, rakennuksia eikä kylttejä, taivaanrannassa kaukana muutama valo. Rajaus jättää kuun ja linssiheijastuksen pois. Saman kuvaajan samalta matkalta on laplandactivities-sivustolla revontulikuva Kittilästä (20519070), eri aihe ja paikka. Tunturin nimeä kuvaaja ei kerro. Korvaa Unsplash-kuvan TCMrNdd-MxQ. claim: VAPAA, varattu 25.12.2026.",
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
    place: { latin: "Äkäslompolo, Kolari" },
    receipt: {
      source: "Pixabay", id: "pixabay:3436068", url: "https://pixabay.com/photos/snow-winter-landscape-%C3%A4k%C3%A4slompolo-3436068/", license: "Pixabay Content License", author: "emmakara", date: "julkaistu 2018-05-28",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pixabayn kuvasivu luettu 24.12.2026: paikka Äkäslompolo, Lapland, Finland, kuvaajan tunnisteet Äkäslompolo ja Winter Landscape, kamera Sony DSC-RX100M3, 1/30 s, f/1,8, ISO 250, julkaistu 28.5.2018, ei tekoäly- eikä editorial-merkintää. Alkuperäinen 5472 x 3648, mutta kirjautumatta saa vain 1920 x 1280, joten -2560-tiedostoa ei ole tehty. Katsottu isona: ei ihmisiä eikä kylttejä. Tunturi mastoineen ja valaistuine rinteineen on Yllästunturi. Valaistu tunturi on kuvassa x noin 7-42 % ja korkein puu x noin 88 %. claim: VAPAA, varattu.",
    },
  },
  'rovaniemi-pajakyla': {
    place: { latin: "Rovaniemi, Joulupukin Pajakylän poroajelupaikka" },
    receipt: {
      source: "Pexels", id: "pexels:36211684", url: "https://www.pexels.com/photo/36211684/", license: "Pexels License", author: "Julias Torten und Törtchen", date: "2026-02-18 (julkaisupäivä)",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu 16:9, pienennetty",
      checks: "Pexelsin sivu luettu 25.12.2026: tekijä Julias Torten und Törtchen, paikkana Lappland, Finnland, ei tekoäly- eikä editorial-merkintää, alkuperäinen 3760 x 5640, vapaa Pexelsin lisenssi. Rovaniemi on päätelty kahdesta varmasta kuvasta: saman kuvaajan samana päivänä julkaisema 36211681 on Pajakylän aukiolta (kyltti MOOMIN SHOP), ja Rovaniemelle merkityssä kuvassa pexels 34705104 on samat punaiset reet, samat valjaat ja sama ruskea hirsitalo aidan takana. Katsottu isona: ei ihmisiä, ei kylttejä. Rajattu y 46-83 %; oikean laidan reet ovat x 58-100 %, vasemmassa laidassa on toinen rekijono otsikon alla. Korvaa hylätyn pixabay 2448129:n, jossa näkyi kyltti Iittala OUTLET. claim: VAPAA, varattu.",
    },
  },
  'inari-talvi': {
    place: { latin: "Inari" },
    receipt: {
      source: "Pixabay", id: "pixabay:2163331", url: "https://pixabay.com/photos/aurora-borealis-finland-inari-2163331/", license: "Pixabay Content License", author: "giulianabencovich", date: "julkaistu 2017-03-22",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pixabayn kuvasivu luettu 24.12.2026: otsikko Northern lights over Inari, tunnisteet Aurora Borealis, Finland, Inari, kamera Olympus Stylus1, 10 s, f/2,8, ISO 800, julkaistu 22.3.2017, ei tekoäly- eikä editorial-merkintää. Alkuperäinen 3968 x 2976, kirjautumatta saa 1920 x 1440, joten -2560-tiedostoa ei ole tehty. Katsottu isona: ei ihmisiä eikä kylttejä, puita valaisee pihavalo. Tarkempaa paikkaa Inarin kunnassa ei ole kerrottu. claim: VAPAA, varattu.",
    },
  },
  'kohde-yllas-talvi': {
    place: { latin: "Ylläsjärvi, Kolari" },
    receipt: {
      source: "Pexels", id: "pexels:19896939", url: "https://www.pexels.com/photo/19896939/", license: "Pexels License", author: "Fanny Hagan-Södervall", date: "kuvattu 2023-12-28, julkaistu 2024-01-17",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pexelsin kuvasivu luettu 24.12.2026: ilmainen kuva, kuvaajan merkitsemä paikka 'Ylläsjärvi, Lappi, Suomi', kuvattu 28.12.2023, dronekamera FC3582 (DJI), 1/15 s, f/1,7, ISO 650, sävyt VSCO-ohjelmasta. Alkuperäinen 3024 x 4032 katsottu isona: ei ihmisiä, kylttejä eikä kilpiä. Tunturin nimeä kuvaaja ei kerro. Tiedostossa on VSCO-ohjelman oletusrivi 'Copyright 2023. All rights reserved.', mutta kuvaaja on itse julkaissut kuvan Pexelsin lisenssillä. Saman kuvaajan muita Ylläsjärven kuvia on stayinlapland-, lapland-blog-, laplandskiresorts- ja laplandchristmas-sivustoilla (eri näkymiä). Korvaa Unsplash-kuvan c1NuIqhh8rg. claim: VAPAA, varattu 25.12.2026.",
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
      source: "Pexels", id: "pexels:28857870", url: "https://www.pexels.com/photo/28857870/", license: "Pexels License", author: "Rob Mowe", date: "julkaistu 2024-10-09 (kuvausaikaa sivulla ei ole)",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pexelsin kuvasivu luettu 24.12.2026: ilmainen kuva, kuvaajan merkitsemä paikka 'Ruka, Pohjois-Pohjanmaa, Finland', otsikko 'Winter Sunrise Over Snowy Ruka, Finland'. Kameratietoja ja kuvausaikaa sivulla ei ole. Alkuperäinen 2565 x 2565 katsottu isona: aito valokuva (linssiheijastuksia, tunturin laella masto ja rakennuksia), ei ihmisiä eikä kylttejä. Samalta kuvaajalta laplandskiresortsilla on eri kuva Rukalta (28811165, metsä auringonlaskussa). Korvaa Unsplash-kuvan kHKeMXKK6nA. claim: VAPAA, varattu 25.12.2026.",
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
      source: "Pexels", id: "pexels:4993192", url: "https://www.pexels.com/photo/4993192/", license: "Pexels License", author: "Francesco Ungaro", date: "kuvattu 2020-01-31, julkaistu 2020-07-31",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pexelsin kuvasivu luettu 24.12.2026: ilmainen kuva, kuvaajan merkitsemä paikka 'Inari, Finland', kuvattu 31.1.2020, kamera Fujifilm X-H1, 8 mm, 1/80 s, f/10, ISO 200. Alkuperäinen 5507 x 3365 katsottu isona: ei ihmisiä, rakennuksia eikä kylttejä. Aukea on todennäköisesti järven jäätä, mutta kuvaaja ei kerro sitä, joten alt ei väitä järveä. Saman kuvaajan muita Inarin kuvia on laplandvibes-, laplandtours- ja laplandchristmas-sivustoilla (eri näkymiä). Korvaa Unsplash-kuvan zjTv9EMRGTs. claim: VAPAA, varattu 25.12.2026.",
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
    place: { latin: "Ruka, Kuusamo" },
    receipt: {
      source: "Pixabay", id: "pixabay:583806", url: "https://pixabay.com/photos/ski-resort-slopes-winter-kuusamo-583806/", license: "Pixabay Content License", author: "annamaril", date: "julkaistu 2014-12-30",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pixabayn kuvasivu luettu 24.12.2026: tunnisteet Ski Resort, Slopes, Winter, Kuusamo, Finland, kamera Canon EOS M, 1/30 s, f/2,8, ISO 125, julkaistu 30.12.2014, ei tekoäly- eikä editorial-merkintää. Rukaa ei mainita nimeltä, mutta Kuusamossa on yksi näin iso valaistu laskettelukeskus eli Ruka. Alkuperäinen 5184 x 3456, kirjautumatta saa 1920 x 1280, joten -2560-tiedostoa ei ole tehty. Katsottu isona: hiihtäjät ovat selin tai siluetteina, kasvoja ei erotu, ei luettavia kylttejä. claim: VAPAA, varattu.",
    },
  },
  'mokit-levi': {
    credit: { author: "Alexius Manfelt", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sikkola_sunset_20070208.jpg" },
    place: { latin: "Sikkola, Ounasjoen varsi, Kittilä" },
    receipt: {
      source: "Wikimedia Commons", id: "Sikkola sunset 20070208.jpg", url: "https://commons.wikimedia.org/wiki/File:Sikkola_sunset_20070208.jpg", license: "CC BY-SA 3.0", author: "Alexius Manfelt", date: "2007-02-08",
      retrieved: '2026-12-24', priceEur: 0, changes: "pienennetty",
      checks: "Commonsin sivu luettu 25.12.2026: oma työ, tekijä Alexius Manfelt, lisenssi valittavissa (GFDL tai CC BY-SA 3.0/2.5/2.0/1.0, käytetään 3.0), kuvaus Ounasjoki: the very first sunset at Sikkola in the winter 2007, luokat Nature of Kittilä ja Winter in Finland. Kuvattu 8.2.2007 klo 9.45 kameran kellon mukaan, Sony DSC-W1. Kuva on Kittilän kunnasta, ei Levin keskuksesta, joten kuvatekstissä pitää lukea Kittilä eikä Levi. CC BY-SA, joten kuvaa ei ole rajattu eikä muokattu, vain pienennetty (4:3), eikä puhelinversiota ole: puhelimessa käytetään -768-tiedostoa. Rakennus on x 74-100 %, y 60-86 %, joten yläkuvassa kohdistus oikealle alas (object-position noin 100% 75%). Alkuperäinen 2592 x 1944 katsottu isona: ei ihmisiä, ei kylttejä. Hubissa on saman kuvaajan Ounasjokisikkolasta.JPG samalta päivältä, mutta 30 minuuttia myöhemmin ja eri aiheesta (joki ja talo vastarannalla). Tekijä ja lisenssi pitää näkyä kuvatiedoissa. claim: VAPAA, varattu.",
    },
  },
  'mokit-yllas': {
    place: { latin: "Ylläs, Kolari" },
    receipt: {
      source: "Pixabay", id: "pixabay:7698851", url: "https://pixabay.com/photos/cabin-hut-snow-winter-snowy-7698851/", license: "Pixabay Content License", author: "kerttu", date: "2023-01-06 (julkaisupäivä)",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu 16:9, pienennetty",
      checks: "Pixabayn sivu luettu 25.12.2026: tekijä kerttu, tunnisteet Finland, Lapland, Ylläs, Goahti, Laplander's Hut, Winter ja Snow; paikka tulee tekijän Ylläs-tunnisteesta, erillistä paikkakenttää sivulla ei ole. Ei tekoäly- eikä editorial-merkintää. Alkuperäinen 5405 x 3603, mutta ilman kirjautumista saatavilla 1920 pikseliä leveä versio, siksi -2560-tiedostoa ei ole. Katsottu isona: ei ihmisiä, ei kylttejä, pieni ilmanvaihtoritilä seinässä. Kota on x 29-71 %, y 13-85 %. Kyseessä on kota eikä vuokramökki, joten kuvatekstissä ei saa väittää sitä varattavaksi. claim: VAPAA, varattu.",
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
      source: "Pexels", id: "pexels:34705105", url: "https://www.pexels.com/photo/34705105/", license: "Pexels License", author: "Manish Jain", date: "2025-03-06",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu 16:9, pienennetty",
      checks: "Pexelsin sivu luettu 25.12.2026: tekijä Manish Jain, paikka Rovaniemi, Lappi, Finland, hakusanat winter village, snow cabin ja snowy forest, kuvattu 6.3.2025, Sony ILCE-7M4 (54 mm, f/2.8, ISO 800), alkuperäinen 7008 x 4672, vapaa Pexelsin lisenssi, ei tekoäly- eikä editorial-merkintää. Katsottu isona: ei ihmisiä, ei luettavia kylttejä (punaisessa päädyssä vain pieni mökin numero). Majoitusyritystä ei mainita kuvan tiedoissa, joten sitä ei saa nimetä kuvatekstissä. Rajattu lähteestä x 0-80 %, y 1-69 %; punaiset mökit ovat x 54-84 %. Saman kuvaajan 34705104 (poroajelu) on hubin blogissa: eri aihe. claim: VAPAA, varattu.",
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
    place: { latin: "Hetta-Pallas-reitti, Pallastunturit" },
    receipt: {
      source: "Pixabay", id: "pixabay:742188", url: "https://pixabay.com/photos/mountain-in-lapland-lapland-finland-742188/", license: "Pixabay Content License", author: "ssaratuulia", date: "julkaistu 2015-05-01",
      retrieved: '2026-12-24', priceEur: 0, changes: "rajattu ja pienennetty",
      checks: "Pixabayn kuvasivu luettu 24.12.2026: tunnisteet Lapland, Finland, Pallas, Hetta, kamera Nikon D3100, 1/1600 s, f/4, ISO 200, julkaistu 1.5.2015, ei tekoäly- eikä editorial-merkintää. Viitassa lukee HETTA 54 ja PALLAS 1. Alkuperäinen 4608 x 2968, kirjautumatta saa 1920 x 1237, joten -2560-tiedostoa ei ole tehty. Katsottu isona: ei ihmisiä. claim antoi ensin väärän hälytyksen, koska numero 742188 osuu Visit Inarin SVG-logon polkudataan; varattu sivun nimellä mountain-in-lapland-lapland-finland-742188.",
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
