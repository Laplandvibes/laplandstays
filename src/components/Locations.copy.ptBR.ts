import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Onde se hospedar na Lapônia',
    h2: 'Quatro destinos, quatro viagens diferentes',
    lead: 'Levi por acesso fácil e vida de vilarejo. Ylläs por silêncio. Saariselkä por iglus de vidro sob a aurora. Inari pelo silêncio do extremo norte que poucos viajantes alcançam.',
    checkAvailability: 'Ver disponibilidade',
    guideTo: (name: string) => `Guia de ${name}`,
    locations: [
      { name: 'Levi', tagline: 'O coração do luxo da Lapônia', description: 'Uma das maiores estações de esqui da Finlândia, com um vilarejo ao pé do fjäll onde tudo se faz a pé. As hospedagens em Levi vão de apartamentos Lapland Hotels no centro a chalés ski-in e cabanas de vidro em Levin Iglut, perto o bastante para jantar na vila, longe o bastante para ver a aurora sob céu escuro.', highlights: ['Chalés ao pé das pistas', 'Restaurantes e vida noturna', 'Safáris de todo tipo'] },
      { name: 'Ylläs', tagline: 'Natureza nórdica intacta', description: 'Dois vilarejos pequenos, as pistas de esqui mais longas da Finlândia e nenhum centro em comum. As cabanas ficam na floresta, na borda do Parque Nacional Pallas-Yllästunturi. Ylläs combina com você se pistas de cross-country e silêncio importam mais do que vida noturna.', highlights: ['Reino do esqui cross-country', 'Chalés com vista para o fjäll', 'Sem multidões'] },
      { name: 'Saariselkä', tagline: 'Porta para o Ártico', description: 'Ao lado do Parque Nacional Urho Kekkonen, mais de 200 km ao norte do Círculo Polar Ártico. O Kakslauttanen, o Star Arctic e o Muotka ficam aqui, então Saariselkä é uma escolha natural para quem quer dormir sob um teto de vidro.', highlights: ['Região de iglus de vidro', 'Acesso a parque nacional', 'Área de auroras frequentes'] },
      { name: 'Inari', tagline: 'Cultura sámi, lagos árticos', description: 'Dos quatro, o mais distante de tudo. O vilarejo de Inari tem o museu sámi Siida, e as cabanas ficam às margens do Lago Inari. Em Nellim e Ivalo há hotéis em que você vê o céu da cama.', highlights: ['Lago Inari', 'Cultura sámi', 'Isolamento do extremo norte'] },
    ],
  }

export default copy