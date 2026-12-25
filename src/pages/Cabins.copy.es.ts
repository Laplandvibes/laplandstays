// Guía de vacaciones en cabaña (artículo de colaboración con Lomarengas), español.
import type { PageCopy } from './Cabins.copy.types'

const copy: PageCopy = {
  seo: {
    title: 'Cabañas en Laponia. Levi, Ylläs, Ruka y Saariselkä',
    description: 'Así funciona la cabaña finlandesa. Qué incluye un mökki, en qué se diferencian Levi, Ylläs, Ruka y Saariselkä y cómo buscar cabañas a través de Lomarengas.',
  },
  ui: {
    adNotice: 'Contiene enlaces publicitarios · Colaboración con Lomarengas',
    eyebrow: 'Vacaciones en cabaña',
    h1: 'Cabañas en Laponia',
    heroAlt: "Una cabaña de troncos rodeada de nieve profunda bajo un cielo azul, en la zona salvaje de Käsivarsi, Laponia finlandesa",
    lead: 'Sus propias paredes de troncos, su propia sauna y nadie arriba, abajo ni al otro lado de la pared.',

    whyEyebrow: 'Por qué una cabaña',
    whyH2: 'Lo que un mökki le da y un hotel no puede',
    whyLead: 'Un mökki es una cabaña de vacaciones finlandesa. Estas son cuatro razones para elegirla en lugar de una habitación de hotel durante una semana.',
    whyCards: [
      {
        title: 'Su propia sauna',
        body: 'La mayoría de las cabañas de alquiler tiene sauna privada, y en las mejores se calienta con leña. Esquiar, ir a la sauna, cocinar y esperar las auroras boreales llenan una semana de cabaña.',
      },
      {
        title: 'Sitio para todo el grupo',
        body: 'Las cabañas alojan desde dos hasta doce personas o más. Una cocina, una chimenea y una cuenta repartida entre amigos suelen salir mejor que tres o cuatro habitaciones de hotel.',
      },
      {
        title: 'Su propia cocina',
        body: 'Comer toda la semana en los restaurantes de la estación sale caro. Con cocina propia desayuna sin prisa, lleva la comida a las pistas y le basta con una compra grande en el supermercado del pueblo.',
      },
      {
        title: 'El silencio',
        body: 'Baja del porche directamente a la nieve, bajo las estrellas. En una noche despejada quizá vea auroras boreales. No hay pasillos, ni vestíbulo, ni otros huéspedes.',
      },
    ],

    partnerEyebrow: 'Dónde buscamos primero',
    partnerH2: 'Búsqueda de cabañas en Lomarengas',
    partnerBody: 'Lomarengas es una agencia finlandesa de alquiler de cabañas en todo el país, desde cabañas de esquí junto a las pistas de Levi hasta cabañas a orillas de un lago en el extremo norte. Los anuncios muestran fotos, ubicación exacta y precios semana a semana, y cada ficha detalla qué está incluido.',
    partnerNote: 'Los enlaces de abajo llevan a lomarengas.fi, donde la búsqueda, los precios y la reserva corren a cargo de Lomarengas. Si reserva a través de estos enlaces, LaplandStays recibe una comisión, y a usted no le cuesta nada.',
    partnerCta: 'Ver cabañas de Laponia',

    areasEyebrow: 'Los cuatro clásicos',
    areasH2: '¿Levi, Ylläs, Ruka o Saariselkä?',
    areasLead: 'Las cuatro tienen pistas de esquí, pistas de fondo y cabañas a poca distancia en coche de un pueblo. La diferencia está en el ambiente y en cuánta vida de pueblo quiere al otro lado de la puerta de la cabaña.',
    areas: [
      {
        name: 'Levi',
        tagline: 'Todos los servicios cerca',
        body: 'Una de las estaciones de esquí más animadas de Finlandia, con el eslalon de la Copa del Mundo cada noviembre y un pueblo donde se llega a pie a restaurantes, tiendas de alquiler y puntos de recogida de los safaris. Hay cabañas en todos los lados del fjäll, así que puede elegir una cerca de la telecabina, desde la que sale esquiando a la pista, u otra más tranquila a unos kilómetros.',
        bullets: [
          'Ideal para primeras visitas y grupos que quieren restaurantes y vida nocturna cerca de la cabaña',
          'Servicios del pueblo a pie desde las zonas de cabañas más cercanas',
          'El aeropuerto de Kittilä queda a unos 15 minutos, el traslado más corto de estos cuatro',
        ],
        note: '',
        cta: 'Cabañas en Levi · Lomarengas',
      },
      {
        name: 'Ylläs',
        tagline: 'Un fjäll tranquilo y dos pueblos',
        body: 'Las pistas más largas de Finlandia, dos pueblos tranquilos (Äkäslompolo y Ylläsjärvi) al pie del fjäll y el parque nacional Pallas-Yllästunturi justo al lado de las pistas de fondo. Aquí se sale esquiando desde la puerta de la cabaña, y apenas hay après-ski.',
        bullets: [
          'Ideal para esquiadores de fondo, familias y quien evita las aglomeraciones',
          'Dos pueblos con tiendas y restaurantes, sin el bullicio de una gran estación',
          'El mismo aeropuerto de Kittilä que Levi, a unos 50 minutos de traslado',
        ],
        note: '',
        cta: 'Cabañas en Ylläs · Lomarengas',
      },
      {
        name: 'Ruka',
        tagline: 'La temporada empieza en octubre',
        body: 'Ruka abre en octubre y se esquía hasta mayo, una de las temporadas más largas de Finlandia, y en su pequeño pueblo a pie de pista todo queda cerca. A los pies del fjäll, la zona de lagos de Kuusamo es tierra tradicional de cabañas, con el parque nacional de Oulanka y el sendero Karhunkierros cerca para los días sin esquí.',
        bullets: [
          'Ideal para esquiar a principio y a final de temporada, para excursiones de otoño y para pescar',
          'El aeropuerto de Kuusamo queda a unos 30 minutos de las pistas',
          'Muchas cabañas junto a lagos en los alrededores rurales de Kuusamo',
        ],
        note: 'En rigor, Ruka está en Kuusamo, justo al sur del límite administrativo de Laponia. Nieve hay la misma.',
        cta: 'Cabañas en Ruka · Lomarengas',
      },
      {
        name: 'Saariselkä',
        tagline: 'La más al norte de las cuatro',
        body: 'La más septentrional de las cuatro, a unos 68° de latitud norte. Las auroras aparecen más o menos en una de cada dos noches despejadas, con la misma frecuencia que en Levi y en Ylläs y cerca del doble que en Kuusamo. El pueblo es compacto, y el Parque Nacional Urho Kekkonen empieza justo detrás. Hacia el este los fjäll continúan decenas de kilómetros sin una sola carretera.',
        bullets: [
          'Ideal para las auroras boreales, las raquetas de nieve y quien ya ha estado en Laponia',
          'El aeropuerto de Ivalo está a 25 km, unos 25 minutos',
          'La cima del Kaunispää y una larga pista de trineo están justo encima del pueblo',
        ],
        note: '',
        cta: 'Cabañas en Saariselkä · Lomarengas',
      },
    ],

    practicalEyebrow: 'Antes de reservar',
    practicalH2: 'Cómo leer un anuncio de cabaña',
    practicalLead: 'Los anuncios de cabañas finlandesas suelen ser cortos. Compruebe estas cosas antes de reservar una semana.',
    checkTitle: 'Compruebe en el anuncio',
    checkList: [
      'El tipo de sauna. La estufa de leña da un vapor más suave, la eléctrica es más cómoda',
      'Ropa de cama y limpieza final. A menudo se pagan aparte, así que súmelas al comparar precios',
      'La distancia en kilómetros a las pistas de esquí, a las pistas de fondo y al supermercado más cercano',
      'Chimenea y leña. Suelen estar incluidas, pero compruébelo antes de reservar',
      'Que la carretera se limpie de nieve y haya aparcamiento, sobre todo en cabañas fuera de los pueblos',
    ],
    knowTitle: 'Conviene saber',
    knowList: [
      'El coche merece la pena si la cabaña no está a un paseo de un pueblo; consulte nuestra guía de transporte',
      'En temporada alta, las semanas de cabaña suelen ir de sábado a sábado',
      'De diciembre a marzo es temporada alta. Reserve las semanas más solicitadas con muchos meses de antelación',
      'La ruska, los colores del otoño en septiembre, y el sol de medianoche de junio son buenas épocas para evitar las aglomeraciones',
      'Lleve zapatillas de estar por casa. En las cabañas finlandesas uno se quita los zapatos al entrar.',
    ],

    seasonEyebrow: 'El momento',
    seasonH2: 'Cuándo pasar su semana en la cabaña',
    seasonLead: 'Cualquier época del año va bien para unas vacaciones en cabaña, pero cada vez son distintas.',
    seasons: [
      { period: 'Diciembre a marzo', body: 'Pleno invierno. En diciembre las pistas de descenso y de fondo aún se van abriendo según la nieve, y las noches son lo bastante oscuras para ver auroras. Hay mucha demanda de cabañas, así que reserve pronto si quiere elegir.' },
      { period: 'Abril', body: 'Esquí de primavera, días largos, nieve firme y gafas de sol en la terraza. Para muchos es la mejor época de la temporada de esquí.' },
      { period: 'Junio a agosto', body: 'En los días largos del verano puede hacer senderismo, pescar y bañarse desde el muelle de la cabaña. El sol de medianoche dura hasta mediados de julio, y las tardes siguen claras hasta bien entrado agosto. Es la mejor época para las cabañas junto a un lago.' },
      { period: 'Septiembre a octubre', body: 'Con los colores del otoño, que los finlandeses llaman ruska, los fjäll se vuelven rojos y dorados, el aire es fresco y las primeras auroras boreales regresan cuando las noches se oscurecen.' },
    ],

    ctaH2: 'Elija primero su fjäll, luego su cabaña',
    ctaLead: 'Empiece por la región que encaje con su grupo y compare después las cabañas en las páginas de Lomarengas. La reserva se hace en lomarengas.fi.',
    ctaPrimary: 'Ver cabañas en Lomarengas',
    ctaSecondary: 'Cuándo ir',

    showcase: {
      eyebrow: 'Cabañas disponibles en las estaciones de esquí',
      h2: 'Su propia cabaña, su propia sauna, toda la semana',
      lead: 'Cabañas de troncos y apartamentos a pie de pista con sitio para todo el grupo. La selección se actualiza cada día con la oferta de Lomarengas. Abra la ficha de una cabaña para ver las semanas libres y el precio de la suya.',
      weekFrom: 'semana desde {price} €',
      guestsLabel: 'personas',
      bedroomsLabel: 'dormitorios',
      sizeLabel: 'superficie',
      viewCabin: 'Ver cabaña',
      browseAll: 'Ver las {count} cabañas de la zona',
      dataNote: 'Las fotos proceden de los datos de producto de Lomarengas y se actualizan a diario.',
    },
  },
}

export default copy
