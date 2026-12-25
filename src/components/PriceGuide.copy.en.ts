// Copy for the PriceGuide home-page section (lang: en).
// One file per locale, same pattern as src/pages/Transport.copy.*.

export interface PriceGuideTier {
  name: string
  /** Property names stay untranslated; only parenthetical glosses (e.g. "multiple resorts") are localized. */
  examples: string[]
  ctaLabel: string
}

// No euro figures anywhere in this section since 2026-09-24 (Vesa: "luvut pois,
// ohjeet jäävät"). The bands in PriceGuide.tsx carry the price LEVEL and the
// order; the rate for the reader's dates is on the booking page the row opens.

export interface PriceGuideCopy {
  eyebrow: string
  heading: string
  lead: string
  /** Ends of the level axis, e.g. "Cheaper" … "Pricier". */
  scale: { low: string; high: string }
  /** Fixed order: glass igloos, aurora cabins, snow hotels, wilderness lodges, hotel chains (matches TIER_META in PriceGuide.tsx). */
  tiers: PriceGuideTier[]
  tip: {
    label: string
    pre: string
    strong: string
    post: string
  }
}

const copy: PriceGuideCopy = {
  eyebrow: 'Lapland stays by price',
  heading: 'Priciest to cheapest',
  lead: 'Five kinds of Lapland night from the most expensive to the cheapest, with examples of each. The price depends on the season and the week, so you see it in the booking service for your own dates.',
  scale: { low: 'Cheaper', high: 'Pricier' },
  tiers: [
    {
      name: 'Glass Igloos',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: 'Find Glass Igloos',
    },
    {
      name: 'Aurora & Northern Lights Cabins',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'Find Aurora Cabins',
    },
    {
      name: 'Snow & Ice Hotels',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: 'Find Snow Hotels',
    },
    {
      name: 'Wilderness Lodges',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: 'Find Wilderness Lodges',
    },
    {
      name: 'Lapland Hotels & Cabin Chains',
      examples: ['Lapland Hotels (multiple resorts)', 'Harriniva (Muonio)'],
      ctaLabel: 'Find Hotels & Cabins',
    },
  ],
  tip: {
    label: 'Booking tip.',
    pre: 'The most popular weeks at Kakslauttanen and Levin Iglut ',
    strong: 'fill up first',
    post: '. If you want an igloo in winter, book it before the rest of the trip.',
  },
}

export default copy
