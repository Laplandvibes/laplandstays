import { sidoLuvut } from '../components/osat/apu'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { localizeArticle } from '../lib/jsonLd'
import AffiliateDisclosure from '../components/AffiliateDisclosure'
import Newsletter from '../components/Newsletter'
import PageBreadcrumb from '../components/PageBreadcrumb'
import { buildLomarengasUrl, buildAffiliateUrl, propertyLodgingLink } from '../lib/affiliate'
import StayDateBar from '../components/StayDateBar'
import { useMatkapaivat } from '../lib/matkapaivat'
import { PROPERTY_BOOKING } from '../data/propertyBooking'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, useLocalePath } from '../i18n/useLang'
import { PAGE_CLUSTERS } from '../i18n/pageClusters'
import { korttikuva } from '../data/kuvat'
import { Jaksot, Nuoli, OsaKuva, Osio, Paneeli, Vertailu, Ylaosa } from '../components/osat/osat'

/**
 * Iglumajoitus Lapissa — FINNISH-ONLY comparison page (/fi/iglumajoitus).
 *
 * Suomenkielinen vertailusivu, EI lokalisointikerrosta: reitti on olemassa vain
 * /fi/-puolella (App.tsx), prerender rajattu routes.jsonin "locales": ["fi"]
 * -kentällä. 18.10.2026 alkaen sivu on samaa hreflang-ryhmää kuin /glass-igloos (en, de, ja;
 * src/i18n/pageClusters.ts): SEO saa hreflangPaths-kartan, routes.json "hreflangCluster". Ennen sitä
 * SEO sai hreflangLangs={['fi']}, jottei sivu mainosta
 * yhtätoista aavevarianttia joita ei ole olemassa.
 *
 * Faktat verifioitu kohteiden OMILTA sivuilta 15.8.2026:
 *  - kakslauttanen.fi/prices: "Winter accommodation including breakfast & dinner
 *    from €501/night", "Flexible Autumn Rate from €278/night"
 *  - leviniglut.fi: 10 km Levin kylästä, 340 m korkeudessa, huoneluokat
 *    Superior / Prime Superior / Suite; "opens again on 1st of September 2026"
 *  - arcticsnowhotel.fi(/lumihotelli): lasi-iglut syyskuusta; lumihotelli
 *    15.12.–31.3., sisälämpötila 0…-5 °C, makuupussit talossa, ei suositella
 *    alle 5-v; päiväkäynti 35 €/aikuinen, 17 €/lapsi (2–12 v)
 *  - stararctichotel.com: 15 Aurora Glass Cabin -huonetta, 20 m², lämmitetty
 *    pohjoiseen suunnattu lasikatto
 *  - arcticlandadventure.com: 4 lasi-iglua + 6 hirsimökkiä Saanan juurella
 *  - tundrea.com: 3 kaksikerroksista iglutaloa 2–4 hengelle, oma sauna ja keittiö
 *
 * Kilpisjärven kohteilla EI ole kumppani-id:itä (propertyBooking.ts) eikä
 * Lomarengas-listauksia — kortti on tarkoituksella ilman affiliate-CTA:ta.
 * Älä keksi id:tä tyhjän tilalle (ks. data/propertyBooking.ts 🔴-sääntö).
 */

const IGLOO_PATHS = PAGE_CLUSTERS['glass-igloos'].paths

const PAGE_URL = 'https://laplandstays.com/fi/iglumajoitus/'

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Iglumajoitus Lapissa. Lasi-iglu, lumi-iglu vai igluhotelli',
  description:
    'Vertailussa on Lapin iglumajoitus. Katso, miten lasi-iglu, lumi-iglu ja igluhotelli eroavat, missä iglut sijaitsevat ja milloin yö kannattaa varata.',
  author: {
    '@type': 'Person',
    name: 'Vesa Pesola',
    jobTitle: 'Editor / operator',
    worksFor: { '@type': 'Organization', name: 'LaPeso Oy' },
    url: 'https://laplandstays.com/editorial-policy',
  },
  publisher: { '@type': 'Organization', name: 'LaplandStays' },
  datePublished: '2026-08-15',
  dateModified: '2026-08-15',
  mainEntityOfPage: PAGE_URL,
  image: 'https://laplandstays.com/og-default.jpg',
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Etusivu', item: 'https://laplandstays.com/fi/' },
    { '@type': 'ListItem', position: 2, name: 'Iglumajoitus Lapissa', item: PAGE_URL },
  ],
}

const seo = {
  title: 'Iglumajoitus Lapissa. Lasi-iglu, lumi-iglu vai igluhotelli',
  description:
    'Lasi-iglu, lumi-iglu vai igluhotelli? Erot, kohteet Levillä, Saariselällä, Rovaniemellä ja Kilpisjärvellä sekä milloin iglu-yö kannattaa varata.',
}

// ---------- vertailukortit ----------

const TYPE_CARDS = [
  {
    title: 'Lasi-iglu',
    tagline: 'Lämmin huone, lasikatto',
    body:
      'Lämmitetty huone, jonka katto tai koko yläosa on lasia. Revontulia ja tähtitaivasta katsotaan sängystä peiton alta. Varustelu vaihtelee pienestä makuukopista sviittiin, jossa on oma kylpyhuone, keittonurkka ja terassi. Tämä on se iglutyyppi, jota useimmat hakevat, ja myös kallein.',
    forWho: 'Sopii pariskunnille ja revontulimatkalle, kun mukavuudesta ei haluta tinkiä.',
  },
  {
    title: 'Lumi-iglu ja lumihotelli',
    tagline: 'Yö lumen sisällä',
    body:
      'Huone on veistetty lumesta ja jäästä, ja se rakennetaan joka talvi uudelleen. Esimerkiksi Rovaniemen Arctic SnowHotelissa sisälämpötila pysyy 0 ja -5 asteen välissä ja talo antaa ääriolosuhteisiin suunnitellun makuupussin. Kokemus on ainutlaatuinen, mutta useimmille yksi yö riittää, eikä yöpymistä suositella alle 5-vuotiaille.',
    forWho: 'Sopii elämyksen keräilijöille, jotka haluavat tarinan eivätkä sviittiä.',
  },
  {
    title: 'Igluhotelli eli iglukylä',
    tagline: 'Iglut + palvelut ympärillä',
    body:
      'Kokonainen lomakylä iglujen ympärillä. Vastaanotto, ravintola ja sauna ovat samassa pihassa, ja safarit lähtevät siitä. Kakslauttanen ja Levin Iglut ovat tätä mallia, ja Arctic SnowHotel yhdistää molemmat maailmat, sillä samalta tontilta saa sekä lasi-iglun että lumihuoneen. Maksat paketista, et vain katosta.',
    forWho: 'Sopii ensikertalaisille ja perheille, joille valmis ohjelma on helpotus.',
  },
]

// ---------- vertailutaulukko ----------

const TABLE_ROWS: { label: string; glass: string; snow: string; village: string }[] = [
  {
    label: 'Lämpötila sisällä',
    glass: 'Normaali huonelämpö',
    snow: '0…-5 °C (Arctic SnowHotel)',
    village: 'Iglutyypin mukaan',
  },
  {
    label: 'Mitä sängystä näkyy',
    glass: 'Taivaalla revontulet ja tähdet',
    snow: 'Lumiveistokset ja jäävalot',
    village: 'Riippuu huoneesta',
  },
  {
    label: 'Sopiva kesto',
    glass: '1–3 yötä',
    snow: '1 yö',
    village: 'Koko loman tukikohdaksi',
  },
  {
    label: 'Kausi',
    glass: 'Tyypillisesti syyskuusta kevääseen',
    snow: 'Arctic SnowHotel 15.12.–31.3.',
    village: 'Kohteen mukaan',
  },
  {
    label: 'Hintataso',
    glass: 'Kallein, katso Kakslauttasen esimerkit yltä',
    snow: 'Yleensä lasi-iglua edullisempi',
    village: 'Laaja haitari huonetyypin mukaan',
  },
]

// ---------- sijainnit ----------

type OperatorLink = { name: string; note: string; sid: string; bookingKey?: 'kakslauttanen' | 'levinIglut' | 'starArctic' | 'arcticSnowHotel' }

const LOCATIONS: {
  name: string
  tagline: string
  body: string
  operators: OperatorLink[]
  extraNote?: string
}[] = [
  {
    name: 'Levi',
    tagline: 'Iglut tunturin rinteessä, kylä kympin päässä',
    body:
      'Levin Iglut sijaitsee noin 10 kilometrin päässä Levin kylästä, 340 metrin korkeudessa. Valosaastetta on vähemmän kuin keskustassa, ja rinteet ja ravintolat ovat silti lyhyen ajomatkan päässä. Huoneluokkia on kolme (Superior, Prime Superior ja Suite), ja kausi alkaa syyskuun alussa.',
    operators: [
      { name: 'Levin Iglut', note: 'lasi-iglut, 10 km Levin kylästä', sid: 'iglu_levin_iglut', bookingKey: 'levinIglut' },
    ],
  },
  {
    name: 'Saariselkä',
    tagline: 'Iglukylien klassikko',
    body:
      'Vertailumme 11 lasi-iglukohteesta kuusi on Saariselän, Ivalon ja Inarin alueella. Kakslauttanen Arctic Resort on rakentanut kokonaisen kylän lasi- ja kelo-iglujen ympärille, ja resortin omalla hintasivulla talvimajoitus aamiaisella ja illallisella alkaa 501 eurosta per yö. Syksyn joustohinta alkaa 283 eurosta (tarkistettu joulukuussa 2026). Kaunispään tunturin laella Star Arctic Hotelilla on 15 Aurora Glass Cabin -huonetta, joissa on 20 neliötä ja pohjoiseen suunnattu lämmitetty lasikatto.',
    operators: [
      { name: 'Kakslauttanen Arctic Resort', note: 'iglukylä, hintaesimerkit yllä', sid: 'iglu_kakslauttanen', bookingKey: 'kakslauttanen' },
      { name: 'Star Arctic Hotel', note: '15 lasikattoista Aurora Glass Cabinia', sid: 'iglu_star_arctic', bookingKey: 'starArctic' },
    ],
  },
  {
    name: 'Rovaniemi',
    tagline: 'Lasi-iglu ja lumihotelli samasta pihasta',
    body:
      'Rovaniemen Lehtojärvellä Arctic SnowHotel & Glass Igloos tarjoaa molemmat vertailun ääripäät, lämmitetyt lasi-iglut syyskuusta alkaen ja joka talvi uudelleen veistettävän lumihotellin 15.12.–31.3. Jos et halua yöpyä lumessa, lumihotelliin pääsee myös päiväkäynnille (35 € aikuiset, 17 € lapset 2–12 v).',
    operators: [
      { name: 'Arctic SnowHotel & Glass Igloos', note: 'lasi-iglut + lumihotelli', sid: 'iglu_snowhotel', bookingKey: 'arcticSnowHotel' },
    ],
  },
  {
    name: 'Kilpisjärvi',
    tagline: 'Iglut Saanan juurella',
    body:
      'Käsivarren suurtuntureilla iglut ovat pieniä perhekohteita, eivät resortteja. Arctic Land Adventurella on neljä lasi-iglua porotilalla Peerajärven rannalla ja kuusi hirsimökkiä Kilpisjärven kylässä Saanan juurella, ja Tundrealla kolme kaksikerroksista iglutaloa 2–4 hengelle omalla saunalla ja keittiöllä. Molemmat varataan suoraan kohteen omilta sivuilta. Siksi tässä kortissa ei ole varauslinkkiä.',
    operators: [],
    extraNote:
      'Kilpisjärvelle ajaa Kittilän ja Rovaniemen kentiltä useita tunteja, joten iglu-yö kannattaa kytkeä pidempään Käsivarren-reissuun.',
  },
]

// ---------- milloin varata ----------

const BOOKING_ROWS = [
  {
    period: 'Syys–marraskuu',
    body: 'Revontulikausi alkaa jo syyskuussa, kun iglujen kaudet aukeavat (Levin Iglut ja Arctic SnowHotelin lasi-iglut syyskuun alusta). Kakslauttasen omat alkaen-hinnat kertovat suunnan. Syksyllä yö maksaa alkaen 283 € ja talvella alkaen 501 € puolihoidolla.',
  },
  {
    period: 'Joulu ja uusivuosi',
    body: 'Sesongin huippu. Varaa iglu-yö niin aikaisin kuin pystyt. Jos joulun viikot ovat jo täynnä tai hinnat karkaavat, tammikuu tarjoaa samat pimeät yöt pienemmällä tungoksella.',
  },
  {
    period: 'Tammi–maaliskuu',
    body: 'Pisin lumivarma jakso, jolloin lumihotellit ovat auki (Arctic SnowHotel 15.12.–31.3.) ja revontuliyöt jatkuvat. Maaliskuussa päivät pitenevät, mikä helpottaa safarien yhdistämistä iglu-yöhön.',
  },
  {
    period: 'Huhtikuusta eteenpäin',
    body: 'Lumirakenteet sulavat ja moni iglukohde sulkee kautensa kevääseen. Kesän valoisina öinä revontulia ei näy. Jos matkasi osuu kesään, lasikaton sijaan kannattaa katsoa järvenrantamökkiä.',
  },
]

export default function Igloos() {
  const lang = useLang()
  const to = useLocalePath()
  const [valitutPaivat, setDates, dates] = useMatkapaivat()

  const mokkiHref = buildLomarengasUrl('lapland', 'iglu_mokki_lappi', lang)
  const ctaMokkiHref = buildLomarengasUrl('lapland', 'iglu_cta_mokki', lang)
  const hotelsHref = buildAffiliateUrl({ partner: 'hotels', sid: 'iglu_hotels_saariselka', destination: 'Saariselkä, Finland', lang })

  const operatorHref = (op: OperatorLink): string | null => {
    if (!op.bookingKey) return null
    const b = PROPERTY_BOOKING[op.bookingKey]
    return b ? propertyLodgingLink(b, op.sid, lang, dates) : null
  }

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath="/iglumajoitus"
        ogImage="https://laplandstays.com/og-default.jpg"
        keywords={['iglumajoitus', 'iglumajoitus lappi', 'lasi-iglu', 'lumi-iglu', 'igluhotelli', 'iglu levi', 'iglu saariselkä', 'iglu rovaniemi', 'iglu kilpisjärvi']}
        jsonLd={[localizeArticle(articleJsonLd, seo), breadcrumbJsonLd]}
        hreflangPaths={IGLOO_PATHS}
      />

      <div className="st-sivu">
        <Ylaosa
          kuva="iglut"
          alt="Lasikattoisia mökkejä lumisessa metsässä Rovaniemellä iltahämärässä"
          murut={<PageBreadcrumb nimi="Iglumajoitus" />}
          ylarivi="Sisältää mainoslinkkejä"
          otsikko="Iglumajoitus Lapissa"
          johdanto="Lasi-iglu, lumi-iglu vai kokonainen iglukylä? Tässä vertailussa käydään läpi, miten kolme iglutyyppiä eroavat, missä iglut oikeasti sijaitsevat ja milloin yö kannattaa varata."
        >
          <a href="#kohteet" className="ev-nappi ev-nappi--teko">Hinnat ja vapaat yöt<Nuoli suunta="alas" /></a>
        </Ylaosa>

        {/* Kohteet heti yläosan alla: päivät ja jokaisesta kohteesta linkki sen omaan varaussivuun. */}
        <section id="kohteet" className="ev-osio st-etu st-osa">
          <div className="ev-sisus">
            <div className="st-hotellikortti">
              <div className="st-hotellikortti-otsake">
                <h2>Levi, Saariselkä, Rovaniemi ja Kilpisjärvi</h2>
                <p>Iglut eivät ole hiihtokeskusten keskustoissa vaan niiden laidoilla, jossa taivas on pimeä. Aloita näistä neljästä suunnasta. Igluja on myös Inarissa, Pyhällä ja Luostolla.</p>
              </div>
              <StayDateBar value={valitutPaivat} onChange={setDates} />
              <div className="st-suunnat">
                {LOCATIONS.map((loc) => (
                  <article key={loc.name}>
                    <h3>{loc.name}</h3>
                    <p className="st-kausi">{loc.tagline}</p>
                    <p>{sidoLuvut(loc.body)}</p>
                    {loc.extraNote && <p>{sidoLuvut(loc.extraNote)}</p>}
                    {loc.operators.length > 0 && (
                      <div className="st-kortti-linkit">
                        {loc.operators.map((op) => {
                          const href = operatorHref(op)
                          return href && (
                            <a key={op.sid} href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', op.sid, href)}>{op.name}, hinnat ja vapaat yöt<Nuoli suunta="ulos" /></a>
                          )
                        })}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
            <p className="st-pieni mt-3">
              <a href={hotelsHref} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', 'iglu_hotels_saariselka', hotelsHref)} className="st-linkki">Vertaile Saariselän majoitushintoja kumppanihaussa</a>
            </p>
            <AffiliateDisclosure variant="compact" className="mt-1" />
          </div>
        </section>

        <Osio otsikko="Kolme tapaa nukkua iglussa" johdanto={'Sana "iglu" kattaa Lapissa kolme aika erilaista yötä. Ennen kuin vertailet hintoja, päätä, oletko ostamassa lämmintä lasikattoa, yötä lumen sisällä vai valmista lomakylää.'}>
          <div className="st-ruudukko st-tekstikortit">
            {TYPE_CARDS.map((card) => (
              <article key={card.title} className="ev-kortti">
                <div className="ev-kortti-teksti">
                  <h3>{card.title}</h3>
                  <p className="st-kausi">{card.tagline}</p>
                  <p>{sidoLuvut(card.body)}</p>
                  <p className="st-kortti-tieto">{card.forWho}</p>
                </div>
              </article>
            ))}
          </div>
          {/* Lumihotelleille oma sivu 22.10.2026 (tehtävä C): missä voi nukkua lumessa tänä talvena. */}
          <p className="st-tarina mt-5">
            Haluatko nukkua lumessa? Tämän talven paikat löydät sivulta{' '}
            <Link to="/fi/ice-hotels" className="st-linkki">jää- ja lumihotellit Lapissa</Link>.
          </p>
        </Osio>

        <Osio otsikko="Erot yhdellä silmäyksellä">
          <Vertailu otsikot={['', 'Lasi-iglu', 'Lumi-iglu', 'Igluhotelli']} palstat="1fr 1.1fr 1.1fr 1.1fr" rivit={TABLE_ROWS.map((r) => ({ nimi: r.label, solut: [r.glass, r.snow, r.village] }))} />
          <p className="st-pieni mt-3">
            Lämpötila-, kausi- ja hintatiedot on tarkistettu kohteiden omilta sivuilta joulukuussa 2026. Iglukohteet eivät pääsääntöisesti julkaise kiinteitä hinnastoja, vaan yökohtainen hinta näkyy varauskalenterista.
          </p>
        </Osio>

        <Paneeli otsikko="Milloin iglu-yö kannattaa varata" pikku="Ajoitus" johdanto="Iglukausi seuraa pimeyttä, ei hiihtolomia. Nyrkkisääntö on, että mitä pimeämpi yö, sitä kovempi kysyntä lasikatoille.">
          <Jaksot rivit={BOOKING_ROWS} />
        </Paneeli>

        {/* Lomarengas: iglu-yö ja mökkiviikko. Kumppanin nimi ja logo näkyvät mökkisisällön vieressä (ohjelman ehto). */}
        <Osio>
          <div className="st-paneeli st-paneeli--jako st-paneeli--kuva">
            <div>
              <div className="st-paneeli-otsake">
                <h2>Iglu-yö ja mökkiviikko <small>Näin useimmat sen tekevät</small></h2>
              </div>
              <div className="st-teksti">
                <p>
                  Iglu hinnoitellaan elämyksenä, ei viikkomajoituksena. Siksi toimivin Lapin-loma on usein yksi tai kaksi yötä iglussa ja loput mökissä saman alueen tuntumassa. Mökkiin mahtuu koko porukka, ja samalla rahalla saa oman saunan ja keittiön koko viikoksi. Lomarenkaan Lapin mökkihausta näet kohteiden kuvat, sijainnit ja viikkohinnat.
                </p>
              </div>
              <p className="st-pieni mt-4">
                Linkki vie lomarengas.fi-sivustolle, jossa haku, hinnat ja varaus hoituvat Lomarenkaan kautta. Jos varaat linkin kautta, LaplandStays saa kiinteän provision ilman lisäkustannuksia sinulle.
              </p>
              <div className="st-kohdat-linkit">
                <a href={mokkiHref} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lomarengas', 'iglu_mokki_lappi', mokkiHref)} className="ev-nappi">Selaa Lapin mökkejä<Nuoli suunta="ulos" /></a>
                <img src="/images/partners/lomarengas.png" alt="Lomarengas" width={472} height={150} loading="lazy" decoding="async" className="st-kumppanilogo" />
              </div>
            </div>
            <OsaKuva kuva={korttikuva('tyyppi-rantamokki')} alt="Mökki lumisen järven rannalla Lapissa iltahämärässä" />
          </div>
        </Osio>

        <Osio>
          <div className="st-paneeli st-kehotus">
            <div>
              <h2>Rakenna loma iglun ympärille</h2>
              <p>Valitse ensin iglutyyppi ja alue, varaa iglu-yö kohteen kalenterista, ja hae loppuviikon tukikohta Lapin mökkihausta.</p>
            </div>
            <div className="st-napit">
              <a href={ctaMokkiHref} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lomarengas', 'iglu_cta_mokki', ctaMokkiHref)} className="ev-nappi ev-nappi--teko">Selaa Lapin mökkejä<Nuoli suunta="ulos" /></a>
              <Link to={to('/when-to-go')} className="ev-nappi ev-nappi--toinen">Milloin Lappiin?<Nuoli /></Link>
            </div>
          </div>
        </Osio>

        <Newsletter />
      </div>
    </>
  )
}
