import type { Copy } from './TravelSearchWidget.copy.types'

const copy: Copy = {
    destination: 'Reiseziel',
    guests: 'Gäste',
    checkIn: 'Anreise',
    checkOut: 'Abreise',
    helsinkiTo: 'Helsinki nach',
    depart: 'Hinflug',
    return: 'Rückflug',
    pickUpLocation: 'Abholort',
    carsDatesNote: 'Die Suche öffnet sich bei DiscoverCars für den Flughafen, der Ihrer Auswahl am nächsten liegt. Die Reisedaten wählen Sie dort.',
    tabs: { hotels: 'Hotels & Hütten', flights: 'Flüge', cars: 'Mietwagen' },
    searchHotels: 'Hotels & Hütten suchen',
    searchFlights: 'Flüge suchen',
    compareCars: 'Mietwagen vergleichen',
    poweredBy: (provider: string) => `Bereitgestellt von ${provider}. Sie buchen sicher auf der Website des Anbieters`,
    guestSingular: 'Gast',
    guestPlural: 'Gäste',
    destOptions: {
      all: 'Finnisch-Lappland (Rovaniemi)',
    },
    groups: {
      resorts: 'Skigebiete und Dörfer',
      municipalities: 'Gemeinden und Städte',
      airports: 'Flughäfen',
      towns: 'Innenstädte und Bahnhöfe',
    },
  }

export default copy