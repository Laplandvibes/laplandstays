import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Où loger en Laponie',
    h2: 'Quatre destinations, quatre voyages différents',
    lead: "Levi pour l'accès facile et la vie de village. Ylläs pour le silence. Saariselkä pour les igloos de verre sous l'aurore. Inari pour la quiétude du Grand Nord que presque personne n'atteint.",
    checkAvailability: 'Vérifier la disponibilité',
    guideTo: (name: string) => `Guide de ${name}`,
    locations: [
      { name: 'Levi', tagline: 'Le cœur du luxe en Laponie', description: "L'une des plus grandes stations de ski de Finlande, avec un village au pied du fjäll où tout se fait à pied. L'offre va des appartements Lapland Hotels, au centre, aux chalets ski-in et aux chalets de verre de Levin Iglut, assez près pour dîner au village, assez loin pour observer les aurores sous un ciel noir.", highlights: ['Chalets ski-in', 'Restaurants et vie nocturne', 'Carte complète de safaris'] },
      { name: 'Ylläs', tagline: 'Nature nordique préservée', description: 'Deux petits villages, les plus longues pistes de Finlande et pas de centre commun. Les chalets sont dans la forêt, en lisière du parc national Pallas-Yllästunturi. Ylläs vous convient si les pistes de fond et le calme comptent plus pour vous que la vie nocturne.', highlights: ['Royaume du ski de fond', 'Chalets avec vue sur le fjäll', 'Sans foule'] },
      { name: 'Saariselkä', tagline: "Porte de l'Arctique", description: "À côté du parc national Urho Kekkonen, à plus de 200 km au nord du cercle polaire arctique. Kakslauttanen, Star Arctic et Muotka sont ici, ce qui fait de Saariselkä un choix naturel si vous voulez dormir sous un toit de verre.", highlights: ['Pays des igloos de verre', 'Accès au parc national', "Zone profonde d'aurores"] },
      { name: 'Inari', tagline: 'Culture sámi, lacs arctiques', description: "Des quatre destinations, c'est la plus éloignée de tout. Le village d'Inari abrite le musée sámi Siida, et les chalets sont sur les rives du lac Inari. À Nellim et à Ivalo, des hôtels vous permettent de voir le ciel depuis votre lit.", highlights: ['Lac Inari', 'Culture sámi', 'Isolement du Grand Nord'] },
    ],
  }

export default copy