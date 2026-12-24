// Copy for the PriceGuide home-page section (lang: it).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Alloggi in Lapponia per prezzo',
  heading: 'Dal più caro al più economico',
  lead: "Aurore che scorrono sopra il tetto di vetro, una sauna già calda e, a colazione, una foresta innevata e silenziosa oltre la finestra. Cinque tipi di notte in Lapponia, in ordine dall'irripetibile al quotidiano, con le strutture che stanno dietro a ciascuno. Quanto costa una notte cambia con la stagione e con la settimana, quindi la tariffa arriva dalla pagina di prenotazione, per le Sue date.",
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
