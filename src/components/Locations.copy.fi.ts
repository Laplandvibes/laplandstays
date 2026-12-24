import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Missä yöpyä Lapissa',
    h2: 'Neljä kohdetta, neljä erilaista matkaa',
    lead: 'Levi on helpoin aloittaa, koska kaikki on kävelymatkan päässä. Ylläs on rauhallisempi. Saariselällä nukutaan lasikaton alla, ja Inarissa ollaan jo kaukana kaikesta.',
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
        tagline: 'Kaikki kävelymatkan päässä',
        description: 'Yksi Suomen suurimmista hiihtokeskuksista, jonka kylä on rinteiden juurella. Valittavana on hotelleja ja huoneistoja keskustassa, asuntoja rinteen vieressä ja Levin Iglujen lasi-igluja tunturilla. Ravintoloihin pääsee kävellen, ja revontulia varten riittää lyhyt ajomatka pimeään.',
        highlights: ['Rinneasunnot', 'Ravintolat ja yöelämä', 'Safarit suoraan kylästä'],
      },
      {
        name: 'Ylläs',
        tagline: 'Rauhaa ja pitkiä rinteitä',
        description: 'Kaksi pientä kylää, Suomen pisimmät rinteet eikä yhteistä keskustaa. Mökit ovat metsässä Pallas-Yllästunturin kansallispuiston reunalla. Ylläs sopii sinulle, jos ladut ja hiljaisuus ovat tärkeämpiä kuin iltaelämä.',
        highlights: ['330 km latuja', 'Mökkejä tunturinäköalalla', 'Ei ruuhkaa'],
      },
      {
        name: 'Saariselkä',
        tagline: 'Lasi-igluja kansallispuiston reunalla',
        description: 'Urho Kekkosen kansallispuiston vieressä, yli 200 km napapiiriltä pohjoiseen. Kakslauttanen, Star Arctic ja Muotka ovat täällä, joten Saariselkä on luonteva valinta, jos haluat nukkua lasikaton alla.',
        highlights: ['Lasi-igluja ja lasikattoja', 'Kansallispuisto vieressä', 'Revontulia usein'],
      },
      {
        name: 'Inari',
        tagline: 'Saamelaiskulttuuria ison järven rannalla',
        description: 'Neljästä kohteesta kauimpana kaikesta. Inarin kylässä on saamelaismuseo Siida, ja mökit ovat Inarijärven rannoilla. Nellimissä ja Ivalossa on hotelleja, joissa taivaan näkee sängystä.',
        highlights: ['Inarijärvi', 'Saamelaiskulttuuri', 'Kaukana kaikesta'],
      },
    ],
  }

export default copy