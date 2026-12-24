// Copy for the PriceGuide home-page section (lang: pt-BR).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Hospedagens na Lapônia por preço',
  heading: 'Da mais cara à mais barata',
  lead: 'Auroras passando pelo teto de vidro, uma sauna já quente e, no café da manhã, a floresta nevada em silêncio do lado de fora. Cinco tipos de noite na Lapônia, em ordem do inesquecível ao cotidiano, com as hospedagens por trás de cada um. O que uma noite custa varia com a temporada e a semana, então a tarifa vem da página de reserva, para as suas datas.',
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
