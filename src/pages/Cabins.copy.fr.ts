// Guide du séjour en chalet (article partenaire Lomarengas), français.
import type { PageCopy } from './Cabins.copy.types'

const copy: PageCopy = {
  seo: {
    title: 'Chalets en Laponie. Levi, Ylläs, Ruka, Saariselkä',
    description: "Le séjour en chalet finlandais. Ce qu'offre un mökki, ce qui distingue Levi, Ylläs, Ruka et Saariselkä, et comment parcourir les chalets via Lomarengas.",
  },
  ui: {
    adNotice: 'Contient des liens publicitaires · Partenariat Lomarengas',
    eyebrow: 'Séjours en chalet',
    h1: 'Chalets en Laponie',
    heroAlt: "Un refuge en rondins dans la neige profonde sous un ciel bleu, dans la région sauvage de Käsivarsi, en Laponie finlandaise",
    lead: "Vos propres murs en rondins, votre propre sauna, et personne au-dessus, en dessous ou derrière la cloison.",

    whyEyebrow: 'Pourquoi un chalet',
    whyH2: "Ce qu'un mökki vous offre et qu'un hôtel ne peut pas vous offrir",
    whyLead: 'Le mökki est le chalet de vacances finlandais, et il a ses propres rituels. Quatre raisons de le préférer à une chambre d\'hôtel pour une semaine dans le nord :',
    whyCards: [
      {
        title: 'Votre propre sauna',
        body: 'La plupart des chalets de location comprennent un sauna privé, et dans les meilleurs il est chauffé au bois. Ski, sauna, dîner, observation des aurores : voilà le rythme quotidien d\'une semaine en chalet finlandais.',
      },
      {
        title: 'De la place pour tout le groupe',
        body: "Les chalets accueillent de deux à douze personnes, parfois plus. Une cuisine, une cheminée et une addition partagée entre amis valent généralement mieux que trois ou quatre chambres d'hôtel.",
      },
      {
        title: 'Votre propre cuisine',
        body: "L'addition des restaurants de station grimpe vite en une semaine. Une cuisine de chalet, ce sont des petits-déjeuners tranquilles, des pique-niques pour les pistes et un seul grand ravitaillement au supermarché du village.",
      },
      {
        title: 'Le silence',
        body: "Descendez du perron et vous êtes dans la neige, sous les étoiles, souvent avec l'aurore au-dessus de vous. Pas de couloirs, pas de hall, pas d'autres clients. Ce silence, c'est tout l'intérêt.",
      },
    ],

    partnerEyebrow: 'Où nous cherchons en premier',
    partnerH2: 'Recherche de chalets sur Lomarengas',
    partnerBody: "Lomarengas est une agence finlandaise de location de chalets avec plus de 4 400 maisons de vacances référencées dans tout le pays, des chalets de ski au pied des pistes de Levi aux cabanes au bord d'un lac dans le Grand Nord. Les annonces montrent des photos, des emplacements précis et des prix semaine par semaine, et chaque chalet indique ce qui est inclus.",
    partnerNote: "Les liens ci-dessous mènent à lomarengas.fi, où la recherche, les prix et la réservation sont gérés par Lomarengas. Si vous réservez via ces liens, LaplandStays perçoit une commission fixe, sans coût supplémentaire pour vous.",
    partnerCta: 'Voir les chalets',

    areasEyebrow: 'Les quatre classiques',
    areasH2: 'Levi, Ylläs, Ruka ou Saariselkä ?',
    areasLead: "Les quatre offrent des pistes de ski, des pistes de fond et des chalets à quelques minutes en voiture d'un village. La différence, c'est l'ambiance et la dose de village que vous voulez devant la porte du chalet.",
    areas: [
      {
        name: 'Levi',
        tagline: 'La station tout confort',
        body: "L'une des stations de ski les plus fréquentées de Finlande, avec le slalom de Coupe du monde chaque novembre et un village où restaurants, boutiques de location et départs de safaris sont accessibles à pied. Les chalets entourent le fjäll, vous pouvez donc choisir entre un emplacement skis aux pieds près de la télécabine et des coins plus calmes à quelques kilomètres.",
        bullets: [
          "Idéal pour : les premières visites et les groupes qui veulent restaurants et vie nocturne près du chalet",
          'Les services du village à pied depuis les zones de chalets les plus proches',
          "L'aéroport de Kittilä est à environ 15 minutes, le transfert le plus court des quatre",
        ],
        note: '',
        cta: 'Chalets à Levi · Lomarengas',
      },
      {
        name: 'Ylläs',
        tagline: 'Le pays tranquille des fjälls',
        body: "Les pistes les plus longues de Finlande sur un seul fjäll, deux villages paisibles (Äkäslompolo et Ylläsjärvi) à son pied, et le parc national Pallas-Yllästunturi qui commence au bord du réseau de pistes de fond. Ici, la vie en chalet consiste plutôt à chausser les skis dès la porte qu'à faire de l'après-ski.",
        bullets: [
          'Idéal pour : les fondeurs, les familles et tous ceux qui fuient la foule',
          "Deux villages, donc commerces et restaurants sans l'agitation d'une station",
          "Le même aéroport de Kittilä que Levi, transfert d'environ 50 minutes",
        ],
        note: '',
        cta: 'Chalets à Ylläs · Lomarengas',
      },
      {
        name: 'Ruka',
        tagline: 'La saison commence en octobre',
        body: "Ruka ouvre en octobre et on y skie jusqu'en mai, l'une des plus longues saisons de Finlande, et dans son village compact au pied des pistes, tout est à portée de main. En contrebas du fjäll, le pays des lacs de Kuusamo est une région traditionnelle de chalets, avec le parc national d'Oulanka et le sentier Karhunkierros à proximité pour les jours sans ski.",
        bullets: [
          'Idéal pour : le ski en début et fin de saison, les randonnées de la ruska en automne, les pêcheurs',
          "L'aéroport de Kuusamo est à environ 30 minutes des pistes",
          'Un choix immense de chalets au bord des lacs dans la campagne de Kuusamo',
        ],
        note: "À strictement parler, Ruka se trouve à Kuusamo, juste au sud de la frontière administrative de la Laponie. La neige ne semble pas s'en soucier, et les locataires de chalets non plus.",
        cta: 'Chalets à Ruka · Lomarengas',
      },
      {
        name: 'Saariselkä',
        tagline: "La base aurores du Grand Nord",
        body: "La plus septentrionale des quatre, à environ 68°N. Les aurores y apparaissent environ une nuit claire sur deux, aussi souvent qu'à Levi et à Ylläs et environ deux fois plus souvent qu'à Kuusamo. Le village est compact, et le parc national Urho Kekkonen commence juste derrière. Vers l'est, les fjälls continuent sur des dizaines de kilomètres sans une seule route.",
        bullets: [
          'Idéal pour : les chasseurs d\'aurores, les amateurs de raquettes et de nature sauvage, les secondes visites',
          "L'aéroport d'Ivalo est à environ 25 minutes",
          'Le sommet de Kaunispää et la plus longue piste de luge de Finlande dominent le village',
        ],
        note: '',
        cta: 'Chalets à Saariselkä · Lomarengas',
      },
    ],

    practicalEyebrow: 'Avant de réserver',
    practicalH2: 'Comment lire une annonce de chalet',
    practicalLead: 'Les annonces de chalets finlandaises sont honnêtes mais laconiques. Voici les détails à vérifier avant de vous engager pour une semaine :',
    checkTitle: "À vérifier dans l'annonce",
    checkList: [
      "Le type de sauna : au bois, c'est l'expérience complète ; électrique, la version quotidienne",
      'Linge de lit et ménage final : souvent facturés à part, ajoutez-les avant de comparer les totaux',
      "La distance jusqu'aux pistes, aux pistes de fond et à l'épicerie la plus proche, en kilomètres et non en adjectifs",
      "Cheminée et bois de chauffage : généralement inclus, mais vérifiez-le si vous y tenez",
      "L'accès routier en hiver et le stationnement, surtout pour les chalets hors des villages",
    ],
    knowTitle: 'Bon à savoir',
    knowList: [
      "Une voiture vaut la peine pour les chalets éloignés d'un village, voir notre guide transport",
      'En haute saison, les semaines de chalet vont généralement du samedi au samedi',
      'De décembre à mars, c\'est la haute saison ; réservez les semaines prisées plusieurs mois à l\'avance',
      'La ruska de septembre et le soleil de minuit de juin sont les bonnes affaires de la saison calme',
      'Apportez des chaussons. Le chalet finlandais est une zone sans chaussures, et les planchers le savent.',
    ],

    seasonEyebrow: 'Le bon moment',
    seasonH2: 'Quand prendre votre semaine en chalet',
    seasonLead: "Il n'y a pas de mauvaise saison pour un mökki, seulement des saisons différentes :",
    seasons: [
      { period: 'Décembre à mars', body: "Plein hiver. En décembre, les pistes de ski et de fond ouvrent peu à peu, selon l'enneigement, et les nuits sont assez sombres pour voir les aurores. Les chalets sont très demandés, alors réservez tôt si vous voulez avoir le choix." },
      { period: 'Avril', body: 'Ski de printemps : journées longues, neige compacte, lunettes de soleil en terrasse. Les habitants parlent du secret le mieux gardé de l\'année de ski.' },
      { period: 'Juin à août', body: "Lumière d'été : randonnée, pêche et baignade depuis le ponton du chalet. Le soleil de minuit dure jusqu'à la mi-juillet et les soirées restent claires jusqu'au cœur du mois d'août. Les chalets au bord des lacs sont à leur meilleur." },
      { period: 'Septembre à octobre', body: "La ruska, la saison des couleurs d'automne : les fjälls virent au rouge et à l'or, l'air est vif et les premières aurores reviennent dans des ciels sombres." },
    ],

    ctaH2: "Choisissez d'abord votre fjäll, puis votre chalet",
    ctaLead: 'Partez de la région qui correspond à votre groupe, puis comparez les chalets sur les pages de Lomarengas. La réservation se fait sur lomarengas.fi.',
    ctaPrimary: 'Tous les chalets sur Lomarengas',
    ctaSecondary: 'Quand partir',

    showcase: {
      eyebrow: 'Chalets disponibles dans les stations',
      h2: 'Votre chalet, votre sauna, toute la semaine',
      lead: 'Chalets en rondins et appartements au pied des pistes pour tout le groupe. La sélection est actualisée chaque jour à partir des offres Lomarengas ; ouvrez un chalet pour voir les semaines libres et le prix de votre semaine.',
      weekFrom: 'semaine dès {price} €',
      guestsLabel: 'personnes',
      bedroomsLabel: 'chambres',
      sizeLabel: 'surface',
      viewCabin: 'Voir le chalet',
      browseAll: 'Voir les {count} chalets de la région',
      dataNote: 'Les photos proviennent des données produits de Lomarengas et sont mises à jour chaque jour.',
    },
  },
}

export default copy
