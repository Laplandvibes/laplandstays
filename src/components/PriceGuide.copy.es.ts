// Copy for the PriceGuide home-page section (lang: es).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Alojamientos de Laponia por precio',
  heading: 'Del más caro al más asequible',
  lead: 'Auroras cruzando el techo de cristal, una sauna ya caliente y, en el desayuno, un bosque nevado en silencio al otro lado de la ventana. Cinco tipos de noche en Laponia, ordenados de lo irrepetible a lo cotidiano, con los alojamientos que hay detrás de cada uno. Lo que cuesta una noche varía según la temporada y la semana, así que la tarifa sale de la página de reservas, para sus fechas.',
  scale: { low: 'Más asequible', high: 'Más caro' },
  tiers: [
    {
      name: 'Iglús de cristal',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: 'Buscar iglús de cristal',
    },
    {
      name: 'Cabañas para auroras boreales',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'Buscar cabañas para auroras',
    },
    {
      name: 'Hoteles de nieve y hielo',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: 'Buscar hoteles de nieve',
    },
    {
      name: 'Lodges en plena naturaleza',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: 'Buscar lodges',
    },
    {
      name: 'Hoteles y cadenas de cabañas de Laponia',
      examples: ['Lapland Hotels (varios resorts)', 'Harriniva (Muonio)'],
      ctaLabel: 'Buscar hoteles y cabañas',
    },
  ],
  tip: {
    label: 'Consejo de reserva.',
    pre: 'Las semanas más solicitadas de Kakslauttanen y Levin Iglut ',
    strong: 'se llenan primero',
    post: '. Si quiere un iglú en invierno, resérvelo antes que el resto del viaje.',
  },
}

export default copy
