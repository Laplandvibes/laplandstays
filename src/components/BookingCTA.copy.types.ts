// Auto-generated copy types for BookingCTA.
// EN copy is the canonical source; Copy is its widened type so other
// locales can supply different strings with the same shape.

// Recursively widen literal string/number types.
type Widen<T> = T extends string ? string
  : T extends number ? number
  : T extends boolean ? boolean
  : T extends ReadonlyArray<infer U> ? Widen<U>[]
  : T extends (...args: infer A) => infer R ? (...args: A) => R
  : T extends object ? { [K in keyof T]: Widen<T[K]> }
  : T

export const en = {
    eyebrow: 'Ready when you are',
    h2: 'The aurora does not wait',
    lead: 'Glass igloos at Kakslauttanen and Levin Iglut book 8–12 months ahead. Aurora cabins fill four to six months before the season peaks. Start the search now and lock dates on a platform you already trust.',
    primaryCta: 'See prices & availability',
    secondaryCta: 'Start with Levi',
    bestTimeLabel: 'Best time to book: late summer for following winter',
    statsLabel: '5 destinations · 12+ verified anchor properties',
    trust: [
      { title: 'The price for your dates', body: 'You always see the price from the booking service for the dates you pick. We do not print rates here that go out of date.' },
      { title: 'Cancellation terms up front', body: 'Many places let you cancel for free until a set date. The booking service shows the terms before you pay.' },
      { title: 'Instant confirmation', body: 'You book directly with our partner Sembo or Trip.com and get your confirmation as soon as the payment goes through.' },
      { title: 'Ask before you book', body: 'Not sure which place suits you? Write to info@laplandvibes.com. We usually reply the same day.' },
    ],
    seasonAnchors: [
      { label: 'Glass igloos', value: 'Book 8–12 mo ahead', sub: 'Kakslauttanen / Levin Iglut' },
      { label: 'Aurora cabins', value: '4 destinations', sub: '' },
      { label: 'Lapland hotels', value: 'Levi · Ylläs · Saariselkä', sub: '' },
    ],
  }

export type Copy = Widen<typeof en>
