/**
 * Valokuvien krediitit ja kuitit (kuvavaihto 9.10.2026, Vesa 4.10.: "vaihda tekoälykuvat aidoiksi").
 *
 * Avain = kuvatiedoston nimi ilman päätettä ja kokopäätettä (`hero`, `hero-about`, `inari-hero` …).
 * Samaa avainta käyttävät kaikki variantit (-800/-1200/-1920/-2560, .avif/.webp).
 *
 * 🔴 CC BY / CC BY-SA: tekijä, lisenssi (versioineen) ja linkit ovat alaosan luettelossa "Kuvien tekijät"
 *    (components/KuvienTekijat.tsx, SAANNOT 121). Tiedostoa EI rajata eikä sumenneta, vain pienennetty
 *    (rajaus näytöllä CSS:llä, object-fit).
 * 🔴 CC0 / PD: ei nimeämisvelvoitetta; kuitti on silti tässä.
 * 🔴 Paikka (`place`) näytetään "Kuvassa: …" vain kun se on varmistettu Commonsin GPS:stä tai kuvauksesta.
 * 🔴 BY-SA-kuvaa ei saa viedä jakokorttiin (lv_permanent_rules §34.2): destination-sivujen og-*.jpg
 *    (scripts/generate-og.mjs) ja sivustokortti (og-summer/-winter.jpg) EIVÄT saa käyttää näitä tiedostoja.
 */
import { UUDET_KUVAT } from './photoCredits.uudet'
import { HOTELLIKUVAT } from './photoCredits.hotellit'

export type PhotoCreditData = { author: string; license: string; licenseUrl: string; sourceUrl: string; /** CC BY -kuvaa on rajattu: lisenssi vaatii, että muutos mainitaan. */ cropped?: true }
export type PlaceNames = { latin: string } & Partial<Record<'ja' | 'ko' | 'zh-CN', string>>

export type PhotoEntry = {
  /** Näkyvä tekijärivi; puuttuu CC0/PD-kuvilta. */
  credit?: PhotoCreditData
  /** Kumppanin oma kuva (Sembon hotellisivu): näkyy "Kuva: Sembo" ilman linkkiä, koska suora
   *  kumppanilinkki ohittaisi Workerin (CLAUDE.md: never raw partner URLs in source). */
  partnerCredit?: string
  place?: PlaceNames
  receipt: {
    source: 'Wikimedia Commons' | 'Pexels' | 'Pixabay' | 'Flickr' | 'Unsplash' | 'Sembo' | 'Snowhotel Family -mediapankki' | 'LaplandVibes (oma kuva)'
    id: string
    url: string
    license: string
    author: string
    date: string
    retrieved: string
    priceEur: 0
    changes?: string
    checks?: string
  }
}

const RETRIEVED = '2026-10-09'
const CHECKS =
  'katsottu täysikokoisena: aito valokuva, ei tunnistettavia kasvoja, ei luettavia rekisterikilpiä eikä kolmannen osapuolen logoa pääaiheena; verkoston nimi-, tunniste- ja kuvaajahaku (29 repoa) sekä 64x36-pikselivertailu: ei muualla 9.10.2026'
const cm = (name: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name.replace(/ /g, '_')).replace(/%2C/g, ',').replace(/%28/g, '(').replace(/%29/g, ')')}`

const BYSA4 = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const BYSA2 = { license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' }
const BY2 = { license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' }

export const PHOTO_CREDITS: Record<string, PhotoEntry> = {
  ...UUDET_KUVAT,
  ...HOTELLIKUVAT,
  // ---------------------------------------------------------------- HEROT
  // 24.10.2026 (Vesa: "aivan hirveä tämä hero kuva"): hämärä Käsivarren autiotupa vaihtui majoitukseen revontulten alla.
  // Commonsin ehdokkaat hylätty: Kilpisjärven mökki (Brotto) on jo hubin majoitussivulla ja dealsilla, Lapland View
  // Lodge on Ruotsissa (Övertorneå), Pexels 31126199 kuvaajan tunnisteissa Norja, 91216 tunturikoivikkoa (ei varmistettavissa).
  hero: {
    receipt: {
      source: 'Pexels', id: 'pexels:6386260', url: 'https://www.pexels.com/photo/6386260/',
      license: 'Pexels License', author: 'SergK1', date: 'ladattu Pexelsiin 2021-01-03 (kuvaajan tunnisteet: Lapland, Finland, Rovaniemi)', retrieved: '2026-10-24', priceEur: 0,
      changes: 'pienennetty 6720x4480 -> 2560/1920/1200/800 px, AVIF + WebP, ei rajausta; paikkaa ei väitetä (alt ei nimeä paikkaa)',
      checks: 'katsottu 1600 px:nä: aito valokuva (ladattu 2021, ennen 2023), ei ihmisiä, ei merkkejä eikä kilpiä; tunnus haettu verkoston src/-kansioista ja kuvainventaariosta: ei muualla 24.10.2026',
    },
  },
  'hero-about': {
    credit: { author: 'Ninara', ...BY2, sourceUrl: cm('Y1A9829 Lapland (15186874103).jpg') },
    place: { latin: 'Saariselkä', ja: 'サーリセルカ', ko: '사리셀카', 'zh-CN': '薩利色爾卡' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Y1A9829 Lapland (15186874103).jpg', url: cm('Y1A9829 Lapland (15186874103).jpg'),
      license: 'CC BY 2.0', author: 'Ninara', date: '2014-11-14 14:36', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 4512x3462 -> 2560/1920/1200/800 px, AVIF + WebP, ei rajausta; GPS 68.42 N 27.43 E', checks: CHECKS,
    },
  },
  'hero-cabins': {
    credit: { author: 'Tadeáš Gregor', ...BYSA4, sourceUrl: cm('Taapmajärvi wilderness hut detail.jpg') },
    place: { latin: 'Käsivarsi, Enontekiö', ja: 'ケシヴァルシ、エノンテキオ', ko: '케시바르시, 에논테키외', 'zh-CN': '凱西瓦爾西，埃農泰基厄' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Taapmajärvi wilderness hut detail.jpg', url: cm('Taapmajärvi wilderness hut detail.jpg'),
      license: 'CC BY-SA 4.0', author: 'Tadeáš Gregor', date: '2010-03-12 15:49', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 3072x2304 -> 2560/1920/1200/800 px, AVIF + WebP, ei rajausta; GPS 69.16 N 21.76 E (Käsivarren erämaa)', checks: CHECKS + '; erämaa-autiotupa, ei vuokramökki: alt ja paikkamerkintä kertovat sen',
    },
  },
  'hero-transport': {
    credit: { author: 'Markus Säynevirta', ...BYSA4, sourceUrl: cm('Kittilä airport terminal (Feb 2017) 1.jpg') },
    place: { latin: 'Kittilä', ja: 'キッティラ', ko: '키틸래', 'zh-CN': '基蒂萊' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Kittilä airport terminal (Feb 2017) 1.jpg', url: cm('Kittilä airport terminal (Feb 2017) 1.jpg'),
      license: 'CC BY-SA 4.0', author: 'Markus Säynevirta', date: '2017-02-22 12:14', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 4000x2248 -> 2560/1920/1200/800 px, AVIF + WebP, ei rajausta', checks: CHECKS + '; sijainti kuvauksesta ("Kittilän lentoasema helmikuussa 2017")',
    },
  },
  'hero-whentogo': {
    credit: { author: 'Ninara', ...BY2, sourceUrl: cm('Lake Kilpisjärvi in Enontekiö, Lapland, Finland, 2021 September.jpg') },
    place: { latin: 'Kilpisjärvi', ja: 'キルピスヤルヴィ', ko: '킬피스야르비', 'zh-CN': '基爾皮斯耶爾維' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Lake Kilpisjärvi in Enontekiö, Lapland, Finland, 2021 September.jpg', url: cm('Lake Kilpisjärvi in Enontekiö, Lapland, Finland, 2021 September.jpg'),
      license: 'CC BY 2.0', author: 'Ninara', date: '2021-09-07 10:55', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 4991x3005 -> 2560/1920/1200/800 px, AVIF + WebP, ei rajausta; GPS 69.05 N 20.80 E', checks: CHECKS,
    },
  },
  'hero-alt': {
    receipt: {
      source: 'Pexels', id: 'pexels:14118545', url: 'https://www.pexels.com/photo/14118545/',
      license: 'Pexels License', author: 'Markku Soini', date: 'ladattu Pexelsiin 2022-10-21 (kuvaajan sijainti: Ylläsjärvi, Finland)', retrieved: RETRIEVED, priceEur: 0,
      changes: 'pienennetty 5158x3872 -> 2560/1920/1200/800 px, AVIF + WebP, ei rajausta', checks: CHECKS + '; ladattu 2022 (ennen 2023), katsottu isona ja luettu aidoksi; ei ihmisiä',
    },
  },
  'inari-hero': {
    credit: { author: 'Markus Säynevirta', ...BYSA4, sourceUrl: cm('Lake Matala Paltojärvi, Inari, Finland (Feb 2017).jpg') },
    place: { latin: 'Inari', ja: 'イナリ', ko: '이나리', 'zh-CN': '伊納里' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Lake Matala Paltojärvi, Inari, Finland (Feb 2017).jpg', url: cm('Lake Matala Paltojärvi, Inari, Finland (Feb 2017).jpg'),
      license: 'CC BY-SA 4.0', author: 'Markus Säynevirta', date: '2017-02-22 12:34', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 4000x2248 -> 2560/1920/1200/800 px, AVIF + WebP, ei rajausta', checks: CHECKS + '; ilmakuva lentokoneesta (kuvaus: jäätynyt Matala Paltojärvi Inarissa)',
    },
  },
  'saariselka-hero': {
    credit: { author: 'Nicolas Buffler', ...BYSA2, sourceUrl: cm('Laponie 2019 (46344164575).jpg') },
    place: { latin: 'Saariselkä', ja: 'サーリセルカ', ko: '사리셀카', 'zh-CN': '薩利色爾卡' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Laponie 2019 (46344164575).jpg', url: cm('Laponie 2019 (46344164575).jpg'),
      license: 'CC BY-SA 2.0', author: 'Nicolas Buffler', date: '2019-02-22 10:26', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 3008x2008 -> 1920/1200/800 px, WebP/AVIF, ei rajausta; GPS 68.42 N 27.43 E', checks: CHECKS,
    },
  },
  'yllas-hero': {
    place: { latin: 'Äkäslompolo, Kolari', ja: 'アカスロンポロ、コラリ', ko: '아캬슬롬폴로, 콜라리', 'zh-CN': '阿卡斯隆波洛，科拉里' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Winter in Äkäslompolo, Lapland (direction east).png', url: cm('Winter in Äkäslompolo, Lapland (direction east).png'),
      license: 'CC0 1.0', author: 'Rofraja', date: '2024-01-26', retrieved: RETRIEVED, priceEur: 0,
      changes: 'pienennetty 4032x1934 -> 2560/1920/1200/800 px, WebP/AVIF, ei rajausta; GPS 67.60 N 24.16 E', checks: CHECKS + '; ei ihmisiä; auton kilpi ei luettavissa',
    },
  },
  'extra-2': {
    credit: { author: 'Sadenäyttely', ...BYSA4, sourceUrl: cm('Luminen Ounasvaara 2.jpg') },
    place: { latin: 'Ounasvaara, Rovaniemi', ja: 'オウナスヴァーラ、ロヴァニエミ', ko: '오우나스바라, 로바니에미', 'zh-CN': '奧納斯瓦拉，羅瓦涅米' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Luminen Ounasvaara 2.jpg', url: cm('Luminen Ounasvaara 2.jpg'),
      license: 'CC BY-SA 4.0', author: 'Sadenäyttely', date: '2020-12-25', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 4500x3000 -> 2560/1920/1200/800 px, WebP, ei rajausta', checks: CHECKS + '; sijainti kuvauksesta (Ounasvaara Ounasjoen sillalta, hyppyrimäki näkyvissä)',
    },
  },

  // ---------------------------------------------------------------- KORTIT
  'inari-card': {
    credit: { author: 'Markus Säynevirta', ...BYSA4, sourceUrl: cm('Lake Pasasjärvi, Inari, Finland (Feb 2017).jpg') },
    place: { latin: 'Inari', ja: 'イナリ', ko: '이나리', 'zh-CN': '伊納里' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Lake Pasasjärvi, Inari, Finland (Feb 2017).jpg', url: cm('Lake Pasasjärvi, Inari, Finland (Feb 2017).jpg'),
      license: 'CC BY-SA 4.0', author: 'Markus Säynevirta', date: '2017-02-22 13:29', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 4000x2248 -> 1920 px, AVIF + WebP, ei rajausta', checks: CHECKS + '; ilmakuva lentokoneesta (kuvaus: jäätynyt Pasasjärvi Inarissa)',
    },
  },
  'saariselka-card': {
    credit: { author: 'Nicolas Buffler', ...BYSA2, sourceUrl: cm('Laponie 2019 (46344164585).jpg') },
    place: { latin: 'Saariselkä', ja: 'サーリセルカ', ko: '사리셀카', 'zh-CN': '薩利色爾卡' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Laponie 2019 (46344164585).jpg', url: cm('Laponie 2019 (46344164585).jpg'),
      license: 'CC BY-SA 2.0', author: 'Nicolas Buffler', date: '2019-02-22 10:22', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 2008x3008 -> 1200x1798 px, AVIF + WebP, ei rajausta; GPS 68.42 N 27.43 E', checks: CHECKS,
    },
  },
  'yllas-card': {
    place: { latin: 'Äkäslompolo, Kolari', ja: 'アカスロンポロ、コラリ', ko: '아캬슬롬폴로, 콜라리', 'zh-CN': '阿卡斯隆波洛，科拉里' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Winter in Äkäslompolo, Lapland (direction east).png', url: cm('Winter in Äkäslompolo, Lapland (direction east).png'),
      license: 'CC0 1.0', author: 'Rofraja', date: '2024-01-26', retrieved: RETRIEVED, priceEur: 0,
      changes: 'pienennetty 4032x1934 -> 1920x921 px, WebP, ei rajausta; GPS 67.60 N 24.16 E', checks: CHECKS,
    },
  },

  // ---------------------------------------------------------------- ETUJEN KUVAKKEET
  'amenity-sauna': {
    receipt: {
      source: 'Wikimedia Commons', id: 'Sauna stool 2 ready.JPG', url: cm('Sauna stool 2 ready.JPG'),
      license: 'Public domain', author: 'MKFI', date: '2024-10-25', retrieved: RETRIEVED, priceEur: 0,
      changes: 'pienennetty 6000x4000 -> 900 px, AVIF + WebP, ei rajausta', checks: CHECKS + '; ei ihmisiä; paikkaa ei väitetä',
    },
  },
  'amenity-fireplace': {
    receipt: {
      source: 'Wikimedia Commons', id: 'Takkatuli.jpg', url: cm('Takkatuli.jpg'),
      license: 'Public domain', author: 'kallerna', date: '2009', retrieved: RETRIEVED, priceEur: 0,
      changes: 'pienennetty 1944x2592 -> 900x1200 px, AVIF + WebP, ei rajausta', checks: CHECKS + '; ei ihmisiä; paikkaa ei väitetä (GPS Satakunta)',
    },
  },
  'amenity-kitchen': {
    credit: { author: 'JIP', ...BYSA4, sourceUrl: cm('Interior of cabin at Tulppion Majat.jpg') },
    place: { latin: 'Tulppio, Savukoski' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Interior of cabin at Tulppion Majat.jpg', url: cm('Interior of cabin at Tulppion Majat.jpg'),
      license: 'CC BY-SA 4.0', author: 'JIP', date: '2020-08-03', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 4608x3456 -> 900 px, AVIF + WebP, ei rajausta', checks: CHECKS + '; kuvaus: perusmökin sisätila Tulppion Majatissa, Savukoskella',
    },
  },
  'amenity-hot-tub': {
    credit: { author: 'Suomenkotteria', ...BYSA4, sourceUrl: cm('Puulämmitteinen palju.jpg') },
    receipt: {
      source: 'Wikimedia Commons', id: 'Puulämmitteinen palju.jpg', url: cm('Puulämmitteinen palju.jpg'),
      license: 'CC BY-SA 4.0', author: 'Suomenkotteria', date: '2016-06-01', retrieved: RETRIEVED, priceEur: 0,
      changes: 'vain pienennys 3840x2160 -> 900 px, AVIF + WebP, ei rajausta', checks: CHECKS + '; paikka Pyhtää (ei Lappi) => paikkaa ei väitetä; ei ihmisiä',
    },
  },
  // Automainosten oma kuva lokakuun matkalta (public/images/ads).
  'road-saariselka-ivalo-fells-1600': {
    partnerCredit: 'LaplandVibes',
    place: { latin: 'Saariselkä–Ivalo', ja: 'サーリセルカ–イヴァロ', ko: '사리셀카–이발로', 'zh-CN': '薩利色爾卡–伊瓦洛' },
    receipt: {
      source: 'LaplandVibes (oma kuva)', id: 'own:road-saariselka-ivalo-fells', url: '', license: 'oma', author: 'LaplandVibes', date: '2026-10',
      retrieved: '2026-10-24', priceEur: 0, changes: 'vain pienennys 1600 ja 900 px WebP',
      checks: 'oma kuva lokakuun 2026 matkalta: maantie Saariselän ja Ivalon välillä, taustalla tunturit, ei ihmisiä eikä luettavia rekisterikilpiä',
    },
  },
  'road-4-utsjoki-frost-1600': {
    partnerCredit: 'LaplandVibes',
    place: { latin: 'E75, Inari', ja: 'E75、イナリ', ko: 'E75, 이나리', 'zh-CN': 'E75，伊納里' },
    receipt: {
      source: 'LaplandVibes (oma kuva)', id: 'own:road-4-utsjoki-frost', url: '', license: 'oma', author: 'LaplandVibes', date: '2026-10-13',
      retrieved: '2026-10-24', priceEur: 0, changes: 'vain pienennys 1600 ja 900 px WebP',
      checks: 'oma kuva 13.10.2026: tie 4 Inarin pohjoispuolella kuuraisessa metsässä, ei autoja, ihmisiä eikä kilpiä',
    },
  },
  'inarijarvi-shore-1200': {
    partnerCredit: 'LaplandVibes',
    place: { latin: 'Inarijärvi', ja: 'イナリ湖', ko: '이나리 호수', 'zh-CN': '伊納里湖' },
    receipt: {
      source: 'LaplandVibes (oma kuva)', id: 'own:inarijarvi-shore', url: '', license: 'oma', author: 'LaplandVibes', date: '2026-10-14',
      retrieved: '2026-10-24', priceEur: 0, changes: 'vain pienennys 1200 ja 700 px WebP', checks: 'oma kuva Inarijärven rannalta 12.–14.10.2026, ei ihmisiä',
    },
  },
  // ---------------------------------------------------------------- KUMPPANIN KUVAT
  // Lasi-iglusivu (/glass-igloos, /de/glass-igloos, /ja/glass-igloos), 18.10.2026. Kohteen oma valokuva
  // Sembon hotellisivulta, jonne en/de-varausnappi vie (Vesa 10.9.: kuva samasta kumppanilähteestä).
  // Nimetty yritys ⇒ ei AI:ta eikä stockia (_jobs/01-kuvat.md §0). Ei sama ruutu kuin luxuryvillas
  // (#1 ilmakuva) eikä hoteldeals (kelo-lasi-iglu): claim.mjs check 18.10. VAPAA.
  'hero-glass-igloos': {
    partnerCredit: 'Sembo',
    place: { latin: 'Kakslauttanen Arctic Resort, Saariselkä', ja: 'カクスラウッタネン、サーリセルカ' },
    receipt: {
      source: 'Sembo', id: 'i.travelapi.com/lodging/13000000/12320000/12318200/12318138/fd112cf1.jpg',
      url: 'https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/1679682',
      license: 'Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois ja hero gradientiksi',
      author: 'Kakslauttanen Arctic Resort / Sembo', date: 'ei tiedossa', retrieved: '2026-10-18', priceEur: 0,
      changes: 'vain pienennys 2000x1333 -> 1920/1200/800 px, AVIF + WebP, ei rajausta (rajaus näytöllä object-fit); jakokortti scripts/og/gen_page_cards.mjs',
      checks: 'katsottu täysikokoisena: aito valokuva kohteesta, kaksi ihmistä kaukana hupuissa (ei kuvan pääaihe), ei logoja; claim.mjs check (varauskirja, 29 repon nimihaku, 64x36-pikselivertailu) VAPAA 18.10.2026; sha256 0bc5916e',
    },
  },
  // Jää- ja lumihotellisivu (/ice-hotels, 12 kieltä), 22.10.2026. Kohteen oma kuva Snowhotel Familyn
  // mediapankista; ehdot (snowhotel.fi/media-ja-yhteistyot, luettu 22.10.2026): "Kaikkia Snowhotel Familyn
  // kuvia ja videoita saa käyttää Snowhotel Familyyn ja sen brändeihin (Arctic SnowHotel & Glass Igloos, …)
  // liittyvään viestintään, uutisointiin ja markkinointiin. Kuvien … käyttö brändeistä irrallaan on kiellettyä."
  // Sivu kertoo juuri tästä kohteesta, joten käyttö on ehtojen mukaista. claim.mjs take 22.10. VAPAA → VARATTU.
  // Ruka ja Pyhä–Luosto (tehtävä E, 22.10.2026). Ruka: oma kuva 10.10.2026 (sama kuva jo staysin Saarua-uutisessa, sama sivusto).
  'ruka-hero': {
    partnerCredit: 'LaplandVibes',
    place: { latin: 'Ruka, Kuusamo', ja: 'ルカ、クーサモ', ko: '루카, 쿠사모', 'zh-CN': '魯卡，庫薩莫' },
    receipt: {
      source: 'LaplandVibes (oma kuva)', id: 'own:20261010_100955', url: '', license: 'oma', author: 'LaplandVibes', date: '2026-10-10 10:09',
      retrieved: '2026-10-22', priceEur: 0, changes: 'vain pienennys 4000x2252 -> 2560/1920/1200/800 px WebP, ei rajausta',
      checks: 'katsottu täysikokoisena: Rukan kylän aukio ensilumen jälkeen, ei ihmisiä eikä luettavia rekisterikilpiä; claim.mjs 22.10.: vain laplandstays (uutinen saarua-ruka-hotel-restaurant-plan)',
    },
  },
  'pyha-luosto-hero': {
    credit: { author: 'Ximonic (Simo Räsänen)', ...BYSA4, sourceUrl: cm('Pyhätunturi and string bog at Kuoksuoja, Kemijärvi, Lapland, Finland, 2021 September.jpg') },
    place: { latin: 'Pyhätunturi', ja: 'ピュハトゥントゥリ', ko: '퓌해툰투리', 'zh-CN': '皮哈通圖里' },
    receipt: {
      source: 'Wikimedia Commons', id: 'Pyhätunturi and string bog at Kuoksuoja, Kemijärvi, Lapland, Finland, 2021 September.jpg', url: cm('Pyhätunturi and string bog at Kuoksuoja, Kemijärvi, Lapland, Finland, 2021 September.jpg'),
      license: 'CC BY-SA 4.0', author: 'Ximonic (Simo Räsänen)', date: '2021-09-17', retrieved: '2026-10-22', priceEur: 0,
      changes: 'rajaus 3600x2025 (yläreunasta 60 px alas), pienennys 2560/1920/1200/800 px WebP', checks: 'katsottu täysikokoisena: Pyhätunturin tunturijono ja rinteet Kuoksuon suolta, ruska, ei ihmisiä; claim.mjs 22.10.: VAPAA (ei muualla verkostossa); talvikuvaa ei löytynyt Commonsista eikä omista (Luosto 0, Pyhä sisarkuvia)',
    },
  },
  // 25.12.2026: kuva vaihdettu, koska edellisen tyynyissä luki kohteen nimi (sääntö 138).
  'hero-ice-hotels': {
    partnerCredit: 'Arctic SnowHotel & Glass Igloos',
    place: { latin: 'Arctic SnowHotel, Rovaniemi', ja: 'アークティックスノーホテル、ロヴァニエミ', ko: '아크틱 스노호텔, 로바니에미', 'zh-CN': 'Arctic SnowHotel，羅瓦涅米' },
    receipt: {
      source: 'Snowhotel Family -mediapankki', id: '109 - Keep on moving - Pysy liikkeessä - Family suite 2024 - Arctic SnowHotel & Glass Igloos-2.jpg',
      url: 'https://snowhotel.kuvat.fi/kuvat/Mediabank/Arctic%20SnowHotel%20%26%20Glass%20Igloos/SnowHotel/SnowHotel%20Rooms/',
      license: 'Kohteen oma mediapankki: käyttö Snowhotel Familyn brändeihin liittyvään viestintään ja markkinointiin sallittu, irrallaan kielletty (snowhotel.fi/media-ja-yhteistyot)',
      author: 'Arctic SnowHotel & Glass Igloos (Snowhotel Family)', date: '2024', retrieved: '2026-12-25', priceEur: 0,
      changes: 'pienennys 6000x4000 -> 2560/1920/1200/800 px, AVIF + WebP, puhelimelle rajaus kaariin ja jääpilareihin (960x837)',
      checks: 'katsottu täysikokoisena: aito valokuva lumisviitistä, ei ihmisiä, nimeä ei voi lukea; claim.mjs take 25.12.2026 VAPAA',
    },
  },
  // Ulkopalju-kortti: Arctic SnowHotelin ulkoporeallas talvella. Kortin teksti kertoo, mistä kuva on (mediapankin ehto).
  'mukavuus-palju': {
    partnerCredit: 'Arctic SnowHotel & Glass Igloos',
    place: { latin: 'Arctic SnowHotel, Rovaniemi', ja: 'アークティックスノーホテル、ロヴァニエミ', ko: '아크틱 스노호텔, 로바니에미', 'zh-CN': 'Arctic SnowHotel，羅瓦涅米' },
    receipt: {
      source: 'Snowhotel Family -mediapankki', id: 'Outdoor jacuzzi - Winter - Arctic SnowHotel & Glass Igloos.jpg',
      url: 'https://snowhotel.kuvat.fi/kuvat/Mediabank/Arctic%20SnowHotel%20%26%20Glass%20Igloos/Saunas%20%26%20Jacuzzis/Jacuzzis/',
      license: 'Kohteen oma mediapankki: käyttö Snowhotel Familyn brändeihin liittyvään viestintään ja markkinointiin sallittu, irrallaan kielletty (snowhotel.fi/media-ja-yhteistyot)',
      author: 'Arctic SnowHotel & Glass Igloos (Snowhotel Family)', date: 'ei tiedossa', retrieved: '2026-12-25', priceEur: 0,
      changes: 'vain pienennys 4009x2673 -> 1200/800/400 px WebP', checks: 'katsottu: ulkoporeallas lumisen järven rannalla, yksi ihminen, ei nimiä eikä logoja; claim.mjs take 25.12.2026 VAPAA',
    },
  },
  // ---------------------------------------------------------------- JAKOKORTTI (ei näy sivulla)
  'og-transport-rovaniemi-station': {
    receipt: {
      source: 'Wikimedia Commons', id: 'Rovaniemi railway station 2022-09-14 02.jpg', url: cm('Rovaniemi railway station 2022-09-14 02.jpg'),
      license: 'CC0 1.0', author: 'Leonhard Lenz', date: '2022-09-14', retrieved: RETRIEVED, priceEur: 0,
      changes: 'pienennys + sivukortin rajaus jakokortille (scripts/og/gen_page_cards.mjs); CC0, ei krediittivelvoitetta; /transport-sivun jakokortti, koska sivun hero on BY-SA (§34.2)', checks: CHECKS,
    },
  },
}

export const photoIdFromSrc = (src: string): string => {
  const f = src.split('?')[0].split('/').pop() ?? ''
  return f.replace(/\.(avif|webp|jpe?g|png)$/i, '').replace(/-(400|640|768|800|1200|1920|2560|puhelin)$/, '')
}

/** Kuvan paikka lukijan kielellä (kuvan vaihtoteksti ja tekijäluettelo). Tyhjä, kun paikkaa ei ole varmistettu. */
export const kuvanPaikka = (src: string, lang: string): string | undefined => {
  const p = PHOTO_CREDITS[photoIdFromSrc(src)]?.place
  return p && ((lang === 'ja' || lang === 'ko' || lang === 'zh-CN' ? p[lang] : undefined) ?? p.latin)
}
