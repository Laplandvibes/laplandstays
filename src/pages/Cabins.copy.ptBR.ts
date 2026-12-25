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
    whyLead: 'O mökki é a cabana de férias finlandesa, e vem com seus próprios rituais. Quatro razões pelas quais ele ganha de um quarto de hotel para uma semana no norte:',
    whyCards: [
      {
        title: 'Sua própria sauna',
        body: 'A maioria das cabanas de aluguel inclui sauna privativa, e nas melhores ela é aquecida a lenha. Esqui, sauna, jantar e olhos no céu à espera da aurora, esse é o ritmo diário de uma semana de cabana finlandesa.',
      },
      {
        title: 'Espaço para o grupo todo',
        body: 'As cabanas acomodam de duas a doze pessoas ou mais. Uma cozinha, uma lareira e uma conta dividida entre amigos costumam compensar mais que três ou quatro quartos de hotel.',
      },
      {
        title: 'Sua própria cozinha',
        body: 'Comer a semana toda nos restaurantes da estação de esqui sai caro. Com cozinha própria, você tem cafés da manhã sem pressa, lanches para levar às pistas e uma única compra grande no supermercado do vilarejo.',
      },
      {
        title: 'O silêncio',
        body: 'Desça da varanda e você está na neve, sob as estrelas, muitas vezes com a aurora no céu. Sem corredores, sem lobby, sem outros hóspedes. Esse silêncio é exatamente o objetivo.',
      },
    ],

    partnerEyebrow: 'Onde procuramos primeiro',
    partnerH2: 'Busca de cabanas na Lomarengas',
    partnerBody: 'A Lomarengas é uma agência finlandesa de aluguel de cabanas com mais de 4.400 casas de temporada listadas por todo o país, de chalés de esqui junto às pistas de Levi a cabanas à beira de lago no extremo norte. Os anúncios mostram fotos, localização exata e preços semana a semana, e cada cabana detalha o que está incluído.',
    partnerNote: 'Os links abaixo levam ao lomarengas.fi, onde a busca, os preços e a reserva ficam por conta da Lomarengas. Se você reservar por esses links, a LaplandStays recebe uma comissão fixa sem custo adicional para você.',
    partnerCta: 'Ver cabanas da Lapônia',

    areasEyebrow: 'Os quatro clássicos',
    areasH2: 'Levi, Ylläs, Ruka ou Saariselkä?',
    areasLead: 'Os quatro oferecem pistas, trilhas de esqui cross-country e cabanas a poucos minutos de carro de um vilarejo. A diferença está no clima: quanto de vilarejo você quer do lado de fora da porta da cabana.',
    areas: [
      {
        name: 'Levi',
        tagline: 'A estação completa',
        body: 'Uma das estações de esqui mais movimentadas da Finlândia, com o slalom da Copa do Mundo todo novembro e um vilarejo onde dá para ir a pé a restaurantes, lojas de aluguel e pontos de saída de safáris. As cabanas cercam o fjäll, então dá para escolher entre as que ficam ao pé das pistas, perto da gôndola, e outras mais tranquilas a alguns quilômetros.',
        bullets: [
          'Ideal para: quem vem pela primeira vez e grupos que querem restaurantes e vida noturna perto da cabana',
          'Serviços do vilarejo a pé a partir das áreas de cabanas mais próximas',
          'O aeroporto de Kittilä fica a uns 15 minutos, o traslado mais curto entre os quatro',
        ],
        note: '',
        cta: 'Cabanas em Levi · Lomarengas',
      },
      {
        name: 'Ylläs',
        tagline: 'A terra tranquila dos fjäll',
        body: 'As pistas mais longas da Finlândia em um único fjäll, dois vilarejos discretos (Äkäslompolo e Ylläsjärvi) ao pé dele e o parque nacional Pallas-Yllästunturi começando na borda da rede de trilhas. A vida de cabana aqui é mais esquiar a partir da porta e menos après-ski.',
        bullets: [
          'Ideal para: esquiadores cross-country, famílias e alérgicos a multidão',
          'Dois vilarejos significam lojas e restaurantes sem o agito de estação',
          'O mesmo aeroporto de Kittilä de Levi, traslado de uns 50 minutos',
        ],
        note: '',
        cta: 'Cabanas em Ylläs · Lomarengas',
      },
      {
        name: 'Ruka',
        tagline: 'A temporada começa em outubro',
        body: 'Ruka abre em outubro e o esqui vai até maio, uma das temporadas mais longas da Finlândia, e o vilarejo compacto junto às pistas mantém tudo perto. Abaixo do fjäll, a região de lagos de Kuusamo é terreno clássico de cabanas, com o parque nacional de Oulanka e a trilha Karhunkierros por perto para os dias sem esqui.',
        bullets: [
          'Ideal para: esquiar no início e no fim da temporada, trilhas na ruska de outono e pescadores',
          'O aeroporto de Kuusamo fica a uns 30 minutos das pistas',
          'Enorme oferta de cabanas à beira de lago no interior ao redor de Kuusamo',
        ],
        note: 'A rigor, Ruka fica em Kuusamo, logo ao sul da divisa administrativa da Lapônia. A neve não parece se importar, e quem aluga cabana também não.',
        cta: 'Cabanas em Ruka · Lomarengas',
      },
      {
        name: 'Saariselkä',
        tagline: 'A base de auroras do extremo norte',
        body: 'O mais setentrional dos quatro, a cerca de 68°N. A aurora aparece em cerca de uma a cada duas noites de céu limpo, com a mesma frequência que em Levi e Ylläs e cerca do dobro da de Kuusamo. O vilarejo é compacto, e o Parque Nacional Urho Kekkonen começa logo atrás. A leste, os fjäll seguem por dezenas de quilômetros sem uma única estrada.',
        bullets: [
          'Ideal para: caçadores de aurora, fãs de caminhada com raquetes e natureza selvagem e quem vem pela segunda vez',
          'O aeroporto de Ivalo fica a uns 25 minutos',
          'O topo do Kaunispää e a pista de trenó mais longa da Finlândia ficam logo acima do vilarejo',
        ],
        note: '',
        cta: 'Cabanas em Saariselkä · Lomarengas',
      },
    ],

    practicalEyebrow: 'Antes de reservar',
    practicalH2: 'Como ler um anúncio de cabana',
    practicalLead: 'Os anúncios de cabana finlandeses são honestos, mas econômicos nas palavras. Estes são os detalhes que vale a pena conferir antes de fechar uma semana:',
    checkTitle: 'Confira no anúncio',
    checkList: [
      'Tipo de sauna: a lenha é a experiência completa, elétrica é a do dia a dia',
      'Roupa de cama e limpeza final: muitas vezes cobradas à parte, some antes de comparar totais',
      'Distância até as pistas, trilhas e o mercado mais próximo, em quilômetros e não em adjetivos',
      'Lareira e lenha: geralmente incluídas, mas confirme se for importante para você',
      'Acesso por estrada no inverno e estacionamento, principalmente em cabanas fora dos vilarejos',
    ],
    knowTitle: 'Bom saber',
    knowList: [
      'Um carro vale a pena para cabanas longe de um vilarejo, veja nosso guia de transporte',
      'Na alta temporada, as semanas de cabana costumam ir de sábado a sábado',
      'De dezembro a março é alta temporada; reserve as semanas concorridas com muitos meses de antecedência',
      'A ruska de setembro e o sol da meia-noite de junho são os achados da baixa temporada',
      'Leve pantufas. A cabana finlandesa é zona sem sapatos, e o piso sabe disso.',
    ],

    seasonEyebrow: 'Época',
    seasonH2: 'Quando fazer sua semana de cabana',
    seasonLead: 'Não existe estação errada para um mökki, só estações diferentes:',
    seasons: [
      { period: 'Dezembro a março', body: 'Inverno pleno. Em dezembro, as pistas de descida e de cross-country ainda vão abrindo conforme a neve permite, e as noites são escuras o bastante para a aurora. A procura por cabanas é grande, então reserve cedo se quiser escolher.' },
      { period: 'Abril', body: 'Esqui de primavera: dias longos, neve firme e clima de óculos de sol no terraço. Os locais chamam de segredo mais bem guardado do ano de esqui.' },
      { period: 'Junho a agosto', body: 'Luz de verão: caminhadas, pesca e mergulhos do deque da cabana. O sol da meia-noite vai até meados de julho e os fins de tarde seguem claros por boa parte de agosto. As cabanas à beira de lago estão no melhor momento.' },
      { period: 'Setembro a outubro', body: 'A ruska, a estação das cores de outono: os fjäll ficam vermelhos e dourados, o ar é cortante e as primeiras auroras voltam aos céus escuros.' },
    ],

    ctaH2: 'Escolha primeiro o fjäll, depois a cabana',
    ctaLead: 'Comece pela região que combina com o seu grupo e depois compare as cabanas nas páginas da Lomarengas. A reserva é feita no lomarengas.fi.',
    ctaPrimary: 'Todas as cabanas na Lomarengas',
    ctaSecondary: 'Quando ir',

    showcase: {
      eyebrow: 'Cabanas disponíveis nas estações de esqui',
      h2: 'Sua cabana, sua sauna, a semana inteira',
      lead: 'Cabanas de troncos e apartamentos ao pé das pistas com espaço para o grupo todo. A seleção é atualizada todos os dias a partir das ofertas da Lomarengas; abra uma cabana para ver as semanas livres e o preço da sua semana.',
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
