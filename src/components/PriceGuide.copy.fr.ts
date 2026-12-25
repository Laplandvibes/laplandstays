// Copy for the PriceGuide home-page section (lang: fr).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Hébergements de Laponie par prix',
  heading: 'Du plus cher au plus abordable',
  lead: "Cinq sortes de nuits en Laponie, de la plus chère à la moins chère, avec des exemples pour chacune. Le prix dépend de la saison et de la semaine, vous le verrez donc sur le site de réservation, pour vos propres dates.",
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
