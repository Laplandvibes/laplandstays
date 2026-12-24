import type { Copy } from './AmenitiesShowcase.copy.types'

const copy: Copy = {
    eyebrow: 'Ce que comprend l’hébergement',
    h2: 'Six choses qui décident du voyage',
    lead: "Utilisez-les comme filtres de recherche, pas comme liste de souhaits. Chacun désigne les catégories d'hébergement où l'équipement est réellement standard, et les opérateurs qui l'affichent clairement.",
    lookForLabel: 'Disponible dans',
    cta: 'Voir les hébergements libres',

    ctaByDestination: 'ou choisissez une destination :',
    items: [
      { title: 'Sauna privatif', body: "Standard dans les chalets et villas, au bois en gamme premium, électrique en appartement. Beaucoup de chalets au bord du lac donnent directement sur le ponton pour le plongeon dans le trou de glace.", lookForIn: 'Standard dans les chalets au bord du lac et les appartements au pied des pistes. Rare dans les chambres d\'hôtel classiques.', exampleNames: ['Chalets au bord du lac', 'Wilderness Hotel Nellim'] },
      { title: 'Réveil aurores', body: "Certaines adresses ont une alarme dans la chambre, d'autres envoient des alertes par une application mobile. Demandez en réservant comment cela fonctionne.", lookForIn: 'Les igloos de verre d\'Arctic SnowHotel, Santa’s Igloos Arctic Circle et Aurora Village Ivalo.', exampleNames: ['Arctic SnowHotel & Glass Igloos', 'Aurora Village Ivalo'] },
      { title: 'Cheminée à bois', body: "Une vraie cheminée, pas une flamme au gaz. Le bois vous attend, déjà empilé, vous craquez une allumette et la soirée d'hiver peut commencer.", lookForIn: "Lodges design et chalets au bord du lac. Indiqué sur la fiche comme « tulisija » ou « takka ».", exampleNames: ['Lodges design en pleine nature', 'Wilderness Hotel Muotka'] },
      { title: 'Cuisine équipée', body: "Un four, une plaque de cuisson, un réfrigérateur et souvent un lave-vaisselle. Apportez du café et les produits de base, et achetez le reste à l'épicerie du village.", lookForIn: "Chalets en location. Les hôtels et igloos de verre n'ont généralement pas de cuisine. Réservez un hôtel si vous voulez prendre le petit-déjeuner au restaurant.", exampleNames: ['Chalets au bord du lac', 'Appartements au pied des pistes'] },
      { title: 'Bain nordique extérieur', body: "L'eau est à 40 °C, l'air à environ 20 degrés sous zéro et les aurores sont au-dessus de votre tête. Demandez en réservant si le bain est chauffé avant votre arrivée.", lookForIn: 'La plupart des appartements au pied des pistes, des chalets premium au bord du lac et certains hébergements en pleine nature. Indiqué « palju » sur les sites de réservation finlandais.', exampleNames: ['Appartements au pied des pistes à Levi', 'Apukka Resort'] },
      { title: 'Ski aux pieds (ski-in / ski-out)', body: "Chaussez vos skis devant votre porte et glissez jusqu'à la remontée. Vous n'avez pas de matériel à porter et, sur cinq jours de vacances, cela se sent.", lookForIn: 'Levi (Levitunturi), Ylläs (les deux versants) et Pyhä. Saariselkä est avant tout une destination de ski de fond.', exampleNames: ['Appartements au pied des pistes à Levi', 'Lodges à Ylläs'] },
    ],
  }

export default copy