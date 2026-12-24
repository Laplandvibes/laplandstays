import type { Copy } from './AmenitiesShowcase.copy.types'

const copy: Copy = {
    eyebrow: 'Ce que comprend l’hébergement',
    h2: 'Six choses qui décident du voyage',
    lead: "Utilisez-les comme filtres de recherche, pas comme liste de souhaits. Chacun désigne les catégories d'hébergement où l'équipement est réellement standard, et les opérateurs qui l'affichent clairement.",
    lookForLabel: 'À chercher chez',
    cta: 'Voir les hébergements libres',

    ctaByDestination: 'ou choisissez une destination :',
    items: [
      { title: 'Sauna privatif', body: "Standard dans les chalets et villas, au bois en gamme premium, électrique en appartement. Beaucoup de chalets au bord du lac donnent directement sur le ponton pour le plongeon dans le trou de glace.", lookForIn: 'Standard dans les chalets au bord du lac et chalets ski-in. Rare dans les chambres d\'hôtel classiques.', exampleNames: ['Chalets au bord du lac', 'Wilderness Hotel Nellim'] },
      { title: 'Réveil aurores', body: "Certaines adresses ont une alarme dans la chambre, d'autres envoient des alertes par une application mobile. Demandez en réservant comment cela fonctionne.", lookForIn: 'Les igloos de verre d\'Arctic SnowHotel, Santa’s Igloos Arctic Circle et Aurora Village Ivalo.', exampleNames: ['Arctic SnowHotel & Glass Igloos', 'Aurora Village Ivalo'] },
      { title: 'Cheminée à bois', body: "Une véritable takka, pas un insert au gaz. L'hébergement empile le bois ; vous l'allumez. Les évacuations de fumée sont standard dans les chalets récents.", lookForIn: "Lodges de design et chalets au bord du lac. Indiqué sur la fiche comme « tulisija » ou « fireplace ».", exampleNames: ['Lodges de design', 'Wilderness Hotel Muotka'] },
      { title: 'Cuisine équipée', body: "Un four, une plaque de cuisson, un réfrigérateur et souvent un lave-vaisselle. Apportez du café et les produits de base, et achetez le reste à l'épicerie du village.", lookForIn: "Locations de chalet et de chalet ski-in. Hôtels et igloos de verre l'omettent en général, réservez un hôtel si vous voulez le petit-déjeuner au restaurant.", exampleNames: ['Chalets au bord du lac', 'Chalets de ski'] },
      { title: 'Bain nordique extérieur', body: "L'eau est à 40 °C, l'air à environ 20 degrés sous zéro et les aurores sont au-dessus de votre tête. Demandez en réservant si le bain est chauffé avant votre arrivée.", lookForIn: 'La plupart des chalets de ski, des chalets premium au bord du lac et certains lodges. Listé « palju » sur les pages des opérateurs finlandais.', exampleNames: ['Chalets de ski à Levi', 'Apukka Resort'] },
      { title: 'Ski aux pieds (ski-in / ski-out)', body: "Chaussez vos skis devant votre porte et glissez jusqu'à la remontée. Vous n'avez pas de matériel à porter et, sur cinq jours de vacances, cela se sent.", lookForIn: 'Levi (pistes du Levitunturi), Ylläs (les deux fjälls), Pyhä. Saariselkä est surtout du ski de fond.', exampleNames: ['Chalets de ski à Levi', 'Lodges à Ylläs'] },
    ],
  }

export default copy