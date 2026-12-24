// Mökkiloma-opas (Lomarengas-kumppaniartikkeli), suomi.
import type { PageCopy } from './Cabins.copy.types'

const copy: PageCopy = {
  seo: {
    title: 'Lapin mökkiloma. Levi, Ylläs, Ruka ja Saariselkä',
    description: 'Näin Lapin mökkiloma toimii. Mitä mökkiin kuuluu, miten Levi, Ylläs, Ruka ja Saariselkä eroavat toisistaan ja miten selaat mökkejä Lomarenkaan kautta.',
  },
  ui: {
    adNotice: 'Sisältää mainoslinkkejä · Lomarengas-kumppanuus',
    eyebrow: 'Mökkiloma',
    h1: 'Lapin mökkiloma',
    heroAlt: "Hirsinen erämaatupa syvässä lumessa sinisen taivaan alla Käsivarren erämaassa Suomen Lapissa",
    lead: 'Omat hirsiseinät, oma sauna, eikä ketään yläpuolella, alapuolella tai seinän takana.',

    whyEyebrow: 'Miksi mökki',
    whyH2: 'Mitä mökki antaa, mitä hotelli ei voi',
    whyLead: 'Neljä syytä, miksi mökki voittaa hotellihuoneen viikon lomalla.',
    whyCards: [
      {
        title: 'Oma sauna',
        body: 'Useimmissa vuokramökeissä on oma sauna, ja paremmissa se lämpiää puilla. Hiihtoa, saunomista, ruoanlaittoa ja revontulien vahtimista, siinä mökkiviikon päivärytmi.',
      },
      {
        title: 'Tilaa koko porukalle',
        body: 'Mökkiin mahtuu kahdesta kahteentoista henkeä tai enemmänkin. Yksi keittiö, yksi takka ja porukalla jaettu lasku tulee yleensä edullisemmaksi kuin kolme tai neljä hotellihuonetta.',
      },
      {
        title: 'Oma keittiö',
        body: 'Hiihtokeskuksen ravintoloissa syöminen käy viikossa kalliiksi. Mökin keittiössä syöt aamiaisen rauhassa ja teet eväät rinteeseen, ja yksi iso kauppareissu kylän markettiin riittää.',
      },
      {
        title: 'Hiljaisuus',
        body: 'Astu kuistilta ulos ja olet lumessa, tähtien alla, usein revontulten alla. Ei käytäviä, ei aulaa, ei muita vieraita. Se hiljaisuus on koko homman pointti.',
      },
    ],

    partnerEyebrow: 'Mistä me aloitamme haun',
    partnerH2: 'Mökkihaku Lomarenkaalla',
    partnerBody: 'Lomarengas on suomalainen mökkivälittäjä, jolla on kohteita ympäri maan, Levin rinteiden hiihtomökeistä pohjoisen järvenrantamökkeihin. Kohteista näet kuvat, tarkan sijainnin ja viikkohinnat, ja jokaisen mökin tiedoissa lukee, mitä hintaan kuuluu.',
    partnerNote: 'Linkit vievät lomarengas.fi-sivustolle, jossa haku, hinnat ja varaus hoituvat Lomarenkaan kautta. Kun varaat niiden kautta, LaplandStays saa provision, eikä se maksa sinulle mitään.',
    partnerCta: 'Selaa Lapin mökkejä',

    areasEyebrow: 'Neljä klassikkoa',
    areasH2: 'Levi, Ylläs, Ruka vai Saariselkä?',
    areasLead: 'Kaikissa neljässä on rinteet, ladut ja mökkejä lyhyen ajomatkan päässä kylästä. Ero on tunnelmassa ja siinä, kuinka paljon kylän vilinää haluat mökin oven ulkopuolelle.',
    areas: [
      {
        name: 'Levi',
        tagline: 'Täyden palvelun keskus',
        body: 'Yksi Suomen vilkkaimmista hiihtokeskuksista. Siellä ajetaan maailmancupin pujottelu joka marraskuu, ja kylän ravintolat, välinevuokraamot ja safarien lähtöpaikat ovat kävelymatkan päässä. Mökkejä on tunturin joka puolella, joten voit valita paikan gondolin läheltä, josta pääsee suksilla rinteeseen, tai rauhallisemman mökin muutaman kilometrin päästä.',
        bullets: [
          'Sopii parhaiten ensikertalaisille ja porukoille, jotka haluavat ravintolat ja menoa mökin lähelle',
          'Kylän palvelut kävelymatkan päässä lähimmiltä mökkialueilta',
          'Kittilän kenttä on noin 15 minuutin päässä, lyhin matka näistä neljästä',
        ],
        note: '',
        cta: 'Levin mökit · Lomarengas',
      },
      {
        name: 'Ylläs',
        tagline: 'Hiljainen tunturimaa',
        body: 'Suomen pisimmät rinteet, kaksi leppoisaa kylää (Äkäslompolo ja Ylläsjärvi) tunturin juurella ja Pallas-Yllästunturin kansallispuisto heti latujen vieressä. Täällä mökiltä lähdetään ladulle, eikä after skitä juuri ole.',
        bullets: [
          'Sopii parhaiten hiihtäjille, perheille ja kaikille, jotka karttavat ruuhkia',
          'Kahdessa kylässä on kauppoja ja ravintoloita ilman hiihtokeskuksen hälinää',
          'Sama Kittilän kenttä kuin Levillä, matka noin 50 minuuttia',
        ],
        note: '',
        cta: 'Ylläksen mökit · Lomarengas',
      },
      {
        name: 'Ruka',
        tagline: 'Kausi alkaa lokakuussa',
        body: 'Ruka avaa lokakuussa ja rinteet ovat auki toukokuulle, joten kausi on yksi Suomen pisimmistä. Rinnekylä on tiivis, ja kaikki on lähellä. Tunturin alapuolella Kuusamon järviseutu on perinteistä mökkiseutua, ja Oulangan kansallispuisto ja Karhunkierros ovat lähellä niitä päiviä varten, kun et hiihdä.',
        bullets: [
          'Sopii parhaiten alku- ja loppukauden laskijoille, ruskaretkille ja kalastajille',
          'Kuusamon kenttä on noin 30 minuutin päässä rinteistä',
          'Ympäröivältä Kuusamon maaseudulta löytyy valtava valikoima rantamökkejä',
        ],
        note: 'Tarkkaan ottaen Ruka on Kuusamossa, hallinnollisen Lapin rajan eteläpuolella. Lumi ei tunnu välittävän, eivätkä mökkivuokraajatkaan.',
        cta: 'Rukan mökit · Lomarengas',
      },
      {
        name: 'Saariselkä',
        tagline: 'Pohjoisin neljästä',
        body: 'Neljästä pohjoisin, noin 68. leveysasteella. Revontulia näkyy noin joka toisena selkeänä yönä, yhtä usein kuin Levillä ja Ylläksellä ja noin kaksi kertaa niin usein kuin Kuusamossa. Kylä on tiivis, ja Urho Kekkosen kansallispuisto alkaa sen takaa. Itään päin tuntureita riittää kymmeniä kilometrejä ilman yhtään tietä.',
        bullets: [
          'Sopii parhaiten revontulten ja lumikenkäilyn ystäville ja niille, jotka ovat käyneet Lapissa ennenkin',
          'Ivalon kenttä on noin 25 minuutin päässä',
          'Kaunispään laki ja Suomen pisin kelkkamäki ovat heti kylän yläpuolella',
        ],
        note: '',
        cta: 'Saariselän mökit · Lomarengas',
      },
    ],

    practicalEyebrow: 'Ennen varausta',
    practicalH2: 'Näin luet mökki-ilmoitusta',
    practicalLead: 'Suomalaiset mökki-ilmoitukset ovat rehellisiä mutta niukkasanaisia. Nämä kannattaa tarkistaa ennen kuin varaat viikon:',
    checkTitle: 'Tarkista ilmoituksesta',
    checkList: [
      'Saunan tyyppi. Puukiuas antaa pehmeät löylyt, sähkökiuas on helpompi',
      'Liinavaatteet ja loppusiivous. Ne maksetaan usein erikseen, joten laske ne mukaan, kun vertaat hintoja',
      'Etäisyys rinteisiin, laduille ja lähikauppaan, kilometreinä eikä adjektiiveina',
      'Takka ja polttopuut. Kuuluvat yleensä hintaan, mutta varmista asia ennen varausta',
      'Talvikunnossapito ja pysäköinti, etenkin kylien ulkopuolisissa mökeissä',
    ],
    knowTitle: 'Hyvä tietää',
    knowList: [
      'Auto kannattaa, jos mökki ei ole kävelymatkan päässä kylästä, lue lisää Saapuminen-sivulta',
      'Mökkiviikot kulkevat sesongilla yleensä lauantaista lauantaihin',
      'Joulukuusta maaliskuuhun on huippusesonki. Varaa suositut viikot monta kuukautta etukäteen',
      'Syyskuun ruska ja kesäkuun yötön yö ovat hiljaisen kauden parhaat ajat',
      'Ota tossut mukaan, sillä mökissä ollaan ilman kenkiä',
    ],

    seasonEyebrow: 'Ajoitus',
    seasonH2: 'Milloin kannattaa pitää mökkiviikko',
    seasonLead: 'Mökille sopii jokainen vuodenaika, mutta loma on joka kerta erilainen.',
    seasons: [
      { period: 'Joulukuu–maaliskuu', body: 'Täysi talvi. Joulukuussa rinteitä ja latuja avataan vielä lumitilanteen mukaan, ja yöllä on tarpeeksi pimeää revontulille. Mökeillä on kova kysyntä, joten varaa ajoissa, jos haluat valita.' },
      { period: 'Huhtikuu', body: 'Kevätlaskettelua, pitkiä päiviä, kantavaa hankea ja aurinkolasikelejä terassilla. Monen mielestä hiihtovuoden paras aika.' },
      { period: 'Kesäkuu–elokuu', body: 'Valoisa kesä tuo vaellusta, kalastusta ja uintia mökkilaiturilta. Yötön yö kestää heinäkuun puoliväliin, ja illat ovat valoisia pitkälle elokuuhun. Rantamökit ovat parhaimmillaan.' },
      { period: 'Syyskuu–lokakuu', body: 'Ruskan aikaan tunturit hehkuvat punaisina ja kultaisina, ilma on raikas ja ensimmäiset revontulet palaavat, kun yöt pimenevät.' },
    ],

    ctaH2: 'Valitse ensin tunturi, sitten mökki',
    ctaLead: 'Aloita alueesta, joka sopii porukallesi, ja vertaile sitten mökkejä. Varaus tehdään lomarengas.fi-sivustolla.',
    ctaPrimary: 'Kaikki mökit Lomarenkaalla',
    ctaSecondary: 'Milloin matkustaa',

    showcase: {
      eyebrow: 'Vapaat mökit hiihtokeskuksissa',
      h2: 'Oma mökki, oma sauna, koko viikko',
      lead: 'Hirsimökkejä ja rinneasuntoja koko porukalle. Poiminnat päivittyvät joka päivä Lomarenkaan valikoimasta. Avaa mökin sivu, niin näet vapaat viikot ja oman viikkosi hinnan.',
      weekFrom: 'vko alkaen {price} €',
      guestsLabel: 'henkilöä',
      bedroomsLabel: 'makuuhuonetta',
      sizeLabel: 'koko',
      viewCabin: 'Katso mökki',
      browseAll: 'Selaa alueen kaikkia {count} mökkiä',
      dataNote: 'Kuvat Lomarenkaan tuotetiedoista, päivitetään joka päivä.',
    },
  },
}

export default copy
