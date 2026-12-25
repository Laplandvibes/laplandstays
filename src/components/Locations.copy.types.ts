// Auto-generated copy types for Locations.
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
    eyebrow: 'Where to stay in Lapland',
    h2: 'Four destinations, four different trips',
    lead: 'Levi is the easiest place to start, because everything is within walking distance. Ylläs is quieter. In Saariselkä you can sleep under a glass roof, and Inari is a long way from everything.',
    checkAvailability: 'Check availability',
    guideTo: (name: string) => `Guide to ${name}`,
    locations: [
      {
        name: 'Levi',
        tagline: 'Everything within walking distance',
        description: "One of the biggest ski resorts in Finland, with a village at the foot of the slopes. You can choose a hotel or apartment in the centre, a flat next to the slope or a glass igloo at Levin Iglut on the fell. You can walk to restaurants, and a short drive takes you into the dark for the northern lights.",
        highlights: ['Slope-side apartments', 'Restaurants & nightlife', 'Safaris from the village'],
      },
      {
        name: 'Ylläs',
        tagline: 'Peace and long slopes',
        description: 'Two small villages, Finland’s longest ski runs and no shared centre. The cabins are in the forest on the edge of Pallas-Yllästunturi National Park. Ylläs suits you if ski tracks and quiet matter more than nightlife.',
        highlights: ['330 km of ski tracks', 'Cabins with a fell view', 'No crowds'],
      },
      {
        name: 'Saariselkä',
        tagline: 'Glass igloos next to the national park',
        description: "Next to Urho Kekkonen National Park, more than 200 km north of the Arctic Circle. Kakslauttanen, Star Arctic and Muotka are here, so Saariselkä is a natural choice if you want to sleep under a glass roof.",
        highlights: ['Glass igloos and glass roofs', 'National park next door', 'Frequent northern lights'],
      },
      {
        name: 'Inari',
        tagline: 'Sámi culture on the shore of a big lake',
        description: 'The furthest from everything of the four. Inari village has the Sámi museum Siida, and the cabins are on the shores of Lake Inari. In Nellim and Ivalo there are hotels where you see the sky from your bed.',
        highlights: ['Lake Inari', 'Sámi culture', 'Far from everything'],
      },
    ],
  }

export type Copy = Widen<typeof en>
