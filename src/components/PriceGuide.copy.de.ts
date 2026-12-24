// Copy for the PriceGuide home-page section (lang: de).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Lappland-Unterkünfte nach Preis',
  heading: 'Von teuer bis günstig',
  lead: 'Polarlichter, die über das Glasdach ziehen, eine bereits eingeheizte Sauna und beim Frühstück ein verschneiter, ganz stiller Wald vor dem Fenster. Fünf Arten von Lappland-Nacht, geordnet vom Einmaligen bis zum Alltäglichen, mit den Unterkünften hinter jeder Stufe. Was eine Nacht kostet, schwankt mit Saison und Woche, deshalb kommt der Preis von der Buchungsseite, für Ihre eigenen Daten.',
  scale: { low: 'Günstiger', high: 'Teurer' },
  tiers: [
    {
      name: 'Glasiglus',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: 'Glasiglus finden',
    },
    {
      name: 'Aurora- & Polarlicht-Hütten',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'Aurora-Hütten finden',
    },
    {
      name: 'Schnee- & Eishotels',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: 'Schneehotels finden',
    },
    {
      name: 'Wildnis-Lodges',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: 'Wildnis-Lodges finden',
    },
    {
      name: 'Lappland-Hotels & Hüttenketten',
      examples: ['Lapland Hotels (mehrere Resorts)', 'Harriniva (Muonio)'],
      ctaLabel: 'Hotels & Hütten finden',
    },
  ],
  tip: {
    label: 'Buchungstipp.',
    pre: 'Die beliebtesten Wochen in Kakslauttanen und bei Levin Iglut ',
    strong: 'sind zuerst ausgebucht',
    post: '. Wenn Sie im Winter in einem Iglu schlafen möchten, buchen Sie es vor dem Rest der Reise.',
  },
}

export default copy
