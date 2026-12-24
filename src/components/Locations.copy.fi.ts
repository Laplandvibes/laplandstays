import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Missä yöpyä Lapissa',
    h2: 'Neljä kohdetta, neljä erilaista matkaa',
    lead: 'Levi helppoon saavutettavuuteen ja kyläelämään. Ylläs hiljaisuuteen. Saariselkä lasi-igluihin revontulten alla. Inari pohjoisen hiljaisuuteen jonne useimmat matkailijat eivät pääse.',
    checkAvailability: 'Tarkista saatavuus',
    guideTo: (name: string) => {
      const allative: Record<string, string> = {
        'Levi': 'Leville',
        'Ylläs': 'Ylläkselle',
        'Saariselkä': 'Saariselälle',
        'Rovaniemi': 'Rovaniemelle',
        'Inari': 'Inariin',
      }
      const inflected = allative[name]
      return inflected ? `Opas ${inflected}` : `Opas: ${name}`
    },
    locations: [
      {
        name: 'Levi',
        tagline: 'Lapin luksuksen sydän',
        description: 'Yksi Suomen suurimmista hiihtokeskuksista, ja kylä on tunturin juurella kävelymatkan päässä rinteistä. Valittavana on keskustan Lapland Hotels -huoneistoja, rinneasuntoja ja Levin Iglujen lasimökkejä, riittävän lähellä kyläravintoloita ja riittävän kaukana valoista, jotta revontulet näkyvät pimeällä taivaalla.',
        highlights: ['Rinneasunnot', 'Ravintolat ja yöelämä', 'Täysi safariohjelma'],
      },
      {
        name: 'Ylläs',
        tagline: 'Koskematonta pohjoismaista erämaata',
        description: 'Kaksi tunturia, Suomen pisimmät rinteet eikä yhtä keskustaa, Ylläs on hiljaisempi sisar. Ylläksen majoitus tarkoittaa hirsimökkejä jotka ovat hajallaan Pallas-Yllästunturin kansallispuiston reunalla, ihanteellinen kun hiljaisuus ja latupääsy ovat tärkeämpiä kuin kylähumu.',
        highlights: ['Hiihtoladun valtakunta', 'Tunturinäköalamökit', 'Ei ruuhkaa'],
      },
      {
        name: 'Saariselkä',
        tagline: 'Portti Arktikseen',
        description: 'Urho Kekkosen kansallispuiston rajalla, yhdellä Euroopan viimeisistä suurista erämaista. Tämä on Saariselän lasi-iglu-maata, Kakslauttanen, Star Arctic ja Muotka, jossa lasikattoiset huoneet kohtaavat kullanhuuhdontajoet ja ilma kylmenee kunnolla.',
        highlights: ['Lasi-iglu-maata', 'Kansallispuiston portti', 'Syvä revontulivyöhyke'],
      },
      {
        name: 'Inari',
        tagline: 'Saamelaiskulttuuri, arktiset järvet',
        description: 'Missä saamelaisperintö kohtaa valtavan Inarijärven. Neljästä kohteesta syrjäisin ja eksklusiivisin, Inarin mökit yksityisillä järvenrannoilla, Nellimin erämaahotelli ja aurora-villat Ivalossa matkailijoille jotka mittaavat matkaa hiljaisuudella, ei pysähdyksillä.',
        highlights: ['Inarijärvi', 'Saamelaiskulttuuri', 'Pohjoisen syrjäisyys'],
      },
    ],
  }

export default copy