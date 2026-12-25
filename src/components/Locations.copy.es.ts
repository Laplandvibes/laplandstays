import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Dónde alojarse en Laponia',
    h2: 'Cuatro destinos, cuatro viajes diferentes',
    lead: 'Levi es lo más fácil para empezar, porque se va a pie a todas partes. Ylläs es más tranquilo. En Saariselkä puede dormir bajo un techo de cristal, e Inari queda lejos de todo.',
    checkAvailability: 'Ver disponibilidad',
    guideTo: (name: string) => `Guía de ${name}`,
    locations: [
      { name: 'Levi', tagline: 'Todo queda a un paseo', description: 'Una de las mayores estaciones de esquí de Finlandia, con un pueblo a pie de pista. Puede elegir un hotel o un apartamento en el centro, un piso junto a la pista o un iglú de cristal en Levin Iglut, en el fjäll. A los restaurantes se va a pie, y un corto trayecto en coche le lleva a un lugar oscuro para ver auroras.', highlights: ['Apartamentos a pie de pista', 'Restaurantes y vida nocturna', 'Safaris desde el pueblo'] },
      { name: 'Ylläs', tagline: 'Tranquilidad y pistas largas', description: 'Dos pueblos pequeños, las pistas más largas de Finlandia y ningún centro común. Las cabañas están en el bosque, al borde del Parque Nacional Pallas-Yllästunturi. Ylläs le conviene si las pistas de fondo y la tranquilidad le importan más que la vida nocturna.', highlights: ['330 km de pistas de fondo', 'Cabañas con vistas al fjäll', 'Sin masificación'] },
      { name: 'Saariselkä', tagline: 'Iglús de cristal junto al parque nacional', description: 'Junto al Parque Nacional Urho Kekkonen, a más de 200 km al norte del Círculo Polar Ártico. Aquí están Kakslauttanen, Star Arctic y Muotka, así que Saariselkä es una elección natural si quiere dormir bajo un techo de cristal.', highlights: ['Iglús y techos de cristal', 'Parque nacional al lado', 'Zona de auroras frecuentes'] },
      { name: 'Inari', tagline: 'Cultura sami y un gran lago', description: 'De los cuatro destinos, el más alejado de todo. En el pueblo de Inari está el museo sami Siida, y las cabañas están a orillas del lago Inari. En Nellim y en Ivalo hay hoteles donde se ve el cielo desde la cama.', highlights: ['Lago Inari', 'Cultura sami', 'Lejos de todo'] },
    ],
  }

export default copy