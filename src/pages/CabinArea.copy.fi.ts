import type { CabinAreaPageCopy } from './CabinArea.copy.types'

const copy: CabinAreaPageCopy = {
  eyebrow: 'Lomarenkaan valikoimasta',
  areas: {
    levi: {
      seo: {
        title: 'Levin mökit. Vuokramökit Lomarenkaalta',
        description: 'Levin mökit ja vuokramökit yhdellä sivulla. Sirkan ja Kittilän hirsimökit, rinneasunnot ja huvilat henkilömäärineen, makuuhuoneineen ja kokoineen.',
      },
      h1: 'Levin mökit',
      intro: 'Lomarenkaan valikoimassa on {count} vuokramökkiä Levin alueella, Sirkan kylästä Kittilän kirkonkylään. Mukana on hirsimökkejä tunturin rinteillä, rinneasuntoja hissien vieressä ja isoja huviloita koko porukalle. Jokaisessa kortissa on mökin henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
    },
    yllas: {
      seo: {
        title: 'Ylläksen mökit. Äkäslompolo ja Ylläsjärvi',
        description: 'Ylläksen mökit ja vuokramökit. Äkäslompolon ja Ylläsjärven hirsimökit, rantamökit ja rinneasunnot henkilömäärineen, makuuhuoneineen ja kokoineen.',
      },
      h1: 'Ylläksen mökit',
      intro: 'Ylläksellä on Lomarenkaan valikoimassa {count} vuokramökkiä kahden kylän ympärillä. Äkäslompolo on tunturin pohjoispuolella ja Ylläsjärvi etelärinteiden puolella. Tarjolla on hirsimökkejä metsärinteillä, rantamökkejä ja rinneasuntoja. Jokaisessa kortissa on mökin henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Äkäslompolo, Ylläsjärvi ja lähialue',
        nearNote: 'Mökit enintään 10 kilometrin päässä Äkäslompolosta tai Ylläsjärveltä.',
        farH2: 'Muualla Kolarissa',
        farNote: 'Yli 10 kilometrin päässä Äkäslompolosta ja Ylläsjärveltä. Näistä mökeistä Ylläkselle kuljetaan yleensä autolla.',
      },
    },
    ruka: {
      seo: {
        title: 'Rukan mökit ja Kuusamon järviseudun vuokramökit',
        description: 'Rukan mökit ja majoitus vuokramökeissä. Rukatunturin rinnekylän ja Kuusamon järviseudun mökit henkilömäärineen, makuuhuoneineen ja kokoineen.',
      },
      h1: 'Rukan mökit ja Kuusamon järviseudun vuokramökit',
      intro: 'Lomarenkaan valikoimassa on {near} vuokramökkiä Rukalla ja enintään 10 kilometrin päässä Rukan kylästä sekä {far} mökkiä kauempana Kuusamon järviseudulla. Ruka avaa rinteensä syksyllä ensimmäisten joukossa, ja kausi jatkuu pitkälle kevääseen, joten hiihtoviikkoja riittää valittavaksi. Jokaisessa kortissa on mökin etäisyys Rukalle, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Ruka ja lähialue',
        nearNote: 'Mökit Rukan rinnekylässä ja enintään 10 kilometrin päässä siitä.',
        farH2: 'Kuusamon järviseudun mökit',
        farNote: 'Yli 10 kilometrin päässä Rukalta, muualla Kuusamossa. Näistä mökeistä Rukalle kuljetaan yleensä autolla.',
      },
    },
    saariselka: {
      seo: {
        title: 'Saariselän mökit. Vuokramökit Kaunispään juurella',
        description: 'Saariselän mökit ja vuokramökit. Kylän ja Kakslauttasen suunnan hirsimökit ja huoneistot henkilömäärineen, makuuhuoneineen ja kokoineen. Varaus Lomarenkaalla.',
      },
      h1: 'Saariselän mökit',
      intro: 'Saariselällä on Lomarenkaan valikoimassa {count} vuokramökkiä kylän ja Kaunispään ympärillä, Urho Kekkosen kansallispuiston reunalla. Saariselkä on pohjoisin neljästä hiihtokeskuksesta, joita esittelemme, joten talviyöt ovat täällä pimeimmät. Jokaisessa kortissa on mökin henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Saariselkä ja lähialue',
        nearNote: 'Mökit Saariselän kylässä ja enintään 10 kilometrin päässä siitä.',
        farH2: 'Kauempana Saariselältä',
        farNote: 'Yli 10 kilometrin päässä Saariselän kylästä. Näistä mökeistä Saariselälle kuljetaan yleensä autolla.',
      },
    },
    'pyha-luosto': {
      seo: {
        title: 'Pyhän ja Luoston mökit. Vuokramökit',
        description: 'Pyhätunturin ja Luoston mökit ja vuokramökit. Pelkosenniemen, Sodankylän ja Kemijärven mökit henkilömäärineen, makuuhuoneineen ja kokoineen.',
      },
      h1: 'Pyhän ja Luoston mökit',
      intro: 'Pyhällä ja Luostolla on Lomarenkaan valikoimassa {count} vuokramökkiä kahden tunturin tuntumassa, Pyhä-Luoston kansallispuiston kupeessa. Alue on rauhallisempi kuin Levi ja Ruka, ja Rovaniemen kentältä pääsee perille alle kahdessa tunnissa. Jokaisessa kortissa on mökin henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
    },
    rovaniemi: {
      seo: {
        title: 'Rovaniemen mökit. Vuokramökit napapiirillä',
        description: 'Rovaniemen mökit ja vuokramökit. Ounasjoen ja Kemijoen varren mökit ja erämaakämpät henkilömäärineen, makuuhuoneineen ja kokoineen. Varaus Lomarenkaalla.',
      },
      h1: 'Rovaniemen mökit',
      intro: 'Rovaniemellä on Lomarenkaan valikoimassa {near} vuokramökkiä enintään 10 kilometrin päässä keskustasta ja {far} mökkiä kauempana kunnan kylissä. Keskustan lähellä olevista mökeistä Joulupukin Pajakylä ja kaupungin palvelut ovat lyhyen ajomatkan päässä. Jokaisessa kortissa on mökin etäisyys keskustasta, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Rovaniemi ja lähialue',
        nearNote: 'Mökit enintään 10 kilometrin päässä Rovaniemen keskustasta.',
        farH2: 'Muualla Rovaniemellä',
        farNote: 'Yli 10 kilometrin päässä keskustasta, Rovaniemen kylissä. Näistä mökeistä kaupunkiin kuljetaan yleensä autolla.',
      },
    },
    inari: {
      seo: {
        title: 'Inarin mökit. Vuokramökit Inarista ja Ivalosta',
        description: 'Inarin vuokramökit Lomarenkaan valikoimasta. Inarin kylä, Ivalo ja muu kunta. Jokaisesta mökistä etäisyys, henkilömäärä, makuuhuoneet ja koko.',
      },
      h1: 'Inarin mökit',
      intro: 'Inarissa on Lomarenkaan valikoimassa {near} vuokramökkiä enintään 10 kilometrin päässä Inarin kylästä tai Ivalosta ja {far} mökkiä kauempana Suomen pinta-alaltaan suurimman kunnan erämaissa ja kylissä. Inarin kylä on Inarijärven rannalla, ja siellä on saamelaismuseo Siida. Ivalon lentoasema on Suomen pohjoisin. Saariselän mökit ovat omalla sivullaan. Jokaisessa kortissa on mökin etäisyys Inarin kylään tai Ivaloon, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Inarin kylä, Ivalo ja lähialue',
        nearNote: 'Mökit enintään 10 kilometrin päässä Inarin kylästä tai Ivalosta.',
        farH2: 'Muualla Inarissa',
        farNote: 'Yli 10 kilometrin päässä Inarin kylästä ja Ivalosta. Kortissa näkyy etäisyys lähempään näistä.',
      },
    },
    enontekio: {
      seo: {
        title: 'Kilpisjärven ja Hetan mökit. Majoitus Enontekiöllä',
        description: 'Kilpisjärven ja Hetan majoitus vuokramökeissä. Enontekiön mökit Lomarenkaan valikoimasta etäisyyksineen, henkilömäärineen, makuuhuoneineen ja kokoineen.',
      },
      h1: 'Kilpisjärven ja Hetan mökit',
      intro: 'Enontekiöllä on Lomarenkaan valikoimassa {near} vuokramökkiä enintään 10 kilometrin päässä Kilpisjärveltä, Hetasta tai Raattamasta ja {far} mökkiä kauempana kunnan kylissä. Kilpisjärvi on Käsivarren tunturikylä Saanan juurella, Hetta kunnan keskus Pallas-Yllästunturin kansallispuiston pohjoispäässä ja Raattama kylä Ounasjoen varrella. Jokaisessa kortissa on mökin etäisyys lähimpään näistä kylistä, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Kilpisjärvi, Hetta, Raattama ja lähialue',
        nearNote: 'Mökit enintään 10 kilometrin päässä jostakin näistä kylistä.',
        farH2: 'Muualla Enontekiöllä',
        farNote: 'Yli 10 kilometrin päässä lähimmästä näistä kylistä. Kortissa näkyy, mistä kylästä matka on mitattu.',
      },
    },
    utsjoki: {
      seo: {
        title: 'Utsjoen mökit. Majoitus Nuorgamissa ja Karigasniemellä',
        description: 'Majoitus Utsjoella vuokramökeissä. Utsjoen kylän, Nuorgamin ja Karigasniemen mökit Lomarenkaan valikoimasta etäisyyksineen ja henkilömäärineen.',
      },
      h1: 'Utsjoen mökit',
      intro: 'Utsjoella on Lomarenkaan valikoimassa {near} vuokramökkiä enintään 10 kilometrin päässä Utsjoen kylästä, Nuorgamista tai Karigasniemeltä ja {far} mökkiä kauempana. Utsjoki on Suomen pohjoisin kunta Tenojoen varrella, Nuorgam Suomen pohjoisin kylä ja Karigasniemi kylä Norjan rajalla. Jokaisessa kortissa on mökin etäisyys lähimpään kylään, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Utsjoki, Nuorgam, Karigasniemi ja lähialue',
        nearNote: 'Mökit enintään 10 kilometrin päässä jostakin näistä kylistä.',
        farH2: 'Muualla Utsjoella',
        farNote: 'Yli 10 kilometrin päässä lähimmästä näistä kylistä. Kortissa näkyy, mistä kylästä matka on mitattu.',
      },
    },
    muonio: {
      seo: {
        title: 'Muonion mökit. Majoitus Oloksella ja Muoniossa',
        description: 'Majoitus Muoniossa vuokramökeissä. Oloksen ja Muonion keskustan mökit Lomarenkaan valikoimasta etäisyyksineen, henkilömäärineen ja kokoineen.',
      },
      h1: 'Muonion mökit',
      intro: 'Muoniossa on Lomarenkaan valikoimassa {near} vuokramökkiä enintään 10 kilometrin päässä Oloksen hiihtokeskuksesta tai Muonion keskustasta ja {far} mökkiä kauempana. Muonio on Muonionjoen varrella Ruotsin rajalla, ja Pallastunturit ovat kunnan alueella. Jokaisessa kortissa on mökin etäisyys Olokselle tai keskustaan, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Olos, Muonion keskusta ja lähialue',
        nearNote: 'Mökit enintään 10 kilometrin päässä Olokselta tai Muonion keskustasta.',
        farH2: 'Muualla Muoniossa',
        farNote: 'Yli 10 kilometrin päässä Olokselta ja keskustasta.',
      },
    },
    kittila: {
      seo: {
        title: 'Kittilän mökit. Raattama ja Kittilän kylät',
        description: 'Kittilän vuokramökit Levin rinnekylän ulkopuolelta Lomarenkaan valikoimasta. Raattama ja muut kylät, etäisyys, henkilömäärä, makuuhuoneet ja koko.',
      },
      h1: 'Kittilän mökit',
      intro: 'Kittilässä on Lomarenkaan valikoimassa {near} vuokramökkiä enintään 10 kilometrin päässä Raattamasta tai Leviltä ja {far} mökkiä kauempana kunnan kylissä. Levin rinnekylän mökit ovat omalla sivullaan. Raattama on kylä Ounasjoen varrella, ja Kittilän lentoasema on Kittilän keskustan pohjoispuolella. Jokaisessa kortissa on mökin etäisyys lähimpään näistä, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Raattama, Levi ja lähialue',
        nearNote: 'Mökit enintään 10 kilometrin päässä Raattamasta tai Leviltä.',
        farH2: 'Muualla Kittilässä',
        farNote: 'Yli 10 kilometrin päässä Raattamasta, Leviltä ja Kittilän keskustasta. Kortissa näkyy, mistä matka on mitattu.',
      },
    },
    sodankyla: {
      seo: {
        title: 'Sodankylän mökit. Majoitus vuokramökeissä',
        description: 'Majoitus Sodankylässä vuokramökeissä Luoston ja Saariselän ulkopuolella. Lomarenkaan mökit etäisyyksineen, henkilömäärineen, makuuhuoneineen ja kokoineen.',
      },
      h1: 'Sodankylän mökit',
      intro: 'Sodankylässä on Lomarenkaan valikoimassa {count} vuokramökkiä Luoston ja Saariselän ulkopuolella. Saariselän mökit ovat omalla sivullaan ja Luoston mökit Pyhän ja Luoston sivulla. Kesäkuussa kirkonkylässä järjestetään Sodankylän elokuvajuhlat. Jokaisessa kortissa on mökin etäisyys Sodankylän keskustaan, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
    },
    salla: {
      seo: {
        title: 'Sallan mökit. Majoitus Sallatunturilla ja Sallassa',
        description: 'Majoitus Sallassa vuokramökeissä. Sallatunturin ja Sallan keskustan mökit Lomarenkaan valikoimasta etäisyyksineen, henkilömäärineen ja kokoineen.',
      },
      h1: 'Sallan mökit',
      intro: 'Sallassa on Lomarenkaan valikoimassa {near} vuokramökkiä enintään 10 kilometrin päässä Sallatunturilta tai Sallan keskustasta ja {far} mökkiä kauempana kunnan kylissä. Sallatunturin hiihtokeskus on Sallan kansallispuiston kupeessa Itä-Lapissa. Jokaisessa kortissa on mökin etäisyys Sallatunturille tai keskustaan, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Sallatunturi, Sallan keskusta ja lähialue',
        nearNote: 'Mökit enintään 10 kilometrin päässä Sallatunturilta tai Sallan keskustasta.',
        farH2: 'Muualla Sallassa',
        farNote: 'Yli 10 kilometrin päässä Sallatunturilta ja keskustasta. Näistä mökeistä rinteille kuljetaan yleensä autolla.',
      },
    },
    kemijarvi: {
      seo: {
        title: 'Kemijärven mökit. Majoitus Suomulla ja Kemijärvellä',
        description: 'Majoitus Kemijärvellä vuokramökeissä. Suomutunturin ja Kemijärven keskustan mökit Lomarenkaan valikoimasta etäisyyksineen, henkilömäärineen ja kokoineen.',
      },
      h1: 'Kemijärven mökit',
      intro: 'Kemijärvellä on Lomarenkaan valikoimassa {near} vuokramökkiä enintään 10 kilometrin päässä Suomun hiihtokeskuksesta tai Kemijärven keskustasta ja {far} mökkiä kauempana. Kemijärvi on Suomen pohjoisin kaupunki ja sijaitsee samannimisen järven rannalla. Suomutunturi on kaupungin kaakkoispuolella. Pyhätunturin lähellä olevat Kemijärven mökit löytyvät Pyhän ja Luoston sivulta. Jokaisessa kortissa on mökin etäisyys Suomulle tai keskustaan, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Suomu, Kemijärven keskusta ja lähialue',
        nearNote: 'Mökit enintään 10 kilometrin päässä Suomulta tai Kemijärven keskustasta.',
        farH2: 'Muualla Kemijärvellä',
        farNote: 'Yli 10 kilometrin päässä Suomulta ja keskustasta.',
      },
    },
    posio: {
      seo: {
        title: 'Posion mökit. Majoitus vuokramökeissä Posiolla',
        description: 'Majoitus Posiolla vuokramökeissä. Lomarenkaan mökit keskustan läheltä ja kunnan kylistä etäisyyksineen, henkilömäärineen, makuuhuoneineen ja kokoineen.',
      },
      h1: 'Posion mökit',
      intro: 'Posiolla on Lomarenkaan valikoimassa {near} vuokramökkiä enintään 10 kilometrin päässä Posion keskustasta ja {far} mökkiä kauempana kunnan kylissä. Posiolla sijaitsevat Riisitunturin kansallispuisto ja Korouoman kanjoni. Jokaisessa kortissa on mökin etäisyys Posion keskustaan, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
      split: {
        nearH2: 'Posion keskusta ja lähialue',
        nearNote: 'Mökit enintään 10 kilometrin päässä Posion keskustasta.',
        farH2: 'Muualla Posiolla',
        farNote: 'Yli 10 kilometrin päässä keskustasta.',
      },
    },
    pello: {
      seo: {
        title: 'Pellon mökit. Majoitus vuokramökeissä Pellossa',
        description: 'Majoitus Pellossa vuokramökeissä. Lomarenkaan mökit, jokaisesta etäisyys Pellon keskustaan, henkilömäärä, makuuhuoneet ja koko.',
      },
      h1: 'Pellon mökit',
      intro: 'Pellossa on Lomarenkaan valikoimassa {count} vuokramökkiä. Pello on Tornionjoen varrella Ruotsin rajalla. Jokaisessa kortissa on mökin etäisyys Pellon keskustaan, henkilömäärä, makuuhuoneet, koko ja tähdet. Viikkohinnan ja vapaat viikot näet Lomarenkaalla.',
    },
  },
  guestsLabel: 'vierasta',
  bedroomsLabel: 'makuuhuonetta',
  sizeLabel: 'koko',
  starsLabel: 'tähteä',
  viewCabin: 'Katso mökki',
  weekFrom: 'vko alkaen {price} €',
  priceOnPartner: 'Hinta ja vapaat viikot Lomarenkaalla',
  pricesDated: 'Viikkohinnat luettu {date}. Lopullinen hinta riippuu viikosta.',
  browseAll: 'Selaa kaikkia alueen mökkejä Lomarenkaalla',
  showMore: 'Näytä lisää mökkejä',
  dataNote: 'Kuvat ja tiedot Lomarenkaan tuotesyötteestä. Hinnan ja vapaat viikot näet Lomarenkaan sivuilla, joilla varaus myös tehdään.',
  distance: 'noin {km} km {from}',
  distanceUnder1: 'alle 1 km {from}',
  distanceNote: 'Etäisyys mitataan linnuntietä. Mökin sijainti on Lomarenkaan mökkisivulta, ja matka lasketaan siitä lähimpään kylään, kaupungin keskustaan tai hiihtokeskukseen ja pyöristetään kokonaisiin kilometreihin. Tietä pitkin matka on pidempi.',
  otherAreasH2: 'Mökit muilla paikkakunnilla',
  destinationLink: 'Alueen hotellit, iglut ja opas',
  breadcrumbHome: 'Etusivu',
  breadcrumbCabins: 'Mökkiloma',
}

export default copy
