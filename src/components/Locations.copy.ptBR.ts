import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Onde se hospedar na Lapônia',
    h2: 'Quatro destinos, quatro viagens diferentes',
    lead: 'Levi é o lugar mais fácil para começar, porque tudo se faz a pé. Ylläs é mais tranquila. Em Saariselkä você dorme sob um teto de vidro, e Inari fica longe de tudo.',
    checkAvailability: 'Ver disponibilidade',
    guideTo: (name: string) => `Guia de ${name}`,
    locations: [
      { name: 'Levi', tagline: 'Tudo se faz a pé', description: 'Uma das maiores estações de esqui da Finlândia, com um vilarejo ao pé das pistas. Você pode escolher um hotel ou apartamento no centro, um apartamento ao lado da pista ou um iglu de vidro do Levin Iglut, no fjäll. Dá para ir a pé aos restaurantes, e um trajeto curto de carro leva você a um lugar escuro para ver a aurora.', highlights: ['Apartamentos junto às pistas', 'Restaurantes e vida noturna', 'Safáris saindo do vilarejo'] },
      { name: 'Ylläs', tagline: 'Sossego e pistas longas', description: 'Dois vilarejos pequenos, as pistas de esqui mais longas da Finlândia e nenhum centro em comum. As cabanas ficam na floresta, na borda do Parque Nacional Pallas-Yllästunturi. Ylläs combina com você se pistas de cross-country e silêncio importam mais do que vida noturna.', highlights: ['330 km de pistas de cross-country', 'Cabanas com vista para o fjäll', 'Sem multidões'] },
      { name: 'Saariselkä', tagline: 'Iglus de vidro ao lado do parque nacional', description: 'Ao lado do Parque Nacional Urho Kekkonen, mais de 200 km ao norte do Círculo Polar Ártico. O Kakslauttanen, o Star Arctic e o Muotka ficam aqui, então Saariselkä é uma escolha natural para quem quer dormir sob um teto de vidro.', highlights: ['Iglus e tetos de vidro', 'Parque nacional ao lado', 'Área de auroras frequentes'] },
      { name: 'Inari', tagline: 'Cultura sámi e um grande lago', description: 'Dos quatro, o mais distante de tudo. O vilarejo de Inari tem o museu sámi Siida, e as cabanas ficam às margens do Lago Inari. Em Nellim e Ivalo há hotéis em que você vê o céu da cama.', highlights: ['Lago Inari', 'Cultura sámi', 'Longe de tudo'] },
    ],
  }

export default copy