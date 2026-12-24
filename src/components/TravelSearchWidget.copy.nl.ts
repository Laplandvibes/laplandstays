import type { Copy } from './TravelSearchWidget.copy.types'

const copy: Copy = {
    destination: 'Bestemming',
    guests: 'Gasten',
    checkIn: 'Inchecken',
    checkOut: 'Uitchecken',
    helsinkiTo: 'Helsinki naar',
    depart: 'Heenreis',
    return: 'Terugreis',
    pickUpLocation: 'Ophaallocatie',
    carsDatesNote: 'De zoekopdracht opent bij DiscoverCars op de luchthaven die het dichtst bij uw keuze ligt. Daar kiest u uw reisdata.',
    tabs: { hotels: 'Hotels & huisjes', flights: 'Vluchten', cars: 'Autoverhuur' },
    searchHotels: 'Hotels & huisjes zoeken',
    searchFlights: 'Vluchten zoeken',
    compareCars: 'Autoverhuur vergelijken',
    poweredBy: (provider: string) => `Aangeboden door ${provider}, u boekt veilig op hun platform`,
    guestSingular: 'gast',
    guestPlural: 'gasten',
    destOptions: {
      all: 'Heel Fins Lapland (Rovaniemi)',
    },
    groups: {
      resorts: 'Skigebieden en dorpen',
      municipalities: 'Gemeenten en steden',
      airports: 'Luchthavens',
      towns: 'Stadscentra en stations',
    },
  }

export default copy