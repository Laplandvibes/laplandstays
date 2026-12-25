// Copy for the PriceGuide home-page section (lang: de).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Lappland-Unterkünfte nach Preis',
  heading: 'Von teuer bis günstig',
  lead: 'Fünf Arten von Lappland-Nächten, von der teuersten bis zur günstigsten, mit Beispielen für jede. Der Preis hängt von Saison und Woche ab, deshalb sehen Sie ihn beim Buchungsdienst für Ihre eigenen Reisedaten.',
  scale: { low: 'Günstiger', high: 'Teurer' },
  tiers: [
    {
      name: 'Glasiglus',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: 'Glasiglus finden',
    },
    {
      name: 'Polarlicht-Hütten',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'Polarlicht-Hütten finden',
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
