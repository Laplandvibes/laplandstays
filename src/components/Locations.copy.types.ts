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
    lead: 'Levi for easy access and village life. Ylläs for silence. Saariselkä for glass igloos under the aurora. Inari for the far-north quiet most travellers never reach.',
    checkAvailability: 'Check availability',
    guideTo: (name: string) => `Guide to ${name}`,
    locations: [
      {
        name: 'Levi',
        tagline: 'The heart of Lapland luxury',
        description: "One of the biggest ski resorts in Finland, with a walkable village at the foot of the fell. Levi accommodation scatters outward from Lapland Hotels apartments in the centre to ski-in chalets and glass cabins at Levin Iglut, close enough for dinner in town, far enough for dark-sky aurora viewing.",
        highlights: ['Ski-in chalets', 'Restaurants & nightlife', 'All kinds of safaris'],
      },
      {
        name: 'Ylläs',
        tagline: 'Pristine Nordic wilderness',
        description: 'Two small villages, Finland’s longest ski runs and no shared centre. The cabins are in the forest on the edge of Pallas-Yllästunturi National Park. Ylläs suits you if ski tracks and quiet matter more than nightlife.',
        highlights: ['Cross-country kingdom', 'Fell-view chalets', 'No crowds'],
      },
      {
        name: 'Saariselkä',
        tagline: 'Gateway to the Arctic',
        description: "Next to Urho Kekkonen National Park, more than 200 km north of the Arctic Circle. Kakslauttanen, Star Arctic and Muotka are here, so Saariselkä is a natural choice if you want to sleep under a glass roof.",
        highlights: ['Glass igloo country', 'National park access', 'Frequent northern lights'],
      },
      {
        name: 'Inari',
        tagline: 'Sámi culture, Arctic lakes',
        description: 'The furthest from everything of the four. Inari village has the Sámi museum Siida, and the cabins are on the shores of Lake Inari. In Nellim and Ivalo there are hotels where you see the sky from your bed.',
        highlights: ['Lake Inari', 'Sámi culture', 'Far-north remoteness'],
      },
    ],
  }

export type Copy = Widen<typeof en>
