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
    whyLead: "Un mökki est un chalet de vacances finlandais. Voici quatre raisons de le préférer à une chambre d'hôtel pour une semaine.",
    whyCards: [
      {
        title: 'Votre propre sauna',
        body: "La plupart des chalets de location comprennent un sauna privatif, et dans les meilleurs il est chauffé au bois. Skier, aller au sauna, cuisiner et guetter les aurores, voilà une semaine en chalet.",
      },
      {
        title: 'De la place pour tout le groupe',
        body: "Les chalets accueillent de deux à douze personnes, parfois plus. Une cuisine, une cheminée et une addition partagée entre amis valent généralement mieux que trois ou quatre chambres d'hôtel.",
      },
      {
        title: 'Votre propre cuisine',
        body: "En une semaine, l'addition des restaurants de station grimpe vite. Avec la cuisine du chalet, vous prenez le petit-déjeuner tranquillement, vous emportez un pique-nique sur les pistes et vous ne faites les grosses courses qu'une fois, au supermarché du village.",
      },
      {
        title: 'Le silence',
        body: "Vous descendez du perron directement dans la neige, sous les étoiles. Par nuit claire, vous verrez peut-être des aurores. Il n'y a ni couloirs, ni hall, ni autres clients.",
      },
    ],

    partnerEyebrow: 'Où nous cherchons en premier',
    partnerH2: 'Recherche de chalets sur Lomarengas',
    partnerBody: "Lomarengas est une agence finlandaise de location de chalets présente dans tout le pays, des chalets de ski près des pistes de Levi aux chalets au bord d'un lac dans le Grand Nord. Les annonces montrent des photos, l'emplacement exact et les prix semaine par semaine, et chaque fiche précise ce qui est inclus.",
    partnerNote: "Les liens ci-dessous mènent à lomarengas.fi, où la recherche, les prix et la réservation sont gérés par Lomarengas. Si vous réservez via ces liens, LaplandStays perçoit une commission et cela ne vous coûte rien.",
    partnerCta: 'Voir les chalets',

    areasEyebrow: 'Les quatre classiques',
    areasH2: 'Levi, Ylläs, Ruka ou Saariselkä ?',
    areasLead: "Les quatre ont des pistes de ski, des pistes de fond et des chalets à quelques minutes en voiture d'un village. La différence tient à l'ambiance et à la vie de village que vous souhaitez devant la porte du chalet.",
    areas: [
      {
        name: 'Levi',
        tagline: 'Tous les services sur place',
        body: "L'une des stations de ski les plus animées de Finlande, avec le slalom de Coupe du monde chaque novembre et un village où restaurants, location de skis et départs de safaris sont accessibles à pied. Il y a des chalets de tous les côtés du fjäll, vous pouvez donc en choisir un près de la télécabine, d'où vous rejoignez la piste à skis, ou un plus calme à quelques kilomètres.",
        bullets: [
          "Idéal pour une première visite et pour les groupes qui veulent restaurants et vie nocturne près du chalet",
          'Les services du village à pied depuis les zones de chalets les plus proches',
          "L'aéroport de Kittilä est à environ 15 minutes, le transfert le plus court des quatre",
        ],
        note: '',
        cta: 'Chalets à Levi · Lomarengas',
      },
      {
        name: 'Ylläs',
        tagline: 'Un fjäll calme et deux villages',
        body: "Les pistes les plus longues de Finlande, deux villages paisibles (Äkäslompolo et Ylläsjärvi) au pied du fjäll et le parc national Pallas-Yllästunturi juste à côté des pistes de fond. Ici, vous chaussez les skis dès la porte du chalet et il y a peu d'après-ski.",
        bullets: [
          'Idéal pour les fondeurs, les familles et tous ceux qui fuient la foule',
          "Deux villages avec commerces et restaurants, sans l'agitation d'une station",
          "Le même aéroport de Kittilä que Levi, transfert d'environ 50 minutes",
        ],
        note: '',
        cta: 'Chalets à Ylläs · Lomarengas',
      },
      {
        name: 'Ruka',
        tagline: 'La saison commence en octobre',
        body: "Ruka ouvre en octobre et on y skie jusqu'en mai, l'une des plus longues saisons de Finlande, et dans le village compact au pied des pistes, tout est proche. En contrebas du fjäll, le pays des lacs de Kuusamo est une région traditionnelle de chalets, et pour les jours sans ski, le parc national d'Oulanka et le sentier Karhunkierros sont tout près.",
        bullets: [
          'Idéal pour le ski en début et en fin de saison, les randonnées d\'automne et la pêche',
          "L'aéroport de Kuusamo est à environ 30 minutes des pistes",
          'Beaucoup de chalets au bord des lacs dans la campagne de Kuusamo',
        ],
        note: "À strictement parler, Ruka se trouve à Kuusamo, juste au sud de la frontière administrative de la Laponie. Il y a tout autant de neige.",
        cta: 'Chalets à Ruka · Lomarengas',
      },
      {
        name: 'Saariselkä',
        tagline: "La plus au nord des quatre",
        body: "La plus septentrionale des quatre, à environ 68°N. Les aurores y apparaissent environ une nuit claire sur deux, aussi souvent qu'à Levi et à Ylläs et environ deux fois plus souvent qu'à Kuusamo. Le village est compact, et le parc national Urho Kekkonen commence juste derrière. Vers l'est, les fjälls continuent sur des dizaines de kilomètres sans une seule route.",
        bullets: [
          'Idéal pour les aurores, les raquettes et ceux qui connaissent déjà la Laponie',
          "L'aéroport d'Ivalo est à 25 km, environ 25 minutes",
          'Le sommet du Kaunispää et une longue piste de luge se trouvent juste au-dessus du village',
        ],
        note: '',
        cta: 'Chalets à Saariselkä · Lomarengas',
      },
    ],

    practicalEyebrow: 'Avant de réserver',
    practicalH2: 'Comment lire une annonce de chalet',
    practicalLead: 'Les annonces de chalets finlandaises sont souvent courtes. Vérifiez ces points avant de réserver une semaine.',
    checkTitle: "À vérifier dans l'annonce",
    checkList: [
      "Le type de sauna. Un poêle à bois donne une vapeur plus douce, un poêle électrique est plus simple",
      'Le linge de lit et le ménage final. Vous les payez souvent à part, ajoutez-les donc pour comparer les prix',
      "La distance en kilomètres jusqu'aux pistes de descente, aux pistes de fond et à l'épicerie la plus proche",
      "La cheminée et le bois de chauffage. Ils sont généralement inclus, mais vérifiez avant de réserver",
      "Le déneigement de la route et le stationnement, surtout pour les chalets hors des villages",
    ],
    knowTitle: 'Bon à savoir',
    knowList: [
      "Une voiture vaut la peine pour les chalets éloignés d'un village, voir notre guide transport",
      'En haute saison, les semaines de chalet vont généralement du samedi au samedi',
      "De décembre à mars, c'est la haute saison. Réservez les semaines les plus demandées plusieurs mois à l'avance",
      "La ruska de septembre et le soleil de minuit de juin conviennent bien si vous voulez éviter la foule",
      "Apportez des chaussons. Dans un chalet finlandais, on se déchausse en entrant.",
    ],

    seasonEyebrow: 'Le bon moment',
    seasonH2: 'Quand prendre votre semaine en chalet',
    seasonLead: "Chaque saison se prête à un séjour en chalet, mais il est à chaque fois différent.",
    seasons: [
      { period: 'Décembre à mars', body: "Plein hiver. En décembre, les pistes de ski et de fond ouvrent peu à peu, selon l'enneigement, et les nuits sont assez sombres pour voir les aurores. Les chalets sont très demandés, alors réservez tôt si vous voulez avoir le choix." },
      { period: 'Avril', body: "Ski de printemps, longues journées, neige compacte et lunettes de soleil en terrasse. Beaucoup trouvent que c'est le meilleur moment de la saison de ski." },
      { period: 'Juin à août', body: "L'été est lumineux. Vous pouvez randonner, pêcher et vous baigner depuis le ponton du chalet. Le soleil de minuit dure jusqu'à la mi-juillet et les soirées restent claires jusqu'au cœur du mois d'août. C'est la meilleure saison pour les chalets au bord des lacs." },
      { period: 'Septembre à octobre', body: "Avec les couleurs d'automne, que les Finlandais appellent ruska, les fjälls virent au rouge et à l'or, l'air est vif et les premières aurores reviennent quand les nuits s'assombrissent." },
    ],

    ctaH2: "Choisissez d'abord votre fjäll, puis votre chalet",
    ctaLead: 'Partez de la région qui correspond à votre groupe, puis comparez les chalets sur les pages de Lomarengas. La réservation se fait sur lomarengas.fi.',
    ctaPrimary: 'Tous les chalets sur Lomarengas',
    ctaSecondary: 'Quand partir',

    showcase: {
      eyebrow: 'Chalets disponibles dans les stations',
      h2: 'Votre chalet, votre sauna, toute la semaine',
      lead: "Des chalets en rondins et des appartements au pied des pistes avec de la place pour tout le groupe. La sélection est actualisée chaque jour à partir des offres de Lomarengas. Ouvrez la fiche d'un chalet pour voir les semaines libres et le prix de votre semaine.",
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
