import type { Copy } from './TravelSearchWidget.copy.types'

const copy: Copy = {
    destination: 'Destination',
    guests: 'Voyageurs',
    checkIn: 'Arrivée',
    checkOut: 'Départ',
    helsinkiTo: 'Helsinki vers',
    depart: 'Aller',
    return: 'Retour',
    pickUpLocation: 'Lieu de prise en charge',
    carsDatesNote: 'La recherche s\'ouvre sur DiscoverCars à l\'aéroport le plus proche de votre choix. Vous y choisissez vos dates.',
    tabs: { hotels: 'Hôtels & chalets', flights: 'Vols', cars: 'Location de voiture' },
    searchHotels: 'Rechercher hôtels & chalets',
    searchFlights: 'Rechercher des vols',
    compareCars: 'Comparer les locations',
    poweredBy: (provider: string) => `Propulsé par ${provider}, vous réservez en toute sécurité sur sa plateforme`,
    guestSingular: 'voyageur',
    guestPlural: 'voyageurs',
    destOptions: {
      all: 'Toute la Laponie finlandaise (Rovaniemi)',
    },
    groups: {
      resorts: 'Stations de ski et villages',
      municipalities: 'Communes et villes',
      airports: 'Aéroports',
      towns: 'Centres-villes et gares',
    },
  }

export default copy