// Auto-generated copy types for DestinationPage.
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
    breadcrumbHome: 'Home',
    overviewEyebrow: 'Overview',
    overviewH2: (n: string) => `Why stay in ${n}`,
    seePricesIn: (n: string) => `See prices in ${n}`,
    highlightsEyebrow: 'What makes it special',
    highlightsH2: (n: string) => `Highlights of ${n}`,
    whenToGoEyebrow: 'When to go',
    whenToGoH2: (n: string) => `Best time to visit ${n}`,
    seasonsH3: 'Seasons',
    gettingThereEyebrow: 'Getting there',
    travelH3: 'Travel',
    staysInEyebrow: (n: string) => `Stays in ${n}`,
    whatToBookH2: 'What to book',
    findCabinH3: (n: string) => `Find accommodation in ${n}`,
    findCabinLead: 'Compare prices and availability for your dates.',
    checkAvailability: 'Check availability',
    anchorEyebrow: 'Anchor properties',
    whereToStayH2: (n: string) => `Where to stay in ${n}`,
    anchorLead: 'Each name opens the property\'s own page at our booking partner, with prices for your dates.',
    gettingThereH2: (n: string) => `How to get to ${n}`,
    transportLead: 'Check timetables and fares on the operator\'s own site before you travel.',
    rentCarLabel: 'Rent a car · DiscoverCars',
    sampleItinerary: 'Sample itinerary',
    dayPlanH2: (n: number, name: string) => `A ${n}-day ${name} plan`,
    dayPlanLead: 'The shape of a typical aurora-season trip. Adjust by skill level; these are starting points, not prescriptions.',
    moreLapland: 'More Lapland',
    otherDestinations: 'Other destinations',
    seeStays: 'See stays',
    finnishLapland: 'Finnish Lapland',
    readMore: 'Explore in Lapland',
    planTripEyebrow: 'Beyond the stay',
    planTripH2: 'Plan the whole trip',
    planActivities: 'Activities',
    planSkiResorts: 'Ski resorts',
    planTransfers: 'Transfers',
    planCarRental: 'Car rental',
  }

export type Copy = Widen<typeof en>
