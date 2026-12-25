import type { Copy } from './TravelSearchWidget.copy.types'

const copy: Copy = {
    destination: 'Destino',
    guests: 'Huéspedes',
    checkIn: 'Entrada',
    checkOut: 'Salida',
    helsinkiTo: 'Helsinki a',
    depart: 'Ida',
    return: 'Vuelta',
    pickUpLocation: 'Lugar de recogida',
    carsDatesNote: 'La búsqueda se abre en DiscoverCars en el aeropuerto más cercano a su elección. Elija allí las fechas.',
    tabs: { hotels: 'Hoteles y cabañas', flights: 'Vuelos', cars: 'Alquiler de coches' },
    searchHotels: 'Buscar hoteles y cabañas',
    searchFlights: 'Buscar vuelos',
    compareCars: 'Comparar coches de alquiler',
    poweredBy: (provider: string) => `Servicio de ${provider}. La reserva se hace de forma segura en su web`,
    guestSingular: 'huésped',
    guestPlural: 'huéspedes',
    destOptions: {
      all: 'Laponia finlandesa (Rovaniemi)',
    },
    groups: {
      resorts: 'Estaciones de esquí y pueblos',
      municipalities: 'Municipios y ciudades',
      airports: 'Aeropuertos',
      towns: 'Centros urbanos y estaciones',
    },
  }

export default copy