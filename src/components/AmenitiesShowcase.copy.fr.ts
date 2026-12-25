import type { Copy } from './AmenitiesShowcase.copy.types'

const copy: Copy = {
    eyebrow: 'Ce que comprend l’hébergement',
    h2: 'Six choses qui décident du voyage',
    lead: "Demandez-vous d'abord ce qui compte pour vous. Nous vous disons où ces équipements font partie du séjour et où il vaut mieux vérifier.",
    lookForLabel: 'Disponible dans',
    cta: 'Voir les hébergements libres',

    ctaByDestination: 'ou choisissez une destination :',
    items: [
      { title: 'Sauna privatif', body: "Les chalets et les villas ont presque toujours leur propre sauna. Au bord du lac, il est souvent chauffé au bois et, dans les appartements, à l'électricité. Dans beaucoup de chalets au bord d'un lac, vous passez directement du sauna au trou dans la glace.", lookForIn: "Les chalets au bord d'un lac et les appartements au pied des pistes. Dans les chambres d'hôtel, un sauna privatif est plus rare.", exampleNames: ['Chalets au bord du lac', 'Wilderness Hotel Nellim'] },
      { title: 'Réveil aurores', body: "Certaines adresses ont une alarme dans la chambre, d'autres envoient des alertes par une application mobile. Demandez en réservant comment cela fonctionne.", lookForIn: 'Les igloos de verre d\'Arctic SnowHotel, Santa’s Igloos Arctic Circle et Aurora Village Ivalo.', exampleNames: ['Arctic SnowHotel & Glass Igloos', 'Aurora Village Ivalo'] },
      { title: 'Cheminée à bois', body: "Le bois est prêt à côté de la cheminée. Il ne vous reste plus qu'à allumer le feu.", lookForIn: "Les chalets design et les chalets au bord d'un lac. Cherchez le mot cheminée sur la page de réservation. En finnois, c'est « takka » ou « tulisija ».", exampleNames: ['Lodges design en pleine nature', 'Wilderness Hotel Muotka'] },
      { title: 'Cuisine équipée', body: "Un four, une plaque de cuisson, un réfrigérateur et souvent un lave-vaisselle. Apportez du café et les produits de base, et achetez le reste à l'épicerie du village.", lookForIn: "Les chalets et les appartements. Les hôtels et les igloos de verre n'ont en général pas de cuisine, mais ils servent le petit-déjeuner.", exampleNames: ['Chalets au bord du lac', 'Appartements au pied des pistes'] },
      { title: 'Bain nordique extérieur', body: "L'eau est à environ 40 °C, même quand il fait 20 degrés sous zéro dehors. Par soirée dégagée, vous verrez peut-être des aurores boréales depuis le bain. Demandez en réservant s'il est chauffé avant votre arrivée.", lookForIn: "Beaucoup d'appartements au pied des pistes et de chalets au bord d'un lac, et certains hôtels en pleine nature. Sur les pages de réservation finlandaises, cherchez le mot « palju ».", exampleNames: ['Appartements au pied des pistes à Levi', 'Apukka Resort'] },
      { title: 'Ski aux pieds (ski-in / ski-out)', body: "Chaussez vos skis devant votre porte et glissez jusqu'à la remontée. Vous n'avez pas de matériel à porter et, sur cinq jours de vacances, cela se sent.", lookForIn: "Levi, les deux versants d'Ylläs et Pyhä. Saariselkä est avant tout un village de ski de fond.", exampleNames: ['Appartements au pied des pistes à Levi', 'Lodges à Ylläs'] },
    ],
  }

export default copy