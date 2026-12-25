import type { Copy } from './TravelSearchWidget.copy.types'

const copy: Copy = {
    destination: 'Kohde',
    guests: 'Vieraat',
    checkIn: 'Saapuminen',
    checkOut: 'Lähtö',
    helsinkiTo: 'Helsingistä',
    depart: 'Meno',
    return: 'Paluu',
    pickUpLocation: 'Noutopaikka',
    carsDatesNote: 'Haku avautuu DiscoverCarsissa valintaasi lähimmälle lentoasemalle. Valitse matkasi päivät siellä.',
    tabs: { hotels: 'Hotellit ja mökit', flights: 'Lennot', cars: 'Vuokra-auto' },
    searchHotels: 'Hae hotelleja ja mökkejä',
    searchFlights: 'Hae lentoja',
    compareCars: 'Vertaa vuokra-autoja',
    poweredBy: (provider: string) => `Haun tarjoaa ${provider}. Varaat turvallisesti sen omilla sivuilla.`,
    guestSingular: 'vieras',
    guestPlural: 'vierasta',
    destOptions: {
      all: 'Koko Suomen Lappi (Rovaniemi)',
    },
    groups: {
      resorts: 'Hiihtokeskukset ja kylät',
      municipalities: 'Kunnat ja kaupungit',
      airports: 'Lentokentät',
      towns: 'Keskustat ja asemat',
    },
  }

export default copy