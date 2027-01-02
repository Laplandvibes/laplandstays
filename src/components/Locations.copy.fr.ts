import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Où loger en Laponie',
    h2: 'Quatre destinations, quatre voyages différents',
    lead: "Levi est l'endroit le plus simple pour commencer, car tout s'y fait à pied. Ylläs est plus calme. À Saariselkä, vous pouvez dormir sous un toit de verre, et Inari est loin de tout.",
    checkAvailability: 'Disponibilités',
    guideTo: (name: string) => (/^[IY]/.test(name) ? `Guide d’${name}` : `Guide de ${name}`),
    locations: [
      { name: 'Levi', tagline: 'Tout se fait à pied', description: "L'une des plus grandes stations de ski de Finlande, avec un village au pied des pistes. Vous avez le choix entre un hôtel ou un appartement au centre, un logement à côté de la piste et un igloo de verre chez Levin Iglut, sur le fjäll. Vous allez au restaurant à pied, et un court trajet en voiture suffit pour être dans le noir et guetter les aurores.", highlights: ['Logements près des pistes', 'Restaurants et vie nocturne', 'Safaris depuis le village'] },
      { name: 'Ylläs', tagline: 'Du calme et de longues pistes', description: 'Deux petits villages, les plus longues pistes de Finlande et pas de centre commun. Les chalets sont dans la forêt, en lisière du parc national Pallas-Yllästunturi. Ylläs vous convient si les pistes de fond et le calme comptent plus pour vous que la vie nocturne.', highlights: ['330 km de pistes de fond', 'Chalets avec vue sur le fjäll', 'Sans foule'] },
      { name: 'Saariselkä', tagline: "Igloos de verre près du parc national", description: "À côté du parc national Urho Kekkonen, à plus de 200 km au nord du cercle polaire arctique. Kakslauttanen, Star Arctic et Muotka sont ici, ce qui fait de Saariselkä un choix naturel si vous voulez dormir sous un toit de verre.", highlights: ['Igloos et toits de verre', 'Parc national tout près', "Aurores fréquentes"] },
      { name: 'Inari', tagline: "Culture sámi près d'un grand lac", description: "Des quatre destinations, c'est la plus éloignée de tout. Le village d'Inari abrite le musée sámi Siida, et les chalets sont sur les rives du lac Inari. À Nellim et à Ivalo, des hôtels vous permettent de voir le ciel depuis votre lit.", highlights: ['Lac Inari', 'Culture sámi', 'Loin de tout'] },
    ],
  }

export default copy