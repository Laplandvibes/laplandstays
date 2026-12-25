// Copy for the PriceGuide home-page section (lang: pt-BR).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Hospedagens na Lapônia por preço',
  heading: 'Da mais cara à mais barata',
  lead: 'Cinco tipos de noite na Lapônia, do mais caro ao mais barato, com exemplos de cada um. O preço depende da temporada e da semana, então você confere o valor para as suas datas no serviço de reservas.',
  scale: { low: 'Mais barato', high: 'Mais caro' },
  tiers: [
    {
      name: 'Iglus de vidro',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: 'Encontrar iglus de vidro',
    },
    {
      name: 'Cabanas para aurora boreal',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'Encontrar cabanas de aurora',
    },
    {
      name: 'Hotéis de neve e gelo',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: 'Encontrar hotéis de neve',
    },
    {
      name: 'Lodges na natureza selvagem',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: 'Encontrar lodges',
    },
    {
      name: 'Hotéis e redes de cabanas da Lapônia',
      examples: ['Lapland Hotels (vários resorts)', 'Harriniva (Muonio)'],
      ctaLabel: 'Encontrar hotéis e cabanas',
    },
  ],
  tip: {
    label: 'Dica de reserva.',
    pre: 'As semanas mais procuradas do Kakslauttanen e do Levin Iglut ',
    strong: 'lotam primeiro',
    post: '. Se você quer um iglu no inverno, reserve-o antes do resto da viagem.',
  },
}

export default copy
