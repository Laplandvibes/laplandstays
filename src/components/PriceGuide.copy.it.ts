// Copy for the PriceGuide home-page section (lang: it).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Alloggi in Lapponia per prezzo',
  heading: 'Dal più caro al più economico',
  lead: "Cinque tipi di notte in Lapponia, dalla più cara alla più economica, con esempi per ciascuno. Il prezzo dipende dalla stagione e dalla settimana, quindi lo trova sul sito di prenotazione per le Sue date.",
  scale: { low: 'Più economico', high: 'Più caro' },
  tiers: [
    {
      name: 'Igloo di vetro',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: 'Trova igloo di vetro',
    },
    {
      name: "Chalet per l'aurora boreale",
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: "Trova chalet per l'aurora",
    },
    {
      name: 'Hotel di neve e ghiaccio',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: 'Trova hotel di neve',
    },
    {
      name: 'Lodge nella natura selvaggia',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: 'Trova lodge',
    },
    {
      name: 'Hotel e catene di chalet della Lapponia',
      examples: ['Lapland Hotels (più località)', 'Harriniva (Muonio)'],
      ctaLabel: 'Trova hotel e chalet',
    },
  ],
  tip: {
    label: 'Consiglio di prenotazione.',
    pre: 'Le settimane più richieste di Kakslauttanen e Levin Iglut ',
    strong: 'si riempiono per prime',
    post: ". Se vuole un igloo in inverno, lo prenoti prima del resto del viaggio.",
  },
}

export default copy
