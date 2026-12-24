// Copy for the PriceGuide home-page section (lang: fr).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Hébergements de Laponie par prix',
  heading: 'Du plus cher au plus abordable',
  lead: "Des aurores qui glissent au-dessus du toit de verre, un sauna déjà chaud et, au petit-déjeuner, une forêt enneigée et silencieuse derrière la vitre. Cinq sortes de nuits en Laponie, classées de l'inoubliable au quotidien, avec les adresses qui les incarnent. Ce que coûte une nuit varie selon la saison et la semaine : le tarif vient donc de la page de réservation, pour vos dates.",
  scale: { low: 'Plus abordable', high: 'Plus cher' },
  tiers: [
    {
      name: 'Igloos de verre',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: 'Trouver des igloos de verre',
    },
    {
      name: 'Chalets aurores boréales',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'Trouver des chalets à aurores',
    },
    {
      name: 'Hôtels de neige et de glace',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: 'Trouver des hôtels de neige',
    },
    {
      name: 'Lodges en pleine nature',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: 'Trouver des lodges',
    },
    {
      name: 'Hôtels et chaînes de chalets de Laponie',
      examples: ['Lapland Hotels (plusieurs stations)', 'Harriniva (Muonio)'],
      ctaLabel: 'Trouver hôtels et chalets',
    },
  ],
  tip: {
    label: 'Conseil de réservation.',
    pre: 'Les semaines les plus demandées à Kakslauttanen et chez Levin Iglut ',
    strong: "se remplissent en premier",
    post: ". Si vous voulez un igloo en hiver, réservez-le avant le reste du voyage.",
  },
}

export default copy
