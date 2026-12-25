import type { Copy } from './PropertyTypes.copy.types'

const copy: Copy = {
    eyebrow: 'Boendetyper',
    h2: 'Fyra typer av boende i Lappland',
    lead: 'Glasigloo, stuga vid sjön, lägenhet vid backen eller trädkoja? Välj vilken sorts natt du vill ha. Priser och lediga datum ser du hos vår bokningspartner.',
    checkAvailability: 'Se tillgänglighet',
    types: [
      {
        title: 'Glasigloor och norrskensstugor',
        short: 'Somna under norrskenet.',
        body: 'Rum med glastak där du ser himlen från sängen. De finns på Kakslauttanen, Levin Iglut, Star Arctic och Aurora Village.',
      },
      {
        title: 'Norrskensstugor vid sjön',
        short: 'Bastu, frusen sjö och tystnad.',
        body: 'En traditionell timmerstuga med egen bastu och strand precis utanför dörren. Du ser långt över sjön och har en stor himmel framför dig.',
      },
      {
        title: 'Ski-in-stugor och Lapplandshotell',
        short: 'Vakna intill backen.',
        body: 'Stugor och lägenheter vid skidorterna Levi, Ylläs och Pyhä. Från en del åker du skidor direkt ut i backen, och restauranger finns nära.',
      },
      {
        title: 'Arktiska trädkojor och designlodger',
        short: 'Ett vackert rum mitt i skogen.',
        body: 'Arctic TreeHouse Hotel, Muotka och Nellim är ritade utifrån landskapet. Mycket trä, stora fönster och skog runt omkring.',
      },
    ],
  }

export default copy
