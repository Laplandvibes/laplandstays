import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Dónde alojarse en Laponia',
    h2: 'Cuatro destinos, cuatro viajes diferentes',
    lead: 'Levi por acceso fácil y vida de pueblo. Ylläs por silencio. Saariselkä por iglús de cristal bajo la aurora. Inari por la quietud del extremo norte que casi nadie alcanza.',
    checkAvailability: 'Ver disponibilidad',
    guideTo: (name: string) => `Guía de ${name}`,
    locations: [
      { name: 'Levi', tagline: 'El corazón del lujo en Laponia', description: 'Una de las mayores estaciones de esquí de Finlandia, con un pueblo a pie de pista. Los alojamientos en Levi van desde apartamentos Lapland Hotels en el centro hasta chalets ski-in y cabañas de cristal en Levin Iglut, lo bastante cerca para cenar en el pueblo, lo bastante lejos para ver auroras con cielo oscuro.', highlights: ['Chalets a pie de pista', 'Restaurantes y vida nocturna', 'Todo tipo de safaris'] },
      { name: 'Ylläs', tagline: 'Naturaleza nórdica intacta', description: 'Dos pueblos pequeños, las pistas más largas de Finlandia y ningún centro común. Las cabañas están en el bosque, al borde del Parque Nacional Pallas-Yllästunturi. Ylläs le conviene si las pistas de fondo y la tranquilidad le importan más que la vida nocturna.', highlights: ['Reino del esquí de fondo', 'Chalets con vistas al fjäll', 'Sin masificación'] },
      { name: 'Saariselkä', tagline: 'Puerta al Ártico', description: 'Junto al Parque Nacional Urho Kekkonen, a más de 200 km al norte del Círculo Polar Ártico. Aquí están Kakslauttanen, Star Arctic y Muotka, así que Saariselkä es una elección natural si quiere dormir bajo un techo de cristal.', highlights: ['Zona de iglús de cristal', 'Acceso a parque nacional', 'Zona de auroras frecuentes'] },
      { name: 'Inari', tagline: 'Cultura sami, lagos árticos', description: 'De los cuatro destinos, el más alejado de todo. En el pueblo de Inari está el museo sami Siida, y las cabañas están a orillas del lago Inari. En Nellim y en Ivalo hay hoteles donde se ve el cielo desde la cama.', highlights: ['Lago Inari', 'Cultura sami', 'Aislamiento del extremo norte'] },
    ],
  }

export default copy