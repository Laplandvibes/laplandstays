// Guia de férias em cabana (artigo parceiro Lomarengas), português do Brasil.
import type { PageCopy } from './Cabins.copy.types'

const copy: PageCopy = {
  seo: {
    title: 'Cabanas na Lapônia. Levi, Ylläs, Ruka e Saariselkä',
    description: 'Férias em cabana na Finlândia. O que um mökki inclui, como Levi, Ylläs, Ruka e Saariselkä se diferenciam e como buscar cabanas na Lomarengas.',
  },
  ui: {
    adNotice: 'Contém links publicitários · Parceria com a Lomarengas',
    eyebrow: 'Férias em cabana',
    h1: 'Cabanas na Lapônia',
    heroAlt: "Uma cabana de troncos na neve profunda sob um céu azul, na região selvagem de Käsivarsi, Lapônia finlandesa",
    lead: 'Suas próprias paredes de troncos, sua própria sauna e ninguém em cima, embaixo ou do outro lado da parede.',

    whyEyebrow: 'Por que uma cabana',
    whyH2: 'O que um mökki oferece que um hotel não consegue',
    whyLead: 'Um mökki é uma cabana de férias finlandesa. Aqui estão quatro motivos para passar a semana em um mökki, e não em um quarto de hotel.',
    whyCards: [
      {
        title: 'Sua própria sauna',
        body: 'A maioria das cabanas de aluguel inclui sauna privativa, e nas melhores ela é aquecida a lenha. Uma semana na cabana é esquiar, fazer sauna, cozinhar e ficar de olho no céu à espera da aurora.',
      },
      {
        title: 'Espaço para o grupo todo',
        body: 'As cabanas acomodam de duas a doze pessoas ou mais. Uma cozinha, uma lareira e uma conta dividida entre amigos costumam compensar mais que três ou quatro quartos de hotel.',
      },
      {
        title: 'Sua própria cozinha',
        body: 'Em uma semana, os preços dos restaurantes da estação de esqui pesam. Com a cozinha da cabana, você toma café da manhã sem pressa, leva o almoço para as pistas e resolve tudo com uma compra grande no supermercado do vilarejo.',
      },
      {
        title: 'O silêncio',
        body: 'Você desce da varanda direto para a neve, sob as estrelas. Em noites limpas, talvez você veja a aurora. Não há corredores, nem lobby, nem outros hóspedes.',
      },
    ],

    partnerEyebrow: 'Onde procuramos primeiro',
    partnerH2: 'Busca de cabanas na Lomarengas',
    partnerBody: 'A Lomarengas é uma agência finlandesa de aluguel de cabanas com opções por todo o país, de cabanas de esqui junto às pistas de Levi a cabanas à beira de lago no extremo norte. Os anúncios mostram fotos, localização exata e preços semana a semana, e a página de cada cabana detalha o que está incluído.',
    partnerNote: 'Os links abaixo levam ao lomarengas.fi, onde a busca, os preços e a reserva ficam por conta da Lomarengas. Se você reservar por esses links, o LaplandStays recebe uma comissão, sem custo para você.',
    partnerCta: 'Ver cabanas da Lapônia',

    areasEyebrow: 'Os quatro clássicos',
    areasH2: 'Levi, Ylläs, Ruka ou Saariselkä?',
    areasLead: 'Os quatro oferecem pistas, trilhas de esqui cross-country e cabanas a poucos minutos de carro de um vilarejo. A diferença está na atmosfera e em quanto movimento de vilarejo você quer do lado de fora da cabana.',
    areas: [
      {
        name: 'Levi',
        tagline: 'Tudo por perto',
        body: 'Uma das estações de esqui mais movimentadas da Finlândia, com o slalom da Copa do Mundo todo novembro e um vilarejo onde dá para ir a pé a restaurantes, lojas de aluguel e pontos de saída dos safáris. Há cabanas em todos os lados do fjäll, então você pode escolher uma perto da gôndola, de onde sai esquiando para a pista, ou uma mais tranquila a alguns quilômetros.',
        bullets: [
          'Ideal para quem vem pela primeira vez e para grupos que querem restaurantes e vida noturna perto da cabana',
          'Serviços do vilarejo a pé a partir das áreas de cabanas mais próximas',
          'O aeroporto de Kittilä fica a uns 15 minutos, o traslado mais curto entre os quatro',
        ],
        note: '',
        cta: 'Cabanas em Levi · Lomarengas',
      },
      {
        name: 'Ylläs',
        tagline: 'Fjäll tranquilo e dois vilarejos',
        body: 'As pistas mais longas da Finlândia, dois vilarejos tranquilos (Äkäslompolo e Ylläsjärvi) ao pé do fjäll e o Parque Nacional Pallas-Yllästunturi logo ao lado das trilhas de esqui. Aqui você sai esquiando da porta da cabana, e não há muito après-ski.',
        bullets: [
          'Ideal para esquiadores de cross-country, famílias e quem foge de multidões',
          'Dois vilarejos com lojas e restaurantes, sem o agito de uma estação de esqui',
          'O mesmo aeroporto de Kittilä de Levi, traslado de uns 50 minutos',
        ],
        note: '',
        cta: 'Cabanas em Ylläs · Lomarengas',
      },
      {
        name: 'Ruka',
        tagline: 'A temporada começa em outubro',
        body: 'Ruka abre em outubro e o esqui vai até maio, uma das temporadas mais longas da Finlândia. O vilarejo junto às pistas é compacto, e tudo fica perto. Abaixo do fjäll, a região de lagos de Kuusamo é uma área tradicional de cabanas, com o Parque Nacional de Oulanka e a trilha Karhunkierros por perto para os dias sem esqui.',
        bullets: [
          'Ideal para esquiar no início e no fim da temporada, caminhar no outono e pescar',
          'O aeroporto de Kuusamo fica a uns 30 minutos das pistas',
          'Muitas cabanas à beira de lago no interior ao redor de Kuusamo',
        ],
        note: 'A rigor, Ruka fica em Kuusamo, logo ao sul da divisa administrativa da Lapônia. A quantidade de neve é a mesma.',
        cta: 'Cabanas em Ruka · Lomarengas',
      },
      {
        name: 'Saariselkä',
        tagline: 'O mais ao norte dos quatro',
        body: 'O mais setentrional dos quatro, a cerca de 68°N. A aurora aparece em cerca de uma a cada duas noites de céu limpo, com a mesma frequência que em Levi e Ylläs e cerca do dobro da de Kuusamo. O vilarejo é compacto, e o Parque Nacional Urho Kekkonen começa logo atrás. A leste, os fjäll seguem por dezenas de quilômetros sem uma única estrada.',
        bullets: [
          'Ideal para ver a aurora, para caminhar com raquetes de neve e para quem já esteve na Lapônia',
          'O aeroporto de Ivalo fica a 25 km, uns 25 minutos',
          'O topo do Kaunispää e uma longa pista de trenó ficam logo acima do vilarejo',
        ],
        note: '',
        cta: 'Cabanas em Saariselkä · Lomarengas',
      },
    ],

    practicalEyebrow: 'Antes de reservar',
    practicalH2: 'Como ler um anúncio de cabana',
    practicalLead: 'Os anúncios de cabanas finlandeses costumam ser curtos. Confira estes pontos antes de reservar uma semana.',
    checkTitle: 'Confira no anúncio',
    checkList: [
      'Tipo de sauna. O forno a lenha dá um vapor mais suave, e o elétrico é mais prático',
      'Roupa de cama e limpeza final. Muitas vezes são cobradas à parte, então inclua as duas ao comparar preços',
      'Distância em quilômetros até as pistas, as trilhas de esqui e o mercado mais próximo',
      'Lareira e lenha. Geralmente estão incluídas, mas confirme antes de reservar',
      'Limpeza da neve na estrada e estacionamento, principalmente em cabanas fora dos vilarejos',
    ],
    knowTitle: 'Bom saber',
    knowList: [
      'Um carro vale a pena para cabanas longe de um vilarejo, veja nosso guia de transporte',
      'Na alta temporada, as semanas de cabana costumam ir de sábado a sábado',
      'De dezembro a março é alta temporada. Reserve as semanas mais procuradas com muitos meses de antecedência',
      'A ruska de setembro e o sol da meia-noite de junho são boas épocas para fugir das multidões',
      'Leve pantufas. Nas cabanas finlandesas, você tira os sapatos ao entrar.',
    ],

    seasonEyebrow: 'Época',
    seasonH2: 'Quando fazer sua semana de cabana',
    seasonLead: 'Toda época do ano combina com férias na cabana, mas cada vez é diferente.',
    seasons: [
      { period: 'Dezembro a março', body: 'Inverno pleno. Em dezembro, as pistas de descida e de cross-country ainda vão abrindo conforme a neve permite, e as noites são escuras o bastante para a aurora. A procura por cabanas é grande, então reserve cedo se quiser escolher.' },
      { period: 'Abril', body: 'Esqui de primavera, dias longos, neve firme e óculos de sol no terraço. Para muita gente, é a melhor época do ano para esquiar.' },
      { period: 'Junho a agosto', body: 'No verão, com tanta luz, dá para caminhar, pescar e nadar a partir do deque da cabana. O sol da meia-noite vai até meados de julho, e as noites seguem claras por boa parte de agosto. As cabanas à beira de lago estão no melhor momento.' },
      { period: 'Setembro a outubro', body: 'Na ruska, como os finlandeses chamam as cores de outono, os fjäll ficam vermelhos e dourados, o ar é fresco e as primeiras auroras voltam com as noites mais escuras.' },
    ],

    ctaH2: 'Escolha primeiro o fjäll, depois a cabana',
    ctaLead: 'Comece pela região que combina com o seu grupo e depois compare as cabanas nas páginas da Lomarengas. A reserva é feita no lomarengas.fi.',
    ctaPrimary: 'Todas as cabanas na Lomarengas',
    ctaSecondary: 'Quando ir',

    showcase: {
      eyebrow: 'Cabanas disponíveis nas estações de esqui',
      h2: 'Sua cabana, sua sauna, a semana inteira',
      lead: 'Cabanas de troncos e apartamentos junto às pistas com espaço para o grupo todo. A seleção é atualizada todos os dias com as ofertas da Lomarengas. Abra a página de uma cabana para ver as semanas livres e o preço da sua semana.',
      weekFrom: 'semana a partir de € {price}',
      guestsLabel: 'pessoas',
      bedroomsLabel: 'quartos',
      sizeLabel: 'área',
      viewCabin: 'Ver cabana',
      browseAll: 'Ver todas as {count} cabanas da região',
      dataNote: 'As fotos vêm dos dados de produto da Lomarengas e são atualizadas diariamente.',
    },
  },
}

export default copy
