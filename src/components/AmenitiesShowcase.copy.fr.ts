import type { Copy } from './AmenitiesShowcase.copy.types'

const copy: Copy = {
    eyebrow: 'Ce que comprend l’hébergement',
    h2: 'Six choses qui décident du voyage',
    lead: "Réfléchissez d'abord à ce qui compte pour vous dans cette liste. Nous vous disons où c'est compris dans le séjour et où il vaut mieux vérifier.",
    lookForLabel: 'Disponible dans',
    cta: 'Voir les hébergements libres',

    ctaByDestination: 'ou choisissez une destination :',
    items: [
      { title: 'Sauna privatif', body: "Les chalets et villas ont presque toujours leur propre sauna. Près du lac, il est souvent chauffé au bois et, en appartement, à l'électricité. Dans beaucoup de chalets au bord du lac, on passe directement du sauna au trou dans la glace.", lookForIn: 'Les chalets au bord du lac et les appartements au pied des pistes. Dans les chambres d\'hôtel, un sauna privatif est plus rare.', exampleNames: ['Chalets au bord du lac', 'Wilderness Hotel Nellim'] },
      { title: 'Réveil aurores', body: "Certaines adresses ont une alarme dans la chambre, d'autres envoient des alertes par une application mobile. Demandez en réservant comment cela fonctionne.", lookForIn: 'Les igloos de verre d\'Arctic SnowHotel, Santa’s Igloos Arctic Circle et Aurora Village Ivalo.', exampleNames: ['Arctic SnowHotel & Glass Igloos', 'Aurora Village Ivalo'] },
      { title: 'Cheminée à bois', body: "Le bois est prêt à côté de la cheminée. Il ne vous reste plus qu'à allumer le feu.", lookForIn: "Lodges design et chalets près du lac. Cherchez « cheminée » sur la fiche, en finnois « takka » ou « tulisija ».", exampleNames: ['Lodges design en pleine nature', 'Wilderness Hotel Muotka'] },
      { title: 'Cuisine équipée', body: "Un four, une plaque de cuisson, un réfrigérateur et souvent un lave-vaisselle. Apportez du café et les produits de base, et achetez le reste à l'épicerie du village.", lookForIn: "Chalets et appartements. Les hôtels et igloos de verre n'ont généralement pas de cuisine, mais ils servent le petit-déjeuner.", exampleNames: ['Chalets au bord du lac', 'Appartements au pied des pistes'] },
      { title: 'Bain nordique extérieur', body: "L'eau est à environ 40 °C, même s'il fait 20 degrés sous zéro dehors. Par ciel dégagé, vous verrez peut-être des aurores depuis le bain. Demandez en réservant s'il est chauffé avant votre arrivée.", lookForIn: 'Beaucoup d\'appartements au pied des pistes et de chalets au bord du lac, et certains hôtels en pleine nature. Sur les sites de réservation finlandais, cherchez le mot « palju ». La photo vient d’Arctic SnowHotel.', exampleNames: ['Appartements au pied des pistes à Levi', 'Apukka Resort'] },
      { title: 'Ski aux pieds (ski-in / ski-out)', body: "Chaussez vos skis devant votre porte et glissez jusqu'à la remontée. Vous n'avez pas de matériel à porter et, sur cinq jours de vacances, cela se sent.", lookForIn: 'Levi (Levitunturi), Ylläs (les deux versants) et Pyhä. Saariselkä est avant tout une destination de ski de fond.', exampleNames: ['Appartements au pied des pistes à Levi', 'Lodges à Ylläs'] },
    ],
  }

export default copy