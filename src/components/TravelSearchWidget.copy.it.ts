import type { Copy } from './TravelSearchWidget.copy.types'

const copy: Copy = {
    destination: 'Destinazione',
    guests: 'Ospiti',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    helsinkiTo: 'Helsinki verso',
    depart: 'Andata',
    return: 'Ritorno',
    pickUpLocation: 'Luogo di ritiro',
    carsDatesNote: 'La ricerca si apre su DiscoverCars all\'aeroporto più vicino alla Sua scelta. Lì sceglie le date.',
    tabs: { hotels: 'Hotel & chalet', flights: 'Voli', cars: 'Autonoleggio' },
    searchHotels: 'Cerca hotel & chalet',
    searchFlights: 'Cerca voli',
    compareCars: 'Confronta autonoleggi',
    poweredBy: (provider: string) => `Servizio offerto da ${provider}, la prenotazione avviene in sicurezza sulla loro piattaforma`,
    guestSingular: 'ospite',
    guestPlural: 'ospiti',
    destOptions: {
      all: "Tutta la Lapponia finlandese (Rovaniemi)",
    },
    groups: {
      resorts: 'Stazioni sciistiche e villaggi',
      municipalities: 'Comuni e città',
      airports: 'Aeroporti',
      towns: 'Centri città e stazioni',
    },
  }

export default copy